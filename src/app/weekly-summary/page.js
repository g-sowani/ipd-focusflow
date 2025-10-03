import WeeklySummary from "@/components/WeeklySummary";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function WeeklySummaryPage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-6 overflow-y-auto">
        <Header />
        <div className="mt-6">
          <WeeklySummary expandedView={true} />
        </div>
      </main>
    </div>
  );
}