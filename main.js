// Глобальные переменные
let currentUser = null;
let currentCourse = null;
let currentLesson = null;
let lessonTestResults = {};
let testAnswers = [];
let showTestResults = false;
let isGuest = false;

// Функции для навигации
function showPage(pageId) {
    // Скрываем все страницы
    const pages = ['home-page', 'courses-page', 'lesson-page', 'test-page', 'profile-page'];
    pages.forEach(page => {
        const element = document.getElementById(page);
        if (element) {
            element.classList.add('hidden');
        }
    });
    
    // Показываем нужную страницу
    const pageElement = document.getElementById(pageId);
    if (pageElement) {
        pageElement.classList.remove('hidden');
    }
    
    // Обновляем интерфейс
    updateUserInterface();
    updateProgressDisplay();
    
    // Особые действия для разных страниц
    if (pageId === 'courses-page') {
        updateCoursesPage();
    } else if (pageId === 'profile-page') {
        updateProfilePage();
    }
}

// Функции для работы с уроками
function selectCourse(courseType) {
    currentCourse = courseType;
    updateCoursesPage();
    showLessonsList();
}

function showLessonsList() {
    const course = courses[currentCourse];
    if (!course) return;
    
    const lessonsContainer = document.getElementById('lessons-container');
    const lessonsList = document.getElementById('lessons-list');
    
    if (lessonsContainer && lessonsList) {
        // Показываем контейнер уроков
        lessonsContainer.classList.remove('hidden');
        
        // Обновляем заголовок
        const courseTitle = document.getElementById('course-title');
        const courseDescription = document.getElementById('course-description');
        const backToCoursesBtn = document.getElementById('back-to-courses-btn');
        
        if (courseTitle) courseTitle.textContent = course.title;
        if (courseDescription) courseDescription.textContent = course.description;
        if (backToCoursesBtn) backToCoursesBtn.style.display = 'inline-block';
        
        // Генерируем список уроков
        lessonsList.innerHTML = '';
        
        course.lessons.forEach((lessonTitle, index) => {
            const lessonCard = document.createElement('div');
            lessonCard.className = 'lesson-card';
            
            // Проверяем, пройден ли урок
            let isCompleted = false;
            if (currentUser && currentUser.progress && currentUser.progress[currentCourse]) {
                isCompleted = currentUser.progress[currentCourse].completedLessons.includes(index);
            }
            
            // Проверяем, заблокирован ли урок (предыдущий не пройден)
            let isLocked = false;
            if (index > 0 && currentUser && currentUser.progress && currentUser.progress[currentCourse]) {
                const previousCompleted = currentUser.progress[currentCourse].completedLessons.includes(index - 1);
                isLocked = !previousCompleted && !isCompleted;
            }
            
            lessonCard.innerHTML = `
                <h3>
                    <span class="lesson-number">${index + 1}</span>
                    ${lessonTitle}
                </h3>
                <div class="lesson-status">
                    ${isCompleted ? 
                        '<span class="completed"><i class="fas fa-check-circle"></i> Пройдено</span>' : 
                        isLocked ? 
                        '<span class="locked"><i class="fas fa-lock"></i> Заблокировано</span>' :
                        '<span><i class="fas fa-play-circle"></i> Начать</span>'
                    }
                </div>
            `;
            
            // Добавляем обработчик клика
            lessonCard.onclick = () => {
                if (isLocked && !isCompleted) {
                    showError("Сначала необходимо пройти предыдущий урок");
                    return;
                }
                
                // Проверяем, является ли это итоговым тестом
                if (lessonTitle.includes("Итоговый тест") || lessonTitle.includes("тест курса")) {
                    startTest(currentCourse, index);
                } else {
                    startLesson(currentCourse, index);
                }
            };
            
            if (isLocked && !isCompleted) {
                lessonCard.classList.add('completion-blocked');
            }
            
            lessonsList.appendChild(lessonCard);
        });
    }
}

