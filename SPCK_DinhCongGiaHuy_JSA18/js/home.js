// ==================== HIỆN MENU MOBILE ====================
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle) {
    toggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });
}

// ==================== QUẢN LÝ SỐ DƯ ====================
function formatVN(n) {
    return n.toLocaleString("vi-VN") + " ₫";
}

function getBalance() {
    const raw = sessionStorage.getItem("balance");
    const v = raw ? Number(raw) : 0;
    return isNaN(v) ? 0 : v;
}

function updateBalanceDisplay() {
    const el = document.getElementById("balanceAmount");
    if (el) {
        el.textContent = formatVN(getBalance());
    }
}

updateBalanceDisplay();

// ==================== NÚT NẠP TIỀN ====================
const topUpBtn = document.getElementById("topUpBtn");

if (topUpBtn) {
    topUpBtn.addEventListener("click", () => {
        console.log("Đi tới trang nạp tiền...");
        window.location.href = "naptien.html";   // ⭐⭐ ĐƯỜNG DẪN ĐÚNG ⭐⭐
    });
}

// ==================== GIỎ HÀNG HIỂN THỊ SỐ LƯỢNG ====================
(function(){
    const KEY = 'cart.items';
    const badge = document.getElementById('cartCount');

    function readCount(){
        try {
            const items = JSON.parse(sessionStorage.getItem(KEY) || '[]');
            return items.reduce((s,i)=>s + (i.qty||0), 0);
        } catch(e){ return 0; }
    }

    function updateBadge(n){
        if (!badge) return;
        badge.textContent = n > 0 ? String(n) : '0';
        badge.style.display = n > 0 ? 'inline-block' : 'none';
    }

    updateBadge(readCount());

    window.addEventListener('cart:changed', (e) => {
        const n = (e.detail && e.detail.count) || readCount();
        updateBadge(n);
    });
})();
