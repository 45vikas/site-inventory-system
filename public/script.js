async function loadItems() {
  const res = await fetch("/api/items");
  const items = await res.json();

  const list = document.getElementById("inventoryList");
  list.innerHTML = "";

  items.forEach(item => {
    list.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.quantity}</td>
        <td>${item.location || "-"}</td>
        <td>${item.status}</td>
        <td>
          <input type="number" min="0" onchange="updateItem(${item.id}, this.value)" />
        </td>
      </tr>
    `;
  });
}

async function addItem() {
  const name = document.getElementById("name").value;
  const quantity = document.getElementById("quantity").value;
  const location = document.getElementById("location").value;

  if (!name || !quantity) {
    alert("Enter valid data");
    return;
  }

  await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, quantity, location })
  });

  document.getElementById("name").value = "";
  document.getElementById("quantity").value = "";
  document.getElementById("location").value = "";

  loadItems();
}

async function updateItem(id, quantity) {
  await fetch(`/api/items/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity })
  });
  loadItems();
}

loadItems();
