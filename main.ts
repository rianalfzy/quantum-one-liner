// Deterministic one-line joke spoken by a quantum computer.
// No network, randomness, clock, or input is used; the line never changes.
// Only creates /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
    "I'm not indecisive; I'm in superposition — yes, no, and billing you for both until you observe the invoice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
