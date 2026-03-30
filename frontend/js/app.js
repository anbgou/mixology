document.addEventListener('DOMContentLoaded', () => {
    
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const errorDiv = document.getElementById('login-error');

            errorDiv.classList.add('is-hidden');
            document.getElementById('username').classList.remove('input-error');
            document.getElementById('password').classList.remove('input-error');

            if (username === 'andriana' && password === '123456') {
                window.location.href = 'index.html';
            } else {
                errorDiv.classList.remove('is-hidden');
                document.getElementById('username').classList.add('input-error');
                document.getElementById('password').classList.add('input-error');
            }
        });
    }

    const createUserModal = document.getElementById('create-user-modal');
    const openModalBtn = document.getElementById('open-create-dialog');
    const closeModalBtn = document.getElementById('close-dialog');
    const createUserForm = createUserModal?.querySelector('form');

    if (openModalBtn && createUserModal) {
        openModalBtn.addEventListener('click', () => {
            createUserModal.showModal();
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            createUserModal.close();
            createUserForm.reset();
            clearErrors(createUserForm);
        });
    }

    if (createUserForm) {
        createUserForm.addEventListener('submit', (e) => {
            const password = createUserForm.elements['new-password'].value;
            const confirmPassword = createUserForm.elements['confirm-password'].value;
            
            clearErrors(createUserForm);
            let hasError = false;

            if (password !== confirmPassword) {
                showError(createUserForm.elements['confirm-password'], 'passwords do not match');
                hasError = true;
            }

            if (password.length < 6) {
                showError(createUserForm.elements['new-password'], 'too short (min 6 chars)');
                hasError = true;
            }

            if (hasError) {
                e.preventDefault();
                showNotification('validation failed', 'error');
            } else {
                showNotification('user created successfully', 'success');
            }
        });
    }

    const catalogSection = document.getElementById('catalog-section');
    const detailScreen = document.getElementById('detail-screen');
    const backToCatalogBtn = document.getElementById('back-to-catalog');

    if (catalogSection && detailScreen) {
        document.querySelectorAll('.view-detail').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.card');
                const title = card.querySelector('h3').innerText;
                const imgUrl = card.querySelector('.card-image').style.backgroundImage;

                document.getElementById('detail-title').innerText = title.toLowerCase();
                document.getElementById('detail-img').style.backgroundImage = imgUrl;
                
                catalogSection.style.display = 'none';
                detailScreen.style.display = 'block';
                window.scrollTo(0, 0);
            });
        });

        if (backToCatalogBtn) {
            backToCatalogBtn.addEventListener('click', () => {
                detailScreen.style.display = 'none';
                catalogSection.style.display = 'block';
            });
        }
    }

    const userListSection = document.getElementById('user-list-section');
    const editUserScreen = document.getElementById('edit-user-screen');
    const backToListBtn = document.getElementById('back-to-list');

    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const row = e.target.closest('tr');
            const username = row.cells[0].innerText;
            const role = row.cells[1].innerText.trim();

            if (userListSection && editUserScreen) {
                userListSection.classList.add('is-hidden');
                editUserScreen.classList.remove('is-hidden');
                
                document.getElementById('edit-username-display').innerText = username.toLowerCase();
                document.getElementById('edit-username').value = username;
                document.getElementById('edit-role').value = role.toLowerCase();
            }
        });
    });

    if (backToListBtn) {
        backToListBtn.addEventListener('click', () => {
            editUserScreen.classList.add('is-hidden');
            userListSection.classList.remove('is-hidden');
        });
    }

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const row = e.target.closest('tr');
            const username = row.cells[0].innerText;
            if (confirm(`delete user ${username.toLowerCase()}?`)) {
                row.style.opacity = '0';
                setTimeout(() => {
                    row.remove();
                    showNotification('user deleted', 'success');
                }, 300);
            }
        });
    });

    const logoutBtn = document.querySelector('a[href="login.html"]');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            if (!confirm('confirm logout?')) {
                e.preventDefault();
            }
        });
    }

    function showError(inputElement, message) {
        inputElement.classList.add('input-error');
        const errorSpan = document.createElement('span');
        errorSpan.className = 'error-text';
        errorSpan.innerText = message.toLowerCase();
        inputElement.parentNode.appendChild(errorSpan);
    }

    function clearErrors(form) {
        if (!form) return;
        form.querySelectorAll('.error-text').forEach(m => m.remove());
        form.querySelectorAll('.input-error').forEach(i => i.classList.remove('input-error'));
    }

    function showNotification(message, type) {
        const area = document.getElementById('notification-area');
        if (!area) return;
        
        const note = document.createElement('div');
        note.className = `notification ${type}`;
        note.innerText = message.toLowerCase();
        area.appendChild(note);
        
        setTimeout(() => note.classList.add('show'), 10);
        setTimeout(() => {
            note.classList.remove('show');
            setTimeout(() => note.remove(), 300);
        }, 3000);
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cocktailCards = document.querySelectorAll('.card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            cocktailCards.forEach(card => {
                const badge = card.querySelector('.badge');
                
                if (badge) {
                    const baseAlcohol = badge.textContent.toLowerCase();

                    if (filterValue === 'all' || baseAlcohol === filterValue) {
                        card.classList.remove('is-hidden');
                    } else {
                        card.classList.add('is-hidden');
                    }
                }
            });
        });
    });
});


    const track = document.querySelector('.carousel-track');
    
    if (track) {
        const nextButton = document.querySelector('.next-btn');
        const prevButton = document.querySelector('.prev-btn');
        
        let isAnimating = false;

        nextButton.addEventListener('click', () => {
            if (isAnimating) return;
            isAnimating = true;

            const slideWidth = track.firstElementChild.getBoundingClientRect().width;

            track.style.transition = 'transform 0.4s ease-in-out';
            track.style.transform = `translateX(-${slideWidth}px)`;

            track.addEventListener('transitionend', function handleNext() {
                track.style.transition = 'none';
                track.style.transform = 'translateX(0)';
                track.appendChild(track.firstElementChild);
                
                track.removeEventListener('transitionend', handleNext);
                isAnimating = false;
            });
        });

        prevButton.addEventListener('click', () => {
            if (isAnimating) return;
            isAnimating = true;

            const slideWidth = track.firstElementChild.getBoundingClientRect().width;

            track.prepend(track.lastElementChild);
            track.style.transition = 'none';
            track.style.transform = `translateX(-${slideWidth}px)`;

            setTimeout(() => {
                track.style.transition = 'transform 0.4s ease-in-out';
                track.style.transform = 'translateX(0)';

                track.addEventListener('transitionend', function handlePrev() {
                    track.removeEventListener('transitionend', handlePrev);
                    isAnimating = false;
                });
            }, 10);
        });
    }

