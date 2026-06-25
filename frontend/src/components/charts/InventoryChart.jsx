import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const InventoryChart = ({ products }) => {
  const data = products.slice(0, 5).map((p) => ({
    name: p.name.length > 10 ? p.name.slice(0, 10) + '..' : p.name,
    stock: p.stockQuantity,
  }));

  return (
    <div className="glass rounded-xl p-4 shadow">
      <h3 className="text-lg font-semibold mb-2">Recent Inventory</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="stock" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default InventoryChart;