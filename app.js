const state = {
  view: "home",
  stack: [],
  activeGoal: 0,
  activeHealthGoal: 0,
  activeCard: 0,
  activeStatus: "read",
  manageMode: false,
};

const goals = [
  {
    title: "腾讯校园 AI 创意大赛",
    scene: "竞赛准备",
    desc: "围绕 AI + 校园生活，持续关注校园痛点、AI 产品趋势、竞品分析和 Demo 落地方案。",
    progress: 40,
    tags: ["竞赛准备", "校园生活", "AI 产品"],
    nodes: [
      ["校园痛点", "搜索迷失、信息过载、知识难沉淀"],
      ["竞品分析", "AI 搜索助手、ChatGPT 项目式使用、信息流推荐产品"],
      ["产品差异化", "目标胶囊、知识日志、目标信息健康报告"],
      ["Demo 落地", "微信小程序主 Demo + H5 横屏演示页"],
      ["路演素材", "痛点故事、核心流程、功能亮点"],
    ],
    cards: [
      {
        title: "ChatGPT search 对 AI 搜索产品形态的启发",
        summary: "AI 搜索正在从单次问答走向带来源的持续对话，适合作为觅知竞品分析素材。",
        source: "OpenAI 官方博客",
        action: "建议沉淀",
        category: "竞品分析",
      },
      {
        title: "校园场景中用户的信息过载与搜索迷失",
        summary: "大学生真正缺少的不是信息入口，而是围绕目标持续判断和整理信息的能力。",
        source: "校园用户访谈",
        action: "建议整理",
        category: "校园痛点",
      },
      {
        title: "项目路演中的 Demo 叙事结构",
        summary: "5 分钟演示应优先讲清问题、方案闭环、核心交互和可落地价值。",
        source: "竞赛经验文章",
        action: "建议沉淀",
        category: "路演素材",
      },
    ],
  },
  {
    title: "科研论文阅读与笔记系统研究",
    scene: "科研跟踪",
    desc: "围绕 RAG、论文阅读、方法设计和长文本处理，整理可复用科研笔记。",
    progress: 25,
    tags: ["科研跟踪", "论文阅读", "知识管理"],
    nodes: [
      ["前沿动态", "RAG、Agent、长上下文模型进展"],
      ["技术路线", "检索增强、知识库、结构化笔记"],
      ["方法设计", "文献综述、实验方案、评估指标"],
      ["论文案例", "经典论文和最新论文样例"],
    ],
    cards: [
      {
        title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
        summary: "RAG 通过检索和生成增强知识密集型任务，适合科研论文主题的示例阅读。",
        source: "论文数据库",
        action: "建议沉淀",
        category: "技术路线",
      },
      {
        title: "如何构建可复用的论文阅读笔记",
        summary: "论文笔记应包含问题、方法、实验、结论和可迁移启发。",
        source: "学习方法文章",
        action: "待整理",
        category: "方法设计",
      },
    ],
  },
];

const logs = [
  {
    title: "觅知需要区别于通用 AI 搜索助手",
    category: "产品差异化",
    source: "竞品分析",
    note: "通用 AI 搜索主要解决单次问答和摘要问题，觅知强调校园目标追踪、信息处理状态和知识沉淀。",
  },
  {
    title: "RAG 适合作为科研阅读目标的核心技术节点",
    category: "技术路线",
    source: "论文数据库",
    note: "RAG 可作为科研论文阅读系统的技术主线，用来解释检索、总结和知识库之间的关系。",
  },
];

const talk = {
  home: [
    "从目标出发，而不是从搜索框出发",
    "任务台聚合用户正在推进的长期目标。觅知让学生先说明自己要推进什么，再围绕目标获取高价值信息。",
  ],
  create: [
    "AI 帮用户把目标拆成可管理的信息空间",
    "用户输入目标名称、目标描述和校园场景后，系统生成目标胶囊、知识框架和第一批今日必读信息。",
  ],
  capsule: [
    "目标胶囊把信息组织成长期任务",
    "每个目标都包含进度、步骤、知识框架和今日必读，让用户围绕目标推进，而不是散乱浏览。",
  ],
  card: [
    "信息卡不只给摘要，还给处理入口",
    "卡片展示来源、摘要、可复用笔记和保存入口，帮助用户把看过的信息沉淀到知识日志。",
  ],
  logs: [
    "知识日志把临时阅读变成成长资产",
    "用户沉淀的信息会按分类、来源和笔记保存，后续可以复用于课程报告、竞赛路演和科研整理。",
  ],
  diet: [
    "目标信息健康报告帮助用户复盘信息摄入",
    "饮食页统计目标覆盖、知识节点偏科、信息健康状态和来源结构，提醒用户补齐薄弱信息。",
  ],
  status: [
    "信息健康状态可查看、可整理",
    "已阅读、已沉淀、待整理都能进入清单，用户可以看到具体内容并进行删除或继续处理。",
  ],
  profile: [
    "我的页面沉淀用户的目标历史",
    "个人页用于查看目标胶囊、知识日志和产品信息，是长期使用后的沉淀入口。",
  ],
};

