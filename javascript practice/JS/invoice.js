function generatePDF() {
  const element = document.querySelector(".main");
  const opt = {
    margin:       0.5,
    filename:     'invoice.pdf',
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2 },
    jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
  };

  html2pdf().set(opt).from(element).save();
}

// Optional: live calculation for total
document.getElementById("qty").addEventListener("input", updateTotal);
document.getElementById("price").addEventListener("input", updateTotal);

function updateTotal() {
  const qty = parseFloat(document.getElementById("qty").value) || 0;
  const price = parseFloat(document.getElementById("price").value) || 0;
  const total = qty * price;
  document.querySelector(".total").value = total.toFixed(2);
}