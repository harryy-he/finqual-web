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
  const [rawData, setRawData] = useState("TEST"); // <-- store raw response for debugging

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sessionId = params.get("session_id");

    if (!sessionId) {
      setStatus("error");
      return;
    }

    const fetchKey = async () => {
      let attempts = 0;
      while (attempts < 5) {
        try {
          const res = await fetch(`${PRO_SUCCESS_ENDPOINT}${sessionId}`);
          const data = await res.json();
          
          setRawData(data); // <-- store the raw JSON

          if (data.api_key) {
            setApiKey(data.api_key);
            setStatus("success");
            return;
          }
        } catch (err) {
          console.error(err);
        }
        attempts++;
        await new Promise(r => setTimeout(r, 1000));
      }
      setStatus("error");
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

        {status === "success" && (
          <>
            <p className="text-slate-300 mb-6">
            Thanks for subscribing! Your API key will be generated automatically and emailed to you shortly.
            If there are any issues, please do not hesitate to email me at finqual.app@gmail.com
            </p>

            <SuccessData apiKey={apiKey} />
          </>
        )}

        {rawData && (
          <div className="bg-slate-800/40 border border-slate-700 rounded-xl p-4 mt-6 text-left text-sm text-slate-200">
            <strong>DEBUG: Raw response JSON</strong>
            <pre>{JSON.stringify(rawData, null, 2)}</pre>
          </div>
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
