let works =
  JSON.parse(localStorage.getItem("dg_works")) || [];

let amcs =
  JSON.parse(localStorage.getItem("dg_amcs")) || [];

let history =
  JSON.parse(localStorage.getItem("dg_history")) || [];


// =========================
// SAVE DATA
// =========================

function saveAll() {

  localStorage.setItem(
    "dg_works",
    JSON.stringify(works)
  );

  localStorage.setItem(
    "dg_amcs",
    JSON.stringify(amcs)
  );

  localStorage.setItem(
    "dg_history",
    JSON.stringify(history)
  );
}


// =========================
// SECTION NAVIGATION
// =========================

function showSection(id) {

  document.querySelectorAll(".section")
    .forEach(section => {
      section.classList.remove("active");
    });

  document.getElementById(id)
    .classList.add("active");

  if (id === "dashboard") renderDashboard();
  if (id === "tasks") renderTasks();
  if (id === "amc") renderAMC();
  if (id === "customers") renderCustomers();
  if (id === "history") renderHistory();
}


// =========================
// ADD WORK
// =========================

function addWork() {

  const title =
    document.getElementById("workTitle").value.trim();

  const customer =
    document.getElementById("customerName").value.trim();

  const phone =
    document.getElementById("customerPhone").value.trim();

  const dg =
    document.getElementById("dgDetails").value.trim();

  const type =
    document.getElementById("workType").value;

  const description =
    document.getElementById("workDescription").value.trim();

  const date =
    document.getElementById("workDate").value;

  const time =
    document.getElementById("workTime").value;

  const priority =
    document.getElementById("workPriority").value;


  if (!title) {

    alert("Please enter work name.");

    return;
  }


  const work = {

    id: Date.now(),

    title,

    customer,

    phone,

    dg,

    type,

    description,

    date,

    time,

    priority,

    status: "Pending",

    createdAt:
      new Date().toLocaleString()

  };


  works.push(work);

  saveAll();

  clearWorkForm();

  renderTasks();

  renderDashboard();

  alert("Work added successfully.");
}


// =========================
// CLEAR WORK FORM
// =========================

function clearWorkForm() {

  document.getElementById("workTitle").value = "";

  document.getElementById("customerName").value = "";

  document.getElementById("customerPhone").value = "";

  document.getElementById("dgDetails").value = "";

  document.getElementById("workDescription").value = "";

  document.getElementById("workDate").value = "";

  document.getElementById("workTime").value = "";

  document.getElementById("workPriority").value = "Medium";
}


// =========================
// COMPLETE WORK
// =========================

function completeWork(id) {

  const work =
    works.find(item => item.id === id);

  if (!work) return;


  const completedWork = {

    ...work,

    status: "Completed",

    completedAt:
      new Date().toLocaleString()

  };


  history.push(completedWork);


  works =
    works.filter(item => item.id !== id);


  saveAll();

  renderTasks();

  renderHistory();

  renderDashboard();

  alert("Work completed and moved to History.");
}


// =========================
// DELETE WORK
// =========================

function deleteWork(id) {

  if (!confirm("Delete this work?")) return;


  works =
    works.filter(item => item.id !== id);


  saveAll();

  renderTasks();

  renderDashboard();
}


// =========================
// RESCHEDULE
// =========================

function rescheduleWork(id) {

  const work =
    works.find(item => item.id === id);

  if (!work) return;


  const newDate =
    prompt(
      "Enter new date (YYYY-MM-DD):",
      work.date || ""
    );


  if (newDate === null) return;


  const newTime =
    prompt(
      "Enter new time (HH:MM):",
      work.time || ""
    );


  if (newTime === null) return;


  work.date = newDate;

  work.time = newTime;

  work.rescheduledAt =
    new Date().toLocaleString();


  saveAll();

  renderTasks();

  renderDashboard();
}


// =========================
// EDIT WORK
// =========================

