if (courses.intermediate) {
    courses.intermediate.lessonData = {
        // Урок 1: Passé composé и imparfait
        0: {
                        title: "Passé composé и imparfait",
                        content: `
                            <div class="lesson-section">
                                <h3>Разница между Passé Composé и Imparfait</h3>
                                <p>Два основных прошедших времени во французском языке имеют разные функции.</p>

                                <div class="grammar-rule">
                                    <p><strong>Passé Composé используется для:</strong></p>
                                    <ul>
                                        <li>Завершенных действий в прошлом</li>
                                        <li>Конкретных событий</li>
                                        <li>Действий с определенной продолжительностью</li>
                                    </ul>
                                </div>

                                <div class="grammar-rule">
                                    <p><strong>Imparfait используется для:</strong></p>
                                    <ul>
                                        <li>Описания ситуации в прошлом</li>
                                        <li>Привычных действий</li>
                                        <li>Незавершенных процессов</li>
                                    </ul>
                                </div>

                                <div class="example">
                                    <p><strong>Пример:</strong></p>
                                    <p>«Quand j'étais enfant, je <strong>jouais</strong> au football tous les jours. Un jour, je <strong>suis tombé</strong> et je <strong>me suis cassé</strong> la jambe.»</p>
                                    <p><em>Когда я был ребенком, я играл в футбол каждый день. Однажды я упал и сломал ногу.</em></p>
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Образование времен</h3>

                                <div class="conjugation-table">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Passé Composé</th>
                                                <th>Imparfait</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>j'ai parlé</td>
                                                <td>je parlais</td>
                                            </tr>
                                            <tr>
                                                <td>tu as fini</td>
                                                <td>tu finissais</td>
                                            </tr>
                                            <tr>
                                                <td>il/elle est venu(e)</td>
                                                <td>il/elle venait</td>
                                            </tr>
                                            <tr>
                                                <td>nous avons pris</td>
                                                <td>nous prenions</td>
                                            </tr>
                                            <tr>
                                                <td>vous avez vu</td>
                                                <td>vous voyiez</td>
                                            </tr>
                                            <tr>
                                                <td>ils/elles sont parti(e)s</td>
                                                <td>ils/elles partaient</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>🎯 Упражнение: Выберите правильное время</h3>
                                <div class="practice-exercise">
                                    <p><strong>Выберите между Passé Composé и Imparfait:</strong></p>
                                    <div class="exercise-item">
                                        <p>Hier, je (regarder) _______ la télévision quand le téléphone (sonner) _______.</p>
                                    </div>
                                    <div class="exercise-item">
                                        <p>Quand j'(être) _______ jeune, nous (aller) _______ souvent à la plage.</p>
                                    </div>
                                    <div class="exercise-item">
                                        <p>Elle (lire) _______ un livre quand soudain elle (entendre) _______ un bruit.</p>
                                    </div>
                                </div>
                            </div>

                            <div class="lesson-test">
                                <h3>📝 Тест урока</h3>

                                <div class="test-question">
                                    <p><strong>1. Какое время описывает привычные действия в прошлом?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(0, 0, 0)">Passé Composé</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 0, 1)">Imparfait</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 0, 2)">Présent</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 0, 3)">Futur Simple</div>
                                    </div>
                                    <div id="test-result-0-0"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>2. Как образуется Imparfait для глагола "parler"?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(0, 1, 0)">j'ai parlé</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 1, 1)">je parlais</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 1, 2)">je parlerai</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 1, 3)">je parle</div>
                                    </div>
                                    <div id="test-result-0-1"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>3. Выберите правильный вариант: "Quand il (pleuvoir) _______, nous (rester) _______ à la maison."</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(0, 2, 0)">a plu, sommes restés</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 2, 1)">pleuvait, sommes restés</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 2, 2)">pleuvait, restions</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 2, 3)">a plu, restions</div>
                                    </div>
                                    <div id="test-result-0-2"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>4. Какое время используется для внезапных событий в прошлом?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(0, 3, 0)">Imparfait</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 3, 1)">Passé Composé</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 3, 2)">Plus-que-parfait</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 3, 3)">Conditionnel</div>
                                    </div>
                                    <div id="test-result-0-3"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>5. Как сказать "Я жил в Париже 5 лет" (описание)?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(0, 4, 0)">J'ai habité à Paris pendant 5 ans</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 4, 1)">Je habitais à Paris pendant 5 ans</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 4, 2)">J'habiterai à Paris pendant 5 ans</div>
                                        <div class="test-option" onclick="checkLessonTest(0, 4, 3)">J'habite à Paris pendant 5 ans</div>
                                    </div>
                                    <div id="test-result-0-4"></div>
                                </div>

                                <div id="lesson-test-summary-0"></div>
                            </div>
                        `,
                        tests: [
                            { question: 0, correct: 1 },  // Imparfait
                            { question: 1, correct: 1 },  // je parlais
                            { question: 2, correct: 1 },  // pleuvait, sommes restés
                            { question: 3, correct: 1 },  // Passé Composé
                            { question: 4, correct: 1 }   // J'ai habité à Paris
                        ]
                    },
                    // Урок 2: Futur simple и futur proche
                    1: {
                        title: "Futur simple и futur proche",
                        content: `
                            <div class="lesson-section">
                                <h3>Два способа выражения будущего</h3>

                                <div class="grammar-rule">
                                    <p><strong>Futur Proche (ближайшее будущее):</strong></p>
                                    <p>Aller + infinitif</p>
                                    <ul>
                                        <li>Используется для ближайших планов</li>
                                        <li>Конкретные, запланированные действия</li>
                                        <li>Более разговорная форма</li>
                                    </ul>
                                </div>

                                <div class="grammar-rule">
                                    <p><strong>Futur Simple (простое будущее):</strong></p>
                                    <p>Особая форма глагола</p>
                                    <ul>
                                        <li>Используется для отдаленных событий</li>
                                        <li>Предположения и прогнозы</li>
                                        <li>Более формальная речь</li>
                                    </ul>
                                </div>

                                <div class="example">
                                    <p><strong>Примеры:</strong></p>
                                    <p>«Je <strong>vais visiter</strong> mes parents ce weekend.» (Futur Proche)</p>
                                    <p>«Quand je serai grand, je <strong>deviendrai</strong> médecin.» (Futur Simple)</p>
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Образование Futur Simple</h3>

                                <div class="conjugation-table">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Глагол</th>
                                                <th>Futur Simple</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>parler</td>
                                                <td>je parlerai, tu parleras, il/elle parlera, nous parlerons, vous parlerez, ils/elles parleront</td>
                                            </tr>
                                            <tr>
                                                <td>finir</td>
                                                <td>je finirai, tu finiras, il/elle finira, nous finirons, vous finirez, ils/elles finiront</td>
                                            </tr>
                                            <tr>
                                                <td>venir</td>
                                                <td>je viendrai, tu viendras, il/elle viendra, nous viendrons, vous viendrez, ils/elles viendront</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div class="lesson-test">
                                <h3>📝 Тест урока</h3>

                                <div class="test-question">
                                    <p><strong>1. Какая форма используется для ближайших планов?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(1, 0, 0)">Futur Simple</div>
                                        <div class="test-option" onclick="checkLessonTest(1, 0, 1)">Futur Proche</div>
                                        <div class="test-option" onclick="checkLessonTest(1, 0, 2)">Conditionnel</div>
                                        <div class="test-option" onclick="checkLessonTest(1, 0, 3)">Subjonctif</div>
                                    </div>
                                    <div id="test-result-1-0"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>2. Как сказать "Я буду говорить" в Futur Simple?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(1, 1, 0)">Je vais parler</div>
                                        <div class="test-option" onclick="checkLessonTest(1, 1, 1)">Je parlerai</div>
                                        <div class="test-option" onclick="checkLessonTest(1, 1, 2)">Je parlais</div>
                                        <div class="test-option" onclick="checkLessonTest(1, 1, 3)">J'ai parlé</div>
                                    </div>
                                    <div id="test-result-1-1"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>3. Выберите правильный вариант: "Demain, nous (partir) _______ à 8 heures."</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(1, 2, 0)">allons partir</div>
                                        <div class="test-option" onclick="checkLessonTest(1, 2, 1)">partirons</div>
                                        <div class="test-option" onclick="checkLessonTest(1, 2, 2)">sommes partis</div>
                                        <div class="test-option" onclick="checkLessonTest(1, 2, 3)">partions</div>
                                    </div>
                                    <div id="test-result-1-2"></div>
                                </div>

                                <div id="lesson-test-summary-1"></div>
                            </div>
                        `,
                        tests: [
                            { question: 0, correct: 1 },  // Futur Proche
                            { question: 1, correct: 1 },  // Je parlerai
                            { question: 2, correct: 0 }   // allons partir
                        ]
                    },
                    // Урок 3: Условное наклонение
                    2: {
                        title: "Условное наклонение",
                        content: `
                            <div class="lesson-section">
                                <h3>Conditionnel Présent</h3>
                                <p>Условное наклонение выражает вежливые просьбы, предположения и условия.</p>

                                <div class="grammar-rule">
                                    <p><strong>Образование:</strong></p>
                                    <p>Основа Futur Simple + окончания Imparfait</p>
                                    <ul>
                                        <li>je parlerais</li>
                                        <li>tu finirais</li>
                                        <li>il/elle viendrait</li>
                                        <li>nous aurions</li>
                                        <li>vous seriez</li>
                                        <li>ils/elles feraient</li>
                                    </ul>
                                </div>

                                <div class="example">
                                    <p><strong>Примеры использования:</strong></p>
                                    <p>«Je <strong>voudrais</strong> un café, s'il vous plaît.» (Вежливая просьба)</p>
                                    <p>«Si j'avais de l'argent, je <strong>voyagerais</strong> autour du monde.» (Условное предложение)</p>
                                    <p>«Il <strong>serait</strong> environ 15 heures.» (Предположение)</p>
                                </div>
                            </div>

                            <div class="lesson-test">
                                <h3>📝 Тест урока</h3>

                                <div class="test-question">
                                    <p><strong>1. Как сказать "Я бы хотел" вежливо?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(2, 0, 0)">Je veux</div>
                                        <div class="test-option" onclick="checkLessonTest(2, 0, 1)">Je voudrais</div>
                                        <div class="test-option" onclick="checkLessonTest(2, 0, 2)">J'ai voulu</div>
                                        <div class="test-option" onclick="checkLessonTest(2, 0, 3)">Je voulais</div>
                                    </div>
                                    <div id="test-result-2-0"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>2. Какое наклонение используется в предложении: "Si j'étais riche, j'achèterais une maison"?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(2, 1, 0)">Indicatif</div>
                                        <div class="test-option" onclick="checkLessonTest(2, 1, 1)">Conditionnel</div>
                                        <div class="test-option" onclick="checkLessonTest(2, 1, 2)">Subjonctif</div>
                                        <div class="test-option" onclick="checkLessonTest(2, 1, 3)">Impératif</div>
                                    </div>
                                    <div id="test-result-2-1"></div>
                                </div>

                                <div id="lesson-test-summary-2"></div>
                            </div>
                        `,
                        tests: [
                            { question: 0, correct: 1 },  // Je voudrais
                            { question: 1, correct: 1 }   // Conditionnel
                        ]
                    },
                    // Урок 4: Сложные предложения
                    3: {
                        title: "Сложные предложения",
                        content: `
                            <div class="lesson-section">
                                <h3>Союзы и связки в сложных предложениях</h3>
                                <p>Французский язык использует различные союзы для связи простых предложений в сложные.</p>

                                <div class="grammar-rule">
                                    <p><strong>Союзы, требующие Subjonctif:</strong></p>
                                    <ul>
                                        <li><strong>bien que</strong> - хотя</li>
                                        <li><strong>pour que</strong> - для того чтобы</li>
                                        <li><strong>afin que</strong> - с целью чтобы</li>
                                        <li><strong>à moins que</strong> - если только не</li>
                                        <li><strong>avant que</strong> - прежде чем</li>
                                        <li><strong>jusqu'à ce que</strong> - до тех пор пока</li>
                                    </ul>
                                </div>

                                <div class="grammar-rule">
                                    <p><strong>Союзы, требующие Indicatif:</strong></p>
                                    <ul>
                                        <li><strong>parce que</strong> - потому что</li>
                                        <li><strong>puisque</strong> - поскольку</li>
                                        <li><strong>pendant que</strong> - в то время как</li>
                                        <li><strong>tandis que</strong> - тогда как</li>
                                        <li><strong>alors que</strong> - в то время как</li>
                                        <li><strong>comme</strong> - так как</li>
                                    </ul>
                                </div>

                                <div class="example">
                                    <p><strong>Примеры с Subjonctif:</strong></p>
                                    <p>«Je viendrai <strong>bien qu</strong>'il <strong>pleuve</strong>.» (Хотя идет дождь)</p>
                                    <p>«Il travaille <strong>pour que</strong> ses enfants <strong>puissent</strong> étudier.» (Чтобы его дети могли учиться)</p>
                                </div>

                                <div class="example">
                                    <p><strong>Примеры с Indicatif:</strong></p>
                                    <p>«Je reste à la maison <strong>parce qu</strong>'il <strong>pleut</strong>.» (Потому что идет дождь)</p>
                                    <p>«Il lit <strong>pendant que</strong> je <strong>cuisine</strong>.» (В то время как я готовлю)</p>
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Относительные местоимения</h3>
                                <p>Использование qui, que, dont, où для связи предложений.</p>

                                <div class="vocabulary-list">
                                    ${[
                                        {fr: 'qui', ru: 'который (подлежащее)', example: 'La femme qui parle'},
                                        {fr: 'que', ru: 'который (дополнение)', example: 'Le livre que je lis'},
                                        {fr: 'dont', ru: 'которого, о котором', example: 'L\'ami dont je parle'},
                                        {fr: 'où', ru: 'где, когда', example: 'La ville où j\'habite'},
                                        {fr: 'lequel', ru: 'который (с предлогом)', example: 'La maison dans laquelle'}
                                    ].map(pronoun => `
                                        <div class="vocabulary-item">
                                            <div class="french-word">${pronoun.fr}</div>
                                            <div class="translation">${pronoun.ru}</div>
                                            <div class="transcription">${pronoun.example}</div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>🎯 Упражнение: Составьте сложные предложения</h3>
                                <div class="practice-exercise">
                                    <p><strong>Соедините простые предложения в сложные, используя подходящие союзы:</strong></p>
                                    <div class="exercise-item">
                                        <p>1. Je vais au cinéma. Il fait beau.</p>
                                        <p><em>(Используйте "parce que")</em></p>
                                    </div>
                                    <div class="exercise-item">
                                        <p>2. Elle étudie le français. Elle veut vivre en France.</p>
                                        <p><em>(Используйте "pour que")</em></p>
                                    </div>
                                    <div class="exercise-item">
                                        <p>3. Nous partons en vacances. Le travail est fini.</p>
                                        <p><em>(Используйте "maintenant que")</em></p>
                                    </div>
                                    <div class="exercise-item">
                                        <p>4. Tu peux venir. Tu n'es pas occupé.</p>
                                        <p><em>(Используйте "à condition que")</em></p>
                                    </div>
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Практика с относительными местоимениями</h3>
                                <div class="practice-exercise">
                                    <p><strong>Выберите правильное относительное местоимение:</strong></p>
                                    <div class="exercise-item">
                                        <p>La personne _____ parle est mon professeur.</p>
                                        <p>Варианты: qui / que / dont</p>
                                    </div>
                                    <div class="exercise-item">
                                        <p>Le livre _____ tu m'as donné est intéressant.</p>
                                        <p>Варианты: qui / que / dont</p>
                                    </div>
                                    <div class="exercise-item">
                                        <p>C'est l'ami _____ je t'ai parlé hier.</p>
                                        <p>Варианты: qui / que / dont</p>
                                    </div>
                                </div>
                            </div>

                            <div class="lesson-test">
                                <h3>📝 Тест урока</h3>

                                <div class="test-question">
                                    <p><strong>1. Какой союз требует использования Subjonctif?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(3, 0, 0)">parce que</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 0, 1)">bien que</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 0, 2)">pendant que</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 0, 3)">comme</div>
                                    </div>
                                    <div id="test-result-3-0"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>2. Какое относительное местоимение используется для подлежащего?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(3, 1, 0)">que</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 1, 1)">qui</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 1, 2)">dont</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 1, 3)">où</div>
                                    </div>
                                    <div id="test-result-3-1"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>3. Выберите правильный вариант: "Je te prête mon livre _____ tu en as besoin."</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(3, 2, 0)">parce que</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 2, 1)">bien que</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 2, 2)">pour que</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 2, 3)">à moins que</div>
                                    </div>
                                    <div id="test-result-3-2"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>4. Какое местоимение используется с предлогом "de"?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(3, 3, 0)">qui</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 3, 1)">que</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 3, 2)">dont</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 3, 3)">où</div>
                                    </div>
                                    <div id="test-result-3-3"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>5. Выберите правильное предложение:</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(3, 4, 0)">La maison que j'habite est grande</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 4, 1)">La maison dont j'habite est grande</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 4, 2)">La maison qui j'habite est grande</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 4, 3)">La maison où j'habite est grande</div>
                                    </div>
                                    <div id="test-result-3-4"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>6. Какой союз подходит: "_____ il fasse froid, nous irons nous promener."</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(3, 5, 0)">Parce qu'</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 5, 1)">Bien qu'</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 5, 2)">Pendant qu'</div>
                                        <div class="test-option" onclick="checkLessonTest(3, 5, 3)">Alors qu'</div>
                                    </div>
                                    <div id="test-result-3-5"></div>
                                </div>

                                <div id="lesson-test-summary-3"></div>
                            </div>
                        `,
                        tests: [
                            { question: 0, correct: 1 },  // bien que
                            { question: 1, correct: 1 },  // qui
                            { question: 2, correct: 2 },  // pour que
                            { question: 3, correct: 2 },  // dont
                            { question: 4, correct: 3 },  // La maison où j'habite est grande
                            { question: 5, correct: 1 }   // Bien qu'
                        ]
                    },
                    // Урок 5: Деловой французский
                    4: {
                        title: "Деловой французский",
                        content: `
                            <div class="lesson-section">
                                <h3>Профессиональная переписка и общение</h3>
                                <p>Особенности делового французского языка: формальности, структура писем, профессиональная лексика.</p>

                                <div class="grammar-rule">
                                    <p><strong>Структура делового письма:</strong></p>
                                    <ul>
                                        <li><strong>Objet</strong> - тема письма</li>
                                        <li><strong>Formule d'appel</strong> - обращение (Madame, Monsieur)</li>
                                        <li><strong>Corps du message</strong> - основное содержание</li>
                                        <li><strong>Formule de politesse</strong> - заключительная формула вежливости</li>
                                        <li><strong>Signature</strong> - подпись</li>
                                    </ul>
                                </div>

                                <div class="vocabulary-list">
                                    ${[
                                        {fr: 'Je vous serais reconnaissant de', ru: 'Буду благодарен, если вы'},
                                        {fr: 'Veuillez trouver ci-joint', ru: 'Прилагается'},
                                        {fr: 'Dans l\'attente de votre réponse', ru: 'В ожидании вашего ответа'},
                                        {fr: 'Je me permets de vous écrire', ru: 'Позвольте мне обратиться к вам'},
                                        {fr: 'Suite à notre entretien', ru: 'Вслед за нашей беседой'},
                                        {fr: 'Je reste à votre disposition', ru: 'Остаюсь в вашем распоряжении'},
                                        {fr: 'Cordialement', ru: 'С уважением'},
                                        {fr: 'Sincères salutations', ru: 'Искренне ваш'}
                                    ].map(expr => `
                                        <div class="vocabulary-item">
                                            <div class="french-word">${expr.fr}</div>
                                            <div class="translation">${expr.ru}</div>
                                        </div>
                                    `).join('')}
                                </div>

                                <div class="example">
                                    <p><strong>Пример делового письма:</strong></p>
                                    <p>«Objet: Demande de renseignements</p>
                                    <p>Madame, Monsieur,</p>
                                    <p>Je me permets de vous écrire afin de vous demander des renseignements concernant...</p>
                                    <p>Je vous serais reconnaissant de bien vouloir m'envoyer...</p>
                                    <p>Dans l'attente de votre réponse, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.»</p>
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Деловые встречи и переговоры</h3>
                                <p>Ключевые фразы для профессиональных ситуаций.</p>

                                <div class="dialogue">
                                    <p><strong>Типичный диалог на деловой встрече:</strong></p>
                                    <p>- Bonjour, je suis ravi de faire votre connaissance.</p>
                                    <p>- Enchanté, Monsieur. Pouvons-nous commencer notre réunion?</p>
                                    <p>- Bien sûr. Tout d'abord, j'aimerais présenter notre projet...</p>
                                    <p>- Je vous écoute avec attention.</p>
                                </div>

                                <div class="practice-exercise">
                                    <p><strong>Упражнение: Составьте деловое письмо</strong></p>
                                    <p>Напишите письмо с запросом информации о продукции компании. Используйте изученные формулы вежливости.</p>
                                </div>
                            </div>

                            <div class="lesson-test">
                                <h3>📝 Тест урока</h3>

                                <div class="test-question">
                                    <p><strong>1. Какая формула используется для приложения к письму?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(4, 0, 0)">Je reste à votre disposition</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 0, 1)">Veuillez trouver ci-joint</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 0, 2)">Suite à notre entretien</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 0, 3)">Cordialement</div>
                                    </div>
                                    <div id="test-result-4-0"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>2. Что означает "Je me permets de vous écrire"?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(4, 1, 0)">Я жду вашего ответа</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 1, 1)">Позвольте мне обратиться к вам</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 1, 2)">Буду благодарен за ответ</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 1, 3)">Прилагается документ</div>
                                    </div>
                                    <div id="test-result-4-1"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>3. Какая формула вежливости наиболее формальна?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(4, 2, 0)">Cordialement</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 2, 1)">Salutations</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 2, 2)">Bien à vous</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 2, 3)">Veuillez agréer mes salutations distinguées</div>
                                    </div>
                                    <div id="test-result-4-2"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>4. Что означает "Je reste à votre disposition"?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(4, 3, 0)">Я жду вашего ответа</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 3, 1)">Остаюсь в вашем распоряжении</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 3, 2)">Благодарю за внимание</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 3, 3)">С наилучшими пожеланиями</div>
                                    </div>
                                    <div id="test-result-4-3"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>5. Какая фраза подходит для начала деловой встречи?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(4, 4, 0)">Salut, ça va?</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 4, 1)">Je suis ravi de faire votre connaissance</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 4, 2)">Quoi de neuf?</div>
                                        <div class="test-option" onclick="checkLessonTest(4, 4, 3)">À plus tard</div>
                                    </div>
                                    <div id="test-result-4-4"></div>
                                </div>

                                <div id="lesson-test-summary-4"></div>
                            </div>
                        `,
                        tests: [
                            { question: 0, correct: 1 },  // Veuillez trouver ci-joint
                            { question: 1, correct: 1 },  // Позвольте мне обратиться к вам
                            { question: 2, correct: 3 },  // Veuillez agréer mes salutations distinguées
                            { question: 3, correct: 1 },  // Остаюсь в вашем распоряжении
                            { question: 4, correct: 1 }   // Je suis ravi de faire votre connaissance
                        ]
                    },

                    // Урок 6: Французская культура и традиции
                    5: {
                        title: "Французская культура и традиции",
                        content: `
                            <div class="lesson-section">
                                <h3>Культурные особенности Франции</h3>
                                <p>Понимание французского менталитета и культурных традиций для эффективного общения.</p>

                                <div class="theory-block">
                                    <h4>Основные французские ценности:</h4>
                                    <ul>
                                        <li><strong>La laïcité</strong> - светскость, отделение церкви от государства</li>
                                        <li><strong>L'égalité</strong> - равенство, один из принципов Республики</li>
                                        <li><strong>La gastronomie</strong> - гастрономия как искусство</li>
                                        <li><strong>L'art de vivre</strong> - искусство жить, наслаждаясь моментом</li>
                                        <li><strong>La politesse</strong> - вежливость в повседневном общении</li>
                                    </ul>
                                </div>

                                <div class="grammar-rule">
                                    <p><strong>Важные культурные понятия:</strong></p>
                                    <ul>
                                        <li><strong>Terroir</strong> - уникальность местных продуктов</li>
                                        <li><strong>Savoir-vivre</strong> - знание правил хорошего тона</li>
                                        <li><strong>Joie de vivre</strong> - радость жизни</li>
                                        <li><strong>Rendez-vous</strong> - встреча (очень важное понятие)</li>
                                    </ul>
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Французские традиции и праздники</h3>

                                <div class="vocabulary-list">
                                    ${[
                                        {fr: 'Le 14 juillet', ru: 'День взятия Бастилии', description: 'Национальный праздник'},
                                        {fr: 'La Fête de la Musique', ru: 'Праздник музыки', description: '21 июня'},
                                        {fr: 'Le Réveillon de Noël', ru: 'Рождественский сочельник', description: '24 декабря'},
                                        {fr: 'La Galette des Rois', ru: 'Пирог королей', description: 'Январская традиция'},
                                        {fr: 'Le poisson d\'avril', ru: 'Первое апреля', description: 'День шуток'}
                                    ].map(tradition => `
                                        <div class="vocabulary-item">
                                            <div class="french-word">${tradition.fr}</div>
                                            <div class="translation">${tradition.ru}</div>
                                            <div class="transcription">${tradition.description}</div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Особенности французского общения</h3>

                                <div class="dialogue">
                                    <p><strong>Типичный французский диалог:</strong></p>
                                    <p>- Bonjour Madame, comment allez-vous aujourd'hui?</p>
                                    <p>- Très bien, merci. Et vous?</p>
                                    <p>- Pas mal, je vous remercie. Belle journée, n'est-ce pas?</p>
                                    <p>- Oh oui, magnifique! Au revoir et bonne journée!</p>
                                </div>

                                <div class="practice-exercise">
                                    <p><strong>Культурные заметки:</strong></p>
                                    <ul>
                                        <li>Обязательно говорите "Bonjour" при входе в магазин</li>
                                        <li>Используйте "vous" с незнакомыми людьми</li>
                                        <li>Цените искусство ведения беседы за едой</li>
                                        <li>Уважайте личное пространство</li>
                                    </ul>
                                </div>
                            </div>

                            <div class="lesson-test">
                                <h3>📝 Тест урока</h3>

                                <div class="test-question">
                                    <p><strong>1. Что означает "la laïcité" во французской культуре?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(5, 0, 0)">Гастрономическое искусство</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 0, 1)">Светскость, отделение церкви от государства</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 0, 2)">Равенство всех граждан</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 0, 3)">Искусство жить</div>
                                    </div>
                                    <div id="test-result-5-0"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>2. Когда празднуется День взятия Бастилии?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(5, 1, 0)">1 января</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 1, 1)">14 июля</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 1, 2)">25 декабря</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 1, 3)">21 июня</div>
                                    </div>
                                    <div id="test-result-5-1"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>3. Что такое "savoir-vivre"?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(5, 2, 0)">Знание иностранных языков</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 2, 1)">Знание правил хорошего тона</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 2, 2)">Умение готовить</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 2, 3)">Любовь к искусству</div>
                                    </div>
                                    <div id="test-result-5-2"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>4. Какое обращение уместно с незнакомым человеком во Франции?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(5, 3, 0)">Tu</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 3, 1)">Vous</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 3, 2)">Salut</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 3, 3)">Coucou</div>
                                    </div>
                                    <div id="test-result-5-3"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>5. Что такое "terroir" во французской культуре?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(5, 4, 0)">Национальный танец</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 4, 1)">Тип архитектуры</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 4, 2)">Уникальность местных продуктов</div>
                                        <div class="test-option" onclick="checkLessonTest(5, 4, 3)">Музыкальный стиль</div>
                                    </div>
                                    <div id="test-result-5-4"></div>
                                </div>

                                <div id="lesson-test-summary-5"></div>
                            </div>
                        `,
                        tests: [
                            { question: 0, correct: 1 },  // Светскость
                            { question: 1, correct: 1 },  // 14 июля
                            { question: 2, correct: 1 },  // Знание правил хорошего тона
                            { question: 3, correct: 1 },  // Vous
                            { question: 4, correct: 2 }   // Уникальность местных продуктов
                        ]
                    },

                    // Урок 7: Чтение и понимание текстов
                    6: {
                        title: "Чтение и понимание текстов",
                        content: `
                            <div class="lesson-section">
                                <h3>Стратегии чтения на французском</h3>
                                <p>Эффективные методы работы с различными типами текстов для улучшения понимания.</p>

                                <div class="theory-block">
                                    <h4>Три основных стратегии чтения:</h4>
                                    <ul>
                                        <li><strong>Skimming</strong> - беглое чтение для общего понимания</li>
                                        <li><strong>Scanning</strong> - поисковое чтение для нахождения конкретной информации</li>
                                        <li><strong>Detailed reading</strong> - детальное чтение для полного понимания</li>
                                    </ul>
                                </div>

                                <div class="grammar-rule">
                                    <p><strong>Типы текстов и подходы к ним:</strong></p>
                                    <ul>
                                        <li><strong>Статьи</strong> - читать заголовок, введение, заключение</li>
                                        <li><strong>Письма</strong> - обращать внимание на форму обращения и подпись</li>
                                        <li><strong>Инструкции</strong> - искать глаголы в повелительном наклонении</li>
                                        <li><strong>Рассказы</strong> - следить за последовательностью событий</li>
                                    </ul>
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Работа с незнакомой лексикой</h3>

                                <div class="vocabulary-list">
                                    ${[
                                        {fr: 'Déduire du contexte', ru: 'Выводить из контекста', example: 'По окружающим словам'},
                                        {fr: 'Rechercher les mots apparentés', ru: 'Искать родственные слова', example: 'International -> national'},
                                        {fr: 'Identifier les préfixes/suffixes', ru: 'Определять приставки/суффиксы', example: 'défaire, refaire'},
                                        {fr: 'Utiliser les cognats', ru: 'Использовать слова-когнаты', example: 'information, restaurant'}
                                    ].map(strategy => `
                                        <div class="vocabulary-item">
                                            <div class="french-word">${strategy.fr}</div>
                                            <div class="translation">${strategy.ru}</div>
                                            <div class="transcription">${strategy.example}</div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Практика чтения</h3>

                                <div class="practice-exercise">
                                    <p><strong>Текст для чтения:</strong></p>
                                    <div class="theory-block">
                                        <p>«La France, officiellement République française, est un pays situé en Europe occidentale, 
                                        qui comprend plusieurs territoires d'outre-mer. Elle s'étend de la Méditerranée à la Manche 
                                        et à la mer du Nord, et du Rhin à l'océan Atlantique. Paris est sa capitale, la langue officielle 
                                        est le français et sa monnaie est l'euro. La France est réputée pour sa riche histoire, sa culture, 
                                        sa gastronomie et ses paysages variés.»</p>
                                    </div>
                                    
                                    <p><strong>Вопросы на понимание:</strong></p>
                                    <div class="exercise-item">
                                        <p>1. Où se situe la France?</p>
                                    </div>
                                    <div class="exercise-item">
                                        <p>2. Quelle est sa capitale?</p>
                                    </div>
                                    <div class="exercise-item">
                                        <p>3. Quelle est sa monnaie?</p>
                                    </div>
                                    <div class="exercise-item">
                                        <p>4. Pourquoi la France est-elle réputée?</p>
                                    </div>
                                </div>
                            </div>

                            <div class="lesson-test">
                                <h3>📝 Тест урока</h3>

                                <div class="test-question">
                                    <p><strong>1. Какая стратегия чтения используется для общего понимания текста?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(6, 0, 0)">Scanning</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 0, 1)">Skimming</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 0, 2)">Detailed reading</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 0, 3)">Traduction</div>
                                    </div>
                                    <div id="test-result-6-0"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>2. Что означает "déduire du contexte"?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(6, 1, 0)">Использовать словарь</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 1, 1)">Выводить значение из контекста</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 1, 2)">Переводить каждое слово</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 1, 3)">Пропускать незнакомые слова</div>
                                    </div>
                                    <div id="test-result-6-1"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>3. Какой вопрос НЕ относится к тексту о Франции?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(6, 2, 0)">Où se situe la France?</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 2, 1)">Quelle est sa capitale?</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 2, 2)">Quel est son président?</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 2, 3)">Quelle est sa monnaie?</div>
                                    </div>
                                    <div id="test-result-6-2"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>4. Что такое "cognats" в изучении языка?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(6, 3, 0)">Сложные грамматические правила</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 3, 1)">Слова, похожие в разных языках</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 3, 2)">Новые слова в языке</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 3, 3)">Диалектные выражения</div>
                                    </div>
                                    <div id="test-result-6-3"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>5. Какая стратегия подходит для поиска конкретной информации?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(6, 4, 0)">Skimming</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 4, 1)">Scanning</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 4, 2)">Detailed reading</div>
                                        <div class="test-option" onclick="checkLessonTest(6, 4, 3)">Rereading</div>
                                    </div>
                                    <div id="test-result-6-4"></div>
                                </div>

                                <div id="lesson-test-summary-6"></div>
                            </div>
                        `,
                        tests: [
                            { question: 0, correct: 1 },  // Skimming
                            { question: 1, correct: 1 },  // Выводить значение из контекста
                            { question: 2, correct: 2 },  // Quel est son président
                            { question: 3, correct: 1 },  // Слова, похожие в разных языках
                            { question: 4, correct: 1 }   // Scanning
                        ]
                    },

                    // Урок 8: Аудирование и понимание речи
                    7: {
                        title: "Аудирование и понимание речи",
                        content: `
                            <div class="lesson-section">
                                <h3>Стратегии понимания французской речи</h3>
                                <p>Методы и техники для улучшения восприятия французского языка на слух.</p>

                                <div class="theory-block">
                                    <h4>Уровни понимания аудирования:</h4>
                                    <ul>
                                        <li><strong>Compréhension globale</strong> - общее понимание темы</li>
                                        <li><strong>Compréhension détaillée</strong> - понимание деталей</li>
                                        <li><strong>Compréhension inférentielle</strong> - понимание скрытого смысла</li>
                                    </ul>
                                </div>

                                <div class="grammar-rule">
                                    <p><strong>Типы аудиоматериалов:</strong></p>
                                    <ul>
                                        <li><strong>Dialogues</strong> - обращать внимание на реплики собеседников</li>
                                        <li><strong>Annonces</strong> - слушать ключевые слова (heure, gare, direction)</li>
                                        <li><strong>Interviews</strong> - следить за вопросами и ответами</li>
                                        <li><strong>Présentations</strong> - обращать внимание на структуру речи</li>
                                    </ul>
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Работа с особенностями французского произношения</h3>

                                <div class="vocabulary-list">
                                    ${[
                                        {fr: 'La liaison', ru: 'Связывание', example: 'vous_avez'},
                                        {fr: 'L\'enchaînement', ru: 'Сцепление', example: 'elle_aime'},
                                        {fr: 'L\'élision', ru: 'Элизия', example: 'l\'ami'},
                                        {fr: 'L\'accent tonique', ru: 'Ударение', example: 'Последний слог'}
                                    ].map(pronunciation => `
                                        <div class="vocabulary-item">
                                            <div class="french-word">${pronunciation.fr}</div>
                                            <div class="translation">${pronunciation.ru}</div>
                                            <div class="transcription">${pronunciation.example}</div>
                                        </div>
                                    `).join('')}
                                </div>

                                <div class="pronunciation-guide">
                                    <p><strong>Советы по аудированию:</strong></p>
                                    <ul>
                                        <li>Слушайте без текста сначала</li>
                                        <li>Обращайте внимание на интонацию</li>
                                        <li>Определяйте тип речи (формальный/неформальный)</li>
                                        <li>Отмечайте ключевые слова</li>
                                    </ul>
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Практика аудирования</h3>

                                <div class="practice-exercise">
                                    <p><strong>Упражнения:</strong></p>
                                    <div class="exercise-item">
                                        <p>1. Прослушайте диалог в аэропорту и ответьте на вопросы:</p>
                                        <button class="btn" onclick="playDialogue()">🔊 Слушать диалог</button>
                                        <p>Вопросы: Quelle est la destination? À quelle heure est le vol?</p>
                                    </div>
                                    <div class="exercise-item">
                                        <p>2. Заполните пропуски в тексте после прослушивания:</p>
                                        <p>«Bonjour, je m'appelle ______. J'habite à ______ depuis ______ ans. Je travaille comme ______.»</p>
                                    </div>
                                </div>
                            </div>

                            <div class="lesson-test">
                                <h3>📝 Тест урока</h3>

                                <div class="test-question">
                                    <p><strong>1. Что такое "la liaison" во французском языке?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(7, 0, 0)">Ударение в словах</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 0, 1)">Связывание конечной согласной с начальной гласной</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 0, 2)">Быстрая речь</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 0, 3)">Региональный акцент</div>
                                    </div>
                                    <div id="test-result-7-0"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>2. Какой уровень понимания предполагает улавливание основной темы?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(7, 1, 0)">Compréhension détaillée</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 1, 1)">Compréhension globale</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 1, 2)">Compréhension inférentielle</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 1, 3)">Compréhension littérale</div>
                                    </div>
                                    <div id="test-result-7-1"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>3. Какие ключевые слова важно услышать в объявлении на вокзале?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(7, 2, 0)">heure, gare, direction</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 2, 1)">ami, famille, maison</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 2, 2)">nourriture, restaurant, menu</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 2, 3)">travail, bureau, réunion</div>
                                    </div>
                                    <div id="test-result-7-2"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>4. Что рекомендуется делать при первом прослушивании?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(7, 3, 0)">Слушать с текстом</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 3, 1)">Слушать без текста</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 3, 2)">Останавливать после каждого слова</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 3, 3)">Сразу переводить</div>
                                    </div>
                                    <div id="test-result-7-3"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>5. Какое явление демонстрирует пример "l'ami"?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(7, 4, 0)">Liaison</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 4, 1)">Enchaînement</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 4, 2)">Élision</div>
                                        <div class="test-option" onclick="checkLessonTest(7, 4, 3)">Accent tonique</div>
                                    </div>
                                    <div id="test-result-7-4"></div>
                                </div>

                                <div id="lesson-test-summary-7"></div>
                            </div>
                        `,
                        tests: [
                            { question: 0, correct: 1 },  // Связывание
                            { question: 1, correct: 1 },  // Compréhension globale
                            { question: 2, correct: 0 },  // heure, gare, direction
                            { question: 3, correct: 1 },  // Слушать без текста
                            { question: 4, correct: 2 }   // Élision
                        ]
                    },

                    // Урок 9: Письменные навыки
                    8: {
                        title: "Письменные навыки",
                        content: `
                            <div class="lesson-section">
                                <h3>Развитие письменной речи на французском</h3>
                                <p>Освоение различных типов письменных текстов и их структурных особенностей.</p>

                                <div class="theory-block">
                                    <h4>Типы письменных работ:</h4>
                                    <ul>
                                        <li><strong>Lettre formelle</strong> - официальное письмо</li>
                                        <li><strong>Lettre informelle</strong> - неофициальное письмо</li>
                                        <li><strong>Résumé</strong> - краткое изложение</li>
                                        <li><strong>Compte-rendu</strong> - отчет</li>
                                        <li><strong>Essai</strong> - эссе, сочинение</li>
                                    </ul>
                                </div>

                                <div class="grammar-rule">
                                    <p><strong>Структура эссе:</strong></p>
                                    <ol>
                                        <li><strong>Introduction</strong> - представление темы и тезиса</li>
                                        <li><strong>Développement</strong> - аргументы и примеры</li>
                                        <li><strong>Conclusion</strong> - выводы и заключение</li>
                                    </ol>
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Стилистические особенности</h3>

                                <div class="vocabulary-list">
                                    ${[
                                        {fr: 'En revanche', ru: 'С другой стороны', usage: 'Для контраста'},
                                        {fr: 'Tout d\'abord', ru: 'Прежде всего', usage: 'Для перечисления'},
                                        {fr: 'De plus', ru: 'Кроме того', usage: 'Добавление аргументов'},
                                        {fr: 'En conclusion', ru: 'В заключение', usage: 'Для вывода'},
                                        {fr: 'Par conséquent', ru: 'Следовательно', usage: 'Логическое следствие'}
                                    ].map(connector => `
                                        <div class="vocabulary-item">
                                            <div class="french-word">${connector.fr}</div>
                                            <div class="translation">${connector.ru}</div>
                                            <div class="transcription">${connector.usage}</div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>

                            <div class="lesson-section">
                                <h3>Практика письма</h3>

                                <div class="practice-exercise">
                                    <p><strong>Задания для отработки навыков:</strong></p>
                                    <div class="exercise-item">
                                        <p><strong>1. Напишите письмо другу (120-150 слов):</strong></p>
                                        <ul>
                                            <li>Расскажите о своих последних новостях</li>
                                            <li>Опишите планы на ближайшее будущее</li>
                                            <li>Задайте вопросы о жизни друга</li>
                                        </ul>
                                    </div>
                                    <div class="exercise-item">
                                        <p><strong>2. Напишите небольшое эссе на тему: "Les avantages d'apprendre une langue étrangère"</strong></p>
                                        <p>Структура:</p>
                                        <ul>
                                            <li>Introduction: представьте тему</li>
                                            <li>2-3 аргумента с примерами</li>
                                            <li>Conclusion: резюмируйте основные идеи</li>
                                        </ul>
                                    </div>
                                    <div class="exercise-item">
                                        <p><strong>3. Составьте официальное письмо-запрос информации о продукции компании</strong></p>
                                    </div>
                                </div>
                            </div>

                            <div class="lesson-test">
                                <h3>📝 Тест урока</h3>

                                <div class="test-question">
                                    <p><strong>1. Какая связка используется для добавления аргументов?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(8, 0, 0)">En revanche</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 0, 1)">De plus</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 0, 2)">En conclusion</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 0, 3)">Par conséquent</div>
                                    </div>
                                    <div id="test-result-8-0"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>2. Какой раздел эссе представляет тему и тезис?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(8, 1, 0)">Développement</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 1, 1)">Introduction</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 1, 2)">Conclusion</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 1, 3)">Annexe</div>
                                    </div>
                                    <div id="test-result-8-1"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>3. Какое выражение подходит для начала перечисления аргументов?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(8, 2, 0)">En revanche</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 2, 1)">Tout d'abord</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 2, 2)">Par conséquent</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 2, 3)">En conclusion</div>
                                    </div>
                                    <div id="test-result-8-2"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>4. Какой тип текста наиболее подходит для официального запроса информации?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(8, 3, 0)">Lettre informelle</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 3, 1)">Lettre formelle</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 3, 2)">Essai</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 3, 3)">Résumé</div>
                                    </div>
                                    <div id="test-result-8-3"></div>
                                </div>

                                <div class="test-question">
                                    <p><strong>5. Что означает "Par conséquent"?</strong></p>
                                    <div class="test-options">
                                        <div class="test-option" onclick="checkLessonTest(8, 4, 0)">С другой стороны</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 4, 1)">Следовательно</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 4, 2)">Кроме того</div>
                                        <div class="test-option" onclick="checkLessonTest(8, 4, 3)">В заключение</div>
                                    </div>
                                    <div id="test-result-8-4"></div>
                                </div>

                                <div id="lesson-test-summary-8"></div>
                            </div>
                        `,
                        tests: [
                            { question: 0, correct: 1 },  // De plus
                            { question: 1, correct: 1 },  // Introduction
                            { question: 2, correct: 1 },  // Tout d'abord
                            { question: 3, correct: 1 },  // Lettre formelle
                            { question: 4, correct: 1 }   // Следовательно
                        ]
                    },
                    // Итоговый тест B1-B2
                    9: {
                        isTest: true,
                        title: "Итоговый тест курса",
                        questions: [
                            {
                                question: "Выберите правильную форму: 'Si j'(avoir) _______ le temps, je (visiter) _______ mes amis.'",
                                options: ["avais, visiterais", "ai, visiterai", "aurai, visiterai", "avais, visite"],
                                correct: 0
                            },
                            {
                                question: "Какое время используется для описания привычных действий в прошлом?",
                                options: ["Passé Composé", "Imparfait", "Futur Simple", "Conditionnel"],
                                correct: 1
                            },
                            {
                                question: "Как сказать 'Я бы хотел' вежливо?",
                                options: ["Je veux", "Je voudrais", "J'ai voulu", "Je voulais"],
                                correct: 1
                            },
                            {
                                question: "Какое наклонение используется после 'bien que'?",
                                options: ["Indicatif", "Conditionnel", "Subjonctif", "Impératif"],
                                correct: 2
                            },
                            {
                                question: "Выберите правильный перевод: 'Veuillez agréer mes salutations distinguées'",
                                options: ["С наилучшими пожеланиями", "С уважением", "До скорой встречи", "Всего доброго"],
                                correct: 1
                            },
                            {
                                question: "Какое относительное местоимение используется для подлежащего?",
                                options: ["que", "qui", "dont", "où"],
                                correct: 1
                            },
                            {
                                question: "Что означает 'la laïcité' во французской культуре?",
                                options: ["Гастрономическое искусство", "Светскость, отделение церкви от государства", "Равенство всех граждан", "Искусство жить"],
                                correct: 1
                            },
                            {
                                question: "Какая стратегия чтения используется для поиска конкретной информации?",
                                options: ["Skimming", "Scanning", "Detailed reading", "Rereading"],
                                correct: 1
                            },
                            {
                                question: "Что такое 'la liaison' во французском произношении?",
                                options: ["Ударение в словах", "Связывание конечной согласной с начальной гласной", "Быстрая речь", "Региональный акцент"],
                                correct: 1
                            },
                            {
                                question: "Какая связка используется для добавления аргументов в эссе?",
                                options: ["En revanche", "De plus", "En conclusion", "Par conséquent"],
                                correct: 1
                            },
                            {
                                question: "Выберите правильное предложение с Conditionnel:",
                                options: ["Je voudrais un café", "Je veux un café", "J'ai voulu un café", "Je voulais un café"],
                                correct: 0
                            },
                            {
                                question: "Какое время подходит: 'Quand j'(être) _______ enfant, je (jouer) _______ au parc tous les jours.'",
                                options: ["suis, ai joué", "étais, jouais", "serai, jouerai", "sois, joue"],
                                correct: 1
                            },
                            {
                                question: "Что означает 'Je reste à votre disposition' в деловой переписке?",
                                options: ["Я жду вашего ответа", "Остаюсь в вашем распоряжении", "Благодарю за внимание", "С наилучшими пожеланиями"],
                                correct: 1
                            },
                            {
                                question: "Какое выражение используется для приложения к письму?",
                                options: ["Je reste à votre disposition", "Veuillez trouver ci-joint", "Suite à notre entretien", "Cordialement"],
                                correct: 1
                            },
                            {
                                question: "Выберите правильный вариант с Futur Proche: 'Demain, nous (partir) _______ à la montagne.'",
                                options: ["partons", "partirons", "allons partir", "sommes partis"],
                                correct: 2
                            }
                        ]
                    }
                }
            }