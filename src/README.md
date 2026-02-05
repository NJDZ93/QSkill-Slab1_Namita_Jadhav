# TextTools – React Utility Applications

TextTools is a frontend web application built using **React** and **Tailwind CSS** as part of the **QSkill Front-End Development Internship**.  
The project includes two utility tools implemented using modern React practices and client-side routing, featuring enhanced UI/UX with dark mode support.

---

## 🚀 Features

### 🔹 Smart Translator
- Translate English text into **7+ languages** (Hindi, Spanish, French, German, Korean, Arabic, Marathi)
- Uses **RapidAPI Google Translator** for accurate translations
- Real-time character and word count
- **Copy translated text** with visual feedback
- **Dark/Light mode** toggle with smooth transitions
- **Loading states** with spinners during translation
- Gradient UI elements with backdrop blur effects
- Fully responsive design for all devices

### 🔹 Random String Generator
- Generate secure random strings of **custom length (4-32)**
- Configurable character sets:
  - Uppercase letters (A-Z)
  - Lowercase letters (a-z)
  - Numbers (0-9)
- Interactive **range slider with markers**
- **One-click copy** functionality
- **Dark/Light mode** with consistent theme
- Modern glass-morphism card design
- Visual feedback for all interactions

---

## 🌟 New Enhancements

### 🎨 UI/UX Improvements
- **Dual theme support** (Day/Night modes) with seamless transitions
- **Gradient text effects** for headings
- **Glass-morphism design** with backdrop blur
- **Enhanced shadows** and depth effects
- **Smooth animations** (300ms transitions)
- **Consistent color scheme** across both tools

### 🔧 Technical Features
- **Accessibility optimized** (ARIA labels, focus states)
- **Mobile-first responsive design**
- **Interactive visual feedback** for all actions
- **Character/word count** for translations
- **Mock API implementation** for development testing
- **Clean, modular code** structure

---

## 🛠️ Tech Stack

- **React** (Functional components with hooks)
- **Tailwind CSS** (Utility-first styling)
- **React Router DOM** (Client-side routing)
- **RapidAPI Google Translator** (Translation service)
- **JavaScript ES6+** (Modern syntax)
- **CSS Transitions** (Smooth animations)

---

## 📱 Application Screenshots

### Translator Interface
```
# Translate with Ease
Enter English text and instantly translate it to your favourite language

**EN**  
hi i am namita  

**Marathi**  
हाय मी निमित्त आहे  

**Copy**

14 characters • 4 words
16 characters • 3 words

**Translate Now** / **Translating...**
```

### Random String Generator
```
# Random String Generator
Generate secure random strings instantly

**Generated String**
Gk7nPq2R

**Length: 12**
4 • 8 • 12 • 16 • 20 • 24 • 28 • 32

**Character Types**
✓ Uppercase (A-Z)
✓ Lowercase (a-z)
✓ Numbers (0-9)

**Generate String**
```

---



3. Set up RapidAPI key for Translator
   - Get API key from [RapidAPI Google Translator](https://rapidapi.com/googlecloud/api/google-translate1)
   - Replace in Translator component:
   ```javascript
   "x-rapidapi-key": "298a2213fbmsh633deb74307f0f4p19ec9bjsn2fd72ed1aaed"
   ```

4. Run the application
```bash
npm start
```

---


---

## 🎯 Key Functionalities

### Translator
- **Language Selection**: Dropdown with 7 languages
- **API Integration**: Real-time translation via RapidAPI
- **State Management**: Loading, error, and success states
- **Clipboard Integration**: One-click copy with feedback
- **Theme Switching**: Dynamic day/night mode

### Random String Generator
- **Custom Length**: Slider with 4-32 character range
- **Character Customization**: Toggle character types
- **Secure Generation**: Cryptographically random strings
- **Instant Generation**: Real-time string generation
- **Theme Consistency**: Matches translator theme

---

## 🚀 Performance Features

- **Optimized API Calls**: Efficient translation requests
- **Lazy Loading**: Component-based code splitting
- **Minimal Dependencies**: Lightweight build
- **Fast UI Updates**: State-driven re-renders
- **Browser Compatibility**: Works on modern browsers

---

## 📱 Responsive Design

- **Mobile First**: Optimized for small screens
- **Tablet Friendly**: Adaptive layouts
- **Desktop Optimized**: Full-featured on large screens
- **Touch Friendly**: Large interactive elements

---



## 🌈 Theme Customization

Both components feature:
- **Day Mode**: Light gradients (blue-50 to indigo-100)
- **Night Mode**: Dark gradients (gray-900 to gray-800)
- **Accent Colors**: Consistent blue-600 to purple-600 gradients
- **Transition Effects**: 300ms smooth theme switching

---

## 📈 Future Enhancements

Planned features for future updates:
1. **More Languages**: Expand translation support
2. **History Feature**: Save previous translations/strings
3. **Export Options**: Download strings/translations as files
4. **Advanced Settings**: Font size, animation speed
5. **Voice Input**: Speech-to-text for translator
6. **String Patterns**: Custom string formats
7. **API Fallback**: Multiple translation service support

---

## 🤝 Contribution

This project was developed as part of the QSkill Front-End Development Internship, showcasing modern React practices, API integration, and responsive design principles.

---

## 📄 License

Educational project developed for internship purposes.

---

**Note**: The translator uses RapidAPI's Google Translator which may have usage limits. For production use, consider obtaining a dedicated API key with appropriate quota.