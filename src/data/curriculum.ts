import type { CurriculumModule, CurriculumTopic, Difficulty, VisualizerId } from "../types/academy";

type TopicSeed = [
  title: string,
  subtitle: string,
  crownTitle: string,
  visualizerId?: VisualizerId,
  hasBuiltInLesson?: boolean,
];

function buildModuleTopics(
  moduleId: string,
  track: "python" | "dsa",
  moduleNumber: number,
  difficulty: Difficulty,
  basePrereq: string[],
  seeds: TopicSeed[]
): CurriculumTopic[] {
  return seeds.map(([title, subtitle, crownTitle, visualizerId, hasBuiltInLesson], idx) => {
    const id = `${moduleId}-t${idx + 1}`;
    const prevTitle = idx > 0 ? [seeds[idx - 1][0]] : basePrereq;
    return {
      id,
      track,
      moduleId,
      moduleNumber,
      order: idx + 1,
      title,
      subtitle,
      difficulty,
      prerequisites: prevTitle,
      crownTitle,
      estimatedMinutes: difficulty === "beginner" ? 18 : difficulty === "intermediate" ? 26 : 34,
      visualizerId,
      hasBuiltInLesson,
    };
  });
}

export const PYTHON_MODULES: CurriculumModule[] = [
  {
    id: "py-m1",
    track: "python",
    number: 1,
    title: "Programming Fundamentals",
    description: "Start from absolute zero: how computers think, how Python runs, syntax, data, decisions, and loops.",
    tiaraTitle: "Dreamhouse Foundation Tiara",
    prerequisites: ["None — Start from Zero"],
    topics: buildModuleTopics("py-m1", "python", 1, "beginner", [], [
      ["What is Programming?", "Logic, instructions, algorithms, and how computers obey you", "First Spark Tiara", undefined, true],
      ["What is Python?", "Why Python dominates engineering, AI, web, and interviews", "Python Charm Crown", undefined, true],
      ["How Python Works Internally", "Source code, bytecode, PVM, memory, and execution flow", "Bytecode Belle Crown", "memory", true],
      ["Installing Python & IDE Setup", "Python 3.12+, VS Code, terminal, and running smoothly", "Studio Setup Tiara", undefined, true],
      ["Writing & Executing Your First Program", "print(), comments, scripts, and reading output", "Hello World Diadem", undefined, true],
      ["Syntax, Indentation & Comments", "Why whitespace is structure in Python and clean notes", "Indentation Duchess Crown", undefined, true],
      ["Variables & Constants", "Named labels pointing to objects in memory", "Variable Velvet Crown", "memory", true],
      ["Data Types", "int, float, str, bool, None, and checking with type()", "Datatype Doll Crown", "memory", true],
      ["Type Conversion", "Implicit vs explicit casting and avoiding ValueError", "Casting Pearl Tiara", undefined, true],
      ["Input & Output", "Interactive programs using input(), print(), and f-strings", "Dialogue Ribbon Crown", undefined, true],
      ["Operators", "Arithmetic, comparison, logical, assignment, membership", "Operator Opal Tiara", undefined, true],
      ["Expressions", "Evaluation order, precedence, and building clear formulas", "Expression Satin Crown", undefined, true],
      ["Conditional Statements", "if, elif, else, truthiness, and branching decisions", "Decision Diamond Crown", undefined, true],
      ["Loops", "for loops, while loops, range(), break, and continue", "Loop Loveliness Crown", undefined, true],
      ["Nested Loops", "Loops inside loops, coordinates, and 2D iteration thinking", "Grid Glamour Tiara", undefined, true],
      ["Pattern Programming", "Stars, pyramids, diamonds, and visual loop mastery", "Pattern Princess Crown", undefined, true],
    ]),
  },
  {
    id: "py-m2",
    track: "python",
    number: 2,
    title: "Python Data Structures",
    description: "Store, slice, transform, and copy collections cleanly with Python's core built-in containers.",
    tiaraTitle: "Velvet Collection Tiara",
    prerequisites: ["Module 1: Programming Fundamentals"],
    topics: buildModuleTopics("py-m2", "python", 2, "beginner", ["Loops & Conditionals"], [
      ["Strings & String Operations", "Unicode text, immutability, formatting, and essential methods", "String Silk Crown"],
      ["Lists & List Methods", "Ordered mutable sequences, append, pop, sort, and slicing", "List Luster Crown", "memory", true],
      ["Tuples", "Immutable ordered records, unpacking, and safe returns", "Tuple Topaz Tiara"],
      ["Sets", "Unordered unique items and fast O(1) math set operations", "Set Sapphire Crown"],
      ["Dictionaries", "Key-value hash maps for lightning-fast lookups", "Dict Diamond Tiara"],
      ["Nested Data Structures", "Lists of dicts, matrices, and modeling real JSON data", "Nesting Nebula Crown"],
      ["Indexing & Slicing", "Positive/negative indices, steps, and reversing sequences", "Slicing Shimmer Tiara"],
      ["Mutable vs Immutable Objects", "Why some edits mutate in place and others make copies", "Mutability Pearl Crown", "memory"],
      ["Shallow Copy vs Deep Copy", "copy.copy(), copy.deepcopy(), and avoiding shared bugs", "Copy Couture Tiara", "memory"],
      ["List Comprehensions", "Readable Pythonic transformations and filtering in one line", "Comprehension Crown"],
      ["Dictionary & Set Comprehensions", "Build dicts and sets expressively without clutter", "Expressive Jewel Tiara"],
    ]),
  },
  {
    id: "py-m3",
    track: "python",
    number: 3,
    title: "Functions",
    description: "Write reusable, composable logic from basic definitions through scope, recursion, closures, and decorators.",
    tiaraTitle: "Function Couture Tiara",
    prerequisites: ["Module 2: Python Data Structures"],
    topics: buildModuleTopics("py-m3", "python", 3, "intermediate", ["Data Structures"], [
      ["Defining & Calling Functions", "def, modularity, DRY principle, and clear docstrings", "Callable Rose Crown", "recursion", true],
      ["Parameters & Arguments", "Inputs to functions vs values passed at call sites", "Parameter Petal Tiara"],
      ["Return Statements", "Returning values, multiple returns, and implicit None", "Return Ruby Crown"],
      ["Default Arguments", "Safe defaults and avoiding the mutable default trap", "Default Daisy Tiara"],
      ["Keyword Arguments", "Readable call sites with named parameters", "Keyword Kiss Crown"],
      ["Positional Arguments", "Order-based matching and positional-only markers", "Positional Pearl Tiara"],
      ["*args and **kwargs", "Flexible variadic functions and argument unpacking", "Starlight Args Crown"],
      ["Scope & Namespaces", "LEGB rule: Local, Enclosing, Global, and Built-in", "Namespace Nova Tiara", "recursion"],
      ["Local & Global Variables", "Lifetime, shadowing, global, and nonlocal carefully", "Scope Silk Crown"],
      ["Lambda Functions", "Tiny anonymous functions for sorting keys and callbacks", "Lambda Lace Tiara"],
      ["Recursion", "Base cases, recursive leaps, and call-stack visualization", "Recursion Royal Crown", "recursion", true],
      ["Higher-Order Functions", "Functions that accept or return other functions", "Order Orchid Tiara"],
      ["Closures", "Functions that remember their enclosing lexical environment", "Closure Crystal Crown"],
      ["Decorators", "Wrap behavior cleanly with @syntax, wraps, and timing", "Decorator Dynasty Tiara"],
    ]),
  },
  {
    id: "py-m4",
    track: "python",
    number: 4,
    title: "Object-Oriented Programming",
    description: "Model real-world systems with classes, encapsulation, inheritance, MRO, dunder methods, and SOLID design.",
    tiaraTitle: "Architecture Sovereign Tiara",
    prerequisites: ["Module 3: Functions"],
    topics: buildModuleTopics("py-m4", "python", 4, "intermediate", ["Functions & Scope"], [
      ["Classes & Objects", "Blueprints, instances, identity, and self explained", "Class Cameo Crown"],
      ["Constructors", "__init__, __new__, and validating initial object state", "Constructor Tiara"],
      ["Instance & Class Variables", "Per-object state vs shared class attributes", "Attribute Aura Crown"],
      ["Instance, Class & Static Methods", "When to use self, @classmethod, and @staticmethod", "Method Mirage Tiara"],
      ["Encapsulation", "Conventions (_private, __mangling) and clean boundaries", "Capsule Crown"],
      ["Abstraction", "ABCs, interfaces, and hiding complexity behind intent", "Abstract Amethyst Tiara"],
      ["Inheritance", "Extending behavior responsibly and using super()", "Heirloom Heart Crown"],
      ["Polymorphism", "Duck typing and interchangeable interfaces", "Prism Poly Tiara"],
      ["Method Overriding", "Customizing inherited behavior safely", "Override Opal Crown"],
      ["Method Overloading Concepts", "Why Python uses defaults, *args, and singledispatch", "Dispatch Dream Tiara"],
      ["Multiple Inheritance", "Mixins, diamond problem, and cautious design", "Diamond Mixin Crown"],
      ["Method Resolution Order (MRO)", "C3 linearization and Class.mro() lookup chains", "MRO Majesty Tiara"],
      ["Dunder Methods", "__repr__, __str__, __eq__, __len__, __add__, __lt__", "Dunder Diva Crown"],
      ["Properties", "@property getters, setters, and computed attributes", "Property Pink Tiara"],
      ["Composition", "Preferring has-a assembly over fragile inheritance trees", "Composer Crown"],
      ["SOLID Principles", "Single Responsibility through Dependency Inversion in Python", "SOLID Sovereign Tiara"],
    ]),
  },
  {
    id: "py-m5",
    track: "python",
    number: 5,
    title: "Advanced Python",
    description: "Master generators, context managers, typing, async concurrency, garbage collection, and CPython internals.",
    tiaraTitle: "CPython Empress Tiara",
    prerequisites: ["Module 4: Object-Oriented Programming"],
    topics: buildModuleTopics("py-m5", "python", 5, "advanced", ["OOP & Dunder Methods"], [
      ["Iterators & Iterables", "__iter__, __next__, StopIteration, and lazy loops", "Iterator Iris Crown"],
      ["Generators & yield", "Memory-efficient streaming pipelines with yield", "Generator Garnet Tiara"],
      ["Exception Handling", "try, except, else, finally, and clean error paths", "Rescue Rose Crown"],
      ["Custom Exceptions", "Domain-specific exception hierarchies with rich context", "Guard Jewel Tiara"],
      ["File Handling", "Reading/writing text, CSV, binary files, and pathlib", "Archive Velvet Crown"],
      ["Context Managers", "with statements, __enter__/__exit__, and contextlib", "Context Coral Tiara"],
      ["Modules & Packages", "Structuring clean multi-file Python codebases", "Package Pearl Crown"],
      ["Import System", "sys.path, __name__ == '__main__', circular imports", "Import Ivory Tiara"],
      ["Virtual Environments", "Isolating project dependencies cleanly with venv", "Sandbox Satin Crown"],
      ["PIP & Package Management", "requirements.txt, pyproject.toml, and lockfiles", "Registry Ribbon Tiara"],
      ["Regular Expressions", "Pattern matching, groups, validation with re", "Regex Radiant Crown"],
      ["Functional Programming", "Pure functions, immutability, and composition", "Pure Petal Tiara"],
      ["Map, Filter & Reduce", "Transforming streams and comparing to comprehensions", "Pipeline Pink Crown"],
      ["Type Hints", "Modern annotations, Union, Optional, Protocol, Generics", "Typed Tiara"],
      ["Dataclasses", "Zero-boilerplate structured models with @dataclass", "Dataclass Diamond Crown"],
      ["Enums", "Safe named constants with Enum and IntEnum", "Enum Emerald Tiara"],
      ["Async Programming", "Event loop, async/await, asyncio.gather for I/O", "Async Aura Crown"],
      ["Threads & Multiprocessing", "I/O-bound vs CPU-bound parallelism in practice", "Parallel Pearl Tiara"],
      ["Memory Management", "Object headers, arenas, reference counting basics", "Memory Moon Crown", "memory"],
      ["Garbage Collection", "Cyclic garbage collector and avoiding reference leaks", "Collector Crown", "memory"],
      ["Python Internals", "AST, bytecode disassembler (dis), frame objects", "Internals Icon Tiara"],
      ["GIL & Concurrency Concepts", "Global Interpreter Lock and scaling Python workloads", "GIL Goddess Crown"],
    ]),
  },
  {
    id: "py-m6",
    track: "python",
    number: 6,
    title: "Professional Python Development",
    description: "Ship production software: PEP 8, pytest, Git, APIs, SQL databases, security, patterns, and architecture.",
    tiaraTitle: "Staff Engineer Tiara",
    prerequisites: ["Module 5: Advanced Python"],
    topics: buildModuleTopics("py-m6", "python", 6, "advanced", ["Advanced Python"], [
      ["Clean Code", "Naming, cohesion, readability, and refactoring habits", "Clean Couture Crown"],
      ["PEP 8", "Official Python style conventions and linters", "Style Star Tiara"],
      ["Debugging", "Tracebacks, breakpoints, pdb, and root-cause thinking", "Debug Diamond Crown"],
      ["Logging", "Structured logs, levels, formatters over raw prints", "Chronicle Tiara"],
      ["Unit Testing", "Testing contracts, edge cases, and regression safety", "Verify Velvet Crown"],
      ["Pytest", "Fixtures, parametrize, markers, and coverage", "Pytest Princess Tiara"],
      ["Mocking", "Isolating external APIs and time with unittest.mock", "Mocking Mirage Crown"],
      ["Git & GitHub", "Commits, branches, pull requests, and clean history", "Commit Queen Tiara"],
      ["Working with APIs", "REST clients, timeouts, retries, and pagination", "API Allure Crown"],
      ["JSON", "Serialization, schema validation, and nested payloads", "JSON Jewel Tiara"],
      ["HTTP Fundamentals", "Methods, status codes, headers, and idempotency", "HTTP Halo Crown"],
      ["SQL & Database Connectivity", "Parameterized queries, joins, indexes, transactions", "SQL Silk Tiara"],
      ["SQLite & PostgreSQL Fundamentals", "Local prototyping vs production relational engines", "Database Diva Crown"],
      ["Environment Variables", "12-factor config and keeping secrets outside code", "Secrets Safe Tiara"],
      ["Security Fundamentals", "Injection prevention, hashing, OWASP essentials", "Sentinel Crown"],
      ["Performance Optimization", "Profiling first with cProfile, caching, vectorization", "Turbo Topaz Tiara"],
      ["Design Patterns", "Factory, Strategy, Observer, Adapter, Dependency Injection", "Pattern Duchess Crown"],
      ["Software Architecture", "Layering, modularity, boundaries, and trade-offs", "Architect Empress Tiara"],
    ]),
  },
  {
    id: "py-m7",
    track: "python",
    number: 7,
    title: "Practical Python Specializations",
    description: "Explore career tracks: web backends, automation, data analysis, visualization, ML, and AI apps.",
    tiaraTitle: "Polymath Queen Tiara",
    prerequisites: ["Module 6: Professional Python Development"],
    topics: buildModuleTopics("py-m7", "python", 7, "advanced", ["Professional Python"], [
      ["Web Development", "Request/response lifecycle, templating, APIs, auth", "Web Couture Crown"],
      ["Flask & FastAPI", "Microframeworks, type-validated REST APIs, OpenAPI", "FastAPI Fairy Tiara"],
      ["Django", "Batteries-included ORM, admin, migrations, security", "Django Duchess Crown"],
      ["Automation & Scripting", "CLI tools, scheduling, batch file & email workflows", "Auto Allure Crown"],
      ["Web Scraping & Ethics", "HTML parsing, rate limits, robots.txt, responsible use", "Ethics Opal Tiara"],
      ["Data Analysis", "Cleaning, grouping, summarizing real datasets", "Insight Iris Crown"],
      ["NumPy", "Vectorized ndarrays, broadcasting, and numeric speed", "NumPy Nova Tiara"],
      ["Pandas", "DataFrames, joins, missing values, pivot tables", "Pandas Pearl Crown"],
      ["Data Visualization", "Picking truthful charts and clear storytelling", "Chart Charm Tiara"],
      ["Matplotlib", "Axes, labels, styling, subplots, and publication figures", "Plot Princess Crown"],
      ["Machine Learning Fundamentals", "Train/val/test splits, regression, classification, metrics", "ML Majesty Crown"],
      ["AI & LLM Application Development", "Prompting, tool calling, structured outputs, evaluation", "AI Empress Tiara"],
    ]),
  },
];

