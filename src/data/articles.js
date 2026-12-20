export const articlesInitiaux = [
  {
    id: 1,
    categorie: 'Informatique',
    nom: 'Ordinateur Portable Pro 14',
    prix: 450000,
    description:
      'Processeur rapide, 16 Go de RAM et SSD 512 Go, idéal pour le développement.',
  },
  {
    id: 2,
    categorie: 'Périphériques',
    nom: 'Écran IPS 27 pouces',
    prix: 135000,
    description:
      'Dalle IPS Full HD aux couleurs fidèles, bords fins et protection anti-lumière bleue pour un confort visuel optimal.',
  },
  {
    id: 3,
    categorie: 'Accessoires',
    nom: 'Clavier Mécanique Sans Fil',
    prix: 45000,
    description:
      'Switches tactiles silencieux, rétroéclairage discret et connexion Bluetooth longue autonomie pour une frappe fluide.',
  },
];

export function formatPrix(prix) {
  const [entier, decimale] = String(Number(prix)).split('.');
  const formate = entier.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return decimale ? `${formate},${decimale}` : formate;
}
