// ✏️ Troque aqui o número do WhatsApp (DDI + DDD + número, só dígitos)
const WHATSAPP = '5532988438493';
const WA_MSG = 'Olá! Vim pelo site da Adapt Engenharia e gostaria de um orçamento.';

// Todos os links com [data-wa] apontam para o WhatsApp
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(WA_MSG)}`;
});

// Formulário: monta a mensagem e abre o WhatsApp (sem precisar de backend)
document.getElementById('form-contato').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const texto =
    `Olá! Meu nome é ${f.get('nome')}.\n` +
    `Telefone: ${f.get('telefone')}\n` +
    (f.get('email') ? `E-mail: ${f.get('email')}\n` : '') +
    `\n${f.get('mensagem')}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, '_blank');
});

// Animação de entrada (igual ao portfólio)
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 70);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
