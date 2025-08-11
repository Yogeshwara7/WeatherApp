import { z } from "zod";
import { WeatherRecord } from "../models/WeatherRecord.js";
import { geocodeLocation, reverseGeocode, fetchCurrent, fetchForecast } from "../services/openWeatherClient.js";

const baseSchema = z.object({
  units: z.enum(["standard", "metric", "imperial"]).optional().default("metric"),
  dateRange: z.object({
    start: z.coerce.date().optional(),
    end: z.coerce.date().optional()
  }).optional(),
  notes: z.string().max(2000).optional()
});

const createSchema = baseSchema.and(
  z.object({
    location: z.string().min(1).optional(),
    lat: z.number().optional(),
    lon: z.number().optional()
  }).refine(d => d.location || (typeof d.lat === "number" && typeof d.lon === "number"), {
    message: "Provide location or lat/lon"
  })
);

const updateSchema = baseSchema.partial().and(
  z.object({
    location: z.string().optional(),
    lat: z.number().optional(),
    lon: z.number().optional()
  })
);

async function resolveCoords(input) {
  if (input.location) {
    const geo = await geocodeLocation(input.location);
    return { ...geo, locationQuery: input.location };
  }
  const { resolvedName } = await reverseGeocode(input.lat, input.lon).catch(() => ({ resolvedName: "" }));
  return {
    latitude: input.lat,
    longitude: input.lon,
    resolvedName,
    locationQuery: input.location || resolvedName || `${input.lat},${input.lon}`
  };
}

async function buildSnapshot({ latitude, longitude, units }) {
  const [current, forecast] = await Promise.all([
    fetchCurrent(latitude, longitude, units),
    fetchForecast(latitude, longitude, units)
  ]);
  return { current, forecast };
}

export const previewWeather = async (req, res, next) => {
  try {
    const body = createSchema.parse(req.body);
    const coords = await resolveCoords(body);
    const snapshot = await buildSnapshot({ latitude: coords.latitude, longitude: coords.longitude, units: body.units });
    res.json({ ...coords, units: body.units, snapshot });
  } catch (err) {
    next(err);
  }
};

export const createWeather = async (req, res, next) => {
  try {
    const body = createSchema.parse(req.body);
    const coords = await resolveCoords(body);
    const snapshot = await buildSnapshot({ latitude: coords.latitude, longitude: coords.longitude, units: body.units });
    const record = await WeatherRecord.create({
      locationQuery: coords.locationQuery,
      resolvedName: coords.resolvedName,
      latitude: coords.latitude,
      longitude: coords.longitude,
      units: body.units,
      dateRange: body.dateRange,
      notes: body.notes,
      snapshot
    });
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
};

export const listWeather = async (req, res, next) => {
  try {
    const { q, limit = 50, skip = 0 } = req.query;
    const filter = q ? { $or: [{ resolvedName: new RegExp(q, "i") }, { locationQuery: new RegExp(q, "i") }] } : {};
    const records = await WeatherRecord.find(filter).sort({ createdAt: -1 }).skip(Number(skip)).limit(Number(limit));
    res.json(records);
  } catch (err) {
    next(err);
  }
};

export const getWeather = async (req, res, next) => {
  try {
    const record = await WeatherRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ error: "Not found" });
    res.json(record);
  } catch (err) {
    next(err);
  }
};

export const updateWeather = async (req, res, next) => {
  try {
    const body = updateSchema.parse(req.body);
    const record = await WeatherRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ error: "Not found" });

    let coords = null;
    let units = record.units;
    let shouldRefetch = false;

    if (body.units && body.units !== record.units) {
      units = body.units;
      shouldRefetch = true;
    }

    if (body.location || (typeof body.lat === "number" && typeof body.lon === "number")) {
      coords = await resolveCoords(body);
      record.locationQuery = coords.locationQuery;
      record.resolvedName = coords.resolvedName;
      record.latitude = coords.latitude;
      record.longitude = coords.longitude;
      shouldRefetch = true;
    }

    if (body.notes !== undefined) record.notes = body.notes;
    if (body.dateRange !== undefined) record.dateRange = body.dateRange;
    record.units = units;

    if (shouldRefetch) {
      const snapshot = await buildSnapshot({
        latitude: record.latitude,
        longitude: record.longitude,
        units
      });
      record.snapshot = snapshot;
    }

    await record.save();
    res.json(record);
  } catch (err) {
    next(err);
  }
};

export const deleteWeather = async (req, res, next) => {
  try {
    const result = await WeatherRecord.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};
