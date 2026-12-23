import { useMemo } from "react";
import orders from "../data/orders";
import products from "../data/products";

export default function TopProducts() {
  const topProducts = useMemo(() => {
    const sales = orders
      .filter((order) => order.status === "Delivered")
      .reduce((acc, order) => {
        const existingProduct = acc.find((item) => item.name === order.product);

        if (existingProduct) {
          existingProduct.sales += 1;
          existingProduct.revenue += order.amount;
        } else {
          acc.push({
            name: order.product,
            sales: 1,
            revenue: order.amount,
          });
        }

        return acc;
      }, []);

    return sales.sort((a, b) => b.revenue - a.revenue);
  }, []);

  const maxSales = Math.max(...topProducts.map((product) => product.sales), 1);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-slate-800">Top Products</h2>
      </div>

      <div className="space-y-5">
        {topProducts.length > 0 ? (
          topProducts.map((product) => (
            <div key={product.name}>
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    {product.name}
                  </h3>

                  <p className="text-xs text-slate-500">
                    {product.sales} Sales
                  </p>
                </div>

                <p className="text-sm font-semibold text-slate-800">
                  ${product.revenue.toFixed(2)}
                </p>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{
                    width: `${(product.sales / maxSales) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-400 text-center py-5">
            No completed sales yet.
          </p>
        )}
      </div>
    </div>
  );
}
