import { useState } from "react";
import { useSearchParams } from "react-router-dom";

function SearchStudent() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState("");

  // Lấy giá trị studentName từ URL query
  const studentName = searchParams.get("studentName");

  const handleSearch = () => {
    if (inputValue.trim()) {
      // Cập nhật query string lên URL
      setSearchParams({ studentName: inputValue });
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tra cứu sinh viên</h2>
      <input
        type="text"
        placeholder="Nhập từ khóa tìm kiếm"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: "6px", marginRight: "8px" }}
      />
      <button onClick={handleSearch}>Tìm kiếm</button>

      {studentName && (
        <p style={{ marginTop: "20px" }}>
          Kết quả tìm kiếm: <strong>{studentName}</strong>
        </p>
      )}
    </div>
  );
}

export default SearchStudent;