import { useState } from 'react';

const LANGUAGES = ['Python', 'JavaScript', 'cURL', 'Go', 'Java'];

export default function EndpointCard({ ep, ParamsTable }) {
  const [activeLang, setActiveLang] = useState(LANGUAGES[0]);

  const getCode = (lang) => {
    const baseUrl = `https://finqual.up.railway.app${ep.path}`;

    const is13F = ep.path === '/13f';
    const isInsider = ep.path === '/insider-transactions';

    const ticker = ep.exampleTicker || "AAPL";
    const cik = ep.exampleCik || "0001067983";

    const start = 2020;
    const end = 2025;
    const quarter = false;
    const pythonQuarter = "False";
    const period = is13F ? 2 : "1m";

    // =========================
    // PYTHON
    // =========================

    if (lang === "Python") {
      if (is13F) {
        return `import requests

API_KEY = "YOUR_API_KEY"
CIK = "${cik}"
PERIOD = ${period}

url = f"${baseUrl}?cik={CIK}&period={PERIOD}&api_key={API_KEY}"

resp = requests.get(url)
print(resp.json())`;
      }

      if (isInsider) {
        return `import requests

API_KEY = "YOUR_API_KEY"
TICKER = "${ticker}"
PERIOD = "${period}"

url = f"${baseUrl}?ticker={TICKER}&period={PERIOD}&api_key={API_KEY}"

resp = requests.get(url)
print(resp.json())`;
      }

      return `import requests

API_KEY = "YOUR_API_KEY"
TICKER = "${ticker}"
START = ${start}
END = ${end}
QUARTER = ${pythonQuarter}

url = f"${baseUrl}?ticker={TICKER}&start={START}&end={END}&quarter={QUARTER}&api_key={API_KEY}"

resp = requests.get(url)
print(resp.json())`;
    }

    // =========================
    // JAVASCRIPT
    // =========================

    if (lang === "JavaScript") {
      if (is13F) {
        return `const API_KEY = "YOUR_API_KEY";
const CIK = "${cik}";
const PERIOD = ${period};

const url = \`${baseUrl}?cik=\${CIK}&period=\${PERIOD}&api_key=\${API_KEY}\`;

fetch(url)
  .then(res => res.json())
  .then(console.log);`;
      }

      if (isInsider) {
        return `const API_KEY = "YOUR_API_KEY";
const TICKER = "${ticker}";
const PERIOD = "${period}";

const url = \`${baseUrl}?ticker=\${TICKER}&period=\${PERIOD}&api_key=\${API_KEY}\`;

fetch(url)
  .then(res => res.json())
  .then(console.log);`;
      }

      return `const API_KEY = "YOUR_API_KEY";
const TICKER = "${ticker}";
const START = ${start};
const END = ${end};
const QUARTER = ${quarter};

const url = \`${baseUrl}?ticker=\${TICKER}&start=\${START}&end=\${END}&quarter=\${QUARTER}&api_key=\${API_KEY}\`;

fetch(url)
  .then(res => res.json())
  .then(console.log);`;
    }

    // =========================
    // cURL
    // =========================

    if (lang === "cURL") {
      if (is13F) {
        return `API_KEY="YOUR_API_KEY"
CIK="${cik}"
PERIOD=${period}

curl "${baseUrl}?cik=$CIK&period=$PERIOD&api_key=$API_KEY"`;
      }

      if (isInsider) {
        return `API_KEY="YOUR_API_KEY"
TICKER="${ticker}"
PERIOD="${period}"

curl "${baseUrl}?ticker=$TICKER&period=$PERIOD&api_key=$API_KEY"`;
      }

      return `API_KEY="YOUR_API_KEY"
TICKER="${ticker}"
START=${start}
END=${end}
QUARTER=${quarter}

curl "${baseUrl}?ticker=$TICKER&start=$START&end=$END&quarter=$QUARTER&api_key=$API_KEY"`;
    }

    // =========================
    // GO
    // =========================

    if (lang === "Go") {
      if (is13F) {
        return `package main

import (
  "fmt"
  "io"
  "net/http"
)

func main() {
  apiKey := "YOUR_API_KEY"
  cik := "${cik}"
  period := ${period}

  url := fmt.Sprintf("${baseUrl}?cik=%s&period=%d&api_key=%s",
    cik, period, apiKey)

  resp, _ := http.Get(url)
  defer resp.Body.Close()
  body, _ := io.ReadAll(resp.Body)

  fmt.Println(string(body))
}`;
      }

      if (isInsider) {
        return `package main

import (
  "fmt"
  "io"
  "net/http"
)

func main() {
  apiKey := "YOUR_API_KEY"
  ticker := "${ticker}"
  period := "${period}"

  url := fmt.Sprintf("${baseUrl}?ticker=%s&period=%s&api_key=%s",
    ticker, period, apiKey)

  resp, _ := http.Get(url)
  defer resp.Body.Close()
  body, _ := io.ReadAll(resp.Body)

  fmt.Println(string(body))
}`;
      }

      return `package main

import (
  "fmt"
  "io"
  "net/http"
)

func main() {
  apiKey := "YOUR_API_KEY"
  ticker := "${ticker}"
  start := ${start}
  end := ${end}
  quarter := ${quarter}

  url := fmt.Sprintf("${baseUrl}?ticker=%s&start=%d&end=%d&quarter=%t&api_key=%s",
    ticker, start, end, quarter, apiKey)

  resp, _ := http.Get(url)
  defer resp.Body.Close()
  body, _ := io.ReadAll(resp.Body)

  fmt.Println(string(body))
}`;
    }

    // =========================
    // JAVA
    // =========================

    if (lang === "Java") {
      if (is13F) {
        return `import java.net.http.*;
import java.net.URI;

public class Example {
  public static void main(String[] args) throws Exception {
    String apiKey = "YOUR_API_KEY";
    String cik = "${cik}";
    int period = ${period};

    String url = "${baseUrl}?cik=" + cik +
                 "&period=" + period +
                 "&api_key=" + apiKey;

    HttpClient client = HttpClient.newHttpClient();
    HttpRequest request = HttpRequest.newBuilder()
        .uri(URI.create(url))
        .build();

    HttpResponse<String> response =
        client.send(request, HttpResponse.BodyHandlers.ofString());

    System.out.println(response.body());
  }
}`;
      }

      if (isInsider) {
        return `import java.net.http.*;
import java.net.URI;

public class Example {
  public static void main(String[] args) throws Exception {
    String apiKey = "YOUR_API_KEY";
    String ticker = "${ticker}";
    String period = "${period}";

    String url = "${baseUrl}?ticker=" + ticker +
                 "&period=" + period +
                 "&api_key=" + apiKey;

    HttpClient client = HttpClient.newHttpClient();
    HttpRequest request = HttpRequest.newBuilder()
        .uri(URI.create(url))
        .build();

    HttpResponse<String> response =
        client.send(request, HttpResponse.BodyHandlers.ofString());

    System.out.println(response.body());
  }
}`;
      }

      return `import java.net.http.*;
import java.net.URI;

public class Example {
  public static void main(String[] args) throws Exception {
    String apiKey = "YOUR_API_KEY";
    String ticker = "${ticker}";
    int start = ${start};
    int end = ${end};
    boolean quarter = ${quarter};

    String url = "${baseUrl}?ticker=" + ticker +
                 "&start=" + start +
                 "&end=" + end +
                 "&quarter=" + quarter +
                 "&api_key=" + apiKey;

    HttpClient client = HttpClient.newHttpClient();
    HttpRequest request = HttpRequest.newBuilder()
        .uri(URI.create(url))
        .build();

    HttpResponse<String> response =
        client.send(request, HttpResponse.BodyHandlers.ofString());

    System.out.println(response.body());
  }
}`;
    }

    return "";
  };

  return (
    <div className="scroll-mt-28 bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h2 className="text-xl font-semibold text-blue-400 mb-2">{ep.path}</h2>
      <div className="border-b border-slate-800 mb-4" />
      <p className="text-slate-400 mb-4">{ep.description}</p>

      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">
        Example request
      </p>
      <pre className="bg-slate-950 border border-slate-800 text-blue-300 text-sm font-mono rounded-md px-4 py-2 whitespace-pre-wrap break-all">
        {ep.exampleUrl}
      </pre>

      <div className="border-t border-slate-800 my-6" />

      <ParamsTable
        title={ep.paramsTitle || 'Parameters'}
        params={ep.params}
      />

      <div className="border-t border-slate-800 my-6" />

      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">
        Code examples
      </p>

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

      <pre className="bg-slate-950 border border-slate-800 p-4 rounded-md font-mono text-sm text-slate-200 overflow-x-auto whitespace-pre-wrap break-words">
        {getCode(activeLang)}
      </pre>

      <div className="border-t border-slate-800 my-6" />

      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">
        Example output
      </p>
      <pre className="bg-slate-950 border border-slate-800 p-4 rounded-md font-mono text-sm text-slate-200 overflow-x-auto whitespace-pre-wrap break-words">
        {ep.exampleOutput}
      </pre>
    </div>
  );
}