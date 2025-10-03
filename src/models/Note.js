import mongoose from "mongoose";

const NoteSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: [true, "Note content is required"],
      trim: true,
    },
    userEmail: {
      type: String,
      required: [true, "User email is required"],
      lowercase: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// Avoid recompilation during hot reloads
export default mongoose.models.Note || mongoose.model("Note", NoteSchema);
