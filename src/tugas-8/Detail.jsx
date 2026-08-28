import React from "react";
import { useParams, Link } from "react-router";
import santri from "./data.json";
import Navigasi from "./Navigasi";


export default function DetailSantri() {
  const { id } = useParams();

  const data = santri.find((item) => item.id === parseInt(id));

  if (!data) {
    return (
  <div className="flex min-h-screen items-center justify-center bg-slate-100">
    <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
      <h2 className="mb-3 text-2xl font-bold text-slate-800">
        Santri Tidak Ditemukan!
      </h2>

      <p className="mb-6 text-slate-500">
        Data santri yang kamu cari tidak tersedia.
      </p>

      <Link
        to="/daftar"
        className="inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700"
      >
        Kembali ke Daftar Santri
      </Link>
    </div>
  </div>
);
  }

  return (
  <div className="min-h-screen bg-slate-100">
    <Navigasi />

    <main className="mx-auto max-w-3xl px-6 py-10">
      <div className="rounded-2xl bg-white p-8 shadow-lg">
        <h2 className="mb-6 text-3xl font-bold text-slate-800">
          Detail Santri
        </h2>

        <div className="space-y-4">
          <p className="text-slate-600">
            <strong className="text-slate-800">ID :</strong>{" "}
            {data.id}
          </p>

          <p className="text-slate-600">
            <strong className="text-slate-800">Nama :</strong>{" "}
            {data.nama}
          </p>

          <p className="text-slate-600">
            <strong className="text-slate-800">Kelas :</strong>{" "}
            {data.kelas}
          </p>
        </div>

        <Link
          to="/daftar"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700"
        >
          ← Kembali ke Daftar Santri
        </Link>
      </div>
    </main>
  </div>
);
}