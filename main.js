// Task 7
function filterNames(names) {
  return names.filter(name => name.trim().length <= 5);
}
console.log(filterNames(['Евдоким','Ivan', 'Игнат', 'Denis ']));

// Task 8
function cubeNumbers(arr) {
  return arr.map(num => {
    if (num % 3 === 0 && num % 5 === 0) {
      return 0;
    }
    return num ** 3;
  });
}
console.log(cubeNumbers([7, 8, 15, 30, 2]));

// Task 9
function wordsLength(words) {
  return words.map(word => word.length);
}
console.log(wordsLength(['Термос', 'Ураган', 'Земля', 'Комбо', 'Корень']));

// Task 10
function toDiv(arr) {
  return arr.map(num => `<div>${num}</div>`);
}
console.log(toDiv([1, 2, 3, 4, 5]));

// Task 11
function evenStrings(words) {
  return words.filter(word => word.length % 2 === 0);
}
console.log(evenStrings(['ab', 'abc', 'abcd']));