function startLesson(courseType, lessonIndex) {
    const course = courses[courseType];
    if (!course || !course.lessonData || !course.lessonData[lessonIndex]) return;
    
    currentCourse = courseType;
    currentLesson = lessonIndex;
    
    const lessonData = course.lessonData[lessonIndex];
    
    // Обновляем страницу урока
    const lessonTitle = document.getElementById('lesson-title');
    const lessonContent = document.getElementById('lesson-content');
    const errorMessage = document.getElementById('error-message');
    
    if (lessonTitle) lessonTitle.textContent = lessonData.title;
    if (lessonContent) {
        lessonContent.innerHTML = lessonData.content;
        
        // Добавляем обработчики для тестов урока
        if (lessonData.tests) {
            // Инициализируем результаты теста для этого урока
            if (!lessonTestResults[lessonIndex]) {
                lessonTestResults[lessonIndex] = {};
            }
            
            // Добавляем обработчики для вариантов ответов
            setTimeout(() => {
                const testOptions = document.querySelectorAll('.test-option');
                testOptions.forEach(option => {
                    // Уже есть обработчик в контенте урока
                });
            }, 100);
        }
    }
    
    if (errorMessage) errorMessage.classList.add('hidden');
    
    // Обновляем кнопку "Завершить урок"
    const nextLessonBtn = document.getElementById('next-lesson-btn');
    if (nextLessonBtn) {
        nextLessonBtn.textContent = "Завершить урок";
        nextLessonBtn.onclick = completeLesson;
    }
    
    showPage('lesson-page');
}

function checkLessonTest(lessonIndex, questionIndex, answerIndex) {
    if (!lessonTestResults[lessonIndex]) {
        lessonTestResults[lessonIndex] = {};
    }
    
    // Сохраняем ответ пользователя
    lessonTestResults[lessonIndex][questionIndex] = answerIndex;
    
    // Получаем элемент результата
    const resultElement = document.getElementById(`test-result-${lessonIndex}-${questionIndex}`);
    if (!resultElement) return;
    
    // Получаем правильный ответ
    const course = courses[currentCourse];
    if (!course || !course.lessonData || !course.lessonData[lessonIndex] || !course.lessonData[lessonIndex].tests) return;
    
    const testData = course.lessonData[lessonIndex].tests[questionIndex];
    if (!testData) return;
    
    const isCorrect = answerIndex === testData.correct;
    
    // Обновляем стиль выбранного варианта
    const questionContainer = resultElement.parentElement;
    const options = questionContainer.querySelectorAll('.test-option');
    options.forEach((option, idx) => {
        option.classList.remove('selected', 'correct', 'incorrect');
        if (idx === answerIndex) {
            option.classList.add('selected');
            if (isCorrect) {
                option.classList.add('correct');
            } else {
                option.classList.add('incorrect');
                // Показываем правильный ответ
                if (options[testData.correct]) {
                    options[testData.correct].classList.add('correct');
                }
            }
        }
    });
    
    // Показываем результат
    resultElement.innerHTML = isCorrect ? 
        '<div class="success-message">✓ Правильно!</div>' : 
        '<div class="error-message">✗ Неправильно. Попробуйте еще раз.</div>';
    
    // Обновляем сводку теста
    updateLessonTestSummary(lessonIndex);
}

function updateLessonTestSummary(lessonIndex) {
    const summaryElement = document.getElementById(`lesson-test-summary-${lessonIndex}`);
    if (!summaryElement) return;
    
    const course = courses[currentCourse];
    if (!course || !course.lessonData || !course.lessonData[lessonIndex] || !course.lessonData[lessonIndex].tests) return;
    
    const tests = course.lessonData[lessonIndex].tests;
    const userResults = lessonTestResults[lessonIndex] || {};
    
    let correctCount = 0;
    let totalAnswered = 0;
    
    tests.forEach((test, index) => {
        if (userResults[index] !== undefined) {
            totalAnswered++;
            if (userResults[index] === test.correct) {
                correctCount++;
            }
        }
    });
    
    const allAnswered = totalAnswered === tests.length;
    const allCorrect = correctCount === tests.length;
    
    summaryElement.innerHTML = `
        <div class="test-results">
            <h3>Результаты теста</h3>
            <p>Правильных ответов: ${correctCount} из ${tests.length}</p>
            <div class="test-score">${Math.round((correctCount / tests.length) * 100)}%</div>
            ${allAnswered ? 
                (allCorrect ? 
                    '<div class="success-message">🎉 Отлично! Все ответы правильные!</div>' :
                    '<div class="error-message">⚠️ Есть ошибки. Исправьте их, чтобы завершить урок.</div>'
                ) :
                '<div class="warning-message">📝 Ответьте на все вопросы теста</div>'
            }
        </div>
    `;
    
    // Обновляем кнопку завершения урока
    const nextLessonBtn = document.getElementById('next-lesson-btn');
    if (nextLessonBtn) {
        if (allAnswered && allCorrect) {
            nextLessonBtn.textContent = "Завершить урок";
            nextLessonBtn.onclick = completeLesson;
            nextLessonBtn.classList.remove('disabled');
        } else {
            nextLessonBtn.textContent = "Завершить урок (требуется пройти тест)";
            nextLessonBtn.onclick = () => showError("Необходимо правильно ответить на все вопросы теста");
            nextLessonBtn.classList.add('disabled');
        }
    }
}

