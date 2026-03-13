import './App.css';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import StudentList from './components/StudentList';
import StudentCreate from './components/StudentCreate';
import StudentDetail from './components/StudentDetail';
import StudentUpdate from './components/StudentUpdate';
import StudentDelete from './components/StudentDelete';
import EmptyPage from './components/EmptyPage';

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/create" element={<StudentCreate />} />
          <Route path="/student/:id" element={<StudentDetail />} />
          <Route path="/student/:id/update" element={<StudentUpdate />} />
          <Route path="/student/:id/delete" element={<StudentDelete />} />
          <Route path="*" element={<EmptyPage />} />
        </Routes>
      </main>
    </div>
  );
}
