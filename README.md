# 🛒 Product Price Analyzer (JS Deep Dive)

A lightweight web application designed to demonstrate the power of **Modern JavaScript (ES6+)** array functions. This project processes a raw list of products, filters them based on price criteria, applies taxes, and calculates total revenue dynamically.

---

## 🚀 Features & JS Concepts Used

This project was built to master the following core JavaScript concepts:

- **Filter**: To remove low-cost products (below ₹1000) from the dataset.
- **Map**: To transform data by adding an 18% GST (Tax) to each eligible product.
- **Spread Operator (`...`)**: To immutably clone objects while adding new properties.
- **Reduce**: To aggregate the final prices into a single "Total Revenue" value.
- **Rest Operator**: To separate featured products from the remaining list.
- **DOM Manipulation**: To dynamically render the processed data into an HTML table/list.

---

## 🛠️ Tech Stack

- **HTML5**: Semantic structure.
- **CSS3**: Modern UI with a clean, responsive card design.
- **JavaScript (ES6+)**: Functional programming approach using Array methods.

---

## 📂 Project Structure

```text
├── index.html   # Main UI structure
├── style.css    # Custom styling and layout
└── script.js    # Logic using Map, Filter, Reduce, and Spread