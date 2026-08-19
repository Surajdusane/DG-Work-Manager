/* DG Work Manager — modern rebuild */

const $ = (id) => document.getElementById(id);

let works = JSON.parse(localStorage.getItem("dg_works")) || [];
let amcs = JSON.parse(localStorage.getItem("dg_amcs")) || [];
let history = JSON.parse(localStorage.getItem("dg_history")) || [];

const PRIORITY_WEIGHT = { Urgent: 0, High: 1, Medium: 2, Low: 3 };
const PRIORITY_TONE = { Urgent: "destructive", High: "warning", Medium: "info", Low: "success" };

const ICON = {
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4.5 13.5H11L9.5 22 19 9.5h-6.5L13 2Z"/></svg>',
  repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
};
const meta = (icon, text) => `<span class="meta"><span class="meta-icon">${icon}</span>${text}</span>`;

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>' },
  { id: "tasks", label: "Tasks", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>' },
  { id: "amc", label: "AMC", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>' },
  { id: "customers", label: "Customers", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
  { id: "history", label: "History", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/></svg>' }
];

// ======================= DATA =======================

function saveAll() {
  localStorage.setItem("dg_works", JSON.stringify(works));
  localStorage.setItem("dg_amcs", JSON.stringify(amcs));
  localStorage.setItem("dg_history", JSON.stringify(history));
}

function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

// ======================= NAVIGATION =======================

function buildNav() {
  const desktop = $("navTabs");
  const mobile = $("mobileNav");

  desktop.innerHTML = NAV_ITEMS.map((item, i) =>
    `<button class="nav-pill" data-nav="${item.id}" data-index="${i}">
      <span class="nav-icon">${item.icon}</span>${item.label}
    </button>`
  ).join("");

  mobile.innerHTML = NAV_ITEMS.map(item =>
    `<button class="nav-mobile" data-nav="${item.id}">
      <span class="nav-mobile-icon">${item.icon}</span>
      <span class="nav-mobile-label">${item.label}</span>
    </button>`
  ).join("");

  document.querySelectorAll("[data-nav]").forEach(btn => {
    btn.addEventListener("click", () => showSection(btn.dataset.nav));
  });

  document.querySelectorAll("[data-goto]").forEach(btn => {
    btn.addEventListener("click", () => showSection(btn.dataset.goto));
  });
}

function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.toggle("active", s.id === id));
  document.querySelectorAll("[data-nav]").forEach(b =>
    b.classList.toggle("nav-active", b.dataset.nav === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderFor(id);
}

function renderFor(id) {
  if (id === "dashboard") renderDashboard();
  if (id === "tasks") renderTasks();
  if (id === "amc") renderAMC();
  if (id === "customers") renderCustomers();
  if (id === "history") renderHistory();
}

// ======================= CLOCK / DATE =======================

function tick() {
  const now = new Date();
  $("currentDate").textContent = now.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  $("clock").textContent = now.toLocaleTimeString(undefined, { hour12: false });
  $("dashDateLabel").textContent = now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
}
setInterval(tick, 1000);
tick();

// ======================= HELPERS =======================

const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const today = () => startOfDay(new Date());

function daysUntil(dateStr) {
  if (!dateStr) return null;
  const d = startOfDay(dateStr);
  return Math.round((d - today()) / 86400000);
}

function isOverdue(work) {
  const d = daysUntil(work.date);
  return d !== null && d < 0;
}

function isDueSoon(work, windowDays) {
  const d = daysUntil(work.date);
  return d !== null && d >= 0 && d <= windowDays;
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr + (dateStr.length === 10 ? "T00:00:00" : ""));
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

function formatTime(timeStr) {
  if (!timeStr) return "—";
  const [h, m] = timeStr.split(":").map(Number);
  if (isNaN(h)) return timeStr;
  const ap = h >= 12 ? "PM" : "AM";
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${String(m || 0).padStart(2, "0")} ${ap}`;
}

function sortedWorks(list) {
  return list.slice().sort((a, b) => {
    const dA = (a.date || "9999-12-31");
    const dB = (b.date || "9999-12-31");
    if (dA !== dB) return dA.localeCompare(dB);
    if ((a.time || "") !== (b.time || "")) return (a.time || "").localeCompare(b.time || "");
    return (PRIORITY_WEIGHT[a.priority] ?? 3) - (PRIORITY_WEIGHT[b.priority] ?? 3);
  });
}

function priorityBadge(priority) {
  const tone = PRIORITY_TONE[priority] || "muted";
  return `<span class="prio-badge prio-${tone}">${escapeHTML(priority)}</span>`;
}

function statusChip(text, tone) {
  return `<span class="status-chip status-${tone}">${escapeHTML(text)}</span>`;
}

function getAMCStatus(amc) {
  if (!amc.end) return "Active";
  const d = daysUntil(amc.end);
  if (d === null) return "Active";
  if (d < 0) return "Expired";
  if (d <= 30) return "Expiring";
  return "Active";
}

// ======================= TOASTS =======================

function toast(message, tone = "info") {
  const el = document.createElement("div");
  el.className = `toast toast-${tone}`;
  const icons = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.7 3.86a2 2 0 0 0-3.4 0z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>'
  };
  el.innerHTML = `<span class="toast-icon">${icons[tone] || icons.info}</span><span>${message}</span>`;
  $("toasts").appendChild(el);
  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 250);
  }, 2800);
}

// ======================= CONFIRM MODAL =======================

let confirmCallback = null;

function confirmAction(message, title, onYes) {
  $("confirmTitle").textContent = title || "Are you sure?";
  $("confirmMessage").textContent = message;
  confirmCallback = onYes;
  $("confirmModal").classList.remove("hidden");
  $("confirmOk").focus();
}

$("confirmCancel").addEventListener("click", () => $("confirmModal").classList.add("hidden"));
$("confirmOk").addEventListener("click", () => {
  $("confirmModal").classList.add("hidden");
  if (confirmCallback) confirmCallback();
});
$("confirmModal").addEventListener("click", (e) => {
  if (e.target === $("confirmModal")) $("confirmModal").classList.add("hidden");
});

// ======================= MODALS =======================

function openModal(id) {
  $(id).classList.remove("hidden");
  const focusable = $(id).querySelector("input:not([type=hidden]), select, textarea, button");
  if (focusable) focusable.focus();
}
function closeModal(id) { $(id).classList.add("hidden"); }

document.querySelectorAll("[data-close]").forEach(btn =>
  btn.addEventListener("click", () => closeModal(btn.dataset.close)));

document.querySelectorAll(".modal-backdrop").forEach(bd =>
  bd.addEventListener("click", (e) => { if (e.target === bd) bd.classList.add("hidden"); }));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.querySelectorAll(".modal-backdrop:not(.hidden)").forEach(m => m.classList.add("hidden"));
});

// ======================= WORK: ADD =======================

$("workForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = $("workTitle").value.trim();
  if (!title) { toast("Please enter a work name.", "error"); return; }
  works.push({
    id: Date.now(),
    title,
    customer: $("customerName").value.trim(),
    phone: $("customerPhone").value.trim(),
    dg: $("dgDetails").value.trim(),
    type: $("workType").value,
    description: $("workDescription").value.trim(),
    date: $("workDate").value,
    time: $("workTime").value,
    priority: $("workPriority").value,
    status: "Pending",
    createdAt: new Date().toLocaleString()
  });
  saveAll();
  e.target.reset();
  $("workPriority").value = "Medium";
  renderFor("tasks");
  toast("Work added.", "success");
});

// ======================= WORK: COMPLETE / DELETE =======================

function completeWork(id) {
  const work = works.find(w => w.id === id);
  if (!work) return;
  history.push({ ...work, status: "Completed", completedAt: new Date().toLocaleString() });
  works = works.filter(w => w.id !== id);
  saveAll();
  renderFor("tasks");
  toast("Marked complete and moved to history.", "success");
}

function deleteWork(id) {
  confirmAction("This will permanently remove the work item.", "Delete this work?", () => {
    works = works.filter(w => w.id !== id);
    saveAll();
    renderFor("tasks");
    toast("Work deleted.", "info");
  });
}

function restoreWork(id) {
  const item = history.find(h => h.id === id);
  if (!item) return;
  history = history.filter(h => h.id !== id);
  const { completedAt, ...rest } = item;
  works.push({ ...rest, status: "Pending" });
  saveAll();
  renderFor("history");
  toast("Restored to tasks.", "success");
}

function deleteHistory(id) {
  confirmAction("This will permanently remove the history entry.", "Delete from history?", () => {
    history = history.filter(h => h.id !== id);
    saveAll();
    renderFor("history");
    toast("History entry deleted.", "info");
  });
}

// ======================= WORK: EDIT =======================

function openEditWork(id) {
  const w = works.find(x => x.id === id);
  if (!w) return;
  $("editWorkId").value = w.id;
  $("editTitle").value = w.title || "";
  $("editCustomer").value = w.customer || "";
  $("editPhone").value = w.phone || "";
  $("editDg").value = w.dg || "";
  $("editType").value = w.type || "Service";
  $("editPriority").value = w.priority || "Medium";
  $("editDescription").value = w.description || "";
  $("editDate").value = w.date || "";
  $("editTime").value = w.time || "";
  openModal("editWorkModal");
}

$("editWorkForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const w = works.find(x => x.id === Number($("editWorkId").value));
  if (!w) return;
  Object.assign(w, {
    title: $("editTitle").value.trim(),
    customer: $("editCustomer").value.trim(),
    phone: $("editPhone").value.trim(),
    dg: $("editDg").value.trim(),
    type: $("editType").value,
    priority: $("editPriority").value,
    description: $("editDescription").value.trim(),
    date: $("editDate").value,
    time: $("editTime").value,
    editedAt: new Date().toLocaleString()
  });
  saveAll();
  closeModal("editWorkModal");
  renderFor("tasks");
  toast("Work updated.", "success");
});

// ======================= AMC: ADD =======================

$("amcForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const customer = $("amcCustomer").value.trim();
  if (!customer) { toast("Please enter a customer name.", "error"); return; }
  amcs.push({
    id: Date.now(),
    customer,
    phone: $("amcPhone").value.trim(),
    machine: $("amcMachine").value.trim(),
    engine: $("amcEngine").value.trim(),
    start: $("amcStart").value,
    end: $("amcEnd").value,
    nextService: $("amcNextService").value,
    frequency: $("amcFrequency").value,
    notes: $("amcNotes").value.trim(),
    status: "Active",
    createdAt: new Date().toLocaleString()
  });
  saveAll();
  e.target.reset();
  renderFor("amc");
  toast("AMC added.", "success");
});

function deleteAMC(id) {
  confirmAction("This will permanently remove this AMC contract.", "Delete this AMC?", () => {
    amcs = amcs.filter(a => a.id !== id);
    saveAll();
    renderFor("amc");
    toast("AMC deleted.", "info");
  });
}

function openEditAmc(id) {
  const a = amcs.find(x => x.id === id);
  if (!a) return;
  $("editAmcId").value = a.id;
  $("editAmcCustomer").value = a.customer || "";
  $("editAmcPhone").value = a.phone || "";
  $("editAmcMachine").value = a.machine || "";
  $("editAmcEngine").value = a.engine || "";
  $("editAmcStart").value = a.start || "";
  $("editAmcEnd").value = a.end || "";
  $("editAmcNext").value = a.nextService || "";
  $("editAmcFreq").value = a.frequency || "Monthly";
  $("editAmcNotes").value = a.notes || "";
  openModal("editAmcModal");
}

$("editAmcForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const a = amcs.find(x => x.id === Number($("editAmcId").value));
  if (!a) return;
  Object.assign(a, {
    customer: $("editAmcCustomer").value.trim(),
    phone: $("editAmcPhone").value.trim(),
    machine: $("editAmcMachine").value.trim(),
    engine: $("editAmcEngine").value.trim(),
    start: $("editAmcStart").value,
    end: $("editAmcEnd").value,
    nextService: $("editAmcNext").value,
    frequency: $("editAmcFreq").value,
    notes: $("editAmcNotes").value.trim(),
    editedAt: new Date().toLocaleString()
  });
  saveAll();
  closeModal("editAmcModal");
  renderFor("amc");
  toast("AMC updated.", "success");
});

// ======================= EXPORT / IMPORT / CLEAR =======================

$("exportBtn").addEventListener("click", () => {
  const payload = { app: "DG Work Manager", exportedAt: new Date().toISOString(), works, amcs, history };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `dg-work-manager-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Data exported.", "success");
});

$("importBtn").addEventListener("click", () => $("importFile").click());
$("importFile").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data.works) && !Array.isArray(data.amcs) && !Array.isArray(data.history)) {
        toast("Unrecognized file format.", "error");
        return;
      }
      confirmAction("Imported data will replace all current records.", "Import data?", () => {
        works = data.works || [];
        amcs = data.amcs || [];
        history = data.history || [];
        saveAll();
        renderAll();
        toast("Data imported.", "success");
      });
    } catch {
      toast("Could not read that file.", "error");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

$("clearBtn").addEventListener("click", () => {
  confirmAction("This deletes every work, AMC and history record from this device.", "Clear all data?", () => {
    works = []; amcs = []; history = [];
    saveAll();
    renderAll();
    toast("All data cleared.", "info");
  });
});

// ======================= PWA / INSTALL =======================

let deferredPrompt = null;
const installBtn = $("installBtn");
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

function hideInstallBtn() {
  installBtn.classList.add("hidden");
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (!isStandalone) installBtn.classList.remove("hidden");
});

