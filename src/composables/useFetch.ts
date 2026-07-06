import { ref, type Ref } from "vue";

export function useFetch<T extends{id: string}>(url: string) {
const items: Ref<T[]> = ref([])
    const loading = ref<boolean>(false)
    
    async function addDua(item: Omit<T, 'id'>):Promise<void> {
    loading.value = true
    try{
        const response = await fetch(`${url}.json`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(item)
        })
        const data: {name:string} = await response.json()
        items.value.push({...item , id: data.name} as T)
    }catch(e) {
        console.log(e instanceof Error? e.message : 'Error')
    }finally{
        loading.value = false
    }
    }
    
    async function fetchDua(): Promise<void> {
        loading.value = true
        try{
            const response = await fetch(`${url}.json`)
            const data = await response.json()
            if(data) {
                items.value = Object.entries(data).map(([id, item]) => ({
                    ...(item as T),
                    id
                }))
            }
        }catch(e) {
            console.log(e instanceof Error? e.message : 'Error')
        }finally{
            loading.value = false
        }
    }

    async function removeDua(id: string): Promise<void> {
        await fetch(`${url}/${id}.json`, {
            method: 'DELETE'
        })
        items.value = items.value.filter(i => i.id !== id)
    }

    async function changeState(id: string, updates: Partial<T>): Promise<void> {
        await fetch(`${url}/${id}.json`, {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(updates)
        })
        const index = items.value.findIndex(item => item.id === id)
        if(index !== -1) {
            items.value[index] = {...items.value[index], ...updates} as typeof items.value[number]
        }
    }
    return{items, loading, addDua, fetchDua, removeDua,changeState}

}
