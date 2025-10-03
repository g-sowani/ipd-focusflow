'use client';

import { useEffect, useState } from "react";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Today's Tasks</h2>
      <div className="space-y-4">
        {tasks.map((task, i) => (
          <div key={i} className="flex justify-between">
            <div>
              <p className="font-medium">{task.title}</p>
              <p className="text-sm text-gray-500">{task.subject} at {task.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
