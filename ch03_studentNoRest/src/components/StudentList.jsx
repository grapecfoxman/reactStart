import { use, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import data from '../db/data.json';

function StudentListContent({ studentsPromise }) {
    const navigate = useNavigate();

    // use()로 Promise 해결 - 해결될 때까지 렌더링이 일시 중단됨
    const students = use(studentsPromise);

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
                            <td>{new Date(student.joinDate).toLocaleString('ko-KR')}</td>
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

export default function StudentList() {
    // Promise 생성 (로컬 데이터 사용)
    const studentsPromise = Promise.resolve(data.students);

    // Suspense: Promise 해결될 때까지 fallback UI 표시
    return (
        <Suspense fallback={<p>로딩 중...</p>}>
            <StudentListContent studentsPromise={studentsPromise} />
        </Suspense>
    );
}
