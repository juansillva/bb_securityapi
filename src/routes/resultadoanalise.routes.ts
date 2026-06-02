import { Router } from "express";
import * as resultadoAnaliseController from "../controllers/resultadoanalise.controller";

const router = Router();

// Rotas para Resultados de Análise
router.get("/", resultadoAnaliseController.listarResultados); // GET /api/resultados
router.get("/:id", resultadoAnaliseController.obterResultado); // GET /api/resultados/:id
router.get("/analise/:analise_id", resultadoAnaliseController.obterResultadosPorAnalise); // GET /api/resultados/analise/:analise_id
router.get("/nivel/:nivel_risco", resultadoAnaliseController.listarResultadosPorNivel); // GET /api/resultados/nivel/:nivel_risco
router.delete("/:id", resultadoAnaliseController.deletarResultado); // DELETE /api/resultados/:id

export default router;
