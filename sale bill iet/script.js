
let count = 1;
let subtotal = 0;

function addItem() {
  const name = document.getElementById("itemName").value.trim();
  const qty = parseInt(document.getElementById("itemQty").value);
  const price = parseFloat(document.getElementById("itemPrice").value);

  if (!name || qty <= 0 || price <= 0) {
    alert("Please enter valid item details.");
    return;
  }

  const table = document.getElementById("billTable").getElementsByTagName("tbody")[0];
  const row = table.insertRow();

  row.innerHTML = `
    <td>${count}</td>
    <td>${name}</td>
    <td>${qty}</td>
    <td>${price.toFixed(2)}</td>
    <td>${(qty * price).toFixed(2)}</td>
    <td><button onclick="removeItem(this, ${qty * price})">❌</button></td>
  `;

  count++;
  subtotal += qty * price;
  updateTotals();

  document.getElementById("itemName").value = '';
  document.getElementById("itemQty").value = '';
  document.getElementById("itemPrice").value = '';
}

function removeItem(btn, amount) {
  const row = btn.parentElement.parentElement;
  row.remove();
  subtotal -= amount;
  count--;
  updateTotals();
}

function updateTotals() {
  const gst = subtotal * 0.18;
  const total = subtotal + gst;
  document.getElementById("subtotal").innerText = subtotal.toFixed(2);
  document.getElementById("gst").innerText = gst.toFixed(2);
  document.getElementById("totalAmount").innerText = total.toFixed(2);
}

function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const customerName = document.getElementById("customerName").value;
  const customerPhone = document.getElementById("customerPhone").value;

  doc.setFontSize(16);
  doc.text("UGYAN EDUTECH PVT LTD", 10, 10);
  doc.setFontSize(10);
  doc.text("123 Business Park, Bangalore", 10, 16);
  doc.text("GSTIN: 29ABCDE1234F2Z5", 10, 22);
  doc.text(`Customer: ${customerName}`, 10, 30);
  doc.text(`Phone: ${customerPhone}`, 10, 36);
  doc.text("------------------------------------------------------------", 10, 42);

  let y = 50;
  doc.setFontSize(12);
  doc.text("S.No  Item      Qty  Price  Total", 10, y);
  y += 6;

  const rows = document.querySelectorAll("#billTable tbody tr");
  rows.forEach((row) => {
    const cells = row.querySelectorAll("td");
    const line = `${cells[0].innerText}    ${cells[1].innerText}    ${cells[2].innerText}    ${cells[3].innerText}    ${cells[4].innerText}`;
    doc.text(line, 10, y);
    y += 6;
  });

  y += 4;
  doc.setFontSize(10);
  doc.text(`Subtotal: ₹${subtotal.toFixed(2)}`, 120, y); y += 6;
  doc.text(`GST (18%): ₹${(subtotal * 0.18).toFixed(2)}`, 120, y); y += 6;
  doc.setFontSize(12);
  doc.text(`Total: ₹${(subtotal * 1.18).toFixed(2)}`, 120, y);

  doc.save("sales-bill.pdf");
}
