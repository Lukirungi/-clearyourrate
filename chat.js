/* ═══════════════════════════════════════════════════
   ClearYourRate.ai — Chat App JS
   chat.js · v1.0
   ═══════════════════════════════════════════════════ */

'use strict';

/* ── DATA ────────────────────────────────────────── */
const NICHE_LABELS = {
  insurance: '🚗 Car insurance',
  cards:     '💳 Credit cards',
  loans:     '💰 Personal loans',
  mortgage:  '🏠 Mortgage rates',
};

const STARTER_MSGS = {
  insurance: "I want to compare my car insurance. I'm currently paying $220/month with State Farm in Texas.",
  cards:     "I want to find a better credit card. I spend mostly on dining and travel.",
  loans:     "I'm looking for a personal loan of $15,000 for home improvements. My credit score is around 720.",
  mortgage:  "I'm looking to refinance my mortgage. Currently at 7.2% on a $380,000 balance in California.",
};

const INTRO_RESPONSES = {
  insurance: "Got it — let me scan 47 insurers for your profile.\n\nA couple of quick questions first:\n\n• **What state are you in?**\n• **What's your driving record like?** (Clean, 1 minor violation, etc.)\n• **What car do you drive?**\n\nOr just tell me what you're paying and I'll show you what's out there.",
  cards:     "Perfect — finding the best credit cards for your spending profile.\n\nTo match you to the right card:\n\n• **What do you spend the most on?** (dining, travel, groceries, gas)\n• **Approximate credit score?** (rough range is fine)\n• **Do you prefer cash back, points, or miles?**",
  loans:     "Great — I can find your best personal loan rate right now using a **soft check only** — no credit score impact.\n\n• **How much do you need?**\n• **What's it for?** (home improvement, debt consolidation, other)\n• **Approximate credit score?**",
  mortgage:  "I'll compare 15+ mortgage lenders for you right now.\n\n• **Are you purchasing or refinancing?**\n• **Approximate loan amount?**\n• **Which state is the property in?**\n• **Estimated credit score?**",
};

const THINKING_MSGS = [
  "Perfect, I have everything I need. Let me scan all providers for your exact profile now…",
  "Got it. Running your comparison across 47 providers — takes about 10 seconds.",
  "On it. Checking rates now and matching them against your profile…",
];

const RESULT_DATA = {
  insurance: {
    saving: '$1,296', sub: 'per year · same coverage',
    providers: [
      { logo: 'GEICO', name: 'GEICO',       detail: 'Full coverage · AM Best A++',        price: '$112',  per: '/month',    save: 'Save $816/yr',  best: true  },
      { logo: 'PROG',  name: 'Progressive', detail: 'Snapshot® discount available',       price: '$134',  per: '/month',    save: 'Save $552/yr',  best: false },
      { logo: 'TRVL',  name: 'Travelers',   detail: 'Full coverage · Safe driver bonus',  price: '$141',  per: '/month',    save: 'Save $468/yr',  best: false },
    ]
  },
  cards: {
    saving: '$750', sub: 'welcome bonus value',
    providers: [
      { logo: 'CHASE', name: 'Chase Sapphire Preferred', detail: '3× dining · 60K points',       price: '60K',   per: 'pts bonus', save: '$750 value',  best: true  },
      { logo: 'AMEX',  name: 'Amex Blue Cash Preferred', detail: '3% groceries · No annual fee', price: '$350',  per: 'avg/yr',   save: 'Cash back',   best: false },
      { logo: 'C1',    name: 'Capital One Venture X',    detail: '2× miles · Airport lounges',   price: '75K',   per: 'pts bonus', save: '$750+ value', best: false },
    ]
  },
  loans: {
    saving: '9.2%', sub: 'APR — best rate found',
    providers: [
      { logo: 'SOFI', name: 'SoFi',       detail: 'No origination fee · Fast funding', price: '9.2%',  per: 'APR from', save: 'Save $1,200', best: true  },
      { logo: 'LSTR', name: 'LightStream', detail: 'No fees · Rate beat guarantee',    price: '9.8%',  per: 'APR from', save: 'Soft check',  best: false },
      { logo: 'UPST', name: 'Upstart',    detail: 'AI-powered · Fair credit ok',       price: '10.4%', per: 'APR from', save: 'Fast decision', best: false },
    ]
  },
  mortgage: {
    saving: '$180', sub: 'per month vs current rate',
    providers: [
      { logo: 'RKTM',  name: 'Rocket Mortgage', detail: '30yr fixed · Digital close',       price: '6.38%', per: '30yr APR',  save: 'Save $180/mo', best: true  },
      { logo: 'BTTR',  name: 'Better.com',       detail: 'No lender fees · Commission-free', price: '6.50%', per: '30yr APR',  save: '$0 fees',      best: false },
      { logo: 'LTREE', name: 'LendingTree',      detail: '20+ lenders compete for you',      price: '6.30%', per: 'best rate', save: 'Multiple bids', best: false },
    ]
  },
};

