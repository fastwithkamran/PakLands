const User = require("../models/user");
const Property = require("../models/property");
const catchAsyncErrors = require("../utils/catchAsyncErrors.js");
const ErrorHandler = require("../utils/ErrorHandler.js");

// Delete User Functionality
const handleUserDelete = catchAsyncErrors(async (req, res, next) => {
  try {
    const propertiesDelete = await Property.deleteMany({
      createdBy: req.params.id,
    });

    res.clearCookie("token", {
      path: "/",
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    const userDelete = await User.findByIdAndDelete(req.params.id);
    if (userDelete) {
      return res.status(200).json({ message: "Account Deleted Successfully" });
    } else {
      return res.status(404).json({ message: "User Not Found" });
    }
  } catch (error) {
    console.error("Error Deleting User Account ", error);
    return next(new ErrorHandler(error.message, error.statusCode || 500));
  }
});

module.exports = handleUserDelete;
