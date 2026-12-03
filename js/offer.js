// ---- US$100 off your first direct booking: email sign-up pop-up ----
// Loaded by index.html and week.html. Sends sign-ups to the same Formspree
// form as enquiries (subject "$100 offer sign-up – <email>").
// Shows once per visitor: after 20 seconds, half-way down the page, or when
// the mouse heads for the browser bar (desktop). "No thanks" hides it for 14 days;
// signing up hides it for good. Any element with [data-offer-open] reopens it.
(function () {
  const KEY = 'oew_offer_100';
  const SNOOZE_DAYS = 14;
  const FORM_URL = 'https://formspree.io/f/mdayeyeg';

  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  };
  const saved = () => store.get();
  const signedUp = () => (saved() || {}).state === 'signed';
  const snoozed = () => {
    const s = saved();
    return s && s.state === 'dismissed' && Date.now() - s.t < SNOOZE_DAYS * 864e5;
  };

  const css = `
  .offer-backdrop { position: fixed; inset: 0; z-index: 1000; background: rgba(26,26,26,0.55); display: flex; align-items: center; justify-content: center; padding: 16px; opacity: 0; transition: opacity .2s; }
  .offer-backdrop.show { opacity: 1; }
  .offer-box { position: relative; width: 100%; max-width: 420px; max-height: calc(100vh - 32px); overflow-y: auto; background: #FFFDF6; color: #1A1A1A; border: 2px solid #1A1A1A; border-radius: 16px; box-shadow: 0 6px 0 #1A1A1A; padding: 26px 24px 20px; font-family: 'Nunito', system-ui, -apple-system, 'Segoe UI', sans-serif; transform: translateY(12px); transition: transform .2s; }
  .offer-backdrop.show .offer-box { transform: none; }
  .offer-x { position: absolute; top: 8px; right: 8px; width: 40px; height: 40px; border: 0; background: none; font-size: 26px; line-height: 1; cursor: pointer; color: #1A1A1A; border-radius: 999px; }
  .offer-kicker { margin: 0; font-size: 13px; font-weight: 900; letter-spacing: .08em; text-transform: uppercase; color: #17798A; }
  .offer-amt { margin: 4px 0 2px; font-size: 44px; font-weight: 900; line-height: 1.05; }
  .offer-amt span { background: #EDB443; border: 2px solid #1A1A1A; border-radius: 12px; padding: 0 10px; display: inline-block; transform: rotate(-2deg); }
  .offer-sub { margin: 8px 0 16px; font-size: 16px; line-height: 1.5; }
  .offer-form { display: flex; flex-direction: column; gap: 10px; }
  .offer-form label.fld { display: flex; flex-direction: column; gap: 4px; font-size: 14px; font-weight: 800; }
  .offer-form input[type=text], .offer-form input[type=email] { width: 100%; box-sizing: border-box; padding: 12px 14px; border-radius: 10px; border: 2px solid #1A1A1A; background: #FFFFFF; color: #1A1A1A; font: inherit; font-size: 16px; }
  .offer-form label.optin { display: flex; gap: 10px; align-items: flex-start; font-size: 14px; font-weight: 700; line-height: 1.4; cursor: pointer; }
  .offer-form label.optin input { width: 20px; height: 20px; margin: 1px 0 0; flex: none; accent-color: #EDB443; }
  .offer-go { margin-top: 4px; background: #EDB443; color: #1A1A1A; border: 2px solid #1A1A1A; box-shadow: 0 4px 0 #1A1A1A; padding: 13px 24px; border-radius: 999px; font: inherit; font-weight: 900; font-size: 16px; cursor: pointer; min-height: 50px; }
  .offer-go:disabled { opacity: .6; cursor: wait; }
  .offer-no { background: none; border: 0; font: inherit; font-size: 14px; font-weight: 700; color: #4A4A4A; text-decoration: underline; cursor: pointer; padding: 8px; align-self: center; }
  .offer-msg { margin: 0; font-size: 14px; font-weight: 800; min-height: 0; }
  .offer-msg.err { color: #B3261E; }
  .offer-fine { margin: 12px 0 0; font-size: 12px; line-height: 1.45; color: #4A4A4A; }
  .offer-fine a { color: inherit; }
  .offer-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
  .offer-done h2 { margin: 6px 0 8px; font-size: 26px; font-weight: 900; line-height: 1.2; }
  .offer-done p { margin: 0 0 14px; font-size: 16px; }
  .offer-done .offer-fine { margin-top: 18px; }
  .offer-exp { background: #FFF6DD; border: 2px solid #17798A; border-radius: 10px; padding: 10px 14px; color: #17798A; font-weight: 800; }
  .offer-exp strong { font-weight: 900; font-size: 1.15em; }
  .offer-box:focus { outline: none; }
  .offer-note { grid-column: 1 / -1; background: #FFF6DD; border: 2px solid #1A1A1A; border-radius: 10px; padding: 10px 14px; font-size: 15px; font-weight: 700; }
  @media (prefers-reduced-motion: reduce) { .offer-backdrop, .offer-box { transition: none; } }
  `;

  const FINE = 'US$100 off one week, on your first direct booking with us made with this email address <strong>within 12 months of signing up</strong>. Can\'t be combined with other offers or sale prices, and doesn\'t apply to bookings made through other websites. No cash value. See our <a href="/privacy.html">privacy policy</a>. Our Extra Weeks, ourextraweeks@gmail.com.';

  // Expiry = same month and day, one year later (Feb 29 -> Feb 28).
  function expiryFrom(t) {
    const d = new Date(t);
    const e = new Date(d.getFullYear() + 1, d.getMonth(), d.getDate());
    if (e.getMonth() !== d.getMonth()) e.setDate(0);
    return e;
  }
  const fmtDate = d => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const isoDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const expiryText = () => { const s = saved(); return s && s.t ? fmtDate(expiryFrom(s.t)) : ''; };

  let backdrop = null, lastFocus = null, shown = false;

  function injectStyles() {
    if (document.getElementById('offer-css')) return;
    const s = document.createElement('style');
    s.id = 'offer-css';
    s.textContent = css;
    document.head.appendChild(s);
  }

  function track(name) {
    try { (window.dataLayer = window.dataLayer || []).push({ event: name }); } catch (e) {}
  }

  function build() {
    backdrop = document.createElement('div');
    backdrop.className = 'offer-backdrop';
    backdrop.innerHTML = `
      <div class="offer-box" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="offer-title" aria-describedby="offer-sub">
        <button type="button" class="offer-x" aria-label="Close">×</button>
        <div class="offer-body">
          <p class="offer-kicker">Book direct and save</p>
          <h2 class="offer-amt" id="offer-title"><span>US$100 off</span></h2>
          <p class="offer-sub" id="offer-sub">your first week booked direct with us. Leave your email and we'll keep the credit on file for you.</p>
          <form class="offer-form" novalidate>
            <label class="fld">First name (optional)<input type="text" name="name" autocomplete="given-name" /></label>
            <label class="fld">Email<input type="email" name="email" autocomplete="email" required /></label>
            <label class="optin"><input type="checkbox" name="consent" value="Yes" /><span>Yes, email me my US$100 credit and occasional offers on future weeks. You can unsubscribe at any time.</span></label>
            <input type="text" name="_gotcha" class="offer-hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <p class="offer-msg" role="status"></p>
            <button type="submit" class="offer-go">Get my US$100 off</button>
            <button type="button" class="offer-no">No thanks</button>
          </form>
          <p class="offer-fine">${FINE}</p>
        </div>
      </div>`;
    document.body.appendChild(backdrop);

    backdrop.querySelector('.offer-x').addEventListener('click', () => close(true));
    backdrop.querySelector('.offer-no').addEventListener('click', () => close(true));
    backdrop.addEventListener('click', e => { if (e.target === backdrop) close(true); });
    backdrop.addEventListener('keydown', onKey);
    backdrop.querySelector('form').addEventListener('submit', submit);
  }

  function focusables() {
    return [...backdrop.querySelectorAll('button, input:not(.offer-hp), a[href]')].filter(el => el.offsetParent !== null);
  }

  function onKey(e) {
    if (e.key === 'Escape') { close(true); return; }
    if (e.key !== 'Tab') return;
    const f = focusables();
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function open(manual) {
    if (shown && !manual) return;
    if (backdrop && backdrop.isConnected && backdrop.classList.contains('show')) return;
    shown = true;
    injectStyles();
    if (!backdrop) build();
    if (signedUp()) showDone(saved().email);
    lastFocus = document.activeElement;
    backdrop.style.display = 'flex';
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => backdrop.classList.add('show'));
    // Don't pop the phone keyboard up straight away: focus the box on touch screens.
    const box = backdrop.querySelector('.offer-box');
    const email = backdrop.querySelector('input[name=email]');
    const first = matchMedia('(pointer: fine)').matches && email ? email : box;
    setTimeout(() => first && first.focus({ preventScroll: true }), 60);
    track(manual ? 'offer_open_manual' : 'offer_shown');
  }

  function close(dismiss) {
    if (!backdrop) return;
    backdrop.classList.remove('show');
    backdrop.style.display = 'none';
    document.documentElement.style.overflow = '';
    if (dismiss && !signedUp()) { store.set({ state: 'dismissed', t: Date.now() }); track('offer_dismissed'); }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function showDone(email) {
    const body = backdrop.querySelector('.offer-body');
    body.className = 'offer-body offer-done';
    body.innerHTML = `
      <p class="offer-kicker">You're on the list</p>
      <h2>Your US$100 off is saved</h2>
      <p>It comes off when you book any week direct with us using <strong>${esc(email || 'your email')}</strong>. We'll take it off the price on your rental agreement.</p>
      <p class="offer-exp">Use it by <strong>${esc(expiryText())}</strong>.</p>
      <button type="button" class="offer-go">See available weeks</button>
      <p class="offer-fine">${FINE}</p>`;
    body.querySelector('.offer-go').addEventListener('click', () => {
      close(false);
      if (document.getElementById('listings')) location.hash = '#listings';
      else location.href = '/#listings';
    });
    addBookingNote();
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  function submit(e) {
    e.preventDefault();
    const form = e.target;
    const msg = form.querySelector('.offer-msg');
    const btn = form.querySelector('.offer-go');
    const email = form.email.value.trim();
    const name = form.name.value.trim();
    msg.className = 'offer-msg'; msg.textContent = '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.className = 'offer-msg err'; msg.textContent = 'Please enter a valid email address.'; form.email.focus(); return; }
    if (!form.consent.checked) { msg.className = 'offer-msg err'; msg.textContent = 'Please tick the box so we can email you your credit.'; form.consent.focus(); return; }
    if (form._gotcha.value) { store.set({ state: 'signed', t: Date.now(), email }); showDone(email); return; } // bot: pretend
    const now = Date.now();
    const exp = expiryFrom(now);
    btn.disabled = true; btn.textContent = 'Saving…';
    fetch(FORM_URL, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        _subject: `$100 offer sign-up – ${email}`,
        type: '$100 offer sign-up',
        enquiry_type: '$100 offer sign-up',
        name: name || 'not given',
        email,
        marketing_opt_in: 'Yes',
        offer: 'US$100 off first direct booking',
        signed_up: isoDate(new Date(now)),
        expires: isoDate(exp),
        expires_text: fmtDate(exp),
        page: location.pathname + location.search,
        _gotcha: ''
      })
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) throw new Error((data && data.error) || 'failed');
        store.set({ state: 'signed', t: now, email });
        track('offer_signup');
        showDone(email);
        const go = backdrop.querySelector('.offer-go');
        if (go) go.focus({ preventScroll: true });
      })
      .catch(() => {
        msg.className = 'offer-msg err';
        msg.textContent = 'Something went wrong. Please try again, or email us at ourextraweeks@gmail.com.';
        btn.disabled = false; btn.textContent = 'Get my US$100 off';
      });
  }

  // On the booking form: remind people who signed up that the credit applies.
  function addBookingNote() {
    const form = document.getElementById('inquiry-form');
    const s = saved();
    if (!form || !s || s.state !== 'signed' || document.getElementById('offer-note')) return;
    injectStyles();
    const anchor = form.querySelector('.not-booked') || form.querySelector('.send-btn');
    if (!anchor) return;
    const note = document.createElement('div');
    note.id = 'offer-note';
    note.className = 'offer-note book-only';
    note.textContent = `Your US$100 off is saved for ${s.email} until ${expiryText()}. Book with that email and we'll take it off your price.`;
    anchor.parentNode.insertBefore(note, anchor);
  }

  // Used by the booking form so we can see who signed up.
  window.oewOffer = {
    open: () => open(true),
    status: () => (signedUp() ? `Signed up (${saved().email})` : 'No')
  };

  function busyTyping() {
    const a = document.activeElement;
    return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && !(backdrop && backdrop.contains(a));
  }

  function autoShow() {
    if (shown || signedUp() || snoozed()) return;
    if (busyTyping()) { setTimeout(autoShow, 10000); return; }
    open(false);
  }

  function init() {
    document.addEventListener('click', e => {
      const t = e.target.closest && e.target.closest('[data-offer-open]');
      if (t) { e.preventDefault(); open(true); }
    });
    addBookingNote();
    if (signedUp() || snoozed()) return;
    // Someone who came straight to book a particular week shouldn't be interrupted.
    if (/[?&]week=/.test(location.search)) return;

    setTimeout(autoShow, 20000);
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (h > 0 && scrollY / h > 0.5) { removeEventListener('scroll', onScroll); autoShow(); }
    };
    addEventListener('scroll', onScroll, { passive: true });
    if (matchMedia('(pointer: fine)').matches) {
      document.addEventListener('mouseout', function exit(e) {
        if (!e.relatedTarget && e.clientY <= 0) { document.removeEventListener('mouseout', exit); autoShow(); }
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
