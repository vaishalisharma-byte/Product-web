import { useState } from "react";
import { Plus, Trash2, Crown, ExternalLink } from "lucide-react";

const STORES = [
  { key: "nykaa", label: "Nykaa", accent: "#C2185B" },
  { key: "myntra", label: "Myntra", accent: "#FF3F6C" },
  { key: "flipkart", label: "Flipkart", accent: "#2874F0" },
  { key: "amazon", label: "Amazon", accent: "#FF9900" },
];

function emptyPrices() {
  return { nykaa: "", myntra: "", flipkart: "", amazon: "" };
}

export default function BeautyPriceTracker() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Maybelline Fit Me Foundation",
      prices: { nykaa: "449", myntra: "479", flipkart: "399", amazon: "459" },
    },
  ]);
  const [name, setName] = useState("");
  const [prices, setPrices] = useState(emptyPrices());

  function addProduct() {
    if (!name.trim()) return;
    setProducts((p) => [
      ...p,
      { id: Date.now(), name: name.trim(), prices },
    ]);
    setName("");
    setPrices(emptyPrices());
  }

  function removeProduct(id) {
    setProducts((p) => p.filter((x) => x.id !== id));
  }

  function bestStore(priceObj) {
    let best = null;
    for (const s of STORES) {
      const v = parseFloat(priceObj[s.key]);
      if (!isNaN(v) && (best === null || v < best.value)) {
        best = { key: s.key, value: v };
      }
    }
    return best;
  }

  return (
    <div
      style={{
        fontFamily: "'Sora', 'Segoe UI', sans-serif",
        background: "#FFF8F2",
        minHeight: "100%",
        padding: "28px 20px",
        color: "#241B1F",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,700&display=swap');
        .bpt-input::placeholder { color: #B79C9F; }
        .bpt-row:hover { background: #FFF1E6; }
        .bpt-add-btn:hover { transform: translateY(-1px); }
      `}</style>

      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <h1
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 32,
            fontWeight: 700,
            margin: 0,
            letterSpacing: "-0.5px",
          }}
        >
          Vanity Check
        </h1>
        <p style={{ margin: "6px 0 24px", color: "#7A6066", fontSize: 14.5 }}>
          Drop in the prices you find on each site — the lowest gets the crown.
        </p>

        {/* Add product form */}
        <div
          style={{
            background: "#fff",
            border: "1px solid #F0DCD4",
            borderRadius: 16,
            padding: 18,
            marginBottom: 26,
            boxShadow: "0 2px 10px rgba(194,24,91,0.04)",
          }}
        >
          <input
            className="bpt-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Product name, e.g. Lakme Kajal"
            style={{
              width: "100%",
              border: "none",
              borderBottom: "2px solid #F0DCD4",
              padding: "8px 2px",
              fontSize: 16,
              fontWeight: 600,
              marginBottom: 14,
              outline: "none",
              background: "transparent",
            }}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: 10,
              marginBottom: 14,
            }}
          >
            {STORES.map((s) => (
              <div key={s.key}>
                <label
                  style={{
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: s.accent,
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  {s.label} (₹)
                </label>
                <input
                  className="bpt-input"
                  type="number"
                  value={prices[s.key]}
                  onChange={(e) =>
                    setPrices((p) => ({ ...p, [s.key]: e.target.value }))
                  }
                  placeholder="—"
                  style={{
                    width: "100%",
                    border: "1px solid #F0DCD4",
                    borderRadius: 8,
                    padding: "7px 9px",
                    fontSize: 14,
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
            ))}
          </div>
          <button
            className="bpt-add-btn"
            onClick={addProduct}
            style={{
              background: "#C2185B",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              padding: "9px 18px",
              fontSize: 14,
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              cursor: "pointer",
              transition: "transform 0.15s",
            }}
          >
            <Plus size={16} /> Add product
          </button>
        </div>

        {/* Product list */}
        {products.length === 0 ? (
          <p style={{ color: "#B79C9F", fontSize: 14, textAlign: "center" }}>
            No products yet. Add one above to start comparing.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {products.map((prod) => {
              const best = bestStore(prod.prices);
              return (
                <div
                  key={prod.id}
                  className="bpt-row"
                  style={{
                    background: "#fff",
                    border: "1px solid #F0DCD4",
                    borderRadius: 14,
                    padding: "14px 16px",
                    transition: "background 0.15s",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: 10,
                    }}
                  >
                    <span style={{ fontWeight: 700, fontSize: 15.5 }}>
                      {prod.name}
                    </span>
                    <button
                      onClick={() => removeProduct(prod.id)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "#B79C9F",
                        display: "flex",
                        alignItems: "center",
                      }}
                      aria-label="Remove product"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(110px, 1fr))",
                      gap: 8,
                    }}
                  >
                    {STORES.map((s) => {
                      const val = prod.prices[s.key];
                      const isBest = best && best.key === s.key && val;
                      return (
                        <div
                          key={s.key}
                          style={{
                            border: isBest
                              ? `1.5px solid ${s.accent}`
                              : "1px solid #F0DCD4",
                            borderRadius: 10,
                            padding: "8px 10px",
                            background: isBest ? "#FFF1E6" : "#FFFDFB",
                            position: "relative",
                          }}
                        >
                          <div
                            style={{
                              fontSize: 11,
                              fontWeight: 600,
                              color: s.accent,
                              display: "flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            {s.label}
                            {isBest && <Crown size={12} color={s.accent} />}
                          </div>
                          <div
                            style={{
                              fontSize: 15.5,
                              fontWeight: 700,
                              color: val ? "#241B1F" : "#D8C4C0",
                            }}
                          >
                            {val ? `₹${val}` : "no data"}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <p
          style={{
            fontSize: 12,
            color: "#B79C9F",
            marginTop: 26,
            lineHeight: 1.6,
          }}
        >
          Note: prices here are whatever you type in — this tool doesn't pull
          live data from Nykaa, Myntra, Flipkart, or Amazon. Check each site
          for current price and shade availability before buying.
        </p>
      </div>
    </div>
  );
}
