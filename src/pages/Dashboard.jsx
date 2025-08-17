import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import Topbar from "../components/Topbar/Topbar";
import StatCard from "../components/Cards/StatCard";
import { dashboardStats } from "../data/dashboardData";

function Dashboard() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-6 overflow-auto">
        <div className={`transition-all duration-1000 ${isLoaded ? 'fade-in-up' : 'opacity-0'}`}>
          <Topbar />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dashboardStats.map((stat, index) => (
            <div 
              key={stat.id}
              className={`transition-all duration-1000 ${isLoaded ? 'card-stagger' : 'opacity-0'}`}
              style={{ animationDelay: `${(index + 1) * 200}ms` }}
            >
              <StatCard
                title={stat.title}
                value={stat.value}
                change={stat.change}
                color={stat.color}
                negative={stat.negative}
                chartData={stat.chartData}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
