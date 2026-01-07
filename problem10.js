let number = 20,
output = "";

for(let i = 1; i <= number; i++){
    if(i % 3 === 0 && i % 5 === 0){
        output += "Pingpong";
    }
    else if(i % 3 === 0){
        output += "Ping";
    }
    else if(i % 5 === 0){
        output += "Pong";
    }
    else{
        output += i;
    }
    output += ", ";
}

console.log(output);