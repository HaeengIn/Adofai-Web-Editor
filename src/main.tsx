import { render } from "preact";
import App from "./App";
import "../main.js";

const root = document.getElementById("preact-root");

if (root) {
  render(<App />, root);
}
