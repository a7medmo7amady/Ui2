import { isFavorite } from './storage.js';

const carCardHtml = (car, fav) => `
  <article class="car-card" data-car-id="${car.id}">
    <div class="aspect-video w-full overflow-hidden rounded-xl bg-black/40">
      <img src="${car.image}" alt="${car.brand} ${car.model}"
           class="w-full h-full object-cover">
    </div>
    <div class="flex-1 flex flex-col gap-1 mt-2">
      <h3 class="text-lg font-semibold text-brand-light">
        ${car.brand} ${car.model}
      </h3>
      <p class="text-sm text-gray-300">
        ${car.year} · ${car.type.toUpperCase()} · ${car.horsepower} HP
      </p>
      <p class="text-sm text-gray-400">Starts from
        <span class="font-semibold text-brand-light">$${car.price.toLocaleString()}</span>
      </p>
      <div class="mt-3 flex flex-col gap-2">
        <a href="detail.html?id=${car.id}" class="button-secondary w-full text-center">
          View details
        </a>
        <button
          class="button-primary w-full"
          data-favorite-toggle
          data-id="${car.id}">
          ${fav ? 'Remove from favorites' : 'Add to favorites'}
        </button>
      </div>
    </div>
  </article>
`;

export function renderSkeletons(container, count) {
  const arr = Array.from({ length: count });
  container.innerHTML = arr
    .map(
      () => `
      <div class="skeleton-card">
        <div class="w-full aspect-video rounded-xl bg-white/10"></div>
        <div class="h-4 w-2/3 rounded bg-white/10 mt-3"></div>
        <div class="h-3 w-1/2 rounded bg-white/10 mt-2"></div>
        <div class="h-3 w-1/3 rounded bg-white/10 mt-2"></div>
      </div>
    `
    )
    .join('');
}

export function renderCarGrid(container, cars, favoriteIds) {
  const favSet = new Set(favoriteIds.map(String));
  container.innerHTML =
    cars
      .map((car) => carCardHtml(car, favSet.has(String(car.id))))
      .join('') || `
      <p class="text-sm text-gray-300 col-span-full">
        No cars match your filters.
      </p>`;
}

export function renderDetails(container, car) {
  const fav = isFavorite(car.id);
  container.innerHTML = `
    <article class="car-card max-w-4xl mx-auto">
      <div class="grid gap-6 md:grid-cols-2">
        <div class="rounded-2xl overflow-hidden bg-black/40">
          <img src="${car.image}" alt="${car.brand} ${car.model}"
               class="w-full h-full object-cover">
        </div>
        <div class="flex flex-col gap-2">
          <h1 class="text-2xl sm:text-3xl font-bold text-brand-light">
            ${car.brand} ${car.model} (${car.year})
          </h1>
          <p class="text-sm text-gray-300">${car.description}</p>
          <dl class="mt-3 grid grid-cols-2 gap-2 text-sm">
            <div>
              <dt class="text-gray-400">Price</dt>
              <dd class="font-semibold">$${car.price.toLocaleString()}</dd>
            </div>
            <div>
              <dt class="text-gray-400">Horsepower</dt>
              <dd class="font-semibold">${car.horsepower} HP</dd>
            </div>
            <div>
              <dt class="text-gray-400">Type</dt>
              <dd class="font-semibold capitalize">${car.type}</dd>
            </div>
            <div>
              <dt class="text-gray-400">Fuel</dt>
              <dd class="font-semibold">${car.fuel}</dd>
            </div>
            <div>
              <dt class="text-gray-400">Range</dt>
              <dd class="font-semibold">${car.range_km} km</dd>
            </div>
          </dl>
          <div class="mt-3">
            <h2 class="text-sm font-semibold text-gray-200 mb-1">Highlights</h2>
            <ul class="flex flex-wrap gap-2 text-xs">
              ${car.features
                .map(
                  (f) =>
                    `<li class="px-2 py-1 rounded-full bg-white/10 border border-white/20">${f}</li>`
                )
                .join('')}
            </ul>
          </div>
          <div class="mt-4 flex flex-wrap gap-3">
            <button
              class="button-primary"
              data-favorite-toggle
              data-id="${car.id}">
              ${fav ? 'Remove from favorites' : 'Add to favorites'}
            </button>
            <a href="cars.html" class="button-secondary">Back to all cars</a>
          </div>
        </div>
      </div>
    </article>
  `;
}

export function renderFavoritesGrid(container, cars, compareIds) {
  const compareSet = new Set(compareIds.map(String));

  container.innerHTML =
    cars
      .map(
        (car) => `
      <article class="car-card" data-car-id="${car.id}">
        <div class="flex gap-3">
          <div class="w-28 h-20 rounded-xl overflow-hidden bg-black/40 flex-shrink-0">
            <img src="${car.image}" alt="${car.brand} ${car.model}"
                 class="w-full h-full object-cover">
          </div>
          <div class="flex-1 flex flex-col justify-between">
            <div>
              <h3 class="text-base font-semibold text-brand-light">
                ${car.brand} ${car.model}
              </h3>
              <p class="text-xs text-gray-300">
                ${car.year} · ${car.type.toUpperCase()} · ${car.horsepower} HP
              </p>
              <p class="text-xs text-gray-400 mt-1">
                $${car.price.toLocaleString()}
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-2 mt-2">
              <a href="detail.html?id=${car.id}" class="text-xs underline text-gray-200">
                Details
              </a>
              <button
                class="text-xs text-red-300 hover:text-red-400"
                data-favorite-toggle
                data-id="${car.id}">
                Remove
              </button>
              <label class="inline-flex items-center gap-1 text-xs">
                <input
                  type="checkbox"
                  class="rounded border-white/20 bg-black/40 text-brand-dark focus:ring-brand"
                  data-compare-checkbox
                  data-id="${car.id}"
                  ${compareSet.has(String(car.id)) ? 'checked' : ''}>
                <span>Select for compare</span>
              </label>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join('') || `
      <p class="text-sm text-gray-300 col-span-full">
        You have no favorite cars yet. Go to <a href="cars.html" class="underline text-brand-light">All Cars</a> and add some.
      </p>`;
}

export function formatPrice(price) {
  return '$' + price.toLocaleString();
}

export function createComparisonCard(car) {
  return `
    <div class="bg-white/5 border border-white/10 rounded-xl p-4">
      <div class="aspect-square w-full rounded-lg overflow-hidden mb-3 bg-black/40">
        <img src="${car.image}" alt="${car.brand} ${car.model}" class="w-full h-full object-cover">
      </div>
      <h3 class="text-base sm:text-lg font-semibold text-brand-light mb-2 line-clamp-2">
        ${car.brand} ${car.model}
      </h3>
      <div class="space-y-2 text-xs sm:text-sm text-gray-300">
        <p><span class="font-semibold text-gray-200">Year:</span> ${car.year}</p>
        <p><span class="font-semibold text-gray-200">Price:</span> ${formatPrice(car.price)}</p>
        <p><span class="font-semibold text-gray-200">HP:</span> ${car.horsepower}</p>
        <p><span class="font-semibold text-gray-200">Type:</span> ${car.type.toUpperCase()}</p>
        <p><span class="font-semibold text-gray-200">Fuel:</span> ${car.fuel}</p>
      </div>
    </div>
  `;
}
