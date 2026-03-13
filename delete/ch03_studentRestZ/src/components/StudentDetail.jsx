import { use, Suspense } from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from '../db/data.json';

function StudentDetailContent({ studentPromise }) {
    const { id } = useParams();
    const navigate = useNavigate();

    // use()로 Promise 해결 - 해결될 때까지 렌더링이 일시 중단됨
    const student = use(studentPromise);

    return (
        <div className="student-detail">
            <h2>학생 상세보기</h2>
            <p><strong>이름:</strong> {student.name}</p>
            <p><strong>아이디:</strong> {student.username}</p>
            <p><strong>나이:</strong> {student.age}</p>
            <p><strong>키:</strong> {student.height}cm</p>
            <p><strong>가입일:</strong> {new Date(student.joinDate).toLocaleString('ko-KR')}</p>
            <div className="button-group">
                <button onClick={() => navigate(`/student/${id}/update`)}>수정</button>
                <button onClick={() => navigate(`/student/${id}/delete`)}>삭제</button>
                <button onClick={() => navigate("/")}>목록으로</button>
            </div>
        </div>
    );
}

export default function StudentDetail() {
    const { id } = useParams();

    // Promise 생성 (로컬 데이터 사용)
    const studentPromise = Promise.resolve(data.students.find(s => s.id === parseInt(id)));

    // Suspense: Promise 해결될 때까지 fallback UI 표시
    return (
        <Suspense fallback={<p>로딩 중...</p>}>
            <StudentDetailContent studentPromise={studentPromise} />
        </Suspense>
    );
}
