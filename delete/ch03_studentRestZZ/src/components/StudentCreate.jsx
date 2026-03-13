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

        // POST 요청으로 새로운 학생 추가
        fetch("http://localhost:3010/students", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(student)
        })
            .then(() => {
                navigate("/");
            });
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>학생 추가</h2>
            <div>
                <input
                    name="name"
                    placeholder="이름"
                    value={student.name}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <input
                    name="username"
                    placeholder="아이디"
                    value={student.username}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <input
                    name="age"
                    type="number"
                    placeholder="나이"
                    value={student.age}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <input
                    name="height"
                    type="number"
                    placeholder="키(cm)"
                    value={student.height}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <input
                    name="joinDate"
                    type="date"
                    placeholder="가입일"
                    value={student.joinDate}
                    onChange={handleChange}
                    required
                />
            </div>
            <button type="submit">등록</button>
        </form>
    );
}
