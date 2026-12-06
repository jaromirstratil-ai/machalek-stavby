const SERVICES = [
    {
        id: "bytove-stavby",
        code: "Služba 01",
        title: "Bytové stavby",
        selectValue: "Bytové stavby",
        summary:
            "Realizace bytových domů a souvisejících stavebních objektů od přípravy staveniště po předání.",
        items: [
            "Hrubé stavby, nosné konstrukce a zdění",
            "Společné prostory, balkony a zázemí objektů",
            "Koordinace návazných profesí až do dokončení"
        ]
    },
    {
        id: "rodinne-domy",
        code: "Služba 02",
        title: "Rodinné domy na klíč",
        selectValue: "Rodinné domy na klíč",
        summary:
            "Výstavba rodinných domů podle projektové dokumentace a požadavků investora s důrazem na kvalitu.",
        items: [
            "Základové konstrukce, zdění a střešní souvislosti",
            "Vnitřní příčky, omítky, podlahy a obklady",
            "Kompletní dokončení dle dohodnutého standardu"
        ]
    },
    {
        id: "rekonstrukce",
        code: "Služba 03",
        title: "Renovace a rekonstrukce",
        selectValue: "Rekonstrukce a renovace",
        summary:
            "Stavební úpravy, modernizace a celkové rekonstrukce stávajících domů, bytů i provozoven.",
        items: [
            "Bourací práce, úpravy dispozic a sanace",
            "Obnova konstrukcí, podlah a vnitřních rozvodů",
            "Šetrný postup při pracích v obydlených objektech"
        ]
    },
    {
        id: "zateplovani",
        code: "Služba 04",
        title: "Zateplování objektů",
        selectValue: "Zateplování objektů",
        summary:
            "Kontaktní zateplovací systémy a tepelně technická opatření ke snížení energetické náročnosti.",
        items: [
            "Zateplení fasád bytových, rodinných i provozních budov",
            "Detailní řešení ostění, soklů a napojení konstrukcí",
            "Finální povrchové úpravy a fasádní nátěry"
        ]
    },
    {
        id: "obcanske-prumyslove",
        code: "Služba 05",
        title: "Občanské a průmyslové stavby",
        selectValue: "Občanské a průmyslové stavby",
        summary:
            "Komplexní stavební práce pro firmy, provozovny, sklady a občanskou vybavenost v objemu do 50 mil. Kč.",
        items: [
            "Provozní a skladové objekty, zázemí a úpravy areálů",
            "Práce v běžném provozu s ohledem na bezpečnost",
            "Spolupráce s ověřenými odbornými partnery"
        ]
    },
    {
        id: "remeslne-prace",
        code: "Služba 06",
        title: "Zemní, řemeslné a montážní práce",
        selectValue: "Zemní, řemeslné a montážní práce",
        summary:
            "Široké spektrum navazujících stavebních, zemních, řemeslných a montážních činností pod jednou střechou.",
        items: [
            "Zemní práce, výkopy, přípojky a úpravy terénu",
            "Zednické, obkladačské, sádrokartonářské a montážní práce",
            "Přehledný harmonogram a jednotné vedení zakázky"
        ]
    }
];

