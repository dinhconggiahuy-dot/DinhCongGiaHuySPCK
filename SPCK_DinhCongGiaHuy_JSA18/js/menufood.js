/****************************************************
 * MENUFOOD.JS – TRANG MENU MÓN ĂN (SEAFOOD)
 * - Gọi API TheMealDB
 * - Hiển thị danh sách món ăn
 * - Xem chi tiết món
 * - Nút mua → chuyển sang trang giỏ hàng
 ****************************************************/

console.log("JS đã load");

/* ================= LOAD DANH SÁCH MÓN ================= */
/*
 * loadProducts():
 * - Gọi API TheMealDB
 * - Lấy danh sách món ăn thuộc category Seafood
 * - Sau khi lấy xong thì render ra giao diện
 */
async function loadProducts() {
    try {
        const response = await fetch(
            'https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood'
        );
        const data = await response.json();

        // Gọi hàm render danh sách món ăn
        renderProductList(data.meals);
    } catch (error) {
        console.error(error);
        document.getElementById('product-list').innerHTML =
            '<p style="color:red">Không tải được món ăn</p>';
    }
}

/* ================= RENDER DANH SÁCH ================= */
/*
 * renderProductList(meals):
 * - Nhận danh sách món ăn từ API
 * - Tạo từng thẻ món ăn (product-card)
 * - Gắn nút xem chi tiết và mua
 */
function renderProductList(meals) {
    const listDiv = document.getElementById('product-list');
    listDiv.innerHTML = '';

    meals.forEach(meal => {
        const id = meal.idMeal;              // ID món
        const title = meal.strMeal;          // Tên món
        const image = meal.strMealThumb;     // Ảnh món

        // Giá giả (random để demo bán hàng)
        const price = Math.floor(Math.random() * 20) + 10;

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

    /* ===== SỰ KIỆN XEM CHI TIẾT ===== */
    document.querySelectorAll('.detail-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            showDetail(btn.dataset.id);
        });
    });

    /* ===== SỰ KIỆN MUA → CHUYỂN TRANG ===== */
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.dataset.name;
            const price = btn.dataset.price;

            // Lưu món đang mua để trang giỏ hàng sử dụng
            localStorage.setItem("checkoutItem", JSON.stringify({
                name,
                price
            }));

            // Chuyển sang trang giỏ hàng
            window.location.href = "hang.html";
        });
    });
}

/* ================= XEM CHI TIẾT MÓN ================= */
/*
 * showDetail(id):
 * - Gọi API lấy chi tiết món ăn theo id
 * - Hiển thị hình ảnh + hướng dẫn nấu
 */
async function showDetail(id) {
    const detailDiv = document.getElementById('product-detail');
    detailDiv.innerHTML = '<p>Đang tải chi tiết...</p>';

    try {
        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await response.json();

        if (!data.meals) {
            detailDiv.innerHTML = '<p>Không tìm thấy món ăn</p>';
            return;
        }

        const meal = data.meals[0];

        detailDiv.innerHTML = `
            <div style="display:flex; gap:20px;">
                <img src="${meal.strMealThumb}" style="width:200px">
                <div>
                    <h3>${meal.strMeal}</h3>
                    <p>${meal.strInstructions}</p>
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

/* ================= KHỞI ĐỘNG TRANG ================= */
/*
 * Khi load trang:
 * - Gọi loadProducts để hiển thị danh sách món ăn
 */
loadProducts();
 