const CARS_URL = '../data/cars.json';

export async function fetchCars() {
  const res = await fetch(CARS_URL);
  if (!res.ok) {
    throw new Error('Failed to load cars');
  }
  const data = await res.json();
  return data.cars ?? data;
}

export async function getCarById(id) {
  const cars = await fetchCars();
  return cars.find((car) => car.id === String(id));
}
