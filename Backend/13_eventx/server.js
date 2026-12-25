import express from "express";
import connectDB from "./config/db.js";
import UserRoute from "./src/features/users/user.route.js";

import dotenv from "dotenv";

dotenv.config({ path: "./.env" });
const app = express();

app.use(express.json());
app.use("/user", UserRoute);
app.get("/", (req, res) => {
  res.json("Hello from Server");
});

app.use((req, res, next) => {
  next("requested Route not found", 404);
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    throw new Error(error.message);
  }

  res
    .status(error.statusCode || 500)
    .json({ message: error.message || "internal server error" });
});

const port = process.env.PORT || 5001;

async function startServer() {
  try {
    const connect = await connectDB();

    if (!connect) {
      throw new Error("Failed to connect DB");
    }
    app.listen(port, (err) => {
      if (err) {
        throw new Error(err.message);
      }
      console.log(`server is running on port ${port}`);
    });
  } catch (error) {
    console.log(error.log);
    process.exit(1);
  }
}
startServer();
