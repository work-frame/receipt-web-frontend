import { useState, useRef } from "react";

export default function UploadZone({ onFileSelect, loading }) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) onFileSelect(file);
  }

  function handleChange(e) {
    const file = e.target.files[0];
    if (file) onFileSelect(file);
  }

  return (
    <div
      style={{
        ...styles.zone,
        borderColor: dragOver ? "#7c3aed" : "#333",
        background: dragOver ? "#1a0a3a" : "#111",
      }}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => !loading && inputRef.current.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        style={{ display: "none" }}
        onChange={handleChange}
      />
      <span style={styles.icon}>📄</span>
      {loading ? (
        <p style={styles.text}>Processing your receipt...</p>
      ) : (
        <>
          <p style={styles.text}>Drop a receipt here or click to upload</p>
          <p style={styles.sub}>Supports PDF, JPG, JPEG, PNG</p>
        </>
      )}
    </div>
  );
}

const styles = {
  zone: {
    border: "2px dashed #333",
    borderRadius: 16,
    padding: "3rem 2rem",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.2s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 10,
  },
  icon: { fontSize: 48 },
  text: { fontSize: 16, color: "#ccc" },
  sub: { fontSize: 13, color: "#555" },
};