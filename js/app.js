document.addEventListener('DOMContentLoaded', () => {
    const API_BASE_URL = 'http://127.0.0.1:8000/api/';

    function showError(inputElement, message) {
        inputElement.classList.add('input-error');
        const errorSpan = document.createElement('span');
        errorSpan.className = 'error-text';
        errorSpan.innerText = message.toLowerCase();
        inputElement.parentNode.appendChild(errorSpan);
    }

    function clearErrors(form) {
        if (!form) return;
        form.querySelectorAll('.error-text').forEach((m) => m.remove());
        form.querySelectorAll('.input-error').forEach((i) => i.classList.remove('input-error'));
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

    const logoutBtn = document.querySelector('a[href="login.html"]');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            if (!window.confirm('confirm logout?')) {
                e.preventDefault();
            }
        });
    }

    const cocktailGrid = document.querySelector('.grid-container');
    const filterContainer = document.querySelector('.filter-container');

    function renderCocktails(cocktails) {
        cocktailGrid.innerHTML = '';
        cocktails.forEach((cocktail) => {
            const card = document.createElement('div');
            card.className = 'card';
            const imageUrl = cocktail.image || cocktail.image_url || 'default.jpg';
            card.innerHTML = `
                <div class="card-image" style="background-image: url('${imageUrl}')"></div>
                <div class="card-content">
                    <h3>${cocktail.title}</h3>
                    <span class="badge">${cocktail.category_name}</span>
                    <button class="btn-primary view-detail" data-id="${cocktail.id}">View Recipe</button>
                </div>
            `;
            cocktailGrid.appendChild(card);
        });
    }

    async function fetchCocktails() {
        if (!cocktailGrid) return;
        try {
            const response = await fetch(`${API_BASE_URL}cocktails/`);
            if (response.ok) {
                const cocktails = await response.json();
                renderCocktails(cocktails);
            } else {
                showNotification('failed to load cocktails', 'error');
            }
        } catch (error) {
            showNotification('network error', 'error');
        }
    }

    function initFilterLogic() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach((button) => {
            button.addEventListener('click', () => {
                filterButtons.forEach((btn) => btn.classList.remove('active'));
                button.classList.add('active');
                const filterValue = button.getAttribute('data-filter');
                const cocktailCards = document.querySelectorAll('.card');
                cocktailCards.forEach((card) => {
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
    }

    async function fetchCategories() {
        if (!filterContainer) return;
        try {
            const response = await fetch(`${API_BASE_URL}categories/`);
            if (response.ok) {
                const categories = await response.json();
                filterContainer.innerHTML = '<button class="filter-btn active" data-filter="all">All</button>';
                categories.forEach((category) => {
                    const btn = document.createElement('button');
                    btn.className = 'filter-btn';
                    btn.setAttribute('data-filter', category.name.toLowerCase());
                    btn.textContent = category.name;
                    filterContainer.appendChild(btn);
                });
                initFilterLogic();
            }
        } catch (error) {
            showNotification('failed to load filters', 'error');
        }
    }

    fetchCocktails();
    fetchCategories();

    const recipeModal = document.getElementById('recipe-modal');
    if (cocktailGrid && recipeModal) {
        cocktailGrid.addEventListener('click', async (e) => {
            const { target } = e;
            if (target.classList.contains('view-detail')) {
                const cocktailId = target.getAttribute('data-id');
                try {
                    const response = await fetch(`${API_BASE_URL}cocktails/${cocktailId}/`);
                    if (response.ok) {
                        const cocktailDetails = await response.json();
                        document.getElementById('modal-img').src = cocktailDetails.image || cocktailDetails.image_url;
                        document.getElementById('modal-title').textContent = cocktailDetails.title;
                        document.getElementById('modal-badge').textContent = cocktailDetails.category_name;
                        recipeModal.classList.add('is-active');
                        document.body.style.overflow = 'hidden';
                    } else {
                        showNotification('failed to load details', 'error');
                    }
                } catch (error) {
                    showNotification('network error', 'error');
                }
            }
        });
    }

    if (recipeModal) {
        const closeBtn = document.querySelector('.modal-close-btn');
        const closeModal = () => {
            recipeModal.classList.remove('is-active');
            document.body.style.overflow = '';
        };
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        window.addEventListener('click', (e) => {
            const { target } = e;
            if (target === recipeModal) closeModal();
        });
    }

    const userTableBody = document.querySelector('#user-list-section tbody');
    const createUserModal = document.getElementById('create-user-modal');
    const openModalBtn = document.getElementById('open-create-dialog');
    const closeModalBtn = document.getElementById('close-dialog');
    const createUserForm = createUserModal ? createUserModal.querySelector('form') : null;
    const editUserScreen = document.getElementById('edit-user-screen');
    const userListSection = document.getElementById('user-list-section');
    const backToListBtn = document.getElementById('back-to-list');

    async function fetchUsers() {
        if (!userTableBody) return;
        try {
            const response = await fetch(`${API_BASE_URL}users/`);
            if (response.ok) {
                const users = await response.json();
                userTableBody.innerHTML = '';
                users.forEach((user) => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${user.username}</td>
                        <td>user</td>
                        <td>
                            <button class="btn-edit" data-id="${user.id}">Edit</button>
                            <button class="btn-delete" data-id="${user.id}">Delete</button>
                        </td>
                    `;
                    userTableBody.appendChild(tr);
                });
            } else {
                showNotification('failed to load users', 'error');
            }
        } catch (error) {
            showNotification('network error', 'error');
        }
    }

    if (userTableBody) fetchUsers();

    if (openModalBtn && createUserModal) {
        openModalBtn.addEventListener('click', () => {
            createUserModal.showModal();
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            createUserModal.close();
            if (createUserForm) {
                createUserForm.reset();
                clearErrors(createUserForm);
            }
        });
    }

    if (createUserForm) {
        createUserForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const passwordInput = createUserForm.elements['new-password'];
            const confirmPasswordInput = createUserForm.elements['confirm-password'];
            const usernameInput = createUserForm.elements['new-username'] || createUserForm.querySelector('input[type="text"]');

            clearErrors(createUserForm);
            let hasError = false;

            if (passwordInput.value !== confirmPasswordInput.value) {
                showError(confirmPasswordInput, 'passwords do not match');
                hasError = true;
            }

            if (passwordInput.value.length < 6) {
                showError(passwordInput, 'too short (min 6 chars)');
                hasError = true;
            }

            if (hasError) {
                showNotification('validation failed', 'error');
                return;
            }

            try {
                const response = await fetch(`${API_BASE_URL}users/`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        username: usernameInput.value,
                        email: `${usernameInput.value.toLowerCase()}@email.com`,
                        password: passwordInput.value,
                    }),
                });

                if (response.ok) {
                    showNotification('user created successfully', 'success');
                    createUserModal.close();
                    createUserForm.reset();
                    fetchUsers();
                } else {
                    showNotification('failed to create user', 'error');
                }
            } catch (error) {
                showNotification('network error', 'error');
            }
        });
    }

    if (userTableBody) {
        userTableBody.addEventListener('click', async (e) => {
            const { target } = e;

            if (target.classList.contains('btn-delete')) {
                const userId = target.getAttribute('data-id');
                const row = target.closest('tr');

                if (window.confirm('delete this user?')) {
                    try {
                        const response = await fetch(`${API_BASE_URL}users/${userId}/`, { method: 'DELETE' });
                        if (response.ok || response.status === 204) {
                            row.style.transition = 'opacity 0.3s ease';
                            row.style.opacity = '0';
                            setTimeout(() => {
                                row.remove();
                                showNotification('user deleted', 'success');
                            }, 300);
                        } else {
                            showNotification('failed to delete', 'error');
                        }
                    } catch (err) {
                        showNotification('network error', 'error');
                    }
                }
            }

            if (target.classList.contains('btn-edit')) {
                const userId = target.getAttribute('data-id');
                const row = target.closest('tr');
                const username = row.cells[0].innerText;
                const role = row.cells[1].innerText.trim();

                userListSection.classList.add('is-hidden');
                editUserScreen.classList.remove('is-hidden');

                document.getElementById('edit-username-display').innerText = username.toLowerCase();
                document.getElementById('edit-username').value = username;
                document.getElementById('edit-role').value = role.toLowerCase();
                editUserScreen.setAttribute('data-current-id', userId);
            }
        });
    }

    const editForm = editUserScreen ? editUserScreen.querySelector('form') : null;

    if (editForm && editUserScreen) {
        editForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const userId = editUserScreen.getAttribute('data-current-id');
            const newUsername = document.getElementById('edit-username').value;

            try {
                const response = await fetch(`${API_BASE_URL}users/${userId}/`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        username: newUsername,
                    }),
                });

                if (response.ok) {
                    showNotification('user updated successfully', 'success');
                    editUserScreen.classList.add('is-hidden');
                    userListSection.classList.remove('is-hidden');
                    fetchUsers();
                } else {
                    showNotification('failed to update user', 'error');
                }
            } catch (err) {
                showNotification('network error', 'error');
            }
        });
    }

    if (backToListBtn && editUserScreen && userListSection) {
        backToListBtn.addEventListener('click', () => {
            editUserScreen.classList.add('is-hidden');
            userListSection.classList.remove('is-hidden');
        });
    }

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
});
