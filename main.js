document.addEventListener("DOMContentLoaded", function() {
    
    // =============================================
    // 1. HAMBURGER MENU (Left Sidebar)
    // =============================================
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navSidebar = document.getElementById("nav-sidebar");
    const sidebarOverlay = document.getElementById("sidebar-overlay");

    if (hamburgerBtn && navSidebar && sidebarOverlay) {
        
        // Fungua sidebar unapobofya hamburger
        hamburgerBtn.addEventListener("click", function() {
            navSidebar.classList.toggle("active");
            sidebarOverlay.classList.toggle("active");
        });

        // Funga sidebar unapobofya eneo la giza (overlay)
        sidebarOverlay.addEventListener("click", function() {
            navSidebar.classList.remove("active");
            sidebarOverlay.classList.remove("active");
        });

        // Funga sidebar unapobofya link yoyote ndani ya sidebar
        const sidebarLinks = navSidebar.querySelectorAll("a");
        sidebarLinks.forEach(link => {
            link.addEventListener("click", function() {
                navSidebar.classList.remove("active");
                sidebarOverlay.classList.remove("active");
            });
        });
    }

    // =============================================
    // 2. FILTER EVENTS (Based on 14 Days)
    // =============================================
    const events = JSON.parse(localStorage.getItem("eastc_events")) || [];
    
    // Kwa Home Page - Matukio ya dharura (chini ya siku 14)
    const urgentContainer = document.getElementById("urgent-events");
    if (urgentContainer) {
        const urgentEvents = events.filter(ev => ev.daysLeft <= 14);
        
        if (urgentEvents.length === 0) {
            urgentContainer.innerHTML = "<p style='color:#888; font-size:14px;'>No urgent events at this time.</p>";
        } else {
            urgentContainer.innerHTML = "";
            urgentEvents.forEach(ev => {
                urgentContainer.innerHTML += `
                    <div class="event-card">
                        <h4>🔴 ${ev.title}</h4>
                        <p>Days left: <strong style="color:red;">${ev.daysLeft}</strong> (Time is running out!)</p>
                    </div>`;
            });
        }
    }

    // Kwa Events Page - Matukio ya mbali (zaidi ya siku 14)
    const futureContainer = document.getElementById("future-events-list");
    if (futureContainer) {
        const futureEvents = events.filter(ev => ev.daysLeft > 14);
        
        if (futureEvents.length === 0) {
            futureContainer.innerHTML = "<p style='color:#888; font-size:14px;'>No upcoming long-term events planned.</p>";
        } else {
            futureContainer.innerHTML = "";
            futureEvents.forEach(ev => {
                futureContainer.innerHTML += `
                    <div class="event-card">
                        <h4>📅 ${ev.title}</h4>
                        <p>Days left: <strong>${ev.daysLeft}</strong> (More than two weeks away)</p>
                    </div>`;
            });
        }
    }

    // =============================================
    // 3. LOAD ANNOUNCEMENTS ON HOME PAGE
    // =============================================
    const annsContainer = document.getElementById("home-announcements");
    if (annsContainer) {
        const announcements = JSON.parse(localStorage.getItem("eastc_announcements")) || [];
        
        if (announcements.length === 0) {
            annsContainer.innerHTML = "<p style='color:#888; font-size:13px;'>No new announcements today.</p>";
        } else {
            annsContainer.innerHTML = "";
            // Reverse ili matangazo mapya yawe juu
            announcements.reverse().forEach(ann => {
                annsContainer.innerHTML += `
                    <div class="announcement-card">
                        <h4 style="color:#e83e8c;">📢 ${ann.title}</h4>
                        <p>${ann.message}</p>
                        <small style="color:#888;">Posted: ${ann.date}</small>
                    </div>`;
            });
        }
    }
});