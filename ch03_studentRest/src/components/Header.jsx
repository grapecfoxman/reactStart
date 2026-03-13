import { Link } from "react-router-dom";

export default function Header() {
    return (
        <div style={{
            backgroundColor: '#f0f0f0',
            padding: '20px',
            borderBottom: '1px solid #ddd',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <h1 style={{ margin: 0, fontSize: '24px' }}>
                <Link to="/" style={{ textDecoration: 'none', color: '#333' }}>
                    학생 관리
                </Link>
            </h1>
            <div style={{ display: 'flex', gap: '15px' }}>
                <Link to="/" style={{
                    textDecoration: 'none',
                    color: '#007bff',
                    padding: '8px 16px',
                    border: '1px solid #007bff',
                    borderRadius: '4px'
                }}>
                    목록
                </Link>
                <Link to="/create" style={{
                    textDecoration: 'none',
                    color: '#007bff',
                    padding: '8px 16px',
                    border: '1px solid #007bff',
                    borderRadius: '4px'
                }}>
                    추가
                </Link>
            </div>
        </div>
    );
}
