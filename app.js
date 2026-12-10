const translations = {
  en: {
    lang: "en", title: "Personal Learning Profile", privacy: "Private by design · Your answers stay in this browser",
    welcomeTag: "A PERSONAL LEARNING STUDY", welcomeTitle: "Find the way you learn best.", welcomeText: "A thoughtful space to explore your preferences, habits, and the conditions that help you understand and remember. This is not a test: there are no right answers, scores, or learner types.", promises: ["About 10–15 minutes", "Skip anything, change answers anytime", "Your answers stay on this device"], start: "Begin your reflection",
    sections: ["General preferences", "Learning methods", "Your workflow", "Difficulties", "Motivation", "Retention", "Practical learning", "Real situations", "Your strategy"],
    sectionPrefix: "SECTION", questionPrefix: "QUESTION", multiHint: "Choose as many as feel right. There is no need to find a perfect answer.", singleHint: "Choose the closest fit, or leave this unanswered if none feel right.", textHint: "Write as much or as little as you like. You can leave this blank.", other: "Something else", otherPlaceholder: "Tell us what you have in mind…", unsure: "Not sure / it depends", comment: "OPTIONAL NOTE", commentPlaceholder: "Anything you'd like to add about this answer…", back: "Back", next: "Next", finish: "Finish", skip: "Skip question", doneTag: "REFLECTION COMPLETE", doneTitle: "Your learning profile is yours.", doneText: "Your responses are ready as a private plain-text file. Nothing has been sent anywhere. You can still go back and change any answer before downloading.", download: "Download TXT Results", answered: "answered", unanswered: "unanswered", review: "Review answers", restart: "Start over",
    noAnswer: "(No answer provided)", answerLabel: "Answer:", commentLabel: "Note:",
    pools: {
      environment: ["Quiet, private space", "Soft background noise", "A lively place with people around", "It varies by task"],
      pace: ["Slowly, with time to absorb", "At a steady, self-chosen pace", "Quickly, with a clear goal", "It depends on the topic"],
      guidance: ["Explore independently first", "Have a clear guide from the start", "Alternate between both", "I am not sure"],
      social: ["Alone", "One-to-one with someone", "A small group", "It changes from time to time"],
      formats: ["Reading and written explanations", "Listening to someone explain", "Watching a video or demonstration", "Trying it out myself"],
      senses: ["Read", "Listen", "Watch", "Experiment", "Observe someone else", "Combine several formats"],
      learning: ["A concrete example", "A clear explanation of the idea", "A challenge to solve", "A project with a real outcome", "A demonstration", "Teaching it to someone else"],
      balance: ["Mostly practical, with just enough theory", "A fairly even mix", "Mostly theory, then practice", "Depends on what I am learning"],
      frequency: ["Once, then move on", "Return to it a few times", "Practice until it feels familiar", "Use it in different contexts", "Depends on the material"],
      sequence: ["Theory → Practice → Review", "Example → Explanation → Practice", "Problem → Research → Solution", "Practice → Find gaps → Learn the theory", "Explore freely → Get structure → Apply", "I have my own sequence"],
      feel: ["Natural and comfortable", "Useful, but takes effort", "Difficult or ineffective", "I have not tried this"],
      obstacles: ["Too much theory without examples", "Unclear or incomplete explanations", "Too much information at once", "Repetitive exercises", "Not enough hands-on practice", "Difficulty getting started", "Distractions or interruptions", "I am not sure"],
      focus: ["Noise or interruptions", "Too many details at once", "Unclear goals", "Long sessions without a break", "Repetition without a purpose", "Worrying about making mistakes", "Usually I can stay focused"],
      sessions: ["Under 20 minutes", "20–40 minutes", "40–60 minutes", "More than an hour", "It depends on my energy"],
      break: ["Every 15–20 minutes", "About every half hour", "About once an hour", "When I notice my focus dropping", "I prefer not to plan breaks"],
      motivators: ["Seeing visible progress", "Curiosity about the topic", "A useful real-world outcome", "A clear deadline", "Encouragement from someone", "Finishing small tasks"],
      deadline: ["It helps me focus", "It creates pressure that can help or hinder", "It makes learning harder", "I work better without one", "It depends on the deadline"],
      retention: ["Applying it to a real task", "Explaining it in my own words", "Writing or drawing notes", "Returning to it over time", "Connecting it to something I know", "Seeing several examples"],
      notes: ["Short written summaries", "Diagrams or visual notes", "Examples and worked steps", "Digital notes I can search", "Notes do not help me much", "It depends"],
      practical: ["Follow a worked example", "Try a guided exercise", "Solve a challenge independently", "Build something realistic", "Experiment without instructions"],
      mistakes: ["Mistakes help me understand", "I learn from them if I can review why", "They can be frustrating without guidance", "It depends on the stakes"],
      instructions: ["Detailed steps", "A few hints, then freedom", "A goal and room to experiment", "A worked example first", "Different amounts at different stages"],
      support: ["A simpler explanation", "A small worked example", "Step-by-step guidance", "More practice with feedback", "A break, then another attempt", "Talking it through with someone"],
      starting: ["Look for a beginner-friendly overview", "Find a concrete example", "Try something and see what happens", "Ask someone where to begin", "Break it into smaller questions"],
      stuck: ["Try a different approach", "Look up a hint or example", "Take a short break", "Ask someone for help", "Move on and return later"],
      weekLater: ["A quick refresher and practice", "Rebuild it from a small example", "Review my notes", "Explain it aloud again", "Use it in a real task"],
      noScore: ["There are no right or wrong answers.", "This is not a personality or intelligence test.", "You can skip any question.", "Everything stays in this browser."]
    },
    questions: [
      { type:"multi", pool:"environment", other:true, unsure:true },
      { type:"single", pool:"pace", unsure:true },
      { type:"single", pool:"guidance", unsure:true },
      { type:"single", pool:"social", unsure:true },
      { type:"multi", pool:"formats", other:true, unsure:true },
      { type:"multi", pool:"senses", other:true, unsure:true },
      { type:"single", pool:"learning", unsure:true },
      { type:"multi", pool:"learning", other:true, unsure:true },
      { type:"single", pool:"balance", unsure:true },
      { type:"multi", pool:"learning", other:true, unsure:true },
      { type:"single", pool:"sequence", other:true, unsure:true },
      { type:"multi", pool:"feel", other:true, unsure:true },
      { type:"text" },
      { type:"multi", pool:"obstacles", other:true },
      { type:"multi", pool:"focus", other:true, unsure:true },
      { type:"single", pool:"sessions", unsure:true },
      { type:"single", pool:"break", other:true, unsure:true },
      { type:"multi", pool:"motivators", other:true, unsure:true },
      { type:"single", pool:"deadline", unsure:true },
      { type:"multi", pool:"retention", other:true, unsure:true },
      { type:"single", pool:"frequency", unsure:true },
      { type:"multi", pool:"notes", other:true },
      { type:"single", pool:"support", unsure:true },
      { type:"single", pool:"practical", unsure:true },
      { type:"single", pool:"mistakes", unsure:true },
      { type:"single", pool:"instructions", unsure:true },
      { type:"multi", pool:"practical", other:true, unsure:true },
      { type:"single", pool:"starting", unsure:true },
      { type:"single", pool:"support", other:true, unsure:true },
      { type:"single", pool:"support", other:true, unsure:true },
      { type:"single", pool:"stuck", other:true, unsure:true },
      { type:"single", pool:"weekLater", other:true, unsure:true },
      { type:"text" }, { type:"text" }, { type:"text" }, { type:"text" }, { type:"text" },
      { type:"text" }, { type:"text" }, { type:"text" }, { type:"text" }, { type:"text" },
      { type:"text" }, { type:"text" }, { type:"text" }
    ],
    prompts: [
      "What kind of environment helps you feel comfortable enough to learn?",
      "What pace usually works best when you are learning something new?",
      "When you begin an unfamiliar subject, how much guidance do you prefer?",
      "How do you generally prefer to learn: alone or with other people?",
      "Which ways of receiving information tend to work well for you?",
      "Which activities help you understand a new idea? Choose all that apply.",
      "When a new concept is introduced, what helps it make sense first?",
      "Which learning methods would you like to have more often?",
      "What balance of explanation and hands-on work feels most useful?",
      "How do you feel about learning by explaining or teaching something to another person?",
      "Which sequence feels most natural when learning a new skill?",
      "How do these different learning sequences feel to you? Select any that fit.",
      "Describe your own preferred order for learning something unfamiliar, if you have one.",
      "What tends to make learning difficult for you?",
      "What most often interrupts your concentration while learning?",
      "How long does a focused study session usually work well for you?",
      "How often do you prefer to take a break during a learning session?",
      "What helps you stay motivated to continue learning?",
      "How do deadlines affect your learning?",
      "What helps new information stay with you?",
      "How useful is repetition when you are learning something?",
      "What kinds of notes, if any, are useful to you?",
      "How much practical work do you usually want while learning a topic?",
      "What kind of practical exercise feels most engaging?",
      "How do mistakes and debugging affect your learning?",
      "How much instruction do you want when doing a practical task?",
      "When do practical tasks start to feel overwhelming or unhelpful?",
      "You encounter a completely unfamiliar technical topic. What would you do first?",
      "You understand the theory but cannot implement it. What would help you next?",
      "You can solve a problem but cannot explain why the solution works. What might you do?",
      "You have been stuck on an exercise for a long time. What would you most likely do next?",
      "You learned something, but a week later you cannot remember it. What would help?",
      "What does your ideal learning process look like, from beginning to feeling confident?",
      "If you could change one thing about traditional education, what would it be?",
      "What do you absolutely dislike or want less of in a learning experience?",
      "What helps you understand a complicated topic?",
      "What would you like to have more of when you learn?",
      "What would you like to have less of when you learn?",
      "How do you know that you have genuinely understood something?",
      "What does a helpful explanation look or sound like to you?",
      "Is there anything else about how you learn that you would like to share?",
      "When you need to remember something over a long period, what works for you?",
      "What kind of feedback helps you improve without discouraging you?",
      "How do you prefer to choose what to learn next?",
      "Anything else you would like your personal learning profile to reflect?"
    ]
  },
  ru: {
    lang: "ru", title: "Индивидуальный профиль обучения", privacy: "Конфиденциально · Ответы остаются в этом браузере",
    welcomeTag: "ИССЛЕДОВАНИЕ ИНДИВИДУАЛЬНОГО ОБУЧЕНИЯ", welcomeTitle: "Найдите свой способ учиться.", welcomeText: "Это пространство, чтобы спокойно исследовать ваши предпочтения, привычки и условия, которые помогают понимать и запоминать. Это не тест: здесь нет правильных ответов, баллов или типов учащихся.", promises: ["Около 10–15 минут", "Можно пропускать и менять ответы", "Ответы остаются на этом устройстве"], start: "Начать исследование",
    sections: ["Общие предпочтения", "Методы обучения", "Ваш процесс", "Трудности", "Мотивация", "Запоминание", "Практика", "Ситуации", "Ваша стратегия"],
    sectionPrefix: "РАЗДЕЛ", questionPrefix: "ВОПРОС", multiHint: "Выберите всё, что вам подходит. Необязательно искать идеальный ответ.", singleHint: "Выберите наиболее близкий вариант или оставьте вопрос без ответа.", textHint: "Напишите столько, сколько хочется. Можно оставить поле пустым.", other: "Свой вариант", otherPlaceholder: "Напишите, что вы имеете в виду…", unsure: "Не уверен(а) / зависит от ситуации", comment: "ДОПОЛНИТЕЛЬНО", commentPlaceholder: "Можно добавить комментарий к ответу…", back: "Назад", next: "Далее", finish: "Завершить", skip: "Пропустить вопрос", doneTag: "РАЗМЫШЛЕНИЕ ЗАВЕРШЕНО", doneTitle: "Ваш профиль обучения — только ваш.", doneText: "Ответы готовы к сохранению в приватный текстовый файл. Ничего никуда не отправлялось. Перед скачиванием вы можете вернуться и изменить любой ответ.", download: "Скачать результаты TXT", answered: "с ответом", unanswered: "без ответа", review: "Проверить ответы", restart: "Начать заново",
    noAnswer: "(Ответ не указан)", answerLabel: "Ответ:", commentLabel: "Комментарий:",
    pools: {
      environment: ["Тихое уединённое место", "Негромкий фоновый шум", "Оживлённое место, где есть люди", "Зависит от задачи"],
      pace: ["Медленно, чтобы успевать осмыслить", "В ровном, удобном мне темпе", "Быстро, с чёткой целью", "Зависит от темы"],
      guidance: ["Сначала самостоятельно разобраться", "С самого начала иметь понятное руководство", "Чередовать самостоятельную работу и руководство", "Не уверен(а)"],
      social: ["В одиночестве", "Один на один с кем-то", "В небольшой группе", "Время от времени по-разному"],
      formats: ["Чтение и письменные объяснения", "Устное объяснение", "Видео или демонстрация", "Самостоятельные пробы"],
      senses: ["Читать", "Слушать", "Смотреть", "Пробовать на практике", "Наблюдать за кем-то", "Сочетать несколько форматов"],
      learning: ["Конкретный пример", "Понятное объяснение идеи", "Задача для решения", "Проект с реальным результатом", "Демонстрация", "Объяснить это кому-то"],
      balance: ["В основном практика и немного теории", "Примерно поровну", "Сначала теория, потом практика", "Зависит от того, что изучаю"],
      frequency: ["Один раз и двигаться дальше", "Возвращаться к материалу несколько раз", "Практиковаться, пока не станет привычно", "Применять в разных ситуациях", "Зависит от материала"],
      sequence: ["Теория → Практика → Повторение", "Пример → Объяснение → Практика", "Задача → Поиск информации → Решение", "Практика → Поиск пробелов → Теория", "Свободное изучение → Структура → Применение", "У меня есть свой порядок"],
      feel: ["Естественно и комфортно", "Полезно, но требует усилий", "Сложно или неэффективно", "Не пробовал(а)"],
      obstacles: ["Много теории без примеров", "Непонятные или неполные объяснения", "Слишком много информации сразу", "Однообразные упражнения", "Недостаток практики", "Трудно начать", "Отвлечения и помехи", "Не уверен(а)"],
      focus: ["Шум или помехи", "Слишком много деталей сразу", "Непонятные цели", "Долгие занятия без перерыва", "Повторение без цели", "Страх ошибиться", "Обычно мне удаётся сосредоточиться"],
      sessions: ["Меньше 20 минут", "20–40 минут", "40–60 минут", "Больше часа", "Зависит от уровня энергии"],
      break: ["Каждые 15–20 минут", "Примерно каждые полчаса", "Примерно раз в час", "Когда замечаю, что внимание ослабевает", "Предпочитаю не планировать перерывы"],
      motivators: ["Видимый прогресс", "Интерес к теме", "Практическая польза", "Чёткий срок", "Поддержка другого человека", "Завершение небольших задач"],
      deadline: ["Помогают сосредоточиться", "Создают давление, которое может как помочь, так и помешать", "Мешают учиться", "Лучше работаю без них", "Зависит от срока"],
      retention: ["Применение в реальной задаче", "Объяснение своими словами", "Записи или схемы", "Возвращение к материалу со временем", "Связь с тем, что уже знаю", "Несколько разных примеров"],
      notes: ["Краткие письменные итоги", "Схемы или визуальные заметки", "Примеры с разбором шагов", "Цифровые заметки с поиском", "Заметки мне мало помогают", "Зависит от ситуации"],
      practical: ["Разобрать готовый пример", "Выполнить упражнение с подсказками", "Самостоятельно решить задачу", "Создать что-то реалистичное", "Экспериментировать без инструкций"],
      mistakes: ["Ошибки помогают понять", "Помогают, если можно разобрать причину", "Без поддержки они расстраивают", "Зависит от цены ошибки"],
      instructions: ["Подробные шаги", "Несколько подсказок, а затем свобода", "Цель и возможность экспериментировать", "Сначала готовый пример", "Разная степень свободы на разных этапах"],
      support: ["Более простое объяснение", "Небольшой разобранный пример", "Пошаговое руководство", "Больше практики с обратной связью", "Перерыв и новая попытка", "Обсудить с кем-нибудь"],
      starting: ["Найти обзор для начинающих", "Найти конкретный пример", "Попробовать и посмотреть, что получится", "Спросить, с чего начать", "Разбить тему на небольшие вопросы"],
      stuck: ["Попробовать другой подход", "Найти подсказку или пример", "Немного отдохнуть", "Попросить о помощи", "Перейти к другому и вернуться позже"],
      weekLater: ["Кратко повторить и попрактиковаться", "Восстановить знания на небольшом примере", "Посмотреть заметки", "Ещё раз объяснить вслух", "Применить в реальной задаче"],
      noScore: ["Здесь нет правильных или неправильных ответов.", "Это не тест личности или интеллекта.", "Любой вопрос можно пропустить.", "Ответы остаются в этом браузере."]
    },
    questions: [
      {type:"multi",pool:"environment",other:true,unsure:true},{type:"single",pool:"pace",unsure:true},{type:"single",pool:"guidance",unsure:true},{type:"single",pool:"social",unsure:true},{type:"multi",pool:"formats",other:true,unsure:true},{type:"multi",pool:"senses",other:true,unsure:true},{type:"single",pool:"learning",unsure:true},{type:"multi",pool:"learning",other:true,unsure:true},{type:"single",pool:"balance",unsure:true},{type:"multi",pool:"learning",other:true,unsure:true},{type:"single",pool:"sequence",other:true,unsure:true},{type:"multi",pool:"feel",other:true,unsure:true},{type:"text"},{type:"multi",pool:"obstacles",other:true},{type:"multi",pool:"focus",other:true,unsure:true},{type:"single",pool:"sessions",unsure:true},{type:"single",pool:"break",other:true,unsure:true},{type:"multi",pool:"motivators",other:true,unsure:true},{type:"single",pool:"deadline",unsure:true},{type:"multi",pool:"retention",other:true,unsure:true},{type:"single",pool:"frequency",unsure:true},{type:"multi",pool:"notes",other:true},{type:"single",pool:"support",unsure:true},{type:"single",pool:"practical",unsure:true},{type:"single",pool:"mistakes",unsure:true},{type:"single",pool:"instructions",unsure:true},{type:"multi",pool:"practical",other:true,unsure:true},{type:"single",pool:"starting",unsure:true},{type:"single",pool:"support",other:true,unsure:true},{type:"single",pool:"support",other:true,unsure:true},{type:"single",pool:"stuck",other:true,unsure:true},{type:"single",pool:"weekLater",other:true,unsure:true},
      ...Array.from({length:13},()=>({type:"text"}))
    ],
    prompts: [
      "Какая обстановка помогает вам чувствовать себя комфортно во время учёбы?",
      "Какой темп обычно подходит вам при изучении новой темы?",
      "Когда вы начинаете изучать незнакомую тему, сколько руководства вам нужно?",
      "Как вам обычно удобнее учиться: одному или с другими людьми?",
      "Какие способы подачи информации вам обычно подходят?",
      "Какие действия помогают вам понять новую идею? Можно выбрать несколько.",
      "Что помогает в первую очередь разобраться в новой концепции?",
      "Каких способов обучения вам хотелось бы больше?",
      "Какой баланс объяснений и практики кажется вам наиболее полезным?",
      "Как вам обучение через объяснение или преподавание материала другому человеку?",
      "Какая последовательность кажется наиболее естественной при изучении нового навыка?",
      "Как вам даются разные последовательности обучения? Выберите всё подходящее.",
      "Опишите свой порядок изучения незнакомого, если он у вас есть.",
      "Что обычно затрудняет обучение?",
      "Что чаще всего мешает сосредоточиться во время учёбы?",
      "Какая продолжительность занятия с концентрацией обычно вам подходит?",
      "Как часто вам хочется делать перерыв во время занятия?",
      "Что помогает вам сохранять мотивацию и продолжать учиться?",
      "Как сроки влияют на ваше обучение?",
      "Что помогает новой информации надолго остаться в памяти?",
      "Насколько полезно повторение при изучении нового?",
      "Какие заметки, если вообще какие-либо, вам помогают?",
      "Сколько практики вам обычно хочется во время изучения темы?",
      "Какие практические задания кажутся вам наиболее увлекательными?",
      "Как ошибки и отладка влияют на ваше обучение?",
      "Сколько инструкций вам нужно при выполнении практического задания?",
      "В какой момент практические задания становятся слишком сложными или бесполезными?",
      "Вы столкнулись с совершенно незнакомой технической темой. Что сделаете сначала?",
      "Вы понимаете теорию, но не можете применить её. Что поможет дальше?",
      "Вы можете решить задачу, но не можете объяснить, почему решение работает. Что предпримете?",
      "Вы долго не можете решить упражнение. Что, скорее всего, сделаете дальше?",
      "Вы изучили тему, но через неделю не можете её вспомнить. Что поможет?",
      "Как выглядит ваш идеальный процесс обучения — от начала до уверенного понимания?",
      "Что бы вы изменили в традиционном образовании, если бы могли?",
      "Что вам совершенно не нравится в обучении или чего хотелось бы меньше?",
      "Что помогает вам разобраться в сложной теме?",
      "Чего вам хотелось бы больше в процессе обучения?",
      "Чего вам хотелось бы меньше в процессе обучения?",
      "Как вы понимаете, что действительно разобрались в теме?",
      "Как выглядит или звучит полезное для вас объяснение?",
      "Хотите ли вы добавить что-нибудь о том, как вы учитесь?",
      "Что помогает вам помнить информацию долгое время?",
      "Какая обратная связь помогает вам улучшаться, не отбивая желание учиться?",
      "Как вы предпочитаете выбирать, что изучать дальше?",
      "Что ещё вы хотели бы отразить в своём индивидуальном профиле обучения?"
    ]
  },
  ko: {
    lang: "ko", title: "개인 학습 프로필", privacy: "개인정보 보호 우선 · 답변은 이 브라우저에만 저장됩니다",
    welcomeTag: "나만의 학습 방식 알아보기", welcomeTitle: "나에게 맞는 학습 방식을 찾아보세요.", welcomeText: "이 공간은 나의 학습 취향과 습관, 이해하고 기억하는 데 도움이 되는 환경을 차분히 살펴보기 위한 곳입니다. 시험이 아니며 정답, 점수, 학습자 유형은 없습니다.", promises: ["약 10~15분 소요", "언제든 건너뛰거나 답변 변경 가능", "답변은 이 기기에만 저장"], start: "나의 학습 방식 살펴보기",
    sections: ["일반적인 선호", "학습 방법", "학습 흐름", "어려움", "동기와 집중", "기억과 복습", "실습 학습", "상황별 질문", "나만의 전략"],
    sectionPrefix: "섹션", questionPrefix: "질문", multiHint: "해당하는 항목을 모두 선택하세요. 꼭 맞는 답을 찾을 필요는 없습니다.", singleHint: "가장 가까운 항목을 선택하거나, 맞는 답이 없다면 비워 두세요.", textHint: "원하는 만큼 작성하세요. 비워 두어도 괜찮습니다.", other: "직접 입력", otherPlaceholder: "생각하신 내용을 적어 주세요…", unsure: "잘 모르겠음 / 상황에 따라 다름", comment: "추가 메모 (선택)", commentPlaceholder: "답변에 덧붙이고 싶은 내용이 있나요?…", back: "이전", next: "다음", finish: "완료", skip: "질문 건너뛰기", doneTag: "성찰 완료", doneTitle: "나만의 학습 프로필이 준비되었습니다.", doneText: "답변을 비공개 텍스트 파일로 저장할 수 있습니다. 답변은 어디에도 전송되지 않았습니다. 다운로드 전에 돌아가서 답변을 수정할 수도 있습니다.", download: "TXT 결과 다운로드", answered: "답변 완료", unanswered: "미답변", review: "답변 검토", restart: "처음부터 다시",
    noAnswer: "(답변 없음)", answerLabel: "답변:", commentLabel: "메모:",
    pools: {
      environment: ["조용하고 혼자 있을 수 있는 공간", "잔잔한 배경 소음이 있는 곳", "사람들이 있는 활기찬 장소", "과제에 따라 다름"],
      pace: ["천천히 생각하며", "내가 정한 일정한 속도로", "뚜렷한 목표를 두고 빠르게", "주제에 따라 다름"],
      guidance: ["먼저 혼자 탐색하기", "처음부터 명확한 안내 받기", "혼자 탐색과 안내를 번갈아 하기", "잘 모르겠음"],
      social: ["혼자", "한 사람과 함께", "소규모 그룹", "때에 따라 다름"],
      formats: ["읽기와 글로 된 설명", "누군가의 설명 듣기", "영상이나 시연 보기", "직접 해보기"],
      senses: ["읽기", "듣기", "보기", "직접 실험하기", "다른 사람을 관찰하기", "여러 방식을 함께 사용하기"],
      learning: ["구체적인 예시", "개념에 대한 명확한 설명", "풀어 볼 문제", "실제 결과물이 있는 프로젝트", "시연", "다른 사람에게 가르치기"],
      balance: ["필요한 이론만 배우고 대부분 실습", "이론과 실습을 비슷하게", "이론을 먼저 충분히 배우고 실습", "배우는 내용에 따라 다름"],
      frequency: ["한 번 익히고 다음으로 넘어가기", "몇 차례 다시 살펴보기", "익숙해질 때까지 연습하기", "다양한 상황에서 사용하기", "내용에 따라 다름"],
      sequence: ["이론 → 실습 → 복습", "예시 → 설명 → 실습", "문제 → 조사 → 해결", "실습 → 부족한 점 찾기 → 이론 학습", "자유롭게 탐색 → 체계적인 설명 → 적용", "나만의 순서가 있음"],
      feel: ["자연스럽고 편안함", "유용하지만 노력이 필요함", "어렵거나 효과가 없음", "해 본 적 없음"],
      obstacles: ["예시가 부족한 이론 위주의 설명", "불분명하거나 부족한 설명", "한꺼번에 너무 많은 정보", "반복적인 연습 문제", "직접 해볼 기회 부족", "시작하기 어려움", "방해 요소나 주변 소음", "잘 모르겠음"],
      focus: ["소음이나 방해", "한꺼번에 너무 많은 세부 내용", "불분명한 목표", "쉬지 않고 이어지는 긴 학습", "목적 없는 반복", "실수에 대한 걱정", "대체로 집중을 잘 유지함"],
      sessions: ["20분 미만", "20~40분", "40~60분", "1시간 이상", "에너지에 따라 다름"],
      break: ["15~20분마다", "약 30분마다", "약 1시간마다", "집중력이 떨어지는 것을 느낄 때", "휴식 시간을 미리 정하지 않는 편"],
      motivators: ["눈에 보이는 진전", "주제에 대한 호기심", "실생활에 쓸 수 있는 결과", "명확한 마감일", "누군가의 격려", "작은 과제 완료하기"],
      deadline: ["집중하는 데 도움이 됨", "도움이 되기도 부담이 되기도 함", "학습을 더 어렵게 함", "마감 없이 할 때 더 잘함", "마감에 따라 다름"],
      retention: ["실제 과제에 적용하기", "내 말로 설명하기", "메모나 그림으로 정리하기", "시간을 두고 다시 보기", "이미 아는 내용과 연결하기", "여러 예시 살펴보기"],
      notes: ["짧은 글로 요약하기", "도표나 시각적 메모", "예시와 풀이 과정", "검색할 수 있는 디지털 메모", "메모는 큰 도움이 되지 않음", "상황에 따라 다름"],
      practical: ["풀이 예시 따라 해보기", "안내가 있는 연습 문제", "혼자 도전하는 문제", "실제와 비슷한 결과물 만들기", "안내 없이 자유롭게 실험하기"],
      mistakes: ["실수는 이해에 도움이 됨", "왜 틀렸는지 돌아볼 수 있으면 도움 됨", "안내가 없으면 답답할 수 있음", "상황에 따라 다름"],
      instructions: ["자세한 단계별 안내", "몇 가지 힌트 후 자유롭게 하기", "목표만 정하고 자유롭게 실험하기", "먼저 풀이 예시 보기", "단계에 따라 다른 안내 방식"],
      support: ["더 쉬운 설명", "간단한 풀이 예시", "단계별 안내", "피드백이 있는 추가 연습", "잠시 쉬고 다시 시도하기", "누군가와 이야기해 보기"],
      starting: ["초보자용 개요 찾아보기", "구체적인 예시 찾아보기", "직접 시도해 보기", "어디서 시작할지 물어보기", "작은 질문으로 나누기"],
      stuck: ["다른 방법 시도하기", "힌트나 예시 찾아보기", "잠시 쉬기", "누군가에게 도움 요청하기", "다른 일을 하고 나중에 다시 하기"],
      weekLater: ["간단히 복습하고 연습하기", "작은 예시로 다시 만들어 보기", "메모 다시 읽기", "소리 내어 다시 설명하기", "실제 과제에 사용하기"],
      noScore: ["정답이나 오답은 없습니다.", "성격이나 지능을 평가하는 검사가 아닙니다.", "원하는 질문은 건너뛸 수 있습니다.", "답변은 이 브라우저에만 저장됩니다."]
    },
    questions: [
      {type:"multi",pool:"environment",other:true,unsure:true},{type:"single",pool:"pace",unsure:true},{type:"single",pool:"guidance",unsure:true},{type:"single",pool:"social",unsure:true},{type:"multi",pool:"formats",other:true,unsure:true},{type:"multi",pool:"senses",other:true,unsure:true},{type:"single",pool:"learning",unsure:true},{type:"multi",pool:"learning",other:true,unsure:true},{type:"single",pool:"balance",unsure:true},{type:"multi",pool:"learning",other:true,unsure:true},{type:"single",pool:"sequence",other:true,unsure:true},{type:"multi",pool:"feel",other:true,unsure:true},{type:"text"},{type:"multi",pool:"obstacles",other:true},{type:"multi",pool:"focus",other:true,unsure:true},{type:"single",pool:"sessions",unsure:true},{type:"single",pool:"break",other:true,unsure:true},{type:"multi",pool:"motivators",other:true,unsure:true},{type:"single",pool:"deadline",unsure:true},{type:"multi",pool:"retention",other:true,unsure:true},{type:"single",pool:"frequency",unsure:true},{type:"multi",pool:"notes",other:true},{type:"single",pool:"support",unsure:true},{type:"single",pool:"practical",unsure:true},{type:"single",pool:"mistakes",unsure:true},{type:"single",pool:"instructions",unsure:true},{type:"multi",pool:"practical",other:true,unsure:true},{type:"single",pool:"starting",unsure:true},{type:"single",pool:"support",other:true,unsure:true},{type:"single",pool:"support",other:true,unsure:true},{type:"single",pool:"stuck",other:true,unsure:true},{type:"single",pool:"weekLater",other:true,unsure:true},
      ...Array.from({length:13},()=>({type:"text"}))
    ],
    prompts: [
      "어떤 환경에서 편안하게 학습할 수 있나요?",
      "새로운 내용을 배울 때 어떤 속도가 잘 맞나요?",
      "낯선 주제를 시작할 때 어느 정도의 안내가 필요한가요?",
      "보통 혼자 공부하는 것과 다른 사람들과 공부하는 것 중 어느 쪽을 선호하나요?",
      "어떤 정보 전달 방식이 잘 맞나요?",
      "새로운 개념을 이해하는 데 어떤 활동이 도움이 되나요? 모두 선택할 수 있습니다.",
      "새로운 개념을 처음 접할 때 무엇이 이해에 가장 도움이 되나요?",
      "어떤 학습 방법을 더 자주 경험하고 싶나요?",
      "설명과 직접 해보는 활동은 어느 정도 비율이 좋나요?",
      "다른 사람에게 설명하거나 가르치면서 배우는 방식은 어떤가요?",
      "새로운 기술을 배울 때 어떤 순서가 가장 자연스럽게 느껴지나요?",
      "여러 학습 순서가 본인에게 어떻게 느껴지나요? 해당 항목을 선택하세요.",
      "낯선 내용을 배울 때 선호하는 순서가 있다면 설명해 주세요.",
      "무엇이 학습을 어렵게 만드나요?",
      "학습 중 집중을 가장 자주 방해하는 것은 무엇인가요?",
      "한 번 집중해서 공부할 때 어느 정도 시간이 적당한가요?",
      "학습 중 어느 정도 간격으로 쉬고 싶나요?",
      "학습을 계속 이어가게 하는 동기는 무엇인가요?",
      "마감일은 학습에 어떤 영향을 주나요?",
      "새로운 정보를 오래 기억하는 데 무엇이 도움이 되나요?",
      "반복 학습은 새로운 내용을 익히는 데 얼마나 도움이 되나요?",
      "어떤 메모 방식이 도움이 되나요?",
      "한 주제를 배우는 동안 어느 정도의 실습을 원하나요?",
      "어떤 실습 활동이 가장 흥미롭게 느껴지나요?",
      "실수와 디버깅은 학습에 어떤 영향을 주나요?",
      "실습 과제를 할 때 어느 정도의 안내가 필요한가요?",
      "실습이 언제 부담스럽거나 도움이 되지 않게 되나요?",
      "완전히 낯선 기술 주제를 만났습니다. 가장 먼저 무엇을 하나요?",
      "이론은 이해했지만 직접 구현할 수 없습니다. 무엇이 도움이 될까요?",
      "문제는 풀 수 있지만 왜 해결되는지 설명할 수 없습니다. 어떻게 하시겠어요?",
      "연습 문제를 오랫동안 풀지 못하고 있습니다. 다음에 무엇을 할 것 같나요?",
      "배운 내용을 일주일 뒤에 기억하지 못합니다. 무엇이 도움이 될까요?",
      "시작부터 자신감이 생길 때까지, 이상적인 학습 과정은 어떤 모습인가요?",
      "전통적인 교육에서 한 가지를 바꿀 수 있다면 무엇을 바꾸고 싶나요?",
      "학습에서 정말 싫거나 줄이고 싶은 것은 무엇인가요?",
      "복잡한 내용을 이해하는 데 무엇이 도움이 되나요?",
      "학습할 때 무엇이 더 많았으면 좋겠나요?",
      "학습할 때 무엇이 줄었으면 좋겠나요?",
      "무언가를 제대로 이해했다는 것을 어떻게 알 수 있나요?",
      "도움이 되는 설명은 어떤 모습이나 방식인가요?",
      "자신의 학습 방식에 대해 더 나누고 싶은 내용이 있나요?",
      "오랫동안 기억해야 할 내용을 익힐 때 어떤 방법이 효과적인가요?",
      "의욕을 꺾지 않으면서 발전에 도움이 되는 피드백은 어떤 것인가요?",
      "다음에 무엇을 배울지 어떻게 정하는 편인가요?",
      "개인 학습 프로필에 더 담고 싶은 내용이 있나요?"
    ]
  }
};

