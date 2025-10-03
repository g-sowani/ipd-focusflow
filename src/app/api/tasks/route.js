import { connectToDB } from "@/lib/mongodb";
import Task from "@/models/Task";

export async function GET(request) {
  await connectToDB();
  const tasks = await Task.find();
  return Response.json(tasks);
}

export async function POST(request) {
  await connectToDB();
  const body = await request.json();
  const task = await Task.create(body);
  return Response.json(task);
}
