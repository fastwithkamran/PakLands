const User = require("../models/user");
const Property = require("../models/property");
const catchAsyncErrors = require("../utils/catchAsyncErrors.js");
const ErrorHandler = require("../utils/ErrorHandler.js");
const { deleteFromCloudinary } = require("../multer");

// Delete User Functionality
const handleUserDelete = catchAsyncErrors(async (req, res, next) => {
  try {
    // deleting user properties
    const properties = await Property.find({
      createdBy: req.params.id,
    });

    if (properties && properties.length > 0) {
      for (const propertyData of properties)
        for (const image of propertyData.propertyImages) {
          const existImagePath = image.public_id;

          await deleteFromCloudinary(existImagePath);
        }
    }
    const propertiesDelete = await Property.deleteMany({
      createdBy: req.params.id,
    });

    // deleting user
    const userExist = await User.findById(req.params.id);

    if (userExist.avator.public_id)
      await deleteFromCloudinary(userExist.avator.public_id);

    const userDelete = await User.findByIdAndDelete(req.params.id);
    if (userDelete) {
      return res.status(200).json({ message: "Account Deleted Successfully" });
    } else {
      return res.status(404).json({ message: "User Not Found" });
    }

    // delete token
    res.clearCookie("token", {
      path: "/",
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });
  } catch (error) {
    console.error("Error Deleting User Account ", error);
    return next(new ErrorHandler(error.message, error.statusCode || 500));
  }
});

module.exports = handleUserDelete;
