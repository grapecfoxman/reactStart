
// 전체적인 흐름 (시퀀스)
// 부모 실행: fetch 호출 → Promise 생성 → 자식에게 전달.
// 자식 진입: use(promise) 호출 → 아직 데이터 없음 → 렌더링 일시 중단.
// Suspense 작동: 자식이 멈췄으므로 fallback UI를 화면에 노출.
// 데이터 도착: Promise가 완료(Resolve)됨.
// 자식 재진입: React가 자식을 다시 그림 → use가 실제 데이터 반환 → 정상 렌더링.
import { use, Suspense } from "react";
import { useParams, useNavigate } from "react-router-dom";

function StudentDeleteContent({ studentPromise }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const student = use(studentPromise);

    const handleDelete = () => {
        // API 호출 (DELETE)
        fetch(`http://localhost:3001/students/${id}`, {
            method: "DELETE"
        }).then(res => {
            if (res.ok) navigate("/");
        });
    };

    return (
        <div className="app-container">
            <h1>학생 삭제 확인</h1>
            <p style={{ color: 'red', fontSize: '18px' }}>⚠️ 정말로 삭제하시겠습니까?</p>
            <p><strong>{student.name}</strong> 학생의 모든 정보가 영구적으로 삭제됩니다.</p>
            <p>이 작업은 되돌릴 수 없습니다.</p>
            <div>
                <button className="btn-danger" onClick={handleDelete}>삭제 확인</button>
                <button className="btn-secondary" onClick={() => navigate(`/student/${id}`)}>취소</button>
            </div>
        </div>
    );
}

export default function StudentDelete() {
    const { id } = useParams();
    const studentPromise = fetch(`http://localhost:3001/students/${id}`).then(res => res.json());

    return (
        <Suspense fallback={<div className="loading">잠시만 기다려주세요...</div>}>
            <StudentDeleteContent studentPromise={studentPromise} />
        </Suspense>
    );
}