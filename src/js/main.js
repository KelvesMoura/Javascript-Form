import * as d from "./data.js";

const form = document.querySelector("form");

d.fields.forEach((line) => {
  const lines = document.createElement("div");
  if (line.label) {
    const label = document.createElement("label");
    label.htmlFor = label.innerText = line.label;
    lines.appendChild(label);
  }

  const field = document.createElement(`${line.field}`);
  const attributes = [
    "type",
    "name",
    "id",
    "value",
    "placeholder",
    "required",
  ].forEach((i) => (field[i] = line[i]));

  line.fullwidth
    ? lines.classList.add("fullwidth")
    : (lines.className = "flex flex-col flex-1 mt-4 max-[510px]:w-[300px]");

  if (line.name == "clear") lines.classList.add("mt-[-15px]");

  lines.appendChild(field);
  form.appendChild(lines);
});
