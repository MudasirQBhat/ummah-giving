"use strict";

const state = {
  search: "",
  causes: new Set(),
  regions: new Set(),
  types: new Set(),
};

function esc(str) {
  const el = document.createElement("span");
  el.textContent = str;
  return el.innerHTML;
}

function escUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch {}
  return "#";
}

function init() {
  renderFilterOptions("causeFilters", ALL_CAUSES, "causes");
  renderFilterOptions("regionFilters", ALL_REGIONS, "regions");
  renderFilterOptions("typeFilters", ALL_TYPES, "types");
  renderGrid();
  bindEvents();
  updateStats();
}

function updateStats() {
  document.getElementById("statCharities").textContent = CHARITIES.length;
  document.getElementById("statRegions").textContent = ALL_REGIONS.length + "+";
  document.getElementById("statCauses").textContent = ALL_CAUSES.length + "+";
}

function renderFilterOptions(containerId, options, stateKey) {
  const container = document.getElementById(containerId);
  container.innerHTML = options
    .map(
      (opt) => `
    <label class="filter-chip">
      <input type="checkbox" value="${esc(opt)}" data-filter="${esc(stateKey)}">
      <span>${esc(opt)}</span>
    </label>`
    )
    .join("");
}

function getFiltered() {
  return CHARITIES.filter((charity) => {
    if (state.search) {
      const q = state.search.toLowerCase();
      const haystack = [
        charity.name,
        charity.shortDesc,
        ...charity.causes,
        ...charity.regions,
        charity.type,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (state.causes.size && !charity.causes.some((c) => state.causes.has(c)))
      return false;
    if (
      state.regions.size &&
      !charity.regions.some((r) => state.regions.has(r))
    )
      return false;
    if (state.types.size && !state.types.has(charity.type)) return false;
    return true;
  });
}

function renderGrid() {
  const filtered = getFiltered();
  const grid = document.getElementById("charityGrid");
  const noResults = document.getElementById("noResults");
  const count = document.getElementById("resultsCount");

  count.textContent = `${filtered.length} ${filtered.length === 1 ? "charity" : "charities"} found`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    noResults.hidden = false;
    return;
  }

  noResults.hidden = true;
  grid.innerHTML = filtered.map((c) => renderCard(c)).join("");
}

function renderCard(charity) {
  const initials = charity.name
    .split(/[\s-]+/)
    .filter((w) => w.length > 2 || charity.name.split(/[\s-]+/).length <= 2)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  const regionTags = charity.regions
    .slice(0, 3)
    .map((r) => `<span class="tag tag-region">${esc(r)}</span>`)
    .join("");
  const regionMore =
    charity.regions.length > 3
      ? `<span class="tag tag-more">+${charity.regions.length - 3}</span>`
      : "";

  const causeTags = charity.causes
    .slice(0, 3)
    .map((c) => `<span class="tag tag-cause">${esc(c)}</span>`)
    .join("");
  const causeMore =
    charity.causes.length > 3
      ? `<span class="tag tag-more">+${charity.causes.length - 3}</span>`
      : "";

  const safeId = Number(charity.id);
  const safeDonateUrl = escUrl(charity.donateUrl);

  return `
    <article class="charity-card" data-charity-id="${safeId}">
      <div class="card-top">
        <div class="card-avatar">${esc(initials)}</div>
        <div class="card-header">
          <h3 class="card-title">${esc(charity.name)}</h3>
          <span class="card-type">${esc(charity.type)}</span>
        </div>
      </div>
      <p class="card-desc">${esc(charity.shortDesc)}</p>
      <div class="card-tags">${regionTags}${regionMore}</div>
      <div class="card-tags">${causeTags}${causeMore}</div>
      <div class="card-actions">
        <button class="btn-details" data-open-modal="${safeId}">View Details</button>
        <a href="${safeDonateUrl}" target="_blank" rel="noopener noreferrer" class="btn-donate">Donate</a>
      </div>
    </article>`;
}

function openModal(id) {
  const charity = CHARITIES.find((c) => c.id === id);
  if (!charity) return;

  const overlay = document.getElementById("modalOverlay");
  const body = document.getElementById("modalBody");

  const safeWebsite = escUrl(charity.website);
  const safeDonateUrl = escUrl(charity.donateUrl);
  const displayUrl = esc(
    charity.website.replace("https://", "").replace("http://", "")
  );

  body.innerHTML = `
    <div class="modal-header-section">
      <h2>${esc(charity.name)}</h2>
      <span class="card-type">${esc(charity.type)}</span>
    </div>
    <p class="modal-desc">${esc(charity.shortDesc)}</p>

    <div class="modal-meta">
      <div class="meta-item"><strong>Founded</strong><br>${esc(String(charity.founded))}</div>
      <div class="meta-item"><strong>Headquarters</strong><br>${esc(charity.headquarters)}</div>
      <div class="meta-item"><strong>Website</strong><br><a href="${safeWebsite}" target="_blank" rel="noopener noreferrer">${displayUrl}</a></div>
    </div>

    <div class="modal-section">
      <h3>Where Your Donation Goes</h3>
      <ul class="funds-list">
        ${charity.howFundsUsed.map((item) => `<li>${esc(item)}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h3>Transparency &amp; Accountability</h3>
      <p>${esc(charity.transparency)}</p>
    </div>

    <div class="modal-section">
      <h3>Regions Served</h3>
      <div class="card-tags modal-tags">
        ${charity.regions.map((r) => `<span class="tag tag-region">${esc(r)}</span>`).join("")}
      </div>
    </div>

    <div class="modal-section">
      <h3>Causes</h3>
      <div class="card-tags modal-tags">
        ${charity.causes.map((c) => `<span class="tag tag-cause">${esc(c)}</span>`).join("")}
      </div>
    </div>

    <div class="modal-section">
      <h3>Payment Methods</h3>
      <div class="card-tags modal-tags">
        ${charity.paymentMethods.map((p) => `<span class="tag tag-payment">${esc(p)}</span>`).join("")}
      </div>
    </div>

    <div class="modal-cta">
      <a href="${safeDonateUrl}" target="_blank" rel="noopener noreferrer" class="btn-donate btn-donate-large">Donate to ${esc(charity.name)}</a>
    </div>`;

  overlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").hidden = true;
  document.body.style.overflow = "";
}

function openFilters() {
  document.getElementById("filtersPanel").classList.add("open");
  document.getElementById("filterBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeFilters() {
  document.getElementById("filtersPanel").classList.remove("open");
  document.getElementById("filterBackdrop").hidden = true;
  document.body.style.overflow = "";
}

function clearAllFilters() {
  state.search = "";
  state.causes.clear();
  state.regions.clear();
  state.types.clear();
  document.getElementById("searchInput").value = "";
  document
    .querySelectorAll('.filter-chip input[type="checkbox"]')
    .forEach((cb) => (cb.checked = false));
  renderGrid();
}

function bindEvents() {
  const searchInput = document.getElementById("searchInput");
  let debounceTimer;
  searchInput.addEventListener("input", (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      state.search = e.target.value.trim();
      renderGrid();
    }, 200);
  });

  document.addEventListener("change", (e) => {
    if (e.target.matches('.filter-chip input[type="checkbox"]')) {
      const key = e.target.dataset.filter;
      const val = e.target.value;
      if (state[key] instanceof Set) {
        if (e.target.checked) {
          state[key].add(val);
        } else {
          state[key].delete(val);
        }
        renderGrid();
      }
    }
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-modal]");
    if (btn) {
      const id = Number(btn.dataset.openModal);
      if (Number.isFinite(id)) openModal(id);
    }
  });

  document.getElementById("clearFilters").addEventListener("click", clearAllFilters);
  document.getElementById("clearFilters2").addEventListener("click", clearAllFilters);

  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeFilters();
    }
  });

  document.getElementById("mobileFilterBtn").addEventListener("click", openFilters);
  document.getElementById("filterCloseBtn").addEventListener("click", closeFilters);
  document.getElementById("filterBackdrop").addEventListener("click", closeFilters);
}

init();
