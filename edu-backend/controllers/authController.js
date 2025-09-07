const db = require("../utils/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { validationResult, body } = require("express-validator");
require("dotenv").config();

// Validatsiya
const registerValidators = [
  body("name").notEmpty().withMessage("Ism kiritilishi shart"),
  body("email").isEmail().withMessage("Email formati noto'g'ri"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Parol kamida 8 ta belgidan iborat bo'lishi kerak"),
  body("phone").notEmpty().withMessage("Telefon raqam kiritilishi shart"),
  body("acceptedTerms")
    .equals("true")
    .withMessage("Foydalanish shartlarini qabul qilishingiz kerak"),
];

const register = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { name, email, phone, password, confirmPassword } = req.body;

    if (password !== confirmPassword)
      return res.status(400).json({ message: "Parollar mos kelmadi" });

    // Parolni hash qilish
    const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_SALT || 10));
    const hashed = await bcrypt.hash(password, salt);

    // Foydalanuvchini qo'shish
    const { rows } = await db.query(
      "INSERT INTO users(name,email,phone,password,role) VALUES($1,$2,$3,$4,$5) RETURNING id,name,email,phone,role,avatar",
      [name, email, phone, hashed, "student"]
    );

    const user = rows[0];

    // Token yaratish
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });

    res.status(201).json({ token, user });
  } catch (err) {
    if (err.code === "23505")
      return res.status(400).json({ message: "Email yoki telefon mavjud" });
    res.status(500).json({ error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { rows } = await db.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    if (!rows[0])
      return res.status(400).json({ message: "Email yoki parol noto‘g‘ri" });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ message: "Email yoki parol noto‘g‘ri" });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { registerValidators, register, login };
