<template>
  <v-app>
    <v-main>
      <!-- Centered container -->
      <div class="d-flex align-center justify-center" style="min-height: 100vh; background: #d1d5db; box-shadow: inset 0 0 0 1000px rgba(0,0,0,0.05);">
        <div class="w-100" style="max-width: 420px;">
          <slot />
        </div>
      </div>
    </v-main>
    <v-footer class="text-caption text-medium-emphasis px-6">© {{ year }} VEC Skills 2568</v-footer>
  </v-app>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>
