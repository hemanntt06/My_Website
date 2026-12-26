const projects = [
  {id:"juniper-moss",name:"Juniper & Moss",industry:"Florist & gift shop",type:"Retail",template:"florist",image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",headline:"Flowers for the moments that matter.",intro:"Thoughtful seasonal bouquets, made by hand and ready to brighten your day.",items:["Everyday bouquets|A little something beautiful for any day.","Wedding flowers|Personal flowers for your big day.","Gifts & plants|Find a thoughtful gift that keeps on growing."],challenge:"A neighborhood flower shop needed a way to show its bouquets and wedding work online.",solution:"A warm, image-led storefront makes it easy to browse collections and ask about flowers.",result:"Fresh",resultLabel:"seasonal collections",metric2:"Easy",metric2Label:"bouquet enquiries",metric3:"Mobile",metric3Label:"ready for every screen"},
  {id:"northstar-fitness",name:"Northstar Fitness",industry:"Personal training studio",type:"Wellness",template:"fitness",image:"https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",headline:"Find your strength. Feel like yourself.",intro:"Personal training and small group classes that meet you where you are.",items:["Personal training|One-to-one coaching built around your goals.","Small group classes|Friendly classes, focused coaching.","Your first session|Start with a plan that feels right for you."],challenge:"The studio needed to explain its coaching and make trial sessions easier to book.",solution:"A focused fitness landing page puts the training options and next step up front.",result:"Stronger",resultLabel:"class discovery",metric2:"Simple",metric2Label:"trial session booking",metric3:"Mobile",metric3Label:"ready for every screen"},
  {id:"little-oak-cafe",name:"Little Oak Café",industry:"Independent café",type:"Food & drink",template:"cafe",image:"https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85",headline:"Your neighborhood coffee, and then some.",intro:"Good coffee, warm pastries, and a seat waiting for you.",items:["Coffee & tea|Your everyday favorites, made with care.","Fresh from the oven|Small-batch bakes, made each morning.","Come on in|Find us, check today’s hours, and say hello."],challenge:"Visitors needed an easy way to find the menu, opening hours, and location.",solution:"A welcoming café site puts the menu and practical visit details in one easy-to-find place.",result:"Fresh",resultLabel:"menu highlights",metric2:"Clear",metric2Label:"opening hours",metric3:"Mobile",metric3Label:"ready for every screen"},
  {id:"brightpath-accounting",name:"Brightpath Accounting",industry:"Local accounting firm",type:"Professional",template:"accounting",image:"https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85",headline:"Clear numbers. Confident next steps.",intro:"Friendly accounting support for small businesses ready to grow.",items:["Bookkeeping|Stay on top of your numbers without the overwhelm.","Tax support|Know what’s due and what to expect.","Business advice|Make your next move with confidence."],challenge:"The firm needed to explain its services without confusing first-time business owners.",solution:"A clear professional layout organizes services, helpful resources, and introductory enquiries.",result:"Clear",resultLabel:"service information",metric2:"Useful",metric2Label:"business resources",metric3:"Mobile",metric3Label:"ready for every screen"},
  {id:"summit-convention",name:"Summit Convention",industry:"Business convention",type:"Events",template:"convention",image:"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85",headline:"Ideas worth travelling for.",intro:"Meet the people shaping what comes next at this year’s Summit Convention.",items:["Keynote stage|Big ideas from people making a difference.","Hands-on sessions|Practical conversations and fresh perspectives.","Meet your community|Make new connections across the industry."],challenge:"An annual convention needed one clear destination for its program, speakers, venue, and registration details.",solution:"An event-first landing page brings the schedule and essential attendee information together.",result:"One",resultLabel:"clear event destination",metric2:"Easy",metric2Label:"schedule browsing",metric3:"Ready",metric3Label:"for attendee updates"},
  {id:"iron-harbor-gym",name:"Iron Harbor Gym",industry:"Strength and conditioning gym",type:"Fitness",template:"gym",image:"https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",headline:"Put in the work. Find your edge.",intro:"Strength training, conditioning, and coaching for every level.",items:["Open gym|Room to train on your schedule.","Coached sessions|Good coaching and a plan you can follow.","New members|Get a feel for the space before you join."],challenge:"A neighborhood gym wanted to show what makes its training community different and help new members get started.",solution:"A bold gym homepage highlights training options, coaching, and a simple first-visit path.",result:"Strong",resultLabel:"training focus",metric2:"Clear",metric2Label:"membership options",metric3:"Easy",metric3Label:"first-visit info"},
  {id:"harborview-hospital",name:"Harborview Hospital",industry:"Community hospital",type:"Healthcare",template:"hospital",image:"https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=85",headline:"Care for every part of your journey.",intro:"Find the right department, plan a visit, and get connected with our care team.",items:["Find a department|Explore care services and specialties.","Plan your visit|Directions, visiting guidance, and what to bring.","Patient support|Helpful information for patients and families."],challenge:"Patients and families needed a simpler way to find departments, visiting information, and care resources.",solution:"A calm hospital homepage prioritizes service discovery, visit planning, and patient support.",result:"Clear",resultLabel:"care navigation",metric2:"Simple",metric2Label:"visit planning",metric3:"Helpful",metric3Label:"patient resources"},
  {id:"cedar-family-clinic",name:"Cedar Family Clinic",industry:"Family medical clinic",type:"Healthcare",template:"clinic",image:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",headline:"A familiar face for your health.",intro:"Practical, thoughtful care for you and your family, close to home.",items:["Family medicine|Everyday care through every stage of life.","Wellness visits|Make time for prevention and check-ins.","Clinic information|Know our hours, location, and how to reach us."],challenge:"A local clinic wanted patients to find its services, hours, and appointment contact without friction.",solution:"A friendly clinic layout gives appointment guidance and essential details a clear place.",result:"Clear",resultLabel:"clinic information",metric2:"Easy",metric2Label:"appointment enquiries",metric3:"Local",metric3Label:"care discovery"},
  {id:"northside-hardware",name:"Northside Hardware Supply",industry:"Independent hardware supplier",type:"Retail",template:"hardware",image:"https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1200&q=85",headline:"The right gear for getting it done.",intro:"Tools, materials, and straight-up helpful advice for your next project.",items:["Tools & equipment|Reliable gear for everyday jobs and big builds.","Building supplies|The essentials for repairs, updates, and new projects.","Ask our team|Get help finding the right product for the job."],challenge:"A small hardware supplier needed to showcase product categories and make it easy to request help or a quote.",solution:"A practical catalog-style site organizes key departments and puts contact options within easy reach.",result:"Organized",resultLabel:"product categories",metric2:"Simple",metric2Label:"quote enquiries",metric3:"Useful",metric3Label:"store information"}
];

const homepageFeatured = [
  {
    name: "Convention Hall",
    category: "Convention",
    industry: "Events & celebrations",
    type: "Events",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85",
    demoUrl: "Convention_Hall/index.html"
  },
  {
    name: "Dental Clinic",
    category: "Dental",
    industry: "Dental care",
    type: "Healthcare",
    image: "Dental_clinic/dental_smile.jpg",
    demoUrl: "Dental_clinic/index.html"
  },
  {
    name: "Gym",
    category: "Gym",
    industry: "Fitness & training",
    type: "Fitness",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
    demoUrl: "Gym/gym.html"
  },
  projects[3]
];
const projectCategories = {
  florist: "Florist",
  fitness: "Fitness",
  cafe: "Cafe",
  accounting: "Accounting",
  convention: "Convention",
  gym: "Gym",
  hospital: "Hospital",
  clinic: "Clinic",
  hardware: "Hardware"
};
const cardMarkup = (project) => {
  const demoUrl = project.demoUrl || `demo.html?project=${encodeURIComponent(project.id)}`;
  const cardUrl = project.demoUrl || `case-study.html?project=${encodeURIComponent(project.id)}`;
  const category = project.category || projectCategories[project.template] || project.type;
  const cardLabel = project.demoUrl ? `View ${category} website demo` : `View ${category} case study`;
  const cardClass = project.demoUrl ? "project-card project-card-demo" : "project-card";
  return `<article class="${cardClass}"><a class="project-image-link" href="${cardUrl}" aria-label="${cardLabel}"><div class="project-image" role="img" aria-label="${category} website preview" style="background-image:url('${project.image}')"></div></a><div class="project-meta"><div><h3><a href="${cardUrl}">${category}</a></h3><p>${project.industry}</p><a class="project-live" href="${demoUrl}">View demo ↗</a></div><p class="project-type">${project.type}</p></div></article>`;
};
document.querySelectorAll("[data-project-grid]").forEach((grid) => {
  const items = grid.dataset.projectGrid === "featured" ? homepageFeatured : projects;
  grid.innerHTML = items.map(cardMarkup).join("");
});

const caseRoot = document.querySelector("[data-case-study]");
if (caseRoot) {
  const projectId = new URLSearchParams(location.search).get("project");
  const project = projects.find((item) => item.id === projectId);
  if (!project) {
    caseRoot.innerHTML = `<section class="wrap page-hero"><p class="eyebrow">A little detour</p><h1>We can’t find that project.</h1><p>Have a look at the rest of our work instead.</p><a class="button" href="work.html">See our work <span>↗</span></a></section>`;
  } else {
    document.title = `${project.name} — Website case study | DeveloperSpace`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", `${project.name}: how DeveloperSpace helped a ${project.industry.toLowerCase()} get a clearer, more effective website.`);
    caseRoot.innerHTML = `<div class="wrap"><div class="case-hero"><p class="eyebrow">${project.type} · PROJECT SPOTLIGHT</p><h1>${project.name}</h1><p class="case-meta">${project.industry} &nbsp;·&nbsp; Website design &amp; build</p><a class="text-link" href="demo.html?project=${encodeURIComponent(project.id)}">View demo <span>↗</span></a></div><div class="case-cover" role="img" aria-label="${project.name} project preview" style="background-image:url('${project.image}')"></div><div class="case-details"><div class="case-facts"><span>CLIENT</span><strong>${project.name}</strong><span>INDUSTRY</span><strong>${project.industry}</strong><span>FOCUS</span><strong>Reach more customers online</strong></div><div class="case-story"><h2>The challenge</h2><p>${project.challenge}</p><h2>Our solution</h2><p>${project.solution}</p><h2>A better first impression, with results to match.</h2><p>We designed a site that makes it easier for the right customers to find the business, understand what makes it special, and take the next step.</p></div></div><div class="case-results"><div class="case-result"><strong>${project.result}</strong><span>${project.resultLabel}</span></div><div class="case-result"><strong>${project.metric2}</strong><span>${project.metric2Label}</span></div><div class="case-result"><strong>${project.metric3}</strong><span>${project.metric3Label}</span></div></div><div class="section-heading"><div><p class="eyebrow">YOUR TURN, YOUR STORY</p><h2>Let’s make a little<br><span class="serif">progress together.</span></h2></div><a class="button" href="contact.html">Start a project <span>↗</span></a></div></div>`;
  }
}

const demoRoot = document.querySelector("[data-demo]");
if (demoRoot) {
  const projectId = new URLSearchParams(location.search).get("project");
  const project = projects.find((item) => item.id === projectId);
  const templateLabels = {
    florist:"Boutique flower shop",
    fitness:"Personal training studio",
    cafe:"Neighborhood café",
    accounting:"Professional services",
    convention:"Convention and events",
    gym:"Strength and conditioning gym",
    hospital:"Hospital information",
    clinic:"Family medical clinic",
    hardware:"Hardware and supplies"
  };
  const demoCards = (items) => items.map((item, index) => {
    const [title, description] = item.split("|");
    return `<article><span>0${index + 1}</span><h3>${title}</h3><p>${description}</p></article>`;
  }).join("");
  const demoNavigation = (name, cta = "Get in touch") => `<nav class="demo-nav"><a class="demo-brand" href="#demo-home">${name}</a><div><a href="#demo-services">Explore</a><a href="#demo-contact">Contact</a></div><a class="demo-nav-cta" href="#demo-contact">${cta}</a></nav>`;
  const demoLayouts = {
    florist: (item) => `<div class="demo-site demo-florist">${demoNavigation(item.name,"Shop flowers")}<header class="florist-cover" id="demo-home" style="--demo-image:url('${item.image}')"><div><p class="demo-kicker">FLOWERS, GROWN WITH FEELING</p><h2>${item.headline}</h2><p>${item.intro}</p><a class="florist-button" href="#demo-services">Find your flowers</a></div></header><section class="florist-collections" id="demo-services"><p class="demo-kicker">MADE FOR YOUR MOMENTS</p><h2>Small joys, gathered by hand.</h2><div class="demo-service-grid">${demoCards(item.items)}</div></section><footer class="florist-footer" id="demo-contact"><p>FLOWERS FOR THE PEOPLE YOU LOVE</p><a href="contact.html#contact-details">Ask about an order ↗</a></footer></div>`,
    fitness: (item) => `<div class="demo-site demo-fitness">${demoNavigation(item.name,"Book a session")}<header class="fitness-cover" id="demo-home" style="--demo-image:url('${item.image}')"><div><p class="demo-kicker">MOVE WITH PURPOSE</p><h2>${item.headline}</h2><p>${item.intro}</p><a class="fitness-button" href="#demo-contact">Start training <span>↗</span></a></div><span class="fitness-stamp">SHOW UP<br>FOR YOU</span></header><section class="fitness-programs" id="demo-services"><p class="demo-kicker">YOUR TRAINING, YOUR WAY</p><h2>Build a routine that sticks.</h2><div class="fitness-program-grid">${demoCards(item.items)}</div></section><footer class="fitness-footer" id="demo-contact"><strong>READY WHEN YOU ARE.</strong><a href="contact.html#contact-details">Book an introduction ↗</a></footer></div>`,
    cafe: (item) => `<div class="demo-site demo-cafe">${demoNavigation(item.name,"Find us")}<header class="cafe-cover" id="demo-home"><div class="cafe-copy"><p class="demo-kicker">COFFEE · BAKES · GOOD COMPANY</p><h2>${item.headline}</h2><p>${item.intro}</p><a class="cafe-button" href="#demo-services">Take a look at the menu ↓</a></div><div class="cafe-image" role="img" aria-label="${item.name} café" style="background-image:url('${item.image}')"></div></header><section class="cafe-menu" id="demo-services"><div><p class="demo-kicker">FROM OUR COUNTER</p><h2>Something for your cup.</h2></div><div class="cafe-menu-list">${item.items.map((service) => {const [title, description] = service.split("|");return `<p><strong>${title}</strong><span>${description}</span></p>`;}).join("")}</div></section><footer class="cafe-footer" id="demo-contact"><span>GOOD COFFEE. NO BIG SPEECH.</span><a href="contact.html#contact-details">Come by and say hello ↗</a></footer></div>`,
    accounting: (item) => `<div class="demo-site demo-accounting">${demoNavigation(item.name,"Book a call")}<header class="accounting-cover" id="demo-home"><div><p class="demo-kicker">ACCOUNTING FOR REAL LIFE</p><h2>${item.headline}</h2><p>${item.intro}</p><a class="accounting-button" href="#demo-contact">Talk to an advisor ↗</a></div><aside class="accounting-note"><span>YOUR BUSINESS, IN FOCUS</span><strong>Good decisions<br>start with clarity.</strong><i></i><i></i><i></i></aside></header><section class="accounting-services" id="demo-services"><p class="demo-kicker">PRACTICAL SUPPORT</p><div class="accounting-service-grid">${demoCards(item.items)}</div></section><footer class="accounting-footer" id="demo-contact"><div><p class="demo-kicker">LET’S MAKE THE NUMBERS CLEAR</p><h2>Talk it through with a real person.</h2></div><a href="contact.html#contact-details">Arrange a conversation ↗</a></footer></div>`,
    convention: (item) => `<div class="demo-site demo-convention">${demoNavigation(item.name,"Register")}<div class="convention-topline">THE ANNUAL GATHERING · CITY CONVENTION HALL</div><header class="convention-cover" id="demo-home" style="--demo-image:url('${item.image}')"><div><p class="demo-kicker">A DAY FOR WHAT’S NEXT</p><h2>${item.headline}</h2><p>${item.intro}</p><a class="convention-button" href="#demo-contact">Explore the event ↗</a></div><span class="convention-date">OCT<br><strong>18</strong><br>2026</span></header><section class="convention-agenda" id="demo-services"><div><p class="demo-kicker">MAKE A DAY OF IT</p><h2>Good ideas. Better conversations.</h2></div><div class="convention-session-list">${item.items.map((session, index) => {const [title, description] = session.split("|");return `<article><span>${["09:00","11:30","14:00"][index]}</span><div><strong>${title}</strong><p>${description}</p></div><b>↗</b></article>`;}).join("")}</div></section><footer class="convention-footer" id="demo-contact"><span>YOUR NEXT BIG IDEA COULD START HERE.</span><a href="contact.html#contact-details">Get event information ↗</a></footer></div>`,
    gym: (item) => `<div class="demo-site demo-gym">${demoNavigation(item.name,"Join the gym")}<header class="gym-cover" id="demo-home" style="--demo-image:url('${item.image}')"><div><p class="demo-kicker">NO SHORTCUTS. JUST PROGRESS.</p><h2>${item.headline}</h2><p>${item.intro}</p><a class="gym-button" href="#demo-services">Find your training</a></div><span class="gym-side-label">TRAIN HARD · STAY HUMBLE</span></header><section class="gym-programs" id="demo-services"><p class="demo-kicker">BUILT FOR THE LONG RUN</p><h2>Pick your next move.</h2><div class="gym-program-grid">${demoCards(item.items)}</div></section><footer class="gym-footer" id="demo-contact"><strong>YOUR WORK STARTS HERE.</strong><a href="contact.html#contact-details">Plan your first visit ↗</a></footer></div>`,
    hospital: (item) => `<div class="demo-site demo-hospital"><div class="hospital-alert">For emergencies, call your local emergency number.</div>${demoNavigation(item.name,"Find care")}<header class="hospital-cover" id="demo-home"><div><p class="demo-kicker">HERE FOR YOUR HEALTH</p><h2>${item.headline}</h2><p>${item.intro}</p><a class="hospital-button" href="#demo-services">Find a service ↗</a></div><aside class="hospital-quicklinks"><a href="#demo-services"><span>⌕</span><b>Find a department</b><i>Browse services ↗</i></a><a href="#demo-contact"><span>⌂</span><b>Plan your visit</b><i>Visitor information ↗</i></a></aside></header><section class="hospital-services" id="demo-services"><p class="demo-kicker">CARE AND SUPPORT</p><h2>Here to help you find your way.</h2><div class="hospital-service-grid">${demoCards(item.items)}</div></section><footer class="hospital-footer" id="demo-contact"><span>Questions about care or a visit?</span><a href="contact.html#contact-details">Contact the care team ↗</a></footer></div>`,
    clinic: (item) => `<div class="demo-site demo-clinic">${demoNavigation(item.name,"Request a visit")}<header class="clinic-cover" id="demo-home" style="--demo-image:url('${item.image}')"><div><p class="demo-kicker">CARE THAT FEELS CLOSE TO HOME</p><h2>${item.headline}</h2><p>${item.intro}</p></div><aside class="clinic-appointment" id="demo-contact"><span>HERE WHEN YOU NEED US</span><h3>Plan a clinic visit</h3><p>Our friendly team can help you with appointments and clinic information.</p><a href="contact.html#contact-details">Get in touch ↗</a></aside></header><section class="clinic-services" id="demo-services"><p class="demo-kicker">CARE FOR EVERYDAY LIFE</p><h2>Thoughtful care, made simple.</h2><div class="clinic-service-grid">${demoCards(item.items)}</div></section><footer class="clinic-footer">YOUR HEALTH MATTERS. <a href="contact.html#contact-details">Contact our clinic ↗</a></footer></div>`,
    hardware: (item) => `<div class="demo-site demo-hardware">${demoNavigation(item.name,"Request a quote")}<div class="hardware-search"><span>⌕</span> Search tools, materials, and supplies <a href="#demo-services">Search</a></div><header class="hardware-cover" id="demo-home" style="--demo-image:url('${item.image}')"><div><p class="demo-kicker">LOCAL KNOW-HOW. JOB-READY SUPPLIES.</p><h2>${item.headline}</h2><p>${item.intro}</p><a class="hardware-button" href="#demo-services">Browse departments ↗</a></div></header><section class="hardware-catalog" id="demo-services"><div><p class="demo-kicker">FIND WHAT YOU NEED</p><h2>Ready for the next job.</h2></div><div class="hardware-category-grid">${demoCards(item.items)}</div></section><footer class="hardware-footer" id="demo-contact"><span>NEED A HAND WITH YOUR LIST?</span><a href="contact.html#contact-details">Ask our team ↗</a></footer></div>`
  };
  if (!project) {
    demoRoot.innerHTML = `<section class="wrap page-hero"><p class="eyebrow">Website template previews</p><h1>Choose a demo to explore.</h1><p>See sample website layouts for different kinds of businesses.</p><div class="demo-picker">${projects.map((item) => `<a class="button button-outline" href="demo.html?project=${encodeURIComponent(item.id)}">${item.name} demo <span>↗</span></a>`).join("")}</div></section>`;
  } else {
    document.title = `${project.name} website demo | DeveloperSpace`;
    const layout = demoLayouts[project.template];
    if (!layout) {
      demoRoot.innerHTML = `<section class="wrap page-hero"><h1>This demo is not available yet.</h1><p>Please choose another template preview.</p></section>`;
    } else {
      demoRoot.innerHTML = `<section class="page-hero page-hero-centered wrap"><p class="eyebrow">${templateLabels[project.template]} · Sample preview</p><h1>A website idea for<br><span class="serif">${project.name}.</span></h1><p>This is a sample layout to show the look and feel. We can tailor the design and features to your business.</p></section><section class="wrap demo-preview"><div class="demo-preview-top"><span>${templateLabels[project.template].toUpperCase()} DEMO</span><a href="work.html">← Back to our work</a></div>${layout(project)}<p class="demo-note">Sample content and layout. Your website will be customized to your business.</p><div class="demo-picker">${projects.filter((item) => item.id !== project.id).map((item) => `<a class="text-link" href="demo.html?project=${encodeURIComponent(item.id)}">Explore ${item.name} <span>→</span></a>`).join("")}</div></section>`;
    }
  }
}

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
toggle?.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  nav?.classList.toggle("is-open", open);
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  toggle?.setAttribute("aria-expanded", "false");
  toggle?.setAttribute("aria-label", "Open navigation");
  nav.classList.remove("is-open");
}));
document.querySelectorAll("[data-year]").forEach((node) => node.textContent = String(new Date().getFullYear()));

