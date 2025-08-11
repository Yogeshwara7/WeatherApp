import dotenv from "dotenv";
dotenv.config();

export const env = {
  PORT: process.env.PORT || "5000",
  MONGODB_URI: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/weatherapp",
  OPENWEATHER_API_KEY: process.env.OPENWEATHER_API_KEY || "",
  NODE_ENV: process.env.NODE_ENV || "development"
};
