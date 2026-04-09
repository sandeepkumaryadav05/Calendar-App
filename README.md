# 📅 Interactive Calendar App

A beautiful, fully responsive calendar application built using **React** and **plain CSS**.  
You can navigate through months, select a date range, and write notes for each month — all saved automatically!

---

## 🌟 What This Project Does

This project is a **monthly calendar widget** which has the following features:

| Feature | Description |
|---|---|
| 📆 Month Navigation | Click the `<` and `>` arrows to go to the Previous or Next month |
| 🖼️ Seasonal Hero Image | A beautiful photo and season label changes automatically for every month |
| ✅ Date Range Selection | Click a Start date and then an End date to highlight a range of days |
| 📝 Monthly Notes | Write short notes for each month — they are saved automatically in the browser |
| 🇮🇳 Indian Holidays | Live Indian holidays fetched from the Calendarific API — with orange dots on holiday dates |
| 📱 Fully Responsive | The layout works on both Desktop screens and Mobile phones |

---

## 🖥️ How It Looks

- **Desktop**: Notes sidebar and calendar grid are shown **side by side** for easy use.
- **Mobile**: They automatically **stack vertically** (notes appear below the calendar) so everything is still easy to read and tap on a phone screen.

---

## 🛠️ Technologies Used

| Tool | What it is used for |
|---|---|
| **React** | JavaScript library for building the UI using reusable components |
| **Vite** | A very fast development server to run the project locally |
| **date-fns** | A library that helps us work with dates (e.g., adding months, checking if a day is today) |
| **lucide-react** | A library that provides clean arrow icons for month navigation buttons |
| **Calendarific API** | A free online API that provides accurate Indian holiday data for any year |
| **CSS (Vanilla)** | Plain CSS for styling — no extra frameworks like Bootstrap or Tailwind |
| **localStorage** | A built-in browser feature used to save the user's notes automatically |

---

## 📁 Project Folder Structure

```
Assesment/               ← Root of the project
│
├── public/              ← Static files (not important to change)
│
├── src/                 ← All source code lives here
│   │
│   ├── main.jsx         ← Entry point: starts the React app and loads index.css
│   ├── App.jsx          ← Top-level component: just loads CalendarWidget
│   ├── index.css        ← Global CSS: font, body layout, reset styles
│   │
│   ├── components/      ← All React components in this folder
│   │   ├── CalendarWidget.jsx   ← Main component: holds all state, API fetch and logic
│   │   ├── HeroSection.jsx      ← Top section: shows the photo, month name, and year
│   │   ├── CalendarGrid.jsx     ← The 7-column grid of dates for the month
│   │   ├── CalendarHeader.jsx   ← Navigation bar with the < > arrow buttons
│   │   ├── NotesSidebar.jsx     ← Textarea where the user types their notes
│   │   └── HolidayList.jsx      ← Holiday panel shown at the bottom of the calendar
│   │
│   └── styles/          ← CSS files, one per component
│       ├── CalendarWidget.css   ← Layout glue: imports all other CSS files
│       ├── CalendarCard.css     ← Card shadow, hanging pin at the top
│       ├── HeroSection.css      ← Hero image, wave shape, overlay text
│       ├── CalendarGrid.css     ← Day cells, selected range styles, animation
│       ├── NotesSidebar.css     ← Notes title and textarea with ruled lines
│       └── HolidayList.css      ← Horizontal holiday cards and type badges
│
├── .env                 ← Your secret API key (NOT uploaded to GitHub)
├── .env.example         ← Safe template showing which variables are needed
├── package.json         ← Project configuration and list of dependencies
├── vite.config.js       ← Vite configuration file
└── README.md            ← This file you are reading right now!
```

---

## 🧠 How the Code Works (Explained Simply)

### 1. `main.jsx` — The Starting Point
This is the very first file that runs. It connects React to the browser's HTML file and loads the `App` component.

### 2. `App.jsx` — The Root Component
This just renders the `<CalendarWidget />` component. It acts like the main page of the app.

### 3. `CalendarWidget.jsx` — The Brain of the App
This is the most important file. It:
- Stores the **currently viewed month** using React's `useState`
- Stores the user's **selected start and end dates**
- **Reads and saves notes** to the browser using `localStorage`
- **Fetches Indian holidays** from the Calendarific API using `useEffect` whenever the year changes
- Passes data down to child components like `HeroSection`, `CalendarGrid`, `NotesSidebar`, and `HolidayList`
- Also holds `MONTH_DATA` — a simple array of 12 objects, one per month, each having a photo URL, a color, and a season label

### 4. `HeroSection.jsx` — The Top Image Section
- Receives the `theme` and `currentDate` from `CalendarWidget`
- Shows the **background photo**, the **month name**, the **year**, and the **season label**
- Also contains the `<` and `>` navigation buttons for changing months

### 5. `CalendarGrid.jsx` — The Date Grid
- Receives the current date, start date, end date, and `holidayDays` from `CalendarWidget`
- Uses the `date-fns` library to calculate all dates in the current month (plus blank days from the previous/next month to fill the 7-column grid)
- Shows the **highlighted range** between selected dates with a light blue background
- Shows a small **saffron/orange dot** below any date that is a holiday

### 6. `NotesSidebar.jsx` — The Notes Textarea
- A simple textarea component
- The text the user types is sent back up to `CalendarWidget` which saves it to `localStorage`
- Notes are **per month** — changing the month loads that month's saved notes

### 7. `HolidayList.jsx` — The Holiday Panel
- Displayed at the **very bottom** of the calendar, spanning the full width
- Receives the filtered list of holidays from `CalendarWidget` as a prop
- Shows each holiday as a small **horizontal card** with a date badge, holiday name, and type label (National / Festival / Observance)
- Shows a **"Live API"** green badge when data is from Calendarific, or **"Local Data"** grey badge otherwise

