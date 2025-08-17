import React from "react";
import { Mail, Settings } from "lucide-react";

function Topbar() {
  return (
    <div className="mb-8">
      <div className="mb-6">
        <div className="bg-white rounded-lg shadow-sm border p-4 flex items-center justify-between">
          <div></div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors btn-hover">
              <Mail size={18} />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-teal-500 rounded-full"></div>
            </button>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors btn-hover">
              <Settings size={18} />
            </button>
            <div className="p-1 border-2 border-teal-200 rounded-lg">
              <img
                src="https://i.pravatar.cc/40"
                alt="profile"
                className="w-8 h-8 rounded scale-hover"
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-800 scale-hover">Welcome back, Julie 👋</h2>
        <p className="text-gray-500 scale-hover">Here's what you need to focus on today</p>
      </div>
    </div>
  );
}

export default Topbar;
