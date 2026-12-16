// ==========================================================================
// RENTAL PAY — MAIN APPLICATION SCRIPT
// Preserves addCard(), createCardInfo(), and adds search, filter, preview & UI
// ==========================================================================

const Name = document.querySelector("#name");
const Address = document.querySelector("#address");
const Price = document.querySelector("#price");
const housePic = document.querySelector("#homefile");
const roomPic = document.querySelector("#roomfiles");
const Room = document.querySelector("#room");
const cards = document.querySelector(".wrapper");
const Email = document.querySelector("#email");
const Conatct = document.querySelector("#contact");
const Floor = document.querySelector("#floor");
const Reg_date = document.querySelector("#reg_date");

// Sticky Navbar on Scroll
const navbar = document.querySelector("#navbar");
if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  });
}

// Mobile Navigation Toggle
const navToggle = document.querySelector("#navToggle");
const navMenu = document.querySelector("#navMenu");
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Favorite Heart Toggle
document.addEventListener("click", (e) => {
  const favBtn = e.target.closest(".card-fav-btn");
  if (!favBtn) return;
  favBtn.classList.toggle("active");
  const icon = favBtn.querySelector("i");
  if (icon) {
    icon.classList.toggle("fa-regular");
    icon.classList.toggle("fa-solid");
  }
});

// Marketplace Search, Filter & Sort
const propertyGrid = document.querySelector("#propertyGrid");
const emptyState = document.querySelector("#emptyState");
const marketSearchInput = document.querySelector("#marketSearchInput");
const filterPrice = document.querySelector("#filterPrice");
const filterBhk = document.querySelector("#filterBhk");
const sortListings = document.querySelector("#sortListings");
const marketplaceSearchForm = document.querySelector("#marketplaceSearchForm");
const heroSearchForm = document.querySelector("#heroSearchForm");

function applyMarketplaceFilters() {
  if (!propertyGrid) return;
  const query = (marketSearchInput?.value || "").trim().toLowerCase();
  const maxPrice = filterPrice?.value ? Number(filterPrice.value) : Infinity;
  const bhkVal = (filterBhk?.value || "").toLowerCase();
  const sortVal = sortListings?.value || "latest";

  const cardNodes = Array.from(propertyGrid.querySelectorAll(".card-s"));
  let visibleCount = 0;

  cardNodes.forEach((card) => {
    const name = (card.dataset.name || card.querySelector("h1")?.textContent || "").toLowerCase();
    const loc = (card.dataset.location || card.querySelector(".card-loc")?.textContent || "").toLowerCase();
    const bhk = (card.dataset.bhk || "").toLowerCase();
    const price = Number(card.dataset.price || 0);

    const matchesQuery = !query || name.includes(query) || loc.includes(query) || bhk.includes(query) || String(price).includes(query);
    const matchesPrice = !Number.isFinite(maxPrice) || price <= maxPrice;
    const matchesBhk = !bhkVal || bhk.includes(bhkVal);

    const show = matchesQuery && matchesPrice && matchesBhk;
    card.style.display = show ? "flex" : "none";
    if (show) visibleCount++;
  });

  if (sortVal === "price-asc" || sortVal === "price-desc") {
    cardNodes
      .sort((a, b) => {
        const pa = Number(a.dataset.price || 0);
        const pb = Number(b.dataset.price || 0);
        return sortVal === "price-asc" ? pa - pb : pb - pa;
      })
      .forEach((card) => propertyGrid.appendChild(card));
  }

  if (emptyState) {
    emptyState.style.display = visibleCount === 0 ? "block" : "none";
  }
}

if (marketplaceSearchForm) {
  marketplaceSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    applyMarketplaceFilters();
  });
}
[marketSearchInput, filterPrice, filterBhk, sortListings].forEach((el) => {
  if (el) el.addEventListener("input", applyMarketplaceFilters);
  if (el && el.tagName === "SELECT") el.addEventListener("change", applyMarketplaceFilters);
});

if (heroSearchForm) {
  heroSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const loc = document.querySelector("#heroLocation")?.value || "";
    const budget = document.querySelector("#heroBudget")?.value || "";
    const bhk = document.querySelector("#heroBhk")?.value || "";
    if (marketSearchInput) marketSearchInput.value = loc;
    if (filterPrice) filterPrice.value = budget;
    if (filterBhk) filterBhk.value = bhk;
    applyMarketplaceFilters();
    document.querySelector("#Rent_House")?.scrollIntoView({ behavior: "smooth" });
  });
}

// Image Upload Previews
const homePreview = document.querySelector("#homePreview");
const roomsPreview = document.querySelector("#roomsPreview");

if (housePic && homePreview) {
  housePic.addEventListener("change", () => {
    homePreview.innerHTML = "";
    if (housePic.files[0]) {
      const img = document.createElement("img");
      img.src = URL.createObjectURL(housePic.files[0]);
      img.alt = "Main house preview";
      homePreview.appendChild(img);
    }
  });
}

