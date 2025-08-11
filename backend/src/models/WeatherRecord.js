import mongoose from "mongoose";

const DateRangeSchema = new mongoose.Schema(
  {
    start: { type: Date },
    end: { type: Date }
  },
  { _id: false }
);

const WeatherRecordSchema = new mongoose.Schema(
  {
    locationQuery: { type: String, required: true },
    resolvedName: { type: String },
    latitude: { type: Number },
    longitude: { type: Number },
    units: { type: String, enum: ["standard", "metric", "imperial"], default: "metric" },
    dateRange: DateRangeSchema,
    notes: { type: String },
    snapshot: {
      current: { type: mongoose.Schema.Types.Mixed },
      forecast: { type: mongoose.Schema.Types.Mixed }
    }
  },
  { timestamps: true }
);

export const WeatherRecord = mongoose.model("WeatherRecord", WeatherRecordSchema);
