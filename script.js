
document.addEventListener("DOMContentLoaded", function () {

    /* LANGUAGE SWITCHER */

    const languageButton = document.getElementById("language-toggle");

    let refreshShopProducts = null;
    let refreshPurchaseNotice = null;

    function setLanguage(language) {

        localStorage.setItem("tfsjumps-language", language);
        document.documentElement.lang = language;

        // Traducem elementele HTML care au data-ro si data-en
        document.querySelectorAll("[data-ro][data-en]").forEach(element => {
            element.innerHTML = element.getAttribute("data-" + language);
        });

        // Traducem placeholder-ele campurilor de cautare si pret
        document.querySelectorAll("[data-ro-placeholder][data-en-placeholder]").forEach(element => {
            element.placeholder = element.getAttribute("data-" + language + "-placeholder");
        });

        // Butonul afiseaza limba in care putem schimba
        if (languageButton) {
            languageButton.textContent = language === "ro" ? "EN" : "RO";
        }

        // Actualizam si produsele generate din JavaScript
        if (refreshShopProducts) {
            refreshShopProducts();
        }

        // Actualizam si fereastra BUY daca este deschisa
        if (refreshPurchaseNotice) {
            refreshPurchaseNotice();
        }
    }

    const savedLanguage = localStorage.getItem("tfsjumps-language") || "ro";

    setLanguage(savedLanguage);

    if (languageButton) {
        languageButton.addEventListener("click", function () {
            const currentLanguage = document.documentElement.lang;
            const newLanguage = currentLanguage === "ro" ? "en" : "ro";

            setLanguage(newLanguage);
        });
    }


    /* SCROLL ANIMATIONS */

    const animatedElements = document.querySelectorAll(
        ".content-section, .detail-section, .experience-section, .booking-section, .aff-section, .dropzone-contact, .about-mission, .service-card, .experience-card, .dropzone-detail, .about-value-card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.05
        });

        animatedElements.forEach(element => {
            element.classList.add("hidden");
            observer.observe(element);
        });

    } else {

        animatedElements.forEach(element => {
            element.classList.add("show");
        });

    }


    /* SKYSHOP PRODUCTS */

    const shopProducts = [

        {
            name: "AirFlow Main Canopy",
            category: "parachutes",
            price: 18500,
            typeEn: "PARACHUTES",
            typeRo: "PARAȘUTE",
            descriptionRo: "Parașută principală pentru parașutism, cu design sportiv.",
            descriptionEn: "Main skydiving canopy with a sporty design.",
            image: "images/main-canopy.jpg"
        },

        {
            name: "SafeLanding Reserve Canopy",
            category: "reserve",
            price: 9500,
            typeEn: "RESERVE SYSTEMS",
            typeRo: "SISTEME DE REZERVĂ",
            descriptionRo: "Parașută de rezervă pentru configurații de parașutism.",
            descriptionEn: "Reserve parachute for skydiving setups.",
            image: "images/reserve-canopy.jpg"
        },

        {
            name: "VectorPack Container System",
            category: "containers",
            price: 18000,
            typeEn: "CONTAINERS",
            typeRo: "CONTAINERE",
            descriptionRo: "Sistem de container pentru echipamentul de parașutism.",
            descriptionEn: "Container system for skydiving equipment.",
            image: "images/container-system.jpg"
        },

        {
            name: "SkyFit Harness System",
            category: "containers",
            price: 6200,
            typeEn: "CONTAINERS",
            typeRo: "CONTAINERE",
            descriptionRo: "Sistem de ham cu design ergonomic.",
            descriptionEn: "Ergonomically designed harness system.",
            image: "images/harness-system.jpg"
        },

        {
            name: "AeroFlex Pro Jumpsuit",
            category: "combinezoane",
            price: 1500,
            typeEn: "JUMP SUITS",
            typeRo: "COMBINEZOANE",
            descriptionRo: "Combinezon tehnic pentru parașutism.",
            descriptionEn: "Technical jumpsuit designed for skydiving.",
            image: "images/pro-jumpsuit.jpg"
        },

        {
            name: "FreeFall Jumpsuit",
            category: "combinezoane",
            price: 2000,
            typeEn: "JUMP SUITS",
            typeRo: "COMBINEZOANE",
            descriptionRo: "Combinezon sportiv pentru disciplina freefly.",
            descriptionEn: "Sport jumpsuit designed for freefly skydiving.",
            image: "images/freefly-jumpsuit.jpg"
        },

        {
            name: "ThermoFlight Base Layer",
            category: "bluze",
            price: 250,
            typeEn: "THERMAL WEAR",
            typeRo: "ÎMBRĂCĂMINTE TERMICĂ",
            descriptionRo: "Bluză termică pentru confort în timpul activităților outdoor.",
            descriptionEn: "Thermal top for comfort during outdoor activities.",
            image: "images/thermal-top.jpg"
        },

        {
            name: "ThermoFlight Technical Pants",
            category: "pantaloni",
            price: 1100,
            typeEn: "THERMAL WEAR",
            typeRo: "ÎMBRĂCĂMINTE TERMICĂ",
            descriptionRo: "Pantaloni tehnici pentru activități outdoor.",
            descriptionEn: "Technical pants designed for outdoor activities.",
            image: "images/thermal-pants.jpg"
        },

        {
            name: "AeroShield Full-Face Helmet",
            category: "fullface",
            price: 2865,
            typeEn: "HELMETS",
            typeRo: "CĂȘTI",
            descriptionRo: "Cască de protecție full face, cu vizieră.",
            descriptionEn: "Full-face protective helmet with a visor.",
            image: "images/fullface-helmet.jpg"
        },

        {
            name: "AeroShield Open-Face Helmet",
            category: "openface",
            price: 1400,
            typeEn: "HELMETS",
            typeRo: "CĂȘTI",
            descriptionRo: "Cască open face pentru parașutism.",
            descriptionEn: "Open-face helmet designed for skydiving.",
            image: "images/openface-helmet.jpg"
        },

        {
            name: "SkyTrack Digital Altimeter",
            category: "digital",
            price: 1300,
            typeEn: "ALTIMETERS",
            typeRo: "ALTIMETRE",
            descriptionRo: "Altimetru digital cu afișaj electronic.",
            descriptionEn: "Digital altimeter with an electronic display.",
            image: "images/digital-altimeter.jpg"
        },

        {
            name: "SkyTrack Analog Altimeter",
            category: "analog",
            price: 650,
            typeEn: "ALTIMETERS",
            typeRo: "ALTIMETRE",
            descriptionRo: "Altimetru analogic cu cadran ușor de citit.",
            descriptionEn: "Analog altimeter with an easy-to-read dial.",
            image: "images/analog-altimeter.jpg"
        },

        {
            name: "SkyGrip Pro Gloves",
            category: "gloves",
            price: 175,
            typeEn: "GLOVES",
            typeRo: "MĂNUȘI",
            descriptionRo: "Mănuși pentru confort și protecție în timpul salturilor.",
            descriptionEn: "Gloves for comfort and protection during jumps.",
            image: "images/skygrip-gloves.jpg"
        },

        {
            name: "ClearView Sky Goggles",
            category: "goggles",
            price: 179,
            typeEn: "GOGGLES",
            typeRo: "OCHELARI",
            descriptionRo: "Ochelari de protecție pentru activități de parașutism.",
            descriptionEn: "Protective goggles designed for skydiving activities.",
            image: "images/clearview-goggles.jpg"
        },

        {
            name: "SkyPack Gear Bag",
            category: "bags",
            price: 500,
            typeEn: "ACCESSORIES",
            typeRo: "ACCESORII",
            descriptionRo: "Geantă pentru transportul echipamentului.",
            descriptionEn: "Bag designed for carrying your equipment.",
            image: "images/sky-gear-bag.jpg"
        },

        {
            name: "JumpLog Skydiving Logbook",
            category: "logbooks",
            price: 120,
            typeEn: "ACCESSORIES",
            typeRo: "ACCESORII",
            descriptionRo: "Jurnal pentru evidența salturilor și a experiențelor.",
            descriptionEn: "Logbook for recording jumps and experiences.",
            image: "images/skydiving-logbook.jpg"
        },

        {
            name: "TFSJUMPS Classic T-Shirt",
            category: "shirts",
            price: 120,
            typeEn: "STREETWEAR",
            typeRo: "ÎMBRĂCĂMINTE CASUAL",
            descriptionRo: "Tricou casual cu identitatea vizuală TFSJUMPS.",
            descriptionEn: "Casual T-shirt featuring the TFSJUMPS visual identity.",
            image: "images/tshirt.jpg"
        },

        {
            name: "TFSJUMPS Flight Hoodie",
            category: "hoodies",
            price: 250,
            typeEn: "STREETWEAR",
            typeRo: "ÎMBRĂCĂMINTE CASUAL",
            descriptionRo: "Hanorac casual TFSJUMPS.",
            descriptionEn: "Casual TFSJUMPS hoodie.",
            image: "images/hoodie.jpg"
        },

        {
            name: "TFSJUMPS Classic Cap",
            category: "caps",
            price: 80,
            typeEn: "STREETWEAR",
            typeRo: "ÎMBRĂCĂMINTE CASUAL",
            descriptionRo: "Șapcă personalizată cu identitatea TFSJUMPS.",
            descriptionEn: "Custom cap featuring the TFSJUMPS identity.",
            image: "images/cap.jpg"
        }

    ];


    /* PRODUCT CATEGORY GROUPS */

    const categoryGroups = {
        equipment: ["parachutes", "containers", "reserve"],
        jumpsuits: ["combinezoane", "bluze", "pantaloni"],
        helmets: ["fullface", "openface"],
        altimeters: ["digital", "analog"],
        accessories: ["gloves", "goggles", "bags", "logbooks"],
        streetwear: ["shirts", "hoodies", "caps"]
    };


    /* SHOP ELEMENTS */

    const productGrid = document.getElementById("product-grid");

    if (productGrid) {

        const categoryButtons = document.querySelectorAll(
            ".category-button, .subcategory-button"
        );

        const searchInput = document.getElementById("product-search");
        const sortSelect = document.getElementById("sort-products");
        const maxPriceInput = document.getElementById("max-price");
        const productCount = document.getElementById("product-count");
        const categoryTitle = document.getElementById("category-title");

        let selectedCategory = "all";


        /* DISPLAY PRODUCTS */

        function displayProducts() {

            const language = document.documentElement.lang || "ro";

            let products = [...shopProducts];

            /* CATEGORY FILTER */

            if (selectedCategory !== "all") {

                const group = categoryGroups[selectedCategory];

                products = products.filter(product =>
                    group
                        ? group.includes(product.category)
                        : product.category === selectedCategory
                );
            }


            /* SEARCH FILTER */

            const searchText = searchInput
                ? searchInput.value.toLowerCase().trim()
                : "";

            if (searchText) {

                products = products.filter(product => {

                    const description = language === "ro"
                        ? product.descriptionRo
                        : product.descriptionEn;

                    const type = language === "ro"
                        ? product.typeRo
                        : product.typeEn;

                    return (
                        product.name.toLowerCase().includes(searchText) ||
                        type.toLowerCase().includes(searchText) ||
                        description.toLowerCase().includes(searchText)
                    );
                });
            }


            /* PRICE FILTER */

            if (maxPriceInput && maxPriceInput.value.trim() !== "") {

                const maxPrice = Number(maxPriceInput.value);

                if (Number.isFinite(maxPrice) && maxPrice >= 0) {

                    products = products.filter(product =>
                        product.price <= maxPrice
                    );
                }
            }


            /* SORT PRODUCTS */

            if (sortSelect) {

                switch (sortSelect.value) {

                    case "low":
                        products.sort((a, b) => a.price - b.price);
                        break;

                    case "high":
                        products.sort((a, b) => b.price - a.price);
                        break;

                    case "name":
                        products.sort((a, b) => a.name.localeCompare(b.name));
                        break;
                }
            }


            /* UPDATE CATEGORY TITLE */

            if (categoryTitle) {

                const activeCategoryButton = document.querySelector(
                    `.category-button[data-category="${selectedCategory}"], .subcategory-button[data-category="${selectedCategory}"]`
                );

                if (activeCategoryButton) {
                    categoryTitle.textContent =
                        activeCategoryButton.textContent.trim().toUpperCase();
                }
            }


            /* UPDATE PRODUCT COUNT */

            if (productCount) {

                if (language === "ro") {
                    productCount.textContent =
                        products.length + (products.length === 1
                            ? " produs găsit"
                            : " produse găsite");
                } else {
                    productCount.textContent =
                        products.length + (products.length === 1
                            ? " product found"
                            : " products found");
                }
            }


            /* CLEAR PRODUCT GRID */

            productGrid.innerHTML = "";


            /* EMPTY RESULTS */

            if (products.length === 0) {

                const emptyMessage = document.createElement("p");
                emptyMessage.className = "no-products";

                emptyMessage.textContent = language === "ro"
                    ? "Nu am găsit produse în această categorie."
                    : "No products found in this category.";

                productGrid.appendChild(emptyMessage);

                return;
            }


            /* GENERATE PRODUCT CARDS */

            products.forEach(product => {

                const card = document.createElement("article");
                card.className = "product-card";

                const productType = language === "ro"
                    ? product.typeRo
                    : product.typeEn;

                const productDescription = language === "ro"
                    ? product.descriptionRo
                    : product.descriptionEn;

                const buyText = language === "ro"
                    ? "CUMPĂRĂ"
                    : "BUY";

                card.innerHTML = `
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                    </div>

                    <div class="product-info">
                        <span class="product-category">${productType}</span>
                        <h3>${product.name}</h3>
                        <p>${productDescription}</p>
                        <strong>${product.price.toLocaleString("ro-RO")} LEI</strong>

                        <button class="product-button" type="button">
                            ${buyText}
                        </button>
                    </div>
                `;

                productGrid.appendChild(card);
            });
        }


        // Facem functia disponibila pentru schimbarea limbii
        refreshShopProducts = displayProducts;


        /* CATEGORY BUTTONS */

        categoryButtons.forEach(button => {

            button.addEventListener("click", function () {

                selectedCategory = button.dataset.category;

                categoryButtons.forEach(item =>
                    item.classList.remove("active")
                );

                button.classList.add("active");

                displayProducts();
            });
        });


        /* SEARCH, SORT AND PRICE EVENTS */

        if (searchInput) {
            searchInput.addEventListener("input", displayProducts);
        }

        if (sortSelect) {
            sortSelect.addEventListener("change", displayProducts);
        }

        if (maxPriceInput) {
            maxPriceInput.addEventListener("input", displayProducts);
        }


        /* INITIAL DISPLAY */

        displayProducts();


        /* PURCHASE NOTICE */

        let purchaseModal = null;

        function renderPurchaseNotice() {

            if (!purchaseModal) return;

            const language = document.documentElement.lang || "ro";

            const isRomanian = language === "ro";

            purchaseModal.innerHTML = `
                <div class="modal-content notice-content">

                    <div class="notice-icon">!</div>

                    <div class="modal-info">

                        <span class="product-category">
                            TFSJUMPS SKYSHOP
                        </span>

                        <h2>
                            ${isRomanian
                                ? "Îți mulțumim pentru interes!"
                                : "Thank you for your interest!"}
                        </h2>

                        <p>
                            ${isRomanian
                                ? "Ne pare rău, dar acesta este un magazin online fictiv, creat în scop educațional."
                                : "We are sorry, but this is a fictional online store created for educational purposes."}
                        </p>

                        <p>
                            ${isRomanian
                                ? "Toate produsele și prețurile afișate pe acest site au caracter demonstrativ și nu sunt disponibile pentru cumpărare."
                                : "All products and prices displayed on this website are for demonstration purposes only and are not available for purchase."}
                        </p>

                        <button class="notice-button" type="button">
                            ${isRomanian ? "AM ÎNȚELES" : "GOT IT"}
                        </button>

                    </div>
                </div>
            `;
        }


        productGrid.addEventListener("click", function (event) {

            const button = event.target.closest(".product-button");

            if (!button) return;

            if (!purchaseModal) {

                purchaseModal = document.createElement("div");
                purchaseModal.id = "purchase-notice";
                purchaseModal.className = "product-modal";

                document.body.appendChild(purchaseModal);

                purchaseModal.addEventListener("click", function (e) {

                    if (
                        e.target === purchaseModal ||
                        e.target.closest(".notice-button")
                    ) {
                        purchaseModal.classList.remove("active");
                        document.body.style.overflow = "";
                    }
                });
            }

            renderPurchaseNotice();

            purchaseModal.classList.add("active");
            document.body.style.overflow = "hidden";
        });


        // Actualizam fereastra BUY daca limba se schimba
        refreshPurchaseNotice = renderPurchaseNotice;

    }


    /* ACTIVE NAVIGATION */

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(link => {

        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });


    console.log("TFSJUMPS JavaScript loaded successfully!");

});
