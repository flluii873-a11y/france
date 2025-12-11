// Данные курсов (только структура)
const courses = {
    beginner: {
        title: "Французский для начинающих A1",
        description: "Курс для тех, кто только начинает изучать французский язык",
        lessons: [
            "Урок 1: Алфавит и произношение",
            "Урок 2: Приветствия и знакомство",
            "Урок 3: Числа от 1 до 20",
            "Урок 4: Основные глаголы",
            "Урок 5: Вопросы и ответы",
            "Урок 6: Семья и друзья",
            "Урок 7: Еда и напитки",
            "Урок 8: Город и направления",
            "Урок 9: Время и даты",
            "Урок 10: Цвета и описания",
            "Урок 11: Профессии и работа",
            "Урок 12: Погода и времена года",
            "Урок 13: Хобби и интересы",
            "Урок 14: Путешествия и транспорт",
            "Урок 15: Покупки и магазины",
            "Итоговый тест"
        ],
        lessonData: {}
    },
    intermediate: {
        title: "Французский для продолжающих B1-B2",
        description: "Курс для тех, кто уже знает основы французского языка",
        lessons: [
            "Урок 1: Прошедшее время",
            "Урок 2: Будущее время",
            "Урок 3: Условное наклонение",
            "Урок 4: Сложные предложения",
            "Урок 5: Деловой французский",
            "Урок 6: Французская культура",
            "Урок 7: Чтение и понимание",
            "Урок 8: Аудирование",
            "Урок 9: Письмо",
            "Урок 10: Итоговый тест"
        ],
        lessonData: {}
    },
    advanced: {
        title: "Французский для продвинутых C1-C2",
        description: "Курс для свободного владения языком в профессиональных и академических контекстах",
        lessons: [
            "Урок 1: Subjonctif - продвинутый уровень",
            "Урок 2: Идиомы и метафоры",
            "Урок 3: Академический французский",
            "Урок 4: Деловой французский",
            "Урок 5: Юридическая лексика",
            "Урок 6: Медицинская терминология",
            "Урок 7: Литературный анализ",
            "Урок 8: Публицистический стиль",
            "Урок 9: Переводческие стратегии",
            "Урок 10: Методология изучения языков",
            "Итоговый тест C1-C2"
        ],
        lessonData: {}
    }
};

// Общие функции для работы с курсами
function backToCourses() {
    const lessonsContainer = document.getElementById('lessons-container');
    const backToCoursesBtn = document.getElementById('back-to-courses-btn');
    
    if (lessonsContainer) lessonsContainer.classList.add('hidden');
    if (backToCoursesBtn) backToCoursesBtn.style.display = 'none';
    
    // Обновляем заголовок
    const courseTitle = document.getElementById('course-title');
    const courseDescription = document.getElementById('course-description');
    
    if (courseTitle) courseTitle.textContent = "Выберите курс";
    if (courseDescription) courseDescription.textContent = "Продолжайте обучение с подходящего для вас уровня";
}

function backToLessons() {
    if (currentCourse) {
        showLessonsList();
        showPage('courses-page');
    } else {
        showPage('courses-page');
    }
}

function updateCoursesPage() {
    if (!currentCourse || !courses[currentCourse]) return;
    
    const course = courses[currentCourse];
    const courseTitle = document.getElementById('course-title');
    const courseDescription = document.getElementById('course-description');
    
    if (courseTitle) courseTitle.textContent = course.title;
    if (courseDescription) courseDescription.textContent = course.description;
}

function showError(message) {
    const errorElement = document.getElementById('error-message');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.remove('hidden');
        
        // Автоматически скрыть через 5 секунд
        setTimeout(() => {
            errorElement.classList.add('hidden');
        }, 5000);
    }
}

function showSuccess(message) {
    const errorElement = document.getElementById('error-message');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.remove('hidden');
        errorElement.className = 'success-message';
        
        // Автоматически скрыть через 3 секунд
        setTimeout(() => {
            errorElement.classList.add('hidden');
            errorElement.className = 'error-message';
        }, 3000);
    }
}