const arr1=[1,2,3,3,4,4]
   const arr2=[1,1,2,3,4,3]
function mergesortedarrays() {
 let set1= arr1.filter((x) => arr2.includes(x))
 document.getElementById("kit").innerHTML = "new" + set1
}

