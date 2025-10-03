import { connectToDB } from "@/lib/mongodb";
import Task from "@/models/Task";

export async function DELETE(req, { params }) {
  await connectToDB();
  await Task.findByIdAndDelete(params.id);
  return Response.json({ message: "Task deleted" });
}
