// ===== MENU LATERAL =====
document.addEventListener('DOMContentLoaded', () => {
  const menuToggleLeft = document.getElementById('menu-toggle-left');
  const closeMenuBtn = document.getElementById('close-menu');
  const menu = document.getElementById('menu');

  menuToggleLeft.addEventListener('click', () => {
    menu.classList.add('active');
  });

  closeMenuBtn.addEventListener('click', () => {
    menu.classList.remove('active');
  });

  // ===== BOTÃO "ADICIONAR" =====
  const botoes = document.querySelectorAll('.btn-add');
  botoes.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = '✅ Adicionado!';
      btn.style.background = '#4CAF50';
      setTimeout(() => {
        btn.textContent = 'Adicionar';
        btn.style.background = '#ff6f3c';
      }, 1500);
    });
  });
});

// ===== MENU LATERAL =====
document.addEventListener('DOMContentLoaded', () => {
  const menuToggleLeft = document.getElementById('menu-toggle-left');
  const closeMenuBtn = document.getElementById('close-menu');
  const menu = document.getElementById('menu');

  menuToggleLeft.addEventListener('click', () => {
    menu.classList.add('active');
  });

  closeMenuBtn.addEventListener('click', () => {
    menu.classList.remove('active');
  });

  // ===== BOTÃO "ADICIONAR" =====
  const botoes = document.querySelectorAll('.btn-add');
  botoes.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = '✅ Adicionado!';
      btn.style.background = '#4CAF50';
      setTimeout(() => {
        btn.textContent = 'Adicionar';
        btn.style.background = '#ff6f3c';
      }, 1500);
    });
  });

  // ===== BOTÃO "VER MAIS" ROLA ATÉ PRODUTOS =====
  const btnVerMais = document.getElementById('btnVerMais');
  const secaoProdutos = document.getElementById('produtos');

  btnVerMais.addEventListener('click', () => {
    secaoProdutos.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== ANIMAÇÃO AO ROLAR (CARDS FINAIS) - INTERSECTION OBSERVER (ROBUSTO) =====
(function () {
  function initCardsAnimation() {
    const cards = document.querySelectorAll('.card-final');
    if (!cards || cards.length === 0) return;

    // Define atraso em cascata (variável CSS --delay)
    cards.forEach((card, index) => {
      card.style.setProperty('--delay', `${index * 200}ms`);
 // 120ms entre cada card
      // garante estado inicial (caso algum CSS não tenha carregado)
      card.classList.remove('show');
    });

    // Opções do observer: dispara quando ~15% do elemento aparece
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -80px 0px', // aparece um pouco antes do final da viewport
      threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          obs.unobserve(entry.target); // parar de observar após mostrar (performance)
        }
      });
    }, observerOptions);

    cards.forEach(card => observer.observe(card));
  }

  // Inicializa assim que o DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCardsAnimation);
  } else {
    initCardsAnimation();
  }
})();

