document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. نافذة قائمة الطعام ---
    const menuModal = document.getElementById("menuModal");
    const openMenuBtn = document.querySelector(".open-menu");
    const closeMenuBtn = document.querySelector(".close-btn");

    if (openMenuBtn && menuModal) {
        openMenuBtn.onclick = (e) => {
            e.preventDefault();
            menuModal.style.display = "flex";
            document.body.style.overflow = "hidden";
        };
    }

    // --- 2. نافذة أحدث العروض ---
    const offersModal = document.getElementById("offersModal");
    const openOffersBtn = document.querySelector('a[href="#offers"]');
    const closeOffersBtn = document.querySelector(".close-offers");

    if (openOffersBtn && offersModal) {
        openOffersBtn.onclick = (e) => {
            e.preventDefault();
            offersModal.style.display = "flex";
        };
    }

    // --- 3. نافذة حجز طاولة ---
    const bookingModal = document.getElementById("bookingModal");
    const openBookingBtn = document.querySelector('a[href="#booking"]');
    const closeBookingBtn = document.querySelector(".close-booking");

    if (openBookingBtn && bookingModal) {
        openBookingBtn.onclick = (e) => {
            e.preventDefault();
            bookingModal.style.display = "flex";
        };
    }

    // --- 4. نافذة تواصل معنا (الربط الشامل لجميع الأزرار) ---
    const contactModal = document.getElementById("contactModal");
    const contactButtons = document.querySelectorAll('a[href="#contact"]');
    const closeContactBtn = document.querySelector(".close-contact");

    if (contactModal) {
        contactButtons.forEach(btn => {
            btn.onclick = (e) => {
                e.preventDefault();
                contactModal.style.display = "flex";
                // إضافة الأنيميشن الذي أحببتِه
                const paper = contactModal.querySelector('.contact-paper');
                if(paper) paper.style.animation = "slideIn 0.4s ease";
            };
        });
    }

    // --- وظائف الإغلاق الموحدة ---
    
    // إغلاق عند الضغط على أزرار الإكس
    document.querySelectorAll('.close-btn, .close-offers, .close-booking, .close-contact').forEach(btn => {
        btn.onclick = () => {
            if (menuModal) menuModal.style.display = "none";
            if (offersModal) offersModal.style.display = "none";
            if (bookingModal) bookingModal.style.display = "none";
            if (contactModal) contactModal.style.display = "none";
            document.body.style.overflow = "auto";
        };
    });

    // إغلاق عند الضغط خارج أي نافذة
    window.onclick = (event) => {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = "none";
            document.body.style.overflow = "auto";
        }
    };
});
// تفعيل مودال الموقع
const locationModal = document.getElementById("locationModal");
const openLocationBtn = document.querySelector('a[href="#location"]'); // رابط "موقعنا" في النافبار
const closeLocation = document.querySelector(".close-location");

if (openLocationBtn && locationModal) {
    openLocationBtn.addEventListener("click", (e) => {
        e.preventDefault();
        locationModal.style.display = "flex";
    });
}

if (closeLocation) {
    closeLocation.addEventListener("click", () => {
        locationModal.style.display = "none";
    });
}

// الإغلاق عند الضغط خارج النافذة (أضيفيها مع بقية نوافذك)
window.addEventListener("click", (e) => {
    if (e.target == locationModal) {
        locationModal.style.display = "none";
    }
});