function completeLesson() {
    if (!currentUser || !currentCourse || currentLesson === null) {
        showError("Ошибка: данные урока не загружены");
        return;
    }
    
    const course = courses[currentCourse];
    if (!course || !course.lessonData || !course.lessonData[currentLesson]) {
        showError("Ошибка: данные урока не найдены");
        return;
    }
    
    // Проверяем, есть ли тест и пройден ли он
    if (course.lessonData[currentLesson].tests) {
        const tests = course.lessonData[currentLesson].tests;
        const userResults = lessonTestResults[currentLesson] || {};
        
        // Проверяем, что на все вопросы есть ответы
        let allAnswered = true;
        let allCorrect = true;
        
        for (let i = 0; i < tests.length; i++) {
            if (userResults[i] === undefined) {
                allAnswered = false;
                break;
            }
            if (userResults[i] !== tests[i].correct) {
                allCorrect = false;
            }
        }
        
        if (!allAnswered || !allCorrect) {
            showError("Для завершения урока необходимо правильно ответить на все вопросы теста");
            return;
        }
    }
    
    // Обновляем прогресс пользователя
    if (!currentUser.progress[currentCourse].completedLessons.includes(currentLesson)) {
        currentUser.progress[currentCourse].completedLessons.push(currentLesson);
        
        // Обновляем общий прогресс
        const totalLessons = course.lessons.length - 1; // -1 для итогового теста
        const completedLessons = currentUser.progress[currentCourse].completedLessons.length;
        currentUser.progress[currentCourse].progress = Math.round((completedLessons / totalLessons) * 100);
        
        // Обновляем статистику
        currentUser.stats.totalLessonsCompleted++;
        
        // Обновляем серию занятий
        const today = new Date().toDateString();
        if (currentUser.stats.lastStudyDate !== today) {
            currentUser.stats.studyStreak++;
            currentUser.stats.lastStudyDate = today;
        }
        
        // Сохраняем обновленного пользователя
        if (!currentUser.isGuest) {
            localStorage.setItem('francaisProCurrentUser', JSON.stringify(currentUser));
            
            // Обновляем список пользователей
            const savedUsers = JSON.parse(localStorage.getItem('francaisProUsers') || '[]');
            const userIndex = savedUsers.findIndex(u => u.email === currentUser.email);
            if (userIndex !== -1) {
                savedUsers[userIndex] = currentUser;
                localStorage.setItem('francaisProUsers', JSON.stringify(savedUsers));
            }
        }
        
        showSuccess("Урок успешно завершен!");
    }
    
    // Возвращаемся к списку уроков
    setTimeout(() => {
        backToLessons();
    }, 1500);
}

function startTest(courseType, testIndex) {
    const course = courses[courseType];
    if (!course || !course.lessonData || !course.lessonData[testIndex]) return;
    
    currentCourse = courseType;
    currentLesson = testIndex;
    
    const testData = course.lessonData[testIndex];
    
    if (!testData.isTest) {
        showError("Это не тестовый урок");
        return;
    }
    
    // Сбрасываем ответы
    testAnswers = [];
    showTestResults = false;
    
    // Генерируем содержимое теста
    const testContent = document.getElementById('test-content');
    if (testContent) {
        testContent.innerHTML = '';
        
        testData.questions.forEach((question, index) => {
            const questionElement = document.createElement('div');
            questionElement.className = 'test-question';
            questionElement.innerHTML = `
                <h3>Вопрос ${index + 1}</h3>
                <p>${question.question}</p>
                <div class="test-options">
                    ${question.options.map((option, optIndex) => `
                        <div class="test-option" onclick="selectTestAnswer(${index}, ${optIndex})">
                            ${option}
                        </div>
                    `).join('')}
                </div>
                <div id="test-answer-${index}"></div>
            `;
            testContent.appendChild(questionElement);
        });
    }
    
    showPage('test-page');
}

