var array1 = [2, 4, 5, 6, 2, 4, 8, 9, 4, 1, 2];
for (var i = 0; i < array1.length; i++) {
    for (var j = 0; j < array1.length; j++) {
        if (array1[j] <= array1[j + 1]) {
            var temp = array1[j];
            array1[j] = array1[j + 1];
            array1[j + 1] = temp;
        }
    }
}
console.log(array1);
