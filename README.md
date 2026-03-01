# 🎙️ Aura - Intelligent Voice Assistant

Aura is a modern, web-based voice assistant similar to Siri that allows you to interact using natural speech. Built with vanilla JavaScript and the Web Speech API, Aura can understand your voice commands and respond both visually and audibly.

![Aura Demo](https://img.shields.io/badge/Status-Active-success)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

- 🎤 **Voice Recognition** - Uses the Web Speech API to convert speech to text
- 🗣️ **Voice Response** - Speaks responses back to you using speech synthesis
- 🧠 **Smart Commands** - Understands various commands and questions
- 🎨 **Beautiful UI** - Modern, gradient-based design with smooth animations
- ⚡ **Real-time Processing** - Instant response to your voice commands
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🌐 **No Backend Required** - Runs entirely in the browser

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Edge, Safari, or Firefox)
- Microphone access
- HTTPS connection (required for Web Speech API) or localhost

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Aura.git
   cd Aura
   ```

2. **Open the application**
   
   Simply open `index.html` in your web browser, or use a local server:
   
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (with http-server)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Allow microphone access**
   
   When prompted, allow the browser to access your microphone.

4. **Start talking!**
   
   Click the microphone button and start speaking to Aura.

## 💬 What Can Aura Do?

Aura can respond to various types of commands:

### Time & Date
- "What time is it?"
- "What's the date today?"
- "What day is it?"

### Greetings & Conversation
- "Hello" / "Hi"
- "How are you?"
- "Who are you?"
- "What's your name?"

### Math Operations
- "What is 5 plus 3?"
- "10 minus 4"
- "6 times 7"

### Entertainment
- "Tell me a joke"
- "Say something funny"

### General
- "Help" - Get information about what Aura can do
- "Thank you"
- "Goodbye"

## 🛠️ Technical Details

### Technologies Used

- **HTML5** - Structure and semantic markup
- **CSS3** - Styling with gradients, animations, and responsive design
- **JavaScript (ES6+)** - Core functionality and Web APIs
- **Web Speech API** - Speech recognition and synthesis

### Browser Compatibility

| Browser | Speech Recognition | Speech Synthesis |
|---------|-------------------|------------------|
| Chrome  | ✅ Yes            | ✅ Yes           |
| Edge    | ✅ Yes            | ✅ Yes           |
| Safari  | ✅ Yes            | ✅ Yes           |
| Firefox | ⚠️ Partial        | ✅ Yes           |

**Note:** The Web Speech API requires a secure context (HTTPS) or localhost to function.

### Project Structure

```
Aura/
│
├── index.html      # Main HTML structure
├── app.js          # JavaScript logic and Web Speech API integration
├── styles.css      # Styling and animations
└── README.md       # Documentation
```

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
    /* ... more colors */
}
```

### Adding New Commands

Add new command patterns in the `generateResponse()` method in `app.js`:

```javascript
if (command.includes('your keyword')) {
    return "Your response here";
}
```

### Changing Voice Settings

Modify voice parameters in the `speak()` method:

```javascript
utterance.rate = 1.0;   // Speed (0.1 to 10)
utterance.pitch = 1.0;  // Pitch (0 to 2)
utterance.volume = 1.0; // Volume (0 to 1)
```

## 🐛 Known Issues & Limitations

- Speech recognition requires an active internet connection in most browsers
- Accuracy depends on microphone quality and ambient noise
- Some browsers may have limited Web Speech API support
- Language support varies by browser and operating system

## 🔮 Future Enhancements

- [ ] Multiple language support
- [ ] Integration with external APIs (weather, news, etc.)
- [ ] Voice command history
- [ ] Custom wake word
- [ ] Settings panel for voice customization
- [ ] Conversation context awareness
- [ ] Plugin system for extensibility
- [ ] Dark/light theme toggle

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2026 Aura

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

- Web Speech API documentation from MDN
- Inspiration from Siri, Google Assistant, and Alexa
- Icons from SVG collections

## 📧 Contact

Have questions or suggestions? Feel free to open an issue or reach out!

---

Made with ❤️ by the Aura team

**Happy talking! 🎤**
