import mongoose from "mongoose";

let cachedPromise = null;

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error("⚠️ MONGO_URI environment variable is missing!");
    return null;
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
      .catch((error) => {
        cachedPromise = null;
        throw error;
      });
  }

  try {
    const conn = await cachedPromise;
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error("⚠️ DB Connection Error:", error.message);
    console.log("👉 Make sure your IP is whitelisted in MongoDB Atlas: Network Access -> Add IP -> 0.0.0.0/0");
    return null;
  }
};

export default connectDB;