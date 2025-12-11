if (courses.advanced) {
    courses.advanced.lessonData = {
        0: {
            title: "Субъюнктив и его оттенки",
            content: `
                <div class="lesson-section">
                    <h3>Les nuances du subjonctif: du doute à l'éventualité</h3>
                    <p>Продвинутое использование сослагательного наклонения в различных регистрах речи.</p>
                    
                    <div class="pronunciation-guide">
                        <p><strong>🎯 Цель урока:</strong> Овладеть тонкими различиями между Subjonctif présent, passé, imparfait и plus-que-parfait, понимать их прагматическое значение в контексте.</p>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>📚 Грамматические нюансы</h3>
                    
                    <div class="grammar-rule">
                        <h4>1. Subjonctif imparfait: литературный и формальный регистр</h4>
                        <div class="example">
                            <p><strong>Примеры контраста:</strong></p>
                            <ul>
                                <li><em>Bien qu'il <strong>soit</strong> tard... (разговорный)</em></li>
                                <li><em>Bien qu'il <strong>fût</strong> tard... (литературный)</em></li>
                            </ul>
                        </div>
                        
                        <div class="conjugation-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Глагол</th>
                                        <th>Subjonctif présent</th>
                                        <th>Subjonctif imparfait</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>être</td>
                                        <td>que je sois</td>
                                        <td>que je fusse</td>
                                    </tr>
                                    <tr>
                                        <td>avoir</td>
                                        <td>que j'aie</td>
                                        <td>que j'eusse</td>
                                    </tr>
                                    <tr>
                                        <td>faire</td>
                                        <td>que je fasse</td>
                                        <td>que je fisse</td>
                                    </tr>
                                    <tr>
                                        <td>pouvoir</td>
                                        <td>que je puisse</td>
                                        <td>que je pusse</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="grammar-rule">
                        <h4>2. Необязательный субъюнктив после "penser", "croire", "espérer"</h4>
                        <div class="example">
                            <p><strong>Сравнение значений:</strong></p>
                            <ul>
                                <li><em>Je ne pense pas qu'il <strong>vienne</strong>. (субъективное мнение)</em></li>
                                <li><em>Je ne pense pas qu'il <strong>viendra</strong>. (объективная информация)</em></li>
                            </ul>
                            <p><em>Разница в оттенке: Subjonctif выражает личное отношение, Indicatif - нейтральную констатацию.</em></p>
                        </div>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>📖 Лексическая точность</h3>
                    
                    <div class="vocabulary-list">
                        ${[
                            {fr: 'La probabilité', ru: 'Вероятность', nuance: 'Нейтральная оценка шансов'},
                            {fr: 'L\'éventualité', ru: 'Возможность', nuance: 'Гипотетическая ситуация'},
                            {fr: 'L\'éventualité plausible', ru: 'Правдоподобная возможность', nuance: 'С оттенком вероятности'},
                            {fr: 'La simple hypothèse', ru: 'Чистая гипотеза', nuance: 'Без оценки вероятности'},
                            {fr: 'Le scénario envisageable', ru: 'Допустимый сценарий', nuance: 'В рамках анализа'}
                        ].map(item => `
                            <div class="vocabulary-item">
                                <div class="french-word">${item.fr}</div>
                                <div class="translation">${item.ru}</div>
                                <div class="transcription">${item.nuance}</div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="grammar-rule">
                        <h4>Глаголы восприятия с разными конструкциями</h4>
                        <div class="vocabulary-list">
                            ${[
                                {fr: 'Il semble que + subj.', ru: 'Кажется, что...', usage: 'Субъективное впечатление'},
                                {fr: 'Il paraît que + ind.', ru: 'Говорят, что...', usage: 'Объективная информация'},
                                {fr: 'Il s\'avère que + ind.', ru: 'Оказывается, что...', usage: 'Установленный факт'},
                                {fr: 'Il se pourrait que + subj.', ru: 'Может быть, что...', usage: 'Гипотеза'}
                            ].map(verb => `
                                <div class="vocabulary-item">
                                    <div class="french-word">${verb.fr}</div>
                                    <div class="translation">${verb.ru}</div>
                                    <div class="transcription">${verb.usage}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎭 Прагматика и дискурс</h3>
                    
                    <div class="theory-block">
                        <h4>Дискурсивные функции Subjonctif в разных жанрах</h4>
                        
                        <div class="example">
                            <p><strong>Академическая статья:</strong></p>
                            <p><em>«Il convient que ces résultats <strong>soient</strong> interprétés avec prudence.»</em></p>
                            <p>Subjonctif выражает научную осторожность и условность выводов.</p>
                        </div>

                        <div class="example">
                            <p><strong>Юридический документ:</strong></p>
                            <p><em>«Les parties conviennent que le contrat <strong>entre</strong> en vigueur dès signature.»</em></p>
                            <p>Subjonctif создает юридическую фикцию, общую волю сторон.</p>
                        </div>

                        <div class="example">
                            <p><strong>Литературное повествование:</strong></p>
                            <p><em>«Il fallait qu'elle <strong>partît</strong> avant l'aube.»</em></p>
                            <p>Subjonctif imparfait создает атмосферу нарративной условности.</p>
                        </div>
                    </div>

                    <div class="practice-exercise">
                        <h4>🎯 Аналитическое задание</h4>
                        <p><strong>Проанализируйте следующий отрывок из научной статьи:</strong></p>
                        <div class="theory-block">
                            <p>«Bien que les données <strong>soient</strong> encore partielles, il est probable que le phénomène <strong>ait</strong> une portée plus large qu'on ne le pensait initialement. Quoi qu'il en <strong>soit</strong>, il importe que de nouvelles recherches <strong>soient</strong> entreprises.»</p>
                        </div>
                        <p><strong>Вопросы для анализа:</strong></p>
                        <ol>
                            <li>Какие функции выполняет Subjonctif в каждом случае?</li>
                            <li>Как бы изменился смысл, если бы использовался Indicatif?</li>
                            <li>Какое прагматическое значение имеет «Quoi qu'il en soit» в этом контексте?</li>
                        </ol>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Мини-тест</h3>

                    <div class="test-question">
                        <p><strong>1. В каком предложении Subjonctif imparfait уместнее всего?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(0, 0, 0)">Dans un email professionnel</div>
                            <div class="test-option" onclick="checkLessonTest(0, 0, 1)">В литературном произведении XIX века</div>
                            <div class="test-option" onclick="checkLessonTest(0, 0, 2)">В научном докладе на конференции</div>
                            <div class="test-option" onclick="checkLessonTest(0, 0, 3)">В разговорной речи с друзьями</div>
                        </div>
                        <div id="test-result-0-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Выберите правильную конструкцию: "Il est peu probable que cette théorie _____ vérifiée expérimentalement."</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(0, 1, 0)">soit</div>
                            <div class="test-option" onclick="checkLessonTest(0, 1, 1)">sera</div>
                            <div class="test-option" onclick="checkLessonTest(0, 1, 2)">est</div>
                            <div class="test-option" onclick="checkLessonTest(0, 1, 3)">fut</div>
                        </div>
                        <div id="test-result-0-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Какая пара демонстрирует разницу между субъективным и объективным высказыванием?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(0, 2, 0)">"Je doute qu'il vienne" / "Je sais qu'il viendra"</div>
                            <div class="test-option" onclick="checkLessonTest(0, 2, 1)">"Il faut qu'il vienne" / "Il doit venir"</div>
                            <div class="test-option" onclick="checkLessonTest(0, 2, 2)">"Je veux qu'il vienne" / "Il veut venir"</div>
                            <div class="test-option" onclick="checkLessonTest(0, 2, 3)">"Il semble qu'il vienne" / "Il paraît qu'il viendra"</div>
                        </div>
                        <div id="test-result-0-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Какое значение имеет Subjonctif в юридическом документе: "Les parties conviennent que..."?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(0, 3, 0)">Выражение сомнения</div>
                            <div class="test-option" onclick="checkLessonTest(0, 3, 1)">Создание юридической фикции</div>
                            <div class="test-option" onclick="checkLessonTest(0, 3, 2)">Указание на будущее время</div>
                            <div class="test-option" onclick="checkLessonTest(0, 3, 3)">Просьба или пожелание</div>
                        </div>
                        <div id="test-result-0-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Выберите синоним к "éventualité" с наиболее близким значением:</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(0, 4, 0)">certitude</div>
                            <div class="test-option" onclick="checkLessonTest(0, 4, 1)">hypothèse plausible</div>
                            <div class="test-option" onclick="checkLessonTest(0, 4, 2)">réalité avérée</div>
                            <div class="test-option" onclick="checkLessonTest(0, 4, 3)">impossibilité</div>
                        </div>
                        <div id="test-result-0-4"></div>
                    </div>

                    <div id="lesson-test-summary-0"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // Литературное произведение
                { question: 1, correct: 0 },  // soit
                { question: 2, correct: 3 },  // "Il semble qu'il vienne" / "Il paraît qu'il viendra"
                { question: 3, correct: 1 },  // Юридическая фикция
                { question: 4, correct: 1 }   // hypothèse plausible
            ]
        },

        // Урок 2: Синтаксическая сложность и ритм фразы
        1: {
            title: "Синтаксическая сложность и ритм фразы",
            content: `
                <div class="lesson-section">
                    <h3>L'art de la période: structure et rythme de la phrase française</h3>
                    <p>Освоение сложных синтаксических конструкций, характерных для письменного французского языка высокого регистра.</p>
                    
                    <div class="pronunciation-guide">
                        <p><strong>🎯 Цель урока:</strong> Научиться строить периоды (длинные сложные предложения), контролировать ритм фразы и использовать синтаксические фигуры для экспрессивности.</p>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>📚Синтаксические конструкции</h3>
                    
                    <div class="grammar-rule">
                        <h4>1. Период (la période): структура и организация</h4>
                        <div class="example">
                            <p><strong>Классическая структура периода:</strong></p>
                            <p>Protase (условие/предпосылка) + Mésode (развитие) + Apodose (следствие/вывод)</p>
                            <p><em>«Si l'on considère les données disponibles, ce qui, à première vue, pourrait sembler paradoxal, il apparaît néanmoins que...»</em></p>
                        </div>
                        
                        <div class="theory-block">
                            <p><strong>Типы периодов:</strong></p>
                            <ul>
                                <li><strong>Période ascendante:</strong> от простого к сложному</li>
                                <li><strong>Période descendante:</strong> от сложного к простому</li>
                                <li><strong>Période circulaire:</strong> возвращение к начальной идее</li>
                                <li><strong>Période brisée:</strong> с инверсией или разрывом</li>
                            </ul>
                        </div>
                    </div>

                    <div class="grammar-rule">
                        <h4>2. Инверсия сложного подлежащего</h4>
                        <div class="example">
                            <p><strong>Примеры стилистической инверсии:</strong></p>
                            <ul>
                                <li><em>Normale: La possibilité d'une telle issue semble improbable.</em></li>
                                <li><em>Inversée: Semblait improbable la possibilité d'une telle issue.</em></li>
                            </ul>
                            <p><em>Инверсия создает эффект suspens (напряженного ожидания) и подчеркивает важность подлежащего.</em></p>
                        </div>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>📖 Ритмические паттерны</h3>
                    
                    <div class="vocabulary-list">
                        ${[
                            {fr: 'La cadence majeure', ru: 'Нисходящий ритм', example: 'Завершение на ударном слоге'},
                            {fr: 'La cadence mineure', ru: 'Восходящий ритм', example: 'Завершение на безударном слоге'},
                            {fr: 'Le rythme binaire', ru: 'Бинарный ритм', example: 'Парные конструкции'},
                            {fr: 'Le rythme ternaire', ru: 'Тернарный ритм', example: 'Три элемента в ряду'},
                            {fr: 'La chute', ru: 'Кульминация/завершение', example: 'Сильная позиция конца фразы'}
                        ].map(item => `
                            <div class="vocabulary-item">
                                <div class="french-word">${item.fr}</div>
                                <div class="translation">${item.ru}</div>
                                <div class="transcription">${item.example}</div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="grammar-rule">
                        <h4>Синтаксические параллелизмы</h4>
                        <div class="example">
                            <p><strong>Пример из Шатобриана:</strong></p>
                            <p><em>«Les forêts précèdent les peuples, les déserts les suivent.»</em></p>
                            <p>Структура: A précède B, C suit D → создает эффект симметрии и предопределенности.</p>
                        </div>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎭 Практика построения периодов</h3>
                    
                    <div class="practice-exercise">
                        <h4>🎯 Упражнение на трансформацию</h4>
                        <p><strong>Преобразуйте простые предложения в период:</strong></p>
                        
                        <div class="exercise-item">
                            <p><strong>Исходное:</strong> «Les résultats sont contradictoires. Plusieurs интерпретации возможны. Нужен дополнительный анализ.»</p>
                            <p><strong>Задача:</strong> Объедините в один период с подчинительной структурой.</p>
                        </div>

                        <div class="exercise-item">
                            <p><strong>Образец преобразования:</strong></p>
                            <div class="theory-block">
                                <p>«Si l'on considère la contradiction apparente des résultats, contradiction qui, à vrai dire, n'est que superficielle, il convient d'examiner les diverses interprétations possibles avant de procéder, le cas échéant, à une analyse plus approfondie.»</p>
                            </div>
                        </div>
                    </div>

                    <div class="practice-exercise">
                        <h4>🎯 Анализ ритма</h4>
                        <p><strong>Проанализируйте ритмическую структуру:</strong></p>
                        <div class="theory-block">
                            <p>«Tout avait changé, ou plutôt, rien n'avait changé, sinon cette lumière, cette lumière étrange qui dorait les vieilles pierres et transformait le familier en inconnu.»</p>
                        </div>
                        <p><strong>Вопросы:</strong></p>
                        <ol>
                            <li>Определите тип периода</li>
                            <li>Найдите ритмические паттерны (бинарные/тернарные структуры)</li>
                            <li>Проанализируйте эффект повтора «cette lumière»</li>
                        </ol>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Мини-тест</h3>

                    <div class="test-question">
                        <p><strong>1. Какая структура характерна для "période circulaire"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(1, 0, 0)">От простого к сложному</div>
                            <div class="test-option" onclick="checkLessonTest(1, 0, 1)">Возвращение к начальной идее</div>
                            <div class="test-option" onclick="checkLessonTest(1, 0, 2)">С инверсией в середине</div>
                            <div class="test-option" onclick="checkLessonTest(1, 0, 3)">Только в поэзии</div>
                        </div>
                        <div id="test-result-1-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Какой эффект создает инверсия сложного подлежащего?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(1, 1, 0)">Упрощает понимание</div>
                            <div class="test-option" onclick="checkLessonTest(1, 1, 1)">Создает эффект suspens</div>
                            <div class="test-option" onclick="checkLessonTest(1, 1, 2)">Делает речь более разговорной</div>
                            <div class="test-option" onclick="checkLessonTest(1, 1, 3)">Укорачивает предложение</div>
                        </div>
                        <div id="test-result-1-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Что такое "rythme ternaire" во французской фразе?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(1, 2, 0)">Три ударных слога подряд</div>
                            <div class="test-option" onclick="checkLessonTest(1, 2, 1)">Три элемента в синтаксическом ряду</div>
                            <div class="test-option" onclick="checkLessonTest(1, 2, 2)">Три предложения в абзаце</div>
                            <div class="test-option" onclick="checkLessonTest(1, 2, 3)">Три согласных в начале слова</div>
                        </div>
                        <div id="test-result-1-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Какая конструкция является примером синтаксического параллелизма?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(1, 3, 0)">"Il vient, il voit, il vainc"</div>
                            <div class="test-option" onclick="checkLessonTest(1, 3, 1)">"Le chat dort sur le canapé"</div>
                            <div class="test-option" onclick="checkLessonTest(1, 3, 2)">"Je pense donc je suis"</div>
                            <div class="test-option" onclick="checkLessonTest(1, 3, 3)">"C'est incroyable!"</div>
                        </div>
                        <div id="test-result-1-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Что означает "la chute" в ритмическом анализе фразы?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(1, 4, 0)">Начало предложения</div>
                            <div class="test-option" onclick="checkLessonTest(1, 4, 1)">Кульминация/завершение фразы</div>
                            <div class="test-option" onclick="checkLessonTest(1, 4, 2)">Середина периода</div>
                            <div class="test-option" onclick="checkLessonTest(1, 4, 3)">Пауза между предложениями</div>
                        </div>
                        <div id="test-result-1-4"></div>
                    </div>

                    <div id="lesson-test-summary-1"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // Возвращение к начальной идее
                { question: 1, correct: 1 },  // Создает эффект suspens
                { question: 2, correct: 1 },  // Три элемента в синтаксическом ряду
                { question: 3, correct: 0 },  // "Il vient, il voit, il vainc"
                { question: 4, correct: 1 }   // Кульминация/завершение фразы
            ]
        },

        // Урок 3: Лексическая точность: синонимические ряды
        2: {
            title: "Лексическая точность: синонимические ряды",
            content: `
                <div class="lesson-section">
                    <h3>La précision lexicale: nuances et connotations</h3>
                    <p>Искусство выбора точного слова из синонимического ряда в зависимости от контекста, регистра и прагматических целей.</p>
                    
                    <div class="pronunciation-guide">
                        <p><strong>🎯 Цель урока:</strong> Развить способность различать тонкие оттенки значения между синонимами и использовать их с максимальной точностью в разных речевых ситуациях.</p>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>📚 Теоретические основы синонимии</h3>
                    
                    <div class="grammar-rule">
                        <h4>1. Типы синонимических отношений</h4>
                        <div class="theory-block">
                            <p><strong>Классификация по степени синонимичности:</strong></p>
                            <ul>
                                <li><strong>Synonymes absolus:</strong> крайне редки (ex: bicyclette/vélo)</li>
                                <li><strong>Synonymes partiels:</strong> пересекающиеся значения</li>
                                <li><strong>Synonymes contextuels:</strong> взаимозаменяемы только в определенных контекстах</li>
                                <li><strong>Synonymes stylistiques:</strong> разные регистры</li>
                            </ul>
                        </div>
                        
                        <div class="example">
                            <p><strong>Пример дифференциации:</strong></p>
                            <ul>
                                <li><em><strong>Chercher</strong></em> (нейтральное) / <em><strong>Rechercher</strong></em> (систематическое) / <em><strong>Quérir</strong></em> (архаичное)</li>
                                <li><em><strong>Réfléchir</strong></em> (общее) / <em><strong>Méditer</strong></em> (глубокое) / <em><strong>Penser</strong></em> (базовое)</li>
                            </ul>
                        </div>
                    </div>

                    <div class="grammar-rule">
                        <h4>2. Коннотации и прагматическое значение</h4>
                        <div class="example">
                            <p><strong>Пример анализа коннотаций:</strong></p>
                            <p>«<em>Économiser</em> de l'argent» (положительная коннотация: бережливость)</p>
                            <p>«<em>Lésiner</em> sur les dépenses» (отрицательная коннотация: скупость)</p>
                            <p>«<em>Épargner</em> pour l'avenir» (нейтрально-положительная: планирование)</p>
                        </div>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>📖 Практический анализ синонимических рядов</h3>
                    
                    <div class="vocabulary-list">
                        ${[
                            {fr: 'Comprendre', nuance: 'Базовая когнитивная операция'},
                            {fr: 'Saisir', nuance: 'Быстрое, интуитивное понимание'},
                            {fr: 'Appréhender', nuance: 'Интеллектуальное охватывание сложного'},
                            {fr: 'Discerner', nuance: 'Различение тонких различий'},
                            {fr: 'Déchiffrer', nuance: 'Расшифровка сложного/закодированного'}
                        ].map(item => `
                            <div class="vocabulary-item">
                                <div class="french-word">${item.fr}</div>
                                <div class="translation">Понимать</div>
                                <div class="transcription">${item.nuance}</div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="grammar-rule">
                        <h4>Синонимический ряд: "dire" и его производные</h4>
                        <div class="vocabulary-list">
                            ${[
                                {verb: 'Affirmer', register: 'Формальный', connotation: 'Утверждать с уверенностью'},
                                {verb: 'Prétendre', register: 'Нейтральный/негативный', connotation: 'Заявлять, часто бездоказательно'},
                                {verb: 'Soutenir', register: 'Формальный', connotation: 'Поддерживать точку зрения'},
                                {verb: 'Avancer', register: 'Академический', connotation: 'Выдвигать (гипотезу, теорию)'},
                                {verb: 'Proclamer', register: 'Торжественный', connotation: 'Провозглашать публично'}
                            ].map(verb => `
                                <div class="vocabulary-item">
                                    <div class="french-word">${verb.verb}</div>
                                    <div class="translation">${verb.register}</div>
                                    <div class="transcription">${verb.connotation}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <div class="lesson-section">
                    <h3>🎭 Контекстуальный выбор лексики</h3>
                    
                    <div class="practice-exercise">
                        <h4>🎯 Упражнение на контекстуальный выбор</h4>
                        <p><strong>Выберите наиболее подходящее слово для каждого контекста:</strong></p>
                        
                        <div class="exercise-item">
                            <p><strong>Контекст 1:</strong> Научная статья по физике</p>
                            <p>«Les chercheurs ont _____ une nouvelle particule subatomique.»</p>
                            <p>Варианты: trouvé / découvert / déniché / repéré</p>
                        </div>

                        <div class="exercise-item">
                            <p><strong>Контекст 2:</strong> Юридический документ</p>
                            <p>«Le contrat _____ que les parties respectent leurs engagements.»</p>
                            <p>Варианты: dit / spécifie / raconte / mentionne</p>
                        </div>

                        <div class="exercise-item">
                            <p><strong>Контекст 3:</strong> Литературная критика</p>
                            <p>«L'auteur _____ habilement les ambiguïtés du personnage principal.»</p>
                            <p>Варианты: montre / révèle / expose / dévoile</p>
                        </div>
                    </div>

                    <div class="practice-exercise">
                        <h4>🎯 Анализ прагматических оттенков</h4>
                        <p><strong>Проанализируйте различия в следующих парах:</strong></p>
                        
                        <div class="theory-block">
                            <p>1. «Il a <strong>contesté</strong> les résultats» vs «Il a <strong>remis en question</strong> les résultats»</p>
                            <p><em>Анализ:</em> "Contester" предполагает более активное, возможно агрессивное несогласие, в то время как "remettre en question" указывает на сомнение и необходимость пересмотра.</p>
                        </div>

                        <div class="theory-block">
                            <p>2. «Elle <strong>affirme</strong> que...» vs «Elle <strong>prétend</strong> que...»</p>
                            <p><em>Анализ:</em> "Affirmer" несет оттенок уверенности и обоснованности, "prétendre" часто подразумевает сомнение в истинности утверждения.</p>
                        </div>
                    </div>
                </div>

                <div class="lesson-test">
                    <h3>📝 Мини-тест</h3>

                    <div class="test-question">
                        <p><strong>1. Какие синонимы являются "stylistiques"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(2, 0, 0)">Разные в разных контекстах</div>
                            <div class="test-option" onclick="checkLessonTest(2, 0, 1)">Принадлежащие разным регистрам речи</div>
                            <div class="test-option" onclick="checkLessonTest(2, 0, 2)">Абсолютно взаимозаменяемые</div>
                            <div class="test-option" onclick="checkLessonTest(2, 0, 3)">Только в поэзии</div>
                        </div>
                        <div id="test-result-2-0"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>2. Какое слово наиболее уместно в научной статье: "Les chercheurs ont _____ une nouvelle méthode"?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(2, 1, 0)">trouvé</div>
                            <div class="test-option" onclick="checkLessonTest(2, 1, 1)">découvert</div>
                            <div class="test-option" onclick="checkLessonTest(2, 1, 2)">déniché</div>
                            <div class="test-option" onclick="checkLessonTest(2, 1, 3)">repéré</div>
                        </div>
                        <div id="test-result-2-1"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>3. Какая пара демонстрирует разницу в коннотации?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(2, 2, 0)">parler / discourir</div>
                            <div class="test-option" onclick="checkLessonTest(2, 2, 1)">économiser / lésiner</div>
                            <div class="test-option" onclick="checkLessonTest(2, 2, 2)">marcher / cheminer</div>
                            <div class="test-option" onclick="checkLessonTest(2, 2, 3)">voir / regarder</div>
                        </div>
                        <div id="test-result-2-2"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>4. Какое слово из ряда "dire" наиболее подходит для юридического документа?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(2, 3, 0)">prétendre</div>
                            <div class="test-option" onclick="checkLessonTest(2, 3, 1)">spécifier</div>
                            <div class="test-option" onclick="checkLessonTest(2, 3, 2)">raconter</div>
                            <div class="test-option" onclick="checkLessonTest(2, 3, 3)">proclamer</div>
                        </div>
                        <div id="test-result-2-3"></div>
                    </div>

                    <div class="test-question">
                        <p><strong>5. Что означает "appréhender" в контексте понимания?</strong></p>
                        <div class="test-options">
                            <div class="test-option" onclick="checkLessonTest(2, 4, 0)">Быстро схватить суть</div>
                            <div class="test-option" onclick="checkLessonTest(2, 4, 1)">Интеллектуально охватить сложное</div>
                            <div class="test-option" onclick="checkLessonTest(2, 4, 2)">Различить детали</div>
                            <div class="test-option" onclick="checkLessonTest(2, 4, 3)">Расшифровать код</div>
                        </div>
                        <div id="test-result-2-4"></div>
                    </div>

                    <div id="lesson-test-summary-2"></div>
                </div>
            `,
            tests: [
                { question: 0, correct: 1 },  // Разные регистры речи
                { question: 1, correct: 1 },  // découvert
                { question: 2, correct: 1 },  // économiser / lésiner
                { question: 3, correct: 1 },  // spécifier
                { question: 4, correct: 1 }   // Интеллектуально охватить сложное
            ]
        },

        // Урок 4: Дискурсивные маркеры и аргументация
3: {
    title: "Дискурсивные маркеры и аргументация",
    content: `
        <div class="lesson-section">
            <h3>Marqueurs discursifs et stratégies argumentatives</h3>
            <p>Освоение инструментов для построения сложной аргументации и управления дискурсом в профессиональной коммуникации.</p>
            
            <div class="pronunciation-guide">
                <p><strong>🎯 Цель урока:</strong> Научиться использовать дискурсивные маркеры для структурирования речи, выражения логических связей и управления восприятием аудитории.</p>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📚 Классификация дискурсивных маркеров</h3>
            
            <div class="grammar-rule">
                <h4>1. Маркеры логических отношений</h4>
                <div class="theory-block">
                    <p><strong>Типы логических связей:</strong></p>
                    <ul>
                        <li><strong>Addition:</strong> de surcroît, qui plus est, bien plus</li>
                        <li><strong>Opposition:</strong> toutefois, néanmoins, cependant, en revanche</li>
                        <li><strong>Cause:</strong> en effet, car, puisque, attendu que</li>
                        <li><strong>Conséquence:</strong> par conséquent, de ce fait, dès lors</li>
                        <li><strong>But:</strong> afin de, en vue de, dans le but de</li>
                        <li><strong>Temporalité:</strong> préalablement, antérieurement, ultérieurement</li>
                    </ul>
                </div>
                
                <div class="example">
                    <p><strong>Пример комплексного использования:</strong></p>
                    <p>«<em>Certes</em>, l'argument a du mérite; <em>toutefois</em>, il convient de nuancer cette position. <em>En effet</em>, si l'on considère... <em>Par conséquent</em>...»</p>
                </div>
            </div>

            <div class="grammar-rule">
                <h4>2. Маркеры метадискурса</h4>
                <div class="example">
                    <p><strong>Управление дискурсом:</strong></p>
                    <ul>
                        <li><strong>Structuration:</strong> pour commencer, en premier lieu, pour conclure</li>
                        <li><strong>Précision:</strong> plus précisément, pour être exact, autrement dit</li>
                        <li><strong>Exemplification:</strong> à titre d'exemple, pour illustrer, ainsi</li>
                        <li><strong>Reformulation:</strong> en d'autres termes, c'est-à-dire, soit</li>
                        <li><strong>Transition:</strong> abordons à présent, venons-en à, quant à</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📖 Прагматические функции маркеров</h3>
            
            <div class="vocabulary-list">
                ${[
                    {marker: 'En réalité', function: 'Коррекция ожиданий', level: 'Argumentation forte'},
                    {marker: 'À vrai dire', function: 'Введение конфиденциальной информации', level: 'Полуформальный'},
                    {marker: 'Pour tout dire', function: 'Полное раскрытие позиции', level: 'Усиление'},
                    {marker: 'Sans doute', function: 'Смягчение утверждения', level: 'Дипломатический'},
                    {marker: 'Assurément', function: 'Усиление уверенности', level: 'Формальный'}
                ].map(item => `
                    <div class="vocabulary-item">
                        <div class="french-word">${item.marker}</div>
                        <div class="translation">${item.function}</div>
                        <div class="transcription">${item.level}</div>
                    </div>
                `).join('')}
            </div>

            <div class="grammar-rule">
                <h4>Стратегическое использование "certes... mais..."</h4>
                <div class="example">
                    <p><strong>Разные стратегии аргументации:</strong></p>
                    <ul>
                        <li><strong>Concession-atténuation:</strong> «Certes A, mais B» (частичное признание)</li>
                        <li><strong>Concession-renforcement:</strong> «Certes A, mais justement B» (использование уступки как аргумента)</li>
                        <li><strong>Concession-refutation:</strong> «Certes A, cependant B» (полное опровержение)</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>🎭 Анализ и практика</h3>
            
            <div class="practice-exercise">
                <h4>🎯 Анализ академического текста</h4>
                <p><strong>Проанализируйте использование дискурсивных маркеров:</strong></p>
                
                <div class="theory-block">
                    <p>«<em>En premier lieu</em>, il importe de souligner que... <em>Cependant</em>, cette perspective mérite d'être nuancée. <em>En effet</em>, si l'on considère... <em>De surcroît</em>... <em>Par conséquent</em>... <em>En définitive</em>...»</p>
                </div>
                
                <p><strong>Вопросы:</strong></p>
                <ol>
                    <li>Какой тип аргументативной структуры используется?</li>
                    <li>Какие маркеры выполняют функцию структурирования?</li>
                    <li>Как меняется сила аргументации благодаря маркерам?</li>
                </ol>
            </div>

            <div class="practice-exercise">
                <h4>🎯 Упражнение на стратегический выбор</h4>
                <p><strong>Выберите наиболее подходящий маркер для каждого контекста:</strong></p>
                
                <div class="exercise-item">
                    <p><strong>Контекст:</strong> Научная дискуссия, нужно смягчить критику</p>
                    <p>«_____ votre approche est intéressante, elle présente certaines limites.»</p>
                    <p>Варианты: Certes / Évidemment / Incontestablement / Assurément</p>
                </div>

                <div class="exercise-item">
                    <p><strong>Контекст:</strong> Деловой отчет, нужно подчеркнуть неожиданный вывод</p>
                    <p>«_____ ces résultats contredisent nos hypothèses initiales.»</p>
                    <p>Варианты: Curieusement / Naturellement / Inévitablement / Logiquement</p>
                </div>
            </div>
        </div>

        <div class="lesson-test">
            <h3>📝 Мини-тест</h3>

            <div class="test-question">
                <p><strong>1. Какой маркер используется для введения примеров?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(3, 0, 0)">en d'autres termes</div>
                    <div class="test-option" onclick="checkLessonTest(3, 0, 1)">à titre d'exemple</div>
                    <div class="test-option" onclick="checkLessonTest(3, 0, 2)">par conséquent</div>
                    <div class="test-option" onclick="checkLessonTest(3, 0, 3)">cependant</div>
                </div>
                <div id="test-result-3-0"></div>
            </div>

            <div class="test-question">
                <p><strong>2. Какая стратегия используется в конструкции "Certes A, mais justement B"?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(3, 1, 0)">Частичное признание</div>
                    <div class="test-option" onclick="checkLessonTest(3, 1, 1)">Использование уступки как аргумента</div>
                    <div class="test-option" onclick="checkLessonTest(3, 1, 2)">Полное опровержение</div>
                    <div class="test-option" onclick="checkLessonTest(3, 1, 3)">Нейтральное сравнение</div>
                </div>
                <div id="test-result-3-1"></div>
            </div>

            <div class="test-question">
                <p><strong>3. Какой маркер наиболее уместен для смягчения утверждения в академическом тексте?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(3, 2, 0)">Assurément</div>
                    <div class="test-option" onclick="checkLessonTest(3, 2, 1)">Sans doute</div>
                    <div class="test-option" onclick="checkLessonTest(3, 2, 2)">Incontestablement</div>
                    <div class="test-option" onclick="checkLessonTest(3, 2, 3)">Évidemment</div>
                </div>
                <div id="test-result-3-2"></div>
            </div>

            <div class="test-question">
                <p><strong>4. Что означает маркер "de surcroît"?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(3, 3, 0)">Напротив</div>
                    <div class="test-option" onclick="checkLessonTest(3, 3, 1)">Кроме того</div>
                    <div class="test-option" onclick="checkLessonTest(3, 3, 2)">Следовательно</div>
                    <div class="test-option" onclick="checkLessonTest(3, 3, 3)">Однако</div>
                </div>
                <div id="test-result-3-3"></div>
            </div>

            <div class="test-question">
                <p><strong>5. Какой тип маркеров используется для управления структурой дискурса?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(3, 4, 0)">Маркеры метадискурса</div>
                    <div class="test-option" onclick="checkLessonTest(3, 4, 1)">Логические маркеры</div>
                    <div class="test-option" onclick="checkLessonTest(3, 4, 2)">Прагматические маркеры</div>
                    <div class="test-option" onclick="checkLessonTest(3, 4, 3)">Временные маркеры</div>
                </div>
                <div id="test-result-3-4"></div>
            </div>

            <div id="lesson-test-summary-3"></div>
        </div>
    `,
    tests: [
        { question: 0, correct: 1 },  // à titre d'exemple
        { question: 1, correct: 1 },  // Использование уступки как аргумента
        { question: 2, correct: 1 },  // Sans doute
        { question: 3, correct: 1 },  // Кроме того
        { question: 4, correct: 0 }   // Маркеры метадискурса
    ]
},


        // Урок 5: Стилистические регистры языка
4: {
    title: "Стилистические регистры языка",
    content: `
        <div class="lesson-section">
            <h3>Les registres de langue: du familier au littéraire</h3>
            <p>Освоение континуума стилистических регистров французского языка и их уместного использования в различных коммуникативных ситуациях.</p>
            
            <div class="pronunciation-guide">
                <p><strong>🎯 Цель урока:</strong> Научиться распознавать и использовать различные стилистические регистры, от разговорного до высокого литературного, в зависимости от контекста и коммуникативных целей.</p>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📚 Классификация регистров</h3>
            
            <div class="grammar-rule">
                <h4>1. Континуум стилистических регистров</h4>
                <div class="theory-block">
                    <p><strong>Основные регистры (от низкого к высокому):</strong></p>
                    <ul>
                        <li><strong>Argotique/vulgaire:</strong> чисто разговорный, часто сленг</li>
                        <li><strong>Familier:</strong> неформальная устная речь</li>
                        <li><strong>Courant:</strong> стандартный язык повседневного общения</li>
                        <li><strong>Soutenu:</strong> формальный письменный и устный язык</li>
                        <li><strong>Littéraire:</strong> художественная литература, поэзия</li>
                        <li><strong>Noble/solennel:</strong> высокая риторика, официальные церемонии</li>
                    </ul>
                </div>
                
                <div class="example">
                    <p><strong>Пример одного понятия в разных регистрах:</strong></p>
                    <ul>
                        <li><strong>Argotique:</strong> bagnole, caisse</li>
                        <li><strong>Familier:</strong> voiture, auto</li>
                        <li><strong>Courant:</strong> véhicule, automobile</li>
                        <li><strong>Soutenu:</strong> automobile, engin motorisé</li>
                        <li><strong>Littéraire:</strong> carrosse, monture mécanique</li>
                    </ul>
                </div>
            </div>

            <div class="grammar-rule">
                <h4>2. Градация формальности в синтаксисе</h4>
                <div class="example">
                    <p><strong>Сравнение конструкций:</strong></p>
                    <ul>
                        <li><strong>Familier:</strong> «Je sais pas où il est.»</li>
                        <li><strong>Courant:</strong> «Je ne sais pas où il est.»</li>
                        <li><strong>Soutenu:</strong> «J'ignore où il se trouve.»</li>
                        <li><strong>Littéraire:</strong> «Je ne saurais dire en quel lieu il se tient.»</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📖 Лексические маркеры регистров</h3>
            
            <div class="vocabulary-list">
                ${[
                    {word: 'Bouquin', register: 'Familier', equivalent: 'Livre'},
                    {word: 'Ouvrage', register: 'Soutenu', equivalent: 'Книга (произведение)'},
                    {word: 'Tome', register: 'Littéraire', equivalent: 'Том'},
                    {word: 'Pognon', register: 'Argotique', equivalent: 'Argent'},
                    {word: 'Liquide', register: 'Familier', equivalent: 'Наличные'}
                ].map(item => `
                    <div class="vocabulary-item">
                        <div class="french-word">${item.word}</div>
                        <div class="translation">${item.register}</div>
                        <div class="transcription">${item.equivalent}</div>
                    </div>
                `).join('')}
            </div>

            <div class="grammar-rule">
                <h4>Вербальные перифразы как маркер высокого регистра</h4>
                <div class="example">
                    <p><strong>Примеры стилистических преобразований:</strong></p>
                    <ul>
                        <li><strong>Courant:</strong> «Il est mort.»</li>
                        <li><strong>Soutenu:</strong> «Il a trouvé la mort.»</li>
                        <li><strong>Littéraire:</strong> «Il a rendu l'âme.» / «Il a trépassé.»</li>
                        <li><strong>Noble:</strong> «Il a rejoint ses ancêtres.»</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>🎭 Анализ и адаптация регистра</h3>
            
            <div class="practice-exercise">
                <h4>🎯 Анализ регистра в контексте</h4>
                <p><strong>Определите регистр и адаптируйте к другой ситуации:</strong></p>
                
                <div class="exercise-item">
                    <p><strong>Исходный текст (письмо другу):</strong></p>
                    <div class="theory-block">
                        <p>«Salut! Ça te dit d'aller bouffer un truc ce soir? J'ai repéré un resto sympa pas loin.»</p>
                    </div>
                    <p><strong>Задача:</strong> Переформулируйте в стиле делового приглашения коллеге.</p>
                </div>

                <div class="exercise-item">
                    <p><strong>Пример адаптации:</strong></p>
                    <div class="theory-block">
                        <p>«Bonjour, seriez-vous disponible pour un dîner professionnel ce soir? J'ai découvert un restaurant qui pourrait nous convenir dans le quartier.»</p>
                    </div>
                </div>
            </div>

            <div class="practice-exercise">
                <h4>🎯 Упражнение на распознавание регистров</h4>
                <p><strong>Проанализируйте следующие высказывания:</strong></p>
                
                <div class="theory-block">
                    <p>1. «Faut que j'te dise, c'est carrément abusé cette histoire!»</p>
                    <p><strong>Анализ:</strong> Очень разговорный регистр (пропуск ne, использование "t'" вместо "te", сленг "abusé").</p>
                </div>

                <div class="theory-block">
                    <p>2. «Il convient de souligner que cette démarche s'avère particulièrement pertinente.»</p>
                    <p><strong>Анализ:</strong> Формальный регистр (имперсональные конструкции, сложная лексика).</p>
                </div>
            </div>
        </div>

        <div class="lesson-test">
            <h3>📝 Мини-тест</h3>

            <div class="test-question">
                <p><strong>1. Какой регистр характерен для художественной литературы?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(4, 0, 0)">Familier</div>
                    <div class="test-option" onclick="checkLessonTest(4, 0, 1)">Littéraire</div>
                    <div class="test-option" onclick="checkLessonTest(4, 0, 2)">Argotique</div>
                    <div class="test-option" onclick="checkLessonTest(4, 0, 3)">Courant</div>
                </div>
                <div id="test-result-4-0"></div>
            </div>

            <div class="test-question">
                <p><strong>2. Какое слово является разговорным эквивалентом "argent"?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(4, 1, 0)">Fonds</div>
                    <div class="test-option" onclick="checkLessonTest(4, 1, 1)">Pognon</div>
                    <div class="test-option" onclick="checkLessonTest(4, 1, 2)">Capital</div>
                    <div class="test-option" onclick="checkLessonTest(4, 1, 3)">Monaie</div>
                </div>
                <div id="test-result-4-1"></div>
            </div>

            <div class="test-question">
                <p><strong>3. Какой из вариантов представляет формальный регистр?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(4, 2, 0)">Je sais pas</div>
                    <div class="test-option" onclick="checkLessonTest(4, 2, 1)">J'ignore</div>
                    <div class="test-option" onclick="checkLessonTest(4, 2, 2)">Chais pas</div>
                    <div class="test-option" onclick="checkLessonTest(4, 2, 3)">J'en ai aucune idée</div>
                </div>
                <div id="test-result-4-2"></div>
            </div>

            <div class="test-question">
                <p><strong>4. Что такое вербальная перифраза в высоком регистре?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(4, 3, 0)">Сокращение слова</div>
                    <div class="test-option" onclick="checkLessonTest(4, 3, 1)">Описательное выражение вместо одного слова</div>
                    <div class="test-option" onclick="checkLessonTest(4, 3, 2)">Использование сленга</div>
                    <div class="test-option" onclick="checkLessonTest(4, 3, 3)">Прямое обозначение</div>
                </div>
                <div id="test-result-4-3"></div>
            </div>

            <div class="test-question">
                <p><strong>5. Как адаптировать разговорное "bouffer" для формального контекста?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(4, 4, 0)">Manger</div>
                    <div class="test-option" onclick="checkLessonTest(4, 4, 1)">Prendre un repas</div>
                    <div class="test-option" onclick="checkLessonTest(4, 4, 2)">S'alimenter</div>
                    <div class="test-option" onclick="checkLessonTest(4, 4, 3)">Se sustenter</div>
                </div>
                <div id="test-result-4-4"></div>
            </div>

            <div id="lesson-test-summary-4"></div>
        </div>
    `,
    tests: [
        { question: 0, correct: 1 },  // Littéraire
        { question: 1, correct: 1 },  // Pognon
        { question: 2, correct: 1 },  // J'ignore
        { question: 3, correct: 1 },  // Описательное выражение вместо одного слова
        { question: 4, correct: 1 }   // Prendre un repas
    ]
},
        // Урок 6: Идиоматика и фразеология
5: {
    title: "Идиоматика и фразеология",
    content: `
        <div class="lesson-section">
            <h3>Idiomatisme et phraséologie: la langue figée et vivante</h3>
            <p>Изучение устойчивых выражений, идиом и фразеологизмов как ключа к пониманию французской ментальности и культуры.</p>
            
            <div class="pronunciation-guide">
                <p><strong>🎯 Цель урока:</strong> Научиться распознавать, понимать и уместно использовать идиоматические выражения в различных коммуникативных ситуациях.</p>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📚 Типология идиоматических выражений</h3>
            
            <div class="grammar-rule">
                <h4>1. Классификация устойчивых выражений</h4>
                <div class="theory-block">
                    <p><strong>Основные категории:</strong></p>
                    <ul>
                        <li><strong>Locutions verbales:</strong> avoir lieu, prendre place, faire face</li>
                        <li><strong>Expressions figées:</strong> coûter les yeux de la tête, avoir le cafard</li>
                        <li><strong>Proverbes et dictons:</strong> Pierre qui roule n'amasse pas mousse</li>
                        <li><strong>Comparaisons stéréotypées:</strong> fort comme un bœuf, muet comme une carpe</li>
                        <li><strong>Formules rituelles:</strong> bon appétit, à vos souhaits</li>
                        <li><strong>Sigles et acronymes:</strong> SNCF, TGV, SVP</li>
                    </ul>
                </div>
                
                <div class="example">
                    <p><strong>Примеры с культурным подтекстом:</strong></p>
                    <ul>
                        <li><em>«C'est la fin des haricots»</em> - отсылка к традиционной французской пище</li>
                        <li><em>«Poser un lapin»</em> - культурно-специфическое выражение</li>
                        <li><em>«Avoir la moutarde qui monte au nez»</em> - связь с кулинарной традицией</li>
                    </ul>
                </div>
            </div>

            <div class="grammar-rule">
                <h4>2. Семантическая непрозрачность идиом</h4>
                <div class="example">
                    <p><strong>Анализ структуры значения:</strong></p>
                    <ul>
                        <li><strong>Literal:</strong> «mettre la table» = буквально накрывать на стол</li>
                        <li><strong>Idiomatique:</strong> «mettre la table» = готовиться к приему пищи</li>
                        <li><strong>Figuré:</strong> «mettre la table» = подготовить почву для обсуждения</li>
                    </ul>
                    <p><em>Многие идиомы допускают как буквальное, так и переносное толкование.</em></p>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📖 Прагматика использования идиом</h3>
            
            <div class="vocabulary-list">
                ${[
                    {idiom: 'Avoir le cœur sur la main', meaning: 'Быть щедрым', context: 'Характеристика человека'},
                    {idiom: 'Mettre son grain de sel', meaning: 'Вмешиваться не в свое дело', context: 'Негативная оценка'},
                    {idiom: 'Tourner autour du pot', meaning: 'Ходить вокруг да около', context: 'Критика речи'},
                    {idiom: 'Prendre son pied', meaning: 'Получать удовольствие', context: 'Разговорный, может быть двусмысленным'},
                    {idiom: 'Casser du sucre sur le dos', meaning: 'Сплетничать', context: 'Негативная оценка'}
                ].map(item => `
                    <div class="vocabulary-item">
                        <div class="french-word">${item.idiom}</div>
                        <div class="translation">${item.meaning}</div>
                        <div class="transcription">${item.context}</div>
                    </div>
                `).join('')}
            </div>

            <div class="grammar-rule">
                <h4>Культурные отсылки в идиомах</h4>
                <div class="example">
                    <p><strong>Примеры исторических и культурных аллюзий:</strong></p>
                    <ul>
                        <li><em>«Être fort comme un Turc»</em> - отсылка к османским войнам</li>
                        <li><em>«Filer à l'anglaise»</em> - исторический англо-французский антагонизм</li>
                        <li><em>«Riche comme Crésus»</em> - античная мифология</li>
                        <li><em>«Être le dindon de la farce»</em> - театральная традиция</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>🎭 Анализ и создание контекстов</h3>
            
            <div class="practice-exercise">
                <h4>🎯 Анализ идиом в контексте</h4>
                <p><strong>Проанализируйте использование идиомы:</strong></p>
                
                <div class="theory-block">
                    <p>«Il a <strong>mis tous ses œufs dans le même panier</strong> en investissant toute son économie dans cette start-up, et maintenant il <strong>se mord les doigts</strong> de sa décision.»</p>
                </div>
                
                <p><strong>Вопросы:</strong></p>
                <ol>
                    <li>Какие две идиомы используются и что они означают?</li>
                    <li>Как они взаимодействуют в контексте?</li>
                    <li>Какой общий образ создается?</li>
                </ol>
            </div>

            <div class="practice-exercise">
                <h4>🎯 Упражнение на уместное использование</h4>
                <p><strong>Выберите подходящую идиому для каждого контекста:</strong></p>
                
                <div class="exercise-item">
                    <p><strong>Контекст:</strong> Деловая встреча, нужно описать рискованный подход</p>
                    <p>«Cette stratégie est risquée, c'est comme _____»</p>
                    <p>Варианты: mettre la charrue avant les bœufs / mettre tous ses œufs dans le même panier / tourner autour du pot</p>
                </div>

                <div class="exercise-item">
                    <p><strong>Контекст:</strong> Личная беседа, нужно посочувствовать</p>
                    <p>«Je comprends que tu _____ avec ce projet.»</p>
                    <p>Варианты: aies le cafard / aies le cœur sur la main / mettes ton grain de sel</p>
                </div>
            </div>
        </div>

        <div class="lesson-test">
            <h3>📝 Мини-тест</h3>

            <div class="test-question">
                <p><strong>1. Что означает идиома "avoir le cœur sur la main"?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(5, 0, 0)">Быть эмоциональным</div>
                    <div class="test-option" onclick="checkLessonTest(5, 0, 1)">Быть щедрым</div>
                    <div class="test-option" onclick="checkLessonTest(5, 0, 2)">Иметь проблемы с сердцем</div>
                    <div class="test-option" onclick="checkLessonTest(5, 0, 3)">Быть открытым</div>
                </div>
                <div id="test-result-5-0"></div>
            </div>

            <div class="test-question">
                <p><strong>2. Какая идиома описывает рискованную стратегию?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(5, 1, 0)">Tourner autour du pot</div>
                    <div class="test-option" onclick="checkLessonTest(5, 1, 1)">Mettre tous ses œufs dans le même panier</div>
                    <div class="test-option" onclick="checkLessonTest(5, 1, 2)">Avoir le cafard</div>
                    <div class="test-option" onclick="checkLessonTest(5, 1, 3)">Prendre son pied</div>
                </div>
                <div id="test-result-5-1"></div>
            </div>

            <div class="test-question">
                <p><strong>3. Какая категория включает выражения типа "bon appétit"?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(5, 2, 0)">Proverbes</div>
                    <div class="test-option" onclick="checkLessonTest(5, 2, 1)">Formules rituelles</div>
                    <div class="test-option" onclick="checkLessonTest(5, 2, 2)">Locutions verbales</div>
                    <div class="test-option" onclick="checkLessonTest(5, 2, 3)">Comparaisons</div>
                </div>
                <div id="test-result-5-2"></div>
            </div>

            <div class="test-question">
                <p><strong>4. Что такое семантическая непрозрачность идиом?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(5, 3, 0)">Невозможность буквального перевода</div>
                    <div class="test-option" onclick="checkLessonTest(5, 3, 1)">Сложность произношения</div>
                    <div class="test-option" onclick="checkLessonTest(5, 3, 2)">Использование в формальном контексте</div>
                    <div class="test-option" onclick="checkLessonTest(5, 3, 3)">Старость выражения</div>
                </div>
                <div id="test-result-5-3"></div>
            </div>

            <div class="test-question">
                <p><strong>5. Какая идиома содержит историческую отсылку?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(5, 4, 0)">Avoir le cafard</div>
                    <div class="test-option" onclick="checkLessonTest(5, 4, 1)">Filer à l'anglaise</div>
                    <div class="test-option" onclick="checkLessonTest(5, 4, 2)">Mettre son grain de sel</div>
                    <div class="test-option" onclick="checkLessonTest(5, 4, 3)">Tourner autour du pot</div>
                </div>
                <div id="test-result-5-4"></div>
            </div>

            <div id="lesson-test-summary-5"></div>
        </div>
    `,
    tests: [
        { question: 0, correct: 1 },  // Быть щедрым
        { question: 1, correct: 1 },  // Mettre tous ses œufs dans le même panier
        { question: 2, correct: 1 },  // Formules rituelles
        { question: 3, correct: 0 },  // Невозможность буквального перевода
        { question: 4, correct: 1 }   // Filer à l'anglaise
    ]
},

        // ========== УРОК 7: Литературный анализ ==========
6: {
    title: "Литературный анализ: нарратология и стилистика",
    content: `
        <div class="lesson-section">
            <h3>Les mécanismes du récit: narratologie et analyse stylistique</h3>
            <p>Углубленное изучение нарративных структур, риторических фигур и литературных приемов во французской прозе и поэзии.</p>
            
            <div class="pronunciation-guide">
                <p><strong>🎯 Цель урока:</strong> Научиться анализировать литературные тексты с точки зрения нарратологии, распознавать стилистические фигуры и понимать их прагматическую функцию.</p>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📚 Нарратология: структура повествования</h3>
            
            <div class="grammar-rule">
                <h4>1. Типы нарраторов и фокализации</h4>
                <div class="theory-block">
                    <p><strong>Классификация нарраторов по Женетту:</strong></p>
                    <ul>
                        <li><strong>Narrateur homodiégétique:</strong> нарратор-участник событий</li>
                        <li><strong>Narrateur hétérodiégétique:</strong> нарратор-наблюдатель со стороны</li>
                        <li><strong>Narrateur autodiégétique:</strong> нарратор как главный герой (автобиографический)</li>
                    </ul>
                </div>
                
                <div class="example">
                    <p><strong>Примеры фокализации (точки зрения):</strong></p>
                    <ul>
                        <li><em><strong>Focalisation zéro:</strong></em> всезнающий нарратор («Le narrateur savait tout de ses personnages.»)</li>
                        <li><em><strong>Focalisation interne:</strong></em> через восприятие персонажа («Elle voyait le jardin s'embraser de couleurs.»)</li>
                        <li><em><strong>Focalisation externe:</strong></em> чисто внешнее описание («L'homme entra dans la pièce et s'assit.»)</li>
                    </ul>
                </div>
            </div>

            <div class="grammar-rule">
                <h4>2. Временные структуры повествования</h4>
                <div class="example">
                    <p><strong>Аналепсис и пролепсис:</strong></p>
                    <ul>
                        <li><em><strong>Analepse:</strong></em> возвращение в прошлое («Il se souvint de cet été lointain...»)</li>
                        <li><em><strong>Prolepse:</strong></em> предвосхищение будущего («Il ne savait pas encore que ce serait leur dernière rencontre.»)</li>
                        <li><em><strong>Ellipse:</strong></em> пропуск временного отрезка («Cinq ans passèrent.»)</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📖 Стилистические фигуры и тропы</h3>
            
            <div class="vocabulary-list">
                ${[
                    {term: 'Métaphore filée', definition: 'Развернутая метафора', example: 'Весь текст пронизан одним образом'},
                    {term: 'Métonymie', definition: 'Метонимия', example: 'La Couronne вместо монархии'},
                    {term: 'Synecdoque', definition: 'Синекдоха', example: 'Une voile à l\'horizon вместо корабль'},
                    {term: 'Oxymore', definition: 'Оксюморон', example: 'Un silence éloquent'},
                    {term: 'Anaphore', definition: 'Анафора', example: 'Повтор в начале строк'}
                ].map(item => `
                    <div class="vocabulary-item">
                        <div class="french-word">${item.term}</div>
                        <div class="translation">${item.definition}</div>
                        <div class="transcription">${item.example}</div>
                    </div>
                `).join('')}
            </div>

            <div class="grammar-rule">
                <h4>Риторические фигуры звукописи</h4>
                <div class="example">
                    <p><strong>Фоностилистические приемы:</strong></p>
                    <ul>
                        <li><em><strong>Allitération:</strong></em> повтор согласных («Pour qui sont ces serpents qui sifflent sur vos têtes?» - Racine)</li>
                        <li><em><strong>Assonance:</strong></em> повтор гласных («Tout m'afflige et me nuit et conspire à me nuire» - Racine)</li>
                        <li><em><strong>Paronomase:</strong></em> игра паронимов («Qui se ressemble s'assemble»)</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>🎭 Практика литературного анализа</h3>
            
            <div class="practice-exercise">
                <h4>🎯 Анализ отрывка из Пруста</h4>
                <p><strong>Проанализируйте нарративную структуру:</strong></p>
                
                <div class="theory-block">
                    <p>«Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n'avais pas le temps de me dire: "Je m'endors."»</p>
                    <p><em>(Marcel Proust, «À la recherche du temps perdu»)</em></p>
                </div>
                
                <p><strong>Вопросы для анализа:</strong></p>
                <ol>
                    <li>Определите тип нарратора и фокализации</li>
                    <li>Проанализируйте временную структуру (аналепсис, пролепсис)</li>
                    <li>Выявите стилистические особенности (ритм, синтаксис)</li>
                    <li>Как создается эффект погружения в субъективное время?</li>
                </ol>
            </div>

            <div class="practice-exercise">
                <h4>🎯 Упражнение на стилистический анализ</h4>
                <p><strong>Определите стилистические фигуры:</strong></p>
                
                <div class="exercise-item">
                    <p>1. «Le vent était là qui jouait avec les feuilles mortes.»</p>
                    <p><strong>Анализ:</strong> Олицетворение (vent... jouait), метафора (игра ветра)</p>
                </div>

                <div class="exercise-item">
                    <p>2. «Cette obscure clarté qui tombe des étoiles.» (Corneille)</p>
                    <p><strong>Анализ:</strong> Оксюморон (obscure clarté), аллитерация [k]</p>
                </div>
            </div>
        </div>

        <div class="lesson-test">
            <h3>📝 Мини-тест</h3>

            <div class="test-question">
                <p><strong>1. Что такое "narrateur autodiégétique"?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(6, 0, 0)">Нарратор как главный герой</div>
                    <div class="test-option" onclick="checkLessonTest(6, 0, 1)">Всезнающий нарратор</div>
                    <div class="test-option" onclick="checkLessonTest(6, 0, 2)">Нарратор-наблюдатель</div>
                    <div class="test-option" onclick="checkLessonTest(6, 0, 3)">Коллективный нарратор</div>
                </div>
                <div id="test-result-6-0"></div>
            </div>

            <div class="test-question">
                <p><strong>2. Какая фигура представлена в "un silence éloquent"?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(6, 1, 0)">Оксюморон</div>
                    <div class="test-option" onclick="checkLessonTest(6, 1, 1)">Метафора</div>
                    <div class="test-option" onclick="checkLessonTest(6, 1, 2)">Метонимия</div>
                    <div class="test-option" onclick="checkLessonTest(6, 1, 3)">Синекдоха</div>
                </div>
                <div id="test-result-6-1"></div>
            </div>

            <div class="test-question">
                <p><strong>3. Что такое "analepse" в нарратологии?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(6, 2, 0)">Возвращение к прошлому</div>
                    <div class="test-option" onclick="checkLessonTest(6, 2, 1)">Предвосхищение будущего</div>
                    <div class="test-option" onclick="checkLessonTest(6, 2, 2)">Пропуск времени</div>
                    <div class="test-option" onclick="checkLessonTest(6, 2, 3)">Замедление повествования</div>
                </div>
                <div id="test-result-6-2"></div>
            </div>

            <div class="test-question">
                <p><strong>4. Какая фигура использует повтор согласных звуков?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(6, 3, 0)">Аллитерация</div>
                    <div class="test-option" onclick="checkLessonTest(6, 3, 1)">Ассонанс</div>
                    <div class="test-option" onclick="checkLessonTest(6, 3, 2)">Анафора</div>
                    <div class="test-option" onclick="checkLessonTest(6, 3, 3)">Парномазия</div>
                </div>
                <div id="test-result-6-3"></div>
            </div>

            <div class="test-question">
                <p><strong>5. Пример синекдохи:</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(6, 4, 0)">Une voile à l'horizon</div>
                    <div class="test-option" onclick="checkLessonTest(6, 4, 1)">La Couronne décida</div>
                    <div class="test-option" onclick="checkLessonTest(6, 4, 2)">Un silence éloquent</div>
                    <div class="test-option" onclick="checkLessonTest(6, 4, 3)">Je meurs de soif</div>
                </div>
                <div id="test-result-6-4"></div>
            </div>

            <div id="lesson-test-summary-6"></div>
        </div>
    `,
    tests: [
        { question: 0, correct: 0 },  // Нарратор как главный герой
        { question: 1, correct: 0 },  // Оксюморон
        { question: 2, correct: 0 },  // Возвращение к прошлому
        { question: 3, correct: 0 },  // Аллитерация
        { question: 4, correct: 0 }   // Une voile à l'horizon
    ]
},

// ========== УРОК 8: Публицистический стиль ==========
7: {
    title: "Публицистический стиль: медиадискурс",
    content: `
        <div class="lesson-section">
            <h3>L'écriture journalistique: stratégies discursives des médias</h3>
            <p>Освоение специфики медийного дискурса, техник журналистского письма и стратегий воздействия на аудиторию.</p>
            
            <div class="pronunciation-guide">
                <p><strong>🎯 Цель урока:</strong> Научиться анализировать и создавать тексты в публицистическом стиле, понимать механизмы медийного воздействия и владеть техниками журналистского письма.</p>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📚 Жанры журналистики и их особенности</h3>
            
            <div class="grammar-rule">
                <h4>1. Классификация журналистских текстов</h4>
                <div class="theory-block">
                    <p><strong>Основные жанры:</strong></p>
                    <ul>
                        <li><strong>Brève:</strong> краткая информационная заметка (50-100 слов)</li>
                        <li><strong>Compte-rendu:</strong> нейтральный отчет о событии</li>
                        <li><strong>Reportage:</strong> рассказ с места событий с элементами описания</li>
                        <li><strong>Interview:</strong> диалогическая форма с вопросами и ответами</li>
                        <li><strong>Éditorial:</strong> аналитическая статья с выражением позиции издания</li>
                        <li><strong>Billet d'humeur:</strong> субъективное эссе на актуальную тему</li>
                    </ul>
                </div>
                
                <div class="example">
                    <p><strong>Структура классического reportage:</strong></p>
                    <p>1. <strong>Chapeau</strong> (лид) - привлекающий внимание вступление<br>
                    2. <strong>Attaque</strong> - сильное начало<br>
                    3. <strong>Développement</strong> - основная часть с фактами<br>
                    4. <strong>Chute</strong> - эффектное завершение</p>
                </div>
            </div>

            <div class="grammar-rule">
                <h4>2. Языковые особенности медиадискурса</h4>
                <div class="example">
                    <p><strong>Характерные черты:</strong></p>
                    <ul>
                        <li><strong>Titres accrocheurs:</strong> «La France face au défi climatique»</li>
                        <li><strong>Phrases courtes:</strong> для динамичности и ясности</li>
                        <li><strong>Vocabulaire spécifique:</strong> «scoop», «exclusivité», «rebondissement»</li>
                        <li><strong>Métaphores médiatiques:</strong> «tsunami politique», «tremblement de terre électoral»</li>
                        <li><strong>Questions rhétoriques:</strong> «Jusqu'où ira cette crise?»</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📖 Стратегии воздействия в медиатекстах</h3>
            
            <div class="vocabulary-list">
                ${[
                    {term: 'Angle', definition: 'Угол подачи материала', example: 'Выбор перспективы освещения события'},
                    {term: 'Une', definition: 'Первая полоса', example: 'Главная тема номера'},
                    {term: 'Chapô', definition: 'Лид статьи', example: 'Краткое введение под заголовком'},
                    {term: 'Punchline', definition: 'Ключевая фраза', example: 'Запоминающееся выражение'},
                    {term: 'Scoop', definition: 'Эксклюзивная информация', example: 'Новость, опубликованная первым'}
                ].map(item => `
                    <div class="vocabulary-item">
                        <div class="french-word">${item.term}</div>
                        <div class="translation">${item.definition}</div>
                        <div class="transcription">${item.example}</div>
                    </div>
                `).join('')}
            </div>

            <div class="grammar-rule">
                <h4>Приемы манипуляции в заголовках</h4>
                <div class="example">
                    <p><strong>Типы заголовков по функции:</strong></p>
                    <ul>
                        <li><strong>Informatif:</strong> «Le président annonce une réforme»</li>
                        <li><strong>Provocateur:</strong> «Scandale à l'Élysée!»</li>
                        <li><strong>Questionnant:</strong> «La fin de l'euro?»</li>
                        <li><strong>Mystérieux:</strong> «Ce que cache le rapport»</li>
                        <li><strong>Numéroté:</strong> «5 raisons de s'inquiéter»</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>🎭 Анализ и создание медиатекстов</h3>
            
            <div class="practice-exercise">
                <h4>🎯 Анализ заголовков французской прессы</h4>
                <p><strong>Проанализируйте стратегии воздействия:</strong></p>
                
                <div class="theory-block">
                    <p>1. «<strong>EXCLUSIF</strong> - Les dessous d'une affaire d'État» (Le Monde)<br>
                    2. «Crise migratoire: <strong>l'Europe au bord de l'implosion</strong>» (Le Figaro)<br>
                    3. «<strong>Révélations</strong> sur les pratiques douteuses des banques» (Libération)</p>
                </div>
                
                <p><strong>Вопросы:</strong></p>
                <ol>
                    <li>Какие лексические маркеры создают эффект сенсационности?</li>
                    <li>Как метафоры влияют на восприятие информации?</li>
                    <li>Какие эмоции вызывают эти заголовки?</li>
                </ol>
            </div>

            <div class="practice-exercise">
                <h4>🎯 Упражнение на создание медиатекста</h4>
                <p><strong>Напишите краткую заметку (brève) на тему:</strong></p>
                
                <div class="exercise-item">
                    <p><strong>Тема:</strong> Открытие нового культурного центра в Париже</p>
                    <p><strong>Требования:</strong> 60-80 слов, информативный стиль, структура: заголовок + лид + основные факты</p>
                </div>

                <div class="exercise-item">
                    <p><strong>Образец структуры:</strong></p>
                    <div class="theory-block">
                        <p><strong>Titre:</strong> Un nouveau centre culturel ouvre ses portes dans le Marais<br>
                        <strong>Chapô:</strong> Dédié aux arts numériques, l'établissement promet de devenir un lieu incontournable.<br>
                        <strong>Corps:</strong> Inauguré hier en présence du maire... Le centre dispose de... Les premières expositions présenteront...</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="lesson-test">
            <h3>📝 Мини-тест</h3>

            <div class="test-question">
                <p><strong>1. Что такое "éditorial"?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(7, 0, 0)">Аналитическая статья, выражающая позицию издания</div>
                    <div class="test-option" onclick="checkLessonTest(7, 0, 1)">Краткая информационная заметка</div>
                    <div class="test-option" onclick="checkLessonTest(7, 0, 2)">Отчет с места событий</div>
                    <div class="test-option" onclick="checkLessonTest(7, 0, 3)">Интервью с известной личностью</div>
                </div>
                <div id="test-result-7-0"></div>
            </div>

            <div class="test-question">
                <p><strong>2. Как называется краткое введение под заголовком статьи?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(7, 1, 0)">Chapô</div>
                    <div class="test-option" onclick="checkLessonTest(7, 1, 1)">Une</div>
                    <div class="test-option" onclick="checkLessonTest(7, 1, 2)">Punchline</div>
                    <div class="test-option" onclick="checkLessonTest(7, 1, 3)">Scoop</div>
                </div>
                <div id="test-result-7-1"></div>
            </div>

            <div class="test-question">
                <p><strong>3. Какой тип заголовка представляет "5 raisons de s'inquiéter"?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(7, 2, 0)">Numéroté (списковый)</div>
                    <div class="test-option" onclick="checkLessonTest(7, 2, 1)">Вопросительный</div>
                    <div class="test-option" onclick="checkLessonTest(7, 2, 2)">Провокационный</div>
                    <div class="test-option" onclick="checkLessonTest(7, 2, 3)">Информативный</div>
                </div>
                <div id="test-result-7-2"></div>
            </div>

            <div class="test-question">
                <p><strong>4. Что означает "scoop" в журналистике?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(7, 3, 0)">Эксклюзивная информация, опубликованная первым</div>
                    <div class="test-option" onclick="checkLessonTest(7, 3, 1)">Ошибка в публикации</div>
                    <div class="test-option" onclick="checkLessonTest(7, 3, 2)">Корректировка статьи</div>
                    <div class="test-option" onclick="checkLessonTest(7, 3, 3)">Фотография к материалу</div>
                </div>
                <div id="test-result-7-3"></div>
            </div>

            <div class="test-question">
                <p><strong>5. Как называется жанр очень краткой информационной заметки?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(7, 4, 0)">Brève</div>
                    <div class="test-option" onclick="checkLessonTest(7, 4, 1)">Reportage</div>
                    <div class="test-option" onclick="checkLessonTest(7, 4, 2)">Éditorial</div>
                    <div class="test-option" onclick="checkLessonTest(7, 4, 3)">Interview</div>
                </div>
                <div id="test-result-7-4"></div>
            </div>

            <div id="lesson-test-summary-7"></div>
        </div>
    `,
    tests: [
        { question: 0, correct: 0 },  // Аналитическая статья
        { question: 1, correct: 0 },  // Chapô
        { question: 2, correct: 0 },  // Numéroté
        { question: 3, correct: 0 },  // Эксклюзивная информация
        { question: 4, correct: 0 }   // Brève
    ]
},

// ========== УРОК 9: Переводческие стратегии ==========
8: {
    title: "Переводческие стратегии: теория и практика",
    content: `
        <div class="lesson-section">
            <h3>Traductologie: méthodes et défis du transfert interculturel</h3>
            <p>Изучение теоретических основ перевода, стратегий преодоления межъязыковых и межкультурных барьеров.</p>
            
            <div class="pronunciation-guide">
                <p><strong>🎯 Цель урока:</strong> Овладеть основными переводческими стратегиями, научиться анализировать и решать типичные проблемы перевода с французского на русский и наоборот.</p>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📚 Основные переводческие стратегии</h3>
            
            <div class="grammar-rule">
                <h4>1. Диапазон стратегий от буквализма к вольному переводу</h4>
                <div class="theory-block">
                    <p><strong>Шкала Веньюти (Venuti):</strong></p>
                    <ul>
                        <li><strong>Traduction littérale:</strong> дословный перевод с сохранением структуры</li>
                        <li><strong>Calque:</strong> буквальный перевод составных элементов</li>
                        <li><strong>Transposition:</strong> замена части речи без изменения смысла</li>
                        <li><strong>Modulation:</strong> изменение точки зрения или перспективы</li>
                        <li><strong>Équivalence:</strong> поиск культурного эквивалента</li>
                        <li><strong>Adaptation:</strong> полная культурная адаптация</li>
                    </ul>
                </div>
                
                <div class="example">
                    <p><strong>Примеры разных стратегий:</strong></p>
                    <ul>
                        <li><strong>Littérale:</strong> «C'est la vie» → «Это жизнь»</li>
                        <li><strong>Équivalence:</strong> «Il pleut des cordes» → «Льёт как из ведра»</li>
                        <li><strong>Adaptation:</strong> «Baccalauréat» → «Аттестат зрелости» (для российского контекста)</li>
                    </ul>
                </div>
            </div>

            <div class="grammar-rule">
                <h4>2. Проблемные зоны перевода</h4>
                <div class="example">
                    <p><strong>Типичные трудности:</strong></p>
                    <ul>
                        <li><strong>Faux amis:</strong> «actuellement» ≠ «актуально» (→ «в настоящее время»)</li>
                        <li><strong>Idiotismes culturels:</strong> «faire la grasse matinée» (специфическая привычка)</li>
                        <li><strong>Réalités sans équivalent:</strong> «laïcité», «terroir», «RSA»</li>
                        <li><strong>Jeux de mots:</strong> каламбуры, омонимы, паронимы</li>
                        <li><strong>Intertextualité:</strong> литературные и культурные аллюзии</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📖 Стратегии перевода специфических явлений</h3>
            
            <div class="vocabulary-list">
                ${[
                    {problem: 'Faux amis', exampleFR: 'Actuellement', exampleRU: 'В настоящее время (не актуально)', strategy: 'Проверка по контексту, словарь'},
                    {problem: 'Idiotismes', exampleFR: 'Avoir le cafard', exampleRU: 'Хандрить, быть в плохом настроении', strategy: 'Поиск культурного эквивалента'},
                    {problem: 'Réalités culturelles', exampleFR: 'Préfecture', exampleRU: 'Префектура (с пояснением)', strategy: 'Транскрипция + пояснение'},
                    {problem: 'Jeux de mots', exampleFR: 'Time is money', exampleRU: 'Время - деньги (сохранение игры)', strategy: 'Создание аналогичной игры'},
                    {problem: 'Néologismes', exampleFR: 'Ubérisation', exampleRU: 'Уберизация', strategy: 'Транскрипция/калькирование'}
                ].map(item => `
                    <div class="vocabulary-item">
                        <div class="french-word">${item.problem}</div>
                        <div class="translation">${item.exampleFR}</div>
                        <div class="transcription">${item.strategy}<br><em>→ ${item.exampleRU}</em></div>
                    </div>
                `).join('')}
            </div>

            <div class="grammar-rule">
                <h4>Перевод реалий и безэквивалентной лексики</h4>
                <div class="example">
                    <p><strong>Стратегии В.С. Виноградова:</strong></p>
                    <ul>
                        <li><strong>Транскрипция:</strong> «baguette» → «багет»</li>
                        <li><strong>Транслитерация:</strong> «Sarkozy» → «Саркози»</li>
                        <li><strong>Калькирование:</strong> «gratte-ciel» → «небоскреб»</li>
                        <li><strong>Описательный перевод:</strong> «baccalauréat» → «французский эквивалент аттестата зрелости»</li>
                        <li><strong>Приближенный перевод:</strong> «lycée» → «лицей» (с оговорками)</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>🎭 Практика перевода и анализ ошибок</h3>
            
            <div class="practice-exercise">
                <h4>🎯 Анализ переводческих решений</h4>
                <p><strong>Проанализируйте предложения и предложите варианты перевода:</strong></p>
                
                <div class="theory-block">
                    <p>1. «Il a un caractère bien trempé.»<br>
                    <strong>Ошибочный перевод:</strong> «У него хорошо отжатый характер.»<br>
                    <strong>Правильный:</strong> «У него твердый характер.»</p>
                    
                    <p>2. «C'est la cerise sur le gâteau.»<br>
                    <strong>Буквальный:</strong> «Это вишня на торте.»<br>
                    <strong>Идиоматический:</strong> «Это верх совершенства.» / «Это последняя капля.»</p>
                </div>
                
                <p><strong>Задание:</strong> Предложите стратегии перевода для следующих выражений:</p>
                <ol>
                    <li>«Faire du lèche-vitrine» (культурная специфика)</li>
                    <li>«Être au septième ciel» (универсальная метафора)</li>
                    <li>«La rentrée scolaire» (реалия французской системы)</li>
                </ol>
            </div>

            <div class="practice-exercise">
                <h4>🎯 Перевод с учетом прагматики</h4>
                <p><strong>Переведите с учетом контекста:</strong></p>
                
                <div class="exercise-item">
                    <p><strong>Исходный текст (деловое письмо):</strong><br>
                    «Nous accusons réception de votre courrier en date du 15 mars et vous prions de trouver ci-joint le document demandé.»</p>
                    
                    <p><strong>Контекст:</strong> Официальная переписка между компаниями</p>
                    
                    <p><strong>Задача:</strong> Выберите регистр и стратегию перевода, сохранив официальный тон.</p>
                </div>
            </div>
        </div>

        <div class="lesson-test">
            <h3>📝 Мини-тест</h3>

            <div class="test-question">
                <p><strong>1. Что такое "faux amis" в переводе?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(8, 0, 0)">Слова, похожие в двух языках, но с разным значением</div>
                    <div class="test-option" onclick="checkLessonTest(8, 0, 1)">Сложные для произношения слова</div>
                    <div class="test-option" onclick="checkLessonTest(8, 0, 2)">Устаревшие выражения</div>
                    <div class="test-option" onclick="checkLessonTest(8, 0, 3)">Диалектные слова</div>
                </div>
                <div id="test-result-8-0"></div>
            </div>

            <div class="test-question">
                <p><strong>2. Пример "faux amis":</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(8, 1, 0)">Actuellement ≠ Актуально (→ В настоящее время)</div>
                    <div class="test-option" onclick="checkLessonTest(8, 1, 1)">Restaurant = Ресторан</div>
                    <div class="test-option" onclick="checkLessonTest(8, 1, 2)">Hotel = Отель</div>
                    <div class="test-option" onclick="checkLessonTest(8, 1, 3)">Music = Музыка</div>
                </div>
                <div id="test-result-8-1"></div>
            </div>

            <div class="test-question">
                <p><strong>3. Как лучше перевести идиому "Il pleut des cordes"?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(8, 2, 0)">Льёт как из ведра (культурный эквивалент)</div>
                    <div class="test-option" onclick="checkLessonTest(8, 2, 1)">Идёт дождь из верёвок (буквально)</div>
                    <div class="test-option" onclick="checkLessonTest(8, 2, 2)">Очень сильный дождь (описательно)</div>
                    <div class="test-option" onclick="checkLessonTest(8, 2, 3)">Проливной дождь (нейтрально)</div>
                </div>
                <div id="test-result-8-2"></div>
            </div>

            <div class="test-question">
                <p><strong>4. Что означает стратегия "adaptation" в переводе?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(8, 3, 0)">Полная культурная адаптация к реалиям целевого языка</div>
                    <div class="test-option" onclick="checkLessonTest(8, 3, 1)">Дословный перевод</div>
                    <div class="test-option" onclick="checkLessonTest(8, 3, 2)">Замена части речи</div>
                    <div class="test-option" onclick="checkLessonTest(8, 3, 3)">Использование транскрипции</div>
                </div>
                <div id="test-result-8-3"></div>
            </div>

            <div class="test-question">
                <p><strong>5. Как перевести "boulangerie" с учётом культурных различий?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(8, 4, 0)">Булочная-пекарня (с пояснением специфики)</div>
                    <div class="test-option" onclick="checkLessonTest(8, 4, 1)">Просто "булочная"</div>
                    <div class="test-option" onclick="checkLessonTest(8, 4, 2)">Хлебный магазин</div>
                    <div class="test-option" onclick="checkLessonTest(8, 4, 3)">Пекарня</div>
                </div>
                <div id="test-result-8-4"></div>
            </div>

            <div id="lesson-test-summary-8"></div>
        </div>
    `,
    tests: [
        { question: 0, correct: 0 },  // Слова, похожие но с разным значением
        { question: 1, correct: 0 },  // Actuellement ≠ Актуально
        { question: 2, correct: 0 },  // Льёт как из ведра
        { question: 3, correct: 0 },  // Полная культурная адаптация
        { question: 4, correct: 0 }   // Булочная-пекарня с пояснением
    ]
},

// ========== УРОК 10: Методология изучения языков ==========
9: {
    title: "Методология изучения иностранных языков",
    content: `
        <div class="lesson-section">
            <h3>Méthodologie de l'apprentissage des langues: approches scientifiques</h3>
            <p>Изучение современных методов, стратегий и техник изучения иностранных языков с опорой на научные исследования в области лингвистики, психологии и нейронаук.</p>
            
            <div class="pronunciation-guide">
                <p><strong>🎯 Цель урока:</strong> Освоить эффективные методики изучения языков, научиться создавать индивидуальную стратегию обучения и оптимизировать процесс достижения языковых целей.</p>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📚 Научные основы изучения языков</h3>
            
            <div class="grammar-rule">
                <h4>1. Когнитивные процессы при изучении языка</h4>
                <div class="theory-block">
                    <p><strong>Ключевые концепции из психолингвистики:</strong></p>
                    <ul>
                        <li><strong>Input Hypothesis (Krashen):</strong> понимание сообщения, немного превышающего текущий уровень</li>
                        <li><strong>Output Hypothesis (Swain):</strong> необходимость продуцирования речи для активации языковых механизмов</li>
                        <li><strong>Interlanguage (Selinker):</strong> промежуточная система между родным и целевым языком</li>
                        <li><strong>Noticing Hypothesis (Schmidt):</strong> осознанное внимание к языковым формам</li>
                        <li><strong>Automaticity:</strong> автоматизация языковых навыков через практику</li>
                    </ul>
                </div>
                
                <div class="example">
                    <p><strong>Применение теорий на практике:</strong></p>
                    <ul>
                        <li><strong>Comprehensible Input:</strong> чтение адаптированной литературы, просмотр фильмов с субтитрами</li>
                        <li><strong>Pushed Output:</strong> ведение дневника на французском, участие в языковых клубах</li>
                        <li><strong>Noticing Activities:</strong> выделение грамматических конструкций в текстах, сравнение с родным языком</li>
                        <li><strong>Fluency Development:</strong> таймированные упражнения, повторение фраз с увеличением скорости</li>
                    </ul>
                </div>
            </div>

            <div class="grammar-rule">
                <h4>2. Стратегии обучения и их эффективность</h4>
                <div class="example">
                    <p><strong>Доказательно-эффективные стратегии (по исследованиям):</strong></p>
                    <ul>
                        <li><strong>Spaced Repetition:</strong> интервальные повторения (Anki, Quizlet)</li>
                        <li><strong>Retrieval Practice:</strong> активное вспоминание информации</li>
                        <li><strong>Interleaving:</strong> смешивание разных типов заданий</li>
                        <li><strong>Elaboration:</strong> установление связей с уже известным</li>
                        <li><strong>Dual Coding:</strong> сочетание вербальной и визуальной информации</li>
                        <li><strong>Metacognitive Strategies:</strong> планирование, мониторинг, оценка своего обучения</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📖 Методики для разных языковых навыков</h3>
            
            <div class="vocabulary-list">
                ${[
                    {skill: 'Vocabulaire', method: 'Метод интервальных повторений', tool: 'Anki, Memrise', effectiveness: 'Высокая для долговременного запоминания'},
                    {skill: 'Compréhension orale', method: 'Экстенсивное аудирование', tool: 'Podcasts, аудиокниги', effectiveness: 'Улучшает распознавание речи на слух'},
                    {skill: 'Expression orale', method: 'Метод тени (shadowing)', tool: 'Повторение за носителями', effectiveness: 'Развитие произношения и беглости'},
                    {skill: 'Compréhension écrite', method: 'Чтение с удовольствием', tool: 'Литература по интересам', effectiveness: 'Расширение словарного запаса'},
                    {skill: 'Expression écrite', method: 'Свободное письмо', tool: 'Языковой дневник', effectiveness: 'Развитие письменной речи'}
                ].map(item => `
                    <div class="vocabulary-item">
                        <div class="french-word">${item.skill}</div>
                        <div class="translation">${item.method}</div>
                        <div class="transcription"><strong>Инструменты:</strong> ${item.tool}<br><strong>Эффективность:</strong> ${item.effectiveness}</div>
                    </div>
                `).join('')}
            </div>

            <div class="grammar-rule">
                <h4>Индивидуализация подхода к обучению</h4>
                <div class="example">
                    <p><strong>Факторы, влияющие на эффективность обучения:</strong></p>
                    <ul>
                        <li><strong>Learning Style:</strong> визуал, аудиал, кинестетик</li>
                        <li><strong>Motivation Type:</strong> инструментальная vs интегративная мотивация</li>
                        <li><strong>Personality Factors:</strong> экстраверсия/интроверсия, толерантность к неоднозначности</li>
                        <li><strong>Previous Language Experience:</strong> знание других языков</li>
                        <li><strong>Age Factor:</strong> преимущества и ограничения разных возрастов</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>🎭 Создание индивидуальной программы обучения</h3>
            
            <div class="practice-exercise">
                <h4>🎯 Анализ собственных стратегий обучения</h4>
                <p><strong>Проведите метакогнитивный анализ:</strong></p>
                
                <div class="theory-block">
                    <p><strong>Вопросы для самоанализа:</strong></p>
                    <ol>
                        <li>Какие методы я использую сейчас для изучения французского?</li>
                        <li>Какие из них наиболее эффективны для меня? Почему?</li>
                        <li>Сколько времени я трачу на активное vs пассивное обучение?</li>
                        <li>Как я проверяю свой прогресс?</li>
                        <li>Какие аспекты языка вызывают наибольшие трудности?</li>
                    </ol>
                </div>
                
                <p><strong>Практическое задание:</strong> Создайте таблицу SWOT-анализа вашего текущего подхода к изучению французского:</p>
                <ul>
                    <li><strong>Strengths</strong> (сильные стороны)</li>
                    <li><strong>Weaknesses</strong> (слабые стороны)</li>
                    <li><strong>Opportunities</strong> (возможности для улучшения)</li>
                    <li><strong>Threats</strong> (препятствия, риски)</li>
                </ul>
            </div>

            <div class="practice-exercise">
                <h4>🎯 Разработка индивидуального учебного плана</h4>
                <p><strong>Создайте персональную программу на месяц:</strong></p>
                
                <div class="exercise-item">
                    <p><strong>Шаблон SMART-целей:</strong></p>
                    <div class="theory-block">
                        <p><strong>Specific:</strong> Конкретная цель (например: "Выучить 200 слов по теме 'бизнес'")<br>
                        <strong>Measurable:</strong> Измеримость (тест в конце месяца)<br>
                        <strong>Achievable:</strong> Достижимость (30 минут в день)<br>
                        <strong>Relevant:</strong> Релевантность (нужно для работы)<br>
                        <strong>Time-bound:</strong> Ограниченность по времени (1 месяц)</p>
                    </div>
                </div>

                <div class="exercise-item">
                    <p><strong>Еженедельный план (пример):</strong></p>
                    <div class="theory-block">
                        <p><strong>Понедельник:</strong> Грамматика (30 мин) + Аудирование (20 мин)<br>
                        <strong>Вторник:</strong> Лексика (30 мин) + Чтение (20 мин)<br>
                        <strong>Среда:</strong> Разговорная практика (40 мин) + Письмо (10 мин)<br>
                        <strong>Четверг:</strong> Повторение (30 мин) + Подкаст (20 мин)<br>
                        <strong>Пятница:</strong> Игровое обучение (40 мин)<br>
                        <strong>Суббота:</strong> Культурное погружение (фильм/сериал 60 мин)<br>
                        <strong>Воскресенье:</strong> Отдых/спонтанная практика</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="lesson-section">
            <h3>📊 Технологии и ресурсы для изучения</h3>
            
            <div class="vocabulary-list">
                ${[
                    {category: 'Приложения', examples: 'Anki, Duolingo, Babbel, Memrise', use: 'Систематическое изучение, повторение'},
                    {category: 'Подкасты', examples: 'Coffee Break French, InnerFrench, Français Authentique', use: 'Аудирование, произношение'},
                    {category: 'Соцсети', examples: 'Instagram (@frenchwords), Twitter (#langtwt), YouTube', use: 'Ежедневная практика, мотивация'},
                    {category: 'Языковой обмен', examples: 'Tandem, HelloTalk, iTalki', use: 'Разговорная практика с носителями'},
                    {category: 'Литература', examples: 'Адаптированные книги, параллельные тексты', use: 'Чтение, расширение словаря'}
                ].map(item => `
                    <div class="vocabulary-item">
                        <div class="french-word">${item.category}</div>
                        <div class="translation">${item.examples}</div>
                        <div class="transcription"><strong>Использование:</strong> ${item.use}</div>
                    </div>
                `).join('')}
            </div>

            <div class="grammar-rule">
                <h4>Преодоление языковых барьеров и плато</h4>
                <div class="example">
                    <p><strong>Стратегии преодоления плато на продвинутом уровне:</strong></p>
                    <ul>
                        <li><strong>Смена фокуса:</strong> переход от грамматики к прагматике</li>
                        <li><strong>Иммерсивный подход:</strong> создание франкоязычной среды</li>
                        <li><strong>Микрообучение:</strong> короткие, но частые сессии</li>
                        <li><strong>Перекрестное обучение:</strong> изучение через хобби и интересы</li>
                        <li><strong>Teaching Others:</strong> объяснение материала другим</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="lesson-test">
            <h3>📝 Мини-тест</h3>

            <div class="test-question">
                <p><strong>1. Что такое "Input Hypothesis" (гипотеза ввода) по Крашену?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(9, 0, 0)">Понимание сообщения, немного превышающего текущий уровень</div>
                    <div class="test-option" onclick="checkLessonTest(9, 0, 1)">Грамматические объяснения перед практикой</div>
                    <div class="test-option" onclick="checkLessonTest(9, 0, 2)">Заучивание диалогов наизусть</div>
                    <div class="test-option" onclick="checkLessonTest(9, 0, 3)">Использование только аутентичных материалов</div>
                </div>
                <div id="test-result-9-0"></div>
            </div>

            <div class="test-question">
                <p><strong>2. Какая методика наиболее эффективна для запоминания лексики согласно исследованиям?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(9, 1, 0)">Интервальные повторения (spaced repetition)</div>
                    <div class="test-option" onclick="checkLessonTest(9, 1, 1)">Многократное переписывание слов</div>
                    <div class="test-option" onclick="checkLessonTest(9, 1, 2)">Заучивание списков слов</div>
                    <div class="test-option" onclick="checkLessonTest(9, 1, 3)">Использование только в контексте</div>
                </div>
                <div id="test-result-9-1"></div>
            </div>

            <div class="test-question">
                <p><strong>3. Что означает акроним SMART в постановке целей?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(9, 2, 0)">Specific, Measurable, Achievable, Relevant, Time-bound</div>
                    <div class="test-option" onclick="checkLessonTest(9, 2, 1)">Simple, Moderate, Active, Regular, Timely</div>
                    <div class="test-option" onclick="checkLessonTest(9, 2, 2)">Strategic, Meaningful, Attainable, Realistic, Targeted</div>
                    <div class="test-option" onclick="checkLessonTest(9, 2, 3)">Systematic, Manageable, Applicable, Reasonable, Trackable</div>
                </div>
                <div id="test-result-9-2"></div>
            </div>

            <div class="test-question">
                <p><strong>4. Что такое "метод тени" (shadowing) в изучении языка?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(9, 3, 0)">Повторение за носителем с минимальной задержкой</div>
                    <div class="test-option" onclick="checkLessonTest(9, 3, 1)">Изучение языка в тени дерева</div>
                    <div class="test-option" onclick="checkLessonTest(9, 3, 2)">Запоминание через визуальные образы</div>
                    <div class="test-option" onclick="checkLessonTest(9, 3, 3)">Обучение во сне</div>
                </div>
                <div id="test-result-9-3"></div>
            </div>

            <div class="test-question">
                <p><strong>5. Что такое "языковое плато" и как его преодолеть?</strong></p>
                <div class="test-options">
                    <div class="test-option" onclick="checkLessonTest(9, 4, 0)">Период замедления прогресса, преодолевается сменой методов</div>
                    <div class="test-option" onclick="checkLessonTest(9, 4, 1)">Начальный этап изучения языка</div>
                    <div class="test-option" onclick="checkLessonTest(9, 4, 2)">Пик языковых способностей</div>
                    <div class="test-option" onclick="checkLessonTest(9, 4, 3)">Отсутствие мотивации к учебе</div>
                </div>
                <div id="test-result-9-4"></div>
            </div>

            <div id="lesson-test-summary-9"></div>
        </div>
    `,
    tests: [
        { question: 0, correct: 0 },  // Понимание сообщения, немного превышающего текущий уровень
        { question: 1, correct: 0 },  // Интервальные повторения
        { question: 2, correct: 0 },  // Specific, Measurable, Achievable, Relevant, Time-bound
        { question: 3, correct: 0 },  // Повторение за носителем
        { question: 4, correct: 0 }   // Период замедления прогресса
    ]
},
        // Итоговый тест для продвинутого курса
10: {
    isTest: true,
    title: "Итоговый тест продвинутого курса французского языка",
    description: "Тест охватывает все темы курса: от субъюнктива и синтаксиса до литературного анализа и методологии изучения языка.",
    questions: [
        {
            id: 0,
            question: "1. В каком контексте использование Subjonctif imparfait наиболее уместно?",
            options: [
                "В SMS-сообщении другу",
                "В научной статье по биологии",
                "В историческом романе XIX века",
                "В инструкции к бытовой технике"
            ],
            correct: 2,
            lesson: 0,
            explanation: "Subjonctif imparfait используется преимущественно в литературном и высоком стиле, особенно в классической литературе."
        },
        {
            id: 1,
            question: "2. Какая пара предложений демонстрирует разницу между субъективным мнением и объективной констатацией?",
            options: [
                "\"Je veux qu'il vienne\" / \"Il veut venir\"",
                "\"Je pense qu'il viendra\" / \"Je pense qu'il vienne\"",
                "\"Il faut partir\" / \"On doit partir\"",
                "\"J'espère qu'il viendra\" / \"Je sais qu'il viendra\""
            ],
            correct: 1,
            lesson: 0,
            explanation: "Subjonctif после \"penser\" выражает личное мнение, в то время как indicatif указывает на объективную информацию."
        },
        {
            id: 2,
            question: "3. Что такое 'période circulaire' в синтаксисе французского языка?",
            options: [
                "Предложение, которое начинается и заканчивается одинаково",
                "Конструкция, возвращающаяся к начальной идее в конце",
                "Фраза с инверсией в середине",
                "Предложение, состоящее только из круговых конструкций"
            ],
            correct: 1,
            lesson: 1,
            explanation: "Période circulaire характеризуется возвращением к исходной мысли, создавая эффект завершенности."
        },
        {
            id: 3,
            question: "4. Какой эффект создает инверсия сложного подлежащего во французском предложении?",
            options: [
                "Упрощает понимание для иностранцев",
                "Создает эффект напряженного ожидания (suspens)",
                "Делает предложение более разговорным",
                "Уменьшает формальность высказывания"
            ],
            correct: 1,
            lesson: 1,
            explanation: "Инверсия подлежащего создает напряженное ожидание и подчеркивает важность субъекта."
        },
        {
            id: 4,
            question: "5. Какие синонимы называются 'stylistiques'?",
            options: [
                "Синонимы, которые абсолютно идентичны по значению",
                "Синонимы, принадлежащие разным стилистическим регистрам",
                "Синонимы, используемые только в поэзии",
                "Синонимы, которые взаимозаменяемы в любом контексте"
            ],
            correct: 1,
            lesson: 2,
            explanation: "Стилистические синонимы различаются не значением, а регистром употребления."
        },
        {
            id: 5,
            question: "6. Какое слово наиболее уместно в академическом тексте: 'Les chercheurs ont _____ une nouvelle particule'?",
            options: [
                "trouvé",
                "découvert",
                "déniché",
                "repéré"
            ],
            correct: 1,
            lesson: 2,
            explanation: "'Découvert' подразумевает научное открытие, в то время как остальные варианты слишком разговорные."
        },
        {
            id: 6,
            question: "7. Какой дискурсивный маркер используется для введения примеров?",
            options: [
                "en revanche",
                "à titre d'exemple",
                "par conséquent",
                "cependant"
            ],
            correct: 1,
            lesson: 3,
            explanation: "'À titre d'exemple' - стандартный маркер для введения иллюстративного материала."
        },
        {
            id: 7,
            question: "8. Какая стратегия аргументации используется в конструкции 'Certes A, mais justement B'?",
            options: [
                "Полное отрицание точки зрения собеседника",
                "Использование уступки как усиления собственного аргумента",
                "Нейтральное сравнение двух позиций",
                "Простое противопоставление"
            ],
            correct: 1,
            lesson: 3,
            explanation: "'Justement' превращает уступку в дополнительный аргумент в пользу своей позиции."
        },
        {
            id: 8,
            question: "9. Какой стилистический регистр характерен для классической французской литературы?",
            options: [
                "Familier",
                "Courant",
                "Littéraire",
                "Argotique"
            ],
            correct: 2,
            lesson: 4,
            explanation: "Литературный регистр отличается богатой лексикой, сложным синтаксисом и стилистическими фигурами."
        },
        {
            id: 9,
            question: "10. Какое выражение является примером вербальной перифразы в высоком регистре для 'il est mort'?",
            options: [
                "Il a claqué",
                "Il a rendu l'âme",
                "Il a crevé",
                "Il est décédé"
            ],
            correct: 1,
            lesson: 4,
            explanation: "'Rendre l'âme' - литературная перифраза, характерная для высокого стиля."
        },
        {
            id: 10,
            question: "11. Что означает идиома 'mettre tous ses œufs dans le même panier'?",
            options: [
                "Быть очень осторожным",
                "Концентрировать все ресурсы в одном месте",
                "Разнообразить свои инвестиции",
                "Быть щедрым и делиться"
            ],
            correct: 1,
            lesson: 5,
            explanation: "Идиома описывает рискованную стратегию концентрации всех ресурсов в одном месте."
        },
        {
            id: 11,
            question: "12. Какая идиома содержит историческую отсылку к англо-французским отношениям?",
            options: [
                "avoir le cafard",
                "filer à l'anglaise",
                "mettre son grain de sel",
                "coûter les yeux de la tête"
            ],
            correct: 1,
            lesson: 5,
            explanation: "'Filer à l'anglaise' отражает исторический стереотип о британской склонности к незаметному уходу."
        },
        {
            id: 12,
            question: "13. Что такое 'analepse' в нарратологии?",
            options: [
                "Предвосхищение будущих событий",
                "Возвращение к событиям прошлого",
                "Пропуск временного отрезка",
                "Замедление повествования"
            ],
            correct: 1,
            lesson: 6,
            explanation: "Analepse - это возвращение к прошлым событиям, флешбэк."
        },
        {
            id: 13,
            question: "14. Что такое 'chapô' в журналистике?",
            options: [
                "Заголовок статьи",
                "Краткое введение под заголовком",
                "Иллюстрация к материалу",
                "Подпись автора"
            ],
            correct: 1,
            lesson: 7,
            explanation: "Chapô - это краткий анонс или введение, размещаемое под заголовком статьи."
        },
        {
            id: 14,
            question: "15. Какая переводческая стратегия используется для культурно-специфических реалий, не имеющих эквивалента?",
            options: [
                "Дословный перевод",
                "Транскрипция или транслитерация",
                "Полное опущение",
                "Замена нейтральным словом"
            ],
            correct: 1,
            lesson: 8,
            explanation: "Для безэквивалентной лексики часто используется транскрипция с пояснением."
        }
    ],
    
    // Функция для проверки теста
    checkTest: function(selectedAnswers) {
        let correctCount = 0;
        const results = [];
        const lessonStats = {};
        
        this.questions.forEach((question, index) => {
            const isCorrect = (selectedAnswers[index] === question.correct);
            if (isCorrect) correctCount++;
            
            // Статистика по урокам
            const lessonNum = question.lesson;
            if (!lessonStats[lessonNum]) {
                lessonStats[lessonNum] = { total: 0, correct: 0 };
            }
            lessonStats[lessonNum].total++;
            if (isCorrect) lessonStats[lessonNum].correct++;
            
            results.push({
                question: question.text,
                selected: question.options[selectedAnswers[index]] || "Нет ответа",
                correct: question.options[question.correct],
                isCorrect: isCorrect,
                explanation: question.explanation,
                lesson: `Урок ${lessonNum + 1}`
            });
        });
        
        const score = Math.round((correctCount / this.questions.length) * 100);
        
        // Определение уровня по результатам
        let level = "";
        if (score >= 90) level = "Отлично! Уровень C2";
        else if (score >= 75) level = "Хорошо! Уровень C1";
        else if (score >= 60) level = "Удовлетворительно! Уровень B2+";
        else if (score >= 40) level = "Нужно повторить материал! Уровень B2";
        else level = "Рекомендуется повторить курс!";
        
        return {
            score: score,
            correctCount: correctCount,
            totalQuestions: this.questions.length,
            level: level,
            lessonStats: lessonStats,
            results: results
        };
    }
},
    
    // Функция для проверки теста
    checkTest: function(selectedAnswers) {
        let correctCount = 0;
        const results = [];
        
        this.questions.forEach((question, index) => {
            const isCorrect = (selectedAnswers[index] === question.correct);
            if (isCorrect) correctCount++;
            
            results.push({
                question: question.text,
                selected: question.options[selectedAnswers[index]],
                correct: question.options[question.correct],
                isCorrect: isCorrect,
                explanation: question.explanation
            });
        });
        
        const score = Math.round((correctCount / this.questions.length) * 100);
        
        return {
            score: score,
            correctCount: correctCount,
            totalQuestions: this.questions.length,
            results: results
        };
    }
}
        }
    