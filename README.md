# 📌 Dynamic Toolbar Assignment

## 📝 Overview

This project is a React application built using Vite that demonstrates dynamic rendering of components. The app creates a toolbar with multiple buttons generated from an array of data. Each button displays a unique alert message when clicked.

This assignment focuses on using the `.map()` function, passing props, and properly handling keys when rendering lists in React.

---

## 🎯 Objectives

- Use JavaScript `.map()` to render components dynamically
- Pass object properties as props to child components
- Understand and apply the `key` prop in React lists
- Use the `children` prop for dynamic button text

---

## 🛠️ Technologies Used

- React
- Vite
- JavaScript (ES6)

---

## ⚙️ How to Run the Project

1. Clone the repository:

```
git clone https://github.com/nhapham03/DynamicAlertButton.git
```

2. Navigate into the project folder:

```
cd dynamic-toolbar-assignment
```

3. Install dependencies:

```
npm install
```

4. Start the development server:

```
npm run dev
```

5. Open your browser and go to:

```
http://localhost:5173
```

---

## 💡 How It Works

- A `buttons` array stores objects with `message` and `children` properties
- The `Toolbar` component uses `.map()` to loop through the array
- Each item renders an `AlertButton` component
- Props are passed to customize each button
- Clicking a button triggers an alert with its specific message

---

## 🧪 Test Cases

### ✅ Normal Cases

1. Clicking **Download File** shows alert: _"Downloading!"_
2. Clicking **Share Document** shows alert: _"Sharing!"_
3. All buttons render correctly from the array

### ⚠️ Edge Cases

1. Empty button array → No buttons are displayed
2. Missing `message` property → Alert may show `undefined`
3. Duplicate `key` values → React shows a console warning

---

## 📹 Demo Video

```
https://youtu.be/V6KJyspjT50
```

---

## 📂 GitHub Repository

```
https://github.com/nhapham03/DynamicAlertButton
```

---

## ✅ Conclusion

This project demonstrates how to build scalable and reusable components in React by using dynamic rendering and props. It highlights the importance of structuring data effectively and using keys to optimize rendering performance.