/* ── STATE ───────────────────────────────────────── */
let currentNiche   = 'insurance';
let chatActive     = false;
let isTyping       = false;
let messageCount   = 0;
let history        = [];  // conversation history for API

/* ── DOM HELPERS ─────────────────────────────────── */
const $ = id => document.getElementById(id);

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 160) + 'px';
}

function toggleSend() {
  const btn = $('app-send-btn');
  const inp = $('chat-input');
  if (btn && inp) btn.disabled = !inp.value.trim();
}

function scrollBottom() {
  const wrap = $('messages-wrap');
  if (wrap) setTimeout(() => wrap.scrollTo({ top: wrap.scrollHeight, behavior: 'smooth' }), 50);
}

/* ── NICHE SELECTION ─────────────────────────────── */
function setNiche(btn) {
  currentNiche = btn.dataset.niche;
  document.querySelectorAll('.niche-btn').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-pressed', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-pressed', 'true');
  $('topbar-niche').textContent = NICHE_LABELS[currentNiche];
  syncChips(currentNiche);
}

function selectChip(btn, niche) {
  currentNiche = niche;
  document.querySelectorAll('.chat-input-chips .chip').forEach(c => {
    c.classList.remove('green-active');
    c.classList.add('chip');
    c.setAttribute('aria-pressed', 'false');
  });
  btn.classList.add('green-active');
  btn.setAttribute('aria-pressed', 'true');
  // also sync sidebar
  document.querySelectorAll('.niche-btn').forEach(b => {
    const active = b.dataset.niche === niche;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  $('topbar-niche').textContent = NICHE_LABELS[niche];
}

function syncChips(niche) {
  document.querySelectorAll('.chat-input-chips .chip').forEach(c => {
    const isActive = c.dataset.chip === niche;
    c.classList.toggle('green-active', isActive);
    c.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
}

/* ── CHAT ACTIVATION ─────────────────────────────── */
function activateChat() {
  if (chatActive) return;
  chatActive = true;
  $('welcome-state').style.display = 'none';
  $('messages-list').style.display = 'block';
}

/* ── STARTERS ────────────────────────────────────── */
function useStarter(niche) {
  currentNiche = niche;
  // sync sidebar & chips
  document.querySelectorAll('.niche-btn').forEach(b => {
    const active = b.dataset.niche === niche;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  syncChips(niche);
  $('topbar-niche').textContent = NICHE_LABELS[niche];
  const inp = $('chat-input');
  inp.value = STARTER_MSGS[niche];
  autoResize(inp);
  toggleSend();
  inp.focus();
}

/* ── ADD MESSAGE ─────────────────────────────────── */
function addMessage(role, content, isCard) {
  const list = $('messages-list');
  const div  = document.createElement('div');
  div.className = `message ${role}`;

  if (role === 'ai') {
    div.innerHTML = `
      <div class="ai-avatar" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
          <circle cx="6.5" cy="7" r="2.2" fill="#22c55e"/>
          <circle cx="11.5" cy="7" r="2.2" fill="#22c55e"/>
          <path d="M4 11.5 Q9 15.5 14 11.5" stroke="#22c55e" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        </svg>
      </div>
      <div>${isCard ? content : `<div class="bubble ai">${formatText(content)}</div>`}</div>`;
  } else {
    div.innerHTML = `<div class="bubble user">${formatText(content)}</div>`;
  }

  list.appendChild(div);
  scrollBottom();
}

function formatText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n•/g, '<br>•')
    .replace(/\n/g, '<br>')
    .replace(/^/, '<p>').replace(/$/, '</p>');
}

/* ── TYPING INDICATOR ────────────────────────────── */
function showTyping() {
  const list = $('messages-list');
  const div  = document.createElement('div');
  div.className = 'message ai';
  div.id = 'typing-msg';
  div.innerHTML = `
    <div class="ai-avatar" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
        <circle cx="6.5" cy="7" r="2.2" fill="#22c55e"/>
        <circle cx="11.5" cy="7" r="2.2" fill="#22c55e"/>
        <path d="M4 11.5 Q9 15.5 14 11.5" stroke="#22c55e" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      </svg>
    </div>
    <div class="typing-indicator" role="status" aria-label="AI is typing">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  list.appendChild(div);
  scrollBottom();
}

function removeTyping() {
  const t = $('typing-msg');
  if (t) t.remove();
}

/* ── RESULT CARD HTML ────────────────────────────── */
function buildResultCard(niche) {
  const d = RESULT_DATA[niche];
  const rows = d.providers.map(p => `
    <div class="rc-provider ${p.best ? 'best' : ''}">
      <div class="rc-logo">${p.logo}</div>
      <div>
        <div class="rc-name">${p.name}</div>
        <div class="rc-detail">${p.detail}</div>
      </div>
      <div class="rc-price">
        <div class="rc-price-val">${p.price}</div>
        <div class="rc-price-per">${p.per}</div>
        <div class="rc-price-save">${p.save}</div>
      </div>
    </div>
  `).join('');

  return `
    <div class="result-card">
      <div class="rc-top">
        <div>
          <div class="rc-saving-label">Your potential saving</div>
          <div class="rc-saving-num">${d.saving}</div>
          <div class="rc-saving-sub">${d.sub}</div>
        </div>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="15" stroke="#22c55e" stroke-width="1.5" opacity=".3"/>
          <path d="M10 17l4 4 8-8" stroke="#22c55e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      ${rows}
      <button class="rc-cta" onclick="window.location.href='index.html#results'">See all quotes & get coverage →</button>
    </div>`;
}

/* ── SEND MESSAGE ────────────────────────────────── */
async function sendMessage() {
  const inp  = $('chat-input');
  const text = inp.value.trim();
  if (!text || isTyping) return;

  activateChat();

  // Clear input
  inp.value = '';
  inp.style.height = 'auto';
  $('app-send-btn').disabled = true;

  // Add user bubble
  addMessage('user', text);
  history.push({ role: 'user', content: text });
  messageCount++;

  // Show typing
  isTyping = true;
  showTyping();

  // Simulate API call (replace with real fetch below)
  const delay = 1100 + Math.random() * 500;
  await sleep(delay);
  removeTyping();

  // Get response
  const reply = await getResponse(text, messageCount);
  addMessage('ai', reply.text, reply.isCard);
  history.push({ role: 'assistant', content: reply.text });

  // Show results after follow-up
  if (messageCount === 2) {
    await sleep(700);
    showTyping();
    await sleep(1400);
    removeTyping();
    addMessage('ai', buildResultCard(currentNiche), true);
  }

  isTyping = false;
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ── GET RESPONSE ────────────────────────────────── */
async function getResponse(text, count) {
  /* ── PRODUCTION: Replace this block with a real API call ──────────────────
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`, // from your auth system
      },
      body: JSON.stringify({ message: text, niche: currentNiche, history }),
    });
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    return { text: data.reply, isCard: false };
  } catch (err) {
    return { text: 'Sorry, something went wrong. Please try again.', isCard: false };
  }
  ── END PRODUCTION BLOCK ──────────────────────────────────────────────── */

  // DEMO fallback
  if (count === 1) return { text: INTRO_RESPONSES[currentNiche], isCard: false };
  return { text: THINKING_MSGS[Math.floor(Math.random() * THINKING_MSGS.length)], isCard: false };
}

