import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend,
  LineChart, Line
} from "recharts";

function App() {
  const [data, setData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(result => setData(result));
  }, []);

  const categories = ["all", ...new Set(data.map(item => item.category))];

  const filteredData =
    selectedCategory === "all"
      ? data
      : data.filter(item => item.category === selectedCategory);

  // KPI
  const totalData = filteredData.length;
  const totalHarga = filteredData.reduce((sum, item) => sum + item.price, 0);
  const rataRata = totalData ? (totalHarga / totalData).toFixed(2) : 0;
  const hargaTertinggi = totalData
    ? Math.max(...filteredData.map(item => item.price))
    : 0;

  // kategori
  const kategoriData = Object.values(
    filteredData.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = { name: item.category, total: 0 };
      }
      acc[item.category].total += 1;
      return acc;
    }, {})
  );

  // line harga
  const lineData = filteredData.map(item => ({
    name: item.title.substring(0, 10),
    price: item.price
  }));

  // simulasi penjualan
  const salesData = [
    { year: "2020", sales: 200 },
    { year: "2021", sales: 400 },
    { year: "2022", sales: 650 },
    { year: "2023", sales: 900 },
    { year: "2024", sales: 1200 }
  ];

  // INSIGHT DINAMIS
  let insightText = "";
  if (selectedCategory === "all") {
    insightText = "Menampilkan seluruh data produk dari semua kategori.";
  } else {
    insightText = `Menampilkan data khusus untuk kategori ${selectedCategory}.`;
  }

  return (
    <div style={{ background: "#0f172a", minHeight: "100vh", color: "white", padding: "20px" }}>

      <h1 style={{ textAlign: "center" }}>📊 Dashboard Analytics</h1>

      {/* FILTER */}
      <h3>Filter Kategori</h3>
      <div style={{ marginBottom: "20px" }}>
        {categories.map((cat, index) => (
          <button
            key={index}
            onClick={() => setSelectedCategory(cat)}
            style={{
              margin: "5px",
              padding: "8px 12px",
              background: selectedCategory === cat ? "#3b82f6" : "#334155",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* KPI */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div style={kpiCard("#3b82f6")}>
          <h3>Total Produk</h3>
          <h1>{totalData}</h1>
        </div>
        <div style={kpiCard("#10b981")}>
          <h3>Rata-rata Harga</h3>
          <h1>${rataRata}</h1>
        </div>
        <div style={kpiCard("#f59e0b")}>
          <h3>Harga Tertinggi</h3>
          <h1>${hargaTertinggi}</h1>
        </div>
      </div>

      {/* BAR + PIE */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <div style={card}>
          <h3>Produk per Kategori</h3>
          <BarChart width={400} height={300} data={kategoriData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#555" />
            <XAxis dataKey="name" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip />
            <Bar dataKey="total" fill="#3b82f6" />
          </BarChart>
        </div>

        {selectedCategory === "all" && (
          <div style={card}>
            <h3>Distribusi Kategori</h3>
            <PieChart width={300} height={300}>
              <Pie
                data={kategoriData}
                dataKey="total"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
              >
                {kategoriData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={["#3b82f6", "#10b981", "#f59e0b", "#ef4444"][index % 4]}
                  />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </div>
        )}
      </div>

      {/* LINE HARGA */}
      <div style={{ marginTop: "20px", ...card }}>
        <h3>Tren Harga Produk</h3>
        <LineChart width={800} height={300} data={lineData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#555" />
          <XAxis dataKey="name" stroke="#fff" />
          <YAxis stroke="#fff" />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#22c55e" />
        </LineChart>
      </div>

      {/* LINE PENJUALAN */}
      <div style={{ marginTop: "20px", ...card }}>
        <h3>Penjualan per Tahun (Simulasi)</h3>
        <LineChart width={800} height={300} data={salesData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#555" />
          <XAxis dataKey="year" stroke="#fff" />
          <YAxis stroke="#fff" />
          <Tooltip />
          <Line type="monotone" dataKey="sales" stroke="#f43f5e" />
        </LineChart>
      </div>

      {/* INSIGHT */}
      <div style={{ marginTop: "20px", ...card }}>
        <h3>Insight</h3>
        <p>{insightText}</p>
        <p>Rata-rata harga: ${rataRata}</p>
        <p>Terdapat variasi harga dalam kategori ini.</p>
      </div>

      {/* KESIMPULAN */}
      <div style={{ marginTop: "20px", ...card }}>
        <h3>Kesimpulan</h3>
        <p>• Data menunjukkan variasi harga produk yang cukup besar.</p>
        <p>• Kategori tertentu memiliki jumlah produk lebih banyak.</p>
        <p>• Tren penjualan menunjukkan peningkatan setiap tahun.</p>
        <p>• Dashboard membantu memahami distribusi dan tren produk secara keseluruhan.</p>
      </div>

    </div>
  );
}

// STYLE
const card = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.5)"
};

const kpiCard = (color) => ({
  flex: 1,
  background: color,
  padding: "20px",
  borderRadius: "12px",
  textAlign: "center"
});

export default App;