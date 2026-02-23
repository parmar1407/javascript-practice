 const arr = [1,3,4,7]
    function sumAndAverage() {
    let sum = arr.reduce((total, num) => total + num, 0);
    let average = arr.length > 0 ? sum / arr.length : 0;
    document.getElementById("cut").innerHTML = "Sum :" + sum
    document.getElementById("cue").innerHTML = "Average :" + average   
}

