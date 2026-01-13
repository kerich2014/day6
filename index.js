const products = [
  { id: 1, name: 'Ноутбук', price: 50000, category: 'electronics' },
  { id: 2, name: 'Стул', price: 5000, category: 'furniture' },
  { id: 3, name: 'Стол', price: 10000, category: 'furniture' },
  { id: 4, name: 'Мышь', price: 3000, category: 'electronics' },
  { id: 5, name: 'Флешка', price: 500, category: 'electronics' },
  { id: 6, name: 'Светильник', price: 1000, category: 'electronics' },
  { id: 7, name: 'Чайник', price: 2000, category: 'electronics' },
  { id: 8, name: 'Телефон', price: 100000, category: 'furniture' }, 
];

console.log('Больше 10000:')
for(let prod of products){
  if(prod.price > 10000) console.log(prod)    
}

console.log('Общая сумма:')
const sum = products.reduce((total, prod) =>{
    return total + prod.price
}, 0)
console.log(sum)

console.log('Электроника:')
const electronics = products.filter(prod => {
    if(prod.category === 'electronics')
        return true
})
console.log(electronics)

console.log('Фурнитура:')
const furniture = products.filter(prod => {
    if(prod.category === 'furniture')
        return true
})
console.log(furniture)