const app = document.querySelector("#app");
const privacyNote = document.querySelector("#privacy-note");
let language = "en";
let started = false;
let current = 0;
let complete = false;
let answers = translations.en.questions.map(() => ({ selected: [], labels: {}, custom: "", text: "", comment: "" }));
let presentations = translations.en.questions.map(() => null);

const sectionStarts = [0, 5, 10, 13, 15, 19, 22, 27, 32];
const sectionEnds = [5, 10, 13, 15, 19, 22, 27, 32, 45];
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
const t = () => translations[language];
const getSection = (index) => sectionStarts.findIndex((start, i) => index >= start && index < sectionEnds[i]);
const isAnswered = (answer) => Boolean(answer.text.trim() || answer.selected.length || answer.custom.trim());

function render() {
  document.documentElement.lang = language;
  document.title = t().title;
  privacyNote.textContent = t().privacy;
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });
  if (!started) renderWelcome();
  else if (complete) renderCompletion();
  else renderQuestion();
}

function renderWelcome() {
  const copy = t();
  app.innerHTML = `<section class="screen welcome">
    <div class="eyebrow">${escapeHTML(copy.welcomeTag)}</div>
    <h1>${escapeHTML(copy.welcomeTitle)}</h1>
    <p class="welcome-copy">${escapeHTML(copy.welcomeText)}</p>
    <div class="promise-row">${copy.promises.map((item) => `<span>${escapeHTML(item)}</span>`).join("")}</div>
    <button class="primary-button" type="button" data-action="start">${escapeHTML(copy.start)} <span class="arrow">↗</span></button>
  </section>`;
}

