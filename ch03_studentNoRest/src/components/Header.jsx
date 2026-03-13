import { Link } from "react-router-dom";

export default function Header() {
    return (
        <div className="header">
            <h1>
                <Link to="/">학생 정보 관리 시스템1</Link>
            </h1>
            <div className="menu">
                <Link to="/" className="link">
                    학생 목록
                </Link>
                <Link to="/create" className="link">
                    학생 추가
                </Link>
            </div>
        </div>
    );
}
