const express = require("express");
const router = express.Router();
const {
  createMentor,
  listMentors,
  getMentor,
} = require("../controllers/mentorController");
const auth = require("../middlewares/auth");
const roles = require("../middlewares/roles");

// Mentorni faqat admin qo‘shishi mumkin
router.post("/", createMentor);

// Hamma ko‘ra oladi
router.get("/", listMentors);
router.get("/:id", getMentor);

module.exports = router;
