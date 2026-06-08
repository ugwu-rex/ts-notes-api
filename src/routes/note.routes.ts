import { Router } from "express";

import {
  createNote,
  deleteNote,
  getAllNotes,
  getNoteById,
  updateNote,
  getNotesByCategory
} from "../controllers/note.controller";

import {
 authenticate
}
from "../middleware/auth.middleware";

const router = Router();

router.use(authenticate);

router.get("/", getAllNotes);

router.get("/categories/:categoryId", getNotesByCategory);

router.get("/:id", getNoteById);

router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);


export default router;