if (roomPic && roomsPreview) {
  roomPic.addEventListener("change", () => {
    roomsPreview.innerHTML = "";
    Array.from(roomPic.files).slice(0, 6).forEach((file) => {
      const img = document.createElement("img");
      img.src = URL.createObjectURL(file);
      img.alt = "Room preview";
      roomsPreview.appendChild(img);
    });
  });
}

// Preserved addCard() — creates a new property card in .wrapper
const addCard = () => {
  const feedback = document.querySelector("#entryFeedback");
  if (!Name?.value.trim() || !Address?.value.trim() || !Price?.value.trim() || !Room?.value.trim()) {
    if (feedback) {
      feedback.className = "form-feedback error";
      feedback.textContent = "Please fill in Owner Name, Address, Rooms (BHK), and Monthly Price.";
    }
    return;
  }

  const imgSrc = housePic?.files?.[0]
    ? URL.createObjectURL(housePic.files[0])
    : "/Images/house-image/k1.jpg";

  const numericPrice = parseFloat(Price.value.replace(/[^0-9.]/g, "")) || 0;
  const newCard = document.createElement("article");
  newCard.classList.add("card-s");
  newCard.dataset.name = Name.value.trim();
  newCard.dataset.location = Address.value.trim();
  newCard.dataset.price = String(numericPrice);
  newCard.dataset.bhk = Room.value.trim();

  newCard.innerHTML = `
    <div class="card-media">
      <img src="${imgSrc}" alt="${Name.value.trim()}" />
      <span class="card-badge-status">New Listing</span>
      <button class="card-fav-btn" type="button" aria-label="Save property to favorites"><i class="fa-regular fa-heart"></i></button>
    </div>
    <div class="info">
      <div class="card-price-row">
        <div class="card-price">$${Price.value.trim()} <span>/ month</span></div>
        <span class="card-type-pill">Rental Home</span>
      </div>
      <h1>${Name.value.trim()}</h1>
      <p class="card-loc"><i class="fa-solid fa-location-dot"></i> ${Address.value.trim()}</p>
      <div class="card-meta-row">
        <span><i class="fa-solid fa-bed"></i> ${Room.value.trim()}</span>
        <span><i class="fa-solid fa-stairs"></i> ${Floor?.value.trim() || "Ground"}</span>
        <span><i class="fa-solid fa-user-check"></i> Owner</span>
      </div>
      <a onclick="createCardInfo();" class="btn">View Details <i class="fa-solid fa-arrow-right"></i></a>
    </div>
  `;

  cards.prepend(newCard);

  if (feedback) {
    feedback.className = "form-feedback success";
    feedback.textContent = `"${Name.value.trim()}" has been published to the Rent Houses marketplace!`;
  }
  document.querySelector("#Rent_House")?.scrollIntoView({ behavior: "smooth" });
};

