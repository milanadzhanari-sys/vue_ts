import { ref } from "vue"
interface Prayer {
    id: string,
    name: string,
    time: string,
    isCompleted: boolean
}

const testPrayer: Prayer = {
    id: '1',
    name: 'Fajr',
    time: '05:30',
    isCompleted: false
}

function formatPrayer(prayer: Prayer): string {
    return `${prayer.name} - ${prayer.time} - ${prayer.isCompleted? '(Выполнено)' : '(Не выполнено)'}`
}

function withoutId(prayer: Omit<Prayer, 'id'>, id: string): Prayer {
    return {...prayer, id}
}

function changeName(prayer: Prayer, update: Partial<Prayer>): Prayer {
    return {...prayer, ...update}
}

function findById<T extends {id: string}>(items: T[], id: string): T | undefined {
return items.find(i => i.id === id)
}