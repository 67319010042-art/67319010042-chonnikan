<!-- pages/auth/login.vue -->
<script setup>
definePageMeta({ layout: 'auth-daisy' })

import { ref } from 'vue'

const email = ref('')
const password = ref('')
const showPw = ref(false)
const rememberMe = ref(false)
const loading = ref(false)
const errorMsg = ref('')

async function onSubmit () {
  errorMsg.value = ''
  loading.value = true
  try {
    const { $api } = useNuxtApp()
    await $api('/auth/login', {
      method: 'POST',
      body: {
        email: email.value,
        password: password.value,
        remember: rememberMe.value
      }
    })
    navigateTo('/dashboard')
  } catch (e) {
    errorMsg.value = e?.data?.message || 'เข้าสู่ระบบไม่สำเร็จ'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="card bg-base-100 shadow login-card">
    <div class="card-body">
      <h2 class="card-title login-title">เข้าสู่ระบบ</h2>

      <form class="form-control gap-3" @submit.prevent="onSubmit">
        <!-- Email -->
        <label class="form-control w-full">
          <div class="label"><span class="label-text">Email</span></div>
          <input
            v-model="email"
            type="email"
            autocomplete="username"
            placeholder="you@example.com"
            class="input input-bordered w-full input-primary"
            required
          />
        </label>

        <!-- Password + Show/Hide -->
        <label class="form-control w-full">
          <div class="label"><span class="label-text">Password</span></div>
          <div class="join w-full">
            <input
              v-model="password"
              :type="showPw ? 'text' : 'password'"
              autocomplete="current-password"
              class="input input-bordered join-item w-full input-warning"
              required
            />
            <button
              type="button"
              class="btn join-item btn-warning"
              @click="showPw = !showPw"
              :aria-pressed="showPw"
            >
              {{ showPw ? 'Hide' : 'Show' }}
            </button>
          </div>
        </label>

        <!-- Remember me + Forgot -->
        <div class="flex items-center justify-between">
          <label class="label cursor-pointer gap-2">
            <input v-model="rememberMe" type="checkbox" class="checkbox checkbox-sm checkbox-success" />
            <span class="label-text">Remember me</span>
          </label>
          <NuxtLink to="/forgot" class="link link-success text-sm">Forgot password?</NuxtLink>
        </div>

        <!-- Error -->
        <div v-if="errorMsg" class="alert alert-error">
          <span>{{ errorMsg }}</span>
        </div>

        <!-- Submit -->
        <button :disabled="loading" class="btn btn-success btn-gradient mt-1" type="submit">
          <span v-if="!loading">Sign in</span>
          <span v-else class="loading loading-spinner" aria-label="Loading"></span>
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
:root {
  --color-primary-green: #22c55e;
  --color-primary-yellow: #eab308;
  --color-primary-red: #ef4444;
}

.login-card {
  background: linear-gradient(to bottom, rgba(34, 197, 94, 0.05), rgba(235, 179, 8, 0.05)) !important;
  border: 2px solid rgba(34, 197, 94, 0.3);
}

.login-title {
  background: linear-gradient(90deg, #22c55e, #eab308, #ef4444);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: bold;
}

.input-primary {
  --input-color: #22c55e;
  border-color: rgba(34, 197, 94, 0.5);
  caret-color: #22c55e;
}

.input-primary:focus {
  border-color: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
}

.input-warning {
  border-color: rgba(235, 179, 8, 0.5);
  caret-color: #eab308;
}

.input-warning:focus {
  border-color: #eab308;
  box-shadow: 0 0 0 3px rgba(235, 179, 8, 0.2);
}

.checkbox-success:checked {
  background-color: #22c55e;
  border-color: #22c55e;
}

.btn-gradient {
  background: linear-gradient(135deg, #22c55e, #eab308, #ef4444) !important;
  border: none;
  color: white;
  font-weight: 600;
}

.btn-gradient:hover {
  filter: brightness(1.1);
  box-shadow: 0 0 20px rgba(34, 197, 94, 0.5);
}

.link-success {
  color: #22c55e;
}

.link-success:hover {
  color: #16a34a;
}
</style>