function selectTestAnswer(questionIndex, answerIndex) {
    testAnswers[questionIndex] = answerIndex;
    
    // Обновляем стиль выбранного варианта
    const questionContainer = document.querySelectorAll('.test-question')[questionIndex];
    const options = questionContainer.querySelectorAll('.test-option');
    options.forEach((option, idx) => {
        option.classList.remove('selected');
        if (idx === answerIndex) {
            option.classList.add('selected');
        }
    });
    
    // Обновляем кнопку отправки
    const submitBtn = document.getElementById('submit-test-btn');
    if (submitBtn) {
        const totalQuestions = courses[currentCourse].lessonData[currentLesson].questions.length;
        const answeredQuestions = testAnswers.filter(a => a !== undefined).length;
        
        if (answeredQuestions === totalQuestions) {
            submitBtn.textContent = "Отправить тест";
            submitBtn.classList.remove('disabled');
        } else {
            submitBtn.textContent = `Завершить тест (${answeredQuestions}/${totalQuestions})`;
            submitBtn.classList.add('disabled');
        }
    }
}

function submitTest() {
    const course = courses[currentCourse];
    if (!course || !course.lessonData || !course.lessonData[currentLesson]) return;
    
    const testData = course.lessonData[currentLesson];
    const totalQuestions = testData.questions.length;
    
    // Проверяем, что ответы на все вопросы
    if (testAnswers.length !== totalQuestions || testAnswers.some(a => a === undefined)) {
        showError("Ответьте на все вопросы перед отправкой теста");
        return;
    }
    
    // Проверяем ответы
    let correctCount = 0;
    const results = [];
    
    testData.questions.forEach((question, index) => {
        const isCorrect = testAnswers[index] === question.correct;
        if (isCorrect) correctCount++;
        
        results.push({
            question: question.question,
            userAnswer: question.options[testAnswers[index]],
            correctAnswer: question.options[question.correct],
            isCorrect: isCorrect
        });
    });
    
    const score = Math.round((correctCount / totalQuestions) * 100);
    showTestResults = true;
    
    // Показываем результаты
    const testContent = document.getElementById('test-content');
    if (testContent) {
        testContent.innerHTML = `
            <div class="test-results">
                <h2>Результаты теста</h2>
                <div class="test-score">${score}%</div>
                <p>Правильных ответов: ${correctCount} из ${totalQuestions}</p>
                
                ${score >= 80 ? 
                    '<div class="success-message">🎉 Отличный результат! Курс пройден успешно!</div>' :
                    score >= 60 ?
                    '<div class="warning-message">📚 Хороший результат, но есть что улучшить</div>' :
                    '<div class="error-message">📝 Необходимо повторить материал и попробовать снова</div>'
                }
                
                <div style="margin-top: 2rem;">
                    <h3>Детализация ответов:</h3>
                    ${results.map((result, index) => `
                        <div class="test-question" style="margin-bottom: 1rem;">
                            <h4>Вопрос ${index + 1}: ${result.question}</h4>
                            <p>Ваш ответ: <span style="color: ${result.isCorrect ? 'green' : 'red'}">${result.userAnswer}</span></p>
                            ${!result.isCorrect ? `<p>Правильный ответ: <span style="color: green">${result.correctAnswer}</span></p>` : ''}
                            <p>${result.isCorrect ? '✅ Правильно' : '❌ Неправильно'}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    // Обновляем кнопку
    const submitBtn = document.getElementById('submit-test-btn');
    if (submitBtn) {
        submitBtn.textContent = "Вернуться к урокам";
        submitBtn.onclick = () => {
            if (score >= 60) {
                // Если тест пройден успешно, отмечаем как завершенный
                if (currentUser && !currentUser.progress[currentCourse].completedLessons.includes(currentLesson)) {
                    currentUser.progress[currentCourse].completedLessons.push(currentLesson);
                    
                    // Сохраняем обновленного пользователя
                    if (!currentUser.isGuest) {
                        localStorage.setItem('francaisProCurrentUser', JSON.stringify(currentUser));
                    }
                    
                    showSuccess("Тест успешно пройден! Курс завершен!");
                }
            }
            backToLessons();
        };
    }
}

// Функции для обновления прогресса
function updateProgressDisplay() {
    if (!currentUser) return;
    
    // Обновляем домашнюю страницу
    updateHomePageProgress();
    updateProfilePage();
}

function updateHomePageProgress() {
    if (!currentUser) return;
    
    // Обновляем статистику
    const completedLessonsCount = document.getElementById('completed-lessons-count');
    const totalProgress = document.getElementById('total-progress');
    const currentLevel = document.getElementById('current-level');
    const studyStreak = document.getElementById('study-streak');
    
    if (completedLessonsCount) {
        completedLessonsCount.textContent = currentUser.stats.totalLessonsCompleted || 0;
    }
    
    if (totalProgress) {
        // Рассчитываем общий прогресс по всем курсам
        let total = 0;
        let count = 0;
        
        ['beginner', 'intermediate', 'advanced'].forEach(course => {
            if (currentUser.progress[course]) {
                total += currentUser.progress[course].progress || 0;
                count++;
            }
        });
        
        const avgProgress = count > 0 ? Math.round(total / count) : 0;
        totalProgress.textContent = `${avgProgress}%`;
    }
    
    if (currentLevel) {
        // Определяем уровень на основе прогресса
        let highestProgress = 0;
        let highestCourse = 'beginner';
        
        ['beginner', 'intermediate', 'advanced'].forEach(course => {
            const progress = currentUser.progress[course]?.progress || 0;
            if (progress > highestProgress) {
                highestProgress = progress;
                highestCourse = course;
            }
        });
        
        const levels = {
            'beginner': 'A1',
            'intermediate': 'B1',
            'advanced': 'C1'
        };
        
        currentLevel.textContent = levels[highestCourse] || 'A1';
    }
    
    if (studyStreak) {
        studyStreak.textContent = currentUser.stats.studyStreak || 0;
    }
    
    // Обновляем прогресс по курсам на главной
    updateCourseProgress('beginner', 'progress-beginner', 'progress-text-beginner');
    updateCourseProgress('intermediate', 'progress-intermediate', 'progress-text-intermediate');
    updateCourseProgress('advanced', 'progress-advanced', 'progress-text-advanced');
    
    // Обновляем прогресс на странице курсов
    updateCourseProgress('beginner', 'progress-beginner-courses', 'progress-text-beginner-courses');
    updateCourseProgress('intermediate', 'progress-intermediate-courses', 'progress-text-intermediate-courses');
    updateCourseProgress('advanced', 'progress-advanced-courses', 'progress-text-advanced-courses');
}

function updateCourseProgress(courseType, progressBarId, progressTextId) {
    if (!currentUser || !currentUser.progress[courseType]) return;
    
    const progress = currentUser.progress[courseType].progress || 0;
    
    const progressBar = document.getElementById(progressBarId);
    const progressText = document.getElementById(progressTextId);
    
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }
    
    if (progressText) {
        progressText.textContent = `Прогресс: ${progress}%`;
    }
}

