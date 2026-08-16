const { Router } = require("express");
const router = Router();

const catchAsyncErrors = require("../utils/catchAsyncErrors.js");
const ErrorHandler = require("../utils/ErrorHandler.js");

const Location = require("../models/location");

router.get(
  "/get-provinces",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const provincesList = await Location.distinct("province");

      if (!provincesList || provincesList.length === 0)
        return res.status(404).json({ message: "Cannot Get Provinces" });

      res.status(200).json(provincesList);
    } catch (error) {
      console.error("Cannot Get Provinces ", error);
      return next(new ErrorHandler(error.message, error.statusCode || 500));
    }
  }),
);

router.get(
  "/get-cities",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const { provinceName } = req.query;

      if (!provinceName || provinceName.length === 0)
        return res.status(404).json({ message: "Province not found" });

      const cities = await Location.find({ province: provinceName }).distinct(
        "city",
      );

      res.status(200).json(cities);
    } catch (error) {
      console.error("Cannot Get Cities ", error);
      return next(new ErrorHandler(error.message, error.statusCode || 500));
    }
  }),
);

router.get(
  "/get-areas",
  catchAsyncErrors(async (req, res, next) => {
    try {
      const { cityName } = req.query;

      if (!cityName || cityName.length === 0)
        return res.status(404).json({ message: "City Not Found" });

      const areas = await Location.find({ city: cityName }).distinct("area");

      return res.status(200).json(areas);
    } catch (error) {
      console.error("Cannot Get Areas ", error);
      return next(new ErrorHandler(error.message, error.statusCode || 500));
    }
  }),
);

module.exports = router;