const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const data = new FormData(contactForm);
  const subject = `Website enquiry from ${data.get("name")} — ${data.get("business")}`;
  const body = [
    `Name: ${data.get("name")}`,
    `Business: ${data.get("business")}`,
    `Email: ${data.get("email")}`,
    `Phone: ${data.get("phone") || "Not provided"}`,
    `Project scope: ${data.get("budget") || "Not sure yet"}`,
    `Package: ${data.get("package") || "Not selected"}`,
    "",
    "Project details:",
    data.get("details")
  ].join("\n");
  const mailto = `mailto:developerspace6@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const gmailWeb = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent("developerspace6@gmail.com")}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsapp = `https://wa.me/919281231728?text=${encodeURIComponent(`${subject}\n\n${body}`)}`;
  const emailIcon = '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>';
  const whatsappIcon = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20.5 11.5a8.8 8.8 0 0 1-13 7.6L3.5 20l.9-3.9a8.8 8.8 0 1 1 16.1-4.6Z"/><path d="M8.3 7.8c-.3-.4-.7-.4-.9-.4-.2 0-.5 0-.7.3-.2.2-.9.9-.9 2.2s.9 2.6 1 2.8c.1.2 1.7 2.9 4.2 4 .6.2 1 .4 1.4.5.6.2 1.1.2 1.5.1.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.2l-.8 1c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5z"/></svg>';
  const deliveryMethods = {
    email: [
      { label: "Open email app", href: mailto, icon: emailIcon },
      { label: "Open Gmail in browser", href: gmailWeb, icon: emailIcon }
    ],
    whatsapp: [{ label: "Open WhatsApp app or web", href: whatsapp, icon: whatsappIcon }],
    both: [
      { label: "Open email app", href: mailto, icon: emailIcon },
      { label: "Open Gmail in browser", href: gmailWeb, icon: emailIcon },
      { label: "Open WhatsApp app or web", href: whatsapp, icon: whatsappIcon }
    ]
  };
  const selectedMethod = data.get("deliveryMethod");
  const actions = deliveryMethods[selectedMethod];
  const status = document.querySelector("#form-status");
  if (!actions) {
    status.textContent = "Please choose email, WhatsApp, or both.";
    document.querySelector("#delivery-method")?.focus();
    return;
  }
  status.textContent = "Your enquiry is ready. Choose an option below; check the draft and press Send in the app or website.";
  status.append(document.createElement("br"));
  actions.forEach((action, index) => {
    const link = document.createElement("a");
    link.className = "button button-small";
    link.href = action.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = `${action.icon}<span>${action.label}</span>`;
    status.append(link);
    if (index < actions.length - 1) status.append(document.createTextNode(" "));
  });
});

