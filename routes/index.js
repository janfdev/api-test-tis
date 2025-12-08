const express = require("express");
const { validateRegister, validateLogin } = require("../utils/validators/auth");
const registerController = require("../controllers/RegisterController");
const loginController = require("../controllers/LoginController");
const userController = require("../controllers/UserController");
const { verifyToken } = require("../middlewares/auth");

const router = express.Router();

router.post("/register", validateRegister, registerController.register);

router.post("/login", validateLogin, loginController.login);

router.get("/users", userController.getAllUser);
router.get("/users/profile", verifyToken, userController.getProfile);

module.exports = router;
