import mongoose from "mongoose";

export const connectDB = async (uri: string): Promise<void> => {
  if (!uri) {
    throw new Error("DB_URL is missing in environment variables");
  }

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected");
  });

  await mongoose.connect(uri);
  console.log("MongoDB connected");
};