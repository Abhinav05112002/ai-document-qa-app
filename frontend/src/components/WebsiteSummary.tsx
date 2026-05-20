import { useState } from "react";
import axios from "axios";

export default function WebsiteSummary() {

    const [url, setUrl] = useState("");

    const [summary, setSummary] =
        useState("");

    const summarizeWebsite = async () => {

        const response =
            await axios.post(
                "/api/websites/summarize",
                { url }
            );

        setSummary(response.data.summary);
    };

    return (
        <div>
            <input
                type="text"
                placeholder="Enter website URL"
                value={url}
                onChange={(e) =>
                    setUrl(e.target.value)
                }
            />

            <button onClick={summarizeWebsite}>
                Summarize Website
            </button>

            <p>{summary}</p>
        </div>
    );
}