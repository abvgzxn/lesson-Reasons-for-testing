import assert from 'assert';
import set from '../src/set.js';

console.log('=== НАЧАЛО ТЕСТОВ ===\n');

const obj = {};


console.log('>>> Тест 1: Первая установка');
set(obj, 'key1', 'value1');
console.log(`Проверка: obj.key1 = ${obj.key1}`);
assert.strictEqual(obj.key1, 'value1', 'Функция должна устанавливать значение при первом вызове');
console.log('Тест 1 пройден\n');


console.log('>>> Тест 2: Попытка перезаписи');
set(obj, 'key1', 'next value');
console.log(`Проверка: obj.key1 = ${obj.key1} (должно быть 'value1')`);
assert.notStrictEqual(obj.key1, 'next value', 'Функция НЕ должна перезаписывать существующие значения');
assert.strictEqual(obj.key1, 'value1', 'Значение должно остаться первоначальным');
console.log(' Тест 2 пройден\n');


console.log('>>> Тест 3: Установка нового ключа');
set(obj, 'key2', 'value2');
console.log(`Проверка: obj.key2 = ${obj.key2} (должно быть 'value2')`);
assert.strictEqual(obj.key2, 'value2', 'Функция должна устанавливать новые ключи');
console.log(' Тест 3 пройден\n');

console.log(' Все тесты для функции set успешно пройдены!');