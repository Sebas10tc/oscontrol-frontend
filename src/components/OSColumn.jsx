import OSCard from './OSCard';

export default function OSColumn({ title, ordenes, color }) {
  const borderColor = {
    red: 'border-red-500',
    yellow: 'border-yellow-500',
    green: 'border-green-500',
    blue: 'border-blue-500',
    gray: 'border-gray-500'
  }[color] || 'border-gray-300';

  return (
    <div className={`bg-white rounded shadow p-4 w-80 border-t-4 ${borderColor}`}>
      <h2 className="text-xl font-bold mb-4 text-gray-700">{title}</h2>
      <div className="space-y-4">
        {ordenes && ordenes.length > 0 ? (
          ordenes.map((orden) => <OSCard key={orden.id} {...orden} />)
        ) : (
          <p className="text-gray-400 text-center">Sin órdenes</p>
        )}
      </div>
    </div>
  );
}