function updateProfilePage() {
    if (!currentUser) return;
    
    // Обновляем статистику профиля
    const profileCompleted = document.getElementById('profile-completed-lessons');
    const profileTotalProgress = document.getElementById('profile-total-progress');
    const profileCurrentLevel = document.getElementById('profile-current-level');
    const profileStudyStreak = document.getElementById('profile-study-streak');
    
    if (profileCompleted) {
        profileCompleted.textContent = currentUser.stats.totalLessonsCompleted || 0;
    }
    
    if (profileTotalProgress) {
        let total = 0;
        let count = 0;
        
        ['beginner', 'intermediate', 'advanced'].forEach(course => {
            if (currentUser.progress[course]) {
                total += currentUser.progress[course].progress || 0;
                count++;
            }
        });
        
        const avgProgress = count > 0 ? Math.round(total / count) : 0;
        profileTotalProgress.textContent = `${avgProgress}%`;
    }
    
    if (profileCurrentLevel) {
        let highestProgress = 0;
        let highestCourse = 'beginner';
        
        ['beginner', 'intermediate', 'advanced'].forEach(course => {
            const progress = currentUser.progress[course]?.progress || 0;
            if (progress > highestProgress) {
                highestProgress = progress;
                highestCourse = course;
            }
        });
        
        const levels = {
            'beginner': 'A1',
            'intermediate': 'B1',
            'advanced': 'C1'
        };
        
        profileCurrentLevel.textContent = levels[highestCourse] || 'A1';
    }
    
    if (profileStudyStreak) {
        profileStudyStreak.textContent = currentUser.stats.studyStreak || 0;
    }
    
    // Обновляем прогресс по курсам в профиле
    updateCourseProgress('beginner', 'profile-progress-beginner', 'profile-progress-text-beginner');
    updateCourseProgress('intermediate', 'profile-progress-intermediate', 'profile-progress-text-intermediate');
    updateCourseProgress('advanced', 'profile-progress-advanced', 'profile-progress-text-advanced');
}

