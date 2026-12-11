import mongoose from "mongoose";

async function connectDB() {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI);

    console.log("db connected: ", connect.connection.host);

    return connect;
  } catch (error) {
    console.log("db connection error: ", error.message);
    throw error;
  }
}

export default connectDB;
