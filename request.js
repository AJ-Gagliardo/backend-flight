// A tiny offline HTTP client: node request.js PATCH /characters/1 '{"hp":0}'
const [method, path, input] = process.argv.slice(2);
if (!method || !path?.startsWith("/") || path.startsWith("//")) {
  console.error("Usage: node request.js GET /characters [JSON]");
  process.exit(1);
}
(async () => {
  try {
    const rawBody = input?.startsWith("@") ? require("node:fs").readFileSync(input.slice(1), "utf8") : input;
    const headers = {};
    if (rawBody !== undefined) headers["Content-Type"] = "application/json";
    if (process.env.FLIGHT_TOKEN) headers.Authorization = "Bearer " + process.env.FLIGHT_TOKEN;
    const res = await fetch("http://127.0.0.1:" + (process.env.PORT || 3000) + path, {
      method, headers, body: rawBody
    });
    console.log(res.status, await res.text());
  } catch (err) { console.error(err.message); process.exitCode = 1; }
})();