// Вспомогательные функции
function playSound(soundName) {
    // В реальном приложении здесь был бы код для воспроизведения аудио
    console.log(`Воспроизведение звука: ${soundName}`);
    
    // Простая имитация звука
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5);
}

function playNumbers() {
    const numbers = ['un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix',
                    'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'];
    
    console.log("Произношение чисел от 1 до 20:");
    numbers.forEach((num, index) => {
        console.log(`${index + 1}. ${num}`);
    });
    
    alert("В реальном приложении здесь было бы аудио с произношением чисел от 1 до 20");
}

function playDialogue() {
    console.log("Воспроизведение диалога в аэропорту");
    alert("В реальном приложении здесь было бы аудио с диалогом");
}

// Функция для воспроизведения звуков
function playSound(soundName) {
    const sounds = {
        // Алфавит
        'A': 'a', 'B': 'bé', 'C': 'cé', 'D': 'dé', 'E': 'e', 'F': 'effe',
        'G': 'gé', 'H': 'ache', 'I': 'i', 'J': 'ji', 'K': 'ka', 'L': 'elle',
        'M': 'emme', 'N': 'enne', 'O': 'o', 'P': 'pé', 'Q': 'ku', 'R': 'erre',
        'S': 'esse', 'T': 'té', 'U': 'u', 'V': 'vé', 'W': 'double vé',
        'X': 'ixe', 'Y': 'i grec', 'Z': 'zède',
        
        // Буквосочетания
        'e_accent_aigu': 'é',
        'e_accent_grave': 'è',
        'e_circonflexe': 'ê',
        'ch_sound': 'ch',
        'ou_sound': 'ou',
        'au_sound': 'au',
        
        // Слова из урока 1
        'chat_word': 'chat',
        'vous_word': 'vous',
        'eau_word': 'eau',
        
        // Приветствия (урок 2)
        'bonjour': 'bonjour',
        'salut': 'salut',
        'bonsoir': 'bonsoir',
        'au_revoir': 'au revoir',
        'merci': 'merci',
        
        // Диалоги урока 2
        'dialogue1-1': 'Bonjour, je m\'appelle Marie. Et vous?',
        'dialogue1-2': 'Je m\'appelle Pierre. Enchanté!',
        'je_mappelle': 'Je m\'appelle',
        'enchante': 'Enchanté',
        'comment_allez_vous': 'Comment allez-vous?',
        
        // Числа (урок 3)
        'un': 'un', 'deux': 'deux', 'trois': 'trois', 'quatre': 'quatre', 'cinq': 'cinq',
        'six': 'six', 'sept': 'sept', 'huit': 'huit', 'neuf': 'neuf', 'dix': 'dix',
        'onze': 'onze', 'douze': 'douze', 'treize': 'treize', 'quatorze': 'quatorze',
        'quinze': 'quinze', 'seize': 'seize', 'dix-sept': 'dix-sept', 'dix-huit': 'dix-huit',
        'dix-neuf': 'dix-neuf', 'vingt': 'vingt',
        
        // Глаголы (урок 4)
        'etre': 'être',
        'avoir': 'avoir',
        'aller': 'aller',
        'faire': 'faire',
        'pouvoir': 'pouvoir',
        'vouloir': 'vouloir',
        
        // Вопросительные слова (урок 5)
        'qui': 'qui',
        'quoi': 'quoi',
        'ou': 'où',
        'quand': 'quand',
        'pourquoi': 'pourquoi',
        'comment': 'comment',
        
        // Семья (урок 6)
        'famille': 'famille',
        'pere': 'père',
        'mere': 'mère',
        'fils': 'fils',
        'fille': 'fille',
        'frere': 'frère',
        'soeur': 'sœur',
        'parents': 'parents',
        'grand_pere': 'grand-père',
        'grand_mere': 'grand-mère',
        'ami': 'ami',
        'amie': 'amie',
        'copain': 'copain',
        'copine': 'copine',
        
        // Еда (урок 7)
        'pain': 'pain',
        'fromage': 'fromage',
        'viande': 'viande',
        'poisson': 'poisson',
        'legumes': 'légumes',
        'fruits': 'fruits',
        'eau_drink': 'eau',
        'cafe': 'café',
        'petit_dejeuner': 'petit déjeuner',
        'dejeuner': 'déjeuner',
        'diner': 'dîner',
        'restaurant': 'restaurant',
        'menu': 'menu',
        'addition': 'addition',
        
        // Город (урок 8)
        'gare': 'gare',
        'aeroport': 'aéroport',
        'hotel': 'hôtel',
        'restaurant_city': 'restaurant',
        'cinema': 'cinéma',
        'musee': 'musée',
        'bibliotheque': 'bibliothèque',
        'hopital': 'hôpital',
        'a_gauche': 'à gauche',
        'a_droite': 'à droite',
        'tout_droit': 'tout droit',
        'pres_de': 'près de',
        'loin_de': 'loin de',
        'en_face_de': 'en face de',
        
        // Время (урок 9)
        'quelle_heure': 'Quelle heure est-il?',
        'il_est': 'Il est',
        'du_matin': 'du matin',
        'apres_midi': 'de l\'après-midi',
        'du_soir': 'du soir',
        'minuit': 'minuit',
        'midi': 'midi',
        'quelle_date': 'Quelle est la date?',
        'aujourdhui': 'aujourd\'hui',
        'demain': 'demain',
        'hier': 'hier',
        'semaine': 'semaine',
        'mois': 'mois',
        'annee': 'année',
        
        // Цвета (урок 10)
        'rouge': 'rouge',
        'bleu': 'bleu',
        'vert': 'vert',
        'jaune': 'jaune',
        'blanc': 'blanc',
        'noir': 'noir',
        'rose': 'rose',
        'violet': 'violet',
        'grand': 'grand',
        'petit': 'petit',
        'beau': 'beau',
        'nouveau': 'nouveau',
        
        // Профессии (урок 11)
        'medecin': 'médecin',
        'enseignant': 'enseignant',
        'ingenieur': 'ingénieur',
        'cuisinier': 'cuisinier',
        'avocat': 'avocat',
        'journaliste': 'journaliste',
        'architecte': 'architecte',
        'policier': 'policier',
        'quest_ce_que_vous_faites': 'Qu\'est-ce que vous faites dans la vie?',
        'je_suis_medecin': 'Je suis médecin',
        'moi_je_suis_enseignant': 'Moi, je suis enseignant',
        
        // Погода (урок 12)
        'printemps': 'printemps',
        'ete': 'été',
        'automne': 'automne',
        'hiver': 'hiver',
        'quel_temps': 'Quel temps fait-il?',
        'il_fait_beau': 'Il fait beau',
        'il_fait_chaud': 'Il fait chaud',
        'il_fait_froid': 'Il fait froid',
        'il_pleut': 'Il pleut',
        'il_neige': 'Il neige',
        'il_y_a_du_soleil': 'Il y a du soleil',
        'il_y_a_du_vent': 'Il y a du vent',
        
        // Хобби (урок 13)
        'quest_ce_que_vous_aimez_faire': 'Qu\'est-ce que vous aimez faire?',
        'j_aime': 'J\'aime',
        'lire': 'lire',
        'ecouter_musique': 'écouter de la musique',
        'regarder_tv': 'regarder la télévision',
        'faire_du_sport': 'faire du sport',
        'voyager': 'voyager',
        'cuisiner': 'cuisiner',
        'musique': 'musique',
        'chanter': 'chanter',
        'danser': 'danser',
        'peindre': 'peindre',
        'photographier': 'photographier',
        'jouer_instrument': 'jouer d\'un instrument',
        
        // Транспорт (урок 14)
        'metro': 'métro',
        'bus': 'bus',
        'train': 'train',
        'taxi': 'taxi',
        'voiture': 'voiture',
        'velo': 'vélo',
        'avion': 'avion',
        'bateau': 'bateau',
        'je_voudrais_billet': 'Je voudrais un billet pour Paris',
        'aller_simple_retour': 'Aller simple ou aller-retour?',
        'aller_retour': 'Aller-retour, s\'il vous plaît',
        
        // Покупки (урок 15)
        'supermarche': 'supermarché',
        'boulangerie': 'boulangerie',
        'pharmacie': 'pharmacie',
        'librairie': 'librairie',
        'magasin_vetements': 'magasin de vêtements',
        'bijouterie': 'bijouterie',
        'je_voudrais_pain': 'Bonjour, je voudrais ce pain',
        'ca_fait_euros': 'Très bien, ça fait 2 euros',
        'voila_merci': 'Voilà, merci'
    };

    if (sounds[soundName] && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(sounds[soundName]);
        utterance.lang = 'fr-FR';
        utterance.rate = 0.8;
        utterance.pitch = 1;
        
        // Отменяем текущее произношение
        window.speechSynthesis.cancel();
        
        // Начинаем новое произношение
        window.speechSynthesis.speak(utterance);
    } else if (!('speechSynthesis' in window)) {
        console.error('Web Speech API не поддерживается в этом браузере');
        alert('Озвучка не поддерживается вашим браузером. Попробуйте использовать Chrome или Edge.');
    } else {
        console.warn(`Звук "${soundName}" не найден в библиотеке`);
    }
}

