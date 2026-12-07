let num = Number(prompt("1"))
let temp = Math.abs(num)
let count = 0
let reverse = 0
if (temp === 0) { count = 1}
while (temp > 0) 
{let digit = temp % 10
reverse = reverse * 10 + digit
temp = Math.floor(temp / 10)
count++}
if (num < 0) { reverse = -reverse}
alert("кількість цифр: " + count)
alert("число навпаки: " + reverse)
let secret = Math.floor(Math.random() * 100) + 1
let attempts = 0
let guess
for (;;) 
{guess = number(prompt("2"))
attempts++
if (guess === secret) {alert("ви вгадали число"); break} else if (guess < secret) {alert("більше")} else {alert("иенше")}}
alert("кількість спроб: " + attempts)
let number
let sum = 0
let quantity = 0
let max = -Infinity
let min = Infinity
do {number = number(prompt("3"))
if (number !== 0) 
{sum += number
quantity++
if (number > max) {max = number}
if (number < min) {min = number}}} 
while (number !== 0)
if (quantity > 0) 
{alert("сума: " + sum)
alert("середнє арифметичне: " + sum / quantity)
alert("найбільше число: " + max)
alert("найменше число: " + min)} 
else {alert("Ви не ввели жодного числа")}