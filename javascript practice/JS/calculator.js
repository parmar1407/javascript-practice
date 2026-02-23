function appendvalue(val){
    document.getElementById("display").value += val;
}

function clearinput(){
    document.getElementById("display").value =" ";
}

function calculate(){
    let x = document.getElementById("display").value;
    let y = eval(x)
    document.getElementById("display").value = y;
}