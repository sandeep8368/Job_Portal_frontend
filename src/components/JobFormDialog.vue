<template>
  <el-dialog
    :title="isEdit ? 'Edit Job' : 'Post Job'"
    v-model="visible"
    width="600px"
    @close="onClose"
  >
    <el-form label-position="top">

    <!-- Image Upload -->
<el-upload
  drag
  :auto-upload="false"
  :show-file-list="true"
  :limit="1"
  :on-change="onImageChange"
  :on-remove="onImageRemove"
  accept="image/*"
>
  <i class="el-icon-upload"></i>
  <div>Drag & drop job image or click</div>
  <div style="font-size:12px;color:#888;">
    Only one image allowed
  </div>
</el-upload>


      <!-- Job Title -->
      <el-form-item label="Job Title">
        <el-input v-model="form.title" placeholder="Enter job title" />
      </el-form-item>

      <!-- Status -->
      <el-form-item label="Status">
        <el-select
          v-model="form.status"
          multiple
          placeholder="Select status"
          style="width: 100%"
        >
          <el-option
            v-for="opt in statusOptions"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </el-form-item>

      <!-- Category -->
      <el-form-item label="Category">
        <el-select
          v-model="form.category"
          multiple
          placeholder="Select category"
          style="width: 100%"
        >
          <el-option
            v-for="opt in categoryOptions"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </el-form-item>

      <!-- Address -->
      <el-form-item label="Address">
        <el-input v-model="form.address" />
      </el-form-item>

      <el-form-item label="City">
        <el-input v-model="form.city" />
      </el-form-item>

      <el-form-item label="State">
        <el-input v-model="form.state" />
      </el-form-item>

      <!-- Dates -->
      <el-form-item label="Start Date">
        <el-date-picker
          v-model="form.start_date"
          type="date"
          value-format="YYYY-MM-DD"
          placeholder="Select start date"
        />
      </el-form-item>

      <el-form-item label="End Date">
        <el-date-picker
          v-model="form.end_date"
          type="date"
          value-format="YYYY-MM-DD"
          placeholder="Select end date"
        />
      </el-form-item>

      <!-- Description -->
      <el-form-item label="Description">
        <el-input
          type="textarea"
          rows="3"
          v-model="form.description"
        />
      </el-form-item>

    </el-form>

    <template #footer>
      <el-button @click="visible = false">Cancel</el-button>
      <el-button type="primary" @click="submit">
        {{ isEdit ? "Update" : "Create" }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, watch, computed } from "vue"
import { createJob, updateJob } from "@/api/jobs"

/* Props */
const props = defineProps({
  modelValue: Boolean,
  job: Object
})

const emit = defineEmits(["update:modelValue", "saved"])

const visible = ref(false)
const imageFile = ref(null)

const isEdit = computed(() => !!props.job)

/*  OPTIONS (MATCH BACKEND EXACTLY) */
const statusOptions = [
  { label: "Draft", value: "draft" },
  { label: "Requested", value: "requested" },
  { label: "Posted", value: "posted" },
  { label: "Filled", value: "filled" },
]

const categoryOptions = [
  { label: "Full-Time", value: "full-time" },
  { label: "Part-Time", value: "part-time" },
  { label: "Intern", value: "intern" },
]

/* Form state */
const form = ref({
  title: "",
  status: [],
  category: [],
  address: "",
  city: "",
  state: "",
  start_date: "",
  end_date: "",
  description: ""
})

/* Sync dialog open + edit */
watch(() => props.modelValue, (val) => {
  visible.value = val

  //  ALWAYS reset image when dialog opens
  if (val) {
    imageFile.value = null
  }

  if (val && props.job) {
    Object.assign(form.value, {
      title: props.job.title,
      status: [...props.job.status],
      category: [...props.job.category],
      address: props.job.address,
      city: props.job.city,
      state: props.job.state,
      start_date: props.job.start_date,
      end_date: props.job.end_date,
      description: props.job.description,
    })
  }
})


/* Image */
const onImageChange = (file) => {
  imageFile.value = file.raw
}

/* Submit */
const submit = async () => {
  const fd = new FormData()

  Object.entries(form.value).forEach(([key, value]) => {
    //  NEVER send empty or null
    if (value === "" || value === null) return
    if (Array.isArray(value) && value.length === 0) return

    // JSON fields
    if (Array.isArray(value)) {
      fd.append(key, JSON.stringify(value))
    } else {
      fd.append(key, value)
    }
  })

  //  ONLY send image if it's a real file
  if (imageFile.value instanceof File) {
    fd.append("profile_image", imageFile.value)
  }

  if (isEdit.value) {
    await updateJob(props.job.id, fd)
  } else {
    await createJob(fd)
  }

  emit("saved")
  visible.value = false
}


/* Close */
const onClose = () => {
  emit("update:modelValue", false)
}
</script>
