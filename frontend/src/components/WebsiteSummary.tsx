import { useState } from "react";
import axios from "axios";

export default function WebsiteSummary() {
  const [url, setUrl] = useState("");

  const [summary, setSummary] = useState("");

  const summarizeWebsite = async () => {
    console.log("Button clicked");

    console.log(import.meta.env.VITE_API_URL);

    const apiUrl = `       ${import.meta.env.VITE_API_URL}/api/websites/summarize`;

    console.log(apiUrl);

    try {
      const response = await axios.post(apiUrl, {
        url: url,
      });

      console.log(response.data);
    } catch (error) {
      console.error(error);
    }

    const response = await axios.post("/api/websites/summarize", { url });

    setSummary(response.data.summary);
  };

  return (
    <div>
      <input
        placeholder="Enter website URL"
        className="flex-1 border p-2 rounded"
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button
        className="bg-black text-white px-4 rounded"
        onClick={summarizeWebsite}
      >
        Summarize Website
      </button>

      <p>{summary}</p>
    </div>
  );
}
