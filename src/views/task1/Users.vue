<template>
  <div class="card">
    <h1>Пользователи</h1>
    <p style="color: red" v-if="error">{{ error.message }}</p>
    <Suspense v-else>
      <template #default>
        <UserList />
      </template>
      <template #fallback>
        <p>Загрузка...</p>
      </template>
      
    </Suspense>
   
  </div>
</template>
<script lang="ts" setup>
import UserList from '@/components/task1/UserList.vue'
import {ref, onErrorCaptured} from 'vue'

const error = ref<Error | null>(null)
onErrorCaptured((err) => {
  error.value = err
  return false
})
</script>