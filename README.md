# Outlook Draft Creator

A React application for creating Outlook email drafts quickly and easily.

## Description

A simple and convenient application for creating email drafts that open directly in Outlook. The application allows you to fill in all email details (recipient, CC, subject, body) and open a ready-to-send draft in Outlook with a single click.

## Technologies

- **React** 19.2.0 - JavaScript library for building user interfaces
- **TypeScript** 4.9.5 - Typed superset of JavaScript
- **Material-UI (MUI)** 7.3.5 - React UI component library
- **Emotion** - CSS-in-JS library

## Features

-  Fill in email details (recipient, CC, subject, body)
-  File attachment selection (in development)
-  Modern and clean UI with Material-UI
-  Hebrew interface with full RTL support
-  Opens draft directly in Outlook

## Installation and Running

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation Instructions

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/outlook-draft.git
cd outlook-draft
```

2. Install dependencies:
```bash
npm install
```

3. Run the application in development mode:
```bash
npm start
```

4. Open your browser at [http://localhost:3000](http://localhost:3000)

## Available Scripts

### `npm start`

Runs the app in development mode.  
The page will reload automatically when you make changes to the code.

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.  
The build is optimized for best performance.

### `npm run eject`

**Note: this is a one-way operation. Once you eject, you can't go back!**

Ejects all configuration files from the project for full control.

## Project Structure

```
outlook-draft/
 public/           # Static files
 src/
    components/   # React components
       MailForm.tsx
    styles/       # Styling and themes
       theme.ts
    App.tsx       # Root component
    index.tsx     # Entry point
 package.json
 tsconfig.json
```

## Contributing

Contributions are welcome! Please:

1. Fork the project
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project was created for educational and development purposes.

## Author

Created with  as part of a learning project

---

**Note:** This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app)
