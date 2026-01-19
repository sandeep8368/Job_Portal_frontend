<template>
  <el-card shadow="hover" class="job-card">

    <!-- Job Image -->
    <img
      v-if="job.profile_image"
      :src="job.profile_image"
      class="job-image"
    />
    <div v-else class="job-image placeholder">
      No Image
    </div>

    <!-- Job Content -->
    <h3 class="title">{{ job.title }}</h3>

    <div class="badges">
      <el-tag
        v-for="(s, index) in job.status"
        :key="index"
        type="info"
        size="small"
      >
        {{ s }}
      </el-tag>

      <el-tag
        v-for="(c, index) in job.category"
        :key="'c'+index"
        type="success"
        size="small"
      >
        {{ c }}
      </el-tag>
    </div>

    <p class="location">
      📍 {{ job.city }}, {{ job.state }}
    </p>

    <p class="desc">
      {{ shortDescription }}
    </p>

    <!-- Actions -->
    <div class="actions">
      <el-button size="small" @click="$emit('edit', job)">Edit</el-button>
      <el-button
        size="small"
        type="danger"
        @click="$emit('delete', job.id)"
      >
        Delete
      </el-button>
      <el-button
        size="small"
        @click="$emit('duplicate', job.id)"
      >
        Duplicate
      </el-button>
    </div>

  </el-card>
</template>

<script setup>
import { computed } from "vue"

const props = defineProps({
  job: {
    type: Object,
    required: true
  }
})

const shortDescription = computed(() => {
  if (!props.job.description) return ""
  return props.job.description.length > 60
    ? props.job.description.slice(0, 60) + "..."
    : props.job.description
})
</script>

<style scoped>
.job-card {
  margin-bottom: 16px;
}

.job-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 6px;
  margin-bottom: 10px;
}

.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  color: #999;
}

.title {
  margin: 6px 0;
}

.badges {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.location {
  font-size: 13px;
  color: #666;
}

.desc {
  font-size: 14px;
  margin: 6px 0;
}

.actions {
  display: flex;
  gap: 6px;
  margin-top: 10px;
}
</style>
