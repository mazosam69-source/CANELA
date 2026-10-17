const passwordButtons = document.querySelectorAll('[data-toggle-password]');

passwordButtons.forEach((button) => {
  const input = button.closest('.entrada-password')?.querySelector('input');

  if (!input) {
    return;
  }

  button.addEventListener('click', () => {
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    button.textContent = isHidden ? '◌' : '◉';
    button.setAttribute('aria-label', isHidden ? 'Ocultar contraseña' : 'Mostrar contraseña');
    button.setAttribute('title', isHidden ? 'Ocultar contraseña' : 'Mostrar contraseña');
  });
});

const form = document.getElementById('registroForm');
const successMessage = document.getElementById('estadoExito');

if (form && successMessage) {
  const requiredFields = form.querySelectorAll('input[required], select[required]');
  const passwordInput = document.getElementById('contrasena');
  const confirmPasswordInput = document.getElementById('confirmarContrasena');
  const securityIndicator = document.getElementById('seguridad');

  const validatePasswordStrength = () => {
    if (!passwordInput || !securityIndicator) {
      return;
    }

    const value = passwordInput.value;
    const score = [
      value.length >= 8,
      /[A-Z]/.test(value),
      /[0-9]/.test(value),
      /[^A-Za-z0-9]/.test(value)
    ].filter(Boolean).length;

    if (!value) {
      securityIndicator.textContent = 'Asegúrate de crear una contraseña segura.';
      securityIndicator.dataset.nivel = '0';
      return;
    }

    if (score <= 1) {
      securityIndicator.textContent = 'Débil: usa al menos 8 caracteres.';
      securityIndicator.dataset.nivel = '1';
      return;
    }

    if (score === 2 || score === 3) {
      securityIndicator.textContent = 'Buena: combina letras y números.';
      securityIndicator.dataset.nivel = '2';
      return;
    }

    securityIndicator.textContent = 'Muy buena: contraseña segura.';
    securityIndicator.dataset.nivel = '3';
  };

  const setFieldError = (input, message) => {
    const field = input.closest('.campo');
    const errorEl = field?.querySelector('.error');

    if (errorEl) {
      errorEl.textContent = message;
    }

    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  requiredFields.forEach((input) => {
    input.addEventListener('blur', () => {
      const value = input.value.trim();
      const id = input.id;

      if (!value) {
        setFieldError(input, 'Este campo es obligatorio.');
        return;
      }

      if (id === 'correo' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setFieldError(input, 'Ingresa un correo electrónico válido.');
        return;
      }

      if (id === 'documento' && !/^\d{6,12}$/.test(value)) {
        setFieldError(input, 'El documento debe tener entre 6 y 12 dígitos.');
        return;
      }

      if (id === 'telefono' && !/^\+?\d{7,15}$/.test(value.replace(/\s+/g, ''))) {
        setFieldError(input, 'Ingresa un número de teléfono válido.');
        return;
      }

      if (id === 'contrasena' && value.length < 8) {
        setFieldError(input, 'La contraseña debe tener al menos 8 caracteres.');
        return;
      }

      setFieldError(input, '');
    });
  });

  if (passwordInput) {
    passwordInput.addEventListener('input', validatePasswordStrength);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let isValid = true;

    requiredFields.forEach((input) => {
      const value = input.value.trim();
      if (!value) {
        setFieldError(input, 'Este campo es obligatorio.');
        isValid = false;
      }
    });

    if (passwordInput && confirmPasswordInput) {
      if (passwordInput.value !== confirmPasswordInput.value) {
        setFieldError(confirmPasswordInput, 'Las contraseñas no coinciden.');
        isValid = false;
      } else {
        setFieldError(confirmPasswordInput, '');
      }
    }

    if (isValid) {
      form.hidden = true;
      successMessage.hidden = false;
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}
