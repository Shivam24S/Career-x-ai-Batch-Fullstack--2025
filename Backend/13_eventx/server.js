import express from "express";

const app = express();

app.use(express.json());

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
