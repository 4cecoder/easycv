# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: jobmatch.spec.ts >> Job Match – Result Display (Pre-seeded Match) >> gap analysis paragraph renders in the score area
- Location: e2e/jobmatch.spec.ts:371:3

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
  311 |     await page.goto("/preview/seed-demo-upload-id");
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
> 374 |     await page.goto("/preview/seed-demo-upload-id");
      |                ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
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
  412 |         "Architected and deployed a microservices platform on AWS"
  413 |       )
  414 |     ).toBeVisible();
  415 |     await expect(
  416 |       page.getByText("Optimized PostgreSQL query performance by 40%")
  417 |     ).toBeVisible();
  418 |     await expect(
  419 |       page.getByText(
  420 |         "Led a cross-functional team of 5 engineers to deliver a React-based"
  421 |       )
  422 |     ).toBeVisible();
  423 |   });
  424 | 
  425 |   test("score badge shows correct label for moderate match (50-79%)", async ({
  426 |     page,
  427 |   }) => {
  428 |     await page.goto("/preview/seed-demo-upload-id");
  429 | 
  430 |     const jobMatchTab = page.getByRole("button", { name: /Job Match/i });
  431 |     await jobMatchTab.click();
  432 | 
  433 |     // A 78% score should show "Moderate Match"
  434 |     await expect(page.getByText("Moderate Match")).toBeVisible();
  435 |   });
  436 | });
  437 | 
  438 | test.describe("Job Match – Analyze Button Integration", () => {
  439 |   test.beforeEach(async ({ page }) => {
  440 |     mockConvexQueries(page);
  441 |     mockJobMatchApi(page);
  442 |   });
  443 | 
  444 |   test("pasting text and clicking Analyze shows loading state then results", async ({
  445 |     page,
  446 |   }) => {
  447 |     await page.goto("/preview/seed-demo-upload-id");
  448 | 
  449 |     const jobMatchTab = page.getByRole("button", { name: /Job Match/i });
  450 |     await jobMatchTab.click();
  451 | 
  452 |     // Paste a job description
  453 |     const textarea = page.getByPlaceholder(
  454 |       "Paste job description or requirements here..."
  455 |     );
  456 |     await textarea.fill(
  457 |       "We are looking for a Senior Software Engineer with TypeScript, React, and AWS experience."
  458 |     );
  459 | 
  460 |     // Click the analyze button
  461 |     const analyzeBtn = page.getByRole("button", {
  462 |       name: /Analyze Job Alignment/i,
  463 |     });
  464 |     await analyzeBtn.click();
  465 | 
  466 |     // Should briefly show loading state
  467 |     await expect(
  468 |       page.getByText("Analyzing Compatibility...")
  469 |     ).toBeVisible();
  470 | 
  471 |     // After the API responds, results should appear
  472 |     await expect(page.getByText("Compatibility Score")).toBeVisible();
  473 |     await expect(page.getByText("Matched Keywords")).toBeVisible();
  474 |     await expect(page.getByText("Missing Keywords / Gaps")).toBeVisible();
```