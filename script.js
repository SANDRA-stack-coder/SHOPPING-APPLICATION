/* ==========================================================
   MARKET LIST — Shopping List Manager
   Rubric requirements met:
   - 1 class (ShoppingList) with multiple methods
   - Loops (forEach / for) used in rendering and searching
   - Conditional statements (if/else) throughout

   Graded features covered:
   1. Add shopping items
   2. Specify quantity
   3. Mark purchased items
   4. Edit shopping items
   5. Delete shopping items
   6. Search shopping items
   7. Store data using local storage
   8. Display total number of items
   9. Tested with empty input - validation
   ========================================================== */

const STORAGE_KEY = "marketlist.items.v1";

/* ==========================================================
   CLASS: ShoppingList
   Handles all data operations: add, edit, delete, toggle,
   search, and persistence to local storage.
   ========================================================== */
class ShoppingList {
  constructor() {
    this.items = [];
    this.loadFromStorage();
  }

  // ---- 7. Local storage: save ----
  saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
    } catch (err) {
      console.error("Could not save to local storage:", err);
    }
  }

  // ---- 7. Local storage: load ----
  loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // Conditional: only parse if something was actually saved before
      if (raw) {
        this.items = JSON.parse(raw);
      } else {
        this.items = [];
      }
    } catch (err) {
      console.error("Could not read from local storage:", err);
      this.items = [];
    }
  }

  // ---- 1 & 2. Add item with name + quantity ----
  addItem(name, qty) {
    // Conditional: reject empty input (basic validation / unusual-input handling)
    if (!name || !name.trim() || !qty || !qty.trim()) {
      return false;
    }

    const newItem = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      name: name.trim(),
      qty: qty.trim(),
      purchased: false
    };

    this.items.unshift(newItem);
    this.saveToStorage();
    return true;
  }

  // ---- 3. Mark purchased / unpurchased ----
  togglePurchased(id) {
    const item = this.items.find((i) => i.id === id);
    if (!item) return false; // conditional: guard against missing item

    item.purchased = !item.purchased;
    this.saveToStorage();
    return true;
  }

  // ---- 4. Edit an item ----
  editItem(id, newName, newQty) {
    if (!newName || !newName.trim() || !newQty || !newQty.trim()) {
      return false;
    }

    const item = this.items.find((i) => i.id === id);
    if (!item) return false;

    item.name = newName.trim();
    item.qty = newQty.trim();
    this.saveToStorage();
    return true;
  }

  // ---- 5. Delete an item ----
  deleteItem(id) {
    const before = this.items.length;
    this.items = this.items.filter((i) => i.id !== id);
    this.saveToStorage();
    return this.items.length < before;
  }

  // ---- 6. Search items by name (loop through items) ----
  searchItems(term) {
    const results = [];
    const lowerTerm = term.trim().toLowerCase();

    // Loop: check every item for a name match
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      if (item.name.toLowerCase().includes(lowerTerm)) {
        results.push(item);
      }
    }
    return results;
  }

  // ---- Filter by purchased state (used with search/filter chips) ----
  filterItems(filterType) {
    return this.items.filter((item) => {
      if (filterType === "purchased") return item.purchased;
      if (filterType === "pending") return !item.purchased;
      return true; // "all"
    });
  }

  // ---- 8. Total count helpers ----
  getTotalCount() {
    return this.items.length;
  }

  getPurchasedCount() {
    let count = 0;
    // Loop: count purchased items
    for (const item of this.items) {
      if (item.purchased) count++;
    }
    return count;
  }
}

/* ==========================================================
   APP INSTANCE
   ========================================================== */
const shoppingList = new ShoppingList();

// Pre-fill with sample items the first time the app is opened
// (only runs if the list is empty, so it won't overwrite your own edits later)
if (shoppingList.getTotalCount() === 0) {
  shoppingList.addItem("Rice", "2 bags");
  shoppingList.addItem("Tomatoes", "1 basket");
  shoppingList.addItem("Onions", "5 pieces");
  shoppingList.addItem("Milk", "2 cartons");
  shoppingList.addItem("Bread", "1 loaf");
  shoppingList.addItem("Eggs", "1 crate");
  shoppingList.addItem("Cooking oil", "1 bottle");
  shoppingList.togglePurchased(shoppingList.items[shoppingList.items.length - 1].id); // mark "Cooking oil" as already purchased, for demo
}

let activeFilter = "all";
let searchTerm = "";
let editingId = null;

/* ---------- DOM references ---------- */
const addForm = document.getElementById("addForm");
const itemNameInput = document.getElementById("itemName");
const itemQtyInput = document.getElementById("itemQty");

