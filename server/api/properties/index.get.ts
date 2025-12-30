import { mockProperties } from '../../utils/mockData';

export default defineEventHandler((event) => {
  const query = getQuery(event);
  let filteredProperties = [...mockProperties];

  // Filtering Logic
  if (query.city) {
    filteredProperties = filteredProperties.filter(p => p.city.toLowerCase() === String(query.city).toLowerCase());
  }

  if (query.zone) {
    filteredProperties = filteredProperties.filter(p => p.zone.toLowerCase() === String(query.zone).toLowerCase());
  }

  if (query.minPrice) {
    filteredProperties = filteredProperties.filter(p => p.price >= Number(query.minPrice));
  }

  if (query.maxPrice) {
    filteredProperties = filteredProperties.filter(p => p.price <= Number(query.maxPrice));
  }

  if (query.bedrooms) {
    filteredProperties = filteredProperties.filter(p => p.bedrooms && p.bedrooms >= Number(query.bedrooms));
  }

  if (query.status) {
    filteredProperties = filteredProperties.filter(p => p.status === String(query.status));
  }

  // Ordering
  if (query.orderBy) {
    if (query.orderBy === 'priceAsc') {
      filteredProperties.sort((a, b) => a.price - b.price);
    } else if (query.orderBy === 'priceDesc') {
      filteredProperties.sort((a, b) => b.price - a.price);
    } else if (query.orderBy === 'newest') {
      filteredProperties.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }

  return filteredProperties;
});
