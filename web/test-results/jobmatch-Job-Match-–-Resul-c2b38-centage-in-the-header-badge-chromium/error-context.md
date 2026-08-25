# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: jobmatch.spec.ts >> Job Match – Result Display (Pre-seeded Match) >> match score displays as a percentage in the header badge
- Location: e2e/jobmatch.spec.ts:308:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "http://localhost:3000/preview/seed-demo-upload-id", waiting until "load"

```

# Test source

```ts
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
  291 |       name: /Analyze Job Alignment/i,
  292 |     });
  293 |     await analyzeBtn.click();
  294 | 
  295 |     // Should show validation error
  296 |     await expect(
  297 |       page.getByText("Please paste a job description first.")
  298 |     ).toBeVisible();
  299 |   });
  300 | });
  301 | 
  302 | test.describe("Job Match – Result Display (Pre-seeded Match)", () => {
  303 |   test.beforeEach(async ({ page }) => {
  304 |     mockConvexQueries(page);
  305 |     mockJobMatchApi(page);
  306 |   });
  307 | 
  308 |   test("match score displays as a percentage in the header badge", async ({
  309 |     page,
  310 |   }) => {
> 311 |     await page.goto("/preview/seed-demo-upload-id");
      |                ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  312 | 
  313 |     // Click the Job Match tab
  314 |     const jobMatchTab = page.getByRole("button", { name: /Job Match/i });
  315 |     await jobMatchTab.click();
  316 | 
  317 |     // The header badge should show "Job Match: 78%"
  318 |     await expect(page.getByText("Job Match: 78%")).toBeVisible();
  319 |   });
  320 | 
  321 |   test("match score percentage circle renders in the result area", async ({
  322 |     page,
  323 |   }) => {
  324 |     await page.goto("/preview/seed-demo-upload-id");
  325 | 
  326 |     const jobMatchTab = page.getByRole("button", { name: /Job Match/i });
  327 |     await jobMatchTab.click();
  328 | 
  329 |     // The large score circle should display "78%"
  330 |     await expect(page.getByText("78%")).toBeVisible();
  331 |     // "Match" label should be near the score
  332 |     await expect(page.getByText("Match", { exact: true })).toBeVisible();
  333 |     // Compatibility Score heading
  334 |     await expect(page.getByText("Compatibility Score")).toBeVisible();
  335 |   });
  336 | 
  337 |   test("matched keywords are listed with checkmarks", async ({ page }) => {
  338 |     await page.goto("/preview/seed-demo-upload-id");
  339 | 
  340 |     const jobMatchTab = page.getByRole("button", { name: /Job Match/i });
  341 |     await jobMatchTab.click();
  342 | 
  343 |     // The matched keywords section should be visible
  344 |     await expect(page.getByText("Matched Keywords")).toBeVisible();
  345 | 
  346 |     // Verify specific matched keywords appear
  347 |     await expect(page.getByText("TypeScript").first()).toBeVisible();
  348 |     await expect(page.getByText("React").first()).toBeVisible();
  349 |     await expect(page.getByText("AWS").first()).toBeVisible();
  350 |     await expect(page.getByText("microservices").first()).toBeVisible();
  351 |     await expect(page.getByText("CI/CD").first()).toBeVisible();
  352 |     await expect(page.getByText("PostgreSQL").first()).toBeVisible();
  353 |   });
  354 | 
  355 |   test("missing keywords are listed with plus signs", async ({ page }) => {
  356 |     await page.goto("/preview/seed-demo-upload-id");
  357 | 
  358 |     const jobMatchTab = page.getByRole("button", { name: /Job Match/i });
  359 |     await jobMatchTab.click();
  360 | 
  361 |     // The missing keywords section should be visible
  362 |     await expect(page.getByText("Missing Keywords / Gaps")).toBeVisible();
  363 | 
  364 |     // Verify specific missing keywords appear
  365 |     await expect(page.getByText("Kafka").first()).toBeVisible();
  366 |     await expect(page.getByText("GraphQL").first()).toBeVisible();
  367 |     await expect(page.getByText("Terraform").first()).toBeVisible();
  368 |     await expect(page.getByText("system design").first()).toBeVisible();
  369 |   });
  370 | 
  371 |   test("gap analysis paragraph renders in the score area", async ({
  372 |     page,
  373 |   }) => {
  374 |     await page.goto("/preview/seed-demo-upload-id");
  375 | 
  376 |     const jobMatchTab = page.getByRole("button", { name: /Job Match/i });
  377 |     await jobMatchTab.click();
  378 | 
  379 |     // The gap analysis text should appear in the compatibility score section
  380 |     await expect(
  381 |       page.getByText(
  382 |         "Your profile demonstrates strong backend and cloud competency"
  383 |       )
  384 |     ).toBeVisible();
  385 |     await expect(
  386 |       page.getByText("event-driven architectures (Kafka)")
  387 |     ).toBeVisible();
  388 |     await expect(
  389 |       page.getByText("infrastructure-as-code (Terraform)")
  390 |     ).toBeVisible();
  391 |   });
  392 | 
  393 |   test("tailored bullets section shows STE-100 suggestions", async ({
  394 |     page,
  395 |   }) => {
  396 |     await page.goto("/preview/seed-demo-upload-id");
  397 | 
  398 |     const jobMatchTab = page.getByRole("button", { name: /Job Match/i });
  399 |     await jobMatchTab.click();
  400 | 
  401 |     // The tailored bullets heading should be visible
  402 |     await expect(
  403 |       page.getByText("Targeted STE-100 ATS Bullets")
  404 |     ).toBeVisible();
  405 | 
  406 |     // "STE-100 Validated" badge should be present
  407 |     await expect(page.getByText("STE-100 Validated")).toBeVisible();
  408 | 
  409 |     // Verify the three tailored bullets render
  410 |     await expect(
  411 |       page.getByText(
```