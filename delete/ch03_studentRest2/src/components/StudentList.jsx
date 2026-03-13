import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentList() {
    const [students, setStudents] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:3010/students")
            .then(res => {
                return res.json();
            })
            .then(data => {
                setStudents(data);
            });
    }, []);

    const handleSelect = (id) => {
        navigate(`/student/${id}`);
    };

    return (
        <div className="student-list">
            <h2>학생 목록</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>이름</th>
                        <th>아이디</th>
                        <th>나이</th>
                        <th>키</th>
                        <th>가입일</th>
                        <th>선택</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map(student => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.username}</td>
                            <td>{student.age}</td>
                            <td>{student.height}cm</td>
                            <td>{student.joinDate}</td>
                            <td>
                                <button onClick={() => handleSelect(student.id)}>선택</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
