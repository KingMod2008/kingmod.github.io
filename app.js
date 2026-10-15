const gallery = document.querySelector('#gallery');
const filters = document.querySelector('#filters');
const search = document.querySelector('#search');
const dialog = document.querySelector('#lightbox');
const categories = ['All shots', ...new Set(galleryItems.map(item => item.category))];
let selected = 'All shots';
let visible = [];
let current = 0;
let returnFocus;
for (const category of categories) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = category;
  button.dataset.filter = category;
  button.addEventListener('click', () => chooseCategory(category));
  filters.append(button);
}
function chooseCategory(category) { selected = category; render(); }
function render() {
  const query = search.value.trim().toLowerCase();
  visible = galleryItems.filter(item => (selected === 'All shots' || selected === item.category) && `${item.title} ${item.category}`.toLowerCase().includes(query));
  for (const button of filters.children) button.setAttribute('aria-pressed', String(button.dataset.filter === selected));
  gallery.replaceChildren();
  visible.forEach((item, index) => {
    const button = document.createElement('button');
    button.className = 'shot'; button.type = 'button';
    button.setAttribute('aria-label', `View ${item.title}`);
    button.innerHTML = `<span class="shot-picture"><img src="showcase/${item.file}" alt="${item.title}" loading="lazy" decoding="async" width="1920" height="1080"><span class="shot-open" aria-hidden="true">↗</span></span><span class="shot-caption"><span class="shot-number">${String(item.number).padStart(2, '0')}</span><span class="shot-title">${item.title}</span><span class="shot-category">${item.category}</span></span>`;
    button.addEventListener('click', () => openImage(index, button)); gallery.append(button);
  });
  document.querySelector('#result-count').textContent = `${visible.length} screenshot${visible.length === 1 ? '' : 's'}${selected !== 'All shots' ? ` / ${selected}` : ''}`;
  document.querySelector('#empty').hidden = visible.length !== 0;
}
function displayImage() {
  const item = visible[current]; const img = document.querySelector('#lightbox-img');
  img.src = `showcase/${item.file}`; img.alt = item.title;
  document.querySelector('#lightbox-title').textContent = item.title;
  document.querySelector('#lightbox-counter').textContent = `${current + 1} / ${visible.length} · ${item.category}`;
  document.querySelector('#original').href = img.src;
}
function openImage(index, trigger) {
  current = index; returnFocus = trigger; displayImage(); dialog.showModal();
  document.body.classList.add('modal-open'); document.querySelector('#close-lightbox').focus();
}
function step(amount) { current = (current + amount + visible.length) % visible.length; displayImage(); }
document.querySelector('#close-lightbox').addEventListener('click', () => dialog.close());
document.querySelector('#previous').addEventListener('click', () => step(-1));
document.querySelector('#next').addEventListener('click', () => step(1));
dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); returnFocus?.focus({ preventScroll: true }); });
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return; const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
});
search.addEventListener('input', render);
for (const button of document.querySelectorAll('[data-category]')) button.addEventListener('click', () => {
  search.value = ''; chooseCategory(button.dataset.category);
  document.querySelector('#showcase').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
});
render();
