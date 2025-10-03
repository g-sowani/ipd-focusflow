"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const WeeklySummary = ({ expandedView = false }) => {
  const [activeTab, setActiveTab] = useState("stats");
  const [timeRange, setTimeRange] = useState("week");

  // Enhanced mock data
  const weeklyData = [
    { day: "Mon", tasks: 8, completed: 6, focus: 72, hours: 6.5 },
    { day: "Tue", tasks: 7, completed: 5, focus: 68, hours: 5.8 },
    { day: "Wed", tasks: 9, completed: 7, focus: 75, hours: 7.2 },
    { day: "Thu", tasks: 6, completed: 6, focus: 82, hours: 6.0 },
    { day: "Fri", tasks: 8, completed: 7, focus: 78, hours: 6.7 },
    { day: "Sat", tasks: 4, completed: 3, focus: 65, hours: 3.5 },
    { day: "Sun", tasks: 2, completed: 2, focus: 90, hours: 2.0 },
  ];

  const monthlyData = [
    { week: "Week 1", tasks: 30, completed: 24, focus: 72 },
    { week: "Week 2", tasks: 28, completed: 22, focus: 75 },
    { week: "Week 3", tasks: 32, completed: 28, focus: 78 },
    { week: "Week 4", tasks: 25, completed: 23, focus: 80 },
  ];

  const data = timeRange === "week" ? weeklyData : monthlyData;
  const xAxisKey = timeRange === "week" ? "day" : "week";

  // Calculate summary stats
  const totalTasks = data.reduce((sum, item) => sum + item.tasks, 0);
  const completedTasks = data.reduce((sum, item) => sum + item.completed, 0);
  const avgFocus =
    data.reduce((sum, item) => sum + item.focus, 0) / data.length;
  const totalHours = weeklyData.reduce((sum, day) => sum + day.hours, 0);

  return (
    <div
      className={`bg-white rounded-lg shadow p-6 ${
        expandedView ? "" : "h-full"
      }`}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          {expandedView ? "Productivity Analytics" : "Weekly Summary"}
        </h2>

        {expandedView && (
          <div className="flex space-x-2">
            <button
              onClick={() => setTimeRange("week")}
              className={`px-3 py-1 rounded-md ${
                timeRange === "week"
                  ? "bg-blue-100 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setTimeRange("month")}
              className={`px-3 py-1 rounded-md ${
                timeRange === "month"
                  ? "bg-blue-100 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Monthly
            </button>
          </div>
        )}
      </div>

      {expandedView && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Total Tasks</p>
            <p className="text-2xl text-stone-500 font-bold">{totalTasks}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Completed</p>
            <p className="text-2xl font-bold text-stone-500">
              {completedTasks}
            </p>
            <p className="text-sm text-green-600">
              {Math.round((completedTasks / totalTasks) * 100)}% completion
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Avg. Focus</p>
            <p className="text-2xl font-bold text-stone-500">
              {Math.round(avgFocus)}%
            </p>
          </div>
          <div className="bg-amber-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Total Hours</p>
            <p className="text-2xl font-bold text-stone-500">
              {totalHours.toFixed(1)}
            </p>
          </div>
        </div>
      )}

      <div className="flex space-x-2 mb-4">
        <button
          onClick={() => setActiveTab("stats")}
          className={`px-3 py-1 rounded-md ${
            activeTab === "stats"
              ? "bg-blue-100 text-blue-600"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          {expandedView ? "Task Statistics" : "Stats"}
        </button>
        <button
          onClick={() => setActiveTab("trends")}
          className={`px-3 py-1 rounded-md ${
            activeTab === "trends"
              ? "bg-blue-100 text-blue-600"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          {expandedView ? "Focus Trends" : "Trends"}
        </button>
        {expandedView && (
          <button
            onClick={() => setActiveTab("hours")}
            className={`px-3 py-1 rounded-md ${
              activeTab === "hours"
                ? "bg-blue-100 text-blue-600"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Time Tracking
          </button>
        )}
      </div>

      <div className={expandedView ? "h-96" : "h-64"}>
        {activeTab === "stats" ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey={xAxisKey} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="completed" fill="#4f46e5" name="Completed Tasks" />
              <Bar dataKey="tasks" fill="#c7d2fe" name="Total Tasks" />
            </BarChart>
          </ResponsiveContainer>
        ) : activeTab === "trends" ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey={xAxisKey} />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="focus"
                stroke="#10b981"
                name="Focus %"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="hours" fill="#f59e0b" name="Study Hours" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {expandedView && (
        <div className="mt-6">
          <h3 className="font-medium text-gray-700 mb-2">Weekly Insights</h3>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-blue-800">
              {timeRange === "week"
                ? "You're most productive on Thursdays with 82% focus. Try scheduling important tasks on this day."
                : "Week 3 was your most productive week with 28 tasks completed. That's 87.5% completion rate!"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeeklySummary;
