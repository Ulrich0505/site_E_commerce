import { useState } from 'react';
import Accueil from './page/Accueil';
import Catalogue from './page/Catalogue';
import Contact from './page/Contact';
import CatalogueComplet from './page/CatalogueComplet';
import ArticleDetail from './page/ArticleDetail';
import AjouterArticle from './page/AjouterArticle';
import PageTransition from './components/PageTransition';
import './fade.css';
import { articlesInitiaux } from './data/articles';
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
export default function App() {
  const [articles, setArticles] = useState(articlesInitiaux);

  function handleAddArticle(nouvelArticle) {
    setArticles((prev) => [
      ...prev,
      { id: Math.max(0, ...prev.map((a) => a.id)) + 1, ...nouvelArticle },
    ]);
  }

  const navLinkClass = ({ isActive }) =>
    isActive ? 'text-emerald-400 font-semibold' : 'hover:text-emerald-300 transition-colors';

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="text-xl font-bold text-emerald-400">
              MonApp
            </Link>
            <div className="flex gap-6">
              <NavLink to="/" end className={navLinkClass}>Accueil</NavLink>
              <NavLink to="/catalogue" className={navLinkClass}>Catalogue</NavLink>
              <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
            </div>
          </div>
        </nav>
        <main className='max-w-4xl px-5 py-10'>
          <PageTransition>
            <Routes>
              <Route path="/" element={<Accueil />} />
              <Route path="/catalogue" element={<CatalogueComplet articles={articles} />} />
              <Route path="/catalogue/nouveau" element={<AjouterArticle onAddArticle={handleAddArticle} />} />
              <Route path="/catalogue/:id" element={<ArticleDetail articles={articles} />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </PageTransition>
        </main>
      </div>
    </BrowserRouter>
  );
}