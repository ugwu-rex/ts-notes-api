import { Types } from "mongoose";

export interface INote {
  title: string;

  content: string;

  category: Types.ObjectId;

  createdAt?: Date;

  updatedAt?: Date;
}