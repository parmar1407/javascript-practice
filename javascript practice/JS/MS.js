const arr1 = [1,2,3,4,5]
const arr2 =[6,7,8,9,10]
function mergeSortedArrays() {
    let merged = arr1.concat(arr2).sort((a,b) => a-b)
  document.getElementById("deal").innerHTML= "Merge :" +merged
  }

