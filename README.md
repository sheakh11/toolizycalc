# Toolizy - Financial Calculators

![Toolizy Banner](https://via.placeholder.com/1200x300/667eea/ffffff?text=Toolizy+Financial+Calculators)

## 🎯 Overview

**Toolizy** is a professional collection of financial calculators designed to help users make informed financial decisions. Built with modern web technologies and optimized for GitHub Pages deployment.

### ✨ Features

- 🏠 **Mortgage Calculator** - Calculate monthly payments, total interest, and loan breakdown
- 💰 **Income Tax Calculator** - Estimate federal income tax based on 2024 tax brackets
- 💳 **Personal Loan Calculator** - Determine loan payments and total cost
- 🎯 **Retirement Planning Calculator** - Plan for retirement with compound interest projections

### 🌐 Bilingual Support
- Default: English
- Full support for Arabic (RTL layout)
- Seamless language switching

### 🎨 Design Highlights
- Premium glassmorphism UI
- Modern gradient color schemes
- Smooth animations and transitions
- Fully responsive design
- Dark theme optimized

## 🚀 Live Demo

Visit the live application: [Toolizy Financial Calculators](https://yourusername.github.io/toolizycalc)

## 📦 Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with custom properties
- **JavaScript (ES6+)** - Calculator logic and interactivity
- **Google Fonts (Inter)** - Premium typography

## 🛠️ Installation & Deployment on GitHub Pages

### Method 1: Direct Upload

1. **Create a New Repository**
   - Go to GitHub and create a new repository named `toolizycalc`
   - Make it public (required for GitHub Pages)

2. **Upload Files**
   - Upload the following files to your repository:
     - `index.html`
     - `style.css`
     - `script.js`
     - `README.md`

3. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Under "Source", select: `main` branch and `/ (root)` folder
   - Click "Save"
   - Your site will be published at: `https://yourusername.github.io/toolizycalc/`

### Method 2: Git Command Line

```bash
# Clone your repository
git clone https://github.com/yourusername/toolizycalc.git
cd toolizycalc

# Copy all project files to this directory
# (index.html, style.css, script.js, README.md)

# Add and commit files
git add .
git commit -m "Initial commit: Toolizy Financial Calculators"

# Push to GitHub
git push origin main

# Enable GitHub Pages through repository settings
```

### Method 3: GitHub Desktop

1. Open GitHub Desktop
2. Clone your repository or create a new one
3. Add all project files to the repository folder
4. Commit changes with a descriptive message
5. Push to origin
6. Enable GitHub Pages in repository settings

## 📁 Project Structure

```
toolizycalc/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and design
├── script.js           # Calculator logic and interactivity
└── README.md           # Documentation
```

## 🧮 Calculator Details

### 1. Mortgage Calculator
**Formula:** Monthly Payment = P * [r(1+r)^n] / [(1+r)^n - 1]
- Calculates principal & interest
- Includes property tax and insurance
- Shows total interest and payment breakdown

### 2. Income Tax Calculator
- Uses 2024 US Federal Tax Brackets
- Supports all filing statuses:
  - Single
  - Married Filing Jointly
  - Married Filing Separately
  - Head of Household
- Accounts for deductions and tax credits
- Calculates effective tax rate

### 3. Personal Loan Calculator
- Accurate amortization formula
- Includes origination fees
- Calculates APR
- Shows total interest and cost

### 4. Retirement Planning Calculator
**Formula:** FV = PV(1+r)^n + PMT * [((1+r)^n - 1) / r]
- Future value projections
- Compound interest calculations
- Inflation-adjusted values
- Total contributions vs. growth breakdown

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --secondary: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    --accent: #f6ad55;
    /* ... more variables */
}
```

### Adding More Languages

1. Add data attributes to HTML elements:
```html
<span data-en="English Text" data-ar="النص العربي" data-fr="Texte Français">
```

2. Update the language toggle function in `script.js`

### Modifying Tax Brackets

Update the `brackets` object in the `calculateTax()` function in `script.js` with your country's tax brackets.

## 📱 Responsive Design

Toolizy is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔍 SEO Optimized

- Proper meta tags
- Semantic HTML5 structure
- Optimized heading hierarchy
- Fast loading times

## 👨‍💻 Author

**Dr.Adam**
- Designer and Developer of Toolizy
- Specialized in financial web applications

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📞 Support

For questions or support, please open an issue in the GitHub repository.

## 🙏 Acknowledgments

- Google Fonts for typography
- Modern web design principles
- Financial calculation standards

---

**Made with ❤️ by Dr.Adam | © 2024 Toolizy - All Rights Reserved**
