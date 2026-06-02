document.addEventListener('DOMContentLoaded', function() {
    const servicesList = [
        "خدمات ناجز ورفع جميع القضايا", "كتابة المذكرات القانونية", "تقديم طلب التماس إعادة نظر", "تقديم طلب نقض حكم", "رفع استئناف", "كتابة (إسترحام)", "الصُلح بين الأطراف", "تقديم خدمات منصة ناجز تراضي معين", "صياغة المذكرات القانونية", "إعداد اللوائح الاعتراضية", "الاستشارات القانونية", "لدينا تنسيق قانوني مع محامين مختصين لتوالي أعمال الترافع والتمثيل القضائي وفق الاختصاص", "كتابة العقود ومراجعتها", "تأسيس الشركات والمؤسسات", "تحصيل الديون والمطالبات المالية", "القضايا العمالية", "القضايا التجارية", "القضايا الجزائية", "القضايا الأسرية والأحوال الشخصية", "التنفيذ وإيقاف الخدمات", "الاعتراض على الأحكام", "نقض الأحكام", "إعداد صحف الدعوى", "متابعة القضايا إلكترونيًا", "خدمات ناجز الإلكترونية", "استخراج الوكالات والإقرارات"
    ];
    const iconMap = ["fa-gavel","fa-file-signature","fa-handshake","fa-scale-balanced","fa-arrow-up","fa-pen-fancy","fa-hand-peace","fa-laptop","fa-file-alt","fa-gavel","fa-user-graduate","fa-building","fa-file-contract","fa-file-signature","fa-handshake","fa-money-bill","fa-briefcase","fa-file-signature","fa-gavel","fa-gavel","fa-heart","fa-ban","fa-gavel","fa-layer-group","fa-envelope","fa-scroll","fa-mobile-alt","fa-globe","fa-stamp"];

    function renderServices() {
        const grid = document.getElementById('servicesGrid');
        if (!grid) return;
        grid.innerHTML = '';
        servicesList.forEach((service, idx) => {
            const iconClass = iconMap[idx % iconMap.length];
            const card = document.createElement('div');
            card.className = 'service-card reveal';
            card.innerHTML = `
                <div class="service-icon"><i class="fas ${iconClass}"></i></div>
                <div class="service-title">${escapeHtml(service)}</div>
                <button class="add-to-cart" data-name="${escapeHtml(service)}"><i class="fas fa-cart-plus"></i> إضافة للسلة</button>
            `;
            grid.appendChild(card);
        });
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.getAttribute('data-name');
                let cart = JSON.parse(localStorage.getItem('legalCart')) || [];
                if (cart.some(item => item.name === name)) { alert("الخدمة موجودة بالفعل في السلة"); return; }
                cart.push({ name });
                localStorage.setItem('legalCart', JSON.stringify(cart));
                updateCartBadge();
                alert("تمت إضافة الخدمة إلى السلة");
            });
        });
    }

    function updateCartBadge() {
        const cart = JSON.parse(localStorage.getItem('legalCart')) || [];
        const badge = document.getElementById('cartCount');
        if (badge) badge.innerText = cart.length;
    }
    window.updateMainCartBadge = updateCartBadge;

    function renderBranches() {
    const container = document.getElementById('branchesContainer');
    if (!container) return;
    const branches = [
        { 
            name: "فرع نجران", 
            wa: "0505720022", 
            lat: 17.574782, 
            lng: 44.349329,
            locationName: "نجران - المملكة العربية السعودية"
        },
        { 
            name: "فرع جدة", 
            wa: "0505290529", 
            lat: 21.484220, 
            lng: 39.369640,
            locationName: "جدة - المملكة العربية السعودية"
        },
        { 
            name: "فرع جيزان", 
            wa: "0536432432", 
            lat: 16.880446, 
            lng: 42.58967,
            locationName: "جيزان - المملكة العربية السعودية"
        }
    ];
    container.innerHTML = '';
    branches.forEach(b => {
        const card = document.createElement('div');
        card.className = 'branch-card reveal';
        card.innerHTML = `
            <i class="fas fa-building fa-2x"></i>
            <h3>${b.name}</h3>
            <p><i class="fab fa-whatsapp"></i> ${b.wa}</p>
            <a href="https://wa.me/966${b.wa}?text=السلام عليكم%20أرغب%20بخدمات%20قانونية" target="_blank" class="branch-wa"><i class="fab fa-whatsapp"></i> تواصل واتساب</a>
            <a href="https://www.google.com/maps?q=${b.lat},${b.lng}" target="_blank" class="branch-location"><i class="fas fa-map-marker-alt"></i> الموقع على الخريطة</a>
        `;
        container.appendChild(card);
    });
}

    function initCounters() {
        const counters = document.querySelectorAll('.stat-number');
        const countUp = (counter) => {
            const target = parseInt(counter.getAttribute('data-count'));
            let current = 0;
            const increment = target / 80;
            const update = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.floor(current);
                    requestAnimationFrame(update);
                } else counter.innerText = target;
            };
            update();
        };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) { countUp(e.target); observer.unobserve(e.target); } });
        }, { threshold: 0.5 });
        counters.forEach(c => observer.observe(c));
    }

    function initRevealAnimation() {
        const reveals = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
        }, { threshold: 0.1 });
        reveals.forEach(r => observer.observe(r));
    }

    function initFaq() {
        document.querySelectorAll('.faq-item').forEach(item => {
            item.addEventListener('click', () => item.classList.toggle('active'));
        });
    }

    function escapeHtml(str) {
        return str.replace(/[&<>]/g, m => m === '&' ? '&amp;' : m === '<' ? '&lt;' : '&gt;');
    }

    renderServices();
    renderBranches();
    initCounters();
    initRevealAnimation();
    initFaq();
    updateCartBadge();
});