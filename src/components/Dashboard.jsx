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
<div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
    
    <h1 className="text-3xl font-bold text-center text-slate-800 mb-8">
      DASHBOARD SANTRI
    </h1>

    <label className="block text-sm font-medium text-slate-700 mb-2">
      Nama Santri :
    </label>

    <input
      type="text"
      value={nama}
      onChange={handleNamaChange}
      placeholder="Masukkan nama..."
      className="w-full px-4 py-3 border border-slate-300 rounded-lg 
                 outline-none focus:ring-2 focus:ring-blue-500 
                 focus:border-blue-500 transition"
    />

    <h2 className="text-xl font-semibold text-slate-800 mt-6">
      Halo, <span className="text-blue-600">{nama}</span>
    </h2>

    <div className="mt-6 bg-slate-50 rounded-xl p-5 text-center">
      <p className="text-sm text-slate-500">
        Angka
      </p>

      <p className="text-5xl font-bold text-blue-600 mt-2">
        {angka}
      </p>
    </div>

    <button
      onClick={tambahAngka}
      className="w-full mt-5 bg-blue-600 hover:bg-blue-700 
                 text-white font-semibold py-3 rounded-lg 
                 transition duration-200 active:scale-95"
    >
      Tambah
    </button>

    <div className="mt-6">
      <h3 className="font-semibold text-slate-700">
        Status:
      </h3>

      <p
        className={`mt-2 p-3 rounded-lg text-sm ${
          status
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
        }`}
      >
        {status
          ? "Angka sudah berubah."
          : "Belum ada perubahan angka."}
      </p>
    </div>

  </div>
</div>  );
}

export default Dashboard;