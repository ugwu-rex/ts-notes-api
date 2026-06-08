import { Request, Response } from "express";
import Category from "../models/category.models";

export const createCategory = async (
  req: Request,
  res: Response
) => {
  const category = await Category.create({
    name: req.body.name,
  });

  res.status(201).json(category);
};

export const getCategories = async (
  req: Request,
  res: Response
) => {
  const categories = await Category.find();

  res.status(200).json(categories);
};