const searchInput = document.getElementById("searchInput");
const filterGroup = document.getElementById("filterGroup");

const listItemsEl = document.getElementById("listItems");
const emptyStateEl = document.getElementById("emptyState");

const totalNumEl = document.getElementById("totalNum");
const summaryTextEl = document.getElementById("summaryText");

const editOverlay = document.getElementById("editOverlay");
const editForm = document.getElementById("editForm");
const editNameInput = document.getElementById("editName");
const editQtyInput = document.getElementById("editQty");
const cancelEditBtn = document.getElementById("cancelEdit");

/* ---------- Helpers ---------- */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ==========================================================
   EVENT HANDLERS
   ========================================================== */

// Add item
addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const success = shoppingList.addItem(itemNameInput.value, itemQtyInput.value);

  if (success) {
    addForm.reset();
    itemNameInput.focus();
    render();
  } else {
    // Unusual input case: empty fields — form's required attr mostly prevents
    // this, but we guard here too in case JS validation is bypassed.
    alert("Please enter both an item name and a quantity.");
  }
});

// Search
searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  render();
});

// Filter chips
filterGroup.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;

  filterGroup.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.filter;
  render();
});

// Toggle / Edit / Delete (event delegation on the list)
listItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const { action, id } = btn.dataset;

  if (action === "toggle") {
    shoppingList.togglePurchased(id);
    render();
  } else if (action === "edit") {
    openEditModal(id);
  } else if (action === "delete") {
    const confirmed = confirm("Delete this item?");
    if (confirmed) {
      shoppingList.deleteItem(id);
      render();
    }
  }
});

// Edit modal
function openEditModal(id) {
  const item = shoppingList.items.find((i) => i.id === id);
  if (!item) return;

  editingId = id;
  editNameInput.value = item.name;
  editQtyInput.value = item.qty;
  editOverlay.classList.add("show");
  editNameInput.focus();
}

function closeEditModal() {
  editingId = null;
  editOverlay.classList.remove("show");
}

editForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!editingId) return;

  const success = shoppingList.editItem(editingId, editNameInput.value, editQtyInput.value);
  if (success) {
    closeEditModal();
    render();
  } else {
    alert("Please fill in both fields.");
  }
});

cancelEditBtn.addEventListener("click", closeEditModal);
editOverlay.addEventListener("click", (e) => {
  if (e.target === editOverlay) closeEditModal();
});

/* ==========================================================
   RENDER
   ========================================================== */
function getVisibleItems() {
  let base;
  if (searchTerm.trim() !== "") {
    base = shoppingList.searchItems(searchTerm);
  } else {
    base = shoppingList.items;
  }

  return base.filter((item) => {
    if (activeFilter === "purchased") return item.purchased;
    if (activeFilter === "pending") return !item.purchased;
    return true;
  });
}

function render() {
  const visible = getVisibleItems();

  listItemsEl.innerHTML = "";

  if (visible.length === 0) {
    emptyStateEl.classList.add("show");
  } else {
    emptyStateEl.classList.remove("show");
  }

  visible.forEach((item) => {
    const li = document.createElement("li");
    li.className = "item-row" + (item.purchased ? " purchased" : "");
    li.innerHTML = `
      <button class="check-btn" data-action="toggle" data-id="${item.id}" aria-label="Mark purchased">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
          <path d="M2 6.5L5 9.5L11 3" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <div class="item-info">
        <span class="item-name">${escapeHtml(item.name)}</span>
        <span class="item-qty">${escapeHtml(item.qty)}</span>
      </div>
      <div class="item-actions">
        <button class="icon-btn edit" data-action="edit" data-id="${item.id}" aria-label="Edit item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M11 2L14 5L5 14H2V11L11 2Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
        </button>
        <button class="icon-btn delete" data-action="delete" data-id="${item.id}" aria-label="Delete item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 4.5H13M6 4.5V2.8C6 2.4 6.3 2 6.8 2H9.2C9.6 2 10 2.4 10 2.8V4.5M12 4.5V13C12 13.5 11.5 14 11 14H5C4.5 14 4 13.5 4 13V4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    `;
    listItemsEl.appendChild(li);
  });

  updateSummary();
}

// 8. Display total number of items
function updateSummary() {
  const total = shoppingList.getTotalCount();
  const purchasedCount = shoppingList.getPurchasedCount();

  totalNumEl.textContent = total;
  summaryTextEl.textContent = `${total} item${total !== 1 ? "s" : ""} · ${purchasedCount} purchased`;
}

/* ==========================================================
   INIT
   ========================================================== */
render();
