import { use, Suspense } from "react";
import { useNavigate } from "react-router-dom";

function StudentListContent({ studentsPromise }) {
    const navigate = useNavigate();
    const students = use(studentsPromise);

    return (
        <div className="app-container">
            <h1>학생 목록</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>이름</th>
                        <th>아이디</th>
                        <th>나이</th>
                        <th>키</th>
                        <th>가입일</th>
                        <th>작업</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map(student => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.username}</td>
                            <td>{student.age}세</td>
                            <td>{student.height}cm</td>
                            <td>{new Date(student.joinDate).toLocaleString('ko-KR')}</td>
                            <td>
                                <button onClick={() => navigate(`/student/${student.id}`)}>
                                    상세보기
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function StudentList() {
    // API 호출 (GET)
    const studentsPromise = fetch("http://localhost:3001/students").then(res => res.json());

    return (
        <Suspense fallback={<p>목록 로딩 중...</p>}>
            <StudentListContent studentsPromise={studentsPromise} />
        </Suspense>
    );
}