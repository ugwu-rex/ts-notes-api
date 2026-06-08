import mongoose, { Schema } from "mongoose";
import { INote } from "../interfaces/note.interface";

const NoteSchema = new Schema<INote>(
    {
        title: {
            type: String,
            required: true,
        },

        content: {
            type: String,
            required: true,
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

    category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<INote>("Note", NoteSchema);
