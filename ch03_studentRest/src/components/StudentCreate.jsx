import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentCreate() {
    const [student, setStudent] = useState({
        name: '',
        username: '',
        age: '',
        height: '',
        joinDate: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setStudent(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // API 호출 (POST)
        fetch("http://localhost:3001/students", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        }).then(res => {
            if (res.ok) navigate("/");
        });
    };

    return (
        <div className="app-container">
            <h1>학생 추가</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <input name="name" placeholder="이름" value={student.name} onChange={handleChange} required />
                </div>
                <div>
                    <input name="username" placeholder="아이디" value={student.username} onChange={handleChange} required />
                </div>
                <div>
                    <input name="age" type="number" placeholder="나이" value={student.age} onChange={handleChange} required />
                </div>
                <div>
                    <input name="height" type="number" placeholder="키(cm)" value={student.height} onChange={handleChange} required />
                </div>
                <div>
                    <input name="joinDate" type="datetime-local" value={student.joinDate} onChange={handleChange} step="1" required />
                </div>
                <button type="submit">학생 등록</button>
            </form>
        </div>
    );
}