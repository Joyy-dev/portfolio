// joyy_dev - Contact Page Interactivity & Feedback
(() => {
  const initContact = () => {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const copyEmailBtn = document.getElementById('copyEmailBtn');

    if (copyEmailBtn) {
      let resetTimer;
      copyEmailBtn.addEventListener('click', async () => {
        const email = copyEmailBtn.getAttribute('data-email') || 'joyceava874@gmail.com';
        let copied = false;

        if (navigator.clipboard && window.isSecureContext) {
          try {
            await navigator.clipboard.writeText(email);
            copied = true;
          } catch {
            copied = false;
          }
        }

        if (!copied) {
          const tempInput = document.createElement('input');
          tempInput.value = email;
          tempInput.setAttribute('readonly', '');
          tempInput.style.position = 'absolute';
          tempInput.style.left = '-9999px';
          document.body.appendChild(tempInput);
          tempInput.select();
          try {
            copied = document.execCommand('copy');
          } catch {
            copied = false;
          }
          document.body.removeChild(tempInput);
        }

        if (copied) {
          clearTimeout(resetTimer);
          copyEmailBtn.textContent = 'Copied!';
          copyEmailBtn.classList.add('is-copied');
          resetTimer = setTimeout(() => {
            copyEmailBtn.textContent = 'Copy';
            copyEmailBtn.classList.remove('is-copied');
          }, 2500);
        }
      });
    }

    if (contactForm) {
      contactForm.addEventListener('input', () => {
        if (formMessage?.classList.contains('show')) {
          formMessage.classList.remove('show');
        }
      });

      contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;
        if (formMessage) {
          formMessage.classList.add('show');
        }
        contactForm.reset();
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContact);
  } else {
    initContact();
  }
})();
