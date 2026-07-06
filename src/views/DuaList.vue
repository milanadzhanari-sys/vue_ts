<template>
<input type="text" placeholder="Введите название дуа" v-model="form.name">
<select v-model="form.category">
    <option value="другое">Другое</option>
    <option value="утренние">Утренние</option>
    <option value="вечерние">Вечерние</option>
</select>
<button @click="createDua">Добавить</button>

<input type="text" placeholder="Найти дуа по названию" v-model="search">
<p v-if="search && filteredDuas.length === 0">Дуа с {{ search }} не было найдено</p>
<p v-if="loading">Загрузка</p>

<template v-else>
<div class="card" v-for="dua in filteredDuas" :key="dua.id" @click="goInfo(dua.id)">
<h2>{{ dua.title }}</h2>
<span>{{ dua.category }}</span>
<div class="card-row">
<button @click="toggleState(dua.id, dua.isFavorite)">{{ dua.isFavorite? 'Важная' : 'Не важная' }}</button>
<button @click="removeDua(dua.id)">Удалить</button>
</div>
</div>
</template>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import type { Dua } from '@/types';
import { ref, onMounted, reactive, computed } from 'vue';
import { useFetch } from '@/composables/useFetch';

const router = useRouter()

const {items: duas, loading, addDua, fetchDua, removeDua,changeState} = useFetch<Dua>(
    'https://vue-with-http-e9043-default-rtdb.firebaseio.com/duas'
)

onMounted(() => {
    fetchDua()
})

const form = reactive({
    name: '',
    category: 'другое',
    favorite: true
})

const search = ref('')

async function createDua(): Promise<void> {
if(!form.name) return
await addDua({
title: form.name,
category: form.category,
isFavorite: form.favorite
})
form.name = ''
form.category = 'другое'
}

async function toggleState(id: string, currentFavorite: boolean): Promise<void> {
await changeState(id, {isFavorite: !currentFavorite})
}

function goInfo(id: string):void{
router.push({name: 'duaInfo', params: {id}})
}
const filteredDuas = computed(() => {
    return duas.value.filter(dua => 
        dua.title?.toLocaleLowerCase().includes(search.value.toLocaleLowerCase())
    )
})

</script>
