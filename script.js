const card = document.getElementById('authCard');
    const loginBox = card.querySelector('.form-box.login');
    const registerBox = card.querySelector('.form-box.register');
    const loginInfo = card.querySelector('.info-content.login');
    const registerInfo = card.querySelector('.info-content.register');
    const loginEyebrow = document.getElementById('loginEyebrow');
    const loginTitle = document.getElementById('loginTitle');
    const customerLoginForm = document.getElementById('loginForm');
    const staffLoginForm = document.getElementById('staffLoginForm');
    const staffLoginLink = document.getElementById('staffLoginLink');
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');
    let toastTimer;

    const EYE_OPEN_ICON = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>`;

    const EYE_OFF_ICON = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
        <line x1="2" x2="22" y1="2" y2="22" />
      </svg>`;

    // Syncs inert and aria-hidden so off-screen panels are skipped by keyboard & screen readers
    function setAuthMode(isRegister) {
      card.classList.toggle('active', isRegister);
      loginBox.inert = isRegister;
      registerBox.inert = !isRegister;
      loginInfo.setAttribute('aria-hidden', String(isRegister));
      registerInfo.setAttribute('aria-hidden', String(!isRegister));
    }

    function setLoginMode(isStaff) {
      customerLoginForm.hidden = isStaff;
      staffLoginForm.hidden = !isStaff;
      staffLoginForm.inert = !isStaff;
      staffLoginLink.hidden = isStaff;
      loginEyebrow.textContent = isStaff ? 'Showroom Staff' : 'Customer Sign In';
      loginTitle.textContent = isStaff ? 'Staff Sign In' : 'Sign In';
      loginBox.setAttribute('aria-label', isStaff ? 'Showroom staff sign in' : 'Customer sign in');
    }

    document.getElementById('toRegister').addEventListener('click', () => setAuthMode(true));
    document.getElementById('toLogin').addEventListener('click', () => setAuthMode(false));
    document.getElementById('toStaff').addEventListener('click', () => {
      setLoginMode(true);
      document.getElementById('staffEmail').focus();
    });
    document.getElementById('toCustomer').addEventListener('click', () => {
      setLoginMode(false);
      document.getElementById('loginUsername').focus();
    });

    document.querySelectorAll('.toggle-pw').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.target);
        if (!input) return;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.setAttribute('aria-pressed', String(show));
        btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        btn.innerHTML = show ? EYE_OFF_ICON : EYE_OPEN_ICON;
        input.focus();
      });
    });

    function showToast(message) {
      toastText.textContent = message;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
    }

    customerLoginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      showToast('Customer sign-in form submitted.');
      customerLoginForm.reset();
    });

    staffLoginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      showToast('Staff sign-in form submitted.');
      staffLoginForm.reset();
    });

    document.getElementById('registerForm').addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const user = document.getElementById('regUsername').value.trim();
      showToast(`Account form submitted for ${user}.`);
      form.reset();
      setTimeout(() => {
        setAuthMode(false);
        setLoginMode(false);
      }, 700);
    });

    setLoginMode(false);
    setAuthMode(false);
