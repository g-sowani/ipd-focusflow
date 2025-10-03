import { connectToDB } from "@/lib/mongodb";
import Note from "@/models/Note";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return Response.json({ error: "Missing email" }, { status: 400 });
    }

    await connectToDB();
    const notes = await Note.find({ userEmail: email }).sort({ updatedAt: -1 });
    return Response.json(notes, { status: 200 });
  } catch (error) {
    console.error("GET error:", error);
    return Response.json({ error: "Failed to fetch notes" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { content, userEmail } = await req.json();

    if (!content || !userEmail) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    await connectToDB();
    const newNote = await Note.create({ content, userEmail });

    return Response.json(newNote, { status: 201 });
  } catch (error) {
    console.error("POST error:", error);
    return Response.json({ error: "Failed to save note" }, { status: 500 });
  }
}
