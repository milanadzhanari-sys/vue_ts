<template>
  <button @click="goBack">Назад</button>

  <div v-if="loading">Загрузка</div>
  <div v-else-if="currentDua" class="card">
    <h2>{{ currentDua.title }}</h2>
    <span>{{ currentDua.category }}</span>
    <button>{{ currentDua.isFavorite? 'Важная' : 'Не важная' }}</button>
  </div>
  <div v-else>Дуа не найдены</div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import { useFetch } from '@/composables/useFetch';
import { computed, onMounted } from 'vue';
import type { Dua } from '@/types';

const route = useRoute()
const router = useRouter()

function goBack(): void{
  router.push('/')
}

onMounted(() => {
  fetchDua()
})

const {items: duas, loading, fetchDua} = useFetch<Dua>(
  'https://vue-with-http-e9043-default-rtdb.firebaseio.com/duas'
)

const duaId = computed<string>(() => {
  const rawId = route.params.id
  const id = Array.isArray(rawId) ? rawId[0] : rawId
  return id ?? ''
})

const currentDua = computed<Dua | undefined>(() => {
  return duas.value.find(d => d.id === duaId.value)
})
</script>

