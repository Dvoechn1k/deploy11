const titleInput = document.getElementById('artifact-title');
const categoryInput = document.getElementById('artifact-category');
const imageInput = document.getElementById('artifact-image');
const addBtn = document.getElementById('add-btn');
const gallery = document.getElementById('gallery');

const searchInput = document.getElementById('search-input');
const categoryTabs = document.getElementById('category-tabs');
const artifactCount = document.getElementById('artifact-count');
const errorBanner = document.getElementById('error-banner');
const themeToggle = document.getElementById('theme-toggle');

const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');
const modalImg = document.getElementById('modal-img');
const modalBadge = document.getElementById('modal-badge');
const modalTitle = document.getElementById('modal-title');
const modalStatus = document.getElementById('modal-status');

const categoryList = ['all'];
let activeCategory = 'all';

function updateCounter() {
  const totalCards = document.querySelectorAll('.card').length;
  artifactCount.textContent = totalCards;
}

function filterCards() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const cards = document.querySelectorAll('.card');

  cards.forEach((card) => {
    const cardCategory = card.getAttribute('data-category').toLowerCase();
    const cardTitle = card.getAttribute('data-title').toLowerCase();

    const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory.toLowerCase();
    const matchesSearch = cardCategory.includes(searchValue) || cardTitle.includes(searchValue);

    if (matchesCategory && matchesSearch) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

function addCategoryTab(category) {
  const normalized = category.trim();
  const exists = categoryList.some((item) => item.toLowerCase() === normalized.toLowerCase());

  if (!exists) {
    categoryList.push(normalized);

    const tabBtn = document.createElement('button');
    tabBtn.type = 'button';
    tabBtn.classList.add('tab');
    tabBtn.textContent = normalized;
    tabBtn.setAttribute('data-category', normalized);

    tabBtn.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
      tabBtn.classList.add('active');
      activeCategory = normalized;
      filterCards();
    });

    categoryTabs.appendChild(tabBtn);
  }
}

document.querySelector('.tab[data-category="all"]').addEventListener('click', (e) => {
  document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
  e.target.classList.add('active');
  activeCategory = 'all';
  filterCards();
});

function createArtifactCard(title, category, imageUrl) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.setAttribute('data-category', category);
  card.setAttribute('data-title', title);

  const img = document.createElement('img');
  img.setAttribute('src', imageUrl);
  img.setAttribute('alt', title);
  img.setAttribute('loading', 'lazy');
  img.onerror = () => {
    img.src = 'https://placehold.co' + encodeURIComponent(title);
  };

  const cardBody = document.createElement('div');
  cardBody.classList.add('card-body');

  const badge = document.createElement('span');
  badge.classList.add('badge');
  badge.textContent = category;

  const cardTitle = document.createElement('h3');
  cardTitle.classList.add('card-title');
  cardTitle.textContent = title;

  const actions = document.createElement('div');
  actions.classList.add('card-actions');

  const favBtn = document.createElement('button');
  favBtn.type = 'button';
  favBtn.classList.add('btn-fav');
  favBtn.textContent = '☆ В избранное';

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.classList.add('btn-del');
  deleteBtn.textContent = 'Удалить';

  favBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    if (card.classList.contains('favorite')) {
      card.classList.remove('favorite');
      favBtn.textContent = '☆ В избранное';
    } else {
      card.classList.add('favorite');
      favBtn.textContent = '★ В избранном';
    }
  });

  deleteBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    card.remove();
    updateCounter();
  });

  card.addEventListener('mouseover', () => {
    card.classList.add('highlighted');
  });
  card.addEventListener('mouseout', () => {
    card.classList.remove('highlighted');
  });

  card.addEventListener('click', () => {
    modalImg.setAttribute('src', img.src);
    modalImg.setAttribute('alt', title);
    modalBadge.textContent = category;
    modalTitle.textContent = title;
    modalStatus.textContent = card.classList.contains('favorite')
      ? 'Статус: ★ Находится в избранном'
      : 'Статус: Обычная карточка коллекции';
    modal.classList.remove('hidden');
  });

  actions.append(favBtn, deleteBtn);
  cardBody.append(badge, cardTitle, actions);
  card.append(img, cardBody);
  gallery.appendChild(card);

  addCategoryTab(category);
  updateCounter();
  filterCards();
}

addBtn.addEventListener('click', () => {
  const title = titleInput.value.trim();
  const category = categoryInput.value.trim();
  const imageUrl = imageInput.value.trim();

  if (!title || !category || !imageUrl) {
    errorBanner.classList.remove('hidden');
    return;
  }

  errorBanner.classList.add('hidden');
  createArtifactCard(title, category, imageUrl);

  titleInput.value = '';
  categoryInput.value = '';
  imageInput.value = '';
});

[titleInput, categoryInput, imageInput].forEach((input) => {
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      addBtn.click();
    }
  });
});

searchInput.addEventListener('input', filterCards);

modalClose.addEventListener('click', () => {
  modal.classList.add('hidden');
});

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.classList.add('hidden');
  }
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  const isDark = document.body.classList.contains('dark-theme');
  themeToggle.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
});

createArtifactCard(
  'Телефон',
  'Смартфон',
  'images/image.webp'
);
createArtifactCard(
  'Ноутбук',
  'Техника',
  'images/larptoper.webp'
);