// Preserved createCardInfo() — opens redesigned Property Details page for newly added card
const createCardInfo = () => {
  const uploadedRooms = roomPic?.files?.length
    ? Array.from(roomPic.files).slice(0, 6).map((f) => URL.createObjectURL(f))
    : ["/Images/house-image/room-1.jpg", "/Images/house-image/room-2.jpg", "/Images/house-image/room-3.jpg"];

  const galleryHtml = uploadedRooms.map((src) => `<img src="${src}" alt="Property room photo" />`).join("");

  const opened = window.open("");
  opened.document.write(`<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${Name?.value || "Property Details"} — Rental Pay</title>
    <link rel="stylesheet" href="/style.css" />
    <link rel="stylesheet" href="/Cards-info/card.css" />
    <link rel="shortcut icon" href="/Images/data-image/logo-k.jpg" type="image/x-icon" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer" />
  </head>
  <body>
    <nav class="nav scrolled">
      <div class="nav-inner">
        <a href="/index.html" class="head-f1"><img src="/Images/data-image/logo-k-removebg-preview.png" alt="Rental Pay" /><span>Rental Pay</span></a>
        <div class="head-f2">
          <ul class="nav_btn">
            <li><a href="/index.html#Home">Home</a></li>
            <li><a href="/index.html#about">About</a></li>
            <li><a href="/index.html#services">Services</a></li>
            <li><a href="/index.html#Rent_House">Rent Houses</a></li>
            <li><a class="kayas-btn" href="/Login-Page/login.html">Log In / Sign Up</a></li>
          </ul>
        </div>
      </div>
    </nav>

    <section class="card-info-c">
      <div class="container-rp">
        <div class="details-header">
          <div>
            <span class="section-eyebrow">New Listing</span>
            <h1>${Name?.value || "Property Information"}</h1>
            <p class="card-loc"><i class="fa-solid fa-location-dot"></i> ${Address?.value || "Satna"}</p>
          </div>
          <div class="details-price-badge">$${Price?.value || "0"} <span>/ month</span></div>
        </div>
        <div class="image-row">${galleryHtml}</div>
      </div>
    </section>

    <main class="main_cont container-rp">
      <div class="details-left">
        <section class="more-info">
          <h3>Room Details</h3>
          <div class="specs-grid">
            <p><i class="fa-solid fa-location-dot"></i> <strong>Location:</strong> ${Address?.value || "N/A"}</p>
            <p><i class="fa-solid fa-money-bill"></i> <strong>Monthly Rent:</strong> $${Price?.value || "N/A"} / month</p>
            <p><i class="fa-regular fa-square"></i> <strong>Rooms:</strong> ${Room?.value || "N/A"}</p>
            <p><i class="fa-solid fa-stairs"></i> <strong>Floor:</strong> ${Floor?.value || "Ground"}</p>
            <p><i class="fa-solid fa-tag"></i> <strong>Available From:</strong> ${Reg_date?.value || "Immediate"}</p>
            <p><i class="fa-solid fa-user"></i> <strong>Owner:</strong> ${Name?.value || "Owner"}</p>
          </div>
        </section>

        <aside class="review_box">
          <h4>Customer Reviews</h4>
          <div class="cust_rev">
            <ul class="revList">
              <li><span>10/02/2024</span> Clean and well-maintained property. <span>~ Verified Tenant</span></li>
            </ul>
          </div>
          <div class="add_rev">
            <h5>Add Your Review</h5>
            <input type="date" class="revdate" />
            <textarea class="rev" rows="3" placeholder="Share your feedback..."></textarea>
            <input class="custName" type="text" placeholder="Your Name" />
            <button class="revAdd btn-rp btn-primary-rp" type="button">Add Review</button>
          </div>
        </aside>
      </div>

      <div class="details-right">
        <form class="booking-form" action="#" method="post">
          <h2>Contact Property Owner</h2>
          <div class="elem-group">
            <label for="v_name">Your Name</label>
            <input type="text" id="v_name" name="visitor_name" placeholder="Enter your name" required />
          </div>
          <div class="elem-group">
            <label for="v_email">Your E-mail</label>
            <input type="email" id="v_email" name="visitor_email" placeholder="Enter your email" required />
          </div>
          <div class="elem-group">
            <label for="v_phone">Your Phone</label>
            <input type="tel" id="v_phone" name="visitor_phone" placeholder="Enter your phone number" required />
          </div>
          <div class="elem-group">
            <label for="v_msg">Message</label>
            <textarea id="v_msg" name="visitor_message" rows="3" placeholder="Tell the owner when you'd like to visit..." required></textarea>
          </div>
          <button type="submit" class="btn-rp btn-primary-rp" style="width:100%;">Book This Room</button>
        </form>
      </div>
    </main>
    <script src="/Cards-info/app-card.js"></script>
  </body>
  </html>`);
};

// Donate & Footer Info Modal
const rpModal = document.querySelector("#rpModal");
const rpModalTitle = document.querySelector("#rpModalTitle");
const rpModalBody = document.querySelector("#rpModalBody");
const rpModalClose = document.querySelector("#rpModalClose");
const rpModalOk = document.querySelector("#rpModalOk");
const openDonateModal = document.querySelector("#openDonateModal");

function showModal(title, body) {
  if (!rpModal) return;
  if (rpModalTitle) rpModalTitle.textContent = title;
  if (rpModalBody) rpModalBody.textContent = body;
  rpModal.classList.add("open");
}

if (openDonateModal) {
  openDonateModal.addEventListener("click", (e) => {
    e.preventDefault();
    showModal(
      "Community Support — Child Housing Fund",
      "Rental Pay dedicates a community fund to help underprivileged children living in temporary huts gain access to safe shelter and education support."
    );
  });
}

document.querySelectorAll("[data-info]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const topic = link.dataset.info;
    showModal(
      topic,
      `Rental Pay ${topic}: All property listings and enquiries are handled directly between tenants and verified property owners with full transparency.`
    );
  });
});

[rpModalClose, rpModalOk].forEach((btn) => {
  if (btn && rpModal) {
    btn.addEventListener("click", () => rpModal.classList.remove("open"));
  }
});

// Login / Sign Up Panel Toggle (for /Login-Page/login.html)
const signUpBtn = document.querySelector("#signUp");
const signInBtn = document.querySelector("#signIn");
const authContainer = document.querySelector("#container");

if (signUpBtn && signInBtn && authContainer) {
  signUpBtn.addEventListener("click", () => {
    authContainer.classList.add("right-panel-active");
    signUpBtn.classList.add("active");
    signInBtn.classList.remove("active");
  });
  signInBtn.addEventListener("click", () => {
    authContainer.classList.remove("right-panel-active");
    signInBtn.classList.add("active");
    signUpBtn.classList.remove("active");
  });
}

// Show/Hide Password Toggle on Login Page
document.querySelectorAll(".toggle-password").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = btn.previousElementSibling;
    if (!input) return;
    const isPwd = input.type === "password";
    input.type = isPwd ? "text" : "password";
    btn.innerHTML = isPwd ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
  });
});
