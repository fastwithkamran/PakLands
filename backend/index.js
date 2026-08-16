require("dotenv").config();
const cors = require("cors");

const express = require("express");
const mongoose = require("mongoose");

const cookieParser = require("cookie-parser");
const ErrorHandler = require("./middlewares/error.js");

const app = express();
const PORT = 8000;

// CORS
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

// Connect DB
const connectDB = async () => {
  // already connected
  if (mongoose.connection.readyState === 1) {
    return;
  }

  // waiting for connection if succcess then resolve else reject
  if (mongoose.connection.readyState === 2) {
    await new Promise((resolve, reject) => {
      mongoose.connection.once("connected", resolve);
      mongoose.connection.once("error", reject);
    });
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      // if db not connected throw error immediately instead of waiting 10 sec
      bufferCommands: false,
      // wait atmost 5 sec to find a mongodb server
      serverSelectionTimeoutMS: 5000,
      // wait maximum 10 sec for query response
      socketTimeoutMS: 10000,
    });

    console.log("MongoDB Connected");
  } catch (err) {
    console.error("MongoDB Connection failed", err.message);
    throw err;
  }
};

// handling synchronous uncaught Exceptions
process.on("uncaughtException", (err) => {
  console.error(`Error: ${err.message}\nServer Shut Down!!`);
  if (process.env.NODE_ENV !== "production") {
    process.exit(1);
  }
});

// unhandle promise rejection
process.on("unhandledRejection", (err) => {
  console.error(`unhandledRejection Error, ${err.message}`);

  if (process.env.NODE_ENV !== "production") {
    process.exit(1);
  }
});

// Fetch location from geoJson if not saved
const handleSeedLocations = require("./services/seedLocation");

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    res.status(500).json({ message: "DataBase Connection Failed!" });
    console.error(error);
  }
});

app.get("/", (req, res) => {
  res.send("Backend Connected Successfully!");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ message: "Server is Active" });
});

const authRoute = require("./routers/auth");
const propertyRoute = require("./routers/property");
const locationRoute = require("./routers/location");
const profileRoute = require("./routers/profile");

app.use("/api/user", authRoute);
app.use("/api/property", propertyRoute);
app.use("/api/location", locationRoute);
app.use("/api/profile", profileRoute);

// error handling
app.use(ErrorHandler);

if (process.env.NODE_ENV !== "production") {
  // Local Host
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
} else {
  module.exports = app; // Vercel
}
