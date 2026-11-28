// =========================================================
// BLUE MOON SMART SCHOOL - script.js
// =========================================================

// 1. SOCIAL LINKS (WhatsApp + TikTok + YouTube)
const SCHOOL_SOCIALS = {
  whatsapp: "https://wa.me/2348154408649",
  tiktok: "https://www.tiktok.com/@shadkeys11",
  youtube: "#" // Update later
};

const whatsappLink = document.getElementById("link-whatsapp");
const tiktokLink = document.getElementById("link-tiktok");
const youtubeLink = document.getElementById("link-youtube");

if (whatsappLink) whatsappLink.href = SCHOOL_SOCIALS.whatsapp;
if (tiktokLink) tiktokLink.href = SCHOOL_SOCIALS.tiktok;
if (youtubeLink) youtubeLink.href = SCHOOL_SOCIALS.youtube;

// 2. QUICK LINKS DROPDOWN (Click to Open, Click Again to Close)
const quickDropdownBtn = document.getElementById("quickDropdownBtn");
const quickDropdownMenu = document.getElementById("quickDropdownMenu");

function setDropdownState(open) {
  if (!quickDropdownBtn || !quickDropdownMenu) return;
  quickDropdownMenu.classList.toggle("open", open);
  quickDropdownBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

if (quickDropdownBtn && quickDropdownMenu) {
  // Start closed on page load
  setDropdownState(false);

  quickDropdownBtn.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    const currentlyOpen = quickDropdownMenu.classList.contains("open");
    setDropdownState(!currentlyOpen);
  });

  // Keep clicks inside the menu from accidentally firing outside-click logic
  quickDropdownMenu.addEventListener("click", function (e) {
    e.stopPropagation();
  });

  // Close when clicking anywhere outside the dropdown
  document.addEventListener("click", function () {
    setDropdownState(false);
  });
}

// 3. SLIDE-OUT DRAWER MENU (Open & Close)
const menuToggleBtn = document.getElementById("menuToggleBtn");
const drawerCloseBtn = document.getElementById("drawerCloseBtn");
const slideDrawer = document.getElementById("slideDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");

function setDrawerState(open) {
  if (!slideDrawer || !drawerBackdrop || !menuToggleBtn) return;
  if (open) setDropdownState(false);
  slideDrawer.classList.toggle("open", open);
  drawerBackdrop.classList.toggle("open", open);
  slideDrawer.setAttribute("aria-hidden", open ? "false" : "true");
  menuToggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

if (menuToggleBtn) {
  menuToggleBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    const isOpen = slideDrawer && slideDrawer.classList.contains("open");
    setDrawerState(!isOpen);
  });
}

if (drawerCloseBtn) {
  drawerCloseBtn.addEventListener("click", function () {
    setDrawerState(false);
  });
}

if (drawerBackdrop) {
  drawerBackdrop.addEventListener("click", function () {
    setDrawerState(false);
  });
}

document.querySelectorAll(".drawer-anchor, .dropdown-anchor").forEach(function (link) {
  link.addEventListener("click", function () {
    setDropdownState(false);
    setDrawerState(false);
  });
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    setDropdownState(false);
    setDrawerState(false);
  }
});

// 4. LIVE REAL-TIME CLOCK & GREETING (Hours, Minutes, Seconds)
const liveGreetingEl = document.getElementById("liveGreeting");
const greetingIconEl = document.getElementById("greetingIcon");
const liveClockEl = document.getElementById("liveClock");
const liveDateEl = document.getElementById("liveDate");

function updateClockAndGreeting() {
  if (!liveGreetingEl || !liveClockEl || !liveDateEl) return;

  const now = new Date();
  const hours24 = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = String(hours24 % 12 || 12).padStart(2, "0");
  liveClockEl.textContent = `${hours12}:${minutes}:${seconds} ${period}`;

  liveDateEl.textContent = now.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  if (hours24 >= 5 && hours24 < 12) {
    liveGreetingEl.textContent = "Good Morning, Sir/Ma";
    if (greetingIconEl) greetingIconEl.className = "fa-solid fa-sun";
  } else if (hours24 >= 12 && hours24 < 17) {
    liveGreetingEl.textContent = "Good Afternoon, Sir/Ma";
    if (greetingIconEl) greetingIconEl.className = "fa-solid fa-cloud-sun";
  } else {
    liveGreetingEl.textContent = "Good Evening, Sir/Ma";
    if (greetingIconEl) greetingIconEl.className = "fa-solid fa-moon";
  }
}

updateClockAndGreeting();
setInterval(updateClockAndGreeting, 1000);

// 5. NOTICE BOARD (Resumption, Vacation & Extra School Announcements)
const NOTICE_KEY = "bmss_notices_v2";

const DEFAULT_NOTICES = [
  {
    id: 1,
    title: "First Term Resumption & Arrival Schedule",
    category: "Resumption",
    important: true,
    date: "Academic Calendar • 2026",
    body: "Boarding students resume on Sunday, September 6, 2026 before 4:00 PM. Day students across Creche, Primary, and Secondary resume classes on Monday, September 7, 2026 at 7:45 AM in full school uniform."
  },
  {
    id: 2,
    title: "End-of-Term Vacation & Holiday Break Notice",
    category: "Vacation",
    important: true,
    date: "Term Schedule • 2026",
    body: "School closes for the end-of-term vacation on Friday, December 11, 2026 at 12:30 PM. Parents are advised to pick up students promptly and ensure holiday assignments are completed before resumption."
  },
  {
    id: 3,
    title: "Continuous Assessment & Exam Grading Update",
    category: "Academics",
    important: false,
    date: "Posted by Admin",
    body: "Tests, assignments, and exam scores are entered by assigned subject instructors in the Staff Portal. Parents can view their child's results in the Parent Portal using the student's Unique Code."
  },
  {
    id: 4,
    title: "Admissions Open Across All School Sections",
    category: "Admissions",
    important: true,
    date: "Admissions Office",
    body: "New applications are open for Creche & Pre-Nursery, Primary School, and Secondary School. Submit the Admission Form on the website to register your child for assessment."
  },
  {
    id: 5,
    title: "Inter-House Sports, Smart Showcase & PTA Meeting",
    category: "School Events",
    important: false,
    date: "Posted by Admin",
    body: "Join us for our upcoming Inter-House Sports & Smart Tech Showcase followed by the Parent-Teacher Forum to discuss student learning, discipline, and upcoming term plans."
  },
  {
    id: 6,
    title: "Punctuality, Uniform & Campus Safety Notice",
    category: "Guidelines",
    important: false,
    date: "Administration Desk",
    body: "Morning assembly begins at 8:00 AM sharp. All learners must maintain neat appearance, wear proper uniforms, and adhere to campus safety guidelines at all times."
  }
];

function renderNotices() {
  const container = document.getElementById("noticeBoardList");
  if (!container) return;

  let notices = JSON.parse(localStorage.getItem(NOTICE_KEY));
  if (!Array.isArray(notices) || notices.length === 0) {
    notices = DEFAULT_NOTICES;
    localStorage.setItem(NOTICE_KEY, JSON.stringify(notices));
  }

  container.innerHTML = notices
    .map(function (n) {
      return `
        <article class="notice-card ${n.important ? "important" : ""}">
          <div class="notice-meta">
            <span class="notice-tag">${n.category || "Notice"}</span>
            <span><i class="fa-regular fa-calendar"></i> ${n.date || "Admin"}</span>
          </div>
          <h3>${n.title}</h3>
          <p>${n.body}</p>
        </article>
      `;
    })
    .join("");
}

renderNotices();