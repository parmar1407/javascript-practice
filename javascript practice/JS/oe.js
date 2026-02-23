const Num =[]
function filter(){
   let a = document.getElementById("kit").value
   Num.push(a)
   let even = Num.filter(a => a % 2 == 0)
   document.getElementById("call").innerHTML = "EVEN:" + even
   let odd = Num.filter(a =>  a % 2 !== 0)
   document.getElementById("came").innerHTML = "ODD:" + odd

}