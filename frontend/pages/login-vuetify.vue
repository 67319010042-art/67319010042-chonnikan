<!-- pages/auth/login.vue (ตัวอย่างชื่อไฟล์) -->
<script setup>
definePageMeta({ layout: 'auth-vuetify' })

import { ref } from 'vue'

const email = ref('')
const password = ref('')
const showPw = ref(false)
const loading = ref(false)
const errorMsg = ref('')

// กฎตรวจสอบแบบ JS ธรรมดา
const emailRules = [
  (v) => !!v || 'กรอกอีเมล',
  (v) => /.+@.+\..+/.test(v) || 'รูปแบบไม่ถูกต้อง'
]
const pwRules = [
  (v) => !!v || 'กรอกรหัสผ่าน',
  (v) => String(v).length >= 6 || 'อย่างน้อย 6 ตัว'
]

async function onSubmit () {
  errorMsg.value = ''
  loading.value = true
  try {
    const { $api } = useNuxtApp()
    await $api('/auth/login', {
      method: 'POST',
      body: { email: email.value, password: password.value }
    })
    return navigateTo('/dashboard')
  } catch (e) {
    errorMsg.value = e?.data?.message || 'เข้าสู่ระบบไม่สำเร็จ'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-card elevation="1" class="login-card" style="border: 2px solid rgba(34, 197, 94, 0.3);">
    <v-card-title class="text-h6 login-title" style="background: linear-gradient(90deg, #22c55e, #eab308, #ef4444); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">เข้าสู่ระบบ</v-card-title>
    <v-card-text>
      <v-form @submit.prevent="onSubmit">
        <div class="d-flex flex-column ga-3">
          <v-text-field
            v-model="email"
            label="Email"
            type="email"
            variant="outlined"
            density="comfortable"
            :rules="emailRules"
            autocomplete="username"
            color="#22c55e"
            prepend-inner-icon="mdi-email-outline"
          />
          <v-text-field
            v-model="password"
            :type="showPw ? 'text' : 'password'"
            label="Password"
            variant="outlined"
            density="comfortable"
            :rules="pwRules"
            autocomplete="current-password"
            :append-inner-icon="showPw ? 'mdi-eye-off' : 'mdi-eye'"
            @click:append-inner="showPw = !showPw"
            color="#eab308"
            prepend-inner-icon="mdi-lock-outline"
          />

          <div class="d-flex align-center justify-space-between">
            <v-checkbox label="Remember me" density="comfortable" hide-details color="#22c55e" />
            <NuxtLink to="/forgot" class="text-caption" style="color: #22c55e; text-decoration: none;">Forgot password?</NuxtLink>
          </div>

          <v-alert v-if="errorMsg" type="error" variant="tonal" density="comfortable">
            {{ errorMsg }}
          </v-alert>

          <v-btn :loading="loading" block class="btn-gradient" type="submit">Sign in</v-btn>
        </div>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.login-card {
  background: linear-gradient(to bottom, rgba(34, 197, 94, 0.05), rgba(235, 179, 8, 0.05)) !important;
}

.login-title {
  font-weight: bold;
}

.btn-gradient {
  background: linear-gradient(135deg, #22c55e, #eab308, #ef4444) !important;
  color: white !important;
  font-weight: 600;
}

.btn-gradient:hover {
  filter: brightness(1.1);
  box-shadow: 0 0 20px rgba(34, 197, 94, 0.5) !important;
}
</style>
