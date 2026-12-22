import { useState } from "react";
import { Search, Plus, Filter, Package, Pencil, Trash2, X } from "lucide-react";
import productsData from "../data/products";

export default function Products() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(productsData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    status: "Active",
  });
  const [filter, setFilter] = useState("All");
  const [productToDelete, setProductToDelete] = useState(null);
  function deleteProduct() {
    if (productToDelete !== null) {
      setProducts((prev) =>
        prev.filter((product) => product.id !== productToDelete.id),
      );
      setProductToDelete(null);
    }
  }
  const [isEditing, setEditing] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  function editProduct(product) {
    setEditing(true);
    setSelectedProduct(product);
    setNewProduct({
      name: product.name,
      price: product.price,
      category: product.category,
      stock: product.stock,
      status: product.status,
    });
    setIsModalOpen(true);
  }
  function openAddModal() {
    setEditing(false);
    setSelectedProduct(null);
    setError("");

    setNewProduct({
      name: "",
      category: "",
      price: "",
      stock: "",
    });

    setIsModalOpen(true);
  }
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );
  const handleAddProduct = (e) => {
    e.preventDefault();

    if (
      !newProduct.name.trim() ||
      !newProduct.category.trim() ||
      newProduct.price === "" ||
      newProduct.stock === "" ||
      newProduct.price < 0 ||
      newProduct.stock < 0
    ) {
      setError("Please fill all fields correctly.");
      return;
    }
    setError("");
    const productToAdd = {
      id: Date.now(),
      ...newProduct,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
      status:
        Number(newProduct.stock) === 0
          ? "Out of Stock"
          : Number(newProduct.stock) <= 10
            ? "Low Stock"
            : "Active",
    };
    if (isEditing) {
      setProducts((prev) =>
        prev.map((product) => {
          if (product.id === selectedProduct.id) {
            return {
              ...product,
              ...productToAdd,
              id: product.id,
            };
          }

          return product;
        }),
      );
    } else {
      setProducts((prev) => [productToAdd, ...prev]);
    }
    setEditing(false);
    setSelectedProduct(null);
    setNewProduct({
      name: "",
      category: "",
      price: "",
      stock: "",
      status: "Active",
    });
    setIsModalOpen(false);
  };
  const statusStyles = {
    Active: "bg-green-100 text-green-700",
    "Low Stock": "bg-yellow-100 text-yellow-700",
    "Out of Stock": "bg-red-100 text-red-700",
  };

  const newLocal =
    "w-full cursor-pointer rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-red-600/25 transition-all hover:from-red-500 hover:to-rose-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 active:scale-[0.98] sm:flex-1";
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Products</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your store products and inventory.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg transition"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Products Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Products</p>
          <h2 className="text-2xl font-bold text-slate-800 mt-2">
            {products.length}
          </h2>
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
          <p className="text-sm text-slate-500">Active Products</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2">
            {products.filter((p) => p.status === "Active").length}
          </h2>
        </div>

        <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
          <p className="text-sm text-slate-500">Out of Stock</p>
          <h2 className="text-2xl font-bold text-red-600 mt-2">
            {products.filter((p) => p.stock === 0).length}
          </h2>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm">
        {/* Table Header */}
        <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-800">All Products</h2>

          <div className="flex gap-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
              />
            </div>

            <button className="flex items-center gap-2 border border-slate-200 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50 transition">
              <Filter size={17} />
              <span className="hidden sm:inline">Filter</span>
            </button>
          </div>
        </div>
        {/* Confirmation Modal */}
        {productToDelete !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            aria-describedby="delete-modal-desc"
            onClick={() => setProductToDelete(null)}
          >
            <div
              className="relative w-full max-w-md rounded-2xl border border-slate-700/60 bg-slate-900/90 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Warning Icon */}
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10">
                <Trash2 className="h-6 w-6 text-red-400" aria-hidden="true" />
              </div>

              {/* Text Content */}
              <h2
                id="delete-modal-title"
                className="text-center text-lg font-semibold text-white"
              >
                Delete Product
              </h2>
              <p
                id="delete-modal-desc"
                className="mt-2 text-center text-sm leading-relaxed text-slate-400"
              >
                Are you sure you want to delete this product? This action cannot
                be undone.
              </p>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setProductToDelete(null)}
                  className="w-full cursor-pointer rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all hover:bg-slate-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-500/50 sm:flex-1"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={deleteProduct}
                  className={newLocal}
                >
                  Delete Product
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Add Product Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    Add New Product
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Enter the product information below.
                  </p>
                  {error && (
                    <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                      {error}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              </div>
              {/* Modal Form */}
              <form className="p-6 space-y-4" onSubmit={handleAddProduct}>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Product Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter product name"
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Category
                  </label>
                  <input
                    type="text"
                    placeholder="Enter category"
                    value={newProduct.category}
                    onChange={(e) =>
                      setNewProduct((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Price ($)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={newProduct.price}
                      onChange={(e) =>
                        setNewProduct((prev) => ({
                          ...prev,
                          price: e.target.value,
                        }))
                      }
                      className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Stock
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="0"
                      value={newProduct.stock}
                      onChange={(e) =>
                        setNewProduct((prev) => ({
                          ...prev,
                          stock: e.target.value,
                        }))
                      }
                      className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Status
                  </label>
                  <select
                    value={newProduct.status}
                    onChange={(e) =>
                      setNewProduct((prev) => ({
                        ...prev,
                        status: e.target.value,
                      }))
                    }
                    className="w-full border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 bg-white"
                  >
                    <option value="Active">Active</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>

                {/* Modal Actions */}
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                  >
                    {isEditing ? "Edit Product" : "Add New Product"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-y border-slate-100">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Product
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Category
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Price
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Stock
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                          <Package size={20} className="text-blue-600" />
                        </div>

                        <span className="font-medium text-slate-800">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {product.category}
                    </td>

                    <td className="px-6 py-4 text-sm font-medium text-slate-800">
                      ${Number(product.price).toFixed(2)}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {product.stock} units
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          statusStyles[product.status] ||
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                          onClick={() => editProduct(product)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                          onClick={() => setProductToDelete(product)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-slate-500">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 text-sm text-slate-500">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </div>
    </div>
  );
}
