export default function OSCard({ os, color }) {
  const borderColor = {
    red: 'border-red-400',
    yellow: 'border-yellow-400',
    green: 'border-green-400'
  }[color];

  return (
    <div className={`border-l-4 ${borderColor} bg-white p-4 rounded shadow`}>
      <p className="font-bold text-gray-700">{os.codigo}</p>
      <p className="text-sm text-gray-600">{os.descripcion}</p>
      <div className="mt-2 flex gap-2">
        <button className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">Iniciar</button>
        <button className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600">Finalizar</button>
      </div>
    </div>
  );
}