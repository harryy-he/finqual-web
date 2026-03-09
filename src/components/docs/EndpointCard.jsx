import { useState } from 'react';

const LANGUAGES = ['Python', 'JavaScript', 'cURL', 'Go', 'Java'];

export default function EndpointCard({ ep, ParamsTable }) {
  const [activeLang, setActiveLang] = useState(LANGUAGES[0]);

  // Generate language-specific code examples with API_KEY as a variable
  const getCode = (lang) => {
    const ticker = ep.exampleTicker || "NVDA";
    const period = ep.examplePeriod || "1m";

    switch (lang) {
      case 'Python':
        return `import requests

API_KEY = "YOUR_API_KEY"

url = f"https://finqual.leapcell.app${ep.path}?ticker=${ticker}&period=${period}&api_key={API_KEY}"
resp = requests.get(url)
print(resp.json())`;

      case 'JavaScript':
        return `const API_KEY = "YOUR_API_KEY";

const url = \`https://finqual.leapcell.app${ep.path}?ticker=${ticker}&period=${period}&api_key=\${API_KEY}\`;

fetch(url)
  .then(res => res.json())
  .then(console.log);`;

      case 'cURL':
        return `API_KEY="YOUR_API_KEY"

curl "https://finqual.leapcell.app${ep.path}?ticker=${ticker}&period=${period}&api_key=$API_KEY"`;

      case 'Go':
        return `package main

import (
  "fmt"
  "io/ioutil"
  "net/http"
)

func main() {
  apiKey := "YOUR_API_KEY"
  url := fmt.Sprintf("https://finqual.leapcell.app${ep.path}?ticker=${ticker}&period=${period}&api_key=%s", apiKey)

  resp, _ := http.Get(url)
  defer resp.Body.Close()
  body, _ := ioutil.ReadAll(resp.Body)
  fmt.Println(string(body))
}`;

      case 'Java':
        return `import java.net.http.*;
import java.net.URI;

public class Example {
    public static void main(String[] args) throws Exception {
        String apiKey = "YOUR_API_KEY";
        String url = "https://finqual.leapcell.app${ep.path}?ticker=${ticker}&period=${period}&api_key=" + apiKey;

        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder().uri(URI.create(url)).build();
        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());

        System.out.println(response.body());
    }
}`;
      default:
        return '';
    }
  };

  return (
    <div className="scroll-mt-28 bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h2 className="text-xl font-semibold text-blue-400 mb-2">{ep.path}</h2>
      <div className="border-b border-slate-800 mb-4" />
      <p className="text-slate-400 mb-4">{ep.description}</p>

      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Example request</p>
      <pre className="flex-1 bg-slate-950 border border-slate-800 text-blue-300 text-sm font-mono rounded-l-md px-4 py-2 whitespace-pre-wrap break-all">
        {ep.exampleUrl}
      </pre>

      <div className="border-t border-slate-800 my-6" />

      {/* Parameters table (always shown) */}
      <ParamsTable
        title={ep.paramsTitle || 'Parameters'}
        params={ep.params || undefined}
      />

      <div className="border-t border-slate-800 my-6" />

      {/* Language selector */}
      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Code examples</p>
      <div className="flex gap-2 mb-2">
        {LANGUAGES.map((lang) => (
          <button
            key={lang}
            onClick={() => setActiveLang(lang)}
            className={`px-3 py-1 text-xs rounded-md font-medium transition ${
              activeLang === lang
                ? "bg-blue-500 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
            }`}
          >
            {lang}
          </button>
        ))}
      </div>

      {/* Code block */}
      <pre className="bg-slate-950 border border-slate-800 p-4 rounded-md font-mono text-sm text-slate-200 overflow-x-auto whitespace-pre-wrap break-words">
        {getCode(activeLang)}
      </pre>

      <div className="border-t border-slate-800 my-6" />

      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Example output</p>
      <pre className="bg-slate-950 border border-slate-800 p-4 rounded-md font-mono text-sm text-slate-200 overflow-x-auto whitespace-pre-wrap break-words">
        {ep.exampleOutput}
      </pre>
    </div>
  );
}