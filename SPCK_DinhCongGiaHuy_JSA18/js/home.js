/****************************************************
 * MENU MOBILE (RESPONSIVE)
 * → Dùng cho giao diện điện thoại
 ****************************************************/

// Nút ☰ menu
const toggle = document.querySelector('.menu-toggle');

// Thanh điều hướng
const nav = document.querySelector('.nav');

// Khi bấm nút menu
if (toggle) {
    toggle.addEventListener('click', () => {
        // Thêm / xóa class "open" để hiện menu
        nav.classList.toggle('open');
    });
}

/****************************************************
 * QUẢN LÝ SỐ DƯ (HEADER)
 ****************************************************/

// Format tiền Việt Nam
function formatVN(n) {
    return n.toLocaleString("vi-VN") + " ₫";
}

// Lấy số dư từ sessionStorage
function getBalance() {
    const raw = sessionStorage.getItem("balance");
    const v = raw ? Number(raw) : 0;

    // Tránh lỗi NaN
    return isNaN(v) ? 0 : v;
}

// Cập nhật số dư lên giao diện
function updateBalanceDisplay() {
    const el = document.getElementById("balanceAmount");
    if (el) {
        el.textContent = formatVN(getBalance());
    }
}

// Gọi khi load trang
updateBalanceDisplay();

/****************************************************
 * NÚT NẠP TIỀN
 ****************************************************/

const topUpBtn = document.getElementById("topUpBtn");

if (topUpBtn) {
    topUpBtn.addEventListener("click", () => {
        console.log("Đi tới trang nạp tiền...");

        // Chuyển sang trang nạp tiền
        window.location.href = "naptien.html";
    });
}

/****************************************************
 * GIỎ HÀNG – HIỂN THỊ SỐ LƯỢNG (HEADER)
 ****************************************************/

(function(){

    // Key lưu giỏ hàng
    const KEY = 'cart.items';

    // Badge hiển thị số lượng
    const badge = document.getElementById('cartCount');

    // Đọc số lượng sản phẩm trong giỏ
    function readCount(){
        try {
            const items = JSON.parse(sessionStorage.getItem(KEY) || '[]');

            // Cộng tổng qty
            return items.reduce((sum, item) => sum + (item.qty || 0), 0);
        } catch(e){
            return 0;
        }
    }

    // Cập nhật số lên icon giỏ hàng
    function updateBadge(n){
        if (!badge) return;

        badge.textContent = n > 0 ? String(n) : '0';

        // Nếu có sản phẩm thì hiện badge
        badge.style.display = n > 0 ? 'inline-block' : 'none';
    }

    // Khi load trang
    updateBadge(readCount());

    // Lắng nghe sự kiện giỏ hàng thay đổi
    window.addEventListener('cart:changed', (e) => {
        const n = (e.detail && e.detail.count) || readCount();
        updateBadge(n);
    });

})();
