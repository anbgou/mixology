import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Cocktails() {
    const [cocktails, setCocktails] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedCocktail, setSelectedCocktail] = useState(null); // Для модалки
    const [notification, setNotification] = useState({ message: '', type: '' });
    
    const navigate = useNavigate();
    const API_BASE_URL = 'http://127.0.0.1:8080/api/';

    const showNotification = (message, type) => {
        setNotification({ message, type });
        setTimeout(() => setNotification({ message: '', type: '' }), 3000);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [cocktailsRes, categoriesRes] = await Promise.all([
                    fetch(`${API_BASE_URL}cocktails/`),
                    fetch(`${API_BASE_URL}categories/`)
                ]);

                if (cocktailsRes.ok && categoriesRes.ok) {
                    setCocktails(await cocktailsRes.json());
                    setCategories(await categoriesRes.json());
                } else {
                    showNotification('failed to load data', 'error');
                }
            } catch (err) {
                showNotification('network error', 'error');
            }
        };
        fetchData();
    }, []);

    const fetchRecipe = async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}cocktails/${id}/`);
            if (response.ok) {
                setSelectedCocktail(await response.json());
            } else {
                showNotification('failed to load recipe', 'error');
            }
        } catch (err) {
            showNotification('network error', 'error');
        }
    };

    // React-фільтрація: просто відбираємо потрібні елементи з масиву
    const filteredCocktails = activeFilter === 'all' 
        ? cocktails 
        : cocktails.filter(c => c.category_name.toLowerCase() === activeFilter);

    return (
        <div style={{ padding: '20px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Mixology Menu</h2>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button type="button" onClick={() => navigate('/users')} style={{ cursor: 'pointer', padding: '8px 15px' }}>Users</button>
                    <button type="button" onClick={() => navigate('/login')} style={{ cursor: 'pointer', padding: '8px 15px', color: 'red' }}>Logout</button>
                </div>
            </header>

            {notification.message && (
                <div style={{ padding: '10px', marginBottom: '15px', backgroundColor: notification.type === 'error' ? '#ff4444' : '#00C851', color: 'white', borderRadius: '5px' }}>
                    {notification.message}
                </div>
            )}

            {/* --- ФІЛЬТРИ --- */}
            <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button 
                    onClick={() => setActiveFilter('all')}
                    style={{ padding: '8px 15px', cursor: 'pointer', backgroundColor: activeFilter === 'all' ? '#ffd700' : '#eee', border: 'none' }}
                >
                    All
                </button>
                {categories.map(cat => (
                    <button 
                        key={cat.id} 
                        onClick={() => setActiveFilter(cat.name.toLowerCase())}
                        style={{ padding: '8px 15px', cursor: 'pointer', backgroundColor: activeFilter === cat.name.toLowerCase() ? '#ffd700' : '#eee', border: 'none' }}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* --- СІТКА КОКТЕЙЛІВ --- */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                {filteredCocktails.map(cocktail => (
                    <div key={cocktail.id} style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#fff', color: '#000' }}>
                        <div 
                            style={{ height: '200px', backgroundImage: `url(${cocktail.image || cocktail.image_url || 'default.jpg'})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                        />
                        <div style={{ padding: '15px' }}>
                            <h3 style={{ margin: '0 0 10px 0' }}>{cocktail.title}</h3>
                            <span style={{ backgroundColor: '#eee', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
                                {cocktail.category_name}
                            </span>
                            <button 
                                onClick={() => fetchRecipe(cocktail.id)}
                                style={{ display: 'block', width: '100%', marginTop: '15px', padding: '10px', backgroundColor: '#333', color: 'white', border: 'none', cursor: 'pointer' }}
                            >
                                View Recipe
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* --- МОДАЛКА РЕЦЕПТУ --- */}
            {selectedCocktail && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div style={{ backgroundColor: '#fff', color: '#000', padding: '20px', borderRadius: '8px', maxWidth: '500px', width: '90%', position: 'relative' }}>
                        <button 
                            onClick={() => setSelectedCocktail(null)}
                            style={{ position: 'absolute', top: '10px', right: '10px', border: 'none', background: 'transparent', fontSize: '20px', cursor: 'pointer' }}
                        >
                            ✖
                        </button>
                        <img 
                            src={selectedCocktail.image || selectedCocktail.image_url} 
                            alt={selectedCocktail.title} 
                            style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px' }} 
                        />
                        <h2 style={{ marginTop: '15px' }}>{selectedCocktail.title}</h2>
                        <span style={{ backgroundColor: '#eee', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
                            {selectedCocktail.category_name}
                        </span>
                        {/* Тут ти можеш вивести інгредієнти чи опис, якщо вони є в твоєму JSON */}
                        <p style={{ marginTop: '15px', lineHeight: '1.5' }}>
                            {selectedCocktail.description || 'Recipe description will be here...'}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Cocktails;