import React from "react";

function SidebarItem({ icon, text, active }) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition sidebar-item
      ${active ? "bg-gray-100 text-black font-medium" : "text-gray-600"}`}
    >
      <div className="scale-hover">
        {icon}
      </div>
      <span className="scale-hover">{text}</span>
    </div>
  );
}

export default SidebarItem;
