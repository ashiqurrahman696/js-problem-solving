let string = "md ashiqur rahman pranto";
let words = string.split(" ");
let capitalizedString = "";
let capitalizedWords = []

for(let word of words){
    capitalizedWords.push(word.charAt(0).toUpperCase() + word.slice(1));
    capitalizedString = capitalizedWords.join(" ");
}
console.log(capitalizedString);