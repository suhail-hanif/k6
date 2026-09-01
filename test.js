import http from "k6/http";
import { check, sleep } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/latest/dist/bundle.js";

export const options = {
  stages: [
    { duration: "5s", target: "3" },
    { duration: "5s", target: "5" },
    { duration: "5s", target: "1" },
  ],
  thresholds: {
    http_req_duration: ["p(95)<500"],
    // 95% of all requests must complete in under 500ms, otherwise the test fails
  },
};

export default function () {
  const data = JSON.stringify({ username: "emilys", password: "emilyspass" });
  const params = { headers: { "Content-Type": "application/json" } };
  const res = http.post("https://dummyjson.com/auth/login", data, params);

  let body = {};
  try {
    body = JSON.parse(res.body);
    console.log(res.status)
    console.log(body)
  } catch (e) {
    console.error(`[parse error] Could not parse response body: ${e.message}`);
  }

  check(res, {
    "status is 200": (r) => r.status === 200,
    "response time < 500ms": (r) => r.timings.duration < 500,
  });

  check(body, {
    "id is a number": (b) => typeof b.id === "number",
    "username matches": (b) => b.username === "emilys",
    "email is present": (b) => b.email !== undefined && b.email.includes("@"),
    "firstName is Emily": (b) => b.firstName === "Emily",
    "lastName is Johnson": (b) => b.lastName === "Johnson",
    "gender is present": (b) => b.gender !== undefined,
    "image url is present": (b) =>
      b.image !== undefined && b.image.startsWith("https://"),
  });

  sleep(0.3);
}

export function handleSummary(data) {
  return {
    "reports/summary.html": htmlReport(data),
  };
}
