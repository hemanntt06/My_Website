const seed = {
  projects: [
    {name:"Summit Convention",client:"Summit Events",status:"In progress",due:"2026-12-28",value:95000,progress:72},
    {name:"Cedar Clinic",client:"Cedar Health",status:"Review",due:"2026-12-30",value:82000,progress:88},
    {name:"Northstar Fitness",client:"Northstar Gym",status:"Planning",due:"2027-01-12",value:68000,progress:32},
    {name:"Little Oak Cafe",client:"Oak Hospitality",status:"In progress",due:"2027-01-20",value:54000,progress:58},
    {name:"Brightpath",client:"Brightpath Accounting",status:"Completed",due:"2026-12-18",value:61000,progress:100},
    {name:"Harborview",client:"Harborview Hospital",status:"Review",due:"2027-01-08",value:125000,progress:91}
  ],
  leads: [
    {name:"Mehta Dental",company:"Dental practice",value:"₹80k",stage:"New"},
    {name:"Green Basket",company:"Organic grocery",value:"₹55k",stage:"New"},
    {name:"Hotel Aster",company:"Boutique hotel",value:"₹140k",stage:"Qualified"},
    {name:"Rural Works",company:"Architecture studio",value:"₹75k",stage:"Qualified"},
    {name:"FitLab",company:"Wellness brand",value:"₹95k",stage:"Proposal"},
    {name:"Paper & Co.",company:"Stationery store",value:"₹48k",stage:"Proposal"}
  ],
  proposals: [
    {name:"Website redesign",client:"Summit Events",status:"Sent",value:95000,expires:"Jan 02"},
    {name:"Booking website",client:"Cedar Health",status:"Draft",value:82000,expires:"Jan 08"},
    {name:"E-commerce build",client:"Green Basket",status:"Review",value:110000,expires:"Jan 11"}
  ],
  clients: [
    {name:"Summit Events",contact:"Aarav Mehta",projects:2,value:125000,status:"Active"},
    {name:"Cedar Health",contact:"Priya Shah",projects:1,value:82000,status:"Active"},
    {name:"Northstar Gym",contact:"Rohan Kumar",projects:1,value:68000,status:"Active"},
    {name:"Brightpath Accounting",contact:"Neha Rao",projects:1,value:61000,status:"Completed"}
  ],
  team: [
    {name:"Aditi Sharma",role:"Project lead",initials:"AS"},
    {name:"Kabir Joshi",role:"Frontend developer",initials:"KJ"},
    {name:"Maya Nair",role:"UI designer",initials:"MN"},
    {name:"Dev Patel",role:"Backend developer",initials:"DP"}
  ],
  activities: [
    {icon:"✓",title:"Cedar Clinic moved to review",meta:"Aditi · 18 minutes ago"},
    {icon:"+",title:"New lead: Mehta Dental",meta:"Website enquiry · 1 hour ago"},
    {icon:"◇",title:"Summit proposal viewed",meta:"Client opened proposal · 3 hours ago"},
    {icon:"↗",title:"Northstar milestone completed",meta:"Discovery sign-off · Yesterday"}
  ]
};

const saved = localStorage.getItem("developerspace-workspace");
const data = saved ? JSON.parse(saved) : structuredClone(seed);
const save = () => localStorage.setItem("developerspace-workspace", JSON.stringify(data));
const money = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

const statusClass = (status) => `status status-${status.toLowerCase().replace(" ", "-")}`;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;" })[char]);

function renderDashboard() {
  document.querySelector("#stat-projects").textContent = data.projects.filter((p) => p.status !== "Completed").length;
  document.querySelector("#stat-proposals").textContent = data.proposals.length;
  document.querySelector("#stat-leads").textContent = data.leads.length;
  document.querySelector("#stat-value").textContent = money(data.projects.reduce((sum, p) => sum + Number(p.value || 0), 0));
  document.querySelector("#project-count").textContent = data.projects.length;
  document.querySelector("#lead-count").textContent = data.leads.length;
  document.querySelector("#dashboard-projects").innerHTML = data.projects.slice(0,5).map((project) => `<tr><td><strong>${escapeHtml(project.name)}</strong></td><td>${escapeHtml(project.client)}</td><td><span class="${statusClass(project.status)}">${escapeHtml(project.status)}</span></td><td>${escapeHtml(project.due)}</td></tr>`).join("");
  document.querySelector("#activity-list").innerHTML = data.activities.map((item) => `<div class="activity-item"><span class="activity-icon">${item.icon}</span><div><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.meta)}</p></div></div>`).join("");
}

