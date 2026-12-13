import { Router } from "express";
import * as controller from "../controllers/kategoriController.js";
import { periksaId, periksaKategori } from "../middlewares/validator.js";

const router = Router();
router.param("id", periksaId);
router.get("/", controller.daftar);
router.post("/", periksaKategori, controller.tambah);
router.get("/:id", controller.detail);
router.put("/:id", periksaKategori, controller.ubah);
router.delete("/:id", controller.hapus);
export default router;
