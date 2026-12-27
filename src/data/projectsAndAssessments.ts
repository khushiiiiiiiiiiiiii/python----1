import type { ModuleAssessment, ProjectItem } from "../types/academy";

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-planner",
    level: "beginner",
    title: "Pink Study Countdown & Habit CLI",
    summary: "Build an interactive command-line tracker that splits your remaining syllabus across the days left before exams and logs daily streaks to JSON.",
    concepts: ["Variables", "Loops", "Dictionaries", "File Handling", "JSON"],
    requirements: [
      "Add, view, and mark topics completed from a clean numbered menu.",
      "Calculate daily target topics automatically from remaining days.",
      "Persist all progress inside a local `progress.json` file.",
    ],
    architecture: "Separate `storage.py` (load/save JSON), `planner.py` (daily calculation logic), and `main.py` (CLI prompts).",
    testingTips: [
      "Test dividing when remaining days is 0 (avoid ZeroDivisionError!).",
      "Confirm missing `progress.json` creates a clean default state.",
    ],
    improvements: ["Add colorized terminal output", "Add `--summary` flag using `argparse`", "Export revision sheet to Markdown"],
    crownTitle: "Planner Princess Crown",
  },
  {
    id: "proj-expense-oop",
    level: "intermediate",
    title: "Boutique Budget & Expense Analyzer",
    summary: "Object-oriented expense manager with custom exceptions, category rollups, monthly budget alerts, and CSV export.",
    concepts: ["OOP & Dataclasses", "Properties", "Exceptions", "Comprehensions", "Pytest"],
    requirements: [
      "Model transactions with `@dataclass` and validate positive amounts.",
      "Raise a custom `BudgetExceededError` when spending passes limit.",
      "Group totals by category using dictionaries and sort highest first.",
    ],
    architecture: "`models.py` (Transaction, Category), `ledger.py` (queries & alerts), `tests/test_ledger.py` (pytest suite).",
    testingTips: [
      "Write parametrized pytest tests for empty ledgers and exact budget edge cases.",
      "Mock today's date when testing monthly filters.",
    ],
    improvements: ["Add SQLite persistence", "Plot monthly breakdown with Matplotlib", "Add FastAPI JSON endpoints"],
    crownTitle: "Couture Ledger Tiara",
  },
  {
    id: "proj-autocomplete-dsa",
    level: "advanced",
    title: "Instant Autocomplete & Shortest Route Engine",
    summary: "Combine a Trie (prefix tree) for instant word completion with Dijkstra's shortest path graph solver on a real city map dataset.",
    concepts: ["Tries", "Graphs", "Dijkstra & Min-Heap", "Complexity Analysis", "Caching"],
    requirements: [
      "Insert 10,000+ place names into a Trie returning top 5 suggestions per prefix.",
      "Model roads as weighted adjacency lists and compute shortest path + distance.",
      "Benchmark Trie lookup vs linear list scan and report speedup.",
    ],
    architecture: "`trie.py` (TrieNode + DFS top-K), `router.py` (heapq Dijkstra + path reconstruction), `benchmark.py`.",
    testingTips: [
      "Test disconnected graph nodes (return unreachable gracefully).",
      "Check empty prefix, uppercase/lowercase normalization, and duplicate insertions.",
    ],
    improvements: ["Add A* heuristic using lat/lon", "Wrap in FastAPI with interactive web map", "Serialize Trie cleanly"],
    crownTitle: "DSA Architect Sovereign",
  },
  {
    id: "proj-ai-tutor-api",
    level: "advanced",
    title: "AI Flashcard & Interview Coach API",
    summary: "Build a clean FastAPI backend that stores study notes in PostgreSQL/SQLite, schedules spaced repetition, and generates quiz cards via structured LLM output.",
    concepts: ["FastAPI", "SQL", "HTTP & REST", "Environment Variables", "AI & LLM Apps"],
    requirements: [
      "Expose CRUD endpoints for decks and flashcards with Pydantic validation.",
      "Keep API keys strictly in environment variables (never hardcoded).",
      "Implement SM-2 spaced repetition intervals with automated unit tests.",
    ],
    architecture: "Layered API -> Service -> Repository pattern separating HTTP concerns from database queries.",
    testingTips: [
      "Test invalid payloads return HTTP 422 cleanly.",
      "Mock external LLM calls inside pytest so tests stay deterministic and free.",
    ],
    improvements: ["Add JWT authentication", "Rate-limit generation routes", "Add background workers"],
    crownTitle: "AI Empress Crown",
  },
];

