const express = require("express");
const { validateRegister, validateLogin } = require("../utils/validators/auth");
const registerController = require("../controllers/RegisterController");
const loginController = require("../controllers/LoginController");

const router = express.Router();

router.post("/register", validateRegister, registerController.register);

router.post("/login", validateLogin, loginController.login);

module.exports = router;
