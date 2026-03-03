import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';
import EndpointCard from '../components/docs/EndpointCard';
import ParamsTable from '../components/docs/ParamsTable';
import { DOCS_ENDPOINTS } from '../data/docsData';

function DocsEndpointPage() {
  const { slug } = useParams();

  const ep = useMemo(() => {
    const normalized = `/${slug}`;
    return DOCS_ENDPOINTS.find((e) => e.path === normalized);
  }, [slug]);

  if (!ep) {
    return (
      <ContentWrapper>
        <Helmet>
          <title>Docs Not Found | Finqual API</title>
          <meta name="robots" content="noindex" />
        </Helmet>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-semibold text-white mb-2">Endpoint not found</h1>
          <p className="text-slate-300 mb-6">
            That docs endpoint doesn't exist. Go back to the docs index.
          </p>
          <Link className="text-blue-400 hover:text-blue-300" to="/docs">
            ← Back to API Documentation
          </Link>
        </div>
      </ContentWrapper>
    );
  }

  const description = `Documentation for the Finqual ${ep.path} endpoint. ${ep.description} Includes parameters, example request, and example output.`;

  return (
    <ContentWrapper>
      <Helmet>
        <title>{`${ep.path} Endpoint | Finqual API Docs`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`https://finqual.app/docs${ep.path}`} />
      </Helmet>

      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link className="text-blue-400 hover:text-blue-300 text-sm" to="/docs">
            ← Back to API Documentation
          </Link>
        </div>

        <EndpointCard ep={ep} ParamsTable={ParamsTable} />
      </div>
    </ContentWrapper>
  );
}

export default DocsEndpointPage;
