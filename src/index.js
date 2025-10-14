const FONT = {
  A: ["01110", "10001", "11111", "10001", "10001"],
  B: ["11110", "10001", "11110", "10001", "11110"],
  C: ["01111", "10000", "10000", "10000", "01111"],
  D: ["11110", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "11110", "10000", "11111"],
  F: ["11111", "10000", "11110", "10000", "10000"],
  G: ["01111", "10000", "10111", "10001", "01111"],
  H: ["10001", "10001", "11111", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "11111"],
  J: ["00111", "00010", "00010", "10010", "01100"],
  K: ["10001", "10010", "11100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001"],
  O: ["01110", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "11110", "10000", "10000"],
  Q: ["01110", "10001", "10101", "10011", "01111"],
  R: ["11110", "10001", "11110", "10010", "10001"],
  S: ["01111", "10000", "01110", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "01010", "00100"],
  W: ["10001", "10001", "10101", "11011", "10001"],
  X: ["10001", "01010", "00100", "01010", "10001"],
  Y: ["10001", "01010", "00100", "00100", "00100"],
  Z: ["11111", "00010", "00100", "01000", "11111"],
  0: ["01110", "10011", "10101", "11001", "01110"],
  1: ["00100", "01100", "00100", "00100", "01110"],
  2: ["11110", "00001", "01110", "10000", "11111"],
  3: ["11110", "00001", "01110", "00001", "11110"],
  4: ["10010", "10010", "11111", "00010", "00010"],
  5: ["11111", "10000", "11110", "00001", "11110"],
  6: ["01110", "10000", "11110", "10001", "01110"],
  7: ["11111", "00010", "00100", "01000", "01000"],
  8: ["01110", "10001", "01110", "10001", "01110"],
  9: ["01110", "10001", "01111", "00001", "01110"],
  " ": ["000", "000", "000", "000", "000"],
};

const ON = "#";
const OFF = " ";

function parseFlags(args) {
  const spacingArg = args.find((arg) => arg.startsWith("--spacing="));
  const spacing = spacingArg ? Number(spacingArg.split("=")[1]) : 1;
  return {
    frame: args.includes("--frame"),
    spacing: Number.isFinite(spacing) && spacing >= 0 ? spacing : 1,
  };
}

function toPattern(char) {
  const key = char.toUpperCase();
  return FONT[key] || ["11111", "00100", "01110", "00100", "11111"];
}

function patternToLine(pattern) {
  return pattern.replaceAll("1", ON).replaceAll("0", OFF);
}

function render(text, spacing) {
  const gap = " ".repeat(spacing);
  const rows = Array.from({ length: 5 }, () => "");

  for (const char of text) {
    const glyph = toPattern(char);
    for (let i = 0; i < 5; i += 1) {
      rows[i] += `${patternToLine(glyph[i])}${gap}`;
    }
  }

  return rows.map((row) => row.replace(/\s+$/g, ""));
}

function addFrame(lines) {
  const width = Math.max(...lines.map((line) => line.length));
  const border = `+${"-".repeat(width + 2)}+`;
  const body = lines.map((line) => `| ${line.padEnd(width, " ")} |`);
  return [border, ...body, border];
}

function printHelp() {
  console.log("Usage: node src/index.js <text> [--frame] [--spacing=N]");
  console.log("Example: node src/index.js 'Code 31' --frame --spacing=2");
}

function main() {
  const args = process.argv.slice(2);
  if (!args.length || args.includes("--help")) {
    printHelp();
    return;
  }

  const text = args.filter((arg) => !arg.startsWith("--")).join(" ").trim();
  if (!text) {
    printHelp();
    return;
  }

  const flags = parseFlags(args);
  const output = render(text, flags.spacing);
  const finalOutput = flags.frame ? addFrame(output) : output;
  console.log(finalOutput.join("\n"));
}

main();