const screen = document.querySelector("#phoneScreen");
const navTitle = document.querySelector("#navTitle");
const talkTitle = document.querySelector("#talkTitle");
const talkBody = document.querySelector("#talkBody");
const backBtn = document.querySelector("#backBtn");

function allCards() {
  return goals.flatMap((goal, goalIndex) =>
    goal.cards.map((card, cardIndex) => ({ ...card, goal: goal.title, goalIndex, cardIndex })),
  );
}

function setTalk(key) {
  const [title, body] = talk[key] || talk.home;
  talkTitle.textContent = title;
  talkBody.textContent = body;
}

function setView(view, push = true) {
  if (push && state.view !== view) state.stack.push(state.view);
  state.view = view;
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === view);
  });
  render();
}

function goBack() {
  const previous = state.stack.pop();
  if (previous) {
    state.view = previous;
    render();
  }
}

function navTo(view) {
  setView(view, true);
}

function render() {
  const map = {
    home: renderHome,
    create: renderCreate,
    capsule: renderCapsule,
    card: renderCard,
    logs: renderLogs,
    diet: renderDiet,
    status: renderStatus,
    profile: renderProfile,
  };
  const titleMap = {
    home: "觅知 MiZhi",
    create: "新建目标胶囊",
    capsule: "目标胶囊",
    card: "信息卡详情",
    logs: "知识日志",
    diet: "目标信息健康报告",
    status: "信息健康状态",
    profile: "我的",
  };
  navTitle.textContent = titleMap[state.view] || "觅知 MiZhi";
  setTalk(state.view);
  screen.innerHTML = map[state.view]();
  bindScreenEvents();
}

