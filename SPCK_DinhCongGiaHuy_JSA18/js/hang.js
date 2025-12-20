/****************************************************
 * IIFE – HÀM TỰ CHẠY
 * → Chạy ngay khi load trang
 * → Tránh làm bẩn biến global
 ****************************************************/
(() => {

  /* ================= CẤU HÌNH CHUNG ================= */

  // Key dùng để lưu giỏ hàng trong sessionStorage
  const KEY = 'cart.items';

  // Hàm viết gọn cho document.querySelector
  const q = sel => document.querySelector(sel);

  /* ================= LẤY CÁC PHẦN TỬ DOM ================= */

  const productList = q('#productList');   // danh sách sản phẩm
  const cartItems = q('#cartItems');       // danh sách món trong giỏ
  const cartEmpty = q('#cartEmpty');       // text "giỏ hàng trống"
  const cartSummary = q('#cartSummary');   // tổng tiền
  const subTotal = q('#subTotal');         // tạm tính
  const total = q('#totalAmount');         // tổng cộng
  const clearBtn = q('#clearCart');        // nút xóa tất cả
  const checkoutBtn = q('#checkout');      // nút thanh toán
  const cartMsg = q('#cartMsg');            // thông báo trạng thái

  /* ================= SỐ DƯ VÍ ================= */

  const balanceText = document.getElementById("balance");

  // Format tiền VN
  function formatVN(n){
    return n.toLocaleString("vi-VN") + " ₫";
  }

  // Load số dư từ sessionStorage
  function loadBalance() {
    const bal = Number(sessionStorage.getItem("balance") || 0);
    if (balanceText) balanceText.textContent = formatVN(bal);
  }

  loadBalance();

  /* ================= GIỎ HÀNG ================= */

  // Format tiền
  const fmt = n => n.toLocaleString('vi-VN') + ' ₫';

  // Lấy giỏ hàng từ sessionStorage
  const load = () =>
    JSON.parse(sessionStorage.getItem(KEY) || '[]');

  // Phát sự kiện khi giỏ hàng thay đổi (đếm số lượng)
  function dispatchCartChanged(items){
    try {
      const count = (items || load())
        .reduce((sum, item) => sum + (item.qty || 0), 0);

      window.dispatchEvent(
        new CustomEvent('cart:changed', {
          detail: { count }
        })
      );
    } catch(e){}
  }

  // Lưu giỏ hàng
  const save = items => {
    sessionStorage.setItem(KEY, JSON.stringify(items));
    dispatchCartChanged(items);
  };

  /* ================= RENDER GIỎ HÀNG ================= */

  const render = () => {
    const items = load();
    cartItems.innerHTML = '';

    // Nếu giỏ hàng trống
    if (!items.length) {
      cartEmpty.style.display = '';
      cartSummary.hidden = true;
      dispatchCartChanged(items);
      return;
    }

    cartEmpty.style.display = 'none';
    cartSummary.hidden = false;

    let subtotal = 0;

    // Render từng sản phẩm
    items.forEach(it => {
      subtotal += it.price * it.qty;

      const li = document.createElement('li');
      li.className = 'cart-item';
      li.dataset.id = it.id;

      li.innerHTML = `
        <div class="title">${escape(it.name)}</div>
        <div class="meta">
          <div class="qty" data-id="${it.id}">
            <button class="dec">−</button>
            <div class="count">${it.qty}</div>
            <button class="inc">+</button>
          </div>
          <div class="item-price">${fmt(it.price * it.qty)}</div>
          <button class="btn btn-secondary remove">✕</button>
        </div>
      `;

      cartItems.appendChild(li);
    });

    subTotal.textContent = fmt(subtotal);
    total.textContent = fmt(subtotal);

    dispatchCartChanged(items);
  };

  /* ================= THÊM SẢN PHẨM ================= */

  const add = (id, name, price) => {
    const items = load();
    const p = items.find(x => x.id === id);

    if (p) p.qty++;
    else items.push({ id, name, price: Number(price), qty: 1 });

    save(items);
    render();
    flash('Đã thêm vào giỏ');
  };

  /* ================= TĂNG / GIẢM SỐ LƯỢNG ================= */

  const changeQty = (id, delta) => {
    const items = load();
    const p = items.find(x => x.id === id);
    if (!p) return;

    p.qty += delta;

    if (p.qty <= 0)
      items.splice(items.findIndex(x => x.id === id), 1);

    save(items);
    render();
  };

  /* ================= XÓA ================= */

  const remove = id => {
    save(load().filter(x => x.id !== id));
    render();
  };

  const clearAll = () => {
    sessionStorage.removeItem(KEY);
    render();
    flash('Đã xóa tất cả');
  };

  /* ================= THANH TOÁN ================= */

  const checkout = () => {
    const items = load();
    if (!items.length) return flash('Giỏ hàng trống');

    // Chuyển sang trang thanh toán
    window.location.href = 'thanhtoan.html';
  };

  /* ================= THÔNG BÁO ================= */

  const flash = txt => {
    if (!cartMsg) return alert(txt);

    cartMsg.textContent = txt;
    cartMsg.hidden = false;
    cartMsg.classList.add('show');

    setTimeout(() => {
      cartMsg.hidden = true;
      cartMsg.classList.remove('show');
    }, 3000);
  };

  /* ================= CHỐNG XSS ================= */

  const escape = s =>
    String(s).replace(/[&<>"']/g, m => ({
      '&':'&amp;',
      '<':'&lt;',
      '>':'&gt;',
      '"':'&quot;',
      "'":'&#39;'
    }[m]));

  /* ================= EVENTS ================= */

  // Click thêm vào giỏ
  productList && productList.addEventListener('click', e => {
    const btn = e.target.closest('.add-to-cart');
    if (!btn) return;

    const p = btn.closest('.product');
    add(p.dataset.id, p.dataset.name, Number(p.dataset.price));
  });

  // Click tăng / giảm / xóa
  cartItems && cartItems.addEventListener('click', e => {
    const li = e.target.closest('.cart-item');
    if (!li) return;

    const id = li.dataset.id;

    if (e.target.closest('.inc')) changeQty(id, 1);
    if (e.target.closest('.dec')) changeQty(id, -1);
    if (e.target.closest('.remove')) remove(id);
  });

  clearBtn && clearBtn.addEventListener('click', clearAll);
  checkoutBtn && checkoutBtn.addEventListener('click', checkout);

  // Render khi load trang
  render();

})();
