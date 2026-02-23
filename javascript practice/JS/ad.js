const Num =[]
function sorting(){
    let z = document.getElementById("red").value
    Num.push(z)
    let ascending = Num.sort((a,b) => a-b)
    document.getElementById("cap").innerHTML = "Ascending:" + ascending
    let descending = Num.sort((a,b) => b-a)
    
    document.getElementById("clip").innerHTML = "Descending:" + descending
}
