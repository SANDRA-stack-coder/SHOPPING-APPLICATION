# Market List — Shopping List Manager

**Name:** Agu Oluchi Sandra
**Reg No:** 2023030210552
**Department:** Human Anatomy
**Level:** 300 Level
**Course Code:** EMCICT 311
**Course Title:** Introduction to Software Development
**Group:** 5 | **Project Group:** 6

**Project Topic:** Shopping Application — A software application that allows users to prepare and manage a shopping list before visiting the market
Core features implemented and tested.

---

A web application that lets users prepare and manage a shopping list before visiting the market. Built with plain HTML, CSS, and JavaScript — no frameworks, no installs.

## What it does

You can:
- **Add** an item with a name and quantity
- **Mark items as purchased** (tick them off)
- **Edit** an item's name or quantity
- **Delete** an item
- **Search** the list by item name
- See the **total number of items** and how many are purchased, live
- Your list is **saved automatically** in the browser, so it's still there next time you open it

## How to run it

No installation needed.

1. Download/clone this folder.
2. Double-click `index.html` — it opens in your browser and works immediately.

## Project structure

```
shopping-app/
├── index.html   → page structure
├── style.css    → visual styling
├── script.js    → app logic (ShoppingList class + UI handling)
└── README.md    → this file
```

## Technical notes

- `script.js` defines a `ShoppingList` **class** that owns all the data operations (add, edit, delete, toggle purchased, search, save/load).
- Data is saved using the browser's `localStorage` API, so nothing is lost on refresh.
- Input is validated — empty item names or quantities are rejected before being added.

## Author

Agu Oluchi Sandra — Reg No: 2023030210552 — 300 Level, Human Anatomy — EMCICT 311
