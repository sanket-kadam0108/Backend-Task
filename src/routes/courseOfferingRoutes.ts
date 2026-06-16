import { Router } from "express";
import { addCourseOfferingController } from "../controllers/courseOfferingController";

const router = Router();

router.post("/add/courseOffering", addCourseOfferingController);

export default router;