---

## 🎨 How the CSS is Organized

All styles are split into separate files — one per component — making it easy to find and understand each part:

| CSS File | What it styles |
|---|---|
| `index.css` | Global font, body background (`#eaeaea` grey), layout of the `#root` element |
| `CalendarCard.css` | The white card shadow (3-layer system) and the decorative hanging pin at the top |
| `HeroSection.css` | The top image area, the wave shape, the overlay text |
| `CalendarGrid.css` | The date number cells, hover effects, holiday dot, selected range colour, page-flip animation |
| `NotesSidebar.css` | The "Notes" heading and the ruled-line textarea |
| `HolidayList.css` | The horizontal holiday card row, date badges, and type label tags |
| `CalendarWidget.css` | Imports all other CSS files and controls the side-by-side body layout |

### Responsive Design (Media Queries)
In `CalendarWidget.css`, we used a **media query** to make the layout responsive:

```css
/* On screens wider than 768px (Desktop) — show side by side */
.calendar-body {
  flex-direction: row;
}

/* On screens smaller than 768px (Mobile) — stack vertically */
@media (max-width: 768px) {
  .calendar-body {
    flex-direction: column-reverse;
  }
}
```

In `HeroSection.css`, the hero image also gets shorter on mobile:

```css
@media (max-width: 768px) {
  .calendar-hero {
    height: 200px; /* Shorter than desktop's 380px */
  }
}
```

---

## ⚙️ How to Run This Project on Your Computer

### Step 0 — Add Calendarific API Key (for live holidays)
The holiday feature uses the **Calendarific API** to load live Indian holidays for any year.

1. Sign up for free at [https://calendarific.com](https://calendarific.com)
2. Copy your API key from the dashboard
3. Open the `.env` file in the project root and replace `your_key_here`:

```
VITE_HOLIDAY_API_KEY=paste_your_actual_key_here
```

> The `.env` file is listed in `.gitignore` — your key will **never** be uploaded to GitHub.

---

### Step 1 — Make sure Node.js is installed
Download and install **Node.js** from: [https://nodejs.org](https://nodejs.org)  
(Choose the LTS version — recommended for most users)

To check if it's already installed, open your Terminal or Command Prompt and type:
```bash
node --version
```
You should see a version number like `v20.0.0` if it is installed.

---

### Step 2 — Download the Project
If you received this as a zip file, extract it to a folder on your computer.

If you are using Git, run:
```bash
git clone <your-repo-link>
```

---

### Step 3 — Open the Project Folder
Open your Terminal / Command Prompt and navigate to the project folder:
```bash
cd path/to/Assesment
```
For example on Windows:
```bash
cd C:\Users\YourName\Desktop\Assesment
```

---

### Step 4 — Install Dependencies
Run this command to download all the required packages (React, Vite, date-fns, etc.):
```bash
npm install
```
This will create a `node_modules` folder automatically. Wait for it to finish.

---

### Step 5 — Start the Development Server
Run this command to start the app locally:
```bash
npm run dev
```

You will see output like this in the terminal:
```
VITE ready in 800ms

➜  Local:   http://localhost:5173/
```

---

### Step 6 — Open in Chrome
Open your browser and go to:
```
http://localhost:5173
```

The calendar app will load and is ready to use! 🎉

---

## 🖱️ How to Use the App

1. **Navigate Months** — Click the `<` (left arrow) or `>` (right arrow) buttons to go to previous or next month
2. **Select a Date Range** — Click any date to choose start. Click another date to choose end. The range will highlight in blue
3. **Reset Selection** — Click any date a third time to reset and start a new selection
4. **Write Notes** — Click the ruled notebook area on the left and start typing. Notes are saved automatically when you type
5. **Change Month Notes** — When you navigate to a different month, the notes area will show that month's saved notes
6. **View Holidays** — Indian holidays appear at the bottom of the calendar as horizontal cards. Orange dots also appear on the calendar grid on holiday dates

---

## 📦 NPM Scripts

| Command | What it does |
|---|---|
| `npm install` | Downloads all required packages |
| `npm run dev` | Starts the local development server at `http://localhost:5173` |
| `npm run build` | Builds the project for deployment (creates a `dist/` folder) |
| `npm run preview` | Preview the built version locally before deploying |

---

## 🌐 Libraries Used (package.json)

### Main Dependencies (needed to run the app)
| Package | Version | Purpose |
|---|---|---|
| `react` | ^19.2.4 | Core React library for building UI |
| `react-dom` | ^19.2.4 | Connects React to the browser DOM |
| `date-fns` | ^4.1.0 | Handles all date calculations (months, days, ranges) |
| `lucide-react` | ^1.7.0 | Provides the arrow icons used in navigation buttons |
| `Calendarific API` | free | Live Indian holiday data for any year (requires API key) |

### Developer Dependencies (only needed during development)
| Package | Purpose |
|---|---|
| `vite` | Fast development server and build tool |
| `@vitejs/plugin-react` | Allows Vite to understand and process React JSX files |
| `eslint` | A code checker that helps find errors |

---

## 👨‍🎓 Notes for College Submission

- This project was built using **React 19** with **Vite 8**
- All CSS is written in **plain Vanilla CSS** — no frameworks like Bootstrap or Tailwind were used
- Responsive design was achieved using **CSS Flexbox** and **Media Queries**
- Monthly notes are stored using the browser's built-in **`localStorage`** API — this means notes persist even after refreshing the page, but they are stored only on your own browser
- Images are loaded from **Picsum Photos** (https://picsum.photos) — a free online image placeholder service, so an internet connection is needed for the photos to load

---

