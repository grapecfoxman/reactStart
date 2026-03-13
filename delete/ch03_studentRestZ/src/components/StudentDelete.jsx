import { use, Suspense } from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from '../db/data.json';
// 전체적인 흐름 (시퀀스)
// 부모 실행: fetch 호출 → Promise 생성 → 자식에게 전달.
// 자식 진입: use(promise) 호출 → 아직 데이터 없음 → 렌더링 일시 중단.
// Suspense 작동: 자식이 멈췄으므로 fallback UI를 화면에 노출.
// 데이터 도착: Promise가 완료(Resolve)됨.
// 자식 재진입: React가 자식을 다시 그림 → use가 실제 데이터 반환 → 정상 렌더링.
function StudentDeleteContent({ studentPromise }) {
    const { id } = useParams();
    const navigate = useNavigate();

    // use()로 Promise 해결 - 해결될 때까지 렌더링이 일시 중단됨
    const student = use(studentPromise);

    const handleDelete = () => {
        // 로컬 데이터이므로 실제 삭제는 하지 않고 목록으로 이동
        navigate("/");
    };

    return (
        <div className="student-delete">
            <p><strong>{student.name}</strong> 학생을 삭제하시겠습니까?</p>
            <button onClick={handleDelete}>삭제</button>
            <button onClick={() => navigate(`/student/${id}`)}>취소</button>
        </div>
    );
}

export default function StudentDelete() {
    const { id } = useParams();

    // Promise 생성 (로컬 데이터 사용)
    const studentPromise = Promise.resolve(data.students.find(s => s.id === parseInt(id)));

    // Suspense: Promise 해결될 때까지 fallback UI 표시
    return (
        <Suspense fallback={<p>로딩 중...</p>}>
            <StudentDeleteContent studentPromise={studentPromise} />
        </Suspense>
    );
}
