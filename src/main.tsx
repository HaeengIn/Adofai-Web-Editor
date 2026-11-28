import { render } from "preact";
import App from "./App";

const root = document.getElementById("preact-root");

if (root) {
  render(<App />, root);
  import("../main.js");
}
