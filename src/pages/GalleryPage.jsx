import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';
import RevenueNetIncomeChart from '../components/gallery/RevenueNetIncomeChart';
import BerkshirePositions from '../components/gallery/BerkshirePositions';

function GalleryPage() {
  return (
    <ContentWrapper>
      <Helmet>
        <title>Finqual API Gallery | Example Projects</title>
        <meta
          name="description"
          content="Explore example projects using Finqual API: visualize quarterly financials, insider activity, and 13-F holdings."
        />
        <link rel="canonical" href="https://finqual.app/gallery" />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Finqual" />
        <meta property="og:url" content="https://finqual.app/gallery" />
        <meta property="og:title" content="Finqual API Gallery | Example Projects" />
        <meta
          property="og:description"
          content="Explore example projects using Finqual API: visualize quarterly financials, insider activity, and 13-F holdings."
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Finqual API Gallery | Example Projects" />
        <meta
          name="twitter:description"
          content="Explore example projects using Finqual API: visualize quarterly financials, insider activity, and 13-F holdings."
        />
      </Helmet>

      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold text-white mb-4">Finqual API Example Projects</h1>
        <p className="text-slate-300 mb-10 max-w-3xl">
          This is WIP - check back soon for interactive charts and dashboards showcasing the power of Finqual.
        </p>

        <div className="grid grid-cols-1 gap-10">
          {/*
          <RevenueNetIncomeChart ticker="AAPL" />

          //<BerkshirePositions />
          */}
          
        </div>
      </div>
    </ContentWrapper>
  );
}

export default GalleryPage;