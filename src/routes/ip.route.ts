import { Router } from "express";
import { lookupIp, getSearchHistory, deleteMultipleHistory, clearAllHistory } from "../controllers/ip.controller";

const router = Router();

router.get('/lookup/:ip', lookupIp);
router.get('/history', getSearchHistory);
router.delete("/history", deleteMultipleHistory);
router.delete('/history/all', clearAllHistory);

export default router;