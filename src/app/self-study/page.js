"use client";

import { useState, useEffect } from "react";

export default function SelfStudyPage() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [userEmail, setUserEmail] = useState("");

  // Load user email and notes from localStorage
  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    if (!storedEmail) {
      window.location.href = "/login"; // Redirect to login
    } else {
      setUserEmail(storedEmail);
      const savedNotes =
        JSON.parse(localStorage.getItem(`notes_${storedEmail}`)) || [];
      setNotes(savedNotes);
    }
  }, []);

  const handleSave = () => {
    if (!note.trim()) return;

    const newNote = {
      id: Date.now(),
      content: note,
      updatedAt: new Date().toISOString(),
    };

    const updatedNotes = [newNote, ...notes];
    setNotes(updatedNotes);
    localStorage.setItem(`notes_${userEmail}`, JSON.stringify(updatedNotes));
    setNote("");
  };

  return (
    <div className="p-6 max-w-3xl mx-auto text-gray-800 dark:text-gray-200">
      <h1 className="text-3xl font-bold mb-6">📝 Self Study Notes</h1>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your note here..."
        className="w-full h-40 p-3 border dark:border-gray-700 rounded mb-4 bg-white dark:bg-gray-800"
      />

      <button
        onClick={handleSave}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition"
      >
        Save Note
      </button>

      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-3">📚 Saved Notes</h2>
        {notes.length === 0 ? (
          <p className="text-gray-500">No notes yet.</p>
        ) : (
          notes.map((n) => (
            <div
              key={n.id}
              className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded mb-4 shadow"
            >
              <p className="whitespace-pre-wrap">{n.content}</p>
              <p className="text-xs text-gray-500 mt-2">
                Last edited: {new Date(n.updatedAt).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