// Функция для произношения чисел от 1 до 20
function playNumbers() {
    const numbers = [
        'un', 'deux', 'trois', 'quatre', 'cinq', 
        'six', 'sept', 'huit', 'neuf', 'dix',
        'onze', 'douze', 'treize', 'quatorze', 'quinze', 
        'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'
    ];
    
    if ('speechSynthesis' in window) {
        // Останавливаем все текущие произношения
        window.speechSynthesis.cancel();
        
        // Произносим каждое число с задержкой
        numbers.forEach((num, index) => {
            setTimeout(() => {
                const utterance = new SpeechSynthesisUtterance(num);
                utterance.lang = 'fr-FR';
                utterance.rate = 0.8;
                window.speechSynthesis.speak(utterance);
                
                // Выводим в консоль для отладки
                console.log(`${index + 1}. ${num}`);
            }, index * 800); // 800 мс между числами
        });
    } else {
        console.error('Web Speech API не поддерживается');
        alert('Воспроизведение чисел не поддерживается вашим браузером');
    }
}

// Функция для воспроизведения диалога в аэропорту
function playDialogue() {
    const dialogues = [
        "Bonjour, je voudrais un billet pour Paris.",
        "Aller simple ou aller-retour?",
        "Aller-retour, s'il vous plaît."
    ];
    
    if ('speechSynthesis' in window) {
        // Останавливаем все текущие произношения
        window.speechSynthesis.cancel();
        
        // Произносим каждую реплику с задержкой
        dialogues.forEach((dialogue, index) => {
            setTimeout(() => {
                const utterance = new SpeechSynthesisUtterance(dialogue);
                utterance.lang = 'fr-FR';
                utterance.rate = 0.8;
                window.speechSynthesis.speak(utterance);
                
                // Выводим в консоль для отладки
                console.log(`${index + 1}. ${dialogue}`);
            }, index * 2000); // 2 секунды между репликами
        });
    } else {
        console.error('Web Speech API не поддерживается');
        alert('Воспроизведение диалога не поддерживается вашим браузером');
    }
}