import { connectToDB } from "@/lib/mongodb";
import Event from "@/models/Event";

export async function GET() {
  await connectToDB();
  const events = await Event.find();
  return Response.json(events);
}

export async function POST(request) {
  await connectToDB();
  const data = await request.json();
  const newEvent = await Event.create(data);
  return Response.json(newEvent);
}
