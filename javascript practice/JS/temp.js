function cel(){
    let c = document.getElementById("c").value;
    let f = c * 9/5 + 32;
    document.getElementById("f").value = f;
}

function fer(){
    let f = document.getElementById("f").value;
    let c = (f - 32) * 5/9;
    document.getElementById("c").value = c;
}