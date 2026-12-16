// ==========================================================================
// RENTAL PAY — PROPERTY DETAILS & REVIEW SCRIPT
// ==========================================================================

// Populate property details from URL query parameters when navigated from a card
const params = new URLSearchParams(window.location.search);
if (params.has("title")) {
  const titleEl = document.querySelector("#propTitle");
  const locEl = document.querySelector("#propLocation");
  const priceEl = document.querySelector("#propPrice");
  const specPlace = document.querySelector("#specPlace");
  const specPrice = document.querySelector("#specPrice");
  const specRooms = document.querySelector("#specRooms");
  const specFloor = document.querySelector("#specFloor");
  const specOwner = document.querySelector("#specOwner");
  const mainImg = document.querySelector("#propMainImg");

  const title = params.get("title");
  const price = params.get("price") || "29";
  const location = params.get("location") || "Satna";
  const bhk = params.get("bhk") || "2BHK";
  const floor = params.get("floor") || "Ground";
  const owner = params.get("owner") || "Property Owner";
  const img = params.get("img");

  if (titleEl) titleEl.textContent = title;
  if (locEl) locEl.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${location}`;
  if (priceEl) priceEl.innerHTML = `$${price} <span>/ month</span>`;
  if (specPlace) specPlace.textContent = location;
  if (specPrice) specPrice.textContent = `$${price} / month`;
  if (specRooms) specRooms.textContent = bhk;
  if (specFloor) specFloor.textContent = floor;
  if (specOwner) specOwner.textContent = owner;
  if (mainImg && img) mainImg.src = img;
}

// Review Add JS (Preserved selectors: .custName, .revdate, .rev, .revAdd, .revList)
const custName = document.querySelector(".custName");
const revDate = document.querySelector(".revdate");
const rev = document.querySelector(".rev");
const revAddBtn = document.querySelector(".revAdd");
const revList = document.querySelector(".revList");

if (revAddBtn && revList) {
  revAddBtn.addEventListener("click", () => {
    const text = rev?.value.trim();
    const author = custName?.value.trim() || "Anonymous";
    const date = revDate?.value || new Date().toISOString().slice(0, 10);
    if (!text) return;

    const newRev = document.createElement("li");
    newRev.innerHTML = `<span>${date}</span> ${text} <span>~ ${author}</span>`;
    revList.append(newRev);

    if (rev) rev.value = "";
    if (custName) custName.value = "";
  });
}

// Booking Form Feedback
const bookingForm = document.querySelector("#bookingForm");
const bookingFeedback = document.querySelector("#bookingFeedback");
if (bookingForm && bookingFeedback) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    bookingFeedback.className = "form-feedback success";
    bookingFeedback.textContent = "Your enquiry has been sent to the property owner! They will contact you shortly.";
    bookingForm.reset();
  });
}
