const express = require("express");
const router = express.Router();
const {
  registerValidators,
  register,
  login,
} = require("../controllers/authController");

router.post("/register", registerValidators, register);
router.post("/login", login);

module.exports = router;
