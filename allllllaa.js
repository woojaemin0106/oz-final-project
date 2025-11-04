// function sumValues(obj) {
//   // 여기에 코드 작성
//   // Object.values() 활용
//   const values = Object.values(obj);
//   return values.reduce((a, b) => a + b, 0);
// }

// console.log(sumValues({ a: 10, b: 20, c: 30 })); // 60
// console.log(sumValues({ apple: 5, banana: 3, orange: 7 })); // 15
// console.log(sumValues({})); // 0
// 중복값 빼고 유니크한 값만 ㄱㄱ
function removeDuplicates(arr) {
  // 여기에 코드 작성
  const a = [];
  for (let item of arr) {
    if (!a.includes(item)) {
      a.push(item);
    }
  }
  return a;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]
console.log(removeDuplicates(["a", "b", "a", "c", "b"])); // ['a', 'b', 'c']
