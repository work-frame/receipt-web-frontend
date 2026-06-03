import { useState, useEffect } from "react";
import axios from "axios";
import UploadZone from "./components/UploadZone";
import ReceiptCard from "./components/ReceiptCard";
import DownloadButton from "./components/DownloadButton";

const BACKEND_URL = "https://receipt-web-backend.onrender.com";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);

  // Keep backend alive — ping every 5 minutes
  useEffect(() => {
    const ping = () => axios.get(BACKEND_URL).catch(() => {});
    ping();
    const interval = setInterval(ping, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  async function handleFileSelect(selectedFile) {
    setFile(selectedFile);
    setData(null);
    setError(null);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await axios.post(
        `${BACKEND_URL}/extract`,
        formData
      );

      setData(response.data.data);
    } catch (err) {
      setError("Could not process this receipt. Please try another file.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.main}>
      <div style={styles.container}>

        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Receipt Processor</h1>
          <p style={styles.sub}>
            Upload a receipt and extract the data instantly
          </p>
        </div>

        {/* Upload zone */}
        <UploadZone onFileSelect={handleFileSelect} loading={loading} />

        {/* Error */}
        {error && (
          <div style={styles.error}>{error}</div>
        )}

        {/* Result */}
        {data && (
          <>
            <ReceiptCard data={data} />
            <DownloadButton file={file} />
          </>
        )}

      </div>
    </main>
  );
}

const styles = {
  main: {
    minHeight: "100vh",
    padding: "2rem 1rem",
  },
  container: {
    maxWidth: 520,
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  header: {
    textAlign: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 700,
    marginBottom: 8,
  },
  sub: {
    fontSize: 15,
    color: "#666",
  },
  error: {
    background: "#2a0a0a",
    border: "1px solid #7f1d1d",
    color: "#fca5a5",
    padding: "12px 16px",
    borderRadius: 10,
    fontSize: 14,
  },
};