# 🚀 Ahmed Farhat - Full Stack Developer Portfolio

> A cutting-edge, cyberpunk-themed portfolio website showcasing 3+ years of experience in Full Stack Development, Network Engineering, and Data Analysis.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)

## 👨‍💻 About

I'm **Ahmed Farhat**, a passionate Full Stack Developer and Network Engineer currently pursuing my degree in Information Technology at Borg El Arab Technological University. With 3+ years of hands-on experience, I specialize in:

- 🌐 **Web Development** - Building scalable, responsive web applications
- 📊 **Data Analysis** - Extracting insights from complex datasets
- 🔐 **Network Engineering** - Designing and securing network infrastructures (CCNA Certified)
- 💾 **Database Management** - SQL optimization and design

## ✨ Features

### 🎨 **Stunning Cyberpunk Design**
- Unique glitch effects and animations
- Matrix rain background
- Neon color scheme with cyan, magenta, and yellow accents
- Custom cursor trail effect

### 🌓 **Dark/Light Theme**
- Seamless theme switching
- Persisted preferences
- Optimized for both modes

### 📱 **Fully Responsive**
- Mobile-first design
- Tablet and desktop optimized
- Touch-friendly interactions

### ⚡ **Performance Optimized**
- Fast load times
- Smooth animations (60 FPS)
- Lazy loading
- Code splitting

### 🛠️ **Advanced Features**
- TypeScript for type safety
- Analytics tracking
- Performance monitoring
- Local storage management
- Toast notifications
- Keyboard shortcuts (Alt + 1-6 for navigation, Alt + T for theme)

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3/SCSS** - Advanced styling with animations
- **JavaScript (ES6+)** - Modern vanilla JS
- **TypeScript** - Type-safe code
- **Bootstrap 5** - Responsive grid system

### Programming Languages
- ☕ **Java** - 85% proficiency
- 🐍 **Python** - 90% proficiency
- ⚙️ **C++** - 80% proficiency
- 🔵 **C** - 75% proficiency

### Web Technologies
- ⚛️ **React.js** - 85% proficiency
- 📘 **TypeScript** - 82% proficiency
- 🎨 **Bootstrap** - 90% proficiency

### Data & Database
- 🗄️ **SQL** - 85% proficiency
- 📊 **Data Analysis** - 83% proficiency

### Networking & Systems
- 🌐 **CCNA** - 88% proficiency (Certified)
- 🐧 **Linux** - 86% proficiency

## 📂 Project Structure

