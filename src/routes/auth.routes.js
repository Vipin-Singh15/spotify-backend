const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const validator = require("../middlewares/validation.middleware.js")

router.post("/register", validator.registerUserValidationRules,authController.registerUser);
router.post("/login", authController.loginUser);
router.post("/logout", authController.logOutUser);

module.exports = router;