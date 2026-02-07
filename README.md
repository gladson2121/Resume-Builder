# Resume Builder App

A modern, ATS-friendly resume builder built with React and Vite. Create, preview, and export professional resumes with ease.

## Features

-   **Real-time Preview**: See your resume changes instantly as you type.
-   **Multiple Templates**: Choose from Modern, Classic, and Minimal designs.
-   **ATS Compatibility**: Built-in checker to ensure your resume is Applicant Tracking System friendly.
-   **Export Options**: Download your resume in PDF and DOCX formats.
-   **Resume Import**: Import existing PDF resumes to edit them (powered by PDF.js).
-   **Local Storage**: Your progress is saved automatically.

## Tech Stack

-   **Frontend**: React 19, Vite
-   **Routing**: React Router DOM v7
-   **Styling**: CSS Modules, Framer Motion (for animations)
-   **PDF Handling**: pdfjs-dist, jspdf, html2canvas
-   **Word Export**: docx
-   **Icons**: react-icons

## Getting Started

### Prerequisites

-   Node.js (v16 or higher)
-   npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/gladson2121/Resume-Builder.git
    cd Resume-Builder
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## Building for Production

To create a production build:

```bash
npm run build
```

The output will be in the `dist` directory.

## Project Structure

-   `src/components`: Reusable UI components (Editor, Preview, Header, etc.)
-   `src/pages`: Main application pages (Home, Editor)
-   `src/context`: React Context for state management
-   `src/utils`: Utility functions for export and ATS scoring
-   `src/styles`: Global styles and variables

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).
