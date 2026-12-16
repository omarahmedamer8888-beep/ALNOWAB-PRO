
/* =========================================
   ALNOWAB - INTERACTIVE EXPERIENCE
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // السنة الحالية في حقوق النشر
    const yearElement = document.querySelector(".copyright");

    if (yearElement) {
        yearElement.textContent =
            `© ${new Date().getFullYear()} ALNOWAB. جميع الحقوق محفوظة.`;
    }


    // تأثير ظهور العناصر أثناء التمرير
    const revealElements = document.querySelectorAll(
        ".section-heading, .axis-card, .student-card, .research-question-card, .about-content, .about-highlight, .references-layout"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });


    // تمييز رابط القسم الحالي في قائمة التنقل
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".main-nav a");

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => {
                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        `#${entry.target.id}`
                    ) {
                        link.classList.add("active");
                    }
                });

            }

        });

    }, {
        rootMargin: "-25% 0px -65% 0px"
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    // حركة بسيطة للبطاقات عند مرور المؤشر
    const cards = document.querySelectorAll(
        ".axis-card, .student-card"
    );

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("card-active");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("card-active");
        });

    });


    // منع الروابط الوهمية من الانتقال لأعلى الصفحة
    document.querySelectorAll('a[href="#"]').forEach(link => {

        link.addEventListener("click", event => {
            event.preventDefault();
        });

    });


    console.log("ALNOWAB Website Initialized Successfully.");

});
