import Timer from "@/components/Timer";
import Sidebar from "@/components/Sidebar";

export default function TimerPage() {
  return (
    <div className="flex min-h-screen bg-gray-900">
      <Sidebar />
      <main className="flex-1 p-8 text-white">
        <h1 className="text-3xl font-bold mb-8">Focus Timer</h1>
        <div className="flex justify-center">
          <Timer />
        </div>
      </main>
    </div>
  );
}
