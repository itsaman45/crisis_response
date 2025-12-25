import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./config/database.js";
import db from "./models/index.js";

dotenv.config();

const startServer = async () => {
  await connectDB();
  await db.sequelize.sync({ alter: true }); 
  console.log("📦 Database synced");

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
};

startServer();
