document.addEventListener('DOMContentLoaded', () => {

    /* =====================================================
       1. ТЕМА (Темна / Світла)
    ===================================================== */
    const html = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');

    const savedTheme = localStorage.getItem('mx-theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    if (themeToggle) updateToggleLabel(savedTheme);

    function updateToggleLabel(theme) {
        const icon  = themeToggle.querySelector('.toggle-icon');
        const label = themeToggle.querySelector('.toggle-label');
        if (theme === 'dark') {
            icon.textContent  = '☀️';
            if (label) label.textContent = 'Light';
        } else {
            icon.textContent  = '🌙';
            if (label) label.textContent = 'Dark';
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = html.getAttribute('data-theme');
            const next    = current === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', next);
            localStorage.setItem('mx-theme', next);
            updateToggleLabel(next);
        });
    }

    /* =====================================================
       2. CUSTOM CURSOR
    ===================================================== */
    const cursorDot  = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let ringX  = 0, ringY  = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
        });

        // Smooth lag for ring
        function animateRing() {
            ringX += (mouseX - ringX) * 0.14;
            ringY += (mouseY - ringY) * 0.14;
            cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
            requestAnimationFrame(animateRing);
        }
        animateRing();

        // Hover effect on interactive elements
        const interactiveEls = 'a, button, input, select, textarea, .card, label';
        document.querySelectorAll(interactiveEls).forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('is-hovering'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('is-hovering'));
        });

        document.addEventListener('mouseleave', () => {
            cursorDot.style.opacity  = '0';
            cursorRing.style.opacity = '0';
        });
        document.addEventListener('mouseenter', () => {
            cursorDot.style.opacity  = '1';
            cursorRing.style.opacity = '1';
        });
    }

    /* =====================================================
       3. SCROLL REVEAL (Intersection Observer)
    ===================================================== */
    const revealEls = document.querySelectorAll('.reveal');

    if (revealEls.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach(el => observer.observe(el));
    }

    /* =====================================================
       4. BACK TO TOP BUTTON
    ===================================================== */
    const backToTopBtn = document.getElementById('back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }, { passive: true });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* =====================================================
       5. ANIMATED COUNTER (Hero Stats)
    ===================================================== */
    function animateCounter(el, target, duration = 1600) {
        const start    = performance.now();
        const isFloat  = target % 1 !== 0;
        
        function update(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const value    = eased * target;
            el.textContent = isFloat
                ? value.toFixed(1)
                : Math.floor(value).toString();
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target.toString();
        }

        requestAnimationFrame(update);
    }

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    document.querySelectorAll('.stat-number[data-target]').forEach(el => {
                        const target = parseFloat(el.getAttribute('data-target'));
                        animateCounter(el, target);
                    });
                    statsObserver.disconnect();
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }

    /* =====================================================
       6. COCKTAIL DATA (вбудовані рецепти)
    ===================================================== */
    const COCKTAIL_DATA = {
        'negroni': {
            name: 'Negroni',
            spirit: 'Gin',
            image: 'https://images.unsplash.com/photo-1651877546976-ab61bf889b68?w=600&auto=format&fit=crop&q=60',
            ingredients: [
                '45ml London Dry Gin',
                '30ml Campari',
                '30ml Sweet Red Vermouth',
                'Large ice cube',
                'Orange peel (garnish)'
            ],
            instructions: [
                'Combine gin, Campari, and vermouth in a mixing glass.',
                'Fill with ice and stir for 30 seconds until well chilled.',
                'Strain into a rocks glass over a large ice cube.',
                'Express orange peel over the glass and use as garnish.'
            ]
        },
        'old fashioned': {
            name: 'Old Fashioned',
            spirit: 'Whiskey',
            image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop',
            ingredients: [
                '60ml Bourbon or Rye Whiskey',
                '1 Sugar cube (or 5ml simple syrup)',
                '2–3 dashes Angostura Bitters',
                '1 dash Orange Bitters',
                'Orange twist & Maraschino cherry (garnish)'
            ],
            instructions: [
                'Place the sugar cube in a rocks glass and saturate with bitters.',
                'Add a splash of water and muddle until dissolved.',
                'Fill the glass with large ice cubes and add the whiskey.',
                'Stir gently to combine and chill, about 20 seconds.',
                'Garnish with an orange twist and a cherry.'
            ]
        },
        'mojito': {
            name: 'Mojito',
            spirit: 'Rum',
            image: 'https://images.unsplash.com/photo-1609345265499-2133bbeb6ce5?w=600&auto=format&fit=crop&q=60',
            ingredients: [
                '60ml White Rum',
                '30ml Fresh Lime Juice',
                '20ml Simple Syrup',
                '10–12 Fresh Mint Leaves',
                'Soda Water (top up)',
                'Lime wedge & mint sprig (garnish)'
            ],
            instructions: [
                'Gently muddle mint leaves with simple syrup in a highball glass — press, don\'t tear.',
                'Add lime juice and fill the glass halfway with crushed ice.',
                'Pour rum over the ice and stir to combine.',
                'Top with soda water and add more crushed ice to fill.',
                'Garnish with a lime wedge and a slap of fresh mint.'
            ]
        },
        'margarita': {
            name: 'Margarita',
            spirit: 'Tequila',
            image: 'https://images.unsplash.com/photo-1648231836084-ef9ab0c7225c?q=80&w=1170&auto=format&fit=crop',
            ingredients: [
                '60ml Blanco Tequila',
                '30ml Triple Sec (Cointreau)',
                '30ml Fresh Lime Juice',
                '10ml Agave Syrup',
                'Flaked Salt (rim)',
                'Lime wheel (garnish)'
            ],
            instructions: [
                'Rub a lime wedge around the rim of a coupe glass and dip in flaked salt.',
                'Combine tequila, Cointreau, lime juice, and agave syrup in a shaker.',
                'Add ice and shake vigorously for 12–15 seconds.',
                'Double strain into the prepared glass.',
                'Garnish with a lime wheel on the rim.'
            ]
        },
        'espresso martini': {
            name: 'Espresso Martini',
            spirit: 'Vodka',
            image: 'https://images.unsplash.com/photo-1676471793068-0db319151c3a?w=600&auto=format&fit=crop&q=60',
            ingredients: [
                '50ml Premium Vodka',
                '35ml Freshly Brewed Espresso (cooled)',
                '20ml Coffee Liqueur (Kahlúa)',
                '10ml Simple Syrup',
                '3 Coffee Beans (garnish)'
            ],
            instructions: [
                'Brew a shot of espresso and let it cool slightly.',
                'Combine vodka, espresso, Kahlúa, and syrup in a shaker.',
                'Add plenty of ice and shake very hard for 15 seconds — the foam requires energy.',
                'Double strain into a chilled coupe glass.',
                'Float three coffee beans in the center of the foam for garnish.'
            ]
        },
        'whiskey sour': {
            name: 'Whiskey Sour',
            spirit: 'Whiskey',
            image: 'https://images.unsplash.com/photo-1713720441159-466472b29b54?w=600&auto=format&fit=crop&q=60',
            ingredients: [
                '60ml Bourbon Whiskey',
                '30ml Fresh Lemon Juice',
                '20ml Simple Syrup',
                '1 Egg White (optional, for foam)',
                'Angostura Bitters (garnish)',
                'Maraschino cherry & lemon slice (garnish)'
            ],
            instructions: [
                'If using egg white: dry shake all ingredients without ice for 10 seconds to emulsify.',
                'Add ice and shake vigorously for another 12 seconds.',
                'Strain into a rocks glass over a large ice cube.',
                'Dot a few drops of Angostura bitters on the foam.',
                'Use a cocktail pick to draw through the drops for a decorative pattern.'
            ]
        },
        'aperol spritz': {
            name: 'Aperol Spritz',
            spirit: 'Prosecco',
            image: 'https://images.unsplash.com/photo-1693761997828-03002585085f?w=600&auto=format&fit=crop&q=60',
            ingredients: [
                '90ml Prosecco',
                '60ml Aperol',
                '30ml Soda Water',
                'Large ice cubes',
                'Orange slice (garnish)',
                'Olives (optional)'
            ],
            instructions: [
                'Fill a large wine glass with plenty of ice cubes.',
                'Pour in the Aperol first, then the Prosecco.',
                'Top with a splash of soda water.',
                'Gently stir once — you want to preserve the bubbles.',
                'Garnish with a half-slice of orange.'
            ]
        },
        'cosmopolitan': {
            name: 'Cosmopolitan',
            spirit: 'Vodka',
            image: 'https://plus.unsplash.com/premium_photo-1721929720453-f2b51d5b6e9d?w=600&auto=format&fit=crop&q=60',
            ingredients: [
                '45ml Citrus Vodka',
                '15ml Cointreau',
                '30ml Cranberry Juice',
                '15ml Fresh Lime Juice',
                'Flamed Orange Peel (garnish)'
            ],
            instructions: [
                'Combine vodka, Cointreau, cranberry juice, and lime juice in a shaker.',
                'Add ice and shake vigorously for 10–12 seconds.',
                'Double strain into a chilled martini glass.',
                'Hold an orange peel over the glass and pinch to spray the oils, then briefly flame for aroma.',
                'Drop or rest the peel on the rim as garnish.'
            ]
        },
        'mai tai': {
            name: 'Mai Tai',
            spirit: 'Rum',
            image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop',
            ingredients: [
                '45ml Aged Dark Rum',
                '15ml White Rum (float)',
                '25ml Fresh Lime Juice',
                '15ml Orange Curaçao',
                '15ml Orgeat Syrup',
                'Mint sprig & lime wheel (garnish)'
            ],
            instructions: [
                'Combine aged rum, lime juice, Curaçao, and orgeat in a shaker.',
                'Add crushed ice and shake briefly, about 5 seconds.',
                'Pour unstrained into a tiki mug or rocks glass.',
                'Float white rum over the back of a spoon on top.',
                'Garnish with a mint sprig, lime wheel, and a cocktail umbrella if feeling festive.'
            ]
        },
        'bloody mary': {
            name: 'Bloody Mary',
            spirit: 'Vodka',
            image: 'https://images.unsplash.com/photo-1541546339599-ecdbfcf77378?w=600&auto=format&fit=crop&q=60',
            ingredients: [
                '50ml Vodka',
                '120ml Tomato Juice',
                '15ml Fresh Lemon Juice',
                '2 dashes Worcestershire Sauce',
                '2 dashes Tabasco',
                'Salt, Pepper, Celery Salt',
                'Celery stalk & lemon wedge (garnish)'
            ],
            instructions: [
                'Rim a highball glass with celery salt.',
                'Combine vodka, tomato juice, lemon juice, Worcestershire, and Tabasco in a shaker.',
                'Season with salt, pepper, and a pinch of horseradish if desired.',
                'Roll gently between the shaker and glass twice — do not shake, you want a silky texture.',
                'Fill the glass with ice, garnish with celery, lemon, and your choice of extras.'
            ]
        },
        'piña colada': {
            name: 'Piña Colada',
            spirit: 'Rum',
            image: 'https://plus.unsplash.com/premium_photo-1720446087838-bc14e8ce1f4b?w=600&auto=format&fit=crop&q=60',
            ingredients: [
                '60ml White Rum',
                '60ml Coconut Cream',
                '90ml Fresh Pineapple Juice',
                '1 Cup Crushed Ice',
                'Pineapple slice & cherry (garnish)'
            ],
            instructions: [
                'Add rum, coconut cream, and pineapple juice to a blender.',
                'Add a generous cup of crushed ice.',
                'Blend on high for 20–25 seconds until smooth and creamy.',
                'Pour into a chilled hurricane or tiki glass.',
                'Garnish with a pineapple slice, maraschino cherry, and a paper straw.'
            ]
        },
        'dark and stormy': {
            name: 'Dark and Stormy',
            spirit: 'Rum',
            image: 'https://images.unsplash.com/photo-1643660090242-6a7322d18be9?w=600&auto=format&fit=crop&q=60',
            ingredients: [
                '60ml Gosling\'s Black Seal Dark Rum',
                '150ml Spicy Ginger Beer',
                '15ml Fresh Lime Juice',
                'Lime wheel & crystallised ginger (garnish)'
            ],
            instructions: [
                'Fill a highball glass with ice cubes.',
                'Pour in the ginger beer and lime juice.',
                'Gently pour the dark rum over the back of a bar spoon so it floats on top.',
                'Do not stir — the layered look is part of the presentation.',
                'Garnish with a lime wheel and a piece of crystallised ginger.'
            ]
        }
    };

    /* =====================================================
       7. FILTER LOGIC (з анімацією)
    ===================================================== */
    function initFilterLogic() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filterValue  = button.getAttribute('data-filter');
                const cocktailCards = document.querySelectorAll('#cocktail-grid .card');

                cocktailCards.forEach(card => {
                    const badge    = card.querySelector('.badge');
                    const category = badge ? badge.textContent.toLowerCase() : '';
                    const matches  = filterValue === 'all' || category === filterValue;

                    if (!matches) {
                        card.classList.add('fade-out');
                        setTimeout(() => {
                            card.classList.add('is-hidden');
                            card.classList.remove('fade-out');
                        }, 250);
                    } else {
                        card.classList.remove('is-hidden');
                        card.classList.add('fade-in');
                        setTimeout(() => card.classList.remove('fade-in'), 300);
                    }
                });
            });
        });
    }

    initFilterLogic();

    /* =====================================================
       8. RECIPE MODAL (з реальними рецептами)
    ===================================================== */
    const recipeModal    = document.getElementById('recipe-modal');
    const cocktailGrid   = document.getElementById('cocktail-grid');
    const modalImg       = document.getElementById('modal-img');
    const modalTitle     = document.getElementById('modal-title');
    const modalBadge     = document.getElementById('modal-badge');
    const ingredientsList  = document.querySelector('.ingredients-list');
    const instructionsList = document.querySelector('.instructions-list');

    function openModal(cocktailName) {
        const key    = cocktailName.toLowerCase();
        const data   = COCKTAIL_DATA[key];
        if (!data || !recipeModal) return;

        if (modalImg)    modalImg.src = data.image;
        if (modalImg)    modalImg.alt = data.name;
        if (modalTitle)  modalTitle.textContent = data.name;
        if (modalBadge)  modalBadge.textContent = data.spirit;

        if (ingredientsList) {
            ingredientsList.innerHTML = data.ingredients
                .map(i => `<li>${i}</li>`)
                .join('');
        }

        if (instructionsList) {
            instructionsList.innerHTML = data.instructions
                .map(s => `<li>${s}</li>`)
                .join('');
        }

        recipeModal.classList.add('is-active');
        document.body.style.overflow = 'hidden';
    }

    if (cocktailGrid) {
        cocktailGrid.addEventListener('click', e => {
            if (e.target.classList.contains('view-detail')) {
                const card = e.target.closest('.card');
                const name = card ? card.querySelector('.card-info h3').textContent : '';
                openModal(name);
            }
        });
    }

    function closeModal() {
        if (!recipeModal) return;
        recipeModal.classList.remove('is-active');
        document.body.style.overflow = '';
    }

    const closeBtn = document.querySelector('.modal-close-btn');
    if (closeBtn)    closeBtn.addEventListener('click', closeModal);
    if (recipeModal) {
        recipeModal.addEventListener('click', e => {
            if (e.target === recipeModal) closeModal();
        });
    }
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeModal();
    });

    /* =====================================================
       9. PARTNERS CAROUSEL (з авто-прокруткою)
    ===================================================== */
    const track = document.querySelector('.carousel-track');
    if (track) {
        const nextButton = document.querySelector('.next-btn');
        const prevButton = document.querySelector('.prev-btn');
        let isAnimating  = false;
        let autoInterval = null;

        function slideNext() {
            if (isAnimating) return;
            isAnimating = true;
            const slideWidth = track.firstElementChild.getBoundingClientRect().width;
            track.style.transition = 'transform 0.4s ease-in-out';
            track.style.transform  = `translateX(-${slideWidth}px)`;

            track.addEventListener('transitionend', function handleNext() {
                track.style.transition = 'none';
                track.style.transform  = 'translateX(0)';
                track.appendChild(track.firstElementChild);
                track.removeEventListener('transitionend', handleNext);
                isAnimating = false;
            });
        }

        function slidePrev() {
            if (isAnimating) return;
            isAnimating = true;
            const slideWidth = track.firstElementChild.getBoundingClientRect().width;
            track.prepend(track.lastElementChild);
            track.style.transition = 'none';
            track.style.transform  = `translateX(-${slideWidth}px)`;

            setTimeout(() => {
                track.style.transition = 'transform 0.4s ease-in-out';
                track.style.transform  = 'translateX(0)';
                track.addEventListener('transitionend', function handlePrev() {
                    track.removeEventListener('transitionend', handlePrev);
                    isAnimating = false;
                });
            }, 10);
        }

        if (nextButton) nextButton.addEventListener('click', slideNext);
        if (prevButton) prevButton.addEventListener('click', slidePrev);

        // Auto-play carousel
        function startAuto()  { autoInterval = setInterval(slideNext, 3200); }
        function stopAuto()   { clearInterval(autoInterval); }

        startAuto();
        track.parentElement.addEventListener('mouseenter', stopAuto);
        track.parentElement.addEventListener('mouseleave', startAuto);
    }

    /* =====================================================
       10. LOGIN FORM
    ===================================================== */
    function showError(inputEl, message) {
        inputEl.classList.add('input-error');
        const errorSpan       = document.createElement('span');
        errorSpan.className   = 'error-text';
        errorSpan.innerText   = message.toLowerCase();
        inputEl.parentNode.appendChild(errorSpan);
    }

    function clearErrors(form) {
        if (!form) return;
        form.querySelectorAll('.error-text').forEach(m => m.remove());
        form.querySelectorAll('.input-error').forEach(i => i.classList.remove('input-error'));
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', e => {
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

    // Logout confirmation
    const logoutBtn = document.querySelector('a[href="login.html"]');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', e => {
            if (!window.confirm('Confirm logout?')) e.preventDefault();
        });
    }

    /* =====================================================
       11. NOTIFICATIONS
    ===================================================== */
    function showNotification(message, type) {
        const area = document.getElementById('notification-area');
        if (!area) return;

        const note       = document.createElement('div');
        note.className   = `notification ${type}`;
        note.innerText   = message.toLowerCase();
        area.appendChild(note);

        setTimeout(() => note.classList.add('show'), 10);
        setTimeout(() => {
            note.classList.remove('show');
            setTimeout(() => note.remove(), 300);
        }, 3000);
    }

    /* =====================================================
       12. USER MANAGEMENT (users.html)
    ===================================================== */
    const API_BASE_URL   = 'http://127.0.0.1:8000/api/';
    const userTableBody  = document.querySelector('#user-list-section tbody');
    const createUserModal  = document.getElementById('create-user-modal');
    const openModalBtn   = document.getElementById('open-create-dialog');
    const closeModalBtn  = document.getElementById('close-dialog');
    const createUserForm = createUserModal ? createUserModal.querySelector('form') : null;
    const editUserScreen = document.getElementById('edit-user-screen');
    const userListSection = document.getElementById('user-list-section');
    const backToListBtn  = document.getElementById('back-to-list');

    async function fetchUsers() {
        if (!userTableBody) return;
        try {
            const response = await fetch(`${API_BASE_URL}users/`);
            if (response.ok) {
                const users = await response.json();
                userTableBody.innerHTML = '';
                users.forEach(user => {
                    const roleClass = user.role === 'admin' ? 'role-admin' : 'role-regular';
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${user.username}</td>
                        <td><span class="badge-role ${roleClass}">${user.role}</span></td>
                        <td>
                            <button class="btn-action btn-edit" data-id="${user.id}">Edit</button>
                            <button class="btn-action btn-delete" data-id="${user.id}">Delete</button>
                        </td>`;
                    userTableBody.appendChild(tr);
                });
            }
        } catch (err) {
            // Static HTML fallback — no-op
        }
    }

    if (openModalBtn && createUserModal) {
        openModalBtn.addEventListener('click', () => createUserModal.showModal());
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            createUserModal.close();
            if (createUserForm) { createUserForm.reset(); clearErrors(createUserForm); }
        });
    }

    if (createUserForm) {
        createUserForm.addEventListener('submit', async e => {
            e.preventDefault();
            const passwordInput        = createUserForm.elements['new-password'];
            const confirmPasswordInput = createUserForm.elements['confirm-password'];
            const usernameInput        = createUserForm.elements['new-username']
                                      || createUserForm.querySelector('input[type="text"]');

            clearErrors(createUserForm);
            let hasError = false;

            if (passwordInput.value !== confirmPasswordInput.value) {
                showError(confirmPasswordInput, 'Passwords do not match');
                hasError = true;
            }
            if (passwordInput.value.length < 6) {
                showError(passwordInput, 'Too short (min 6 chars)');
                hasError = true;
            }
            if (hasError) { showNotification('Validation failed', 'error'); return; }

            try {
                const response = await fetch(`${API_BASE_URL}users/`, {
                    method:  'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body:    JSON.stringify({
                        username: usernameInput.value,
                        email:    `${usernameInput.value.toLowerCase()}@email.com`,
                        password: passwordInput.value,
                    }),
                });
                if (response.ok) {
                    showNotification('User created', 'success');
                    createUserModal.close();
                    createUserForm.reset();
                    fetchUsers();
                } else {
                    showNotification('Failed to create user', 'error');
                }
            } catch (err) {
                showNotification('Network error', 'error');
            }
        });
    }

    if (userTableBody) {
        userTableBody.addEventListener('click', async e => {
            const { target } = e;

            if (target.classList.contains('btn-delete')) {
                const userId = target.getAttribute('data-id');
                const row    = target.closest('tr');
                if (window.confirm('Delete this user?')) {
                    try {
                        const response = await fetch(`${API_BASE_URL}users/${userId}/`, { method: 'DELETE' });
                        if (response.ok || response.status === 204) {
                            row.style.transition = 'opacity 0.3s ease';
                            row.style.opacity    = '0';
                            setTimeout(() => { row.remove(); showNotification('User deleted', 'success'); }, 300);
                        } else {
                            showNotification('Failed to delete', 'error');
                        }
                    } catch (err) {
                        showNotification('Network error', 'error');
                    }
                }
            }

            if (target.classList.contains('btn-edit')) {
                const userId  = target.getAttribute('data-id');
                const row     = target.closest('tr');
                const username = row.cells[0].innerText;
                const role    = row.cells[1].innerText.trim();

                if (userListSection)  userListSection.classList.add('is-hidden');
                if (editUserScreen)   editUserScreen.classList.remove('is-hidden');

                const usernameDisplay = document.getElementById('edit-username-display');
                const usernameInput   = document.getElementById('edit-username');
                const roleSelect      = document.getElementById('edit-role');

                if (usernameDisplay) usernameDisplay.innerText = username.toLowerCase();
                if (usernameInput)   usernameInput.value = username;
                if (roleSelect)      roleSelect.value = role.toLowerCase();
                if (editUserScreen)  editUserScreen.setAttribute('data-current-id', userId);
            }
        });
    }

    const editForm = editUserScreen ? editUserScreen.querySelector('form') : null;
    if (editForm && editUserScreen) {
        editForm.addEventListener('submit', async e => {
            e.preventDefault();
            const userId      = editUserScreen.getAttribute('data-current-id');
            const newUsername = document.getElementById('edit-username').value;

            try {
                const response = await fetch(`${API_BASE_URL}users/${userId}/`, {
                    method:  'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body:    JSON.stringify({ username: newUsername }),
                });
                if (response.ok) {
                    showNotification('User updated', 'success');
                    editUserScreen.classList.add('is-hidden');
                    userListSection.classList.remove('is-hidden');
                    fetchUsers();
                } else {
                    showNotification('Failed to update', 'error');
                }
            } catch (err) {
                showNotification('Network error', 'error');
            }
        });
    }

    if (backToListBtn && editUserScreen && userListSection) {
        backToListBtn.addEventListener('click', () => {
            editUserScreen.classList.add('is-hidden');
            userListSection.classList.remove('is-hidden');
        });
    }

    fetchUsers();

});
