import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { PieChart, Pie, Cell, Legend } from "recharts";

function App() {
const [products, setProducts] = useState([]);

const [name, setName] = useState("");
const [category, setCategory] = useState("");
const [price, setPrice] = useState("");
const [quantity, setQuantity] = useState("");
const [supplier, setSupplier] = useState("");
const API_URL = "https://inventory-management-system-backend-73uk.onrender.com";

const fetchProducts = async () => {
  try {
    const res = await axios.get(`${API_URL}/api/products`);

    setProducts(res.data);
  } catch (error) {
    console.error(error);
  }
};

useEffect(() => {
  fetchProducts();
}, []);

const addProduct = async (e) => {
  e.preventDefault();

  try {
    await axios.post(`${API_URL}/api/products`, {
      name,
      category,
      price,
      quantity,
      supplier,
    });

    setName("");
    setCategory("");
    setPrice("");
    setQuantity("");
    setSupplier("");

    fetchProducts();
  } catch (error) {
    console.error(error);
  }
};

const totalProducts = products.length;

const inStock = products.filter((p) => p.quantity > 10).length;

const lowStock = products.filter(
  (p) => p.quantity > 0 && p.quantity <= 10,
).length;

const outOfStock = products.filter((p) => p.quantity === 0).length;

const inventoryValue = products.reduce(
  (total, product) => total + Number(product.price) * Number(product.quantity),
  0,
);

const deleteProduct = async (id) => {
  try {
    await axios.delete(`${API_URL}/api/products/${id}`);

    fetchProducts();
  } catch (error) {
    console.error(error);
  }
};

const chartData = [
  {
    name: "In Stock",
    value: inStock,
  },
  {
    name: "Low Stock",
    value: lowStock,
  },
  {
    name: "Out Of Stock",
    value: outOfStock,
  },
];

const updateQuantity = async (id, quantity) => {
  try {
    await axios.put(`${API_URL}/api/products/${id}`, {
      quantity,
    });

    fetchProducts();
  } catch (error) {
    console.error(error);
  }
};

const categoryMap = {};

products.forEach((product) => {
  categoryMap[product.category] = (categoryMap[product.category] || 0) + 1;
});

const categoryData = Object.keys(categoryMap).map((key) => ({
  name: key,
  value: categoryMap[key],
}));

const lowStockProducts = products.filter(
  (p) => Number(p.quantity) > 0 && Number(p.quantity) <= 10,
).length;

const outOfStockProducts = products.filter(
  (p) => Number(p.quantity) === 0,
).length;

const [activeSection, setActiveSection] = useState("dashboard");


  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* SIDEBAR */}

      <aside className="w-20 md:w-64 min-w-20 md:min-w-64 bg-slate-900 text-white p-3 md:p-6">
        <h2 className="text-sm md:text-2xl font-bold mb-8">
          <span className="block md:inline">StockFlow</span>
          <span className="block md:inline md:ml-1">ERP</span>
        </h2>
        <nav className="space-y-4">
          <div
            onClick={() => setActiveSection("dashboard")}
            className={`p-3 rounded-lg cursor-pointer ${
              activeSection === "dashboard"
                ? "bg-blue-600"
                : "hover:bg-slate-800"
            }`}
          >
            <span className="text-xl">📊</span>
            <span className="hidden md:inline! ml-2">Dashboard</span>
          </div>

          <div
            onClick={() => setActiveSection("products")}
            className={`p-3 rounded-lg cursor-pointer ${
              activeSection === "products"
                ? "bg-blue-600"
                : "hover:bg-slate-800"
            }`}
          >
            <span className="text-xl">📦</span>
            <span className="hidden md:inline! ml-2">Product</span>
          </div>

          <div
            onClick={() => setActiveSection("analytics")}
            className={`p-3 rounded-lg cursor-pointer ${
              activeSection === "analytics"
                ? "bg-blue-600"
                : "hover:bg-slate-800"
            }`}
          >
            <span className="text-xl">📈</span>
            <span className="hidden md:inline! ml-2">Analytics</span>
          </div>

          <div
            onClick={() => setActiveSection("orders")}
            className={`p-3 rounded-lg cursor-pointer ${
              activeSection === "orders" ? "bg-blue-600" : "hover:bg-slate-800"
            }`}
          >
            <span className="text-xl">🛒</span>
            <span className="hidden md:inline! ml-2">Orders</span>
          </div>

          <div
            onClick={() => setActiveSection("suppliers")}
            className={`p-3 rounded-lg cursor-pointer ${
              activeSection === "suppliers"
                ? "bg-blue-600"
                : "hover:bg-slate-800"
            }`}
          >
            <span className="text-xl">🏭</span>
            <span className="hidden md:inline! ml-2">Supply</span>
          </div>

          <div
            onClick={() => setActiveSection("settings")}
            className={`p-3 rounded-lg cursor-pointer ${
              activeSection === "settings"
                ? "bg-blue-600"
                : "hover:bg-slate-800"
            }`}
          >
            <span className="text-xl">⚙</span>
            <span className="hidden md:inline! ml-2">Settings</span>
          </div>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-auto">
        {/* HEADER */}

        {activeSection === "dashboard" && (
          <>
            <div className="w-full max-w-7xl pb-8">
              <div>
                <h1 className="text-4xl font-bold text-slate-800">
                  Inventory Dashboard
                </h1>

                <p className="text-slate-500">
                  Monitor products, inventory and warehouse operations
                </p>
              </div>
            </div>

            {/* KPI CARDS */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-slate-500">Total Products</h3>
                <p className="text-4xl font-bold mt-2">{totalProducts}</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-slate-500">In Stock</h3>
                <p className="text-4xl font-bold text-green-600 mt-2">
                  {inStock}
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-slate-500">Low Stock</h3>
                <p className="text-4xl font-bold text-orange-500 mt-2">
                  {lowStock}
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-slate-500">Out Of Stock</h3>
                <p className="text-4xl font-bold text-red-600 mt-2">
                  {outOfStock}
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow mb-8">
              <h3 className="text-slate-500">Inventory Value</h3>

              <p className="text-2xl font-bold text-blue-600 mt-2">
                ₹{inventoryValue.toLocaleString()}
              </p>
            </div>

            {/* ALERTS */}

            <div className="bg-white p-6 rounded-xl shadow mb-8">
              <h2 className="text-2xl font-bold mb-4">Inventory Alerts</h2>

              <div className="space-y-3">
                {products
                  .filter(
                    (p) => Number(p.quantity) > 0 && Number(p.quantity) <= 10,
                  )
                  .map((product) => (
                    <div
                      key={product._id}
                      className="bg-yellow-100 border border-yellow-300 p-3 rounded-lg"
                    >
                      ⚠ {product.name} stock below minimum threshold.
                    </div>
                  ))}

                {products
                  .filter((p) => Number(p.quantity) === 0)
                  .map((product) => (
                    <div
                      key={product._id}
                      className="bg-red-100 border border-red-300 p-3 rounded-lg"
                    >
                      🚨 {product.name} is out of stock.
                    </div>
                  ))}

                {products.length === 0 && (
                  <div className="bg-green-100 border border-green-300 p-3 rounded-lg">
                    ✅ No inventory alerts.
                  </div>
                )}
              </div>
            </div>

            {/* TABLE */}
          </>
        )}

        {activeSection === "products" && (
          <div className="w-full max-w-7xl">
            <h2 className="text-3xl font-bold">Products Module</h2>
            <p>Manage inventory products here.</p>
            <form
              onSubmit={addProduct}
              className="bg-white rounded-xl shadow p-6 mb-8"
            >
              <h2 className="text-xl font-bold mb-4">Add Product</h2>

              <div className="grid md:grid-cols-5 gap-3">
                <input
                  placeholder="Product Name"
                  className="border p-3 rounded"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <input
                  placeholder="Category"
                  className="border p-3 rounded"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />

                <input
                  placeholder="Price"
                  className="border p-3 rounded"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />

                <input
                  placeholder="Quantity"
                  className="border p-3 rounded"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />

                <input
                  placeholder="Supplier"
                  className="border p-3 rounded"
                  value={supplier}
                  onChange={(e) => setSupplier(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white px-5 py-3 rounded-lg mt-4"
              >
                Add Product
              </button>
            </form>

            <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">
              <h2 className="text-2xl font-bold mb-4">Product Inventory</h2>
              <p className="text-sm text-gray-500 mb-3 md:hidden">
                ← Swipe horizontally to view all columns →
              </p>
              <table className="min-w-175 w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3">Product</th>

                    <th className="text-left py-3">Category</th>

                    <th className="text-left py-3">Stock</th>

                    <th className="text-left py-3">Status</th>
                    <th className="text-left py-3">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id} className="border-b">
                      <td className="py-3">{product.name}</td>

                      <td>{product.category}</td>

                      <td>
                        <input
                          type="number"
                          value={product.quantity}
                          onChange={(e) =>
                            updateQuantity(product._id, e.target.value)
                          }
                          className="border p-1 w-14 md:w-20 rounded"
                        />
                      </td>

                      <td>
                        {product.quantity > 10 ? (
                          <span className="text-green-600 font-bold">
                            In Stock
                          </span>
                        ) : product.quantity > 0 ? (
                          <span className="text-orange-500 font-bold">
                            Low Stock
                          </span>
                        ) : (
                          <span className="text-red-600 font-bold">
                            Out Of Stock
                          </span>
                        )}
                      </td>
                      <td>
                        <button
                          onClick={() => deleteProduct(product._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeSection === "analytics" && (
          <div className=" w-full">
            <h2 className="text-3xl font-bold">Analytics Module</h2>
            <div className="bg-white p-6 rounded-xl shadow mb-8">
              <h2 className="text-2xl font-bold mb-4">Product Categories</h2>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label
                  />

                  <Tooltip />

                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>{" "}
            {/* Charts */}
            <div className="bg-white p-6 rounded-xl shadow mb-8">
              <h2 className="text-2xl font-bold mb-4">Inventory Analytics</h2>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="name" />

                  <YAxis />

                  <Tooltip />

                  <Bar dataKey="value" fill="#2563eb" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            {/* Insights */}
            <div className="bg-white p-6 rounded-xl shadow mb-8">
              <h2 className="text-2xl font-bold mb-4">Inventory Insights</h2>

              <ul className="space-y-2">
                <li>📦 Total Products: {totalProducts}</li>

                <li>⚠ Low Stock Items: {lowStockProducts}</li>

                <li>🚨 Out Of Stock Items: {outOfStockProducts}</li>

                <li>💰 Inventory Value: ₹{inventoryValue.toLocaleString()}</li>
              </ul>
            </div>
          </div>
        )}

        {activeSection === "orders" && (
          <div className="w-full">
            <h2 className="text-3xl font-bold mb-4">Orders Management</h2>

            <p className="text-gray-600">
              Future module for customer orders and sales tracking.
            </p>
          </div>
        )}

        {activeSection === "suppliers" && (
          <div className="w-full">
            <h2 className="text-3xl font-bold mb-4">Suppliers Management</h2>

            <p className="text-gray-600">
              Future module for supplier tracking and procurement.
            </p>
          </div>
        )}

        {activeSection === "settings" && (
          <div className="w-full">
            <h2 className="text-3xl font-bold mb-4">Settings</h2>

            <p className="text-gray-600">
              User preferences and application settings.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
