// src/components/Student.tsx
import { useParams } from "react-router-dom";

function Student() {
  // Lấy giá trị "name" từ URL
  const { name } = useParams<{ name: string }>();

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Thông tin Student</h2>
      <p className="mt-4">
        Giá trị từ URL:{" "}
        <span className="font-bold text-blue-600">{name}</span>
      </p>
    </div>
  );
}

export default Student;
