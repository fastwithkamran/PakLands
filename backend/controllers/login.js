const User = require("../models/user");
require("dotenv").config();

const catchAsyncErrors = require("../utils/catchAsyncErrors.js");
const ErrorHandler = require("../utils/ErrorHandler.js");

const handleUserLogin = catchAsyncErrors(async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Incorrect Password or Email" });

    if (!user.password) {
      return res
        .status(400)
        .json({ message: "Incorrect Login Method Requested" });
    }

    const token = await User.matchPasswordandGenerateToken(email, password);

    const { _id, fullName, avator } = user;

    return res
      .status(200)
      .cookie("token", token, {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 90 * 24 * 60 * 60 * 1000,
      })
      .json({ _id, fullName, email, avator });
  } catch (error) {
    if (error.message === "Incorrect Password or Email")
      return res.status(400).json({ message: "Incorrect Password or Email" });

    console.error("Error in Login Page ", error);
    return next(new ErrorHandler(error.message, error.statusCode || 500));
  }
});

module.exports = handleUserLogin;
