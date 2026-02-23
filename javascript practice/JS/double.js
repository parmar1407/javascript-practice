const Num =[]
function map(){
    let a = document.getElementById("fit").value
    Num.push(a)
    let double = Num.map(d => d * 2)
    document.getElementById("fall").innerHTML = "DOUBLE:" + double
}