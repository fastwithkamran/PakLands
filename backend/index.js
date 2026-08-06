require("dotenv").config();
const cors = require("cors");

const express = require("express");
const mongoose = require("mongoose");

const cookieParser = require("cookie-parser");

const authRoute = require("./routers/auth");
const propertyRoute = require("./routers/property");
const locationRoute = require("./routers/location");
const profileRoute = require("./routers/profile");

const handleSeedLocations = require("./services/seedLocation");

const app = express();
const PORT = 8000;

const allowedOrigins = [
  "http://localhost:5173",
  "https://paklands-fastwithkamran.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PATCH", "DELETE"],
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    console.log("Using cached MongoDB connection");
    return;
  }

  try {
    const db = await mongoose.connect(process.env.MONGODB_URI);
    isConnected = db.connections[0].readyState;
    console.log("MongoDB Atlas Connected");

    await handleSeedLocations();
  } catch (err) {
    console.error("Database Connection Failed", err);
    throw err;
  }
};

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    res.status(500).json({ msg: "DataBase Connection Failed!" });
    console.error(error);
  }
});

app.use("/user", authRoute);
app.use("/property", propertyRoute);
app.use("/location", locationRoute);
app.use("/profile", profileRoute);

app.get("/api/health", (req, res) => {
  res.status(200).json({ msg: "Server is Active" });
});

module.exports = app;
