<template>
  <div style="padding: 24px">

    <!-- Header -->
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <h2>Job Dashboard</h2>

      <div style="display:flex; gap:10px;">
        <el-button @click="showAnalytics = true">
          Analytics
        </el-button>
        <el-button type="primary" @click="openCreate">
          Post Job
        </el-button>
      </div>
    </div>

    <!-- Search & Filter -->
    <div style="margin: 16px 0; display:flex; gap:12px;">
      <el-input
        placeholder="Search job title..."
        v-model="search"
        style="max-width:300px"
        clearable
      />
      <el-select
        v-model="statusFilter"
        placeholder="All Status"
        clearable
        style="width:180px"
      >
        <el-option label="Draft" value="draft" />
        <el-option label="Requested" value="requested" />
        <el-option label="Posted" value="posted" />
        <el-option label="Filled" value="filled" />
      </el-select>
    </div>

    <!-- Loading -->
    <el-skeleton v-if="loading" rows="4" animated />

    <!-- Empty State -->
    <el-empty
      v-else-if="filteredJobs.length === 0"
      description="No jobs found"
    />

    <!-- Jobs Grid -->
    <el-row :gutter="16" v-else>
      <el-col
        :span="6"
        v-for="job in filteredJobs"
        :key="job.id"
      >
        <JobCard
          :job="job"
          @edit="editJob"
          @delete="deleteJob"
          @duplicate="duplicateJob"
        />
      </el-col>
    </el-row>

    <!-- Create / Edit Dialog -->
    <JobFormDialog
      v-model="showForm"
      :job="selectedJob"
      @saved="fetchJobs"
    />

    <!-- Analytics Dialog -->
    <AnalyticsDialog
      v-model="showAnalytics"
      :jobs="jobs"
    />

  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue"
import {
  getJobs,
  deleteJob as deleteJobAPI,
  duplicateJob as duplicateJobAPI
} from "@/api/jobs"

import { ElMessageBox, ElMessage } from "element-plus"

import JobCard from "@/components/JobCard.vue"
import JobFormDialog from "@/components/JobFormDialog.vue"
import AnalyticsDialog from "@/components/AnalyticsDialog.vue"

const jobs = ref([])
const loading = ref(false)
const search = ref("")
const statusFilter = ref("")

const showForm = ref(false)
const selectedJob = ref(null)
const showAnalytics = ref(false)

/* Fetch jobs */
const fetchJobs = async () => {
  loading.value = true
  try {
    const res = await getJobs()
    jobs.value = res.data
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

/* Search + filter */
const filteredJobs = computed(() => {
  return jobs.value.filter(job => {
    const matchTitle = job.title
      .toLowerCase()
      .includes(search.value.toLowerCase())

    const matchStatus = statusFilter.value
      ? job.status?.includes(statusFilter.value)
      : true

    return matchTitle && matchStatus
  })
})

/* Actions */
const openCreate = () => {
  selectedJob.value = null
  showForm.value = true
}

const editJob = (job) => {
  selectedJob.value = job
  showForm.value = true
}

/* Delete job */
const deleteJob = async (id) => {
  try {
    await ElMessageBox.confirm(
      "Are you sure you want to delete this job?",
      "Confirm",
      { type: "warning" }
    )

    await deleteJobAPI(id)
    ElMessage.success("Job deleted")
    fetchJobs()
  } catch (err) {
    if (err !== "cancel") {
      ElMessage.error("Delete failed")
    }
  }
}

/* Duplicate job */
const duplicateJob = async (id) => {
  try {
    await duplicateJobAPI(id)
    ElMessage.success("Job duplicated")
    fetchJobs()
  } catch (err) {
    ElMessage.error("Duplicate failed")
  }
}

onMounted(fetchJobs)
</script>
