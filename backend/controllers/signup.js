const User = require("../models/user");
const { createTokenForUser } = require("../services/auth");
require("dotenv").config();

const catchAsyncErrors = require("../utils/catchAsyncErrors.js");
const ErrorHandler = require("../utils/ErrorHandler.js");
const { uploadToCloudinary } = require("../multer");

const handleUserSignUp = catchAsyncErrors(async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;

    const emailDuplicate = await User.findOne({ email });
    if (emailDuplicate)
      return res.status(400).json({ message: "This Email is already in use" });

    let data = { fullName, email, password };

    const uploadAvator = async () => {
      const uploadImage = await uploadToCloudinary(
        req.file.buffer,
        req.file.originalname,
      );

      const avator = {
        public_id: uploadImage.public_id,
        url: uploadImage.url,
      };

      return avator;
    };

    const avatorUrl = req.file
      ? await uploadAvator()
      : {
          url: "https://res.cloudinary.com/hodumcas/image/upload/v1787381913/avator_bk5xnx.jpg",
        };

    data.avator = avatorUrl;

    const user = await User.create(data);
    const { _id, avator } = user;

    const token = createTokenForUser(user);

    return res
      .status(201)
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

    if (error.name === "ValidationError") {
      const field = Object.keys(error.errors)[0];
      return res.status(400).json({ message: error.errors[field].message });
    }

    console.error("Error in SignUp ", error);
    return next(new ErrorHandler(error.message, error.statusCode || 500));
  }
});

const handleGoogleAuth = catchAsyncErrors(async (req, res, next) => {
  try {
    const { fullName, email } = req.body;

    let user = await User.findOne({ email });
    // check if user already exists and want to login
    if (!user) {
    const avatorData = {
        public_id: null,
        url: req.body.avator,
      };

      user = await User.create({
        fullName,
        email,
        avator: avatorData,
      });
    }

    const { _id, avator } = user;

    const token = await createTokenForUser(user);

    return res
      .status(201)
      .cookie("token", token, {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 90 * 24 * 60 * 60 * 1000,
      })
      .json({ _id, fullName, email, avator });
  } catch (error) {
    if (error.name === "ValidationError") {
      const field = Object.keys(error.errors)[0];
      return res.status(400).json({ message: error.errors[field].message });
    }

    console.error("Error in Google SignUp ", error);
    return next(new ErrorHandler(error.message, error.statusCode || 500));
  }
});

module.exports = { handleUserSignUp, handleGoogleAuth };
