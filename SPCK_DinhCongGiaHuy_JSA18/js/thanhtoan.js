// Lấy số dư hiện tại
function getBalance() {
    return Number(sessionStorage.getItem("balance") || 0);
}

// Lưu số dư
function setBalance(v) {
    sessionStorage.setItem("balance", String(v));
}

// Lấy tổng tiền từ giỏ hàng
function getCartTotal() {
    const items = JSON.parse(sessionStorage.getItem("cart.items") || "[]");
    let total = 0;
    items.forEach(i => total += i.price * i.qty);
    return total;
}

// Xử lý thanh toán
document.querySelector(".btn-primary").addEventListener("click", () => {
    const total = getCartTotal();
    const bal = getBalance();

    if (total === 0) {
        alert("Giỏ hàng trống! Không thể thanh toán.");
        return;
    }

    if (bal < total) {
        alert("Số dư không đủ! Vui lòng nạp thêm tiền.");
        return;
    }

    // Trừ tiền
    setBalance(bal - total);

    // Xóa giỏ hàng
    sessionStorage.removeItem("cart.items");

    alert("Thanh toán thành công!");
    window.location.href = "home.html";
});

// Nút quay lại
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector(".btn-secondary");
    if (btn) {
        btn.addEventListener("click", () => {
            // Quay lại trang trước
            history.back();
        });
    }
});

