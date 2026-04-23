/* ═══════════════════════════════════════════════════
   ClearYourRate.ai — Landing Page JS
   landing.js · v1.0
   ═══════════════════════════════════════════════════ */

'use strict';

/* ── DATA ────────────────────────────────────────── */
const RESULTS_DATA = {
  insurance: {
    saving: '$1,296',
    sub: 'per year · same coverage',
    detail: 'Compared 47 insurers<br>Best: GEICO at $112/mo<br>vs your current $220/mo',
    label: 'Best car insurance quotes for you',
    items: [
      { logo: 'GEICO', name: 'GEICO',       detail: 'Full coverage · AM Best A++',         tags: ['Lowest price', 'Instant quote'], price: '$112',  period: '/month',    save: 'Save $816/yr',  best: true  },
      { logo: 'PROG',  name: 'Progressive', detail: 'Full coverage · Snapshot® discount',  tags: ['Usage-based'],                  price: '$134',  period: '/month',    save: 'Save $552/yr',  best: false },
      { logo: 'TRVL',  name: 'Travelers',   detail: 'Full coverage · AM Best A++',         tags: ['Safe driver'],                  price: '$141',  period: '/month',    save: 'Save $468/yr',  best: false },
    ]
  },
  cards: {
    saving: '$750',
    sub: 'welcome bonus value',
    detail: 'Checked 30+ card issuers<br>Top: Chase Sapphire<br>60,000 bonus points',
    label: 'Best credit cards for you',
    items: [
      { logo: 'CHASE', name: 'Chase Sapphire Preferred', detail: '3× dining · 60K bonus points',   tags: ['Best travel', 'No foreign fees'], price: '60K',   period: 'pts bonus', save: '$750 value',   best: true  },
      { logo: 'AMEX',  name: 'Amex Blue Cash',           detail: '3% groceries · No annual fee',   tags: ['Best cash back'],                 price: '$350',  period: 'avg/yr',   save: '3% groceries', best: false },
      { logo: 'C1',    name: 'Capital One Venture X',    detail: '2× miles · Lounge access',        tags: ['Best all-around'],                price: '75K',   period: 'pts bonus', save: '$750+ value',  best: false },
    ]
  },
  loans: {
    saving: '9.2%',
    sub: 'APR — best rate found',
    detail: 'Checked 12 lenders<br>Soft pull only<br>SoFi beats avg by 14.8%',
    label: 'Best personal loan rates for you',
    items: [
      { logo: 'SOFI', name: 'SoFi Personal Loan', detail: 'No origination fee · Same-day funding', tags: ['Lowest APR', 'No fees'],    price: '9.2%',  period: 'APR from', save: 'Save $1,200',  best: true  },
      { logo: 'CRED', name: 'LightStream',         detail: 'No fees · Rate beat program',          tags: ['Multiple offers'],          price: '9.8%',  period: 'APR from', save: 'Soft check',   best: false },
      { logo: 'UPST', name: 'Upstart',             detail: 'AI approval · Fast decision',          tags: ['Fair credit ok'],           price: '10.4%', period: 'APR from', save: 'Fast funding', best: false },
    ]
  },
  mortgage: {
    saving: '$180',
    sub: 'per month vs market average',
    detail: 'Compared 15+ lenders<br>Best: Rocket Mortgage<br>6.38% APR 30yr fixed',
    label: 'Best mortgage rates for you',
    items: [
      { logo: 'RKTM',  name: 'Rocket Mortgage', detail: '30yr fixed · Digital close',            tags: ['#1 US lender', 'Fast close'], price: '6.38%', period: '30yr APR', save: 'Save $180/mo',   best: true  },
      { logo: 'BTTR',  name: 'Better.com',       detail: 'No lender fees · Commission-free',      tags: ['No fees'],                    price: '6.50%', period: '30yr APR', save: '$0 fees',        best: false },
      { logo: 'LTREE', name: 'LendingTree',      detail: '20+ lenders compete',                   tags: ['Most options'],               price: '6.30%', period: 'best rate', save: 'Multiple bids',  best: false },
    ]
  }
};