function renderProjects(filter = "all") {
  const projects = filter === "all" ? data.projects : data.projects.filter((project) => project.status === filter);
  document.querySelector("#projects-grid").innerHTML = projects.map((project) => `<article class="project-card-app"><div class="project-card-app-top"><span class="project-symbol">${escapeHtml(project.name.charAt(0))}</span><span class="${statusClass(project.status)}">${escapeHtml(project.status)}</span></div><h2>${escapeHtml(project.name)}</h2><p>${escapeHtml(project.client)} · ${money(project.value)}</p><div class="progress-track"><i style="width:${project.progress || 0}%"></i></div><div class="project-meta-line"><span>Due ${escapeHtml(project.due)}</span><span>${project.progress || 0}% complete</span></div></article>`).join("");
}

function renderClients() {
  document.querySelector("#clients-table").innerHTML = data.clients.map((client) => `<tr><td><strong>${escapeHtml(client.name)}</strong></td><td>${escapeHtml(client.contact)}</td><td>${client.projects}</td><td>${money(client.value)}</td><td><span class="${client.status === "Active" ? "status status-progress" : "status status-completed"}">${escapeHtml(client.status)}</span></td></tr>`).join("");
}

function renderProposals() {
  document.querySelector("#proposal-grid").innerHTML = data.proposals.map((proposal) => `<article class="proposal-card"><span class="${statusClass(proposal.status)}">${escapeHtml(proposal.status)}</span><h2>${escapeHtml(proposal.name)}</h2><p>${escapeHtml(proposal.client)} · Expires ${escapeHtml(proposal.expires)}</p><div class="proposal-total"><span>Proposal value</span><strong>${money(proposal.value)}</strong></div></article>`).join("");
}

function renderLeads() {
  const stages = ["New","Qualified","Proposal"];
  document.querySelector("#lead-kanban").innerHTML = stages.map((stage) => `<section class="kanban-column"><h2>${stage} · ${data.leads.filter((lead) => lead.stage === stage).length}</h2>${data.leads.filter((lead) => lead.stage === stage).map((lead) => `<article class="lead-card"><h3>${escapeHtml(lead.name)}</h3><p>${escapeHtml(lead.company)} · ${escapeHtml(lead.value)}</p></article>`).join("")}</section>`).join("");
}

function renderTeam() {
  document.querySelector("#team-grid").innerHTML = data.team.map((member) => `<article class="team-card"><span class="team-avatar">${escapeHtml(member.initials)}</span><h2>${escapeHtml(member.name)}</h2><p>${escapeHtml(member.role)}</p></article>`).join("");
}

function renderAll() { renderDashboard(); renderProjects(); renderClients(); renderProposals(); renderLeads(); renderTeam(); }

document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll("[data-view]").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.querySelector(`#view-${button.dataset.view}`).classList.add("active");
  document.querySelector("#app-sidebar").classList.remove("open");
  document.querySelector("#sidebar-toggle").setAttribute("aria-expanded","false");
}));

document.querySelectorAll("[data-go-view]").forEach((button) => button.addEventListener("click", () => document.querySelector(`[data-view="${button.dataset.goView}"]`).click()));
document.querySelector("#sidebar-toggle").addEventListener("click", (event) => {
  const sidebar = document.querySelector("#app-sidebar");
  sidebar.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(sidebar.classList.contains("open")));
});

document.querySelector("#project-tabs").addEventListener("click", (event) => {
  if (!event.target.matches("button")) return;
  document.querySelectorAll("#project-tabs button").forEach((button) => button.classList.remove("active"));
  event.target.classList.add("active");
  renderProjects(event.target.dataset.filter);
});

