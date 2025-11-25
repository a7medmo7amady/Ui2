import { fetchCars, getCarById } from './api.js';
import {
  getFavorites,
  toggleFavorite,
  getCompareList,
  setCompareList,
  getTheme,
  setTheme,
} from './storage.js';
import {
  renderCarGrid,
  renderSkeletons,
  renderDetails,
  renderFavoritesGrid,
} from './ui.js';
import { renderCompareTable } from './compare.js';

function applyTheme(theme) {
  const body = document.body;
  body.classList.remove('theme-dark', 'theme-light');
  body.classList.add(theme === 'light' ? 'theme-light' : 'theme-dark');

  const toggleBtn = document.getElementById('themeToggle');
  if (toggleBtn) {
    toggleBtn.textContent = theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode';
  }
}

function initTheme() {
  const saved = getTheme();
  applyTheme(saved);
  const toggleBtn = document.getElementById('themeToggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = getTheme() === 'light' ? 'dark' : 'light';
      setTheme(next);
      applyTheme(next);
    });
  }
}

function rewireFavoriteButtons(root, onChange) {
  root.querySelectorAll('[data-favorite-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      toggleFavorite(id);
      if (typeof onChange === 'function') onChange();
    });
  });
}


async function initCarsPage() {
  const grid = document.getElementById('carsGrid');
  const skeleton = document.getElementById('loadingSkeleton');
  if (!grid) return;

  let allCars = [];
  
  try {
    allCars = await fetchCars();
    if (!Array.isArray(allCars)) {
      console.error('Cars data is not an array:', allCars);
      if (skeleton) skeleton.style.display = 'none';
      grid.innerHTML = '<p class="text-red-500">Error loading cars data</p>';
      return;
    }
  } catch (error) {
    console.error('Error fetching cars:', error);
    if (skeleton) skeleton.style.display = 'none';
    grid.innerHTML = '<p class="text-red-500">Failed to load cars. Please check the data file path.</p>';
    return;
  }

  if (skeleton) skeleton.style.display = 'none';

  const searchInput = document.getElementById('carSearch');
  const typeFilter = document.getElementById('typeFilter');
  const priceFilter = document.getElementById('priceFilter');
  const hpFilter = document.getElementById('hpFilter');
  const sortSelect = document.getElementById('sortSelect');

  let current = [...allCars];

  const applyFilters = () => {
    const term = (searchInput?.value || '').trim().toLowerCase();
    const tType = typeFilter?.value || '';
    const tPrice = priceFilter?.value || '';
    const tHp = hpFilter?.value || '';
    const sort = sortSelect?.value || '';

    current = allCars.filter((car) => {
      const matchesTerm =
        !term ||
        car.brand.toLowerCase().includes(term) ||
        car.model.toLowerCase().includes(term);
      const matchesType = !tType || car.type === tType || car.tag === tType;

      let matchesPrice = true;
      if (tPrice === 'lt30') matchesPrice = car.price < 30000;
      else if (tPrice === '30to60')
        matchesPrice = car.price >= 30000 && car.price <= 60000;
      else if (tPrice === 'gt60') matchesPrice = car.price > 60000;

      let matchesHp = true;
      if (tHp === 'lt200') matchesHp = car.horsepower < 200;
      else if (tHp === '200to400')
        matchesHp = car.horsepower >= 200 && car.horsepower <= 400;
      else if (tHp === 'gt400') matchesHp = car.horsepower > 400;

      return matchesTerm && matchesType && matchesPrice && matchesHp;
    });

    if (sort === 'price-asc') current.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') current.sort((a, b) => b.price - a.price);
    else if (sort === 'hp-asc')
      current.sort((a, b) => a.horsepower - b.horsepower);
    else if (sort === 'hp-desc')
      current.sort((a, b) => b.horsepower - a.horsepower);

    renderCarGrid(grid, current, getFavorites());
    rewireFavoriteButtons(grid, applyFilters);
  };

  if (searchInput) searchInput.addEventListener('input', applyFilters);
  [typeFilter, priceFilter, hpFilter, sortSelect].forEach((el) => {
    if (el) el.addEventListener('change', applyFilters);
  });

  applyFilters();
}

