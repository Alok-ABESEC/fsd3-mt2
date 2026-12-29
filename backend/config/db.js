import mongoose from "mongoose";

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is not defined in environment variables");
  }

  const conn = await mongoose.connect(mongoUri, {
    dbName: "CampusLostFoundDB",
  });

  console.log(
    `MongoDB Connected: ${conn.connection.host} (DB: ${conn.connection.name})`,
  );
  return conn;
};

export default connectDB;
