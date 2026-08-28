import React from "react";
import { Link } from "react-router";

export default function NotFound() {
  return (
  <div className="flex min-h-screen items-center justify-center bg-slate-100">
    <div className="text-center">
      <h1 className="text-8xl font-black text-blue-600">
        404
      </h1>

      <p className="mt-4 text-xl font-medium text-slate-700">
        Halaman tidak ditemukan.
      </p>

      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
      >
        ← Kembali ke Dashboard
      </Link>
    </div>
  </div>
  );
}