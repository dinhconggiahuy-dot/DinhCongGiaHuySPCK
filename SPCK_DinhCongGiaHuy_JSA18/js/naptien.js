/****************************************************
 * NAPTIEN.JS – TRANG NẠP TIỀN
 * - Hiển thị số dư hiện tại
 * - Nhập số tiền cần nạp
 * - Cập nhật số dư vào sessionStorage
 * - Quay lại trang chủ
 ****************************************************/

/* ================= HÀM ĐỊNH DẠNG TIỀN VN ================= */
/*
 * formatVN(n):
 * - Nhận vào 1 số
 * - Trả về chuỗi tiền tệ theo định dạng Việt Nam
 *   Ví dụ: 100000 → 100.000 ₫
 */
function formatVN(n){
    return n.toLocaleString('vi-VN') + ' ₫';
}

/* ================= LẤY / LƯU SỐ DƯ ================= */
/*
 * getBal():
 * - Lấy số dư từ sessionStorage
 * - Nếu chưa có thì mặc định = 0
 */
function getBal(){
    return Number(sessionStorage.getItem('balance') || 0);
}

/*
 * setBal(v):
 * - Lưu số dư mới vào sessionStorage
 */
function setBal(v){
    sessionStorage.setItem('balance', String(v));
}

/* ================= LẤY CÁC PHẦN TỬ HTML ================= */
const bal = document.getElementById('bal');       // hiển thị số dư
const amt = document.getElementById('amt');       // ô nhập tiền
const msg = document.getElementById('msg');       // thông báo
const addBtn = document.getElementById('btnAdd'); // nút nạp tiền
const backBtn = document.getElementById('backBtn'); // nút quay lại

/* ================= HIỂN THỊ SỐ DƯ BAN ĐẦU ================= */
/*
 * Khi load trang:
 * - Lấy số dư hiện tại
 * - Hiển thị ra giao diện
 */
bal.textContent = formatVN(getBal());

/* ================= XỬ LÝ NÚT NẠP TIỀN ================= */
/*
 * Khi bấm nút "Nạp tiền":
 * - Lấy số tiền người dùng nhập
 * - Kiểm tra hợp lệ (> 0)
 * - Cộng vào số dư hiện tại
 * - Lưu lại sessionStorage
 * - Hiển thị thông báo thành công
 */
addBtn.addEventListener('click', () => {
    const value = Number(amt.value);

    // Kiểm tra dữ liệu nhập
    if (!value || value <= 0) {
        alert("Nhập số tiền hợp lệ");
        return;
    }

    // Cập nhật số dư mới
    const newBal = getBal() + value;
    setBal(newBal);

    // Cập nhật giao diện
    bal.textContent = formatVN(newBal);

    // Hiển thị thông báo
    msg.textContent = "Đã nạp " + formatVN(value);
    msg.classList.add("show");

    // Xóa ô nhập
    amt.value = "";
});

/* ================= NÚT QUAY LẠI TRANG CHỦ ================= */
/*
 * Khi bấm "Quay lại":
 * - Chuyển về trang home.html
 */
backBtn.addEventListener("click", () => {
    window.location.href = "home.html";
});
