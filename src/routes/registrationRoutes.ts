import { Router } from "express";
import { registerController } from "../controllers/registrationController";

const router = Router();

router.post("/add/register/:course_id", registerController);

export default router;