document.querySelector("#global-search").addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  if (!query) { renderProjects(); return; }
  document.querySelector("#projects-grid").innerHTML = data.projects.filter((project) => `${project.name} ${project.client} ${project.status}`.toLowerCase().includes(query)).map((project) => `<article class="project-card-app"><h2>${escapeHtml(project.name)}</h2><p>${escapeHtml(project.client)}</p></article>`).join("");
});

document.querySelectorAll("[data-open-project]").forEach((button) => button.addEventListener("click", () => document.querySelector("#project-dialog").showModal()));
document.querySelector("#project-form").addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  data.projects.unshift({name:form.get("name"),client:form.get("client"),due:form.get("due"),status:form.get("status"),value:Number(form.get("value") || 0),progress:0});
  save(); renderAll(); event.currentTarget.reset(); document.querySelector("#project-dialog").close();
});

function openSimple(type) {
  const dialog = document.querySelector("#simple-dialog");
  const fields = document.querySelector("#simple-fields");
  const configs = {
    client:{kicker:"Relationships",title:"Add client",html:'<label>Name<input name="name" required></label><label>Contact<input name="contact" required></label>'},
    proposal:{kicker:"Sales",title:"New proposal",html:'<label>Proposal name<input name="name" required></label><label>Client<input name="client" required></label><label>Value<input name="value" type="number" required></label><label>Status<select name="status"><option>Draft</option><option>Sent</option><option>Review</option></select></label>'},
    lead:{kicker:"Pipeline",title:"Add lead",html:'<label>Name<input name="name" required></label><label>Company<input name="company" required></label><label>Value<input name="value" required></label><label>Stage<select name="stage"><option>New</option><option>Qualified</option><option>Proposal</option></select></label>'},
    team:{kicker:"People",title:"Invite member",html:'<label>Name<input name="name" required></label><label>Role<input name="role" required></label>'}
  };
  const config = configs[type];
  document.querySelector("#simple-kicker").textContent = config.kicker;
  document.querySelector("#simple-title").textContent = config.title;
  fields.innerHTML = config.html;
  dialog.dataset.type = type;
  dialog.showModal();
}

document.querySelector("[data-open-client]").addEventListener("click", () => openSimple("client"));
document.querySelector("[data-open-proposal]").addEventListener("click", () => openSimple("proposal"));
document.querySelector("[data-open-lead]").addEventListener("click", () => openSimple("lead"));
document.querySelector("[data-open-team]").addEventListener("click", () => openSimple("team"));

document.querySelector("#simple-form").addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  const type = event.currentTarget.closest("dialog").dataset.type;
  const form = new FormData(event.currentTarget);
  if (type === "client") data.clients.unshift({name:form.get("name"),contact:form.get("contact"),projects:0,value:0,status:"Active"});
  if (type === "proposal") data.proposals.unshift({name:form.get("name"),client:form.get("client"),value:Number(form.get("value")),status:form.get("status"),expires:"TBD"});
  if (type === "lead") data.leads.unshift({name:form.get("name"),company:form.get("company"),value:form.get("value"),stage:form.get("stage")});
  if (type === "team") { const name = form.get("name"); data.team.push({name,role:form.get("role"),initials:name.split(" ").map((part) => part[0]).join("").slice(0,2).toUpperCase()}); }
  save(); renderAll(); event.currentTarget.reset(); document.querySelector("#simple-dialog").close();
});

document.querySelector("#role-select").addEventListener("change", (event) => {
  const clientView = event.target.value === "client";
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.hidden = clientView && !["projects","proposals"].includes(item.dataset.view);
  });
  if (clientView) document.querySelector('[data-view="projects"]').click();
  else document.querySelector('[data-view="dashboard"]').click();
});

let deferredInstall;
window.addEventListener("beforeinstallprompt", (event) => { event.preventDefault(); deferredInstall = event; document.querySelector("#install-button").hidden = false; });
document.querySelector("#install-button").addEventListener("click", async () => {
  if (!deferredInstall) return;
  deferredInstall.prompt();
  await deferredInstall.userChoice;
  deferredInstall = null;
  document.querySelector("#install-button").hidden = true;
});

if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("../sw.js").catch(() => {}));
renderAll();
