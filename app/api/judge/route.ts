import { NextResponse } from 'next/server';

const LANGUAGE_IDS: Record<string, number> = {
  PHP: 68,
  Python: 71,
  JavaScript: 63,
  Java: 62,
  'C++': 54,
  'C#': 51,
  Kotlin: 78,
  R: 80,
  SQL: 82,
};

type JudgePayload = {
  questionId: string;
  language: string;
  source: string;
};

type TestCase = {
  input: string;
  expected: string;
};

type TestHarness = {
  build: (source: string, testCases: TestCase[]) => string;
  normalize?: (output: string) => string;
};

const testCasesByQuestion: Record<string, TestCase[]> = {
  'php-format-greeting': [
    { input: ' Ada ', expected: 'Hello, Ada!' },
    { input: '   ', expected: 'Hello, Guest!' },
  ],
  'python-first-unique': [
    { input: 'swiss', expected: '1' },
    { input: 'aabb', expected: '-1' },
    { input: 'loveleetcode', expected: '2' },
  ],
  'javascript-debounce': [
    { input: 'latest-and-context', expected: 'ok' },
  ],
  'java-merge-intervals': [
    { input: '[[1,3],[2,6],[8,10],[15,18]]', expected: '[[1,6],[8,10],[15,18]]' },
    { input: '[]', expected: '[]' },
  ],
  'cpp-two-sum': [
    { input: '[2,7,11,15],9', expected: '[0,1]' },
    { input: '[3,2,4],6', expected: '[1,2]' },
  ],
  'csharp-valid-anagram': [
    { input: 'listen,silent', expected: 'True' },
    { input: 'hello,world', expected: 'False' },
  ],
  'kotlin-safe-run-length': [
    { input: 'aaabbc', expected: 'a3b2c1' },
    { input: 'x', expected: 'x1' },
  ],
  'r-missing-median': [
    { input: 'c(3,NA,1,2)', expected: '2' },
    { input: 'c(NA,NA)', expected: 'NA' },
  ],
  'javascript-breadth-first-search': [
    { input: 'A', expected: '[A,B,C,D]' },
    { input: 'Z', expected: '[]' },
  ],
  'javascript-genetic-algorithm': [
    { input: '4,20,50,0.01', expected: '1111' },
  ],
  'javascript-dijkstra-shortest-path': [
    { input: 'A', expected: '{"A":0,"B":3,"C":1}' },
    { input: 'Z', expected: '{}' },
  ],
  'csharp-two-sum': [
    { input: 'A man, a plan, a canal: Panama', expected: 'True' },
    { input: 'race a car', expected: 'False' },
  ],
  'csharp-valid-parentheses': [
    { input: '["flower","flow","flight"]', expected: 'fl' },
    { input: '["dog","racecar","car"]', expected: '' },
  ],
  'csharp-merge-intervals': [
    { input: '[0,1,0,3,12]', expected: '[1,3,12,0,0]' },
    { input: '[1,2,3]', expected: '[1,2,3]' },
  ],
  'kotlin-two-sum': [
    { input: '[-2,1,-3,4,-1,2,1,-5,4]', expected: '6' },
    { input: '[-3,-1,-2]', expected: '-1' },
  ],
  'kotlin-valid-parentheses': [
    { input: '({[]})', expected: 'true' },
    { input: '([)]', expected: 'false' },
  ],
  'kotlin-binary-search': [
    { input: '[1,3,5,7,9],7', expected: '3' },
    { input: '[1,3,5,7,9],4', expected: '-1' },
  ],
  'r-first-unique-index': [
    { input: 'swiss', expected: '2' },
    { input: 'aabb', expected: 'NA_integer_' },
  ],
  'r-rolling-averages': [
    { input: 'c(1,2,3,4),2', expected: '1.5 2.5 3.5' },
    { input: 'c(1,2),3', expected: 'numeric(0)' },
  ],
  'r-group-means': [
    { input: 'c(80,90,70),c("A","A","B")', expected: 'A=85 B=70' },
  ],
};

function jsonPrintJavaScript(value: string) {
  return `console.log(JSON.stringify(${value}).replace(/ /g,''));`;
}

