const { Router } = require("express");
const router = Router();

require("dotenv").config();

const { upload } = require("../multer.js");

const catchAsyncErrors = require("../utils/catchAsyncErrors.js");
const ErrorHandler = require("../utils/ErrorHandler.js");

const handleUserLogin = require("../controllers/login.js");
const {
  handleUserSignUp,
  handleGoogleAuth,
} = require("../controllers/signup.js");

router.post("/signup", upload.single("avator"), handleUserSignUp);
router.post("/login", upload.none(), handleUserLogin);
router.post("/google", handleGoogleAuth);

const {
  checkForAuthenticationCookie,
} = require("../middlewares/authentication");

router.get(
  "/verify-auth",
  checkForAuthenticationCookie("token"),
  (req, res) => {
    return res.status(200).json({ message: "Success" });
  },
);

router.get(
  "/logout",
  catchAsyncErrors(async (req, res, next) => {
    try {
      res.clearCookie("token", {
        path: "/",
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
      });

      return res.status(200).json({ message: "Logout Success" });
    } catch (error) {
      console.error(error);
      return next(new ErrorHandler(error.message, error.statusCode || 500));
    }
  }),
);

const handleUserDelete = require("../controllers/delete");
router.delete("/delete/:id", handleUserDelete);

module.exports = router;
