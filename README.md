# Figma MCP - Angular Project

This project contains an Angular button component generated from a Figma design.

## Prerequisites

- Node.js (version 18 or higher)
- npm (comes with Node.js)

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   The app will be available at `http://localhost:4200/`

3. **Build for production:**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── button/
│   │       ├── button.component.ts
│   │       ├── button.component.html
│   │       └── button.component.css
│   ├── app.component.ts
│   ├── app.component.html
│   └── app.component.css
├── main.ts
├── index.html
└── styles.css
```

## Button Component

The button component is a standalone Angular component that matches the Figma design specifications.

### Usage

```html
<app-button label="Button"></app-button>
<app-button label="Click Me"></app-button>
<app-button label="Disabled" [disabled]="true"></app-button>
```

### Inputs

- `label` (string): The text displayed on the button (default: "Button")
- `disabled` (boolean): Whether the button is disabled (default: false)

## Technologies

- Angular 17
- TypeScript
- Standalone Components

