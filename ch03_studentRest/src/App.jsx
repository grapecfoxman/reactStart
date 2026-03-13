import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StudentList from './components/StudentList';
import StudentCreate from './components/StudentCreate';
import StudentDetail from './components/StudentDetail';
import StudentUpdate from './components/StudentUpdate';
import StudentDelete from './components/StudentDelete';
import EmptyPage from './components/EmptyPage';
import Header from './components/Header';
import './App.css';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/create" element={<StudentCreate />} />
        <Route path="/student/:id" element={<StudentDetail />} />
        <Route path="/student/:id/update" element={<StudentUpdate />} />
        <Route path="/student/:id/delete" element={<StudentDelete />} />
        <Route path="*" element={<EmptyPage />} />
      </Routes>
    </Router>
  );
}

export default App;
