const { Router } = require("express");
const router = Router();

require("dotenv").config();

const { upload } = require("../multer.js");

const {
  handleUpdateProfile,
  handleUpdatePassword,
} = require("../controllers/updateProfile");

router.patch(
  "/profile-update/:id",
  upload.single("avator"),
  handleUpdateProfile,
);

router.patch("/update-password/:userId", upload.none(), handleUpdatePassword);

module.exports = router;
