const arr: any = [1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 12, 3, 4, 5, 9];
let count = 0;
let a = [];
for (let i = 0; i < arr.length; i++) {
    if (arr[i] != "*") {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                arr[j] = "*";
            }
        }
          a[count] = arr[i];
            count++;
    }
}
console.log(a);