function editWork(id) {

  const work =
    works.find(item => item.id === id);

  if (!work) return;


  const newTitle =
    prompt(
      "Work name:",
      work.title
    );


  if (newTitle === null || !newTitle.trim()) return;


  work.title = newTitle.trim();


  const newCustomer =
    prompt(
      "Customer:",
      work.customer
    );


  if (newCustomer !== null) {
    work.customer = newCustomer;
  }


  const newDate =
    prompt(
      "Date (YYYY-MM-DD):",
      work.date
    );


  if (newDate !== null) {
    work.date = newDate;
  }


  const newTime =
    prompt(
      "Time (HH:MM):",
      work.time
    );


  if (newTime !== null) {
    work.time = newTime;
  }


  saveAll();

  renderTasks();

  renderDashboard();
}


// =========================
// ADD AMC
// =========================

function addAMC() {

  const customer =
    document.getElementById("amcCustomer").value.trim();

  const phone =
    document.getElementById("amcPhone").value.trim();

  const machine =
    document.getElementById("amcMachine").value.trim();

  const engine =
    document.getElementById("amcEngine").value.trim();

  const start =
    document.getElementById("amcStart").value;

  const end =
    document.getElementById("amcEnd").value;

  const nextService =
    document.getElementById("amcNextService").value;

  const frequency =
    document.getElementById("amcFrequency").value;

  const notes =
    document.getElementById("amcNotes").value.trim();


  if (!customer) {

    alert("Please enter customer name.");

    return;
  }


  const amc = {

    id: Date.now(),

    customer,

    phone,

    machine,

    engine,

    start,

    end,

    nextService,

    frequency,

    notes,

    status: "Active",

    createdAt:
      new Date().toLocaleString()

  };


  amcs.push(amc);

  saveAll();

  clearAMCForm();

  renderAMC();

  renderDashboard();

  renderCustomers();

  alert("AMC added successfully.");
}


// =========================
// CLEAR AMC FORM
// =========================

function clearAMCForm() {

  document.getElementById("amcCustomer").value = "";

  document.getElementById("amcPhone").value = "";

  document.getElementById("amcMachine").value = "";

  document.getElementById("amcEngine").value = "";

  document.getElementById("amcStart").value = "";

  document.getElementById("amcEnd").value = "";

  document.getElementById("amcNextService").value = "";

  document.getElementById("amcNotes").value = "";
}


// =========================
// DELETE AMC
// =========================

function deleteAMC(id) {

  if (!confirm("Delete this AMC?")) return;


  amcs =
    amcs.filter(item => item.id !== id);


  saveAll();

  renderAMC();

  renderDashboard();

  renderCustomers();
}


// =========================
// AMC STATUS
// =========================

function getAMCStatus(amc) {

  if (!amc.end) return "Active";


  const today =
    new Date();

  today.setHours(0, 0, 0, 0);


  const end =
    new Date(amc.end);

  end.setHours(0, 0, 0, 0);


  if (end < today) {
    return "Expired";
  }


  return "Active";
}


// =========================
// AMC RENDER
// =========================

function renderAMC() {

  const list =
    document.getElementById("amcList");

  const search =
    document.getElementById("amcSearch")
      .value
      .toLowerCase();


  const filtered =
    amcs.filter(amc => {

      const text =
        `${amc.customer}
        ${amc.machine}
        ${amc.engine}`
          .toLowerCase();

      return text.includes(search);
    });


  if (filtered.length === 0) {

    list.innerHTML =
      '<div class="empty">No AMC records.</div>';

    return;
  }


  list.innerHTML = "";


  filtered
    .slice()
    .reverse()
    .forEach(amc => {

      const status =
        getAMCStatus(amc);


      const div =
        document.createElement("div");


      div.className =
        status === "Expired"
          ? "amc-item amc-expired"
          : "amc-item amc-active";


      div.innerHTML = `

        <h3>
          ${escapeHTML(amc.customer)}
        </h3>

        <p>
          <b>Mobile:</b>
          ${escapeHTML(amc.phone || "-")}
        </p>

        <p>
          <b>DG:</b>
          ${escapeHTML(amc.machine || "-")}
        </p>

        <p>
          <b>Engine / Serial:</b>
          ${escapeHTML(amc.engine || "-")}
        </p>

        <p>
          <b>AMC:</b>
          ${amc.start || "-"} → ${amc.end || "-"}
        </p>

        <p>
          <b>Next Service:</b>
          ${amc.nextService || "-"}
        </p>

        <p>
          <b>Frequency:</b>
          ${amc.frequency}
        </p>

        <p>
          <b>Status:</b>
          ${status}
        </p>

        <p>
          ${escapeHTML(amc.notes || "")}
        </p>

        <button
          class="delete"
          onclick="deleteAMC(${amc.id})">
          Delete AMC
        </button>

      `;


      list.appendChild(div);

    });
}