const quiz = document.querySelector("#package-quiz");
quiz?.addEventListener("change", () => {
  const recommendations = {
    "normal": "A Normal Website is a great fit: a clean, professional site for your business.",
    "animated": "An Animated Website adds movement and visual detail while staying easy to use.",
    "database": "A Database Website can support dynamic content and custom features. Tell us what you need."
  };
  const answer = document.querySelector("#quiz-result");
  if (answer) answer.textContent = recommendations[quiz.value] || "";
});

const params = new URLSearchParams(location.search);
const packageSelect = document.querySelector("#package");
if (packageSelect && params.has("package")) {
  const packageName = {Normal:"Normal", Animated:"Animated", Database:"Database"}[params.get("package")];
  if (packageName) packageSelect.value = packageName;
}

(() => {
  if (document.querySelector(".floating-contact")) return;
  const contactLinks = document.createElement("div");
  contactLinks.className = "floating-contact";
  contactLinks.setAttribute("role", "group");
  contactLinks.setAttribute("aria-label", "Quick contact links");
  contactLinks.innerHTML = `
    <a class="floating-contact-link floating-contact-email" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=developerspace6%40gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email DeveloperSpace" title="Email DeveloperSpace">
      <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
    </a>
    <a class="floating-contact-link floating-contact-whatsapp" href="https://wa.me/919281231728" target="_blank" rel="noopener noreferrer" aria-label="Chat with DeveloperSpace on WhatsApp" title="Chat on WhatsApp">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20.5 11.5a8.8 8.8 0 0 1-13 7.6L3.5 20l.9-3.9a8.8 8.8 0 1 1 16.1-4.6Z"/><path d="M8.3 7.8c-.3-.4-.7-.4-.9-.4-.2 0-.5 0-.7.3-.2.2-.9.9-.9 2.2s.9 2.6 1 2.8c.1.2 1.7 2.9 4.2 4 .6.2 1 .4 1.4.5.6.2 1.1.2 1.5.1.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.2l-.8 1c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5z"/></svg>
    </a>`;
  document.body.append(contactLinks);
})();
