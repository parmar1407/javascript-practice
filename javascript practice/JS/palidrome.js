function palindrome(){
let name = document.getElementById("goal").value;
let a = name.split("").reverse().join("");
console.log(a)

if(name==a){
    document.getElementById("call").innerHTML ="This is a palindrome."
}
else{
    document.getElementById("call").innerHTML ="This is not a palindrome."
}
}