function countVowel(string){
    let lowerStr = string.toLowerCase();
    let count = 0;
    for(let str of lowerStr){
        if (str === 'a' ||
            str === 'e' ||
            str === 'i' ||
            str === 'o' ||
            str === 'u'){
            count++;
        }
    }
    return count;
}

let string = "I am a Programmer";
let numberOfVowels = countVowel(string);
console.log(numberOfVowels);