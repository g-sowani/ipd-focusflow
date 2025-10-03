import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import TaskList from "@/components/TaskList";
import TimeSpentBar from "@/components/TimeSpentBar";
import ProductivityTip from "@/components/ProductivityTip";
import AIChatbot from "@/components/AIChatbot";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-6 overflow-y-auto">
        <Header />
        <div className="mt-6 space-y-6">
          <TaskList />
          <TimeSpentBar />
          <ProductivityTip />
        </div>
        <AIChatbot />
      </main>
    </div>
  );
}
