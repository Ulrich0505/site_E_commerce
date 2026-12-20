import { Link, useParams } from 'react-router-dom';
import { formatPrix } from '../data/articles';

export default function ArticleDetail({ articles }) {
  const { id } = useParams();
  const article = articles.find((item) => String(item.id) === id);

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 mb-3">
          Article introuvable
        </h1>
        <p className="text-slate-600 mb-6">
          Cet article n&apos;existe pas ou a été supprimé.
        </p>
        <Link
          to="/catalogue"
          className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
        >
          ← Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-200">
      <span className="inline-block text-xs font-semibold uppercase tracking-wide text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full mb-4">
        {article.categorie}
      </span>
      <h1 className="text-3xl font-bold text-slate-900 mb-3">{article.nom}</h1>
      <p className="text-2xl font-bold text-emerald-600 mb-6">
        {formatPrix(article.prix)} FCFA
      </p>
      <hr className="border-slate-200 mb-6" />
      <p className="text-slate-600 leading-relaxed mb-8">
        {article.description || 'Aucune description fournie.'}
      </p>
      <Link
        to="/catalogue"
        className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
      >
        ← Retour au catalogue
      </Link>
    </div>
  );
}