const DSA_CHAPTERS: Array<{
  id: string;
  number: number;
  title: string;
  description: string;
  tiaraTitle: string;
  difficulty: Difficulty;
  prereq: string[];
  topics: TopicSeed[];
}> = [
  {
    id: "dsa-c1",
    number: 1,
    title: "Complexity & Linear Foundations",
    description: "Measure algorithm speed and memory, then master arrays, strings, two pointers, sliding windows, and hashing.",
    tiaraTitle: "Linear Logic Tiara",
    difficulty: "beginner",
    prereq: ["Python Modules 1–2"],
    topics: [
      ["Time & Space Complexity", "Measure growth rates and interview scalability clearly", "Big-O Blossom Crown", undefined, true],
      ["Big O, Omega & Theta Notation", "Worst, best, and tight asymptotic bounds intuitively", "Asymptotic Aura Tiara"],
      ["Arrays & Dynamic Arrays", "Contiguous memory, resizing amortization, O(1) indexing", "Array Angel Crown", "memory"],
      ["Strings", "Immutable character sequences, builders, and pattern tricks", "String Starlight Tiara"],
      ["Two-Pointer Technique", "Converging and fast/slow pointers in O(n) time", "Two-Pointer Tiara", "two-pointer", true],
      ["Sliding Window", "Fixed and dynamic windows for subarray/substring problems", "Window Whisper Crown", "two-pointer"],
      ["Prefix Sums", "Precompute cumulative totals for O(1) range queries", "Prefix Pearl Tiara"],
      ["Hashing & Hash Maps", "Hash functions, collisions, and O(1) average lookup", "Hash Harmony Crown"],
      ["Sets", "Deduplication, membership checks, and cycle detection", "Unique Gem Tiara"],
    ],
  },
  {
    id: "dsa-c2",
    number: 2,
    title: "Linked Lists, Stacks, Queues & Recursion",
    description: "Manipulate node pointers, FIFO/LIFO structures, call stacks, and systematic backtracking search.",
    tiaraTitle: "Pointer Princess Tiara",
    difficulty: "intermediate",
    prereq: ["DSA Chapter 1"],
    topics: [
      ["Linked Lists", "Singly, doubly, reversal, cycle detection, dummy heads", "Linked Lace Crown"],
      ["Stacks", "LIFO operations, balanced brackets, expression parsing", "Stack Satin Tiara", "stack-queue", true],
      ["Queues & Deques", "FIFO buffers, collections.deque, monotonic sliding", "Queue Quartz Crown", "stack-queue"],
      ["Circular Queues", "Ring buffers with modulo wrap-around pointers", "Ring Ribbon Tiara", "stack-queue"],
      ["Recursion", "Trusting the recursive leap and tracing call frames", "Recursion Ruby Crown", "recursion"],
      ["Backtracking", "Choose, explore, unchoose for subsets, N-Queens, Sudoku", "Backtrack Belle Tiara", "recursion"],
    ],
  },
  {
    id: "dsa-c3",
    number: 3,
    title: "Searching & Sorting Mastery",
    description: "Cut search spaces in half with binary search variations and compare divide-and-conquer sorting algorithms.",
    tiaraTitle: "Search Sovereign Tiara",
    difficulty: "intermediate",
    prereq: ["DSA Chapter 2"],
    topics: [
      ["Searching Algorithms", "Linear search, sentinel checks, and search invariants", "Seeker Silk Crown"],
      ["Binary Search & Variations", "Exact match, lower/upper bound, search on answer", "Binary Search Sovereign", "binary-search", true],
      ["Sorting Algorithms", "Stability, in-place traits, bubble, selection, insertion", "Sorting Shimmer Tiara", "sorting"],
      ["Merge Sort", "Stable O(n log n) divide-and-conquer sorting", "Merge Majesty Crown", "sorting"],
      ["Quick Sort", "Partitioning, pivot choice, and randomized O(n log n)", "Pivot Pearl Tiara", "sorting"],
      ["Heap Sort", "Sorting in place using binary heap properties", "Heap Halo Crown", "sorting"],
    ],
  },
  {
    id: "dsa-c4",
    number: 4,
    title: "Trees, Heaps & Tries",
    description: "Navigate hierarchical data: binary trees, BSTs, balanced rotations, priority queues, and prefix trees.",
    tiaraTitle: "Canopy Queen Tiara",
    difficulty: "intermediate",
    prereq: ["Recursion & Sorting"],
    topics: [
      ["Trees", "Roots, leaves, height, depth, and general representations", "Tree Topaz Crown"],
      ["Binary Trees", "Node structure, diameter, LCA, and recursive thinking", "Binary Blossom Tiara"],
      ["Binary Search Trees", "Ordering invariant, insert, search, delete cases", "BST Beauty Crown"],
      ["Tree Traversals", "Preorder, inorder, postorder, and level-order BFS", "Traversal Tiara"],
      ["Balanced Trees", "Why height O(log n) guarantees fast operations", "Balance Belle Crown"],
      ["AVL Trees", "Height balance factors and LL/RR/LR/RL rotations", "AVL Amethyst Tiara"],
      ["Red-Black Trees", "Color invariants used inside real standard libraries", "Ruby-Obsidian Crown"],
      ["Heaps & Priority Queues", "heapq, top-K problems, and median streams", "Priority Pearl Tiara"],
      ["Tries", "Prefix trees for autocomplete and dictionary search", "Trie Tinsel Crown"],
    ],
  },
  {
    id: "dsa-c5",
    number: 5,
    title: "Graphs & Shortest Paths",
    description: "Model networks with adjacency lists, BFS/DFS, topological ordering, Dijkstra, Bellman-Ford, MST, and DSU.",
    tiaraTitle: "Network Empress Tiara",
    difficulty: "advanced",
    prereq: ["Trees, Queues & Heaps"],
    topics: [
      ["Graphs", "Directed, undirected, weighted, adjacency list vs matrix", "Graph Glamour Crown", "graph"],
      ["BFS (Breadth-First Search)", "Layer-by-layer shortest paths in unweighted graphs", "BFS Butterfly Tiara", "graph"],
      ["DFS (Depth-First Search)", "Deep exploration, cycles, connected components", "DFS Diamond Crown", "graph"],
      ["Topological Sorting", "Kahn's BFS & DFS order for DAG dependencies", "Topo Tulip Tiara", "graph"],
      ["Shortest Path Algorithms", "Choosing the right algorithm by weights and cycles", "Pathway Pearl Crown", "graph"],
      ["Dijkstra's Algorithm", "Min-heap greedy shortest paths for non-negative weights", "Dijkstra Diva Tiara", "graph"],
      ["Bellman-Ford Algorithm", "Edge relaxation handling negative edge weights", "Bellman Bow Crown", "graph"],
      ["Floyd-Warshall Algorithm", "All-pairs shortest paths via 3-loop DP matrix", "Warshall Wing Tiara", "dp"],
      ["Minimum Spanning Trees", "Connecting all vertices at minimum total edge cost", "Spanning Silk Crown", "graph"],
      ["Kruskal's Algorithm", "Sort edges + Disjoint Set Union to build MST", "Kruskal Kiss Tiara", "graph"],
      ["Prim's Algorithm", "Grow MST greedily using a min-heap frontier", "Prim Petal Crown", "graph"],
      ["Disjoint Set Union (DSU)", "Union by rank + path compression near O(1)", "Union Opal Tiara"],
    ],
  },
  {
    id: "dsa-c6",
    number: 6,
    title: "Greedy & Dynamic Programming",
    description: "Recognize optimal substructure, convert recursion to memoization and tabulation, and solve classic DP patterns.",
    tiaraTitle: "DP Dynasty Tiara",
    difficulty: "advanced",
    prereq: ["Recursion & Graphs"],
    topics: [
      ["Greedy Algorithms", "Local choice proofs, intervals, and scheduling", "Greedy Garnet Crown"],
      ["Dynamic Programming", "Overlapping subproblems + optimal substructure mastery", "DP Duchess Crown", "dp", true],
      ["Memoization", "Top-down caching to eliminate exponential recomputation", "Memo Mirage Tiara", "dp"],
      ["Tabulation", "Bottom-up iterative tables and space optimization", "Table Topaz Crown", "dp"],
      ["1D & 2D DP", "Climbing stairs, house robber, unique grid paths", "Grid Goddess Tiara", "dp"],
      ["Knapsack Problems", "0/1, unbounded, subset sum, and partition patterns", "Knapsack Jewel Crown", "dp"],
      ["Longest Common Subsequence", "2D string alignment and edit distance family", "LCS Luster Tiara", "dp"],
      ["Longest Increasing Subsequence", "O(n^2) DP and O(n log n) patience sorting", "LIS Lily Crown", "binary-search"],
    ],
  },
  {
    id: "dsa-c7",
    number: 7,
    title: "Advanced Techniques & Competitive Patterns",
    description: "Stand out in tough interviews with bitmasks, monotonic stacks, range query trees, and advanced graph algorithms.",
    tiaraTitle: "Grandmaster Crown Tiara",
    difficulty: "advanced",
    prereq: ["DSA Chapters 1–6"],
    topics: [
      ["Bit Manipulation", "AND, OR, XOR, shifts, bitmasks, and power-of-two tricks", "Bitwise Bow Crown"],
      ["Monotonic Stacks & Queues", "Next greater element and O(n) sliding window max", "Monotonic Moon Tiara", "stack-queue"],
      ["Segment Trees", "Range queries and point updates in O(log n)", "Segment Star Crown"],
      ["Fenwick Trees (BIT)", "Compact prefix sums and updates using lowbit", "Fenwick Fairy Tiara"],
      ["Sparse Tables", "O(1) idempotent range min/max queries on static arrays", "Sparse Satin Crown"],
      ["Advanced Graph Algorithms", "Tarjan SCC, bridges, articulation points, max flow overview", "Tarjan Tiara", "graph"],
      ["Advanced Problem-Solving Patterns", "Combining patterns, invariants, and interview strategy", "Grandmaster Rose Crown"],
    ],
  },
];

