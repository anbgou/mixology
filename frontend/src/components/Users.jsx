import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Users() {
    // --- СТЕЙТИ ---
    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Стейт для модалки СТВОРЕННЯ
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newUsername, setNewUsername] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [createError, setCreateError] = useState('');

    // Стейт для модалки РЕДАГУВАННЯ
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingUserId, setEditingUserId] = useState(null);
    const [editUsername, setEditUsername] = useState('');
    const [editError, setEditError] = useState('');

    // --- ЛОГІКА ---
    const fetchUsers = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8080/api/users/');
            if (response.ok) {
                const data = await response.json();
                setUsers(data);
            } else {
                setError('failed to load users');
            }
        } catch (err) {
            setError('network error');
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleLogout = () => {
        if (window.confirm('confirm logout?')) {
            navigate('/login');
        }
    };

    const handleDelete = async (userId) => {
        if (!window.confirm('delete this user?')) return;
        try {
            const response = await fetch(`http://127.0.0.1:8080/api/users/${userId}/`, { method: 'DELETE' });
            if (response.ok || response.status === 204) {
                setUsers(users.filter((user) => user.id !== userId));
            } else {
                setError('failed to delete user');
            }
        } catch (err) {
            setError('network error');
        }
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        setCreateError('');

        if (newPassword !== confirmPassword) {
            setCreateError('passwords do not match');
            return;
        }
        if (newPassword.length < 6) {
            setCreateError('too short (min 6 chars)');
            return;
        }

        try {
            const response = await fetch('http://127.0.0.1:8080/api/users/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: newUsername,
                    email: `${newUsername.toLowerCase()}@email.com`,
                    password: newPassword,
                }),
            });

            if (response.ok) {
                setNewUsername('');
                setNewPassword('');
                setConfirmPassword('');
                setIsCreateModalOpen(false);
                fetchUsers();
            } else {
                setCreateError('failed to create user');
            }
        } catch (err) {
            setCreateError('network error');
        }
    };

    // Відкриваємо модалку редагування і підставляємо поточні дані
    const openEditModal = (user) => {
        setEditingUserId(user.id);
        setEditUsername(user.username);
        setEditError('');
        setIsEditModalOpen(true);
    };

    const handleEditUser = async (e) => {
        e.preventDefault();
        setEditError('');

        try {
            const response = await fetch(`http://127.0.0.1:8080/api/users/${editingUserId}/`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: editUsername,
                }),
            });

            if (response.ok) {
                setIsEditModalOpen(false);
                fetchUsers(); // Оновлюємо таблицю після успішного збереження
            } else {
                setEditError('failed to update user');
            }
        } catch (err) {
            setEditError('network error');
        }
    };

    // --- ВІЗУАЛ (JSX) ---
    return (
        <div className="users-dashboard" style={{ padding: '20px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Users Management</h2>
                <button type="button" onClick={handleLogout} style={{ padding: '5px 15px', cursor: 'pointer' }}>
                    Logout
                </button>
            </header>

            {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

            <div>
                <button 
                    type="button" 
                    onClick={() => setIsCreateModalOpen(true)}
                    style={{ marginBottom: '15px', padding: '8px 15px', cursor: 'pointer', backgroundColor: '#ffd700', border: 'none', fontWeight: 'bold' }}
                >
                    + Add New User
                </button>
                
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid #ccc' }}>
                            <th style={{ padding: '10px 0' }}>Username</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px 0' }}>{user.username}</td>
                                <td>user</td>
                                <td>
                                    <button type="button" onClick={() => openEditModal(user)} style={{ marginRight: '10px', cursor: 'pointer' }}>Edit</button>
                                    <button type="button" onClick={() => handleDelete(user.id)} style={{ cursor: 'pointer', color: 'red' }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* --- МОДАЛКА СТВОРЕННЯ --- */}
            {isCreateModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ backgroundColor: '#222', padding: '20px', borderRadius: '8px', width: '300px', color: 'white' }}>
                        <h3 style={{ marginTop: 0 }}>Create New User</h3>
                        {createError && <div style={{ color: '#ff4444', marginBottom: '10px', fontSize: '14px' }}>{createError}</div>}
                        
                        <form onSubmit={handleCreateUser} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <input type="text" placeholder="Username" value={newUsername} onChange={(e) => setNewUsername(e.target.value)} required style={{ padding: '8px' }} />
                            <input type="password" placeholder="Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required style={{ padding: '8px' }} />
                            <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required style={{ padding: '8px' }} />
                            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                <button type="submit" style={{ padding: '8px', flex: 1, backgroundColor: '#ffd700', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>Save</button>
                                <button type="button" onClick={() => setIsCreateModalOpen(false)} style={{ padding: '8px', flex: 1, cursor: 'pointer' }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* --- МОДАЛКА РЕДАГУВАННЯ --- */}
            {isEditModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ backgroundColor: '#222', padding: '20px', borderRadius: '8px', width: '300px', color: 'white' }}>
                        <h3 style={{ marginTop: 0 }}>Edit User</h3>
                        {editError && <div style={{ color: '#ff4444', marginBottom: '10px', fontSize: '14px' }}>{editError}</div>}
                        
                        <form onSubmit={handleEditUser} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <label style={{ fontSize: '14px', color: '#ccc' }}>Username</label>
                            <input 
                                type="text" 
                                value={editUsername} 
                                onChange={(e) => setEditUsername(e.target.value)} 
                                required 
                                style={{ padding: '8px' }} 
                            />
                            
                            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                <button type="submit" style={{ padding: '8px', flex: 1, backgroundColor: '#ffd700', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>Update</button>
                                <button type="button" onClick={() => setIsEditModalOpen(false)} style={{ padding: '8px', flex: 1, cursor: 'pointer' }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Users;