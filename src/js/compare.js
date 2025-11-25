export function renderCompareTable(cars, container) {
  if (!cars.length) {
    container.innerHTML = `
      <p class="text-sm text-gray-300">
        No cars selected for comparison yet. Go to
        <a href="favorites.html" class="underline text-brand-light">Favorites</a>
        and choose some.
      </p>`;
    return;
  }

  const headerCols = cars
    .map(
      (c) => `
    <th class="px-3 py-2 text-left text-sm font-semibold text-brand-light">
      ${c.brand} ${c.model}
    </th>`
    )
    .join('');

  const row = (label, values) => `
    <tr>
      <th class="px-3 py-2 text-xs sm:text-sm text-gray-300 text-left">${label}</th>
      ${values
        .map(
          (v) =>
            `<td class="px-3 py-2 text-xs sm:text-sm text-gray-100 align-top">${v}</td>`
        )
        .join('')}
    </tr>
  `;

  container.innerHTML = `
    <section class="space-y-4">
      <div class="overflow-x-auto">
        <table class="min-w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr>
              <th class="px-3 py-2 text-sm font-semibold text-gray-300">Feature</th>
              ${headerCols}
            </tr>
          </thead>
          <tbody class="divide-y divide-white/10">
            ${row(
              'Brand / Model',
              cars.map((c) => `${c.brand} ${c.model}`)
            )}
            ${row(
              'Year',
              cars.map((c) => c.year)
            )}
            ${row(
              'Price',
              cars.map((c) => `$${c.price.toLocaleString()}`)
            )}
            ${row(
              'Horsepower',
              cars.map((c) => `${c.horsepower} HP`)
            )}
            ${row(
              'Type',
              cars.map((c) => c.type.toUpperCase())
            )}
            ${row(
              'Fuel',
              cars.map((c) => c.fuel)
            )}
            ${row(
              'Range',
              cars.map((c) => `${c.range_km} km`)
            )}
            ${row(
              'Highlights',
              cars.map((c) => c.features.join(', '))
            )}
          </tbody>
        </table>
      </div>
    </section>
  `;
}