export const DSA_MODULES: CurriculumModule[] = DSA_CHAPTERS.map((ch) => ({
  id: ch.id,
  track: "dsa",
  number: ch.number,
  title: ch.title,
  description: ch.description,
  tiaraTitle: ch.tiaraTitle,
  prerequisites: ch.prereq,
  topics: buildModuleTopics(ch.id, "dsa", ch.number, ch.difficulty, ch.prereq, ch.topics),
}));

export const ALL_MODULES: CurriculumModule[] = [...PYTHON_MODULES, ...DSA_MODULES];

export const ALL_TOPICS: CurriculumTopic[] = ALL_MODULES.flatMap((m) => m.topics);

export const DEFAULT_TOPIC_ID = "py-m1-t1";

export function getTopicById(id: string): CurriculumTopic | undefined {
  return ALL_TOPICS.find((t) => t.id === id);
}

export function getModuleById(id: string): CurriculumModule | undefined {
  return ALL_MODULES.find((m) => m.id === id);
}

export function getAdjacentTopics(id: string): {
  prev?: CurriculumTopic;
  next?: CurriculumTopic;
} {
  const index = ALL_TOPICS.findIndex((t) => t.id === id);
  if (index === -1) return {};
  return {
    prev: index > 0 ? ALL_TOPICS[index - 1] : undefined,
    next: index < ALL_TOPICS.length - 1 ? ALL_TOPICS[index + 1] : undefined,
  };
}
