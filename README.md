# Name: Pankaj
# UID: 24BCY70020
# Section: 24BCY-2(A)NTPP

# Getting Started with Create React App


# Experiment 1.2.2 – Memoized Selectors using Redux Toolkit and Reselect

## Aim
To optimize state access and improve application performance using memoized selectors and efficient rendering strategies.


## Software Requirements

- Node.js
- React.js
- Redux Toolkit
- React Redux
- Reselect (createSelector)
- Visual Studio Code

---

## Theory

In Redux applications, components often require only a small portion of the global state. Accessing and processing the state repeatedly may cause unnecessary computations and re-renders, reducing application performance.

A **Selector** is a function that extracts specific data from the Redux store.

A **Memoized Selector** stores the previously computed result and recomputes it only when the relevant input state changes. This optimization is achieved using **Reselect's `createSelector()`**.

Memoized selectors help in:

- Avoiding unnecessary calculations.
- Improving rendering performance.
- Computing derived state efficiently.
- Making applications scalable and maintainable.

Derived state refers to data that is calculated from existing Redux state instead of storing duplicate information.

---

## Project Structure

```text
FSD2_EXP_1.2.2/
│
├── node_modules/
├── public/
│
├── src/
│   │
│   ├── app/
│   │   └── store.js
│   │
│   ├── components/
│   │   └── Filter.js
│   │
│   ├── features/
│   │   └── posts/
│   │       ├── PostsList.js
│   │       ├── postsSlice.js
│   │       └── selectors.js
│   │
│   ├── App.css
│   ├── App.js
│   ├── App.test.js
│   ├── index.css
│   ├── index.js
│   ├── logo.svg
│   ├── reportWebVitals.js
│   └── setupTests.js
│
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

### Folder Description

| Folder/File | Description |
|--------------|-------------|
| **node_modules/** | Contains all installed npm packages. |
| **public/** | Stores static assets and `index.html`. |
| **src/** | Main source code of the React application. |
| **src/app/store.js** | Configures the Redux store. |
| **src/components/Filter.js** | Filter component for selecting/filtering posts. |
| **src/features/posts/postsSlice.js** | Redux slice containing posts state and reducers. |
| **src/features/posts/selectors.js** | Memoized selectors created using `createSelector()`. |
| **src/features/posts/PostsList.js** | Displays filtered posts using Redux selectors. |
| **App.js** | Root React component. |
| **App.css** | Styling for the application. |
| **index.js** | Entry point of the React application. |
| **index.css** | Global CSS styles. |
| **App.test.js** | Test file for React components. |
| **logo.svg** | React logo asset. |
| **reportWebVitals.js** | Measures application performance. |
| **setupTests.js** | Jest testing configuration. |
| **package.json** | Project dependencies and scripts. |
| **package-lock.json** | Exact dependency versions. |
| **README.md** | Documentation of the project. |
| **.gitignore** | Specifies files/folders ignored by Git. |



---

## Implementation Steps

### Step 1
Create the Redux store using Redux Toolkit.

### Step 2
Create a slice (`postsSlice.js`) to manage posts and filter state.

### Step 3
Define basic selectors to access Redux state.

### Step 4
Create memoized selectors using `createSelector()`.

### Step 5
Compute derived data such as filtered posts.

### Step 6
Use `useSelector()` with memoized selectors inside React components.

### Step 7
Optimize rendering using `React.memo()` where required.

### Step 8
Run the application and observe that components re-render only when relevant state changes.

---

## Features

- Redux Toolkit Store
- Memoized Selectors
- Derived State
- Efficient State Access
- Post Filtering
- Reduced Re-rendering
- Better Performance

---

## Files Description

| File | Description |
|------|-------------|
| `store.js` | Configures Redux Store |
| `postsSlice.js` | Contains posts state and reducers |
| `selectors.js` | Implements memoized selectors using `createSelector` |
| `PostsList.js` | Displays filtered posts using selectors |
| `Filter.js` | Updates filter value |
| `App.js` | Main application component |

---

## Sample Output

- Displays a list of posts.
- User selects a filter.
- Memoized selector returns filtered posts.
- Components re-render only when the filter or posts change.
- Performance is improved by avoiding unnecessary computations.

---

## Expected Outcome

- Efficient state access using selectors.
- Reduced redundant computations.
- Optimized rendering performance.
- Better scalability for large React applications.
- Improved maintainability using derived state.

---


## Technologies Used

- React.js
- Redux Toolkit
- React Redux
- Reselect (`createSelector`)
- JavaScript (ES6)
- CSS

---

## References

- React Documentation
- Redux Toolkit Documentation
- React Redux Documentation
- Reselect Documentation
