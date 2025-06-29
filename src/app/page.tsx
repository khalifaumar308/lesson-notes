'use client';
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";


export default function LessonNoteGenerator() {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [classLevel, setClassLevel] = useState("");
  const [generatedNote, setGeneratedNote] = useState("");
  const [loading, setLoading] = useState(false);

  const generateLessonNote = async () => {
    setLoading(true);
    setGeneratedNote("");
    try {
      const response = await fetch("/api/lesson-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, topic, classLevel })
      });
      const data = await response.json();
      if (data.lessonNote) {
        setGeneratedNote(data.lessonNote);
      } else {
        setGeneratedNote(data.error || "No note generated.");
      }
    } catch (error) {
      setGeneratedNote("Error generating lesson note. Please try again.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-6">
          Lesson Note Generator
        </h1>

        <Card className="shadow-lg">
          <CardContent className="space-y-4 p-6">
            <div>
              <Label>Subject</Label>
              <Select onValueChange={setSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Biology">Biology</SelectItem>
                  <SelectItem value="Chemistry">Chemistry</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Topic</Label>
              <Input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter topic e.g. Photosynthesis"
              />
            </div>

            <div>
              <Label>Class Level</Label>
              <Select onValueChange={setClassLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a class level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="JSS1">JSS1</SelectItem>
                  <SelectItem value="JSS2">JSS2</SelectItem>
                  <SelectItem value="JSS3">JSS3</SelectItem>
                  <SelectItem value="SS1">SS1</SelectItem>
                  <SelectItem value="SS2">SS2</SelectItem>
                  <SelectItem value="SS3">SS3</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={generateLessonNote} disabled={loading} className="w-full mt-4">
              {loading ? "Generating..." : "Generate Lesson Note"}
            </Button>
          </CardContent>
        </Card>

        {generatedNote && (
          <div className="mt-6">
            <h2 className="text-2xl font-semibold text-blue-700 mb-2">Generated Lesson Note:</h2>
            <Textarea
              className="w-full min-h-[300px] p-4 border rounded-md"
              value={generatedNote}
              readOnly
            />
          </div>
        )}
      </div>
    </main>
  );
}
