var array = [2, 4, 5, 6, 2, 4, 8, 9, 4, 1, 2];
for (var i = 0; i < array.length; i++) {
    for (var j = 0; j < array.length; j++) {
        if (array[j] > array[j + 1]) {
            var temp = array[j];
            array[j] = array[j + 1];
            array[j + 1] = temp;
        }
    }
}
console.log(array);
