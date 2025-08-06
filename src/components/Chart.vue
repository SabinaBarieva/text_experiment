<script setup>
import { ref, computed, watch } from 'vue'
import Chart from 'primevue/chart'
import ProgressBar from 'primevue/progressbar'

const props = defineProps({
  data: Array,
  selectedExperiments: Array,
})

const loading = ref(true)

watch(
  () => [props.data, props.selectedExperiments],
  () => {
    loading.value = true
    setTimeout(() => {
      loading.value = false
    }, 300) // можно увеличить, если графики тяжёлые
  },
  { immediate: true, deep: true }
)

const uniqueMetrics = computed(() => {
  const metrics = new Set()
  props.data.forEach(row => {
    if (props.selectedExperiments.includes(row.experiment_id)) {
      metrics.add(row.metric_name)
    }
  })
  return Array.from(metrics)
})

const chartDataByMetric = computed(() => {
  const result = {}
  uniqueMetrics.value.forEach(metric => {
    const labels = Array.from(
      new Set(
        props.data
          .filter(row => row.metric_name === metric)
          .map(row => Number(row.step))
      )
    ).sort((a, b) => a - b)

    const datasets = props.selectedExperiments.map(expId => {
      const filtered = props.data
        .filter(row => row.experiment_id === expId && row.metric_name === metric)
        .sort((a, b) => Number(a.step) - Number(b.step))

      const dataMap = new Map(filtered.map(r => [Number(r.step), Number(r.value)]))

      return {
        label: expId,
        data: labels.map(step => dataMap.get(step) ?? null),
        borderColor: getRandomColor(),
        tension: 0.3,
        fill: false,
        pointRadius: 0,
        pointHoverRadius: 3,
      }
    })

    result[metric] = { labels, datasets }
  })
  return result
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        color: '#374151',
        font: { size: 12 },
      },
    },
  },
  scales: {
    x: {
      title: { display: true, text: 'Step', color: '#6b7280' },
    },
    y: {
      title: { display: true, text: 'Value', color: '#6b7280' },
    },
  },
}

function getRandomColor() {
  const r = Math.floor(Math.random() * 180)
  const g = Math.floor(Math.random() * 180)
  const b = Math.floor(Math.random() * 180)
  return `rgb(${r}, ${g}, ${b})`
}
</script>

<template>
  <div class="bg-white p-6 rounded-2xl shadow-md">
    <h3 class="text-2xl font-semibold text-gray-800 mb-6">Metric Charts</h3>

    <ProgressBar
      v-if="loading"
      mode="indeterminate"
      style="height: 6px"
      class="mb-4"
    />

    <div v-if="!loading">
      <div
        v-for="metric in uniqueMetrics"
        :key="metric"
        class="mb-10"
      >
        <h4 class="text-lg font-medium text-gray-700 mb-3">{{ metric }}</h4>

        <div class="bg-gray-50 border rounded-lg p-4">
          <Chart
            type="line"
            :data="chartDataByMetric[metric]"
            :options="chartOptions"
            class="w-full"
            style="min-height: 300px"
          />
        </div>
      </div>
    </div>
  </div>
</template>
