// Функции для работы с модальным окном
function showLoginForm() {
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('register-form').classList.add('hidden');
}

function showRegisterForm() {
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('register-form').classList.remove('hidden');
}

function enterAsGuest() {
    console.log("Вход как гость");
    currentUser = {
        name: "Гость",
        email: "guest@example.com",
        isGuest: true,
        registrationDate: new Date().toISOString(),
        progress: {
            beginner: { completedLessons: [], progress: 0 },
            intermediate: { completedLessons: [], progress: 0 },
            advanced: { completedLessons: [], progress: 0 }
        },
        stats: {
            totalLessonsCompleted: 0,
            studyStreak: 0,
            lastStudyDate: null
        }
    };
    isGuest = true;
    localStorage.setItem('francaisProCurrentUser', JSON.stringify(currentUser));

    // Скрываем модальное окно
    const authModal = document.getElementById('auth-modal');
    if (authModal) {
        authModal.style.display = 'none';
        console.log("Модальное окно скрыто");
    }

    showPage('home-page');
    updateUserInterface();
    updateProgressDisplay();

    setTimeout(() => {
        alert("Вы вошли как гость. Ваш прогресс не будет сохранен после закрытия браузера.");
    }, 500);
}

function login() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        alert("Пожалуйста, заполните все поля");
        return;
    }

    const savedUsers = JSON.parse(localStorage.getItem('francaisProUsers') || '[]');
    const user = savedUsers.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        isGuest = false;
        localStorage.setItem('francaisProCurrentUser', JSON.stringify(currentUser));

        // Скрываем модальное окно
        const authModal = document.getElementById('auth-modal');
        if (authModal) {
            authModal.style.display = 'none';
        }

        showPage('home-page');
        updateUserInterface();
        updateProgressDisplay();
    } else {
        alert("Неверный email или пароль");
    }
}

function register() {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    if (!name || !email || !password) {
        alert("Пожалуйста, заполните все поля");
        return;
    }

    if (password.length < 6) {
        alert("Пароль должен содержать минимум 6 символов");
        return;
    }

    const savedUsers = JSON.parse(localStorage.getItem('francaisProUsers') || '[]');

    if (savedUsers.find(u => u.email === email)) {
        alert("Пользователь с таким email уже существует");
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: password,
        registrationDate: new Date().toISOString(),
        progress: {
            beginner: { completedLessons: [], progress: 0 },
            intermediate: { completedLessons: [], progress: 0 },
            advanced: { completedLessons: [], progress: 0 }
        },
        stats: {
            totalLessonsCompleted: 0,
            studyStreak: 0,
            lastStudyDate: null
        }
    };

    savedUsers.push(newUser);
    localStorage.setItem('francaisProUsers', JSON.stringify(savedUsers));

    currentUser = newUser;
    isGuest = false;
    localStorage.setItem('francaisProCurrentUser', JSON.stringify(currentUser));

    // Скрываем модальное окно
    const authModal = document.getElementById('auth-modal');
    if (authModal) {
        authModal.style.display = 'none';
    }

    showPage('home-page');
    updateUserInterface();
    updateProgressDisplay();

    alert("Регистрация прошла успешно!");
}

function logout() {
    localStorage.removeItem('francaisProCurrentUser');
    currentUser = null;
    isGuest = false;

    // Показываем модальное окно
    const authModal = document.getElementById('auth-modal');
    if (authModal) {
        authModal.style.display = 'flex';
    }

    showLoginForm();

    // Очищаем поля формы
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('register-name').value = '';
    document.getElementById('register-email').value = '';
    document.getElementById('register-password').value = '';
}

function updateUserInterface() {
    if (currentUser) {
        const userName = currentUser.name;
        const userInitial = userName.charAt(0).toUpperCase();

        const avatars = document.querySelectorAll('.user-avatar');
        const names = document.querySelectorAll('[id^="user-name"]');

        avatars.forEach(avatar => {
            avatar.textContent = userInitial;
            if (currentUser.isGuest) {
                avatar.style.backgroundColor = '#666';
            } else {
                avatar.style.backgroundColor = '#4caf50';
            }
        });

        names.forEach(nameElement => {
            nameElement.textContent = userName + (currentUser.isGuest ? ' (Гость)' : '');
        });
    }
}