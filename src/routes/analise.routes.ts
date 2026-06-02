import Router from 'express';
import { enviarAnalise, listarAnalises, obterAnalise, deletarAnalise } from '../controllers/analise.controller';

const router = Router();

router.post('/enviar', enviarAnalise);
router.get('/listar', listarAnalises);
router.get('/:id', obterAnalise);
router.delete('/:id', deletarAnalise);

export default router;