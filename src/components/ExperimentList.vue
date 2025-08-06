<template>
  <div class="bg-white p-6 rounded-xl shadow-md">
    <h3 class="text-xl font-semibold text-gray-800 mb-4">Select Experiments:</h3>

    <div class="flex flex-wrap gap-4">
      <div
        v-for="id in experimentIds"
        :key="id"
        class="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg"
      >
        <Checkbox
          :inputId="id"
          :value="id"
          v-model="selected"
          @change="emitSelection"
        />
        <label :for="id" class="text-gray-700">{{ id }}</label>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Checkbox from 'primevue/checkbox'
import { debounce } from 'lodash'

const props = defineProps({
  experimentIds: {
    type: Array,
    required: true,
  },
})


const emit = defineEmits(['selection-change'])
const selected = ref([])
const emitSelection = debounce(() => {
  emit('selection-change', selected.value)
}, 300) 
</script>
