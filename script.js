console.log('#3. JavaScript homework example file');

//  #1, #2 
const userObj = {
  firstName: 'Danil',
  lastName: 'Grinchenko',
  age: 24,
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
};

console.log('userObj:', userObj);
console.log('fullName:', userObj.fullName()); // Danil Grinchenko

//  #3 
function defUpperStr(str) {
  return (str || 'default text').toUpperCase();
}

console.log(defUpperStr('My text')); // MY TEXT
console.log(defUpperStr()); // DEFAULT TEXT

//  #4 
function evenFn(n) {
  const arr = [];
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) arr.push(i);
  }
  return arr;
}

console.log(evenFn(10)); // [2, 4, 6, 8, 10]
console.log(evenFn(15)); // [2, 4, 6, 8, 10, 12, 14]

// #5 
function weekFn(n) {
  switch (n) {
    case 1: return 'Понеділок';
    case 2: return 'Вівторок';
    case 3: return 'Середа';
    case 4: return 'Четвер';
    case 5: return 'Пʼятниця';
    case 6: return 'Субота';
    case 7: return 'Неділя';
    default: return null;
  }
}

console.log(weekFn(1)); // Понеділок
console.log(weekFn(9)); // null

// #6 
function ageClassification(n) {
  return n < 0 || n > 122 ? null :
         n <= 24 ? 'Дитинство' :
         n <= 44 ? 'Молодість' :
         n <= 65 ? 'Зрілість' :
         n <= 75 ? 'Старість' :
         n <= 90 ? 'Довголіття' :
         'Рекорд';
}

console.log('ageClassification(24):', ageClassification(24)); // Дитинство
console.log('ageClassification(70):', ageClassification(70)); // Старість
console.log('ageClassification(150):', ageClassification(150)); // null

// #7 
function oddFn(n) {
  const arr = [];
  let i = 1;
  while (i <= n) {
    if (i % 2 !== 0) arr.push(i);
    i++;
  }
  return arr;
}

console.log(oddFn(10)); // [1, 3, 5, 7, 9]

//  #8 
function mainFunc(a, b, cb) {
  return typeof cb === 'function' ? cb(a, b) : false;
}

function cbRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function cbPow(a, b) {
  return Math.pow(a, b);
}

function cbAdd(a, b) {
  return a + b;
}

console.log(mainFunc(2, 5, cbRandom)); // випадкове число 2..5
console.log(mainFunc(2, 5, cbPow)); // 32
console.log(mainFunc(2, 5, cbAdd)); // 7
console.log(mainFunc(2, 5, 'not a func')); // false
