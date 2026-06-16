import { Router } from "express";
import { cancelRegistrationController } from "../controllers/cancellationController";

const router = Router();

router.post("/cancel/:registration_id", cancelRegistrationController);

export default router;