async function initDetailsPage() {
  const container = document.getElementById('carDetails');
  if (!container) return;

  renderSkeletons(container, 1);

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) {
    container.innerHTML =
      '<p class="text-sm text-gray-300">No car selected.</p>';
    return;
  }

  const car = await getCarById(id);
  if (!car) {
    container.innerHTML =
      '<p class="text-sm text-gray-300">Car not found.</p>';
    return;
  }

  renderDetails(container, car);
    rewireFavoriteButtons(container, () => {
    renderDetails(container, car);
    rewireFavoriteButtons(container, () => {});
  });
}

async function initFavoritesPage() {
  const container = document.getElementById('favoritesGrid');
  const skeleton = document.getElementById('loadingSkeleton');
  const noFavoritesMsg = document.getElementById('noFavorites');
  const compareButtonContainer = document.getElementById('compareButtonContainer');
  
  if (!container) return;

  const cars = await fetchCars();
  const favIds = getFavorites();
  const compareIds = getCompareList();
  const favCars = cars.filter((c) => favIds.includes(String(c.id)));

  if (skeleton) skeleton.style.display = 'none';

  if (favCars.length === 0) {
    container.style.display = 'none';
    if (noFavoritesMsg) noFavoritesMsg.classList.remove('hidden');
    if (compareButtonContainer) compareButtonContainer.classList.add('hidden');
    return;
  }

  container.style.display = 'grid';
  if (noFavoritesMsg) noFavoritesMsg.classList.add('hidden');
  if (compareButtonContainer) compareButtonContainer.classList.remove('hidden');

  const repaint = () => {
    const updatedFavIds = getFavorites();
    const updatedCompare = getCompareList();
    const list = cars.filter((c) => updatedFavIds.includes(String(c.id)));
    
    if (list.length === 0) {
      container.style.display = 'none';
      if (noFavoritesMsg) noFavoritesMsg.classList.remove('hidden');
      if (compareButtonContainer) compareButtonContainer.classList.add('hidden');
      return;
    }

    renderFavoritesGrid(container, list, updatedCompare);
    rewireFavoriteButtons(container, repaint);

    container.querySelectorAll('[data-compare-checkbox]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const ids = Array.from(
          container.querySelectorAll('[data-compare-checkbox]:checked')
        ).map((el) => el.dataset.id);
        setCompareList(ids);
      });
    });
  };

  renderFavoritesGrid(container, favCars, compareIds);
  repaint();

  const btn = document.getElementById('goCompare');
  if (btn) {
    btn.addEventListener('click', () => {
      if (!getCompareList().length) {
        alert('Select at least one car to compare.');
        return;
      }
      window.location.href = 'compare.html';
    });
  }
}

async function initComparePage() {
  const container = document.getElementById('compareContainer');
  if (!container) return;

  renderSkeletons(container, 3);

  const ids = getCompareList();
  if (!ids.length) {
    container.innerHTML = `
      <p class="text-sm text-gray-300">
        No cars selected. Go to
        <a href="favorites.html" class="underline text-brand-light">Favorites</a>
        and pick some cars first.
      </p>`;
    return;
  }

  const cars = await fetchCars();
  const selected = cars.filter((c) => ids.includes(String(c.id)));
  renderCompareTable(selected, container);

  const clearBtn = document.getElementById('clearCompare');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      setCompareList([]);
      container.innerHTML = `
        <p class="text-sm text-gray-300">
          Comparison list cleared. Go back to
          <a href="favorites.html" class="underline text-brand-light">Favorites</a>.
        </p>`;
    });
  }
}


document.addEventListener('DOMContentLoaded', () => {
  initTheme();

  const page = document.body.dataset.page;
  if (page === 'home') initCarsPage();
  else if (page === 'cars') initCarsPage();
  else if (page === 'details') initDetailsPage();
  else if (page === 'favorites') initFavoritesPage();
  else if (page === 'compare') initComparePage();
});
