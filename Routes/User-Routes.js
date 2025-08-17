const express = require("express");
const { register, verifyOTP, login } = require("../Controllers/User-Controller");

const router = express.Router();

router.post("/register", register);
router.post("/verify-otp", verifyOTP);
router.post("/login", login);

module.exports = router;