// =========================
// TASK RENDER
// =========================

function renderTasks() {

  const list =
    document.getElementById("taskList");


  const search =
    document.getElementById("taskSearch")
      .value
      .toLowerCase();


  const filter =
    document.getElementById("taskFilter")
      .value;


  const today =
    new Date();

  today.setHours(0, 0, 0, 0);


  const filtered =
    works.filter(work => {

      const text =
        `${work.title}
        ${work.customer}
        ${work.type}
        ${work.dg}`
          .toLowerCase();


      const searchMatch =
        text.includes(search);


      const filterMatch =
        filter === "All" ||
        work.type === filter;


      return searchMatch && filterMatch;
    });


  if (filtered.length === 0) {

    list.innerHTML =
      '<div class="empty">No pending work.</div>';

    return;
  }


  list.innerHTML = "";


  filtered
    .slice()
    .reverse()
    .forEach(work => {

      const overdue =
        isOverdue(work);


      const div =
        document.createElement("div");


      div.className =
        overdue
          ? "task overdue"
          : "task";


      div.innerHTML = `

        <h3>
          ${escapeHTML(work.title)}
        </h3>

        <p>
          <span class="badge">
            ${work.type}
          </span>
        </p>

        <p>
          <b>Customer:</b>
          ${escapeHTML(work.customer || "-")}
        </p>

        <p>
          <b>Mobile:</b>
          ${escapeHTML(work.phone || "-")}
        </p>

        <p>
          <b>DG:</b>
          ${escapeHTML(work.dg || "-")}
        </p>

        <p>
          <b>Description:</b>
          ${escapeHTML(work.description || "-")}
        </p>

        <p>
          <b>Date:</b>
          ${work.date || "Not set"}
        </p>

        <p>
          <b>Time:</b>
          ${work.time || "Not set"}
        </p>

        <p>
          <b>Priority:</b>
          <span class="priority-${work.priority.toLowerCase()}">
            ${work.priority}
          </span>
        </p>

        ${
          overdue
          ? `<p class="priority-urgent">
               ⚠ OVERDUE
             </p>`
          : ""
        }

        <button
          class="complete"
          onclick="completeWork(${work.id})">
          ✓ Complete
        </button>

        <button
          class="reschedule"
          onclick="rescheduleWork(${work.id})">
          🔄 Reschedule
        </button>

        <button
          class="edit"
          onclick="editWork(${work.id})">
          ✏ Edit
        </button>

        <button
          class="delete"
          onclick="deleteWork(${work.id})">
          Delete
        </button>

      `;


      list.appendChild(div);

    });
}


// =========================
// OVERDUE
// =========================

function isOverdue(work) {

  if (!work.date) return false;


  const today =
    new Date();

  today.setHours(0, 0, 0, 0);


  const date =
    new Date(work.date);

  date.setHours(0, 0, 0, 0);


  return date < today;
}


// =========================
// HISTORY
// =========================

function renderHistory() {

  const list =
    document.getElementById("historyList");


  const search =
    document.getElementById("historySearch")
      .value
      .toLowerCase();


  const filtered =
    history.filter(item => {

      const text =
        `${item.title}
        ${item.customer}
        ${item.type}
        ${item.dg}`
          .toLowerCase();

      return text.includes(search);
    });


  if (filtered.length === 0) {

    list.innerHTML =
      '<div class="empty">No completed work yet.</div>';

    return;
  }


  list.innerHTML = "";


  filtered
    .slice()
    .reverse()
    .forEach(item => {

      const div =
        document.createElement("div");


      div.className =
        "history-item";


      div.innerHTML = `

        <h3>
          ✓ ${escapeHTML(item.title)}
        </h3>

        <p>
          <b>Customer:</b>
          ${escapeHTML(item.customer || "-")}
        </p>

        <p>
          <b>Type:</b>
          ${item.type}
        </p>

        <p>
          <b>DG:</b>
          ${escapeHTML(item.dg || "-")}
        </p>

        <p>
          <b>Work Date:</b>
          ${item.date || "-"}
        </p>

        <p>
          <b>Completed:</b>
          ${item.completedAt}
        </p>

      `;


      list.appendChild(div);

    });
}