function renderQuestion() {
  const copy = t();
  const section = getSection(current);
  const question = copy.questions[current];
  const answer = answers[current];
  const options = question.pool ? copy.pools[question.pool] : [];
  presentations[current] = {
    prompt: copy.prompts[current], section: copy.sections[section],
    sectionPrefix: copy.sectionPrefix, answerLabel: copy.answerLabel,
    commentLabel: copy.commentLabel, other: copy.other, unsure: copy.unsure,
    noAnswer: copy.noAnswer, options
  };
  const progress = Math.round(((current + 1) / copy.questions.length) * 100);
  const choices = options.map((label, index) => optionMarkup(label, `o${index}`, answer, question.type)).join("");
  const other = question.other ? optionMarkup(copy.other, "__other", answer, question.type) : "";
  const unsure = question.unsure ? optionMarkup(copy.unsure, "__unsure", answer, question.type) : "";
  app.innerHTML = `<section class="screen assessment">
    <div class="assessment-top">
      <div class="section-label">${escapeHTML(copy.sectionPrefix)} ${String(section + 1).padStart(2, "0")} · ${escapeHTML(copy.sections[section])}</div>
      <div class="question-count">${current + 1} / ${copy.questions.length}</div>
    </div>
    <div class="progress-track" role="progressbar" aria-label="${escapeHTML(copy.questionPrefix)} ${current + 1}" aria-valuenow="${current + 1}" aria-valuemin="1" aria-valuemax="${copy.questions.length}"><div class="progress-fill" style="width:${progress}%"></div></div>
    <nav class="section-nav" aria-label="${escapeHTML(copy.sectionPrefix)} navigation">
      ${copy.sections.map((name, index) => `<button type="button" class="section-tab ${index === section ? "active" : ""}" data-section="${index}" aria-current="${index === section ? "step" : "false"}">${String(index + 1).padStart(2, "0")} ${escapeHTML(name)}</button>`).join("")}
    </nav>
    <article class="question-card">
      <div class="question-meta"><span class="spark">✳</span>${escapeHTML(copy.questionPrefix)} ${String(current + 1).padStart(2, "0")}</div>
      <h2>${escapeHTML(copy.prompts[current])}</h2>
      ${question.type === "text"
        ? `<p class="hint">${escapeHTML(copy.textHint)}</p><textarea class="answer-field" data-field="text" placeholder="${escapeHTML(copy.textHint)}">${escapeHTML(answer.text)}</textarea>`
        : `<p class="hint">${escapeHTML(question.type === "multi" ? copy.multiHint : copy.singleHint)}</p><div class="options ${question.type === "multi" ? "multi" : ""}">${choices}${other}${unsure}</div>
          ${question.other ? `<input class="other-field" data-field="custom" type="text" value="${escapeHTML(answer.custom)}" placeholder="${escapeHTML(copy.otherPlaceholder)}" aria-label="${escapeHTML(copy.otherPlaceholder)}" ${answer.selected.includes("__other") ? "" : "hidden"}>` : ""}`}
      <div class="comment-wrap">
        <label class="comment-label" for="comment">${escapeHTML(copy.comment)}</label>
        <textarea id="comment" class="comment-field" data-field="comment" placeholder="${escapeHTML(copy.commentPlaceholder)}">${escapeHTML(answer.comment)}</textarea>
      </div>
    </article>
    <div class="question-footer">
      <button type="button" class="text-button" data-action="skip">${escapeHTML(copy.skip)} ↗</button>
      <div class="nav-actions">
        <button type="button" class="secondary-button" data-action="back" ${current === 0 ? "disabled" : ""}>← ${escapeHTML(copy.back)}</button>
        <button type="button" class="primary-button next-button" data-action="next">${escapeHTML(current === copy.questions.length - 1 ? copy.finish : copy.next)} <span class="arrow">→</span></button>
      </div>
    </div>
  </section>`;
}

