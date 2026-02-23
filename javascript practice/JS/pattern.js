function generate() {

    let type = document.getElementById("type").value;
    let size = document.getElementById("size").value;
    let pattern = "";

    if (type == "square") {

        for (let i = 1; i <= size; i++) {
            for (let j = 1; j <= size; j++) {
                pattern += "* ";
            }
            pattern += "\n";
        }

    }

    else if (type == "triangle") {

        for (let i = 1; i <= size; i++) {
            for (let j = 1; j <= i; j++) {
                pattern += "* ";
            }
            pattern += "\n";
        }

    }

  
   
    document.getElementById("output").textContent = pattern;
}