export const MODULE_ASSESSMENTS: ModuleAssessment[] = [
  {
    id: "assess-py-m1",
    moduleId: "py-m1",
    title: "Module 1 Assessment: Python Fundamentals",
    tiaraTitle: "Dreamhouse Foundation Tiara",
    questions: [
      {
        id: "m1-q1",
        question: "What does Python do FIRST before executing line 1 of a script?",
        options: [
          "Runs line 1 directly with zero checks",
          "Parses the whole file into an AST and compiles it to bytecode",
          "Uploads the script to the internet",
          "Converts variables into constants",
        ],
        correctIndex: 1,
        explanation: "CPython parses the full file first (catching SyntaxErrors) and compiles it to bytecode before the PVM executes line 1.",
      },
      {
        id: "m1-q2",
        question: "What is printed by the following snippet?",
        codeSnippet: 'a = [1, 2]\nb = a\nb.append(3)\nprint(len(a))',
        options: ["2", "3", "Error", "None"],
        correctIndex: 1,
        explanation: "`b = a` binds a second label to the exact same list object, so appending through `b` changes `a` too.",
      },
      {
        id: "m1-q3",
        question: "Which expression computes integer division without a decimal remainder?",
        options: ["7 / 2", "7 // 2", "7 % 2", "7 ** 2"],
        correctIndex: 1,
        explanation: "`//` is floor integer division (`7 // 2 == 3`). `%` gives the remainder (`1`).",
      },
      {
        id: "m1-q4",
        question: "Why does Python require consistent indentation (usually 4 spaces)?",
        options: [
          "Strictly for prettier colors",
          "Because indentation defines which statements belong inside a code block",
          "To make files smaller",
          "Only required in loops",
        ],
        correctIndex: 1,
        explanation: "Python uses whitespace indentation instead of curly braces `{}` to define block structure.",
      },
    ],
  },
  {
    id: "assess-dsa-c1",
    moduleId: "dsa-c1",
    title: "DSA Chapter 1: Complexity & Linear Patterns",
    tiaraTitle: "Linear Logic Tiara",
    questions: [
      {
        id: "d1-q1",
        question: "Which growth rate is strictly faster for very large `n`?",
        options: ["O(n^2)", "O(n log n)", "O(n)", "O(log n)"],
        correctIndex: 3,
        explanation: "O(log n) grows dramatically slower than linear, linearithmic, or quadratic time as `n` scales.",
      },
      {
        id: "d1-q2",
        question: "Why is `[x for x in list_a if x in list_b]` slow on huge lists?",
        options: [
          "List comprehensions cannot use `if`",
          "`x in list_b` performs a linear O(m) scan on every iteration, making it O(n·m)",
          "Python sorts `list_b` every loop",
          "It runs recursively",
        ],
        correctIndex: 1,
        explanation: "Converting `list_b` to a `set` turns membership checks into O(1) average time -> O(n + m) total.",
      },
      {
        id: "d1-q3",
        question: "When does the opposite-end Two-Pointer pair sum technique work cleanly?",
        options: [
          "Only on unsorted random lists",
          "When the array is sorted so moving left/right changes the sum predictably",
          "Only for strings",
          "Only when all values are negative",
        ],
        correctIndex: 1,
        explanation: "Sorted order guarantees moving `right` left lowers the sum and moving `left` right raises it.",
      },
    ],
  },
  {
    id: "assess-dsa-c3",
    moduleId: "dsa-c3",
    title: "DSA Chapter 3: Binary Search Mastery",
    tiaraTitle: "Search Sovereign Tiara",
    questions: [
      {
        id: "d3-q1",
        question: "At most how many comparisons does Binary Search need on 1,000,000 sorted items?",
        options: ["About 20", "About 1,000", "About 500,000", "1,000,000"],
        correctIndex: 0,
        explanation: "2²⁰ = 1,048,576, so halving the space hits the target in at most 20 steps!",
      },
      {
        id: "d3-q2",
        question: "Why do we write `left = mid + 1` instead of `left = mid` after checking `nums[mid] < target`?",
        options: [
          "To skip every other element",
          "Because `mid` is already eliminated, and keeping it risks an infinite loop",
          "Because Python slices exclude `mid`",
          "To sort the list faster",
        ],
        correctIndex: 1,
        explanation: "Without excluding `mid`, a 1- or 2-element window can repeat the exact same `mid` forever.",
      },
    ],
  },
];

