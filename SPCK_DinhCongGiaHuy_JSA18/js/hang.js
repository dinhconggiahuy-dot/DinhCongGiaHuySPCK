(() => {
  const KEY = 'cart.items';
  const q = sel => document.querySelector(sel);

  const productList = q('#productList');
  const cartItems = q('#cartItems');
  const cartEmpty = q('#cartEmpty');
  const cartSummary = q('#cartSummary');
  const subTotal = q('#subTotal');
  const total = q('#totalAmount');
  const clearBtn = q('#clearCart');
  const checkoutBtn = q('#checkout');
  const cartMsg = q('#cartMsg');

  // HIỂN THỊ SỐ DƯ VÍ
  const balanceText = document.getElementById("balance");

  function formatVN(n){ return n.toLocaleString("vi-VN") + " ₫"; }

  function loadBalance() {
    const bal = Number(sessionStorage.getItem("balance") || 0);
    if (balanceText) balanceText.textContent = formatVN(bal);
  }

  loadBalance();

  // GIỎ HÀNG
  const fmt = n => n.toLocaleString('vi-VN') + ' ₫';
  const load = () => JSON.parse(sessionStorage.getItem(KEY) || '[]');

  function dispatchCartChanged(items){
    try {
      const count = (items || load()).reduce((s,i)=>s + (i.qty||0), 0);
      window.dispatchEvent(new CustomEvent('cart:changed', { detail: { count } }));
    } catch(e){}
  }

  const save = items => {
    sessionStorage.setItem(KEY, JSON.stringify(items));
    dispatchCartChanged(items);
  };

  const render = () => {
    const items = load();
    cartItems.innerHTML = '';
    if (!items.length) {
      cartEmpty.style.display = '';
      cartSummary.hidden = true;
      dispatchCartChanged(items);
      return;
    }

    cartEmpty.style.display = 'none';
    cartSummary.hidden = false;

    let subtotal = 0;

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
          <button class="btn btn-secondary remove" title="Xóa">✕</button>
        </div>
      `;

      cartItems.appendChild(li);
    });

    subTotal.textContent = fmt(subtotal);
    total.textContent = fmt(subtotal);

    dispatchCartChanged(items);
  };

  const add = (id, name, price) => {
    const items = load();
    const p = items.find(x => x.id === id);

    if (p) p.qty++;
    else items.push({ id, name, price: Number(price), qty: 1 });

    save(items);
    render();
    flash('Đã thêm vào giỏ');
  };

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

  const remove = id => {
    save(load().filter(x => x.id !== id));
    render();
  };

  const clearAll = () => {
    sessionStorage.removeItem(KEY);
    render();
    flash('Đã xóa tất cả');
  };

  const checkout = () => {
    const items = load();
    if (!items.length) return flash('Giỏ hàng trống');

    // CHUYỂN TRANG THANH TOÁN
    window.location.href = 'thanhtoan.html';
  };

  const flash = txt => {
    if (!cartMsg) return alert(txt);

    cartMsg.textContent = txt;
    cartMsg.hidden = false;
    cartMsg.classList.add('show');

    setTimeout(() => {
      cartMsg.classList.remove('show');
      cartMsg.hidden = true;
    }, 3000);
  };

  const escape = s =>
    String(s).replace(/[&<>"']/g, m => ({
      '&':'&amp;',
      '<':'&lt;',
      '>':'&gt;',
      '"':'&quot;',
      "'":'&#39;'
    }[m]));

  // EVENTS
  productList && productList.addEventListener('click', e => {
    const btn = e.target.closest('.add-to-cart');
    if (!btn) return;

    const p = btn.closest('.product');
    add(p.dataset.id, p.dataset.name, Number(p.dataset.price));
  });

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

  render();
})();
