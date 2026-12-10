// Astro questions (ru), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Что такое файл компонента .astro?",
    "options": [
      "Чистый клиентский JavaScript-компонент на классах",
      "CSS-файл, обрабатываемый Tailwind",
      "Компонент, объединяющий серверный скрипт frontmatter и шаблон, похожий на HTML, в одном файле",
      "JSON-файл конфигурации для сборки"
    ],
    "correctIndex": 2,
    "explanation": "Файл .astro имеет необязательный блок frontmatter вверху и шаблон ниже него, и он рендерится в HTML на сервере.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Что делает разделитель frontmatter --- в файле .astro?",
    "options": [
      "Отмечает клиентский скриптовый бандл",
      "Определяет блок пользовательских свойств CSS",
      "Объявляет пользовательский элемент веб-компонента",
      "Отмечает TypeScript/JavaScript, выполняющийся только на сервере и не отправляемый в браузер"
    ],
    "correctIndex": 3,
    "explanation": "Код между двумя разделителями --- выполняется один раз при сборке или обработке запроса, поэтому вычисленные там переменные попадают в шаблон, а сам код остаётся на стороне сервера.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Где могут находиться файлы компонентов .astro для повторного использования?",
    "options": [
      "Обычно в src/components/, откуда они импортируются и используются как HTML-теги в других шаблонах",
      "Только в папке public/",
      "Только внутри node_modules",
      "Только как точки входа index"
    ],
    "correctIndex": 0,
    "explanation": "Astro не предписывает конкретную папку, но src/components/ — обычное место, а компоненты импортируются по пути.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "components",
      "project-structure"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Как компонент .astro получает пропсы?",
    "options": [
      "Через хук useProps в стиле React",
      "Через Astro.props, который обычно деструктурируется во frontmatter",
      "Через пропсы window.location",
      "Только через CSS-переменные"
    ],
    "correctIndex": 1,
    "explanation": "Astro.props — это объект атрибутов, переданных родителем; идиоматично выполнять деструктуризацию const { title } = Astro.props.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Как типизировать пропсы компонента .astro?",
    "options": [
      "Добавить объект propTypes в шаблон",
      "Аннотировать каждый HTML-атрибут",
      "Использовать JSDoc на закрывающем теге",
      "Экспортировать interface Props во frontmatter и деструктурировать Astro.props"
    ],
    "correctIndex": 3,
    "explanation": "Экспорт interface Props даёт проверку типов для пропсов, принимаемых компонентом.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Каково содержимое <slot /> по умолчанию, если дочерние элементы не переданы?",
    "options": [
      "При сборке выбрасывается ошибка",
      "Печатается слово slot",
      "Рендерится запасное содержимое, записанное между тегами слота",
      "Ничего никогда не может быть отрендерено"
    ],
    "correctIndex": 2,
    "explanation": "Любая разметка внутри <slot>...</slot> служит запасным вариантом и показывается, когда родитель не передаёт дочерние элементы.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Как именованный слот работает в Astro?",
    "options": [
      "Родитель использует именованный импорт для каждого слота",
      "Дочерний элемент устанавливает slot='name', а компонент рендерит его в <slot name='name' />",
      "Имя слота должно совпадать с CSS-классом",
      "Именованные слоты требуют клиентской гидратации"
    ],
    "correctIndex": 1,
    "explanation": "Именованные слоты позволяют макету размещать содержимое заголовка, подвала или боковой панели в отдельных областях.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Как компонент может проверить, был ли предоставлен слот?",
    "options": [
      "С помощью Astro.slots.has('name') во frontmatter",
      "С помощью CSS-селектора :has на слоте",
      "С помощью document.querySelector('slot')",
      "Слоты нельзя обнаружить"
    ],
    "correctIndex": 0,
    "explanation": "Astro.slots.has() возвращает логическое значение, поэтому компонент может условно рендерить обёртки.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Что по умолчанию происходит с выражениями {value} в разметке .astro?",
    "options": [
      "Значение всегда рендерится как сырой HTML",
      "Значение отправляется клиенту для гидратации",
      "Значение вставляется в HTML и экранируется, чтобы помочь предотвратить внедрение разметки",
      "Выражения работают только внутри скриптов"
    ],
    "correctIndex": 2,
    "explanation": "Astro экранирует вывод выражений; используйте set:html явно, когда сырой HTML нужен намеренно.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Что делает директива set:html?",
    "options": [
      "Экранирует HTML-сущности в строке",
      "Загружает внешний файл скрипта",
      "Устанавливает кодировку страницы",
      "Рендерит строку как сырой HTML внутри элемента без экранирования"
    ],
    "correctIndex": 3,
    "explanation": "set:html отключает экранирование, поэтому его следует использовать только с доверенной разметкой из-за риска XSS.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Что делает <Fragment> в шаблоне .astro?",
    "options": [
      "Группирует несколько элементов, не добавляя обёрточный элемент в вывод",
      "Создаёт границу shadow DOM",
      "Загружает клиентский компонент",
      "Повторяет свои дочерние элементы 100 раз"
    ],
    "correctIndex": 0,
    "explanation": "Fragment полезен в результатах getStaticPaths и как обёртка слота; он не создаёт собственный узел DOM.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Какое утверждение правильно описывает архитектуру островов в Astro?",
    "options": [
      "Каждый компонент по умолчанию является клиентским островом",
      "Страницы состоят в основном из статического HTML, а JavaScript для гидратации отправляется только интерактивным островам",
      "JavaScript выполняется только на сервере",
      "Вся страница — один корень гидратации, как в SPA"
    ],
    "correctIndex": 1,
    "explanation": "Острова сохраняют большую часть страницы как HTML без JavaScript и гидратируют только интерактивные компоненты, отмеченные клиентскими директивами.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Почему обычные компоненты .astro по умолчанию не отправляют JavaScript?",
    "options": [
      "Потому что Astro запрещает скрипты",
      "Потому что они преобразуются в изображения",
      "Потому что браузер их отключает",
      "Потому что они полностью рендерятся на сервере в обычный HTML без нужды в клиентском рантайме"
    ],
    "correctIndex": 3,
    "explanation": "Без клиентской директивы код фреймворка не отправляется, что сохраняет малый вес начальной загрузки страницы.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "components",
      "islands-and-hydration"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Что должно произойти, прежде чем React-компонент можно будет использовать с клиентской директивой в Astro?",
    "options": [
      "Переименовать его в .astro",
      "Добавить его в папку public",
      "Установить рендерер интеграции React и добавить его в astro.config",
      "Обернуть его в Fragment"
    ],
    "correctIndex": 2,
    "explanation": "Компонентам фреймворков нужна их интеграция, например @astrojs/react, прежде чем директивы гидратации заработают.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "configuration"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Каковы требования к пропсам, передаваемым гидратируемому компоненту фреймворка?",
    "options": [
      "Они могут содержать живые функции и узлы DOM",
      "Они должны быть сериализуемыми, так как встраиваются в HTML страницы для клиента",
      "Они должны быть CSS-переменными",
      "Функции вызываются на сервере после гидратации"
    ],
    "correctIndex": 1,
    "explanation": "Пропсы островов пересекают границу сервер/клиент как сериализованные данные, поэтому функции и экземпляры классов передавать нельзя.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Какова основная цель Astro?",
    "options": [
      "Создание сайтов с акцентом на контент, которые по умолчанию отправляют HTML, а JavaScript — только там, где нужна интерактивность",
      "Создание нативных мобильных приложений",
      "Запуск базы данных в браузере",
      "Замена CSS для всех стилей"
    ],
    "correctIndex": 0,
    "explanation": "Astro — это веб-фреймворк, оптимизированный для контентных сайтов, блогов, документации и маркетинговых страниц, которым нужно мало JS или не нужно вовсе.",
    "docUrl": "https://docs.astro.build/en/concepts/why-astro/",
    "topics": [
      "islands-and-hydration",
      "project-structure"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Что делает client:load?",
    "options": [
      "Гидратирует только при прокрутке в область видимости",
      "Полностью пропускает серверный рендеринг",
      "Гидратирует компонент сразу при загрузке страницы",
      "Откладывает гидратацию до бездействия браузера"
    ],
    "correctIndex": 2,
    "explanation": "client:load — это немедленный вариант, подходящий для меню навигации или поля поиска, нужных сразу.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Что делает client:idle?",
    "options": [
      "Гидратирует до разбора любого HTML",
      "Никогда не гидратирует без взаимодействия",
      "Работает только в мобильных сетях",
      "Гидратирует компонент после загрузки страницы, когда браузер переходит в бездействие"
    ],
    "correctIndex": 3,
    "explanation": "client:idle использует requestIdleCallback, чтобы некритичные виджеты не конкурировали с первой отрисовкой.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Что делает client:visible?",
    "options": [
      "Гидратирует компонент, когда он прокручивается в область просмотра",
      "Гидратирует, когда вкладка становится видимой",
      "Гидратирует только при наведении",
      "Гидратирует только для пользователей экранных дикторов"
    ],
    "correctIndex": 0,
    "explanation": "client:visible наблюдает за элементом с помощью IntersectionObserver и гидратирует его при приближении к области видимости.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Что требует client:media?",
    "options": [
      "Только ширину области просмотра в пикселях",
      "Строку медиа-запроса, и гидратация происходит при совпадении запроса",
      "Запрос разрешения пользователя",
      "Регистрацию service worker"
    ],
    "correctIndex": 1,
    "explanation": "Например, client:media='(max-width: 600px)' гидратирует мобильное меню только на маленьких экранах.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Чем client:only отличается от других клиентских директив?",
    "options": [
      "Гидратирует быстрее, чем client:load",
      "Рендерится дважды: на сервере и на клиенте",
      "Отключает доступность",
      "Пропускает серверный рендеринг и рендерит компонент только в браузере, а имя фреймворка указывается как его значение"
    ],
    "correctIndex": 3,
    "explanation": "client:only='react' предназначен для компонентов, которые нельзя отрендерить на сервере; HTML появляется после запуска клиентского JS.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Почему client:only обычно избегают для важного содержимого?",
    "options": [
      "Потому что он требует базу данных",
      "Потому что он ломает маршрутизацию",
      "Потому что содержимое отсутствует в начальном HTML, что вредит SEO и первой отрисовке",
      "Потому что он работает только в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "Пропуск SSR означает, что краулеры и первая отрисовка ничего не видят, пока не выполнится JavaScript.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Можно ли обычному компоненту .astro дать client:load?",
    "options": [
      "Да, тогда он становится React-компонентом",
      "Нет. Клиентские директивы применимы только к компонентам фреймворков из UI-интеграций",
      "Да, Astro гидратирует шаблоны таким же образом",
      "Да, если он находится в src/pages"
    ],
    "correctIndex": 1,
    "explanation": "Для гидратации нужен клиентский рантайм фреймворка; компоненты .astro уже представляют собой полностью отрендеренный HTML.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "components"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Что такое коллекция контента в Astro?",
    "options": [
      "Типизированный набор записей контента, проверенных схемой, обычно файлов Markdown/MDX, к которому обращаются через getCollection",
      "Папка с CSS-файлами",
      "Таблица базы данных, управляемая Astro",
      "Список API-эндпоинтов"
    ],
    "correctIndex": 0,
    "explanation": "Коллекции контента организуют записи в src/content/ (новый API загрузчиков) за заданной схемой.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Где определяются схемы коллекций контента в текущем Content Layer API?",
    "options": [
      "Только в astro.config.mjs",
      "Во frontmatter каждого Markdown-файла",
      "В src/content.config.ts через defineCollection с загрузчиком и схемой",
      "В public/content.json"
    ],
    "correctIndex": 2,
    "explanation": "src/content.config.ts экспортирует коллекции, построенные с помощью defineCollection, загрузчика glob/file и схемы Zod.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "configuration"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Что возвращает getCollection('blog')?",
    "options": [
      "Одну строку HTML",
      "Курсор базы данных",
      "Только слаги записей",
      "Промис с массивом записей коллекции, чьи данные соответствуют схеме"
    ],
    "correctIndex": 3,
    "explanation": "getCollection получает все записи коллекции; фильтруйте по entry.data в своём коде.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Что делает getEntry(collection, id)?",
    "options": [
      "Получает одну запись из коллекции по её id",
      "Удаляет запись с диска",
      "Создаёт новый Markdown-файл",
      "Возвращает все записи, отсортированные по дате"
    ],
    "correctIndex": 0,
    "explanation": "getEntry удобен на динамической странице деталей, чтобы загрузить точную запись для Astro.params.slug.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "routing"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Как отрендерить тело записи Markdown/MDX контента в Astro?",
    "options": [
      "Импортировать файл .md как строку и напечатать её",
      "Вызвать render(entry) из astro:content и отрендерить его компонент Content",
      "Использовать innerHTML на entry.body везде",
      "Astro не может рендерить тела записей"
    ],
    "correctIndex": 1,
    "explanation": "const { Content } = await render(entry) даёт компонент, рендерящий скомпилированную разметку.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Что даёт схема Zod в коллекции контента?",
    "options": [
      "Только клиентскую валидацию форм",
      "Автоматические миграции базы данных",
      "Генерацию CSS",
      "Проверку во время выполнения и типы TypeScript для frontmatter/данных при сборке с ошибкой на недопустимых записях"
    ],
    "correctIndex": 3,
    "explanation": "Ошибки схемы всплывают при сборке, поэтому битый frontmatter обнаруживается до деплоя.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "В чём главное преимущество MDX перед обычным Markdown в Astro?",
    "options": [
      "MDX компилируется в нативные приложения",
      "MDX навсегда устраняет нужду во frontmatter",
      "Файлы MDX могут импортировать и использовать компоненты .astro и фреймворков внутри контента",
      "MDX работает только без этапа сборки"
    ],
    "correctIndex": 2,
    "explanation": "С интеграцией MDX файлы контента могут встраивать интерактивные компоненты и JSX-подобные выражения.",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Что создаёт маршрут /about в проекте Astro по умолчанию?",
    "options": [
      "Папка с именем about в public/",
      "Файл src/pages/about.astro (или about.md / about.mdx)",
      "Только запись в redirects в astro.config",
      "Компонент в src/components"
    ],
    "correctIndex": 1,
    "explanation": "Маршрутизация Astro основана на файлах: файлы в src/pages отображаются на URL-пути.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "На что отображается src/pages/index.astro?",
    "options": [
      "На корневой путь сайта /",
      "Только на маршрут /index, никогда на /",
      "/home",
      "Он не маршрутизируется"
    ],
    "correctIndex": 0,
    "explanation": "Файлы index обслуживают путь своей папки, поэтому index.astro в корне pages — это /.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Что нужно динамическому файлу маршрута, такому как src/pages/blog/[slug].astro, для SSG?",
    "options": [
      "Экспортировать дефолтный API-обработчик",
      "Добавить trailingSlash во frontmatter",
      "Экспортировать getStaticPaths, возвращающую params (и необязательные props) для каждой генерируемой страницы",
      "Зарегистрировать его в routes в astro.config"
    ],
    "correctIndex": 2,
    "explanation": "Без getStaticPaths динамический маршрут не может знать, какие слаги предрендерить.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Внутри динамической страницы как прочитать текущий слаг?",
    "options": [
      "Только через props.slug",
      "Через window.location.hash",
      "Через CSS-переменную",
      "Через Astro.params.slug"
    ],
    "correctIndex": 3,
    "explanation": "Astro.params содержит параметры маршрута для входящего запроса или генерируемого пути.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Чему соответствует rest-параметр [...slug]?",
    "options": [
      "Ноль или более оставшихся сегментов пути, включая вложенные пути",
      "Ровно один сегмент, как [slug]",
      "Только значения строки запроса",
      "Один символ"
    ],
    "correctIndex": 0,
    "explanation": "Rest-маршруты — это маршруты «на всё оставшееся» в Astro, и они также могут соответствовать пустому остатку.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Какой маршрут побеждает, когда подходить могут и статический, и динамический маршрут?",
    "options": [
      "Динамический маршрут всегда побеждает",
      "Статический маршрут имеет приоритет над динамическим",
      "Побеждает созданный первым по алфавиту произвольно",
      "Оба рендерятся и объединяются"
    ],
    "correctIndex": 1,
    "explanation": "Astro отдаёт приоритет статическим сегментам, затем динамическим, затем rest-параметрам.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Когда получение данных во frontmatter .astro происходит для статического сайта?",
    "options": [
      "При каждом запросе посетителя",
      "В браузере после загрузки",
      "Только при клике пользователя",
      "При сборке, и результат запекается в сгенерированный HTML"
    ],
    "correctIndex": 3,
    "explanation": "Статический вывод выполняет frontmatter во время astro build; серверного кода на каждый запрос не остаётся.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Что даёт top-level await во frontmatter?",
    "options": [
      "Клиентские границы suspense",
      "Блокировку парсера CSS",
      "Возможность напрямую дожидаться fetch() или других промисов перед рендерингом",
      "Ленивую загрузку компонентов"
    ],
    "correctIndex": 2,
    "explanation": "Frontmatter — это серверный код модуля, поэтому await fetch(...) работает на верхнем уровне.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Что такое макет (layout) в Astro?",
    "options": [
      "Файл шаблона CSS-сетки",
      "Переиспользуемый компонент .astro, оборачивающий страницы и предоставляющий общую структуру, такую как head, header и footer, через слот",
      "Схема базы данных",
      "Компонент клиентского роутера"
    ],
    "correctIndex": 1,
    "explanation": "Макеты живут, например, в src/layouts/, а страницы рендерятся внутри их слота по умолчанию.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Как страница использует макет?",
    "options": [
      "Импортирует его и оборачивает содержимое страницы, обычно передавая пропсы, такие как title",
      "Добавляет layout: только в astro.config",
      "Ссылается на него из таблицы стилей",
      "Регистрирует его как service worker"
    ],
    "correctIndex": 0,
    "explanation": "Содержимое страницы становится дочерними элементами макета и появляется в его слоте.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Как ограничиваются стили внутри тега <style> в .astro?",
    "options": [
      "Они применяются глобально ко всему сайту",
      "Они применяются только к светлой теме",
      "Они ограничены HTML, написанным в том же файле компонента",
      "Они отправляются в журналы сервера"
    ],
    "correctIndex": 2,
    "explanation": "Astro переписывает селекторы с областью действия на компонент, поэтому стили компонента не вытекают наружу.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Как написать по-настоящему глобальные стили в Astro?",
    "options": [
      "Везде добавить !important",
      "Поместить стили только в public/",
      "Глобальные стили невозможны",
      "Использовать блок <style is:global> или импортировать глобальный CSS-файл в макете/frontmatter"
    ],
    "correctIndex": 3,
    "explanation": "is:global (или обычный импортированный файл стилей) отключает ограничение области для правил, таких как сбросы и типографика.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Для чего используется class:list?",
    "options": [
      "Для условного включения классов из строк, массивов и объектов в один атрибут",
      "Для перечисления CSS-файлов для импорта",
      "Для определения коллекции контента",
      "Для регистрации клиентских директив"
    ],
    "correctIndex": 0,
    "explanation": "class:list={[ 'btn', { active: isActive }, extra ]} декларативно объединяет списки классов.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Какой компонент из astro:assets оптимизирует локальное изображение?",
    "options": [
      "Тег img только с loading=lazy",
      "Компонент Image, который изменяет размер и преобразует импортированное изображение при сборке",
      "Правило CSS background-image",
      "Элемент Picture из React"
    ],
    "correctIndex": 1,
    "explanation": "Импортированные изображения в src/ получают ширину/высоту и оптимизированные форматы через astro:assets.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Почему для компонента Image лучше предпочитать импортированные изображения из src/ файлам в public/?",
    "options": [
      "Изображения из public нельзя отобразить",
      "Импортированные изображения никогда не оптимизируются",
      "Файлы из public требуют SSR",
      "Только импортированные ресурсы обрабатываются и проверяются по типам с известными размерами; файлы public/ отдаются как есть"
    ],
    "correctIndex": 3,
    "explanation": "Astro может выводить размеры и генерировать адаптивные варианты только для ресурсов, обрабатываемых им при сборке.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Что нужно настроить, чтобы использовать удалённые изображения с компонентом Image?",
    "options": [
      "Ничего, любой URL оптимизируется свободно",
      "Запись в базе данных для каждого изображения",
      "Домен/шаблон удалённого изображения должен быть разрешён в конфигурации images",
      "Client:visible на изображении"
    ],
    "correctIndex": 2,
    "explanation": "Разрешение конкретных удалённых шаблонов предотвращает оптимизацию произвольных внешних URL.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "configuration"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Для чего нужна папка public/?",
    "options": [
      "Для обрабатываемых компонентов Astro",
      "Для статических файлов, копируемых/отдаваемых как есть в корне сайта, таких как favicon.svg, ссылаемый как /favicon.svg",
      "Для серверных действий",
      "Для кэша вывода сборки"
    ],
    "correctIndex": 1,
    "explanation": "Файлы в public/ не бандлятся и не получают хэши; они отдаются дословно по корневому пути.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Какая папка содержит исходный код приложения, страницы, компоненты и контент в проекте по умолчанию?",
    "options": [
      "src/, с маршрутами в src/pages/",
      "Только public/",
      "dist/ (вывод сборки)",
      "node_modules/"
    ],
    "correctIndex": 0,
    "explanation": "src/ — корневая папка исходников (настраивается через srcDir); dist/ генерируется, а public/ — необработанные ресурсы.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Для чего используется astro.config.mjs?",
    "options": [
      "Для хранения секретов окружения",
      "Для перечисления всех записей блога",
      "Основной файл конфигурации, созданный с defineConfig из astro/config",
      "Для компиляции CSS"
    ],
    "correctIndex": 2,
    "explanation": "Там живут URL сайта, интеграции, режим вывода, адаптеры и настройки i18n.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Какие файлы могут содержать компоненты Astro и импортироваться как теги?",
    "options": [
      "Только .html файлы в public/",
      "Только JSON-файлы",
      "Только CSS-модули",
      "Файлы .astro, а также компоненты фреймворков (.tsx/.vue/.svelte и т. д.), импортированные в них"
    ],
    "correctIndex": 3,
    "explanation": "Компоненты Astro — это файлы .astro; компоненты фреймворков импортируются в них после регистрации их интеграции.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "project-structure"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Дано --- const title = 'Hello'; --- и <h1>{title}</h1>, что рендерится?",
    "options": [
      "<h1>Hello</h1>",
      "<h1>{title}</h1>",
      "Ничего, frontmatter не может хранить строки",
      "Ошибка, потому что выражениям нужен React"
    ],
    "correctIndex": 0,
    "explanation": "Переменные frontmatter доступны выражениям в шаблоне ниже разделителя.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Дано --- const items = ['a','b']; --- и {items.map(i => <li>{i}</li>)}, что выводится?",
    "options": [
      "Массив, напечатанный как [object Object]",
      "Два элемента li, содержащие a и b",
      "Один li, содержащий ab",
      "Ошибка: map не разрешён в Astro"
    ],
    "correctIndex": 1,
    "explanation": "Выражения могут выполнять любой JS, а .map — стандартный способ рендеринга списков в Astro.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Дано --- const show = false; --- и {show && <p>Hi</p>}, что рендерится?",
    "options": [
      "<p>Hi</p>",
      "Текст false, напечатанный видимо как абзац",
      "<p> с ошибкой",
      "Ничего"
    ],
    "correctIndex": 3,
    "explanation": "false && x оценивается в false, что Astro рендерит как ничего.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Дано <Card title='Docs' /> и frontmatter const { title } = Astro.props, чему равен title внутри Card?",
    "options": [
      "undefined",
      "<Card>",
      "'Docs'",
      "Весь объект пропсов в виде строки"
    ],
    "correctIndex": 2,
    "explanation": "Атрибуты на теге компонента становятся свойствами Astro.props.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Дано interface Props { count?: number } и <Counter /> без count, как сделать значение count по умолчанию равным 5?",
    "options": [
      "Astro автоматически добавит count='5'",
      "Деструктурировать со значением по умолчанию: const { count = 5 } = Astro.props",
      "Установить CSS-переменную --count",
      "Astro всегда выбрасывает ошибку для необязательных пропсов"
    ],
    "correctIndex": 1,
    "explanation": "Значения по умолчанию при деструктуризации — идиоматичный способ задать запасные значения пропсов.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "В макете <slot />, а страница пишет <Layout><p>Body</p></Layout>. Где появляется Body?",
    "options": [
      "Там, где макет размещает свой слот по умолчанию",
      "Всегда вверху <head>",
      "Только внутри <footer>",
      "Отбрасывается, если не именовано"
    ],
    "correctIndex": 0,
    "explanation": "Безымянные дочерние элементы попадают в слот по умолчанию, который макет позиционирует в своей разметке.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "В макете <slot name='header' />, а страница пишет внутри Layout элемент <h1 slot='header'>T</h1>. Что происходит?",
    "options": [
      "h1 дублируется в каждом слоте",
      "Содержимое именованного слота игнорируется",
      "h1 рендерится в позиции слота заголовка макета",
      "Ошибка: атрибут slot только для HTML"
    ],
    "correctIndex": 2,
    "explanation": "Дочерние элементы с атрибутом slot заполняют соответствующие именованные слоты компонента.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Компонент имеет <slot>fallback text</slot> и используется как <Note /> без дочерних элементов. Что рендерится?",
    "options": [
      "Пустой вывод, запасной вариант никогда не рендерится",
      "Буквальный тег <slot>",
      "Ошибка при сборке",
      "fallback text"
    ],
    "correctIndex": 3,
    "explanation": "Запасное содержимое внутри тегов слота рендерится, когда дочерние элементы не предоставлены.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Дано --- const html = '<b>bold</b>'; --- и <div set:html={html} />, что вставляется?",
    "options": [
      "Сырой HTML, который рендерится как жирный текст",
      "Экранированный текст &lt;b&gt;bold&lt;/b&gt;",
      "Имя переменной html",
      "Ничего, set:html недопустим"
    ],
    "correctIndex": 0,
    "explanation": "set:html отключает экранирование, поэтому строка разбирается как разметка.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Дано --- const html = '<b>bold</b>'; --- и <div>{html}</div>, что видит посетитель?",
    "options": [
      "Жирный текст",
      "Буквальный текст <b>bold</b>",
      "Ничего",
      "Синтаксическую ошибку"
    ],
    "correctIndex": 1,
    "explanation": "Обычные выражения экранируются, поэтому теги показываются как текст, а не как разметка.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Добавление class:list={['card', { featured: true }, hidden && 'hidden']} при hidden=false даёт какие классы?",
    "options": [
      "card featured hidden",
      "Только hidden",
      "card true false",
      "card featured"
    ],
    "correctIndex": 3,
    "explanation": "Объекты включают ключи с истинными значениями; false && 'hidden' ничего не добавляет.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Страница содержит <style> h1 { color: red; } </style> в собственном файле .astro. Какие элементы h1 станут красными?",
    "options": [
      "Каждый h1 на сайте, включая дочерние компоненты",
      "Только h1, добавленные JavaScript",
      "По сути те, что находятся в собственном шаблоне этого компонента, а не внутренние h1 дочерних компонентов",
      "Ни один h1, Astro игнорирует теги style"
    ],
    "correctIndex": 2,
    "explanation": "Ограниченные стили переписываются для каждого файла компонента и применяются к разметке, происходящей из этого файла.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Чтобы один раз задать сброс для :root для всего сайта, какой подход верен в Astro?",
    "options": [
      "Добавить сброс в ограниченных стилях каждого компонента",
      "Поместить правила в глобальную таблицу стилей, импортируемую макетом, или в блок <style is:global>",
      "Установить is:global на элемент html",
      "Astro запрещает глобальный CSS"
    ],
    "correctIndex": 1,
    "explanation": "Глобальный CSS должен отключать ограничение области через is:global или обычный импортированный CSS-файл.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Дано <Counter client:load /> для React-счётчика выше сгиба страницы, когда он становится интерактивным?",
    "options": [
      "Сразу после загрузки страницы",
      "Только после прокрутки к нему",
      "Когда браузер в простое, возможно, через минуты",
      "Никогда, client:load отключает JS"
    ],
    "correctIndex": 0,
    "explanation": "client:load сразу гидратирует при загрузке, что идеально для интерактивных элементов выше сгиба.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Карусель отзывов на середине длинной страницы использует client:visible. Когда загружается её JS?",
    "options": [
      "Сразу при загрузке страницы",
      "Только при наведении",
      "Когда карусель прокручивается в область просмотра (или близко к ней)",
      "При сборке"
    ],
    "correctIndex": 2,
    "explanation": "IntersectionObserver запускает гидратацию, когда остров приближается к области просмотра.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Панель только для рабочего стола использует client:media='(min-width: 1024px)'. На телефоне она должна:",
    "options": [
      "Всё равно гидратироваться сразу",
      "Не собираться",
      "Рендериться только на сервере с принудительным JS",
      "Не гидратироваться, пока медиа-запрос не совпадёт"
    ],
    "correctIndex": 3,
    "explanation": "Гидратация, ограниченная медиа-запросом, совпадает или остаётся в покое в зависимости от области просмотра при загрузке и при изменении размера.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "<Widget client:only='react' /> в выводе SSR: какой HTML сервер отдаёт для Widget?",
    "options": [
      "По сути заглушку; компонент рендерится только в браузере",
      "Полностью отрендеренный на сервере HTML Widget",
      "Исходный код Widget как текст",
      "Страницу ошибки"
    ],
    "correctIndex": 0,
    "explanation": "client:only пропускает SSR, поэтому при первой отрисовке разметки Widget нет, пока не выполнится клиентский бандл.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Передача функции onClick={fn} в качестве пропса гидратируемому React-острову приведёт к тому, что она:",
    "options": [
      "Сработает точно как пропсы в чистом SPA",
      "Не сработает или будет отброшена, потому что пропсы островов должны быть сериализуемыми через границу",
      "Будет выполнена на сервере при каждом клике",
      "Преобразуется в имя строкового обработчика"
    ],
    "correctIndex": 1,
    "explanation": "Сериализованные пропсы не могут нести функции; вместо этого обрабатывайте взаимодействие внутри острова.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Markdown-файл с frontmatter --- title: Post --- добавлен в коллекцию контента блога. Как получить title?",
    "options": [
      "Через Astro.props.title автоматически",
      "Через entry.frontmatter.title в новом API",
      "Через window.__title на клиенте",
      "Через entry.data.title после получения записи"
    ],
    "correctIndex": 3,
    "explanation": "Схемы коллекций типизируют entry.data из полей frontmatter.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Дано const posts = await getCollection('blog'); данные получены при сборке. Фильтрация черновиков выполняется:",
    "options": [
      "Добавлением ?draft=false к URL",
      "Встроенной опцией getCollection {published:true}",
      "posts.filter(p => !p.data.draft) во frontmatter или getStaticPaths",
      "CSS display:none в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "getCollection возвращает все записи; фильтрация по полям entry.data — это код приложения.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "На странице деталей: const entry = await getEntry('blog', Astro.params.slug); const { Content } = await render(entry); Что рендерит тело?",
    "options": [
      "entry.body, напечатанный напрямую как компонент",
      "<Content />",
      "<slot />",
      "Astro.props.Content"
    ],
    "correctIndex": 1,
    "explanation": "render(entry) возвращает Content (и заголовки); его рендеринг выводит скомпилированную разметку записи.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "getStaticPaths в blog/[slug].astro возвращает posts.map(p => ({ params: { slug: p.id }, props: { post: p } })). На странице:",
    "options": [
      "Astro.props.post даёт запись этого пути, а Astro.params.slug — его слаг",
      "props объединяются в Astro.params.slug",
      "Результат getStaticPaths игнорируется во время выполнения",
      "Каждый путь рендерит все записи"
    ],
    "correctIndex": 0,
    "explanation": "Params заполняют шаблон маршрута; props пробрасываются в компонент страницы.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Получение данных из CMS во frontmatter: const res = await fetch(url); const data = await res.json(). Это выполняется:",
    "options": [
      "В браузере через service worker",
      "Только в режиме dev",
      "На сервере при сборке (статический вариант) или при запросе (SSR), а не в браузере посетителя",
      "В момент клика по ссылке"
    ],
    "correctIndex": 2,
    "explanation": "Код frontmatter — серверный код; посетители получают запечённый HTML при статическом выводе.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Какой путь файла создаёт маршрут /blog/hello-world/ для записи блога со слагом hello-world?",
    "options": [
      "src/pages/blog/hello-world.html.log",
      "src/components/[slug].astro",
      "Только вручную public/blog/hello-world/index.html",
      "src/pages/blog/[slug].astro с getStaticPaths, возвращающей этот слаг"
    ],
    "correctIndex": 3,
    "explanation": "Динамические маршруты генерируют одну страницу на каждое возвращённое значение params.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "src/pages/docs/[...slug].astro при посещении /docs/a/b/c: Astro.params.slug равен:",
    "options": [
      "'a/b/c'",
      "['a','b','c'] как массив",
      "undefined",
      "Только 'a', остальное — строка запроса"
    ],
    "correctIndex": 0,
    "explanation": "Rest-параметры в Astro объединяют оставшиеся сегменты в одну строку пути.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Импорт макета: import Layout from '../layouts/Base.astro'; затем <Layout title='Home'>...</Layout>. title внутри Base доступен как:",
    "options": [
      "Глобальный Layout.title",
      "Astro.props.title",
      "frontmatter.title страницы (общая область)",
      "Только document.title"
    ],
    "correctIndex": 1,
    "explanation": "У каждого компонента своя область frontmatter; данные пересекают границу через пропсы.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "astro-apis"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Страница .astro импортирует глобальный файл стилей: import '../styles/global.css' во frontmatter. Эффект:",
    "options": [
      "Он становится ограниченным стилем для одного элемента",
      "Он копируется в public/ без обработки",
      "Он загружается только после гидратации",
      "CSS бандлится и включается на страницы, использующие этот импорт"
    ],
    "correctIndex": 3,
    "explanation": "Обычные импорты CSS во frontmatter обрабатываются Astro/Vite, как и другие ресурсы.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "project-structure"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Использование <Image src={hero} alt='Team' />, где hero импортирован из src/assets/hero.jpg, пропсы width/height:",
    "options": [
      "Обязательны, иначе сборка упадёт для локальных изображений",
      "Берутся из CSS",
      "Выводятся автоматически из метаданных импортированного изображения",
      "Устанавливаются браузером только во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "astro:assets знает размеры локальных изображений и может выводить их для стабильности макета.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "src/assets/logo.svg упоминается по публичному пути '/logo.svg', но также скопирован в public/. Результат:",
    "options": [
      "Они автоматически бандлятся с хэшированным именем",
      "Файлы public/ отдаются в корне и не обрабатываются astro:assets",
      "Для отображения обязательно нужно использовать Image",
      "Они появляются только по адресу /public/logo.svg"
    ],
    "correctIndex": 1,
    "explanation": "public/ отображается на корень веб-сайта дословно; ресурсы src/ получают обработку и хэширование.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "<Picture src={hero} formats={['avif','webp']} /> генерирует:",
    "options": [
      "Элемент picture с несколькими источниками форматов, чтобы браузеры выбирали поддерживаемый оптимизированный вариант",
      "Только запасной JPEG, игнорируя formats",
      "Чистые CSS-градиенты",
      "Элемент video"
    ],
    "correctIndex": 0,
    "explanation": "Picture расширяет Image несколькими сгенерированными форматами через элементы srcset/source.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Во frontmatter: const links = await (await fetch(api)).json(); console.log(links.length). При статической сборке этот журнал появляется:",
    "options": [
      "В консоли браузера каждого посетителя",
      "Только при клике по ссылке",
      "В терминале сборки во время astro build",
      "Никогда, frontmatter не может писать в журнал"
    ],
    "correctIndex": 2,
    "explanation": "Frontmatter при сборке выполняется в Node во время сборки, поэтому журналы попадают в вывод сборки.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Какой импорт даёт оптимизированные компоненты изображений?",
    "options": [
      "import { Image } from 'astro:content'",
      "import Image from 'astro:components'",
      "import { img } from 'astro:images'",
      "import { Image } from 'astro:assets'"
    ],
    "correctIndex": 3,
    "explanation": "astro:assets экспортирует Image и Picture в текущем Astro.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "astro-apis"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "В файле .mdx импорт React-счётчика и запись <Counter client:load /> приведут к тому, что:",
    "options": [
      "Счётчик-остров отрендерится и гидратируется внутри содержимого MDX",
      "Сборка упадёт, потому что MDX не может содержать компоненты",
      "Клиентская директива молча вырезается во всех случаях",
      "Он преобразуется в обычный текст"
    ],
    "correctIndex": 0,
    "explanation": "MDX с интеграцией поддерживает компоненты и клиентские директивы так же, как страницы .astro.",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Страница .md в src/pages/guide.md доступна по адресу:",
    "options": [
      "Она не маршрутизируется; маршрутизируются только .astro",
      "/guide, отрендеренная со стандартными правилами обработки Markdown / макета",
      "/pages/guide",
      "Буквально только /guide.md"
    ],
    "correctIndex": 1,
    "explanation": "Markdown-файлы в pages становятся маршрутами точно так же, как страницы .astro.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "routing"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Frontmatter страницы Markdown задаёт layout: ../../layouts/Blog.astro. Что происходит?",
    "options": [
      "Файл макета удаляется",
      "Astro всегда игнорирует layout на страницах Markdown",
      "Страница становится клиентским компонентом",
      "Содержимое Markdown рендерится внутри слота этого макета"
    ],
    "correctIndex": 3,
    "explanation": "Страницы Markdown поддерживают свойство layout во frontmatter, применяемое к их выводу.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "export const prerender = false на странице сайта с SSR-адаптером означает:",
    "options": [
      "Страница исключается из сборки",
      "JavaScript отключается на странице",
      "Эта страница рендерится на сервере на каждый запрос вместо предрендеринга при сборке",
      "Страница рендерится только в dev"
    ],
    "correctIndex": 2,
    "explanation": "Отключение prerender для отдельного маршрута смешивает статические и серверно рендерящиеся страницы при выводе SSR.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "В конфигурации выбран SSR-адаптер: adapter: node({ mode: 'standalone' }). Что он предоставляет?",
    "options": [
      "Только статическую загрузку на CDN",
      "Точку входа Node-сервера, обслуживающую собранное SSR-приложение",
      "Подключение к базе данных",
      "Автоматическую клиентскую гидратацию файлов .astro"
    ],
    "correctIndex": 1,
    "explanation": "Адаптеры подключают серверный рендеринг Astro к рантайму, такому как Node, Vercel или Cloudflare.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "configuration"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "В middleware (src/middleware.ts) вызов next() после установки Astro.locals.user делает что?",
    "options": [
      "Продолжает к странице/эндпоинту, при этом locals доступны этому обработчику",
      "Останавливает запрос с кодом 500",
      "Перенаправляет на /user",
      "Пишет в localStorage"
    ],
    "correctIndex": 0,
    "explanation": "Middleware оборачивает обработку запроса; context.locals течёт к сопоставленному маршруту.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Astro.cookies.set('session', token, { path: '/', httpOnly: true }) во frontmatter SSR:",
    "options": [
      "Пишет document.cookie в браузере",
      "Хранит токен в localStorage",
      "Устанавливает cookie в ответе, которую клиентский JavaScript не может прочитать при httpOnly: true",
      "Работает только в статических сборках на запрос"
    ],
    "correctIndex": 2,
    "explanation": "Серверные cookie устанавливаются через APIContext/Astro.cookies во время обработки запроса.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Возврат Astro.redirect('/login') из frontmatter защищённой страницы:",
    "options": [
      "Только клиентский push в историю",
      "Рендерит /login внутри слота текущей страницы",
      "Выбрасывает ошибку, если вывод не статический",
      "Отправляет посетителя на /login ответом с перенаправлением"
    ],
    "correctIndex": 3,
    "explanation": "Astro.redirect создаёт ответ перенаправления, применимый на страницах, в эндпоинтах и в контекстах middleware.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "В эндпоинте src/pages/api/time.ts, экспортирующем GET, запрос к /api/time запускает обработчик с контекстом, содержащим:",
    "options": [
      "request, params, cookies, url и другие значения APIContext",
      "window и document",
      "Astro.props страницы",
      "Только сырой req из Node, без объекта контекста"
    ],
    "correctIndex": 0,
    "explanation": "Эндпоинты получают аргумент APIContext, обобщающий запрос.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Эндпоинт возвращает new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } }). Клиент получает:",
    "options": [
      "HTML-страницу с рендером data",
      "Тело JSON-ответа с этим типом содержимого",
      "Скачиваемый файл .astro",
      "Ничего, эндпоинты должны возвращать HTML"
    ],
    "correctIndex": 1,
    "explanation": "Эндпоинты возвращают стандартные объекты Response, что позволяет отдавать JSON, текст, файлы и другое.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "POST-эндпоинт читает тело JSON через await context.request.json(). Для этого требуется:",
    "options": [
      "client:load на эндпоинте",
      "Форма с методом GET",
      "Поместить эндпоинт в public/",
      "Серверный рендеринг для этого эндпоинта (вывод с адаптером), так как тел не существует во время статической сборки"
    ],
    "correctIndex": 3,
    "explanation": "Тела запросов — данные времени выполнения, поэтому эндпоинт должен выполняться на каждый запрос.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Динамический эндпоинт src/pages/api/[id].ts, обрабатывающий /api/42, получает id через:",
    "options": [
      "Astro.props.id автоматически в эндпоинтах",
      "Только строку запроса ?id=42",
      "context.params.id (или деструктурированный { params })",
      "request.slug"
    ],
    "correctIndex": 2,
    "explanation": "Динамические сегменты эндпоинта заполняют params в APIContext.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Настройка site: 'https://example.com' в конфигурации в основном используется для:",
    "options": [
      "Порта сервера разработки",
      "Генерации корректных абсолютных/канонических URL и записей лент/карты сайта",
      "Строк подключения к базе данных",
      "Выбора CSS-фреймворка"
    ],
    "correctIndex": 1,
    "explanation": "Опция site служит якорем для генерации абсолютных URL по всей сборке.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Установка base: '/docs' в astro.config влияет на:",
    "options": [
      "Публичный префикс пути, под которым отдаётся сайт, поэтому URL ресурсов/страниц несут /docs",
      "Базовый размер шрифта CSS",
      "Имя первой коллекции контента",
      "Только имя хоста dev-сервера"
    ],
    "correctIndex": 0,
    "explanation": "base соответствует деплоям проектных сайтов по подпути, например папкам проектов GitHub Pages.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Серверное действие, определённое через defineAction, обычно вызывается из формы:",
    "options": [
      "POST-запросом на вручную придуманный URL /api/action с методом GET",
      "Вызовом из веб-воркера",
      "Использованием действия в атрибуте action формы на странице .astro",
      "Экспортом его из public/"
    ],
    "correctIndex": 2,
    "explanation": "Astro генерирует сантехнику эндпоинта; форма отправляется обработчику действия.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Схема входных данных defineAction вида z.object({ email: z.string().email() }) отклоняет недопустимый email так:",
    "options": [
      "Всё равно вызывая обработчик с email = undefined",
      "Роняя весь процесс сервера",
      "Всегда перенаправляя на /404",
      "Возвращая результат/ответ с ошибкой валидации до запуска обработчика с плохими входными данными"
    ],
    "correctIndex": 3,
    "explanation": "Схемы действий валидируют вход на сервере до выполнения обработчика.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Добавление компонента ClientRouter (переходы между представлениями) в head макета делает переходы по ссылкам внутри того же источника такими, что они:",
    "options": [
      "Переходят заменой DOM с переходом вместо полной перезагрузки страницы",
      "При каждом клике перезагружают всю страницу из сети",
      "Открываются в новой вкладке",
      "Требуют, чтобы каждая страница была маршрутом SPA"
    ],
    "correctIndex": 0,
    "explanation": "Роутер перехватывает подходящие переходы и анимирует смену страниц, сохраняя persist-элементы.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Два элемента имеют общее transition:name='hero' на разных страницах. Во время перехода Astro:",
    "options": [
      "Дублирует оба навсегда",
      "Анимирует/преобразует первый во второй как переход общего элемента",
      "Выбрасывает ошибку дублирующегося имени",
      "Работает только для изображений в public/"
    ],
    "correctIndex": 1,
    "explanation": "Совпадающие имена transition связывают элементы в старом и новом документах.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Какова цель transition:persist на элементе?",
    "options": [
      "Сохранять элемент (и его состояние/DOM) при переходах между представлениями вместо его пересоздания",
      "Сохранять данные формы в базу данных",
      "Сделать элемент со sticky-позиционированием",
      "Принудительно перезагрузить страницу полностью"
    ],
    "correctIndex": 0,
    "explanation": "Persist-элементы переживают переходы ClientRouter, поэтому, например, играющий аудиоплеер продолжает играть.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Как роутер переходов между представлениями в Astro обрабатывает неподдерживаемый браузер?",
    "options": [
      "Он ломает навигацию",
      "Запасным поведением, таким как обычная замена без навороченной анимации при опции fallback",
      "Принудительно скачивает страницу",
      "Отключает все ссылки"
    ],
    "correctIndex": 1,
    "explanation": "ClientRouter поддерживает опцию fallback, чтобы старые браузеры всё равно могли перемещаться, просто без анимированных переходов.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Что такое серверное действие (Action) в Astro?",
    "options": [
      "Функция middleware",
      "CSS-анимация",
      "Оптимизатор статических ресурсов",
      "Типизированная серверная функция, проверенная схемой, вызываемая из форм или клиентского кода и сгенерированная через defineAction"
    ],
    "correctIndex": 3,
    "explanation": "Действия выполняются на сервере с проверенными входными данными и возвращают сериализуемые данные или ошибки.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Где определяются серверные действия в типичном проекте Astro?",
    "options": [
      "Внутри public/",
      "Только в astro.config",
      "В отдельном модуле действий, например src/actions/index.ts, экспортированном как серверный объект",
      "Как клиентские директивы"
    ],
    "correctIndex": 2,
    "explanation": "Действия — это серверный код TypeScript, собираемый из файла определений действий.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "project-structure"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Как можно вызвать серверное действие из фронтенд-кода без формы?",
    "options": [
      "Только через window.fetch на рукописный URL",
      "Импортировать actions из astro:actions и дождаться вызова действия, обработав его результат data/error",
      "Отправкой CustomEvent",
      "Только формы могут когда-либо вызывать действия"
    ],
    "correctIndex": 1,
    "explanation": "Сгенерированный клиентский помощник отправляет запрос на эндпоинт действия и возвращает разобранные результаты.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Что контролирует опция accept у defineAction?",
    "options": [
      "Как разбираются входные данные, например данные JSON против данных формы",
      "Какой CSS-фреймворк использовать",
      "Имя маршрута действия в pages",
      "Время клиентской гидратации"
    ],
    "correctIndex": 0,
    "explanation": "accept: 'form' разбирает FormData по схеме; по умолчанию ожидаются данные в стиле JSON.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Какие значения обработчик серверного действия может возвращать клиенту?",
    "options": [
      "Узлы DOM и живые функции",
      "Несериализуемые экземпляры классов с методами",
      "Сериализуемые данные; ошибки следует выбрасывать как ActionError для структурированной обработки",
      "Что угодно, ничего никогда не пересекает границу"
    ],
    "correctIndex": 2,
    "explanation": "Результаты действий пересекают HTTP, поэтому они должны сериализоваться, как пропсы островов.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Что такое эндпоинт в Astro?",
    "options": [
      "UI-компонент с client:load",
      "CSS-утилитарный класс",
      "Плагин сборки",
      "Файл в src/pages, экспортирующий обработчики HTTP-методов (GET, POST, ...) с возвратом Response"
    ],
    "correctIndex": 3,
    "explanation": "Эндпоинты обеспечивают работу API, лент и вебхуков из каталога pages.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Для каких HTTP-методов эндпоинт может экспортировать обработчики?",
    "options": [
      "Для распространённых методов, таких как GET, POST, PUT, PATCH, DELETE (и путей HEAD/OPTIONS через обработчики)",
      "Только GET",
      "Только POST из форм",
      "Методы выбираются в astro.config"
    ],
    "correctIndex": 0,
    "explanation": "Экспорт const POST = ... регистрирует этот метод для маршрута.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Что означает prerender для эндпоинта на сайте, способном к SSR?",
    "options": [
      "Эндпоинты нельзя предрендерить",
      "prerender = true строит ответ при сборке; false (значение по умолчанию SSR с адаптером) запускает его на каждый запрос",
      "Экспорты prerender только для клиента",
      "Он выбирает HTTP-метод"
    ],
    "correctIndex": 1,
    "explanation": "Статические эндпоинты отлично подходят для лент, генерируемых из контента времени сборки.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Что требует output: 'server' в конфигурации astro?",
    "options": [
      "Базу данных",
      "Клиентскую гидратацию для всех страниц",
      "Только статический хостинг",
      "Адаптер целевого рантайма, потому что страницы рендерятся на каждый запрос"
    ],
    "correctIndex": 3,
    "explanation": "Серверный вывод нуждается в адаптере, например Node, Vercel или Cloudflare, для выполнения запросов.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "configuration"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Каков режим вывода по умолчанию в Astro?",
    "options": [
      "'server' с рендерингом по запросу",
      "'spa', только клиент",
      "'static': страницы по умолчанию предрендерятся при сборке",
      "'hybrid' с принудительным CSR"
    ],
    "correctIndex": 2,
    "explanation": "Astro по умолчанию использует статическую генерацию; SSR включается для сайта или маршрута явно.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Как смешать статические и серверно рендерящиеся страницы в одном проекте Astro?",
    "options": [
      "Только двумя отдельными проектами",
      "Использовать серверный вывод с адаптером и установить export const prerender = true на страницах/эндпоинтах, которые должны быть статическими",
      "Astro запрещает смешивание",
      "Добавить статические клиентские директивы"
    ],
    "correctIndex": 1,
    "explanation": "Флаги prerender для отдельных маршрутов позволяют в основном статическому сайту рендерить на сервере только динамические маршруты.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Что такое middleware в Astro?",
    "options": [
      "Серверный код в src/middleware.ts, оборачивающий запросы и способный перенаправлять, переписывать или обогащать контекст до запуска маршрута",
      "Компонент высшего порядка в React",
      "Препроцессор CSS",
      "Плагин клиентского роутера"
    ],
    "correctIndex": 0,
    "explanation": "defineMiddleware из astro:middleware запускается на сервере перед страницами и эндпоинтами.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Для чего используются Astro.locals?",
    "options": [
      "Для сохранения данных в localStorage",
      "Для хранения записей коллекций времени сборки",
      "Для передачи значений на запрос из middleware страницам/эндпоинтам/действиям через context.locals",
      "Для глобальных CSS-переменных"
    ],
    "correctIndex": 2,
    "explanation": "Locals ограничены одним запросом и типизируются через интерфейс, объявленный в env.d.ts.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Что содержит Astro.url на странице?",
    "options": [
      "Только строку домена",
      "URL предыдущей страницы всегда",
      "Ссылку CSS url()",
      "Объект URL текущего запроса/URL страницы"
    ],
    "correctIndex": 3,
    "explanation": "Astro.url предоставляет pathname, параметры поиска и origin для серверного кода.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Как прочитать параметр запроса во frontmatter SSR?",
    "options": [
      "Через Astro.url.searchParams.get('q')",
      "Через window.location во frontmatter",
      "Через Astro.params.query",
      "Автоматически через фильтр коллекции контента"
    ],
    "correctIndex": 0,
    "explanation": "Параметры поиска живут на объекте URL во время обработки запроса.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Что представляет Astro.request на сервере?",
    "options": [
      "Промис клиентского fetch",
      "Входящий объект Request с заголовками, методом и потоками тела",
      "Кэш fetch времени сборки",
      "DOM XMLHttpRequest"
    ],
    "correctIndex": 1,
    "explanation": "Он зеркалит стандартный веб-Request, используемый эндпоинтами и SSR-страницами.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Что такое Astro.generator?",
    "options": [
      "Случайный генератор контента",
      "Генератор изображений времени сборки",
      "Фабрика серверных действий",
      "Meta-строка, идентифицирующая Astro как генератор, например для <meta name='generator'>"
    ],
    "correctIndex": 3,
    "explanation": "Она позволяет шаблонам проставлять метаданные генератора без жёсткого кодирования строки версии.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Что возвращает Astro.site?",
    "options": [
      "IP-адрес текущего посетителя",
      "Список всех маршрутов",
      "Настроенный URL сайта как объект URL, если site задан в конфигурации",
      "Серверный объект адаптера"
    ],
    "correctIndex": 2,
    "explanation": "Абсолютные URL на основе сайта строятся из этого значения.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "configuration"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Как настройка trailingSlash влияет на сгенерированные URL?",
    "options": [
      "Обрезает пробелы в CSS",
      "Управляет тем, заканчиваются ли URL страниц слэшем, например /about/ против /about",
      "Сортирует маршруты",
      "Меняет время гидратации"
    ],
    "correctIndex": 1,
    "explanation": "Режимы trailingSlash: 'always', 'never' и 'ignore'.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Что меняет build.format: 'directory' против 'file'?",
    "options": [
      "Страницы выводятся как папка/index.html или как плоские файлы .html в dist",
      "Формат вывода CSS",
      "Формат изображений по умолчанию",
      "Имена методов эндпоинтов"
    ],
    "correctIndex": 0,
    "explanation": "Она формирует дерево статического вывода для разных правил переписывания хостинга.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Что такое опция конфигурации outDir?",
    "options": [
      "Место, где живут исходные компоненты",
      "Папка кэша изображений",
      "Каталог, куда astro build пишет сгенерированный вывод, по умолчанию dist",
      "Папка серверных действий"
    ],
    "correctIndex": 2,
    "explanation": "Смена outDir важна только для пользовательских конвейеров; это не должно быть дерево исходников.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "project-structure"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Как ведут себя переменные окружения с префиксом PUBLIC_?",
    "options": [
      "Они всегда секретны",
      "Они удаляются при сборке",
      "Они работают только в CSS",
      "Они предоставляются клиентскому коду через import.meta.env"
    ],
    "correctIndex": 3,
    "explanation": "Префикс PUBLIC_ помечает значения как безопасные для встраивания в браузерные бандлы.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "data-fetching"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Как обрабатываются непубличные переменные окружения?",
    "options": [
      "Доступны на сервере, но не отправляются в браузер",
      "Также встраиваются в клиентский JS",
      "Показываются в просмотре исходного кода по замыслу",
      "Автоматически хранятся в localStorage"
    ],
    "correctIndex": 0,
    "explanation": "Секреты должны оставаться на стороне сервера; только переменные с префиксом пересекают границу к клиенту.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Что делает массив integrations в astro.config?",
    "options": [
      "Перечисляет devDependencies npm для установки",
      "Добавляет официальные/сообщества интеграции, такие как React, MDX, поддержка Tailwind или sitemap",
      "Определяет коллекции контента",
      "Хранит ключи API"
    ],
    "correctIndex": 1,
    "explanation": "Интеграции расширяют Astro рендерерами, плагинами и возможностями сборки.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Для чего нужна опция i18n в astro.config?",
    "options": [
      "Для перевода вывода терминала сборки",
      "Для автоматического машинного перевода контента",
      "Для локализации изображений",
      "Для объявления локалей и поведения маршрутизации многоязычных сайтов"
    ],
    "correctIndex": 3,
    "explanation": "defaultLocale, locales и опции маршрутизации управляют маршрутами с префиксом локали и помощниками.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "При prefixDefaultLocale: true где отдаётся локаль по умолчанию?",
    "options": [
      "В корне и также по адресу /en, дублированные маршруты",
      "Только на субдомене",
      "Также под своим префиксом локали, например /en/about — английская страница about",
      "Нигде; локаль по умолчанию не отдаётся"
    ],
    "correctIndex": 2,
    "explanation": "Добавление префикса локали по умолчанию делает так, что каждый язык единообразно живёт под /<locale>/.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Какой помощник строит локализованный URL в маршрутизации i18n Astro?",
    "options": [
      "Astro.cookies.getLocale()",
      "getRelativeLocaleUrl из astro:i18n",
      "window.__locale()",
      "useI18nRouter из react-router"
    ],
    "correctIndex": 1,
    "explanation": "Помощник применяет настроенную стратегию префиксов для целевой локали.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Что возвращает Astro.currentLocale?",
    "options": [
      "Локаль текущей страницы/запроса на сайте с настроенной i18n",
      "Системный язык посетителя всегда",
      "Первую локаль в конфиге независимо от маршрута",
      "undefined во всех контекстах по замыслу"
    ],
    "correctIndex": 0,
    "explanation": "Она отражает сопоставленную локаль для текущего маршрута.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Как в Astro предоставляется пользовательская страница 404?",
    "options": [
      "Только установкой errorPage в конфиге",
      "Файлом public/404.html, обрабатываемым Astro",
      "Созданием src/pages/404.astro",
      "Astro всегда использует только свою встроенную страницу"
    ],
    "correctIndex": 2,
    "explanation": "Страница 404.astro рендерится для несопоставленных маршрутов.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Для чего нужно перенаправление, объявленное в redirects в astro.config?",
    "options": [
      "Для состояния истории на клиенте",
      "Для перенаправлений изменения размера изображений",
      "Для переименований записей коллекций",
      "Для сопоставления старого пути новому со статусом, обрабатываемого правилами маршрутизации/хостинга"
    ],
    "correctIndex": 3,
    "explanation": "Перенаправления в конфиге сохраняют старые ссылки рабочими после реструктуризации.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Какие файлы Astro считает статическими ресурсами, не подлежащими обработке?",
    "options": [
      "Всё, помещённое в public/, отдаётся/копируется дословно",
      "Всё в src/assets",
      "Только файлы .txt где угодно",
      "Файлы с is:inline"
    ],
    "correctIndex": 0,
    "explanation": "public/ полностью обходит конвейер ресурсов.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Для чего обычно нужен src/env.d.ts в проекте Astro?",
    "options": [
      "Для хранения секретов API",
      "Для деклараций типов, таких как типы astro/client и пользовательские интерфейсы Locals/import.meta.env",
      "Для данных коллекций контента",
      "Для скомпилированного вывода CSS"
    ],
    "correctIndex": 1,
    "explanation": "Здесь живут /// <reference types='astro/client' /> и объявления интерфейсов.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Как TypeScript проверяется в файлах .astro?",
    "options": [
      "Только Vite во время выполнения",
      "Ручным осмотром шаблонов",
      "tsc не может разбирать .astro, поэтому проверки нет",
      "С помощью astro check с @astrojs/check и typescript в dev-зависимостях"
    ],
    "correctIndex": 3,
    "explanation": "astro check проверяет типы frontmatter, шаблонов и конфига одной командой.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Что компонент Image делает с width/height для удалённых изображений?",
    "options": [
      "Всегда идеально выводит их, как для локальных импортов",
      "Полностью игнорирует, изображения не могут рендериться",
      "Они не выводятся; для удалённых источников следует предоставлять размеры (или мириться с риском для макета)",
      "Устанавливает их из alt-текста"
    ],
    "correctIndex": 2,
    "explanation": "Только обрабатываемые локальные ресурсы несут встроенные метаданные, такие как исходные размеры.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Что контролируют пропсы widths и sizes у Image/Picture?",
    "options": [
      "Только CSS-ширину контейнера",
      "Адаптивные варианты: какие ширины генерировать и подсказку sizes для выбора в srcset",
      "TTL кэша сервера",
      "Длину alt-текста"
    ],
    "correctIndex": 1,
    "explanation": "Генерация нескольких ширин позволяет браузерам выбрать изображение подходящего размера.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Какое преимущество статического сайта Astro следует из получения данных при сборке?",
    "options": [
      "Быстрая отдача с CDN без затрат сервера времени выполнения для этих страниц",
      "Каждый визит обращается к API-источнику",
      "Персонализация для каждого посетителя по умолчанию",
      "Клиентский рендеринг всех данных"
    ],
    "correctIndex": 0,
    "explanation": "Страницы запекаются один раз при сборке, поэтому хостинг — это дешёвые статические файлы.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Куда следует поместить компонент <ViewTransitions />/ClientRouter?",
    "options": [
      "В каждый компонент-остров",
      "Только в astro.config",
      "В <head> макета, чтобы каждая использующая его страница получила переходы",
      "В CSS-файл"
    ],
    "correctIndex": 2,
    "explanation": "Компонент роутера должен присутствовать на каждой странице; макеты — естественное единственное место.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "layouts"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Каково современное имя компонента роутера переходов между представлениями в Astro (Astro 5+)?",
    "options": [
      "RouterView из astro:router",
      "TransitionLink из astro:links",
      "SPARouter в astro:config",
      "ClientRouter из astro:transitions, заменяющий прежнее имя ViewTransitions"
    ],
    "correctIndex": 3,
    "explanation": "Astro 5 переименовала ViewTransitions в ClientRouter, сохранив тот же набор возможностей.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Что происходит при клике по ссылке внутри того же источника, когда активен ClientRouter?",
    "options": [
      "Astro получает следующую страницу, заменяет документ и анимирует переход вместо полной перезагрузки",
      "Браузер всегда перезагружается из сети",
      "Навигация блокируется, пока JS не скачает всё",
      "Перехватываются только изменения хэша"
    ],
    "correctIndex": 0,
    "explanation": "Клиентская навигация получает HTML и применяет переход к новому документу.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Какой атрибут отключает отдельную ссылку от роутера переходов между представлениями?",
    "options": [
      "client:reload",
      "data-astro-reload на якоре",
      "rel='norouter'",
      "target='_self'"
    ],
    "correctIndex": 1,
    "explanation": "data-astro-reload принудительно выполняет для этой ссылки стандартную полную навигацию.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Что делает define:vars на теге script или style?",
    "options": [
      "Определяет CSS-пользовательские свойства глобально",
      "Создаёт коллекцию контента",
      "Загружает интеграцию фреймворка",
      "Предоставляет переменные frontmatter этому встроенному скрипту/стилю путём их сериализации внутрь"
    ],
    "correctIndex": 3,
    "explanation": "Для встроенных скриптов define:vars внедряет перечисленные значения как переменные в браузере.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Для чего нужен <script is:inline>?",
    "options": [
      "Для его бандлинга со всеми другими скриптами",
      "Для гидратации острова",
      "Для вывода скрипта необработанным/несбандленным, точно как написан",
      "Для ограничения его областью компонента"
    ],
    "correctIndex": 2,
    "explanation": "is:inline отключает конвейер обработки скриптов в Astro (полезно для сторонних сниппетов).",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "По умолчанию как Astro обрабатывает <script> в компоненте .astro?",
    "options": [
      "Он копируется дословно из public/",
      "Он обрабатывается и бандлится, как другие ресурсы, с дедупликацией повторяющихся скриптов",
      "Он выполняется на сервере",
      "Он полностью игнорируется"
    ],
    "correctIndex": 1,
    "explanation": "Обработанные скрипты извлекаются, бандлятся и дедуплицируются по страницам.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "configuration"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Что делает <style is:inline>?",
    "options": [
      "Выводит стиль необработанным и без ограничения области",
      "Ограничивает его областью компонента",
      "Обязательно минифицирует его",
      "Перемещает его в CSS-файл в public/"
    ],
    "correctIndex": 0,
    "explanation": "is:inline на style пропускает ограничение области/обработку, аналогично скриптам.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Как развернуть чисто статический сайт Astro?",
    "options": [
      "Вы всегда должны арендовать Node-сервер",
      "Адаптеры обязательны для статики",
      "Запустить astro build и разместить вывод dist/ на любом статическом хостинге (или GitHub Pages с заданным base)",
      "Деплой требует SSR"
    ],
    "correctIndex": 2,
    "explanation": "Статический вывод — это обычные файлы HTML/CSS/JS везде, где работает статический хостинг.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Для проектных сайтов GitHub Pages какая настройка base типична?",
    "options": [
      "base: 'https://github.com/...'",
      "Без base никогда не работает на проектных сайтах",
      "base должен быть портом сервера",
      "base, совпадающий с подпутем репозитория, или относительный base './' в зависимости от настройки"
    ],
    "correctIndex": 3,
    "explanation": "Ресурсы должны разрешаться по адресу /<repo>/, поэтому base согласует сгенерированные URL с подпутем.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Что в итоге даёт SSR-адаптер?",
    "options": [
      "Запуск серверного рендеринга Astro внутри конкретного рантайма/платформы (Node, Vercel, Netlify, Cloudflare и т. д.)",
      "Только оптимизацию изображений",
      "Генерацию карт сайта",
      "Гидратацию компонентов .astro"
    ],
    "correctIndex": 0,
    "explanation": "Каждый адаптер реализует серверную точку входа для своей платформы.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Какое утверждение о frontmatter времени сборки против времени запроса верно?",
    "options": [
      "Статический frontmatter выполняется в браузере",
      "Оба выполняют серверный код; статические сборки запускают его один раз при сборке, SSR — на каждый запрос",
      "Frontmatter SSR никогда не выполняется на сервере",
      "Frontmatter существует только в режиме dev"
    ],
    "correctIndex": 1,
    "explanation": "Время различается по режиму вывода, но выполнение всегда серверное.",
    "docUrl": "https://docs.astro.build/en/concepts/how-astro-works/",
    "topics": [
      "data-fetching",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Дано const isAdmin = true во frontmatter и {isAdmin ? <p>Admin</p> : <p>Guest</p>}, вывод:",
    "options": [
      "<p>Guest</p>",
      "Оба абзаца",
      "Буквальный код тернарного выражения",
      "<p>Admin</p>"
    ],
    "correctIndex": 3,
    "explanation": "Тернарные выражения — обычный приём условного рендеринга в шаблонах Astro.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Дано const n = 3 и <p>{n + 1}</p>, что отображается?",
    "options": [
      "n + 1 как текст",
      "3",
      "4",
      "Ошибка: в выражениях нельзя выполнять математику"
    ],
    "correctIndex": 2,
    "explanation": "Любое выражение на JavaScript можно вставлять внутри фигурных скобок.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Frontmatter: const { show = true } = Astro.props; в шаблоне {show && 'yes'}. Вызов как <C show={false} /> рендерит:",
    "options": [
      "yes",
      "Ничего (false рендерится как пустота)",
      "Текст false",
      "Ошибку"
    ],
    "correctIndex": 1,
    "explanation": "При show=false выражение с && вычисляется по короткой схеме, как и раньше.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Компонент определяет Props { items: string[] } и отображает items в <li>. Вызов с items={['x','y']} даёт:",
    "options": [
      "Два элемента li: x и y",
      "Один элемент li со склеенным значением 'x,y'",
      "Ошибка сборки, потому что массивам в шаблонах Astro нужны ключи",
      "Текст JSON"
    ],
    "correctIndex": 0,
    "explanation": "Шаблоны Astro спокойно перебирают массивы без ключей в стиле React.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Макет: <aside><slot name='side' /></aside><main><slot /></main>. Страница передаёт <p slot='side'>S</p><p>M</p>. Результат:",
    "options": [
      "S и M оба в main, атрибут slot игнорируется",
      "Рендерится только M; содержимое именованного слота отбрасывается",
      "S внутри aside, а M внутри main",
      "S рендерится дважды"
    ],
    "correctIndex": 2,
    "explanation": "Именованные дочерние элементы заполняют свои именованные слоты; безымянные — слот по умолчанию.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Компонент проверяет Astro.slots.has('header') и рендерит обёртку заголовка только если это true. Вызов без слота header:",
    "options": [
      "Пустой заголовок рендерится всегда",
      "Сборка завершается ошибкой",
      "Вместо этого рендерится резервный заголовок слота (если определён) в любом случае",
      "Обёртка пропускается"
    ],
    "correctIndex": 3,
    "explanation": "has() позволяет компоненту ветвиться в зависимости от переданного содержимого; вместе с резервными вариантами оба шаблона сочетаются.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "components"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Дано <div class:list={['a', ['b', 'c'], { d: true, e: false }]} />, итоговый класс:",
    "options": [
      "a b c d",
      "a [b,c] {d:true}",
      "Только c",
      "a b c d e"
    ],
    "correctIndex": 0,
    "explanation": "Вложенные массивы расплющиваются, а class:list включает ключи объектов с истинными значениями.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "<style is:global> body { margin: 0; } </style> в одном макете: эффект таков:",
    "options": [
      "Применяется только внутри дочерних элементов фрагмента этого компонента",
      "Сброс для body применяется на всём сайте на страницах с этим макетом",
      "Проверяется типами, как в TS",
      "Ничего, is:global недопустим"
    ],
    "correctIndex": 1,
    "explanation": "is:global выводит правила из области действия компонента.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "<style> .x :global(.y) { color: red; } </style>: часть :global(.y) находит:",
    "options": [
      "Только .y внутри этого компонента",
      "Ничего, стили не могут нацеливаться на дочерние элементы",
      "Только элемент html",
      "Любой элемент .y, даже из дочерних компонентов/слотовой разметки"
    ],
    "correctIndex": 3,
    "explanation": ":global() позволяет обойти область действия Astro для конкретного селектора.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Страница на 90 % состоит из статичного текста, а внизу есть небольшое <SearchBox client:visible />. Начальная полезная нагрузка JavaScript такова:",
    "options": [
      "Полный фреймворк-бандл страницы",
      "React SPA-бандл для всей страницы",
      "Минимальная: остров поиска гидратируется только при прокрутке рядом с областью видимости",
      "Весь код компонентов дублируется для каждого острова"
    ],
    "correctIndex": 2,
    "explanation": "Острова вместе с гидратацией при появлении в области видимости сохраняют начальный объём JavaScript пропорциональным интерактивности.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Два независимых React-острова на одной странице, у каждого своё состояние. Они:",
    "options": [
      "Автоматически разделяют одно глобальное дерево React",
      "Работают независимо; состояние принадлежит отдельному острову, если вы не разделяете его через props/стор извне",
      "Должны быть объединены в один компонент, чтобы работать",
      "Синхронизируются через Astro.props"
    ],
    "correctIndex": 1,
    "explanation": "Каждый остров — собственный корень гидратации с изолированным состоянием.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Props для острова: <Chart data={points} client:load />, где points — обычный массив объектов из frontmatter. Это работает, потому что:",
    "options": [
      "Обычные массивы/объекты сериализуемы при пересечении границы острова",
      "Подходит любое значение на JavaScript, включая функции",
      "Astro глубоко клонирует экземпляры классов",
      "Props читаются из DOM после загрузки"
    ],
    "correctIndex": 0,
    "explanation": "Сериализуемые данные встраиваются для клиентского компонента.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "data-fetching"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Вызов <TodoList client:idle /> вместо client:load: практическая разница в том, что:",
    "options": [
      "idle никогда не гидратируется",
      "load рендерится только на сервере",
      "idle откладывает гидратацию до простоя браузера после загрузки, а load гидратируется сразу",
      "idle требует прокрутки"
    ],
    "correctIndex": 2,
    "explanation": "В обоих случаях рендеринг выполняет сервер; idle просто откладывает стоимость JavaScript.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "<Popup client:media='(prefers-reduced-motion: no-preference)' /> гидратируется, когда:",
    "options": [
      "Всегда, медиа-запросы игнорируются",
      "Только после клика",
      "Во время сборки",
      "Медиа-запрос reduced-motion пользователя не соответствует reduce, то есть анимации разрешены"
    ],
    "correctIndex": 3,
    "explanation": "Медиа-директивы вычисляют произвольные CSS-медиа-запросы в браузере.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Счётчик на Svelte, используемый как <Counter client:load />, не гидратируется. Вероятно пропущен шаг:",
    "options": [
      "Установка и добавление интеграции Svelte (@astrojs/svelte) в astro.config",
      "Переименование в .astro",
      "Добавление в public/",
      "Обёртка в form"
    ],
    "correctIndex": 0,
    "explanation": "Для каждого фреймворка нужно зарегистрировать его интеграцию-рендерер.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "configuration"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Конфигурация коллекции: схема z.object({ title: z.string(), draft: z.boolean().default(false) }). Запись без draft получает:",
    "options": [
      "Ошибка валидации при сборке",
      "draft = false по умолчанию в Zod, и валидация проходит",
      "draft = undefined, что ломает фильтры, предполагающие boolean",
      "Запись молча отбрасывается"
    ],
    "correctIndex": 1,
    "explanation": "Значения по умолчанию в Zod применяются при разборе по схеме коллекции.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Во frontmatter записи есть rating: 'five', но схема говорит rating: z.number(). Результат сборки:",
    "options": [
      "rating автоматически становится 5",
      "Запись рендерится с молча приведённым rating",
      "Только предупреждение в консоли браузера",
      "Ошибка валидации с указанием записи и поля; сборка завершается с ошибкой"
    ],
    "correctIndex": 3,
    "explanation": "Несоответствие схеме — это ошибка времени сборки в коллекциях контента.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "posts.filter(p => p.data.publishedAt > new Date()).sort(...) во frontmatter сортирует записи блога по:",
    "options": [
      "Только времени изменения файлов в файловой системе",
      "Id записей по алфавиту в любом случае",
      "Типизированным по схеме полям даты publishedAt, по возрастанию/убыванию согласно вашему компаратору",
      "Ничему, даты нельзя сравнивать"
    ],
    "correctIndex": 2,
    "explanation": "Типизированные поля данных (даты становятся объектами Date) поддерживают обычную сортировку на JavaScript.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Glob-загрузчик: glob({ pattern: '**/*.md', base: './src/data/posts' }) загружает записи из:",
    "options": [
      "Только файлов, закоммиченных в git",
      "Markdown-файлов в src/data/posts в коллекцию",
      "Glob-адресов по сети (это другая потребность)",
      "Только CSS-файлов"
    ],
    "correctIndex": 1,
    "explanation": "Glob-загрузчик читает локальные файлы, соответствующие шаблону в пределах base.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "В MDX: import Chart from '../components/Chart.jsx'; затем <Chart client:visible data={[1,2]} /> в тексте. Результат:",
    "options": [
      "Интерактивный остров-диаграмма, встроенный в поток статьи",
      "Парсер Markdown вырезает неизвестные теги",
      "Chart нужно перенести на страницу .astro",
      "Директивы client недопустимы в MDX"
    ],
    "correctIndex": 0,
    "explanation": "MDX поддерживает компоненты и директивы так же, как шаблоны .astro.",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Файл MDX использует выражения в стиле {frontmatter.title}? Правильный современный подход:",
    "options": [
      "Astro.props.frontmatter.title внутри .mdx автоматически",
      "window.frontmatter в браузере",
      "Доступ к значениям frontmatter через цепочку props/макета страницы MDX",
      "MDX вообще не может ссылаться на frontmatter"
    ],
    "correctIndex": 2,
    "explanation": "На странице MDX поля frontmatter доступны как props цепочке страницы/макета.",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "astro-apis"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Тест приоритета маршрутов: файлы about.astro, [page].astro, [...rest].astro. Запрос /about разрешается в:",
    "options": [
      "[...rest].astro",
      "[page].astro",
      "Неоднозначно; Astro выбирает rest",
      "about.astro (статический побеждает)"
    ],
    "correctIndex": 3,
    "explanation": "Статичные сегменты имеют приоритет над динамическими, а динамические — над rest-параметрами.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Запрос /x/y/z при наличии [page].astro и [...rest].astro разрешается в:",
    "options": [
      "[...rest].astro с Astro.params.rest = 'x/y/z'",
      "[page].astro с page='x'",
      "404, rest не может соответствовать слэшам",
      "about.astro"
    ],
    "correctIndex": 0,
    "explanation": "Только маршрут rest может соответствовать нескольким сегментам.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "export async function getStaticPaths() { const res = await fetch(cms); const posts = await res.json(); return posts.map(...)} в статичной сборке выполняет fetch:",
    "options": [
      "Для каждого посетителя в браузере",
      "Один раз во время сборки в Node",
      "При каждой гидратации острова",
      "Только в режиме dev"
    ],
    "correctIndex": 1,
    "explanation": "getStaticPaths — серверный код времени сборки для статичной генерации.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "routing"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "getStaticPaths возвращает [{ params: { slug: 'a' } }, { params: { slug: 'a' } }] с дублем. Результат:",
    "options": [
      "Astro гарантированно молча дедуплицирует",
      "Вторая запись перезаписывает props первой страницы",
      "Сборка всегда успешно создаёт две одинаковые страницы со ссылками",
      "Дублирующий сгенерированный путь; slug в getStaticPaths должны быть уникальными"
    ],
    "correctIndex": 3,
    "explanation": "Дубли — ошибка программиста; держите slug уникальными в getStaticPaths.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Astro.params.slug на сгенерированной странице /blog/hello из getStaticPaths с props { post } и params { slug: 'hello' }:",
    "options": [
      "Astro.params.slug === объект post",
      "undefined, params существуют только в SSR",
      "Astro.params.slug === 'hello'",
      "Равно полному URL"
    ],
    "correctIndex": 2,
    "explanation": "Params доступны как на страницах, сгенерированных SSG, так и на страницах SSR.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Импорт во frontmatter: import posts from '../data/posts.json'; затем перебор posts. В статичной сборке:",
    "options": [
      "Снова извлекается для каждого посетителя с /data/posts.json",
      "JSON встраивается при сборке и запекается в сгенерированные страницы",
      "Автоматически отправляется как отдельный публичный файл",
      "Недопустимо; для импортов JSON нужен fetch"
    ],
    "correctIndex": 1,
    "explanation": "Локальные импорты разрешаются Vite/Astro во время сборки.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Шаблон Promise.all([fetch(a), fetch(b)]).then(...) во frontmatter используется, чтобы:",
    "options": [
      "Извлекать несколько ресурсов параллельно, а не последовательно, а затем выполнить рендеринг",
      "Создавать клиентские маршруты",
      "Гидратировать острова параллельно",
      "Проверять схемы контента"
    ],
    "correctIndex": 0,
    "explanation": "Параллельные await сокращают задержку сборки/запроса для независимых вызовов.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Статичная страница извлекает https://api.example.com/items во время сборки; во время деплоя API недоступен. Результат:",
    "options": [
      "Посетители теперь видят страницу ошибки; сборка ранее завершилась успешно",
      "Astro по умолчанию кэширует API навсегда",
      "Сборка завершается с ошибкой (или даёт ошибку/пустоту), и деплой не отправит молча устаревшие данные, если это не обработано",
      "Страница вместо этого рендерится в браузере"
    ],
    "correctIndex": 2,
    "explanation": "Статичный fetch связывает успех деплоя с доступностью API, если вы не обрабатываете сбои.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "В SSR-frontmatter: if (!Astro.cookies.has('session')) return Astro.redirect('/login'); Неавторизованные посетители:",
    "options": [
      "Кратко видят защищённое содержимое",
      "Получают 404",
      "Им автоматически создаётся cookie",
      "Перенаправляются на /login до рендеринга"
    ],
    "correctIndex": 3,
    "explanation": "Связка cookies.has с redirect — распространённый серверный паттерн гейта авторизации.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Middleware переписывает /old на /new через context.rewrite('/new'). Посетитель:",
    "options": [
      "Видит содержимое /new по URL /old (rewrite, а не redirect)",
      "Видимо перенаправляется с 302 на /new",
      "Получает 404",
      "Загружает страницу дважды в браузере"
    ],
    "correctIndex": 0,
    "explanation": "rewrite отдаёт другой маршрут под исходным URL.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "context.locals.role, установленный в middleware, читается на странице как:",
    "options": [
      "props.role автоматически",
      "Astro.locals.role во frontmatter этой страницы",
      "localStorage.role",
      "CSS-переменная --role"
    ],
    "correctIndex": 1,
    "explanation": "Locals перетекают из middleware в обработчики маршрутов для одного и того же запроса.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Эндпоинт: export const POST = async ({ request }) => { const body = await request.json(); return Response.json({ ok: true, echo: body }) }. Вызов с JSON возвращает:",
    "options": [
      "HTML-ошибку, потому что для POST нужна форма",
      "405, потому что эндпоинты только для GET",
      "Перенаправление на /api",
      "Тот же JSON, отражённый обратно под ключом echo при ok:true"
    ],
    "correctIndex": 3,
    "explanation": "Эндпоинты принимают тела запросов и могут отвечать через Response.json().",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Файл эндпоинта api/feed.xml.ts экспортирует GET, возвращающий XML-строку с Content-Type application/rss+xml. Он отдаёт:",
    "options": [
      "Компонент страницы с именем feed.xml",
      "Ничего; точки в маршрутах запрещены",
      "RSS-ленту по адресу /api/feed.xml, сгенерированную из серверных данных",
      "Только в клиентском JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Эндпоинты — стандартный способ отдавать ленты, карты сайта и вебхуки.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Статичный эндпоинт (prerender = true), возвращающий JSON из коллекции:",
    "options": [
      "Выполняется при каждом запросе на сервере",
      "Генерирует JSON-файл при сборке в dist по маршруту эндпоинта",
      "Требует адаптера",
      "Не может обращаться к коллекциям контента"
    ],
    "correctIndex": 1,
    "explanation": "Предварительно рендеренные эндпоинты ведут себя как статичные страницы для данных времени сборки.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Форма в .astro: <form method='POST' action={actions.subscribe}> со схемой email. При отправке:",
    "options": [
      "Astro маршрутизирует POST в обработчик действия subscribe с провалидированным входом",
      "Браузер переходит на вручную написанную страницу /subscribe",
      "Действие выполняется в браузере",
      "Ничего не происходит без JavaScript-фреймворков"
    ],
    "correctIndex": 0,
    "explanation": "Действия рассчитаны на формы с прогрессивным улучшением, отправляющие запрос на сгенерированные эндпоинты.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Обработчик действия выбрасывает new ActionError({ code: 'UNAUTHORIZED', message: 'Log in' }). Вызывающий код формы, проверяющий result.error, видит:",
    "options": [
      "Страницу с сырым стек-трейсом",
      "Молчаливый успех",
      "Ошибку с кодом UNAUTHORIZED и этим сообщением, а не необработанное падение с 500",
      "Проглоченное исключение без какого-либо сигнала"
    ],
    "correctIndex": 2,
    "explanation": "ActionError создаёт структурированные, обрабатываемые ошибки для клиентов.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Клиентский код: const { data, error } = await actions.getPost({ id: 'x' }); Когда обработчик завершается успешно:",
    "options": [
      "data — это сырой HTTP Response",
      "в error лежит пост",
      "HTML нужно разбирать вручную",
      "в data лежит сериализуемое возвращаемое значение обработчика; error равен undefined"
    ],
    "correctIndex": 3,
    "explanation": "Клиент действий возвращает объект результата вида { data, error }.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "defineAction({ accept: 'form', input: schema, handler }) выбирается для разбора, когда:",
    "options": [
      "Вызывающий код отправляет FormData из <form>, поэтому поля отображаются на схему",
      "Вызов из JavaScript с типизированными объектами (там по умолчанию JSON)",
      "Для GET-эндпоинтов",
      "Для статичных сборок"
    ],
    "correctIndex": 0,
    "explanation": "accept:'form' преобразует записи FormData в соответствии со схемой Zod.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Остров навигации в шапке использует transition:persist, и пользователь щёлкает ссылку при активном ClientRouter. Навигация:",
    "options": [
      "Создаётся заново и закрывается при каждом переходе",
      "Сохраняет свой DOM/состояние (например, открытое меню) при смене страницы",
      "Удаляется с новой страницы",
      "Принудительно выполняет полные перезагрузки"
    ],
    "correctIndex": 1,
    "explanation": "Сохранённые элементы переносятся при переходах с view transitions.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Ссылка с data-astro-reload, по которой щёлкнули при установленном ClientRouter, делает что?",
    "options": [
      "Анимируется, как все ссылки",
      "Открывается в новой вкладке",
      "Не может перейти",
      "Обычный переход с полной перезагрузкой страницы в обход роутера"
    ],
    "correctIndex": 3,
    "explanation": "data-astro-reload выводит этот anchor из клиентской маршрутизации.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Изображения на /gallery и совпадающее изображение на /detail имеют общий transition:name='photo-1'. При переходе:",
    "options": [
      "Оба изображения исчезают",
      "Ошибка дублирующего имени останавливает сборку",
      "Фото анимируется/морфит из позиции в сетке в позицию на странице деталей",
      "Возможны только переходы для текста"
    ],
    "correctIndex": 2,
    "explanation": "Переходы общего элемента связывают элементы с одинаковыми именами в разных документах.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "images-and-assets"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "astro.config i18n: { defaultLocale: 'en', locales: ['en','fr'], routing: { prefixDefaultLocale: false } }. Английская главная страница находится по адресу:",
    "options": [
      "/en/ и /fr/ — оба с префиксами",
      "/, а французская главная — /fr/",
      "/en — главная, корень даёт 404",
      "Существует только /fr"
    ],
    "correctIndex": 1,
    "explanation": "Без префикса для локали по умолчанию она обслуживается в корне, а остальные получают префиксы.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "getRelativeLocaleUrl('fr', 'about') при prefixDefaultLocale false даёт:",
    "options": [
      "/fr/about",
      "about (префикса никогда нет)",
      "/fr (только локаль, путь отброшен)",
      "https://fr.example.com/about"
    ],
    "correctIndex": 0,
    "explanation": "Вспомогательная функция добавляет префикс локали к указанному пути для локалей, не являющихся локалью по умолчанию.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Страница /fr/about отличается от /en/about в основном тем, что:",
    "options": [
      "Astro автоматически переводит весь текст",
      "Для каждой локали обязательны отдельные файлы компонентов",
      "Astro.currentLocale === 'fr' против 'en', и содержимое/строки, которые ваш код выбирает по локали",
      "CSS автоматически переворачивается"
    ],
    "correctIndex": 2,
    "explanation": "Astro маршрутизирует по локали; содержание перевода — ваша ответственность.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "В конфиге site не задан, но компонент строит canonical из Astro.url. Интеграции карты сайта нужно:",
    "options": [
      "SSR-адаптер",
      "Только переменная окружения BASE",
      "Ничего; она угадывает домены",
      "Настроенный URL сайта для выдачи абсолютных URL"
    ],
    "correctIndex": 3,
    "explanation": "Для генерации абсолютных URL нужно знать канонический origin.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Расширение конфига Vite в astro.config (vite: { plugins: [...] }) — это способ:",
    "options": [
      "Добавить плагины Vite, такие как плагин Vite для Tailwind, в конвейер Astro",
      "Полностью заменить Astro",
      "Определить схемы контента",
      "Вручную регистрировать маршруты"
    ],
    "correctIndex": 0,
    "explanation": "Ключ vite вливает дополнительную конфигурацию плагинов/опций Vite в сборку Astro.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Дано <style> .btn { padding: 1rem; } </style> и <button class='btn'>Go</button> в одном файле, кнопка получает:",
    "options": [
      "Никакого оформления, потому что Astro вырезает теги style",
      "Отступ из scoped-правила .btn в этом компоненте",
      "Отступ только после гидратации",
      "Глобальный сброс"
    ],
    "correctIndex": 1,
    "explanation": "Scoped-стили применяются к элементам, происходящим из того же шаблона компонента.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Дано --- const res = await fetch(url); const data = await res.json(); --- data в шаблоне — это:",
    "options": [
      "Ожидающий promise, автоматически разрешаемый шаблоном",
      "Данные из localStorage браузера",
      "Строка отрендеренного HTML",
      "Разобранный JSON из серверного fetch, доступный для рендеринга"
    ],
    "correctIndex": 3,
    "explanation": "Ожидаемые fetch/json во frontmatter делают обычные данные доступными выражениям.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Дана сортированная копия getCollection: [...posts].sort((a,b)=>a.data.title.localeCompare(b.data.title)), исходный массив posts:",
    "options": [
      "Также сортируется на месте",
      "Становится пустым",
      "Остаётся неизменным, потому что spread создаёт копию перед сортировкой",
      "Преобразуется в строки"
    ],
    "correctIndex": 2,
    "explanation": "Копирование перед сортировкой не мутирует извлечённый массив, что полезно при его повторном использовании.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Какая команда создаёт новый проект Astro?",
    "options": [
      "npm init vue",
      "npx vite create-app astro",
      "astro new-server",
      "npm create astro (или pnpm create astro / yarn create astro)"
    ],
    "correctIndex": 3,
    "explanation": "Скаффолдер create-astro (npm create astro@latest) настраивает стартовый проект.",
    "docUrl": "https://docs.astro.build/en/install-and-setup/",
    "topics": [
      "project-structure",
      "configuration"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Какая команда запускает dev-сервер?",
    "options": [
      "astro build --serve",
      "astro publish",
      "astro dev (через npm run dev в стартовом проекте)",
      "node src/pages/index.astro"
    ],
    "correctIndex": 2,
    "explanation": "astro dev запускает локальный сервер разработки с HMR.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "project-structure"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Какая команда создаёт production-сборку?",
    "options": [
      "astro dev --prod",
      "astro build, вывод по умолчанию пишется в dist/",
      "astro export",
      "npm start всегда выполняет сборку"
    ],
    "correctIndex": 1,
    "explanation": "astro build генерирует статичный вывод или серверный бандл в зависимости от конфигурации.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Что делает astro preview?",
    "options": [
      "Локально отдаёт собранный вывод для проверки production-бандла",
      "Запускает dev-сервер с HMR",
      "Загружает на хостинг",
      "Только перегенерирует типы"
    ],
    "correctIndex": 0,
    "explanation": "preview нужен для проверки dist/ перед деплоем.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Что astro check добавляет поверх astro build?",
    "options": [
      "Проходы оптимизации изображений",
      "Деплой на адаптеры",
      "Проверку типов файлов .astro, frontmatter и TS через @astrojs/check",
      "Перевод контента"
    ],
    "correctIndex": 2,
    "explanation": "Сборки транспилят без полной проверки типов; astro check добавляет проход проверки типов.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Как типизируются props компонентов фреймворков при передаче данных из .astro?",
    "options": [
      "Astro всегда автоматически выводит props дочернего компонента из использования",
      "Props должны объявляться в astro.config",
      "Типизация через window props",
      "Обычные TS-props на компоненте; Astro.props на стороне .astro и собственный тип Props компонента независимы"
    ],
    "correctIndex": 3,
    "explanation": "Каждый компонент объявляет собственный контракт props; вызывающий код должен ему удовлетворять.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Какова цель /// <reference types='astro/client' /> в env.d.ts?",
    "options": [
      "Подтягивает амбиентные клиентские типы Astro для файлов .astro и ассетов, таких как изображения и import.meta.env",
      "Регистрирует service worker",
      "Объявляет серверные действия",
      "Импортирует глобальный CSS"
    ],
    "correctIndex": 0,
    "explanation": "Эта строка reference — стандартный способ получить типы Astro в редакторах/tsc.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Какая строгость TypeScript применяется к типам во frontmatter?",
    "options": [
      "Frontmatter — это только JavaScript, типы молча вырезаются без проверки",
      "Frontmatter — настоящий TS: аннотации, интерфейсы и дженерики работают, как в модулях .ts",
      "Разрешён только JSDoc",
      "Типы только для клиента"
    ],
    "correctIndex": 1,
    "explanation": "Разделитель frontmatter принимает синтаксис TS, и astro check его проверяет.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Каково поведение по умолчанию порта у astro dev?",
    "options": [
      "8080 всегда",
      "3000 всегда, как в React",
      "Случайный порт, который нужно узнать из файла конфигурации",
      "По умолчанию отдаёт на 4321, увеличивая номер, если порт занят"
    ],
    "correctIndex": 3,
    "explanation": "4321 — обычный dev-порт Astro.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Как официальный интеграционный модуль карты сайта использует URL сайта?",
    "options": [
      "Задаёт только <title>",
      "Требует SSR",
      "Добавляет префикс настроенного origin сайта к каждому маршруту, формируя абсолютные записи loc",
      "Хранит URL в базе данных"
    ],
    "correctIndex": 2,
    "explanation": "Карты сайта требуют абсолютных URL, отсюда опция site.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "К чему в целом стремится поведение сборки вроде compressHTML?",
    "options": [
      "Переводить контент",
      "Уменьшить статичный HTML-вывод, обрезая незначимые пробелы на сгенерированных страницах",
      "Быстрее гидратировать острова",
      "Шифровать страницы"
    ],
    "correctIndex": 1,
    "explanation": "Опции сжатия обменивают ресурсы CPU при сборке на меньший размер файлов; точное поведение зависит от конфигурации.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Какая папка генерируется командой astro build и её не следует править вручную?",
    "options": [
      "dist/ (или настроенный outDir)",
      "src/pages",
      "public",
      "src/content"
    ],
    "correctIndex": 0,
    "explanation": "dist — это вывод сборки; CI/хостинг перегенерирует его.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "project-structure"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Какова роль адаптера во время деплоя для SSR?",
    "options": [
      "Преобразует .astro в React",
      "Оптимизирует только изображения",
      "Упаковывает серверный рендеринг в запускаемый формат/точку входа целевой платформы",
      "Заменяет коллекции контента"
    ],
    "correctIndex": 2,
    "explanation": "Адаптеры связывают серверный рантайм Astro с Node, Vercel, Netlify, Cloudflare и подобными.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Какой вывод подходит для блога, которому нужен живой JSON-эндпоинт поиска при каждом запросе?",
    "options": [
      "Чисто статичный с клиентским fetch на мёртвый эндпоинт",
      "client:only на каждой странице",
      "Скрипты из папки public",
      "Серверный вывод (или статичный + prerender=false только для эндпоинта) с адаптером"
    ],
    "correctIndex": 3,
    "explanation": "Эндпоинтам времени выполнения нужно серверное выполнение; остальная часть блога может оставаться статичной.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Что предоставляют sessions (серверные сессии Astro) в современном Astro по сути?",
    "options": [
      "Серверное хранилище сессий, доступное через context, отдельное от самих cookie",
      "Синхронизацию с клиентским localStorage",
      "Сессии статичной генерации",
      "Сессии CDN изображений"
    ],
    "correctIndex": 0,
    "explanation": "Astro.sessions хранит серверные данные посетителя, ключом к которым служит cookie.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Почему секреты следует держать вне переменных окружения PUBLIC_?",
    "options": [
      "Они медленнее",
      "Значения PUBLIC_ встраиваются в клиентские бандлы, видимые любому",
      "Они ломают сборки",
      "Они работают только в dev"
    ],
    "correctIndex": 1,
    "explanation": "Всё, что отправляется в браузеры, по определению публично.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Как CSS-фреймворк наподобие Tailwind обычно интегрируется в современный Astro?",
    "options": [
      "Копированием скомпилированного CSS в src/pages",
      "Tailwind не может работать со статичным HTML",
      "Только через client:load на теге style",
      "Через его плагин Vite (или официальную интеграцию), настроенный в astro.config, с утилитами-классами в шаблонах"
    ],
    "correctIndex": 3,
    "explanation": "Astro нейтрален к CSS-фреймворкам; официальная настройка Tailwind подключается к Vite/интеграциям.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "configuration"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Что представляет собой поддержка CSS-вложенности в стилях компонентов Astro?",
    "options": [
      "Вложенность всегда требует Sass",
      "Astro расплющивает вложенность только вручную",
      "Современная CSS-вложенность работает в scoped-блоках <style> как написана и компилируется CSS-конвейером",
      "Вложенные правила недопустимы"
    ],
    "correctIndex": 2,
    "explanation": "Astro пропускает CSS компонентов через свой конвейер стилей, который обрабатывает вложенность в соответствии с поддержкой современных браузеров/сборки.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "В чём преимущество глобальной таблицы стилей перед повторением scoped-сбросов?",
    "options": [
      "Гарантирует отсутствие CSS на каждой странице",
      "Один импорт в макете согласованно применяет сбросы/типографику на каждой странице",
      "Она быстрее гидратируется",
      "Она обязательна для тёмной темы"
    ],
    "correctIndex": 1,
    "explanation": "Общий глобальный CSS избегает дублирования и сохраняет базовые стили единообразными.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Как тёмная тема обычно реализуется с не зависящими от темы шаблонами Astro?",
    "options": [
      "CSS-медиа-запросами или классом/атрибутом data-theme на <html>, переключаемым небольшим инлайн-скриптом, при оформлении через CSS-переменные",
      "В Astro есть встроенная директива dark: для компонентов",
      "Тёмной теме нужен SSR при каждом запросе",
      "Тёмную тему умеет делать только Tailwind"
    ],
    "correctIndex": 0,
    "explanation": "Astro оставляет тему на CSS; макеты красят переменные, а скрипт может переключать класс.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Что означает обсуждение атрибута defer / стратегии загрузки для изображений в Astro?",
    "options": [
      "Все изображения должны загружаться eagerly",
      "Astro запрещает ленивые изображения",
      "Оптимизированным изображениям ниже сгиба полезны подсказки ленивой загрузки, а главное изображение должно загружаться eagerly",
      "loading — это client-директива"
    ],
    "correctIndex": 2,
    "explanation": "Нативные атрибуты loading по-прежнему применимы к тегам img, рендерящимся из компонентов Image.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Чего стремятся достичь подсказки приоритета извлечения / preload для главных изображений?",
    "options": [
      "Откладывать все шрифты",
      "Отключать оптимизацию изображений",
      "Рендерить изображение только на сервере",
      "Извлекать главное изображение LCP рано, не блокируя CSS/JS"
    ],
    "correctIndex": 3,
    "explanation": "Подсказки ресурсов приоритизируют критичные изображения, поздно обнаруживаемые в HTML.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Какая функция Astro генерирует адаптивные варианты изображения из одного источника?",
    "options": [
      "Image/Picture из astro:assets с widths, генерирующими несколько файлов изменённого размера и srcset",
      "Ручное изменение размера через CSS background",
      "Копии в папке public нескольких размеров, которые вы поддерживаете",
      "Только SVG"
    ],
    "correctIndex": 0,
    "explanation": "astro:assets может автоматически выдавать несколько ширин/форматов при сборке.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Как ведут себя SVG-ассеты из src/ при импорте в Astro?",
    "options": [
      "SVG всегда нужно преобразовывать в PNG",
      "Импортированные SVG можно использовать как изображения/компоненты в зависимости от формы импорта, а публичные SVG ссылаются напрямую",
      "astro:assets не умеет работать с SVG",
      "SVG требуют SSR-адаптеров"
    ],
    "correctIndex": 1,
    "explanation": "Обработка SVG зависит от пути импорта; оптимизированная растровая обработка в первую очередь нацелена на битовые форматы.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "В чём разница между Markdown-страницей и записью коллекции контента?",
    "options": [
      "Это одинаковые понятия",
      "Коллекции не могут содержать Markdown",
      "Страницы не могут использовать макеты",
      "Страницы в src/pages напрямую становятся маршрутами; записи коллекций — это данные, которые вы запрашиваете и рендерите внутри собственных маршрутов/макетов"
    ],
    "correctIndex": 3,
    "explanation": "Коллекции отделяют хранение контента от маршрутизации, добавляя схемы и запросы.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx",
      "routing"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Зачем использовать коллекции контента вместо свободных Markdown-файлов в src/pages для блога?",
    "options": [
      "Markdown-страницы нельзя оформлять стилями",
      "Коллекции рендерятся без макетов",
      "Вы получаете проверку по схеме, типизированные данные, запросы и отделение контента от маршрутов",
      "Страницы для блогов устарели"
    ],
    "correctIndex": 2,
    "explanation": "Коллекции — рекомендуемая архитектура блога, когда контент выходит за рамки тривиальных страниц.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Что делает опция generateId у glob-загрузчика (по сути)?",
    "options": [
      "Генерирует первичные ключи базы данных",
      "Настраивает, как id записей выводятся из путей файлов",
      "Создаёт случайные slug во время выполнения",
      "Присваивает позиции коллекции по алфавиту"
    ],
    "correctIndex": 1,
    "explanation": "Id записей по умолчанию выводятся из относительных путей; generateId позволяет их перестроить.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Для чего полезен file-загрузчик?",
    "options": [
      "Загружать структурированные файлы данных (JSON/YAML) как типизированную коллекцию без папки Markdown",
      "Загружать CSS-фреймворки",
      "Извлекать удалённые API при каждом запросе",
      "Гидратировать острова"
    ],
    "correctIndex": 0,
    "explanation": "File-загрузчик превращает отдельные файлы данных в записи, проверенные по схеме.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Как заголовки Markdown извлекаются из отрендеренной записи?",
    "options": [
      "Разбором entry.body регулярками в шаблонах",
      "Заголовки есть только в MDX",
      "render(entry) также возвращает метаданные headings рядом с Content",
      "Astro не может предоставить заголовки"
    ],
    "correctIndex": 2,
    "explanation": "Результат render включает headings для оглавлений.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Что представляет собой точка расширяемости плагинами remark/rehype в Markdown Astro?",
    "options": [
      "Плагины выполняются в браузере при каждом клике",
      "Плагины заменяют макеты",
      "Плагины — это client-директивы",
      "Конфигурация markdown rehypePlugins/remarkPlugins расширяет обработку деревьев HTML Markdown/MDX"
    ],
    "correctIndex": 3,
    "explanation": "Astro открывает хуки unified/remark/rehype в конфигурации Markdown.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "configuration"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Какое утверждение о <Content /> из render(entry) в .astro верно?",
    "options": [
      "Рендерит скомпилированный Markdown/MDX, включая встроенные компоненты, в соответствии с типом файла",
      "Печатает исходный Markdown как текст",
      "Всегда требует клиентской гидратации",
      "Работает только для .md, никогда для .mdx"
    ],
    "correctIndex": 0,
    "explanation": "render() создаёт правильный компонент для типа файла записи.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Какое реалистичное применение у эндпоинта, возвращающего text/plain?",
    "options": [
      "Рендеринг статей блога",
      "Проверки здоровья, ответы в стиле robots, подтверждения вебхуков и простые текстовые полезные нагрузки",
      "Гидратация компонентов",
      "Оформление страниц стилями"
    ],
    "correctIndex": 1,
    "explanation": "Эндпоинты — это ответы на уровне протокола, а не только JSON API.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Порядок обработки запроса по сути в SSR Astro таков:",
    "options": [
      "Сначала выполняется JavaScript браузера, потом сервер",
      "Статичные файлы всегда опережают middleware",
      "Адаптеры обрабатывают запросы до загрузки конфига Astro",
      "Middleware оборачивает совпадающий обработчик страницы/эндпоинта/действия, который выполняется с APIContext/глобальными объектами Astro"
    ],
    "correctIndex": 3,
    "explanation": "Серверный конвейер таков: middleware -> обработчик маршрута.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Что сохраняет rewrite такого, чего не сохраняет redirect?",
    "options": [
      "HTTP-статус 200, став redirect",
      "Строки запросов уникально",
      "Исходный URL в адресной строке",
      "Cookie автоматически"
    ],
    "correctIndex": 2,
    "explanation": "Rewrites отдают другое содержимое под тем же URL; redirects меняют URL.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Когда стоит выбрать Astro.redirect вместо конфиговых redirect?",
    "options": [
      "Никогда, конфиговые redirect покрывают динамичные цели",
      "Когда цель зависит от данных запроса, таких как состояние авторизации или cookie",
      "Только для URL изображений",
      "Когда цель — коллекция контента"
    ],
    "correctIndex": 1,
    "explanation": "Перенаправления времени запроса могут ветвиться по cookie, заголовкам или параметрам; конфиговые redirect — статичные карты.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Какой правильный способ прочитать cookie на сервере?",
    "options": [
      "Astro.cookies.get('name')?.value в серверном коде времени запроса",
      "document.cookie во frontmatter",
      "Astro.props.cookies",
      "localStorage в SSR"
    ],
    "correctIndex": 0,
    "explanation": "API cookie читает cookie запроса и может устанавливать cookie ответа.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Что делает Astro.cookies.delete?",
    "options": [
      "Удаляет файлы с диска",
      "Убирает записи из коллекции",
      "Истекает срок cookie, устанавливая её в ответе с семантикой удаления",
      "Очищает localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Удаление cookie — это выдача просроченного заголовка Set-Cookie.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Как в обработчике действия получить доступ к cookie запроса?",
    "options": [
      "Глобалка Astro.cookies также работает в действиях, как на страницах",
      "window.document.cookie на сервере",
      "props.cookies",
      "Через context.cookies из второго параметра/параметра context обработчика"
    ],
    "correctIndex": 3,
    "explanation": "Обработчики действий получают context с request, cookies, locals и прочим.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Установка заголовка ответа в middleware выполняется:",
    "options": [
      "Мутацией/возвратом ответа от next() или context, например response.headers.set(...)",
      "Добавлением <meta> только в макете",
      "Через Astro.props.headers",
      "CSS не может устанавливать заголовки"
    ],
    "correctIndex": 0,
    "explanation": "Middleware может постобрабатывать Response, возвращённый next().",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Что такое onRequest в middleware?",
    "options": [
      "Хук клиентского роутера",
      "Экспортируемая функция, которую оборачивает defineMiddleware и которая вызывается для каждого подходящего серверного запроса",
      "Только хук сборки",
      "CSS-псевдокласс"
    ],
    "correctIndex": 1,
    "explanation": "export const onRequest = defineMiddleware(...) — это точка входа.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Что в целом сигнализирует экспериментальная или расширенная конфигурация?",
    "options": [
      "Только стабильные API",
      "Уведомления об удалении устаревшего",
      "Хранение production-секретов",
      "Функции, которые могут измениться между минорными версиями; используйте их осознанно"
    ],
    "correctIndex": 3,
    "explanation": "Экспериментальные флаги подключаются добровольно и по определению нестабильны.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Какова роль имени файла src/content.config.ts в новых проектах по сравнению со старым content/config.ts?",
    "options": [
      "Это один и тот же файл, продублированный",
      "content.config.ts предназначен для CSS",
      "Новые проекты Content Layer определяют коллекции в src/content.config.ts в корне src",
      "Старый путь — src/pages/content.ts"
    ],
    "correctIndex": 2,
    "explanation": "Astro перенёс конфигурацию коллекций в src/content.config.ts с загрузчиками.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "project-structure"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Как отсортировать типизированные записи коллекции по дате по убыванию?",
    "options": [
      "Всегда сортировать по entry.id по убыванию",
      "entries.sort((a,b) => b.data.date.getTime() - a.data.date.getTime()) с использованием дат по схеме",
      "Свойство CSS order меняет порядок массива",
      "У getCollection есть встроенная опция sort"
    ],
    "correctIndex": 1,
    "explanation": "Даты из схем — это объекты Date, сортируемые компараторами.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Что даёт возврат props из getStaticPaths по сравнению с извлечением внутри страницы?",
    "options": [
      "Данные, извлечённые один раз в getStaticPaths, передаются для каждого пути на страницу без повторного извлечения по коду маршрута",
      "Props навсегда сериализуются клиенту",
      "Params становятся ненужными",
      "SSR становится обязательным"
    ],
    "correctIndex": 0,
    "explanation": "Паттерн props позволяет избежать дублирующей логики извлечения на каждой сгенерированной странице.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "routing"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Каков компромисс между SSG и SSR для сайта документации с эпизодически вызываемым динамичным поисковым API?",
    "options": [
      "Всё должно быть SSR",
      "Всё должно быть статичным",
      "Предварительно рендерить документацию статично и рендерить на сервере только поисковый эндпоинт ради свежести",
      "Острова заменяют SSR-эндпоинты"
    ],
    "correctIndex": 2,
    "explanation": "Гибридный рендеринг по маршрутам ставит стоимость в соответствие с динамичностью.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Что подразумевает конфигурация вида adapter: vercel() для деплоя?",
    "options": [
      "Любой статичный хостинг без изменений подходит для SSR",
      "Вывод сборки не производится",
      "Страницы становятся только клиентскими",
      "Astro собирает функции/маршруты в ожидаемом этим адаптером формате Vercel"
    ],
    "correctIndex": 3,
    "explanation": "Платформенные адаптеры формируют вывод по соглашениям платформы.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Чем помогает Astro.env / типизированная схема окружения (по сути в серверном коде)?",
    "options": [
      "Объявленные переменные окружения получают проверку и типизированный доступ на сервере вместо рыхлого чтения строк import.meta.env",
      "Открывает секреты браузерам",
      "Заменяет site в astro.config",
      "Хранит контент"
    ],
    "correctIndex": 0,
    "explanation": "Типизированные схемы окружения проверяют конфигурацию выполнения при старте сервера.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Какая реалистичная причина держать большинство страниц статичными даже в SSR-проекте?",
    "options": [
      "Статичные страницы не могут использовать компоненты",
      "Производительность и стоимость: статичные страницы отдаются с CDN без вызовов функций",
      "SSR запрещает коллекции",
      "Адаптеры не любят статичные маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Предварительно рендеренные маршруты избегают вычислений на каждый запрос.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Какая комбинация даёт ноль JS для страницы с встройкой карты и кнопкой-счётчиком?",
    "options": [
      "Вся страница client:only на React",
      "Каждый компонент гидратируется с client:load",
      "Серверные действия только для инкремента счётчика",
      "Статичная страница .astro плюс счётчик как остров фреймворка с client:visible, карта — обычной разметкой iframe/embed"
    ],
    "correctIndex": 3,
    "explanation": "Только по-настоящему интерактивные части отправляют JavaScript, каждая по своему расписанию.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Чего НЕ делает паттерн резервного содержимого у <slot />?",
    "options": [
      "Рендерит резервное содержимое",
      "Принимает дочерние элементы",
      "Не извлекает вложенные данные сам; только рендерит предоставленную или резервную разметку",
      "Его можно проверять условно"
    ],
    "correctIndex": 2,
    "explanation": "Слоты — это сантехника представления; логика данных остаётся во frontmatter/props компонента.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Дано --- const user = { name: 'Ada' }; --- <p>{user.name}</p> рендерит:",
    "options": [
      "{user.name} буквально",
      "Ada внутри абзаца",
      "Ошибку: объекты нельзя вставлять в выражения",
      "undefined, потому что frontmatter только серверный"
    ],
    "correctIndex": 1,
    "explanation": "Вложенный доступ к свойствам в выражениях работает как обычный JavaScript.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Шаблон: {price.toFixed(2)} при price = 12.5 рендерит:",
    "options": [
      "12.50",
      "12.5",
      "price.toFixed(2)",
      "Ошибку"
    ],
    "correctIndex": 0,
    "explanation": "Вызовы методов допустимы внутри выражений Astro.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "{items.length === 0 ? <p>Empty</p> : <ul>{items.map(...)}</ul>} при пустом items рендерит:",
    "options": [
      "Пустой ul",
      "Обе ветки",
      "<p>Empty</p>",
      "Текст false"
    ],
    "correctIndex": 2,
    "explanation": "Тернарное выражение элегантно охраняет рендеринг пустого состояния.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Frontmatter: const posts = await getCollection('blog', p => !p.data.draft); Это использует:",
    "options": [
      "Предложение SQL WHERE",
      "Селектор CSS",
      "Фильтрацию через Astro.props",
      "Форму getCollection с предикатом-фильтром для исключения черновиков"
    ],
    "correctIndex": 3,
    "explanation": "getCollection принимает необязательную функцию фильтра по записям.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Данные записи: { title: 'T', tags: ['a','b'] }. Фильтр p.data.tags.includes('a') сохраняет:",
    "options": [
      "Записи, чей массив tags содержит 'a'",
      "Только записи с заголовком a",
      "Записи с 2 тегами в любом случае",
      "Ничего, массивов в схемах быть не может"
    ],
    "correctIndex": 0,
    "explanation": "Поля-массивы из схем поддерживают проверки includes.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "getStaticPaths: return posts.map(post => ({ params: { slug: post.slug }, props: { post } })). Доступность поля slug зависит от:",
    "options": [
      "props.slug создаётся автоматически",
      "Стабильного идентификатора, который предоставляют ваши записи, обычно выводимого вашим загрузчиком из entry.id",
      "Astro требует свойство .slug у каждой записи",
      "Params должны быть числами"
    ],
    "correctIndex": 1,
    "explanation": "Используйте тот стабильный идентификатор, который предоставляют ваш загрузчик/записи, обычно slug, выведенные из id.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "content-collections"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Код страницы: const { post } = Astro.props; <h1>{post.data.title}</h1> после props { post } из getStaticPaths.",
    "options": [
      "Всегда показывает undefined",
      "Показывает первый пост на каждой странице",
      "Выбрасывает: props запрещены в SSG",
      "Показывает заголовок собственного поста сгенерированной страницы"
    ],
    "correctIndex": 3,
    "explanation": "Props из getStaticPaths — это данные конкретной сгенерированной страницы.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Frontmatter: const url = new URL(Astro.request.url); const q = url.searchParams.get('q') ?? '' в SSR. Для /search?q=astro значение q:",
    "options": [
      "'/search'",
      "undefined, потому что searchParams только клиентский",
      "'astro'",
      "Полное тело запроса"
    ],
    "correctIndex": 2,
    "explanation": "Разбор URL из Astro.request.url даёт значения запроса на сервере.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Обработчик GET эндпоинта: return new Response('ok', { status: 201 }). Отвечает:",
    "options": [
      "Перенаправлением на /ok",
      "Телом ok и статусом 201",
      "HTML-страницей",
      "Статус игнорируется, всегда 200"
    ],
    "correctIndex": 1,
    "explanation": "Конструктор Response задаёт статус и тело эндпоинтов.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Эндпоинт использует Astro.redirect('/new') внутри GET для устаревшего пути /old.ts. Запросы к /old:",
    "options": [
      "Получают ответ-перенаправление на /new",
      "Рендерят new.astro инлайн без статуса",
      "Дают 404, потому что эндпоинты не могут перенаправлять",
      "Извлекают new.astro как JSON"
    ],
    "correctIndex": 0,
    "explanation": "Помощники перенаправления работают и в контексте эндпоинтов.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Middleware: if (context.url.pathname.startsWith('/admin') && !context.locals.user) return context.redirect('/login'); Анонимный заход на /admin:",
    "options": [
      "Рендерит админку с предупреждением",
      "Возвращает 500",
      "Перенаправляется на /login до рендеринга страницы админки",
      "Отдаётся из public/"
    ],
    "correctIndex": 2,
    "explanation": "Охранники в middleware — стандартный паттерн SSR.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Middleware возвращает next(), а затем устанавливает для res заголовок 'X-Frame-Options: DENY'. Результат:",
    "options": [
      "Заголовок появляется только в CSS инструментов разработчика",
      "Astro вырезает пользовательские заголовки",
      "Вместо этого устанавливается cookie",
      "Страницы получают этот заголовок безопасности в ответах, проходящих через middleware"
    ],
    "correctIndex": 3,
    "explanation": "Постобработка ответа от next() — это паттерн заголовков.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Действие: const logout = defineAction({ handler: async (_, ctx) => { ctx.cookies.delete('session', { path: '/' }); return { ok: true } } }); Его вызов:",
    "options": [
      "Удаляет cookie сессии на сервере и возвращает вызывающему коду ok",
      "Очищает localStorage браузера",
      "Выполняет выход из ОС",
      "Удаляет файл"
    ],
    "correctIndex": 0,
    "explanation": "Контекст обработчика открывает доступ к cookie для серверного управления сессиями.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Обработка результата действия формы во frontmatter страницы после действий Astro 5: const result = await actions.preview({ id }); result.error равен undefined, а result.data присутствует — это значит:",
    "options": [
      "Был возвращён HTML",
      "Действие успешно завершилось с этими данными",
      "Форму нужно отправить заново",
      "Позже будет выброшено исключение"
    ],
    "correctIndex": 1,
    "explanation": "Действия возвращают вызывающему коду результаты с дискриминацией вида { data, error }.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Страница A с ClientRouter имеет <div transition:persist>counter stays 3</div>; переход идёт на B без этого элемента. Сохраняемое состояние:",
    "options": [
      "Выбрасывает ошибку гидратации",
      "Навсегда блокирует переход",
      "Дублируется на каждой странице навсегда",
      "Не переносится; при отсутствии совпадающего сохранённого элемента на B его там нет"
    ],
    "correctIndex": 3,
    "explanation": "Persist переносит элементы, присутствующие в обоих документах; отсутствующие выпадают естественным образом.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "На двух страницах есть заголовок с transition:name='title'. При переходе анимируется:",
    "options": [
      "Оба заголовка стопкой",
      "Ничего, имена должны быть статически уникальными по всему сайту",
      "Старый заголовок, морфирующий в новый, как общий элемент",
      "Имена поддерживают только изображения"
    ],
    "correctIndex": 2,
    "explanation": "Общие имена связывают элементы между последовательными документами, а не одновременно.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Конфиг locales ['en','fr','de'], defaultLocale 'fr', prefixDefaultLocale true. Немецкий URL страницы about:",
    "options": [
      "/about для немецкого",
      "/de/about (а французский — /fr/about)",
      "/fr/de/about",
      "https://de.about.example"
    ],
    "correctIndex": 1,
    "explanation": "Префикс для локали по умолчанию даёт каждой локали собственный префикс.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "getRelativeLocaleUrl('en', '/about'), когда en — локаль по умолчанию, а prefixDefaultLocale равен false, возвращает:",
    "options": [
      "'/about' без префикса локали, потому что en — беспрефиксная локаль по умолчанию",
      "Всегда '/en/about'",
      "'en/about' как относительный путь без гарантии начального слэша",
      "Абсолютный URL"
    ],
    "correctIndex": 0,
    "explanation": "URL локали по умолчанию опускают префикс при prefixDefaultLocale = false.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "В компоненте: <a href={getRelativeLocaleUrl(Astro.currentLocale, 'contact')}> со страницы /fr/team. Цель ссылки:",
    "options": [
      "Всегда английская страница contact",
      "Битый относительный путь 'contact'",
      "Страница contact в маршрутизации текущей французской локали",
      "Та же страница"
    ],
    "correctIndex": 2,
    "explanation": "Вспомогательная функция сохраняет локаль при смене сегмента пути.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Импорт изображения: import hero from '../assets/hero.png'; <Image src={hero} alt='' widths={[400,800]} sizes='100vw' /> генерирует:",
    "options": [
      "Один PNG исходного размера в любом случае",
      "CSS background",
      "Ошибку: widths только для удалённых изображений",
      "Адаптивные варианты шириной 400 и 800 с подсказкой sizes='100vw'"
    ],
    "correctIndex": 3,
    "explanation": "widths/sizes управляют генерацией srcset для обработанных изображений.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "<Image src='/banner.jpg' /> указывает на public/banner.jpg: обработка astro:assets:",
    "options": [
      "Не обрабатывает публичные файлы; размеры нужно указывать / трактуется как обычный отдаваемый путь ассета",
      "Оптимизирует и хэширует его, как импорты из src",
      "Всегда завершает сборку с ошибкой",
      "Автоматически преобразует в AVIF"
    ],
    "correctIndex": 0,
    "explanation": "Публичные ассеты обходят обработку astro:assets.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Удалённое Image src 'https://cdn.example.com/a.jpg' без размеров и авторизации:",
    "options": [
      "Всегда работает с выведенным размером",
      "Может не пройти валидацию/оптимизацию, пока шаблон не разрешён и размеры не обработаны",
      "Автоматически скачивается в src",
      "Становится публичным файлом"
    ],
    "correctIndex": 1,
    "explanation": "Разрешённые удалённые шаблоны и явные размеры — безопасный контракт для удалённых изображений.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "configuration"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Стиль: <style define:vars={{ color }}> h1 { color: var(--c) } </style> по сути:",
    "options": [
      "CSS-переменные вообще не могут приходить из frontmatter",
      "color становится глобальной переменной window",
      "Создаёт коллекцию контента",
      "define:vars предназначен для раскрытия в скрипты/стили; использование области действия/переменных стиля должно следовать правилам сериализации define:vars в Astro"
    ],
    "correctIndex": 3,
    "explanation": "define:vars сериализует перечисленные значения frontmatter в контексты инлайн-скриптов/стилей.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Инлайн-скрипт: <script define:vars={{ apiUrl }}> fetch(apiUrl) </script> при apiUrl из frontmatter. В браузере:",
    "options": [
      "apiUrl равен undefined; define:vars только для CSS",
      "Скрипт выполняется на сервере",
      "apiUrl доступен как JS-переменная, внедрённая Astro",
      "Astro заменяет его импортом модуля"
    ],
    "correctIndex": 2,
    "explanation": "define:vars внедряет сериализуемые значения в инлайн-скрипты.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "data-fetching"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "<script is:inline src='https://cdn.example.com/lib.js'></script> будет:",
    "options": [
      "Встроен в JavaScript страницы",
      "Выдан дословно без бандлинга/обработки Astro",
      "Выполнен во время сборки",
      "Получит гидратацию client:load"
    ],
    "correctIndex": 1,
    "explanation": "is:inline выводит скрипт из обработки.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Повторяющиеся одинаковые обработанные теги <script> во многих компонентах .astro приводят к:",
    "options": [
      "Дедупликации/бандлингу в Astro вместо N копий на выходных страницах",
      "Гарантированным N инлайн-копиям",
      "Ошибка сборки",
      "Скрипты только в dev"
    ],
    "correctIndex": 0,
    "explanation": "Обработанные скрипты извлекаются и эффективно разделяются.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Макет импортирует '../styles/global.css', а страница использует этот макет. Страницы без макета:",
    "options": [
      "В любом случае включают его по всему сайту",
      "Не собираются",
      "Не получают автоматически эту глобальную таблицу стилей",
      "Получают CSS через public/"
    ],
    "correctIndex": 2,
    "explanation": "Импорты CSS следуют графу использования импортирующего компонента.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Scoped-стиль нацелен на класс дочернего компонента .child-card, определённый в родителе, но разметка живёт в дочернем. Типичный исход:",
    "options": [
      "Стили родителя всегда проникают сквозь границы в духе shadow",
      "Astro выдаёт ошибку на межкомпонентных селекторах",
      "Разметка дочернего компонента наследует весь CSS родителя",
      "Scoped-стили родителя не достигают внутренностей дочернего компонента; оформляйте сам дочерний компонент или используйте :global/слотовое содержимое, происходящее из родителя"
    ],
    "correctIndex": 3,
    "explanation": "Инкапсуляция компонентов повторяет файловую границу стилей.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Frontmatter может импортировать TS-помощники: import { formatDate } from '../lib/date'; <time>{formatDate(d)}</time> работает, потому что:",
    "options": [
      "Frontmatter — это область модуля TS с обычными импортами",
      "Astro глобально внедряет утилиты",
      "formatDate должен быть client-директивой",
      "Импорты помощников принадлежат public/"
    ],
    "correctIndex": 0,
    "explanation": "Серверные утилиты на TS — первоклассные граждане во frontmatter.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Типизация props: interface Props { variant?: 'primary' | 'secondary' } и <Btn variant='primary' />. Недопустимое значение variant:",
    "options": [
      "Молча приводится к primary",
      "Является ошибкой типа, обнаруживаемой astro check / редактором",
      "Всё равно становится CSS-классом без жалоб в типизированных проектах",
      "Выбрасывает только во время выполнения в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Литеральные union-типы props статически отлавливают недопустимые значения.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "astro.config: export default defineConfig({ site: 'https://example.com', base: '/docs' }). Loc карты сайта для /about:",
    "options": [
      "https://example.com/about, ошибочно игнорируя base",
      "Только относительный /docs/about (карте сайта нужен абсолютный)",
      "undefined",
      "https://example.com/docs/about (применены site + base)"
    ],
    "correctIndex": 3,
    "explanation": "Абсолютные URL карты сайта компонуются из origin сайта и базового пути.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "trailingSlash: 'always', build.format: 'directory'. Маршрут /about выдаётся как:",
    "options": [
      "Только dist/about.html",
      "dist/about/index.html, отдаваемый только по адресу /about, никогда со слэшем в конце",
      "dist/about/index.html, отдаваемый по адресу /about/",
      "public/about/index.html"
    ],
    "correctIndex": 2,
    "explanation": "Каталожный формат плюс always-slash даёт странички-индексы в папках.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "PUBLIC_API_URL=https://api.example.com в .env, клиентский код острова читает import.meta.env.PUBLIC_API_URL и получает:",
    "options": [
      "undefined всегда по замыслу",
      "Значение, встроенное в клиентский бандл",
      "Префиксные переменные может читать только сервер",
      "Runtime-fetch к конфигу Astro"
    ],
    "correctIndex": 1,
    "explanation": "Префиксные переменные окружения инлайнятся в браузер при сборке.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "data-fetching"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "SECRET_KEY без префикса читается в клиентском коде острова через import.meta.env.SECRET_KEY:",
    "options": [
      "undefined в браузерном бандле (не раскрывается)",
      "Секретное значение, как удобно",
      "Страница серверной ошибки",
      "Хранится в cookie"
    ],
    "correctIndex": 0,
    "explanation": "Непрефиксные переменные остаются только серверными.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Статичная сборка с base '/blog' и <a href='/about'>. Лучшая практика для внутренних ссылок:",
    "options": [
      "URL со слэшем всегда ломаются при base в любой настройке, жёстко прописывайте полный домен",
      "Astro автоматически переписывает все href",
      "Используйте относительные/base-aware URL (например, import.meta.env.BASE_URL или относительные пути), чтобы ссылки разрешались под /blog",
      "Используйте client:load на ссылках"
    ],
    "correctIndex": 2,
    "explanation": "Построение URL с учётом base избегает битых ссылок подпути.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Деплой: статичный dist загружен на Netlify без конфигурации адаптера. Присутствует SSR-only файл эндпоинта?",
    "options": [
      "Эндпоинты всегда работают везде",
      "Netlify автоматически обнаруживает обработчики POST как функции без адаптера",
      "Статичный хостинг выполняет TS-эндпоинты",
      "Он не сможет там отдавать динамичные ответы, пока не настроены адаптер/рантайм; статично предварительно рендеренные эндпоинты всё же материализуются файлами"
    ],
    "correctIndex": 3,
    "explanation": "Поведение времени выполнения требует соответствующей сантехники адаптера/платформы.",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Выбор адаптера node standalone и запуск вывода сборки: вы запускаете:",
    "options": [
      "Сгенерированную точку входа Node-сервера, отдающую страницы/эндпоинты при каждом запросе",
      "Только статичные файлы, без процесса",
      "Dev-сервер Vite в production",
      "Оболочку браузерного SPA"
    ],
    "correctIndex": 0,
    "explanation": "Standalone-адаптер Node выдаёт запускаемый серверный процесс.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Страница устанавливает export const prerender = true при выводе сайта 'server'. Эта страница:",
    "options": [
      "В любом случае рендерится при каждом запросе",
      "Предварительно рендерится при сборке и отдаётся статично адаптером/хостингом",
      "Исключается из маршрутизации",
      "Требует client:only"
    ],
    "correctIndex": 1,
    "explanation": "Добровольный предварительный рендеринг — механизм смешивания в проектах с серверным выводом.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Сессии: context.session?.get('user') возвращает:",
    "options": [
      "Значение из localStorage",
      "Всегда результат разбора cookie",
      "Данные записи коллекции",
      "Серверно сохранённые данные сессии посетителя, связанные с cookie сессии"
    ],
    "correctIndex": 3,
    "explanation": "Серверные сессии дополняют cookie серверным хранилищем.",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Заголовки при рендере записи контента: const { Content, headings } = await render(entry); headings используются, чтобы:",
    "options": [
      "Автоматически оформлять теги h стилями",
      "Создавать маршруты для каждого заголовка",
      "Построить оглавление из заголовков записи",
      "Заменить разбор Markdown"
    ],
    "correctIndex": 2,
    "explanation": "render возвращает метаданные headings для генерации оглавления.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Содержимое MDX включает <InteractiveDemo client:load />, экспортированный из файла .tsx. Требование при сборке:",
    "options": [
      "MDX не может встраивать клиентские компоненты",
      "Интеграция фреймворка для рендерера этого компонента должна быть установлена/настроена",
      "Client-директивы в MDX молча вырезаются",
      "Перенести демо в public/"
    ],
    "correctIndex": 1,
    "explanation": "Острова MDX следуют тем же требованиям к интеграциям, что и острова .astro.",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Frontmatter Markdown-страницы указывает на BlogLayout.astro; структура отрендеренного HTML:",
    "options": [
      "Вывод Markdown внутри слота по умолчанию BlogLayout с окружением макета вокруг",
      "Макет игнорируется, если не установлен Astro.props.layout",
      "Markdown становится файлом макета",
      "Переносятся только теги head"
    ],
    "correctIndex": 0,
    "explanation": "Frontmatter layout оборачивает Markdown-страницы в выбранный макет.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Динамичная деталь: getEntry('blog', Astro.params.slug) возвращает undefined для slug, не предгенерированного в SSG. Обработка:",
    "options": [
      "Astro во всех случаях автоматически даёт 404 с вашей пользовательской страницей для undefined-записей",
      "render(undefined) успешно даёт пустое содержимое",
      "Вернуть ответ 404 / Astro.redirect или отрендерить UI «не найдено», проверив undefined",
      "getEntry выбрасывает типизированную ошибку, которую нужно ловить в каждом случае"
    ],
    "correctIndex": 2,
    "explanation": "Защитные проверки undefined превращают отсутствующие записи в корректную обработку 404.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "routing"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Fetch во frontmatter без await: const dataPromise = fetch(url); в шаблоне напрямую используется {dataPromise}. Вероятный результат:",
    "options": [
      "Astro прозрачно автоматически ожидает в шаблонах",
      "Разрешается браузером после гидратации",
      "Автоматически кэшируется как статичный JSON",
      "Объект Promise, строково преобразованный в бессмысленный вывод — сначала выполните await"
    ],
    "correctIndex": 3,
    "explanation": "Шаблоны не выполняют auto-await; выполните await для promise на верхнем уровне во frontmatter.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Вторая страница использует тот же компонент Card, импортированный из src/components, и передаёт другие заголовки. Каждая страница рендерит:",
    "options": [
      "Независимые экземпляры со своими props внутри собственных страниц",
      "Один глобальный Card, чей заголовок меняется везде",
      "Побеждает первый импортированный заголовок для всех",
      "Props утекают между страницами во время выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Компоненты — это шаблоны, создаваемые при каждом использовании с локальными props.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Компонент .astro импортирует React-остров и передаёт ему prop — объект Date. Клиент получает:",
    "options": [
      "Точный экземпляр Date с методами",
      "Сериализованную форму даты/строки по правилам сериализации, а не гарантированный живой набор методов Date",
      "Всегда ошибку, даты запрещены",
      "Выполнение методов Date на сервере при каждом клике"
    ],
    "correctIndex": 1,
    "explanation": "Props островов должны быть сериализуемыми; богатые объекты деградируют до сериализуемых представлений.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Герой с множеством островов: <HeroDashboard client:load /> плюс ниже сгиба <Testimonials client:visible />. Стоимость начальной загрузки определяется в основном:",
    "options": [
      "Оба острова отложены одинаково",
      "Ничем, острова только SSR",
      "Всем статичным текстовым компонентам",
      "Гидратацией hero dashboard сразу, а testimonials отложены до появления в области видимости"
    ],
    "correctIndex": 3,
    "explanation": "Выбор директивы для каждого острова управляет тем, когда приходится платить каждую стоимость JavaScript.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Эндпоинт в src/pages/api/search.ts с prerender=false и серверное действие оба доступны. Выбор поискового UI между вызовом действия и вызовом эндпоинта:",
    "options": [
      "Действия нельзя вызывать из клиентского JavaScript",
      "Эндпоинты не могут проверять вход",
      "Работает любой вариант; действия дают типизированные проверенные результаты, эндпоинты дают сырой контроль HTTP-протокола",
      "Оба нужно использовать вместе при каждом запросе"
    ],
    "correctIndex": 2,
    "explanation": "Выбирайте действия для типизированных RPC-подобных вызовов, эндпоинты — для общего HTTP.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "endpoints"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "astro check запускается в CI на репозитории с ошибкой типа во frontmatter. Ожидаемый результат CI:",
    "options": [
      "Сборка успешна, и предупреждения check по умолчанию всё равно деплоятся",
      "astro check завершается с ненулевым кодом, и CI падает до деплоя",
      "Vite исправляет типы во время выполнения",
      "Ошибку показывают только редакторы"
    ],
    "correctIndex": 1,
    "explanation": "Проверка типов — это гейт, который вы подключаете в CI для отлова ошибок контракта.",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Статичному сайту нужно, чтобы /old-page отдавал содержимое /new-page без изменения адресной строки. Механизм:",
    "options": [
      "Rewrite (middleware/конфиг/правило хостинга), а не redirect",
      "Встройка через iframe с client:only",
      "transition:persist",
      "Props из getStaticPaths"
    ],
    "correctIndex": 0,
    "explanation": "Rewrites прозрачно отображают один URL на вывод другого маршрута.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "ssr-and-adapters"
    ]
  }
];
