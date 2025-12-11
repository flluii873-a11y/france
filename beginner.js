// Добавляем данные урока к курсу для начинающих
if (courses.beginner) {
    courses.beginner.lessonData = {
        // Урок 1: Алфавит и произношение
        0: {
            title: "Алфавит и произношение",
            content: `
                <div class="lesson-section">
                    <h3>Французский алфавит (26 букв)</h3>
                    <p>Французский алфавит состоит из 26 букв. Нажмите на кнопку 🔊, чтобы услышать произношение.</p>

                    <div class="pronunciation-guide">
                        <h4>🔊 Советы по произношению:</h4>
                        <ul>
                            <li>Буква <strong>R</strong> произносится горлом (утробный звук)</li>
                            <li>Буква <strong>H</strong> всегда немая</li>
                            <li>Буква <strong>E</strong> в конце слов обычно не читается</li>
                            <li>Сочетания <strong>AU/EAU</strong> читаются как [о]</li>
                        </ul>
                    </div>

                    <div class="alphabet-grid">
                        ${['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z']
                            .map(letter => `
                            <div class="alphabet-letter">
                                <div class="french-word">${letter}</div>
                                <div class="transcription">[${getFrenchTranscription(letter)}]</div>
                                <button class="btn btn-audio" onclick="playSound('${letter}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🔤 Правила чтения и буквосочетания</h3>

                    <div class="grammar-rule">
                        <p><strong>Буква "E" и её вариации:</strong></p>
                        <div class="vocabulary-list">
                            <div class="vocabulary-item">
                                <div class="french-word">É</div>
                                <div class="translation">[e] - café</div>
                                <button class="btn btn-audio" onclick="playSound('e_accent_aigu')">🔊</button>
                            </div>
                            <div class="vocabulary-item">
                                <div class="french-word">È</div>
                                <div class="translation">[ɛ] - père</div>
                                <button class="btn btn-audio" onclick="playSound('e_accent_grave')">🔊</button>
                            </div>
                            <div class="vocabulary-item">
                                <div class="french-word">Ê</div>
                                <div class="translation">[ɛ] - fête</div>
                                <button class="btn btn-audio" onclick="playSound('e_circonflexe')">🔊</button>
                            </div>
                        </div>
                    </div>

                    <div class="grammar-rule">
                        <p><strong>Основные буквосочетания:</strong></p>
                        <div class="vocabulary-list">
                            <div class="vocabulary-item">
                                <div class="french-word">CH</div>
                                <div class="translation">[ʃ] - chat</div>
                                <button class="btn btn-audio" onclick="playSound('ch_sound')">🔊</button>
                            </div>
                            <div class="vocabulary-item">
                                <div class="french-word">OU</div>
                                <div class="translation">[u] - vous</div>
                                <button class="btn btn-audio" onclick="playSound('ou_sound')">🔊</button>
                            </div>
                            <div class="vocabulary-item">
                                <div class="french-word">AU/EAU</div>
                                <div class="translation">[o] - eau</div>
                                <button class="btn btn-audio" onclick="playSound('au_sound')">🔊</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Произнесите слова</h3>
                    <div class="exercise">
                        <p><strong>Попробуйте прочитать слова вслух:</strong></p>
                        <div class="vocabulary-list">
                            <div class="vocabulary-item">
                                <div class="french-word">Chat</div>
                                <div class="translation">Кот</div>
                                <button class="btn btn-audio" onclick="playSound('chat_word')">🔊</button>
                            </div>
                            <div class="vocabulary-item">
                                <div class="french-word">Vous</div>
                                <div class="translation">Вы</div>
                                <button class="btn btn-audio" onclick="playSound('vous_word')">🔊</button>
                            </div>
                            <div class="vocabulary-item">
                                <div class="french-word">Eau</div>
                                <div class="translation">Вода</div>
                                <button class="btn btn-audio" onclick="playSound('eau_word')">🔊</button>
                            </div>
                        </div>
                        <p><em>Повторите каждое слово 3 раза, стараясь точно скопировать произношение</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>
                    <p>Ответьте на вопросы, чтобы проверить свои знания. Все вопросы должны быть правильными для завершения урока.</p>

                    <div class="test-question">
                        <p><strong>1. Как произносится буква "H" во французском?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(0, 0, 0)">[ha]</div>
                            <div class="test-option" onclick="checkLessonTest(0, 0, 1)">[aʃ]</div>
                            <div class="test-option" onclick="checkLessonTest(0, 0, 2)">Не произносится</div>
                            <div class="test-option" onclick="checkLessonTest(0, 0, 3)">[he]</div>
                        </div>
                        <div id="test-result-0-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Какое буквосочетание читается как [ʃ]?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(0, 1, 0)">OU</div>
                            <div class="test-option" onclick="checkLessonTest(0, 1, 1)">CH</div>
                            <div class="test-option" onclick="checkLessonTest(0, 1, 2)">AU</div>
                            <div class="test-option" onclick="checkLessonTest(0, 1, 3)">EU</div>
                        </div>
                        <div id="test-result-0-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как называется буква "Y" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(0, 2, 0)">Ypsilon</div>
                            <div class="test-option" onclick="checkLessonTest(0, 2, 1)">I grec</div>
                            <div class="test-option" onclick="checkLessonTest(0, 2, 2)">Yotta</div>
                            <div class="test-option" onclick="checkLessonTest(0, 2, 3)">Yé</div>
                        </div>
                        <div id="test-result-0-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Сколько букв во французском алфавите?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(0, 3, 0)">24</div>
                            <div class="test-option" onclick="checkLessonTest(0, 3, 1)">26</div>
                            <div class="test-option" onclick="checkLessonTest(0, 3, 2)">28</div>
                            <div class="test-option" onclick="checkLessonTest(0, 3, 3)">30</div>
                        </div>
                        <div id="test-result-0-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Как произносится "EU" в слове "feu"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(0, 4, 0)">[эу]</div>
                            <div class="test-option" onclick="checkLessonTest(0, 4, 1)">[ю]</div>
                            <div class="test-option" onclick="checkLessonTest(0, 4, 2)">[ё]</div>
                            <div class="test-option" onclick="checkLessonTest(0, 4, 3)">[о]</div>
                        </div>
                        <div id="test-result-0-4"></div>
                    </div>

                    <div id="lesson-test-summary-0"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 2 },  // H = Не произносится
                { question: 1, correct: 1 },  // CH = [ʃ]
                { question: 2, correct: 1 },  // Y = I grec
                { question: 3, correct: 1 },  // 26 букв
                { question: 4, correct: 2 }   // EU = [ё]
            ]
        },
        // Урок 2: Приветствия и знакомство
        1: {
            title: "Приветствия и знакомство",
            content: `
                <div class="lesson-section">
                    <h3>Основные приветствия</h3>
                    <p>Французы уделяют большое внимание вежливости и правильным приветствиям.</p>

                    <div class="vocabulary-list">
                        <div class="vocabulary-item">
                            <div class="french-word">Bonjour</div>
                            <div class="translation">Здравствуйте/Добрый день</div>
                            <button class="btn btn-audio" onclick="playSound('bonjour')">🔊</button>
                        </div>
                        <div class="vocabulary-item">
                            <div class="french-word">Salut</div>
                            <div class="translation">Привет (неформально)</div>
                            <button class="btn btn-audio" onclick="playSound('salut')">🔊</button>
                        </div>
                        <div class="vocabulary-item">
                            <div class="french-word">Bonsoir</div>
                            <div class="translation">Добрый вечер</div>
                            <button class="btn btn-audio" onclick="playSound('bonsoir')">🔊</button>
                        </div>
                        <div class="vocabulary-item">
                            <div class="french-word">Au revoir</div>
                            <div class="translation">До свидания</div>
                            <button class="btn btn-audio" onclick="playSound('au_revoir')">🔊</button>
                        </div>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Знакомство и представление</h3>
                    <div class="dialogue">
                        <p><strong>Диалог 1:</strong></p>
                        <p>- Bonjour, je m'appelle Marie. Et vous? <button class="btn btn-audio" onclick="playSound('dialogue1-1')">🔊</button></p>
                        <p>- Je m'appelle Pierre. Enchanté! <button class="btn btn-audio" onclick="playSound('dialogue1-2')">🔊</button></p>
                        <p><em>Перевод: - Здравствуйте, меня зовут Мари. А вас? - Меня зовут Пьер. Очень приятно!</em></p>
                    </div>

                    <div class="grammar-rule">
                        <p><strong>Полезные фразы:</strong></p>
                        <div class="vocabulary-list">
                            <div class="vocabulary-item">
                                <div class="french-word">Je m'appelle...</div>
                                <div class="translation">Меня зовут...</div>
                                <button class="btn btn-audio" onclick="playSound('je_mappelle')">🔊</button>
                            </div>
                            <div class="vocabulary-item">
                                <div class="french-word">Enchanté(e)</div>
                                <div class="translation">Очень приятно</div>
                                <button class="btn btn-audio" onclick="playSound('enchante')">🔊</button>
                            </div>
                            <div class="vocabulary-item">
                                <div class="french-word">Comment allez-vous?</div>
                                <div class="translation">Как дела? (формально)</div>
                                <button class="btn btn-audio" onclick="playSound('comment_allez_vous')">🔊</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Составьте диалог</h3>
                    <div class="exercise">
                        <p><strong>Составьте диалог знакомства используя изученные фразы:</strong></p>
                        <p>1. Поприветствуйте собеседника</p>
                        <p>2. Представьтесь</p>
                        <p>3. Спросите, как зовут собеседника</p>
                        <p>4. Попрощайтесь</p>
                        <p><em>Запишите свой диалог на бумаге или проговорите вслух</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "Очень приятно" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(1, 0, 0)">Bonjour</div>
                            <div class="test-option" onclick="checkLessonTest(1, 0, 1)">Enchanté</div>
                            <div class="test-option" onclick="checkLessonTest(1, 0, 2)">Merci</div>
                            <div class="test-option" onclick="checkLessonTest(1, 0, 3)">Salut</div>
                        </div>
                        <div id="test-result-1-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "Je m'appelle"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(1, 1, 0)">Я живу</div>
                            <div class="test-option" onclick="checkLessonTest(1, 1, 1)">Меня зовут</div>
                            <div class="test-option" onclick="checkLessonTest(1, 1, 2)">Я работаю</div>
                            <div class="test-option" onclick="checkLessonTest(1, 1, 3)">Я учусь</div>
                        </div>
                        <div id="test-result-1-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Какое приветствие используется вечером?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(1, 2, 0)">Bonjour</div>
                            <div class="test-option" onclick="checkLessonTest(1, 2, 1)">Bonsoir</div>
                            <div class="test-option" onclick="checkLessonTest(1, 2, 2)">Salut</div>
                            <div class="test-option" onclick="checkLessonTest(1, 2, 3)">Bonne nuit</div>
                        </div>
                        <div id="test-result-1-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Как переводится "Comment allez-vous?"</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(1, 3, 0)">Как вас зовут?</div>
                            <div class="test-option" onclick="checkLessonTest(1, 3, 1)">Как дела?</div>
                            <div class="test-option" onclick="checkLessonTest(1, 3, 2)">Где вы живете?</div>
                            <div class="test-option" onclick="checkLessonTest(1, 3, 3)">Что это?</div>
                        </div>
                        <div id="test-result-1-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Какое прощание является формальным?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(1, 4, 0)">Salut</div>
                            <div class="test-option" onclick="checkLessonTest(1, 4, 1)">Ciao</div>
                            <div class="test-option" onclick="checkLessonTest(1, 4, 2)">Au revoir</div>
                            <div class="test-option" onclick="checkLessonTest(1, 4, 3)">Bye</div>
                        </div>
                        <div id="test-result-1-4"></div>
                    </div>

                    <div id="lesson-test-summary-1"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // Enchanté
                { question: 1, correct: 1 },  // Меня зовут
                { question: 2, correct: 1 },  // Bonsoir
                { question: 3, correct: 1 },  // Как дела
                { question: 4, correct: 2 }   // Au revoir
            ]
        },
        // Урок 3: Числа от 1 до 20
        2: {
            title: "Числа от 1 до 20",
            content: `
                <div class="lesson-section">
                    <h3>Цифры от 1 до 10</h3>
                    <div class="vocabulary-list">
                        ${['un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix']
                            .map((num, index) => `
                            <div class="vocabulary-item">
                                <div class="french-word">${index + 1}. ${num}</div>
                                <div class="translation">${index + 1}</div>
                                <button class="btn btn-audio" onclick="playSound('${num}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Цифры от 11 до 20</h3>
                    <div class="vocabulary-list">
                        ${['onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf','vingt']
                            .map((num, index) => `
                            <div class="vocabulary-item">
                                <div class="french-word">${index + 11}. ${num}</div>
                                <div class="translation">${index + 11}</div>
                                <button class="btn btn-audio" onclick="playSound('${num}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Сосчитайте по-французски</h3>
                    <div class="exercise">
                        <p><strong>Прослушайте и повторите числа от 1 до 20:</strong></p>
                        <button class="btn" onclick="playNumbers()">🔊 Слушать числа 1-20</button>
                        <p><em>Повторите 3 раза, стараясь запомнить произношение</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "5" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(2, 0, 0)">trois</div>
                            <div class="test-option" onclick="checkLessonTest(2, 0, 1)">quatre</div>
                            <div class="test-option" onclick="checkLessonTest(2, 0, 2)">cinq</div>
                            <div class="test-option" onclick="checkLessonTest(2, 0, 3)">six</div>
                        </div>
                        <div id="test-result-2-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "douze"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(2, 1, 0)">11</div>
                            <div class="test-option" onclick="checkLessonTest(2, 1, 1)">12</div>
                            <div class="test-option" onclick="checkLessonTest(2, 1, 2)">13</div>
                            <div class="test-option" onclick="checkLessonTest(2, 1, 3)">14</div>
                        </div>
                        <div id="test-result-2-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как произносится "vingt"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(2, 2, 0)">[ван]</div>
                            <div class="test-option" onclick="checkLessonTest(2, 2, 1)">[винт]</div>
                            <div class="test-option" onclick="checkLessonTest(2, 2, 2)">[вэн]</div>
                            <div class="test-option" onclick="checkLessonTest(2, 2, 3)">[вень]</div>
                        </div>
                        <div id="test-result-2-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Какое число означает "dix-sept"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(2, 3, 0)">16</div>
                            <div class="test-option" onclick="checkLessonTest(2, 3, 1)">17</div>
                            <div class="test-option" onclick="checkLessonTest(2, 3, 2)">18</div>
                            <div class="test-option" onclick="checkLessonTest(2, 3, 3)">19</div>
                        </div>
                        <div id="test-result-2-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Как сказать "20" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(2, 4, 0)">dix-neuf</div>
                            <div class="test-option" onclick="checkLessonTest(2, 4, 1)">vingt</div>
                            <div class="test-option" onclick="checkLessonTest(2, 4, 2)">onze</div>
                            <div class="test-option" onclick="checkLessonTest(2, 4, 3)">douze</div>
                        </div>
                        <div id="test-result-2-4"></div>
                    </div>

                    <div id="lesson-test-summary-2"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 2 },  // cinq
                { question: 1, correct: 1 },  // 12
                { question: 2, correct: 2 },  // [вэн]
                { question: 3, correct: 1 },  // 17
                { question: 4, correct: 1 }   // vingt
            ]
        },
        // Урок 4: Основные глаголы
        3: {
            title: "Основные глаголы",
            content: `
                <div class="lesson-section">
                    <h3>Глаголы-связки</h3>
                    <p>Основные глаголы, которые используются чаще всего.</p>

                    <div class="vocabulary-list">
                        ${[
                            {fr: 'être', ru: 'быть', sound: 'etre'},
                            {fr: 'avoir', ru: 'иметь', sound: 'avoir'},
                            {fr: 'aller', ru: 'идти', sound: 'aller'},
                            {fr: 'faire', ru: 'делать', sound: 'faire'},
                            {fr: 'pouvoir', ru: 'мочь', sound: 'pouvoir'},
                            {fr: 'vouloir', ru: 'хотеть', sound: 'vouloir'}
                        ].map(verb => `
                            <div class="vocabulary-item">
                                <div class="french-word">${verb.fr}</div>
                                <div class="translation">${verb.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${verb.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Спряжение глаголов</h3>
                    <div class="grammar-rule">
                        <p><strong>Глагол "être" (быть):</strong></p>
                        <ul>
                            <li>Je suis (Я есть)</li>
                            <li>Tu es (Ты есть)</li>
                            <li>Il/Elle est (Он/Она есть)</li>
                            <li>Nous sommes (Мы есть)</li>
                            <li>Vous êtes (Вы есть)</li>
                            <li>Ils/Elles sont (Они есть)</li>
                        </ul>
                    </div>

                    <div class="grammar-rule">
                        <p><strong>Глагол "avoir" (иметь):</strong></p>
                        <ul>
                            <li>J'ai (У меня есть)</li>
                            <li>Tu as (У тебя есть)</li>
                            <li>Il/Elle a (У него/неё есть)</li>
                            <li>Nous avons (У нас есть)</li>
                            <li>Vous avez (У вас есть)</li>
                            <li>Ils/Elles ont (У них есть)</li>
                        </ul>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Составьте предложения</h3>
                    <div class="exercise">
                        <p><strong>Составьте предложения с глаголами:</strong></p>
                        <p>1. Я студент (используйте "être")</p>
                        <p>2. У меня есть книга (используйте "avoir")</p>
                        <p>3. Я хочу пить (используйте "vouloir")</p>
                        <p><em>Напишите предложения на французском</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "быть" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(3, 0, 0)">avoir</div>
                            <div class="test-option" onclick="checkLessonTest(3, 0, 1)">être</div>
                            <div class="test-option" onclick="checkLessonTest(3, 0, 2)">aller</div>
                            <div class="test-option" onclick="checkLessonTest(3, 0, 3)">faire</div>
                        </div>
                        <div id="test-result-3-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "j'ai"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(3, 1, 0)">Я есть</div>
                            <div class="test-option" onclick="checkLessonTest(3, 1, 1)">У меня есть</div>
                            <div class="test-option" onclick="checkLessonTest(3, 1, 2)">Я иду</div>
                            <div class="test-option" onclick="checkLessonTest(3, 1, 3)">Я делаю</div>
                        </div>
                        <div id="test-result-3-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как сказать "мы есть" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(3, 2, 0)">nous avons</div>
                            <div class="test-option" onclick="checkLessonTest(3, 2, 1)">nous sommes</div>
                            <div class="test-option" onclick="checkLessonTest(3, 2, 2)">nous allons</div>
                            <div class="test-option" onclick="checkLessonTest(3, 2, 3)">nous faisons</div>
                        </div>
                        <div id="test-result-3-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Что означает "vouloir"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(3, 3, 0)">мочь</div>
                            <div class="test-option" onclick="checkLessonTest(3, 3, 1)">хотеть</div>
                            <div class="test-option" onclick="checkLessonTest(3, 3, 2)">делать</div>
                            <div class="test-option" onclick="checkLessonTest(3, 3, 3)">идти</div>
                        </div>
                        <div id="test-result-3-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Как сказать "они имеют"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(3, 4, 0)">ils sont</div>
                            <div class="test-option" onclick="checkLessonTest(3, 4, 1)">ils ont</div>
                            <div class="test-option" onclick="checkLessonTest(3, 4, 2)">ils vont</div>
                            <div class="test-option" onclick="checkLessonTest(3, 4, 3)">ils font</div>
                        </div>
                        <div id="test-result-3-4"></div>
                    </div>

                    <div id="lesson-test-summary-3"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // être
                { question: 1, correct: 1 },  // У меня есть
                { question: 2, correct: 1 },  // nous sommes
                { question: 3, correct: 1 },  // хотеть
                { question: 4, correct: 1 }   // ils ont
            ]
        },
        // Урок 5: Вопросы и ответы
        4: {
            title: "Вопросы и ответы",
            content: `
                <div class="lesson-section">
                    <h3>Основные вопросительные слова</h3>
                    <p>Слова, которые помогут задавать вопросы.</p>

                    <div class="vocabulary-list">
                        ${[
                            {fr: 'Qui?', ru: 'Кто?', sound: 'qui'},
                            {fr: 'Quoi?', ru: 'Что?', sound: 'quoi'},
                            {fr: 'Où?', ru: 'Где?', sound: 'ou'},
                            {fr: 'Quand?', ru: 'Когда?', sound: 'quand'},
                            {fr: 'Pourquoi?', ru: 'Почему?', sound: 'pourquoi'},
                            {fr: 'Comment?', ru: 'Как?', sound: 'comment'}
                        ].map(word => `
                            <div class="vocabulary-item">
                                <div class="french-word">${word.fr}</div>
                                <div class="translation">${word.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${word.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Типы вопросов</h3>
                    <div class="grammar-rule">
                        <p><strong>Вопросы с инверсией:</strong></p>
                        <ul>
                            <li>Comment allez-vous? (Как дела?)</li>
                            <li>Où habitez-vous? (Где вы живете?)</li>
                            <li>Quand partez-vous? (Когда вы уезжаете?)</li>
                        </ul>
                    </div>

                    <div class="grammar-rule">
                        <p><strong>Вопросы с Est-ce que:</strong></p>
                        <ul>
                            <li>Est-ce que vous parlez français? (Вы говорите по-французски?)</li>
                            <li>Est-ce qu'il vient? (Он приходит?)</li>
                        </ul>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Задайте вопросы</h3>
                    <div class="exercise">
                        <p><strong>Составьте вопросы на французском:</strong></p>
                        <p>1. Спросите, как кого-то зовут</p>
                        <p>2. Спросите, откуда кто-то</p>
                        <p>3. Спросите, что кто-то делает</p>
                        <p><em>Используйте разные типы вопросов</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "Где?" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(4, 0, 0)">Qui</div>
                            <div class="test-option" onclick="checkLessonTest(4, 0, 1)">Où</div>
                            <div class="test-option" onclick="checkLessonTest(4, 0, 2)">Quand</div>
                            <div class="test-option" onclick="checkLessonTest(4, 0, 3)">Comment</div>
                        </div>
                        <div id="test-result-4-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "Pourquoi"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(4, 1, 0)">Почему</div>
                            <div class="test-option" onclick="checkLessonTest(4, 1, 1)">Как</div>
                            <div class="test-option" onclick="checkLessonTest(4, 1, 2)">Где</div>
                            <div class="test-option" onclick="checkLessonTest(4, 1, 3)">Когда</div>
                        </div>
                        <div id="test-result-4-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как спросить "Вы говорите по-французски?"</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(4, 2, 0)">Vous parlez français?</div>
                            <div class="test-option" onclick="checkLessonTest(4, 2, 1)">Parlez-vous français?</div>
                            <div class="test-option" onclick="checkLessonTest(4, 2, 2)">Est-ce que vous parlez français?</div>
                            <div class="test-option" onclick="checkLessonTest(4, 2, 3)">Все варианты верны</div>
                        </div>
                        <div id="test-result-4-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Как сказать "Кто?" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(4, 3, 0)">Quoi</div>
                            <div class="test-option" onclick="checkLessonTest(4, 3, 1)">Qui</div>
                            <div class="test-option" onclick="checkLessonTest(4, 3, 2)">Où</div>
                            <div class="test-option" onclick="checkLessonTest(4, 3, 3)">Quand</div>
                        </div>
                        <div id="test-result-4-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Что означает "Comment"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(4, 4, 0)">Почему</div>
                            <div class="test-option" onclick="checkLessonTest(4, 4, 1)">Как</div>
                            <div class="test-option" onclick="checkLessonTest(4, 4, 2)">Где</div>
                            <div class="test-option" onclick="checkLessonTest(4, 4, 3)">Когда</div>
                        </div>
                        <div id="test-result-4-4"></div>
                    </div>

                    <div id="lesson-test-summary-4"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // Où
                { question: 1, correct: 0 },  // Почему
                { question: 2, correct: 3 },  // Все варианты верны
                { question: 3, correct: 1 },  // Qui
                { question: 4, correct: 1 }   // Как
            ]
        },
        // Урок 6: Семья и друзья
        5: {
            title: "Семья и друзья",
            content: `
                <div class="lesson-section">
                    <h3>Члены семьи</h3>
                    <p>Основные слова для описания семейных отношений.</p>

                    <div class="vocabulary-list">
                        ${[
                            {fr: 'la famille', ru: 'семья', sound: 'famille'},
                            {fr: 'le père', ru: 'отец', sound: 'pere'},
                            {fr: 'la mère', ru: 'мать', sound: 'mere'},
                            {fr: 'le fils', ru: 'сын', sound: 'fils'},
                            {fr: 'la fille', ru: 'дочь', sound: 'fille'},
                            {fr: 'le frère', ru: 'брат', sound: 'frere'},
                            {fr: 'la sœur', ru: 'сестра', sound: 'soeur'},
                            {fr: 'les parents', ru: 'родители', sound: 'parents'}
                        ].map(word => `
                            <div class="vocabulary-item">
                                <div class="french-word">${word.fr}</div>
                                <div class="translation">${word.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${word.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Расширенная семья и друзья</h3>
                    <div class="vocabulary-list">
                        ${[
                            {fr: 'le grand-père', ru: 'дедушка', sound: 'grand_pere'},
                            {fr: 'la grand-mère', ru: 'бабушка', sound: 'grand_mere'},
                            {fr: 'l\'ami', ru: 'друг', sound: 'ami'},
                            {fr: 'l\'amie', ru: 'подруга', sound: 'amie'},
                            {fr: 'le copain', ru: 'друг/парень', sound: 'copain'},
                            {fr: 'la copine', ru: 'подруга/девушка', sound: 'copine'}
                        ].map(word => `
                            <div class="vocabulary-item">
                                <div class="french-word">${word.fr}</div>
                                <div class="translation">${word.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${word.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Опишите свою семью</h3>
                    <div class="exercise">
                        <p><strong>Составьте рассказ о своей семье:</strong></p>
                        <p>1. Сколько человек в вашей семье?</p>
                        <p>2. Кто они?</p>
                        <p>3. Как их зовут?</p>
                        <p><em>Используйте изученные слова для описания</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "сестра" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(5, 0, 0)">frère</div>
                            <div class="test-option" onclick="checkLessonTest(5, 0, 1)">sœur</div>
                            <div class="test-option" onclick="checkLessonTest(5, 0, 2)">fille</div>
                            <div class="test-option" onclick="checkLessonTest(5, 0, 3)">mère</div>
                        </div>
                        <div id="test-result-5-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "les parents"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(5, 1, 0)">бабушка и дедушка</div>
                            <div class="test-option" onclick="checkLessonTest(5, 1, 1)">родители</div>
                            <div class="test-option" onclick="checkLessonTest(5, 1, 2)">дети</div>
                            <div class="test-option" onclick="checkLessonTest(5, 1, 3)">братья и сестры</div>
                        </div>
                        <div id="test-result-5-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как сказать "друг" для мужчины?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(5, 2, 0)">ami</div>
                            <div class="test-option" onclick="checkLessonTest(5, 2, 1)">amie</div>
                            <div class="test-option" onclick="checkLessonTest(5, 2, 2)">copine</div>
                            <div class="test-option" onclick="checkLessonTest(5, 2, 3)">sœur</div>
                        </div>
                        <div id="test-result-5-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Какое слово означает "бабушка"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(5, 3, 0)">grand-père</div>
                            <div class="test-option" onclick="checkLessonTest(5, 3, 1)">grand-mère</div>
                            <div class="test-option" onclick="checkLessonTest(5, 3, 2)">mère</div>
                            <div class="test-option" onclick="checkLessonTest(5, 3, 3)">tante</div>
                        </div>
                        <div id="test-result-5-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Как сказать "сын" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(5, 4, 0)">fille</div>
                            <div class="test-option" onclick="checkLessonTest(5, 4, 1)">fils</div>
                            <div class="test-option" onclick="checkLessonTest(5, 4, 2)">enfant</div>
                            <div class="test-option" onclick="checkLessonTest(5, 4, 3)">garçon</div>
                        </div>
                        <div id="test-result-5-4"></div>
                    </div>

                    <div id="lesson-test-summary-5"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // sœur
                { question: 1, correct: 1 },  // родители
                { question: 2, correct: 0 },  // ami
                { question: 3, correct: 1 },  // grand-mère
                { question: 4, correct: 1 }   // fils
            ]
        },
        // Урок 7: Еда и напитки
        6: {
            title: "Еда и напитки",
            content: `
                <div class="lesson-section">
                    <h3>Основные продукты</h3>
                    <div class="vocabulary-list">
                        ${[
                            {fr: 'le pain', ru: 'хлеб', sound: 'pain'},
                            {fr: 'le fromage', ru: 'сыр', sound: 'fromage'},
                            {fr: 'la viande', ru: 'мясо', sound: 'viande'},
                            {fr: 'le poisson', ru: 'рыба', sound: 'poisson'},
                            {fr: 'les légumes', ru: 'овощи', sound: 'legumes'},
                            {fr: 'les fruits', ru: 'фрукты', sound: 'fruits'},
                            {fr: 'l\'eau', ru: 'вода', sound: 'eau_drink'},
                            {fr: 'le café', ru: 'кофе', sound: 'cafe'}
                        ].map(word => `
                            <div class="vocabulary-item">
                                <div class="french-word">${word.fr}</div>
                                <div class="translation">${word.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${word.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Блюда и приемы пищи</h3>
                    <div class="vocabulary-list">
                        ${[
                            {fr: 'le petit déjeuner', ru: 'завтрак', sound: 'petit_dejeuner'},
                            {fr: 'le déjeuner', ru: 'обед', sound: 'dejeuner'},
                            {fr: 'le dîner', ru: 'ужин', sound: 'diner'},
                            {fr: 'le restaurant', ru: 'ресторан', sound: 'restaurant'},
                            {fr: 'le menu', ru: 'меню', sound: 'menu'},
                            {fr: 'l\'addition', ru: 'счет', sound: 'addition'}
                        ].map(word => `
                            <div class="vocabulary-item">
                                <div class="french-word">${word.fr}</div>
                                <div class="translation">${word.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${word.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Составьте меню</h3>
                    <div class="exercise">
                        <p><strong>Составьте меню для ресторана на французском:</strong></p>
                        <p>1. Завтрак (2-3 блюда)</p>
                        <p>2. Обед (3-4 блюда)</p>
                        <p>3. Ужин (2-3 блюда)</p>
                        <p><em>Используйте изученные слова для продуктов</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "завтрак" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(6, 0, 0)">déjeuner</div>
                            <div class="test-option" onclick="checkLessonTest(6, 0, 1)">petit déjeuner</div>
                            <div class="test-option" onclick="checkLessonTest(6, 0, 2)">dîner</div>
                            <div class="test-option" onclick="checkLessonTest(6, 0, 3)">repas</div>
                        </div>
                        <div id="test-result-6-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "les légumes"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(6, 1, 0)">фрукты</div>
                            <div class="test-option" onclick="checkLessonTest(6, 1, 1)">овощи</div>
                            <div class="test-option" onclick="checkLessonTest(6, 1, 2)">мясо</div>
                            <div class="test-option" onclick="checkLessonTest(6, 1, 3)">рыба</div>
                        </div>
                        <div id="test-result-6-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как сказать "сыр" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(6, 2, 0)">pain</div>
                            <div class="test-option" onclick="checkLessonTest(6, 2, 1)">fromage</div>
                            <div class="test-option" onclick="checkLessonTest(6, 2, 2)">viande</div>
                            <div class="test-option" onclick="checkLessonTest(6, 2, 3)">poisson</div>
                        </div>
                        <div id="test-result-6-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Какое слово означает "счет" в ресторане?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(6, 3, 0)">menu</div>
                            <div class="test-option" onclick="checkLessonTest(6, 3, 1)">addition</div>
                            <div class="test-option" onclick="checkLessonTest(6, 3, 2)">restaurant</div>
                            <div class="test-option" onclick="checkLessonTest(6, 3, 3)">table</div>
                        </div>
                        <div id="test-result-6-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Как сказать "вода" для питья?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(6, 4, 0)">café</div>
                            <div class="test-option" onclick="checkLessonTest(6, 4, 1)">eau</div>
                            <div class="test-option" onclick="checkLessonTest(6, 4, 2)">vin</div>
                            <div class="test-option" onclick="checkLessonTest(6, 4, 3)">lait</div>
                        </div>
                        <div id="test-result-6-4"></div>
                    </div>

                    <div id="lesson-test-summary-6"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // petit déjeuner
                { question: 1, correct: 1 },  // овощи
                { question: 2, correct: 1 },  // fromage
                { question: 3, correct: 1 },  // addition
                { question: 4, correct: 1 }   // eau
            ]
        },
        // Урок 8: Город и направления
        7: {
            title: "Город и направления",
            content: `
                <div class="lesson-section">
                    <h3>Места в городе</h3>
                    <p>Основные места, которые можно найти в городе.</p>

                    <div class="vocabulary-list">
                        ${[
                            {fr: 'la gare', ru: 'вокзал', sound: 'gare'},
                            {fr: 'l\'aéroport', ru: 'аэропорт', sound: 'aeroport'},
                            {fr: 'l\'hôtel', ru: 'отель', sound: 'hotel'},
                            {fr: 'le restaurant', ru: 'ресторан', sound: 'restaurant_city'},
                            {fr: 'le cinéma', ru: 'кинотеатр', sound: 'cinema'},
                            {fr: 'le musée', ru: 'музей', sound: 'musee'},
                            {fr: 'la bibliothèque', ru: 'библиотека', sound: 'bibliotheque'},
                            {fr: 'l\'hôpital', ru: 'больница', sound: 'hopital'}
                        ].map(place => `
                            <div class="vocabulary-item">
                                <div class="french-word">${place.fr}</div>
                                <div class="translation">${place.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${place.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Направления и предлоги места</h3>
                    <div class="vocabulary-list">
                        ${[
                            {fr: 'à gauche', ru: 'налево', sound: 'a_gauche'},
                            {fr: 'à droite', ru: 'направо', sound: 'a_droite'},
                            {fr: 'tout droit', ru: 'прямо', sound: 'tout_droit'},
                            {fr: 'près de', ru: 'около', sound: 'pres_de'},
                            {fr: 'loin de', ru: 'далеко от', sound: 'loin_de'},
                            {fr: 'en face de', ru: 'напротив', sound: 'en_face_de'}
                        ].map(direction => `
                            <div class="vocabulary-item">
                                <div class="french-word">${direction.fr}</div>
                                <div class="translation">${direction.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${direction.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Объясните дорогу</h3>
                    <div class="exercise">
                        <p><strong>Объясните, как добраться до места:</strong></p>
                        <p>1. От вокзала до отеля</p>
                        <p>2. От музея до ресторана</p>
                        <p>3. От библиотеки до кинотеатра</p>
                        <p><em>Используйте предлоги места и направления</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "вокзал" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(7, 0, 0)">aéroport</div>
                            <div class="test-option" onclick="checkLessonTest(7, 0, 1)">gare</div>
                            <div class="test-option" onclick="checkLessonTest(7, 0, 2)">hôtel</div>
                            <div class="test-option" onclick="checkLessonTest(7, 0, 3)">musée</div>
                        </div>
                        <div id="test-result-7-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "à gauche"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(7, 1, 0)">направо</div>
                            <div class="test-option" onclick="checkLessonTest(7, 1, 1)">налево</div>
                            <div class="test-option" onclick="checkLessonTest(7, 1, 2)">прямо</div>
                            <div class="test-option" onclick="checkLessonTest(7, 1, 3)">около</div>
                        </div>
                        <div id="test-result-7-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как сказать "напротив" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(7, 2, 0)">près de</div>
                            <div class="test-option" onclick="checkLessonTest(7, 2, 1)">en face de</div>
                            <div class="test-option" onclick="checkLessonTest(7, 2, 2)">loin de</div>
                            <div class="test-option" onclick="checkLessonTest(7, 2, 3)">à droite</div>
                        </div>
                        <div id="test-result-7-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Какое слово означает "больница"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(7, 3, 0)">hôtel</div>
                            <div class="test-option" onclick="checkLessonTest(7, 3, 1)">hôpital</div>
                            <div class="test-option" onclick="checkLessonTest(7, 3, 2)">restaurant</div>
                            <div class="test-option" onclick="checkLessonTest(7, 3, 3)">bibliothèque</div>
                        </div>
                        <div id="test-result-7-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Как сказать "прямо" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(7, 4, 0)">à gauche</div>
                            <div class="test-option" onclick="checkLessonTest(7, 4, 1)">à droite</div>
                            <div class="test-option" onclick="checkLessonTest(7, 4, 2)">tout droit</div>
                            <div class="test-option" onclick="checkLessonTest(7, 4, 3)">près de</div>
                        </div>
                        <div id="test-result-7-4"></div>
                    </div>

                    <div id="lesson-test-summary-7"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // gare
                { question: 1, correct: 1 },  // налево
                { question: 2, correct: 1 },  // en face de
                { question: 3, correct: 1 },  // hôpital
                { question: 4, correct: 2 }   // tout droit
            ]
        },
        // Урок 9: Время и даты
        8: {
            title: "Время и даты",
            content: `
                <div class="lesson-section">
                    <h3>Время суток</h3>
                    <p>Как говорить о времени по-французски.</p>

                    <div class="vocabulary-list">
                        ${[
                            {fr: 'Quelle heure est-il?', ru: 'Который час?', sound: 'quelle_heure'},
                            {fr: 'Il est...', ru: 'Сейчас...', sound: 'il_est'},
                            {fr: 'du matin', ru: 'утра', sound: 'du_matin'},
                            {fr: 'de l\'après-midi', ru: 'дня', sound: 'apres_midi'},
                            {fr: 'du soir', ru: 'вечера', sound: 'du_soir'},
                            {fr: 'minuit', ru: 'полночь', sound: 'minuit'},
                            {fr: 'midi', ru: 'полдень', sound: 'midi'}
                        ].map(time => `
                            <div class="vocabulary-item">
                                <div class="french-word">${time.fr}</div>
                                <div class="translation">${time.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${time.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Даты и дни недели</h3>
                    <div class="vocabulary-list">
                        ${[
                            {fr: 'Quelle est la date?', ru: 'Какое сегодня число?', sound: 'quelle_date'},
                            {fr: 'Aujourd\'hui', ru: 'Сегодня', sound: 'aujourdhui'},
                            {fr: 'Demain', ru: 'Завтра', sound: 'demain'},
                            {fr: 'Hier', ru: 'Вчера', sound: 'hier'},
                            {fr: 'la semaine', ru: 'неделя', sound: 'semaine'},
                            {fr: 'le mois', ru: 'месяц', sound: 'mois'},
                            {fr: 'l\'année', ru: 'год', sound: 'annee'}
                        ].map(date => `
                            <div class="vocabulary-item">
                                <div class="french-word">${date.fr}</div>
                                <div class="translation">${date.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${date.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Опишите расписание</h3>
                    <div class="exercise">
                        <p><strong>Составьте расписание на день:</strong></p>
                        <p>1. Во сколько вы просыпаетесь?</p>
                        <p>2. Когда завтракаете?</p>
                        <p>3. Когда работаете/учитесь?</p>
                        <p>4. Когда ужинаете?</p>
                        <p><em>Напишите полное расписание на французском</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как спросить "Который час?"</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(8, 0, 0)">Quelle est la date?</div>
                            <div class="test-option" onclick="checkLessonTest(8, 0, 1)">Quelle heure est-il?</div>
                            <div class="test-option" onclick="checkLessonTest(8, 0, 2)">Quel jour est-il?</div>
                            <div class="test-option" onclick="checkLessonTest(8, 0, 3)">Comment ça va?</div>
                        </div>
                        <div id="test-result-8-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "du matin"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(8, 1, 0)">дня</div>
                            <div class="test-option" onclick="checkLessonTest(8, 1, 1)">утра</div>
                            <div class="test-option" onclick="checkLessonTest(8, 1, 2)">вечера</div>
                            <div class="test-option" onclick="checkLessonTest(8, 1, 3)">ночи</div>
                        </div>
                        <div id="test-result-8-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как сказать "сегодня" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(8, 2, 0)">demain</div>
                            <div class="test-option" onclick="checkLessonTest(8, 2, 1)">hier</div>
                            <div class="test-option" onclick="checkLessonTest(8, 2, 2)">aujourd'hui</div>
                            <div class="test-option" onclick="checkLessonTest(8, 2, 3)">maintenant</div>
                        </div>
                        <div id="test-result-8-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Что означает "midi"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(8, 3, 0)">полночь</div>
                            <div class="test-option" onclick="checkLessonTest(8, 3, 1)">полдень</div>
                            <div class="test-option" onclick="checkLessonTest(8, 3, 2)">утро</div>
                            <div class="test-option" onclick="checkLessonTest(8, 3, 3)">вечер</div>
                        </div>
                        <div id="test-result-8-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Как сказать "год" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(8, 4, 0)">semaine</div>
                            <div class="test-option" onclick="checkLessonTest(8, 4, 1)">mois</div>
                            <div class="test-option" onclick="checkLessonTest(8, 4, 2)">année</div>
                            <div class="test-option" onclick="checkLessonTest(8, 4, 3)">jour</div>
                        </div>
                        <div id="test-result-8-4"></div>
                    </div>

                    <div id="lesson-test-summary-8"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // Quelle heure est-il
                { question: 1, correct: 1 },  // утра
                { question: 2, correct: 2 },  // aujourd'hui
                { question: 3, correct: 1 },  // полдень
                { question: 4, correct: 2 }   // année
            ]
        },
        // Урок 10: Цвета и описания
        9: {
            title: "Цвета и описания",
            content: `
                <div class="lesson-section">
                    <h3>Основные цвета</h3>
                    <p>Цвета во французском согласуются с родом существительного.</p>

                    <div class="vocabulary-list">
                        ${[
                            {fr: 'rouge', ru: 'красный', sound: 'rouge'},
                            {fr: 'bleu', ru: 'синий', sound: 'bleu'},
                            {fr: 'vert', ru: 'зеленый', sound: 'vert'},
                            {fr: 'jaune', ru: 'желтый', sound: 'jaune'},
                            {fr: 'blanc', ru: 'белый', sound: 'blanc'},
                            {fr: 'noir', ru: 'черный', sound: 'noir'},
                            {fr: 'rose', ru: 'розовый', sound: 'rose'},
                            {fr: 'violet', ru: 'фиолетовый', sound: 'violet'}
                        ].map(color => `
                            <div class="vocabulary-item">
                                <div class="french-word">${color.fr}</div>
                                <div class="translation">${color.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${color.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Описательные прилагательные</h3>
                    <div class="grammar-rule">
                        <p><strong>Согласование прилагательных:</strong></p>
                        <ul>
                            <li>grand (большой) → grande (жен. род)</li>
                            <li>petit (маленький) → petite (жен. род)</li>
                            <li>beau (красивый) → belle (жен. род)</li>
                        </ul>
                    </div>

                    <div class="vocabulary-list">
                        ${[
                            {fr: 'grand/grande', ru: 'большой/большая', sound: 'grand'},
                            {fr: 'petit/petite', ru: 'маленький/маленькая', sound: 'petit'},
                            {fr: 'beau/belle', ru: 'красивый/красивая', sound: 'beau'},
                            {fr: 'nouveau/nouvelle', ru: 'новый/новая', sound: 'nouveau'}
                        ].map(adj => `
                            <div class="vocabulary-item">
                                <div class="french-word">${adj.fr}</div>
                                <div class="translation">${adj.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${adj.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Опишите предметы</h3>
                    <div class="exercise">
                        <p><strong>Опишите следующие предметы, используя цвета и прилагательные:</strong></p>
                        <p>1. Une pomme (яблоко) - rouge, petite</p>
                        <p>2. Un ciel (небо) - bleu, grand</p>
                        <p>3. Une fleur (цветок) - rose, belle</p>
                        <p><em>Составьте полные предложения на французском</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "зеленый" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(9, 0, 0)">bleu</div>
                            <div class="test-option" onclick="checkLessonTest(9, 0, 1)">vert</div>
                            <div class="test-option" onclick="checkLessonTest(9, 0, 2)">jaune</div>
                            <div class="test-option" onclick="checkLessonTest(9, 0, 3)">rouge</div>
                        </div>
                        <div id="test-result-9-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Какая форма прилагательного "beau" для женского рода?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(9, 1, 0)">beau</div>
                            <div class="test-option" onclick="checkLessonTest(9, 1, 1)">belle</div>
                            <div class="test-option" onclick="checkLessonTest(9, 1, 2)">beaux</div>
                            <div class="test-option" onclick="checkLessonTest(9, 1, 3)">belles</div>
                        </div>
                        <div id="test-result-9-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Что означает "jaune"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(9, 2, 0)">красный</div>
                            <div class="test-option" onclick="checkLessonTest(9, 2, 1)">желтый</div>
                            <div class="test-option" onclick="checkLessonTest(9, 2, 2)">синий</div>
                            <div class="test-option" onclick="checkLessonTest(9, 2, 3)">зеленый</div>
                        </div>
                        <div id="test-result-9-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Как сказать "маленький" для женского рода?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(9, 3, 0)">petit</div>
                            <div class="test-option" onclick="checkLessonTest(9, 3, 1)">petite</div>
                            <div class="test-option" onclick="checkLessonTest(9, 3, 2)">petits</div>
                            <div class="test-option" onclick="checkLessonTest(9, 3, 3)">petites</div>
                        </div>
                        <div id="test-result-9-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Какое слово означает "белый"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(9, 4, 0)">noir</div>
                            <div class="test-option" onclick="checkLessonTest(9, 4, 1)">blanc</div>
                            <div class="test-option" onclick="checkLessonTest(9, 4, 2)">rose</div>
                            <div class="test-option" onclick="checkLessonTest(9, 4, 3)">violet</div>
                        </div>
                        <div id="test-result-9-4"></div>
                    </div>

                    <div id="lesson-test-summary-9"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // vert
                { question: 1, correct: 1 },  // belle
                { question: 2, correct: 1 },  // желтый
                { question: 3, correct: 1 },  // petite
                { question: 4, correct: 1 }   // blanc
            ]
        },
        // Урок 11: Профессии и работа
        10: {
            title: "Профессии и работа",
            content: `
                <div class="lesson-section">
                    <h3>Популярные профессии</h3>
                    <p>Названия профессий часто имеют мужскую и женскую формы.</p>

                    <div class="vocabulary-list">
                        ${[
                            {fr: 'le médecin', ru: 'врач', sound: 'medecin'},
                            {fr: 'l\'enseignant(e)', ru: 'учитель', sound: 'enseignant'},
                            {fr: 'l\'ingénieur', ru: 'инженер', sound: 'ingenieur'},
                            {fr: 'le cuisinier', ru: 'повар', sound: 'cuisinier'},
                            {fr: 'l\'avocat(e)', ru: 'адвокат', sound: 'avocat'},
                            {fr: 'le journaliste', ru: 'журналист', sound: 'journaliste'},
                            {fr: 'l\'architecte', ru: 'архитектор', sound: 'architecte'},
                            {fr: 'le policier', ru: 'полицейский', sound: 'policier'}
                        ].map(prof => `
                            <div class="vocabulary-item">
                                <div class="french-word">${prof.fr}</div>
                                <div class="translation">${prof.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${prof.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Рабочие фразы</h3>
                    <div class="grammar-rule">
                        <p><strong>Вопросы о работе:</strong></p>
                        <ul>
                            <li>Qu'est-ce que vous faites dans la vie? (Чем вы занимаетесь?)</li>
                            <li>Je suis... (Я работаю...)</li>
                            <li>Où travaillez-vous? (Где вы работаете?)</li>
                        </ul>
                    </div>

                    <div class="dialogue">
                        <p><strong>Диалог:</strong></p>
                        <p>- Qu'est-ce que vous faites dans la vie? <button class="btn btn-audio" onclick="playSound('quest_ce_que_vous_faites')">🔊</button></p>
                        <p>- Je suis médecin. Et vous? <button class="btn btn-audio" onclick="playSound('je_suis_medecin')">🔊</button></p>
                        <p>- Moi, je suis enseignant. <button class="btn btn-audio" onclick="playSound('moi_je_suis_enseignant')">🔊</button></p>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Интервью</h3>
                    <div class="exercise">
                        <p><strong>Проведите воображаемое интервью:</strong></p>
                        <p>1. Представьтесь и назовите профессию</p>
                        <p>2. Расскажите, где вы работаете</p>
                        <p>3. Спросите о профессии собеседника</p>
                        <p><em>Запишите диалог на французском</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "врач" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(10, 0, 0)">enseignant</div>
                            <div class="test-option" onclick="checkLessonTest(10, 0, 1)">médecin</div>
                            <div class="test-option" onclick="checkLessonTest(10, 0, 2)">avocat</div>
                            <div class="test-option" onclick="checkLessonTest(10, 0, 3)">policier</div>
                        </div>
                        <div id="test-result-10-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "l'architecte"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(10, 1, 0)">инженер</div>
                            <div class="test-option" onclick="checkLessonTest(10, 1, 1)">архитектор</div>
                            <div class="test-option" onclick="checkLessonTest(10, 1, 2)">журналист</div>
                            <div class="test-option" onclick="checkLessonTest(10, 1, 3)">повар</div>
                        </div>
                        <div id="test-result-10-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как спросить "Чем вы занимаетесь?"</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(10, 2, 0)">Où habitez-vous?</div>
                            <div class="test-option" onclick="checkLessonTest(10, 2, 1)">Qu'est-ce que vous faites dans la vie?</div>
                            <div class="test-option" onclick="checkLessonTest(10, 2, 2)">Comment allez-vous?</div>
                            <div class="test-option" onclick="checkLessonTest(10, 2, 3)">Quel âge avez-vous?</div>
                        </div>
                        <div id="test-result-10-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Как сказать "Я работаю учителем"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(10, 3, 0)">Je suis enseignant</div>
                            <div class="test-option" onclick="checkLessonTest(10, 3, 1)">Je suis médecin</div>
                            <div class="test-option" onclick="checkLessonTest(10, 3, 2)">Je suis avocat</div>
                            <div class="test-option" onclick="checkLessonTest(10, 3, 3)">Je suis cuisinier</div>
                        </div>
                        <div id="test-result-10-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Что означает "le journaliste"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(10, 4, 0)">полицейский</div>
                            <div class="test-option" onclick="checkLessonTest(10, 4, 1)">журналист</div>
                            <div class="test-option" onclick="checkLessonTest(10, 4, 2)">архитектор</div>
                            <div class="test-option" onclick="checkLessonTest(10, 4, 3)">инженер</div>
                        </div>
                        <div id="test-result-10-4"></div>
                    </div>

                    <div id="lesson-test-summary-10"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // médecin
                { question: 1, correct: 1 },  // архитектор
                { question: 2, correct: 1 },  // Qu'est-ce que vous faites
                { question: 3, correct: 0 },  // Je suis enseignant
                { question: 4, correct: 1 }   // журналист
            ]
        },
        // Урок 12: Погода и времена года
        11: {
            title: "Погода и времена года",
            content: `
                <div class="lesson-section">
                    <h3>Времена года</h3>
                    <p>Названия времен года во французском.</p>

                    <div class="vocabulary-list">
                        ${[
                            {fr: 'le printemps', ru: 'весна', sound: 'printemps'},
                            {fr: 'l\'été', ru: 'лето', sound: 'ete'},
                            {fr: 'l\'automne', ru: 'осень', sound: 'automne'},
                            {fr: 'l\'hiver', ru: 'зима', sound: 'hiver'}
                        ].map(season => `
                            <div class="vocabulary-item">
                                <div class="french-word">${season.fr}</div>
                                <div class="translation">${season.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${season.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Погодные условия</h3>
                    <div class="vocabulary-list">
                        ${[
                            {fr: 'Quel temps fait-il?', ru: 'Какая погода?', sound: 'quel_temps'},
                            {fr: 'Il fait beau', ru: 'Хорошая погода', sound: 'il_fait_beau'},
                            {fr: 'Il fait chaud', ru: 'Жарко', sound: 'il_fait_chaud'},
                            {fr: 'Il fait froid', ru: 'Холодно', sound: 'il_fait_froid'},
                            {fr: 'Il pleut', ru: 'Идет дождь', sound: 'il_pleut'},
                            {fr: 'Il neige', ru: 'Идет снег', sound: 'il_neige'},
                            {fr: 'Il y a du soleil', ru: 'Солнечно', sound: 'il_y_a_du_soleil'},
                            {fr: 'Il y a du vent', ru: 'Ветрено', sound: 'il_y_a_du_vent'}
                        ].map(weather => `
                            <div class="vocabulary-item">
                                <div class="french-word">${weather.fr}</div>
                                <div class="translation">${weather.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${weather.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Опишите погоду</h3>
                    <div class="exercise">
                        <p><strong>Опишите погоду в разные времена года:</strong></p>
                        <p>1. Какая погода обычно летом?</p>
                        <p>2. Что происходит зимой?</p>
                        <p>3. Какой ваш любимый сезон и почему?</p>
                        <p><em>Напишите небольшой рассказ на французском</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "лето" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(11, 0, 0)">printemps</div>
                            <div class="test-option" onclick="checkLessonTest(11, 0, 1)">été</div>
                            <div class="test-option" onclick="checkLessonTest(11, 0, 2)">automne</div>
                            <div class="test-option" onclick="checkLessonTest(11, 0, 3)">hiver</div>
                        </div>
                        <div id="test-result-11-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "Il fait froid"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(11, 1, 0)">Жарко</div>
                            <div class="test-option" onclick="checkLessonTest(11, 1, 1)">Холодно</div>
                            <div class="test-option" onclick="checkLessonTest(11, 1, 2)">Идет дождь</div>
                            <div class="test-option" onclick="checkLessonTest(11, 1, 3)">Солнечно</div>
                        </div>
                        <div id="test-result-11-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как спросить "Какая погода?"</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(11, 2, 0)">Quelle heure est-il?</div>
                            <div class="test-option" onclick="checkLessonTest(11, 2, 1)">Quel temps fait-il?</div>
                            <div class="test-option" onclick="checkLessonTest(11, 2, 2)">Comment allez-vous?</div>
                            <div class="test-option" onclick="checkLessonTest(11, 2, 3)">Quel âge avez-vous?</div>
                        </div>
                        <div id="test-result-11-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Как сказать "зима" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(11, 3, 0)">printemps</div>
                            <div class="test-option" onclick="checkLessonTest(11, 3, 1)">été</div>
                            <div class="test-option" onclick="checkLessonTest(11, 3, 2)">automne</div>
                            <div class="test-option" onclick="checkLessonTest(11, 3, 3)">hiver</div>
                        </div>
                        <div id="test-result-11-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Что означает "Il neige"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(11, 4, 0)">Идет дождь</div>
                            <div class="test-option" onclick="checkLessonTest(11, 4, 1)">Идет снег</div>
                            <div class="test-option" onclick="checkLessonTest(11, 4, 2)">Ветрено</div>
                            <div class="test-option" onclick="checkLessonTest(11, 4, 3)">Солнечно</div>
                        </div>
                        <div id="test-result-11-4"></div>
                    </div>

                    <div id="lesson-test-summary-11"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // été
                { question: 1, correct: 1 },  // Холодно
                { question: 2, correct: 1 },  // Quel temps fait-il
                { question: 3, correct: 3 },  // hiver
                { question: 4, correct: 1 }   // Идет снег
            ]
        },
        // Урок 13: Хобби и интересы
        12: {
            title: "Хобби и интересы",
            content: `
                <div class="lesson-section">
                    <h3>Популярные хобби</h3>
                    <p>Слова для описания увлечений и интересов.</p>

                    <div class="vocabulary-list">
                        ${[
                            {fr: 'Qu\'est-ce que vous aimez faire?', ru: 'Что вы любите делать?', sound: 'quest_ce_que_vous_aimez_faire'},
                            {fr: 'J\'aime...', ru: 'Я люблю...', sound: 'j_aime'},
                            {fr: 'lire', ru: 'читать', sound: 'lire'},
                            {fr: 'écouter de la musique', ru: 'слушать музыку', sound: 'ecouter_musique'},
                            {fr: 'regarder la télévision', ru: 'смотреть телевизор', sound: 'regarder_tv'},
                            {fr: 'faire du sport', ru: 'заниматься спортом', sound: 'faire_du_sport'},
                            {fr: 'voyager', ru: 'путешествовать', sound: 'voyager'},
                            {fr: 'cuisiner', ru: 'готовить', sound: 'cuisiner'}
                        ].map(hobby => `
                            <div class="vocabulary-item">
                                <div class="french-word">${hobby.fr}</div>
                                <div class="translation">${hobby.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${hobby.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Музыка и искусство</h3>
                    <div class="vocabulary-list">
                        ${[
                            {fr: 'la musique', ru: 'музыка', sound: 'musique'},
                            {fr: 'chanter', ru: 'петь', sound: 'chanter'},
                            {fr: 'danser', ru: 'танцевать', sound: 'danser'},
                            {fr: 'peindre', ru: 'рисовать', sound: 'peindre'},
                            {fr: 'photographier', ru: 'фотографировать', sound: 'photographier'},
                            {fr: 'jouer d\'un instrument', ru: 'играть на инструменте', sound: 'jouer_instrument'}
                        ].map(art => `
                            <div class="vocabulary-item">
                                <div class="french-word">${art.fr}</div>
                                <div class="translation">${art.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${art.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Расскажите о хобби</h3>
                    <div class="exercise">
                        <p><strong>Расскажите о своих увлечениях:</strong></p>
                        <p>1. Какие хобби у вас есть?</p>
                        <p>2. Как часто вы ими занимаетесь?</p>
                        <p>3. Почему вам нравятся эти занятия?</p>
                        <p><em>Напишите небольшой рассказ на французском</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "читать" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(12, 0, 0)">écrire</div>
                            <div class="test-option" onclick="checkLessonTest(12, 0, 1)">lire</div>
                            <div class="test-option" onclick="checkLessonTest(12, 0, 2)">parler</div>
                            <div class="test-option" onclick="checkLessonTest(12, 0, 3)">écouter</div>
                        </div>
                        <div id="test-result-12-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "J'aime"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(12, 1, 0)">Я должен</div>
                            <div class="test-option" onclick="checkLessonTest(12, 1, 1)">Я люблю</div>
                            <div class="test-option" onclick="checkLessonTest(12, 1, 2)">Я могу</div>
                            <div class="test-option" onclick="checkLessonTest(12, 1, 3)">Я хочу</div>
                        </div>
                        <div id="test-result-12-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как сказать "путешествовать" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(12, 2, 0)">travailler</div>
                            <div class="test-option" onclick="checkLessonTest(12, 2, 1)">voyager</div>
                            <div class="test-option" onclick="checkLessonTest(12, 2, 2)">étudier</div>
                            <div class="test-option" onclick="checkLessonTest(12, 2, 3)">habiter</div>
                        </div>
                        <div id="test-result-12-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Что означает "faire du sport"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(12, 3, 0)">слушать музыку</div>
                            <div class="test-option" onclick="checkLessonTest(12, 3, 1)">заниматься спортом</div>
                            <div class="test-option" onclick="checkLessonTest(12, 3, 2)">читать книги</div>
                            <div class="test-option" onclick="checkLessonTest(12, 3, 3)">смотреть телевизор</div>
                        </div>
                        <div id="test-result-12-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Как спросить "Что вы любите делать?"</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(12, 4, 0)">Comment allez-vous?</div>
                            <div class="test-option" onclick="checkLessonTest(12, 4, 1)">Qu'est-ce que vous aimez faire?</div>
                            <div class="test-option" onclick="checkLessonTest(12, 4, 2)">Où habitez-vous?</div>
                            <div class="test-option" onclick="checkLessonTest(12, 4, 3)">Quel âge avez-vous?</div>
                        </div>
                        <div id="test-result-12-4"></div>
                    </div>

                    <div id="lesson-test-summary-12"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // lire
                { question: 1, correct: 1 },  // Я люблю
                { question: 2, correct: 1 },  // voyager
                { question: 3, correct: 1 },  // заниматься спортом
                { question: 4, correct: 1 }   // Qu'est-ce que vous aimez faire
            ]
        },
        // Урок 14: Путешествия и транспорт
        13: {
            title: "Путешествия и транспорт",
            content: `
                <div class="lesson-section">
                    <h3>Виды транспорта</h3>
                    <div class="vocabulary-list">
                        ${[
                            {fr: 'le métro', ru: 'метро', sound: 'metro'},
                            {fr: 'le bus', ru: 'автобус', sound: 'bus'},
                            {fr: 'le train', ru: 'поезд', sound: 'train'},
                            {fr: 'le taxi', ru: 'такси', sound: 'taxi'},
                            {fr: 'la voiture', ru: 'машина', sound: 'voiture'},
                            {fr: 'le vélo', ru: 'велосипед', sound: 'velo'},
                            {fr: 'l\'avion', ru: 'самолет', sound: 'avion'},
                            {fr: 'le bateau', ru: 'корабль', sound: 'bateau'}
                        ].map(transport => `
                            <div class="vocabulary-item">
                                <div class="french-word">${transport.fr}</div>
                                <div class="translation">${transport.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${transport.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Фразы для путешествий</h3>
                    <div class="grammar-rule">
                        <p><strong>Полезные выражения:</strong></p>
                        <ul>
                            <li>Je voudrais un billet... (Я бы хотел билет...)</li>
                            <li>Pour aller à... (Как добраться до...)</li>
                            <li>À quelle heure part...? (Во сколько отправляется...?)</li>
                            <li>Où est la gare? (Где вокзал?)</li>
                        </ul>
                    </div>

                    <div class="dialogue">
                        <p><strong>Диалог на вокзале:</strong></p>
                        <p>- Bonjour, je voudrais un billet pour Paris. <button class="btn btn-audio" onclick="playSound('je_voudrais_billet')">🔊</button></p>
                        <p>- Aller simple ou aller-retour? <button class="btn btn-audio" onclick="playSound('aller_simple_retour')">🔊</button></p>
                        <p>- Aller-retour, s'il vous plaît. <button class="btn btn-audio" onclick="playSound('aller_retour')">🔊</button></p>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Планирование поездки</h3>
                    <div class="exercise">
                        <p><strong>Спланируйте путешествие:</strong></p>
                        <p>1. Куда вы хотите поехать?</p>
                        <p>2. Каким транспортом?</p>
                        <p>3. Что возьмете с собой?</p>
                        <p><em>Опишите план поездки на французском</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "поезд" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(13, 0, 0)">bus</div>
                            <div class="test-option" onclick="checkLessonTest(13, 0, 1)">métro</div>
                            <div class="test-option" onclick="checkLessonTest(13, 0, 2)">train</div>
                            <div class="test-option" onclick="checkLessonTest(13, 0, 3)">taxi</div>
                        </div>
                        <div id="test-result-13-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "l'avion"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(13, 1, 0)">автобус</div>
                            <div class="test-option" onclick="checkLessonTest(13, 1, 1)">самолет</div>
                            <div class="test-option" onclick="checkLessonTest(13, 1, 2)">поезд</div>
                            <div class="test-option" onclick="checkLessonTest(13, 1, 3)">корабль</div>
                        </div>
                        <div id="test-result-13-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как сказать "Я бы хотел билет"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(13, 2, 0)">Je voudrais un billet</div>
                            <div class="test-option" onclick="checkLessonTest(13, 2, 1)">J'ai besoin d'un billet</div>
                            <div class="test-option" onclick="checkLessonTest(13, 2, 2)">Donnez-moi un billet</div>
                            <div class="test-option" onclick="checkLessonTest(13, 2, 3)">Je prends un billet</div>
                        </div>
                        <div id="test-result-13-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Что означает "aller-retour"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(13, 3, 0)">в одну сторону</div>
                            <div class="test-option" onclick="checkLessonTest(13, 3, 1)">туда и обратно</div>
                            <div class="test-option" onclick="checkLessonTest(13, 3, 2)">первый класс</div>
                            <div class="test-option" onclick="checkLessonTest(13, 3, 3)">эконом класс</div>
                        </div>
                        <div id="test-result-13-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Как сказать "велосипед" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(13, 4, 0)">voiture</div>
                            <div class="test-option" onclick="checkLessonTest(13, 4, 1)">vélo</div>
                            <div class="test-option" onclick="checkLessonTest(13, 4, 2)">bus</div>
                            <div class="test-option" onclick="checkLessonTest(13, 4, 3)">train</div>
                        </div>
                        <div id="test-result-13-4"></div>
                    </div>

                    <div id="lesson-test-summary-13"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 2 },  // train
                { question: 1, correct: 1 },  // самолет
                { question: 2, correct: 0 },  // Je voudrais un billet
                { question: 3, correct: 1 },  // туда и обратно
                { question: 4, correct: 1 }   // vélo
            ]
        },
        // Урок 15: Покупки и магазины
        14: {
            title: "Покупки и магазины",
            content: `
                <div class="lesson-section">
                    <h3>Типы магазинов</h3>
                    <p>Разные виды магазинов и что в них можно купить.</p>

                    <div class="vocabulary-list">
                        ${[
                            {fr: 'le supermarché', ru: 'супермаркет', sound: 'supermarche'},
                            {fr: 'la boulangerie', ru: 'булочная', sound: 'boulangerie'},
                            {fr: 'la pharmacie', ru: 'аптека', sound: 'pharmacie'},
                            {fr: 'la librairie', ru: 'книжный магазин', sound: 'librairie'},
                            {fr: 'le magasin de vêtements', ru: 'магазин одежды', sound: 'magasin_vetements'},
                            {fr: 'la bijouterie', ru: 'ювелирный магазин', sound: 'bijouterie'}
                        ].map(shop => `
                            <div class="vocabulary-item">
                                <div class="french-word">${shop.fr}</div>
                                <div class="translation">${shop.ru}</div>
                                <button class="btn btn-audio" onclick="playSound('${shop.sound}')">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>Фразы для покупок</h3>
                    <div class="grammar-rule">
                        <p><strong>Полезные выражения:</strong></p>
                        <ul>
                            <li>Je voudrais... (Я бы хотел...)</li>
                            <li>Combien ça coûte? (Сколько это стоит?)</li>
                            <li>Je peux essayer? (Можно примерить?)</li>
                            <li>C'est trop cher (Это слишком дорого)</li>
                        </ul>
                    </div>

                    <div class="dialogue">
                        <p><strong>Диалог в магазине:</strong></p>
                        <p>- Bonjour, je voudrais ce pain. <button class="btn btn-audio" onclick="playSound('je_voudrais_pain')">🔊</button></p>
                        <p>- Très bien, ça fait 2 euros. <button class="btn btn-audio" onclick="playSound('ca_fait_euros')">🔊</button></p>
                        <p>- Voilà, merci. <button class="btn btn-audio" onclick="playSound('voila_merci')">🔊</button></p>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎯 Упражнение: Симуляция покупок</h3>
                    <div class="exercise">
                        <p><strong>Сымитируйте покупки в разных магазинах:</strong></p>
                        <p>1. В булочной (купите хлеб и круассан)</p>
                        <p>2. В магазине одежды (примерьте и купите рубашку)</p>
                        <p>3. В супермаркете (составьте список покупок)</p>
                        <p><em>Составьте диалоги для каждой ситуации</em></p>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Тест урока</h3>

                    <div class="test-question">
                        <p><strong>1. Как сказать "супермаркет" по-французски?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(14, 0, 0)">boulangerie</div>
                            <div class="test-option" onclick="checkLessonTest(14, 0, 1)">supermarché</div>
                            <div class="test-option" onclick="checkLessonTest(14, 0, 2)">pharmacie</div>
                            <div class="test-option" onclick="checkLessonTest(14, 0, 3)">librairie</div>
                        </div>
                        <div id="test-result-14-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Что означает "boulangerie"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(14, 1, 0)">аптека</div>
                            <div class="test-option" onclick="checkLessonTest(14, 1, 1)">булочная</div>
                            <div class="test-option" onclick="checkLessonTest(14, 1, 2)">книжный магазин</div>
                            <div class="test-option" onclick="checkLessonTest(14, 1, 3)">ювелирный</div>
                        </div>
                        <div id="test-result-14-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Как спросить "Сколько это стоит?"</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(14, 2, 0)">Je voudrais ça</div>
                            <div class="test-option" onclick="checkLessonTest(14, 2, 1)">Combien ça coûte?</div>
                            <div class="test-option" onclick="checkLessonTest(14, 2, 2)">Où est-ce?</div>
                            <div class="test-option" onclick="checkLessonTest(14, 2, 3)">C'est beau</div>
                        </div>
                        <div id="test-result-14-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Как сказать "Я бы хотел" в магазине?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(14, 3, 0)">Je voudrais</div>
                            <div class="test-option" onclick="checkLessonTest(14, 3, 1)">J'ai besoin</div>
                            <div class="test-option" onclick="checkLessonTest(14, 3, 2)">Donnez-moi</div>
                            <div class="test-option" onclick="checkLessonTest(14, 3, 3)">Je prends</div>
                        </div>
                        <div id="test-result-14-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Что означает "pharmacie"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(14, 4, 0)">булочная</div>
                            <div class="test-option" onclick="checkLessonTest(14, 4, 1)">аптека</div>
                            <div class="test-option" onclick="checkLessonTest(14, 4, 2)">супермаркет</div>
                            <div class="test-option" onclick="checkLessonTest(14, 4, 3)">книжный</div>
                        </div>
                        <div id="test-result-14-4"></div>
                    </div>

                    <div id="lesson-test-summary-14"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // supermarché
                { question: 1, correct: 1 },  // булочная
                { question: 2, correct: 1 },  // Combien ça coûte
                { question: 3, correct: 0 },  // Je voudrais
                { question: 4, correct: 1 }   // аптека
            ]
        },
        // Итоговый тест
        15: {
            isTest: true,
            title: "Итоговый тест курса",
            questions: [
                {
                    question: "Как правильно произносится буква 'R' во французском?",
                    options: ["[эр]", "[ра]", "[ре]", "[ри]"],
                    correct: 0
                },
                {
                    question: "Выберите правильный перевод: 'Je suis étudiant'",
                    options: ["Я учитель", "Я студент", "Я работаю", "Я дома"],
                    correct: 1
                },
                {
                    question: "Как сказать 'зеленый' по-французски?",
                    options: ["bleu", "vert", "jaune", "rouge"],
                    correct: 1
                },
                {
                    question: "Что означает 'les parents'?",
                    options: ["бабушка и дедушка", "родители", "дети", "братья и сестры"],
                    correct: 1
                },
                {
                    question: "Как сказать 'завтрак' по-французски?",
                    options: ["déjeuner", "petit déjeuner", "dîner", "repas"],
                    correct: 1
                },
                {
                    question: "Какое число означает 'dix-sept'?",
                    options: ["16", "17", "18", "19"],
                    correct: 1
                },
                {
                    question: "Как сказать 'Очень приятно' при знакомстве?",
                    options: ["Bonjour", "Enchanté", "Merci", "Salut"],
                    correct: 1
                },
                {
                    question: "Что означает 'Comment allez-vous?'",
                    options: ["Как вас зовут?", "Как дела?", "Где вы живете?", "Что это?"],
                    correct: 1
                },
                {
                    question: "Как сказать 'сын' по-французски?",
                    options: ["fille", "fils", "enfant", "garçon"],
                    correct: 1
                },
                {
                    question: "Какое слово означает 'сыр'?",
                    options: ["pain", "fromage", "viande", "poisson"],
                    correct: 1
                }
            ]
        }
    };
}

// Вспомогательные функции для курса beginner
function getFrenchTranscription(letter) {
    const transcriptions = {
        'A': 'a', 'B': 'be', 'C': 'se', 'D': 'de', 'E': 'e',
        'F': 'ef', 'G': 'ʒe', 'H': 'aʃ', 'I': 'i', 'J': 'ʒi',
        'K': 'ka', 'L': 'ɛl', 'M': 'ɛm', 'N': 'ɛn', 'O': 'o',
        'P': 'pe', 'Q': 'ky', 'R': 'ɛr', 'S': 'ɛs', 'T': 'te',
        'U': 'y', 'V': 've', 'W': 'dubləve', 'X': 'iks', 'Y': 'igʁɛk', 'Z': 'zɛd'
    };
    return transcriptions[letter] || letter;
}

