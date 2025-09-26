import React, { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [menus, setMenus] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newMenu, setNewMenu] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
  });

  useEffect(() => {
    fetchMenus();
  }, []);

  const fetchMenus = async () => {
    const res = await axios.get("http://localhost:3001/menus");
    setMenus(res.data);
  };

  const addToOrder = (menu) => {
    setOrders((prev) => {
      const exist = prev.find((item) => item.id === menu.id);
      if (exist) {
        return prev.map((item) =>
          item.id === menu.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        return [...prev, { ...menu, qty: 1 }];
      }
    });
  };

  const removeFromOrder = (id) => {
    setOrders((prev) => prev.filter((item) => item.id !== id));
  };

  const getTotal = () => {
    return orders.reduce((sum, item) => sum + item.price * item.qty, 0);
  };

  const handleAddMenu = async () => {
    if (!newMenu.name || !newMenu.category || !newMenu.price || !newMenu.image) {
      alert("⚠️ กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }
    await axios.post("http://localhost:3001/menus", {
      ...newMenu,
      price: parseFloat(newMenu.price),
    });
    setNewMenu({ name: "", category: "", price: "", image: "" });
    fetchMenus();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "20px",
          borderRadius: "12px",
          background: "rgba(255, 255, 255, 0.9)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
        }}
      >
        {/* เมนูอาหาร */}
        <div>
          <h1 style={{ fontSize: "28px", marginBottom: "16px", textAlign: "center" }}>
            🍽 เมนูอาหาร
          </h1>

          {/* ฟอร์มเพิ่มเมนูใหม่ */}
          <div
            style={{
              marginBottom: "20px",
              padding: "15px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              background: "white",
            }}
          >
            <h3>➕ เพิ่มเมนูใหม่</h3>
            <input
              type="text"
              placeholder="ชื่อเมนู"
              value={newMenu.name}
              onChange={(e) => setNewMenu({ ...newMenu, name: e.target.value })}
              style={{ width: "100%", margin: "5px 0", padding: "6px" }}
            />
            <input
              type="text"
              placeholder="หมวดหมู่ (อาหาร/เครื่องดื่ม/ผลไม้)"
              value={newMenu.category}
              onChange={(e) =>
                setNewMenu({ ...newMenu, category: e.target.value })
              }
              style={{ width: "100%", margin: "5px 0", padding: "6px" }}
            />
            <input
              type="number"
              placeholder="ราคา"
              value={newMenu.price}
              onChange={(e) => setNewMenu({ ...newMenu, price: e.target.value })}
              style={{ width: "100%", margin: "5px 0", padding: "6px" }}
            />
            <input
              type="text"
              placeholder="ลิงก์รูปภาพ"
              value={newMenu.image}
              onChange={(e) => setNewMenu({ ...newMenu, image: e.target.value })}
              style={{ width: "100%", margin: "5px 0", padding: "6px" }}
            />
            <button
              onClick={handleAddMenu}
              style={{
                marginTop: "8px",
                background: "blue",
                color: "white",
                padding: "8px 12px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              เพิ่มเมนู
            </button>
          </div>

          {/* แสดงเมนู */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            {menus.map((menu) => (
              <div
                key={menu.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  overflow: "hidden",
                  background: "white",
                }}
              >
                <img
                  src={menu.image}
                  alt={menu.name}
                  style={{ width: "100%", height: "140px", objectFit: "cover" }}
                />
                <div style={{ padding: "10px" }}>
                  <h3>{menu.name}</h3>
                  <p>หมวดหมู่: {menu.category}</p>
                  <p style={{ fontWeight: "bold" }}>{menu.price} บาท</p>
                  <button
                    onClick={() => addToOrder(menu)}
                    style={{
                      background: "green",
                      color: "white",
                      padding: "6px 12px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    สั่งซื้อ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ตะกร้า */}
        <div>
          <h2 style={{ textAlign: "center" }}>🛒 ตะกร้าสั่งซื้อ</h2>
          {orders.length === 0 ? (
            <p style={{ textAlign: "center" }}>ยังไม่มีการสั่งซื้อ</p>
          ) : (
            <ul>
              {orders.map((item) => (
                <li
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "8px 0",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <div>
                    {item.name} x {item.qty}
                  </div>
                  <div>
                    {item.price * item.qty} บาท{" "}
                    <button
                      onClick={() => removeFromOrder(item.id)}
                      style={{
                        marginLeft: "8px",
                        background: "red",
                        color: "white",
                        padding: "2px 6px",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      ลบ
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <h3 style={{ marginTop: "16px", textAlign: "center" }}>
            รวมทั้งหมด: {getTotal()} บาท
          </h3>
          {orders.length > 0 && (
            <button
              style={{
                marginTop: "10px",
                width: "100%",
                background: "orange",
                padding: "10px",
                borderRadius: "6px",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
              onClick={() => alert("✅ สั่งซื้อเรียบร้อย!")}
            >
              ยืนยันการสั่งซื้อ
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
