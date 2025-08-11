import mongoose from "mongoose";

export async function connectDatabase(mongoUri) {
  try {
    await mongoose.connect(mongoUri);
    console.log("[db] connected");
  } catch (error) {
    console.error("[db] connection error:", error.message);
    process.exit(1);
  }
}
