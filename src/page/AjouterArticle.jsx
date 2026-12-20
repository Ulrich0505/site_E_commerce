import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CATEGORIES = ['Informatique', 'Périphériques', 'Accessoires'];

export default function AjouterArticle({ onAddArticle }) {
  const navigate = useNavigate();
  const [nom, setNom] = useState('');
  const [categorie, setCategorie] = useState(CATEGORIES[0]);
  const [prix, setPrix] = useState('');
  const [description, setDescription] = useState('');
  const [erreurs, setErreurs] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const nouvellesErreurs = {};
    const prixNumerique = Number(prix);

    if (!nom.trim()) {
      nouvellesErreurs.nom = "Le nom de l'article est obligatoire.";
    }
    if (prix.trim() === '' || !Number.isFinite(prixNumerique) || prixNumerique <= 0) {
      nouvellesErreurs.prix = 'Veuillez saisir un prix valide (supérieur à 0).';
    }

    if (Object.keys(nouvellesErreurs).length > 0) {
      setErreurs(nouvellesErreurs);
      return;
    }

    onAddArticle({
      nom: nom.trim(),
      categorie,
      prix: prixNumerique,
      description: description.trim(),
    });
    navigate('/catalogue');
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20';

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-200">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">
        Ajouter un nouvel article
      </h1>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="nom"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Nom de l&apos;article
          </label>
          <input
            id="nom"
            type="text"
            autoFocus
            value={nom}
            onChange={(e) => {
              setNom(e.target.value);
              if (erreurs.nom) setErreurs((prev) => ({ ...prev, nom: '' }));
            }}
            placeholder="Ex: Souris"
            className={inputClass}
          />
          {erreurs.nom && (
            <p className="text-xs text-red-600 mt-1">{erreurs.nom}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="categorie"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Catégorie
          </label>
          <select
            id="categorie"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            className={inputClass}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="prix"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Prix (en FCFA)
          </label>
          <input
            id="prix"
            type="number"
            min="0"
            step="any"
            value={prix}
            onChange={(e) => {
              setPrix(e.target.value);
              if (erreurs.prix) setErreurs((prev) => ({ ...prev, prix: '' }));
            }}
            placeholder="Ex: 15000"
            className={inputClass}
          />
          {erreurs.prix && (
            <p className="text-xs text-red-600 mt-1">{erreurs.prix}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Description
          </label>
          <textarea
            id="description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Caractéristiques principales..."
            className={inputClass}
          />
        </div>

        <div className="flex items-center justify-end gap-4 pt-2">
          <Link
            to="/catalogue"
            className="text-slate-600 hover:text-slate-900 font-medium px-3 py-2 transition-colors"
          >
            Annuler
          </Link>
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            Enregistrer l&apos;article
          </button>
        </div>
      </form>
    </div>
  );
}
