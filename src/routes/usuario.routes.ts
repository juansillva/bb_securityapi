import Router from 'express';
import {
    criarUsuario,
    login,
    obterUsuario,
    listarUsuarios,
    atualizarUsuario,
    deletarUsuario
} from '../controllers/usuario.controller';

const router = Router();

router.post('/criar', criarUsuario);
router.post('/login', login);
router.get('/listar', listarUsuarios);
router.get('/:id', obterUsuario);
router.put('/:id', atualizarUsuario);
router.delete('/:id', deletarUsuario);

export default router;