function optionMarkup(label, value, answer, type) {
  const selected = answer.selected.includes(value);
  return `<button type="button" class="option ${selected ? "selected" : ""}" data-option="${escapeHTML(value)}" aria-pressed="${selected}" role="${type === "multi" ? "checkbox" : "radio"}"><span class="choice-mark" aria-hidden="true"></span><span>${escapeHTML(label)}</span></button>`;
}

function renderCompletion() {
  const copy = t();
  const count = answers.filter(isAnswered).length;
  app.innerHTML = `<section class="screen completion">
    <div class="completion-icon" aria-hidden="true">✓</div>
    <div class="eyebrow">${escapeHTML(copy.doneTag)}</div>
    <h1>${escapeHTML(copy.doneTitle)}</h1>
    <p>${escapeHTML(copy.doneText)}</p>
    <div class="answered-note">${count} ${escapeHTML(copy.answered)} · ${answers.length - count} ${escapeHTML(copy.unanswered)}</div>
    <button type="button" class="primary-button" data-action="download">${escapeHTML(copy.download)} <span class="arrow">↓</span></button>
    <button type="button" class="text-button" data-action="review">← ${escapeHTML(copy.review)}</button>
    <button type="button" class="text-button" data-action="restart">${escapeHTML(copy.restart)}</button>
  </section>`;
}

