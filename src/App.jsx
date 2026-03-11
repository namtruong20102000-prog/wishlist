import { useState } from "react";

function App() {
  const [gifts, setGifts] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [note, setNote] = useState("");
  const [link, setLink] = useState("");
  const [priority, setPriority] = useState("Thích");

  const addGift = (e) => {
    e.preventDefault();

    const newGift = {
      id: Date.now(),
      name,
      price,
      note,
      link,
      priority,
    };

    setGifts([...gifts, newGift]);

    setName("");
    setPrice("");
    setNote("");
    setLink("");
    setPriority("Thích");
  };

  const deleteGift = (id) => {
    setGifts(gifts.filter((gift) => gift.id !== id));
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>💝 Wishlist cho em yêu</h1>

      <form onSubmit={addGift} style={{ marginBottom: "30px" }}>
        
        <div>
          <input
            placeholder="Tên món quà"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <input
            placeholder="Giá tiền"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div>
          <input
            placeholder="Link sản phẩm"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
        </div>

        <div>
          <textarea
            placeholder="Ghi chú"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <div>
          <label>Mức độ yêu thích: </label>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Ước thôi</option>
            <option>Thích</option>
            <option>Muốn lắm</option>
            <option>Cần rồi</option>
            <option>PHẢI CÓ</option>
          </select>
        </div>

        <br />

        <button type="submit">➕ Thêm vào wishlist</button>

      </form>

      <h2>Danh sách quà</h2>

      {gifts.map((gift) => (
        <div
          key={gift.id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "10px",
          }}
        >
          <h3>{gift.name}</h3>

          <p>💰 Giá: {gift.price}</p>

          <p>⭐ Mức độ: {gift.priority}</p>

          <p>📝 {gift.note}</p>

          {gift.link && (
            <p>
              🔗 <a href={gift.link} target="_blank">Xem sản phẩm</a>
            </p>
          )}

          <button onClick={() => deleteGift(gift.id)}>
            ❌ Xóa
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;