const COMPARE_DATA = {
  everquote: {
    them: 'EverQuote',
    bad:  ['Endless forms — 15+ fields before you see anything', 'Sells your data — spam calls for weeks', 'Insurance only — no credit cards, loans, mortgage', 'No AI — same experience as 2010', 'Generic results — not personalised to you', '★ 1.6/5 on Trustpilot'],
    good: ['60-second AI conversation — no forms, just talk', 'Zero spam — we never sell your data, ever', 'All-in-one — insurance + cards + loans + mortgage', 'AI-native — understands your full financial picture', 'Cross-category savings — find every leak, fix it all', '★ 4.9/5 on Trustpilot — customers love us']
  },
  nerdwallet: {
    them: 'NerdWallet',
    bad:  ['SEO content walls — you came for a quote, got a blog post', 'Biased rankings — advertisers pay to be featured', 'Login required before seeing any results', 'Overwhelms with articles before giving a quote', 'No conversational AI — static forms only', 'Revenue depends on keeping you confused'],
    good: ['Direct to results — no content marketing tricks', 'Completely neutral — we earn only when you save', 'No signup required — results in 60 seconds', '3 questions, real results, nothing hidden', 'AI conversation — feels like talking to a friend', 'Transparent — our revenue page explains everything']
  },
  lendingtree: {
    them: 'LendingTree',
    bad:  ['Sells your lead to 20 lenders simultaneously', 'Phone floods — up to 30 calls within 24 hours', '★ 1.2/5 on Trustpilot — users hate the experience', 'Optimised for lender revenue, not your savings', 'Forces you to create an account for any result', 'Hidden fees in recommended products'],
    good: ['One trusted recommendation — not a lead auction', 'No calls — ever. Not one. Guaranteed.', '★ 4.9/5 on Trustpilot — users love us', 'Optimised for your saving, not provider revenue', 'No account needed — just 3 questions', 'All costs shown upfront — no surprises']
  },
  creditkarma: {
    them: 'Credit Karma',
    bad:  ['AI locked behind login — new users get nothing', 'Owned by Intuit — biased toward Intuit products', 'No insurance comparison at all', 'Recommendation engine rewards advertisers', 'Requires syncing all bank accounts', 'Heavy app — complex dashboard, not quick results'],
    good: ['AI works immediately — no login, no account', 'Completely independent — no parent company bias', 'Insurance + cards + loans + mortgage in one place', 'Results ranked purely by your saving', 'No bank sync needed — just 3 questions', 'Instant — 60 seconds from question to result']
  }
};

const TESTIMONIALS = [
  { initials: 'JM', color: '#1a6b46', name: 'Jake M.',   loc: 'Texas · Honda Civic',          stars: 5, quote: '"I spent 3 minutes on ClearYourRate. Found out I was overpaying $91 a month. Switched right then."',              amount: '$1,092', desc: 'saved in year one<br>same coverage' },
  { initials: 'SR', color: '#7c3aed', name: 'Sofia R.',  loc: 'California · Tesla Model 3',    stars: 5, quote: '"No spam calls. Zero. I was shocked. Every other comparison site called me 20 times within an hour."',         amount: '$744',   desc: 'saved year one<br>Travelers → GEICO' },
  { initials: 'DK', color: '#b45309', name: 'Dev K.',    loc: 'New York · Toyota Camry',       stars: 5, quote: '"Three questions. Sixty seconds. The AI just got it. Saved $1,300 without a single phone call from anyone."',  amount: '$1,320', desc: 'saved year one<br>State Farm → Progressive' },
  { initials: 'AL', color: '#0369a1', name: 'Ava L.',    loc: 'Florida · Nissan Altima',       stars: 5, quote: '"Compared insurance AND credit cards in the same chat. Got Chase Sapphire with 60,000 points. Game changer."', amount: '$750',   desc: 'welcome bonus value<br>Chase Sapphire Preferred' },
];

const FAQS = [
  { q: 'Is ClearYourRate really free?',               a: 'Yes — completely free, forever. We earn a small commission from providers when you switch. That commission comes from the provider, not from you. Your rate is never inflated because you used us.' },
  { q: 'Will I get spam calls after comparing?',      a: 'Never. We do not sell your phone number or personal data to insurers or any third party. This is our core promise. Every other comparison site sells your lead to multiple providers simultaneously — we don\'t. Zero calls, guaranteed.' },
  { q: 'How accurate are the results?',               a: 'Results are real quotes pulled live from 47 providers based on your specific profile. They\'re accurate to within a few dollars of what you\'d get applying directly. Final price may vary slightly based on a full application.' },
  { q: 'Do I need to create an account?',             a: 'No account needed to compare and see results. You can create a free account after to save your results, get renewal alerts, and track your savings over time — but it\'s completely optional.' },
  { q: 'Does checking my rate affect my credit score?', a: 'No. Comparing insurance and credit cards has zero impact on your credit score. For personal loans, we use a soft credit check only — not visible to lenders and has no effect on your score.' },
  { q: 'How does ClearYourRate make money?',          a: 'We get a small cut if you book through our website — that\'s it. We never sell your data, never inflate your rate, and never get paid to push one provider over another.' },
  { q: 'What information do I need to compare?',      a: 'Just 3 questions. For insurance: your state, current premium, and driving record. For credit cards: your spending habits and approximate credit score. For loans: the amount and purpose. No SSN or bank details required.' },
];

