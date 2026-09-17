# Next.js

A modern Next.js 15 application built with TypeScript and Tailwind CSS.

## Demo en GitHub Pages con Gemini

La versiÃ³n de GitHub Pages es una exportaciÃ³n completamente estÃ¡tica. Para esta
demostraciÃ³n temporal, el navegador llama directamente a Gemini y la clave queda
visible en los archivos JavaScript publicados.

1. En GitHub abre `Settings > Secrets and variables > Actions`.
2. Crea un **Repository secret** llamado `GEMINI_API_KEY` con la clave temporal.
3. Abre `Settings > Pages` y selecciona **GitHub Actions** como fuente.
4. EnvÃ­a los cambios a la rama `main` o ejecuta manualmente el workflow
   `Deploy to GitHub Pages`.
5. Al terminar la exposiciÃ³n, revoca la clave en Google AI Studio y elimina el
   secreto del repositorio.

No escribas la clave directamente en el cÃ³digo ni en `.env.example`. El workflow
la inyecta durante el build; aunque GitHub oculta el secreto en sus logs, la clave
resultante sÃ­ es visible para cualquier visitante de la demo.

## 🚀 Features

- **Next.js 15** - Latest version with improved performance and features
- **React 19** - Latest React version with enhanced capabilities
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development

## 🛠️ Installation

1. Install dependencies:
  ```bash
  npm install
  # or
  yarn install
  ```

2. Start the development server:
  ```bash
  npm run dev
  # or
  yarn dev
  ```
3. Open [http://localhost:4028](http://localhost:4028) with your browser to see the result.

## 📁 Project Structure

```
nextjs/
├── public/             # Static assets
├── src/
│   ├── app/            # App router components
│   │   ├── layout.tsx  # Root layout component
│   │   └── page.tsx    # Main page component
│   ├── components/     # Reusable UI components
│   ├── styles/         # Global styles and Tailwind configuration
├── next.config.mjs     # Next.js configuration
├── package.json        # Project dependencies and scripts
├── postcss.config.js   # PostCSS configuration
└── tailwind.config.js  # Tailwind CSS configuration

```

## 🧩 Page Editing

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## 🎨 Styling

This project uses Tailwind CSS for styling with the following features:
- Utility-first approach for rapid development
- Custom theme configuration
- Responsive design utilities
- PostCSS and Autoprefixer integration

## 📦 Available Scripts

- `npm run dev` - Start development server on port 4028
- `npm run build` - Build the application for production
- `npm run start` - Start the development server
- `npm run serve` - Start the production server
- `npm run lint` - Run ESLint to check code quality
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier

## 📱 Deployment

Build the application for production:

  ```bash
  npm run build
  ```

## 📚 Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial

You can check out the [Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## 🙏 Acknowledgments

- Built with [Rocket.new](https://rocket.new)
- Powered by Next.js and React
- Styled with Tailwind CSS

Built with ❤️ on Rocket.new
