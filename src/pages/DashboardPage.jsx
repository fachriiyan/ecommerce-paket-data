import React, { useEffect, useState } from "react";
import { packageService } from "../services/packageService";
import { useAuthStore } from "../store/authStore";

const DashboardPage = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // State Input (Temporary)
  const [inputProvider, setInputProvider] = useState('');
  const [inputMaxPrice, setInputMaxPrice] = useState('');
  const [inputMinQuota, setInputMinQuota] = useState('');

  // State Aktif (Trigger API)
  const [activeFilters, setActiveFilters] = useState({
    provider: '',
    maxPrice: '',
    minQuota: ''
  });

  const [page, setPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const limit = 4;
  const logout = useAuthStore((state) => state.logout);

  // Fungsi Fetch Data
  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        setError(null);
        
      const result = await packageService.getPackages(page, limit, activeFilters.provider, activeFilters.maxPrice, activeFilters.minQuota);

      if (result) {
        setPackages(result.data || []);
        
        const total = result.items || result.total || 0;
        setTotalItems(total);
      }
      } catch (err) {
        setError("Gagal mengambil data. Pastikan JSON Server berjalan.");
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, [page, activeFilters]);

  // Tombol Cari
  const handleApplyFilter = () => {
    setActiveFilters({
      provider: inputProvider,
      maxPrice: inputMaxPrice,
      minQuota: inputMinQuota
    });
    setPage(1);
  };

  // Tombol Reset
  const handleReset = () => {
    setInputProvider('');
    setInputMaxPrice('');
    setInputMinQuota('');
    setActiveFilters({
      provider: '',
      maxPrice: '',
      minQuota: ''
    });
    setPage(1);
  };

  const handleBuy = (pkg) => {
    if (window.confirm(`Beli paket ${pkg.name}?`)) {
      alert("Pembayaran Berhasil!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Pilih Paket Data</h1>
          <button onClick={logout} className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-bold">Logout</button>
        </header>

        {/* AREA FILTER */}
        <div className="mb-6 grid grid-cols-1 md:grid-cols-5 gap-4 bg-white p-4 rounded-xl shadow-sm border items-end">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase">Provider</label>
            <select className="border rounded-lg p-2 outline-none text-sm" value={inputProvider} onChange={(e) => setInputProvider(e.target.value)}>
              <option value="">Semua</option>
              <option value="Telkomsel">Telkomsel</option>
              <option value="Indosat">Indosat</option>
              <option value="XL">XL</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase">Max Harga</label>
            <select 
              className="border rounded-lg p-2 bg-gray-50 outline-none focus:ring-2 focus:ring-blue-400"
              value={inputMaxPrice}
              onChange={(e) => setInputMaxPrice(e.target.value)}
            >
              <option value="">Semua Harga</option>
              <option value="50000">Di bawah 50rb</option>
              <option value="100000">Di bawah 100rb</option>
              <option value="150000">Di bawah 150rb</option> {/* Tambahkan ini untuk meng-cover 120rb */}
              <option value="250000">Di bawah 250rb</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase">Min Kuota (GB)</label>
            <input type="number" className="border rounded-lg p-2 outline-none text-sm" value={inputMinQuota} onChange={(e) => setInputMinQuota(e.target.value)} placeholder="0" />
          </div>
          
          {/* Tombol Cari */}
          <button onClick={handleApplyFilter} className="bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition text-sm">Cari</button>
          
          {/* Tombol Reset */}
          <button onClick={handleReset} className="bg-gray-100 text-gray-600 py-2 rounded-lg font-bold hover:bg-gray-200 transition text-sm">Reset</button>
        </div>

        {/* HASIL DATA */}
        <div className="text-xs text-gray-400 italic mb-4">Ditemukan {totalItems} paket</div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => <div key={n} className="h-64 bg-gray-200 animate-pulse rounded-xl"></div>)}
          </div>
        ) : packages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {packages.map((pkg) => (
              <div key={pkg.id} className="bg-white border rounded-xl p-5 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-blue-600 uppercase bg-blue-50 px-2 py-1 rounded-md">{pkg.provider}</span>
                  <h3 className="text-lg font-bold mt-2">{pkg.name}</h3>
                  <p className="text-gray-500 text-xs mt-2 line-clamp-2">{pkg.description}</p>
                </div>
                <div className="mt-6">
                  <div className="text-lg font-bold text-orange-500 mb-3">Rp {pkg.price.toLocaleString("id-ID")}</div>
                  <button onClick={() => handleBuy(pkg)} className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold">Beli</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border-dashed border-2">Tidak ada paket.</div>
        )}

        {/* PAGINATION */}
        {!loading && packages.length > 0 && (
          <div className="mt-10 flex justify-center items-center gap-4">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-4 py-2 bg-white border rounded-lg disabled:opacity-30">Prev</button>
            <span className="font-bold text-sm">Hal {page}</span>
            <button disabled={page >= Math.ceil(totalItems / limit)} onClick={() => setPage(p => p + 1)} className="px-4 py-2 bg-white border rounded-lg disabled:opacity-30">Next</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;