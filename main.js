/*====================================
FAUJI TRADER
MAIN.JS - PART 1
====================================*/

// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("active");
        menuBtn.classList.toggle("active");

    });

}

// ===============================
// CLOSE MENU WHEN CLICKING A LINK
// ===============================

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");
        menuBtn.classList.remove("active");

    });

});

// ===============================
// STICKY HEADER
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});

// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===============================
// BUTTON HOVER EFFECT
// ===============================

const buttons = document.querySelectorAll(".btn,.btn-outline");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0px)";

    });

});
/*====================================
FAUJI TRADER
MAIN.JS - PART 2
====================================*/

// ===============================
// COUNTER ANIMATION
// ===============================

const counters = document.querySelectorAll(".stat-card h2");

const startCounter = (counter) => {

    const target = parseInt(counter.innerText.replace(/\D/g, ""));
    const suffix = counter.innerText.replace(/[0-9]/g, "");

    let count = 0;

    const speed = target / 100;

    const updateCounter = () => {

        count += speed;

        if (count < target) {

            counter.innerText = Math.floor(count) + suffix;

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = target + suffix;

        }

    };

    updateCounter();

};

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            startCounter(entry.target);

            counterObserver.unobserve(entry.target);

        }

    });

}, { threshold: 0.5 });

counters.forEach(counter => {

    counterObserver.observe(counter);

});


// ===============================
// SCROLL REVEAL
// ===============================

const revealItems = document.querySelectorAll(
".category-card,.product-card,.why-card,.testimonial-card,.brand-item,.about-grid"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold:0.15

});

revealItems.forEach(item=>{

    item.classList.add("hidden");

    revealObserver.observe(item);

});


// ===============================
// BACK TO TOP
// ===============================

const backTop = document.createElement("button");

backTop.innerHTML = "↑";

backTop.className = "back-top";

document.body.appendChild(backTop);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        backTop.classList.add("show");

    }else{

        backTop.classList.remove("show");

    }

});

backTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// ===============================
// IMAGE HOVER EFFECT
// ===============================

const images=document.querySelectorAll(".product-card img,.category-card img");

images.forEach(img=>{

    img.addEventListener("mousemove",()=>{

        img.style.transform="scale(1.08)";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.transform="scale(1)";

    });

});


// ===============================
// CURRENT YEAR
// ===============================

const year=document.querySelector(".current-year");

if(year){

    year.textContent=new Date().getFullYear();

}
/*====================================
FAUJI TRADER
MAIN.JS - PART 3
====================================*/


// ===============================
// DARK MODE
// ===============================

const darkBtn = document.querySelector(".dark-mode");

if (darkBtn) {

    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        localStorage.setItem(
            "theme",
            document.body.classList.contains("dark")
            ? "dark"
            : "light"
        );

    });

}

window.addEventListener("load", () => {

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark");

    }

});


// ===============================
// PRODUCT SEARCH
// ===============================

const searchInput = document.querySelector("#productSearch");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const filter = searchInput.value.toLowerCase();

        const cards = document.querySelectorAll(".product-card");

        cards.forEach(card => {

            const title = card.querySelector("h3").innerText.toLowerCase();

            if (title.includes(filter)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}


// ===============================
// PRODUCT FILTER
// ===============================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".filter-btn.active")?.classList.remove("active");

        button.classList.add("active");

        const category = button.dataset.filter;

        const products = document.querySelectorAll(".product-card");

        products.forEach(product => {

            if (
                category === "all" ||
                product.dataset.category === category
            ) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

});


// ===============================
// WISHLIST
// ===============================

const wishButtons = document.querySelectorAll(".wishlist-btn");

wishButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("active");

        if (button.classList.contains("active")) {

            button.innerHTML = "❤";

        } else {

            button.innerHTML = "♡";

        }

    });

});


// ===============================
// GALLERY LIGHTBOX
// ===============================

const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        const overlay = document.createElement("div");

        overlay.className = "lightbox";

        overlay.innerHTML = `
            <span class="close-lightbox">&times;</span>
            <img src="${image.src}" alt="">
        `;

        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => {

            overlay.remove();

        });

    });

});
/*====================================
FAUJI TRADER
MAIN.JS - PART 4
====================================*/


// ===============================
// WEBSITE LOADER
// ===============================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if (loader) {

        loader.classList.add("loader-hide");

        setTimeout(() => {

            loader.remove();

        }, 500);

    }

});


// ===============================
// FLOATING WHATSAPP BUTTON
// ===============================

const whatsappBtn = document.querySelector(".whatsapp-btn");

if (whatsappBtn) {

    whatsappBtn.addEventListener("click", () => {

        window.open(
            "https://wa.me/923001234567",
            "_blank"
        );

    });

}


// ===============================
// FLOATING CALL BUTTON
// ===============================

const callBtn = document.querySelector(".call-float");

if (callBtn) {

    callBtn.addEventListener("click", () => {

        window.location.href = "tel:+923001234567";

    });

}


// ===============================
// SIMPLE NOTIFICATION
// ===============================

function showNotification(message) {

    const notify = document.createElement("div");

    notify.className = "notification";

    notify.innerText = message;

    document.body.appendChild(notify);

    setTimeout(() => {

        notify.classList.add("show");

    }, 100);

    setTimeout(() => {

        notify.classList.remove("show");

        setTimeout(() => {

            notify.remove();

        }, 400);

    }, 3000);

}


// ===============================
// COPY EMAIL
// ===============================

const emailLinks = document.querySelectorAll(".copy-email");

emailLinks.forEach(link => {

    link.addEventListener("click", (e) => {

        e.preventDefault();

        navigator.clipboard.writeText(link.innerText);

        showNotification("Email copied successfully!");

    });

});


// ===============================
// PAGE FADE EFFECT
// ===============================

document.body.classList.add("page-loaded");


// ===============================
// CONSOLE MESSAGE
// ===============================

console.log("%cFauji Trader Website Loaded Successfully!",
"color:#0d6efd;font-size:18px;font-weight:bold;");