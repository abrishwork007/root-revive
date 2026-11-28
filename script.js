document.querySelectorAll('[data-price-index]').forEach((el) => {
  const p = ROOT_REVIVE_PRODUCTS[Number(el.dataset.priceIndex)];
  if (p) el.textContent = p.price;
});
document.querySelectorAll('.order-button').forEach((button) => {
  const p = ROOT_REVIVE_PRODUCTS[Number(button.dataset.index)];
  if (!p) return;
  button.firstChild.textContent = `Order ${p.size} `;
  button.addEventListener('click', () => {
    const message = `Hi Root Revive! I'd like to order the ${p.size} Herbal Hair Oil (${p.price}). Please confirm availability.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
});
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const closeMenu = () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
};
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('click', (e) => { if (!e.target.closest('.site-header')) closeMenu(); });
document.getElementById('year').textContent = new Date().getFullYear();
