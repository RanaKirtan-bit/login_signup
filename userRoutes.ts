import express, {Request, Response, Router} from 'express';
import {registerPage, register, loginPage, login, homePage} from '../controllers/userController.js'
import {validateLogin} from '../middleware/validateLogin.js';

const router = express.Router();

router.get("/", registerPage)
router.post("/register", register)
router.get("/login", loginPage)
router.post("/login", login)
router.get("/home", validateLogin, homePage)

export default router;