const PROJECTS = [
    {
        id: "bytovy-dum-kromeriz",
        category: "bytove",
        categoryLabel: "Bytové stavby",
        serviceSelect: "Bytové stavby",
        title: "Bytový dům Kroměříž",
        location: "Kroměříž",
        visualClass: "",
        summary:
            "Realizace bytového objektu se zaměřením na kvalitní řemeslné zpracování, funkční dispozici a plynulou návaznost prací.",
        scope: [
            "Kompletní stavební realizace bytového objektu",
            "Koordinace dílčích řemeslných a montážních prací",
            "Předání díla dle požadavků investora"
        ]
    },
    {
        id: "rodinny-dum-na-klic",
        category: "rodinne",
        categoryLabel: "Rodinné domy na klíč",
        serviceSelect: "Rodinné domy na klíč",
        title: "Rodinný dům na klíč – Zlínsko",
        location: "Kroměřížsko / Zlínsko",
        visualClass: "alt-1",
        summary:
            "Výstavba moderního rodinného domu od základové desky a hrubé stavby až po dokončení interiérů a venkovních úprav.",
        scope: [
            "Zemní a základové práce včetně přípojek",
            "Hrubá stavba, střešní konstrukce a vnitřní příčky",
            "Omítky, podlahy a finální kompletace"
        ]
    },
    {
        id: "rekonstrukce-a-zatepleni",
        category: "rekonstrukce",
        categoryLabel: "Rekonstrukce a zateplení",
        serviceSelect: "Zateplování objektů",
        title: "Rekonstrukce a zateplení objektu",
        location: "Střední Morava",
        visualClass: "alt-2",
        summary:
            "Celková obnova a zateplení stávající stavby vedoucí ke snížení tepelných ztrát a zlepšení vzhledu budovy.",
        scope: [
            "Příprava podkladu a zateplení obvodových konstrukcí",
            "Oprava detailů, klempířských prvků a povrchů",
            "Zvýšení uživatelského komfortu a energetické úspory"
        ]
    },
    {
        id: "obcanska-stavba-provozovna",
        category: "komercni",
        categoryLabel: "Občanské a průmyslové stavby",
        serviceSelect: "Občanské a průmyslové stavby",
        title: "Úpravy provozovny a zázemí",
        location: "Kroměříž a okolí",
        visualClass: "alt-1",
        summary:
            "Stavební úpravy a rekonstrukce provozních a administrativních prostor s důrazem na plynulý chod zakázky.",
        scope: [
            "Stavební úpravy vnitřních prostor a zázemí",
            "Montážní a řemeslné práce dle projektové dokumentace",
            "Dodržení sjednaných termínů a provozních podmínek"
        ]
    },
    {
        id: "komplexni-rekonstrukce-domu",
        category: "rekonstrukce",
        categoryLabel: "Rekonstrukce a zateplení",
        serviceSelect: "Rekonstrukce a renovace",
        title: "Komplexní rekonstrukce staršího domu",
        location: "Kroměřížsko",
        visualClass: "",
        summary:
            "Důkladná modernizace staršího objektu zahrnující sanaci konstrukcí, nové rozvody i úpravu interiéru.",
        scope: [
            "Bourací práce, úpravy příček a stropních konstrukcí",
            "Nové podlahové souvrství, omítky a povrchové úpravy",
            "Koordinace řemesel až po finální úklid a předání"
        ]
    },
    {
        id: "prumyslovy-areál-zakazka",
        category: "komercni",
        categoryLabel: "Občanské a průmyslové stavby",
        serviceSelect: "Občanské a průmyslové stavby",
        title: "Průmyslové a skladové zázemí",
        location: "Jihovýchodní / Střední Morava",
        visualClass: "alt-2",
        summary:
            "Stavební práce a koordinace zakázky pro firemní objekt s využitím vlastního zázemí a ověřených partnerů.",
        scope: [
            "Zemní práce, zpevněné plochy a nosné konstrukce",
            "Řemeslné a montážní práce v požadovaném rozsahu",
            "Plynulé řízení stavby pod jedním vedením"
        ]
    }
];

function renderServices() {
    const container = document.getElementById("servicesGrid");
    if (!container) return;

    container.innerHTML = SERVICES.map(
        (service) => `
      <article class="service-card" data-service-id="${service.id}">
        <div>
          <div class="service-code">${service.code}</div>
          <h3>${service.title}</h3>
          <p>${service.summary}</p>
          <div class="service-details" hidden>
            <strong>Co běžně zajišťujeme:</strong>
            <ul>
              ${service.items.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="service-footer">
          <button type="button" class="text-btn toggle-details-btn" aria-expanded="false">
            Rozsah prací
          </button>
          <button
            type="button"
            class="text-btn inquiry-service-btn"
            data-service="${service.selectValue}"
          >
            Poptat →
          </button>
        </div>
      </article>
    `
    ).join("");
}

function renderProjects(filter = "all") {
    const container = document.getElementById("projectsGrid");
    if (!container) return;

    const filtered =
        filter === "all"
            ? PROJECTS
            : PROJECTS.filter((project) => project.category === filter);

    container.innerHTML = filtered
        .map(
            (project) => `
        <article class="project-card">
          <div class="project-visual ${project.visualClass}">
            <span class="project-badge">${project.categoryLabel}</span>
            <span class="project-loc">${project.location}</span>
          </div>
          <div class="project-body">
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
            <button
              type="button"
              class="btn btn-secondary btn-sm open-project-btn"
              data-project-id="${project.id}"
            >
              Detail realizace
            </button>
          </div>
        </article>
      `
        )
        .join("");
}

function scrollToInquiryWithService(serviceValue, prefillNote = "") {
    const selectEl = document.getElementById("serviceType");
    const messageEl = document.getElementById("message");
    const sectionEl = document.getElementById("poptavka");

    if (selectEl && serviceValue) {
        selectEl.value = serviceValue;
    }

    if (messageEl && prefillNote && !messageEl.value.trim()) {
        messageEl.value = prefillNote;
    }

    if (sectionEl) {
        sectionEl.scrollIntoView({ behavior: "smooth" });
    }
}

/* Mobilní navigace */
function initNavigation() {
    const toggleBtn = document.getElementById("navToggle");
    const navEl = document.getElementById("mainNav");
    if (!toggleBtn || !navEl) return;

    toggleBtn.addEventListener("click", () => {
        const isOpen = navEl.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navEl.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navEl.classList.remove("is-open");
            toggleBtn.setAttribute("aria-expanded", "false");
        });
    });
}

/* Interakce u služeb */
function initServiceInteractions() {
    const grid = document.getElementById("servicesGrid");
    if (!grid) return;

    grid.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;

        const toggleBtn = target.closest(".toggle-details-btn");
        if (toggleBtn) {
            const card = toggleBtn.closest(".service-card");
            const details = card?.querySelector(".service-details");
            if (!details) return;

            const willOpen = details.hasAttribute("hidden");
            details.toggleAttribute("hidden", !willOpen);
            toggleBtn.setAttribute("aria-expanded", String(willOpen));
            toggleBtn.textContent = willOpen ? "Skrýt rozsah" : "Rozsah prací";
            return;
        }

        const inquiryBtn = target.closest(".inquiry-service-btn");
        if (inquiryBtn) {
            const serviceVal = inquiryBtn.getAttribute("data-service") || "Bytové stavby";
            scrollToInquiryWithService(serviceVal);
        }
    });
}

