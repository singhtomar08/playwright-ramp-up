// Type definitions for test results and severity levels
type TestResult = "pass" | "fail" | "skip";
type Severity = "low" | "medium" | "high";

/**
 * function that calculates the percentage of tests passed out of the total number of tests
 *
 * @param passed - number of tests who passed
 * @param total - total number of tests
 * @returns number - percentage of tests passed
 * @throws Error - if total is zero or if passed is greater than total or if passed or total are negative
 */

function calculatePassPercentage(passed: number, total: number): number {
  if (total === 0) {
    throw new Error(
      `Invalid values: ${total}, cannot divide by zero, total entities should always be more than zero.`,
    );
  }
  if (passed < 0 || total < 0) {
    throw new Error(
      `Invalid values: ${passed} and ${total}, input values should not be negative.`,
    );
  }
  if (passed > total) {
    throw new Error(
      `Invalid values: ${passed} and ${total}, number of passed entities cannot exceed total entities.`,
    );
  }

  return (passed / total) * 100;
}

/**
 * function that concatenates the module name with the given title and returns the combined text
 *
 * @param module - module name
 * @param title - test title
 * @returns string - formatted test name
 */
function formatTestName(module: string, title: string): string {
  return `[${module}] ${title}`;
}

/**
 * function that counts the number of failures in the given results array
 *
 * @param results - array of test results
 * @returns number - count of failed tests
 */
function countFailures(results: TestResult[]): number {
  let failureCount: number = 0;

  for (const result of results) {
    if (result === "fail") {
      failureCount += 1;
    }
  }

  return failureCount;
}

// Type definition for a defect
type Defect = {
  id: number;
  title: string;
  severity: Severity;
};

/**
 * function that filters defects based on their severity
 *
 * @param defects - array of defects
 * @param severity - severity level to filter by
 * @returns Array<Defect> - array of defects with the specified severity
 */
function filterDefects(defects: Defect[], severity: Severity): Defect[] {
  return defects.filter((defect) => defect.severity === severity);
}

/**
 * function that finds a defect by its ID
 *
 * @param defects - array of defects
 * @param id - ID of the defect to find
 * @returns Defect | undefined - the found defect or undefined
 */
function findDefect(defects: Defect[], id: number): Defect | undefined {
  return defects.find((defect) => defect.id === id);
}

/**
 * function that builds a complete URL by combining the base URL, environment, and path
 *
 * @param baseUrl - the base URL
 * @param path - the path to append to the base URL
 * @param env - optional environment string to include in the URL
 * @returns string - the complete URL
 */
function buildUrl(baseUrl: string, path: string, env?: string): string {
  const base = env ? baseUrl.replace("://", `://${env}.`) : baseUrl;

  return `${base}${path}`;
}

/**
 * function that formats the given ID by adding leading zeros and a prefix
 *
 * @param id - the ID to format
 * @returns string - the formatted ID
 * @throws Error - if the ID is not a positive numeric value
 */
function formatId(id: number | string): string {
  const positiveIdPattern = /^\d*[1-9]\d*$/;

  const idText = String(id);

  if (!positiveIdPattern.test(idText)) {
    throw new Error(
      `Invalid input: ${id}, please input a positive numeric value.`,
    );
  }

  return `TC-${String(Number(idText)).padStart(3, "0")}`;
}

// Type definition for the result count
type ResultCount = {
  pass: number;
  fail: number;
  skip: number;
};

/**
 * function that summarizes the results by counting the number of passes, failures, and skips
 *
 * @param results - array of test results
 * @returns ResultCount - object containing the counts of each result type
 */
function summarize(results: TestResult[]): ResultCount {
  const resultCounts: ResultCount = {
    fail: 0,
    pass: 0,
    skip: 0,
  };

  for (const result of results) {
    resultCounts[result] += 1;
  }

  return resultCounts;
}

/**
 * function that runs a test case and logs the result or error message
 * 
 * @param label - label for the test case
 * @param testCase - function representing the test case to run
 * @returns void
 * @throws Error - if the test case throws an error, it will be caught and logged
 */
function runCase(label: string, testCase: () => unknown): void {
  try {
    console.log(label, testCase());
  } catch (error) {
    console.log(label, error instanceof Error ? error.message : error);
  }
}

/**
 * main function that demonstrates the usage of the above functions
 *
 * @returns void
 */
function main(): void {
  const results: TestResult[] = ["pass", "fail", "skip", "fail", "pass"];
  const defects: Defect[] = [
    { id: 1, title: "Login fails", severity: "high" },
    { id: 2, title: "Typo on footer", severity: "low" },
    { id: 3, title: "Payment timeout", severity: "high" },
  ];

  runCase("1a: ", () => calculatePassPercentage(8, 10));
  runCase("1b: ", () => calculatePassPercentage(0, 0));
  runCase("1c: ", () => calculatePassPercentage(10, 8));
  runCase("1d: ", () => calculatePassPercentage(-8, 10));
  runCase("1e: ", () => calculatePassPercentage(10, -8));
  runCase("2: ", () => formatTestName("Login", "valid user"));
  runCase("3: ", () => countFailures(results));
  runCase("4a: ", () => filterDefects(defects, "high"));
  runCase("4b: ", () => filterDefects(defects, "medium"));
  runCase("5a: ", () => findDefect(defects, 2));
  runCase("5b: ", () => findDefect(defects, 99));
  runCase("6a: ", () => buildUrl("https://example.com", "/login"));
  runCase("6b: ", () => buildUrl("https://example.com", "/login", ""));
  runCase("6c: ", () => buildUrl("https://example.com", "/login", "qa"));
  runCase("7a: ", () => formatId(7));
  runCase("7b: ", () => formatId(34));
  runCase("7c: ", () => formatId("05"));
  runCase("7d: ", () => formatId("7"));
  runCase("7e: ", () => formatId("0007"));
  runCase("7f: ", () => formatId(1234));
  runCase("7g: ", () => formatId(""));
  runCase("7h: ", () => formatId(0));
  runCase("7i: ", () => formatId("0"));
  runCase("7j: ", () => formatId("000"));
  runCase("7k: ", () => formatId("abc"));
  runCase("7l: ", () => formatId("12abc"));
  runCase("8: ", () => summarize(results)); 
}

main();
