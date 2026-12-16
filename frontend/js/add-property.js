// ==========================================================================
// RENTAL PAY — ADD PROPERTY FORM & IMAGE UPLOAD
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const { propertiesAPI, getToken, getUser } = window.RentalPayAPI;

  const form = document.querySelector('#addPropertyForm');
  const housePic = document.querySelector('#homefile');
  const roomPic = document.querySelector('#roomfiles');
  const homePreview = document.querySelector('#homePreview');
  const roomsPreview = document.querySelector('#roomsPreview');
  const feedback = document.querySelector('#entryFeedback');
  const submitBtn = document.querySelector('#submitPropertyBtn');

  if (housePic && homePreview) {
    housePic.addEventListener('change', () => {
      homePreview.innerHTML = '';
      if (housePic.files[0]) {
        const img = document.createElement('img');
        img.src = URL.createObjectURL(housePic.files[0]);
        img.alt = 'Main property preview';
        homePreview.appendChild(img);
      }
    });
  }

  if (roomPic && roomsPreview) {
    roomPic.addEventListener('change', () => {
      roomsPreview.innerHTML = '';
      Array.from(roomPic.files).slice(0, 6).forEach((file) => {
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        img.alt = 'Room preview';
        roomsPreview.appendChild(img);
      });
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!getToken()) {
        if (feedback) {
          feedback.className = 'form-feedback error';
          feedback.textContent = 'Please log in as an Owner or Admin before listing a property.';
        }
        return;
      }

      const user = getUser();
      if (user && user.role === 'TENANT') {
        if (feedback) {
          feedback.className = 'form-feedback error';
          feedback.textContent = 'Tenant accounts cannot publish properties. Please register an Owner account.';
        }
        return;
      }

      const fd = new FormData();
      fd.append('title', document.querySelector('#title')?.value.trim() || '');
      fd.append('address', document.querySelector('#address')?.value.trim() || '');
      fd.append('city', document.querySelector('#city')?.value.trim() || 'Satna');
      fd.append('property_type', document.querySelector('#propertyType')?.value || 'Apartment');
      fd.append('bhk', document.querySelector('#room')?.value.trim() || '');
      fd.append('monthly_rent', document.querySelector('#price')?.value.trim() || '');
      fd.append('floor', document.querySelector('#floor')?.value.trim() || 'Ground');
      fd.append('available_from', document.querySelector('#reg_date')?.value || '');
      fd.append('description', document.querySelector('#description')?.value.trim() || '');

      if (housePic?.files?.[0]) {
        fd.append('house_img', housePic.files[0]);
      }
      if (roomPic?.files?.length) {
        Array.from(roomPic.files).slice(0, 6).forEach((file) => {
          fd.append('room_img', file);
        });
      }

      try {
        if (submitBtn) submitBtn.disabled = true;
        await propertiesAPI.create(fd);
        if (feedback) {
          feedback.className = 'form-feedback success';
          feedback.textContent = 'Property published to the marketplace successfully!';
        }
        form.reset();
        if (homePreview) homePreview.innerHTML = '';
        if (roomsPreview) roomsPreview.innerHTML = '';
      } catch (err) {
        if (feedback) {
          feedback.className = 'form-feedback error';
          feedback.textContent = err.message;
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
});
