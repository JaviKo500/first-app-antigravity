<script setup lang="ts">
import type { Property } from '~/types/property';

const route = useRoute();
const router = useRouter();

// Filters state
const filters = ref({
  city: route.query.city?.toString() || '',
  zone: route.query.zone?.toString() || '',
  minPrice: route.query.minPrice?.toString() || '',
  maxPrice: route.query.maxPrice?.toString() || '',
  bedrooms: route.query.bedrooms?.toString() || '',
  status: route.query.status?.toString() || '',
  orderBy: route.query.orderBy?.toString() || 'newest',
});

// Fetch properties
const { data: properties, status, refresh } = await useFetch<Property[]>('/api/properties', {
  query: filters,
  watch: [filters] // Auto-refresh when filters change
});

// Update URL params
watch(filters, (newFilters) => {
  router.push({
    path: '/propiedades',
    query: { ...newFilters }
  });
}, { deep: true });

// Dummy options for select (in real app, fetched from API)
const cities = ['Ottawa'];
const zones = ['Downtown', 'Kanata', 'Barrhaven', 'Westboro', 'Sandy Hill'];
const sortOptions = [
  { label: 'Newest Listed', value: 'newest' },
  { label: 'Price: Low to High', value: 'priceAsc' },
  { label: 'Price: High to Low', value: 'priceDesc' },
];
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-20">
    <!-- Header -->
    <header class="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight">
          <span class="text-primary-600">Prime</span>Estates
        </h1>
        <NuxtLink to="/propiedades" class="text-sm font-medium text-gray-500 hover:text-gray-900">
          All Properties
        </NuxtLink>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      <!-- Page Title -->
      <div class="mb-8">
        <h2 class="text-3xl font-bold text-gray-900">Properties for Sales</h2>
        <p class="mt-2 text-gray-600">Explore our curated list of premium properties in Ottawa.</p>
      </div>

      <!-- Filters -->
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <!-- City -->
           <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">City</label>
            <select v-model="filters.city" class="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
              <option value="">All Cities</option>
              <option v-for="city in cities" :key="city" :value="city">{{ city }}</option>
            </select>
          </div>
          
           <!-- Zone -->
           <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Zone</label>
            <select v-model="filters.zone" class="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
              <option value="">All Zones</option>
              <option v-for="zone in zones" :key="zone" :value="zone">{{ zone }}</option>
            </select>
          </div>

           <!-- Price Range -->
           <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Min Price</label>
                <input v-model="filters.minPrice" type="number" placeholder="Min" class="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
                <input v-model="filters.maxPrice" type="number" placeholder="Max" class="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
              </div>
          </div>

          <!-- Sort -->
           <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
             <select v-model="filters.orderBy" class="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
              <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="status === 'pending'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
         <div v-for="i in 6" :key="i" class="animate-pulse">
           <div class="bg-gray-200 h-64 rounded-xl mb-4"></div>
           <div class="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
           <div class="h-4 bg-gray-200 rounded w-1/2"></div>
         </div>
      </div>

      <!-- Create Grid -->
      <div v-else-if="properties && properties.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <PropertyCard 
          v-for="property in properties" 
          :key="property.id" 
          :property="property" 
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-20">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
          <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-900">No properties found</h3>
        <p class="mt-1 text-gray-500">Try adjusting your filters to find what you're looking for.</p>
        <button @click="filters = { city: '', zone: '', minPrice: '', maxPrice: '', bedrooms: '', status: '', orderBy: 'newest' }" class="mt-4 text-primary-600 hover:text-primary-700 font-medium">
          Clear all filters
        </button>
      </div>

    </main>
  </div>
</template>
