import { Link } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';

function SuccessPage() {
  return (
    <ContentWrapper>
      <Helmet>
        <title>Payment Successful | Finqual</title>
        <meta
          name="description"
          content="Your payment to Finqual was successful. Your API key will be generated and emailed shortly."
        />
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-3xl font-semibold text-white mb-3">Payment successful</h1>
        <p className="text-slate-300 mb-8">
          Thanks for subscribing! Your API key will be generated automatically and emailed to you shortly.
          If there are any issues, please do not hesitate to email me at finqual.app@gmail.com
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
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