function renderHome() {
  const latest = goals[0]?.cards?.[0];
  return `
    <section class="hero">
      <h2>今天想推进哪个目标？</h2>
      <p>觅知会围绕你的学习、竞赛、求职和科研目标，筛选信息并沉淀为知识日志。</p>
      <button class="primary-btn" data-action="create">新建目标胶囊</button>
    </section>
    <section class="card">
      <div class="section-head">
        <h3>我的目标胶囊</h3>
        <button class="small-btn" data-action="toggle-manage">${state.manageMode ? "完成" : "管理"}</button>
      </div>
      ${
        goals.length === 0
          ? `<div class="capsule-card"><h4>还没有创建胶囊</h4><p class="muted">先新建一个目标胶囊，后面就会出现在这里。</p></div>`
          : ""
      }
      ${goals
        .map(
          (goal, index) => `
          <article class="capsule-card ${index === state.activeGoal ? "active" : ""}" data-action="open-goal" data-index="${index}">
            <div class="capsule-head">
              <h4>${goal.title}</h4>
              ${state.manageMode ? `<button class="inline-delete" data-action="delete-goal" data-index="${index}" type="button">删除</button>` : ""}
            </div>
            <p class="muted">${goal.desc}</p>
            <div class="tag-row">${goal.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
          </article>`,
        )
        .join("")}
    </section>
    <section class="card">
      <h3>今日必读</h3>
      ${
        latest
          ? `<article class="info-card active" data-action="open-card" data-goal="0" data-card="0">
        <h4>${latest.title}</h4>
        <p class="muted">${latest.summary}</p>
        <div class="row-between"><span>${latest.action}</span><span>${latest.category}</span></div>
      </article>`
          : `<div class="info-card"><h4>暂无今日必读</h4><p class="muted">创建一个目标胶囊后，这里会显示推荐信息卡。</p></div>`
      }
    </section>
  `;
}

function renderCreate() {
  return `
    <section class="hero">
      <h2>新建目标胶囊</h2>
      <p>先告诉觅知你正在推进什么目标，它会生成知识框架并推荐高价值信息。</p>
    </section>
    <section class="card">
      <h3>目标信息</h3>
      <div class="form-row">
        <label class="field-label" for="goalTitle">目标名称</label>
        <input id="goalTitle" class="input-like" value="腾讯校园 AI 创意大赛" placeholder="例如：腾讯校园 AI 创意大赛" />
        <label class="field-label" for="goalDesc">目标描述</label>
        <textarea id="goalDesc" class="input-like textarea-like" placeholder="描述你想推进的目标">方向是 AI + 校园生活，需要持续关注校园痛点、AI 产品趋势、竞品分析和 Demo 落地方案。</textarea>
        <label class="field-label" for="goalScene">使用场景</label>
        <input id="goalScene" class="input-like" value="竞赛准备" placeholder="例如：竞赛准备 / 科研跟踪 / 求职准备" />
        <button class="ghost-btn" data-action="generate-goal">生成目标胶囊</button>
      </div>
    </section>
    <section class="card">
      <h3>AI 预生成结果</h3>
      <div class="framework-row"><div class="index-dot">01</div><div><strong>校园痛点</strong><p class="muted">搜索迷失、信息过载、知识难沉淀</p></div></div>
      <div class="framework-row"><div class="index-dot">02</div><div><strong>竞品分析</strong><p class="muted">AI 搜索助手、项目式使用、信息流推荐</p></div></div>
    </section>
  `;
}

function renderCapsule() {
  const goal = goals[state.activeGoal];
  if (!goal) {
    return `
      <section class="hero">
        <h2>还没有目标胶囊</h2>
        <p>先回到任务台，新建一个目标胶囊。</p>
        <button class="primary-btn" data-action="create">新建目标胶囊</button>
      </section>
    `;
  }
  return `
    <section class="hero">
      <div class="tag">${goal.scene}</div>
      <h2>${goal.title}</h2>
      <p>${goal.desc}</p>
      <div class="tag-row">${goal.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
    </section>
    <section class="card">
      <h3>目标进度</h3>
      <div class="progress-line"><div class="fill" style="width:${goal.progress}%"></div></div>
      <div class="progress-meta"><span>已完成 2 / 5 个步骤</span><strong>${goal.progress}%</strong></div>
    </section>
    <section class="card">
      <h3>AI 生成的知识框架</h3>
      ${goal.nodes
        .map(
          (node, index) => `
          <div class="framework-row">
            <div class="index-dot">${String(index + 1).padStart(2, "0")}</div>
            <div><strong>${node[0]}</strong><p class="muted">${node[1]}</p></div>
          </div>`,
        )
        .join("")}
    </section>
    <section class="card">
      <h3>今日必读</h3>
      ${goal.cards
        .map(
          (card, index) => `
          <article class="info-card" data-action="open-card" data-goal="${state.activeGoal}" data-card="${index}">
            <h4>${card.title}</h4>
            <p class="muted">${card.summary}</p>
            <div class="row-between"><span>${card.action}</span><span>${card.category}</span></div>
          </article>`,
        )
        .join("")}
    </section>
  `;
}

function renderCard() {
  const goal = goals[state.activeGoal];
  if (!goal || !goal.cards[state.activeCard]) return renderHome();
  const card = goal.cards[state.activeCard];
  return `
    <section class="hero">
      <div class="tag">今日必读</div>
      <h2>${card.title}</h2>
      <p>${card.summary}</p>
    </section>
    <section class="card">
      <h3>文章信息</h3>
      <div class="source-card">
        <strong>${card.source}</strong>
        <p class="muted">围绕“${goal.title}”筛选出的高相关信息，可作为 ${card.category} 节点素材。</p>
      </div>
    </section>
    <section class="card">
      <h3>AI 生成的可复用笔记</h3>
      <div class="note-box">这条信息可以帮助说明觅知为什么不是通用 AI 搜索助手，而是围绕长期目标进行信息筛选、处理和沉淀的校园产品。</div>
    </section>
    <button class="ghost-btn" data-action="save-log">保存到知识日志</button>
  `;
}

function renderLogs() {
  return `
    <section class="hero">
      <h2>知识日志</h2>
      <p>记录已沉淀的信息卡、来源和笔记，避免重复搜索和信息遗忘。</p>
    </section>
    <section class="card">
      <div class="process-grid">
        <div class="status-card"><div class="status-num">${logs.length}</div><div class="status-name">条知识日志</div></div>
        <div class="status-card"><div class="status-num">5</div><div class="status-name">知识节点</div></div>
        <div class="status-card"><div class="status-num">2</div><div class="status-name">目标胶囊</div></div>
      </div>
    </section>
    <section class="card">
      <h3>日志列表</h3>
      ${logs
        .map(
          (log) => `
          <article class="log-card">
            <div class="tag">${log.category}</div>
            <h4>${log.title}</h4>
            <p class="muted">来源：${log.source}</p>
            <div class="note-box">${log.note}</div>
          </article>`,
        )
        .join("")}
    </section>
  `;
}

function renderDiet() {
  const active = goals[state.activeHealthGoal] || goals[0];
  if (!active) {
    return `
      <section class="hero">
        <h2>目标信息健康报告</h2>
        <p>创建目标胶囊后，这里会展示目标覆盖、知识节点、信息健康状态和来源结构。</p>
      </section>
    `;
  }
  return `
    <section class="hero">
      <h2>目标信息健康报告</h2>
      <p>从目标覆盖、知识节点、处理状态和来源渠道，判断信息摄入是否服务于长期目标。</p>
    </section>
    <section class="card">
      <h3>目标覆盖是否均衡</h3>
      <div class="row-between"><span>腾讯校园 AI 创意大赛</span><strong>60%</strong></div>
      <div class="bar"><div class="fill" style="width:60%"></div></div>
      <div class="row-between"><span>科研论文阅读与笔记系统研究</span><strong>40%</strong></div>
      <div class="bar"><div class="fill" style="width:40%"></div></div>
    </section>
    <section class="card">
      <div class="section-head">
        <h3>知识节点是否偏科</h3>
        <button class="small-btn" data-action="switch-health-goal">更换</button>
      </div>
      <p class="muted">当前分析目标：${active.title}</p>
      ${active.nodes
        .map(
          (node, index) => `
          <article class="node-card ${index > 1 ? "warn" : ""}">
            <div><h4>${node[0]}</h4><p class="muted">${index === 0 ? "2" : index === 1 ? "1" : "0"} 条相关信息</p></div>
            <span class="pill">${index > 1 ? "信息不足" : "适中"}</span>
          </article>`,
        )
        .join("")}
    </section>
    <section class="card">
      <h3>信息健康状态</h3>
      <div class="process-grid">
        <article class="status-card" data-action="open-status" data-status="read"><div class="status-num">${allCards().length}</div><div class="status-name">已阅读</div></article>
        <article class="status-card" data-action="open-status" data-status="settled"><div class="status-num">${logs.length}</div><div class="status-name">已沉淀</div></article>
        <article class="status-card" data-action="open-status" data-status="organize"><div class="status-num">3</div><div class="status-name">待整理</div></article>
      </div>
    </section>
    <section class="card">
      <h3>信息来源结构</h3>
      <article class="source-card"><div class="row-between"><span>官方博客 / 文档</span><strong>40%</strong></div><div class="bar"><div class="fill" style="width:40%"></div></div></article>
      <article class="source-card"><div class="row-between"><span>论文数据库</span><strong>30%</strong></div><div class="bar"><div class="fill" style="width:30%"></div></div></article>
      <article class="source-card"><div class="row-between"><span>校园调研 / 案例文章</span><strong>30%</strong></div><div class="bar"><div class="fill" style="width:30%"></div></div></article>
    </section>
    <section class="card">
      <h3>信息健康评分</h3>
      <div class="score-card"><div class="score-num">82</div><div><strong>信息处理较健康</strong><p class="muted">目标覆盖较均衡，但竞赛目标下竞品分析和应用案例仍需补充。</p></div></div>
    </section>
    <section class="card">
      <h3>本周信息偏食提醒</h3>
      <div class="warning">“竞赛目标”的 Demo 落地资料较多，但竞品分析和真实校园案例不足，建议补充 2 条应用案例。</div>
    </section>
  `;
}

function renderStatus() {
  const titleMap = {
    read: "已阅读",
    settled: "已沉淀",
    organize: "待整理",
  };
  const items =
    state.activeStatus === "settled"
      ? logs.map((log) => ({ title: log.title, summary: log.note, category: log.category, source: log.source }))
      : allCards().map((card) => ({
          title: card.title,
          summary: card.summary,
          category: card.category,
          source: card.source,
          goal: card.goal,
        }));
  return `
    <section class="hero">
      <div class="tag">信息处理状态</div>
      <h2>${titleMap[state.activeStatus]}</h2>
      <p>这里展示具体信息清单，方便用户知道哪些内容已经阅读、哪些已经沉淀、哪些还需要整理。</p>
    </section>
    <section class="card">
      <h3>${titleMap[state.activeStatus]}清单</h3>
      ${items
        .slice(0, state.activeStatus === "organize" ? 3 : 5)
        .map(
          (item) => `
          <article class="detail-item">
            <div class="detail-top"><span class="tag">${item.category}</span><span class="delete-chip">删除</span></div>
            <h4>${item.title}</h4>
            <p class="muted">${item.summary}</p>
            <div class="item-meta muted">来源：${item.source}${item.goal ? ` · 目标：${item.goal}` : ""}</div>
          </article>`,
        )
        .join("")}
    </section>
  `;
}

function renderProfile() {
  return `
    <section class="hero">
      <h2>我的</h2>
      <p>查看目标胶囊、知识日志和产品信息。长期使用后，这里会成为个人信息成长档案。</p>
    </section>
    <section class="card">
      <h3>我的目标胶囊</h3>
      ${goals.map((goal) => `<article class="capsule-card"><h4>${goal.title}</h4><p class="muted">${goal.scene}</p></article>`).join("")}
    </section>
    <section class="card">
      <h3>关于觅知</h3>
      <p class="muted">目标胶囊 · 知识日志 · 信息健康报告 · 来源结构分析</p>
    </section>
  `;
}

function bindScreenEvents() {
  screen.querySelectorAll("[data-action]").forEach((el) => {
    el.addEventListener("click", (event) => {
      const action = el.dataset.action;
      if (action === "create") navTo("create");
      if (action === "generate-goal") {
        createGoalFromForm();
        navTo("capsule");
      }
      if (action === "toggle-manage") {
        state.manageMode = !state.manageMode;
        render();
      }
      if (action === "delete-goal") {
        event.stopPropagation();
        deleteGoal(Number(el.dataset.index));
      }
      if (action === "open-goal") {
        if (state.manageMode) return;
        state.activeGoal = Number(el.dataset.index);
        navTo("capsule");
      }
      if (action === "open-card") {
        state.activeGoal = Number(el.dataset.goal);
        state.activeCard = Number(el.dataset.card);
        navTo("card");
      }
      if (action === "save-log") navTo("logs");
      if (action === "switch-health-goal") {
        state.activeHealthGoal = (state.activeHealthGoal + 1) % goals.length;
        render();
      }
      if (action === "open-status") {
        state.activeStatus = el.dataset.status;
        navTo("status");
      }
    });
  });
}

function createGoalFromForm() {
  const title = document.querySelector("#goalTitle")?.value.trim() || "未命名目标胶囊";
  const desc =
    document.querySelector("#goalDesc")?.value.trim() ||
    "围绕这个目标持续筛选信息、生成知识框架并沉淀知识日志。";
  const scene = document.querySelector("#goalScene")?.value.trim() || "目标追踪";
  const newGoal = {
    title,
    scene,
    desc,
    progress: 0,
    tags: [scene, "AI 生成", "目标追踪"],
    nodes: [
      ["核心问题", "明确目标要解决的主要问题"],
      ["资料收集", "补充官方文档、案例文章和研究报告"],
      ["行动计划", "把信息转化为下一步任务"],
      ["复盘沉淀", "整理为知识日志和可复用素材"],
    ],
    cards: [
      {
        title: `${title}：目标拆解与资料收集建议`,
        summary: "觅知已根据你的目标生成第一条今日必读信息，用于启动资料收集和知识框架搭建。",
        source: "觅知 AI 生成",
        action: "建议沉淀",
        category: "目标启动",
      },
      {
        title: `${title}：下一步行动清单`,
        summary: "建议先补充 2 条高相关资料，再把关键结论整理进知识日志。",
        source: "觅知 AI 生成",
        action: "待整理",
        category: "行动计划",
      },
    ],
  };
  goals.unshift(newGoal);
  state.activeGoal = 0;
  state.activeHealthGoal = 0;
  state.manageMode = false;
}

function deleteGoal(index) {
  if (!Number.isInteger(index) || index < 0 || index >= goals.length) return;
  goals.splice(index, 1);
  if (state.activeGoal >= goals.length) state.activeGoal = Math.max(0, goals.length - 1);
  if (state.activeHealthGoal >= goals.length) state.activeHealthGoal = Math.max(0, goals.length - 1);
  render();
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const view = tab.dataset.view;
    if (view === "diet") setView("diet", true);
    else if (view === "profile") setView("profile", true);
    else setView("home", true);
  });
});

backBtn.addEventListener("click", goBack);
render();
