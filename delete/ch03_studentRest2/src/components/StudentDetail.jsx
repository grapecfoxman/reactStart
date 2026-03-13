import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function StudentDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [student, setStudent] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:3010/students/${id}`)
            .then(res => res.json())
            .then(data => setStudent(data));
    }, [id]);

    if (!student) {
        return <p>로딩 중...</p>;
    }

    return (
        <div className="student-detail">
            <h2>학생 상세보기</h2>
            <p><strong>이름:</strong> {student.name}</p>
            <p><strong>아이디:</strong> {student.username}</p>
            <p><strong>나이:</strong> {student.age}</p>
            <p><strong>키:</strong> {student.height}cm</p>
            <p><strong>가입일:</strong> {student.joinDate}</p>
            <div className="button-group">
                <button onClick={() => navigate(`/student/${id}/update`)}>수정</button>
                <button onClick={() => navigate(`/student/${id}/delete`)}>삭제</button>
                <button onClick={() => navigate("/")}>목록으로</button>
            </div>
        </div>
    );
}
