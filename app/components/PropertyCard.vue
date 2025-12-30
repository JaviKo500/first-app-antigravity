<script setup lang="ts">
import type { Property } from '~/types/property';

defineProps<{
  property: Property;
}>();

const formatPrice = (price: number, currency: string) => {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0,
  }).format(price);
};
</script>

<template>
  <NuxtLink :to="`/propiedades/${property.slug}`" class="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
    <div class="relative aspect-[4/3] overflow-hidden">
      <img
        :src="property.mainImageUrl"
        :alt="property.title"
        class="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
      />
      <div v-if="property.status !== 'disponible'" class="absolute top-3 left-3">
        <span class="px-3 py-1 text-xs font-bold uppercase tracking-wider text-white rounded-full bg-gray-900/80 backdrop-blur-sm">
          {{ property.status }}
        </span>
      </div>
    </div>
    
    <div class="p-5">
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-bold text-lg text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">
          {{ property.title }}
        </h3>
      </div>
      
      <p class="text-xl font-bold text-primary-600 mb-3">
        {{ formatPrice(property.price, property.currency) }}
      </p>
      
      <div class="flex items-center text-gray-500 text-sm mb-4">
        <span class="truncate">{{ property.city }}, {{ property.zone }}</span>
      </div>
      
      <div class="flex items-center gap-4 py-3 border-t border-gray-100 text-sm text-gray-600">
        <div class="flex items-center gap-1.5" v-if="property.bedrooms">
          <!-- Bed Icon -->
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 7v11m3 -7n5 0a2 2 0 0 1 2 2v1.835a2 2 0 0 1 .165 .165h6.67a2 2 0 0 1 .165 -.165v-1.835a2 2 0 0 1 2 -2l3 0m-6 -8h-6a2 2 0 0 0 -2 2v8" /><path d="M7 10m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /></svg>
          <span>{{ property.bedrooms }} Beds</span>
        </div>
        <div class="flex items-center gap-1.5" v-if="property.bathrooms">
           <!-- Bath Icon -->
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4v-3a1 1 0 0 1 1 -1z" /><path d="M6 12v-7a2 2 0 0 1 2 -2h3v2.25" /><path d="M4 21l1 -1.5" /><path d="M20 21l-1 -1.5" /></svg>
          <span>{{ property.bathrooms }} Baths</span>
        </div>
         <div class="flex items-center gap-1.5" v-if="property.builtAreaM2">
           <!-- Area Icon -->
           <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M19 12h2l-9 -9l-9 9h2v7a2 2 0 0 0 2 2h5.5" /><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2" /><path d="M16 19h6" /><path d="M19 16v6" /></svg>
          <span>{{ property.builtAreaM2 }} m²</span>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>
