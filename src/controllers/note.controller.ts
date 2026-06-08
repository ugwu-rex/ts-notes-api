import { Request, Response } from "express";
import Note from "../models/note.model";
import { AuthRequest } from "../middleware/auth.middleware";

export const getAllNotes = async (
  req: AuthRequest,
  res: Response
) => {
  const notes = await Note.find({
    user: req.user?.userId,
  });

  res.status(200).json(notes);
};

export const getNoteById = async (
  req: AuthRequest,
  res: Response
) => {
  const note = await Note.findOne({
    _id: req.params.id,
    user: req.user?.userId,
  });

  if (!note) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  res.status(200).json(note);
};

export const createNote = async (
  req: AuthRequest,
  res: Response
) => {
  const note = await Note.create({
    ...req.body,
    user: req.user?.userId,
  });

  res.status(201).json(note);
};

export const deleteNote = async (
  req: AuthRequest,
  res: Response
) => {
  const deletedNote = await Note.findOneAndDelete({
    _id: req.params.id,
    user: req.user?.userId,
  });

  if (!deletedNote) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  res.status(200).json({
    message: "Deleted successfully",
  });
};

export const updateNote = async (
  req: AuthRequest,
  res: Response
) => {
  const updatedNote = await Note.findOneAndUpdate(
    {
      _id: req.params.id,
      user: req.user?.userId,
    },
    req.body,
    {
      new: true,
    }
  );

  if (!updatedNote) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  res.status(200).json(updatedNote);
};

export const getNotesByCategory = async (
  req: AuthRequest,
  res: Response
) => {
  const notes = await Note.find({
    category: req.params.categoryId,
    user: req.user?.userId,
  }).populate("category");

  res.status(200).json(notes);
};