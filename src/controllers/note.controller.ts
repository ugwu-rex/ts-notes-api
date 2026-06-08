import { Request, Response } from "express";
import Note from "../models/note.model";

export const getAllNotes = async (req: Request, res: Response) => {
  const notes = await Note.find({
    user: req.user?.userId
});
  res.status(200).json(notes);
};

export const getNoteById = async (req: Request, res: Response) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json(note);
};

export const createNote = async (req: Request, res: Response) => {
  const note =
 await Note.create({
   ...req.body,
   user: req.user?.userId
 });
  res.status(201).json(note);
};

export const deleteNote = async (req: Request, res: Response) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};

export const updateNote = async (req: Request, res: Response) => {
  const updatedNote = await Note.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!updatedNote) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.status(200).json(updatedNote);
};

export const getNotesByCategory = async (req: Request, res: Response) => {
  const notes = await Note.find({
    category: req.params.categoryId,
  }).populate("category");

  res.json(notes);
};
