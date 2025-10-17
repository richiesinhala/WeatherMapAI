# 🌦 WeatherMapAI – AI-Based Weather Insights

WeatherMapAI is a FastAPI + React app that provides weather information and predicts comfort levels using a simple AI model.

## 🚀 Features
- Real-time weather data from OpenWeatherMap API
- AI-based comfort score (0–100)
- Clean modern UI built with React + TailwindCSS
- Simple setup with FastAPI backend

## ⚙️ Setup Instructions

### Backend
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Add your OpenWeatherMap API key to .env
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

## 🧠 AI Model
A basic rule-based model calculates comfort score from temperature, humidity, and wind.

## 🤝 Contributing
Pull requests are welcome! See `CONTRIBUTING.md` for details.

## 📜 License
MIT License