/* Filtry a modální okno referencí */
function initProjectInteractions() {
    const filterGroup = document.querySelector(".filter-group");
    const projectsGrid = document.getElementById("projectsGrid");
    const modal = document.getElementById("projectModal");
    const modalBackdrop = document.getElementById("modalBackdrop");
    const modalClose = document.getElementById("modalClose");
    const modalCancelBtn = document.getElementById("modalCancelBtn");
    const modalInquiryBtn = document.getElementById("modalInquiryBtn");

    let activeProject = null;

    function openModal(project) {
        if (!modal || !project) return;
        activeProject = project;

        document.getElementById("modalCategory").textContent = project.categoryLabel;
        document.getElementById("modalTitle").textContent = project.title;
        document.getElementById("modalLocation").textContent = `Lokalita: ${project.location}`;
        document.getElementById("modalDesc").textContent = project.summary;

        const scopeList = document.getElementById("modalScopeList");
        scopeList.innerHTML = project.scope.map((item) => `<li>${item}</li>`).join("");

        modal.removeAttribute("hidden");
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        if (!modal) return;
        modal.setAttribute("hidden", "");
        document.body.style.overflow = "";
        activeProject = null;
    }

    if (filterGroup) {
        filterGroup.addEventListener("click", (event) => {
            const btn = event.target instanceof HTMLElement ? event.target.closest(".filter-btn") : null;
            if (!btn) return;

            filterGroup.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");

            const filter = btn.getAttribute("data-filter") || "all";
            renderProjects(filter);
        });
    }

    if (projectsGrid) {
        projectsGrid.addEventListener("click", (event) => {
            const btn =
                event.target instanceof HTMLElement ? event.target.closest(".open-project-btn") : null;
            if (!btn) return;

            const projectId = btn.getAttribute("data-project-id");
            const found = PROJECTS.find((p) => p.id === projectId);
            if (found) openModal(found);
        });
    }

    modalBackdrop?.addEventListener("click", closeModal);
    modalClose?.addEventListener("click", closeModal);
    modalCancelBtn?.addEventListener("click", closeModal);

    modalInquiryBtn?.addEventListener("click", () => {
        if (!activeProject) return;
        const serviceVal = activeProject.serviceSelect;
        const note = `Zaujala nás realizace „${activeProject.title}“ (${activeProject.location}). Prosíme o nezávaznou kalkulaci.`;
        closeModal();
        scrollToInquiryWithService(serviceVal, note);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal && !modal.hasAttribute("hidden")) {
            closeModal();
        }
    });
}

/* Validace a odeslání poptávkového formuláře */
function initInquiryForm() {
    const form = document.getElementById("inquiryForm");
    const successBox = document.getElementById("formSuccess");
    if (!form || !successBox) return;

    function setError(fieldId, message) {
        const input = document.getElementById(fieldId);
        const errorEl = form.querySelector(`.error-msg[data-for="${fieldId}"]`);
        if (input) input.classList.toggle("is-invalid", Boolean(message));
        if (errorEl) errorEl.textContent = message || "";
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        successBox.setAttribute("hidden", "");

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const serviceType = document.getElementById("serviceType").value;
        const location = document.getElementById("location").value.trim();
        const message = document.getElementById("message").value.trim();

        let isValid = true;

        if (!name) {
            setError("name", "Vyplňte prosím jméno nebo název firmy.");
            isValid = false;
        } else {
            setError("name", "");
        }

        const cleanPhone = phone.replace(/[\s()-]/g, "");
        if (!cleanPhone || !/^\+?\d{9,15}$/.test(cleanPhone)) {
            setError("phone", "Zadejte platné telefonní číslo.");
            isValid = false;
        } else {
            setError("phone", "");
        }

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("email", "Zadejte platnou e-mailovou adresu.");
            isValid = false;
        } else {
            setError("email", "");
        }

        if (!message) {
            setError("message", "Napište prosím stručný popis poptávky.");
            isValid = false;
        } else {
            setError("message", "");
        }

        if (!isValid) return;

        successBox.innerHTML = `
      <strong>Poptávka byla připravena k odeslání.</strong><br />
      Děkujeme, <strong>${name}</strong>. Váš požadavek na <strong>${serviceType}</strong>${
            location ? ` (${location})` : ""
        } jsme zaznamenali. Pro okamžitou domluvu můžete také volat na
      <a href="tel:+420775169762">+420 775 169 762</a> nebo napsat na
      <a href="mailto:machalek.r@email.cz">machalek.r@email.cz</a>.
    `;
        successBox.removeAttribute("hidden");
        form.reset();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderServices();
    renderProjects("all");
    initNavigation();
    initServiceInteractions();
    initProjectInteractions();
    initInquiryForm();
});