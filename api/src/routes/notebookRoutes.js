import {Router} from "express";
import {createNotebookEntry, getNotebookEntries, getNotebookEntryById, updateNotebookEntry, deleteNotebookEntry} from "../controllers/notebookController.js";
import { requireAuth } from "../middleware/requireAuth.js";
const router=Router();

router.get("/", requireAuth, getNotebookEntries);

router.post("/", requireAuth, createNotebookEntry);
router.put("/:id", requireAuth, updateNotebookEntry);
router.get("/:id", requireAuth, getNotebookEntryById);

router.delete("/:id", requireAuth, deleteNotebookEntry);

export default router;