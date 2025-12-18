function formatVN(n){ return n.toLocaleString('vi-VN') + ' ₫'; }
function getBal(){ return Number(sessionStorage.getItem('balance') || 0); }
function setBal(v){ sessionStorage.setItem('balance', String(v)); }

const bal = document.getElementById('bal');
const amt = document.getElementById('amt');
const msg = document.getElementById('msg');
const addBtn = document.getElementById('btnAdd');
const backBtn = document.getElementById('backBtn');

bal.textContent = formatVN(getBal());

addBtn.addEventListener('click', () => {
    const value = Number(amt.value);
    if (!value || value <= 0) {
        alert("Nhập số tiền hợp lệ");
        return;
    }
    const newBal = getBal() + value;
    setBal(newBal);
    bal.textContent = formatVN(newBal);
    msg.textContent = "Đã nạp " + formatVN(value);
    msg.classList.add("show");
    amt.value = "";
});

backBtn.addEventListener("click", () => {
    window.location.href = "home.html";
});
