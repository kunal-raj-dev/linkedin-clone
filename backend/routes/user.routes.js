import { Router } from "express";
import { activeCheck, register } from "../controllers/user.controller.js";

const router = Router();

router.route("/test").get(activeCheck);
router.route("/register").post(register);

export default router;