function moveTo(index) {
  current = Math.max(0, Math.min(index, t().questions.length - 1));
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function advance() {
  if (current === t().questions.length - 1) {
    complete = true;
    render();
  } else moveTo(current + 1);
}

function exportTxt() {
  const copy = t();
  const date = new Intl.DateTimeFormat(language === "ru" ? "ru-RU" : language === "ko" ? "ko-KR" : "en-GB", {
    dateStyle: "long", timeStyle: "short"
  }).format(new Date());
  const lines = [`# ${copy.title.toLocaleUpperCase(language)}`, `Date: ${date}`, ""];
  copy.sections.forEach((section, sectionIndex) => {
    lines.push(`${copy.sectionPrefix.toLocaleUpperCase(language)} ${String(sectionIndex + 1).padStart(2, "0")}: ${section.toLocaleUpperCase(language)}`, "");
    for (let index = sectionStarts[sectionIndex]; index < sectionEnds[sectionIndex]; index += 1) {
      const question = copy.questions[index];
      const answer = answers[index];
      const selected = answer.selected.map((value) => {
        if (value === "__other") {
          const label = answer.labels[value] || presentations[index]?.other || copy.other;
          return answer.custom.trim() ? `${label}: ${answer.custom.trim()}` : label;
        }
        if (value === "__unsure") return answer.labels[value] || presentations[index]?.unsure || copy.unsure;
        return answer.labels[value] || (question.pool ? (presentations[index]?.options || copy.pools[question.pool])[Number(value.slice(1))] : value);
      });
      const response = question.type === "text" ? (answer.text.trim() ? [answer.text.trim()] : []) : selected;
      const presentation = presentations[index];
      lines.push(`Q${index + 1}. ${presentation?.prompt || copy.prompts[index]}`, "", presentation?.answerLabel || copy.answerLabel);
      lines.push(...(response.length ? response.map((item) => `- ${item}`) : [`- ${copy.noAnswer}`]));
      if (answer.comment.trim()) lines.push("", `${presentation?.commentLabel || copy.commentLabel} ${answer.comment.trim()}`);
      lines.push("");
    }
  });
  lines.push("END OF ASSESSMENT", "");
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `personal-learning-profile-${new Date().toISOString().slice(0, 10)}.txt`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

app.addEventListener("input", (event) => {
  const field = event.target.dataset.field;
  if (field) answers[current][field] = event.target.value;
});

app.addEventListener("click", (event) => {
  const sectionButton = event.target.closest("[data-section]");
  if (sectionButton) return moveTo(sectionStarts[Number(sectionButton.dataset.section)]);
  const option = event.target.closest("[data-option]");
  if (option) {
    const value = option.dataset.option;
    const selected = answers[current].selected;
    if (selected.includes(value)) {
      answers[current].selected = selected.filter((item) => item !== value);
      delete answers[current].labels[value];
    } else {
      if (t().questions[current].type === "single") {
        answers[current].labels = {};
        answers[current].selected = [value];
      } else answers[current].selected = [...selected, value];
      const question = t().questions[current];
      answers[current].labels[value] = value === "__other" ? t().other
        : value === "__unsure" ? t().unsure
          : t().pools[question.pool][Number(value.slice(1))];
    }
    render();
    return;
  }
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "start") { started = true; current = 0; render(); }
  else if (action === "back") moveTo(current - 1);
  else if (action === "next") advance();
  else if (action === "skip") advance();
  else if (action === "download") exportTxt();
  else if (action === "review") { complete = false; moveTo(0); }
  else if (action === "restart") {
    answers = translations.en.questions.map(() => ({ selected: [], labels: {}, custom: "", text: "", comment: "" }));
    presentations = translations.en.questions.map(() => null);
    current = 0; complete = false; started = false; render();
  }
});

document.querySelector(".language-switch").addEventListener("click", (event) => {
  const button = event.target.closest("[data-lang]");
  if (!button) return;
  language = button.dataset.lang;
  render();
});

render();