function buildJavaScriptHarness(source: string, questionId: string): string {
  if (questionId === 'javascript-debounce') {
    return `${source}
const control = {};
let calls = [];
const original = function(...args) { calls.push({args, context: this.value}); };
const debounced = debounce(original, 10);
control.value = 7;
debounced.call(control, "a");
debounced.call(control, "b");
setTimeout(() => {
  console.log(calls.length === 1 && calls[0].args[0] === "b" && calls[0].context === 7 ? "ok" : "wrong");
}, 25);`;
  }
  if (questionId === 'javascript-breadth-first-search') {
    return `${source}
const graph = {A:["B","C"],B:["D"],C:["D"],D:[]};
${jsonPrintJavaScript('breadthFirstSearch(graph,"A")')}
${jsonPrintJavaScript('breadthFirstSearch(graph,"Z")')}`;
  }
  if (questionId === 'javascript-dijkstra-shortest-path') {
    return `${source}
const graph = {A:[{to:"B",weight:4},{to:"C",weight:1}],B:[],C:[{to:"B",weight:2}]};
${jsonPrintJavaScript('dijkstra(graph,"A")')}
${jsonPrintJavaScript('dijkstra(graph,"Z")')}`;
  }
  if (questionId === 'javascript-genetic-algorithm') {
    return `${source}
const result = geneticAlgorithm(4,20,50,0.01);
console.log(/^1{4}$/.test(result) ? "1111" : "wrong");`;
  }
  return source;
}

function buildHarness(source: string, language: string, questionId: string, testCases: TestCase[]): string {
  if (language === 'JavaScript') return buildJavaScriptHarness(source, questionId);

  if (language === 'Python') {
    const calls = testCases.map((testCase) => `print(first_unique_index(${JSON.stringify(testCase.input)}))`).join('\n');
    return `${source}\n${calls}`;
  }
  if (language === 'PHP') {
    const calls = testCases.map((testCase) =>
      `echo format_greeting(${JSON.stringify(testCase.input)}), PHP_EOL;`
    ).join('\n');
    return `${source.startsWith('<?php') ? source : `<?php\n${source}`}\n${calls}`;
  }
  if (language === 'C++') {
    return `#include <iostream>\n#include <vector>\n#include <unordered_map>\nusing namespace std;\n${source}\nint main() {\n${testCases.map((testCase, index) => {
      if (index === 0) return 'vector<int> nums={2,7,11,15}; cout << "[" << twoSum(nums,9)[0] << "," << twoSum(nums,9)[1] << "]" << endl;';
      return 'vector<int> nums2={3,2,4}; cout << "[" << twoSum(nums2,6)[0] << "," << twoSum(nums2,6)[1] << "]" << endl;';
    }).join('\n')}\n}`;
  }
  if (language === 'Java') {
    return `import java.util.*;\npublic class Main {\n${source}\npublic static void main(String[] args) {\nSystem.out.println(Arrays.deepToString(mergeIntervals(new int[][]{{1,3},{2,6},{8,10},{15,18}})));\nSystem.out.println(Arrays.deepToString(mergeIntervals(new int[0][])));\n}\n}`;
  }
  if (language === 'C#') {
    let body = '';
    if (questionId === 'csharp-valid-anagram') {
      body = 'Console.WriteLine(IsAnagram("listen","silent")); Console.WriteLine(IsAnagram("hello","world"));';
    } else if (questionId === 'csharp-two-sum') {
      body = 'Console.WriteLine(IsPalindrome("A man, a plan, a canal: Panama")); Console.WriteLine(IsPalindrome("race a car"));';
    } else if (questionId === 'csharp-valid-parentheses') {
      body = 'Console.WriteLine(LongestCommonPrefix(new[]{"flower","flow","flight"})); Console.WriteLine(LongestCommonPrefix(new[]{"dog","racecar","car"}));';
    } else if (questionId === 'csharp-merge-intervals') {
      body = 'Console.WriteLine(string.Join(",", MoveZeros(new[]{0,1,0,3,12}))); Console.WriteLine(string.Join(",", MoveZeros(new[]{1,2,3})));';
    }
    return `using System;\nusing System.Collections.Generic;\npublic class Program {\n${source}\npublic static void Main(){${body}}\n}`;
  }
  if (language === 'Kotlin') {
    let calls = '';
    if (questionId === 'kotlin-safe-run-length') calls = 'println(runLengthEncode("aaabbc"))\nprintln(runLengthEncode("x"))';
    if (questionId === 'kotlin-two-sum') calls = 'println(maxSubarraySum(intArrayOf(-2,1,-3,4,-1,2,1,-5,4)))\nprintln(maxSubarraySum(intArrayOf(-3,-1,-2)))';
    if (questionId === 'kotlin-valid-parentheses') calls = 'println(isValid("({[]})"))\nprintln(isValid("([)]"))';
    if (questionId === 'kotlin-binary-search') calls = 'println(binarySearch(intArrayOf(1,3,5,7,9),7))\nprintln(binarySearch(intArrayOf(1,3,5,7,9),4))';
    return `${source}\nfun main() {\n${calls}\n}`;
  }
  if (language === 'R') {
    let calls = '';
    if (questionId === 'r-missing-median') calls = 'print(safe_median(c(3,NA,1,2)))\nprint(safe_median(c(NA,NA)))';
    if (questionId === 'r-first-unique-index') calls = 'print(first_unique_index("swiss"))\nprint(first_unique_index("aabb"))';
    if (questionId === 'r-rolling-averages') calls = 'print(rolling_averages(c(1,2,3,4),2))\nprint(rolling_averages(c(1,2),3))';
    if (questionId === 'r-group-means') calls = 'print(paste(names(group_means(c(80,90,70),c("A","A","B"))), group_means(c(80,90,70),c("A","A","B")), sep="=", collapse=" "))';
    return `${source}\n${calls}`;
  }
  return source;
}

