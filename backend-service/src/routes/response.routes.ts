import { Router } from "express";
import {
  countResponsesController,
  createResponseController,
  getResponseByEmailController,
  recentResponsesController,
  statsController,
} from "../controllers/response.controller";

const router = Router();

// POST
router.post("/responses", createResponseController);

// GET
router.get("/responses/count", countResponsesController);
router.get("/responses/recent", recentResponsesController);
router.get("/responses/stats", statsController);
router.get("/responses/:email", getResponseByEmailController);

export default router;
