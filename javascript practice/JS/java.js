function add(){
     let a = parseInt(document.getElementById("n1").value)
     let b = parseInt(document.getElementById("n2").value)
     let c = a+b ;
     document.getElementById("one").innerHTML = c

}

function sub(){
     let d = parseInt(document.getElementById("n3").value)
     let e = parseInt(document.getElementById("n4").value)
     let f = d-e ;
     document.getElementById("two").innerHTML = f

}

function into(){
     let g = parseInt(document.getElementById("n5").value)
     let h = parseInt(document.getElementById("n6").value)
     let i = g*h ;
     document.getElementById("three").innerHTML = i

}

function div(){
     let j = parseInt(document.getElementById("n7").value)
     let k = parseInt(document.getElementById("n8").value)
     let l = j/k ;
     document.getElementById("four").innerHTML = l

}