// ==========================================================================
// RENTAL PAY — GLOBAL UI, NAVIGATION & SESSION HEADER
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar
  const navbar = document.querySelector('#navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 24);
    });
  }

  // Mobile Menu Toggle
  const navToggle = document.querySelector('#navToggle');
  const navMenu = document.querySelector('#navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Update Auth CTA in Navbar if logged in
  const user = window.RentalPayAPI?.getUser();
  const authNavLink = document.querySelector('.kayas-btn');
  if (user && authNavLink) {
    authNavLink.href = '/pages/dashboard.html';
    authNavLink.innerHTML = `<i class="fa-solid fa-gauge-high"></i> ${user.full_name.split(' ')[0]} (${user.role})`;
  }

  // Donate & Footer Info Modal
  const rpModal = document.querySelector('#rpModal');
  const rpModalTitle = document.querySelector('#rpModalTitle');
  const rpModalBody = document.querySelector('#rpModalBody');
  const rpModalClose = document.querySelector('#rpModalClose');
  const rpModalOk = document.querySelector('#rpModalOk');
  const openDonateModal = document.querySelector('#openDonateModal');
  const donateForm = document.querySelector('#donateForm');
  const donateFeedback = document.querySelector('#donateFeedback');

  function showModal(title, body, showDonateForm = false) {
    if (!rpModal) return;
    if (rpModalTitle) rpModalTitle.textContent = title;
    if (rpModalBody) rpModalBody.textContent = body;
    if (donateForm) donateForm.style.display = showDonateForm ? 'block' : 'none';
    if (donateFeedback) donateFeedback.className = 'form-feedback';
    rpModal.classList.add('open');
  }

  if (openDonateModal) {
    openDonateModal.addEventListener('click', (e) => {
      e.preventDefault();
      showModal(
        'Community Support — Child Housing Fund',
        'Support Rental Pay’s community initiative helping underprivileged children access safe shelter.',
        true
      );
    });
  }

  if (donateForm) {
    donateForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const amount = document.querySelector('#donateAmount')?.value;
      const donor_name = document.querySelector('#donateName')?.value;
      try {
        const res = await window.RentalPayAPI.donationsAPI.create({ amount, donor_name });
        if (donateFeedback) {
          donateFeedback.className = 'form-feedback success';
          donateFeedback.textContent = `Thank you! Reference: ${res.donation.payment_reference}`;
        }
        donateForm.reset();
      } catch (err) {
        if (donateFeedback) {
          donateFeedback.className = 'form-feedback error';
          donateFeedback.textContent = err.message;
        }
      }
    });
  }

  document.querySelectorAll('[data-info]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const topic = link.dataset.info;
      showModal(
        topic,
        `Rental Pay ${topic}: All property listings, enquiries, and bookings are managed transparently through our verified platform.`,
        false
      );
    });
  });

  [rpModalClose, rpModalOk].forEach((btn) => {
    if (btn && rpModal) {
      btn.addEventListener('click', () => rpModal.classList.remove('open'));
    }
  });
});
