export default function TopProduct() {
  const products = [
    {
      id: 1,
      name: "Sneakers",
      sales: 250,
      revenue: 22500,
    },
    {
      id: 2,
      name: "Watch",
      sales: 180,
      revenue: 23220,
    },
    {
      id: 3,
      name: "Backpack",
      sales: 150,
      revenue: 10500,
    },
    {
      id: 4,
      name: "Headphones",
      sales: 120,
      revenue: 11988,
    },
    {
      id: 5,
      name: "T-Shirt",
      sales: 95,
      revenue: 2850,
    },
  ];
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-slate-800">Top Products</h2>

        <button className="text-sm text-blue-600 hover:text-blue-700">
          View All
        </button>
      </div>

      {/* Products */}
      <div className="space-y-5">
        {products.map((product) => (
          <div key={product.id}>
            <div className="flex justify-between items-center mb-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-500">{product.sales} Sales</p>
              </div>

              <p className="text-sm font-semibold text-slate-800">
                ${product.revenue.toLocaleString()}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-100 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{
                  width: `${(product.sales / products[0].sales) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
