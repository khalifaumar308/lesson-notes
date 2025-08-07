# Lesson Notes Generator

A modern web application for generating comprehensive lesson notes for Nigerian secondary school teachers, powered by OpenAI and Gemini APIs. The app streamlines lesson planning by leveraging AI to produce structured, curriculum-aligned notes based on user input.

## Features

- **AI-Powered Lesson Note Generation:** Uses OpenAI GPT-4o and Gemini APIs to generate detailed lesson notes tailored to the WAEC syllabus and Nigerian school context.
- **User-Friendly Interface:** Clean, responsive UI built with React, Next.js, and Tailwind CSS.
- **Customizable Inputs:** Teachers can specify subject, topic, class level, learning objectives, previous knowledge, content, teaching methods, instructional materials, evaluation, and assignments.
- **Secure API Integration:** All API keys are securely managed on the server side.
- **Error Handling:** Graceful handling of API rate limits and errors.

## Getting Started

### Prerequisites
- Node.js 20+
- npm or yarn

### Installation

```bash
npm install
```

### Environment Variables
Create a `.env.local` file in the project root and add your OpenAI API key:

```
OPENAI_API_KEY=your-openai-api-key
```

### Running the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Select the subject, topic, and class level.
2. Fill in lesson details (objectives, content, etc.).
3. Click "Generate Lesson Note" to receive a structured, editable note.

## Technologies Used
- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [OpenAI API](https://platform.openai.com/docs/)
- [Gemini API](https://ai.google.dev/)

## Project Structure

```
lesson-notes/
├── src/
│   ├── app/
│   ├── components/
│   └── lib/
├── public/
├── .env.local
├── package.json
└── README.md
```

## Contributing

Contributions are welcome! Please open issues or submit pull requests for improvements and new features.

## License

This project is licensed under the Apache-2.0 License.

## Acknowledgements

- Nigerian teachers and educators
- OpenAI and Google Gemini teams
- Shadcn UI for beautiful React components
