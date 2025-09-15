# Daniel Nzioki Musyoka - Personal Website

A modern, responsive personal branding website showcasing Daniel's expertise as a Data Scientist & AI Professional.

## 🚀 Features

- **Dark Theme with Green Neon Design**: Futuristic cyberpunk aesthetic
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile
- **Interactive Animations**: Hover effects, glowing elements, and smooth transitions
- **Multiple Sections**: Home, Bio, Portfolio, and Elevator Pitch pages
- **Modern Tech Stack**: React, TypeScript, Tailwind CSS, and Vite

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful icons
- **shadcn/ui** - High-quality components

## 📦 Installation & Setup

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn

### Local Development

1. **Clone and navigate to the project**
   ```bash
   # If you have the files locally, navigate to the project directory
   cd daniel-personal-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## 🌐 Deploy to Netlify

### Option 1: Drag & Drop (Easiest)

1. Run `npm run build` to create the `dist` folder
2. Go to [Netlify](https://app.netlify.com/)
3. Drag and drop the `dist` folder to Netlify

### Option 2: Git-based Deployment (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/daniel-personal-website.git
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify](https://app.netlify.com/)
   - Click "New site from Git"
   - Connect your GitHub repository
   - Build settings will be auto-detected from `netlify.toml`

### Option 3: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

## 📁 Project Structure

```
src/
├── components/
│   └── ui/          # shadcn/ui components
├── lib/
│   └── utils.ts     # Utility functions
├── App.tsx          # Main application component
├── main.tsx         # React entry point
└── index.css        # Global styles

public/              # Static assets
dist/               # Built files (after npm run build)
```

## 🎨 Customization

### Colors
The website uses a green neon color scheme. To customize colors, modify the CSS variables in `src/index.css` or update the Tailwind classes in the components.

### Content
All content is in `src/App.tsx`. Update the text, links, and information to match your personal details.

### Animations
The website includes various animations and effects. You can modify or add new animations by updating the Tailwind classes.

## 📱 Responsive Design

The website is fully responsive and tested on:
- Desktop (1920px and above)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🔧 Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own use!

---

Built with ❤️ by Daniel Nzioki Musyoka