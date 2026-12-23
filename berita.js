
// ==============================
// MENU NAVIGASI HP
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("show");

        const isOpen = navMenu.classList.contains("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", function () {
            navMenu.classList.remove("show");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// ==============================
// PENCARIAN DAN FILTER BERITA
// ==============================

const searchInput = document.getElementById("searchNews");
const filterButtons = document.querySelectorAll(".filter-btn");
const newsCards = document.querySelectorAll(".news-card");
const emptyMessage = document.getElementById("emptyMessage");

let activeFilter = "semua";

function filterNews() {
    const keyword = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    newsCards.forEach(card => {
        const title = (card.dataset.title || "").toLowerCase();
        const category = (card.dataset.category || "").toLowerCase();
        const content = card.textContent.toLowerCase();

        const matchesSearch =
            title.includes(keyword) || content.includes(keyword);

        const matchesFilter =
            activeFilter === "semua" ||
            activeFilter === category;

        const show = matchesSearch && matchesFilter;

        card.style.display = show ? "" : "none";

        if (show) visibleCount++;
    });

    if (emptyMessage) {
        emptyMessage.style.display =
            visibleCount === 0 ? "block" : "none";
    }
}


// PENCARIAN

if (searchInput) {
    searchInput.addEventListener("input", filterNews);
}


// FILTER KATEGORI

filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");
        activeFilter = this.dataset.filter.toLowerCase();

        filterNews();
    });
});


// JALANKAN PERTAMA KALI

filterNews();
