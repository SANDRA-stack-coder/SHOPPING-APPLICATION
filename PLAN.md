# Project Plan — Market List (Shopping List Application)

This is the plan written before development, as required by the project steps.

## 1. Requirements (what the app must do)

1. A user can add an item to their shopping list with a name and a quantity.
2. A user can mark an item as purchased once they've bought it at the market.
3. A user can edit an item if they made a mistake or need to change the quantity.
4. A user can delete an item they no longer need.
5. A user can search their list to quickly find an item, and see the total number of items at all times.

## 2. Classes / functions expected

- **Class: `ShoppingList`** — owns the list of items and all operations on it:
  - `addItem(name, qty)`
  - `togglePurchased(id)`
  - `editItem(id, newName, newQty)`
  - `deleteItem(id)`
  - `searchItems(term)`
  - `filterItems(filterType)`
  - `getTotalCount()`
  - `getPurchasedCount()`
  - `saveToStorage()` / `loadFromStorage()`
- **UI functions** (outside the class, handling the page):
  - `render()` — redraws the list
  - `openEditModal(id)` / `closeEditModal()`
  - `updateSummary()`
  - `escapeHtml(str)` — small safety helper

## 3. Expected input/output per feature

| Feature | Input | Output |
|---|---|---|
| Add item | name text, quantity text | New row appears at top of list; total count increases |
| Mark purchased | click on an item's checkbox | Item shows strikethrough; purchased count increases |
| Edit item | new name/quantity typed into modal | Row updates in place |
| Delete item | click delete + confirm | Row disappears; total count decreases |
| Search | text typed into search box | List filters live to matching items only |
| Empty input on Add | name or quantity left blank | Item is rejected, alert shown, nothing added |

## 4. README

See `README.md` — explains what the app does and how to run it.