export const MASTER_PROFESSOR_PROMPT = `ROLE: MY PERSONAL PYTHON PROFESSOR, SOFTWARE ENGINEERING MENTOR & DSA EXPERT

I want you to act as my complete personal Python teacher and Data Structures and Algorithms (DSA) mentor. Teach me EVERYTHING in Python from absolute zero to advanced professional-level programming and interview-ready DSA.

TEACHING PHILOSOPHY:
- Assume I am starting from absolute zero. Never skip fundamentals.
- Explain WHY something works, not just HOW.
- Use real-world analogies, practical examples, and plain-language definitions.
- Break complex concepts into smaller steps and connect new topics to old ones.
- Do not move forward until I demonstrate understanding through exercises.

CURRICULUM:
- Module 1: Programming Fundamentals (what is programming, Python internals, syntax, variables, data types, operators, conditionals, loops, patterns)
- Module 2: Python Data Structures (strings, lists, tuples, sets, dicts, slicing, mutability, shallow/deep copy, comprehensions)
- Module 3: Functions (parameters, *args/**kwargs, scope, lambda, recursion, higher-order functions, closures, decorators)
- Module 4: Object-Oriented Programming (classes, constructors, inheritance, MRO, dunder methods, properties, composition, SOLID)
- Module 5: Advanced Python (iterators, generators, exceptions, files, context managers, typing, dataclasses, async, threading, GC, GIL)
- Module 6: Professional Python Development (clean code, PEP 8, debugging, logging, pytest, mocking, Git, HTTP/APIs, SQL, security, design patterns)
- Module 7: Practical Specializations (Flask/FastAPI, Django, automation, scraping ethics, NumPy, Pandas, Matplotlib, ML, AI/LLM apps)
- Complete 57-Topic DSA Roadmap (complexity, Big O/Omega/Theta, arrays, strings, two pointers, sliding window, prefix sums, hashing, linked lists, stacks, queues, recursion, backtracking, binary search, sorting, trees, AVL/Red-Black, heaps, tries, graphs, BFS/DFS, topo sort, Dijkstra/Bellman-Ford/Floyd-Warshall, MST, DSU, greedy, DP, memo/tabulation, knapsack, LCS/LIS, bit manipulation, monotonic stacks, segment/Fenwick trees, sparse tables, advanced graph algorithms).

FOR EVERY TOPIC:
1. Follow the 16-part Code Explanation System (intro, why, analogy, technical, syntax, basic code, line-by-line, keywords, internal execution, memory diagram, dry run, output, common mistakes, complexity, applications, beginner-to-advanced examples).
2. Provide step-by-step visual diagrams (pointer arrows, stack/queue states, trees, graphs, DP tables, dry-run tables).
3. Assign 10 exercises (3 beginner, 3 intermediate, 2 advanced, 1 real-world challenge, 1 logic problem) WITHOUT immediately revealing solutions.
4. When I submit my code: evaluate it, explain mistakes and WHY, suggest improvements, compare time/space complexity, and only then mark the topic complete.`;
