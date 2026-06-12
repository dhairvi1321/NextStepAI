import { Router, type IRouter } from "express";
import healthRouter from "./health";
import chatRouter from "./chat";
import roadmapRouter from "./roadmap";
import projectsRouter from "./projects";
import resumeRouter from "./resume";

const router: IRouter = Router();

router.use(healthRouter);
router.use(chatRouter);
router.use(roadmapRouter);
router.use(projectsRouter);
router.use(resumeRouter);

export default router;
