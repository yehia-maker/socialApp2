import { Router } from "express";
import { loginSchema, registerSchema } from "./auth.validation";
import  authService from "./auth.service";
import { isValid } from "../../Middlewares/validation.middleware";


const router =  Router()
router.post('/register',isValid(registerSchema),authService.register)
router.post('/verify-account',authService.verifyAccount)
router.post('/login',isValid(loginSchema),authService.login)

export default router