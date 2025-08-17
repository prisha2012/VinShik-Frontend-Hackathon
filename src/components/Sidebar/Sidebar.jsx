import React from "react";
import SidebarItem from "./SidebarItem";
import { Home, Calendar, Map, Users, Briefcase, FileText, ClipboardList } from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r shadow-sm p-4 flex flex-col">
      <h1 className="text-2xl font-bold mb-8 scale-hover">
        <span className="text-sky-600">Vin</span>Shik
      </h1>

      <nav className="flex flex-col gap-4 text-gray-700">
        <SidebarItem icon={<Home size={18} />} text="Home" active />
        <SidebarItem icon={<Calendar size={18} />} text="Calendar" />
        <SidebarItem icon={<Map size={18} />} text="Map" />
        <SidebarItem icon={<Users size={18} />} text="Clients" />
        <SidebarItem icon={<Briefcase size={18} />} text="Jobs" />
        <SidebarItem icon={<FileText size={18} />} text="Quotes" />
        <SidebarItem icon={<ClipboardList size={18} />} text="My Services" />
      </nav>
    </aside>
  );
}

export default Sidebar;
