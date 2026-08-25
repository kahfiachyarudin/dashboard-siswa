import { useEffect, useState } from "react";

function Dashboard() {
  const [nama, setNama] = useState("");
  const [angka, setAngka] = useState(0);
  const [status, setStatus] = useState(false);

  useEffect(() => {
    console.log("Dashboard Santri berhasil dijalankan");
  }, []);

  useEffect(() => {
    console.log("Angka sekarang:", angka);

    if (angka > 0) {
      setStatus(true);
    }
  }, [angka]);

  useEffect(() => {
    document.title = `Angka: ${angka}`;
  }, [angka]);

  const tambahAngka = () => {
    setAngka(angka + 1);
  };

  const handleNamaChange = (event) => {
    setNama(event.target.value);
  };

  return (
<div className="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 flex items-center justify-center p-6">
  <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-3xl p-8 shadow-2xl">

    <h1 className="text-3xl font-extrabold text-center
                   bg-gradient-to-r from-purple-600 to-blue-600
                   bg-clip-text text-transparent">
      DASHBOARD SANTRI
    </h1>

    <label className="block mt-8 mb-2 font-semibold text-gray-700">
      Nama Santri
    </label>

    <input
      type="text"
      value={nama}
      onChange={handleNamaChange}
      placeholder="Masukkan nama..."
      className="w-full px-4 py-3 rounded-xl border border-gray-200
                 focus:outline-none focus:ring-2 focus:ring-purple-500"
    />

    <h2 className="text-xl font-semibold mt-6 text-gray-800">
      Halo, <span className="text-purple-600">{nama}</span>
    </h2>

    <div className="mt-6 text-center bg-gradient-to-r
                    from-purple-50 to-blue-50
                    rounded-2xl p-6">
      <p className="text-gray-500">Angka</p>

      <p className="text-6xl font-black text-purple-600">
        {angka}
      </p>
    </div>

    <button
      onClick={tambahAngka}
      className="w-full mt-5 py-3 rounded-xl
                 bg-gradient-to-r from-purple-600 to-blue-600
                 text-white font-bold
                 hover:scale-[1.02] transition"
    >
      + Tambah Angka
    </button>

    <p
      className={`mt-5 p-3 rounded-xl text-center font-medium ${
        status
          ? "bg-green-100 text-green-600"
          : "bg-orange-100 text-orange-600"
      }`}
    >
      {status
        ? "Angka sudah berubah."
        : "Belum ada perubahan angka."}
    </p>

  </div>
</div>  );
}

export default Dashboard;