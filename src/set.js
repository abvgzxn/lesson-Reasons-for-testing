function set(obj, key, value) {
  console.log(`Вызов set с ключом: ${key}, значением: ${value}`);
  console.log(`obj до операции:`, JSON.stringify(obj));
  console.log(`hasOwnProperty('${key}'):`, obj.hasOwnProperty(key));
  
  if (!obj.hasOwnProperty(key)) {
    console.log(`Устанавливаем ${key} = ${value}`);
    obj[key] = value;
  } else {
    console.log(`Ключ ${key} уже существует, пропускаем`);
  }
  
  console.log(`obj после операции:`, JSON.stringify(obj));
  console.log('---');
  return obj;
}

export default set;