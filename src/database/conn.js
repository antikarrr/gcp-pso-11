import mongoose from "mongoose";

const connectMongo = async () => {
  console.log("MONGO_CONNECTION:", process.env.MONGO_CONNECTION);
  try {
    const { connection } = await mongoose.connect(process.env.MONGO_CONNECTION);
    if (connection.readyState == 1) {
      console.log("Database Connected");
    }
  } catch (errors) {
    return Promise.reject(errors);
  }
};

export default connectMongo;