// =========================
// CUSTOMERS
// =========================

function renderCustomers() {

  const list =
    document.getElementById("customerList");


  const search =
    document.getElementById("customerSearch")
      .value
      .toLowerCase();


  const customers = {};


  amcs.forEach(amc => {

    const key =
      amc.customer.toLowerCase();


    if (!customers[key]) {

      customers[key] = {

        name: amc.customer,

        phone: amc.phone,

        machine: amc.machine,

        amcs: 0

      };

    }


    customers[key].amcs++;

  });


  works.forEach(work => {

    if (!work.customer) return;


    const key =
      work.customer.toLowerCase();


    if (!customers[key]) {

      customers[key] = {

        name: work.customer,

        phone: work.phone,

        machine: work.dg,

        amcs: 0

      };

    }

  });


  const result =
    Object.values(customers)
      .filter(customer =>
        customer.name
          .toLowerCase()
          .includes(search)
      );


  if (result.length === 0) {

    list.innerHTML =
      '<div class="empty">No customers found.</div>';

    return;
  }


  list.innerHTML = "";


  result.forEach(customer => {

    const div =
      document.createElement("div");


    div.className =
      "customer-item";


    div.innerHTML = `

      <h3>
        ${escapeHTML(customer.name)}
      </h3>

      <p>
        <b>Mobile:</b>
        ${escapeHTML(customer.phone || "-")}
      </p>

      <p>
        <b>DG:</b>
        ${escapeHTML(customer.machine || "-")}
      </p>

      <p>
        <b>AMC Records:</b>
        ${customer.amcs}
      </p>

    `;


    list.appendChild(div);

  });
}


// =========================
// DASHBOARD
// =========================

function renderDashboard() {

  const pending =
    works.length;


  const completed =
    history.length;


  const overdue =
    works.filter(isOverdue).length;


  const activeAMC =
    amcs.filter(
      amc => getAMCStatus(amc) === "Active"
    ).length;


  const upcoming =
    works.filter(work => {

      if (!work.date) return false;


      const date =
        new Date(work.date);


      const today =
        new Date();


      today.setHours(0,0,0,0);


      const difference =
        (date - today) /
        (1000 * 60 * 60 * 24);


      return difference >= 0 &&
             difference <= 7;

    }).length;


  document.getElementById("totalCount")
    .innerText =
    pending + completed;


  document.getElementById("pendingCount")
    .innerText =
    pending;


  document.getElementById("completedCount")
    .innerText =
    completed;


  document.getElementById("overdueCount")
    .innerText =
    overdue;


  document.getElementById("amcCount")
    .innerText =
    activeAMC;


  document.getElementById("upcomingCount")
    .innerText =
    upcoming;


  const list =
    document.getElementById("dashboardList");


  const upcomingWorks =
    works
      .filter(work => work.date)
      .sort(
        (a,b) =>
          new Date(a.date) -
          new Date(b.date)
      )
      .slice(0, 8);


  if (upcomingWorks.length === 0) {

    list.innerHTML =
      '<div class="empty">No upcoming work.</div>';

    return;
  }


  list.innerHTML = "";


  upcomingWorks.forEach(work => {

    const div =
      document.createElement("div");


    div.className = "task";


    div.innerHTML = `

      <h3>
        ${escapeHTML(work.title)}
      </h3>

      <p>
        <b>Customer:</b>
        ${escapeHTML(work.customer || "-")}
      </p>

      <p>
        <b>Type:</b>
        ${work.type}
      </p>

      <p>
        <b>Date:</b>
        ${work.date}
      </p>

    `;


    list.appendChild(div);

  });
}


// =========================
// SECURITY
// =========================

function escapeHTML(text) {

  const div =
    document.createElement("div");

  div.textContent =
    text == null ? "" : text;

  return div.innerHTML;
}


// =========================
// INITIAL LOAD
// =========================

renderDashboard();

renderTasks();

renderAMC();

renderCustomers();

renderHistory();