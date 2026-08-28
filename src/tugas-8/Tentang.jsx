import React from "react";
import Navigasi from "./Navigasi";

export default function Tentang() {
  return (
    <div className="min-h-screen bg-slate-100">
    <Navigasi />

    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="rounded-2xl bg-white p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-slate-800">
          Tentang Pondok
        </h2>

        <hr className="my-5 border-slate-200" />

        <p className="text-lg leading-relaxed text-slate-600">
          Website Dashboard Santri dibuat sebagai latihan React Router.
        </p>
      </div>
    </main>
  </div>
  );
}