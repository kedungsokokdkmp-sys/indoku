
/* =========================================
   DATA PRODUK KDKMP KEDUNGSOKO
========================================= */

const products = [

    // ===== PRODUK SUBSIDI =====

    {
        name: "Beras SPHP",
        image: "beras.jpeg",
        price: "Rp 59.000",
        unit: "Per 5 Kg",
        type: "subsidi",
        category: "pangan",
        label: "PRODUK PANGAN"
    },
    {
        name: "LPG 3 Kg",
        image: "lpg.jpg",
        price: "Rp 16.000",
        unit: "Per Tabung",
        type: "subsidi",
        category: "energi",
        label: "BAHAN BAKAR"
    },
    {
        name: "Minyak Kita",
        image: "minyak.jpeg",
        price: "Rp 15.700",
        unit: "Per 1 Liter",
        type: "subsidi",
        category: "minyak",
        label: "KEBUTUHAN POKOK"
    },
    {
        name: "Pupuk Urea",
        image: "urea.jpg",
        price: "Rp 1.800",
        unit: "Per Kg",
        type: "subsidi",
        category: "pupuk",
        label: "PUPUK PERTANIAN"
    },
    {
        name: "Pupuk NPK",
        image: "npk.jpg",
        price: "Rp 1.800",
        unit: "Per Kg",
        type: "subsidi",
        category: "pupuk",
        label: "PUPUK PERTANIAN"
    },

    // ===== PRODUK NON SUBSIDI =====

    {
        name: "Teh Pucuk",
        image: "teh.jpeg",
        price: "Rp 4.000",
        unit: "Per Botol",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Le Minerale",
        image: "le.jpeg",
        price: "Rp 3.000",
        unit: "Per Botol",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Cleo Mini",
        image: "cleom.jpg",
        price: "Rp 1.000",
        unit: "220 ML",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Cleo Sedang",
        image: "cleos.jpeg",
        price: "Rp 1.700",
        unit: "500 ML",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Cleo Besar",
        image: "cleob.jpeg",
        price: "Rp 3.000",
        unit: "1 Liter",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Nipis Madu",
        image: "nipismadu.jpeg",
        price: "Rp 5.000",
        unit: "1 Botol",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Hydro Plus",
        image: "hydro.jpg",
        price: "Rp 5.000",
        unit: "1 Botol",
        type: "non-subsidi",
        category: "minuman",
        label: "PRODUK MINUMAN"
    },
    {
        name: "Astor Singles",
        image: "astor.jpeg",
        price: "Rp 1.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Choki Choki Chococashew",
        image: "coki.jpeg",
        price: "Rp 1.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Slai Olai Strawberry",
        image: "Stros.jpeg",
        price: "Rp 2.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Slai Olai Blueberry",
        image: "BlueS.jpeg",
        price: "Rp 2.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Roma Malkist 105G",
        image: "RomaMAB.jpeg",
        price: "Rp 6.400",
        unit: "1 Bungkus",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Roma Malkist Sachet",
        image: "RomaMAM.jpg",
        price: "Rp 1.000",
        unit: "1 Sachet",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Roma Kelapa",
        image: "RomaKlpa.jpg",
        price: "Rp 9.400",
        unit: "1 Bungkus",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Beng Beng",
        image: "BBg.jpg",
        price: "Rp 2.500",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "SuperStar Triple Choco",
        image: "SuperStar.jpg",
        price: "Rp 1.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Better Vanila Cream",
        image: "better.jpg",
        price: "Rp 2.000",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK SNACK"
    },
    {
        name: "Permen Kopiko Susu",
        image: "kopikos.jpg",
        price: "Rp 9.800",
        unit: "Per 1 Bungkus",
        type: "non-subsidi",
        category: "snack",
        label: "PRODUK PERMEN"
    },
    {
        name: "Minyak Fortune",
        image: "fortune.jpeg",
        price: "Rp 20.800",
        unit: "Per 1 Liter",
        type: "non-subsidi",
        category: "minyak",
        label: "KEBUTUHAN POKOK"
    },
    {
        name: "Minyak Siip",
        image: "msiip.jpeg",
        price: "Rp 18.800",
        unit: "Per 1 Liter",
        type: "non-subsidi",
        category: "minyak",
        label: "KEBUTUHAN POKOK"
    },
    {
        name: "Wow Spageti Original",
        image: "wow.jpg",
        price: "Rp 2.500",
        unit: "Per 1 Pcs",
        type: "non-subsidi",
        category: "makanan",
        label: "PRODUK MAKANAN"
    },
    {
        name: "Mie Gelas Baso",
        image: "MiBaso.jpg",
        price: "Rp 10.000",
        unit: "Per 1 Renceng",
        type: "non-subsidi",
        category: "makanan",
        label: "PRODUK MAKANAN"
    },
    {
        name: "Mie Gelas Kari",
        image: "MiKari.jpg",
        price: "Rp 10.000",
        unit: "Per 1 Renceng",
        type: "non-subsidi",
        category: "makanan",
        label: "PRODUK MAKANAN"
    },
    {
        name: "Mie Gelas Soto",
        image: "MiSoto.jpg",
        price: "Rp 10.000",
        unit: "Per 1 Renceng",
        type: "non-subsidi",
        category: "makanan",
        label: "PRODUK MAKANAN"
    },
    {
        name: "Mie Gelas Ayam Bawang",
        image: "migelasA.jpeg",
        price: "Rp 10.000",
        unit: "Per 1 Renceng",
        type: "non-subsidi",
        category: "makanan",
        label: "PRODUK MAKANAN"
    }
];


