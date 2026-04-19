import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleLogin = (e) => {
      e.preventDefault();

      // 1. Validasi Input Kosong (Tambahkan ini)
      if (!username || !password) {
        alert('Username dan Password wajib diisi!');
        return; 
      }

      // 2. Logika Login Admin
      if (username === 'admin' && password === 'password123') {
        login({ username: 'admin', name: 'Fachri' });
        navigate('/dashboard');
      } else {
        alert('Username atau password salah! (Coba admin/password123)');
      }
    };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Login Perusahaan X</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Username</label>
          <input 
            type="text" 
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin"
          />
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Password</label>
          <input 
            type="password" 
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password123"
          />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
          Masuk
        </button>
      </form>
    </div>
  );
};

export default LoginPage;