const { Router } = require("express");
const router = Router();

const {
  checkForAuthenticationCookie,
} = require("../middlewares/authentication");

const { upload } = require("../multer.js");

const handleCreateProperty = require("../controllers/property");
const {
  handleUserProperties,
  handleDeletePropety,
  handlePropertyPage,
} = require("../controllers/handleProperties");

const handleAllProperties = require("../services/filter");

router.post(
  "/createProperty",
  checkForAuthenticationCookie("token"),
  upload.array("propertyImages", 5),
  handleCreateProperty,
);

router.get("/userProperties/:id", handleUserProperties);

router.get("/propertyInfo/:id", handlePropertyPage);

router.get("/allProperties", handleAllProperties);

router.delete("/delete/:id", handleDeletePropety);

module.exports = router;
