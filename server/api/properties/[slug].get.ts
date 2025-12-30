import { mockProperties } from '../../utils/mockData';

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug');
  const property = mockProperties.find(p => p.slug === slug);

  if (!property) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Property not found',
    });
  }

  return property;
});
