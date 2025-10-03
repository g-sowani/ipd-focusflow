import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  subject: String,
  time: String,
  userEmail: String,
});

export default mongoose.models.Task || mongoose.model("Task", TaskSchema);
