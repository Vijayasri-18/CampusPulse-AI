import cors from "cors";
import express from "express";
import analyzeRouter from "./routes/analyze.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
  }),
);
app.use(express.json({ limit: "10kb" }));
app.use("/analyze", analyzeRouter);

app.use((error, _request, response, _next) => {
  if (error.status === 400) {
    return response.status(400).json({ error: "Request body must be valid JSON." });
  }

  console.error(error);
  return response
    .status(500)
    .json({ error: "An unexpected server error occurred." });
});

export default app;
