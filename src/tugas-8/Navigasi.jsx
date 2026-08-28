import React from "react";
import { NavLink } from "react-router";

export default function Navbar() {
  return (
  <nav className="flex items-center gap-2 bg-slate-900 px-6 py-4 text-white shadow-md">
    <NavLink
      to="/"
      className={({ isActive }) =>
        `rounded-lg px-4 py-2 font-medium transition ${
          isActive
            ? "bg-blue-600 text-white"
            : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`
      }
    >
      Dashboard
    </NavLink>

    <NavLink
      to="/daftar"
      className={({ isActive }) =>
        `rounded-lg px-4 py-2 font-medium transition ${
          isActive
            ? "bg-blue-600 text-white"
            : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`
      }
    >
      Santri
    </NavLink>

    <NavLink
      to="/tentang"
      className={({ isActive }) =>
        `rounded-lg px-4 py-2 font-medium transition ${
          isActive
            ? "bg-blue-600 text-white"
            : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`
      }
    >
      Tentang
    </NavLink>
  </nav>
  );
}