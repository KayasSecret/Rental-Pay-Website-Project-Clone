// ==========================================================================
// RENTAL PAY — PROPERTY DETAILS, ENQUIRY & BOOKING SCRIPT
// ==========================================================================

document.addEventListener('DOMContentLoaded', async () => {
  const { propertiesAPI, enquiriesAPI, bookingsAPI, getToken } = window.RentalPayAPI;
  const params = new URLSearchParams(window.location.search);
  const propertyId = params.get('id');

  const propTitle = document.querySelector('#propTitle');
  const propLocation = document.querySelector('#propLocation');
  const propPrice = document.querySelector('#propPrice');
  const propDescription = document.querySelector('#propDescription');
  const specPlace = document.querySelector('#specPlace');
  const specPrice = document.querySelector('#specPrice');
  const specRooms = document.querySelector('#specRooms');
  const specFloor = document.querySelector('#specFloor');
  const specOwner = document.querySelector('#specOwner');
  const specDate = document.querySelector('#specDate');
  const galleryRow = document.querySelector('#galleryRow');

  if (propertyId) {
    try {
      const { property } = await propertiesAPI.getById(propertyId);
      if (propTitle) propTitle.textContent = property.title;
      if (propLocation) propLocation.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${property.address}, ${property.city}`;
      if (propPrice) propPrice.innerHTML = `$${Number(property.monthly_rent)} <span>/ month</span>`;
      if (propDescription) propDescription.textContent = property.description || '';
      if (specPlace) specPlace.textContent = `${property.address}, ${property.city}`;
      if (specPrice) specPrice.textContent = `$${Number(property.monthly_rent)} / month`;
      if (specRooms) specRooms.textContent = `${property.bhk} (${property.property_type})`;
      if (specFloor) specFloor.textContent = property.floor || 'Ground';
      if (specOwner) specOwner.textContent = property.owner?.full_name || 'Owner';
      if (specDate && property.available_from) {
        specDate.textContent = new Date(property.available_from).toLocaleDateString();
      }

      if (galleryRow && property.images?.length) {
        galleryRow.innerHTML = property.images
          .map((img) => `<img src="${img.image_url}" alt="${property.title}" />`)
          .join('');
      }
    } catch (err) {
      if (propTitle) propTitle.textContent = 'Property Not Found';
      if (propDescription) propDescription.textContent = err.message;
    }
  }

  // Review Add JS
  const custName = document.querySelector('.custName');
  const revDate = document.querySelector('.revdate');
  const rev = document.querySelector('.rev');
  const revAddBtn = document.querySelector('.revAdd');
  const revList = document.querySelector('.revList');

  if (revAddBtn && revList) {
    revAddBtn.addEventListener('click', () => {
      const text = rev?.value.trim();
      const author = custName?.value.trim() || 'Anonymous';
      const date = revDate?.value || new Date().toISOString().slice(0, 10);
      if (!text) return;
      const newRev = document.createElement('li');
      newRev.innerHTML = `<span>${date}</span> ${text} <span>~ ${author}</span>`;
      revList.append(newRev);
      if (rev) rev.value = '';
      if (custName) custName.value = '';
    });
  }

  // Contact / Enquiry & Visit Booking Form
  const bookingForm = document.querySelector('#bookingForm');
  const bookingFeedback = document.querySelector('#bookingFeedback');

  if (bookingForm && bookingFeedback) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!propertyId) {
        bookingFeedback.className = 'form-feedback error';
        bookingFeedback.textContent = 'Missing property ID.';
        return;
      }

      const visitor_name = document.querySelector('#name')?.value.trim();
      const visitor_email = document.querySelector('#email')?.value.trim();
      const visitor_phone = document.querySelector('#phone')?.value.trim();
      const adults = Number(document.querySelector('#adult')?.value || 1);
      const children = Number(document.querySelector('#child')?.value || 0);
      const profession = document.querySelector('#room-selection')?.value || '';
      const is_family = Boolean(document.querySelector('#flexCheckChecked')?.checked);
      const booking_date = document.querySelector('#visitDate')?.value;
      const message = document.querySelector('#message')?.value.trim();

      try {
        await enquiriesAPI.create({
          property_id: Number(propertyId),
          visitor_name,
          visitor_email,
          visitor_phone,
          message,
        });

        if (getToken() && booking_date) {
          await bookingsAPI.create({
            property_id: Number(propertyId),
            booking_date,
            adults,
            children,
            profession,
            is_family,
          });
        }

        bookingFeedback.className = 'form-feedback success';
        bookingFeedback.textContent = getToken() && booking_date
          ? 'Your enquiry and visit booking request have been submitted!'
          : 'Your enquiry has been sent to the property owner!';
        bookingForm.reset();
      } catch (err) {
        bookingFeedback.className = 'form-feedback error';
        bookingFeedback.textContent = err.message;
      }
    });
  }
});