```
portfolio/
├── portfolio.html                 # Main HTML file
├── portfolio-styles.css          # Compiled CSS
├── portfolio-script.js           # Main JavaScript
├── portfolio-app.ts              # TypeScript advanced features
└── README.md                     # Documentation
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools required!

### Installation

1. **Clone or Download**
   ```bash
   git clone https://github.com/ahmedfarhat/portfolio.git
   cd portfolio
   ```

2. **Open in Browser**
   ```bash
   # Simply open portfolio.html in your browser
   open portfolio.html
   # or
   start portfolio.html
   # or double-click the file
   ```

3. **For Development**
   ```bash
   # Use any local server
   python -m http.server 8000
   # or
   npx serve
   ```

## 📱 Sections

### 1. **Home** 🏠
- Hero section with animated typing effect
- Quick stats (3+ years experience, 50+ projects, 8+ technologies)
- Call-to-action buttons
- Social media links
- Code window preview

### 2. **About** 👤
- Professional profile
- Education details (Borg El Arab Technological University)
- Terminal-style bio
- Floating tech icons
- Current status

### 3. **Skills** 💪
Organized by categories:
- **Programming Languages**: Java, Python, C++, C
- **Web Development**: JavaScript, TypeScript, React, Bootstrap
- **Data & Database**: SQL, Data Analysis
- **Networking & Systems**: CCNA, Linux

Each skill shows proficiency percentage with animated progress bars.

### 4. **Projects** 🚀
Featured projects include:
- **E-Commerce Platform** - Full Stack (React, Node.js, MongoDB)
- **Data Analytics Dashboard** - Analytics (Python, Pandas, Plotly)
- **Network Monitoring System** - DevOps (Python, Linux, Docker)
- **Social Media Platform** - Full Stack (React, TypeScript, Firebase)
- **Task Management System** - SaaS (React, Redux, PostgreSQL)
- **ML Prediction Model** - Machine Learning (Python, TensorFlow)

Filterable by category: All, Web Dev, Data Analysis, Networking

### 5. **Experience** 💼
Timeline showcasing:
- **Full Stack Developer** - Freelance (2021 - Present)
- **Network Engineer Intern** - Tech Solutions Co. (2022 - 2023)
- **CCNA Certification** - Cisco (2023)
- **Education** - Borg El Arab Technological University (2021 - 2025)

### 6. **Contact** 📧
- Contact form with validation
- Direct contact information
- Social media links (GitHub, LinkedIn, Twitter)
- Available for work status

## 🎨 Color Palette

### Cyberpunk Theme
```css
--primary-cyan: #00f3ff       /* Main accent color */
--primary-magenta: #ff006e    /* Secondary accent */
--primary-yellow: #ffbe0b     /* Tertiary accent */
--secondary-purple: #8338ec   /* Gradient color */
--secondary-green: #3ddc84    /* Success color */
--bg-dark: #0a0e27            /* Dark background */
--bg-darker: #050816          /* Darker background */
--bg-card: #151933            /* Card background */
```

## 🎯 Key Features Explained

### Glitch Effect
The name and logo use a custom glitch animation effect inspired by cyberpunk aesthetics.

### Matrix Rain
Animated background with digital rain effect reminiscent of The Matrix.

### Typing Effect
Dynamic typing animation cycling through: "Full Stack Developer", "Network Engineer", "Data Analyst", "Problem Solver"

### Smooth Animations
All elements use hardware-accelerated CSS animations for 60 FPS performance.

### Intersection Observer
Content animates into view as you scroll for a more engaging experience.

### Analytics Tracking
Built-in analytics system tracks:
- Page views
- Button clicks
- Form submissions
- User interactions

## ⌨️ Keyboard Shortcuts

- `Alt + 1` - Navigate to Home
- `Alt + 2` - Navigate to About
- `Alt + 3` - Navigate to Skills
- `Alt + 4` - Navigate to Projects
- `Alt + 5` - Navigate to Experience
- `Alt + 6` - Navigate to Contact
- `Alt + T` - Toggle Theme

## 📊 Performance

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 2.5s
- **Lighthouse Score**: 95+
- **Animation FPS**: 60
- **Page Size**: < 500KB

## 🔧 Customization

### Change Colors
Edit CSS variables in `portfolio-styles.css`:
```css
:root {
  --primary-cyan: #00f3ff;      /* Your primary color */
  --primary-magenta: #ff006e;   /* Your secondary color */
  /* ... */
}
```

### Add Projects
Edit the projects array in `portfolio-script.js`:
```javascript
const projects = [
  {
    title: 'Your Project',
    description: 'Description here',
    category: 'web',
    technologies: ['Tech1', 'Tech2']
  }
];
```

### Update Skills
Modify skill percentages in HTML:
```html
<div class="skill-progress" style="--progress: 90%"></div>
```

## 🐛 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (limited support)

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact

**Ahmed Farhat**

- 📧 Email: ahmed.farhat@example.com
- 📱 Phone: +20 123 456 7890
- 📍 Location: Alexandria, Egypt
- 💼 LinkedIn: [linkedin.com/in/ahmedfarhat](https://linkedin.com)
- 🐙 GitHub: [github.com/ahmedfarhat](https://github.com)
- 🐦 Twitter: [@ahmedfarhat](https://twitter.com)

## 🙏 Acknowledgments

- Font Awesome for amazing icons
- Google Fonts (Orbitron, Rajdhani, Fira Code)
- Bootstrap team for the grid system
- Inspiration from cyberpunk and tech aesthetics

## 📈 Future Enhancements

- [ ] Add blog section
- [ ] Integrate with CMS
- [ ] Add more project case studies
- [ ] Multi-language support (Arabic/English)
- [ ] PWA support
- [ ] Dark mode improvements
- [ ] Animation performance optimization
- [ ] Add unit tests

---

<div align="center">

### 💻 Built with passion by Ahmed Farhat

**Full Stack Developer | Network Engineer | Data Analyst**

*Crafting the future, one line of code at a time*

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com)
[![Portfolio](https://img.shields.io/badge/Portfolio-00f3ff?style=for-the-badge&logo=react&logoColor=white)](https://portfolio.com)

⭐ Star this repo if you like it!

</div>

---

© 2024 Ahmed Farhat. Made with ❤️ and ☕ in Egypt.
