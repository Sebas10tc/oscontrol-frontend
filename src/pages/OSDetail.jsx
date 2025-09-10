import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function OSDetail() {
  const { id } = useParams();
  const [os, setOs] = useState(null);
  const [motivoParada, setMotivoParada] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get(`http://localhost:5000/api/OrdenServicio/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setOs(res.data));
  }, [id]);

  if (!os) return <p className="text-center mt-10 text-gray-500">Cargando OS...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded shadow space-y-6">
      <h2 className="text-2xl font-bold text-blue-800">Orden de Servicio: {os.codigo}</h2>
      <p className="text-gray-700">Descripción: {os.descripcion}</p>
      <p className="text-gray-700">Estado actual: <span className="font-semibold">{os.estado}</span></p>

      <div className="grid grid-cols-2 gap-4">
        <button className="bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600">STOP</button>
        <button className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600">REANUDAR</button>
        <button className="bg-green-500 text-white py-2 rounded hover:bg-green-600">FINALIZAR</button>
        <button className="bg-red-500 text-white py-2 rounded hover:bg-red-600">REPROGRAMAR</button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Motivo de reprogramación</label>
        <input
          type="text"
          value={motivoParada}
          onChange={e => setMotivoParada(e.target.value)}
          className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:border-blue-500"
        />
      </div>
    </div>
  );
}