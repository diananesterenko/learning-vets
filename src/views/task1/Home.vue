<template>
  <div class="card">
    <h1>Как Vue работает с TypeScript?</h1>



    <button class="btn" @click="goToUsers">Открыть пользователей</button>
  </div>
</template>
<script lang="ts" setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goToUsers(): void {
  router.push('/users')
}

</script>
