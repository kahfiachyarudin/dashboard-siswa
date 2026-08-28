import React from "react";
import Navigasi from "./Navigasi";

export default function Dashboard() {
  return (
  <div className="min-h-screen bg-slate-100">
    <Navigasi />

    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-slate-800">
          DASHBOARD SANTRI
        </h1>

        <hr className="my-4 border-slate-200" />

        <p className="text-slate-600">
          Selamat datang di Dashboard Santri.
        </p>
      </div>
    </main>
  </div>
  );
}