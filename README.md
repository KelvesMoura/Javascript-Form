# 📋 Javascript Form — Component-Driven without Frameworks

A **browser-based dynamic form** built with Vanilla JavaScript, HTML and CSS.

A practical demonstration that **JavaScript alone is capable of rendering UI components** from data — no React, no Vue, no Angular needed.

---

## 🔗 Deploy

### 🔗 Access the live page here:

👉 https://kelvesmoura.github.io/Javascript-Form/

---

## 🎯 Project Purpose

The main objective of this project is to **demonstrate that plain JavaScript can behave like a component-based framework** for simple, real-world use cases.

Instead of installing heavy dependencies, this project shows how a data-driven approach with Vanilla JS is enough to:

- 🧩 Render UI elements dynamically from a data schema
- 🔁 Separate data from rendering logic
- ⚡ Keep the project lightweight and dependency-free
- 📐 Produce clean, maintainable and scalable code

> **The core idea:** if your data changes, your UI changes — without touching a single line of HTML.

---

## 🚀 Technologies Used

- 🧾 **HTML5**
- ⚡ **JavaScript (Vanilla JS / ES Modules)**
- 🎨 **Tailwind CSS** (via CDN — browser build)

---

## 🗂️ Project Structure

```
Javascript-Form/
├── index.html                  # Main page — contains only the form shell
├── .gitignore
└── src/
    ├── js/
    │   ├── main.js             # DOM renderer — reads data and builds the form
    │   └── data.js             # Component schema — defines every field
    └── favicon/
        └── Favicon-Site.ico    # Site favicon
```

---

## ⚙️ Architecture

The project is structured around a clear **separation of concerns**:

### `data.js` — Component Schema Layer

Acts as the **single source of truth** for the form. Each object in the `fields` array defines one UI component — its type, label, name, placeholder, whether it's required, and whether it spans full width.

Adding, removing or reordering a field requires **only a change in the data array** — no HTML, no renderer logic touched.

### `main.js` — DOM Renderer Layer

Reads the schema from `data.js` and **dynamically builds every element** in the DOM. It handles label creation, attribute assignment, layout classes and appending each component to the form.

---

## 🧠 How It Works

The form in `index.html` starts completely empty:

```html
<form class="flex flex-wrap gap-2 max-[560px]:flex-col"></form>
```

On page load, `main.js` iterates over the `fields` array and builds each input component from scratch — label, wrapper div, input element, attributes and layout classes — all in JavaScript.

### Field Schema Example

```js
{
  field: "input",
  type: "email",
  label: "Email",
  name: "email",
  id: "email",
  value: "",
  placeholder: "Enter your Email...",
  required: true,
  fullwidth: true,
}
```

This single object produces a fully labeled, styled and functional email input — rendered entirely by JavaScript.

---

## 🎮 Usability Flow

1. The page loads and the form is **automatically rendered** from the data schema
2. Fields are laid out responsively — two columns on desktop, single column on mobile
3. Full-width fields (like Email and Address) span the entire form width
4. The **"Submit"** button triggers native HTML5 validation on required fields
5. The **"Clear"** button resets all fields instantly

---

## 🧪 Concepts Practiced

### 🧩 Component-Driven Thinking without a Framework

- UI is generated entirely from a **data schema**, not hardcoded HTML
- Each field object maps 1:1 to a rendered DOM component
- Changing the UI means changing data — not markup

### 🌐 DOM Manipulation

- `document.createElement()` to dynamically build elements
- Property assignment loop using `.forEach()` for clean attribute mapping
- Conditional class application based on field metadata (`fullwidth`, `name`)

### 📐 Layout & Responsiveness

- Tailwind CSS utility classes applied programmatically via JavaScript
- Flexible two-column layout with full-width override for specific fields
- Mobile-first breakpoints for screens under 560px

---

## ▶️ How to Run the Project

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/Javascript-Form.git
```

### 2️⃣ Open `index.html` directly in your browser

Since this project uses ES Modules, a local server is recommended:

```bash
# Node.js
npx serve .

# Python 3
python -m http.server 8080

# VS Code — install "Live Server" and click "Go Live"
```

> ⚠️ Opening `index.html` directly via `file://` may block ES Module imports in some browsers.

---

## 🛣️ Possible Improvements

- [ ] Add a `select` component type to the schema (e.g. State/UF dropdown)
- [ ] Support `textarea` as a field type
- [ ] Add input masking for CPF, phone and ZIP
- [ ] Implement a submit handler that collects and logs form data
- [ ] Add ZIP code auto-fill via ViaCEP API

---

## 💡 Key Takeaway

> Frameworks solve real problems — but not every project needs one.
>
> This project proves that **component-driven UI is a concept, not a framework feature**. With a clean data schema and a small renderer, Vanilla JavaScript handles it just fine.

---

## 📝 License

Personal study project. Free to use and adapt for learning purposes.