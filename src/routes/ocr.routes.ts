import { Router } from "express";
import * as ocrController from "../controllers/ocr.controller";

const router = Router();

// Rotas para OCR
router.post("/processar", ocrController.processarOCR); // POST /api/ocr/processar
router.get("/", ocrController.listarOCRs); // GET /api/ocr
router.get("/:id", ocrController.obterOCR); // GET /api/ocr/:id
router.get("/analise/:analise_id", ocrController.obterOCRPorAnalise); // GET /api/ocr/analise/:analise_id
router.delete("/:id", ocrController.deletarOCR); // DELETE /api/ocr/:id

export default router;
