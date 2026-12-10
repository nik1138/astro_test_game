// Astro questions (zh), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "什么是 .astro 组件文件？",
    "options": [
      "纯粹的客户端 JavaScript 类组件",
      "由 Tailwind 处理的 CSS 文件",
      "在单个文件中将服务器运行的frontmatter（frontmatter）脚本与类 HTML 模板结合起来的组件",
      "用于构建的 JSON 配置文件"
    ],
    "correctIndex": 2,
    "explanation": "'.astro' 文件顶部有一个可选的frontmatter分隔符，下面是模板，它在服务器上渲染为 HTML。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "在 .astro 文件中，frontmatter分隔符 --- 起什么作用？",
    "options": [
      "它标记一个客户端脚本包",
      "它定义一个 CSS 自定义属性块",
      "它声明一个 Web 组件自定义元素",
      "它标记仅在服务器上运行、不会发送到浏览器的 TypeScript/JavaScript 代码"
    ],
    "correctIndex": 3,
    "explanation": "两个 --- 分隔符之间的代码在构建或请求处理期间运行一次，因此在那里计算出的变量会进入模板，但代码本身仍留在服务器端。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": ".astro 组件文件通常放在哪里以便复用？",
    "options": [
      "通常放在 src/components/ 中，像 HTML 标签一样被导入并在其他模板中使用",
      "只能放在 public/ 文件夹中",
      "只能放在 node_modules 内部",
      "只能作为 index 入口点"
    ],
    "correctIndex": 0,
    "explanation": "Astro 没有强制规定的文件夹，但 src/components/ 是约定俗成的位置，组件按路径导入。",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "components",
      "project-structure"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": ".astro 组件如何接收 props？",
    "options": [
      "通过 React 风格的 useProps 钩子",
      "通过 Astro.props，通常在frontmatter中解构",
      "通过 window.location props",
      "只能通过 CSS 变量"
    ],
    "correctIndex": 1,
    "explanation": "Astro.props 是父级传入的属性组成的对象；解构 const { title } = Astro.props 是惯用写法。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "如何为 .astro 组件的 props 添加类型？",
    "options": [
      "在模板中添加一个 propTypes 对象",
      "标注每个 HTML 属性",
      "在结束标签上使用 JSDoc",
      "在frontmatter中导出 interface Props 并解构 Astro.props"
    ],
    "correctIndex": 3,
    "explanation": "导出 interface Props 可以为该组件接受的 props 提供类型检查。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "当没有传入子内容时，<slot /> 的默认内容是什么？",
    "options": [
      "构建时会抛出错误",
      "会打印单词 slot",
      "会渲染写在 slot 标签之间的后备内容",
      "永远无法渲染任何内容"
    ],
    "correctIndex": 2,
    "explanation": "<slot>...</slot> 内部的任何标记都充当后备内容，在父级没有传入子内容时显示。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Astro 中的命名插槽如何工作？",
    "options": [
      "父级为每个插槽使用命名导入",
      "子元素在元素上设置 slot='name'，组件在 <slot name='name' /> 处渲染它",
      "插槽名称必须与某个 CSS 类名匹配",
      "命名插槽需要客户端水合"
    ],
    "correctIndex": 1,
    "explanation": "命名插槽让布局可以将页眉、页脚或侧边栏内容放到不同区域。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "组件如何检查是否提供了某个插槽？",
    "options": [
      "在frontmatter中使用 Astro.slots.has('name')",
      "对 slot 使用 CSS :has 选择器",
      "使用 document.querySelector('slot')",
      "无法检测插槽"
    ],
    "correctIndex": 0,
    "explanation": "Astro.slots.has() 返回布尔值，组件据此有条件地渲染包裹元素。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "默认情况下，.astro 标记中的表达式 {value} 会发生什么？",
    "options": [
      "该值始终作为原始 HTML 渲染",
      "该值被发送到客户端进行水合",
      "该值被插入 HTML 并转义，以帮助防止标记注入",
      "表达式只能在脚本内部使用"
    ],
    "correctIndex": 2,
    "explanation": "Astro 会转义表达式输出；只有在确实需要原始 HTML 时才明确使用 set:html。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "set:html 指令做什么？",
    "options": [
      "它转义字符串中的 HTML 实体",
      "它加载外部脚本文件",
      "它设置页面字符集",
      "它将字符串作为原始 HTML 渲染到元素内部，不做转义"
    ],
    "correctIndex": 3,
    "explanation": "set:html 放弃转义，因此由于 XSS 风险，只能用于可信标记。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "在 .astro 模板中 <Fragment> 做什么？",
    "options": [
      "它将多个元素分组，但不会在输出中添加包裹元素",
      "它创建阴影 DOM 边界",
      "它下载客户端组件",
      "它将其子元素重复 100 次"
    ],
    "correctIndex": 0,
    "explanation": "Fragment 适用于 getStaticPaths 结果以及用作插槽包裹层；它本身不输出 DOM 节点。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "哪项描述正确表达了 Astro 的孤岛架构？",
    "options": [
      "每个组件默认都是客户端孤岛",
      "页面大多是静态 HTML，只有交互孤岛会发送 JavaScript 进行水合",
      "JavaScript 只在服务器上运行",
      "整个页面像 SPA 一样是一个水合根"
    ],
    "correctIndex": 1,
    "explanation": "孤岛使页面大部分是零 JavaScript 的 HTML，只水合带有客户端指令标记的交互组件。",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "为什么普通的 .astro 组件默认不发送 JavaScript？",
    "options": [
      "因为 Astro 禁止脚本",
      "因为它们被转换成图片",
      "因为浏览器禁用了它们",
      "因为它们在服务器上完全渲染为普通 HTML，无需客户端运行时"
    ],
    "correctIndex": 3,
    "explanation": "没有客户端指令就不会发送框架代码，这使初始页面体积保持较小。",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "components",
      "islands-and-hydration"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "在 Astro 中使用客户端指令之前，React 组件必须满足什么条件？",
    "options": [
      "将其重命名为 .astro",
      "将其放入 public 文件夹",
      "安装 React 集成渲染器并将其添加到 astro.config",
      "用 Fragment 包裹它"
    ],
    "correctIndex": 2,
    "explanation": "框架组件需要先添加其集成（例如 @astrojs/react），客户端水合指令才能生效。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "configuration"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "传给被水合的框架组件的 props 有什么要求？",
    "options": [
      "它们可以包含活动函数和 DOM 节点",
      "它们必须是可序列化的，因为它们被嵌入页面 HTML 中供客户端使用",
      "它们必须是 CSS 变量",
      "函数在水合后在服务器上被调用"
    ],
    "correctIndex": 1,
    "explanation": "孤岛 props 以序列化数据的形式跨越服务器/客户端边界，因此不能传入函数和类实例。",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Astro 的核心用途是什么？",
    "options": [
      "构建以内容为核心的网站，默认发送 HTML，仅在需要交互时发送 JavaScript",
      "构建原生移动应用",
      "在浏览器中运行数据库",
      "替代所有样式的 CSS"
    ],
    "correctIndex": 0,
    "explanation": "Astro 是为内容网站、博客、文档和营销页面优化的 Web 框架，这些场景需要很少或不需要 JS。",
    "docUrl": "https://docs.astro.build/en/concepts/why-astro/",
    "topics": [
      "islands-and-hydration",
      "project-structure"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "client:load 做什么？",
    "options": [
      "仅在滚动到视图中时水合",
      "完全跳过服务器渲染",
      "在页面加载时立即水合组件",
      "推迟到浏览器空闲时水合"
    ],
    "correctIndex": 2,
    "explanation": "client:load 是急切选项，适合需要立刻使用的导航菜单或搜索框。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "client:idle 做什么？",
    "options": [
      "在任何 HTML 解析之前水合",
      "没有交互就永远不水合",
      "只在移动网络上工作",
      "在页面加载后浏览器进入空闲期时水合组件"
    ],
    "correctIndex": 3,
    "explanation": "client:idle 使用 requestIdleCallback，使非关键小组件不与首次绘制竞争。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "client:visible 做什么？",
    "options": [
      "当组件滚动进入视口时水合它",
      "选项卡变为可见时水合",
      "只在悬停时水合",
      "只为屏幕阅读器用户水合"
    ],
    "correctIndex": 0,
    "explanation": "client:visible 用 IntersectionObserver 观察元素，并在其接近视口时水合它。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "client:media 需要什么？",
    "options": [
      "只需要像素单位的视口宽度",
      "需要一个媒体查询字符串，查询匹配时发生水合",
      "需要用户权限提示",
      "需要注册服务工作线程"
    ],
    "correctIndex": 1,
    "explanation": "例如 client:media='(max-width: 600px)' 会在小屏幕上才水合移动端专用菜单。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "client:only 与其他客户端指令有何不同？",
    "options": [
      "它比 client:load 水合更快",
      "它在服务器和客户端各渲染一次",
      "它禁用无障碍功能",
      "它跳过服务器渲染，仅在浏览器中渲染组件，其值为框架名称"
    ],
    "correctIndex": 3,
    "explanation": "client:only='react' 用于无法在服务器渲染的组件；HTML 在客户端 JS 运行后才出现。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "为什么通常应避免对重要内容使用 client:only？",
    "options": [
      "因为它需要数据库",
      "因为它会破坏路由",
      "因为内容不在初始 HTML 中，会损害 SEO 和首次绘制",
      "因为它只能在生产环境工作"
    ],
    "correctIndex": 2,
    "explanation": "跳过 SSR 意味着爬虫和首次绘制在 JavaScript 执行之前什么都看不到。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "可以给普通 .astro 组件使用 client:load 吗？",
    "options": [
      "可以，它随后变成 React 组件",
      "不可以。客户端指令只适用于 UI 集成提供的框架组件",
      "可以，Astro 以同样方式水合模板",
      "可以，只要它位于 src/pages 中"
    ],
    "correctIndex": 1,
    "explanation": "水合需要客户端框架运行时；.astro 组件已是完全渲染好的 HTML。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "components"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Astro 中的内容集合是什么？",
    "options": [
      "一组带类型、经模式验证的内容条目，通常是 Markdown/MDX 文件，用 getCollection 查询",
      "一个存放 CSS 文件的文件夹",
      "由 Astro 管理的数据库表",
      "一组 API 端点"
    ],
    "correctIndex": 0,
    "explanation": "内容集合通过已定义的模式管理 src/content/（新加载器 API）下的条目。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "在当前 Content Layer API 中，内容集合模式定义在哪里？",
    "options": [
      "只在 astro.config.mjs 中",
      "在每个 Markdown 文件的frontmatter中",
      "在 src/content.config.ts 中使用 defineCollection，并搭配加载器和模式",
      "在 public/content.json 中"
    ],
    "correctIndex": 2,
    "explanation": "src/content.config.ts 导出了用 defineCollection 构建的集合、glob/文件加载器以及 Zod 模式。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "configuration"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "getCollection('blog') 返回什么？",
    "options": [
      "一个 HTML 字符串",
      "一个数据库游标",
      "只有条目的 slug",
      "一个 Promise，解析为条目数组，其 data 符合模式"
    ],
    "correctIndex": 3,
    "explanation": "getCollection 获取集合的全部条目；在你的代码中按 entry.data 过滤。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "getEntry(collection, id) 做什么？",
    "options": [
      "按 id 从集合中获取一个条目",
      "从磁盘删除一个条目",
      "创建一个新的 Markdown 文件",
      "按日期排序返回每个条目"
    ],
    "correctIndex": 0,
    "explanation": "getEntry 在动态详情页非常方便，可按 Astro.params.slug 加载确切的条目。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "routing"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "如何在 Astro 中渲染 Markdown/MDX 内容条目的正文？",
    "options": [
      "将 .md 文件作为字符串导入后打印",
      "调用 astro:content 的 render(entry)，并渲染其 Content 组件",
      "到处对 entry.body 使用 innerHTML",
      "Astro 无法渲染条目正文"
    ],
    "correctIndex": 1,
    "explanation": "const { Content } = await render(entry) 得到一个组件，它会渲染编译后的标记。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "内容集合中的 Zod 模式有什么用？",
    "options": [
      "只用于客户端表单验证",
      "自动数据库迁移",
      "CSS 生成",
      "在构建时对frontmatter/数据进行运行时验证并生成 TypeScript 类型，条目无效时构建失败"
    ],
    "correctIndex": 3,
    "explanation": "模式错误会在构建期间暴露，因此格式错误的frontmatter会在部署前被发现。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "typescript"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "与普通 Markdown 相比，Astro 中 MDX 的主要优势是什么？",
    "options": [
      "MDX 编译为原生应用",
      "MDX 永远不再需要frontmatter",
      "MDX 文件可以在内容内部导入并使用 .astro 和框架组件",
      "MDX 只能在没有构建步骤时工作"
    ],
    "correctIndex": 2,
    "explanation": "有了 MDX 集成，内容文件可以嵌入交互组件和类似 JSX 的表达式。",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "在默认 Astro 项目中，什么创建了 /about 路由？",
    "options": [
      "public/ 中名为 about 的文件夹",
      "一个 src/pages/about.astro 文件（或 about.md / about.mdx）",
      "astro.config 的 redirects 条目",
      "src/components 中的一个组件"
    ],
    "correctIndex": 1,
    "explanation": "index 文件对应其所在目录的路径，因此 pages 根目录下的 index.astro 就是 /。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "src/pages/index.astro 映射到什么？",
    "options": [
      "站点根路径 /",
      "仅 /index 路由，永远不是 /",
      "/home",
      "它不可路由"
    ],
    "correctIndex": 0,
    "explanation": "index 文件服务其目录路径，因此 pages 根目录下的 index.astro 就是 /。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "静态站点生成（SSG）需要动态路由文件（如 src/pages/blog/[slug].astro）做什么？",
    "options": [
      "导出默认 API 处理函数",
      "在frontmatter中添加 trailingSlash",
      "导出 getStaticPaths，为每个生成的页面返回 params（及可选 props）",
      "在 astro.config routes 中注册它"
    ],
    "correctIndex": 2,
    "explanation": "没有 getStaticPaths，动态路由就不知道要预渲染哪些 slug。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "在动态页面内部，如何读取当前 slug？",
    "options": [
      "只能通过 props.slug",
      "通过 window.location.hash",
      "通过 CSS 变量",
      "通过 Astro.params.slug"
    ],
    "correctIndex": 3,
    "explanation": "Astro.params 保存传入请求或生成路径的路由参数。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "rest 参数 [...slug] 匹配什么？",
    "options": [
      "零个或多个剩余路径段，包括嵌套路径",
      "恰好一个路径段，像 [slug] 一样",
      "只能匹配查询字符串的值",
      "单个字符"
    ],
    "correctIndex": 0,
    "explanation": "rest 路由是 Astro 路由中的兜底项，也可以匹配为空的剩余部分。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "当静态路由和动态路由都可能匹配时，哪个优先？",
    "options": [
      "动态路由总是优先",
      "静态路由优先于动态路由",
      "按字母顺序先创建的那个会随意胜出",
      "两者都渲染并合并"
    ],
    "correctIndex": 1,
    "explanation": "Astro 优先静态段，其次动态段，最后是 rest 参数。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "对于静态站点，在 .astro frontmatter中获取数据何时发生？",
    "options": [
      "每次访客请求时",
      "加载后在浏览器中",
      "只有用户点击时",
      "在构建时，结果被生成到 HTML 中"
    ],
    "correctIndex": 3,
    "explanation": "静态输出在 astro build 时运行frontmatter；之后不再保留逐请求服务器代码。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "frontmatter中的顶层 await 有什么作用？",
    "options": [
      "客户端的 suspense 边界",
      "阻塞 CSS 解析器",
      "直接 await fetch() 或其他 Promise 后再渲染",
      "懒加载组件"
    ],
    "correctIndex": 2,
    "explanation": "frontmatter是服务器模块代码，因此 await fetch(...) 可以写在顶层。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Astro 中的布局是什么？",
    "options": [
      "一个 CSS 网格模板文件",
      "一个可复用的 .astro 组件，它包裹页面，并通过插槽提供页眉、页脚等共享结构",
      "一个数据库模式",
      "一个客户端路由器组件"
    ],
    "correctIndex": 1,
    "explanation": "布局通常位于 src/layouts/，页面渲染在默认插槽内部。",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "页面如何使用布局？",
    "options": [
      "导入它并包裹页面内容，通常传入 title 等 props",
      "只在 astro.config 中添加 layout:",
      "从样式表链接它",
      "将其注册为服务工作线程"
    ],
    "correctIndex": 0,
    "explanation": "页面内容成为布局的子内容，出现在布局的插槽处。",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": ".astro <style> 标签内的样式如何限定范围？",
    "options": [
      "它们作用于整个站点全局",
      "它们只作用于浅色主题",
      "它们限定在同一组件文件中编写的 HTML",
      "它们被发送到服务器日志"
    ],
    "correctIndex": 2,
    "explanation": "Astro 用每个组件的专属作用域重写选择器，组件样式不会泄漏出去。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "如何在 Astro 中编写真正的全局样式？",
    "options": [
      "到处添加 !important",
      "只把样式放在 public/ 中",
      "全局样式不可能",
      "使用 <style is:global> 块，或在布局/frontmatter中导入全局 CSS 文件"
    ],
    "correctIndex": 3,
    "explanation": "is:global（或普通导入的样式表）为重置规则和排版等规则退出作用域限定。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "class:list 用途是什么？",
    "options": [
      "在一个属性中按条件组合字符串、数组和对象中的类名",
      "列出要导入的 CSS 文件",
      "定义内容集合",
      "注册客户端指令"
    ],
    "correctIndex": 0,
    "explanation": "class:list={[ 'btn', { active: isActive }, extra ]} 以声明方式合并类列表。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "astro:assets 的哪个组件优化本地图片？",
    "options": [
      "img 标签单独使用 loading=lazy",
      "Image 组件，在构建时调整已导入图片的尺寸并转换格式",
      "background-image CSS 规则",
      "React 的 Picture 元素"
    ],
    "correctIndex": 1,
    "explanation": "通过 astro:assets，src/ 中导入的图片会获得宽高信息和优化格式。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "为什么相比 public/ 中的文件，Image 组件更应优先使用 src/ 中导入的图片？",
    "options": [
      "public 图片无法显示",
      "导入的图片永远不会被优化",
      "public 文件需要 SSR",
      "只有被导入的资源会被处理并带有已知尺寸进行类型检查；public/ 文件原样交付"
    ],
    "correctIndex": 3,
    "explanation": "Astro 只能对构建时处理的资源推断尺寸并生成响应式变体。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "使用 Image 组件处理远程图片需要配置什么？",
    "options": [
      "什么都不用，任何 URL 都可自由优化",
      "每张图片一个数据库条目",
      "必须在 images 配置中授权远程图片的域名/模式",
      "图片上的 client:visible"
    ],
    "correctIndex": 2,
    "explanation": "只允许特定的远程模式可防止优化任意外部 URL。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "configuration"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "public/ 目录用途是什么？",
    "options": [
      "处理后的 Astro 组件",
      "在站点根目录原样复制/交付的静态文件，例如以 /favicon.svg 引用的 favicon.svg",
      "服务器操作",
      "构建输出缓存"
    ],
    "correctIndex": 1,
    "explanation": "public/ 中的文件不会被打包或加哈希，会在根路径原样交付。",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "默认项目中，哪个文件夹存放应用源码、页面、组件和内容？",
    "options": [
      "src/，其中路由位于 src/pages/ 下",
      "只能是 public/",
      "dist/（构建输出）",
      "node_modules/"
    ],
    "correctIndex": 0,
    "explanation": "src/ 是源码根目录（可通过 srcDir 配置）；dist/ 是生成的输出，public/ 是未处理的资源。",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "astro.config.mjs 用途是什么？",
    "options": [
      "存储环境秘密",
      "列出所有博客文章",
      "使用 astro/config 导出的 defineConfig 创建的主配置文件",
      "编译 CSS"
    ],
    "correctIndex": 2,
    "explanation": "站点 URL、集成、输出模式、适配器和 i18n 设置都放在这里。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "哪些文件可以包含 Astro 组件并像标签一样被导入？",
    "options": [
      "public/ 中只有 .html 文件",
      "只有 JSON 文件",
      "只有 CSS 模块",
      ".astro 文件，以及导入其中的框架组件（.tsx/.vue/.svelte 等）"
    ],
    "correctIndex": 3,
    "explanation": "Astro 组件是 .astro 文件；框架组件在注册集成后导入进来。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "project-structure"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "给定 --- const title = 'Hello'; --- 和 <h1>{title}</h1>，会渲染什么？",
    "options": [
      "<h1>Hello</h1>",
      "<h1>{title}</h1>",
      "什么都不渲染，因为frontmatter不能存放字符串",
      "报错，因为表达式需要 React"
    ],
    "correctIndex": 0,
    "explanation": "frontmatter变量在分隔符下方模板中的表达式作用域内可见。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "给定 --- const items = ['a','b']; --- 和 {items.map(i => <li>{i}</li>)}，输出是什么？",
    "options": [
      "数组被打印为 [object Object]",
      "包含 a 和 b 的两个 li 元素",
      "包含 ab 的一个 li 元素",
      "报错：Astro 中不允许使用 map"
    ],
    "correctIndex": 1,
    "explanation": "表达式可以运行任意 JS，.map 是 Astro 中渲染列表的标准方式。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "给定 --- const show = false; --- 和 {show && <p>Hi</p>}，会渲染什么？",
    "options": [
      "<p>Hi</p>",
      "文本 false 作为段落可见打印",
      "一个报错的 <p>",
      "什么都不渲染"
    ],
    "correctIndex": 3,
    "explanation": "false && x 求值为 false，Astro 将其渲染为空。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "给定 <Card title='Docs' /> 且frontmatter中 const { title } = Astro.props，Card 内部的 title 是什么？",
    "options": [
      "undefined",
      "<Card>",
      "'Docs'",
      "整个 props 对象作为字符串"
    ],
    "correctIndex": 2,
    "explanation": "组件标签上的属性成为 Astro.props 的属性。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "给定 interface Props { count?: number } 且未传 count 的 <Counter />，如何让 count 默认值为 5？",
    "options": [
      "Astro 自动添加 count='5'",
      "解构时给默认值：const { count = 5 } = Astro.props",
      "设置 CSS 变量 --count",
      "Astro 对可选 props 总是抛错"
    ],
    "correctIndex": 1,
    "explanation": "解构默认值是为 props 提供后备值的惯用方式。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "布局包含 <slot />，页面写 <Layout><p>Body</p></Layout>。Body 出现在哪里？",
    "options": [
      "布局放置其默认插槽的任何位置",
      "总是位于 <head> 顶部",
      "只能在一个 <footer> 内部",
      "除非命名否则被丢弃"
    ],
    "correctIndex": 0,
    "explanation": "未命名的子内容进入默认插槽，由布局在其标记中定位该插槽。",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "布局包含 <slot name='header' />，页面在 Layout 内写 <h1 slot='header'>T</h1>。会发生什么？",
    "options": [
      "h1 在每个插槽中复制",
      "命名插槽内容被忽略",
      "h1 在布局的 header 插槽位置渲染",
      "报错：slot 属性仅限 HTML"
    ],
    "correctIndex": 2,
    "explanation": "带 slot 属性的子元素填充组件中匹配的命名插槽。",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "组件包含 <slot>fallback text</slot>，且以无子内容的 <Note /> 使用。会渲染什么？",
    "options": [
      "空输出，后备内容永远不渲染",
      "字面标签 <slot>",
      "构建时报错",
      "fallback text"
    ],
    "correctIndex": 3,
    "explanation": "未提供子内容时，slot 标签内的后备内容会被渲染。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "给定 --- const html = '<b>bold</b>'; --- 和 <div set:html={html} />，插入了什么？",
    "options": [
      "渲染为粗体文本的原始 HTML",
      "转义文本 &lt;b&gt;bold&lt;/b&gt;",
      "变量名 html",
      "什么都没有，set:html 无效"
    ],
    "correctIndex": 0,
    "explanation": "set:html 禁用转义，字符串因此被解析为标记。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "给定 --- const html = '<b>bold</b>'; --- 和 <div>{html}</div>，访问者看到什么？",
    "options": [
      "粗体文本",
      "字面文本 <b>bold</b>",
      "什么都没有",
      "语法错误"
    ],
    "correctIndex": 1,
    "explanation": "普通表达式会被转义，标签因此以文本形式而非标记显示。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "添加 class:list={['card', { featured: true }, hidden && 'hidden']} 且 hidden=false 时，结果类名有哪些？",
    "options": [
      "card featured hidden",
      "只有 hidden",
      "card true false",
      "card featured"
    ],
    "correctIndex": 3,
    "explanation": "对象纳入值为真值的键；false && 'hidden' 不贡献任何内容。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "页面在其自身 .astro 文件中包含 <style> h1 { color: red; } </style>。哪些 h1 元素变红？",
    "options": [
      "整个站点包括子组件上的每个 h1",
      "只有由 JavaScript 添加的 h1 元素",
      "主要是该组件自身模板中那些，而不是子组件内部的 h1",
      "没有 h1，Astro 忽略 style 标签"
    ],
    "correctIndex": 2,
    "explanation": "作用域样式按组件文件重写，只作用于源自该文件的标记。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "要为整站一次性设置 :root 重置，在 Astro 中哪种做法正确？",
    "options": [
      "把重置添加到每个组件的作用域样式中",
      "把规则放进由布局导入的全局样式表，或放进 <style is:global> 块",
      "在 html 元素上设置 is:global",
      "Astro 禁止全局 CSS"
    ],
    "correctIndex": 1,
    "explanation": "全局 CSS 必须通过 is:global 或普通导入的 CSS 文件退出作用域限定。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "对于首屏的 React 计数器 <Counter client:load />，它何时变得可交互？",
    "options": [
      "页面加载后立即",
      "只有滚动到它之后",
      "浏览器空闲之后，可能几分钟后",
      "永远不会，client:load 禁用 JS"
    ],
    "correctIndex": 0,
    "explanation": "client:load 在加载时立即水合，适合首屏交互元素。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "长页面中间的用户评价轮播使用 client:visible。它的 JS 何时加载？",
    "options": [
      "页面加载时立即",
      "只有悬停时",
      "当轮播滚动进入（或接近）视口时",
      "构建时"
    ],
    "correctIndex": 2,
    "explanation": "IntersectionObserver 在孤岛接近视口时触发水合。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "桌面专用工具栏使用 client:media='(min-width: 1024px)'。在手机上它应该：",
    "options": [
      "仍然立即水合",
      "构建失败",
      "仅在服务器渲染并强制 JS",
      "除非媒体查询匹配，否则不水合"
    ],
    "correctIndex": 3,
    "explanation": "媒体查询门控的水合取决于加载和调整窗口大小时的视口。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "SSR 输出中的 <Widget client:only='react' />：服务器为 Widget 输出什么 HTML？",
    "options": [
      "基本上是占位符，组件仅在浏览器中渲染",
      "完全服务器渲染的 Widget HTML",
      "Widget 源码作为文本",
      "错误页面"
    ],
    "correctIndex": 0,
    "explanation": "client:only 跳过 SSR，在客户端包运行前首次绘制没有 Widget 标记。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "向水合的 React 孤岛传入函数 prop onClick={fn} 的后果是：",
    "options": [
      "工作方式与纯 SPA 中的 props 完全相同",
      "失败或被丢弃，因为孤岛 props 必须跨边界可序列化",
      "每次点击都在服务器执行",
      "被转换为字符串处理函数名"
    ],
    "correctIndex": 1,
    "explanation": "序列化 props 无法携带函数，请改为在孤岛内部处理交互。",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "带有frontmatter --- title: Post --- 的 Markdown 文件加入博客内容集合后，如何访问 title？",
    "options": [
      "自动通过 Astro.props.title",
      "通过新 API 中的 entry.frontmatter.title",
      "通过客户端的 window.__title",
      "通过获取条目后 entry.data.title"
    ],
    "correctIndex": 3,
    "explanation": "集合模式根据frontmatter字段为 entry.data 提供类型。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "给定 const posts = await getCollection('blog'); 数据在构建时获取。过滤草稿的方法是：",
    "options": [
      "向 URL 添加 ?draft=false",
      "使用内置的 getCollection 选项 {published:true}",
      "在frontmatter或 getStaticPaths 中写 posts.filter(p => !p.data.draft)",
      "在生产环境用 CSS display:none"
    ],
    "correctIndex": 2,
    "explanation": "getCollection 返回全部条目；按 entry.data 字段过滤属于应用代码。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "在详情页中： const entry = await getEntry('blog', Astro.params.slug); const { Content } = await render(entry); 什么负责渲染正文？",
    "options": [
      "直接将 entry.body 作为组件打印",
      "<Content />",
      "<slot />",
      "Astro.props.Content"
    ],
    "correctIndex": 1,
    "explanation": "render(entry) 返回 Content（及标题）；渲染它会输出编译后的条目标记。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "blog/[slug].astro 中的 getStaticPaths 返回 posts.map(p => ({ params: { slug: p.id }, props: { post: p } }))。在页面上：",
    "options": [
      "Astro.props.post 给出该路径的条目，Astro.params.slug 给出其 slug",
      "props 被合并到 Astro.params.slug",
      "运行时忽略 getStaticPaths 结果",
      "每个路径渲染每一篇文章"
    ],
    "correctIndex": 0,
    "explanation": "params 填充路由模式，props 转发给页面组件。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "data-fetching"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "在frontmatter中获取 CMS： const res = await fetch(url); const data = await res.json()。这段代码运行位置：",
    "options": [
      "在浏览器中通过服务工作线程",
      "只在开发模式中",
      "在服务器上，静态输出时在构建期间，SSR 时在请求期间，不在访客浏览器中",
      "点击链接的那一刻"
    ],
    "correctIndex": 2,
    "explanation": "frontmatter 代码是服务器代码，静态输出时访问者收到预生成的 HTML。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "哪个文件路径为博客文章 slug hello-world 创建了路由 /blog/hello-world/？",
    "options": [
      "src/pages/blog/hello-world.html.log",
      "src/components/[slug].astro",
      "只能手动放在 public/blog/hello-world/index.html",
      "src/pages/blog/[slug].astro，并用 getStaticPaths 返回该 slug"
    ],
    "correctIndex": 3,
    "explanation": "动态路由为返回的每个 params 值生成一个页面。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "访问 /docs/a/b/c 时，src/pages/docs/[...slug].astro 中的 Astro.params.slug 是：",
    "options": [
      "'a/b/c'",
      "['a','b','c'] 数组",
      "undefined",
      "只有 'a'，其余是查询字符串"
    ],
    "correctIndex": 0,
    "explanation": "rest 参数把剩余路径段合并成一个路径字符串。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "导入布局时： import Layout from '../layouts/Base.astro'; 然后 <Layout title='Home'>...</Layout>。title 在 Base 内部如何获取：",
    "options": [
      "全局 Layout.title",
      "Astro.props.title",
      "页面的 frontmatter.title（共享作用域）",
      "仅 document.title"
    ],
    "correctIndex": 1,
    "explanation": "每个组件都有其自身frontmatter作用域；数据通过 props 跨越。",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "astro-apis"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": ".astro 页面在frontmatter中导入全局样式表： import '../styles/global.css'。效果是：",
    "options": [
      "它成为单个元素的作用域样式",
      "它被未处理地复制到 public/",
      "它只在水合后加载",
      "CSS 会被打包，并包含在导入它的页面中"
    ],
    "correctIndex": 3,
    "explanation": "frontmatter中的普通 CSS 导入会被 Astro/Vite 像其他资源一样处理。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "project-structure"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "使用 <Image src={hero} alt='Team' />，其中 hero 从 src/assets/hero.jpg 导入，width/height props 是：",
    "options": [
      "必需的，否则本地图片构建失败",
      "取自 CSS",
      "由导入图片的元数据自动推断",
      "只在运行时由浏览器设置"
    ],
    "correctIndex": 2,
    "explanation": "astro:assets 已知本地图片的尺寸，可推断它们以保证布局稳定。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "src/assets/logo.svg 以 public 风格的路径 '/logo.svg' 引用，但也复制到 public/。结果是：",
    "options": [
      "它们自动被打包成带哈希的文件名",
      "public/ 文件在根目录提供，不会被 astro:assets 处理",
      "必须使用 Image 才能显示",
      "它们只能出现在 /public/logo.svg 下"
    ],
    "correctIndex": 1,
    "explanation": "public/ 原样映射到 Web 根目录；src/ 资源会获得处理和哈希。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "<Picture src={hero} formats={['avif','webp']} /> 会生成：",
    "options": [
      "带多种格式源的 picture 元素，让浏览器选择受支持的优化变体",
      "只有 JPEG 后备，忽略 formats",
      "纯 CSS 渐变",
      "视频元素"
    ],
    "correctIndex": 0,
    "explanation": "Picture 在 Image 基础上通过 srcset/source 元素提供多种已生成格式。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "frontmatter中： const links = await (await fetch(api)).json(); console.log(links.length)。静态构建时，这条日志出现在：",
    "options": [
      "每个访客的浏览器控制台",
      "仅点击链接时",
      "astro build 期间的构建终端",
      "永远不会，因为frontmatter无法打印日志"
    ],
    "correctIndex": 2,
    "explanation": "构建时frontmatter在构建期间 Node 中运行，因此日志进入构建输出。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "哪个导入提供优化图片组件？",
    "options": [
      "import { Image } from 'astro:content'",
      "import Image from 'astro:components'",
      "import { img } from 'astro:images'",
      "import { Image } from 'astro:assets'"
    ],
    "correctIndex": 3,
    "explanation": "当前 Astro 中，astro:assets 导出了 Image 和 Picture。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "astro-apis"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "在 .mdx 文件中导入 React 计数器，并写 <Counter client:load />，结果是：",
    "options": [
      "在 MDX 内容内部渲染并水合该计数器孤岛",
      "失败，因为 MDX 不能包含组件",
      "在任何情况下都会悄悄移除客户端指令",
      "把它转换成纯文本"
    ],
    "correctIndex": 0,
    "explanation": "带集成的 MDX 支持组件和客户端指令，就像 .astro 页面一样。",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "src/pages/guide.md 中的 .md 页面在以下地址访问：",
    "options": [
      "不可路由，只有 .astro 才是路由",
      "/guide，以默认 Markdown 处理/布局约定渲染",
      "/pages/guide",
      "仅字面上的 /guide.md"
    ],
    "correctIndex": 1,
    "explanation": "页面中的 Markdown 文件会像 .astro 页面一样成为路由。",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "routing"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Markdown 页面的frontmatter设置 layout: ../../layouts/Blog.astro。会发生什么？",
    "options": [
      "布局文件被删除",
      "Astro 始终忽略 Markdown 页面的 layout",
      "页面成为客户端组件",
      "Markdown 内容渲染到该布局的插槽内部"
    ],
    "correctIndex": 3,
    "explanation": "Markdown 页面支持把 layout frontmatter属性应用到其输出。",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "在 SSR 适配器站点页面中 export const prerender = false 表示：",
    "options": [
      "该页面从构建中排除",
      "该页面禁用 JavaScript",
      "该页面改为按请求在服务器渲染，而不是构建时预渲染",
      "该页面只在开发模式渲染"
    ],
    "correctIndex": 2,
    "explanation": "逐路由退出预渲染可在 SSR 输出中混合静态和服务器渲染页面。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "配置中选定的 SSR 适配器： adapter: node({ mode: 'standalone' })。它提供什么？",
    "options": [
      "仅静态 CDN 上传",
      "用于提供构建好的 SSR 应用的 Node 服务器入口点",
      "数据库连接",
      "对 .astro 文件自动客户端水合"
    ],
    "correctIndex": 1,
    "explanation": "适配器把 Astro 的服务器渲染接入 Node、Vercel 或 Cloudflare 等运行时。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "configuration"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "中间件（src/middleware.ts）在设置 Astro.locals.user 后调用 next() 会做什么？",
    "options": [
      "继续进入页面/端点，locals 可供该处理器使用",
      "以 500 停止请求",
      "重定向到 /user",
      "写入 localStorage"
    ],
    "correctIndex": 0,
    "explanation": "中间件包裹请求处理；context.locals 流向匹配的路由。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "SSR frontmatter中的 Astro.cookies.set('session', token, { path: '/', httpOnly: true })：",
    "options": [
      "在浏览器中写入 document.cookie",
      "把令牌存入 localStorage",
      "在响应上设置 cookie，httpOnly 为 true 时客户端 JavaScript 无法读取",
      "只能在静态构建中逐请求工作"
    ],
    "correctIndex": 2,
    "explanation": "服务器 cookie 在请求处理期间通过 APIContext/Astro.cookies 设置。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "在受保护页面frontmatter中返回 Astro.redirect('/login')：",
    "options": [
      "只做客户端历史压栈",
      "在当前页面插槽内渲染 /login",
      "除非输出是静态的，否则抛错",
      "以重定向响应把访问者送到 /login"
    ],
    "correctIndex": 3,
    "explanation": "Astro.redirect 产生一个重定向响应，可用于页面、端点和中间件上下文。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "端点 src/pages/api/time.ts 导出 GET 时，请求 /api/time 会运行该处理器，其 context 包含：",
    "options": [
      "request、params、cookies、url 以及其他 APIContext 值",
      "window 和 document",
      "Astro.props 页面属性",
      "只有原始 Node req，没有 context 对象"
    ],
    "correctIndex": 0,
    "explanation": "端点会收到汇总请求的 APIContext 参数。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "端点返回 new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })。客户端收到：",
    "options": [
      "data 的 HTML 页面渲染",
      "带该内容类型的 JSON 响应正文",
      "可下载的 .astro 文件",
      "什么都没有，端点必须返回 HTML"
    ],
    "correctIndex": 1,
    "explanation": "端点返回标准 Response 对象，可实现 JSON、文本、文件等。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "POST 端点通过 await context.request.json() 读取 JSON 请求体。这一点要求：",
    "options": [
      "端点上有 client:load",
      "方法为 GET 的表单",
      "把端点放在 public/ 中",
      "该端点使用服务器渲染（适配器输出），因为请求体在静态构建时不存在"
    ],
    "correctIndex": 3,
    "explanation": "请求体是运行时数据，因此端点必须逐请求执行。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "动态端点 src/pages/api/[id].ts 处理 /api/42 时，id 通过什么获取：",
    "options": [
      "端点中自动的 Astro.props.id",
      "只能用查询字符串 ?id=42",
      "context.params.id（或解构出的 { params }）",
      "request.slug"
    ],
    "correctIndex": 2,
    "explanation": "动态端点路径段填充 APIContext 上的 params。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "配置 site: 'https://example.com' 主要用于：",
    "options": [
      "开发服务器端口",
      "生成正确的绝对/规范 URL 以及信息源/站点地图条目",
      "数据库连接字符串",
      "选择 CSS 框架"
    ],
    "correctIndex": 1,
    "explanation": "site 选项为整个构建的绝对 URL 生成提供锚点。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "在 astro.config 中设置 base: '/docs' 会影响：",
    "options": [
      "站点提供的 public 路径前缀，使资源/页面 URL 带上 /docs",
      "CSS 基础字号",
      "第一个内容集合名称",
      "只影响开发服务器主机名"
    ],
    "correctIndex": 0,
    "explanation": "base 对应于子路径下的项目站点部署，如 GitHub Pages 项目文件夹。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "用 defineAction 定义的服务器操作通常从表单中通过何种方式调用？",
    "options": [
      "以 GET 向手动编造的 /api/action URL 发 POST",
      "从 Web 工作线程调用它",
      "在 .astro 页面的表单 action 属性中使用该操作",
      "从 public/ 导出它"
    ],
    "correctIndex": 2,
    "explanation": "Astro 生成端点管线，表单 POST 到该操作处理器。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "defineAction 输入模式 z.object({ email: z.string().email() }) 如何拒绝无效邮箱？",
    "options": [
      "仍以 email 为 undefined 调用处理器",
      "使整个服务器进程崩溃",
      "总是重定向到 /404",
      "在坏输入进入处理器之前，返回验证错误结果/响应"
    ],
    "correctIndex": 3,
    "explanation": "操作模式在处理器执行前于服务器端验证输入。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "把 ClientRouter（视图过渡）组件加入布局的 head 中，同源链接会：",
    "options": [
      "通过过渡交换 DOM 来导航，而不是整页重加载",
      "每次点击都从网络整页重载",
      "在新选项卡打开",
      "要求每页都是 SPA 路由"
    ],
    "correctIndex": 0,
    "explanation": "路由器拦截符合条件的导航，在页面间做动画，同时保留 persist 元素。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "两个元素在页面间共用 transition:name='hero'。导航期间 Astro 会：",
    "options": [
      "永久重复两者",
      "把第一个动画/变形为第二个，作为共享元素过渡",
      "抛出重名错误",
      "只能用于 public/ 图片"
    ],
    "correctIndex": 1,
    "explanation": "匹配的 transition 名称把旧、新文档中的元素配对。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "元素上的 transition:persist 用途是什么？",
    "options": [
      "在视图过渡导航期间保留该元素（及其状态/DOM），而不是重建它",
      "把表单数据持久化到数据库",
      "让该元素粘性定位",
      "强制整页重载"
    ],
    "correctIndex": 0,
    "explanation": "persist 元素能在 ClientRouter 导航中存活，例如正在播放的音频播放器会继续播放。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Astro 视图过渡路由器如何处理不支持的浏览器？",
    "options": [
      "导致导航崩溃",
      "采用回退行为，例如 fallback 选项下做普通交换而无花哨动画",
      "强制下载该页面",
      "禁用所有链接"
    ],
    "correctIndex": 1,
    "explanation": "ClientRouter 支持 fallback 选项，旧浏览器仍可导航，只是没有动画过渡。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Astro 中的服务器 Action 是什么？",
    "options": [
      "中间件函数",
      "CSS 动画",
      "静态资源优化器",
      "用 defineAction 生成的带类型、经模式验证的服务器函数，可从表单或客户端代码调用"
    ],
    "correctIndex": 3,
    "explanation": "Action 在服务器上用已验证输入运行，返回可序列化数据或错误。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Astro 项目中，服务器操作通常定义在哪里？",
    "options": [
      "public/ 内部",
      "只在 astro.config 中",
      "专用操作模块中，如 src/actions/index.ts，导出为服务器对象",
      "作为客户端指令"
    ],
    "correctIndex": 2,
    "explanation": "Action 是从 actions 定义文件中收集的 TypeScript 服务器代码。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "project-structure"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "不用表单时，如何从前端代码调用服务器操作？",
    "options": [
      "只能用 window.fetch 向手写 URL 调用",
      "从 astro:actions 导入 actions 并 await 调用该操作，处理其数据/错误结果",
      "派发 CustomEvent",
      "只有表单能调用操作"
    ],
    "correctIndex": 1,
    "explanation": "生成的客户端助手会 POST 到操作端点，并返回解析后的结果。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "defineAction 的 accept 选项控制什么？",
    "options": [
      "输入的解析方式，例如 JSON 数据对比表单数据",
      "使用哪个 CSS 框架",
      "该操作在 pages 中的路由名称",
      "客户端水合时机"
    ],
    "correctIndex": 0,
    "explanation": "accept: 'form' 按模式解析 FormData；默认期望 JSON 风格数据。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "服务器操作处理器可以向客户端返回什么值？",
    "options": [
      "DOM 节点和活动函数",
      "带方法的不可序列化类实例",
      "可序列化数据；错误应抛出 ActionError 以便结构化处理",
      "任何东西都不会跨网络传输"
    ],
    "correctIndex": 2,
    "explanation": "操作结果跨越 HTTP，必须像孤岛 props 一样可序列化。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Astro 中的端点是什么？",
    "options": [
      "带 client:load 的 UI 组件",
      "CSS 工具类",
      "构建插件",
      "src/pages 下导出 HTTP 方法处理函数（GET、POST 等）并返回 Response 的文件"
    ],
    "correctIndex": 3,
    "explanation": "端点从 pages 目录支撑 API、信息源和 Webhook。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "端点可以为哪些 HTTP 方法导出处理函数？",
    "options": [
      "常见方法，如 GET、POST、PUT、PATCH、DELETE（以及 HEAD/OPTIONS 路径通过处理函数）",
      "只有 GET",
      "只有表单的 POST",
      "方法在 astro.config 中选择"
    ],
    "correctIndex": 0,
    "explanation": "导出 const POST = ... 会为该路由注册该方法。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "在支持 SSR 的站点中，端点的 prerender 表示什么？",
    "options": [
      "端点无法预渲染",
      "prerender = true 在构建时生成响应；false（配适配器时的 SSR 默认）逐请求运行",
      "prerender 导出仅限客户端",
      "它选择 HTTP 方法"
    ],
    "correctIndex": 1,
    "explanation": "静态端点很适合由构建时内容生成的资讯源。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "astro 配置中的 output: 'server' 要求什么？",
    "options": [
      "数据库",
      "所有页面客户端水合",
      "只能静态托管",
      "目标运行时的适配器，因为页面逐请求渲染"
    ],
    "correctIndex": 3,
    "explanation": "服务器输出需要 Node、Vercel 或 Cloudflare 等适配器来执行请求。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "configuration"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Astro 的默认输出模式是什么？",
    "options": [
      "'server' 按需渲染",
      "'spa' 仅客户端",
      "'static'：默认在构建时预渲染页面",
      "'hybrid' 强制 CSR"
    ],
    "correctIndex": 2,
    "explanation": "Astro 默认静态生成；SSR 按站点或按路由选择启用。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "如何在一个 Astro 项目中混合静态和服务器渲染页面？",
    "options": [
      "只能用两个独立项目",
      "使用带适配器的服务器输出，并在应为静态的页面/端点上设置 export const prerender = true",
      "Astro 禁止混合",
      "添加客户端静态指令"
    ],
    "correctIndex": 1,
    "explanation": "逐路由的 prerender 标记让以静态为主的站点只服务器渲染动态路由。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Astro 中的中间件是什么？",
    "options": [
      "位于 src/middleware.ts 的服务器代码，可包裹请求，在路由运行前重定向、重写或丰富上下文",
      "React 高阶组件",
      "CSS 预处理器",
      "客户端路由器插件"
    ],
    "correctIndex": 0,
    "explanation": "astro:middleware 的 defineMiddleware 在服务器上、页面和端点之前运行。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Astro.locals 的用途是什么？",
    "options": [
      "把数据持久化到 localStorage",
      "存储构建时的集合条目",
      "通过 context.locals 把逐请求的值从中间件传到页面/端点/操作",
      "全局 CSS 变量"
    ],
    "correctIndex": 2,
    "explanation": "Locals 按请求隔离，可通过在 env.d.ts 中声明的接口获得类型。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Astro.url 在页面中包含什么？",
    "options": [
      "只有域名字符串",
      "总是上一页的 URL",
      "CSS url() 引用",
      "当前请求/页面 URL 的 URL 对象"
    ],
    "correctIndex": 3,
    "explanation": "Astro.url 为服务器代码暴露 pathname、搜索参数和 origin。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "如何在 SSR frontmatter中读取查询参数？",
    "options": [
      "通过 Astro.url.searchParams.get('q')",
      "通过frontmatter里的 window.location",
      "通过 Astro.params.query",
      "通过内容集合过滤自动获得"
    ],
    "correctIndex": 0,
    "explanation": "搜索参数在请求处理期间位于 URL 对象上。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "服务器上的 Astro.request 代表什么？",
    "options": [
      "客户端 fetch Promise",
      "传入的 Request 对象，带请求头、方法和请求体流",
      "构建时的 fetch 缓存",
      "DOM XMLHttpRequest"
    ],
    "correctIndex": 1,
    "explanation": "它对应端点和 SSR 页面使用的 Web 标准 Request。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Astro.generator 是什么？",
    "options": [
      "随机内容生成器",
      "构建时的图片生成器",
      "服务器操作工厂",
      "标识 Astro 为生成者的元字符串，例如供 <meta name='generator'> 使用"
    ],
    "correctIndex": 3,
    "explanation": "它使模板可以标注生成者元信息，而无需硬编码版本字符串。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Astro.site 返回什么？",
    "options": [
      "当前访客的 IP",
      "所有路由的列表",
      "配置中设置了 site 时，配置好的站点 URL 作为 URL 对象",
      "适配器的服务器对象"
    ],
    "correctIndex": 2,
    "explanation": "基于站点的绝对 URL 由该值构建。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "configuration"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "trailingSlash 配置如何影响生成的 URL？",
    "options": [
      "它修剪 CSS 空白",
      "它控制页面 URL 是否以斜杠结尾，例如 /about/ 与 /about",
      "它对路由排序",
      "它改变水合时机"
    ],
    "correctIndex": 1,
    "explanation": "'always'、'never' 和 'ignore' 是 trailingSlash 的模式。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "build.format: 'directory' 对比 'file' 改变什么？",
    "options": [
      "页面输出是文件夹/index.html 还是 dist 中的扁平 .html 文件",
      "CSS 输出格式",
      "默认图片格式",
      "端点方法名"
    ],
    "correctIndex": 0,
    "explanation": "它决定静态输出树形式，以适应不同的主机重写规则。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "outDir 配置选项是什么？",
    "options": [
      "源组件的位置",
      "图片缓存文件夹",
      "astro build 写入生成输出的目录，默认 dist",
      "服务器操作文件夹"
    ],
    "correctIndex": 2,
    "explanation": "修改 outDir 只对自定义流水线有影响；它不得是源码树。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "project-structure"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "带 PUBLIC_ 前缀的环境变量行为如何？",
    "options": [
      "它们总是秘密",
      "它们在构建时被删除",
      "它们只在 CSS 中工作",
      "它们通过 import.meta.env 暴露给客户端代码"
    ],
    "correctIndex": 3,
    "explanation": "PUBLIC_ 前缀标记那些可安全嵌入浏览器包的值。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "data-fetching"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "非公开环境变量如何处理？",
    "options": [
      "服务器上可用，但不发送到浏览器",
      "也嵌入客户端 JS",
      "按设计会出现在查看源代码中",
      "自动存入 localStorage"
    ],
    "correctIndex": 0,
    "explanation": "秘密必须留在服务器端，只有带前缀的变量会跨到客户端。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "astro.config 的 integrations 数组做什么？",
    "options": [
      "列出要安装的 npm 开发依赖",
      "添加官方/社区集成，如 React、MDX、Tailwind 支持或站点地图",
      "定义内容集合",
      "存储 API 密钥"
    ],
    "correctIndex": 1,
    "explanation": "集成以渲染器、插件和构建功能扩展 Astro。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "astro.config 中的 i18n 选项用来做什么？",
    "options": [
      "翻译构建终端输出",
      "内容自动机器翻译",
      "图片本地化",
      "为多语言站点声明区域设置和路由行为"
    ],
    "correctIndex": 3,
    "explanation": "defaultLocale、locales 和路由选项驱动带语言前缀的路由及助手。",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "prefixDefaultLocale: true 时，默认区域设置在哪里提供服务？",
    "options": [
      "根目录以及 /en 处，路由重复",
      "仅在子域上",
      "也位于其语言前缀之下，例如 /en/about 是英文 about 页",
      "没有任何位置，默认区域设置不提供服务"
    ],
    "correctIndex": 2,
    "explanation": "为默认语言加前缀后，每种语言统一位于 /<locale>/ 之下。",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Astro i18n 路由中哪个助手构建本地化 URL？",
    "options": [
      "Astro.cookies.getLocale()",
      "astro:i18n 的 getRelativeLocaleUrl",
      "window.__locale()",
      "react-router 的 useI18nRouter"
    ],
    "correctIndex": 1,
    "explanation": "该助手按配置的前缀策略为目标区域设置应用前缀。",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Astro.currentLocale 返回什么？",
    "options": [
      "i18n 配置站点中当前页面/请求的区域设置",
      "总是访问者的系统语言",
      "不管路由如何，配置里的第一个区域设置",
      "按设计在任何上下文都为 undefined"
    ],
    "correctIndex": 0,
    "explanation": "它反映当前路由匹配到的区域设置。",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "在 Astro 中如何提供自定义 404 页面？",
    "options": [
      "只在配置里设置 errorPage",
      "由 Astro 处理的 public/404.html",
      "创建 src/pages/404.astro",
      "Astro 只用其内置页面"
    ],
    "correctIndex": 2,
    "explanation": "未匹配的路由会渲染 404.astro 页面。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "astro.config redirects 中声明的重定向用途是什么？",
    "options": [
      "客户端历史状态",
      "图片尺寸调整重定向",
      "集合条目重命名",
      "把旧路径映射到带状态码的新路径，由路由/主机规则处理"
    ],
    "correctIndex": 3,
    "explanation": "配置重定向让重组结构后旧链接仍然有效。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Astro 把哪些文件当作不需处理的静态资源？",
    "options": [
      "public/ 下的一切，原样提供/复制",
      "src/assets 下的一切",
      "任意位置的只有 .txt 文件",
      "带 is:inline 的文件"
    ],
    "correctIndex": 0,
    "explanation": "public/ 完全绕过资源流水线。",
    "docUrl": "https://docs.astro.build/en/basics/project-structure/",
    "topics": [
      "project-structure",
      "images-and-assets"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Astro 项目中 src/env.d.ts 通常用来做什么？",
    "options": [
      "存储 API 秘密",
      "放类型声明，如 astro/client 类型和自定义 Locals/import.meta.env 接口",
      "内容集合数据",
      "编译后的 CSS 输出"
    ],
    "correctIndex": 1,
    "explanation": "/// <reference types='astro/client' /> 和接口声明放在这里。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "如何对 .astro 文件进行 TypeScript 检查？",
    "options": [
      "运行时只由 Vite 检查",
      "只能手动查看模板",
      "tsc 无法解析 .astro，故不存在任何检查",
      "用 astro check，把 @astrojs/check 和 typescript 作为开发依赖"
    ],
    "correctIndex": 3,
    "explanation": "astro check 用一个命令检查frontmatter、模板和配置。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "对于远程图片，Image 组件如何处理 width/height？",
    "options": [
      "像本地导入一样总是完美推断",
      "完全忽略，图片无法渲染",
      "不会推断；远程源应提供尺寸（或接受布局风险）",
      "从 alt 文本设置"
    ],
    "correctIndex": 2,
    "explanation": "只有经处理的本地资源自带内在尺寸等元数据。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Image/Picture 的 widths 和 sizes props 控制什么？",
    "options": [
      "只控制容器的 CSS 宽度",
      "响应式变体：生成哪些宽度，以及用于 srcset 选择的 sizes 提示",
      "服务器缓存 TTL",
      "alt 文本长度"
    ],
    "correctIndex": 1,
    "explanation": "生成多种宽度让浏览器选到尺寸合适的图片。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "构建时数据获取带来什么 Astro 静态站点优势？",
    "options": [
      "通过 CDN 快速提供，那些页面无运行时服务器成本",
      "每次访问都命中 API 源站",
      "默认按访客个性化",
      "所有数据客户端渲染"
    ],
    "correctIndex": 0,
    "explanation": "页面在构建时一次性生成，托管成本只是静态文件。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "<ViewTransitions />/ClientRouter 组件应放在哪里？",
    "options": [
      "每个孤岛组件中",
      "只放在 astro.config 中",
      "放在布局的 <head>，让使用该布局的每页都获得过渡",
      "CSS 文件中"
    ],
    "correctIndex": 2,
    "explanation": "路由器组件必须出现在每页，布局是天然的单一放置处。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "layouts"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Astro 视图过渡路由器组件的现代名称是什么（Astro 5+）？",
    "options": [
      "astro:router 的 RouterView",
      "astro:links 的 TransitionLink",
      "astro:config 的 SPARouter",
      "astro:transitions 的 ClientRouter，取代了先前的 ViewTransitions 名称"
    ],
    "correctIndex": 3,
    "explanation": "Astro 5 把 ViewTransitions 更名为 ClientRouter，功能集不变。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "ClientRouter 激活时，点击同源链接会发生什么？",
    "options": [
      "Astro 获取下一页、交换文档并动画，而不是整页重载",
      "浏览器总是从网络重载",
      "导航被阻塞，直到 JS 下载全部内容",
      "只拦截哈希变化"
    ],
    "correctIndex": 0,
    "explanation": "客户端导航获取 HTML，并对新文档应用过渡。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "哪个属性让单个链接退出视图过渡路由器？",
    "options": [
      "client:reload",
      "锚点上的 data-astro-reload",
      "rel='norouter'",
      "target='_self'"
    ],
    "correctIndex": 1,
    "explanation": "data-astro-reload 会给该链接强制标准整页导航。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "define:vars 在 script 或 style 标签上做什么？",
    "options": [
      "全局定义 CSS 自定义属性",
      "创建内容集合",
      "加载框架集成",
      "把frontmatter变量序列化注入，从而向该内联脚本/样式暴露它们"
    ],
    "correctIndex": 3,
    "explanation": "对内联脚本，define:vars 把所列值作为变量注入浏览器。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "astro-apis"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "<script is:inline> 用途是什么？",
    "options": [
      "与所有其他脚本一起打包",
      "水合孤岛",
      "不经处理/不打包、原样输出脚本",
      "把脚本限定到某个组件"
    ],
    "correctIndex": 2,
    "explanation": "is:inline 退出了 Astro 的脚本处理流水线（适用于第三方片段）。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "默认情况下，Astro 如何处理 .astro 组件中的 <script>？",
    "options": [
      "从 public/ 原样复制",
      "像其他资源一样处理并打包，对重复脚本去重",
      "在服务器上执行它",
      "完全忽略它"
    ],
    "correctIndex": 1,
    "explanation": "经处理的脚本会被抽取、打包，并跨页面去重。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "configuration"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "<style is:inline> 做什么？",
    "options": [
      "输出未处理、不限作用域的样式",
      "把它限定到该组件",
      "强制压缩它",
      "把样式移到 public/ 的 CSS 文件"
    ],
    "correctIndex": 0,
    "explanation": "style 上的 is:inline 跳过限定作用域/处理，类似脚本。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "如何部署纯静态 Astro 站点？",
    "options": [
      "必须租用 Node 服务器",
      "静态必须用适配器",
      "运行 astro build，把 dist/ 输出托管到任意静态主机（或 base 已设置时的 GitHub Pages）",
      "部署需要 SSR"
    ],
    "correctIndex": 2,
    "explanation": "静态输出是普通 HTML/CSS/JS 文件，静态托管即可。",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "GitHub Pages 项目站点，典型的 base 设置是什么？",
    "options": [
      "base: 'https://github.com/...'",
      "在项目站点上，不设置 base 永远行不通",
      "base 必须是服务器端口",
      "与仓库子路径匹配的 base，或依具体设置而定的相对 base './'"
    ],
    "correctIndex": 3,
    "explanation": "资源必须在 /<repo>/ 下解析，所以 base 让输出 URL 与子路径对齐。",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "SSR 适配器最终实现什么？",
    "options": [
      "在特定运行时/平台（Node、Vercel、Netlify、Cloudflare 等）中运行 Astro 的服务器渲染",
      "仅优化图片",
      "生成站点地图",
      "水合 .astro 组件"
    ],
    "correctIndex": 0,
    "explanation": "每个适配器为其平台实现服务器入口点。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "构建时对比请求时frontmatter，哪项说法正确？",
    "options": [
      "静态frontmatter在浏览器运行",
      "两者都是服务器代码；静态构建在构建时运行一次，SSR 逐请求运行",
      "SSR frontmatter从不在服务器运行",
      "frontmatter只存在于开发模式"
    ],
    "correctIndex": 1,
    "explanation": "时机因输出模式而不同，但执行始终在服务器端。",
    "docUrl": "https://docs.astro.build/en/concepts/how-astro-works/",
    "topics": [
      "data-fetching",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "给定 frontmatter 中的 const isAdmin = true，以及 {isAdmin ? <p>Admin</p> : <p>Guest</p>}，输出是：",
    "options": [
      "<p>Guest</p>",
      "两个段落都输出",
      "三元表达式的源代码字面量",
      "<p>Admin</p>"
    ],
    "correctIndex": 3,
    "explanation": "三元表达式是 Astro 模板中通常的条件渲染模式。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "给定 const n = 3 和 <p>{n + 1}</p>，页面显示什么？",
    "options": [
      "文本 n + 1",
      "3",
      "4",
      "报错：表达式不能做数学运算"
    ],
    "correctIndex": 2,
    "explanation": "任意 JavaScript 表达式都可以插值到花括号内。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Frontmatter：const { show = true } = Astro.props；模板为 {show && 'yes'}。以 <C show={false} /> 调用时渲染：",
    "options": [
      "yes",
      "什么也不渲染（false 渲染为空）",
      "文本 false",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "show=false 会像之前一样短路 && 表达式。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "一个组件定义了 Props { items: string[] }，并把 items 映射为 <li>。以 items={['x','y']} 调用时，输出包含：",
    "options": [
      "两个 li 元素，分别为 x 和 y",
      "一个包含意外拼接成的 'x,y' 的 li",
      "构建报错，因为 Astro 模板中数组需要 key",
      "JSON 文本"
    ],
    "correctIndex": 0,
    "explanation": "Astro 模板可以愉快地映射数组，无需 React 风格的 key。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "components",
      "typescript"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Layout：<aside><slot name='side' /></aside><main><slot /></main>。页面传入 <p slot='side'>S</p><p>M</p>。结果：",
    "options": [
      "S 和 M 都在 main 中，slot 属性被忽略",
      "只有 M 渲染；命名插槽内容被丢弃",
      "S 在 aside 内，M 在 main 内",
      "S 渲染两次"
    ],
    "correctIndex": 2,
    "explanation": "命名的子元素填充对应的命名插槽；未命名的子元素填充默认插槽。",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "组件检查 Astro.slots.has('header')，仅在为 true 时渲染 header 包装层。不带 header 插槽调用时：",
    "options": [
      "总是渲染一个空 header",
      "构建失败",
      "改为渲染插槽回退 header（如果有定义，无论如何都渲染）",
      "跳过该包装层"
    ],
    "correctIndex": 3,
    "explanation": "has() 让组件能根据是否提供了内容分支渲染；它与回退内容配合时两种模式可以共存。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "components"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "给定 <div class:list={['a', ['b', 'c'], { d: true, e: false }]} />，最终 class 是：",
    "options": [
      "a b c d",
      "a [b,c] {d:true}",
      "仅 c",
      "a b c d e"
    ],
    "correctIndex": 0,
    "explanation": "嵌套数组会被展平，class:list 会包含值为真（truthy）的对象键。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "一个 layout 中的 <style is:global> body { margin: 0; } </style>：效果是：",
    "options": [
      "仅在该组件片段的子元素内生效",
      "body 重置规则在使用该 layout 的页面上全站生效",
      "它会按 TS 进行类型检查",
      "什么也不发生，is:global 无效"
    ],
    "correctIndex": 1,
    "explanation": "is:global 使这些规则脱离组件作用域的限制。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "<style> .x :global(.y) { color: red; } </style>：:global(.y) 部分匹配：",
    "options": [
      "仅此组件内的 .y",
      "什么都不匹配，样式无法定位子元素",
      "仅 html 元素",
      "任意 .y 元素，包括子组件/插槽标记中的元素"
    ],
    "correctIndex": 3,
    "explanation": ":global() 让特定选择器逃出 Astro 的作用域限制。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "一个页面 90% 是静态文本，底部附近有一个小的 <SearchBox client:visible />。初始 JS 载荷是：",
    "options": [
      "全页框架包",
      "面向整页的 React SPA 包",
      "最小：搜索岛仅在滚动接近可视区域时才水合",
      "每个岛屿重复一份所有组件代码"
    ],
    "correctIndex": 2,
    "explanation": "岛屿加可视水合使初始 JS 与交互性成正比。",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "同一页面上有两个独立的 React 岛屿，各自有自己的状态。它们：",
    "options": [
      "自动共享一棵全局 React 树",
      "独立运行；状态按岛屿隔离，除非你通过外部 props/store 共享",
      "必须合并为一个组件才能工作",
      "通过 Astro.props 同步"
    ],
    "correctIndex": 1,
    "explanation": "每个岛屿都有自己独立的水合根，状态相互隔离。",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "岛屿的 props：<Chart data={points} client:load />，其中 points 是来自 frontmatter 的普通对象数组。这能工作是因为：",
    "options": [
      "普通的数组/对象可以跨岛屿边界序列化",
      "包括函数在内的任意 JS 值都可以",
      "Astro 会深克隆类实例",
      "props 在加载后从 DOM 读取"
    ],
    "correctIndex": 0,
    "explanation": "可序列化的数据会被内联，供客户端组件使用。",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "data-fetching"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "使用 <TodoList client:idle /> 与 client:load 的实际区别是：",
    "options": [
      "idle 永不水合",
      "load 仅在服务端渲染",
      "idle 会推迟水合，直到加载后浏览器空闲，load 则立即水合",
      "idle 需要滚动"
    ],
    "correctIndex": 2,
    "explanation": "两者都会在服务端渲染；idle 只是推迟 JS 成本。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "<Popup client:media='(prefers-reduced-motion: no-preference)' /> 在以下情况水合：",
    "options": [
      "总是水合，媒体查询被忽略",
      "仅在点击后",
      "在构建时",
      "用户的 reduced-motion 媒体查询不匹配 reduce 时，即允许动画时"
    ],
    "correctIndex": 3,
    "explanation": "媒体指令会在浏览器中评估任意 CSS 媒体查询。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "一个 Svelte 计数器以 <Counter client:load /> 使用却无法水合。可能缺少的步骤是：",
    "options": [
      "安装 Svelte 集成（@astrojs/svelte）并将其添加到 astro.config",
      "把它重命名为 .astro",
      "把它放进 public/",
      "用 form 包裹它"
    ],
    "correctIndex": 0,
    "explanation": "每个框架都需要注册其渲染器集成。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "configuration"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "内容配置：schema z.object({ title: z.string(), draft: z.boolean().default(false) })。一个缺少 draft 的条目会得到：",
    "options": [
      "构建验证错误",
      "draft = false（通过 Zod 默认值），并通过验证",
      "draft = undefined，导致假定为布尔值的筛选崩溃",
      "该条目被静默丢弃"
    ],
    "correctIndex": 1,
    "explanation": "Zod 默认值在集合 schema 解析期间生效。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "条目 frontmatter 中 rating: 'five'，但 schema 是 rating: z.number()。构建结果：",
    "options": [
      "rating 自动变成 5",
      "条目渲染，rating 被静默强制转换",
      "仅浏览器控制台警告",
      "指出条目和字段的验证错误；构建失败"
    ],
    "correctIndex": 3,
    "explanation": "在内容集合中，schema 不匹配是构建时错误。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Frontmatter 中 posts.filter(p => p.data.publishedAt > new Date()).sort(...) 按以下内容对博客条目排序：",
    "options": [
      "仅按文件系统修改时间",
      "无论如何都按条目 id 字母序",
      "按其 schema 类型的 publishedAt 日期字段，按你的比较器升序/降序",
      "不排序，日期无法比较"
    ],
    "correctIndex": 2,
    "explanation": "类型化数据字段（日期会变成 Date 对象）支持正常的 JS 排序。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Glob loader：glob({ pattern: '**/*.md', base: './src/data/posts' }) 从以下位置加载条目：",
    "options": [
      "仅已提交到 git 的文件",
      "src/data/posts 下的 Markdown 文件进入集合",
      "远程 URL glob（那是另一种需求）",
      "仅 CSS 文件"
    ],
    "correctIndex": 1,
    "explanation": "glob loader 读取 base 下匹配该模式的本地文件。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "在 MDX 中：import Chart from '../components/Chart.jsx'；然后在正文中写 <Chart client:visible data={[1,2]} />。结果：",
    "options": [
      "文章流中嵌入了一个交互式图表岛屿",
      "Markdown 解析器会剥离未知标签",
      "Chart 必须移到 .astro 页面",
      "client 指令在 MDX 中无效"
    ],
    "correctIndex": 0,
    "explanation": "MDX 支持组件和指令，就像 .astro 模板一样。",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "MDX 文件中使用 {frontmatter.title} 形式的表达式？现代正确做法是：",
    "options": [
      "在 .mdx 中自动使用 Astro.props.frontmatter.title",
      "浏览器中的 window.frontmatter",
      "通过 MDX 页面的 props/layout 链访问 frontmatter 值",
      "MDX 完全无法引用 frontmatter"
    ],
    "correctIndex": 2,
    "explanation": "在 MDX 页面中，frontmatter 字段作为 props 提供给页面/layout 链。",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "astro-apis"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "路由优先级测试：文件 about.astro、[page].astro、[...rest].astro。请求 /about 解析到：",
    "options": [
      "[...rest].astro",
      "[page].astro",
      "有歧义；Astro 选择 rest",
      "about.astro（静态优先）"
    ],
    "correctIndex": 3,
    "explanation": "静态段优先于动态段，动态段又优先于 rest 参数。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "当存在 [page].astro 和 [...rest].astro 时，请求 /x/y/z 解析到：",
    "options": [
      "[...rest].astro，且 Astro.params.rest = 'x/y/z'",
      "[page].astro，且 page='x'",
      "404，rest 无法匹配斜杠",
      "about.astro"
    ],
    "correctIndex": 0,
    "explanation": "只有 rest 路由能匹配多个路径段。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "export async function getStaticPaths() { const res = await fetch(cms); const posts = await res.json(); return posts.map(...)} 在静态构建中运行时，fetch：",
    "options": [
      "在浏览器中按访问者执行",
      "在 Node 中构建时执行一次",
      "在每次岛屿水合时执行",
      "仅在开发中执行"
    ],
    "correctIndex": 1,
    "explanation": "getStaticPaths 是静态生成的构建时服务端代码。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "routing"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "getStaticPaths 返回了重复项 [{ params: { slug: 'a' } }, { params: { slug: 'a' } }]。结果：",
    "options": [
      "Astro 保证自动静默去重",
      "第二项覆盖第一页的 props",
      "构建总能成功，并生成两个相同页面互链",
      "生成路径重复；getStaticPaths 中的 slug 必须唯一"
    ],
    "correctIndex": 3,
    "explanation": "重复是程序员错误；请在 getStaticPaths 中保持 slug 唯一。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "在 getStaticPaths 的 props { post } 和 params { slug: 'hello' } 生成的 /blog/hello 页面上，Astro.params.slug 是：",
    "options": [
      "Astro.params.slug === post 对象",
      "undefined，params 只存在于 SSR",
      "Astro.params.slug === 'hello'",
      "等于完整 URL"
    ],
    "correctIndex": 2,
    "explanation": "Params 在 SSG 生成和 SSR 页面中都可用。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Frontmatter 导入：import posts from '../data/posts.json'；然后映射 posts。静态构建中：",
    "options": [
      "每个访问者都从 /data/posts.json 再次获取",
      "JSON 在构建时打包并嵌入生成的页面",
      "自动作为单独的 public 文件发送",
      "无效；JSON 导入需要 fetch"
    ],
    "correctIndex": 1,
    "explanation": "本地导入在构建时由 Vite/Astro 解析。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Frontmatter 中 Promise.all([fetch(a), fetch(b)]).then(...) 模式用于：",
    "options": [
      "并发而不是串行获取多个资源，然后渲染",
      "创建客户端路由",
      "并行水合岛屿",
      "验证内容 schema"
    ],
    "correctIndex": 0,
    "explanation": "并行 await 可降低独立调用的构建/请求延迟。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "一个静态页面在构建时获取 https://api.example.com/items；部署时 API 宕机。结果：",
    "options": [
      "访问者现在会看到错误页；构建之前已成功",
      "Astro 默认永久缓存 API",
      "构建失败（或产生错误/空数据），除非处理，否则部署不会静默发布陈旧数据",
      "页面改为在浏览器中渲染"
    ],
    "correctIndex": 2,
    "explanation": "静态获取使部署成功与 API 可用性耦合，除非你处理失败。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "deployment"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "SSR frontmatter：if (!Astro.cookies.has('session')) return Astro.redirect('/login'); 已登出访问者：",
    "options": [
      "会短暂看到受保护内容",
      "收到 404",
      "自动创建 cookie",
      "在渲染前被重定向到 /login"
    ],
    "correctIndex": 3,
    "explanation": "cookies.has + redirect 是常见的服务端鉴权门模式。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "中间件通过 context.rewrite('/new') 把 /old 重写为 /new。访问者：",
    "options": [
      "在 /old URL 看到 /new 内容（重写，不是重定向）",
      "被可见地以 302 重定向到 /new",
      "收到 404",
      "在浏览器中加载页面两次"
    ],
    "correctIndex": 0,
    "explanation": "rewrite 在原 URL 下提供另一条路由。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "在中间件中设置 context.locals.role 后，在页面中读取为：",
    "options": [
      "自动成为 props.role",
      "该页面 frontmatter 中的 Astro.locals.role",
      "localStorage.role",
      "CSS 变量 --role"
    ],
    "correctIndex": 1,
    "explanation": "Locals 从中间件流入同一请求的路由处理器。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Endpoint：export const POST = async ({ request }) => { const body = await request.json(); return Response.json({ ok: true, echo: body }) }。以 JSON 调用它返回：",
    "options": [
      "HTML 错误，因为 POST 需要表单",
      "405，因为 endpoint 仅支持 GET",
      "重定向到 /api",
      "相同的 JSON 在 echo 下回显，并带 ok:true"
    ],
    "correctIndex": 3,
    "explanation": "Endpoint 接受请求体，并可用 Response.json() 响应。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Endpoint 文件 api/feed.xml.ts 导出返回 XML 字符串且 Content-Type 为 application/rss+xml 的 GET 服务于：",
    "options": [
      "名为 feed.xml 的页面组件",
      "什么都不服务；路由中禁止点号",
      "在 /api/feed.xml 由服务端数据生成的 RSS feed",
      "仅在客户端 JS 中"
    ],
    "correctIndex": 2,
    "explanation": "Endpoint 是输出 feeds、站点地图和 webhook 的标准方式。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "一个静态 endpoint（prerender = true）从集合返回 JSON：",
    "options": [
      "在服务端按请求运行",
      "在构建时生成 JSON 文件到 dist 的 endpoint 路由处",
      "需要适配器",
      "无法访问内容集合"
    ],
    "correctIndex": 1,
    "explanation": "预渲染 endpoint 对构建时数据表现得像静态页面。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": ".astro 中的表单：<form method='POST' action={actions.subscribe}>，schema 为 email。提交时：",
    "options": [
      "Astro 把 POST 路由到 subscribe action 处理器，并传入已验证的输入",
      "浏览器导航到手写的 /subscribe 页面",
      "Action 在浏览器中运行",
      "没有 JS 框架就什么也不会发生"
    ],
    "correctIndex": 0,
    "explanation": "Actions 专为向生成的 endpoint 提交的渐进增强表单设计。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Action 处理器抛出 new ActionError({ code: 'UNAUTHORIZED', message: 'Log in' })。检查 result.error 的表单调用方看到：",
    "options": [
      "原始堆栈跟踪页面",
      "静默成功",
      "code 为 UNAUTHORIZED 且带该消息的错误，而不是未处理的 500 崩溃",
      "异常被吞掉且没有任何信号"
    ],
    "correctIndex": 2,
    "explanation": "ActionError 为客户端产生结构化、可处理的错误。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "客户端代码：const { data, error } = await actions.getPost({ id: 'x' }); 处理器成功时：",
    "options": [
      "data 是原始 HTTP Response",
      "error 保存帖子",
      "必须手动解析 HTML",
      "data 保存处理器的可序列化返回值；error 为 undefined"
    ],
    "correctIndex": 3,
    "explanation": "actions 客户端返回 { data, error } 结果对象。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "在何时选择 defineAction({ accept: 'form', input: schema, handler }) 的解析方式：",
    "options": [
      "调用方从 <form> 提交 FormData 时，字段映射到 schema 上",
      "从 JS 以类型化对象调用时（那里默认是 JSON）",
      "GET endpoint",
      "静态构建"
    ],
    "correctIndex": 0,
    "explanation": "accept:'form' 按 Zod schema 转换 FormData 条目。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Header 导航岛屿使用 transition:persist，用户在 ClientRouter 启用时点击链接。该导航：",
    "options": [
      "被重建且每次导航都关闭",
      "在页面替换间保留其 DOM/状态（例如打开的菜单）",
      "从新页面中被移除",
      "强制全页重新加载"
    ],
    "correctIndex": 1,
    "explanation": "持久化元素在视图过渡导航期间被带过来。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "在已安装 ClientRouter 时点击带 data-astro-reload 的链接会：",
    "options": [
      "像所有链接一样做动画",
      "在新标签页打开",
      "导航失败",
      "普通全页导航，绕过路由器"
    ],
    "correctIndex": 3,
    "explanation": "data-astro-reload 让该锚点退出客户端路由。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "/gallery 上的图片与 /detail 上匹配的图片共享 transition:name='photo-1'。导航时：",
    "options": [
      "两张图片都消失",
      "重名错误阻止构建",
      "照片从网格位置动画/变形到详情位置",
      "只能对文本做过渡"
    ],
    "correctIndex": 2,
    "explanation": "共享元素过渡会配对跨文档的同名元素。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions",
      "images-and-assets"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "astro.config i18n：{ defaultLocale: 'en', locales: ['en','fr'], routing: { prefixDefaultLocale: false } }。英文首页是：",
    "options": [
      "/en/ 和 /fr/ 都带前缀",
      "/，法文首页是 /fr/",
      "/en 是首页，根路径 404",
      "仅存在 /fr"
    ],
    "correctIndex": 1,
    "explanation": "不给默认 locale 加前缀时，它在根路径提供服务，其他 locale 带前缀。",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "prefixDefaultLocale 为 false 时，getRelativeLocaleUrl('fr', 'about') 返回：",
    "options": [
      "/fr/about",
      "about（永不加前缀）",
      "/fr（只有 locale，路径丢失）",
      "https://fr.example.com/about"
    ],
    "correctIndex": 0,
    "explanation": "该辅助函数为非默认 locale 以给定路径加前缀。",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "/fr/about 页面与 /en/about 主要区别在于：",
    "options": [
      "Astro 自动翻译所有文本",
      "每种 locale 必须有不同的组件文件",
      "Astro.currentLocale === 'fr' 而非 'en'，以及你的代码按 locale 选择的内容/字符串",
      "CSS 自动翻转"
    ],
    "correctIndex": 2,
    "explanation": "Astro 按 locale 路由；翻译内容由你负责。",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Config 中 site 为 undefined，但某组件从 Astro.url 构建 canonical。Sitemap 集成需要：",
    "options": [
      "SSR 适配器",
      "仅 BASE 环境变量",
      "不需要；它会猜域名",
      "已配置的 site URL 以生成绝对 URL"
    ],
    "correctIndex": 3,
    "explanation": "生成绝对 URL 需要知道规范来源（origin）。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "astro.config 中的 Vite 配置扩展（vite: { plugins: [...] }）用于：",
    "options": [
      "把 Tailwind 的 Vite 插件等 Vite 插件加入 Astro 的流水线",
      "完全替换 Astro",
      "定义内容 schema",
      "手动注册路由"
    ],
    "correctIndex": 0,
    "explanation": "vite 键把额外的 Vite 插件/选项配置合并进 Astro 的构建。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "给定同一文件中的 <style> .btn { padding: 1rem; } </style> 和 <button class='btn'>Go</button>，按钮得到：",
    "options": [
      "没有样式，因为 Astro 会剥离 style 标签",
      "该组件中作用域 .btn 规则的内边距",
      "仅在水合后才有内边距",
      "全局重置"
    ],
    "correctIndex": 1,
    "explanation": "作用域样式适用于源自同一组件模板的元素。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "给定 --- const res = await fetch(url); const data = await res.json(); --- 模板中的 data 是：",
    "options": [
      "模板自动解析的待处理 promise",
      "浏览器 localStorage 数据",
      "渲染后的 HTML 字符串",
      "服务端 fetch 返回并已解析的 JSON，可供渲染"
    ],
    "correctIndex": 3,
    "explanation": "Frontmatter 中 await 的 fetch/json 让普通数据可供表达式使用。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "给定 getCollection 排序副本：[...posts].sort((a,b)=>a.data.title.localeCompare(b.data.title))，原始 posts 数组：",
    "options": [
      "也会原地排序",
      "变为空",
      "保持不变，因为展开在排序前创建了副本",
      "被改成字符串"
    ],
    "correctIndex": 2,
    "explanation": "先复制后排序避免修改获取到的数组，在复用它时很有用。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "哪个命令创建一个新的 Astro 项目？",
    "options": [
      "npm init vue",
      "npx vite create-app astro",
      "astro new-server",
      "npm create astro（或 pnpm create astro / yarn create astro）"
    ],
    "correctIndex": 3,
    "explanation": "create-astro 脚手架（npm create astro@latest）会搭建一个入门项目。",
    "docUrl": "https://docs.astro.build/en/install-and-setup/",
    "topics": [
      "project-structure",
      "configuration"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "哪个命令运行开发服务器？",
    "options": [
      "astro build --serve",
      "astro publish",
      "astro dev（在入门模板中通过 npm run dev）",
      "node src/pages/index.astro"
    ],
    "correctIndex": 2,
    "explanation": "astro dev 启动带 HMR 的本地开发服务器。",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "project-structure"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "哪个命令生成生产构建？",
    "options": [
      "astro dev --prod",
      "astro build，默认把输出写到 dist/",
      "astro export",
      "npm start 总是会构建"
    ],
    "correctIndex": 1,
    "explanation": "astro build 根据配置生成静态输出或服务端包。",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "astro preview 做什么？",
    "options": [
      "在本地提供已构建的输出，以检查生产包",
      "运行带 HMR 的开发服务器",
      "上传到托管服务",
      "仅重新生成类型"
    ],
    "correctIndex": 0,
    "explanation": "preview 用于在部署前验证 dist/。",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "astro check 相比 astro build 多做了什么？",
    "options": [
      "图片优化处理",
      "部署到适配器",
      "通过 @astrojs/check 对 .astro 文件、frontmatter 和 TS 进行类型检查",
      "内容翻译"
    ],
    "correctIndex": 2,
    "explanation": "构建只做转译，不做完整类型检查；astro check 增加类型检查阶段。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "从 .astro 传递数据时，框架组件的 props 如何定类型？",
    "options": [
      "Astro 总是根据用法自动推断子组件 props",
      "props 必须在 astro.config 中声明",
      "window props 定类型",
      "组件自身的普通 TS props；.astro 一侧的 Astro.props 与组件自己的 Props 类型相互独立"
    ],
    "correctIndex": 3,
    "explanation": "每个组件声明自己的 props 约定；调用方必须满足它。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "env.d.ts 中 /// <reference types='astro/client' /> 的目的是什么？",
    "options": [
      "引入 Astro 的环境（ambient）客户端类型，供 .astro 文件以及图片、import.meta.env 等资源使用",
      "注册 service worker",
      "声明 server actions",
      "导入全局 CSS"
    ],
    "correctIndex": 0,
    "explanation": "这行引用是在编辑器/tsc 中获得 Astro 类型的标准方式。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Frontmatter 类型适用哪种 TypeScript 严格性？",
    "options": [
      "Frontmatter 只是 JavaScript，类型会被静默剥离而不检查",
      "Frontmatter 是真正的 TS：注解、接口和泛型像在 .ts 模块中一样工作",
      "仅允许 JSDoc",
      "类型仅限客户端"
    ],
    "correctIndex": 1,
    "explanation": "frontmatter 围栏接受 TS 语法，astro check 会验证它。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "astro dev 的默认端口行为是什么？",
    "options": [
      "总是 8080",
      "总是像 React 一样的 3000",
      "一个你必须从配置文件里找的随机端口",
      "默认在 4321 上服务，如被占用则递增"
    ],
    "correctIndex": 3,
    "explanation": "4321 是 Astro 约定的开发端口。",
    "docUrl": "https://docs.astro.build/en/reference/cli-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "官方 sitemap 集成如何使用 site URL？",
    "options": [
      "它仅设置 <title>",
      "它需要 SSR",
      "它以配置的 site 源为每条路由加前缀，形成绝对的 loc 条目",
      "它把 URL 存进数据库"
    ],
    "correctIndex": 2,
    "explanation": "站点地图要求绝对 URL，因此需要 site 选项。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "compressHTML 类构建行为通常旨在：",
    "options": [
      "翻译内容",
      "通过裁剪生成页面中无意义的空白，减小静态 HTML 输出",
      "更快水合岛屿",
      "加密页面"
    ],
    "correctIndex": 1,
    "explanation": "压缩选项以构建 CPU 换取更小的文件；确切行为取决于配置。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "哪个文件夹由 astro build 生成且不应手动编辑？",
    "options": [
      "dist/（或配置的 outDir）",
      "src/pages",
      "public",
      "src/content"
    ],
    "correctIndex": 0,
    "explanation": "dist 是构建输出；CI/托管会重新生成它。",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "project-structure"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "适配器在 SSR 部署时的作用是什么？",
    "options": [
      "把 .astro 转成 React",
      "仅优化图片",
      "把服务端渲染打包为目标平台可运行的格式/入口点",
      "替代内容集合"
    ],
    "correctIndex": 2,
    "explanation": "适配器把 Astro 的服务端运行时桥接到 Node、Vercel、Netlify、Cloudflare 等。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "一个博客需要按请求提供实时 JSON 搜索 endpoint，适合哪种输出？",
    "options": [
      "纯静态并由客户端 fetch 一个已失效的 endpoint",
      "每页都用 client:only",
      "public 文件夹中的脚本",
      "服务端输出（或静态输出但仅在该 endpoint 上 prerender=false）并配适配器"
    ],
    "correctIndex": 3,
    "explanation": "运行时 endpoint 需要服务端执行；博客其余部分仍可保持静态。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "在当前 Astro 中，sessions（Astro 服务端会话）在概念上提供什么？",
    "options": [
      "通过 context 访问的服务端会话存储，与 cookie 本身分离",
      "客户端 localStorage 同步",
      "静态生成会话",
      "图片 CDN 会话"
    ],
    "correctIndex": 0,
    "explanation": "Astro.sessions 用 cookie 为键存储每个访问者的服务端数据。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "为什么要把秘密排除在 PUBLIC_ 环境变量之外？",
    "options": [
      "它们更慢",
      "PUBLIC_ 值会被嵌入到任何人都能看到的客户端包中",
      "它们会破坏构建",
      "它们仅在开发中生效"
    ],
    "correctIndex": 1,
    "explanation": "任何发送到浏览器的东西按定义都是公开的。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "在现代 Astro 中，Tailwind 这类 CSS 框架通常如何集成？",
    "options": [
      "把编译后的 CSS 复制到 src/pages",
      "Tailwind 无法与静态 HTML 一起工作",
      "仅在 style 标签上用 client:load",
      "通过其 Vite 插件（或官方集成）在 astro.config 中配置，并在模板中使用工具类"
    ],
    "correctIndex": 3,
    "explanation": "Astro 对 CSS 不挑框架；官方 Tailwind 设置接入 Vite/集成。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "configuration"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Astro 组件样式对 CSS 嵌套的支持如何？",
    "options": [
      "嵌套总是需要 Sass",
      "Astro 只手动展平嵌套",
      "现代 CSS 嵌套按原样在作用域 <style> 块中工作，由 CSS 流水线编译",
      "嵌套规则无效"
    ],
    "correctIndex": 2,
    "explanation": "Astro 把组件 CSS 送入其样式流水线，该流水线按现代浏览器/构建支持处理嵌套。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "全局样式表相比重复的作用域重置有什么优势？",
    "options": [
      "它保证每页零 CSS",
      "在 layout 中一次导入即一致地把重置/排版应用到每一页",
      "它水合更快",
      "深色模式需要它"
    ],
    "correctIndex": 1,
    "explanation": "共享全局 CSS 避免重复并保持基础样式统一。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "使用与主题无关的 Astro 模板时，深色模式通常如何实现？",
    "options": [
      "用 CSS 媒体查询，或由小段内联脚本切换 <html> 上的 class/data-theme，并通过 CSS 变量设置样式",
      "Astro 有内置的组件级 dark: 指令",
      "深色模式需要按请求 SSR",
      "只有 Tailwind 能做深色模式"
    ],
    "correctIndex": 0,
    "explanation": "Astro 把主题交给 CSS；layout 绘制变量，脚本可切换 class。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "defer 属性/加载策略的讨论对 Astro 图片意味着什么？",
    "options": [
      "所有图片都必须是急加载（eager）",
      "Astro 禁止懒加载图片",
      "折叠下方的优化图片适合懒加载提示，而主视觉图片应急加载",
      "loading 是一个 client 指令"
    ],
    "correctIndex": 2,
    "explanation": "原生 loading 属性仍适用于 Image 组件渲染出的 img 标签。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "获取优先级/预加载风格提示对主视觉图片旨在实现什么？",
    "options": [
      "延迟所有字体",
      "禁用图片优化",
      "仅在服务端渲染图片",
      "在不阻塞 CSS/JS 的前提下尽早获取 LCP 主视觉图"
    ],
    "correctIndex": 3,
    "explanation": "资源提示优先处理 HTML 中较晚发现的关键图片。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Astro 的哪个功能从一个源生成响应式图片变体？",
    "options": [
      "astro:assets 的 Image/Picture 以 widths 生成多个调整尺寸的文件和 srcset",
      "手动用 CSS background 缩放",
      "由你维护的 public 文件夹多种尺寸副本",
      "仅 SVG"
    ],
    "correctIndex": 0,
    "explanation": "astro:assets 可在构建时自动生成多个宽度/格式。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "从 src/ 导入的 SVG 资源在 Astro 中如何表现？",
    "options": [
      "SVG 总是必须转成 PNG",
      "导入的 SVG 可根据导入形式用作图片/组件，public 中的 SVG 则直接引用",
      "astro:assets 无法处理 SVG",
      "SVG 需要 SSR 适配器"
    ],
    "correctIndex": 1,
    "explanation": "SVG 处理取决于导入路径；优化的栅格处理主要针对位图格式。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Markdown 页面与内容集合条目有什么区别？",
    "options": [
      "它们是相同的概念",
      "集合不能包含 Markdown",
      "页面不能使用 layout",
      "src/pages 中的页面直接成为路由；集合条目是你查询并渲染到自己路由/layout 中的数据"
    ],
    "correctIndex": 3,
    "explanation": "集合把内容存储与路由解耦，增加 schema 与查询。",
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
    "question": "对于博客，为什么用内容集合而不是 src/pages 中散放的 Markdown 文件？",
    "options": [
      "Markdown 页面无法设置样式",
      "集合渲染时不需要 layout",
      "你能获得 schema 验证、类型化数据、查询以及内容与路由的分离",
      "博客已弃用页面"
    ],
    "correctIndex": 2,
    "explanation": "内容一旦超出简单页面，集合就是推荐的博客架构。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "glob loader 的 generateId 选项做什么（概念上）？",
    "options": [
      "生成数据库主键",
      "自定义如何从文件路径派生条目 id",
      "在运行时创建随机 slug",
      "按字母序分配集合位置"
    ],
    "correctIndex": 1,
    "explanation": "条目 id 默认来自相对路径；generateId 让你重塑它们。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "file loader 有什么用？",
    "options": [
      "把结构化数据文件（JSON/YAML）加载为类型化集合，无需一文件夹 Markdown",
      "加载 CSS 框架",
      "按请求获取远程 API",
      "水合岛屿"
    ],
    "correctIndex": 0,
    "explanation": "file loader 把单个数据文件变成经过 schema 验证的条目。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "如何从已渲染的条目中提取 Markdown 标题？",
    "options": [
      "在模板中用正则解析 entry.body",
      "标题只存在于 MDX",
      "render(entry) 在 Content 之外还返回 headings 元数据",
      "Astro 无法提供标题"
    ],
    "correctIndex": 2,
    "explanation": "render 结果包含供目录使用的标题。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Astro Markdown 中 remark/rehype 插件的扩展点是什么？",
    "options": [
      "插件在浏览器中按点击运行",
      "插件替代 layout",
      "插件是 client 指令",
      "markdown 的 rehypePlugins/remarkPlugins 配置扩展 Markdown/MDX HTML 树的处理"
    ],
    "correctIndex": 3,
    "explanation": "Astro 在 Markdown 配置中暴露 unified/remark/rehype 钩子。",
    "docUrl": "https://docs.astro.build/en/guides/markdown-content/",
    "topics": [
      "markdown-and-mdx",
      "configuration"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "关于 .astro 中 render(entry) 的 <Content />，哪条说法正确？",
    "options": [
      "它按文件类型渲染编译后的 Markdown/MDX，包括嵌入组件",
      "它把原始 Markdown 源文本打印出来",
      "它总是需要客户端水合",
      "它仅适用于 .md，从不适用于 .mdx"
    ],
    "correctIndex": 0,
    "explanation": "render() 会为条目的文件类型产生正确的组件。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "返回 text/plain 的 endpoint 有什么实际用途？",
    "options": [
      "渲染博客文章",
      "健康检查、robots 式响应、webhook 确认与纯文本载荷",
      "水合组件",
      "为页面设置样式"
    ],
    "correctIndex": 1,
    "explanation": "Endpoint 是协议层响应，不仅仅是 JSON API。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "SSR Astro 中请求处理的顺序在概念上是：",
    "options": [
      "浏览器 JS 先运行，服务端其次",
      "静态文件总是抢在中间件之前",
      "适配器在 Astro 配置加载前处理请求",
      "中间件包裹匹配的页面/endpoint/action 处理器，后者以 APIContext/Astro 全局变量运行"
    ],
    "correctIndex": 3,
    "explanation": "服务端流水线是 middleware -> 路由处理器。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "重写（rewrite）保留了重定向所不保留的什么？",
    "options": [
      "把状态变成重定向从而得到 HTTP 200",
      "唯一保留查询字符串",
      "地址栏中的原始 URL",
      "自动保留 cookie"
    ],
    "correctIndex": 2,
    "explanation": "重写在同一 URL 下提供不同内容；重定向改变 URL。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "routing"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "何时选择 Astro.redirect 而不是配置重定向？",
    "options": [
      "从不，配置重定向能覆盖动态目标",
      "目标依赖请求数据，例如鉴权状态或 cookie 时",
      "仅用于图片 URL",
      "目标是内容集合时"
    ],
    "correctIndex": 1,
    "explanation": "请求时重定向可根据 cookie、header 或参数分支；配置重定向是静态映射。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "routing"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "服务端读取 cookie 的正确方式是：",
    "options": [
      "在请求时服务端代码中用 Astro.cookies.get('name')?.value",
      "Frontmatter 中的 document.cookie",
      "Astro.props.cookies",
      "SSR 中的 localStorage"
    ],
    "correctIndex": 0,
    "explanation": "Cookies API 读取请求 cookie，也可设置响应 cookie。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Astro.cookies.delete 做什么？",
    "options": [
      "删除磁盘上的文件",
      "从集合中移除条目",
      "通过在响应上以删除语义设置 cookie，使其过期",
      "清除 localStorage"
    ],
    "correctIndex": 2,
    "explanation": "删除 cookie 就是发出一个已过期的 Set-Cookie。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "在 action 处理器中，如何访问请求 cookie？",
    "options": [
      "Astro.cookies 全局变量在 action 中像页面一样可用",
      "服务端 window.document.cookie",
      "props.cookies",
      "通过处理器的第二个/context 参数中的 context.cookies"
    ],
    "correctIndex": 3,
    "explanation": "Action 处理器接收带 request、cookies、locals 等的 context。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "在中间件中设置响应 header 的做法是：",
    "options": [
      "修改/返回 next() 或 context 的响应，例如 response.headers.set(...)",
      "仅在 layout 中加 <meta>",
      "Astro.props.headers",
      "CSS 无法设置 header"
    ],
    "correctIndex": 0,
    "explanation": "中间件可对 next() 返回的 Response 进行后处理。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "中间件中的 onRequest 是什么？",
    "options": [
      "客户端路由器钩子",
      "defineMiddleware 包裹的导出函数，为每个匹配的服务端请求调用",
      "仅构建钩子",
      "CSS 伪类"
    ],
    "correctIndex": 1,
    "explanation": "export const onRequest = defineMiddleware(...) 是入口点。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "experimental 或高级配置通常意味着什么信号？",
    "options": [
      "仅稳定 API",
      "已弃用移除通知",
      "生产秘密存储",
      "在次版本间可能变化的功能；须有意识地使用"
    ],
    "correctIndex": 3,
    "explanation": "实验标志按定义就是选择加入且不稳定的。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "新项目中 src/content.config.ts 文件名与旧的 content/config.ts 相比起什么作用？",
    "options": [
      "两者是同一文件的重复",
      "content.config.ts 用于 CSS",
      "新 Content Layer 项目在 src 根目录的 src/content.config.ts 中定义集合",
      "旧路径是 src/pages/content.ts"
    ],
    "correctIndex": 2,
    "explanation": "Astro 把集合配置移到带 loader 的 src/content.config.ts。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "project-structure"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "如何按日期降序排序类型化的集合条目？",
    "options": [
      "总是按 entry.id 降序排序",
      "entries.sort((a,b) => b.data.date.getTime() - a.data.date.getTime()) 使用 schema 日期",
      "CSS order 属性改变数组顺序",
      "getCollection 内置 sort 选项"
    ],
    "correctIndex": 1,
    "explanation": "Schema 产生的日期是 Date 对象，可用比较器排序。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "getStaticPaths 返回 props 相比在页面内获取，启用了什么？",
    "options": [
      "在 getStaticPaths 中获取一次的数据按路径传给页面，无需每条路由代码路径重新获取",
      "Props 被永久序列化到客户端",
      "Params 变得不必要",
      "必须使用 SSR"
    ],
    "correctIndex": 0,
    "explanation": "Props 模式避免每个生成页面重复获取逻辑。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching",
      "routing"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "文档站偶尔需要动态搜索 API 时，SSG 与 SSR 的权衡是什么？",
    "options": [
      "一切都必须是 SSR",
      "一切都必须是静态的",
      "静态预渲染文档，仅服务端渲染搜索 endpoint 以保新鲜",
      "岛屿替代 SSR endpoint"
    ],
    "correctIndex": 2,
    "explanation": "按路由混合渲染让成本与动态程度匹配。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "adapter: vercel() 式配置对部署意味着什么？",
    "options": [
      "任意静态托管都可不改用于 SSR",
      "不产生构建输出",
      "页面变成仅客户端",
      "Astro 按该适配器在 Vercel 预期的格式构建函数/路由"
    ],
    "correctIndex": 3,
    "explanation": "平台适配器按平台约定塑造输出。",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Astro.env / 类型化 env schema 如何帮助（概念上在服务端代码中）？",
    "options": [
      "已声明的环境变量在服务端得到验证后以类型化方式访问，而不是松散读取 import.meta.env 字符串",
      "它把秘密暴露给浏览器",
      "它替代 astro.config 的 site",
      "它存储内容"
    ],
    "correctIndex": 0,
    "explanation": "类型化 env schema 在服务端启动时验证运行时配置。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "在 SSR 项目中仍把大多数页面保持静态有什么现实理由？",
    "options": [
      "静态页面不能使用组件",
      "性能与成本：静态页面从 CDN 提供，无需函数调用",
      "SSR 禁止集合",
      "适配器不喜欢静态路由"
    ],
    "correctIndex": 1,
    "explanation": "预渲染路由避免按请求计算。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "哪种组合让带地图嵌入和计数器按钮的页面实现零 JS？",
    "options": [
      "整页 client:only React",
      "每个组件都以 client:load 水合",
      "仅计数器递增用 server actions",
      "静态 .astro 页面加计数器作为 client:visible 的框架岛屿，地图用普通 iframe/嵌入标记"
    ],
    "correctIndex": 3,
    "explanation": "只有真正交互的部分才发送 JS，并按各自的时间表。",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration",
      "client-directives"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "<slot /> 回退模式不做什么（NOT）？",
    "options": [
      "它渲染回退内容",
      "它接受子元素",
      "它不会自己获取嵌套数据；它只渲染提供的或回退的标记",
      "它可被条件检查"
    ],
    "correctIndex": 2,
    "explanation": "Slots 是展示管线；数据逻辑留在组件的 frontmatter/props 中。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "给定 --- const user = { name: 'Ada' }; --- <p>{user.name}</p> 渲染：",
    "options": [
      "字面量 {user.name}",
      "段落内的 Ada",
      "报错：对象不能插值",
      "undefined，因为 frontmatter 仅服务端"
    ],
    "correctIndex": 1,
    "explanation": "表达式中的嵌套属性访问像普通 JS 一样工作。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "模板：{price.toFixed(2)}，price = 12.5 渲染：",
    "options": [
      "12.50",
      "12.5",
      "price.toFixed(2)",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "方法调用在 Astro 表达式中有效。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "items 为空时，{items.length === 0 ? <p>Empty</p> : <ul>{items.map(...)}</ul>} 渲染：",
    "options": [
      "一个空 ul",
      "两个分支都渲染",
      "<p>Empty</p>",
      "文本 false"
    ],
    "correctIndex": 2,
    "explanation": "三元表达式优雅地处理空状态渲染。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Frontmatter：const posts = await getCollection('blog', p => !p.data.draft); 这使用了：",
    "options": [
      "SQL WHERE 子句",
      "CSS 选择器",
      "Astro.props 筛选",
      "getCollection 的筛选谓词形式来排除草稿"
    ],
    "correctIndex": 3,
    "explanation": "getCollection 接受一个可选的条目筛选函数。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "条目数据：{ title: 'T', tags: ['a','b'] }。筛选 p.data.tags.includes('a') 会保留：",
    "options": [
      "tags 数组包含 'a' 的条目",
      "仅标题为 a 的条目",
      "无论如何都有 2 个标签的条目",
      "什么也不保留，数组不在 schema 中"
    ],
    "correctIndex": 0,
    "explanation": "来自 schema 的数组字段支持 includes 检查。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "data-fetching"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "getStaticPaths：return posts.map(post => ({ params: { slug: post.slug }, props: { post } }))。Slug 字段的可用性取决于：",
    "options": [
      "props.slug 自动创建",
      "你的条目暴露的稳定标识符，通常由你的 loader 从 entry.id 派生",
      "Astro 要求每个条目都有 .slug 属性",
      "Params 必须是数字"
    ],
    "correctIndex": 1,
    "explanation": "使用你的 loader/条目暴露的稳定标识符，通常是基于 id 派生的 slug。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "content-collections"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "在 getStaticPaths 的 props { post } 之后，页面代码：const { post } = Astro.props; <h1>{post.data.title}</h1>。",
    "options": [
      "总是显示 undefined",
      "每页都显示第一篇帖子",
      "抛出：SSG 不允许 props",
      "显示该生成页面自己的帖子标题"
    ],
    "correctIndex": 3,
    "explanation": "getStaticPaths 的 props 是每个生成页面的数据。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "astro-apis"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "SSR 中 Frontmatter：const url = new URL(Astro.request.url); const q = url.searchParams.get('q') ?? ''。对于 /search?q=astro，q 是：",
    "options": [
      "'/search'",
      "undefined，因为 searchParams 仅客户端",
      "'astro'",
      "完整请求体"
    ],
    "correctIndex": 2,
    "explanation": "在服务端解析 Astro.request.url 可得到查询值。",
    "docUrl": "https://docs.astro.build/en/reference/api-reference/",
    "topics": [
      "astro-apis",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Endpoint GET 处理器：return new Response('ok', { status: 201 }) 响应为：",
    "options": [
      "重定向到 /ok",
      "正文 ok 且状态 201",
      "HTML 页面",
      "状态被忽略，总是 200"
    ],
    "correctIndex": 1,
    "explanation": "Response 构造函数控制 endpoint 的状态与正文。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Endpoint 在 GET 内对旧路径 /old.ts 使用 Astro.redirect('/new')。请求 /old：",
    "options": [
      "收到重定向到 /new 的响应",
      "无状态内联渲染 new.astro",
      "404，因为 endpoint 不能重定向",
      "把 new.astro 作为 JSON 获取"
    ],
    "correctIndex": 0,
    "explanation": "重定向辅助函数在 endpoint 上下文同样有效。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "endpoints",
      "astro-apis"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Middleware：if (context.url.pathname.startsWith('/admin') && !context.locals.user) return context.redirect('/login'); 匿名访问 /admin：",
    "options": [
      "带警告渲染 admin",
      "返回 500",
      "在 admin 页面渲染前重定向到 /login",
      "从 public/ 提供服务"
    ],
    "correctIndex": 2,
    "explanation": "中间件守卫是标准 SSR 模式。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Middleware 返回 next() 后设置 res.headers 'X-Frame-Options: DENY'。结果：",
    "options": [
      "Header 仅出现在开发者工具 CSS 中",
      "Astro 会剥离自定义 header",
      "它改为设置 cookie",
      "经过中间件的响应都会获得该安全 header"
    ],
    "correctIndex": 3,
    "explanation": "后处理 next() 返回的响应就是设置 header 的模式。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Action：const logout = defineAction({ handler: async (_, ctx) => { ctx.cookies.delete('session', { path: '/' }); return { ok: true } } }); 调用它：",
    "options": [
      "在服务端删除 session cookie，并向调用方返回 ok",
      "清除浏览器 localStorage",
      "退出操作系统",
      "删除一个文件"
    ],
    "correctIndex": 0,
    "explanation": "处理器 context 暴露 cookies 以便服务端会话管理。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "astro-apis"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Astro 5 actions 后在页面 frontmatter 中的表单 action 结果处理：const result = await actions.preview({ id }); result.error 为 undefined 且 result.data 存在意味着：",
    "options": [
      "返回了 HTML",
      "action 成功并带回该数据",
      "表单必须重新提交",
      "稍后会抛出异常"
    ],
    "correctIndex": 1,
    "explanation": "Actions 向调用方返回带判别性的 { data, error } 结果。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "ClientRouter 页面 A 有 <div transition:persist>counter stays 3</div>；导航到没有该元素的 B。持久化状态：",
    "options": [
      "抛出水合错误",
      "永久阻止导航",
      "在每页永远重复",
      "不会带过去；在 B 上没有匹配的持久化元素，它就消失了"
    ],
    "correctIndex": 3,
    "explanation": "Persist 携带跨文档存在的元素；不存在的元素自然消失。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "两个页面各有一个 transition:name='title' 的标题。导航动画：",
    "options": [
      "两个标题叠放",
      "什么也不动，名称必须全站静态唯一",
      "旧标题作为共享元素变形为新标题",
      "只有图片支持名称"
    ],
    "correctIndex": 2,
    "explanation": "共享名称配对的是先后文档中的元素，而不是同时存在的元素。",
    "docUrl": "https://docs.astro.build/en/guides/view-transitions/",
    "topics": [
      "view-transitions"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Config locales 为 ['en','fr','de']，defaultLocale 为 'fr'，prefixDefaultLocale 为 true。德文 about URL 是：",
    "options": [
      "德文的 /about",
      "/de/about（法文是 /fr/about）",
      "/fr/de/about",
      "https://de.about.example"
    ],
    "correctIndex": 1,
    "explanation": "给默认 locale 加前缀使每种 locale 都有自己的前缀。",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "configuration"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "当 en 是默认 locale 且 prefixDefaultLocale 为 false 时，getRelativeLocaleUrl('en', '/about') 返回：",
    "options": [
      "'/about' 不带 locale 前缀，因为 en 是不加前缀的默认 locale",
      "总是 '/en/about'",
      "'en/about' 相对形式，不保证斜杠",
      "绝对 URL"
    ],
    "correctIndex": 0,
    "explanation": "prefixDefaultLocale 为 false 时，默认 locale 的 URL 省略前缀。",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "astro-apis"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "在组件中：从 /fr/team 使用 <a href={getRelativeLocaleUrl(Astro.currentLocale, 'contact')}>。链接目标是：",
    "options": [
      "总是英文 contact",
      "损坏的相对 'contact' 路径",
      "当前法文 locale 路由下的 contact 页面",
      "同一页面"
    ],
    "correctIndex": 2,
    "explanation": "该辅助函数在改变路径段的同时保持 locale。",
    "docUrl": "https://docs.astro.build/en/guides/internationalization/",
    "topics": [
      "i18n",
      "routing"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "图片导入：import hero from '../assets/hero.png'; <Image src={hero} alt='' widths={[400,800]} sizes='100vw' /> 生成：",
    "options": [
      "无论如何都是原尺寸的一张 PNG",
      "CSS 背景",
      "报错：widths 仅用于远程",
      "400 和 800 宽度的响应式变体，并带 100vw 的 sizes 提示"
    ],
    "correctIndex": 3,
    "explanation": "widths/sizes 驱动已处理图片的 srcset 生成。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "<Image src='/banner.jpg' /> 指向 public/banner.jpg：astro:assets 处理：",
    "options": [
      "不处理 public 文件；必须提供尺寸 / 按普通已提供资源路径对待",
      "像 src 导入一样优化并加哈希",
      "总是让构建失败",
      "自动转成 AVIF"
    ],
    "correctIndex": 0,
    "explanation": "Public 资源绕过 astro:assets 处理。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "project-structure"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "远程 Image src 'https://cdn.example.com/a.jpg' 没有尺寸也没有授权：",
    "options": [
      "总能以推断的尺寸工作",
      "在允许该模式并处理尺寸前，可能无法通过验证/优化",
      "自动下载到 src",
      "变成 public 文件"
    ],
    "correctIndex": 1,
    "explanation": "远程模式和显式尺寸是远程图片的安全契约。",
    "docUrl": "https://docs.astro.build/en/guides/images/",
    "topics": [
      "images-and-assets",
      "configuration"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Style：<style define:vars={{ color }}> h1 { color: var(--c) } </style> 在概念上：",
    "options": [
      "CSS 变量根本无法来自 frontmatter",
      "color 成为全局 window 变量",
      "它创建一个内容集合",
      "define:vars 用于脚本/样式暴露；样式作用域/变量用法必须遵循 Astro 的 define:vars 序列化规则"
    ],
    "correctIndex": 3,
    "explanation": "define:vars 把列出的 frontmatter 值序列化进内联 script/style 上下文。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "内联脚本：<script define:vars={{ apiUrl }}> fetch(apiUrl) </script>，apiUrl 来自 frontmatter。在浏览器中：",
    "options": [
      "apiUrl 是 undefined；define:vars 仅用于 CSS",
      "脚本在服务端执行",
      "apiUrl 作为 Astro 注入的 JS 变量可用",
      "Astro 把它替换成模块导入"
    ],
    "correctIndex": 2,
    "explanation": "define:vars 把可序列化值注入内联脚本。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components",
      "data-fetching"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "<script is:inline src='https://cdn.example.com/lib.js'></script> 会：",
    "options": [
      "被打包进页面 JS",
      "原样输出，不经 Astro 打包/处理",
      "在构建时执行",
      "获得 client:load 水合"
    ],
    "correctIndex": 1,
    "explanation": "is:inline 让脚本退出处理。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "许多 .astro 组件中重复出现相同的已处理 <script> 标签，结果是：",
    "options": [
      "Astro 去重/打包，而不是在输出页面中出现 N 份副本",
      "保证输出 N 份内联副本",
      "构建失败",
      "脚本仅在开发中"
    ],
    "correctIndex": 0,
    "explanation": "已处理脚本会被提取并高效共享。",
    "docUrl": "https://docs.astro.build/en/basics/astro-syntax/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Layout 导入 '../styles/global.css'，某页面使用了该 layout。不使用该 layout 的页面：",
    "options": [
      "无论如何全站包含它",
      "构建失败",
      "不会自动包含该全局样式表",
      "通过 public/ 得到 CSS"
    ],
    "correctIndex": 2,
    "explanation": "CSS 导入跟随导入组件的使用图。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "layouts"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "作用域样式在父组件中定义了子组件的 class .child-card，但标记位于子组件中。典型结果：",
    "options": [
      "父样式总是穿透类阴影的边界",
      "Astro 对跨组件选择器报错",
      "子标记继承所有父 CSS",
      "父作用域样式不会进入子组件内部；在子组件本身设置样式，或对源自父的插槽内容使用 :global"
    ],
    "correctIndex": 3,
    "explanation": "组件封装对应样式的文件边界。",
    "docUrl": "https://docs.astro.build/en/guides/styling/",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Frontmatter 可导入 TS 辅助函数：import { formatDate } from '../lib/date'; <time>{formatDate(d)}</time> 能工作是因为：",
    "options": [
      "Frontmatter 是带正常导入的 TS 模块作用域",
      "Astro 全局注入工具函数",
      "formatDate 必须是 client 指令",
      "辅助函数导入属于 public/"
    ],
    "correctIndex": 0,
    "explanation": "服务端 TS 工具在 frontmatter 中是一等公民。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "components"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Props 定类型：interface Props { variant?: 'primary' | 'secondary' } 且 <Btn variant='primary' />。无效的 variant 值：",
    "options": [
      "静默强制为 primary",
      "是 astro check / 编辑器捕获的类型错误",
      "在类型化项目中无抱怨地仍变成 CSS class",
      "仅在浏览器运行时抛出"
    ],
    "correctIndex": 1,
    "explanation": "字面量联合 prop 类型在静态阶段捕获无效值。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "astro.config：export default defineConfig({ site: 'https://example.com', base: '/docs' })。/about 的 sitemap loc 是：",
    "options": [
      "错误地忽略 base 的 https://example.com/about",
      "仅相对的 /docs/about（sitemap 需要绝对 URL）",
      "undefined",
      "https://example.com/docs/about（site + base 均已应用）"
    ],
    "correctIndex": 3,
    "explanation": "绝对 sitemap URL 由 site 源与 base 路径组合而成。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "trailingSlash: 'always'，build.format: 'directory'。路由 /about 输出：",
    "options": [
      "仅 dist/about.html",
      "仅在 /about（永不带斜杠）提供的 dist/about/index.html",
      "在 /about/ 提供的 dist/about/index.html",
      "public/about/index.html"
    ],
    "correctIndex": 2,
    "explanation": "目录格式加总是带斜杠会产生文件夹索引页。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": ".env 中 PUBLIC_API_URL=https://api.example.com，客户端岛屿代码读取 import.meta.env.PUBLIC_API_URL 得到：",
    "options": [
      "按设计总是 undefined",
      "嵌入客户端包中的值",
      "只有服务端能读取带前缀的变量",
      "运行时向 Astro 配置的 fetch"
    ],
    "correctIndex": 1,
    "explanation": "带前缀的环境变量在构建时为浏览器内联。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration",
      "data-fetching"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "无前缀的 SECRET_KEY 在岛屿客户端代码中通过 import.meta.env.SECRET_KEY 读取：",
    "options": [
      "浏览器包中为 undefined（不暴露）",
      "方便地拿到秘密值",
      "服务端错误页",
      "存进 cookie"
    ],
    "correctIndex": 0,
    "explanation": "无前缀变量只留在服务端。",
    "docUrl": "https://docs.astro.build/en/reference/configuration-reference/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "静态构建 base 为 '/blog'，且 <a href='/about'>。内部链接的最佳实践是：",
    "options": [
      "在任何设置下带斜杠的 URL 在 base 下总是损坏，硬编码完整域名",
      "Astro 自动重写所有 href",
      "使用相对/感知 base 的 URL（例如 import.meta.env.BASE_URL 或相对路径），使链接在 /blog 下可解析",
      "对链接用 client:load"
    ],
    "correctIndex": 2,
    "explanation": "感知 base 的 URL 构造避免子路径链接损坏。",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "部署：把静态 dist 上传到 Netlify 且没有适配器配置。仅 SSR 的 endpoint 文件能用吗？",
    "options": [
      "Endpoint 在任何地方都能工作",
      "Netlify 无需适配器自动把 POST 处理器识别为函数",
      "静态托管执行 TS endpoint",
      "在配置适配器/运行时前，它不能在那里提供动态响应；静态预渲染 endpoint 仍会物化为文件"
    ],
    "correctIndex": 3,
    "explanation": "运行时行为需要匹配的适配器/平台管线。",
    "docUrl": "https://docs.astro.build/en/basics/deploy-your-site/",
    "topics": [
      "deployment",
      "ssr-and-adapters"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "选择 node standalone 适配器并运行构建输出：你启动的是：",
    "options": [
      "生成的 Node 服务端入口点，按请求提供页面/endpoint",
      "仅静态文件，无进程",
      "生产环境的 Vite 开发服务器",
      "浏览器 SPA 外壳"
    ],
    "correctIndex": 0,
    "explanation": "Standalone Node 适配器发出可运行的服务端进程。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "deployment"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "某页面设置 export const prerender = true，而站点 output 为 'server'。该页面：",
    "options": [
      "无论如何按请求渲染",
      "在构建时预渲染，由适配器/托管静态提供",
      "被排除出路由",
      "需要 client:only"
    ],
    "correctIndex": 1,
    "explanation": "选择加入的预渲染是 server 输出项目中的混合机制。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Sessions：context.session?.get('user') 返回：",
    "options": [
      "localStorage 值",
      "总是 cookie 解析结果",
      "集合条目数据",
      "与 session cookie 关联的、每访问者服务端存储的会话数据"
    ],
    "correctIndex": 3,
    "explanation": "服务端会话以服务端存储补充 cookie。",
    "docUrl": "https://docs.astro.build/en/guides/server-rendering/",
    "topics": [
      "ssr-and-adapters",
      "astro-apis"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "内容条目渲染 headings：const { Content, headings } = await render(entry); headings 用于：",
    "options": [
      "自动设置 h 标签样式",
      "为每个标题创建路由",
      "从条目的标题构建目录",
      "替代 Markdown 解析"
    ],
    "correctIndex": 2,
    "explanation": "render 返回用于生成目录的 headings 元数据。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "MDX 内容包含从 .tsx 文件导出的 <InteractiveDemo client:load />。构建要求是：",
    "options": [
      "MDX 不能嵌入客户端组件",
      "必须安装/配置该组件渲染器的框架集成",
      "client 指令在 MDX 中被静默剥离",
      "把 demo 移到 public/"
    ],
    "correctIndex": 1,
    "explanation": "MDX 岛屿遵循与 .astro 岛屿相同的集成要求。",
    "docUrl": "https://docs.astro.build/en/guides/mdx/",
    "topics": [
      "markdown-and-mdx",
      "client-directives"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Markdown 页面 frontmatter 的 layout 指向 BlogLayout.astro；渲染后的 HTML 结构是：",
    "options": [
      "Markdown 输出位于 BlogLayout 的默认插槽内，周围是 layout 的框架",
      "除非设置 Astro.props.layout，否则忽略 layout",
      "Markdown 变成了 layout 文件",
      "仅 head 标签转移"
    ],
    "correctIndex": 0,
    "explanation": "layout frontmatter 把 Markdown 页面包裹进所选 layout。",
    "docUrl": "https://docs.astro.build/en/basics/layouts/",
    "topics": [
      "layouts",
      "markdown-and-mdx"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "动态详情：getEntry('blog', Astro.params.slug) 对 SSG 中未预生成的 slug 返回 undefined。处理方式：",
    "options": [
      "Astro 在所有情况下都自动以你的自定义页面对 undefined 条目返回 404",
      "render(undefined) 以空内容成功",
      "检查 undefined，并返回 404 响应 / Astro.redirect 或渲染未找到界面",
      "getEntry 抛出类型化错误，你必须在每种情况都捕获"
    ],
    "correctIndex": 2,
    "explanation": "防御性的 undefined 检查把缺失条目变成正确的 404 处理。",
    "docUrl": "https://docs.astro.build/en/guides/content-collections/",
    "topics": [
      "content-collections",
      "routing"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Frontmatter 未 await 的 fetch：const dataPromise = fetch(url); 模板直接使用 {dataPromise}。可能结果是：",
    "options": [
      "Astro 模板透明地自动 await",
      "浏览器在水合后解析",
      "自动缓存为静态 JSON",
      "Promise 对象被字符串化/无意义的输出——先 await 它"
    ],
    "correctIndex": 3,
    "explanation": "模板不会自动 await；在 frontmatter 顶层 await 该 promise。",
    "docUrl": "https://docs.astro.build/en/guides/data-fetching/",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "第二页共享从 src/components 导入的 Card 组件并传入不同标题。各自渲染：",
    "options": [
      "各自页面中带各自 props 的独立实例",
      "一个全局 Card 的标题处处改变",
      "第一次导入的标题对所有页面生效",
      "Props 在页面间运行时泄漏"
    ],
    "correctIndex": 0,
    "explanation": "组件是模板，每次使用时以本地 props 实例化。",
    "docUrl": "https://docs.astro.build/en/basics/astro-components/",
    "topics": [
      "components"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": ".astro 组件导入 React 岛屿并传入 Date 对象 prop。客户端收到：",
    "options": [
      "带方法的确切 Date 实例",
      "按序列化规则的序列化日期/字符串形式，不保证可用的 Date 方法集",
      "总是报错，日期被禁止",
      "每次点击在服务端执行 Date 方法"
    ],
    "correctIndex": 1,
    "explanation": "岛屿 props 必须可序列化；富对象会退化为可序列化表示。",
    "docUrl": "https://docs.astro.build/en/concepts/islands/",
    "topics": [
      "islands-and-hydration"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "岛屿密集的主视觉：<HeroDashboard client:load /> 加上折叠下方的 <Testimonials client:visible />。初始加载成本主导的是：",
    "options": [
      "两者同等推迟",
      "都不占，岛屿仅 SSR",
      "所有静态文本组件",
      "主视觉仪表板立即水合，推荐语推迟到可见时"
    ],
    "correctIndex": 3,
    "explanation": "每个岛屿的指令选择控制各自 JS 成本何时发生。",
    "docUrl": "https://docs.astro.build/en/reference/directives-reference/",
    "topics": [
      "client-directives",
      "islands-and-hydration"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "src/pages/api/search.ts 的 endpoint（prerender=false）与 server action 同时存在。搜索 UI 选择调用 action 还是 endpoint：",
    "options": [
      "Actions 无法从客户端 JS 调用",
      "Endpoints 无法验证输入",
      "两者都可以；actions 给类型化已验证结果，endpoint 给原始 HTTP 协议控制",
      "每次请求都必须一起使用两者"
    ],
    "correctIndex": 2,
    "explanation": "类型化 RPC 风格调用选 actions，通用 HTTP 选 endpoints。",
    "docUrl": "https://docs.astro.build/en/guides/actions/",
    "topics": [
      "server-actions",
      "endpoints"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "在 frontmatter 有类型错误的仓库上，CI 运行 astro check。期望的 CI 结果：",
    "options": [
      "默认构建成功且 check 警告仍会部署",
      "astro check 非零退出，CI 在部署前失败",
      "Vite 在运行时修复类型",
      "仅编辑器显示该错误"
    ],
    "correctIndex": 1,
    "explanation": "类型检查是你接入 CI 以捕获契约错误的关卡。",
    "docUrl": "https://docs.astro.build/en/basics/astro-with-typescript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "静态站点需要 /old-page 在不改变 URL 栏的情况下提供 /new-page 内容。机制是：",
    "options": [
      "重写（中间件/配置/托管规则）而非重定向",
      "client:only 的 iframe 嵌入",
      "transition:persist",
      "getStaticPaths props"
    ],
    "correctIndex": 0,
    "explanation": "重写透明地把一个 URL 映射到另一条路由的输出。",
    "docUrl": "https://docs.astro.build/en/basics/astro-pages/",
    "topics": [
      "routing",
      "ssr-and-adapters"
    ]
  }
];
