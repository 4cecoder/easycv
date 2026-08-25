# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: jobmatch.spec.ts >> Job Match – Landing Page URL Detection >> shows auto-detected badge when pasting an Indeed job URL
- Location: e2e/jobmatch.spec.ts:187:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "http://localhost:3000/", waiting until "load"

```

# Test source

```ts
  90  |  * Intercept Convex query calls and return canned data so preview page
  91  |  * tests are deterministic and do not require a running Convex backend.
  92  |  *
  93  |  * Convex React client sends POST requests to the Convex deployment URL
  94  |  * (e.g. https://<project>.convex.cloud/api/query). We intercept any POST
  95  |  * whose body contains the function path we care about and return the
  96  |  * matching mock payload.
  97  |  */
  98  | function mockConvexQueries(page: import("@playwright/test").Page) {
  99  |   // Intercept Convex HTTP actions used by PreviewClient
  100 |   page.on("request", () => {});
  101 | 
  102 |   // The Convex client sends POST requests with a JSON body like:
  103 |   // { "path": "uploads:getUpload", "args": { ... }, ... }
  104 |   // We match on the URL containing the Convex deployment host.
  105 |   page.route("**/api/query**", async (route) => {
  106 |     const request = route.request();
  107 |     const body = request.postData();
  108 |     if (!body) {
  109 |       return route.fallback();
  110 |     }
  111 | 
  112 |     try {
  113 |       const parsed = JSON.parse(body);
  114 |       const path: string = parsed.path ?? parsed[0]?.path ?? "";
  115 | 
  116 |       if (path.includes("uploads:getUpload")) {
  117 |         return route.fulfill({
  118 |           status: 200,
  119 |           contentType: "application/json",
  120 |           body: JSON.stringify({ value: MOCK_UPLOAD }),
  121 |         });
  122 |       }
  123 | 
  124 |       if (path.includes("payments:getPaymentStatus")) {
  125 |         return route.fulfill({
  126 |           status: 200,
  127 |           contentType: "application/json",
  128 |           body: JSON.stringify({ value: MOCK_PAYMENT_STATUS }),
  129 |         });
  130 |       }
  131 | 
  132 |       if (path.includes("profiles:getJobMatch")) {
  133 |         return route.fulfill({
  134 |           status: 200,
  135 |           contentType: "application/json",
  136 |           body: JSON.stringify({ value: MOCK_JOB_MATCH_RESULT }),
  137 |         });
  138 |       }
  139 |     } catch {
  140 |       // Not JSON or unrecognised shape – fall through
  141 |     }
  142 | 
  143 |     return route.fallback();
  144 |   });
  145 | 
  146 |   // Also intercept the Convex "api/mutation" and "api/action" paths
  147 |   page.route("**/api/mutation**", async (route) => {
  148 |     return route.fulfill({
  149 |       status: 200,
  150 |       contentType: "application/json",
  151 |       body: JSON.stringify({ value: null }),
  152 |     });
  153 |   });
  154 | 
  155 |   page.route("**/api/action**", async (route) => {
  156 |     return route.fulfill({
  157 |       status: 200,
  158 |       contentType: "application/json",
  159 |       body: JSON.stringify({ value: null }),
  160 |     });
  161 |   });
  162 | }
  163 | 
  164 | /**
  165 |  * Mock the POST /api/job-match endpoint so the "Analyze Job Alignment"
  166 |  * button returns a deterministic result without a running Python CLI.
  167 |  */
  168 | function mockJobMatchApi(page: import("@playwright/test").Page) {
  169 |   page.route("**/api/job-match", async (route) => {
  170 |     const request = route.request();
  171 |     if (request.method() === "POST") {
  172 |       return route.fulfill({
  173 |         status: 200,
  174 |         contentType: "application/json",
  175 |         body: JSON.stringify({ success: true, result: MOCK_JOB_MATCH_RESULT }),
  176 |       });
  177 |     }
  178 |     return route.fallback();
  179 |   });
  180 | }
  181 | 
  182 | /* ================================================================== */
  183 | /*  Test Suite                                                         */
  184 | /* ================================================================== */
  185 | 
  186 | test.describe("Job Match – Landing Page URL Detection", () => {
  187 |   test("shows auto-detected badge when pasting an Indeed job URL", async ({
  188 |     page,
  189 |   }) => {
> 190 |     await page.goto("/");
      |                ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  191 |     const textarea = page.locator("#jobDescription");
  192 |     await textarea.fill(
  193 |       "Check out this posting: https://www.indeed.com/viewjob?jk=1234567890abcdef"
  194 |     );
  195 | 
  196 |     await expect(page.getByText("Valid Job Requisition Link")).toBeVisible();
  197 |   });
  198 | 
  199 |   test("shows auto-detected badge when pasting a LinkedIn job URL", async ({
  200 |     page,
  201 |   }) => {
  202 |     await page.goto("/");
  203 |     const textarea = page.locator("#jobDescription");
  204 |     await textarea.fill("https://www.linkedin.com/jobs/view/9876543210");
  205 | 
  206 |     await expect(page.getByText("Valid Job Requisition Link")).toBeVisible();
  207 |   });
  208 | 
  209 |   test("does not show badge when plain text without URL is pasted", async ({
  210 |     page,
  211 |   }) => {
  212 |     await page.goto("/");
  213 |     const textarea = page.locator("#jobDescription");
  214 |     await textarea.fill(
  215 |       "We are looking for a software engineer with experience in TypeScript and React."
  216 |     );
  217 | 
  218 |     await expect(
  219 |       page.getByText("Valid Job Requisition Link")
  220 |     ).not.toBeVisible();
  221 |   });
  222 | 
  223 |   test("clearing the textarea hides the badge", async ({ page }) => {
  224 |     await page.goto("/");
  225 |     const textarea = page.locator("#jobDescription");
  226 | 
  227 |     // Type a URL to trigger the badge
  228 |     await textarea.fill("https://www.indeed.com/viewjob?jk=abc123");
  229 |     await expect(page.getByText("Valid Job Requisition Link")).toBeVisible();
  230 | 
  231 |     // Clear the textarea
  232 |     await textarea.fill("");
  233 |     await expect(
  234 |       page.getByText("Valid Job Requisition Link")
  235 |     ).not.toBeVisible();
  236 |   });
  237 | });
  238 | 
  239 | test.describe("Job Match – Preview Page Tab Access", () => {
  240 |   test.beforeEach(async ({ page }) => {
  241 |     mockConvexQueries(page);
  242 |     mockJobMatchApi(page);
  243 |   });
  244 | 
  245 |   test("Job Match tab is visible and accessible from the preview page", async ({
  246 |     page,
  247 |   }) => {
  248 |     await page.goto("/preview/seed-demo-upload-id");
  249 | 
  250 |     // The "Job Match" tab button should be visible in the navigation strip
  251 |     const jobMatchTab = page.getByRole("button", { name: /Job Match/i });
  252 |     await expect(jobMatchTab).toBeVisible();
  253 |   });
  254 | 
  255 |   test("clicking Job Match tab reveals the JobMatchWidget", async ({
  256 |     page,
  257 |   }) => {
  258 |     await page.goto("/preview/seed-demo-upload-id");
  259 | 
  260 |     // Click the Job Match tab
  261 |     const jobMatchTab = page.getByRole("button", { name: /Job Match/i });
  262 |     await jobMatchTab.click();
  263 | 
  264 |     // The widget should render with its heading
  265 |     await expect(
  266 |       page.getByText("Job Match & Keyword Breakdown")
  267 |     ).toBeVisible();
  268 | 
  269 |     // The textarea for pasting a job description should be present
  270 |     await expect(
  271 |       page.getByPlaceholder("Paste job description or requirements here...")
  272 |     ).toBeVisible();
  273 | 
  274 |     // The analyze button should be present
  275 |     await expect(
  276 |       page.getByRole("button", { name: /Analyze Job Alignment/i })
  277 |     ).toBeVisible();
  278 |   });
  279 | 
  280 |   test("empty job description submission shows validation error", async ({
  281 |     page,
  282 |   }) => {
  283 |     await page.goto("/preview/seed-demo-upload-id");
  284 | 
  285 |     // Navigate to Job Match tab
  286 |     const jobMatchTab = page.getByRole("button", { name: /Job Match/i });
  287 |     await jobMatchTab.click();
  288 | 
  289 |     // Click "Analyze Job Alignment" without entering any text
  290 |     const analyzeBtn = page.getByRole("button", {
```