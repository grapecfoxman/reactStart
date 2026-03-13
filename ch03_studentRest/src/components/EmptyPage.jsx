import { Link } from "react-router-dom";

export default function EmptyPage() {
    return (
        <div className="app-container" style={{ textAlign: 'center' }}>
            <h1>페이지를 찾을 수 없습니다</h1>
            <p>요청하신 페이지가 존재하지 않습니다.</p>
            <Link to="/" style={{
                display: 'inline-block',
                padding: '10px 20px',
                backgroundColor: '#007bff',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '4px'
            }}>
                목록으로 돌아가기
            </Link>
        </div>
    );
}
