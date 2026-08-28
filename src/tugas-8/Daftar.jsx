import React from "react";
import { Link } from "react-router";
import santri from "./data.json";
import Navigasi from "./Navigasi";


export default function Daftar() {
    return (
  <div className="min-h-screen bg-slate-100">
    <Navigasi />

    <main className="mx-auto max-w-5xl px-6 py-10">
      <h2 className="mb-6 text-3xl font-bold text-slate-800">
        Daftar Santri
      </h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {santri.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h3 className="text-xl font-bold text-slate-800">
              {item.nama}
            </h3>

            <p className="mt-2 text-slate-500">
              Kelas {item.kelas}
            </p>

            <Link
              to={`/santri/${item.id}`}
              className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
            >
              Detail →
            </Link>
          </div>
        ))}
      </div>
    </main>
  </div>
);
}