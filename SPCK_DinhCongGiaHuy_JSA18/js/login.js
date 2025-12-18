// Xử lý đăng nhập & đăng ký chung, an toàn nếu chạy trên 2 trang khác nhau
(function () {
  'use strict';

  function loadUsers() {
    try { return JSON.parse(localStorage.getItem('users') || '[]'); }
    catch { return []; }
  }
  function saveUsers(users) {
    try { localStorage.setItem('users', JSON.stringify(users)); } catch {}
  }

  // Helpers
  function showInline(el, txt, type = 'error') {
    if (!el) { if (type === 'error') alert(txt); else console.log(txt); return; }
    el.textContent = txt;
    el.hidden = false;
    el.className = (type === 'success') ? 'login-msg ok' : 'login-msg err';
    if (type === 'success') setTimeout(() => { el.hidden = true; }, 1800);
  }

  // --- REGISTER PAGE ---
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    const inpFull = document.getElementById('fullname');
    const inpUser = document.getElementById('username');
    const inpEmail = document.getElementById('email');
    const inpPwd = document.getElementById('password');
    const inpPwd2 = document.getElementById('password2');
    const toLogin = document.getElementById('toLogin');
    const regMsg = document.getElementById('registerMsg');

    if (toLogin) toLogin.addEventListener('click', () => window.location.href = 'login.html');

    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullname = (inpFull?.value || '').trim();
      const username = (inpUser?.value || '').trim();
      const email = (inpEmail?.value || '').trim();
      const pwd = inpPwd?.value || '';
      const pwd2 = inpPwd2?.value || '';

      if (!fullname || !username || !email || !pwd) { showInline(regMsg, 'Vui lòng nhập đầy đủ thông tin.', 'error'); return; }
      if (pwd !== pwd2) { showInline(regMsg, 'Mật khẩu không khớp.', 'error'); return; }
      if (pwd.length < 6) { showInline(regMsg, 'Mật khẩu phải >= 6 ký tự.', 'error'); return; }

      const users = loadUsers();
      if (users.some(u => u.username === username || u.email === email)) {
        showInline(regMsg, 'Tài khoản hoặc email đã tồn tại.', 'error'); return;
      }

      users.push({ fullname, username, email, password: pwd });
      saveUsers(users);

      // đánh dấu để login tự điền
      try { sessionStorage.setItem('registered.username', username); } catch {}
      // chuyển về login
      window.location.href = 'login.html';
    });
  }

  // --- LOGIN PAGE ---
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    const inputU = document.getElementById('username');
    const inputP = document.getElementById('password');
    const loginMsg = document.getElementById('loginMsg');
    const togglePwd = document.getElementById('togglePwd');
    const rememberCb = document.getElementById('remember');
    const registerBtn = document.getElementById('registerBtn');

    // prefill if just registered
    try {
      const pre = sessionStorage.getItem('registered.username');
      if (pre && inputU) { inputU.value = pre; sessionStorage.removeItem('registered.username'); showInline(loginMsg, 'Đăng ký thành công. Vui lòng đăng nhập.', 'success'); }
    } catch {}

    // populate remembered username
    try {
      const remembered = localStorage.getItem('remember.username');
      if (remembered && inputU) {
        inputU.value = remembered;
        if (rememberCb) rememberCb.checked = true;
      }
    } catch {}

    // toggle password
    if (togglePwd && inputP) {
      togglePwd.addEventListener('click', () => {
        inputP.type = inputP.type === 'password' ? 'text' : 'password';
        togglePwd.textContent = inputP.type === 'password' ? '👁️' : '🙈';
        inputP.focus();
      });
    }

    if (registerBtn) registerBtn.addEventListener('click', () => window.location.href = 'register.html');

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const usernameOrEmail = (inputU?.value || '').trim();
      const pass = (inputP?.value || '') || '';
      if (!usernameOrEmail || !pass || pass.length < 6) { showInline(loginMsg, 'Vui lòng nhập đầy đủ (mật khẩu >= 6 ký tự).', 'error'); return; }

      const users = loadUsers();
      const user = users.find(u => u.username === usernameOrEmail || u.email === usernameOrEmail);
      if (!user || user.password !== pass) { showInline(loginMsg, 'Tài khoản hoặc mật khẩu không đúng.', 'error'); return; }

      // remember username if checked
      try {
        if (rememberCb?.checked) localStorage.setItem('remember.username', user.username);
        else localStorage.removeItem('remember.username');
      } catch {}

      // mark session and redirect
      try { sessionStorage.setItem('loggedUser', JSON.stringify({ username: user.username })); } catch {}
      showInline(loginMsg, 'Đăng nhập thành công. Chuyển trang...', 'success');
      setTimeout(() => window.location.href = 'home.html', 700);
    });
  }

})();