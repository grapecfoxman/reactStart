import { use, Suspense, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function StudentUpdateContent({ studentPromise }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const student = use(studentPromise);
    const [form, setForm] = useState(student);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // API 호출 (PUT)
        fetch(`http://localhost:3001/students/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        }).then(res => {
            if (res.ok) navigate(`/student/${id}`);
        });
    };

    return (
        <div className="app-container">
            <h1>학생 수정</h1>
            <form onSubmit={handleSubmit}>
                <div><input name="name" placeholder="이름" value={form.name} onChange={handleChange} required /></div>
                <div><input name="username" placeholder="아이디" value={form.username} onChange={handleChange} required /></div>
                <div><input name="age" type="number" placeholder="나이" value={form.age} onChange={handleChange} required /></div>
                <div><input name="height" type="number" placeholder="키(cm)" value={form.height} onChange={handleChange} required /></div>
                <div><input name="joinDate" type="datetime-local" value={form.joinDate?.substring(0, 19)} onChange={handleChange} step="1" required /></div>
                <button type="submit">수정 완료</button>
                <button type="button" className="btn-secondary" onClick={() => navigate(`/student/${id}`)}>취소</button>
            </form>
        </div>
    );
}

export default function StudentUpdate() {
    const { id } = useParams();
    const studentPromise = fetch(`http://localhost:3001/students/${id}`).then(res => res.json());

    return (
        <Suspense fallback={<p>데이터 불러오는 중...</p>}>
            <StudentUpdateContent studentPromise={studentPromise} />
        </Suspense>
    );
}