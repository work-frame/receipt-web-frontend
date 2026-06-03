import axios from "axios";
import { useState } from "react";

export default function DownloadButton({ file }) {
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    if (!file) return;
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.post(
        "https://receipt-web-backend.onrender.com/download",
        formData,
        { responseType: "blob" }
      );

      // Create a download link and trigger it
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "receipt.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("Download failed:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button style={styles.btn} onClick={handleDownload} disabled={loading}>
      {loading ? "Generating..." : "⬇️ Download Excel"}
    </button>
  );
}

const styles = {
  btn: {
    width: "100%",
    padding: "14px",
    borderRadius: 12,
    border: "none",
    background: "#059669",
    color: "#fff",
    fontSize: 16,
    fontWeight: 600,
    cursor: "pointer",
    transition: "opacity 0.2s",
  },
};