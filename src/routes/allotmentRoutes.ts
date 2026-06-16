import { Router } from "express";
import { allotCourseController } from "../controllers/allotmentController";

const router = Router();

router.post("/allot/:course_id", allotCourseController);

export default router;
