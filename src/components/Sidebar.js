"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  "Dashboard",
  "Schedule",
  "College",
  "Self-study",
  "Weekly Summary",
  "Timer",
  "Accounts",
  "Settings",
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-black text-white flex flex-col py-6 px-4">
      <h2 className="text-xl font-bold mb-8">FocusFlow</h2>
      <div className="space-y-4">
        {links.map((link) => {
          const path = `/${link.toLowerCase().replace(/\s+/g, "-")}`;
          const active = pathname === path;
          return (
            <Link key={link} href={path}>
              <span
                className={`block px-2 py-1 rounded ${
                  active ? "bg-gray-700" : "hover:bg-gray-800"
                }`}
              >
                {link}
              </span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
