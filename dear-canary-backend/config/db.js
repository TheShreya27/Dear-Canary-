import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error("⚠️ DB Connection Error:", error.message);
    console.log("👉 Make sure your IP is whitelisted in MongoDB Atlas: Network Access -> Add IP -> 0.0.0.0/0");
  }
};

export default connectDB;