import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function StudentDelete() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [student, setStudent] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:3010/students/${id}`)
            .then(res => res.json())
            .then(data => setStudent(data));
    }, [id]);

    const handleDelete = () => {
        fetch(`http://localhost:3010/students/${id}`, {
            method: "DELETE"
        })
            .then(() => {
                navigate("/");
            });
    };

    if (!student) {
        return <p>로딩 중...</p>;
    }

    return (
        <div className="student-delete">
            <p><strong>{student.name}</strong> 학생을 삭제하시겠습니까?</p>
            <button onClick={handleDelete}>삭제</button>
            <button onClick={() => navigate(`/student/${id}`)}>취소</button>
        </div>
    );
}
