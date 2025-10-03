export default function Header() {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-bold text-stone-500">Samantha</h1>
        <p className="text-gray-500 text-sm">28 Jan, 2025 - 1 Feb, 2025</p>
      </div>
      <div className="flex -space-x-2">
        <div className="w-8 h-8 bg-green-600 rounded-full border-2 border-white"></div>
        <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white"></div>
        <div className="w-8 h-8 bg-red-500 rounded-full border-2 border-white"></div>
        <button className="w-8 h-8 bg-gray-300 rounded-full text-black flex items-center justify-center font-bold">
          +
        </button>
      </div>
    </div>
  );
}
