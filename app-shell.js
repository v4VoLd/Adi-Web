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

    document.querySelectorAll('.js-lang-btn, .adi-lang-opt, .mobile-lang-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    document.querySelectorAll('.js-lang-select').forEach(sel => {
      sel.value = lang;
    });
    document.querySelectorAll('.js-lang-current').forEach(el => {
      el.textContent = lang.toUpperCase();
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
      btn.style.display = 'none';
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
        btn.innerHTML = dict.ctaGetStarted || 'Sign In';
        btn.setAttribute('href', '#auth');
        btn.onclick = (e) => {
          e.preventDefault();
          openAuthModal('login');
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
                <input type="checkbox" id="reg-terms-cb" required style="width:auto;">
                <span>I accept the <button type="button" id="open-terms-btn" style="background:none;border:0;color:#00F0FF;text-decoration:underline;cursor:pointer;padding:0;font:inherit;">Terms &amp; Conditions</button></span>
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
      </div>
      <div id="adi-terms-modal" class="terminal-modal" aria-hidden="true" style="z-index:2200;">
        <div class="modal-backdrop js-close-terms"></div>
        <div class="modal-box adi-auth-window" style="max-width:560px !important;">
          <div class="modal-bar">
            <div class="win-dots"><span class="dot red js-close-terms"></span><span class="dot yellow"></span><span class="dot green"></span></div>
            <div class="modal-title">adi-legal // terms &amp; conditions</div>
            <button type="button" class="modal-close-btn js-close-terms">&times;</button>
          </div>
          <div class="adi-auth-body">
            <div id="terms-scroll-content" class="terms-scroll-box"></div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
              <div style="display:flex;align-items:center;gap:0.45rem;">
                <button type="button" id="terms-prev-btn" class="btn btn-outline" style="padding:0.4rem 0.75rem;font-size:0.78rem;">&larr; Prev</button>
                <span id="terms-page-lbl" style="font-family:var(--font-mono);font-size:0.76rem;color:var(--text-secondary);">Page 1 / 3</span>
                <button type="button" id="terms-next-btn" class="btn btn-outline" style="padding:0.4rem 0.75rem;font-size:0.78rem;">Next &rarr;</button>
              </div>
              <button type="button" id="terms-accept-btn" class="btn btn-primary" style="padding:0.5rem 1.1rem;font-size:0.82rem;">Accept &amp; Continue &check;</button>
            </div>
          </div>
        </div>
      </div>`;
      document.body.insertAdjacentHTML('beforeend', authHtml);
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
    document.querySelectorAll('.js-lang-select').forEach(sel => {
      sel.addEventListener('change', () => {
        window.ADI_STATE.setLocale(sel.value);
        window.adiToast(`Language set to ${sel.value.toUpperCase()}`);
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

    // Terms & Conditions Paginated Scrollable Modal
    const TERMS_PAGES = [
      `<h4>1. ECU File Service &amp; Workshop Responsibility</h4>
       <p>ADI Performance delivers custom-calibrated ECU/TCU binary files strictly for motorsport, off-road, or authorized diagnostic recovery use. Workshops are responsible for verifying vehicle mechanical health, battery voltage stabilization (&ge; 13.5V), and ECU compatibility prior to flashing.</p>
       <p>Every file is delivered checksum-ready for official tools (AutoTuner, Alientech KESS3, MagicMotorsport Flex, CMD). Turnaround is up to 60 minutes during calibration hours (Sat&ndash;Fri, 08:00&ndash;19:00).</p>`,
      `<h4>2. Tokens, Subscriptions &amp; Refund Policy</h4>
       <p>Token credits purchased via Chargily (EDAHABIA/CIB), PayPal, or Bank Transfer never expire. Annual plans (ESSENTIAL, ADVANCED, ULTIMATE) include daily upload, original archive, and ABS coding quotas that reset every 24 hours and do not roll over.</p>
       <p>Digital binary deliveries are non-refundable once downloaded, except in verified checksum or file corruption cases reviewed by ADI engineering.</p>`,
      `<h4>3. ADI Desktop App, Hardware Binding &amp; Privacy</h4>
       <p>ADI Desktop App licenses are bound to one active workshop PC hardware ID (HWID). Virtual machines and unauthorized sharing are prohibited. You may unbind your device from My Account &rarr; My Subscriptions when upgrading workstation hardware.</p>
       <p>Submitted VINs, ECU reads, and workshop details remain confidential and are never shared with third parties.</p>`
    ];
    let termsPage = 0;
    const termsModal = document.getElementById('adi-terms-modal');
    const termsBody = document.getElementById('terms-scroll-content');
    const termsLbl = document.getElementById('terms-page-lbl');
    function renderTermsPage() {
      if (!termsBody) return;
      termsBody.innerHTML = TERMS_PAGES[termsPage];
      termsBody.scrollTop = 0;
      if (termsLbl) termsLbl.textContent = `Page ${termsPage + 1} / ${TERMS_PAGES.length}`;
      const pBtn = document.getElementById('terms-prev-btn');
      const nBtn = document.getElementById('terms-next-btn');
      if (pBtn) pBtn.disabled = termsPage === 0;
      if (nBtn) nBtn.disabled = termsPage === TERMS_PAGES.length - 1;
    }
    document.getElementById('open-terms-btn')?.addEventListener('click', () => {
      termsPage = 0;
      renderTermsPage();
      closeAuthModal();
      termsModal?.classList.add('open');
      termsModal?.setAttribute('aria-hidden', 'false');
    });
    document.querySelectorAll('.js-close-terms').forEach(el => {
      el.addEventListener('click', () => {
        termsModal?.classList.remove('open');
        termsModal?.setAttribute('aria-hidden', 'true');
        window.openAuthModal('register');
      });
    });
    document.getElementById('terms-prev-btn')?.addEventListener('click', () => {
      if (termsPage > 0) { termsPage--; renderTermsPage(); }
    });
    document.getElementById('terms-next-btn')?.addEventListener('click', () => {
      if (termsPage < TERMS_PAGES.length - 1) { termsPage++; renderTermsPage(); }
    });
    document.getElementById('terms-accept-btn')?.addEventListener('click', () => {
      const cb = document.getElementById('reg-terms-cb');
      if (cb) cb.checked = true;
      termsModal?.classList.remove('open');
      termsModal?.setAttribute('aria-hidden', 'true');
      window.openAuthModal('register');
    });

    // Custom Sleek Language Dropdown (replaces native select)
    const LANG_LIST = [
      { code: 'en', name: 'English' },
      { code: 'fr', name: 'Français' },
      { code: 'ar', name: 'العربية' },
      { code: 'es', name: 'Español' },
      { code: 'de', name: 'Deutsch' }
    ];
    document.querySelectorAll('.js-lang-select').forEach(sel => {
      if (sel.nextElementSibling && sel.nextElementSibling.classList.contains('adi-lang-wrap')) return;
      const cur = window.ADI_STATE.getLocale();
      const wrap = document.createElement('div');
      wrap.className = 'adi-lang-wrap';
      wrap.innerHTML = `
        <button type="button" class="adi-lang-trigger" aria-label="Select Language">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#00F0FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span class="js-lang-current">${cur.toUpperCase()}</span>
          <span style="font-size:0.65rem;opacity:0.75;">&#9662;</span>
        </button>
        <div class="adi-lang-menu">
          ${LANG_LIST.map(l => `
            <button type="button" class="adi-lang-opt ${l.code === cur ? 'active' : ''}" data-lang="${l.code}">
              <span>${l.name}</span>
              <span style="font-family:var(--font-mono);font-size:0.7rem;opacity:0.75;">${l.code.toUpperCase()}</span>
            </button>
          `).join('')}
        </div>
      `;
      sel.parentNode.insertBefore(wrap, sel.nextSibling);
      const trigger = wrap.querySelector('.adi-lang-trigger');
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        wrap.classList.toggle('open');
      });
      wrap.querySelectorAll('.adi-lang-opt').forEach(opt => {
        opt.addEventListener('click', () => {
          window.ADI_STATE.setLocale(opt.dataset.lang);
          wrap.classList.remove('open');
          window.adiToast(`Language set to ${opt.dataset.lang.toUpperCase()}`);
        });
      });
      document.addEventListener('click', (e) => {
        if (!wrap.contains(e.target)) wrap.classList.remove('open');
      });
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

      const curLang = window.ADI_STATE.getLocale();
      const drawer = document.createElement('div');
      drawer.className = 'mobile-nav-drawer';
      drawer.innerHTML = navLinks.innerHTML + `
        <div class="mobile-lang-row">
          ${LANG_LIST.map(l => `<button type="button" class="mobile-lang-pill ${l.code === curLang ? 'active' : ''}" data-lang="${l.code}">${l.code.toUpperCase()}</button>`).join('')}
        </div>
      `;
      navWrap.appendChild(drawer);

      drawer.querySelectorAll('.mobile-lang-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          window.ADI_STATE.setLocale(btn.dataset.lang);
          window.adiToast(`Language set to ${btn.dataset.lang.toUpperCase()}`);
        });
      });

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
