import express from 'express';
// Importez vos routes ici
// import livraisonRoutes from './livraison.routes.js';
// import clientRoutes from './client.routes.js';

const router = express.Router();

// Route de santé
router.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'API fonctionnelle'
  });
});

// Ajoutez vos routes ici
// router.use('/livraisons', livraisonRoutes);
// router.use('/clients', clientRoutes);

export default router;

