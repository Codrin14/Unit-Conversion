/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const btnEl = document.getElementById("btn-el")
const inputEl = document.getElementById("input-el")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")
console.log(inputEl)
btnEl.addEventListener("click", function() {
    const value = Number(inputEl.value)
    length(value)
    volume(value)
    mass(value)
})

function length(l){
    let feet = l / 3.281
    let meters = 3.281 * l
    lengthEl.textContent = `${l} meters = ${meters.toFixed(2)} feet | ${l} feet = ${feet.toFixed(2)} meters` 
}
function volume(v){
    let gallon = v / 0.264
    let liters = v * 0.264
    volumeEl.textContent = `${v} liters = ${liters.toFixed(2)} gollon | ${v} gallon = ${gallon.toFixed(2)} liters` 
}
function mass(m){
    let pounds = m / 2.204
    let kilos = 2.204 * m
    massEl.textContent = `${m} kilos = ${kilos.toFixed(2)} pounds | ${m} pounds = ${pounds.toFixed(2)} kilos` 
}

