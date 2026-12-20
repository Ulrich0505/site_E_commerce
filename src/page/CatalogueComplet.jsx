import { Link } from 'react-router-dom';
import { formatPrix } from '../data/articles';

export default function CatalogueComplet({ articles }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Notre Catalogue</h1>
        <Link
          to="/catalogue/nouveau"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
        >
          + Nouvel article
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <div
            key={article.id}
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col"
          >
            <span className="inline-block self-start text-xs font-semibold uppercase tracking-wide text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full mb-3">
              {article.categorie}
            </span>
            <h2 className="text-lg font-bold text-slate-900 mb-2">
              {article.nom}
            </h2>
            <p className="text-slate-700 font-semibold mb-5">
              {formatPrix(article.prix)} FCFA
            </p>
            <Link
              to={`/catalogue/${article.id}`}
              className="mt-auto block w-full text-center bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 px-4 rounded-lg transition-colors"
            >
              Voir les détails
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
