# 🌦 Weather App (XML API)

A simple and elegant weather web application that fetches and displays weather information for any city entered by the user.  
The app uses a modern glassmorphism UI and is powered by an Express.js backend.

---

## 🚀 Features

- Beautiful and responsive weather UI with smooth animations  
- Real-time weather data fetched via XML API  
- Simple city-based search functionality  
- Node.js + Express.js backend  
- Modular and easy-to-customize front-end and styles  

---

## 🧩 Project Structure

```
weather-app/
│
├── index.html      # Main front-end file
├── style.css       # Styling for the weather UI
├── server.js       # Express backend server
└── algorithms.cpp  # (Optional) C++ file used for algorithm execution (if applicable)
```

> Note: The `server.js` file also supports running C++ code through Node’s `child_process` module.  
> You can modify it to handle API requests instead.

---

## ⚙️ Setup Instructions

### 1. Clone or Download the Project

```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
```

### 2. Install Dependencies

Make sure you have **Node.js** installed. Then run:

```bash
npm install express
```

### 3. Run the Server

```bash
node server.js
```

Server will start at:  
👉 `http://localhost:3000`

---

## 💻 How to Use

1. Open your browser and navigate to `http://localhost:3000`  
2. Enter a **city name** in the search bar  
3. Click **Search** to fetch the weather information  
4. Weather details (like temperature, humidity, etc.) will appear below

---

## 🎨 UI Design Highlights

- Gradient background with soft blur effects  
- Glassmorphism weather card  
- Animated transitions for user interaction  
- Minimalist typography using *Poppins* font

---

## 🧠 Technologies Used

| Layer | Technology |
|-------|-------------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | Node.js, Express.js |
| Extra | C++ Integration (optional) |

---

## 🛠️ Customization

- Update **API logic** in your JavaScript or server file to use any weather API (like OpenWeatherMap or WeatherAPI).
- Modify **style.css** for personalized themes, colors, or animations.

---

## 📜 License

This project is open-source under the [MIT License](LICENSE).
