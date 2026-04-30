import { useRef, useState } from "react";
import "./App.css";
import ExcelTable from "./components/DataTable";
import ExcelTableStructured from "./components/DataTable-structured";
import { uploadFile } from "./services/api";

const App = () => {
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    console.log("Selected file:", file.name);

    try {
      setLoading(true);

      // 🔌 SEND TO BACKEND (NOT frontend parsing anymore)
      const result = await uploadFile(file);

      console.log("Backend response:", result);

      setDocument(result);
      console.log(document)
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="App">

      <button onClick={handleButtonClick} className="custom-upload-btn">
        Upload file
      </button>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      {loading && <p>Processing file...</p>}

      <br />

      {/* RAW or STRUCTURED depends on backend response */}
      <ExcelTable data={document?.rawData || []} />

      {/* Optional: later you can also show structured data */}
     {document?.structuredData && (
  <div>
    <h3>Document Type: {document.structuredData.documentType}</h3>
    <p>Total: {document.structuredData.total}</p>
      <ExcelTableStructured data={document?.structuredData || []} />
  </div>
)}

    </div>
  );
};

export default App;