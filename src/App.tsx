import { useCallback, useEffect, useState } from "react";
import { WebviewWindow } from "@tauri-apps/api/webviewWindow";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    setGreetMsg(await invoke("greet", { name }));
  }

  useEffect(() => {
    const callback = (e: TouchEvent) => {
      console.log(Date.now(), e.touches);
    };
    document.addEventListener("touchstart", callback);
    return () => {
      document.removeEventListener("touchstart", callback);
    };
  }, []);

  const createOrActivateWebview = useCallback(async (label: string) => {
    const webview = await WebviewWindow.getByLabel(label);

    if (webview) {
      if (await webview.isMinimized()) {
        webview.unminimize();
      }
      await webview.setFocus();
      return;
    }

    new WebviewWindow(label, { title: label, url: "https://www.google.com/" });
  }, []);

  return (
    <main className="container">
      <h1>Welcome to Tauri + React</h1>

      <div className="row">
        <a href="https://vite.dev" target="_blank">
          <img src="/vite.svg" className="logo vite" alt="Vite logo" />
        </a>
        <a href="https://tauri.app" target="_blank">
          <img src="/tauri.svg" className="logo tauri" alt="Tauri logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <p>Click on the Tauri, Vite, and React logos to learn more.</p>

      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          greet();
        }}
      >
        <input
          id="greet-input"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Enter a name..."
        />
        <button type="submit">Greet</button>
      </form>
      <p>{greetMsg}</p>

      <div>
        <button onClick={() => createOrActivateWebview("label-1")}>
          Window 1
        </button>
        <button onClick={() => createOrActivateWebview("label-2")}>
          Window 2
        </button>
      </div>
    </main>
  );
}

export default App;
