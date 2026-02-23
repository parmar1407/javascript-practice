   const Num =[]
function element(){
    
    let z = document.getElementById("app").value

    Num.push(z)

    let ascending = Num.sort((a,b) => a-b )
    document.getElementById("epic").innerHTML = "Ascending:" + ascending
    let smallest= ascending[0]
    document.getElementById("zip").innerHTML = "Smallest" + smallest
    let largest = ascending[ascending.length - 1]
    document.getElementById("dip").innerHTML = "Largest:" + largest
}