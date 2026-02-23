function bt(){
    let name = document.getElementById("name").value;
    let amount = document.getElementById("amount").value;

    let type;
    if (amount>0){
        type="income";
    } else {
        type = "expense";
    }

    let transaction = JSON.parse(sessionStorage.getItem("item"))
    if(transaction == null){
        transaction = []
    }
    transaction.push({
        name: name,
        amount:amount,
        type:type
    });

    sessionStorage.setItem("item", JSON.stringify(transaction))

    let sum = 0;
    let income = 0;
    let expense = 0;

    transaction.forEach((x) => {
        sum += parseInt(x.amount)
        if(x.type == "income"){
            income += parseInt(x.amount)
        } else{
            expense += parseInt(x.amount)
        }
    });

    document.getElementById("balance").innerHTML = sum;
    document.getElementById("income").innerHTML = income;
    document.getElementById("expense").innerHTML = expense;

    let historyList = document.getElementById("history");
    let li = document.createElement("li");
    li.textContent = `${name} : ${amount}`;
    if (amount > 0) {
    li.classList.add("plus");
} else {
    li.classList.add("minus");
}historyList.appendChild(li);



}