window.addEventListener("appinstalled", () => {
  deferredPrompt = null;
  hideInstallBtn();
  toast("App installed. Check your home screen.", "success");
});

if (isIOS && !isStandalone) installBtn.classList.remove("hidden");

installBtn.addEventListener("click", async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") toast("App installed. Check your home screen.", "success");
    deferredPrompt = null;
    hideInstallBtn();
  } else if (isIOS) {
    toast("Tap the Share button, then \"Add to Home Screen\".", "info");
  } else {
    toast("Open the browser menu and choose \"Install app\" / \"Add to Home screen\".", "info");
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

// ======================= RENDER: TASKS =======================

function renderTasks() {
  const list = $("taskList");
  const search = $("taskSearch").value.toLowerCase();
  const filter = $("taskFilter").value;

  const filtered = works.filter(w => {
    const text = `${w.title} ${w.customer} ${w.type} ${w.dg} ${w.priority}`.toLowerCase();
    return text.includes(search) && (filter === "All" || w.type === filter);
  });

  $("tasksCount").textContent = filtered.length;

  if (filtered.length === 0) {
    list.innerHTML = `<div class="empty">${search || filter !== "All" ? "No work matches your filters." : "No pending work. Add your first job above."}</div>`;
    return;
  }

  list.innerHTML = sortedWorks(filtered).map(w => {
    const overdue = isOverdue(w);
    const d = daysUntil(w.date);
    const rail = overdue ? "destructive" : (PRIORITY_TONE[w.priority] || "info");
    const when = d === null ? statusChip("No date", "muted")
      : d === 0 ? statusChip("Today", "success")
      : d < 0 ? statusChip(`Overdue ${Math.abs(d)}d`, "destructive")
      : statusChip(d === 1 ? "Tomorrow" : `In ${d}d`, "info");

    return `
      <div class="item-card" style="--rail: var(--${rail})">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div class="min-w-0">
            <h3 class="truncate text-[15px] font-bold">${escapeHTML(w.title)}</h3>
            <p class="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-mutedfg">
              ${priorityBadge(w.priority)}<span class="font-mono">${escapeHTML(w.type)}</span>
            </p>
          </div>
          ${when}
        </div>
        <p class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-mutedfg">
          ${w.customer ? meta(ICON.user, escapeHTML(w.customer)) : ""}
          ${w.phone ? meta(ICON.phone, `<span class="font-mono">${escapeHTML(w.phone)}</span>`) : ""}
          ${w.dg ? meta(ICON.gear, escapeHTML(w.dg)) : ""}
        </p>
        ${w.description ? `<p class="mt-2 text-[13px] leading-relaxed text-mutedfg/90">${escapeHTML(w.description)}</p>` : ""}
        <p class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px] text-mutedfg">
          <span>${meta(ICON.calendar, formatDate(w.date))}</span><span>${meta(ICON.clock, formatTime(w.time))}</span>
        </p>
        <div class="mt-3 flex flex-wrap gap-1.5">
          <button class="btn btn-sm btn-success" onclick="completeWork(${w.id})">Complete</button>
          <button class="btn btn-sm btn-ghost" onclick="openEditWork(${w.id})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteWork(${w.id})">Delete</button>
        </div>
      </div>`;
  }).join("");
}

$("taskSearch").addEventListener("input", renderTasks);
$("taskFilter").addEventListener("change", renderTasks);

// ======================= RENDER: AMC =======================

function renderAMC() {
  const list = $("amcList");
  const search = $("amcSearch").value.toLowerCase();
  const filtered = amcs.filter(a => `${a.customer} ${a.machine} ${a.engine} ${a.frequency} ${a.notes}`.toLowerCase().includes(search));
  $("amcListCount").textContent = filtered.length;

  if (filtered.length === 0) {
    list.innerHTML = `<div class="empty">${search ? "No AMC matches your search." : "No AMC contracts yet. Add one on the left."}</div>`;
    return;
  }

  list.innerHTML = filtered.slice().reverse().map(a => {
    const status = getAMCStatus(a);
    const tone = status === "Expired" ? "destructive" : status === "Expiring" ? "warning" : "success";
    const rail = status === "Active" ? "chart4" : tone;
    const nextD = daysUntil(a.nextService);
    const nextChip = !a.nextService ? "" : nextD === null ? "" :
      nextD < 0 ? statusChip("Service overdue", "destructive")
      : nextD === 0 ? statusChip("Service today", "warning")
      : statusChip(`Service in ${nextD}d`, "info");

    return `
      <div class="item-card" style="--rail: var(--${rail})">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div class="min-w-0">
            <h3 class="truncate text-[15px] font-bold">${escapeHTML(a.customer)}</h3>
            <p class="mt-0.5 text-xs text-mutedfg">${escapeHTML(a.machine || "—")}</p>
          </div>
          ${statusChip(status, tone)}
        </div>
        <div class="mt-2 grid gap-1 font-mono text-[12px] text-mutedfg sm:grid-cols-2">
          ${a.phone ? meta(ICON.phone, escapeHTML(a.phone)) : ""}
          ${a.engine ? meta(ICON.bolt, escapeHTML(a.engine)) : ""}
          ${meta(ICON.calendar, `${formatDate(a.start)} → ${formatDate(a.end)}`)}
          ${meta(ICON.repeat, escapeHTML(a.frequency))}
        </div>
        ${nextChip ? `<div class="mt-2">${nextChip}</div>` : ""}
        ${a.notes ? `<p class="mt-2 text-[13px] text-mutedfg/90">${escapeHTML(a.notes)}</p>` : ""}
        <div class="mt-3 flex flex-wrap gap-1.5">
          <button class="btn btn-sm btn-ghost" onclick="openEditAmc(${a.id})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteAMC(${a.id})">Delete</button>
        </div>
      </div>`;
  }).join("");
}

$("amcSearch").addEventListener("input", renderAMC);

// ======================= RENDER: CUSTOMERS =======================

function renderCustomers() {
  const list = $("customerList");
  const search = $("customerSearch").value.toLowerCase();
  const map = {};

  amcs.forEach(a => {
    const key = a.customer.toLowerCase();
    if (!map[key]) map[key] = { name: a.customer, phone: a.phone, machine: a.machine, amcs: 0, jobs: 0, urgent: 0 };
    map[key].amcs++;
  });
  works.forEach(w => {
    if (!w.customer) return;
    const key = w.customer.toLowerCase();
    if (!map[key]) map[key] = { name: w.customer, phone: w.phone, machine: w.dg, amcs: 0, jobs: 0, urgent: 0 };
    map[key].jobs++;
    if (w.priority === "Urgent" || w.priority === "High") map[key].urgent++;
  });

  const result = Object.values(map).filter(c => c.name.toLowerCase().includes(search));
  $("customerCount").textContent = result.length;

  if (result.length === 0) {
    list.innerHTML = `<div class="empty sm:col-span-3">${search ? "No customer matches your search." : "No customers yet. Add a work item or AMC to build your directory."}</div>`;
    return;
  }

  list.innerHTML = result.sort((a, b) => b.amcs + b.jobs - (a.amcs + a.jobs)).map(c => {
    const total = c.amcs + c.jobs;
    return `
      <div class="item-card" style="--rail: var(--chart1)">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-sm font-bold text-foreground">
            ${escapeHTML(c.name.trim().charAt(0).toUpperCase() || "?")}
          </div>
          <div class="min-w-0">
            <h3 class="truncate text-[15px] font-bold">${escapeHTML(c.name)}</h3>
            <p class="font-mono text-[12px] text-mutedfg">${escapeHTML(c.phone || "No mobile")}</p>
          </div>
        </div>
        <div class="mt-3 flex flex-wrap gap-1.5">
          ${c.machine ? `<span class="chip">${escapeHTML(c.machine)}</span>` : ""}
          <span class="chip">${total} ${total === 1 ? "record" : "records"}</span>
          ${c.amcs ? `<span class="chip chip-success">${c.amcs} AMC</span>` : ""}
          ${c.urgent ? `<span class="chip chip-danger">${c.urgent} high</span>` : ""}
        </div>
      </div>`;
  }).join("");
}

$("customerSearch").addEventListener("input", renderCustomers);

// ======================= RENDER: HISTORY =======================

function renderHistory() {
  const list = $("historyList");
  const search = $("historySearch").value.toLowerCase();
  const filtered = history.filter(h => `${h.title} ${h.customer} ${h.type} ${h.dg}`.toLowerCase().includes(search));
  $("historyCount").textContent = filtered.length;

  if (filtered.length === 0) {
    list.innerHTML = `<div class="empty">${search ? "No history matches your search." : "Nothing completed yet. Complete a task and it lands here."}</div>`;
    return;
  }

  list.innerHTML = filtered.slice().reverse().map(h => `
    <div class="item-card" style="--rail: var(--success)">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div class="min-w-0">
          <h3 class="truncate text-[15px] font-bold">${escapeHTML(h.title)}</h3>
          <p class="mt-0.5 text-xs text-mutedfg">${escapeHTML(h.customer || "—")} · <span class="font-mono">${escapeHTML(h.type)}</span></p>
        </div>
        ${statusChip("Done", "success")}
      </div>
      <p class="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] text-mutedfg">
        ${h.dg ? meta(ICON.gear, escapeHTML(h.dg)) : ""}
        ${meta(ICON.calendar, formatDate(h.date))}
        ${meta(ICON.check, h.completedAt || "—")}
      </p>
      <div class="mt-3 flex flex-wrap gap-1.5">
        <button class="btn btn-sm btn-success" onclick="restoreWork(${h.id})">Restore to tasks</button>
        <button class="btn btn-sm btn-danger" onclick="deleteHistory(${h.id})">Delete</button>
      </div>
    </div>`).join("");
}

$("historySearch").addEventListener("input", renderHistory);

// ======================= RENDER: DASHBOARD =======================

function renderDashboard() {
  const pending = works.length;
  const completed = history.length;
  const overdue = works.filter(isOverdue).length;
  const activeAMC = amcs.filter(a => getAMCStatus(a) === "Active" || getAMCStatus(a) === "Expiring").length;
  const upcoming = works.filter(w => isDueSoon(w, 7)).length;

  $("totalCount").textContent = pending + completed;
  $("pendingCount").textContent = pending;
  $("completedCount").textContent = completed;
  $("overdueCount").textContent = overdue;
  $("amcCount").textContent = activeAMC;
  $("upcomingCount").textContent = upcoming;

  // Next up timeline
  const upNext = sortedWorks(works).filter(w => !isOverdue(w)).slice(0, 6);
  $("dashUpNextCount").textContent = `${upNext.length}/${works.length}`;
  const upList = $("dashboardUpNext");
  if (upNext.length === 0) {
    upList.innerHTML = `<div class="empty">All clear. Add work to see it here.</div>`;
  } else {
    upList.innerHTML = upNext.map(w => {
      const tone = PRIORITY_TONE[w.priority] || "info";
      const d = daysUntil(w.date);
      const when = d === null ? "No date" : d === 0 ? "Today" : d === 1 ? "Tomorrow" : `In ${d} days`;
      return `
        <div class="timeline-item" style="--tone: var(--${tone})">
          <span class="timeline-dot"></span>
          <div class="min-w-0 flex-1">
            <p class="truncate text-[13px] font-semibold">${escapeHTML(w.title)}</p>
            <p class="truncate text-[11px] text-mutedfg">${escapeHTML(w.customer || "—")} · <span class="font-mono">${escapeHTML(w.type)}</span></p>
          </div>
          <span class="shrink-0 text-[11px] font-mono text-mutedfg">${when}</span>
        </div>`;
    }).join("");
  }

  // Overdue list
  const overdueList = $("dashboardOverdue");
  const overdueWorks = works.filter(isOverdue);
  if (overdueWorks.length === 0) {
    overdueList.innerHTML = `<p class="text-[13px] text-mutedfg">Nothing overdue. Good.</p>`;
  } else {
    overdueList.innerHTML = overdueWorks.slice(0, 5).map(w => `
      <div class="mini-row">
        <span class="min-w-0 flex-1 truncate text-[13px] font-semibold">${escapeHTML(w.title)}</span>
        <span class="font-mono text-[11px] text-destructivefg">${formatDate(w.date)}</span>
      </div>`).join("");
  }

  // AMC expiring
  const amcList = $("dashboardAmc");
  const expiring = amcs.map(a => ({ a, d: daysUntil(a.end) }))
    .filter(({ a, d }) => d !== null && d >= 0 && d <= 30);
  if (expiring.length === 0) {
    amcList.innerHTML = `<p class="text-[13px] text-mutedfg">No AMC expiring in the next 30 days.</p>`;
  } else {
    amcList.innerHTML = expiring.sort((x, y) => x.d - y.d).slice(0, 5).map(({ a, d }) => `
      <div class="mini-row">
        <span class="min-w-0 flex-1 truncate text-[13px] font-semibold">${escapeHTML(a.customer)}</span>
        <span class="font-mono text-[11px] text-warningfg">${d === 0 ? "today" : `${d}d`}</span>
      </div>`).join("");
  }
}

// ======================= INIT =======================

function renderAll() {
  renderDashboard();
  renderTasks();
  renderAMC();
  renderCustomers();
  renderHistory();
}

buildNav();
showSection("dashboard");


