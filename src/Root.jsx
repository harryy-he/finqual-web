import { HelmetProvider } from "react-helmet-async";
import App from "./App.jsx";

export default function Root() {
  return (
    <HelmetProvider>
      <App />
    </HelmetProvider>
  );
}
