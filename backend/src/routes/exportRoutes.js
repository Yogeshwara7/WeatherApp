import { WeatherRecord } from "../models/WeatherRecord.js";
import { toCsv, toPdfStream } from "../utils/exporters.js";

export const exportJsonHandler = async (req, res, next) => {
  try {
    const records = await WeatherRecord.find({}).sort({ createdAt: -1 });
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Content-Disposition", "attachment; filename=weather.json");
    res.end(JSON.stringify(records, null, 2));
  } catch (e) {
    next(e);
  }
};

export const exportCsvHandler = async (req, res, next) => {
  try {
    const records = await WeatherRecord.find({}).sort({ createdAt: -1 });
    const csv = toCsv(records);
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=weather.csv");
    res.end(csv);
  } catch (e) {
    next(e);
  }
};

export const exportPdfHandler = async (req, res, next) => {
  try {
    const records = await WeatherRecord.find({}).sort({ createdAt: -1 });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=weather.pdf");
    toPdfStream(records, res);
  } catch (e) {
    next(e);
  }
};
