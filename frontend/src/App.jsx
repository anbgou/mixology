import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Users from './components/Users';
import Cocktails from './components/Cocktails';

function App() {
    return (
        <div className="app-container" style={{ minHeight: '100vh', backgroundColor: '#121212', color: '#ffffff' }}>
            <Routes>
                {/* За замовчуванням кидаємо на логін */}
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />
                
                {/* Головна сторінка з коктейлями */}
                <Route path="/cocktails" element={<Cocktails />} />
                
                {/* Сторінка керування користувачами */}
                <Route path="/users" element={<Users />} />
                
                <Route path="*" element={<h2 style={{ padding: '20px' }}>404 - Сторінку не знайдено</h2>} />
            </Routes>
        </div>
    );
}

export default App;