const foods = ["rice", "ramen", "pizza", "soup"];
console.log(foods[2]);

const removed = foods.splice(2, 1);
console.log(removed);
console.log(foods);

const pets = ["cats", "dog", "crow", "rabbit"];
console.log(pets);
pets.splice(2, 1);
console.log(pets);
pets.splice(0, 1);
console.log(pets);
