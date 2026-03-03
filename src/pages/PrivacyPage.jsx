import { Link } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';

function PrivacyPage() {
  return (
    <ContentWrapper>
      <Helmet>
        <title>Privacy Policy | Finqual</title>
        <meta
          name="description"
          content="Finqual Privacy Policy. Learn how we collect, use, and protect your data."
        />
        <link rel="canonical" href="https://finqual.app/privacy" />
      </Helmet>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-semibold text-white mb-3">Privacy Policy</h1>
        <p className="text-slate-300 mb-8">
          This Privacy Policy explains how Finqual collects, uses, and shares information when you use the
          Finqual website and API service (the "Service").
        </p>

        <div className="text-left space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-white mb-2">1. Information We Collect</h2>
            <ul className="list-disc pl-6 text-slate-300 space-y-2">
              <li>
                <span className="font-medium text-white">Account information:</span> such as your email address and
                plan/subscription status.
              </li>
              <li>
                <span className="font-medium text-white">API usage information:</span> such as request timestamps,
                endpoints requested, response status codes, and usage volume (for rate limiting, reliability,
                and billing).
              </li>
              <li>
                <span className="font-medium text-white">Payment information:</span> payments are processed by
                third-party payment providers. Finqual does not store your full payment card details.
              </li>
              <li>
                <span className="font-medium text-white">Technical information:</span> such as basic device/browser
                information and IP address (commonly logged for security and abuse prevention).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">2. How We Use Information</h2>
            <ul className="list-disc pl-6 text-slate-300 space-y-2">
              <li>Provide, operate, and maintain the Service.</li>
              <li>Generate and manage API keys and enforce rate limits.</li>
              <li>Process payments and manage subscriptions.</li>
              <li>Detect, prevent, and respond to abuse, fraud, and security issues.</li>
              <li>Communicate with you about updates, support, and service changes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">3. How We Share Information</h2>
            <p className="text-slate-300 mb-3">
              We do not sell your personal information. We may share information with:
            </p>
            <ul className="list-disc pl-6 text-slate-300 space-y-2">
              <li>
                <span className="font-medium text-white">Service providers</span> (e.g., hosting, analytics, payment
                processing) who help us operate the Service.
              </li>
              <li>
                <span className="font-medium text-white">Legal and safety reasons</span> if required by law or to protect
                the rights, safety, and security of Finqual, our users, or the public.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">4. Data Retention</h2>
            <p className="text-slate-300">
              We retain personal information and usage logs for as long as needed to operate the Service, comply
              with legal obligations, resolve disputes, and enforce our agreements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">5. Security</h2>
            <p className="text-slate-300">
              We take reasonable measures to protect information, but no method of transmission or storage is
              100% secure. Please keep your API key confidential.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">6. Your Choices</h2>
            <p className="text-slate-300">
              You may request access, correction, or deletion of your account information by emailing{" "}
              <span className="font-medium">finqual.app@gmail.com</span>. We may need to retain certain records for legal,
              security, or operational reasons.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">7. Cookies</h2>
            <p className="text-slate-300">
              We may use cookies or similar technologies to keep the site functioning and to understand usage.
              If you prefer, you can control cookies through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">8. Changes to This Policy</h2>
            <p className="text-slate-300">
              We may update this Privacy Policy from time to time. We will post the updated version on this page.
              Continued use of the Service after changes take effect constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">9. Contact</h2>
            <p className="text-slate-300">
              Questions about privacy? Email{" "}
              <span className="font-medium">finqual.app@gmail.com</span>.
            </p>
          </section>

          <p className="text-slate-400 text-sm">
            Last updated: January 10, 2026
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            to="/terms"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-medium transition"
          >
            View Terms of Service
          </Link>

          <Link
            to="/docs"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-medium transition"
          >
            View documentation
          </Link>
        </div>
      </div>
    </ContentWrapper>
  );
}

export default PrivacyPage;
