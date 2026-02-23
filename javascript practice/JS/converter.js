function ind(){
    let i = document.getElementById("i").value;
     let us = i * 87.63;
    document.getElementById("us").value = us;
}
function usd(){
   let us = document.getElementById("us").value;
     let i = us / 87.63;
    document.getElementById("i").value = i;
}