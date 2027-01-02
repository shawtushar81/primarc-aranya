const baseUrl = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const endpoint = `${baseUrl}/api/lead`;

const tests = [
  {
    name: 'Invalid phone ("12345") returns HTTP 400',
    payload: {
      name: "[TEST] Invalid Phone",
      phone: "12345",
      bhk: "4 BHK",
      intent: "qa-smoke-test",
      sourcePage: "/price-list",
    },
    check: (status, body) => status === 400 && body && body.ok === false,
  },
  {
    name: "Honeypot populated returns HTTP 200 silent drop",
    payload: {
      name: "[TEST] Bot Submission",
      phone: "9830000000",
      bhk: "3 BHK",
      intent: "qa-smoke-test",
      sourcePage: "/",
      companyWebsite: "https://spam.example",
    },
    check: (status, body) => status === 200 && body && body.ok === true,
  },
  {
    name: 'Valid payload ("[TEST] QA Lead", 9830000000, 4 BHK) returns HTTP 200 { ok: true } with projectSlug',
    payload: {
      name: "[TEST] QA Lead",
      phone: "9830000000",
      bhk: "4 BHK",
      intent: "qa-smoke-test",
      sourcePage: "/price-list",
      utm: {
        utm_source: "smoke_test",
        utm_medium: "cli",
        utm_campaign: "phase6_preflight",
        landing_page: "/price-list",
      },
    },
    check: (status, body) =>
      status === 200 &&
      body &&
      body.ok === true &&
      typeof body.projectSlug === "string" &&
      body.projectSlug.length > 0,
  },
];

async function run() {
  console.log(`=== Lead Pipeline Smoke Test -> ${endpoint} ===`);
  let passed = 0;
  let failed = 0;

  for (const t of tests) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(t.payload),
      });
      const body = await response.json().catch(() => null);
      const ok = t.check(response.status, body);
      if (ok) {
        passed++;
        console.log(`PASS | HTTP ${response.status} | ${t.name}`);
      } else {
        failed++;
        console.error(
          `FAIL | HTTP ${response.status} | ${t.name} | Response: ${JSON.stringify(body)}`
        );
      }
    } catch (err) {
      failed++;
      console.error(
        `FAIL | NETWORK ERROR | ${t.name} | ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }

  console.log(`Summary: ${passed} passed, ${failed} failed`);
  if (failed > 0) {
    process.exit(1);
  }
}

run();
