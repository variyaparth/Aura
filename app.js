// Aura Voice Assistant
class AuraAssistant {
    constructor() {
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.isListening = false;
        this.conversationHistory = [];
        
        this.initElements();
        this.initSpeechRecognition();
        this.initEventListeners();
    }

    initElements() {
        this.micButton = document.getElementById('micButton');
        this.statusIndicator = document.getElementById('statusIndicator');
        this.responseDisplay = document.getElementById('responseDisplay');
        this.transcriptBox = document.getElementById('transcriptBox');
        this.transcript = document.getElementById('transcript');
        this.clearBtn = document.getElementById('clearBtn');
        this.settingsBtn = document.getElementById('settingsBtn');
    }

    initSpeechRecognition() {
        // Check for browser support
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
            this.showResponse("Sorry, your browser doesn't support speech recognition.");
            return;
        }

        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';

        this.recognition.onstart = () => {
            this.isListening = true;
            this.updateUI('listening');
            this.transcript.textContent = 'Listening...';
        };

        this.recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript + ' ';
                } else {
                    interimTranscript += transcript;
                }
            }

            this.transcript.textContent = finalTranscript || interimTranscript;

            if (finalTranscript) {
                this.processCommand(finalTranscript.trim());
            }
        };

        this.recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            this.isListening = false;
            this.updateUI('idle');
            
            if (event.error === 'no-speech') {
                this.transcript.textContent = "I didn't hear anything. Try again.";
            } else if (event.error === 'not-allowed') {
                this.showResponse("Please allow microphone access to use voice features.");
            } else {
                this.transcript.textContent = `Error: ${event.error}`;
            }
        };

        this.recognition.onend = () => {
            this.isListening = false;
            this.updateUI('idle');
        };
    }

    initEventListeners() {
        this.micButton.addEventListener('click', () => {
            if (this.isListening) {
                this.stopListening();
            } else {
                this.startListening();
            }
        });

        this.clearBtn.addEventListener('click', () => {
            this.clearHistory();
        });

        this.settingsBtn.addEventListener('click', () => {
            this.showSettings();
        });
    }

    startListening() {
        if (!this.recognition) {
            this.showResponse("Speech recognition is not available.");
            return;
        }
        
        try {
            this.recognition.start();
        } catch (error) {
            console.error('Error starting recognition:', error);
        }
    }

    stopListening() {
        if (this.recognition) {
            this.recognition.stop();
        }
    }

    updateUI(state) {
        this.micButton.classList.remove('listening', 'speaking');
        this.statusIndicator.classList.remove('listening', 'speaking');
        
        if (state === 'listening') {
            this.micButton.classList.add('listening');
            this.statusIndicator.classList.add('listening');
        } else if (state === 'speaking') {
            this.micButton.classList.add('speaking');
            this.statusIndicator.classList.add('speaking');
        }
    }

    processCommand(command) {
        console.log('Processing command:', command);
        this.conversationHistory.push({ type: 'user', text: command });
        
        const response = this.generateResponse(command.toLowerCase());
        this.showResponse(response);
        this.speak(response);
        
        this.conversationHistory.push({ type: 'assistant', text: response });
    }

    generateResponse(command) {
        // Time-based responses
        if (command.includes('time') || command.includes('what time')) {
            const now = new Date();
            return `It's ${now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}.`;
        }

        // Date-based responses
        if (command.includes('date') || command.includes('what day') || command.includes('today')) {
            const now = new Date();
            return `Today is ${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.`;
        }

        // Greetings
        if (command.includes('hello') || command.includes('hi ') || command === 'hi' || command.includes('hey')) {
            return "Hello! How can I help you today?";
        }

        if (command.includes('how are you')) {
            return "I'm doing great! Thanks for asking. How can I assist you?";
        }

        // Name questions
        if (command.includes('your name') || command.includes('who are you')) {
            return "I'm Aura, your intelligent voice assistant.";
        }

        // Weather (mock)
        if (command.includes('weather')) {
            return "I don't have access to real-time weather data yet, but I'm working on it!";
        }

        // Math operations
        const mathResult = this.handleMathQuery(command);
        if (mathResult !== null) {
            return mathResult;
        }

        // Open websites
        if (command.includes('open ')) {
            const websiteResult = this.handleWebsiteOpen(command);
            if (websiteResult) {
                return websiteResult;
            }
        }

        // Help
        if (command.includes('help') || command.includes('what can you do')) {
            return "I can tell you the time, date, do math, open websites, answer questions, and have a conversation with you. Try asking me something!";
        }

        // Goodbye
        if (command.includes('bye') || command.includes('goodbye')) {
            return "Goodbye! Have a great day!";
        }

        // Thank you
        if (command.includes('thank')) {
            return "You're welcome! Happy to help.";
        }

        // Jokes
        if (command.includes('joke') || command.includes('funny')) {
            const jokes = [
                "Why don't scientists trust atoms? Because they make up everything!",
                "What do you call a fake noodle? An impasta!",
                "Why did the scarecrow win an award? He was outstanding in his field!",
                "What do you call a bear with no teeth? A gummy bear!",
                "Why don't eggs tell jokes? They'd crack each other up!"
            ];
            return jokes[Math.floor(Math.random() * jokes.length)];
        }

        // Default response
        return "I heard you say: " + command + ". I'm still learning, but I'll get better at understanding you!";
    }

    handleMathQuery(command) {
        // Handle direct math expressions like "calculate 5 + 3" or "what is 10 times 5"
        let expression = command;
        
        // Remove common phrases
        expression = expression.replace(/what is|what's|calculate|compute|solve|equals|equal to/gi, '').trim();
        
        // Convert word operators to symbols
        expression = expression.replace(/\bplus\b|\badd\b/gi, '+');
        expression = expression.replace(/\bminus\b|\bsubtract\b/gi, '-');
        expression = expression.replace(/\btimes\b|\bmultiplied by\b|\bmultiply\b/gi, '*');
        expression = expression.replace(/\bdivided by\b|\bdivide\b/gi, '/');
        expression = expression.replace(/\bpower of\b|\bto the power of\b|\bexponent\b/gi, '**');
        expression = expression.replace(/\bsquared\b/gi, '**2');
        expression = expression.replace(/\bcubed\b/gi, '**3');
        expression = expression.replace(/\bpercent of\b/gi, '* 0.01 *');
        
        // Handle special functions
        if (command.includes('square root')) {
            const num = command.match(/(\d+\.?\d*)/);
            if (num) {
                const result = Math.sqrt(parseFloat(num[0]));
                return `The square root of ${num[0]} is ${result}.`;
            }
        }
        
        if (command.includes('factorial')) {
            const num = command.match(/(\d+)/);
            if (num) {
                const n = parseInt(num[0]);
                if (n <= 20) { // Prevent overflow
                    const result = this.factorial(n);
                    return `${n} factorial is ${result}.`;
                } else {
                    return "That number is too large for factorial calculation.";
                }
            }
        }
        
        // Try to evaluate the expression
        try {
            // Remove all non-math characters except numbers, operators, dots, and parentheses
            expression = expression.replace(/[^0-9+\-*/.() ]/g, '');
            expression = expression.trim();
            
            // Check if there's actually a valid expression
            if (expression && /[\d)][\s]*[+\-*\/][\s]*[\d(]/.test(expression)) {
                // Safely evaluate the expression
                const result = this.evaluateExpression(expression);
                
                if (result !== null && !isNaN(result)) {
                    // Format the result nicely
                    const formattedResult = Number.isInteger(result) ? result : result.toFixed(2);
                    return `The answer is ${formattedResult}.`;
                }
            }
        } catch (error) {
            console.error('Math evaluation error:', error);
        }
        
        return null; // Not a math query or couldn't evaluate
    }

    evaluateExpression(expr) {
        try {
            // Create a safer evaluation using Function constructor
            // This is safer than eval() but still be cautious
            const sanitized = expr.replace(/[^0-9+\-*/.() ]/g, '');
            
            // Use Function constructor for safer evaluation
            const result = new Function('return ' + sanitized)();
            
            return result;
        } catch (error) {
            return null;
        }
    }

    factorial(n) {
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    handleWebsiteOpen(command) {
        // Remove "open" and extract website name
        let websiteName = command.replace(/open|website|site/gi, '').trim();
        
        // Common website mappings
        const websiteMap = {
            'instagram': 'https://www.instagram.com',
            'youtube': 'https://www.youtube.com',
            'google': 'https://www.google.com',
            'facebook': 'https://www.facebook.com',
            'twitter': 'https://www.twitter.com',
            'x': 'https://www.x.com',
            'instagram': 'https://www.instagram.com',
            'linkedin': 'https://www.linkedin.com',
            'github': 'https://www.github.com',
            'reddit': 'https://www.reddit.com',
            'amazon': 'https://www.amazon.com',
            'netflix': 'https://www.netflix.com',
            'gmail': 'https://mail.google.com',
            'maps': 'https://maps.google.com',
            'drive': 'https://drive.google.com',
            'spotify': 'https://www.spotify.com',
            'twitch': 'https://www.twitch.tv',
            'tiktok': 'https://www.tiktok.com',
            'wikipedia': 'https://www.wikipedia.org',
            'whatsapp': 'https://web.whatsapp.com',
            'discord': 'https://discord.com',
            'stack overflow': 'https://stackoverflow.com',
            'medium': 'https://medium.com',
            'pinterest': 'https://www.pinterest.com',
            'yahoo': 'https://www.yahoo.com',
            'bing': 'https://www.bing.com',
            'news': 'https://news.google.com',
            'weather': 'https://weather.com'
        };
        
        // Check if it's a known website
        let url = null;
        for (const [key, value] of Object.entries(websiteMap)) {
            if (websiteName.includes(key)) {
                url = value;
                websiteName = key.charAt(0).toUpperCase() + key.slice(1);
                break;
            }
        }
        
        // If not found, try to construct URL from the name
        if (!url) {
            // Clean up the website name
            websiteName = websiteName.replace(/\s+/g, '');
            
            if (websiteName) {
                // Check if it already has http/https
                if (websiteName.startsWith('http://') || websiteName.startsWith('https://')) {
                    url = websiteName;
                } 
                // Check if it has .com, .org, etc.
                else if (websiteName.includes('.')) {
                    url = 'https://' + websiteName;
                }
                // Assume .com
                else {
                    url = 'https://www.' + websiteName + '.com';
                }
            }
        }
        
        if (url) {
            try {
                window.open(url, '_blank');
                return `Opening ${websiteName} for you.`;
            } catch (error) {
                return `Sorry, I couldn't open ${websiteName}.`;
            }
        }
        
        return null;
    }

    showResponse(text) {
        this.responseDisplay.innerHTML = `<p class="response-text">${text}</p>`;
        this.responseDisplay.classList.add('show');
    }

    speak(text) {
        // Cancel any ongoing speech
        this.synthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;
        
        utterance.onstart = () => {
            this.updateUI('speaking');
        };

        utterance.onend = () => {
            this.updateUI('idle');
        };

        // Try to use a more natural voice if available
        const voices = this.synthesis.getVoices();
        const preferredVoice = voices.find(voice => 
            voice.name.includes('Samantha') || 
            voice.name.includes('Female') ||
            voice.name.includes('Google US English')
        );
        
        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }

        this.synthesis.speak(utterance);
    }

    clearHistory() {
        this.conversationHistory = [];
        this.transcript.textContent = '';
        this.responseDisplay.innerHTML = '<p class="greeting">History cleared! Ready for a new conversation.</p>';
        console.log('Conversation history cleared');
    }

    showSettings() {
        alert('Settings panel coming soon! You can adjust voice speed, language, and more.');
    }
}

// Initialize Aura when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const aura = new AuraAssistant();
    console.log('Aura initialized');
    
    // Load voices (some browsers need this)
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = () => {
            speechSynthesis.getVoices();
        };
    }
});
// ...existing code...
function processCommand(command) {
    // Add new commands here:
    
    // Weather (would need API)
    if (command.includes('weather')) {
        return "I'll need a weather API to check that for you.";
    }
    
    // Open websites
    if (command.includes('open youtube')) {
        window.open('https://youtube.com', '_blank');
        return "Opening YouTube for you.";
    }
    
    // Web search
    if (command.includes('search for')) {
        const query = command.replace('search for', '').trim();
        window.open(`https://google.com/search?q=${query}`, '_blank');
        return `Searching for ${query}`;
    }
    
    // ...existing code...
}