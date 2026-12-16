// ==========================================================================
// RENTAL PAY — AUTHENTICATION (LOGIN & SIGNUP)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const { authAPI, setToken, setUser } = window.RentalPayAPI;

  // Toggle password visibility
  document.querySelectorAll('.toggle-password').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling;
      if (!input) return;
      const isPwd = input.type === 'password';
      input.type = isPwd ? 'text' : 'password';
      btn.innerHTML = isPwd ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
    });
  });

  // Tab switcher (on combined login.html)
  const signUpBtn = document.querySelector('#signUp');
  const signInBtn = document.querySelector('#signIn');
  const authContainer = document.querySelector('#container');
  if (signUpBtn && signInBtn && authContainer) {
    signUpBtn.addEventListener('click', () => {
      authContainer.classList.add('right-panel-active');
      signUpBtn.classList.add('active');
      signInBtn.classList.remove('active');
    });
    signInBtn.addEventListener('click', () => {
      authContainer.classList.remove('right-panel-active');
      signInBtn.classList.add('active');
      signUpBtn.classList.remove('active');
    });
  }

  // Login Form
  const loginForm = document.querySelector('.sign_in');
  const loginFeedback = document.querySelector('#loginFeedback');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.querySelector('#loginEmail')?.value.trim();
      const password = document.querySelector('#loginPassword')?.value;

      try {
        const res = await authAPI.login({ email, password });
        setToken(res.token);
        setUser(res.user);
        if (loginFeedback) {
          loginFeedback.className = 'form-feedback success';
          loginFeedback.textContent = 'Login successful! Redirecting...';
        }
        setTimeout(() => {
          window.location.href = '/pages/dashboard.html';
        }, 600);
      } catch (err) {
        if (loginFeedback) {
          loginFeedback.className = 'form-feedback error';
          loginFeedback.textContent = err.message;
        }
      }
    });
  }

  // Signup Form
  const signupForm = document.querySelector('.sign_up');
  const signupFeedback = document.querySelector('#signupFeedback');
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const full_name = document.querySelector('#signupName')?.value.trim();
      const email = document.querySelector('#signupEmail')?.value.trim();
      const phone = document.querySelector('#signupPhone')?.value.trim();
      const password = document.querySelector('#signupPassword')?.value;
      const role = document.querySelector('#signupRole')?.value || 'TENANT';

      try {
        const res = await authAPI.register({ full_name, email, phone, password, role });
        setToken(res.token);
        setUser(res.user);
        if (signupFeedback) {
          signupFeedback.className = 'form-feedback success';
          signupFeedback.textContent = 'Account created! Redirecting to dashboard...';
        }
        setTimeout(() => {
          window.location.href = '/pages/dashboard.html';
        }, 600);
      } catch (err) {
        if (signupFeedback) {
          signupFeedback.className = 'form-feedback error';
          signupFeedback.textContent = err.message;
        }
      }
    });
  }
});
