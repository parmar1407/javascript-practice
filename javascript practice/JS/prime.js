function Checkprime(){
    let a = document.getElementById("run").value
    let  kill  = true

    for( let b=2;b<a;b++){
        if(a%b==0){
            kill = false
        }
    }

    if(kill==true){
        document.getElementById("deal").innerHTML="This is a Prime Number."
    }else{
        document.getElementById("deal").innerHTML="This is not a Prime Number."
     }
  
    }
