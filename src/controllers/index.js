// Exportez tous vos contrôleurs depuis ce fichier
// Exemple:
// export { default as LivraisonController } from './livraison.controller.js';
// export { default as ClientController } from './client.controller.js';

// Exemple de contrôleur de base
export const baseController = {
  // Exemple de méthode
  getHealth: (req, res) => {
    res.json({ status: 'OK' });
  }
};

