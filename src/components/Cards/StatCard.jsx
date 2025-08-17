import React from "react";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { TrendingUp } from "lucide-react";

function StatCard({ title, value, change, color, negative, chartData }) {
  const colorMap = {
    blue: "#3B82F6",
    orange: "#F97316",
    green: "#22C55E",
    purple: "#A855F7",
  };

  const lightColorMap = {
    blue: "#dbeafe",
    orange: "#fed7aa",
    green: "#dcfce7",
    purple: "#f3e8ff",
  };

  const barData = chartData.map((item, index) => ({
    name: `bar${index}`,
    value: item.value,
  }));

  const maxValue = Math.max(...chartData.map(item => item.value));

  return (
    <div className="bg-white rounded-lg shadow-sm border p-5 card-hover">
      <div className="flex flex-col h-full">
        <div className="mb-4">
          <p className="text-black font-bold text-sm mb-2">{title}</p>
          
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center scale-hover"
              style={{ backgroundColor: lightColorMap[color] }}
            >
              <TrendingUp size={14} style={{ color: colorMap[color] }} />
            </div>
            <span className={`text-sm font-bold ${negative ? "text-red-500" : "text-green-600"}`}>
              {change}
            </span>
          </div>
        </div>

        <div className="flex justify-between items-end flex-1">
          <h3 className="text-2xl font-bold text-black scale-hover">{value}</h3>

          <div className="w-20 h-12 glow">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={barData}
                margin={{ top: 2, right: 1, left: 1, bottom: 2 }}
              >
                <XAxis 
                  dataKey="name" 
                  hide={true}
                />
                <YAxis 
                  hide={true}
                  domain={[0, maxValue * 1.1]}
                />
                <Tooltip 
                  contentStyle={{ display: 'none' }}
                />
                <Bar 
                  dataKey="value" 
                  fill={colorMap[color]} 
                  radius={[2, 2, 0, 0]}
                  barSize={6}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatCard;
