import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function StudentUpdate() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [student, setStudent] = useState(null);
    const [form, setForm] = useState({
        name: '',
        username: '',
        age: '',
        height: '',
        joinDate: ''
    });

    useEffect(() => {
        fetch(`http://localhost:3010/students/${id}`)
            .then(res => res.json())
            .then(data => {
                setStudent(data);
                setForm(data);
            });
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // PATCH 요청으로 학생 정보 업데이트
        fetch(`http://localhost:3010/students/${id}`, {
            method: "PATCH",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(form)
        })
            .then(() => {
                navigate(`/student/${id}`);
            });
    };

    if (!student) {
        return <p>로딩 중...</p>;
    }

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
                    type="date"
                    placeholder="가입일"
                    value={form.joinDate}
                    onChange={handleChange}
                    required
                />
            </div>
            <button type="submit">수정 완료</button>
        </form>
    );
}