/* ── SIDEBAR ─────────────────────────────────────── */
function toggleSidebar() {
  const sb = $('sidebar');
  const ov = $('sidebar-overlay');
  const open = sb.classList.contains('open');
  sb.classList.toggle('open', !open);
  ov.classList.toggle('active', !open);
}

/* ── NEW CHAT ────────────────────────────────────── */
function newChat() {
  chatActive   = false;
  messageCount = 0;
  history      = [];

  $('messages-list').innerHTML = '';
  $('messages-list').style.display = 'none';
  $('welcome-state').style.display = 'flex';
  $('chat-input').value = '';
  $('chat-input').style.height = 'auto';
  $('app-send-btn').disabled = true;

  document.querySelectorAll('.history-item').forEach(i => i.classList.remove('active'));
}

/* ── LOAD CHAT FROM HISTORY ──────────────────────── */
function loadChat(btn) {
  document.querySelectorAll('.history-item').forEach(i => i.classList.remove('active'));
  btn.classList.add('active');
  // In production: fetch chat by ID and render it
}

/* ── MISC ────────────────────────────────────────── */
function openSettings()  { alert('Account settings — connect your auth/billing here.'); }
function openUpgrade()   { alert('Upgrade modal — connect Stripe here.'); }
function showModelPicker() { alert('Model picker: switch between Claude Sonnet, Opus, etc.'); }

function shareChat() {
  if (navigator.share) {
    navigator.share({ title: 'My rate comparison', url: window.location.href });
  } else {
    navigator.clipboard.writeText(window.location.href).then(() => alert('Link copied!'));
  }
}

/* ── RESPONSIVE ──────────────────────────────────── */
function checkMobile() {
  const mobile = window.innerWidth <= 768;
  const mBtn   = $('mobile-sb-btn');
  if (mBtn) mBtn.style.display = mobile ? 'flex' : 'none';
}

checkMobile();
window.addEventListener('resize', checkMobile);

/* ── AUTH CHECK (on load) ────────────────────────── */
// In production, check if user is logged in here.
// If not, redirect to index.html
// e.g.:
// const session = await supabase.auth.getSession();
// if (!session.data.session) window.location.href = 'index.html';
