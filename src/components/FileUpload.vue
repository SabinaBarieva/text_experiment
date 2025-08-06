<template>
  <div class="bg-gray-100 p-6 rounded-2xl shadow-md">
    <h3 class="text-xl font-semibold text-gray-800 mb-4">Upload CSV File</h3>

    <FileUpload
      mode="basic"
      accept=".csv"
      :auto="true"
      customUpload
      chooseLabel="📁 Choose CSV File"
      @select="handleFileSelect"
      class="w-full"
    />
  </div>
</template>

<script setup>
import FileUpload from 'primevue/fileupload'
import Papa from 'papaparse'

const emit = defineEmits(['csv-loaded', 'loading'])

function handleFileSelect(event) {
  const file = event.files[0]
  if (!file) return

  emit('loading', true) 

  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      emit('csv-loaded', results.data)
      emit('loading', false) 
    },
    error: () => {
      emit('loading', false)
    }
  })
}
</script>
