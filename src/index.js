const entries = [
    ['id', '1'],
    ['name', 'Fajr'],
    ['time', '05:30'],
    ['isCompleted', false]
]

const cleaned = Object.fromEntries(
    Object.entries(prayer).filter(([key, value]) => value !== false && value !== '')
)
console.log(cleaned)