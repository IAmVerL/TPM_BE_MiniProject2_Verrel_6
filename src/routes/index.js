import { Router } from "express";
import kategori from "./kategoriRoutes.js";
import laporan from "./laporanRoutes.js";

const router = Router();
router.use("/kategori", kategori);
router.use("/laporan", laporan);
export default router;
