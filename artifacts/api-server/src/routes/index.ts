import { Router, type IRouter } from "express";
import healthRouter from "./health";
import chatRouter from "./chat";
import roadmapRouter from "./roadmap";
import projectsRouter from "./projects";

const router: IRouter = Router();

router.use(healthRouter);
router.use(chatRouter);
router.use(roadmapRouter);
router.use(projectsRouter);

export default router;
