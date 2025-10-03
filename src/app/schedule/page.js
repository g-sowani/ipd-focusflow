import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import ScheduleCalendar from "@/components/ScheduleCalendar";

export default function SchedulePage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-6 overflow-y-auto">
        <Header />
        <div className="mt-6">
          <ScheduleCalendar />
        </div>
      </main>
    </div>
  );
}
