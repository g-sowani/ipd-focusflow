export default function TimeSpentBar() {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-stone-500">Time Spent</h2>
      <div className="space-y-2">
        <Bar label="Classes" color="bg-blue-500" width="w-3/4" />
        <Bar label="Self-study" color="bg-green-500" width="w-2/4" />
        <Bar label="Breaks" color="bg-orange-400" width="w-1/4" />
      </div>
    </div>
  );
}

function Bar({ label, color, width }) {
  return (
    <div>
      <p className="text-sm text-stone-500">{label}</p>
      <div className="w-full h-3 bg-gray-200 rounded">
        <div className={`h-3 ${color} ${width} rounded`}></div>
      </div>
    </div>
  );
}
