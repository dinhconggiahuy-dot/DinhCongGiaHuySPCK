/****************************************************
 * AUTH.JS – XỬ LÝ ĐĂNG KÝ & ĐĂNG NHẬP
 * → Dùng chung cho register.html và login.html
 * → Viết an toàn: trang nào không có form thì bỏ qua
 ****************************************************/
(function () {
  'use strict'; // Bật chế độ nghiêm ngặt JS

  /* ================= LƯU / LOAD USER ================= */

  // Lấy danh sách user từ localStorage
  function loadUsers() {
    try {
      return JSON.parse(localStorage.getItem('users') || '[]');
    } catch {
      return [];
    }
  }

  // Lưu danh sách user vào localStorage
  function saveUsers(users) {
    try {
      localStorage.setItem('users', JSON.stringify(users));
    } catch {}
  }

  /* ================= HIỂN THỊ THÔNG BÁO ================= */

  // Hiển thị lỗi / thành công ngay trên giao diện
  function showInline(el, txt, type = 'error') {
    if (!el) {
      // Nếu không có element thì fallback alert
      if (type === 'error') alert(txt);
      else console.log(txt);
      return;
    }

    el.textContent = txt;
    el.hidden = false;

    // Đổi class theo trạng thái
    el.className = (type === 'success')
      ? 'login-msg ok'
      : 'login-msg err';

    // Thành công thì tự ẩn
    if (type === 'success')
      setTimeout(() => { el.hidden = true; }, 1800);
  }

  /* =====================================================
   * =============== TRANG ĐĂNG KÝ ======================
   ===================================================== */

  const registerForm = document.getElementById('registerForm');

  if (registerForm) {
    // Lấy các input
    const inpFull = document.getElementById('fullname');
    const inpUser = document.getElementById('username');
    const inpEmail = document.getElementById('email');
    const inpPwd = document.getElementById('password');
    const inpPwd2 = document.getElementById('password2');
    const toLogin = document.getElementById('toLogin');
    const regMsg = document.getElementById('registerMsg');

    // Nút chuyển sang trang đăng nhập
    if (toLogin)
      toLogin.addEventListener('click', () =>
        window.location.href = 'login.html'
      );

    // Submit form đăng ký
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault(); // chặn reload trang

      // Lấy dữ liệu
      const fullname = (inpFull?.value || '').trim();
      const username = (inpUser?.value || '').trim();
      const email = (inpEmail?.value || '').trim();
      const pwd = inpPwd?.value || '';
      const pwd2 = inpPwd2?.value || '';

      // Validate
      if (!fullname || !username || !email || !pwd) {
        showInline(regMsg, 'Vui lòng nhập đầy đủ thông tin.');
        return;
      }

      if (pwd !== pwd2) {
        showInline(regMsg, 'Mật khẩu không khớp.');
        return;
      }

      if (pwd.length < 6) {
        showInline(regMsg, 'Mật khẩu phải >= 6 ký tự.');
        return;
      }

      const users = loadUsers();

      // Kiểm tra trùng tài khoản / email
      if (users.some(u => u.username === username || u.email === email)) {
        showInline(regMsg, 'Tài khoản hoặc email đã tồn tại.');
        return;
      }

      // Thêm user mới
      users.push({
        fullname,
        username,
        email,
        password: pwd
      });

      saveUsers(users);

      // Lưu username tạm để login tự điền
      try {
        sessionStorage.setItem('registered.username', username);
      } catch {}

      // Chuyển sang trang login
      window.location.href = 'login.html';
    });
  }

  /* =====================================================
   * =============== TRANG ĐĂNG NHẬP =====================
   ===================================================== */

  const loginForm = document.getElementById('loginForm');

  if (loginForm) {
    const inputU = document.getElementById('username');
    const inputP = document.getElementById('password');
    const loginMsg = document.getElementById('loginMsg');
    const togglePwd = document.getElementById('togglePwd');
    const rememberCb = document.getElementById('remember');
    const registerBtn = document.getElementById('registerBtn');

    /* ----- Tự điền username sau khi đăng ký ----- */
    try {
      const pre = sessionStorage.getItem('registered.username');
      if (pre && inputU) {
        inputU.value = pre;
        sessionStorage.removeItem('registered.username');
        showInline(loginMsg, 'Đăng ký thành công. Vui lòng đăng nhập.', 'success');
      }
    } catch {}

    /* ----- Nhớ tài khoản ----- */
    try {
      const remembered = localStorage.getItem('remember.username');
      if (remembered && inputU) {
        inputU.value = remembered;
        if (rememberCb) rememberCb.checked = true;
      }
    } catch {}

    /* ----- Hiện / ẩn mật khẩu ----- */
    if (togglePwd && inputP) {
      togglePwd.addEventListener('click', () => {
        inputP.type = inputP.type === 'password' ? 'text' : 'password';
        togglePwd.textContent =
          inputP.type === 'password' ? '👁️' : '🙈';
        inputP.focus();
      });
    }

    // Nút sang trang đăng ký
    if (registerBtn)
      registerBtn.addEventListener('click', () =>
        window.location.href = 'register.html'
      );

    /* ----- Submit đăng nhập ----- */
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const usernameOrEmail = (inputU?.value || '').trim();
      const pass = (inputP?.value || '');

      if (!usernameOrEmail || !pass || pass.length < 6) {
        showInline(loginMsg, 'Vui lòng nhập đầy đủ (mật khẩu >= 6 ký tự).');
        return;
      }

      const users = loadUsers();

      // Tìm user theo username hoặc email
      const user = users.find(
        u => u.username === usernameOrEmail || u.email === usernameOrEmail
      );

      if (!user || user.password !== pass) {
        showInline(loginMsg, 'Tài khoản hoặc mật khẩu không đúng.');
        return;
      }

      /* ----- Ghi nhớ tài khoản ----- */
      try {
        if (rememberCb?.checked)
          localStorage.setItem('remember.username', user.username);
        else
          localStorage.removeItem('remember.username');
      } catch {}

      /* ----- Lưu trạng thái đăng nhập ----- */
      try {
        sessionStorage.setItem(
          'loggedUser',
          JSON.stringify({ username: user.username })
        );
      } catch {}

      showInline(loginMsg, 'Đăng nhập thành công. Chuyển trang...', 'success');

      setTimeout(() => {
        window.location.href = 'home.html';
      }, 700);
    });
  }

})();
