/* =========================================
   WORDWISE - JAVASCRIPT
   Version 1.0
========================================= */
(function () {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = "https://best555.goatcounter.com/count";
    document.head.appendChild(s);
})();

document.addEventListener("DOMContentLoaded", () => {
 
    // 1. PAGE LOADING ANIMATION
    document.body.classList.add("page-loaded");
 
    // 2. CARD ANIMATION
    const cards = document.querySelectorAll(
        ".vocabulary, .flashcards, .write-vocabulary, .quiz, .listening, .special-quiz"
    );
 
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );
 
    cards.forEach((card, index) => {
 
        if (reduceMotion.matches) {
            card.style.opacity = "1";
            card.style.transform = "none";
            card.style.transition = "none";
            return;
        }
 
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
 
        setTimeout(() => {
            card.style.transition =
                "opacity 0.5s ease, transform 0.5s ease";
 
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
 
            // เคลียร์ค่า inline หลังแอนิเมชันจบ เพื่อให้ hover ทำงานปกติ
            setTimeout(() => {
                card.style.transform = "";
                card.style.transition = "";
                card.style.opacity = "";
            }, 600);
        }, 150 + index * 150);
 
    });
 
    // 3. BUTTON CLICK EFFECT
    const links = document.querySelectorAll(
        ".vocabulary a, .flashcards a, .write-vocabulary a, .quiz a, .listening a, .special-quiz a"
    );
 
    links.forEach(link => {
        link.addEventListener("click", () => {
            link.classList.add("button-clicked");
        });
    });
 
    // 4. TOAST NOTIFICATION
    function showToast(message, type = "info") {
 
        const oldToast = document.querySelector(".ww-toast");
 
        if (oldToast) {
            oldToast.remove();
        }
 
        const toast = document.createElement("div");
        toast.className = `ww-toast ww-toast-${type}`;
 
        const icon = document.createElement("span");
        icon.className = "ww-toast-icon";
 
        icon.textContent =
            type === "success" ? "✓" :
            type === "error" ? "!" : "i";
 
        const text = document.createElement("span");
        text.textContent = message;
 
        toast.append(icon, text);
        document.body.appendChild(toast);
 
        requestAnimationFrame(() => {
            toast.classList.add("show");
        });
 
        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
 
    // 5. DARK MODE
    const themeButton = document.createElement("button");
 
    themeButton.className = "ww-theme-button";
    themeButton.type = "button";
 
    let savedTheme = null;
    try { savedTheme = localStorage.getItem("wordwise-theme"); } catch (e) {}
 
    function applyTheme(theme) {
 
        document.documentElement.setAttribute("data-theme", theme);
 
        themeButton.textContent =
            theme === "dark" ? "☀️" : "🌙";
 
        themeButton.setAttribute(
            "aria-label",
            theme === "dark"
                ? "เปลี่ยนเป็นธีมสว่าง"
                : "เปลี่ยนเป็นธีมมืด"
        );
 
        try { localStorage.setItem("wordwise-theme", theme); } catch (e) {}
    }
 
    applyTheme(savedTheme === "dark" ? "dark" : "light");
 
    themeButton.addEventListener("click", () => {
 
        const currentTheme =
            document.documentElement.getAttribute("data-theme");
 
        const newTheme =
            currentTheme === "dark" ? "light" : "dark";
 
        applyTheme(newTheme);
 
        showToast(
            newTheme === "dark"
                ? "เปิดโหมดกลางคืนแล้ว"
                : "เปิดโหมดกลางวันแล้ว",
            "success"
        );
    });
 
    document.body.appendChild(themeButton);
 
    // 6. SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(link => {
 
        link.addEventListener("click", event => {
 
            const targetId = link.getAttribute("href");
 
            if (targetId === "#") return;
 
            const target = document.querySelector(targetId);
 
            if (target) {
                event.preventDefault();
 
                target.scrollIntoView({
                    behavior: reduceMotion.matches ? "auto" : "smooth",
                    block: "start"
                });
            }
        });
    });
 
    // 7. WELCOME MESSAGE
    console.log(
        "%c WordWise ",
        "background: #155eef; color: white; padding: 8px; border-radius: 5px; font-weight: bold;"
    );
 
    console.log("WordWise JavaScript Connected!");
 
});