/* ── STATE ───────────────────────────────────────── */
let currentCategory = 'insurance';

/* ── PLACEHOLDER TYPEWRITER ─────────────────────── */
const PLACEHOLDERS = [
  'Clear your car insurance rate…',
  'Find a better credit card…',
  'Compare personal loan rates…',
  'What is my mortgage rate saving?',
  'Am I overpaying for insurance?',
];

let ph_i = 0, ph_pos = 0, ph_fwd = true, ph_timer = null;

function runPlaceholder() {
  const el = document.getElementById('main-input');
  if (!el || (document.activeElement === el && el.value)) return;
  const text = PLACEHOLDERS[ph_i];

  if (ph_fwd) {
    el.placeholder = text.slice(0, ++ph_pos);
    if (ph_pos > text.length) { ph_fwd = false; ph_timer = setTimeout(runPlaceholder, 1600); return; }
    ph_timer = setTimeout(runPlaceholder, 36);
  } else {
    el.placeholder = text.slice(0, --ph_pos);
    if (ph_pos === 0) { ph_fwd = true; ph_i = (ph_i + 1) % PLACEHOLDERS.length; ph_timer = setTimeout(runPlaceholder, 280); return; }
    ph_timer = setTimeout(runPlaceholder, 16);
  }
}

runPlaceholder();

const mainInput = document.getElementById('main-input');
mainInput.addEventListener('focus', () => { clearTimeout(ph_timer); mainInput.placeholder = 'Ask ClearYourRate anything…'; });
mainInput.addEventListener('blur',  () => { if (!mainInput.value) { ph_pos = 0; ph_fwd = true; runPlaceholder(); } });

/* ── INPUT HELPERS ───────────────────────────────── */
function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 160) + 'px';
}

function toggleSend() {
  const btn = document.getElementById('send-btn');
  if (btn) btn.disabled = !mainInput.value.trim();
}

/* ── CHIP SELECTION ──────────────────────────────── */
function selectChip(el, category) {
  document.querySelectorAll('.chat-chips .chip').forEach(c => {
    c.classList.remove('active');
    c.setAttribute('aria-pressed', 'false');
  });
  el.classList.add('active');
  el.setAttribute('aria-pressed', 'true');
  currentCategory = category;
}

/* ── SUBMIT (show results) ───────────────────────── */
function handleSubmit() {
  const val = mainInput.value.trim();
  if (!val) return;
  showResults(currentCategory);
}

