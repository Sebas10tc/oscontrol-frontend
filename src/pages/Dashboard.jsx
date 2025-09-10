import { useEffect, useState } from 'react';
import axios from 'axios';
import OSColumn from '../components/OSColumn';

export default function Dashboard() {
  const [ordenes, setOrdenes] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://localhost:5000/api/OrdenServicio', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setOrdenes(res.data));
  }, []);

  const toDo = ordenes.filter(o => o.estado === 'AST aprobado');
  const inProcess = ordenes.filter(o => o.estado === 'En proceso');
  const done = ordenes.filter(o => o.estado === 'Finalizado');

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">
        Panel de Órdenes de Servicio
      </h1>
      <div className="flex flex-col md:flex-row gap-6">
        <OSColumn title="TO DO" ordenes={toDo} color="red" />
        <OSColumn title="IN PROCESS" ordenes={inProcess} color="yellow" />
        <OSColumn title="DONE" ordenes={done} color="green" />
      </div>
    </div>
  );
}