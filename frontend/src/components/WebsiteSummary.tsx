import { useState } from "react";

import axios from "axios";

export default function WebsiteSummary() {
  const [url, setUrl] = useState("");

  const [summary, setSummary] = useState("");

  const [loading, setLoading] = useState(false);

  const summarizeWebsite = async () => {
    try {
      if (!url) {
        alert("Enter website URL");

        return;
      }

      setLoading(true);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/websites/summarize`,

        {
          url: url,
        },
      );

      console.log(response.data);

      setSummary(response.data.summary);
    } catch (error) {
      console.error(error);

      alert("Failed to summarize website");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Website Summarizer</h2>

      <div className="flex gap-2">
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
          {loading ? "Summarizing..." : "Summarize Website"}
        </button>
      </div>

      {summary && (
        <div
          className="
                            mt-4
                            bg-gray-100
                            p-4
                            rounded
                            max-h-96
                            overflow-y-auto
                        "
        >
          <h3 className="font-bold mb-2">Website Summary</h3>

          <p className="whitespace-pre-line text-gray-700">{summary}</p>
        </div>
      )}
    </div>
  );
}
