// layout.js — Mobile sidebar toggle + right nav drawer
(function () {
    function init() {
        var navbar = document.querySelector('.bs-navbar .container-fluid');
        var sidebar = document.querySelector('.sidebar');
        if (!navbar || !sidebar) return;

        // ---- 1. Tag right-side container for CSS hiding on mobile ----
        var rightSide = navbar.querySelector('.d-flex.align-items-center.gap-3');
        if (rightSide) {
            rightSide.classList.add('navbar-right-profile');
        }

        // ---- 2. Extract nav links from center collapse ----
        var navCollapse = navbar.querySelector('.collapse.navbar-collapse');
        var drawerLinksHtml = '';
        if (navCollapse) {
            var links = navCollapse.querySelectorAll('a.nav-link');
            var icons = ['bi-recycle', 'bi-arrow-left-right', 'bi-cash-coin'];
            var currentPage = window.location.pathname.split('/').pop() || 'index.html';
            links.forEach(function (link, i) {
                var href = link.getAttribute('href') || '#';
                var pageName = href.split('/').pop();
                var isActive = pageName === currentPage ? ' active' : '';
                var icon = icons[i] || 'bi-link';
                drawerLinksHtml +=
                    '<a href="' + href + '" class="nav-drawer-link' + isActive + '">' +
                    '<i class="bi ' + icon + '"></i>' +
                    link.textContent.trim() +
                    '</a>';
            });
        }

        // ---- 3. Get profile info for drawer header ----
        var avatarEl = rightSide ? rightSide.querySelector('.avatar-circle') : navbar.querySelector('.avatar-circle');
        var avatarText = avatarEl ? avatarEl.textContent.trim() : '?';
        var nameEl = rightSide ? rightSide.querySelector('.fw-bold') : null;
        var profileName = nameEl ? nameEl.textContent.trim() : '';
        var subEl = nameEl ? nameEl.nextElementSibling : null;
        var profileSub = subEl ? subEl.textContent.trim() : '';

        // ---- 4. Build and inject right nav drawer ----
        var drawer = document.createElement('div');
        drawer.className = 'nav-drawer';
        drawer.id = 'navDrawer';
        drawer.innerHTML =
            '<div class="nav-drawer-header">' +
            '<div class="d-flex align-items-center gap-2">' +
            '<div class="avatar-circle">' + avatarText + '</div>' +
            '<div>' +
            '<div style="font-weight:700;font-size:14px;color:#111827;">' + profileName + '</div>' +
            '<div style="font-size:12px;color:#6b7280;">' + profileSub + '</div>' +
            '</div>' +
            '</div>' +
            '<button class="nav-drawer-close" id="navDrawerClose" aria-label="Tutup">' +
            '<i class="bi bi-x-lg"></i>' +
            '</button>' +
            '</div>' +
            '<div class="nav-drawer-section-label">Menu</div>' +
            drawerLinksHtml;
        document.body.appendChild(drawer);

        // ---- 5. Inject drawer backdrop ----
        var drawerBackdrop = document.createElement('div');
        drawerBackdrop.className = 'nav-drawer-backdrop';
        drawerBackdrop.id = 'navDrawerBackdrop';
        document.body.appendChild(drawerBackdrop);

        // ---- 6. Inject sidebar backdrop ----
        var sidebarBackdrop = document.createElement('div');
        sidebarBackdrop.className = 'sidebar-backdrop';
        sidebarBackdrop.id = 'sidebarBackdrop';
        document.body.appendChild(sidebarBackdrop);

        // ---- 7. Inject hamburger (opens right drawer) — after brand ----
        var brand = navbar.querySelector('.navbar-brand');
        var hamburgerBtn = document.createElement('button');
        hamburgerBtn.className = 'nav-hamburger-btn ms-auto';
        hamburgerBtn.id = 'navDrawerToggle';
        hamburgerBtn.setAttribute('title', 'Menu');
        hamburgerBtn.innerHTML = '<i class="bi bi-list"></i>';
        // Insert after brand
        if (brand && brand.nextSibling) {
            navbar.insertBefore(hamburgerBtn, brand.nextSibling);
        } else {
            navbar.appendChild(hamburgerBtn);
        }

        // ---- 8. Inject sidebar toggle — before brand (leftmost) ----
        var sidebarBtn = document.createElement('button');
        sidebarBtn.className = 'sidebar-toggle';
        sidebarBtn.id = 'sidebarToggle';
        sidebarBtn.setAttribute('title', 'Toggle Sidebar');
        sidebarBtn.innerHTML = '<i class="bi bi-layout-sidebar"></i>';
        navbar.insertBefore(sidebarBtn, navbar.firstChild);

        // ---- 9. Right drawer open/close ----
        hamburgerBtn.addEventListener('click', function () {
            drawer.classList.add('open');
            drawerBackdrop.classList.add('active');
        });

        document.getElementById('navDrawerClose').addEventListener('click', function () {
            drawer.classList.remove('open');
            drawerBackdrop.classList.remove('active');
        });

        drawerBackdrop.addEventListener('click', function () {
            drawer.classList.remove('open');
            drawerBackdrop.classList.remove('active');
        });

        // ---- 10. Left sidebar toggle ----
        sidebarBtn.addEventListener('click', function () {
            sidebar.classList.toggle('sidebar-open');
            sidebarBackdrop.classList.toggle('active');
        });

        sidebarBackdrop.addEventListener('click', function () {
            sidebar.classList.remove('sidebar-open');
            sidebarBackdrop.classList.remove('active');
        });

        // ---- 11. Close all on resize to desktop ----
        window.addEventListener('resize', function () {
            if (window.innerWidth >= 992) {
                sidebar.classList.remove('sidebar-open');
                sidebarBackdrop.classList.remove('active');
                drawer.classList.remove('open');
                drawerBackdrop.classList.remove('active');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
