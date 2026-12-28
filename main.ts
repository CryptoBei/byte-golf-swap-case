import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const name = readdirSync(input)[0];
const text = readFileSync(input + "/" + name, "utf8");
const result = text.replace(/[a-zA-Z]/g, (letter) =>
  letter < "a" ? letter.toLowerCase() : letter.toUpperCase()
);
writeFileSync(output + "/" + name.replace(/\.in$/, ".out"), result);
