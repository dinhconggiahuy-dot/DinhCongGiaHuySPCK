/****************************************************
 * MENUDRINK.JS – TRANG MENU NƯỚC UỐNG
 * - Load dữ liệu từ CocktailDB API
 * - Hiển thị danh sách đồ uống
 * - Xem chi tiết đồ uống
 * - Nút mua → chuyển sang trang giỏ hàng
 ****************************************************/

console.log("Drink JS đã load");

/* ================= LOAD DANH SÁCH NƯỚC ================= */
/*
 * Hàm loadDrinks:
 * - Gọi API cocktaildb
 * - Lấy danh sách đồ uống theo category Cocktail
 */
async function loadDrinks() {
    try {
        const response = await fetch(
            'https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Cocktail'
        );
        const data = await response.json();

        // Render danh sách đồ uống
        renderDrinkList(data.drinks);
    } catch (error) {
        console.error(error);
        document.getElementById('product-list').innerHTML =
            '<p style="color:red">Không tải được đồ uống</p>';
    }
}

/* ================= RENDER DANH SÁCH ================= */
/*
 * renderDrinkList:
 * - Nhận mảng drinks
 * - Tạo card HTML cho từng đồ uống
 * - Gắn nút xem chi tiết & mua
 */
function renderDrinkList(drinks) {
    const listDiv = document.getElementById('product-list');
    listDiv.innerHTML = '';

    drinks.forEach(drink => {
        const id = drink.idDrink;
        const title = drink.strDrink;
        const image = drink.strDrinkThumb;

        // Giá giả (random để demo)
        const price = Math.floor(Math.random() * 10) + 5;

        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <img src="${image}" alt="${title}">
            <div>
                <h3>${title}</h3>
                <p><strong>Giá:</strong> $${price}</p>

                <!-- Nút xem chi tiết -->
                <button class="detail-btn" data-id="${id}">
                    Xem chi tiết
                </button>

                <!-- Nút mua -->
                <button class="buy-btn"
                        data-name="${title}"
                        data-price="${price}">
                    🛒 Mua
                </button>
            </div>
        `;

        listDiv.appendChild(card);
    });

    /* ===== GẮN SỰ KIỆN XEM CHI TIẾT ===== */
    document.querySelectorAll('.detail-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            showDrinkDetail(btn.dataset.id);
        });
    });

    /* ===== GẮN SỰ KIỆN MUA ===== */
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.dataset.name;
            const price = btn.dataset.price;

            // Chuyển sang trang giỏ hàng
            window.location.href =
              `hang.html?name=${encodeURIComponent(name)}&price=${price}`;
        });
    });
}

/* ================= CHI TIẾT ĐỒ UỐNG ================= */
/*
 * showDrinkDetail:
 * - Gọi API theo idDrink
 * - Hiển thị ảnh + hướng dẫn pha
 */
async function showDrinkDetail(id) {
    const detailDiv = document.getElementById('product-detail');
    detailDiv.innerHTML = '<p>Đang tải chi tiết...</p>';

    try {
        const response = await fetch(
            `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await response.json();

        if (!data.drinks) {
            detailDiv.innerHTML = '<p>Không tìm thấy đồ uống</p>';
            return;
        }

        const drink = data.drinks[0];

        detailDiv.innerHTML = `
            <div style="display:flex; gap:20px;">
                <img src="${drink.strDrinkThumb}" style="width:200px">
                <div>
                    <h3>${drink.strDrink}</h3>
                    <p><strong>Cách pha:</strong></p>
                    <p>${drink.strInstructions}</p>
                </div>
            </div>
        `;

        // Cuộn xuống phần chi tiết
        detailDiv.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
        console.error(err);
        detailDiv.innerHTML = '<p>Lỗi tải chi tiết</p>';
    }
}

/* ================= GIỎ HÀNG + SỐ DƯ (DEMO) ================= */

/*
 * cart:
 * - Lấy giỏ hàng từ localStorage
 * - Dùng để hiển thị số lượng (demo)
 */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* Hiển thị số lượng giỏ hàng */
function updateCartCount() {
    const el = document.getElementById("cartCount");
    if (el) el.textContent = cart.length;
}

/*
 * balance:
 * - Lấy số dư từ localStorage
 * - Mặc định 100 nếu chưa có
 */
let balance = Number(localStorage.getItem("balance")) || 100;

/* Cập nhật số dư lên header */
function updateBalance() {
    const el = document.getElementById("balanceAmount");
    if (el) el.textContent = balance + " ₫";
    localStorage.setItem("balance", balance);
}

/* Nút nạp tiền */
document.getElementById("topUpBtn")?.addEventListener("click", () => {
    const amount = Number(prompt("Nhập số tiền cần nạp:"));
    if (amount > 0) {
        balance += amount;
        updateBalance();
    }
});

/* ================= KHỞI ĐỘNG TRANG ================= */
updateCartCount();
updateBalance();
loadDrinks();
