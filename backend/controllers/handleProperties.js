const Property = require("../models/property");

const catchAsyncErrors = require("../utils/catchAsyncErrors.js");
const ErrorHandler = require("../utils/ErrorHandler.js");

const { uploadToCloudinary, deleteFromCloudinary } = require("../multer");

const handleUserProperties = catchAsyncErrors(async (req, res, next) => {
  try {
    const id = req.params.id;

    const result = await Property.find({ createdBy: id })
      .select({
        _id: 1,
        title: 1,
        type: 1,
        province: 1,
        city: 1,
        price: 1,
        bedrooms: 1,
        bathrooms: 1,
        furnish: 1,
        propertyImages: { $slice: 1 },
      })
      .lean();
    return res.status(200).json(result);
  } catch (error) {
    console.error("Cannot Find User Properties ", error);
    return next(new ErrorHandler(error.message, error.statusCode || 500));
  }
});

const handleDeletePropety = catchAsyncErrors(async (req, res, next) => {
  try {
    const propertyData = await Property.findById(req.params.id);

    for (const image of propertyData.propertyImages) {
      const existImagePath = image.public_id;

      await deleteFromCloudinary(existImagePath);
    }

    const result = await Property.findByIdAndDelete(req.params.id);

    if (result) {
      return res.status(200).json({ message: "Property Deleted Successfully" });
    } else {
      return res.status(404).json({ message: "Property could not found" });
    }
  } catch (error) {
    console.error("Error Deleting Property", error);
    return next(new ErrorHandler(error.message, error.statusCode || 500));
  }
});

const handlePropertyPage = catchAsyncErrors(async (req, res, next) => {
  try {
    const result = await Property.findById(req.params.id)
      .select({
        type: 1,
        sell: 1,
        rent: 1,
        bedrooms: 1,
        bathrooms: 1,
        parking: 1,
        furnish: 1,
        title: 1,
        country: 1,
        province: 1,
        city: 1,
        area: 1,
        street: 1,
        price: 1,
        phone: 1,
        description: { $slice: 20 },
        propertyImages: { $slice: 5 },
        createdBy: 1,
      })
      .populate("createdBy", "fullName email avator")
      .lean();

    if (!result)
      return res
        .status(400)
        .json({ message: "Cannot Find Property Information" });

    return res.status(200).json(result);
  } catch (error) {
    console.error("Error Finding Listing", error);
    return next(new ErrorHandler(error.message, error.statusCode || 500));
  }
});

module.exports = {
  handleUserProperties,
  handleDeletePropety,
  handlePropertyPage,
};
