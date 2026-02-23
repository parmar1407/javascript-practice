function fibonacci(){
    let n = parseInt(document.getElementById("n1").value)
    let a = 0 
    let b = 1
    let c;
    let seq = [0,1];

    if(n == 0 || n == 1){
        alert("Insert valid number")
    }

    for( let i=2;i<n;i++){
        c=a+b;
        seq.push(c)
        a=b;
        b=c;
    }
    document.getElementById("close").innerHTML= JSON.stringify(seq)
}