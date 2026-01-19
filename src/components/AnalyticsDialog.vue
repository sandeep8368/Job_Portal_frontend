<template>
  <el-dialog
    title="Job Analytics"
    v-model="visible"
    width="700px"
  >
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px">

      <div>
        <h4>Status Distribution</h4>
        <Pie :data="statusChart" />
      </div>

      <div>
        <h4>Jobs by City</h4>
        <Pie :data="cityChart" />
      </div>

      <div>
        <h4>Jobs by State</h4>
        <Pie :data="stateChart" />
      </div>

    </div>
  </el-dialog>
</template>

<script setup>
import { computed, ref, watch } from "vue"
import { Pie } from "vue-chartjs"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js"

ChartJS.register(ArcElement, Tooltip, Legend)

const props = defineProps({
  modelValue: Boolean,
  jobs: Array
})

const emit = defineEmits(["update:modelValue"])
const visible = ref(false)

watch(() => props.modelValue, v => visible.value = v)
watch(visible, v => emit("update:modelValue", v))

const countBy = (key) => {
  const map = {}
  props.jobs.forEach(job => {
    if (Array.isArray(job[key])) {
      job[key].forEach(v => map[v] = (map[v] || 0) + 1)
    } else {
      map[job[key]] = (map[job[key]] || 0) + 1
    }
  })
  return map
}

const chartData = (data) => ({
  labels: Object.keys(data),
  datasets: [{
    data: Object.values(data)
  }]
})

const statusChart = computed(() =>
  chartData(countBy("status"))
)

const cityChart = computed(() =>
  chartData(countBy("city"))
)

const stateChart = computed(() =>
  chartData(countBy("state"))
)
</script>
