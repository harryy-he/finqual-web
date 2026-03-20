// src/components/Gallery/GalleryCard.jsx
import { Link } from "react-router-dom";

export default function GalleryCard({ title, description, to }) {
  return (
    <Link
      to={to}
      className="block group border border-slate-700 rounded-xl p-6 transition-shadow hover:shadow-lg hover:border-slate-500"
    >
      <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-indigo-400">
        {title}
      </h2>
      <p className="text-slate-300">{description}</p>
    </Link>
  );
}