(function () {
  'use strict';

  /* -------------------------------------------------------
     1. SELETORES DOM
     ------------------------------------------------------- */
  const body = document.body;
  const header = document.getElementById('header');
  const themeToggle = document.getElementById('theme-toggle');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav__link');
  const contactForm = document.getElementById('contact-form');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');
  const footerYear = document.getElementById('footer-year');

  /* -------------------------------------------------------
     2. TEMA CLARO / ESCURO
     Salva preferência no localStorage para persistência
     ------------------------------------------------------- */

  /** Aplica o tema ao body e atualiza localStorage */
  function setTheme(theme) {
    body.setAttribute('data-theme', theme);
    localStorage.setItem('adyu-theme', theme);
  }

  /** Inicializa tema: verifica localStorage, depois preferência do sistema */
  function initTheme() {
    var saved = localStorage.getItem('adyu-theme');
    if (saved) {
      setTheme(saved);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    } else {
      setTheme('light');
    }
  }

  /** Alterna entre claro e escuro */
  function toggleTheme() {
    var current = body.getAttribute('data-theme');
    setTheme(current === 'light' ? 'dark' : 'light');
  }

  // Inicializar tema na carga da página
  initTheme();

  // Evento do botão de tema
  themeToggle.addEventListener('click', toggleTheme);

  /* -------------------------------------------------------
     3. MENU HAMBURGER (MOBILE)
     Abre/fecha o menu e anima o ícone hamburger
     ------------------------------------------------------- */

  /** Alterna visibilidade do menu mobile */
  function toggleMenu() {
    var isOpen = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
  }

  /** Fecha o menu mobile (usado ao clicar em links) */
  function closeMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  // Evento do botão hamburger
  navToggle.addEventListener('click', toggleMenu);

  // Fecha o menu ao clicar em qualquer link de navegação
  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  /* -------------------------------------------------------
     4. NAVEGAÇÃO ATIVA POR SCROLL
     Destaca o link correspondente à seção visível
     ------------------------------------------------------- */
  var sections = document.querySelectorAll('.section');

  function updateActiveLink() {
    var scrollPos = window.scrollY + 100; // Offset para o header fixo

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var bottom = top + section.offsetHeight;
      var id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);

  // Executar uma vez no carregamento
  updateActiveLink();

  /* -------------------------------------------------------
     5. ANIMAÇÃO FADE-IN (Intersection Observer)
     Aplica classe .visible aos elementos conforme entram na viewport
     ------------------------------------------------------- */
  function initFadeInAnimations() {
    // Adicionar classe fade-in aos elementos alvo
    var targets = document.querySelectorAll(
      '.hero__title, .hero__alias, .hero__info, .card, ' +
      '.portfolio__github-link, .portfolio__message, ' +
      '.contact-form, .section__title'
    );

    targets.forEach(function (el) {
      el.classList.add('fade-in');
    });

    // Usar IntersectionObserver para acionar a animação
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target); // Animar apenas uma vez
            }
          });
        },
        { threshold: 0.15 }
      );

      targets.forEach(function (target) {
        observer.observe(target);
      });
    } else {
      // Fallback: mostrar tudo se IntersectionObserver não for suportado
      targets.forEach(function (el) {
        el.classList.add('visible');
      });
    }
  }

  initFadeInAnimations();

  /* -------------------------------------------------------
     6. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
     Verifica campos obrigatórios e formato de e-mail
     ------------------------------------------------------- */
  var nameInput = document.getElementById('form-name');
  var emailInput = document.getElementById('form-email');
  var messageInput = document.getElementById('form-message');
  var errorName = document.getElementById('error-name');
  var errorEmail = document.getElementById('error-email');
  var errorMessage = document.getElementById('error-message');

  /** Valida formato de e-mail com regex simples */
  function isValidEmail(email) {
    // Regex que verifica: usuario@dominio.com
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  /** Limpa os estados de erro de um campo */
  function clearFieldError(input, errorSpan) {
    input.classList.remove('error');
    errorSpan.textContent = '';
  }

  /** Define erro visual em um campo */
  function setFieldError(input, errorSpan, message) {
    input.classList.add('error');
    errorSpan.textContent = message;
  }

  // Limpar erros em tempo real ao digitar
  nameInput.addEventListener('input', function () {
    clearFieldError(nameInput, errorName);
  });
  emailInput.addEventListener('input', function () {
    clearFieldError(emailInput, errorEmail);
  });
  messageInput.addEventListener('input', function () {
    clearFieldError(messageInput, errorMessage);
  });

  /** Valida todo o formulário e retorna true se válido */
  function validateForm() {
    var isValid = true;

    // Validar nome
    if (nameInput.value.trim() === '') {
      setFieldError(nameInput, errorName, '> Erro: O campo nome é obrigatório.');
      isValid = false;
    } else {
      clearFieldError(nameInput, errorName);
    }

    // Validar e-mail
    if (emailInput.value.trim() === '') {
      setFieldError(emailInput, errorEmail, '> Erro: O campo e-mail é obrigatório.');
      isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
      setFieldError(emailInput, errorEmail, '> Erro: Formato inválido. Use usuario@dominio.com');
      isValid = false;
    } else {
      clearFieldError(emailInput, errorEmail);
    }

    // Validar mensagem
    if (messageInput.value.trim() === '') {
      setFieldError(messageInput, errorMessage, '> Erro: O campo mensagem é obrigatório.');
      isValid = false;
    } else {
      clearFieldError(messageInput, errorMessage);
    }

    return isValid;
  }

  // Evento de submit do formulário
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevenir reload da página

    if (validateForm()) {
      // Limpar campos do formulário (simulação de envio)
      contactForm.reset();

      // Limpar possíveis erros residuais
      clearFieldError(nameInput, errorName);
      clearFieldError(emailInput, errorEmail);
      clearFieldError(messageInput, errorMessage);

      // Exibir modal de confirmação estilo terminal
      openModal();
    }
  });

  /* -------------------------------------------------------
     7. MODAL DE CONFIRMAÇÃO
     Janela estilizada como terminal de comandos
     ------------------------------------------------------- */

  /** Abre o modal com animação */
  function openModal() {
    modalOverlay.removeAttribute('hidden');
    // Força reflow para que a transição funcione
    void modalOverlay.offsetWidth;
    modalOverlay.classList.add('visible');

    // Travar scroll do body
    body.style.overflow = 'hidden';

    // Focar no botão de fechar para acessibilidade
    modalClose.focus();
  }

  /** Fecha o modal com animação */
  function closeModal() {
    modalOverlay.classList.remove('visible');

    // Esperar a transição terminar antes de esconder
    setTimeout(function () {
      modalOverlay.setAttribute('hidden', '');
      body.style.overflow = '';
    }, 300);
  }

  // Fechar ao clicar no botão OK
  modalClose.addEventListener('click', closeModal);

  // Fechar ao clicar fora do modal (no overlay)
  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // Fechar com tecla Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalOverlay.classList.contains('visible')) {
      closeModal();
    }
  });

  /* -------------------------------------------------------
     8. ANO NO FOOTER
     Atualiza automaticamente o ano de copyright
     ------------------------------------------------------- */
  footerYear.textContent = new Date().getFullYear();

})();
