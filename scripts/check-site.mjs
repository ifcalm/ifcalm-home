import { access } from "node:fs/promises";

const files = ["public/index.html", "public/style.css", "public/404.html"];
await Promise.all(files.map((file) => access(file)));
console.log("Static site files are ready in public/.");
