<script setup lang="ts">
const props = defineProps<{
  propertyId: string;
  propertyTitle: string;
}>();

const form = ref({
  name: '',
  email: '',
  phone: '',
  message: `I'm interested in ${props.propertyTitle}. Please contact me.`
});

const status = ref<'idle' | 'submitting' | 'success' | 'error'>('idle');

const submitForm = async () => {
  status.value = 'submitting';
  try {
    await $fetch('/api/leads', {
      method: 'POST',
      body: {
        propertyId: props.propertyId,
        ...form.value
      }
    });
    status.value = 'success';
    form.value = { name: '', email: '', phone: '', message: '' };
  } catch (error) {
    console.error(error);
    status.value = 'error';
  }
};
</script>

<template>
  <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    <h3 class="text-xl font-bold text-gray-900 mb-4">Interested in this property?</h3>
    
    <div v-if="status === 'success'" class="bg-green-50 text-green-700 p-4 rounded-lg mb-6">
      <p class="font-medium">Message sent successfully!</p>
      <p class="text-sm mt-1">An agent will contact you shortly.</p>
      <button @click="status = 'idle'" class="mt-3 text-sm font-bold hover:underline">Send another message</button>
    </div>

    <form v-else @submit.prevent="submitForm" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
        <input v-model="form.name" type="text" required class="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm p-2 border" />
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input v-model="form.email" type="email" required class="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm p-2 border" />
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
        <input v-model="form.phone" type="tel" class="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm p-2 border" />
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
        <textarea v-model="form.message" rows="4" required class="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm p-2 border"></textarea>
      </div>
      
      <div v-if="status === 'error'" class="text-red-600 text-sm">
        Something went wrong. Please try again.
      </div>
      
      <button 
        type="submit" 
        :disabled="status === 'submitting'"
        class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <span v-if="status === 'submitting'">Sending...</span>
        <span v-else>Send Message</span>
      </button>
    </form>
  </div>
</template>
