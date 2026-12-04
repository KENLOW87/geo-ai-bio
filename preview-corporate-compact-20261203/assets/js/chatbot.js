/* ============================================================
   GEO AI SOLUTION — "Geo" automated assistant (mascot chatbot)
   Self-contained widget injected on every page.
   ============================================================ */
(function () {
  const WA = 'https://wa.me/60169008566';
  const PHONE = 'tel:0169008566';

  /* ---------- Conversation flows ---------- */
  const FLOWS = {
    start: {
      reply:
        "Hi there! I'm <b>Geo</b> 🤖 — your automated assistant at GEO AI SOLUTION. " +
        "How can I help you automate and grow your business today?",
      chips: [
        { label: '🚀 Our Packages', to: 'packages' },
        { label: '🎓 Online Class', to: 'class' },
        { label: '💰 Pricing', to: 'pricing' },
        { label: '💬 Talk to a human', to: 'human' },
      ],
    },
    packages: {
      reply:
        "Here's what we offer to make your business smarter & more organized:<br><br>" +
        "🧩 <b>Eagle View CRM</b> — manage customers, leads & sales in one place<br>" +
        "⚡ <b>AI Vibe Coding</b> — build your own systems, apps and websites with AI<br>" +
        "🤖 <b>AI Agent Automation</b> — agents that design, edit video, market and code<br>" +
        "📊 <b>ERP System</b> — <i>coming soon</i><br>" +
        "🎓 <b>AI Fundamentals</b> — 3-hour online class from RM99<br><br>" +
        "<a href='packages.html'>See full details →</a>",
      chips: [
        { label: 'Eagle View CRM', to: 'crm' },
        { label: 'AI Vibe Coding', to: 'web' },
        { label: 'AI Agent Automation', to: 'vibe' },
        { label: '↩ Back', to: 'start' },
      ],
    },
    crm: {
      reply:
        "🧩 <b>Eagle View CRM</b><br>Manage all your customers, leads and sales in one smart dashboard. " +
        "Automate follow-ups so you never miss an opportunity again.<br><br><a href='packages.html#eagle-view'>Learn more →</a>",
      chips: [
        { label: '💬 Get a demo', to: 'human' },
        { label: '↩ Packages', to: 'packages' },
      ],
    },
    web: {
      reply:
        "⚡ <b>AI Vibe Coding</b><br>Build your own systems, apps and websites with AI — great for " +
        "improving your business SOP or boosting engagement.<br><br><a href=\'packages.html#vibe-coding\'>Learn more →</a>",
      chips: [
        { label: '💬 Request a quote', to: 'human' },
        { label: '↩ Packages', to: 'packages' },
      ],
    },
    vibe: {
      reply:
        "🤖 <b>AI Agent Automation</b><br>AI agents that design posters, edit video, run digital " +
        "marketing, write code, analyse and research.<br><br><a href=\'packages.html#ai-agent-automation\'>Learn more →</a>",
      chips: [
        { label: '💬 Let\'s build', to: 'human' },
        { label: '↩ Packages', to: 'packages' },
      ],
    },
    class: {
      reply:
        "🎓 <b>Online Class</b><br>Learn how to use AI in your business — no technical background needed. " +
        "Practical, step-by-step sessions led by our Lead AI Engineer, <b>Akiem</b>.<br><br>" +
        "<a href='online-class.html'>View the class →</a>",
      chips: [
        { label: '📝 Join the class', to: 'human' },
        { label: '↩ Back', to: 'start' },
      ],
    },
    pricing: {
      reply:
        "💰 Great question! Every package is tailored to your business needs, so pricing depends on scope. " +
        "The fastest way to get an accurate quote is a quick chat with our trainer — it's free &amp; no obligation.",
      chips: [
        { label: '💬 Chat on WhatsApp', url: WA },
        { label: '🚀 See packages', to: 'packages' },
      ],
    },
    human: {
      reply:
        "Of course! 🙌 Our Lead AI Engineer <b>Akiem</b> would love to help you personally.<br><br>" +
        "📞 <b>016 900 8566</b>",
      chips: [
        { label: '💬 WhatsApp us', url: WA },
        { label: '📞 Call now', url: PHONE },
        { label: '↩ Back', to: 'start' },
      ],
    },
    fallback: {
      reply:
        "I couldn't find an answer to that 🤖 — but our team can definitely help! " +
        "You can pick an option below or chat directly with us.",
      chips: [
        { label: '🚀 Our Packages', to: 'packages' },
        { label: '💬 Talk to a human', to: 'human' },
      ],
    },
  };

  /* ---------- Keyword matching for free text ---------- */
  function matchIntent(text) {
    const t = text.toLowerCase();
    if (/\b(human|contact|call|whatsapp|wa|hubung(?:i)?|persons?|hakim)\b/.test(t) || /\b(?:talk|speak|chat)\s+(?:to|with)\s+(?:someone|somebody|anyone|anybody|an?\s+agent|the\s+team)\b/.test(t)) return 'human';
    if (/\b(prices?|pricing|costs?|quotes?|harga|bayar|rm)\b/.test(t)) return 'pricing';
    if (/\b(crm|customers?|leads?|sales?|jual(?:an)?)\b/.test(t)) return 'crm';
    if (/\b(websites?|web|apps?|aplikasi)\b/.test(t)) return 'web';
    if (/\b(vibe|coding|codes?|build(?:ing)?|develop(?:er|ers|ing|ment)?)\b/.test(t)) return 'vibe';
    if (/\b(erp|inventory|stocks?)\b/.test(t)) return 'packages';
    if (/\b(agentic|agents?|automat(?:e|ed|es|ing|ion|ions|ic)|bots?)\b/.test(t)) return 'packages';
    if (/\b(classes|class|courses?|learn(?:ing)?|train(?:ing|er|ers)?|belajar|kelas|kursus)\b/.test(t)) return 'class';
    if (/\b(packages?|services?|solutions?|pakej|khidmat)\b/.test(t)) return 'packages';
    if (/\b(hi|hello|hey|hai|salam|assalam(?:ualaikum)?)\b/.test(t)) return 'start';
    return 'fallback';
  }

  /* ---------- Build DOM ---------- */
  const mascotSrc = 'assets/img/mascot.png';

  const root = document.createElement('div');
  root.id = 'geoBot';
  root.innerHTML = `
    <!-- Launcher -->
    <button class="gb-launcher" id="gbLauncher" aria-label="Open Geo automated assistant">
      <span class="gb-aura"></span>
      <span class="gb-pixel gb-pixel--1"></span>
      <span class="gb-pixel gb-pixel--2"></span>
      <span class="gb-pixel gb-pixel--3"></span>
      <img src="${mascotSrc}" class="gb-mascot" alt="Geo automated assistant" />
      <span class="gb-notify">1</span>
    </button>
    <div class="gb-greet" id="gbGreet">
      <button class="gb-greet__x" id="gbGreetX" aria-label="Dismiss">×</button>
      Hi! I'm <b>Geo</b> 👋 Need help with AI for your business?
    </div>

    <!-- Chat panel -->
    <div class="gb-panel" id="gbPanel" role="dialog" aria-label="Geo automated assistant chat">
      <div class="gb-head">
        <div class="gb-head__ava"><img src="${mascotSrc}" alt="" /></div>
        <div class="gb-head__meta">
          <strong>Geo <span>Automated Assistant</span></strong>
          <small><i class="gb-dot"></i> Automated replies</small>
        </div>
        <button class="gb-head__x" id="gbClose" aria-label="Close">×</button>
      </div>
      <div class="gb-body" id="gbBody"></div>
      <div class="gb-chips" id="gbChips"></div>
      <form class="gb-input" id="gbForm">
        <input id="gbText" type="text" placeholder="Type your message…" autocomplete="off" />
        <button type="submit" aria-label="Send">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>
        </button>
      </form>
    </div>
  `;
  document.body.appendChild(root);

  const launcher = root.querySelector('#gbLauncher');
  const greet = root.querySelector('#gbGreet');
  const greetX = root.querySelector('#gbGreetX');
  const panel = root.querySelector('#gbPanel');
  const closeBtn = root.querySelector('#gbClose');
  const body = root.querySelector('#gbBody');
  const chipsEl = root.querySelector('#gbChips');
  const form = root.querySelector('#gbForm');
  const input = root.querySelector('#gbText');
  const notify = root.querySelector('.gb-notify');

  let started = false;

  /* ---------- Rendering ---------- */
  function scrollDown() { body.scrollTop = body.scrollHeight; }

  function addMsg(html, who) {
    const row = document.createElement('div');
    row.className = 'gb-msg gb-msg--' + who;
    if (who === 'bot') {
      row.innerHTML = `<span class="gb-msg__ava"><img src="${mascotSrc}" alt=""></span><div class="gb-bubble">${html}</div>`;
    } else {
      row.innerHTML = `<div class="gb-bubble">${html}</div>`;
    }
    body.appendChild(row);
    scrollDown();
  }

  function showTyping() {
    const row = document.createElement('div');
    row.className = 'gb-msg gb-msg--bot gb-typing';
    row.innerHTML = `<span class="gb-msg__ava"><img src="${mascotSrc}" alt=""></span>
      <div class="gb-bubble"><span class="gb-type"><i></i><i></i><i></i></span></div>`;
    body.appendChild(row);
    scrollDown();
    return row;
  }

  function renderChips(chips) {
    chipsEl.innerHTML = '';
    (chips || []).forEach((c) => {
      const b = document.createElement('button');
      b.className = 'gb-chip';
      b.innerHTML = c.label;
      if (c.url) {
        b.addEventListener('click', () => {
          window.open(c.url, '_blank', 'noopener');
          if (c.url === WA && window.geoAnalyticsWhatsApp) window.geoAnalyticsWhatsApp();
        });
      } else {
        b.addEventListener('click', () => goTo(c.to, c.label));
      }
      chipsEl.appendChild(b);
    });
  }

  function botSay(intent) {
    const flow = FLOWS[intent] || FLOWS.fallback;
    chipsEl.innerHTML = '';
    const typing = showTyping();
    setTimeout(() => {
      typing.remove();
      addMsg(flow.reply, 'bot');
      renderChips(flow.chips);
    }, 650);
  }

  function goTo(intent, label) {
    if (label) addMsg(label.replace(/^[^\w]+\s*/, ''), 'user');
    botSay(intent);
  }

  /* ---------- Open / close ---------- */
  function openChat() {
    panel.classList.add('open');
    launcher.classList.add('hidden');
    greet.classList.remove('show');
    notify.style.display = 'none';
    if (!started) {
      started = true;
      botSay('start');
    }
    setTimeout(() => input.focus(), 300);
  }
  function closeChat() {
    panel.classList.remove('open');
    launcher.classList.remove('hidden');
  }

  launcher.addEventListener('click', openChat);
  closeBtn.addEventListener('click', closeChat);
  greet.addEventListener('click', openChat);
  greetX.addEventListener('click', (e) => { e.stopPropagation(); greet.classList.remove('show'); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    addMsg(val.replace(/</g, '&lt;'), 'user');
    input.value = '';
    botSay(matchIntent(val));
  });

  /* ---------- Idle attention: show greeting bubble after a moment ---------- */
  setTimeout(() => {
    if (!panel.classList.contains('open')) {
      greet.classList.add('show');
      // auto-hide so the bubble never sits on top of page content
      setTimeout(() => greet.classList.remove('show'), 7000);
    }
  }, 2600);

  /* Periodic cute "hop" */
  setInterval(() => {
    if (!launcher.classList.contains('hidden')) {
      launcher.classList.add('gb-hop');
      setTimeout(() => launcher.classList.remove('gb-hop'), 900);
    }
  }, 9000);
})();
