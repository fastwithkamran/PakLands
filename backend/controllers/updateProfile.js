const User = require("../models/user");
const { createHmac, randomBytes } = require("crypto");

const catchAsyncErrors = require("../utils/catchAsyncErrors.js");
const ErrorHandler = require("../utils/ErrorHandler.js");
const { uploadToCloudinary, deleteFromCloudinary } = require("../multer");

const handleUpdateProfile = catchAsyncErrors(async (req, res, next) => {
  try {
    const id = req.params.id;

    let { fullName, email } = req.body;

    const userExist = await User.findById(id);

    if (!userExist) return next(new ErrorHandler("User doesnt exists!", 400));

    if (email) {
      const emailDuplicate = await User.findOne({ email });
      if (emailDuplicate)
        return next(new ErrorHandler("This Email is already in use!", 400));
    }

    const updateData = { fullName, email };

    if (req.file) {
      if (userExist.avator.public_id) {
        await deleteFromCloudinary(userExist.avator.public_id);
      }

      const uploadImage = await uploadToCloudinary(
        req.file.buffer,
        req.file.originalname,
      );

      const avatorData = {
        public_id: uploadImage.public_id,
        url: uploadImage.url,
      };

      updateData.avator = avatorData;
    }

    const user = await User.findByIdAndUpdate(id, updateData, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!user) return next(new ErrorHandler("User not exits", 400));

    const userData = user.toObject();

    return res.status(200).json({
      _id: userData._id,
      fullName: userData.fullName,
      email: userData.email,
      avator: userData.avator,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const field = Object.keys(error.errors)[0];
      return res.status(400).json({ message: error.errors[field].message });
    }

    console.error("Error Updating Profile ", error);
    return next(new ErrorHandler(error.message, error.statusCode || 500));
  }
});

const handleUpdatePassword = catchAsyncErrors(async (req, res, next) => {
  try {
    const id = req.params.userId;
    const { currentpassword, newpassword } = req.body;

    const user = await User.findById(id);

    if (!user) return res.status(400).json({ message: "User not found" });

    const salt = user.salt;
    const hashedpassword = user.password;

    const userProvidedHash = createHmac("sha256", salt)
      .update(currentpassword)
      .digest("hex");

    if (hashedpassword != userProvidedHash)
      return res.status(400).json({ message: "Incorrect Current Password" });

    const newHashedPassword = createHmac("sha256", salt)
      .update(newpassword)
      .digest("hex");

    const userPasswordUpdate = await User.findByIdAndUpdate(
      id,
      { password: newHashedPassword },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!userPasswordUpdate)
      return res.status(400).json({ message: "Password could not be updated" });

    return res.status(200).json({ message: "Password Updated" });
  } catch (error) {
    console.error("Error Updating Password ", error);
    return next(new ErrorHandler(error.message, error.statusCode || 500));
  }
});

module.exports = { handleUpdateProfile, handleUpdatePassword };
