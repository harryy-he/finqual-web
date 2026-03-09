import { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';
import { FREE_API_ENDPOINT, PRO_CHECKOUT_ENDPOINT, isValidEmail } from '../utils/constants';
import SuccessData from '../data/successData';

function RegisterPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const tier = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const t = (params.get('tier') || 'free').toLowerCase();

    if (t === 'basic') return 'basic';
    if (t === 'pro') return 'pro';
    return 'free';
  }, [location.search]);

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [apiKey, setApiKey] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanEmail = email.trim();
    if (!isValidEmail(cleanEmail)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('loading');

    if (tier === 'free') {
      try {
        // send email as query param
        const res = await fetch(`${FREE_API_ENDPOINT}?to_email=${encodeURIComponent(cleanEmail)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" } // optional, can be omitted
        });

        if (!res.ok) {
          const body = await res.text().catch(() => "");
          throw new Error(`Failed to get API key (${res.status}): ${body}`);
        }

        const data = await res.json(); // { ok: true, api_key: "..." }
        const apiKey = data.api_key;
        setApiKey(apiKey);
        setStatus("success"); // show success message

      } catch (err) {
        setStatus("error");
        setErrorMsg(err.message || "Unable to generate API key.");
      }

      return;
    }

    // Pro tier: start Stripe checkout and redirect the user to the returned URL.
    try {
      const res = await fetch(PRO_CHECKOUT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: cleanEmail, tier })
      });

      if (!res.ok) {
        const body = await res.text().catch(() => '');
        const suffix = body ? ': ' + body.slice(0, 120) : '';
        throw new Error('Checkout request failed (' + res.status + ')' + suffix);
      }

      const text = await res.text();
      let checkoutUrl = '';

      // Accept either JSON ({ url: "..." }) or plain-text URL.
      try {
        const parsed = JSON.parse(text);
        checkoutUrl =
          parsed?.url ||
          parsed?.checkout_url ||
          parsed?.checkoutUrl ||
          parsed?.data?.url ||
          parsed?.data?.checkout_url ||
          '';
      } catch {
        checkoutUrl = (text || '').trim();
      }

      const urlOk = !!checkoutUrl && (checkoutUrl.startsWith('https://') || checkoutUrl.startsWith('http://'));
      if (!urlOk) {
        throw new Error('Checkout URL not returned by server.');
      }

      // Open Stripe Checkout in a new tab
      window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      // IMPORTANT: don't swallow errors; otherwise redirect failures look like nothing happened.
      setStatus('error');
      setErrorMsg(err?.message || 'Unable to start checkout.');
    }
  };

  return (
    <ContentWrapper>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-white">Get your API key</h1>
            <p className="text-slate-300 mt-2">
              Enter your email to{' '}
              {tier === 'free'
                ? 'generate a Free API key.'
                : `subscribe to ${tier === 'basic' ? 'Basic' : 'Pro'}.`}
            </p>
          </div>
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border ${
              tier === 'free'
                ? 'bg-slate-800/60 text-slate-200 border-slate-700'
                : tier === 'basic'
                  ? 'bg-blue-500/10 text-blue-300 border-blue-500/30'
                  : 'bg-purple-500/10 text-purple-300 border-purple-500/30'
            }`}
          >
            {tier === 'free' ? 'Free' : tier === 'basic' ? 'Basic' : 'Pro'}
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Email address</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="you@company.com"
                className="w-full rounded-md bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
              <p className="text-xs text-slate-500 mt-2">
                {tier === 'free'
                  ? 'We use your email to identify your API key and usage tier.'
                  : `We'll use this email for your ${tier === 'basic' ? 'Basic' : 'Pro'} subscription and to deliver your API key.`}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-blue-500 hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium transition"
              >
                {status === 'loading'
                  ? tier === 'free'
                    ? 'Generating…'
                    : 'Redirecting…'
                  : tier === 'free'
                    ? 'Generate API key'
                    : 'Pay with Stripe'}    
              </button>

              <button
                type="button"
                onClick={() => navigate('/pricing')}
                className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-medium transition"
              >
                View pricing
              </button>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-blue-900 hover:bg-slate-700 text-white font-medium transition"
              >
                ← Back
              </button>

            </div>

            {status === 'error' && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm text-red-200">
                {errorMsg || 'Something went wrong. Please try again.'}
              </div>
            )}

            {status === 'success' && apiKey && (
              <>
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
                  <div className="text-emerald-200 font-semibold mb-2">Success</div>
                  <p className="text-slate-200 text-sm">
                    Your API key has been generated and emailed to{" "}
                    <span className="font-semibold">{email}</span>.
                  </p>
                </div>

                <SuccessData apiKey = {apiKey}/>
              </>
            )}

            {status === 'loading' && tier !== 'free' && (
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-sm text-blue-200">
                Redirecting you to checkout…
              </div>
            )}
          </form>
        </div>
      </div>
    </ContentWrapper>
  );
}

export default RegisterPage;