/* =========================================
   MENAMPILKAN PRODUK
========================================= */

const productContainer =
    document.getElementById("productContainer");

const searchInput =
    document.getElementById("searchProduct");

const filterButtons =
    document.querySelectorAll(".filter-btn");

const emptyMessage =
    document.getElementById("emptyMessage");

const resultCount =
    document.getElementById("resultCount");

const totalProducts =
    document.getElementById("totalProducts");

let activeFilter = "semua";


function renderProducts() {

    const keyword = searchInput.value
        .toLowerCase()
        .trim();

    const filteredProducts = products.filter(product => {

        const matchSearch =
            product.name.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword) ||
            product.label.toLowerCase().includes(keyword);

        let matchFilter = true;

        if (activeFilter === "subsidi") {
            matchFilter = product.type === "subsidi";
        }

        else if (activeFilter === "non-subsidi") {
            matchFilter = product.type === "non-subsidi";
        }

        else if (activeFilter === "minuman") {
            matchFilter = product.category === "minuman";
        }

        else if (activeFilter === "minyak") {
            matchFilter = product.category === "minyak";
        }

        else if (activeFilter === "pupuk") {
            matchFilter = product.category === "pupuk";
        }

        return matchSearch && matchFilter;
    });


    productContainer.innerHTML = filteredProducts.map(product => {

        const labelClass =
            product.type === "subsidi"
                ? "product-label"
                : "product-label non-subsidi";

        const labelText =
            product.type === "subsidi"
                ? "SUBSIDI"
                : "NON SUBSIDI";

        return `
            <div class="col-6 col-md-4 col-lg-3">

                <article class="product-card">

                    <div class="product-image">

                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            loading="lazy"
                            onerror="this.onerror=null;this.src='gambar-tidak-tersedia.png';"
                        >

                        <span class="${labelClass}">
                            ${labelText}
                        </span>

                    </div>

                    <div class="product-info">

                        <small>${product.label}</small>

                        <h3>${product.name}</h3>

                        <p class="product-price">
                            ${product.price}
                        </p>

                        <p class="product-unit">
                            ${product.unit}
                        </p>

                    </div>

                </article>

            </div>
        `;

    }).join("");


    // INFORMASI JUMLAH
    resultCount.textContent =
        `Menampilkan ${filteredProducts.length} dari ${products.length} produk`;


    // PESAN PRODUK KOSONG
    emptyMessage.hidden =
        filteredProducts.length !== 0;
}


/* =========================================
   FILTER KATEGORI
========================================= */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        renderProducts();

    });

});


/* =========================================
   PENCARIAN PRODUK
========================================= */

searchInput.addEventListener("input", renderProducts);


/* =========================================
   RESET PENCARIAN DAN FILTER
========================================= */

document.getElementById("resetSearch")
    .addEventListener("click", () => {

        searchInput.value = "";

        activeFilter = "semua";

        filterButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter === "semua"
            );

        });

        renderProducts();

    });


/* =========================================
   TOTAL PRODUK
========================================= */

totalProducts.textContent = products.length;


/* =========================================
   TAMPILKAN PRODUK PERTAMA KALI
========================================= */

renderProducts();
