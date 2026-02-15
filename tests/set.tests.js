import set from '../src/set.js';

const obj1 = {};
set(obj1, 'key1', 'value1');
if (obj1.key1 !== 'value1') {
  throw new Error('Функция работает неверно! Должна устанавливать значение при первом вызове');
}

const obj2 = {};
set(obj2, 'key1', 'value1'); 
set(obj2, 'key1', 'next value'); 
if (obj2.key1 === 'next value') {
  throw new Error('Функция работает неверно! Не должна перезаписывать существующие значения');
}

const obj3 = {};
set(obj3, 'key1', 'value1');
set(obj3, 'key2', 'value2');
if (obj3.key1 !== 'value1' || obj3.key2 !== 'value2') {
  throw new Error('Функция работает неверно! Должна устанавливать разные ключи');
}

console.log('Все тесты пройдены!');