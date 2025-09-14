require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const transactionRoutes = require("./routes/transactionRoutes");

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ status: "Backend is running" });
});

app.use("/api/transactions", transactionRoutes);

const PORT = process.env.PORT || 2000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
