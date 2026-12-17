// ============================================================================
// ADI PERFORMANCE — SHARED PLATFORM SHELL
// Handles Navigation, Multilingual Switcher (EN/FR/AR), Auth Modal,
// Live Token State (localStorage), and Floating Live Support Chat Drawer.
// ============================================================================
(function () {
  const DEFAULT_TOKENS = window.ADI_DATA ? window.ADI_DATA.account.user.tokens : 46;

  window.ADI_STATE = {
    getTokens() {
      const saved = localStorage.getItem('adi_tokens');
      return saved !== null ? parseInt(saved, 10) : DEFAULT_TOKENS;
    },
    setTokens(n) {
      localStorage.setItem('adi_tokens', String(Math.max(0, n)));
      document.querySelectorAll('.js-token-balance').forEach(el => {
        el.textContent = String(Math.max(0, n));
      });
    },
    getUser() {
      const raw = localStorage.getItem('adi_logged_in_user');
      if (raw) return JSON.parse(raw);
      return null;
    },
    loginUser(userObj) {
      localStorage.setItem('adi_logged_in_user', JSON.stringify(userObj));
      syncAuthUI();
    },
    logoutUser() {
      localStorage.removeItem('adi_logged_in_user');
      syncAuthUI();
    },
    getLocale() {
      return localStorage.getItem('adi_locale') || 'en';
    },
    setLocale(lang) {
      localStorage.setItem('adi_locale', lang);
      applyLocale(lang);
    }
  };

  function applyLocale(lang) {
    const dict = (window.ADI_DATA && window.ADI_DATA.i18n && window.ADI_DATA.i18n[lang]) || null;
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('.js-lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    if (dict) {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
      });
    }
  }

  function syncAuthUI() {
    const user = window.ADI_STATE.getUser();
    const tokens = window.ADI_STATE.getTokens();
    document.querySelectorAll('.js-token-balance').forEach(el => {
      el.textContent = String(tokens);
    });
    document.querySelectorAll('.js-auth-btn').forEach(btn => {
      if (user) {
        btn.style.display = 'none';
      } else {
        btn.style.display = 'inline-flex';
        btn.innerHTML = `Sign In`;
        btn.setAttribute('href', '#auth');
        btn.onclick = (e) => {
          e.preventDefault();
          openAuthModal('login');
        };
      }
    });
    document.querySelectorAll('.js-auth-cta').forEach(btn => {
      let wrap = btn.closest('.adi-acc-wrap');
      if (user) {
        if (!wrap) {
          wrap = document.createElement('div');
          wrap.className = 'adi-acc-wrap';
          btn.parentNode.insertBefore(wrap, btn);
          wrap.appendChild(btn);
        }
        btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> ${user.firstName} (${tokens}T) &#9662;`;
        btn.setAttribute('href', 'account.html');
        btn.onclick = null;

        let dd = wrap.querySelector('.adi-acc-dropdown');
        if (!dd) {
          dd = document.createElement('div');
          dd.className = 'adi-acc-dropdown';
          wrap.appendChild(dd);
        }
        dd.innerHTML = `
          <div class="adi-acc-head">
            <div style="font-weight:700;color:#fff;font-size:0.86rem;">${user.firstName} ${user.lastName || ''}</div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:#00F0FF;">ULTIMATE &bull; ${tokens} Tokens</div>
          </div>
          <a href="account.html" class="adi-acc-item"><span>My Account</span><span>&rarr;</span></a>
          <button type="button" class="adi-acc-item adi-acc-signout js-nav-signout"><span>Sign Out</span><span></span></button>
        `;
        dd.querySelector('.js-nav-signout').onclick = () => {
          window.ADI_STATE.logoutUser();
          if (window.location.pathname.endsWith('account.html')) window.location.href = 'index.html';
          else window.adiToast('Signed out.');
        };
      } else {
        if (wrap) {
          const dd = wrap.querySelector('.adi-acc-dropdown');
          if (dd) dd.remove();
        }
        const lang = window.ADI_STATE.getLocale();
        const dict = (window.ADI_DATA && window.ADI_DATA.i18n[lang]) || {};
        btn.innerHTML = dict.ctaGetStarted || 'Get Started';
        btn.setAttribute('href', '#register');
        btn.onclick = (e) => {
          e.preventDefault();
          openAuthModal('register');
        };
      }
    });
    window.dispatchEvent(new CustomEvent('adi:auth', { detail: { user } }));
  }

  // Toast helper
  window.adiToast = function (msg, type = 'cyan') {
    let box = document.getElementById('adi-toast-box');
    if (!box) {
      box = document.createElement('div');
      box.id = 'adi-toast-box';
      box.className = 'adi-toast-box';
      document.body.appendChild(box);
    }
    const item = document.createElement('div');
    item.className = `adi-toast adi-toast-${type}`;
    item.textContent = msg;
    box.appendChild(item);
    requestAnimationFrame(() => item.classList.add('show'));
    setTimeout(() => {
      item.classList.remove('show');
      setTimeout(() => item.remove(), 300);
    }, 3200);
  };

  // Inject Auth Modal + Live Chat Widget
  function injectShellWidgets() {
    if (!document.getElementById('adi-auth-modal')) {
      const authHtml = `
      <div id="adi-auth-modal" class="terminal-modal" aria-hidden="true">
        <div class="modal-backdrop js-close-auth"></div>
        <div class="modal-box adi-auth-window">
          <div class="modal-bar">
            <div class="win-dots"><span class="dot red js-close-auth"></span><span class="dot yellow"></span><span class="dot green"></span></div>
            <div class="modal-title">adi-portal // authentication</div>
            <button type="button" class="modal-close-btn js-close-auth">&times;</button>
          </div>
          <div class="adi-auth-body">
            <div class="adi-auth-tabs">
              <button type="button" class="adi-tab-btn active" data-auth-tab="login">Login</button>
              <button type="button" class="adi-tab-btn" data-auth-tab="register">Register</button>
              <button type="button" class="adi-tab-btn" data-auth-tab="reset">Reset Password</button>
            </div>
            <form id="adi-login-form" class="adi-auth-form">
              <label>Email Address</label>
              <input type="email" required value="yacine.motorsport@adi-client.dz" placeholder="workshop@domain.com">
              <label>Password</label>
              <input type="password" required value="********" placeholder="••••••••">
              <label style="display:flex;align-items:center;gap:0.5rem;text-transform:none;cursor:pointer;">
                <input type="checkbox" checked style="width:auto;"> Remember me
              </label>
              <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center; margin-top:0.25rem;">Access Client Portal &rarr;</button>
            </form>
            <form id="adi-register-form" class="adi-auth-form" style="display:none;">
              <div class="adi-grid-2">
                <div><label>First Name</label><input type="text" required placeholder="Yacine"></div>
                <div><label>Last Name</label><input type="text" required placeholder="Benali"></div>
              </div>
              <label>Email Address</label>
              <input type="email" required placeholder="workshop@domain.com">
              <label>Phone (WhatsApp)</label>
              <input type="tel" required placeholder="+213 559 80 85 01">
              <label>Password</label>
              <input type="password" required placeholder="Create password">
              <label style="display:flex;align-items:center;gap:0.5rem;text-transform:none;cursor:pointer;">
                <input type="checkbox" required checked style="width:auto;"> I accept the terms of use
              </label>
              <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center; margin-top:0.25rem;">Create Free Account &rarr;</button>
            </form>
            <form id="adi-reset-form" class="adi-auth-form" style="display:none;">
              <label>Registered Email</label>
              <input type="email" required placeholder="workshop@domain.com">
              <button type="submit" class="btn btn-outline" style="width:100%; justify-content:center; margin-top:0.5rem;">Send Reset Link</button>
            </form>
          </div>
        </div>
      </div>`;
      document.body.insertAdjacentHTML('beforeend', authHtml);
    }

    if (!document.getElementById('adi-chat-widget')) {
      const chatHtml = `
      <div id="adi-chat-widget" class="adi-chat-widget">
        <button type="button" id="adi-chat-toggle" class="adi-chat-toggle" title="Live Calibration Support">
          <span class="hud-dot"></span>
          <span>LIVE ENGINEER</span>
        </button>
        <div id="adi-chat-panel" class="adi-chat-panel" aria-hidden="true">
          <div class="adi-chat-head">
            <div>
              <div class="adi-chat-title"><span class="hud-dot"></span>ADI Calibration Desk</div>
              <div class="adi-chat-sub">Staoueli Lab • Avg reply &lt; 2 min</div>
            </div>
            <button type="button" id="adi-chat-close" class="modal-close-btn">&times;</button>
          </div>
          <div id="adi-chat-pregate" style="padding:1.15rem; display:flex; flex-direction:column; gap:0.65rem;">
            <div style="font-size:0.84rem; color:#cbd5e1; line-height:1.4;">Welcome to ADI LiveChat! Enter details to connect with an engineer:</div>
            <input type="text" id="chat-pre-name" class="adi-input" placeholder="Username" style="padding:0.55rem 0.75rem; font-size:0.84rem;">
            <input type="email" id="chat-pre-email" class="adi-input" placeholder="Email address" style="padding:0.55rem 0.75rem; font-size:0.84rem;">
            <button type="button" id="chat-start-btn" class="btn btn-primary" style="width:100%; justify-content:center; padding:0.5rem;">Start the Chat &rarr;</button>
          </div>
          <div id="adi-chat-messages" class="adi-chat-messages" style="display:none;">
            <div class="chat-msg bot">Connected to ADI Performance Engineering (Staoueli Lab). Share your ECU HW/SW or protocol question.</div>
          </div>
          <form id="adi-chat-form" class="adi-chat-form" style="display:none;">
            <input type="text" id="adi-chat-input" placeholder="Ask an engineer..." autocomplete="off">
            <button type="submit" class="btn btn-primary" style="padding:0.45rem 0.85rem;">Send</button>
          </form>
        </div>
      </div>`;
      document.body.insertAdjacentHTML('beforeend', chatHtml);
    }
  }

  function setAuthTab(target) {
    document.querySelectorAll('[data-auth-tab]').forEach(t => {
      t.classList.toggle('active', t.dataset.authTab === target);
    });
    const loginF = document.getElementById('adi-login-form');
    const regF = document.getElementById('adi-register-form');
    const resetF = document.getElementById('adi-reset-form');
    if (loginF) loginF.style.display = target === 'login' ? 'flex' : 'none';
    if (regF) regF.style.display = target === 'register' ? 'flex' : 'none';
    if (resetF) resetF.style.display = target === 'reset' ? 'flex' : 'none';
  }

  window.openAuthModal = function (defaultTab = 'login') {
    const m = document.getElementById('adi-auth-modal');
    if (m) {
      setAuthTab(defaultTab);
      m.classList.add('open');
      m.setAttribute('aria-hidden', 'false');
    }
  };

  function closeAuthModal() {
    const m = document.getElementById('adi-auth-modal');
    if (m) {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectShellWidgets();
    applyLocale(window.ADI_STATE.getLocale());
    syncAuthUI();

    // Language switcher bindings
    document.querySelectorAll('.js-lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.ADI_STATE.setLocale(btn.dataset.lang);
        window.adiToast(`Language set to ${btn.dataset.lang.toUpperCase()}`);
      });
    });

    // Auth modal events
    document.querySelectorAll('.js-close-auth').forEach(el => el.addEventListener('click', closeAuthModal));
    document.querySelectorAll('[data-auth-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        setAuthTab(tab.dataset.authTab);
      });
    });

    document.getElementById('adi-login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = (window.ADI_DATA && window.ADI_DATA.account.user) || { firstName: 'Yacine', lastName: 'Benali', email: 'yacine@adi-client.dz' };
      window.ADI_STATE.loginUser(user);
      closeAuthModal();
      window.adiToast('Signed in to ADI Client Portal');
      if (window.location.pathname.endsWith('account.html')) window.location.reload();
    });

    document.getElementById('adi-register-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = e.target.querySelectorAll('input');
      window.ADI_STATE.loginUser({
        firstName: inputs[0].value || 'Tuner',
        lastName: inputs[1].value || 'Pro',
        email: inputs[2].value,
        phone: inputs[3].value,
        workshop: 'New Partner Workshop'
      });
      closeAuthModal();
      window.adiToast('Account registered! Welcome to ADI Performance.');
    });

    document.getElementById('adi-reset-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      closeAuthModal();
      window.adiToast('Password reset link sent to your email.');
    });

    // Live Chat bindings
    const chatToggle = document.getElementById('adi-chat-toggle');
    const chatPanel = document.getElementById('adi-chat-panel');
    const chatClose = document.getElementById('adi-chat-close');
    const chatForm = document.getElementById('adi-chat-form');
    const chatInput = document.getElementById('adi-chat-input');
    const chatMsgs = document.getElementById('adi-chat-messages');

    chatToggle?.addEventListener('click', () => {
      chatPanel.classList.toggle('open');
    });
    chatClose?.addEventListener('click', () => {
      chatPanel.classList.remove('open');
    });
    document.getElementById('chat-start-btn')?.addEventListener('click', () => {
      const pre = document.getElementById('adi-chat-pregate');
      if (pre) pre.style.display = 'none';
      chatMsgs.style.display = 'flex';
      chatForm.style.display = 'flex';
    });
    chatForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      const uDiv = document.createElement('div');
      uDiv.className = 'chat-msg user';
      uDiv.textContent = text;
      chatMsgs.appendChild(uDiv);
      chatInput.value = '';
      chatMsgs.scrollTop = chatMsgs.scrollHeight;

      setTimeout(() => {
        const bDiv = document.createElement('div');
        bDiv.className = 'chat-msg bot';
        bDiv.textContent = 'Engineer Karim: Received! Upload your .ori/.bin in File Service or share your ECU HW/SW ID and we will verify calibration support right away.';
        chatMsgs.appendChild(bDiv);
        chatMsgs.scrollTop = chatMsgs.scrollHeight;
      }, 750);
    });

    // 5. Mobile Hamburger Drawer (injected automatically on all pages)
    const navWrap = document.querySelector('.nav-wrap');
    const navActions = document.querySelector('.nav-actions');
    const navLinks = document.querySelector('.nav-links');
    if (navWrap && navActions && navLinks && !document.querySelector('.nav-burger')) {
      const burger = document.createElement('button');
      burger.type = 'button';
      burger.className = 'nav-burger';
      burger.setAttribute('aria-label', 'Toggle Navigation');
      burger.textContent = '☰';
      navActions.appendChild(burger);

      const drawer = document.createElement('div');
      drawer.className = 'mobile-nav-drawer';
      drawer.innerHTML = navLinks.innerHTML;
      navWrap.appendChild(drawer);

      burger.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        burger.textContent = open ? '✕' : '☰';
      });
      drawer.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          drawer.classList.remove('open');
          burger.textContent = '☰';
        });
      });
    }
  });
})();
