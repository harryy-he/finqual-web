import { Link } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';

function TermsPage() {
  return (
    <ContentWrapper>
      <Helmet>
        <title>Terms of Service | Finqual</title>
        <meta
          name="description"
          content="Finqual Terms of Service. Read our terms for using the Finqual API and website."
        />
        <link rel="canonical" href="https://finqual.app/terms" />
      </Helmet>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-semibold text-white mb-3">Terms of Service</h1>
        <p className="text-slate-300 mb-8">
          These Terms of Service ("Terms") govern your access to and use of the Finqual website and API service
          (the "Service"). By accessing or using the Service, you agree to these Terms. If you do not agree,
          do not use the Service.
        </p>

        <div className="text-left space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-white mb-2">1. The Service</h2>
            <p className="text-slate-300">
              Finqual provides programmatic access to fundamental financial data for US-listed equities,
              including financial statements and derived metrics. The Service may change over time, and we
              may add, remove, or modify features, endpoints, or limits.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">2. Accounts and API Keys</h2>
            <p className="text-slate-300">
              You are responsible for safeguarding your API key(s). Do not share your keys publicly. You are
              responsible for all activity that occurs using your keys, including any usage by third parties
              with access to your credentials.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">3. Plans, Billing, and Refunds</h2>
            <p className="text-slate-300">
              Paid plans are billed in advance and renew automatically unless canceled. Fees are generally
              non-refundable except where required by law. If you believe you were charged in error, contact
              us and we'll review your request.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">4. Acceptable Use</h2>
            <p className="text-slate-300 mb-3">
              You agree not to misuse the Service. This includes (but is not limited to):
            </p>
            <ul className="list-disc pl-6 text-slate-300 space-y-2">
              <li>Attempting to bypass rate limits, quotas, or access restrictions.</li>
              <li>Reverse engineering, scraping, or extracting data in a way that exceeds your plan limits.</li>
              <li>Using the Service to disrupt, harm, or interfere with the Service or other users.</li>
              <li>Sharing, reselling, sublicensing, or redistributing the data or API access except as permitted under your plan.</li>
              <li>Using the Service for unlawful purposes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">5. Data License and Redistribution</h2>
            <p className="text-slate-300">
              The Service provides access to datasets and responses that are owned or licensed by Finqual and
              made available to you under these Terms. Unless your plan explicitly allows it in writing,
              you may not resell, sublicense, or redistribute the data (including via a competing API, data
              feed, or downloadable dataset). You may use the data internally within your application(s) or
              research workflows consistent with your plan.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">6. Rate Limits and Quotas</h2>
            <p className="text-slate-300">
              Your use of the Service may be subject to rate limits, quotas, or usage caps depending on your
              plan. We may enforce or adjust these limits to protect reliability and prevent abuse.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">7. Availability and Support</h2>
            <p className="text-slate-300">
              We aim to keep the Service available and reliable, but we do not guarantee uninterrupted
              availability. Maintenance, outages, or third-party issues may occur. For support, email{" "}
              <span className="font-medium">finqual.app@gmail.com</span>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">8. Disclaimer</h2>
            <p className="text-slate-300">
              The Service is provided for informational purposes only and does not constitute investment,
              legal, or tax advice. The Service is provided "as is" and "as available" without warranties of
              any kind. You are solely responsible for how you use the data and any decisions you make based
              on it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">9. Limitation of Liability</h2>
            <p className="text-slate-300">
              To the maximum extent permitted by law, Finqual will not be liable for any indirect, incidental,
              special, consequential, or punitive damages, or for any loss of profits, revenue, data, or
              goodwill arising from or related to your use of the Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">10. Termination</h2>
            <p className="text-slate-300">
              We may suspend or terminate access to the Service if you violate these Terms or if we need to
              protect the Service or other users. You may stop using the Service at any time.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">11. Changes to These Terms</h2>
            <p className="text-slate-300">
              We may update these Terms from time to time. If we make material changes, we will update this
              page. Continued use of the Service after changes take effect constitutes acceptance of the
              updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">12. Contact</h2>
            <p className="text-slate-300">
              Questions about these Terms? Email{" "}
              <span className="font-medium">finqual.app@gmail.com</span>.
            </p>
          </section>

          <p className="text-slate-400 text-sm">
            Last updated: January 10, 2026
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            to="/privacy"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-medium transition"
          >
            View Privacy Policy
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

export default TermsPage;
