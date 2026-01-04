const casesTableBody = document.querySelector("#casesTable tbody");
const caseForm = document.querySelector("#caseForm");
const pagination = document.getElementById("pagination");
const messageModal = document.getElementById("messageModal");
const modalMessage = document.getElementById("modalMessage");
const searchInput = document.getElementById("searchInput");

const API_URL = "http://localhost:5038/api/cases";

const ROWS_PER_PAGE = 10;
let allCases = [];
let filteredCases = [];
let currentPage = 1;

function showMessage(text, isError = false) {
  modalMessage.textContent = text;
  modalMessage.style.color = isError ? "red" : "green";
  messageModal.style.display = "flex";
}

function closeMessageModal() {
  messageModal.style.display = "none";
}

async function fetchCases() {
  try {
    const res = await fetch(API_URL);
    allCases = await res.json();
    filteredCases = allCases;
    currentPage = 1;
    renderTable();
    renderPagination();
  } catch (err) {
    showMessage("Failed to fetch cases", true);
    console.error(err);
  }
}

function renderTable() {
  casesTableBody.innerHTML = "";
  const start = (currentPage - 1) * ROWS_PER_PAGE;
  const end = start + ROWS_PER_PAGE;
  const pageCases = filteredCases.slice(start, end);

  pageCases.forEach((c) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${c.caseNumber || ""}</td>
      <td>${c.clientName || ""}</td>
      <td>${c.caseTitle || ""}</td>
      <td>${c.status || ""}</td>
      <td>${new Date(c.createdAt).toLocaleString() || ""}</td>
      <td>
        <button onclick="viewCase(${c.id})">View</button>
        <button onclick="editCase(${c.id})">Edit</button>
        <button onclick="deleteCase(${c.id})">Delete</button>
      </td>
    `;
    casesTableBody.appendChild(row);
  });
}

function renderPagination() {
  pagination.innerHTML = "";
  const totalPages = Math.ceil(filteredCases.length / ROWS_PER_PAGE);
  if (totalPages <= 1) return;

  const prevBtn = document.createElement("button");
  prevBtn.textContent = "Previous";
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => {
    currentPage--;
    renderTable();
    renderPagination();
  };

  const nextBtn = document.createElement("button");
  nextBtn.textContent = "Next";
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = () => {
    currentPage++;
    renderTable();
    renderPagination();
  };

  const info = document.createElement("span");
  info.textContent = `Page ${currentPage} of ${totalPages}`;

  pagination.appendChild(prevBtn);
  pagination.appendChild(info);
  pagination.appendChild(nextBtn);
}

caseForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(caseForm);
  const data = Object.fromEntries(formData.entries());

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error("Failed to add case");

    showMessage("Case added successfully");
    caseForm.reset();
    fetchCases();
  } catch (err) {
    showMessage(err.message, true);
  }
});

async function viewCase(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch case");
    const c = await res.json();

    document.getElementById("viewCaseNumber").textContent = c.caseNumber || "";
    document.getElementById("viewClientName").textContent = c.clientName || "";
    document.getElementById("viewAddress").textContent = c.address || "";
    document.getElementById("viewContact").textContent = c.contact || "";
    document.getElementById("viewCaseTitle").textContent = c.caseTitle || "";
    document.getElementById("viewCaseIssue").textContent = c.caseIssue || "";
    document.getElementById("viewStatus").textContent = c.status || "";
    document.getElementById("viewCreatedAt").textContent = new Date(
      c.createdAt
    ).toLocaleString();

    document.getElementById("viewModal").style.display = "flex";
  } catch (err) {
    showMessage(err.message, true);
    console.error(err);
  }
}

function closeViewModal() {
  document.getElementById("viewModal").style.display = "none";
}

async function editCase(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    const c = await res.json();

    document.getElementById("editId").value = c.id;
    document.getElementById("editCaseNumber").value = c.caseNumber || "";
    document.getElementById("editClientName").value = c.clientName || "";
    document.getElementById("editAddress").value = c.address || "";
    document.getElementById("editContact").value = c.contact || "";
    document.getElementById("editCaseTitle").value = c.caseTitle || "";
    document.getElementById("editCaseIssue").value = c.caseIssue || "";
    document.getElementById("editStatus").value = c.status || "";

    document.getElementById("editModal").style.display = "flex";
  } catch (err) {
    showMessage("Failed to load case for edit", true);
    console.error(err);
  }
}

async function saveEdit() {
  const id = document.getElementById("editId").value;

  const updatedData = {
    caseNumber: document.getElementById("editCaseNumber").value,
    clientName: document.getElementById("editClientName").value,
    address: document.getElementById("editAddress").value,
    contact: document.getElementById("editContact").value,
    caseTitle: document.getElementById("editCaseTitle").value,
    caseIssue: document.getElementById("editCaseIssue").value,
    status: document.getElementById("editStatus").value,
  };

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });

    if (!res.ok) throw new Error("Failed to update case");

    closeEditModal();
    showMessage("Case updated successfully");
    fetchCases();
  } catch (err) {
    showMessage(err.message, true);
  }
}

function closeEditModal() {
  document.getElementById("editModal").style.display = "none";
}

function deleteCase(id) {
  document.getElementById("deleteId").value = id;
  document.getElementById("deleteModal").style.display = "flex";
}

async function confirmDelete() {
  const id = document.getElementById("deleteId").value;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete case");

    closeDeleteModal();
    showMessage("Case deleted successfully");
    fetchCases();
  } catch (err) {
    showMessage(err.message, true);
  }
}

function closeDeleteModal() {
  document.getElementById("deleteModal").style.display = "none";
}

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();

  filteredCases = allCases.filter((c) => {
    return (
      (c.caseNumber || "").toLowerCase().includes(keyword) ||
      (c.clientName || "").toLowerCase().includes(keyword) ||
      (c.caseTitle || "").toLowerCase().includes(keyword) ||
      (c.status || "").toLowerCase().includes(keyword) ||
      (c.address || "").toLowerCase().includes(keyword) ||
      (c.contact || "").toLowerCase().includes(keyword) ||
      (c.caseIssue || "").toLowerCase().includes(keyword)
    );
  });

  currentPage = 1;
  renderTable();
  renderPagination();
});

fetchCases();
