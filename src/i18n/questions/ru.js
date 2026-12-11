// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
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
    "question": "Дано\n\n```\nconst title = 'Hello';\n```\n\nи <h1>{title}</h1>, что рендерится?",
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
    "question": "Дано\n\n```\nconst items = ['a','b'];\n```\n\nи {items.map(i => <li>{i}</li>)}, что выводится?",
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
    "question": "Дано\n\n```\nconst show = false;\n```\n\nи {show && <p>Hi</p>}, что рендерится?",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "question": "Дано\n\n```\nconst html = '<b>bold</b>';\n```\n\nи <div set:html={html} />, что вставляется?",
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
    "question": "Дано\n\n```\nconst html = '<b>bold</b>';\n```\n\nи <div>{html}</div>, что видит посетитель?",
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
    "question": "Markdown-файл с frontmatter\n\n```\ntitle: Post\n```\n\nдобавлен в коллекцию контента блога. Как получить title?",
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
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/concepts/why-astro/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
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
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "question": "Дано\n\n```\nconst res = await fetch(url); const data = await res.json();\n```\n\ndata в шаблоне — это:",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "question": "Дано\n\n```\nconst user = { name: 'Ada' };\n```\n\n<p>{user.name}</p> рендерит:",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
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
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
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
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Почему безопасно рендерить {userInput} в шаблоне, когда userInput содержит '<script>alert(1)</script>'?",
    "options": [
      "Astro выполняет его в песочнице",
      "Astro удаляет все угловые скобки из шаблонов",
      "Интерполированные выражения экранируются как текст, в отличие от set:html, который вставляет необработанный HTML",
      "Frontmatter автоматически санитайзирует строки"
    ],
    "correctIndex": 2,
    "explanation": "Обычное выражение вставляется как экранированный текст, поэтому символы разметки показываются буквально. Только директивы, такие как set:html, намеренно вставляют необработанный HTML.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Почему серверно-рендеренной разметке списка в .astro обычно не нужен проп key на каждом элементе?",
    "options": [
      "Astro компилирует шаблон в HTML на сервере, а не сверяет клиентский виртуальный DOM, поэтому ключи в стиле React не нужны",
      "Astro тайно добавляет ключи и предупреждает о дублях",
      "Ключи нужны только для более чем 100 элементов",
      "Каждый отображаемый элемент должен быть веб-компонентом"
    ],
    "correctIndex": 0,
    "explanation": "Map выполняется во время рендера и выдаёт готовый HTML. Ключи решают задачу клиентской сверки списков, которую обычный рендер .astro не выполняет.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Какой тип у значения, прочитанного из Astro.params для сегмента маршрута, такого как [id]?",
    "options": [
      "Число, автоматически разбираемое Astro",
      "Объект, когда сегмент числовой",
      "Undefined, пока роутер не приведёт его по типу",
      "Строка, даже когда сегмент URL выглядит числовым, поэтому преобразуйте её явно при арифметике"
    ],
    "correctIndex": 3,
    "explanation": "Сегменты URL — это строки. Astro.params.id для /42 равен '42', что важно для строгих сравнений и арифметики.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Что происходит, если frontmatter .astro выбрасывает ошибку во время рендера страницы?",
    "options": [
      "Astro тихо рендерит страницу без этой переменной",
      "Рендер/сборка завершается с ошибкой, видимой в dev-оверлее ошибок или логе сборки, вместо выдачи страницы",
      "Astro повторно выполняет frontmatter на клиенте",
      "Пропускаются только стили"
    ],
    "correctIndex": 1,
    "explanation": "Frontmatter — это обычный серверный код, который должен завершиться до рендера шаблона. Неперехваченный throw прерывает этот рендер или сборку.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Какие папки имеют особое значение для самого Astro, в отличие от простых соглашений?",
    "options": [
      "src/layouts/ и src/utils/",
      "src/pages/ (маршрутизация) и src/content/ (коллекции), а src/components/ и src/layouts/ — только обычные места",
      "public/ и src/styles/",
      "Только src/components/ и src/pages/"
    ],
    "correctIndex": 1,
    "explanation": "Astro особым образом обрабатывает pages и content. Компоненты и лейауты могут находиться везде, откуда их можно импортировать; их стандартные папки — соглашения проекта.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Как обрабатываются файлы, помещённые в public/, во время сборки?",
    "options": [
      "Минифицируются и получают хешированные имена автоматически",
      "Импортируются как JavaScript-модули",
      "Преобразуются в компоненты .astro",
      "Копируются в результат дословно в корень сайта без обработки, хеширования или оптимизации"
    ],
    "correctIndex": 3,
    "explanation": "Файлы в public/ обходят конвейер обработки и отдаются как есть, что удобно для robots.txt или favicon, но не даёт оптимизации.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Какой маршрут создаёт src/pages/blog/index.astro?",
    "options": [
      "/blog, индекс раздела блога",
      "/blog/index как видимый дополнительный сегмент",
      "/index",
      "Никакого маршрута, пока не добавлен redirect"
    ],
    "correctIndex": 0,
    "explanation": "Файл index представляет содержащую его папку, поэтому blog/index.astro — это маршрут /blog.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Как соотносятся src/pages/post/[slug].astro и src/pages/post/[slug]/index.astro?",
    "options": [
      "Они дают разную глубину URL",
      "В Astro разрешена только вложенная форма",
      "Обе определяют один и тот же маршрут /post/<slug>, поэтому выберите одну форму для проекта",
      "Вложенная форма создаёт автоматически дочерний маршрут"
    ],
    "correctIndex": 2,
    "explanation": "Файл, названный в честь сегмента, и файл index этого сегмента разрешаются в один и тот же URL. Использование обоих было бы конфликтующим дублем.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Может ли лейаут импортировать и оборачивать другой лейаут в Astro?",
    "options": [
      "Нет, разрешён только один уровень лейаута",
      "Только на Markdown-страницах",
      "Только со специальным флагом конфигурации",
      "Да, лейауты — обычные компоненты, поэтому композиция и вложение лейаутов работает как вложение любого компонента"
    ],
    "correctIndex": 3,
    "explanation": "Лейаут — это компонент с frontmatter, пропсами и обычно слотом. Он может импортировать базовый лейаут и поместить свой слот внутрь слота этого внешнего лейаута.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Требуется ли Astro папка src/layouts/ для работы лейаутов?",
    "options": [
      "Да, лейауты вне неё игнорируются",
      "Нет, это обычная папка, но лейаут в любом импортируемом месте работает, когда страница его импортирует",
      "Да, только для SSR-проектов",
      "Только при использовании Markdown"
    ],
    "correctIndex": 1,
    "explanation": "Astro разрешает лейауты по пути импорта (или по пути layout во frontmatter Markdown), а не сканированием обязательной папки layouts.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "layouts",
      "project-structure"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Что означает, что острова разных фреймворков могут сосуществовать на одной странице Astro?",
    "options": [
      "Они разделяют одно дерево состояния React",
      "Все они должны быть преобразованы в компоненты .astro",
      "Каждый остров гидратируется независимо со своей средой выполнения фреймворка, поэтому виджет React и виджет Vue могут стоять рядом",
      "Гидратируется только один остров на страницу"
    ],
    "correctIndex": 2,
    "explanation": "Острова — это независимые интерактивные области с изолированным состоянием. Astro поддерживает смешивание интеграций фреймворков на одной странице.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Как client:idle решает, когда гидратировать?",
    "options": [
      "Ждёт, пока браузер не будет в простое (requestIdleCallback с fallback-таймаутом), вместо немедленной гидратации при загрузке",
      "Гидратирует только когда элемент входит во viewport",
      "Никогда не гидратируется без щелчка",
      "Гидратируется до того, как распарсен хоть какой-то HTML"
    ],
    "correctIndex": 0,
    "explanation": "client:idle откладывает некритичную гидратацию до периодов простоя, уменьшая конкуренцию с начальным рендером страницы.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Какая клиентская директива даёт самый ранний приоритет гидратации?",
    "options": [
      "client:load, который гидратирует, как только страница загрузилась",
      "client:visible",
      "client:idle",
      "client:media"
    ],
    "correctIndex": 0,
    "explanation": "client:load предназначен для интерактивных элементов выше сгиба, которые должны работать немедленно; idle и visible намеренно откладывают гидратацию.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Что в Content Layer API делает загрузчик (loader)?",
    "options": [
      "Следит за dev-сервером на предмет изменений файлов",
      "Рендерит Markdown в HTML-строки",
      "Заполняет хранилище контента из источника (файлы, glob или удалённый API), после чего записи единообразно читаются через getCollection/getEntry",
      "Компилирует коллекции контента в компоненты React"
    ],
    "correctIndex": 2,
    "explanation": "Загрузчики нормализуют источники в хранилище. Код страницы затем запрашивает записи, не заботясь о том, пришли ли они с диска или из CMS.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Что даёт reference() в схеме контента?",
    "options": [
      "Необработанную HTML-ссылку, вставленную в запись",
      "Типизированную связь с записью в другой коллекции, проверяемую по id этой коллекции",
      "Автоматическое удаление на неё ссылающейся записи",
      "Вторую копию ссылающегося файла на диске"
    ],
    "correctIndex": 1,
    "explanation": "reference('author') типизирует поле как указывающее на запись author, поэтому getEntry может разрешить её, а опечатки завершаются ошибкой проверки.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Почему .mdx-файл может встроить <Counter client:load />, а обычный .md — нет?",
    "options": [
      "Обычные Markdown-файлы рендерятся только на сервере и не могут разрешать импорты",
      "Astro запрещает компоненты во всём Markdown-контенте",
      "MDX обрабатывается конвейером страниц, а Markdown-файлы — изображения",
      "MDX поддерживает импорты ESM и JSX-выражения в контенте, а у .md нет поддержки ни компонентов, ни импортов"
    ],
    "correctIndex": 3,
    "explanation": "MDX компилирует контент как подобный компоненту модуль, поэтому импорты и клиентские директивы работают. Markdown-контент поддерживает только разметку, frontmatter и лейаут.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Что вызывает получение двух независимых API отдельными последовательными await во frontmatter?",
    "options": [
      "Оба запроса выполняются параллельно автоматически",
      "Astro отклоняет сборку",
      "Водопад запросов: второй запрос стартует только после завершения первого, добавляя обе задержки",
      "Браузер предзагружает второй URL"
    ],
    "correctIndex": 2,
    "explanation": "Независимые запросы могут стартовать вместе через Promise.all, чтобы общее ожидание было ближе к более медленному запросу, а не к сумме обоих.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Перед вызовом await res.json() на запросе во время сборки какая проверка даёт более понятные ошибки?",
    "options": [
      "Предположение, что 404 всё равно возвращает идеальные данные",
      "Проверка res.ok и выброс описательной ошибки при неудачном статусе",
      "Оборачивание всего в set:html",
      "Удаление await, чтобы ошибки всплывали выше по стеку"
    ],
    "correctIndex": 1,
    "explanation": "fetch разрешается даже при HTTP-ошибках. Проверка res.ok превращает тихую проблему формы данных в ясную ошибку сборки или выполнения с указанием падающего URL или статуса.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "configuration"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Что требуется для использования '<style lang=\"scss\">' в компоненте .astro?",
    "options": [
      "Установка подходящего пакета препроцессора Sass, чтобы Vite мог скомпилировать ограниченные стили",
      "Установка output в server",
      "Разрешён только обычный CSS",
      "Добавление стиля в public/"
    ],
    "correctIndex": 0,
    "explanation": "Astro обрабатывает стили через Vite. Поддержка Sass (или Less/Stylus) требует установленного пакета; обычный CSS не требует ничего дополнительного.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "В чём разница между '<style is:global>' и ':global(...)' в ограниченном блоке стилей?",
    "options": [
      "Они идентичны и взаимозаменяемы везде",
      ":global только для медиа-запросов",
      "is:global загружает CSS удалённо",
      "is:global снимает ограничение со всего блока, а :global(...) отменяет ограничение только для обёрнутого селектора"
    ],
    "correctIndex": 3,
    "explanation": "is:global делает глобальным каждое правило в этом теге style. :global(selector) сохраняет ограничение для остального и открывает только этот селектор.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Что позволяет делать возможность Picture задавать media для каждого источника, чего нелегко сделать одним srcset у Image?",
    "options": [
      "Отдавать разные кадрирования/арт-дирекшн на разных брейкпоинтах, сопоставляя источники медиа-запросам",
      "Устраняет необходимость в alt-тексте",
      "Делает так, что удалённым изображениям не нужны размеры",
      "Превращает изображение в слот компонента"
    ],
    "correctIndex": 0,
    "explanation": "Источники Picture могут каждый нести своё условие media и кадрирование, поэтому на мобильных и десктопе можно показывать по-разному оформленное изображение, а не просто изменённые в размере версии.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Какое ограничение действует на значения transition:name внутри одной страницы?",
    "options": [
      "Имена должны быть пустыми, чтобы анимация работала",
      "Каждое имя должно быть уникальным на странице, поскольку дублирующиеся имена view-transition конфликтуют при навигации",
      "Имена должны совпадать с именами файлов",
      "На весь сайт разрешено только одно имя transition"
    ],
    "correctIndex": 1,
    "explanation": "Имя — это общий идентификатор элемента на разных страницах. Дубли на одной странице делают сопоставление неоднозначным и могут ломать переходы или вызывать предупреждения.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Что делает fallback маршрутизации i18n (например, fallback: { fr: 'en' })?",
    "options": [
      "Автоматически переводит текст страниц",
      "Перенаправляет каждого посетителя на английский",
      "Удаляет префикс локали по умолчанию",
      "Отдаёт страницу fallback-локали, когда версия запрашиваемой локали отсутствует, вместо 404"
    ],
    "correctIndex": 3,
    "explanation": "Fallback отображает локаль на контент другой локали, когда её собственной страницы не существует, избегая 404 на частично переведённых сайтах.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Почему действие с accept: 'form' по-прежнему работает, когда JavaScript отключён?",
    "options": [
      "Оно рендерится только на клиенте",
      "Формы нельзя использовать с действиями",
      "Форма делает POST на эндпоинт действия, и Astro обрабатывает данные формы, проверку и redirect без клиентского JavaScript",
      "Браузер выполняет обработчик как встроенный скрипт"
    ],
    "correctIndex": 2,
    "explanation": "Действия с формами дружелюбны к прогрессивному улучшению: браузер отправляет форму обычным образом, а сервер проверяет и отвечает — с JS или без него.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Зачем выбрасывать ActionError с кодом вместо обычного Error внутри обработчика действия?",
    "options": [
      "Обычные ошибки преобразуются в успешные пустые ответы",
      "Astro отклоняет обычные ошибки во время сборки",
      "ActionError возвращает вызывающему типизированные код и сообщение, тогда как неожиданная обычная ошибка всплывает как общая серверная ошибка",
      "ActionError отключает проверку по схеме"
    ],
    "correctIndex": 2,
    "explanation": "Коды ActionError, такие как UNAUTHORIZED или BAD_REQUEST, позволяют вызывающим точно реагировать, например показать «войдите» в случае в духе 401.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Чем эндпоинт отличается от страницы .astro по тому, что он возвращает?",
    "options": [
      "Обработчик эндпоинта возвращает Response (данные, текст, JSON, XML) на запрос, а не рендерит шаблон компонента в HTML",
      "Эндпоинты всегда возвращают HTML-страницы",
      "Эндпоинты нельзя маршрутизировать по пути файла",
      "Эндпоинты выполняются только в браузере"
    ],
    "correctIndex": 0,
    "explanation": "Файлы в src/pages, экспортирующие HTTP-обработчики, — это эндпоинты. Они формируют необработанные ответы для API, лент и загрузок вместо рендера разметки.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Как один эндпоинт может обслуживать и JSON-, и HTML-клиентов?",
    "options": [
      "Экспортом двух файлов с одним маршрутом",
      "Проверкой заголовков запроса, таких как Accept, внутри обработчика и возвратом соответствующего Response в согласованном по содержанию формате",
      "Установкой output в server для всех страниц",
      "Astro автоматически преобразует один Response в оба формата"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик получает Request, поэтому может ветвиться по заголовкам, таким как Accept, или параметрам запроса и возвращать подходящее тело и Content-Type.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Что делает export const prerender = false на одной странице в остальном статичном проекте Astro?",
    "options": [
      "Удаляет страницу из сборки",
      "Делает страницу только клиентской",
      "Отключает проверку TypeScript для этой страницы",
      "Включает этой странице рендер по запросу на сервере, для чего нужен адаптер, чтобы её обслуживать"
    ],
    "correctIndex": 3,
    "explanation": "prerender = false на отдельной странице рендерит её во время запроса. У чисто статичного деплоя нет сервера для этого, если адаптер его не предоставляет.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Почему два посетителя могут получить разный HTML от одной и той же SSR-страницы?",
    "options": [
      "Статичные страницы рандомизируются для каждого посетителя",
      "Frontmatter выполняется на каждый запрос, поэтому может ветвиться по cookies, заголовкам, пользователю или данным запроса для этого запроса",
      "Браузеры произвольно переписывают серверный HTML",
      "Astro кеширует каждый SSR-ответ глобально навсегда"
    ],
    "correctIndex": 1,
    "explanation": "Серверно рендерящиеся страницы выполняются на каждый запрос, что позволяет персонализации и проверкам авторизации менять результат для каждого посетителя.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "data-fetching"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "После изменения astro.config.mjs что обычно должно произойти, чтобы запущенный dev-сервер подхватил изменение?",
    "options": [
      "Ничего, конфиг перечитывается на каждый запрос",
      "Нужно обновить только изменённую страницу",
      "Браузер должен очистить все cookies",
      "Перезапустить dev-сервер, потому что Astro загружает конфигурацию при старте"
    ],
    "correctIndex": 3,
    "explanation": "Конфигурация, такая как output, интеграции, base и i18n, читается при старте сервера, поэтому перезапуск применяет новые настройки.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Что управляют server.host и server.port в astro.config?",
    "options": [
      "Привязку хоста и порт dev/preview-сервера, например host: true, чтобы открыть его в сети",
      "Продакшен-домен CDN",
      "Подключение к базе данных для SSR",
      "Только сервер TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Эти опции настраивают локальные dev- и preview-серверы. Конкретный хост или host: true меняет, будет ли сервер доступен за пределами localhost.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Что генерирует или обновляет astro sync?",
    "options": [
      "Выходную папку dist/",
      "Продакшен-зависимости в package.json",
      "Сгенерированные объявления типов .astro (типы и хелперы types и env/props), запускаемые автоматически из dev/build/check",
      "Запись в lockfile для каждой интеграции"
    ],
    "correctIndex": 2,
    "explanation": "astro sync обновляет сгенерированные типы, такие как типы коллекций контента, чтобы редакторы и astro check понимали проект. Обычно он запускается автоматически.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Что происходит с импортом только типов, таким как import type { Post } from '../types', во frontmatter?",
    "options": [
      "Он отправляется в браузер как JSON-модуль",
      "Astro рендерит его как компонент",
      "Он выполняет импортированный файл во время запроса",
      "Импорт стирается при сборке, поскольку несёт только типы, и не даёт кода выполнения"
    ],
    "correctIndex": 3,
    "explanation": "Импорты только типов существуют для проверяльщика и полностью стираются компилятором, поэтому ничего не стоят во время выполнения.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Какое время выполнения нужно чисто статичному деплою Astro?",
    "options": [
      "Никакого, кроме хостинга статичных файлов, отдающего dist/, поскольку страницы и эндпоинты были отрендерены во время сборки",
      "Долгоживущий процесс Node-сервера",
      "Edge-функция на каждый запрос",
      "Пул подключений к базе данных, настроенный в astro.config"
    ],
    "correctIndex": 0,
    "explanation": "Статичный результат — это готовые HTML и ассеты. Любой статичный хост или CDN может отдавать его, не выполняя код Astro на каждый запрос.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Почему собранные ассеты в dist/_astro безопасно агрессивно кешировать?",
    "options": [
      "Astro никогда не меняет их после первой сборки",
      "Их имена файлов содержат хеш контента, поэтому новая сборка даёт новые URL при изменении контента",
      "Они отдаются только из памяти",
      "Браузеры по умолчанию игнорируют кеширование JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "Хешированные имена ассетов позволяют хостам задавать долгое время кеширования: изменившийся контент приходит по новому URL, а неизменённые ассеты остаются в кеше.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Где место React-хукам в проекте Astro?",
    "options": [
      "Внутри frontmatter .astro",
      "Внутри острова компонента фреймворка, а не в обычном компоненте .astro, у которого нет клиентского жизненного цикла компонента",
      "В блоке <style is:global>",
      "В интеграциях astro.config"
    ],
    "correctIndex": 1,
    "explanation": "Компоненты .astro рендерятся один раз на сервере. Хуки и клиентское состояние живут в компоненте фреймворка, который гидратируется как остров.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "islands-and-hydration"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Как читается значение cookie в SSR frontmatter через API Astro.cookies?",
    "options": [
      "Astro.cookies.get('theme')?.value возвращает значение объекта cookie или undefined, если его нет",
      "document.cookie во frontmatter",
      "Astro.params.theme",
      "localStorage.getItem('theme') на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Astro.cookies.get возвращает объект cookie, у которого .value — декодированная строка. На сервере нет ни document, ни localStorage.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Для src/pages/docs/[...slug].astro, посещённого по /docs без следующего сегмента, чему равен Astro.params.slug?",
    "options": [
      "Пустой маршрут должен дать 404 до запуска страницы",
      "Всегда пустая строка",
      "undefined, поскольку параметр остатка совпал с нулём сегментов",
      "Буквальный текст '[...slug]'"
    ],
    "correctIndex": 2,
    "explanation": "Параметр остатка может совпасть с нулём сегментов. В этом случае Astro.params.slug равен undefined, что страницы часто приводят к умолчанию через ?? ''.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Как работает лейаут из frontmatter на странице .mdx?",
    "options": [
      "MDX полностью игнорирует лейауты",
      "Свойство layout (или экспортированный layout) оборачивает скомпилированный контент MDX в заданный компонент лейаута .astro",
      "Лейаут должен быть только компонентом React",
      "Лейауты в MDX применяются только к изображениям"
    ],
    "correctIndex": 1,
    "explanation": "Страницы MDX поддерживают то же оборачивание лейаутом, что и страницы Markdown, при этом результат MDX помещается в слот лейаута.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "layouts"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "На что распространяется ограниченный стиль от компонента, написавшего разметку для слота?",
    "options": [
      "Только на собственные элементы принимающего лейаута",
      "Ни на какие элементы, поскольку контент слота не стилизуется",
      "Только на элементы внутри файла дочернего компонента",
      "На компонент страницы, написавший элемент для слота, поскольку ограничение следует за тем, где разметка написана"
    ],
    "correctIndex": 3,
    "explanation": "Ограниченные стили прикрепляются к разметке, написанной в этом компоненте. Контент, переданный в слот дочернего компонента, написал родитель, поэтому его стилизуют ограниченные правила родителя.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components",
      "layouts"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Что делает inferSize для удалённого изображения в компоненте Image?",
    "options": [
      "Уменьшает исходный файл на CDN",
      "Угадывает размеры по имени файла",
      "Запрашивает удалённое изображение, чтобы вывести его собственные ширину и высоту, когда они не заданы, избегая ошибки сборки",
      "Удаляет атрибуты width/height из результата"
    ],
    "correctIndex": 2,
    "explanation": "У удалённых изображений нужны явные width и height, если не задан inferSize, в этом случае Astro запрашивает метаданные изображения, чтобы узнать его размер.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "data-fetching"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Как ClientRouter обрабатывает позицию прокрутки при навигации?",
    "options": [
      "Всегда перезагружает страницу полностью",
      "Прокручивает вверх при новых переходах и восстанавливает прежнюю позицию для записей истории back/forward",
      "Полностью отключает прокрутку",
      "Прокруткой управляет только адаптер"
    ],
    "correctIndex": 1,
    "explanation": "Роутер имитирует привычное поведение браузера: новые ссылки открываются сверху, а навигация по истории возвращается туда, где пользователь оставил эту страницу.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "При prefixDefaultLocale: false как следует строить внутренние ссылки локалей?",
    "options": [
      "Жёстко прописывать /en/ в каждой ссылке",
      "Никогда не ссылаться между локалями",
      "Всегда использовать абсолютные продакшен-URL",
      "Использовать хелперы, такие как getRelativeLocaleUrl, чтобы локаль по умолчанию оставалась без префикса, а другие локали префиксировались правильно"
    ],
    "correctIndex": 3,
    "explanation": "Жёстко прописанные префиксы ломаются при смене стратегии маршрутизации. Хелперы локалей строят URL, соответствующие настроенному prefixDefaultLocale.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Каково типичное статичное применение эндпоинта sitemap.xml.ts?",
    "options": [
      "Генерация XML-ответа sitemap во время сборки из известных маршрутов или записей коллекций",
      "Хранение паролей пользователей",
      "Гидратация компонентов React",
      "Замена страницы 404"
    ],
    "correctIndex": 0,
    "explanation": "Эндпоинт может возвращать сгенерированный XML с правильным Content-Type, перечисляя пререндеренные URL для краулеров на статичном сайте.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "deployment"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Что в SSR-middleware делает возврат next() (или его ожидание)?",
    "options": [
      "Завершает запрос пустым ответом",
      "Продолжает к совпавшему обработчику страницы, эндпоинта или действия, при желании позволяя middleware осмотреть или изменить ответ",
      "Перенаправляет на главную страницу",
      "Навсегда пропускает всё последующее middleware и рендер"
    ],
    "correctIndex": 1,
    "explanation": "next() передаёт управление дальше. Middleware, сама возвращающая Response, коротит цепочку, а вызов next() позволяет обработчику создать ответ.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Что делает функция предзагрузки Astro для обычных ссылок?",
    "options": [
      "Выполняет frontmatter связанных страниц в браузере",
      "Блокирует навигацию, пока не загрузятся все ассеты",
      "Предзагружает связанные страницы/ассеты до щелчка (настраивается через конфигурацию prefetch или data-astro-prefetch), чтобы навигация ощущалась мгновенной",
      "Работает только на страницах ClientRouter"
    ],
    "correctIndex": 2,
    "explanation": "Предзагрузка заранее в фоне запрашивает целевые страницы до щелчка. Её можно включить в конфиге или выбрать для отдельной ссылки независимо от view transitions.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Зачем запускать astro check в CI, если astro build уже проходит?",
    "options": [
      "Сборка оптимизирует изображения, а check — нет",
      "Check автоматически деплоит preview",
      "Для сборки нужен dev-сервер",
      "Бандлер вырезает типы без их проверки, поэтому ошибки типов могут пройти сборку, но упасть на astro check"
    ],
    "correctIndex": 3,
    "explanation": "astro build транслирует TypeScript, стирая типы. astro check на самом деле проверяет типы во frontmatter, пропсах и конфигурации.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Что даёт сборка с Node standalone-адаптером, чего не даёт статичная сборка?",
    "options": [
      "Только HTML-файлы, без серверного кода",
      "Запускаемую серверную точку входа (например, dist/server/entry.mjs), которую нужно стартовать через Node для обработки запросов",
      "Пакет мобильного приложения",
      "Только клиентские JS-бандлы без HTML"
    ],
    "correctIndex": 1,
    "explanation": "Результат standalone SSR — это сервер, который вы запускаете. Он рендерит страницы и выполняет эндпоинты и действия по запросу под Node.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Что обычно показывает гидратируемый остров до запуска его JavaScript?",
    "options": [
      "Ничего, сервер выдаёт пустой плейсхолдер для всех островов",
      "Пустую страницу до завершения гидратации",
      "Только сообщение об ошибке",
      "Серверно отрендеренный HTML компонента фреймворка, который уже выглядит правильно до подключения интерактивности"
    ],
    "correctIndex": 3,
    "explanation": "Компоненты фреймворков без client:only сначала рендерятся на сервере в HTML. Затем гидратация подключает поведение к этой уже существующей разметке.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Сколько клиентских директив может нести один экземпляр компонента Astro?",
    "options": [
      "Сколько перечислите; последняя всегда молча выигрывает",
      "Ровно две: одна для загрузки и одна для видимости",
      "Одну стратегию гидратации на экземпляр компонента, выбранную по тому, где и когда он должен стать интерактивным",
      "Клиентские директивы разрешены только на компонентах .astro"
    ],
    "correctIndex": 2,
    "explanation": "Каждое использование берёт одну директиву, такую как client:load или client:visible. Выбор правильной для места размещения не даёт отправлять JS раньше, чем нужно.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Дано\n\n```\nconst name = undefined;\n```\n\nи <p>{name ?? 'Guest'}</p>, что отрендерится?",
    "options": [
      "<p>Guest</p>",
      "<p>undefined</p>",
      "<p></p> с ошибкой сборки",
      "<p>null</p>"
    ],
    "correctIndex": 0,
    "explanation": "Оператор nullish coalescing подставляет 'Guest', когда name равен undefined, и эта строка рендерится в абзац.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Дано\n\n```\nconst user = null;\n```\n\nи <p>{user ? user.name : 'Anonymous'}</p>, что показывается?",
    "options": [
      "Ошибка при доступе к user.name",
      "Anonymous",
      "null",
      "Пустой абзац"
    ],
    "correctIndex": 1,
    "explanation": "Условие тернарного оператора ложно для null, поэтому ветка else рендерит 'Anonymous', а user.name никогда не вычисляется.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Frontmatter читает const { pathname } = Astro.url;, а шаблон показывает <span>{pathname}</span> при посещении /pricing. Что появляется?",
    "options": [
      "https://example.com/pricing",
      "pricing без слэша",
      "/pricing",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Astro.url — это объект URL, а pathname — его часть пути, поэтому посетитель видит '/pricing'.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Существует public/favicon.svg, а лейаут пишет <link rel='icon' href='/favicon.svg' />. Что запрашивает браузер?",
    "options": [
      "Хешированный ассет под /_astro/",
      "/src/favicon.svg из dev-дерева исходников",
      "Ничего, файлам public/ сначала нужны JS-импорты",
      "/favicon.svg, поскольку файлы из public/ копируются в корень сайта"
    ],
    "correctIndex": 3,
    "explanation": "Содержимое public/ отображается в корень без изменений, поэтому favicon.svg отдаётся по /favicon.svg и в dev, и в собранном результате.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Страница в src/pages/blog/post.astro импортирует лейаут. Какой относительный путь ведёт в src/layouts/Base.astro?",
    "options": [
      "./layouts/Base.astro",
      "../../layouts/Base.astro",
      "../src/layouts/Base.astro",
      "/layouts/Base.astro как спецификатор модуля"
    ],
    "correctIndex": 1,
    "explanation": "Из src/pages/blog/ '../' ведёт в src/pages/, а '../../' — в src/, затем layouts/Base.astro разрешается правильно.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "layouts"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "src/pages/[lang]/index.astro содержит <h1>{Astro.params.lang}</h1>. Посетитель открывает /fr. Что рендерится?",
    "options": [
      "<h1>fr</h1>",
      "<h1>[lang]</h1>",
      "<h1>index</h1>",
      "404, поскольку файлы index не могут быть динамическими"
    ],
    "correctIndex": 0,
    "explanation": "Сегмент [lang] захватывает 'fr' в Astro.params.lang, а файл index обслуживает маршрут этой папки.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "getStaticPaths возвращает params { slug: 'Hello World' } для src/pages/blog/[slug].astro при статичной сборке. Какой URL генерируется для этого поста?",
    "options": [
      "/blog/Hello%20World, с URL-кодированием пробела",
      "/blog/Hello World с необработанным пробелом в пути файла",
      "/blog/hello-world, автоматически преобразованный в slug",
      "Никакого URL, пробелы отклоняются"
    ],
    "correctIndex": 0,
    "explanation": "Astro процентно кодирует значения параметров при построении URL, поэтому пробел становится %20, хотя Astro.params.slug всё равно получает декодированное значение.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Лейаут определяет только <footer><slot name='footer' /></footer>, а страница передаёт <p slot='foot'>Bye</p> внутрь лейаута. Что происходит с 'Bye'?",
    "options": [
      "Появляется в подвале, поскольку имена сопоставляются нечётко",
      "Не помещается ни в один именованный слот, поэтому отбрасывается, а не показывается в подвале",
      "Заменяет весь лейаут",
      "Появляется в fallback слота по умолчанию"
    ],
    "correctIndex": 1,
    "explanation": "Назначение слотов идёт по точному имени. 'foot' не совпадает ни с одним именем слота, а слота по умолчанию в этом лейауте нет, чтобы его принять.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Базовый лейаут имеет <main><slot /></main>, а Mid (использующий Base) имеет <section><slot /></section>. Страница пишет <Mid><p>X</p></Mid>. Куда попадает X?",
    "options": [
      "Только вне элемента <main>",
      "В <head> страницы",
      "Нигде, вложенные слоты не поддерживаются",
      "Внутри section, который находится внутри main от Base"
    ],
    "correctIndex": 3,
    "explanation": "Каждый слот передаёт своё содержимое внутрь: контент страницы попадает в слот section у Mid, а сам Mid — это контент слота Base внутри main.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "На странице два отдельных React-острова <Counter /> с client:load. Тройной щелчок по кнопке + первого счётчика как меняет счётчики?",
    "options": [
      "Оба счётчика показывают 3",
      "Второй счётчик тоже увеличивается до 3",
      "Только первый остров показывает 3; второй сохраняет своё состояние",
      "Оба сбрасываются, поскольку острова синхронизируют состояние"
    ],
    "correctIndex": 2,
    "explanation": "Каждый остров владеет отдельным состоянием компонента. Взаимодействие с одним островом не меняет счёт другого острова.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "React <Reviews client:load /> находится ниже сгиба далеко вне экрана на длинной странице. Когда загружается его JavaScript?",
    "options": [
      "Только при прокрутке в область видимости",
      "Никогда, client:load — это серверная директива",
      "Немедленно при начальной загрузке страницы, хотя он вне экрана",
      "После того как у каждого другого острова истечёт таймаут"
    ],
    "correctIndex": 2,
    "explanation": "client:load жадно гидратирует при загрузке страницы независимо от позиции во viewport. Ожидание видимости — это именно то, что добавляет client:visible.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Остров мобильного меню использует client:media='(max-width: 600px)'. На десктопном viewport шириной 1280px что происходит?",
    "options": [
      "Он не гидратируется, поскольку медиа-запрос не совпадает",
      "Он гидратируется немедленно, как client:load",
      "Он гидратируется через 600 миллисекунд",
      "Он рендерит только серверную ошибку"
    ],
    "correctIndex": 0,
    "explanation": "client:media гидратирует только пока его медиа-запрос совпадает. Широкий десктоп не совпадает с max-width: 600px.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Дано const author = await getEntry('authors', 'ada'); и шаблон <p>{author.data.name}</p>, где во frontmatter ada.md есть name: 'Ada Lovelace'. Что рендерится?",
    "options": [
      "<p>ada</p>",
      "<p>Ada Lovelace</p>",
      "<p>undefined</p>",
      "Необработанное тело Markdown-файла"
    ],
    "correctIndex": 1,
    "explanation": "getEntry возвращает запись, у которой frontmatter, проверенный по схеме, находится под .data, поэтому author.data.name равен 'Ada Lovelace'.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Поле схемы блога author: reference('authors') содержит 'ada' в посте. Как запись автора разрешается в коде?",
    "options": [
      "author.data уже является полной записью автора",
      "Передачей slug поста в getEntry('blog', 'ada')",
      "Чтением author.name напрямую со ссылки",
      "const authorEntry = await getEntry(post.data.author), что даёт запись authors"
    ],
    "correctIndex": 3,
    "explanation": "reference() хранит типизированный указатель. getEntry принимает этот объект ссылки или его коллекцию/id и возвращает полную ссылаемую запись.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Пост .mdx импортирует React <Chart /> и использует <Chart data={[1, 2]} /> без клиентской директивы. Что видит посетитель?",
    "options": [
      "Ошибку сборки, поскольку MDX не может использовать компоненты",
      "Серверно отрендеренный HTML графика, статичный, поскольку никакая клиентская директива его не гидратирует",
      "Интерактивный график, гидратируемый по умолчанию",
      "Только буквальный текст '<Chart />'"
    ],
    "correctIndex": 1,
    "explanation": "Без клиентской директивы остров JavaScript не создаётся. Интеграция фреймворка всё равно серверно рендерит начальный HTML компонента.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Файл MDX содержит ограждённый блок кода с тегом jsx, показывающий '<Counter client:load />'. При посещении страницы отображается:",
    "options": [
      "Гидратируемый компонент счётчика",
      "Ошибка сборки о дублирующейся директиве",
      "Текст кода внутри блока <pre>, а не живой компонент",
      "Ничего, ограждения вырезают их содержимое"
    ],
    "correctIndex": 2,
    "explanation": "Ограждённые блоки — это буквальные примеры кода. MDX компилирует в настоящие компоненты только JSX вне ограждений.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Во frontmatter: const [a, b] = await Promise.all([fetch(urlA), fetch(urlB)]); с двумя API по 200ms. Фаза запросов занимает приблизительно:",
    "options": [
      "400ms, поскольку запросы всегда сериализуются",
      "Мгновенно, поскольку fetch мокается на сборке",
      "200ms, поскольку оба запроса выполняются конкурентно, а Promise.all ожидает пару",
      "Он планирует оба в браузере после загрузки"
    ],
    "correctIndex": 2,
    "explanation": "Оба вызова fetch стартуют сразу, поэтому Promise.all разрешается, когда придёт более медленный (~200ms) ответ, а не после последовательных 400ms.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "SSR frontmatter делает: const res = await fetch(apiUrl); if (!res.ok) return new Response('Down', { status: 503 }); const data = await res.json(); Когда API недоступен, посетители видят:",
    "options": [
      "503 с телом 'Down', поскольку страница возвращает этот ответ напрямую",
      "Успешную страницу с пустыми данными",
      "JSON ошибки API, распарсенный как данные",
      "Клиентский спиннер повтора навсегда"
    ],
    "correctIndex": 0,
    "explanation": "Возврат Response из frontmatter коротит рендер страницы этим статусом и телом только для этого запроса.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Ограниченный стиль лейаута говорит h1 { color: red; }. Страница, использующая этот лейаут, пишет свой <h1>Page title</h1> как контент слота. Какого цвета заголовок страницы?",
    "options": [
      "Не красный от этого правила, поскольку разметка h1 написана на странице вне ограниченных стилей лейаута",
      "Красный, поскольку стили лейаута каскадируются ко всем потомкам",
      "Красный только в тёмном режиме",
      "Синий, значение Astro по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "Ограниченные стили следуют авторству: правило h1 у лейаута нацелено на элементы h1 в шаблоне лейаута, а не на контент слота, написанный страницей.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Дано <div class:list={['btn', { active: true, hidden: false }, 'btn-primary']} />, какой атрибут class получится?",
    "options": [
      "btn hidden btn-primary",
      "btn active hidden btn-primary",
      "btn active btn-primary",
      "Только btn-primary"
    ],
    "correctIndex": 2,
    "explanation": "class:list включает строки и ключи объектов, чьи значения истинны, поэтому active сохраняется, а hidden (false) отбрасывается.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Picture получает источник с media='(max-width: 600px)' с обрезанным мобильным изображением плюс десктопное значение по умолчанию. На телефоне 390px браузер показывает:",
    "options": [
      "Десктопное значение по умолчанию, изменённое в размере",
      "Сломанное изображение, поскольку источникам media нужен JS",
      "Оба изображения друг под другом",
      "Обрезанное мобильное изображение, поскольку его медиа-запрос совпадает с viewport телефона"
    ],
    "correctIndex": 3,
    "explanation": "Браузер выбирает первый источник Picture, чьё условие media совпадает, поэтому телефон получает мобильное кадрирование.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Использование импортированного локального изображения без пропсов width/height: <Image src={hero} alt='Team' />, где hero импортирован из src/assets. Что происходит?",
    "options": [
      "Сборка падает, поскольку размеры всегда обязательны",
      "Astro использует собственные размеры из метаданных импортированного изображения и выдаёт правильные атрибуты width/height",
      "Astro выдаёт width=100% и height=100%",
      "Изображение полностью пропускается"
    ],
    "correctIndex": 1,
    "explanation": "Импортированные локальные изображения несут метаданные, поэтому Astro знает их натуральный размер и может записать width/height, чтобы предотвратить сдвиг макета.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Остров счётчика в шапке (состояние 5) обёрнут в элемент с transition:persist. При активном ClientRouter пользователь уходит и возвращается. Счётчик показывает:",
    "options": [
      "0, поскольку навигация перемонтирует всё",
      "Случайное значение с новой страницы",
      "Всё ещё 5, поскольку сохранённые DOM и состояние острова переживают клиентскую навигацию",
      "Не отображается, сохранённые элементы удаляются"
    ],
    "correctIndex": 2,
    "explanation": "transition:persist переносит элемент (и состояние его гидратированного острова) через навигации view transitions вместо его пересоздания.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "islands-and-hydration"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Одна страница содержит два разных элемента, оба с transition:name='hero'. Переход на страницу, чей hero тоже использует это имя, даёт:",
    "options": [
      "Оба элемента идеально морфируются",
      "Неоднозначное сопоставление общего имени, поэтому переход может предупредить или анимировать не тот элемент",
      "Astro автоматически переименовывает дубли",
      "Принудительно полную перезагрузку страницы"
    ],
    "correctIndex": 1,
    "explanation": "Имена — это кросс-страничный идентификатор для морфинга. Дублирование одного имени на странице делает пару неоднозначной и ненадёжной.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "В конфиге defaultLocale 'en' с prefixDefaultLocale: false. getRelativeLocaleUrl('de', 'about') вызывается с любой страницы. Он возвращает:",
    "options": [
      "/de/about",
      "/about",
      "de/about без ведущего слэша в смысле href",
      "https://example.com/de/about всегда"
    ],
    "correctIndex": 0,
    "explanation": "Немецкий — не локаль по умолчанию, поэтому он получает свой префикс, а хелпер строит путь /de/about от корня.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Локали i18n — ['en', 'fr'], а страница на /fr/about читает Astro.currentLocale. Какое значение она получит?",
    "options": [
      "en, всегда",
      "undefined на маршрутах index",
      "/fr/about",
      "'fr', выведенная из префикса локали в URL"
    ],
    "correctIndex": 3,
    "explanation": "currentLocale отражает раздел локали текущего маршрута, поэтому /fr/about сообщает 'fr'.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Форма отправляется действию со схемой входа z.object({ email: z.string().email() }), а посетитель вводит 'not-an-email'. Что происходит?",
    "options": [
      "Обработчик выполняется с некорректным email",
      "Проверка падает до обработчика, и вызывающий получает ошибку проверки для email",
      "Astro тихо исправляет адрес",
      "Браузер блокирует отправку только как нативную ошибку"
    ],
    "correctIndex": 1,
    "explanation": "Проверка по схеме выполняется первой; при неудаче обработчик не вызывается, а результат формы несёт ошибку поля.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Клиентский код: const result = await actions.login({ email: 'a@b.co' }); обработчик возвращает { token: 't1' }. Что такое result?",
    "options": [
      "{ data: { token: 't1' } } с error undefined",
      "{ token: 't1' } на верхнем уровне без обёртки",
      "Необработанный HTTP Response-объект",
      "'' пустая строка при успехе"
    ],
    "correctIndex": 0,
    "explanation": "Вызов действия из кода разрешается в объект результата: data хранит возвращённое обработчиком значение, а error при успехе равен undefined.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Endpoint GET делает return Response.json({ ok: true }). Клиент, запрашивающий его, получает по умолчанию:",
    "options": [
      "Статус 201 и тело text/plain",
      "Статус 404 с JSON-текстом",
      "HTML-страницу, оборачивающую JSON",
      "Статус 200, Content-Type application/json, тело '{\"ok\":true}' как JSON-текст"
    ],
    "correctIndex": 3,
    "explanation": "Response.json сериализует значение, задаёт тип контента JSON и по умолчанию использует статус 200, если не указано иное.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "POST-эндпоинт делает const form = await request.formData(); const name = form.get('name'); для обычного POST HTML-формы. Что такое name?",
    "options": [
      "Всегда null для POST форм",
      "Весь URL запроса",
      "Отправленное значение поля 'name' как строка (или File для файловых входов)",
      "Объект, распарсенный из JSON"
    ],
    "correctIndex": 2,
    "explanation": "request.formData() разбирает тела urlencoded или multipart, а .get возвращает значение поля.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "data-fetching"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "SSR-страница (prerender = false) рендерит <time>{new Date().toISOString()}</time> во frontmatter. Два запроса с разницей в секунду показывают:",
    "options": [
      "Разные метки времени, поскольку frontmatter выполняется снова на каждый запрос",
      "Идентичную метку времени сборки",
      "Пустые элементы time при втором посещении",
      "Вместо этого локальное время клиента"
    ],
    "correctIndex": 0,
    "explanation": "Страницы по запросу выполняют frontmatter на каждый запрос, поэтому свеже вычисленная метка времени меняется между посещениями.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "data-fetching"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "SSR-middleware для /admin делает: if (!context.locals.user) return context.redirect('/login'); Анонимный запрос к /admin получает:",
    "options": [
      "Страницу администратора с предупреждающим баннером",
      "Пустой ответ 200",
      "Redirect-ответ на /login, и обработчик администратора никогда не запускается",
      "Клиентский push роутера на /login"
    ],
    "correctIndex": 2,
    "explanation": "Возврат redirect-ответа из middleware коротит запрос до запуска обработчика страницы.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "В конфиге заданы site: 'https://example.com' и integrations: [sitemap()]. После astro build краулеры могут забрать sitemap по адресу:",
    "options": [
      "/sitemap.html",
      "/robots.txt — единственный сгенерированный результат без site",
      "/wp-sitemap.xml",
      "/sitemap-index.xml, с абсолютными URL, построенными из site"
    ],
    "correctIndex": 3,
    "explanation": "Интеграция sitemap пишет свой индекс с использованием настроенного site URL, чтобы адреса были абсолютными и правильными для origin деплоя.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "В конфиге trailingSlash: 'ignore' и build.format: 'directory'. Маршрут /about выдаётся как:",
    "options": [
      "/about.html всегда",
      "/about/ с принудительным redirect с /about",
      "/about (без завершающего слэша) как ошибка",
      "/about/ как индекс папки, без того чтобы Astro форсировал redirect"
    ],
    "correctIndex": 3,
    "explanation": "Формат directory выдаёт about/index.html. 'ignore' означает, что Astro не перенаправляет между вариантами со слэшем и просто отдаёт сгенерированное.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Frontmatter объявляет const post: { title: string } = { title: 42 }; а CI запускает astro check. Что сообщается?",
    "options": [
      "Нет ошибки, типы — только документация",
      "Ошибка выполнения в браузере",
      "Предупреждение CSS",
      "Ошибка типа: number не присваивается string для title"
    ],
    "correctIndex": 3,
    "explanation": "astro check проверяет типы во frontmatter, поэтому несоответствующее присваивание помечается, хотя транслирующая сборка вырезала бы аннотацию.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Страница .astro передаёт tags={'a'} (строку) React-острову, у которого тип пропсов { tags: string[] }. astro check сообщает:",
    "options": [
      "Ничего, пропсы нетипизированы между фреймворками",
      "Ошибку типа, поскольку string не присваивается string[] для пропсов острова",
      "Только подсказку линтера без падения",
      "Он автоматически преобразует строку в массив"
    ],
    "correctIndex": 1,
    "explanation": "Пропсы компонентов фреймворков типизированы в месте использования. Передача строки там, где требуется string[], — ошибка на этапе проверки.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "islands-and-hydration"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Сайт проекта GitHub Pages — репозиторий user.github.io/my-game, а astro.config задаёт base: '/my-game'. Запрошенные URL собранных ассетов под /_astro берутся из:",
    "options": [
      "Корня домена, игнорируя base",
      "Случайного пути CDN",
      "/my-game/_astro/..., чтобы ассеты разрешались под подпуть проекта",
      "src/assets/... в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "base префиксирует сгенерированные URL ассетов и маршрутов, соответствуя пути /<repo>/, где живёт сайт проекта Pages.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "При собранном Node standalone-адаптере вы стартуете продакшен через node ./dist/server/entry.mjs. Затем запросы обрабатывает:",
    "options": [
      "Этот процесс Node-сервера, рендерящий SSR-страницы и эндпоинты по запросу",
      "astro dev с HMR",
      "Только файловый сервер статичного хоста",
      "Воркер браузера"
    ],
    "correctIndex": 0,
    "explanation": "Результат standalone — это запускаемый Node-сервер. Запуск его точки входа стартует процесс, рендерящий страницы на каждый запрос.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Одна и та же разметка острова <Counter client:load /> включена дважды на одну страницу через общий компонент. Каждый экземпляр ведёт себя как:",
    "options": [
      "Два представления, привязанные к одному общему объекту состояния",
      "Один остров; второй убирается дедупликацией",
      "Отдельный остров со своим независимым состоянием",
      "Статичное изображение после первого использования"
    ],
    "correctIndex": 2,
    "explanation": "Каждое использование компонента гидратируется как собственный экземпляр острова. Включение компонента дважды создаёт два счётчика с независимым состоянием.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "components"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "На странице есть hero <Search client:load /> и подвальный <Newsletter client:visible />. При первой отрисовке до прокрутки дополнительный JS загружается в основном для:",
    "options": [
      "Hero-острова поиска, поскольку client:load гидратирует немедленно, а подвал ждёт видимости",
      "Обоих островов одинаково, поскольку директивы разделяют время одного бандла",
      "Ни для одного острова, поскольку оба откладываются",
      "Только для подвальной рассылки"
    ],
    "correctIndex": 0,
    "explanation": "client:load платит цену гидратации при загрузке. client:visible откладывает остров подвала, пока он не приблизится к viewport.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Загруженная через glob коллекция блога содержит src/content/blog/first-post.md. Для этой записи entry.id по умолчанию равен:",
    "options": [
      "'src/content/blog/first-post.md'",
      "'First Post'",
      "[object Object]",
      "'first-post', выведенный из пути файла относительно базы коллекции без его расширения"
    ],
    "correctIndex": 3,
    "explanation": "Glob-загрузчик генерирует id из относительного пути (минус расширение при generateId по умолчанию), делая 'first-post' ключом поиска.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Frontmatter ждёт fetch A (300ms) и только потом стартует fetch B (200ms), оба при статичной сборке. Общее время запросов около:",
    "options": [
      "300ms, более медленного из двух",
      "500ms, поскольку await выполняются последовательно",
      "200ms, поскольку B предзагружается",
      "Бесконечно, поскольку последовательный fetch заходит в тупик"
    ],
    "correctIndex": 1,
    "explanation": "Последовательные await складывают задержки. Promise.all перекрыл бы их; обычные последовательные операторы await — нет.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Дано\n\n```\nconst accent = 'tomato';\n```\n\nи <style define:vars={{ accent }}> h1 { color: var(--accent); } </style>, цвет h1:",
    "options": [
      "Наследуемый цвет body, поскольку define:vars не доходит до CSS",
      "Tomato, переданный на сервере как CSS-пользовательское свойство --accent",
      "Недопустим, define:vars только для скриптов",
      "Красный, значение по умолчанию для ограниченных стилей"
    ],
    "correctIndex": 1,
    "explanation": "define:vars на теге style открывает значения frontmatter как CSS-переменные, поэтому var(--accent) разрешается в tomato в сгенерированной таблице стилей.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Дано <Picture src={hero} formats={['avif', 'webp']} /> в браузере с поддержкой AVIF, обслуживаемый формат изображения:",
    "options": [
      "Всегда исходный JPEG",
      "Только веб-сцены, AVIF игнорируется",
      "Никакого изображения, formats требуют клиентского JS",
      "AVIF, поскольку браузер выбирает первый поддерживаемый источник в сгенерированном элементе picture"
    ],
    "correctIndex": 3,
    "explanation": "Picture выдаёт несколько источников; браузер выбирает первый поддерживаемый им формат, предпочитая здесь AVIF.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Ссылка навигации имеет data-astro-reload при активном ClientRouter, а на целевой странице остров счётчика стартует с 0. Щелчок по ссылке:",
    "options": [
      "Принудительно полностью перезагружает документ, сбрасывая клиентское состояние, такое как счётчик, к начальному рендеру",
      "Меняет страницы на клиенте, как любая другая ссылка",
      "Только предзагружает цель",
      "Открывает цель в новой вкладке"
    ],
    "correctIndex": 0,
    "explanation": "data-astro-reload выводит эту навигацию из роутера, поэтому браузер выполняет обычную полную загрузку и свежее состояние островов.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Обработчик действия формы завершается return Astro.redirect('/thanks'); после успешной отправки формы без JS браузер оказывается:",
    "options": [
      "На той же форме с телом redirect в виде текста",
      "На /thanks только если JavaScript перехватит отправку",
      "Перешедшим на /thanks, следуя за redirect-ответом от действия",
      "На пустой странице, поскольку действия не могут делать redirect"
    ],
    "correctIndex": 2,
    "explanation": "Действия с формами возвращают HTTP-ответ, как любой эндпоинт. Redirect-ответ отправляет браузер на /thanks с JS или без него.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Динамический эндпоинт src/pages/api/[id].ts экспортирует getStaticPaths, возвращающий id 1 и 2, и пререндерится. Статичная сборка:",
    "options": [
      "Выдаёт файлы ответов /api/1 и /api/2 во время сборки",
      "Отклоняет getStaticPaths в эндпоинтах",
      "Выдаёт только /api/ как листинг папки",
      "Требует client:load для генерации файлов"
    ],
    "correctIndex": 0,
    "explanation": "Пререндеренные динамические эндпоинты используют getStaticPaths точно как страницы, создавая один статичный файл ответа на каждый возвращённый набор параметров.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "routing"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Полностью пререндеренная статичная страница читает Astro.locals.user, чтобы персонализировать приветствие. В продакшене locals для этой страницы:",
    "options": [
      "Автоматически отправляются из браузера каждого посетителя",
      "Доступны, поскольку middleware выполняется на сборке для каждого пользователя",
      "Не являются данными на запрос, поскольку во время сборки нет запроса, из которого можно было бы заполнить locals",
      "Загружаются Astro из localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Пререндеренные страницы собираются один раз без контекста посетителя. Locals на запрос требуют рендера по запросу, где middleware выполняется на каждый запрос.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "В SSR frontmatter читается import.meta.env.PUBLIC_API_URL при деплое с PUBLIC_API_URL=https://api.example.com. Он вычисляется в:",
    "options": [
      "undefined, поскольку публичные переменные только для браузера",
      "'https://api.example.com', по замыслу открытый и серверному, и клиентскому коду",
      "Буквальный текст 'PUBLIC_API_URL'",
      "Функцию, которая запрашивает API"
    ],
    "correctIndex": 1,
    "explanation": "Переменные с префиксом PUBLIC_ намеренно публичны: они доступны во frontmatter и отправляются в клиентские бандлы.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Проект с output, оставленным статичным (без адаптера), добавляет страницу с export const prerender = false и без других изменений. astro build затем:",
    "options": [
      "Тихо всё равно её пререндерит",
      "Направляет её в маршрут только для клиента",
      "Автоматически хостит её на serverless-уровне статичного хоста",
      "Требует адаптер для рендера по запросу, поэтому сборка не может завершиться как чисто статичный сайт"
    ],
    "correctIndex": 3,
    "explanation": "Страницам по запросу нужна серверная среда выполнения. Без адаптера статичной сборке негде выполнять страницы с prerender = false.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Каким ограничением должны обладать значения, передаваемые с define:vars в тег script?",
    "options": [
      "Они могут содержать живые функции и DOM-узлы",
      "Они выполняются в браузере как серверный код",
      "Они должны быть сериализуемыми значениями, поскольку Astro встраивает их как данные в сгенерированный встроенный скрипт",
      "Они могут быть только числами"
    ],
    "correctIndex": 2,
    "explanation": "define:vars сериализует значения frontmatter в страницу, чтобы клиентский скрипт мог их читать. Функции и экземпляры классов не могут пересечь эту границу сериализации.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "В SSR frontmatter как прочитать заголовок Host входящего запроса?",
    "options": [
      "Astro.request.headers.get('host') возвращает значение заголовка Host",
      "Astro.url.host — единственный вариант, а заголовки недоступны",
      "document.location.host во frontmatter",
      "Astro.params.host"
    ],
    "correctIndex": 0,
    "explanation": "Astro.request — это серверный объект Request, поэтому его Headers API открывает host и любой другой заголовок запроса.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Что делает разворот пропсов на элемент внутри компонента, как в <article {...Astro.props}>?",
    "options": [
      "Регистрирует клиентскую директиву",
      "Преобразует элемент в веб-компонент",
      "Удаляет дублирующиеся атрибуты",
      "Передаёт каждый полученный проп как атрибут на этот элемент"
    ],
    "correctIndex": 3,
    "explanation": "Разворот атрибутов копирует объект пропсов на элемент — обычный паттерн для оборачивающих компонентов, пропускающих такие атрибуты, как class или id.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Что обычно делает tsconfig.json стартового проекта для типов Astro?",
    "options": [
      "Полностью заменяет astro.config",
      "Расширяет сгенерированный базовый tsconfig Astro (.astro/tsconfigs/base.json), чтобы инструментарий редактора подхватил типы Astro",
      "Отключает строгий режим глобально",
      "Явно перечисляет каждый файл компонента"
    ],
    "correctIndex": 1,
    "explanation": "Сгенерированный базовый конфиг несёт опции компилятора Astro. Его расширение удерживает редактор и astro check в согласии со сгенерированными типами.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Какие сгенерированные артефакты относятся в .gitignore типичного проекта Astro?",
    "options": [
      "src/pages/ и astro.config.mjs",
      "package.json и topics.json",
      "Только README.md",
      "node_modules/, dist/ и сгенерированная папка типов/кеша .astro/"
    ],
    "correctIndex": 3,
    "explanation": "Зависимости, результат сборки и сгенерированные файлы типов/кеша локально воспроизводимы, поэтому стартовый .gitignore исключает все три.",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "configuration"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Могут ли src/pages/feed.astro и src/pages/feed.ts (эндпоинт) сосуществовать как маршруты?",
    "options": [
      "Нет, оба отображаются в /feed, создавая конфликт маршрутизации; путь обслуживает одну страницу или один эндпоинт",
      "Да, .astro всегда молча выигрывает",
      "Да, эндпоинт автоматически обрабатывает POST, а страница GET",
      "Только если один использует prerender = false"
    ],
    "correctIndex": 0,
    "explanation": "Маршруты разрешаются по пути URL. Два файла, дающие /feed, неоднозначны независимо от расширения.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "endpoints"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Какая проблема возникает от соседних динамических маршрутов [id].astro и [slug].astro в одной папке?",
    "options": [
      "Astro объединяет их в один параметр",
      "Они вкладываются как родительский и дочерний маршруты",
      "Оба совпадают с одним и тем же одиночным сегментом, поэтому маршрутизация неоднозначна, и один затеняет или конфликтует с другим",
      "Динамические сегменты вообще не могут быть соседями"
    ],
    "correctIndex": 2,
    "explanation": "Два по-разному названных параметра на одном уровне совпадают с идентичными URL. Astro не может знать, какой странице принадлежит запрос с одним сегментом.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Какое преимущество даёт помещение получения общесайтовых данных во frontmatter лейаута?",
    "options": [
      "Оно выполняется в браузере каждого посетителя",
      "Каждая страница, использующая лейаут, получает эти данные frontmatter (навигация, конфиг), не повторяя запрос на каждой странице",
      "Оно отключает слот",
      "Оно делает лейаут серверным действием"
    ],
    "correctIndex": 1,
    "explanation": "Frontmatter лейаута выполняется везде, где рендерится лейаут, поэтому общие данные оформления определяются один раз и переиспользуются всеми страницами, принявшими лейаут.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "data-fetching"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Как страница обычно задаёт свои <title> и мета-описание при использовании общего лейаута?",
    "options": [
      "Редактированием файла лейаута для каждой страницы",
      "Клиентским скриптом после загрузки",
      "Помещением текста в слот по умолчанию",
      "Передачей пропсов title/description, которые лейаут рендерит в свои элементы head"
    ],
    "correctIndex": 3,
    "explanation": "Лейауты получают пропсы как любой компонент. Страницы передают title и description, а лейаут интерполирует их в теги title и meta.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Почему client:only вредит SEO и рендеру без JS для важного контента?",
    "options": [
      "Он шифрует HTML",
      "Он всегда требует SSR-адаптер",
      "Сервер не выдаёт HTML для этого компонента, поэтому краулеры и посетители без JS пропускают контент, пока/если JS не запустится",
      "Он отключает все другие острова на странице"
    ],
    "correctIndex": 2,
    "explanation": "client:only полностью пропускает серверный рендер. Контент, важный для индексации или первой отрисовки, должен вместо этого гидратировать серверно отрендеренный остров.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Какой браузерный механизм обеспечивает время гидратации client:visible?",
    "options": [
      "IntersectionObserver, наблюдающий за элементом острова и гидратирующий, когда он приближается или входит во viewport",
      "Фиксированный таймер на 2 секунды после загрузки",
      "Только события изменения размера окна",
      "Циклы requestAnimationFrame"
    ],
    "correctIndex": 0,
    "explanation": "client:visible наблюдает пересечение элемента с viewport и гидратирует, как только он становится (или вот-вот станет) видимым.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Если запрос острова client:media изначально не совпадает, но начинает совпадать после изменения размера окна пользователем, Astro:",
    "options": [
      "Гидратирует его, когда медиа-запрос совпадает",
      "Никогда его не гидратирует при этом просмотре страницы",
      "Перезагружает всю страницу",
      "Удаляет компонент из DOM"
    ],
    "correctIndex": 0,
    "explanation": "Astro слушает изменения медиа-запроса, поэтому попадание в совпадающий диапазон запускает гидратацию в этот момент.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "В Content Layer API что идентифицирует запись для getEntry при использовании загрузчиков?",
    "options": [
      "Только её абсолютный путь файла",
      "Её id записи (entry.id), который загрузчики генерируют или настраивают, заменяя старый поиск по slug",
      "Текст её первого заголовка",
      "Номер её строки в базе данных"
    ],
    "correctIndex": 1,
    "explanation": "Загрузчики присваивают каждой записи id в хранилище. getEntry(collection, id) и поля reference() выражаются в этих id.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Чего может добиться преобразование по схеме Zod в коллекции контента, например z.string().transform(s => new Date(s))?",
    "options": [
      "Оно переписывает исходный файл на диске",
      "Оно повторно запрашивает запись во время выполнения",
      "Оно делает поле нетипизированным",
      "Данные записи открывают настоящий объект Date, хотя исходный frontmatter остаётся строкой"
    ],
    "correctIndex": 3,
    "explanation": "Преобразования выполняются во время проверки, поэтому потребители получают преобразованный тип (Date), хотя авторы писали ISO-строки во frontmatter.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Что может содержать файл .mdx, чего не может содержать файл .md?",
    "options": [
      "Блок ESM с импортами и экспортами наверху, плюс JSX-компоненты и выражения в теле",
      "YAML frontmatter",
      "Заголовки Markdown",
      "Изображения"
    ],
    "correctIndex": 0,
    "explanation": "MDX компилируется как модуль, поэтому операторы import/export и встроенные компоненты сосуществуют с прозой Markdown.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "В конвейере Markdown у Astro плагины remark и rehype работают соответственно с чем?",
    "options": [
      "Remark преобразует CSS, rehype преобразует JavaScript",
      "Оба работают только с frontmatter",
      "Remark работает с AST Markdown, rehype — с результирующим AST HTML",
      "Remark выполняется в браузере, rehype — на сборке"
    ],
    "correctIndex": 2,
    "explanation": "Плагины Remark видят дерево Markdown до преобразования в HTML; плагины rehype видят дерево HTML после, например для добавления якорей заголовкам.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "configuration"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Каково деплой-последствие получения обязательных данных во время сборки без fallback?",
    "options": [
      "Посетители автоматически запускают живые повторы",
      "Сбой источника данных рушит сборку/деплой вместо отдачи страниц, поэтому деплои рано вскрывают битые данные",
      "Astro тихо использует контент-заполнитель",
      "CDN навсегда отдаёт устаревшие страницы"
    ],
    "correctIndex": 1,
    "explanation": "Статичные сборки запекают данные. Если источник недоступен и ничто не обрабатывает сбой, сборка падает вместо отправки пустых страниц.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Зачем параметризовать URL CMS на время сборки переменной окружения, такой как PUBLIC_CMS_URL?",
    "options": [
      "Это ускоряет DNS у fetch",
      "Переменные переписываются браузером",
      "Это делает CMS публично записываемой",
      "Разные окружения (preview/продакшен) могут нацелить сборку на разные источники данных без редактирования кода"
    ],
    "correctIndex": 3,
    "explanation": "Сборка читает значения окружения при рендере, поэтому staging-превью можно собирать из черновых данных, а продакшен-сборки использовать живые данные.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "configuration"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Что происходит с CSS блока <style> компонента в продакшен-сборке Astro?",
    "options": [
      "Он встраивается как тег <style> в изображения в public/",
      "Он отправляется в браузер только после гидратации",
      "Он обрабатывается и бандлится в выходной CSS с применённым ограничением, поэтому стили приходят со страницей без вспышки",
      "Он отбрасывается, если не is:global"
    ],
    "correctIndex": 2,
    "explanation": "Astro/Vite извлекают и бандлят стили компонентов в CSS, отдаваемый с HTML, сохраняя ограниченные селекторы.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Что даёт импорт файла *.module.css в компоненте Astro?",
    "options": [
      "Глобальную таблицу стилей, включённую везде",
      "Серверные действия в CSS",
      "Автоматический тёмный режим",
      "Локально ограниченные, хешированные имена классов, экспортированные как объект для применения в разметке"
    ],
    "correctIndex": 3,
    "explanation": "CSS Modules хешируют имена классов по файлам и экспортируют отображение, предотвращая коллизии и при этом сохраняя явное использование классов в шаблонах.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Почему изображение ниже сгиба может намеренно использовать loading='eager', или почему для hero переопределяют противоположное значение по умолчанию?",
    "options": [
      "Атрибуты loading автоматически меняют размеры изображения",
      "Hero-изображения (LCP) выигрывают от eager/высокого приоритета, а ленивые по умолчанию ниже сгиба не должны конкурировать с первой отрисовкой",
      "Ленивые изображения выше качеством",
      "Eager-загрузка отключает оптимизацию"
    ],
    "correctIndex": 1,
    "explanation": "Изображения Astro по умолчанию разумны для прокручиваемого контента. Критичные hero-изображения обычно помечают eager, чтобы они не откладывались за первую отрисовку.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "В сгенерированном <picture> какой источник браузер выбирает среди нескольких источников форматов/медиа?",
    "options": [
      "Первый источник, чьи условия type и media он поддерживает и которым совпадает",
      "Всегда самый большой файл",
      "Последний перечисленный источник",
      "Случайный поддерживаемый источник"
    ],
    "correctIndex": 0,
    "explanation": "Выбор источника в Picture упорядочен: браузер проходит источники сверху вниз и использует первое пригодное совпадение.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Какую анимацию по умолчанию навигация ClientRouter применяет к корню страницы?",
    "options": [
      "Спиннер полной перезагрузки страницы",
      "Визуальное изменение невозможно",
      "Анимируется только шапка",
      "Кросс-фейд между старой и новой страницами, если элементы не выбрали конкретные переходы"
    ],
    "correctIndex": 3,
    "explanation": "Роутер оборачивает навигацию в View Transition; по умолчанию корень переходит между страницами фейдом, а именованные или анимированные элементы получают более богатое движение.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Что выбирает transition:animate='slide' на элементе?",
    "options": [
      "Серверный воркер анимаций",
      "CSS-файл с именем slide.css",
      "Именованную анимацию slide для этого элемента во время навигации роутера вместо фейда по умолчанию",
      "Он отключает элемент во время переходов"
    ],
    "correctIndex": 2,
    "explanation": "transition:animate выбирает пресеты анимаций (none, initial, slide, fade, scale) для сопоставленных элементов, переопределяя поведение кросс-фейда по умолчанию.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Записи локалей Astro i18n вида { path: 'en', codes: ['en-US', 'en-GB'] } существуют для того, чтобы:",
    "options": [
      "Хранить пароли по локалям",
      "Отображать один сегмент пути URL на несколько кодов локалей BCP-47, которые он обслуживает",
      "Отключать маршрутизацию локалей",
      "Переводить файлы на диске"
    ],
    "correctIndex": 1,
    "explanation": "Путь вроде /en может обслуживать несколько региональных кодов. Затем Astro.currentLocale разрешается в код, лучше всего подходящий посетителю.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "В чём разница между стратегиями маршрутизации i18n, такими как prefix-always и prefix-other-locales?",
    "options": [
      "Они меняют язык редактора по умолчанию",
      "Они автоматически переводят файлы контента",
      "Prefix-always ставит префикс локали на каждую локаль, включая по умолчанию, а prefix-other-locales оставляет локаль по умолчанию в корне",
      "Они влияют только на вывод sitemap"
    ],
    "correctIndex": 2,
    "explanation": "Стратегия маршрутизации управляет формой URL: /en/about для всех локалей против /about для английского по умолчанию и /fr/about для французского.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Где серверные действия обычно определяются и экспортируются в проекте Astro?",
    "options": [
      "В src/actions/ (обычно src/actions/index.ts), экспортированные как объект actions, импортируемый страницами и компонентами",
      "Внутри тегов <script> в компонентах",
      "Только внутри интеграций astro.config.mjs",
      "В public/ как статичный JSON"
    ],
    "correctIndex": 0,
    "explanation": "Вызовы defineAction собираются на сервере в объект actions. Страницы импортируют этот объект, чтобы использовать действия в формах или клиентских вызовах.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "project-structure"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "При accept: 'form' отправленные значения приходят строками. Как числовое поле количества обычно обрабатывается в схеме входа?",
    "options": [
      "Astro автоматически разбирает все строки в числа",
      "Приводить схемой, такой как z.coerce.number(), чтобы '3' стало 3 до запуска обработчика",
      "Обработчики получают File-объекты для каждого поля",
      "Числовые поля запрещены в действиях с формами"
    ],
    "correctIndex": 1,
    "explanation": "FormData построена на строках. Приведение по схеме конвертирует текстовый ввод в тип, ожидаемый обработчиком, иначе — ошибки проверки.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "typescript"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Что предоставляет аргумент context обработчика эндпоинта?",
    "options": [
      "Параметры маршрута, Request, хелперы redirect/rewrite, locals и связанные утилиты на запрос",
      "Только текст тела ответа",
      "Объект пропсов React",
      "Клиентский DOM"
    ],
    "correctIndex": 0,
    "explanation": "Обработчики деструктурируют значения context, такие как params и request, вместо глобальных в стиле Astro API, что удобно для динамических API-маршрутов.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Для файла эндпоинта src/pages/feed.xml.ts какой у него маршрут и обязанность?",
    "options": [
      "Он создаёт дочерние маршруты /feed.xml/x",
      "XML-файлы не могут быть эндпоинтами в Astro",
      "Он рендерит feed.xml как шаблон компонента",
      "Он отдаёт GET /feed.xml, возвращая тело Response в XML с типом контента XML"
    ],
    "correctIndex": 3,
    "explanation": "Часть .xml становится частью URL. Обработчик возвращает необработанный XML-текст, обычно ленту, сгенерированную из коллекций или маршрутов.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "routing"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "На в основном статичном сайте Astro с адаптером как страницы по запросу сосуществуют с пререндеренными?",
    "options": [
      "Output должен быть server для каждой страницы",
      "Динамические маршруты запрещены на статичных сайтах",
      "Страницы по умолчанию — пререндеренный статичный HTML, а отдельные страницы включают рендер на время запроса с prerender = false",
      "Каждой странице нужен свой адаптер"
    ],
    "correctIndex": 2,
    "explanation": "По умолчанию остаётся SSG. Только страницы, экспортирующие prerender = false, рендерятся адаптером по запросу во время запроса.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Концептуально что хранит встроенная функция сессий Astro для SSR-приложений?",
    "options": [
      "Только данные localStorage на клиенте",
      "Серверные данные сессии ключ/значение, связанные с cookie сессии, отправляемой посетителю",
      "Учётные данные базы данных в публичных файлах",
      "Статичный HTML в dist/"
    ],
    "correctIndex": 1,
    "explanation": "Сессии держат состояние каждого посетителя на сервере (на хранилище) и идентифицируют его cookie, а не доверяют данным в браузере.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Где плагины Markdown remark/rehype регистрируются в astro.config?",
    "options": [
      "Под server.headers",
      "Внутри тела каждого Markdown-файла",
      "Под массивами markdown.remarkPlugins и markdown.rehypePlugins в конфиге",
      "Как клиентские директивы"
    ],
    "correctIndex": 2,
    "explanation": "Ключ конфига markdown передаёт плагины unified в конвейер Astro: плагины remark обрабатывают Markdown, плагины rehype — дерево HTML.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Для чего нужна конфигурация image domains / remotePatterns?",
    "options": [
      "Для рестайлинга удалённых изображений",
      "Для выбора формата изображения по умолчанию",
      "Для увеличения таймаутов изображений",
      "Для белого списка хостов, которые компонент Image может оптимизировать, отклоняя остальные ради безопасности"
    ],
    "correctIndex": 3,
    "explanation": "Удалённая оптимизация — это белый список: запрашиваться и обрабатываться могут только настроенные домены или паттерны, что предотвращает проксирование произвольных URL.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "configuration",
      "images-and-assets"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Какую выгоду типизации дают сгенерированные типы контента результатам getCollection?",
    "options": [
      "Они всегда any",
      "Данные записи типизированы из вашей схемы, поэтому обращение к полю frontmatter с опечаткой помечается astro check",
      "Они устраняют необходимость в схемах",
      "Они конвертируют записи в пропсы React"
    ],
    "correctIndex": 1,
    "explanation": "Сгенерированные объявления привязывают имена коллекций и формы данных записей к схеме, давая проверки редактором и CI доступа к контенту.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "typescript",
      "content-collections"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Как можно расширить src/env.d.ts для пользовательских переменных окружения?",
    "options": [
      "Объявлением аугментации интерфейса ImportMetaEnv типами ваших переменных PUBLIC_",
      "Добавлением их в topics.json",
      "Переименованием astro.config",
      "Пользовательские переменные нельзя типизировать"
    ],
    "correctIndex": 0,
    "explanation": "Аугментация ImportMetaEnv сообщает TypeScript форму import.meta.env, поэтому пользовательские переменные получают автодополнение и ошибки типов при неверном использовании.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "При деплое на собственный домен зачем задавать site в продакшен-origin?",
    "options": [
      "Это включает SSR в статичных деплоях",
      "Канонические ссылки, адреса sitemap и абсолютные URL, генерируемые интеграциями, используют его, поэтому указывают на настоящий домен",
      "Браузерам он нужен для загрузки CSS",
      "Он заменяет путь base"
    ],
    "correctIndex": 1,
    "explanation": "site — это канонический origin. Sitemap, ленты и хелперы абсолютных URL строят из него правильные продакшен-URL вместо localhost.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Какое операционное преимущество даёт статичная сборка dist/ для откатов?",
    "options": [
      "Откат никогда не нужен",
      "Базы данных откатываются автоматически",
      "Повторный деплой предыдущего артефакта dist/ мгновенно восстанавливает ровно прежний сайт без участия серверного состояния",
      "Откат требует astro dev"
    ],
    "correctIndex": 2,
    "explanation": "Статичная сборка — это самодостаточный артефакт. Публикация предыдущей папки сборки атомарно меняет весь сайт на большинстве хостов.",
    "docUrl": "https://docs.astro.build/en/guides/deploy/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Дано <input type='checkbox' checked={isOn} /> при isOn false в шаблоне .astro, что рендерится?",
    "options": [
      "checked='false' как строковый атрибут",
      "Слово false внутри тега",
      "Ошибка, булевы значения недопустимы как атрибуты",
      "Без атрибута checked, поскольку Astro опускает булевы атрибуты со значением false"
    ],
    "correctIndex": 3,
    "explanation": "Astro особым образом обрабатывает булевы атрибуты: true рендерит голый атрибут, а false его опускает, соответствуя семантике HTML.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Каков эффект импорта './card.css' во frontmatter компонента, в отличие от его блока <style>?",
    "options": [
      "Импортированная таблица стилей глобальна (не ограничена компонентом), а содержимое <style> ограничено",
      "Он удаляет стили компонента",
      "Он выполняет CSS как JavaScript",
      "Импортированный CSS работает только в public/"
    ],
    "correctIndex": 0,
    "explanation": "Обычный импортированный CSS входит в глобальный каскад. Ограничение — это свойство блоков <style> внутри компонентов .astro.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "В SSR чем полезен Astro.url.origin?",
    "options": [
      "Для задания хоста базы данных",
      "Для чтения тела запроса",
      "Для выбора CSS-препроцессора",
      "Для построения абсолютных URL текущего origin, таких как канонические ссылки, из схемы плюс хоста"
    ],
    "correctIndex": 3,
    "explanation": "origin объединяет протокол и хост входящего URL, что удобно, когда страница должна выдавать абсолютные ссылки для деплоя, который она обслуживает.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Для страницы [...slug] getStaticPaths возвращает params { slug: 'guides/astro/start' }. Какие URL это генерирует?",
    "options": [
      "/guides/astro/start под префиксом страницы, со слэшами, сохранёнными как вложенные сегменты",
      "/guides-astro-start, сплющенный",
      "Только /guides",
      "404, поскольку params не могут содержать слэшей"
    ],
    "correctIndex": 0,
    "explanation": "Параметры остатка принимают значения, соединённые слэшами, поэтому каждый возвращённый slug становится вложенным путём под префиксом маршрута.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "В файле MDX переменная, объявленная в верхнем ESM-блоке (export const title = 'Hi') и использованная как {title} в прозе, рендерится как:",
    "options": [
      "Буквальный текст {title}",
      "'Hi', поскольку выражения MDX вычисляют значения области модуля",
      "Ошибка компиляции, выражениям нужен frontmatter",
      "Вместо этого значение frontmatter"
    ],
    "correctIndex": 1,
    "explanation": "MDX компилирует файл как модуль; дырки выражений вычисляются в этой области, поэтому экспортированные или объявленные константы рендерятся в прозу.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "В обычном CSS-файле, импортируемом Astro, где должны появляться правила @import, чтобы быть валидными?",
    "options": [
      "В любом месте файла",
      "Только внутри медиа-запросов",
      "В начале файла, перед другими правилами, кроме операторов @charset/@layer",
      "Только в блоках <style is:global>"
    ],
    "correctIndex": 2,
    "explanation": "CSS требует @import в начале таблицы стилей. Astro бандлит импортированный CSS через Vite, который соблюдает обычные правила размещения в CSS.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "configuration"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Что происходит, когда векторный SVG из src/ используется через astro:assets Image?",
    "options": [
      "Astro растеризует его в PNG в 3 размерах",
      "Это падает, поскольку SVG не поддерживается",
      "Astro пропускает SVG как масштабируемый вектор, не генерируя растровые варианты srcset",
      "Он конвертирует его в веб-компонент"
    ],
    "correctIndex": 2,
    "explanation": "SVG масштабируются без потерь, поэтому Astro отдаёт сам вектор, а не изобретает растровые варианты для формата, которому не нужно изменение размера.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Механически что transition:name='hero' ставит на элемент?",
    "options": [
      "Ключ React для сверки",
      "view-transition-name, совпадающее с этим значением, чтобы снимки старой и новой страниц с тем же именем могли морфироваться",
      "Id серверной сессии",
      "Класс CSS Modules"
    ],
    "correctIndex": 1,
    "explanation": "Директива задаёт CSS view-transition-name. Роутер спаривает уходящий и прибывающий элементы с общим именем для анимации общего элемента.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Что в Astro i18n сопоставляет лучшую локаль посетителя с его заголовком Accept-Language?",
    "options": [
      "Браузеры отправляют его только в логи CDN",
      "Ничто; локали сопоставляются только по URL",
      "Astro.params.locale",
      "Astro.preferredLocale сообщает лучше всего подходящую настроенную локаль для решений о redirect или рендере"
    ],
    "correctIndex": 3,
    "explanation": "preferredLocale выполняет переговоры по настроенным локалям, позволяя точке входа перенаправлять посетителей к их языку.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "На сайте с адаптером эндпоинт с export const prerender = true ведёт себя как?",
    "options": [
      "Его ответ генерируется во время сборки и отдаётся как статичный файл, хотя сайт поддерживает SSR в других местах",
      "Он выполняется на каждый запрос, как prerender = false",
      "Он удаляется из результата",
      "Он становится клиентским service worker"
    ],
    "correctIndex": 0,
    "explanation": "prerender = true закрепляет этот эндпоинт за временем сборки. Остальной сайт по-прежнему может рендериться по запросу там, где страницы отказываются от этого.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Почему модель островов удерживает отправляемый JavaScript пропорциональным интерактивным областям?",
    "options": [
      "Каждый остров отправляет только среду выполнения и код, нужные его компоненту фреймворка, а статичные области не отправляют ничего, поэтому цена JS следует за интерактивностью, а не размером страницы",
      "Astro запрещает JavaScript сверх лимита размера страницы",
      "Все острова разделяют одну крошечную среду выполнения независимо от фреймворка",
      "Статичный HTML отдаётся из JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Интерактивность оплачивается за остров. В основном информационная страница отправляет почти никакого JS, даже если она очень длинная.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Какие компоненты могут нести клиентские директивы в Astro?",
    "options": [
      "Только компоненты .astro, поскольку они и есть острова",
      "Только HTML-элементы, такие как <div>",
      "Любой файл, включая .css",
      "Компоненты фреймворков/UI (например, .tsx, .jsx, .vue, .svelte), а не обычные компоненты .astro"
    ],
    "correctIndex": 3,
    "explanation": "Гидратация подключает среду выполнения фреймворка к UI-компоненту. Обычные компоненты .astro — серверные шаблоны без клиентского жизненного цикла для гидратации.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "components"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Дано\n\n```\nconst isAdmin = false;\n```\n\nи <input type='checkbox' checked={isAdmin} readOnly />, как выглядит отрендеренный input?",
    "options": [
      "Присутствует атрибут checked='false'",
      "Без атрибута checked, поскольку ложное булево значение его опускает",
      "Присутствует атрибут checked со значением false",
      "Input полностью удалён"
    ],
    "correctIndex": 1,
    "explanation": "Булевы атрибуты рендерятся голыми, когда истинны, и опускаются, когда ложны, поэтому isAdmin false даёт неснятый чекбокс.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Wrapper.astro имеет <section {...Astro.props}><slot /></section>, а страница использует <Wrapper id='hero' class='banner'>Hi</Wrapper>. Что рендерится?",
    "options": [
      "Section с пропсами в виде текстового содержимого",
      "Ошибка, поскольку Astro.props нельзя разворачивать",
      "<section id='hero' class='banner'>Hi</section>",
      "Section без атрибутов, пропсы проглатываются"
    ],
    "correctIndex": 2,
    "explanation": "Разворот Astro.props передаёт атрибуты вызывающего на section, а слот поставляет дочерние элементы 'Hi'.",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Frontmatter вычисляет const origin = Astro.url.origin; при запросе https://example.com/pricing. Что такое origin?",
    "options": [
      "https://example.com/pricing",
      "example.com/pricing",
      "https://example.com",
      "undefined во frontmatter"
    ],
    "correctIndex": 2,
    "explanation": "URL.origin — это схема плюс хост, без пути и запроса.",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Файл страницы переименован из src/pages/blog.astro в src/pages/news.astro, без настроенных redirect. Посещение /blog теперь:",
    "options": [
      "Даёт 404 (или пользовательскую страницу 404), а /news обслуживает перемещённую страницу",
      "Автоматически перенаправляет на /news",
      "Обслуживает страницу по обоим URL",
      "Обслуживает содержимое src/pages/index.astro"
    ],
    "correctIndex": 0,
    "explanation": "Маршруты следуют путям файлов. Переименование перемещает маршрут; старый URL исчезает, если не добавлены redirect или rewrite.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Frontmatter делает import faqs from '../data/faqs.json'; затем рендерит {faqs.length} FAQs, где JSON-массив имеет 4 объекта. Что показывается?",
    "options": [
      "Ошибка, JSON нельзя импортировать в Astro",
      "4",
      "undefined",
      "Необработанный JSON-текст"
    ],
    "correctIndex": 1,
    "explanation": "Vite разбирает импорты JSON в значения JavaScript на сервере, поэтому .length читает длину массива.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "project-structure",
      "data-fetching"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "src/pages/[...path].astro рендерит {Astro.params.path ?? 'home'} как свой заголовок. Посетитель открывает /. Что рендерится?",
    "options": [
      "404, поскольку маршрутам остатка нужен сегмент",
      "Буквальный текст [...path]",
      "Пустой заголовок с ошибкой",
      "'home', поскольку параметр остатка в корне равен undefined"
    ],
    "correctIndex": 3,
    "explanation": "Catch-all совпадает с нулём сегментов в /, оставляя params.path равным undefined, поэтому nullish-fallback поставляет 'home'.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Существуют файлы: src/pages/about.astro (заголовок 'About us') и src/pages/[page].astro (заголовок из Astro.params.page). Посещение /contact рендерит:",
    "options": [
      "Заголовок About us",
      "Динамическую страницу с page = 'contact'",
      "404",
      "Оба заголовка, сцепленные"
    ],
    "correctIndex": 1,
    "explanation": "Статичного contact.astro не существует, поэтому совпадает динамический маршрут [page] и получает 'contact'.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Лейаут рендерит <title>{title}</title> из Props, а страница использует лейаут без передачи title. Вкладка браузера показывает:",
    "options": [
      "Имя файла лейаута",
      "'undefined' как текст заголовка",
      "Первый заголовок страницы автоматически",
      "Пустой заголовок, поскольку выражение ничего не рендерит для undefined"
    ],
    "correctIndex": 3,
    "explanation": "Выражения со значением undefined рендерятся пустым текстом (а не словом 'undefined'), поэтому элемент title оказывается пустым.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Outer имеет <div><slot name='content' /></div>. Mid рендерит <Outer><div slot='content'><slot /></div></Outer>. Страница пишет <Mid>HELLO</Mid>. HELLO появляется:",
    "options": [
      "Внутри content-слота внешнего div, обёрнутый внутренним div от Mid",
      "Только в <head>",
      "Нигде, вложенные именованные слоты отбрасывают контент по умолчанию",
      "Как текст тега компонента Outer"
    ],
    "correctIndex": 0,
    "explanation": "Слот по умолчанию у Mid получает HELLO, и Mid помещает свою обёртку слота по умолчанию в именованный content-слот Outer.",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "React-остров <Price client:load /> с ценой $9 серверно отрендерен. До загрузки его JS посетитель с медленной сетью видит:",
    "options": [
      "Цену $9 в серверном HTML, поскольку компонент сначала рендерится на сервере",
      "Пустой пробел там, где смонтируется остров",
      "Плейсхолдер ошибки",
      "Исходный код JavaScript как текст"
    ],
    "correctIndex": 0,
    "explanation": "Острова без client:only выдают настоящий HTML с сервера. Гидратация позже делает эту разметку интерактивной.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "<Reviews client:visible /> находится на 3000px ниже сгиба длинной статьи. Сразу после первой отрисовки его состояние:",
    "options": [
      "Ещё не гидратировано, его JS загружается при прокрутке к viewport",
      "Гидратировано, поскольку visible влияет только на CSS",
      "Гидратировано через 3000ms",
      "Серверно упало с ошибкой, поскольку оно вне экрана"
    ],
    "correctIndex": 0,
    "explanation": "client:visible ждёт близости к viewport. Далеко ниже сгиба JS острова на момент первой отрисовки ещё не запрашивался.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "<ThemePicker client:media='(prefers-color-scheme: dark)' /> у посетителя, чья ОС в светлом режиме. Гидратация:",
    "options": [
      "Выполняется немедленно независимо от media",
      "Выполняется только после щелчка пользователя",
      "Не выполняется, пока медиа-запрос не совпал, пока ОС не переключится в тёмный режим",
      "Выполняется со штрафом размера бандла только для светлого"
    ],
    "correctIndex": 2,
    "explanation": "Директива гидратирует только когда её медиа-запрос совпадает. Светлый режим не совпадает с prefers-color-scheme: dark.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "У записей publishedAt 2024-01-01 ('Old'), 2026-05-01 ('Newest'), 2025-01-01 ('Middle'). Frontmatter сортирует по убыванию publishedAt и рендерит sorted[0].data.title. Что показывается?",
    "options": [
      "Old",
      "Middle",
      "Какой файл загрузится первым",
      "Newest"
    ],
    "correctIndex": 3,
    "explanation": "Порядок дат по убыванию ставит запись 2026 первой, поэтому индекс 0 — это 'Newest'.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Страница подробностей делает const entry = await getEntry('blog', Astro.params.slug); if (!entry) return Astro.redirect('/blog'); и slug равен 'missing'. SSR-посетители получают:",
    "options": [
      "Падение при чтении entry.data",
      "Redirect-ответ на /blog, поскольку getEntry разрешился в undefined",
      "Пустую страницу 200",
      "Автоматически новейший пост блога как fallback"
    ],
    "correctIndex": 1,
    "explanation": "getEntry возвращает undefined для неизвестных id. Возврат Astro.redirect отправляет redirect на запрос вместо рендера.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "astro-apis"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Файл MDX начинается с export const year = 2026; и проза читает 'Copyright {year}'. Отрендеренная страница показывает:",
    "options": [
      "Copyright {year} буквально",
      "Ошибка сборки из-за экспортов в прозе",
      "Copyright undefined",
      "Copyright 2026"
    ],
    "correctIndex": 3,
    "explanation": "ESM-экспорт находится в области модуля, поэтому дырка выражения интерполирует 2026 в абзац.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Контентный .mdx-файл импортирует Vue <Faq client:visible /> и рендерит его посреди статьи через <Content />. При загрузке FAQ:",
    "options": [
      "Падает, поскольку контент MDX не может гидратироваться",
      "Серверно рендерится, затем гидратируется при прокрутке в область видимости согласно client:visible",
      "Жадно гидратируется, директивы игнорируются в MDX",
      "Рендерится экранированным текстом кода"
    ],
    "correctIndex": 1,
    "explanation": "MDX компилируется в дерево компонентов, поэтому импортированные компоненты фреймворков сохраняют свои клиентские директивы при рендере через Content.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "client-directives",
      "content-collections"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Frontmatter запрашивает JSON-массив [{t:'A'},{t:'B'},{t:'C'}] и отображает его в элементы <li>{item.t}</li>, объединённые в список. Список содержит:",
    "options": [
      "Элементы A, B и C по порядку",
      "Только 'A', запрос останавливается на одном",
      "Необработанную JSON-строку в одном элементе",
      "Три пустых элемента, поскольку .t — не data.t"
    ],
    "correctIndex": 0,
    "explanation": "Запрошенные обычные JSON-объекты используются напрямую (в отличие от записей коллекций), поэтому item.t читает поле t каждого объекта.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Promise.all([fetchSlow(), fetchFast()]) разрешается во frontmatter. Порядок деструктурированных [slowRes, fastRes]:",
    "options": [
      "Сначала быстрый, поскольку он завершился первым",
      "Случайный на каждый запуск",
      "Порядок входа: slowRes — это ответ первого запроса, хотя он завершился позже",
      "Undefined, Promise.all отбрасывает медленные результаты"
    ],
    "correctIndex": 2,
    "explanation": "Promise.all сохраняет порядок входа в массиве результатов независимо от порядка завершения.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "typescript"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Ограниченный стиль Card.astro задаёт .card { border: 1px solid; }. На странице также есть собственный <div class='card'>Outside</div> вне любого Card. Этот внешний div получает:",
    "options": [
      "Рамку, поскольку имена классов глобальны по имени",
      "Рамку только в dev",
      "Без рамки от правила Card, поскольку элемент не был написан внутри Card.astro",
      "Удвоенную рамку от обоих файлов"
    ],
    "correctIndex": 2,
    "explanation": "Ограниченные стили прикрепляются только к разметке, написанной в этом компоненте, поэтому одинаково названные классы в других местах не затрагиваются.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Дано <span class:list={[['chip', 'chip-sm'], { active: true, disabled: false }]} />, class у span:",
    "options": [
      "chip chip-sm active",
      "chip chip-sm active disabled",
      "Только active",
      "chip-sm active"
    ],
    "correctIndex": 0,
    "explanation": "Вложенные массивы расплющиваются, а ключи объектов с истинными значениями включаются, поэтому disabled (false) исключается.",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Дано <Image src={hero} alt='' widths={[300, 600]} sizes='100vw' /> в viewport телефона шириной 320px с DPR 2, браузер скорее всего выберет:",
    "options": [
      "Кандидата 300w, поскольку он первый",
      "Кандидата 600w, поскольку 320 CSS px при DPR 2 нужно ~640 px изображения, а 600 — ближайший достаточный кандидат",
      "Исходный файл полного размера без изменений",
      "Никакого srcset, sizes отключает отзывчивость"
    ],
    "correctIndex": 1,
    "explanation": "При sizes=100vw слот равен 320 CSS px; при DPR 2 нужно около 640 px изображения, поэтому браузер выбирает кандидата 600w.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Конфиг в белом списке cdn.example.com, а код пишет <Image src='https://cdn.example.com/a.jpg' width={800} height={400} alt='A' />. Сборка:",
    "options": [
      "Отклоняет его, поскольку удалённые изображения запрещены",
      "Выдаёт его неоптимизированным с предупреждением и без размеров",
      "Запрашивает его во время выполнения только в браузере",
      "Оптимизирует его и выдаёт атрибуты width=800 height=400, чтобы предотвратить сдвиг макета"
    ],
    "correctIndex": 3,
    "explanation": "Удалённое изображение из белого списка с явными размерами обрабатывается как локальное и резервирует правильный бокс пропорций.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "configuration"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "На /list миниатюра имеет transition:name='cover-7'; на /item/7 большая обложка имеет то же transition:name. Щелчок с ClientRouter:",
    "options": [
      "Полностью перезагружается и игнорирует имена",
      "Морфит миниатюру в большую обложку через общее view-transition-name",
      "Дублирует оба изображения на экране",
      "Скрывает обложку до наведения"
    ],
    "correctIndex": 1,
    "explanation": "Совпадающие имена спаривают уходящий и входящий элементы, чтобы роутер анимировал один в другой.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "images-and-assets"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "При установленном ClientRouter пользователь щёлкает <a href='https://other.example/page'>. Навигация:",
    "options": [
      "Перехватывается и подменяется на месте",
      "Падает, поскольку кросс-origin заблокирован",
      "Открывает модалку внутри страницы",
      "Выполняет обычную полную навигацию с сайта"
    ],
    "correctIndex": 3,
    "explanation": "Роутер улучшает только ссылки того же origin. Внешние URL откатываются к стандартной навигации браузера.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "routing"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Конфиг: defaultLocale 'en', prefixDefaultLocale false. На странице /en-root (currentLocale 'en') getRelativeLocaleUrl(Astro.currentLocale, 'contact') возвращает:",
    "options": [
      "/en/contact",
      "en/contact как относительный путь файла",
      "/contact",
      "https://example.com/contact"
    ],
    "correctIndex": 2,
    "explanation": "Локаль по умолчанию при этой стратегии без префикса, поэтому английский URL контактов — просто /contact.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Обработчик действия формы возвращает { message: 'Subscribed' }, а клиентский код делает const res = await actions.subscribe(data); if (res.data) show(res.data.message). При успехе пользователь видит:",
    "options": [
      "'Subscribed', прочитанное из data результата действия",
      "Исходный код функции обработчика",
      "Пустой баннер, поскольку data скрыта",
      "Полная перезагрузка страницы, нужная чтобы его прочитать"
    ],
    "correctIndex": 0,
    "explanation": "Программные вызовы действий разрешаются в { data, error }; при успехе data несёт возвращённый обработчиком объект.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Обработчик действия проверяет ctx.locals.user и, не найдя его, выбрасывает new ActionError({ code: 'UNAUTHORIZED', message: 'Log in first' }). Страница формы, осматривая результат, видит:",
    "options": [
      "Успешный пустой результат",
      "error.code 'UNAUTHORIZED' с сообщением 'Log in first', и успешная логика обработчика никогда не запускалась",
      "Приветствие 200",
      "Только предупреждение в консоли браузера"
    ],
    "correctIndex": 1,
    "explanation": "ActionError всплывает как result.error со своим кодом и сообщением, позволяя странице отрендерить приглашение войти.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Код эндпоинта: return Response.json({ error: 'Not found' }, { status: 404 }); Клиентский fetch проверяет res.status. Он читает:",
    "options": [
      "200, поскольку JSON форсирует успех",
      "201 created",
      "404, с телом JSON-ошибки, по-прежнему разбираемым",
      "500, поскольку тела ошибок становятся серверными ошибками"
    ],
    "correctIndex": 2,
    "explanation": "Response.json соблюдает опцию status, поэтому клиенты получают настоящий 404, чьё тело по-прежнему можно разобрать как JSON.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Обработчик эндпоинта делает const q = new URL(request.url).searchParams.get('q'); для вызова /api/search?q=astro. q равен:",
    "options": [
      "'search'",
      "undefined, эндпоинты не могут читать запросы",
      "Полной строке URL",
      "'astro', декодированному из строки запроса"
    ],
    "correctIndex": 3,
    "explanation": "URL запроса несёт запрос, поэтому searchParams.get('q') возвращает 'astro' для этого вызова.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Middleware задаёт context.locals.role = 'editor'. Страница рендерит <p>{Astro.locals.role}</p>. Посетитель видит:",
    "options": [
      "undefined, locals только для middleware",
      "'editor', поскольку locals, заданные в middleware, читаемы в запросе страницы",
      "'role'",
      "Ошибка сборки, locals нужна база данных"
    ],
    "correctIndex": 1,
    "explanation": "Middleware и обработчик разделяют один объект locals на запрос, поэтому значения, заданные в onRequest, доступны странице.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "На сайте с server-output страница экспортирует prerender = true и рендерит <time>{new Date().toISOString()}</time>. Два посетителя с разницей в час видят:",
    "options": [
      "Своё время запроса",
      "Времена с разницей в час",
      "Никакого элемента time",
      "Одну и ту же метку времени сборки, поскольку эта страница была отрендерена один раз на сборке"
    ],
    "correctIndex": 3,
    "explanation": "prerender = true закрепляет страницу за результатом сборки. Её frontmatter выполнялся во время сборки, а не на каждое посещение.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "PUBLIC_BACKEND_URL=https://old.example запечён в продакшен-сборку; команда правит .env на https://new.example и редеплоит без пересборки. Клиентский код, вызывающий import.meta.env.PUBLIC_BACKEND_URL, по-прежнему использует:",
    "options": [
      "https://new.example автоматически во время выполнения",
      "https://old.example, поскольку значения окружения встроены на время сборки и нужна пересборка",
      "Пустую строку до перезапуска браузеров посетителей",
      "Текущий env процесса сервера на запрос"
    ],
    "correctIndex": 1,
    "explanation": "Публичные значения окружения подставляются в бандл во время сборки. Изменение .env действует только со следующей сборки.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Конфиг задаёт site 'https://example.com' и base '/docs', с интеграцией sitemap. Адрес /about в sitemap:",
    "options": [
      "https://example.com/docs/about/, с соблюдением и site, и base",
      "https://example.com/about/ с игнорированием base",
      "Относительный /about",
      "https://localhost/docs/about/"
    ],
    "correctIndex": 0,
    "explanation": "URL sitemap абсолютны от site и включают настроенный путь base, где сайт обслуживается.",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Компонент кнопки объявляет Props { variant?: 'primary' | 'secondary' }, а страница пишет <Btn variant='danger' />. astro check сообщает:",
    "options": [
      "Ничего до времени выполнения",
      "Только ошибку CSS",
      "Ошибку типа: 'danger' не присваивается 'primary' | 'secondary' для variant",
      "Он автоматически исправляет danger на primary"
    ],
    "correctIndex": 2,
    "explanation": "Типы пропсов в виде литеральных объединений проверяются в местах использования, поэтому строка вне объединения проваливает astro check.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Props лейаута объявляет { title: string } (обязательный), а страница передаёт title={123}. Что происходит при astro check?",
    "options": [
      "123 тихо строкоифицируется и проходит",
      "title автоматически становится необязательным",
      "Ошибка типа, поскольку number не присваивается строковому пропсу",
      "Лейаут рендерит 123 без диагностики где-либо"
    ],
    "correctIndex": 2,
    "explanation": "Обязательные строковые пропсы отклоняют числа на этапе проверки, ловя ошибку до того, как рендер во время выполнения что-либо приведёт.",
    "docUrl": "https://docs.astro.build/en/guides/typescript/",
    "topics": [
      "typescript",
      "layouts"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "После успешного astro build разработчик запускает npm run preview и открывает /about. Сервер:",
    "options": [
      "Локально отдаёт собранную страницу /about из результата dist/",
      "Вместо этого стартует astro dev с HMR",
      "Загружает dist/ на хост",
      "Пересобирает из src/ на каждый запрос"
    ],
    "correctIndex": 0,
    "explanation": "preview отдаёт продакшен-папку результата, чтобы можно было sanity-проверить ровно то, что будет задеплоено.",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Проект использует adapter: vercel() с output 'server'. Деплой означает, что страницы и эндпоинты на время запроса выполняются как:",
    "options": [
      "Только статичные файлы; адаптер игнорируется",
      "Serverless/edge-функции, созданные адаптером для рендера по запросу",
      "Dev-сервер на машине посетителя",
      "Клиентские воркеры Astro"
    ],
    "correctIndex": 1,
    "explanation": "Платформенные адаптеры упаковывают рендер по запросу в среду выполнения функций этой платформы, пока пререндеренный результат остаётся статичным.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Страница передаёт несериализуемый пропс-объект Date гидратируемому React-острову, который ожидает вызывать date.getFullYear(). Остров получает:",
    "options": [
      "Тот же серверный экземпляр Date",
      "Серверный хэндл базы данных",
      "Функцию, которая пересоздаёт Date по запросу",
      "Не рабочий Date (пропсы должны быть сериализуемыми), поэтому остров ломается или предупреждает вместо вызовов методов на настоящем Date"
    ],
    "correctIndex": 3,
    "explanation": "Пропсы острова пересекают границу сериализации в браузер. Богатые объекты, такие как экземпляры Date, не переживают её целыми, поэтому передавайте строки или метки времени и пересоздавайте на клиенте.",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Кнопка виджета <Chat client:idle /> нажата немедленно на медленной загруженной странице до idle-гидратации. Вероятный опыт:",
    "options": [
      "Мгновенный отклик, idle означает предзагружено",
      "Нажатие пока ничего не делает, поскольку остров ещё не гидратировался; он станет интерактивным в более поздний idle-период",
      "Полная перезагрузка страницы",
      "Сервер мгновенно рендерит чат-сессию"
    ],
    "correctIndex": 1,
    "explanation": "client:idle намеренно откладывает гидратацию некритичных виджетов, обменивая немедленную интерактивность на более лёгкую начальную загрузку.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "<Map client:only='vue' /> используется для браузерной картографической библиотеки, зависящей от window. Начальный HTML содержит:",
    "options": [
      "Полностью отрендеренные тайлы карты с сервера",
      "Карту плюс гидратированные контролы",
      "Статичный fallback-контент из Vue SSR",
      "Никакого HTML карты, поскольку client:only пропускает серверный рендер, и Vue монтирует её целиком в браузере"
    ],
    "correctIndex": 3,
    "explanation": "client:only резервирует рендер за клиентом, что ровно правильно для зависящих от window виджетов и неправильно для критичного для SEO контента.",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Запись блога опускает обязательное поле схемы title: z.string(). Сборка сайта:",
    "options": [
      "По умолчанию даёт title равным имени файла",
      "Тихо опускает запись без ошибки",
      "Падает на проверке контента, сообщая, какая запись и поле недопустимы",
      "Задаёт title в null и рендерит 'null'"
    ],
    "correctIndex": 2,
    "explanation": "Обязательные поля без значений по умолчанию проверяются для каждой записи. Отсутствующий title — это ошибка схемы на время сборки с именем записи.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Glob-загрузчик с базой './src/content/blog' загружает '2024/hello.md' на верхнем уровне паттерном '**/*.md'. Его сгенерированный id записи:",
    "options": [
      "'2024/hello', включая вложенный путь папки относительно базы",
      "Только 'hello', папки игнорируются",
      "'src/content/blog/2024/hello.md'",
      "Случайный UUID на каждую сборку"
    ],
    "correctIndex": 0,
    "explanation": "Id glob по умолчанию сохраняют путь относительно базы загрузчика (минус расширение), поэтому вложенные файлы сохраняют префикс папки.",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "project-structure"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Запись .mdx, отрендеренная через <Content />, импортирует Signoff.astro и помещает <Signoff /> дважды. Отрендеренная страница показывает:",
    "options": [
      "Два отрендеренных блока Signoff, поскольку использования компонентов MDX компилируются обычно",
      "Один блок, дубли дедуплицируются",
      "Экранированный текст <Signoff /> дважды",
      "Ошибка сборки, .astro нельзя использовать в MDX"
    ],
    "correctIndex": 0,
    "explanation": "MDX трактует контент как дерево компонентов, поэтому импортированные компоненты Astro рендерятся везде, где помещены в записи.",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "components",
      "content-collections"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Frontmatter сборки: const res = await fetch(cms); if (!res.ok) throw new Error('CMS failed'); затем использует res.json(). CMS возвращает 500 во время деплоя. Результат:",
    "options": [
      "Сборка успешно завершается с пустым контентом",
      "Посетители видят закешированную старую страницу",
      "astro build падает с 'CMS failed', и ничего нового не публикуется",
      "Браузер повторно запрашивает CMS за каждого посетителя"
    ],
    "correctIndex": 2,
    "explanation": "fetch разрешается при HTTP 500, поэтому явная проверка ok выбрасывает. Неперехваченный throw прерывает сборку до отправки битого результата.",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Дано\n\n```\nconst theme = 'dark';\n```\n\nи <script define:vars={{ theme }}>console.log(theme);</script>, консоль браузера показывает:",
    "options": [
      "undefined, define:vars только для стилей",
      "Весь объект frontmatter",
      "ReferenceError, theme только серверная",
      "'dark', внедрённая Astro как переменная в скрипт"
    ],
    "correctIndex": 3,
    "explanation": "define:vars на скриптах выдаёт объявления сериализованных значений, поэтому theme в браузерном скрипте равен 'dark' в области видимости.",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Дано <Picture src={hero} formats={['webp']} /> при посещении в браузере без поддержки WebP, браузер отображает:",
    "options": [
      "Иконку битого изображения",
      "Fallback-изображение исходного формата из сгенерированного элемента picture",
      "Ничего, неподдерживаемые форматы удаляют изображение",
      "Конверсию AVIF на лету"
    ],
    "correctIndex": 1,
    "explanation": "Сгенерированный picture сохраняет исходное изображение как fallback-источник, поэтому неподдерживаемые форматы деградируют к базовому изображению, а не ломаются.",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Остров бейджа корзины (состояние 3) находится в шапке с transition:persist. Пользователь жёстко перезагружает страницу (F5). Бейдж теперь показывает:",
    "options": [
      "3, сохранён и через перезагрузки",
      "Ошибка, persist запрещает перезагрузки",
      "Ничего до переподключения WebSocket",
      "Серверно отрендеренное начальное значение из нового документа, поскольку persist переживает только клиентские навигации роутера"
    ],
    "correctIndex": 3,
    "explanation": "transition:persist переносит DOM через перехваченные навигации в одной сессии документа. Настоящая перезагрузка стартует свежий документ и свежее состояние островов.",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "islands-and-hydration"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Fallback i18n отображает fr на en, и у /fr/pricing нет французской страницы, а /pricing (английская) существует. Посещение /fr/pricing:",
    "options": [
      "Даёт 404, поскольку французской страницы нет",
      "Отдаёт английскую страницу pricing по URL /fr/pricing через fallback",
      "Навсегда перенаправляет на /pricing",
      "Автоматически переводит английскую страницу"
    ],
    "correctIndex": 1,
    "explanation": "Fallback отдаёт контент fallback-локали на месте, поэтому французский URL рендерит английскую страницу вместо 404.",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Поисковому ящику нужны кешируемые результаты GET, на которые ссылаются другие страницы (URL вида /?q=astro), а форма оформления меняет заказы. Выберите:",
    "options": [
      "Эндпоинт для поисковых запросов, серверное действие для мутации заказа",
      "Действия для обоих, ссылки не могут указывать на действия",
      "Эндпоинты для обоих, действия не могут проверять",
      "Ни того ни другого; оба должны быть клиентскими запросами к публичным API"
    ],
    "correctIndex": 0,
    "explanation": "Делимые кешируемые чтения относятся к эндпоинтам или страницам; меняющие состояние отправки с типизированной проверкой относятся к действиям.",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "endpoints"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Вывод сайта — 'server' с Node-адаптером. Маршрут /feed.xml.ts имеет prerender = true, а /account — prerender = false. Во время выполнения:",
    "options": [
      "Оба рендерятся на каждый запрос одинаково",
      "Ни один не отдаётся без браузера",
      "Лента отдаётся из результата времени сборки, а /account рендерится по запросу на каждый запрос",
      "Лента рендерится на каждый запрос, а /account статичен"
    ],
    "correctIndex": 2,
    "explanation": "prerender действует на маршрут: лента была сгенерирована на сборке, а страница аккаунта выполняет frontmatter свежо для каждого аутентифицированного запроса.",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "ssr-and-adapters",
      "endpoints"
    ]
  }
];
