let numbers = [10,20,30,40]
let output = numbers.map(squares)
let cubes_outputs = numbers.map(cubes)
let bonus_output = numbers.map(addBonus)
let discount_output = bonus_output
.map(addDiscount);
console.log(output);
console.log(cubes_outputs);
console.log(bonus_output);
console.log(discount_output);

function squares(element){
    return element**2;
}
function cubes(element){
    return element**3;
}
function addBonus(element){
    return element+5;
}
function addDiscount(element){
    return element-5;
}