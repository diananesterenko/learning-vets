<template>
    <ul class="list">
        <li 
            class="list-item"
            v-for="user in users"
            :key="user.id"
        >
            {{ user.name }} 
        </li>
    </ul>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUsers } from '@/use/users'

const { users } = await useUsers()
console.log(users)


</script>

<style scoped>

</style>