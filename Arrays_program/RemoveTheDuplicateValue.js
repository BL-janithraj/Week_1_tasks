var arr = [1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 12, 3, 4, 5, 9];
var count = 0;
var a = [];
for (var i = 0; i < arr.length; i++) {
    if (arr[i] != "*") {
        for (var j = i + 1; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                arr[j] = "*";
            }
        }
        a[count] = arr[i];
        count++;
    }
}
console.log(a);
