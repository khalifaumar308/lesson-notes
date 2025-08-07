/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";

// Define interface for InputField props
interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}

// Define interface for TextAreaField props
interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

// Main App component (now functions as a Next.js page component)
const Home = () => {
  // Renamed App to Home for Next.js page convention
  // State variables for lesson note inputs
  const [subject, setSubject] = useState<string>("");
  const [topic, setTopic] = useState<string>("");
  const [schoolClass, setSchoolClass] = useState<string>(""); // Using schoolClass to avoid conflict with JS Class keyword
  const [periods, setPeriods] = useState<string>(""); // Keeping as string for input type="number" to handle empty string
  const [learningObjectives, setLearningObjectives] = useState<string>("");
  const [previousKnowledge, setPreviousKnowledge] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [teachingMethods, setTeachingMethods] = useState<string>("");
  const [instructionalMaterials, setInstructionalMaterials] =
    useState<string>("");
  const [evaluation, setEvaluation] = useState<string>("");
  const [assignment, setAssignment] = useState<string>("");
  const [generatedLessonNote, setGeneratedLessonNote] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  /**
   * Handles the generation of lesson notes by calling the Gemini API.
   */
  const API_KEY = process.env.GEMINI_API_KEY;
  const generateLessonNote = async () => {
    setIsLoading(true);
    setError("");
    setGeneratedLessonNote("");

    // Construct a detailed prompt for the Gemini API
    const prompt = `Generate a comprehensive lesson note for a Nigerian secondary school teacher based on the following details:

Subject: ${subject}
Topic: ${topic}
Class: ${schoolClass}
Number of Periods: ${periods}

Learning Objectives:
${learningObjectives}

Previous Knowledge:
${previousKnowledge}

Content:
${content}

Teaching Methods:
${teachingMethods}

Instructional Materials:
${instructionalMaterials}

Evaluation:
${evaluation}

Assignment:
${assignment}

Please structure the lesson note clearly with headings for each section (e.g., "Subject:", "Topic:", "Class:", "Learning Objectives:", "Previous Knowledge:", "Content:", "Teaching Methods:", "Instructional Materials:", "Evaluation:", "Assignment:"). Ensure the language is appropriate for a Nigerian secondary school context.`;

    const chatHistory = [];
    chatHistory.push({ role: "user", parts: [{ text: prompt }] });

    const payload = {
      contents: chatHistory,
      // You can add generationConfig here if you want structured JSON output,
      // but for a free-form lesson note, plain text is often sufficient.
      // generationConfig: {
      //     responseMimeType: "application/json",
      //     responseSchema: { ... }
      // }
    };

    // The API key is automatically provided by the Canvas environment if left empty.
    // const apiKey = "";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          `API error: ${response.status} - ${
            errorData.error?.message || response.statusText
          }`
        );
      }

      const result = await response.json();

      if (
        result.candidates &&
        result.candidates.length > 0 &&
        result.candidates[0].content &&
        result.candidates[0].content.parts &&
        result.candidates[0].content.parts.length > 0
      ) {
        const text = result.candidates[0].content.parts[0].text;
        setGeneratedLessonNote(text);
      } else {
        setError(
          "No lesson note generated. Please try again with different inputs."
        );
      }
    } catch (err: any) {
      // Explicitly typing err as any for broader error handling
      console.error("Error generating lesson note:", err);
      setError(`Failed to generate lesson note: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Lesson Note Generator
          </h1>

          {/* Input fields */}
          <InputField
            label="Subject"
            value={subject}
            onChange={setSubject}
            placeholder="e.g., Mathematics"
          />
          <InputField
            label="Topic"
            value={topic}
            onChange={setTopic}
            placeholder="e.g., Quadratic Equations"
          />
          <InputField
            label="Class"
            value={schoolClass}
            onChange={setSchoolClass}
            placeholder="e.g., SS2"
          />
          <InputField
            label="Number of Periods"
            value={periods}
            onChange={setPeriods}
            placeholder="e.g., 2"
            type="number"
          />
          <TextAreaField
            label="Learning Objectives"
            value={learningObjectives}
            onChange={setLearningObjectives}
            placeholder="e.g., By the end of the lesson, students should be able to:&#10;1. Define quadratic equations.&#10;2. Solve quadratic equations using factorization method."
          />
          <TextAreaField
            label="Previous Knowledge"
            value={previousKnowledge}
            onChange={setPreviousKnowledge}
            placeholder="e.g., Students have prior knowledge of linear equations and basic algebraic operations."
          />
          <TextAreaField
            label="Content"
            value={content}
            onChange={setContent}
            placeholder="e.g., Definition of quadratic equations. Methods of solving: factorization, completing the square, general formula."
          />
          <TextAreaField
            label="Teaching Methods"
            value={teachingMethods}
            onChange={setTeachingMethods}
            placeholder="e.g., Lecture method, question and answer, practical examples."
          />
          <TextAreaField
            label="Instructional Materials"
            value={instructionalMaterials}
            onChange={setInstructionalMaterials}
            placeholder="e.g., Whiteboard, markers, textbook, charts showing quadratic graphs."
          />
          <TextAreaField
            label="Evaluation"
            value={evaluation}
            onChange={setEvaluation}
            placeholder="e.g., Ask students to solve a given quadratic equation on the board."
          />
          <TextAreaField
            label="Assignment"
            value={assignment}
            onChange={setAssignment}
            placeholder="e.g., Solve exercises 3.1 numbers 1-5 from the textbook."
          />

          <button
            onClick={generateLessonNote}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <svg
                  className="animate-spin h-5 w-5 mr-3 text-white"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Generating...
              </div>
            ) : (
              "Generate Lesson Note"
            )}
          </button>

          {error && (
            <div
              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
              role="alert"
            >
              <strong className="font-bold">Error!</strong>
              <span className="block sm:inline"> {error}</span>
            </div>
          )}
        </div>

        {/* Output Section */}
        <div className="bg-gray-50 p-6 rounded-lg shadow-inner flex flex-col">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            Generated Lesson Note
          </h2>
          <div className="flex-grow bg-white p-4 rounded-md border border-gray-200 overflow-auto max-h-[700px] whitespace-pre-wrap">
            {generatedLessonNote ? (
              <p className="text-gray-700">{generatedLessonNote}</p>
            ) : (
              <p className="text-gray-500 italic text-center">
                Your generated lesson note will appear here.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable InputField component
const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}) => (
  <div>
    <label className="block text-gray-700 text-sm font-bold mb-2">
      {label}:
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="shadow appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  </div>
);

// Reusable TextAreaField component
const TextAreaField: React.FC<TextAreaFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
}) => (
  <div>
    <label className="block text-gray-700 text-sm font-bold mb-2">
      {label}:
    </label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={4}
      className="shadow appearance-none border rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
    ></textarea>
  </div>
);

export default Home; // Exporting as Home for Next.js page
