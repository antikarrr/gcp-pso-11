import mongoose from "mongoose";

console.log("conn.js loaded, MONGO_CONNECTION:", process.env.MONGO_CONNECTION);

const connectMongo = async () => {
  console.log("connectMongo called");
  try {
    const { connection } = await mongoose.connect(process.env.MONGO_CONNECTION);
    if (connection.readyState == 1) {
      console.log("Database Connected");
    }
  } catch (errors) {
    console.log("Connection error:", errors);
    return Promise.reject(errors);
  }
};

export default connectMongo;