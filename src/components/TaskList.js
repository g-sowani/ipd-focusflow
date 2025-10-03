const tasks = [
  {
    title: "FLAT",
    time: "1:00 pm",
    desc: "Finish Tutorial",
    color: "bg-blue-500",
  },
  { title: "DAA", time: "2:00 pm", desc: "Assignment", color: "bg-purple-500" },
  {
    title: "AM",
    time: "6:00 pm",
    desc: "Practice Questions",
    color: "bg-orange-500",
  },
  {
    title: "CDAC",
    time: "6:00 pm",
    desc: "Practice Questions",
    color: "bg-orange-500",
  },
];

export default function TaskList() {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-stone-950">
        Today's Tasks
      </h2>
      <div className="space-y-4">
        {tasks.map((task, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className={`w-3 h-3 rounded-full ${task.color}`}></span>
              <div>
                <p className="font-medium text-stone-950">{task.title}</p>
                <p className="text-sm text-gray-500">
                  {task.time} - {task.desc}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-500">1 hour</p>
          </div>
        ))}
      </div>
    </div>
  );
}
