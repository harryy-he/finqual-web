import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ContentWrapper from "../components/layout/ContentWrapper";
import SuccessData from "../data/successData";
import { PRO_SUCCESS_ENDPOINT } from '../utils/constants';

function SuccessPage() {
  const location = useLocation();

  const [status, setStatus] = useState("loading");
  const [apiKey, setApiKey] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sessionId = params.get("session_id");

    if (!sessionId) {
      setStatus("error");
      return;
    }

    const fetchKey = async () => {
      try {
        const res = await fetch(`${PRO_SUCCESS_ENDPOINT}${sessionId}`);
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);

        // parse JSON response
        const data = await res.json();
        setRawData(JSON.stringify(data, null, 2)); // optional, for debugging

        if (data.api_key && data.email) {
          setApiKey(data.api_key);
          setEmail(data.email);
          setStatus("success");
        } else {
          setStatus("error");
        }
      } catch (err) {
        console.error(err);
        setRawData(err.toString());
        setStatus("error");
      }
    };

    fetchKey();
  }, [location.search]);

  return (
    <ContentWrapper>
      <Helmet>
        <title>Payment Successful | Finqual</title>
        <meta
          name="description"
          content="Your payment to Finqual was successful. Your API key is ready."
        />
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-3xl font-semibold text-white mb-3">
          Payment successful
        </h1>

        {status === "loading" && (
          <p className="text-slate-300 mb-8">
            Finalizing your subscription and generating your API key...
          </p>
        )}

        {status === "error" && (
          <p className="text-red-300 mb-8">
            We couldn't retrieve your API key yet. Please check your email shortly or contact support at finqual.app@gmail.com.
          </p>
        )}

        {status === "success" && apiKey && email && (
          <>
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 mb-4">
              <div className="text-emerald-200 font-semibold mb-2">Success</div>
              <p className="text-slate-200 text-sm">
                Your API key has been generated and emailed to{" "}
                <span className="font-semibold">{email}</span>.
              </p>
            </div>

            <SuccessData apiKey={apiKey} />
          </>
        )}

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <Link
            to="/docs"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-medium transition"
          >
            View documentation
          </Link>

          <Link
            to="/pricing"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-medium transition"
          >
            Back to pricing
          </Link>
        </div>
      </div>
    </ContentWrapper>
  );
}

export default SuccessPage;