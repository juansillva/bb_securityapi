import { Router } from "express";
import * as golpebaseController from "../controllers/golpebase.controller";

const router = Router();


router.post("/", golpebaseController.criarGolpeBase); // POST /api/golpes
router.get("/", golpebaseController.listarGolpes); // GET /api/golpes
router.get("/:id", golpebaseController.obterGolpe); // GET /api/golpes/:id
router.put("/:id", golpebaseController.atualizarGolpe); // PUT /api/golpes/:id
router.delete("/:id", golpebaseController.deletarGolpe); // DELETE /api/golpes/:id

export default router;
