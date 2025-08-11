import { Router } from "express";
import {
  previewWeather,
  createWeather,
  listWeather,
  getWeather,
  updateWeather,
  deleteWeather
} from "../controllers/weatherController.js";
import { exportCsvHandler, exportJsonHandler, exportPdfHandler } from "./exportRoutes.js";

const router = Router();

router.get("/health", (req, res) => res.json({ ok: true }));

router.post("/weather/preview", previewWeather);
router.post("/weather", createWeather);
router.get("/weather", listWeather);
router.get("/weather/:id", getWeather);
router.put("/weather/:id", updateWeather);
router.delete("/weather/:id", deleteWeather);

router.get("/export/json", exportJsonHandler);
router.get("/export/csv", exportCsvHandler);
router.get("/export/pdf", exportPdfHandler);

export default router;
