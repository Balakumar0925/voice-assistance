# 🎤 Voice Assistant with Cohere (ReactJS)

A **voice-powered assistant** built with **ReactJS**, **Cohere Chat API**, and the **Web Speech API**.  
It listens to your speech 🎙️, converts it to text, sends it to **Cohere AI**, and reads the AI’s response aloud 🗣️.

---

## 🚀 Features
- 🎙️ Real-time **speech-to-text** conversion using Web Speech API  
- 🤖 AI-powered responses via **Cohere Chat API**  
- 🗣️ Optional **text-to-speech** playback of AI responses  
- ⚡ Built fully in **ReactJS** (Frontend Only)  
- 🔑 API Key stored in `.env`  

---

## 🛠️ Tech Stack
- **ReactJS**  
- **JavaScript (ES6+)**  
- **Axios** (for API calls)  
- **Cohere Chat API**  
- **Web Speech API** (for voice recognition + speech synthesis)  

---

## 📂 Project Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Balakumar0925/voice-assistance.git
   cd voice-assistant-cohere
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add your Cohere API key**
   - Create a `.env` file in the project root:
     ```env
     REACT_APP_COHERE_API_KEY=your_api_key_here
     ```

   ⚠️ Your API key will be visible in the browser (since this is frontend-only). For production apps, use a backend proxy.

4. **Start the development server**
   ```bash
   npm start
   ```

5. Open in browser → `http://localhost:3000`  

---

## 📝 Usage Example

Core function to call **Cohere Chat API** with Axios:

```javascript
import axios from "axios";

const getAIResponse = async (text) => {
  if (!text || !text.trim()) return;

  const res = await axios.post(
    "https://api.cohere.ai/v1/chat",
    {
      model: "command-a-03-2025",
      messages: [{ role: "user", content: text.trim() }],
      max_tokens: 150,
    },
    {
      headers: {
        Authorization: `BEARER ${process.env.REACT_APP_COHERE_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = res.data;
  const aiText = data?.generations?.[0]?.message?.content;
  console.log("AI Response:", aiText);
};
```

---

## 📸 Screenshots
*(Add screenshots or a demo GIF of speaking → AI responding)*  

---

## 📦 Build for Production
```bash
npm run build
```

---

## 🙌 Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you’d like to change.

---

## 📄 License
This project is licensed under the **MIT License**.
