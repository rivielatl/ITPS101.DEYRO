// ENTER WEBSITE
function enterWebsite() {
    const loginScreen = document.getElementById("loginScreen");

    loginScreen.classList.add("hidden");

    document.body.style.overflow = "auto";
}

// MOBILE NAVIGATION
function toggleMenu() {
    const sidebar = document.getElementById("sidebar");

    sidebar.classList.toggle("sidebar-open");
}

// CLOSE MENU AFTER CLICKING A LINK
const navigationLinks = document.querySelectorAll(".nav-item");

navigationLinks.forEach(link => {
    link.addEventListener("click", function () {
        document.querySelectorAll(".nav-item").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        document.getElementById("sidebar")
            .classList.remove("sidebar-open");
    });
});

// UPDATE ACTIVE NAVIGATION WHILE SCROLLING
const sections = document.querySelectorAll("main section");

window.addEventListener("scroll", function () {
    let current = "home";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 160) {
            current = section.getAttribute("id");
        }
    });

    navigationLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// IMAGE GALLERY PREVIEW
function openImage(image) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    lightboxImage.src = image.src;
    lightbox.classList.add("show");
}

// CLOSE IMAGE PREVIEW
function closeImage() {
    document.getElementById("lightbox").classList.remove("show");
}

// CLOSE PREVIEW WITH ESCAPE KEY
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeImage();
    }
});

// PREVENT SCROLLING BEHIND LOGIN SCREEN
if (!document.getElementById("loginScreen").classList.contains("hidden")) {
    document.body.style.overflow = "hidden";
}
