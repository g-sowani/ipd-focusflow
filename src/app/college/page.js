"use client";

import { useEffect, useState } from "react";

export default function CollegePage() {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    // Dummy group data
    setGroups([
      {
        id: 1,
        name: "Focused Study Group",
        description: "A group for distraction-free, Pomodoro-style deep work sessions.",
      },
      {
        id: 2,
        name: "Project Idea Discussion Group",
        description: "Discuss and collaborate on innovative tech project ideas.",
      },
      {
        id: 3,
        name: "Reading Group",
        description: "Weekly discussions around tech blogs, books, or papers.",
      },
    ]);
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto text-gray-800 dark:text-gray-200">
      <h1 className="text-3xl font-bold mb-6">🏫 College Study Groups</h1>

      {groups.map((group) => (
        <div
          key={group.id}
          className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-5 rounded-lg mb-5 shadow"
        >
          <h2 className="text-xl font-semibold mb-1">{group.name}</h2>
          <p className="text-gray-600 dark:text-gray-400">{group.description}</p>
          <button className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded">
            Join Group
          </button>
        </div>
      ))}
    </div>
  );
}
