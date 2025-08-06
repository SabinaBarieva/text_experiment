<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <!-- PrimeVue ProgressBar -->
    <ProgressBar v-if="isLoading" mode="indeterminate" style="height: 6px;" class="mb-4" />

    <div class="max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-md">
      <h1 class="text-2xl font-bold text-red-800 mb-6">MLOps Experiment Tracker</h1>

      <FileUpload @csv-loaded="onCSVLoaded" @loading="isLoading = $event" />

      <div v-if="experimentIds.length > 0" class="mt-6">
        <ExperimentList
          :experimentIds="experimentIds"
          @selection-change="onExperimentSelection"
        />
      </div>

      <div v-if="selectedExperiments.length > 0" class="mt-6">
        <p class="text-sm text-gray-600 mb-4">
          Selected experiments:
          <span class="font-semibold">{{ selectedExperiments.join(', ') }}</span>
        </p>

        <Suspense>
          <template #default>
            <ChartViewer
              :data="experiments"
              :selectedExperiments="selectedExperiments"
            />
          </template>
          <template #fallback>
            <div class="text-center py-10 text-blue-600 font-medium">
              Loading charts...
            </div>
          </template>
        </Suspense>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import FileUpload from './components/FileUpload.vue'
import ExperimentList from './components/ExperimentList.vue'
import ChartViewer from './components/Chart.vue'
import ProgressBar from 'primevue/progressbar'

const experiments = ref([])
const selectedExperiments = ref([])
const isLoading = ref(false)

function onCSVLoaded(data) {
  experiments.value = data
  selectedExperiments.value = []
}

const experimentIds = computed(() => {
  const ids = new Set()
  experiments.value.forEach(row => {
    if (row.experiment_id) ids.add(row.experiment_id)
  })
  return Array.from(ids)
})

function onExperimentSelection(selected) {
  selectedExperiments.value = selected
}
</script>
