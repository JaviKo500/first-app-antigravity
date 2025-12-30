<script setup lang="ts">
import type { Property } from '~/types/property';

const route = useRoute();
const slug = route.params.slug as string;

const { data: property, error } = await useFetch<Property>(`/api/properties/${slug}`);

if (error.value || !property.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Property not found',
    fatal: true
  });
}

const currentImageIndex = ref(0);
const setCurrentImage = (index: number) => {
  currentImageIndex.value = index;
};

const formatPrice = (price: number, currency: string) => {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0,
  }).format(price);
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-20">
      <!-- Breadcrumbs -->
      <nav class="bg-white border-b border-gray-200">
         <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center text-sm text-gray-500">
            <NuxtLink to="/propiedades" class="hover:text-gray-900">Properties</NuxtLink>
            <span class="mx-2">/</span>
            <span class="text-gray-900 truncate max-w-xs">{{ property?.title }}</span>
         </div>
      </nav>

    <main v-if="property" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-8">
          
          <!-- Header (Mobile only) -->
          <div class="lg:hidden">
             <h1 class="text-2xl font-bold text-gray-900 mb-2">{{ property.title }}</h1>
             <p class="text-xl font-bold text-primary-600">
               {{ formatPrice(property.price, property.currency) }}
             </p>
          </div>

          <!-- Gallery -->
          <div class="bg-white rounded-xl overflow-hidden shadow-sm">
             <div class="aspect-video relative bg-gray-100">
               <img :src="property.imageUrls[currentImageIndex] || property.mainImageUrl" class="w-full h-full object-cover" />
               <div v-if="property.status !== 'disponible'" class="absolute top-4 left-4">
                  <span class="px-4 py-2 font-bold uppercase tracking-wider text-white rounded-lg bg-gray-900/80 backdrop-blur-sm">
                    {{ property.status }}
                  </span>
               </div>
             </div>
             <!-- Thumbnails -->
             <div class="grid grid-cols-4 sm:grid-cols-6 gap-2 p-2">
               <button 
                v-for="(img, idx) in property.imageUrls" 
                :key="idx"
                @click="setCurrentImage(idx)"
                class="aspect-square rounded-lg overflow-hidden border-2 transition-all"
                :class="currentImageIndex === idx ? 'border-primary-500 ring-2 ring-primary-200' : 'border-transparent opacity-70 hover:opacity-100'"
               >
                 <img :src="img" class="w-full h-full object-cover" />
               </button>
             </div>
          </div>

          <!-- Description -->
          <div class="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Description</h2>
            <p class="text-gray-600 leading-relaxed whitespace-pre-line">{{ property.description }}</p>
          </div>

          <!-- Features -->
           <div class="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 class="text-xl font-bold text-gray-900 mb-6">Property Details</h2>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-4">
              
              <div class="flex flex-col">
                <span class="text-xs uppercase tracking-wider text-gray-500 font-semibold">City</span>
                <span class="text-gray-900 font-medium">{{ property.city }}</span>
              </div>
              <div class="flex flex-col">
                <span class="text-xs uppercase tracking-wider text-gray-500 font-semibold">Zone</span>
                <span class="text-gray-900 font-medium">{{ property.zone }}</span>
              </div>
              <div class="flex flex-col">
                <span class="text-xs uppercase tracking-wider text-gray-500 font-semibold">Year Built</span>
                <span class="text-gray-900 font-medium">{{ property.yearBuilt || 'N/A' }}</span>
              </div>
              
              <div class="flex flex-col">
                <span class="text-xs uppercase tracking-wider text-gray-500 font-semibold">Bedrooms</span>
                <span class="text-gray-900 font-medium">{{ property.bedrooms }}</span>
              </div>
              <div class="flex flex-col">
                <span class="text-xs uppercase tracking-wider text-gray-500 font-semibold">Bathrooms</span>
                <span class="text-gray-900 font-medium">{{ property.bathrooms }}</span>
              </div>
              <div class="flex flex-col">
                <span class="text-xs uppercase tracking-wider text-gray-500 font-semibold">Parking</span>
                <span class="text-gray-900 font-medium">{{ property.parkingSpaces || 0 }}</span>
              </div>

               <div class="flex flex-col">
                <span class="text-xs uppercase tracking-wider text-gray-500 font-semibold">Built Area</span>
                <span class="text-gray-900 font-medium">{{ property.builtAreaM2 }} m²</span>
              </div>
               <div class="flex flex-col">
                <span class="text-xs uppercase tracking-wider text-gray-500 font-semibold">Land Area</span>
                <span class="text-gray-900 font-medium">{{ property.landAreaM2 ? `${property.landAreaM2} m²` : 'N/A' }}</span>
              </div>
            </div>
          </div>

          <!-- Location (Placeholder for Map) -->
           <div class="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Location</h2>
             <p class="text-gray-600 mb-4">{{ property.address }}, {{ property.city }}</p>
            <div class="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
              <span class="text-gray-500 font-medium">Map Placeholder (Integrate Maps API here)</span>
            </div>
          </div>

        </div>

        <!-- Sidebar -->
        <div class="lg:col-span-1">
           <div class="sticky top-24 space-y-6">
             <!-- Summary Card (Desktop) -->
             <div class="hidden lg:block bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <h1 class="text-2xl font-bold text-gray-900 mb-2 leading-tight">{{ property.title }}</h1>
               <div class="text-3xl font-bold text-primary-600 mb-6">
                 {{ formatPrice(property.price, property.currency) }}
               </div>
               <div class="flex items-center gap-4 text-sm text-gray-500 border-t border-gray-100 pt-4">
                 <div v-if="property.bedrooms">{{ property.bedrooms }} Beds</div>
                 <div v-if="property.bathrooms">{{ property.bathrooms }} Baths</div>
                 <div v-if="property.builtAreaM2">{{ property.builtAreaM2 }} m²</div>
               </div>
             </div>

             <!-- Contact Form -->
             <LeadForm :property-id="property.id" :property-title="property.title" />
           </div>
        </div>

      </div>
    </main>
  </div>
</template>
