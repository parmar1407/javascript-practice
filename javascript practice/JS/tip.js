function calculateTip() {

    let bill = document.getElementById("an").value;
    let tipPercent = document.getElementById("are").value;

    let tip = bill * tipPercent / 100;
    let total = Number(bill) + tip;

    document.getElementById("sea").innerHTML =
        "Tip: $" + tip.toFixed(2) + 
        "<br>Total: $" + total.toFixed(2);
}