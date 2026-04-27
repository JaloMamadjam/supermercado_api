import express from 'express';
import {
  criarLoja,
  listarLojas,
  atualizarLoja,
  deletarLoja,
  buscarLojaPorId
} from '../controllers/lojasController.js';

const router = express.Router();

router.get('/lojas', listarLojas);
router.get('/lojas/:id', buscarLojaPorId);
router.post('/lojas', criarLoja);
router.put('/lojas/:id', atualizarLoja);
router.delete('/lojas/:id', deletarLoja);

export default router;