let duplicates = [1, 2, 1, 4, 1, 3, 1, 2, 4, 5, 6, 5],
unique = [...new Set(duplicates)];
console.log(unique);