// --- Логіка Модального Вікна Рецептів ---
    const recipeModal = document.getElementById('recipe-modal');
    
    if (recipeModal) {
        const closeBtn = document.querySelector('.modal-close-btn');
        const viewButtons = document.querySelectorAll('.view-detail'); // Всі кнопки "View recipe"
        
        // Знаходимо елементи всередині модалки, куди будемо вставляти текст/фото
        const modalImg = document.getElementById('modal-img');
        const modalTitle = document.getElementById('modal-title');
        const modalBadge = document.getElementById('modal-badge');

        // Відкриття модалки
        viewButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Знаходимо картку (батьківський елемент), на кнопку якої клікнули
                const card = e.target.closest('.card');
                
                if (card) {
                    // Витягуємо дані з цієї картки
                    const imgSrc = card.querySelector('img').src;
                    const titleText = card.querySelector('h3').textContent;

                    // Підставляємо дані у модальне вікно
                    modalImg.src = imgSrc;
                    modalTitle.textContent = titleText;

                    // Показуємо модалку (додаємо клас)
                    recipeModal.classList.add('is-active');
                    
                    // Блокуємо прокрутку основної сторінки, поки вікно відкрите (крутий UX прийом)
                    document.body.style.overflow = 'hidden'; 
                }
            });
        });

        // Функція для закриття модалки
        const closeModal = () => {
            recipeModal.classList.remove('is-active');
            document.body.style.overflow = ''; // Повертаємо прокрутку сторінці
        };

        closeBtn.addEventListener('click', closeModal);

        window.addEventListener('click', (e) => {
            if (e.target === recipeModal) {
                closeModal();
            }
        });
    
    }