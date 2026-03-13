import { use, Suspense } from "react";
import { useParams, useNavigate } from "react-router-dom";

function StudentDetailContent({ studentPromise }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const student = use(studentPromise);

    return (
        <div className="app-container">
            <h1>학생 상세 정보</h1>
            <h2>{student.name}</h2>
            <p><strong>아이디:</strong> {student.username}</p>
            <p><strong>나이:</strong> {student.age}세</p>
            <p><strong>키:</strong> {student.height}cm</p>
            <p><strong>가입일:</strong> {new Date(student.joinDate).toLocaleString('ko-KR')}</p>
            <div>
                <button onClick={() => navigate(`/student/${id}/update`)}>수정</button>
                <button className="btn-danger" onClick={() => navigate(`/student/${id}/delete`)}>삭제</button>
                <button className="btn-secondary" onClick={() => navigate("/")}>목록으로</button>
            </div>
        </div>
    );
}

export default function StudentDetail() {
    const { id } = useParams();
    const studentPromise = fetch(`http://localhost:3001/students/${id}`).then(res => res.json());

    return (
        <Suspense fallback={<p>상세 정보 로딩 중...</p>}>
            <StudentDetailContent studentPromise={studentPromise} />
        </Suspense>
    );
}