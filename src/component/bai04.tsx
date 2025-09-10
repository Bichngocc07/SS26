// src/components/Student.tsx
import { useSearchParams } from "react-router-dom";

function Student() {
  const [searchParams] = useSearchParams();
  const studentName = searchParams.get("studentName");

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Thông tin Student</h2>
      <p className="mt-4">
        Giá trị từ URL (studentName):{" "}
        <span className="font-bold text-blue-600">{studentName}</span>
      </p>
    </div>
  );
}

export default Student;
