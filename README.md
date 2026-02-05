# Island Travel

A modern, responsive landing page dedicated to exploring Iceland. The project is built with HTML, CSS (LESS),
JavaScript, and uses Gulp for building, optimizing, and preparing production assets. The repository includes both the
source code and the final production build located in the `dist/` directory.

## Features

- Fully responsive layout for all screen sizes
- Optimized images and static assets
- Modular LESS styling
- Automated Gulp build pipeline
- Ready‑to‑deploy production build
- Simple setup and easy customization

## Project Structure

```
Iceland.travel/
├── dist/               # Production-ready build
├── fonts/              # Font files
├── images/             # Image assets
├── scripts/            # JavaScript files
├── src/css/            # LESS source files
├── styles/             # Compiled CSS
├── gulpfile.js         # Gulp configuration
├── index.html          # Main HTML file
├── package.json        # Project dependencies
└── package-lock.json
```

## Downloading or Cloning the Project

### Clone via Git (recommended)

```
git clone https://github.com/GlacierAD/Iceland.travel.git
cd Iceland.travel
```

### Download ZIP

1. Open the repository on GitHub
2. Click Code → Download ZIP
3. Extract the archive
4. Open the folder in your editor

## Installing Dependencies

Make sure Node.js is installed.

Install all required packages:
```
npm install
```

If your Gulp configuration includes separate tasks, you may also use:
```
gulp build
gulp dev
gulp watch
```

## Building the Project

Create a production build:
```
gulp build
```

The optimized output will be placed in:
```
dist/
```

This folder is ready for deployment.

## Technologies Used

- HTML5
- CSS3 / LESS
- JavaScript
- Gulp (build automation)
- Responsive Web Design

## Contributing

1. Fork the repository
2. Create a new branch:

```
git checkout -b feature/my-feature
```

3. Commit your changes:

```
git commit -m "Add new feature"
```

4. Push the branch:

```
git push origin feature/my-feature
```

5. Open a Pull Request