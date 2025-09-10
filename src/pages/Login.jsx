import { useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [email, setEmail] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/Auth/login', {
        email,
        contraseña
      });
      localStorage.setItem('token', res.data.token);
      window.location.href = '/dashboard';
    } catch (err) {
      setError('Credenciales inválidas o error de conexión');
    }
  };

  return (
    <form onSubmit={handleLogin} className="max-w-sm mx-auto mt-20 p-6 bg-white rounded shadow space-y-4">
      <h2 className="text-2xl font-bold text-center text-gray-800">Iniciar sesión</h2>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Correo"
        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-500"
        required
      />
      <input
        type="password"
        value={contraseña}
        onChange={e => setContraseña(e.target.value)}
        placeholder="Contraseña"
        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-500"
        required
      />
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
        Entrar
      </button>
      {error && <p className="text-red-500 text-sm text-center">{error}</p>}
    </form>
  );
}