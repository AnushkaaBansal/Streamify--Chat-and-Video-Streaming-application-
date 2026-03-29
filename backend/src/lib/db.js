import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    console.log("DEBUG: MONGO_URI value:", process.env.MONGO_URI);
    console.log("DEBUG: MONGO_URI type:", typeof process.env.MONGO_URI);
    console.log("DEBUG: MONGO_URI length:", process.env.MONGO_URI ? process.env.MONGO_URI.length : 'undefined');
    
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("Error in connecting to MongoDB", error);
    process.exit(1); // 1 means failure
  }
};
