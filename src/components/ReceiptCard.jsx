export default function ReceiptCard({ data }) {
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h2 style={styles.vendor}>{data.vendor_name}</h2>
        <span style={styles.badge}>{data.currency}</span>
      </div>

      <div style={styles.grid}>
        <div style={styles.field}>
          <span style={styles.label}>Receipt No</span>
          <span style={styles.value}>{data.receipt_number}</span>
        </div>
        <div style={styles.field}>
          <span style={styles.label}>Date</span>
          <span style={styles.value}>{data.date}</span>
        </div>
        <div style={styles.field}>
          <span style={styles.label}>Payment</span>
          <span style={styles.value}>{data.payment_method}</span>
        </div>
        <div style={styles.field}>
          <span style={styles.label}>Tax</span>
          <span style={styles.value}>{data.tax}</span>
        </div>
      </div>

      {/* Line items */}
      <div style={styles.items}>
        <p style={styles.label}>Items</p>
        {data.items && data.items.map((item, i) => (
          <div key={i} style={styles.item}>
            <span>{item.description}</span>
            <span style={styles.amount}>{item.amount}</span>
          </div>
        ))}
      </div>

      {/* Total */}
      <div style={styles.total}>
        <span>Total</span>
        <span style={styles.totalAmount}>{data.total_amount}</span>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#111",
    borderRadius: 16,
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: 16,
    border: "1px solid #222",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  vendor: { fontSize: 20, fontWeight: 700 },
  badge: {
    background: "#1a0a3a",
    color: "#a78bfa",
    padding: "4px 12px",
    borderRadius: 99,
    fontSize: 13,
    fontWeight: 600,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 12,
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  label: { fontSize: 12, color: "#555" },
  value: { fontSize: 14, color: "#ccc" },
  items: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    background: "#0a0a0a",
    borderRadius: 10,
    padding: "12px",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 14,
    color: "#ccc",
  },
  amount: { color: "#f0f0f0", fontWeight: 500 },
  total: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid #222",
    paddingTop: 12,
    fontSize: 16,
    fontWeight: 600,
  },
  totalAmount: { color: "#a78bfa", fontSize: 20 },
};