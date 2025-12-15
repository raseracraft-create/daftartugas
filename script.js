// ==========================
// Single Linked List
// ==========================
let linkedList = [];

// INSERT LAST
function insertLast() {
  let tugas = document.getElementById("tugas").value;
  let deadline = document.getElementById("deadline").value;

  if (tugas === "" || deadline === "") {
    alert("Data tidak boleh kosong!");
    return;
  }

  let node = {
    tugas: tugas,
    deadline: deadline,
  };

  linkedList.push(node); // insert last
  tampilkan();

  document.getElementById("tugas").value = "";
  document.getElementById("deadline").value = "";
}

// DELETE FIRST
function deleteFirst() {
  if (linkedList.length === 0) {
    alert("Linked List kosong!");
    return;
  }

  linkedList.shift(); // delete first
  tampilkan();
}

// TRAVERSAL
function tampilkan() {
  let tbody = document.getElementById("data");
  tbody.innerHTML = "";

  linkedList.forEach((node, index) => {
    let row = `
            <tr>
                <td>${index + 1}</td>
                <td>${node.tugas}</td>
                <td>${node.deadline}</td>
            </tr>
        `;
    tbody.innerHTML += row;
  });
}
