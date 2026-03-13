import { use, Suspense, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from '../db/data.json';

function StudentUpdateContent({ studentPromise }) {
    const { id } = useParams();
    const navigate = useNavigate();

    // use()로 Promise 해결 - 해결될 때까지 렌더링이 일시 중단됨
    const student = use(studentPromise);
    const [form, setForm] = useState(student);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        let formattedForm = { ...form };

        // 그대로 저장 (YYYY-MM-DDTHH:mm:ss 형식)
        // 변환이 필요 없음

        // 로컬 데이터이므로 실제 업데이트는 하지 않고 상세보기로 이동
        navigate(`/student/${id}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>학생 수정</h2>
            <div>
                <input
                    name="name"
                    placeholder="이름"
                    value={form.name}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <input
                    name="username"
                    placeholder="아이디"
                    value={form.username}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <input
                    name="age"
                    type="number"
                    placeholder="나이"
                    value={form.age}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <input
                    name="height"
                    type="number"
                    placeholder="키(cm)"
                    value={form.height}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <input
                    name="joinDate"
                    type="datetime-local"
                    placeholder="가입일시"
                    value={form.joinDate && form.joinDate.includes('T') ? form.joinDate.substring(0, 19) : form.joinDate}
                    onChange={handleChange}
                    step="1"
                    required
                />
            </div>
            <button type="submit">수정 완료</button>
        </form>
    );
}

export default function StudentUpdate() {
    const { id } = useParams();

    // Promise 생성 (로컬 데이터 사용)
    const studentPromise = Promise.resolve(data.students.find(s => s.id === parseInt(id)));

    // Suspense: Promise 해결될 때까지 fallback UI 표시
    return (
        <Suspense fallback={<p>로딩 중...</p>}>
            <StudentUpdateContent studentPromise={studentPromise} />
        </Suspense>
    );
}
