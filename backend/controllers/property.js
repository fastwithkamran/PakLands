const Property = require("../models/property");

const catchAsyncErrors = require("../utils/catchAsyncErrors.js");
const ErrorHandler = require("../utils/ErrorHandler.js");
const { uploadToCloudinary } = require("../multer");

const handleCreateProperty = catchAsyncErrors(async (req, res, next) => {
  try {
    const {
      type,
      title,
      price,
      description,
      country,
      province,
      city,
      area,
      street,
      phone,
      sell,
      rent,
      bedrooms,
      bathrooms,
      parking,
      furnish,
    } = req.body;

    const userId = req.user;
    const createdBy = userId._id;

    let propertyImages = [];

    const files = req.files;
    propertyImages = await Promise.all(
      files.map(async (file) => {
        const result = await uploadToCloudinary(file.buffer, file.originalname);

        return { public_id: result.public_id, url: result.secure_url };
      }),
    );

    const propertyData = {
      type,
      title,
      price,
      description,
      country,
      province,
      city,
      area,
      street,
      sell,
      rent,
      bedrooms,
      bathrooms,
      parking,
      furnish,
      propertyImages,
    };

    if (phone !== "null") {
      const phoneDuplicate = await Property.findOne({ phone: phone });
      if (phoneDuplicate)
        return res
          .status(400)
          .json({ message: "This Phone is already in use" });

      propertyData.phone = phone;
    }

    const property = await Property.create({
      ...propertyData,
      createdBy,
    });

    return res.status(201).json({ message: "Property Advertisement Created" });
  } catch (error) {
    console.error("Error Property Creation ", error);
    return next(new ErrorHandler(error.message, error.statusCode || 500));
  }
});

module.exports = handleCreateProperty;
