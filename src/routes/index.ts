import { Router } from "express";
import courseOfferingRoutes from "./courseOfferingRoutes";
import registrationRoutes from "./registrationRoutes";
import allotmentRoutes from "./allotmentRoutes";
import cancellationRoutes from "./cancellationRoutes";

const router = Router();

router.use(courseOfferingRoutes);
router.use(registrationRoutes);
router.use(allotmentRoutes);
router.use(cancellationRoutes);

export default router;
