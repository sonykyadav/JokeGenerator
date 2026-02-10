"use client";
import { useState } from "react";

export default function JokeGenerator() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateJoke = () => {
    if (!topic) return;
    setIsLoading(true);

    fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-5-nano",
        messages: [
          {
            role: "system",
            content:
              "You are a funny AI that creates clean and humorous jokes.",
          },
          {
            role: "user",
            content: `Create a joke on this topic: ${topic}`,
          },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "joke_output",
            schema: {
              type: "object",
              properties: {
                joke: {
                  type: "string",
                  description: "The main joke content",
                },
                punchline: {
                  type: "string",
                  description: "Punchline of the joke",
                },
                jokeType: {
                  type: "string",
                  description: "Type of joke (pun, dad joke, tech joke, etc.)",
                },
                humorLevel: {
                  type: "string",
                  description: "Humor level like light, medium, or high",
                },
              },
              required: ["joke", "punchline", "jokeType", "humorLevel"],
            },
          },
        },
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        const parsed = JSON.parse(data.choices[0].message.content);
        setResult(parsed);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <div className="bg-yellow-500 p-8 rounded-2xl w-full max-w-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-4 text-black">
         AI Joke Generator
        </h1>

        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter joke topic..."
          className="w-full p-4 border rounded-xl mb-4 text-gray-800 font-bold"
        />

        <button
          onClick={generateJoke}
          className="w-full py-3 bg-black hover:bg-gray-800 text-white rounded-xl font-semibold"
        >
          Generate Joke
        </button>

        {isLoading && (
          <p className="text-center mt-4 text-black animate-pulse">
            creating a funny joke...
          </p>
        )}

        {result && (
          <div className="mt-6 space-y-4 bg-white p-6 rounded-xl text-gray-700">
            <div>
              <h3 className="font-semibold text-indigo-600">Joke</h3>
              <p>{result.joke}</p>
            </div>

            <div>
              <h3 className="font-semibold text-red-600">Punchline</h3>
              <p className="font-bold">{result.punchline}</p>
            </div>

            <div>
              <h3 className="font-semibold text-green-600">Joke Type</h3>
              <p>{result.jokeType}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