function showResults(category) {
  const d = RESULTS_DATA[category];
  document.getElementById('saving-num').textContent    = d.saving;
  document.getElementById('saving-sub').textContent    = d.sub;
  document.getElementById('saving-detail').innerHTML   = d.detail;
  document.getElementById('results-label').textContent = d.label;

  document.getElementById('results-grid').innerHTML = d.items.map(item => `
    <div class="provider-row ${item.best ? 'best' : ''}">
      <div class="provider-logo">${item.logo}</div>
      <div>
        <div class="provider-name">${item.name}</div>
        <div class="provider-detail">${item.detail}</div>
        <div class="tags">
          ${item.tags.map((t, i) => `<span class="tag ${i === 0 ? 'tag-green' : 'tag-gray'}">${t}</span>`).join('')}
          ${item.best ? '<span class="tag tag-green">✦ Best</span>' : ''}
        </div>
      </div>
      <div class="provider-price">
        <div class="price-val">${item.price}</div>
        <div class="price-per">${item.period}</div>
        <div class="price-save">${item.save}</div>
        <button class="btn btn-dark" style="margin-top:6px;font-size:12px;padding:6px 12px" onclick="openModal('quote')">Get quote →</button>
      </div>
    </div>
  `).join('');

  const section = document.getElementById('results-section');
  section.style.display = 'block';
  setTimeout(() => section.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
}

/* ── COMPARISON SECTION ──────────────────────────── */
function renderCompare(key) {
  const d = COMPARE_DATA[key];
  document.getElementById('compare-grid').innerHTML = `
    <div class="compare-card them">
      <div class="compare-head">⚠️ ${d.them}</div>
      ${d.bad.map(t => `<div class="compare-row"><span class="compare-icon" style="color:#ef4444">✕</span><span>${t}</span></div>`).join('')}
    </div>
    <div class="compare-card us">
      <div class="compare-head" style="color:#22c55e">✓ ClearYourRate.ai</div>
      ${d.good.map(t => `<div class="compare-row"><span class="compare-icon" style="color:#22c55e">✓</span><span>${t}</span></div>`).join('')}
    </div>
  `;
}

function switchCompare(el, key) {
  document.querySelectorAll('.compare-tab').forEach(t => {
    t.classList.remove('active');
    t.setAttribute('aria-selected', 'false');
  });
  el.classList.add('active');
  el.setAttribute('aria-selected', 'true');
  renderCompare(key);
}

renderCompare('everquote');

/* ── TESTIMONIALS ────────────────────────────────── */
function renderTestimonials() {
  document.getElementById('testimonials-grid').innerHTML = TESTIMONIALS.map(t => `
    <div class="card testimonial">
      <div class="t-top">
        <div class="t-avatar" style="background:${t.color}">${t.initials}</div>
        <div>
          <div class="t-name">${t.name}</div>
          <div class="t-loc">${t.loc}</div>
        </div>
      </div>
      <div class="t-stars">${'★'.repeat(t.stars)}</div>
      <div class="t-quote">${t.quote}</div>
      <div class="t-saving">
        <div class="t-amount">${t.amount}</div>
        <div class="t-desc">${t.desc}</div>
      </div>
    </div>
  `).join('');
}

renderTestimonials();

/* ── FAQ ─────────────────────────────────────────── */
function renderFAQ() {
  const container = document.getElementById('faq-list');
  container.innerHTML = FAQS.map((item, i) => `
    <div class="faq-item">
      <button class="faq-question" aria-expanded="false" aria-controls="faq-a-${i}" onclick="toggleFAQ(this)">
        ${item.q}
        <span class="faq-icon" aria-hidden="true">+</span>
      </button>
      <div class="faq-answer" id="faq-a-${i}" role="region">${item.a}</div>
    </div>
  `).join('') + '<div style="border-bottom:none"></div>';
}

function toggleFAQ(btn) {
  const answer  = btn.nextElementSibling;
  const icon    = btn.querySelector('.faq-icon');
  const isOpen  = answer.classList.contains('open');

  document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-icon').forEach(i => i.classList.remove('open'));
  document.querySelectorAll('.faq-question').forEach(b => b.setAttribute('aria-expanded', 'false'));

  if (!isOpen) {
    answer.classList.add('open');
    icon.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
}

renderFAQ();

/* ── LIVE COUNTER ────────────────────────────────── */
let liveCount = 3241;
setInterval(() => {
  liveCount += Math.floor(Math.random() * 3) + 1;
  const el = document.getElementById('live-count');
  if (el) el.textContent = liveCount.toLocaleString();
}, 4000);

/* ── MODAL ───────────────────────────────────────── */
function openModal(type) {
  const overlay  = document.getElementById('auth-overlay');
  const title    = document.getElementById('modal-title');
  const sub      = document.getElementById('modal-sub');

  if (type === 'alerts') {
    title.textContent = 'Get rate alerts';
    sub.textContent   = 'Enter your email and we\'ll alert you when your rate drops — before your renewal, not after.';
  } else if (type === 'quote') {
    title.textContent = 'Get your full quote';
    sub.textContent   = 'Sign in to proceed to your best quote. No spam calls — ever.';
  } else {
    title.textContent = 'Save your results';
    sub.textContent   = 'Sign in to save comparisons, get renewal alerts and track your savings over time.';
  }

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('auth-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

// Close on backdrop click
document.getElementById('auth-overlay').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Nav / alert buttons
document.getElementById('nav-alerts-btn').addEventListener('click',  () => openModal('alerts'));
document.getElementById('nav-signin-btn').addEventListener('click',  () => openModal('signin'));
document.getElementById('alert-pill-btn').addEventListener('click',  () => openModal('alerts'));

/* ── AUTH ACTIONS ────────────────────────────────── */
function signInWith(provider) {
  // ── Replace with your Supabase / Auth provider call ──
  // e.g. supabase.auth.signInWithOAuth({ provider: 'google' })
  console.log(`Sign in with ${provider}`);
  // After successful auth → redirect to chat
  // window.location.href = 'chat.html';
}

function signInWithEmail() {
  const email = document.getElementById('email-input').value.trim();
  if (!email || !email.includes('@')) {
    document.getElementById('email-input').style.borderColor = '#ef4444';
    return;
  }
  // ── Replace with your email auth flow ──
  console.log(`Sign in with email: ${email}`);
  // After auth → redirect to chat
  // window.location.href = 'chat.html';
}
