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

        // joinDate를 그대로 저장 (YYYY-MM-DDTHH:mm:ss 형식)
        const studentData = {
            ...student,
            joinDate: student.joinDate
        };

        // 로컬 데이터이므로 실제 추가는 하지 않고 목록으로 이동
        navigate("/");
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
                    type="datetime-local"
                    placeholder="가입일시"
                    value={student.joinDate}
                    onChange={handleChange}
                    step="1"
                    required
                />
            </div>
            <button type="submit">등록</button>
        </form>
    );
}
