const line =
  "That was my loading icon, not cooking: your burrito buffered for three minutes, I beeped at 100%, and the heat never loaded.";

if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error("entry must be one line of 1 to 280 characters");
}

await Deno.mkdir("/output", { recursive: true });
await Deno.writeTextFile("/output/entry.txt", line);