function normalizeOutput(output: string, language: string): string {
  const trimmed = output.trim();
  if (language === 'R') return trimmed.replace(/^\[\d+\]\s*/gm, '').replace(/\s+/g, ' ').trim();
  if (language === 'JavaScript') return trimmed.replace(/\s+/g, '').replace(/\),/g, ',');
  return trimmed;
}

function parsePayload(value: unknown): JudgePayload | null {
  if (!value || typeof value !== 'object') return null;
  const payload = value as Record<string, unknown>;
  if (
    typeof payload.questionId !== 'string'
    || typeof payload.language !== 'string'
    || !(payload.language in LANGUAGE_IDS)
    || typeof payload.source !== 'string'
  ) return null;
  return { questionId: payload.questionId, language: payload.language, source: payload.source };
}

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON' }, { status: 400 });
  }
  const payload = parsePayload(json);
  if (!payload) return NextResponse.json({ error: 'Invalid judge submission' }, { status: 400 });

  if (payload.language === 'HTML') {
    const source = payload.source.toLowerCase();
    const checks = [
      /<main\b/.test(source),
      /<h1\b/.test(source),
      /<p\b/.test(source),
      /<a\b[^>]*mailto:/.test(source),
      /aria-label\s*=/.test(source),
    ];
    const passed = checks.filter(Boolean).length;
    const score = Math.round((passed / checks.length) * 100);
    return NextResponse.json({
      score,
      label: score === 100 ? 'Accepted' : 'Wrong Answer',
      feedback: `${passed}/${checks.length} semantic HTML checks passed.`,
      answer: '',
    });
  }

  if (payload.language === 'CSS') {
    const source = payload.source.toLowerCase();
    const checks = [
      /\.profile-card\s*\{/.test(source),
      /(?:width|min-width)\s*:/.test(source),
      /margin\s*:/.test(source),
      /(?:padding|border)\s*:/.test(source),
      /@media\s*\([^)]*600px/.test(source),
    ];
    const passed = checks.filter(Boolean).length;
    const score = Math.round((passed / checks.length) * 100);
    return NextResponse.json({
      score,
      label: score === 100 ? 'Accepted' : 'Wrong Answer',
      feedback: `${passed}/${checks.length} responsive CSS checks passed.`,
      answer: '',
    });
  }

  if (payload.language === 'SQL') {
    const source = payload.source.toLowerCase();
    let checks: boolean[];
    if (payload.questionId === 'sql-customer-spend') {
      checks = [/\bjoin\b/.test(source), /\bsum\s*\(/.test(source), /\bgroup\s+by\b/.test(source), /\border\s+by\b.*(?:desc|asc)/s.test(source), /\blimit\s+3\b/.test(source)];
    } else if (payload.questionId === 'sql-above-department-average') {
      checks = [/\bavg\s*\(/.test(source), /\bover\s*\(/.test(source), /\bpartition\s+by\b/.test(source), /\bwhere\b/.test(source), /\bsalary\s*>/.test(source)];
    } else {
      checks = [/\bleft\s+(?:outer\s+)?join\b/.test(source), /\bnull\b/.test(source), /\bwhere\b/.test(source), /\bselect\b/.test(source)];
    }
    const passed = checks.filter(Boolean).length;
    const score = Math.round((passed / checks.length) * 100);
    return NextResponse.json({
      score,
      label: score === 100 ? 'Accepted' : 'Wrong Answer',
      feedback: `${passed}/${checks.length} SQL structure checks passed.`,
      answer: '',
    });
  }

  const testCases = testCasesByQuestion[payload.questionId];
  if (!testCases) {
    return NextResponse.json({
      score: 0,
      label: 'Judge unavailable',
      feedback: 'This challenge does not have an automated test harness yet.',
      answer: '',
    }, { status: 200 });
  }

  const endpoint = process.env.JUDGE0_API_URL || (process.env.NODE_ENV === 'development' ? 'https://ce.judge0.com' : undefined);
  if (!endpoint) {
    return NextResponse.json({ error: 'Code execution is not configured.' }, { status: 503 });
  }

  const source = buildHarness(payload.source, payload.language, payload.questionId, testCases);
  let url: URL;
  try {
    url = new URL(endpoint);
  } catch {
    return NextResponse.json({ error: 'Invalid code runner configuration' }, { status: 503 });
  }
  url.pathname = `${url.pathname.replace(/\/+$/, '')}/submissions`;
  url.searchParams.set('base64_encoded', 'false');
  url.searchParams.set('wait', 'true');

  const headers = new Headers({ 'Content-Type': 'application/json' });
  if (process.env.JUDGE0_API_KEY) {
    headers.set('X-RapidAPI-Key', process.env.JUDGE0_API_KEY);
    headers.set('X-RapidAPI-Host', url.hostname);
  }

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers,
      redirect: 'error',
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        source_code: source,
        language_id: LANGUAGE_IDS[payload.language],
        cpu_time_limit: 3,
        wall_time_limit: 8,
        memory_limit: 128_000,
        max_processes: 20,
      }),
    });
    if (!response.ok) {
      return NextResponse.json({ error: 'The code runner rejected this submission' }, { status: 502 });
    }
    const result = await response.json() as {
      status?: { description?: string };
      stdout?: string | null;
      stderr?: string | null;
      compile_output?: string | null;
    };
    const status = result.status?.description ?? 'Finished';
    if (status !== 'Accepted') {
      const detail = (result.compile_output || result.stderr || status).trim();
      return NextResponse.json({
        score: 0,
        label: status === 'Accepted' ? 'Accepted' : status,
        feedback: detail || 'The submission did not complete successfully.',
        answer: '',
      });
    }

    const actualLines = normalizeOutput(result.stdout ?? '', payload.language)
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    let passed = 0;
    testCases.forEach((testCase, index) => {
      if (normalizeOutput(actualLines[index] ?? '', payload.language) === normalizeOutput(testCase.expected, payload.language)) passed += 1;
    });
    const score = testCases.length ? Math.round((passed / testCases.length) * 100) : 0;
    return NextResponse.json({
      score,
      label: score === 100 ? 'Accepted' : 'Wrong Answer',
      feedback: `${passed}/${testCases.length} test cases passed.`,
      answer: '',
    });
  } catch (error) {
    console.error('Judge submission failed.', error);
    return NextResponse.json({ error: 'The code runner is unavailable or timed out' }, { status: 502 });
  }
}
