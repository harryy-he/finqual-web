import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';
import GalleryCard from '../components/gallery/GalleryCard';

export default function GalleryPage() {

  const galleryItems = [
    {
      title: "Visualizing Apple's financials with Finqual",
      description: "Learn how to fetch financial statements and create charts in Python.",
      to: "/gallery/visualizing-apple-financials",
    },
    {
      title: "Analysing Berkshire Hathaway's holdings with Finqual",
      description: "Learn how to break down and visualise Warren Buffett's investment decisions.",
      to: "/gallery/berkshire-hathaway-holdings",
    },
    // Add more items here
  ];

  return (
    <ContentWrapper>
      <Helmet>
        <title>Finqual API Gallery | Example Projects</title>
        <meta
          name="description"
          content="Explore example projects using Finqual API: visualize quarterly financials, insider activity, and 13-F holdings."
        />
        <link rel="canonical" href="https://finqual.app/gallery" />
      </Helmet>

      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold text-white mb-4">
          Finqual Gallery
        </h1>
        <p className="text-slate-300 mb-10 max-w-3xl">
          Get started using Finqual with these example projects and tutorials. Each project includes code snippets, charts, and step-by-step instructions to help you visualize financial data like a pro.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <GalleryCard key={index} {...item} />
          ))}
        </div>
      </div>
    </ContentWrapper>
  );
}