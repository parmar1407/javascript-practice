function duplicate(){
    let arr = [1,2,3,4,5,5,6,6,7]
    let set= [...new Set(arr)];
    document.getElementById("cat").innerHTML = "new" + set
}