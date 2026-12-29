import type { ExerciseItem, LessonContent } from "../types/academy";
import { MODULE_1_EXTRA_LESSONS } from "./module1Lessons";

function ex(
  id: string,
  level: ExerciseItem["level"],
  title: string,
  prompt: string,
  starterCode: string,
  hints: [string, string, string],
  solution: string
): ExerciseItem {
  return { id, level, title, prompt, starterCode, hints, solution };
}

export const FEATURED_LESSONS: Record<string, LessonContent> = {
  ...MODULE_1_EXTRA_LESSONS,
  "py-m1-t1": {
    source: "built-in",
    crownTitle: "First Spark Tiara",
    conceptIntro:
      "Programming is the craft of writing clear, step-by-step instructions so a computer can solve a problem for you reliably, accurately, and at lightning speed. You do not need to be a math genius or have coded before — if you can write a baking recipe or give directions to a friend, you already understand the heart of programming.",
    whyItExists:
      "A computer is extraordinarily fast, yet completely literal. It cannot guess what you mean, feel bored, or improvise when a step is missing. Programming exists to bridge human intent (what we want done) and machine execution (the exact electrical rules silicon chips follow).",
    realWorldAnalogy:
      "Think of a luxury Barbie café. You are the head chef writing a recipe card for a brand-new kitchen robot. If you write 'make strawberry latte,' the robot freezes! Instead, you break it into crystal-clear steps: heat 180ml milk, add 2 pumps rose syrup, stir 10 times, pour into a pink mug. That recipe card is an algorithm. Writing that recipe in a language the robot understands is programming.",
    technicalExplanation:
      "Every program blends three fundamental building blocks: (1) Input — data entering the system (a click, a name, a photo); (2) Process — logical steps, decisions, and repetitions transforming that data; (3) Output — the useful result returned to the user. A human writes source code in a readable language like Python; a translator turns those instructions into low-level operations the CPU executes millions of times per second.",
    syntaxSummary:
      "# A tiny recipe written in Python\naction_name = value      # remember information\nprint(message)           # show output on screen",
    basicCode: `name = "Barbie"
cups = 2
print("Welcome to PinkPy,", name)
total_ml = cups * 180
print("Milk needed (ml):", total_ml)`,
    lineByLine: [
      { line: 1, code: 'name = "Barbie"', explanation: "Creates a labeled sticky note named `name` pointing to the text \"Barbie\". Quotes tell Python this is literal text, not a command." },
      { line: 2, code: "cups = 2", explanation: "Stores the whole number 2 under the label `cups`. No quotes are used because 2 is a number we want to calculate with." },
      { line: 3, code: 'print("Welcome to PinkPy,", name)', explanation: "Calls Python's built-in `print` action to display the greeting and whatever value `name` holds, separated by a space." },
      { line: 4, code: "total_ml = cups * 180", explanation: "Looks up `cups` (which is 2), multiplies it by 180 using `*`, and attaches the label `total_ml` to the answer 360." },
      { line: 5, code: 'print("Milk needed (ml):", total_ml)', explanation: "Displays the label text followed by the calculated number 360 on a fresh line." },
    ],
    keywordsAndSymbols: [
      { term: "=", meaning: "Assignment symbol — attaches a name label on the left to the value computed on the right (does NOT check equality)." },
      { term: "print(...)", meaning: "A built-in function that outputs text or values so humans can see what the program produced." },
      { term: '"..."', meaning: "Quotation marks define a string (plain text) so Python treats the characters as data." },
      { term: "*", meaning: "Multiplication operator for numbers." },
      { term: "Algorithm", meaning: "A finite, unambiguous sequence of steps that solves a problem before you even pick a coding language." },
    ],
    internalExecution:
      "Python reads your script from top to bottom, one statement at a time. On line 4, Python evaluates the RIGHT side (`cups * 180` -> `2 * 180` -> `360`) first, reserves a small object for `360` in RAM (your computer's working memory), and only then points the name `total_ml` to that object.",
    memoryDiagram: [
      { label: "name", value: '"Barbie"', note: "str object stored in memory" },
      { label: "cups", value: "2", note: "int object stored in memory" },
      { label: "total_ml", value: "360", note: "computed from cups * 180" },
    ],
    dryRun: [
      { step: "Line 1", state: 'name = "Barbie"', output: "(none yet)" },
      { step: "Line 2", state: 'name = "Barbie", cups = 2', output: "(none yet)" },
      { step: "Line 3", state: "unchanged", output: "Welcome to PinkPy, Barbie" },
      { step: "Line 4", state: 'name = "Barbie", cups = 2, total_ml = 360', output: "(none yet)" },
      { step: "Line 5", state: "unchanged", output: "Milk needed (ml): 360" },
    ],
    expectedOutput: "Welcome to PinkPy, Barbie\nMilk needed (ml): 360",
    commonMistakes: [
      {
        mistake: 'Forgetting quotes around text: print(Hello)',
        why: "Without quotes, Python assumes `Hello` is a variable name you created earlier. When it cannot find that label, it stops with a NameError.",
        fix: 'Wrap literal text in matching quotes: print("Hello").',
      },
      {
        mistake: "Using the variable before creating it",
        why: "Python executes top-to-bottom. Referring to `total_ml` before the line that assigns it confuses the interpreter.",
        fix: "Always define your labeled values above the lines that read them.",
      },
      {
        mistake: "Confusing programming with memorizing syntax",
        why: "Syntax is just grammar. Great engineers think through the problem steps in plain English first, then translate to Python.",
        fix: "Write 3–4 short plain-English steps before typing your code.",
      },
    ],
    complexity: {
      time: "O(1) — Constant time",
      space: "O(1) — Constant memory",
      note: "This simple recipe always executes exactly 5 steps and stores 3 small values, regardless of anything else.",
    },
    realWorldApplications: [
      "Streaming apps deciding which song or anime episode plays next using step-by-step rules.",
      "Navigation maps calculating the shortest pink-highlighted route through city streets.",
      "E-commerce checkouts computing totals, discounts, taxes, and receipts instantly.",
      "Automated study planners reminding you which topic needs revision before exams.",
    ],
    advancedExample: {
      title: "Preview: A tiny reusable café calculator (you will master this in Module 3)",
      code: `def milk_for_orders(guest_names, ml_per_cup=180):
    total = len(guest_names) * ml_per_cup
    return f"Prepare {total}ml of rose milk for {len(guest_names)} guests!"

guests = ["Aria", "Maya", "Satoru"]
print(milk_for_orders(guests))`,
      explanation:
        "Even advanced programs are still just Input (`guests`), Process (`len * ml_per_cup`), and Output (`return` + `print`). Every module ahead gives you cleaner tools to express bigger ideas.",
    },
    exercises: [
      ex("p1-b1", "beginner", "Your First Welcome Card", "Store your name in a variable called `my_name` and print a warm welcome message that includes it.", '# Write your code below\n', [
        "Start by writing my_name = \"YourName\" on line 1.",
        "Use print() with a comma to combine text and your variable.",
        'Example shape: print("Hello,", my_name)',
      ], 'my_name = "Khushi"\nprint("Welcome to PinkPy Academy,", my_name)'),
      ex("p1-b2", "beginner", "Count Your Study Days", "You have `days = 5` and you study `hours_per_day = 3`. Compute `total_hours` and print it clearly.", "days = 5\nhours_per_day = 3\n# Compute total_hours\n", [
        "Multiply `days` and `hours_per_day` with the * symbol.",
        "Save the result in a variable named `total_hours`.",
        'Print it using print("Total study hours:", total_hours).',
      ], 'days = 5\nhours_per_day = 3\ntotal_hours = days * hours_per_day\nprint("Total study hours:", total_hours)'),
      ex("p1-b3", "beginner", "Swap the Order", "Create two variables: `first = \"tea\"` and `second = \"matcha\"`. Print `second` first, then `first`.", 'first = "tea"\nsecond = "matcha"\n', [
        "You can call print() once per line, or pass multiple items separated by commas.",
        "Put `second` before `first` inside print().",
        'print(second, first) outputs "matcha tea".',
      ], 'first = "tea"\nsecond = "matcha"\nprint(second)\nprint(first)'),
      ex("p1-i1", "intermediate", "Recipe Scaler Algorithm", "A single cupcake needs 2 eggs and 50 grams of sugar. Given `cupcakes = 6`, compute and print the total eggs and sugar needed.", "cupcakes = 6\n", [
        "Calculate eggs_needed and sugar_needed separately.",
        "Use * to multiply each per-cupcake amount by `cupcakes`.",
        "Print both totals with clear labels so a baker can read them immediately.",
      ], 'cupcakes = 6\neggs_needed = cupcakes * 2\nsugar_needed = cupcakes * 50\nprint("Eggs needed:", eggs_needed)\nprint("Sugar (g):", sugar_needed)'),
      ex("p1-i2", "intermediate", "Three-Step Budget Tracker", "Start with `allowance = 1000`. Subtract `book_cost = 320` and `coffee_cost = 150`. Print how much money remains.", "allowance = 1000\nbook_cost = 320\ncoffee_cost = 150\n", [
        "Calculate total_spent first by adding the two costs.",
        "Subtract total_spent from allowance.",
        "Store the answer in `remaining` and print it.",
      ], 'allowance = 1000\nbook_cost = 320\ncoffee_cost = 150\ntotal_spent = book_cost + coffee_cost\nremaining = allowance - total_spent\nprint("Remaining:", remaining)'),
      ex("p1-i3", "intermediate", "Plain-English to Python", "Convert this 3-step algorithm into Python: (1) Set score to 10. (2) Double the score. (3) Add 5 bonus points and print the final score.", "# Translate each step into one line of Python\n", [
        "Step 1 creates `score = 10`.",
        "Step 2 updates it: `score = score * 2`.",
        "Step 3 adds 5 (`score = score + 5`) and prints `score`.",
      ], "score = 10\nscore = score * 2\nscore = score + 5\nprint(score)"),
      ex("p1-a1", "advanced", "Swap Two Values Properly", "Given `a = 10` and `b = 25`, swap their values so `a` becomes 25 and `b` becomes 10 WITHOUT typing 25 or 10 again. Print `a` and `b`.", "a = 10\nb = 25\n# Swap a and b\n", [
        "If you write `a = b` immediately, the original value of `a` gets lost!",
        "Try storing `a` safely inside a temporary variable `temp` first (or use Python tuple unpacking).",
        "In Python, `a, b = b, a` swaps both values atomically in one elegant line.",
      ], "a = 10\nb = 25\ntemp = a\na = b\nb = temp\nprint(a, b)"),
      ex("p1-a2", "advanced", "Minutes to Hours & Minutes", "Given `total_minutes = 135`, compute how many full hours and leftover minutes that equals, and print both.", "total_minutes = 135\n", [
        "Regular division `/` gives decimals (2.25). Look up Python's integer floor division `//`.",
        "The remainder operator `%` gives the leftover minutes after dividing by 60.",
        "hours = total_minutes // 60 and minutes = total_minutes % 60.",
      ], 'total_minutes = 135\nhours = total_minutes // 60\nminutes = total_minutes % 60\nprint(hours, "hours and", minutes, "minutes")'),
      ex("p1-r1", "real-world", "Exam Countdown Planner", "You have 42 topics and 6 days left. Write a Python script that computes topics per day, minutes needed if each topic takes 25 minutes, and prints a daily study summary.", "topics = 42\ndays_left = 6\nminutes_per_topic = 25\n", [
        "First find topics_per_day = topics // days_left.",
        "Then multiply topics_per_day by minutes_per_topic for daily_minutes.",
        "Print both numbers clearly so you have a concrete study plan today.",
      ], 'topics = 42\ndays_left = 6\nminutes_per_topic = 25\ntopics_per_day = topics // days_left\ndaily_minutes = topics_per_day * minutes_per_topic\nprint("Topics/day:", topics_per_day)\nprint("Minutes/day:", daily_minutes)'),
      ex("p1-l1", "logic", "Debug the Literal Robot", "Write a 5-line comment algorithm telling a literal robot how to brush its teeth WITHOUT assuming it knows where the cap or faucet is.", "# Write clear step-by-step instructions as comments\n", [
        "Start by checking where the toothbrush and toothpaste are located.",
        "Mention removing the cap before squeezing — remember, robots are literal!",
        "Include rinsing and placing items back down so the algorithm finishes cleanly.",
      ], "# 1. Pick up toothpaste with left hand and unscrew the cap with right hand.\n# 2. Pick up toothbrush with right hand and squeeze a pea-sized drop onto bristles.\n# 3. Turn on cold water faucet for 1 second to wet the bristles, then turn it off.\n# 4. Gently move bristles in small circles across all teeth for 120 seconds.\n# 5. Spit, rinse brush and mouth, turn off faucet, and replace toothpaste cap."),
    ],
  },

  "py-m1-t2": {
    source: "built-in",
    crownTitle: "Python Charm Crown",
    conceptIntro:
      "Python is a high-level, readable, general-purpose programming language created by Guido van Rossum in 1991. It reads almost like plain English, which makes it the favorite first language for beginners AND a powerhouse inside companies running web apps, AI models, automation, and data science.",
    whyItExists:
      "Before Python, many languages forced humans to memorize noisy punctuation and manage tiny memory details manually just to display a sentence. Python was designed around a simple philosophy: programmer time matters, and code is read far more often than it is written.",
    realWorldAnalogy:
      "Compare two ways to ask for directions: machine code is like giving GPS coordinates in binary; Python is like handing someone a pastel map with crisp labeled arrows. Both lead to the exact same destination, but Python lets you focus on solving the problem instead of fighting grammar.",
    technicalExplanation:
      "Python is dynamically typed (you do not have to declare variable types ahead of time), garbage-collected (Python frees unused memory for you), and batteries-included (it ships with a rich standard library for math, files, dates, JSON, and networking).",
    syntaxSummary: "import this  # Prints the Zen of Python design philosophy",
    basicCode: `languages = ["Python", "C++", "Java"]
for lang in languages:
    print("Learning:", lang)`,
    lineByLine: [
      { line: 1, code: 'languages = ["Python", "C++", "Java"]', explanation: "Creates a list holding three text values inside square brackets." },
      { line: 2, code: "for lang in languages:", explanation: "Loops through each item in the list one by one, naming the current item `lang`." },
      { line: 3, code: '    print("Learning:", lang)', explanation: "Indented block executed once for every language in the list." },
    ],
    keywordsAndSymbols: [
      { term: "High-level language", meaning: "A language close to human thought that hides low-level CPU register and memory chores." },
      { term: "Dynamically typed", meaning: "Types belong to values at runtime rather than fixed variable declarations." },
      { term: "Standard Library", meaning: "Built-in modules ready to `import` without downloading external packages." },
    ],
    internalExecution:
      "Python's most popular implementation is CPython (written in C). When you run a `.py` file, CPython compiles it to compact bytecode and executes it on the Python Virtual Machine (PVM).",
    memoryDiagram: [
      { label: "languages", value: "list[3]", note: "holds references to 3 string objects" },
      { label: "lang (step 1)", value: '"Python"', note: "moves to next item each loop turn" },
    ],
    dryRun: [
      { step: "Turn 1", state: 'lang = "Python"', output: "Learning: Python" },
      { step: "Turn 2", state: 'lang = "C++"', output: "Learning: C++" },
      { step: "Turn 3", state: 'lang = "Java"', output: "Learning: Java" },
    ],
    expectedOutput: "Learning: Python\nLearning: C++\nLearning: Java",
    commonMistakes: [
      { mistake: "Thinking Python is 'only for beginners'", why: "Python powers production backends, scientific supercomputers, and AI infrastructure worldwide.", fix: "Learn Python deeply — pair it with clean architecture and DSA." },
      { mistake: "Forgetting the colon `:` after `for`", why: "The colon signals Python that an indented block starts on the next line.", fix: "Always end `for`, `if`, `def`, and `class` headers with `:`." },
      { mistake: "Inconsistent indentation", why: "Python uses spaces to group code blocks instead of curly braces `{}`.", fix: "Always use 4 spaces per indentation level." },
    ],
    complexity: { time: "O(n)", space: "O(1) extra", note: "Prints every item in the list once." },
    realWorldApplications: ["AI & LLM orchestration", "FastAPI & Django web backends", "Pandas data analysis", "DevOps & workflow automation"],
    advancedExample: {
      title: "Why Pythonic code feels magical",
      code: `lengths = {lang: len(lang) for lang in ["Python", "C++", "Java"]}
print(lengths)`,
      explanation: "A single readable dictionary comprehension builds a mapping from language name to character count.",
    },
    exercises: [
      ex("p2-b1", "beginner", "Print Your Python Goal", "Print one sentence explaining what you want to build with Python.", '# Your code\n', ["Use print() with matching quotes.", "Keep it concise and inspiring.", 'print("I am going to build awesome apps with Python!")'], 'print("I will master Python and DSA to build real apps!")'),
      ex("p2-b2", "beginner", "List 3 Dream Projects", "Create a list called `projects` with 3 project ideas and print it.", '# Your code\n', ["Square brackets [ ] create a list.", "Separate text strings with commas.", 'projects = ["Quiz", "Tracker", "API"]'], 'projects = ["Pink Planner", "DSA Visualizer", "Study Bot"]\nprint(projects)'),
      ex("p2-b3", "beginner", "Loop Through Topics", "Loop over `[\"Variables\", \"Loops\", \"Functions\"]` and print each topic.", "topics = ['Variables', 'Loops', 'Functions']\n", ["Use `for topic in topics:`.", "Indent the print statement by 4 spaces.", "Print `topic` inside the loop."], 'topics = ["Variables", "Loops", "Functions"]\nfor topic in topics:\n    print(topic)'),
      ex("p2-i1", "intermediate", "Count Characters", "Loop through `languages = ['Python', 'Go', 'Rust']` and print each language next to its length using `len()`.", "languages = ['Python', 'Go', 'Rust']\n", ["`len(word)` returns how many characters are in a string.", "Inside the loop, call print(lang, len(lang)).", "Check that line 3 is indented properly."], 'languages = ["Python", "Go", "Rust"]\nfor lang in languages:\n    print(lang, "has", len(lang), "letters")'),
      ex("p2-i2", "intermediate", "Import a Standard Library Tool", "Import Python's built-in `math` module and print `math.sqrt(144)`.", '# Import math first\n', ["Write `import math` on line 1.", "Call `math.sqrt(144)`.", "Notice how batteries-included Python makes math effortless!"], "import math\nprint(math.sqrt(144))"),
      ex("p2-i3", "intermediate", "Uppercase Greeting", "Store `msg = 'hello python'` and print it in uppercase using a built-in string method.", "msg = 'hello python'\n", ["Strings have a method called `.upper()`.", "Don't forget the parentheses `()` to call it.", "print(msg.upper())"], 'msg = "hello python"\nprint(msg.upper())'),
      ex("p2-a1", "advanced", "Build a Dictionary of Lengths", "Using a dictionary comprehension, map each word in `words = ['code', 'pink', 'python']` to its length.", "words = ['code', 'pink', 'python']\n", ["Dictionary comprehension syntax is `{key: value for item in list}`.", "Use `w: len(w)`.", "Print the resulting dict."], 'words = ["code", "pink", "python"]\nlengths = {w: len(w) for w in words}\nprint(lengths)'),
      ex("p2-a2", "advanced", "Dynamic Typing Exploration", "Assign `x = 10`, print `type(x)`. Then reassign `x = 'ten'`, print `type(x)`. Notice why Python is dynamically typed.", '# Try reassigning x\n', ["`type(x)` tells you the type of the object x currently points to.", "First x points to an int object.", "Then x is relabeled to a str object."], 'x = 10\nprint(type(x))\nx = "ten"\nprint(type(x))'),
      ex("p2-r1", "real-world", "Print the Study Track", "Create a numbered loop printing `1. Fundamentals`, `2. Data Structures`, `3. DSA` using `enumerate(..., start=1)`.", "tracks = ['Fundamentals', 'Data Structures', 'DSA']\n", ["`enumerate(tracks, start=1)` gives both index and item.", "Unpack as `for i, name in enumerate(tracks, start=1):`.", 'Use an f-string `f"{i}. {name}"`.'], 'tracks = ["Fundamentals", "Data Structures", "DSA"]\nfor i, name in enumerate(tracks, start=1):\n    print(f"{i}. {name}")'),
      ex("p2-l1", "logic", "Why Readability Scales", "Write a 3-line comment explaining why Python's clean syntax helps teams catch bugs faster during code reviews.", "# Your reasoning\n", ["Think about reading someone else's code at 11 PM before a deadline.", "Compare clear variable names and indentation vs dense symbols.", "Connect to the idea that code is read more than written."], "# 1. Clear indentation makes control flow visible at a glance.\n# 2. Fewer boilerplate symbols mean reviewers spot real logic bugs faster.\n# 3. Consistent PEP 8 style reduces cognitive load across teammates."),
    ],
  },

  "py-m1-t3": {
    source: "built-in",
    crownTitle: "Bytecode Belle Crown",
    conceptIntro:
      "Have you ever wondered what happens inside your computer the instant you hit Run on a `.py` file? Understanding Python's internal pipeline — source code → bytecode → Python Virtual Machine → CPU — demystifies errors, speed, and memory forever.",
    whyItExists:
      "CPUs only understand raw binary voltages (1s and 0s). Rather than forcing Python to translate directly to every chip type from scratch, CPython compiles your human-readable code into a neat middle format called bytecode, which runs cleanly everywhere Python is installed.",
    realWorldAnalogy:
      "Imagine sending a luxury fashion sketch (your `.py` file) to a studio. First, a pattern cutter turns the sketch into precise numbered sewing instructions (`.pyc` bytecode). Next, the master seamstress — the Python Virtual Machine (PVM) — reads those numbered instructions one by one and actually stitches the dress.",
    technicalExplanation:
      "Pipeline: (1) Lexer & Parser break your text into tokens and check grammar (SyntaxError happens here). (2) Abstract Syntax Tree (AST) models program structure. (3) Compiler generates bytecode (viewable via the `dis` module). (4) PVM executes bytecode instructions on a value stack and manages objects in heap memory using reference counting.",
    syntaxSummary: "import dis\ndis.dis(my_function)  # Peek inside Python's bytecode!",
    basicCode: `import dis

def greet(x):
    return x + 10

dis.dis(greet)`,
    lineByLine: [
      { line: 1, code: "import dis", explanation: "Imports Python's built-in disassembler so we can inspect bytecode." },
      { line: 3, code: "def greet(x):", explanation: "Defines a tiny function that accepts an input `x`." },
      { line: 4, code: "    return x + 10", explanation: "Adds 10 to `x` and sends the result back to whoever called `greet`." },
      { line: 6, code: "dis.dis(greet)", explanation: "Prints the exact bytecode instructions (LOAD_FAST, LOAD_CONST, BINARY_OP, RETURN_VALUE) that the PVM runs." },
    ],
    keywordsAndSymbols: [
      { term: "Bytecode", meaning: "Platform-independent compact instructions compiled from Python source code." },
      { term: "PVM", meaning: "Python Virtual Machine — the runtime loop that executes bytecode instructions." },
      { term: "AST", meaning: "Abstract Syntax Tree — a tree structure representing the grammar of your program." },
      { term: "CPython", meaning: "The standard, C-written implementation of Python most developers run." },
    ],
    internalExecution:
      "Before a single line executes, Python parses the entire file. That is why a SyntaxError on line 20 stops line 1 from ever running! Once parsed, each statement becomes bytecode instructions manipulated on an internal evaluation stack inside a frame object.",
    memoryDiagram: [
      { label: "Stage 1", value: "source.py", note: "Human-readable text" },
      { label: "Stage 2", value: "AST", note: "Checked grammar tree" },
      { label: "Stage 3", value: "Bytecode (.pyc)", note: "Fast middle instructions" },
      { label: "Stage 4", value: "PVM + Heap", note: "Executes instructions & tracks objects" },
    ],
    dryRun: [
      { step: "LOAD_FAST x", state: "stack: [x]", output: "" },
      { step: "LOAD_CONST 10", state: "stack: [x, 10]", output: "" },
      { step: "BINARY_OP (+)", state: "stack: [x + 10]", output: "" },
      { step: "RETURN_VALUE", state: "stack: []", output: "returns x + 10" },
    ],
    expectedOutput: "Disassembled bytecode listing for greet(x)",
    commonMistakes: [
      { mistake: "Assuming Python skips compiling entirely", why: "Python compiles to bytecode automatically behind the scenes before running.", fix: "Think of Python as 'compiled to bytecode, then interpreted by the PVM'." },
      { mistake: "Confusing SyntaxError with RuntimeError", why: "SyntaxErrors happen at parse time before execution; RuntimeErrors happen during PVM execution.", fix: "Fix grammar issues first, then trace logic/data errors." },
      { mistake: "Using pure Python loops for massive numeric arrays", why: "Each bytecode instruction carries interpreter overhead.", fix: "Use NumPy or optimized algorithms when working with millions of numbers." },
    ],
    complexity: { time: "O(1) for greet(x)", space: "O(1) stack frame", note: "Inspecting bytecode helps reason about constant factors in Python." },
    realWorldApplications: ["Debugging why `.pyc` files appear inside `__pycache__`", "Understanding interpreter overhead vs NumPy C extensions", "Writing linters, formatters, and static analyzers using `ast`"],
    advancedExample: {
      title: "Peek inside the AST of an expression",
      code: `import ast
tree = ast.parse("result = (2 + 3) * 4")
print(ast.dump(tree, indent=2))`,
      explanation: "Tools like Black, Ruff, and type checkers read this exact tree representation to understand and format Python code safely.",
    },
    exercises: [
      ex("p3-b1", "beginner", "Trace a Syntax Error", "Fix the missing parenthesis so Python can parse and print cleanly.", 'print("PinkPy rules!"', ["Count opening `(` vs closing `)`.", "Remember Python checks ALL syntax before running.", "Add the closing `)` at the end."], 'print("PinkPy rules!")'),
      ex("p3-b2", "beginner", "Create and Disassemble", "Write a function `double(n)` that returns `n * 2`, then call `dis.dis(double)`.", "import dis\n", ["Define `def double(n):`.", "Return `n * 2`.", "Call `dis.dis(double)`."], "import dis\ndef double(n):\n    return n * 2\ndis.dis(double)"),
      ex("p3-b3", "beginner", "Order the Pipeline", "Store the 4 stages of running Python in correct order inside a list named `pipeline`.", "pipeline = []\n", ["Start with Source Code.", "Next is AST, then Bytecode.", "Finish with PVM."], 'pipeline = ["Source Code", "AST", "Bytecode", "PVM"]\nprint(pipeline)'),
      ex("p3-i1", "intermediate", "Spot Runtime vs Syntax", "Run mentally and write a comment labeling whether `10 / 0` is a SyntaxError or RuntimeError.", "# Explain your answer\n", ["Is `10 / 0` grammatically valid Python?", "Yes! Python compiles it fine.", "The error only triggers while the PVM tries dividing by zero."], "# 10 / 0 is a RuntimeError (ZeroDivisionError): syntax is valid, execution fails."),
      ex("p3-i2", "intermediate", "Check Reference Count", "Use `sys.getrefcount(obj)` to inspect how many references point to a freshly created list.", "import sys\nitems = [1, 2, 3]\n", ["Pass `items` to `sys.getrefcount(items)`.", "Notice it is >= 2 because the function argument itself adds 1 temporary reference!", "Print the count."], "import sys\nitems = [1, 2, 3]\nprint(sys.getrefcount(items))"),
      ex("p3-i3", "intermediate", "Inspect AST Node", "Parse `'x = 5 + 7'` with `ast.parse` and print `ast.dump(tree)`.", "import ast\n", ["Save the result of `ast.parse('x = 5 + 7')` in `tree`.", "Call `print(ast.dump(tree))`.", "Spot the `BinOp` and `Add` nodes!"], 'import ast\ntree = ast.parse("x = 5 + 7")\nprint(ast.dump(tree))'),
      ex("p3-a1", "advanced", "Compare Two Bytecodes", "Compare `dis.dis(lambda x: x * 2)` vs `dis.dis(lambda x: x + x)`. Which looks simpler?", "import dis\n", ["Pass each lambda to `dis.dis(...)`.", "Check the operator bytecode.", "Reflect on constant vs variable loads."], "import dis\ndis.dis(lambda x: x * 2)\ndis.dis(lambda x: x + x)"),
      ex("p3-a2", "advanced", "Predict Eval Stack", "Write comments showing the PVM stack after each step of computing `(3 + 4) * 2`.", "# Step-by-step stack trace\n", ["Push 3, push 4.", "Add pops both and pushes 7.", "Push 2, multiply pops both and pushes 14."], "# PUSH 3 -> [3]\n# PUSH 4 -> [3, 4]\n# ADD    -> [7]\n# PUSH 2 -> [7, 2]\n# MUL    -> [14]"),
      ex("p3-r1", "real-world", "Explain `__pycache__`", "Write a short comment explaining to a teammate why `__pycache__` exists and whether to commit it to Git.", "# Team explanation\n", ["What files live inside `__pycache__`?", "They are cached `.pyc` bytecode files for faster imports.", "Should generated cache files go into Git? No — add to `.gitignore`."], "# __pycache__ caches compiled .pyc bytecode so imports start faster.\n# Do NOT commit it to Git; Python regenerates it automatically on any machine."),
      ex("p3-l1", "logic", "Why Line 1 Didn't Run", "If line 1 is `print('Hi')` and line 2 is `if True print('oops')`, explain why `'Hi'` never appears.", "# Your answer\n", ["When does Python parse the file?", "Does it execute line 1 before checking line 2's grammar?", "No — parsing validates the entire file first!"], "# Python parses the entire file into an AST before executing line 1.\n# The missing colon on line 2 causes a SyntaxError at compile time, so 'Hi' never runs."),
    ],
  },

  "py-m1-t7": {
    source: "built-in",
    crownTitle: "Variable Velvet Crown",
    conceptIntro:
      "In Python, a variable is NOT a rigid box that holds data — it is a graceful name tag (reference) tied by an invisible pink ribbon to an object living in memory. Once you truly picture this, copying, aliasing, mutability, and functions click effortlessly.",
    whyItExists:
      "Programs need to remember values (scores, usernames, prices), reuse them without retyping, and update them as conditions change. Named references make code expressive and self-documenting.",
    realWorldAnalogy:
      "Picture a boutique closet full of designer dresses (objects in memory). When you write `outfit = 'pink_gown'`, you clip a tag labeled `outfit` onto that gown. If you write `backup = outfit`, you clip a second tag onto the exact same gown — you didn't sew a second dress!",
    technicalExplanation:
      "Every value in Python is an object with three traits: identity (`id()`), type (`type()`), and value. Assignment `=` binds a variable name to an object's memory reference. Python has no enforced `const` keyword; by PEP 8 convention, constants use `UPPER_SNAKE_CASE` (like `MAX_RETRIES = 3`).",
    syntaxSummary: "crown_count = 3          # snake_case variable\nPI = 3.14159             # UPPER_CASE constant convention",
    basicCode: `a = [10, 20]
b = a
b.append(30)
print("a:", a)
print("Same object?", a is b)`,
    lineByLine: [
      { line: 1, code: "a = [10, 20]", explanation: "Creates a list object `[10, 20]` in heap memory and attaches tag `a` to it." },
      { line: 2, code: "b = a", explanation: "Attaches a second tag `b` to the EXACT same list object (does NOT copy it!)." },
      { line: 3, code: "b.append(30)", explanation: "Mutates the shared list in place by adding `30` to the end." },
      { line: 4, code: 'print("a:", a)', explanation: "Prints `[10, 20, 30]` because `a` points to the same mutated list." },
      { line: 5, code: 'print("Same object?", a is b)', explanation: "`is` compares memory identity — returns `True` because both tags share one address." },
    ],
    keywordsAndSymbols: [
      { term: "id(x)", meaning: "Returns the unique identity (memory address in CPython) of an object." },
      { term: "is", meaning: "Checks whether two names point to the EXACT same object in memory." },
      { term: "==", meaning: "Checks whether two objects have equal values (even if stored at different locations)." },
      { term: "snake_case", meaning: "Python's standard naming style for variables and functions (`total_score`)." },
    ],
    internalExecution:
      "Line 2 copies only the pointer reference, not the list contents — making assignment O(1) instant regardless of list size! When mutating through `b`, every other name sharing that reference sees the change.",
    memoryDiagram: [
      { label: "a (tag)", value: "-> 0xA100", note: "Points to shared list" },
      { label: "b (tag)", value: "-> 0xA100", note: "Same address!" },
      { label: "0xA100 (heap)", value: "[10, 20, 30]", note: "Mutable list object" },
    ],
    dryRun: [
      { step: "Line 1", state: "a -> [10, 20]", output: "" },
      { step: "Line 2", state: "a, b -> [10, 20]", output: "" },
      { step: "Line 3", state: "a, b -> [10, 20, 30]", output: "" },
      { step: "Line 4", state: "unchanged", output: "a: [10, 20, 30]" },
      { step: "Line 5", state: "unchanged", output: "Same object? True" },
    ],
    expectedOutput: "a: [10, 20, 30]\nSame object? True",
    commonMistakes: [
      { mistake: "Assuming `b = a` duplicates a list", why: "Assignment binds references; it never deep-copies containers.", fix: "Use `b = a.copy()` when you want an independent shallow copy." },
      { mistake: "Using `is` to compare strings or numbers", why: "`is` checks memory identity, which can differ for equal values.", fix: "Always use `==` for value equality; reserve `is` for `None`." },
      { mistake: "Naming variables `list` or `sum`", why: "You accidentally shadow Python's built-in functions.", fix: "Choose descriptive names like `scores` or `total`." },
    ],
    complexity: { time: "O(1) reference binding", space: "O(1) per new tag", note: "Open the Memory Lab to watch reference ribbons update live!" },
    realWorldApplications: ["Preventing sneaky shared-state bugs in Django/FastAPI apps", "Understanding function argument passing in Python", "Building clean configuration constants"],
    advancedExample: {
      title: "Fixing aliasing with an independent copy",
      code: `a = [10, 20]
b = a.copy()
b.append(30)
print("a:", a, "| b:", b)
print("Same object?", a is b)`,
      explanation: "`a.copy()` allocates a fresh list object, so changing `b` leaves `a` untouched.",
    },
    exercises: [
      ex("v-b1", "beginner", "Create a Profile", "Define `user_name`, `age`, and `is_student` using clean snake_case and print all three.", "# Your variables\n", ["Use quotes for text, plain number for age, True/False for bool.", "Avoid spaces in variable names.", "Print them nicely."], 'user_name = "Aria"\nage = 20\nis_student = True\nprint(user_name, age, is_student)'),
      ex("v-b2", "beginner", "Constant Convention", "Define a constant for `DAYS_IN_WEEK = 7` and compute days in 4 weeks.", "# Use UPPER_SNAKE_CASE\n", ["Constants use all uppercase letters with underscores.", "Multiply by 4.", "Print the result."], "DAYS_IN_WEEK = 7\nprint(DAYS_IN_WEEK * 4)"),
      ex("v-b3", "beginner", "Check Object Identity", "Create `x = [1, 2]` and `y = x`. Print `id(x) == id(y)`.", "x = [1, 2]\n", ["Assign `y = x`.", "Compare `id(x) == id(y)`.", "Verify it prints `True`."], "x = [1, 2]\ny = x\nprint(id(x) == id(y))"),
      ex("v-i1", "intermediate", "Fix the Alias Bug", "Copy `original = ['pink', 'gold']` safely into `backup` so appending `'pearl'` to `backup` does not change `original`.", "original = ['pink', 'gold']\nbackup = original  # Fix this line!\nbackup.append('pearl')\nprint(original, backup)\n", ["Use `.copy()` or slicing `[:]`.", "Test that original still has length 2.", "Verify `original is backup` is False."], "original = ['pink', 'gold']\nbackup = original.copy()\nbackup.append('pearl')\nprint(original, backup)"),
      ex("v-i2", "intermediate", "Value vs Identity", "Create two identical lists `a = [5, 6]` and `b = [5, 6]`. Print `a == b` and `a is b` and explain why they differ.", "a = [5, 6]\nb = [5, 6]\n", ["`==` checks contents.", "`is` checks memory address.", "Two separate list literals create two distinct objects."], "a = [5, 6]\nb = [5, 6]\nprint(a == b)  # True\nprint(a is b)  # False"),
      ex("v-i3", "intermediate", "Multiple Assignment", "Assign `x`, `y`, `z` to `1, 2, 3` in one single line using tuple unpacking.", "# One line!\n", ["Separate names with commas on the left.", "Separate values with commas on the right.", "Print all three."], "x, y, z = 1, 2, 3\nprint(x, y, z)"),
      ex("v-a1", "advanced", "Rebinding vs Mutating", "Predict and verify what happens when `nums = [1, 2]`, `alias = nums`, then `nums = nums + [3]` (not `.append`).", "# Trace carefully!\n", ["`nums + [3]` creates a NEW list object.", "`nums` rebinds to the new list while `alias` keeps pointing to `[1, 2]`.", "Print both to confirm!"], "nums = [1, 2]\nalias = nums\nnums = nums + [3]\nprint('nums:', nums, 'alias:', alias)"),
      ex("v-a2", "advanced", "Safe None Check", "Write a variable `coupon = None` and check if it is empty using the idiomatic Python operator.", "coupon = None\n", ["Remember PEP 8 recommends `is None` instead of `== None`.", "Print a friendly message if coupon is None.", "Test your condition."], 'coupon = None\nif coupon is None:\n    print("No coupon applied")'),
      ex("v-r1", "real-world", "Avoid Shadowing Built-ins", "Fix this buggy code where `sum` shadows Python's built-in `sum()` function.", "sum = 10\nscores = [20, 30, 40]\nprint(sum(scores))  # Crashes!\n", ["Rename the first variable to something descriptive like `bonus`.", "Now Python finds the real `sum()` function.", "Print bonus + sum(scores)."], "bonus = 10\nscores = [20, 30, 40]\nprint(bonus + sum(scores))"),
      ex("v-l1", "logic", "Immutable Integer Surprise", "If `a = 5; b = a; b = b + 1`, explain why `a` stays 5 while list `.append()` changed `a`.", "# Explain in comments\n", ["Can an integer object `5` change its value in place?", "No! Integers are immutable so `b + 1` builds a new object `6`.", "Lists are mutable so `.append()` alters the shared object."], "# Integers are immutable: b = b + 1 creates a new object (6) and rebinds b.\n# Lists are mutable: b.append() edits the shared list object in place, so a sees it too."),
    ],
  },

  "py-m2-t2": {
    source: "built-in",
    crownTitle: "List Luster Crown",
    conceptIntro:
      "A Python list is an ordered, mutable collection that holds references to items inside square brackets. Under the hood, it is a dynamic array — the exact foundation for dozens of DSA interview problems!",
    whyItExists:
      "Real programs rarely handle just one value. Lists let you store playlists, crown collections, scores, and rows of data, grow them dynamically, slice ranges cleanly, and iterate effortlessly.",
    realWorldAnalogy:
      "Think of a velvet jewelry tray with numbered slots starting at 0. Slot 0 holds your first tiara, slot 1 holds your second, and Python even lets you count backwards with `-1` to grab the last slot instantly.",
    technicalExplanation:
      "CPython stores lists as a contiguous array of object pointers with extra reserved capacity (overallocation). That is why `append()` is amortized O(1), indexing `arr[i]` is O(1), while inserting or deleting at index 0 shifts everything right/left in O(n).",
    syntaxSummary: "items = ['a', 'b', 'c']\nitems.append('d')     # O(1) amortized\nitems[1:3]            # slice -> ['b', 'c']",
    basicCode: `crowns = ["Spark", "Velvet", "Ruby"]
crowns.append("Diamond")
top_two = crowns[:2]
last = crowns[-1]
print(top_two, "| Last:", last)`,
    lineByLine: [
      { line: 1, code: 'crowns = ["Spark", "Velvet", "Ruby"]', explanation: "Creates a 3-element list indexed 0, 1, 2." },
      { line: 2, code: 'crowns.append("Diamond")', explanation: "Adds \"Diamond\" to the end in O(1) amortized time." },
      { line: 3, code: "top_two = crowns[:2]", explanation: "Slices indices 0 and 1 (stop index 2 is exclusive) into a brand-new list." },
      { line: 4, code: "last = crowns[-1]", explanation: "Negative index `-1` reads the final item cleanly." },
      { line: 5, code: 'print(top_two, "| Last:", last)', explanation: "Displays the sliced sublist and final item." },
    ],
    keywordsAndSymbols: [
      { term: "append(x)", meaning: "Adds `x` to the end in O(1) amortized time." },
      { term: "arr[start:stop:step]", meaning: "Creates a new slice; `stop` is always excluded." },
      { term: "pop()", meaning: "Removes and returns the last item in O(1) (or index i in O(n))." },
      { term: "In-place mutation", meaning: "Methods like `.sort()` and `.append()` modify the list directly and return `None`." },
    ],
    internalExecution:
      "When capacity runs out during `append()`, Python allocates a slightly larger contiguous pointer array (~12.5% growth factor) and copies pointers once — spreading that cost across many cheap appends.",
    memoryDiagram: [
      { label: "Index 0", value: '"Spark"', note: "Negative idx: -4" },
      { label: "Index 1", value: '"Velvet"', note: "Negative idx: -3" },
      { label: "Index 2", value: '"Ruby"', note: "Negative idx: -2" },
      { label: "Index 3", value: '"Diamond"', note: "Negative idx: -1" },
    ],
    dryRun: [
      { step: "Line 1", state: '["Spark", "Velvet", "Ruby"]', output: "" },
      { step: "Line 2", state: '["Spark", "Velvet", "Ruby", "Diamond"]', output: "" },
      { step: "Line 3", state: 'top_two = ["Spark", "Velvet"]', output: "" },
      { step: "Line 4", state: 'last = "Diamond"', output: "" },
      { step: "Line 5", state: "unchanged", output: "['Spark', 'Velvet'] | Last: Diamond" },
    ],
    expectedOutput: "['Spark', 'Velvet'] | Last: Diamond",
    commonMistakes: [
      { mistake: "Writing `nums = nums.sort()`", why: "`.sort()` mutates in place and returns `None`, wiping your list!", fix: "Call `nums.sort()` alone, or use `nums = sorted(nums)`." },
      { mistake: "Off-by-one slicing", why: "Stop index is exclusive, so `a[0:2]` has 2 items (0 and 1), not 3.", fix: "Remember: slice length ≈ `stop - start`." },
      { mistake: "Modifying a list while iterating over it", why: "Removing items shifts indices and skips elements silently.", fix: "Build a new filtered list with a comprehension." },
    ],
    complexity: { time: "O(1) access/append · O(n) insert/delete at front", space: "O(n)", note: "Slices copy references, taking O(k) time and space for slice size k." },
    realWorldApplications: ["Storing ordered feeds, carts, and undo buffers", "Implementing stacks using `.append()` and `.pop()`", "Matrix grids and dynamic programming tables"],
    advancedExample: {
      title: "Reverse & filter in one clean pass",
      code: `scores = [45, 92, 68, 99, 81]
honors = [s for s in sorted(scores, reverse=True) if s >= 80]
print(honors)`,
      explanation: "Combines `sorted()` (non-mutating) with a list comprehension to stay clean and bug-free.",
    },
    exercises: [
      ex("l-b1", "beginner", "Grab First & Last", "Given `colors = ['blush', 'rose', 'magenta', 'gold']`, print the first and last colors.", "colors = ['blush', 'rose', 'magenta', 'gold']\n", ["Use index 0 for first.", "Use index -1 for last.", "Print them together."], "colors = ['blush', 'rose', 'magenta', 'gold']\nprint(colors[0], colors[-1])"),
      ex("l-b2", "beginner", "Append & Pop", "Start with `stack = [1, 2]`. Append 3, then pop once and print the popped value and stack.", "stack = [1, 2]\n", ["Use `stack.append(3)`.", "Save `top = stack.pop()`.", "Print both."], "stack = [1, 2]\nstack.append(3)\ntop = stack.pop()\nprint('Popped:', top, 'Stack:', stack)"),
      ex("l-b3", "beginner", "Middle Slice", "Slice `[10, 20, 30, 40, 50]` to get `[20, 30, 40]`.", "nums = [10, 20, 30, 40, 50]\n", ["Index of 20 is 1.", "Stop index must be 4 (exclusive!).", "Print `nums[1:4]`."], "nums = [10, 20, 30, 40, 50]\nprint(nums[1:4])"),
      ex("l-i1", "intermediate", "Reverse Without `.reverse()`", "Reverse `letters = ['p', 'i', 'n', 'k']` using slicing.", "letters = ['p', 'i', 'n', 'k']\n", ["Slice step `-1` walks backward.", "Syntax is `letters[::-1]`.", "Print the reversed list."], "letters = ['p', 'i', 'n', 'k']\nprint(letters[::-1])"),
      ex("l-i2", "intermediate", "Filter Passing Scores", "Build a list of scores >= 70 from `scores = [55, 72, 90, 64, 88]`.", "scores = [55, 72, 90, 64, 88]\n", ["Use a list comprehension with `if s >= 70`.", "Avoid modifying `scores` in place while looping.", "Print the result."], "scores = [55, 72, 90, 64, 88]\npassed = [s for s in scores if s >= 70]\nprint(passed)"),
      ex("l-i3", "intermediate", "Fix the `.sort()` Trap", "Fix `data = [3, 1, 2]; data = data.sort(); print(data)` so it prints `[1, 2, 3]`.", "data = [3, 1, 2]\ndata = data.sort()\nprint(data)\n", ["`.sort()` returns `None`.", "Either call `data.sort()` on its own line or use `sorted(data)`.", "Print `data`."], "data = [3, 1, 2]\ndata.sort()\nprint(data)"),
      ex("l-a1", "advanced", "Rotate Right by 1", "Given `nums = [1, 2, 3, 4]`, create a new list rotated right by 1 position: `[4, 1, 2, 3]`.", "nums = [1, 2, 3, 4]\n", ["Take the last element `[nums[-1]]`.", "Add `nums[:-1]`.", "Edge case: check if list is empty first."], "nums = [1, 2, 3, 4]\nrotated = [nums[-1]] + nums[:-1] if nums else []\nprint(rotated)"),
      ex("l-a2", "advanced", "Flatten 2D Matrix", "Flatten `grid = [[1, 2], [3, 4], [5, 6]]` into `[1, 2, 3, 4, 5, 6]` using a nested list comprehension.", "grid = [[1, 2], [3, 4], [5, 6]]\n", ["Outer loop picks each `row in grid`.", "Inner loop picks each `val in row`.", "`[val for row in grid for val in row]`."], "grid = [[1, 2], [3, 4], [5, 6]]\nflat = [val for row in grid for val in row]\nprint(flat)"),
      ex("l-r1", "real-world", "Deduplicate Preserving Order", "Remove duplicates from `visits = ['home', 'lab', 'home', 'quiz', 'lab']` while keeping the FIRST appearance order.", "visits = ['home', 'lab', 'home', 'quiz', 'lab']\n", ["A `seen` set gives O(1) lookup.", "Append to `unique` only if not in `seen`.", "Remember to add each new item to `seen`."], "visits = ['home', 'lab', 'home', 'quiz', 'lab']\nseen = set()\nunique = []\nfor v in visits:\n    if v not in seen:\n        seen.add(v)\n        unique.append(v)\nprint(unique)"),
      ex("l-l1", "logic", "Why Front Insert Is Slow", "Explain in comments why `nums.insert(0, 99)` takes O(n) while `nums.append(99)` is O(1) amortized.", "# Explain here\n", ["Remember arrays are contiguous in memory.", "Inserting at index 0 leaves no gap.", "Every existing element must shift one slot right."], "# Because lists store pointers contiguously, insert(0, x) shifts all n existing pointers right -> O(n).\n# append(x) places at the end into pre-allocated spare space -> O(1) amortized."),
    ],
  },

  "py-m3-t1": {
    source: "built-in",
    crownTitle: "Callable Rose Crown",
    conceptIntro:
      "Functions package reusable logic into a named action you can call anywhere. Instead of copying the same 10 lines five times, you write it once, test it once, and give it a crystal-clear name.",
    whyItExists:
      "Large programs collapse quickly without modularity. Functions keep code DRY (Don't Repeat Yourself), isolate bugs, and let teams reason about complex systems like clean Lego blocks.",
    realWorldAnalogy:
      "A coffee machine button labeled 'Rose Latte' is a function: you pass in a cup (argument), it runs the hidden recipe steps inside, and returns a finished drink (return value).",
    technicalExplanation:
      "`def` creates a function object and binds it to a name. Calling it pushes a fresh stack frame onto the call stack holding its local variables. `return` sends a value back and pops the frame (without `return`, Python returns `None`).",
    syntaxSummary: "def name(param: type) -> return_type:\n    return result",
    basicCode: `def award_xp(lessons_done, xp_per_lesson=50):
    total = lessons_done * xp_per_lesson
    return total

print(award_xp(4))
print(award_xp(4, 100))`,
    lineByLine: [
      { line: 1, code: "def award_xp(lessons_done, xp_per_lesson=50):", explanation: "Defines `award_xp` with one required parameter and one optional default (50)." },
      { line: 2, code: "    total = lessons_done * xp_per_lesson", explanation: "Computes total XP inside the function's private local scope." },
      { line: 3, code: "    return total", explanation: "Hands the computed value back to the caller and ends the function." },
      { line: 5, code: "print(award_xp(4))", explanation: "Uses default 50 -> prints 200." },
      { line: 6, code: "print(award_xp(4, 100))", explanation: "Overrides default with 100 -> prints 400." },
    ],
    keywordsAndSymbols: [
      { term: "Parameter vs Argument", meaning: "Parameter is the variable in `def`; argument is the actual value passed when calling." },
      { term: "return", meaning: "Outputs a value to code (different from `print`, which only shows text on screen)." },
      { term: "Call Frame", meaning: "Temporary workspace created in memory for each running function call." },
    ],
    internalExecution:
      "Each call pushes a frame onto Python's call stack. Local variables vanish cleanly when `return` runs, preventing accidental interference with other calls.",
    memoryDiagram: [
      { label: "Frame: module", value: "award_xp -> func", note: "Top-level scope" },
      { label: "Frame: award_xp(4)", value: "lessons_done=4, total=200", note: "Popped after return" },
    ],
    dryRun: [
      { step: "Call 1", state: "lessons_done=4, xp_per_lesson=50", output: "200" },
      { step: "Call 2", state: "lessons_done=4, xp_per_lesson=100", output: "400" },
    ],
    expectedOutput: "200\n400",
    commonMistakes: [
      { mistake: "Using `print()` instead of `return`", why: "You can't do `total = my_func() + 10` if it returns `None`.", fix: "`return` the data, then let the caller decide whether to print it." },
      { mistake: "Mutable default argument `def f(items=[])`", why: "Default objects are created ONCE at definition time and shared across every call!", fix: "Use `items=None` and initialize `if items is None: items = []`." },
      { mistake: "Forgetting parentheses when calling", why: "`award_xp` references the function object; `award_xp(4)` runs it.", fix: "Always include `(args)` to invoke." },
    ],
    complexity: { time: "O(1)", space: "O(1) stack frame", note: "Recursive calls stack multiple frames." },
    realWorldApplications: ["API route handlers", "Unit-testable business rules", "Reusable DSA helper functions"],
    advancedExample: {
      title: "Safe mutable default pattern",
      code: `def add_crown(title, collection=None):
    if collection is None:
        collection = []
    collection.append(title)
    return collection`,
      explanation: "Guarantees every call without a collection receives its own brand-new list.",
    },
    exercises: [
      ex("f-b1", "beginner", "Square Function", "Write `square(n)` that returns `n * n` and print `square(7)`.", "# Write square\n", ["Use `def square(n):`.", "Return `n * n`.", "Call `print(square(7))`."], "def square(n):\n    return n * n\nprint(square(7))"),
      ex("f-b2", "beginner", "Greeting With Default", "Write `greet(name='Queen')` returning `f'Hello, {name}!'`.", "# Write greet\n", ["Put `='Queen'` right inside the parameter list.", "Return the formatted string.", "Test with 0 and 1 arguments."], 'def greet(name="Queen"):\n    return f"Hello, {name}!"\nprint(greet())\nprint(greet("Aria"))'),
      ex("f-b3", "beginner", "Even Checker", "Write `is_even(n)` returning `True` if `n` is divisible by 2, else `False`.", "# Write is_even\n", ["Use the modulo operator `%`.", "`return n % 2 == 0` directly returns a bool!", "Test with 4 and 7."], "def is_even(n):\n    return n % 2 == 0\nprint(is_even(4), is_even(7))"),
      ex("f-i1", "intermediate", "Sum Any Count (*args)", "Write `sum_all(*nums)` that sums any number of positional arguments.", "# Use *nums\n", ["`*nums` collects extra arguments into a tuple.", "You can pass `nums` straight to `sum()`.", "Test with 3 and 5 numbers."], "def sum_all(*nums):\n    return sum(nums)\nprint(sum_all(10, 20, 30))"),
      ex("f-i2", "intermediate", "Min & Max Multiple Return", "Write `bounds(nums)` returning `(min(nums), max(nums))` unpacked into `low, high`.", "scores = [12, 95, 44, 78]\n", ["Separate returned items with a comma.", "Unpack as `low, high = bounds(scores)`.", "Print both."], "def bounds(nums):\n    return min(nums), max(nums)\nlow, high = bounds([12, 95, 44, 78])\nprint(low, high)"),
      ex("f-i3", "intermediate", "Fix Mutable Default", "Rewrite `def log_tag(tag, tags=[])` safely using `None`.", "def log_tag(tag, tags=[]):\n    tags.append(tag)\n    return tags\n", ["Change `tags=[]` to `tags=None`.", "Inside, check `if tags is None: tags = []`.", "Confirm two separate calls do not share tags."], "def log_tag(tag, tags=None):\n    if tags is None:\n        tags = []\n    tags.append(tag)\n    return tags"),
      ex("f-a1", "advanced", "Keyword Formatter (**kwargs)", "Write `describe_crown(**details)` returning lines `'key: value'` joined cleanly.", "# Use **details\n", ["`**details` arrives as a dict.", "Iterate `for k, v in details.items()`.", 'Use `"\\n".join(...)`.'], 'def describe_crown(**details):\n    return "\\n".join(f"{k}: {v}" for k, v in details.items())\nprint(describe_crown(name="Ruby", module=1))'),
      ex("f-a2", "advanced", "Apply Twice (Higher-Order)", "Write `apply_twice(func, val)` returning `func(func(val))` and test with `lambda x: x + 3`.", "# Higher-order function\n", ["Accept `func` just like any other parameter.", "Call `func(func(val))`.", "Verify `apply_twice(lambda x: x + 3, 4)` returns 10."], "def apply_twice(func, val):\n    return func(func(val))\nprint(apply_twice(lambda x: x + 3, 4))"),
      ex("f-r1", "real-world", "Discount Engine", "Write `final_price(price, discount_pct=0, tax_pct=18)` applying discount before tax and rounding to 2 decimals.", "# Real-world helper\n", ["discounted = price * (1 - discount_pct / 100).", "Apply tax on top of discounted.", "Use `round(..., 2)`."], "def final_price(price, discount_pct=0, tax_pct=18):\n    discounted = price * (1 - discount_pct / 100)\n    return round(discounted * (1 + tax_pct / 100), 2)\nprint(final_price(1000, 10))"),
      ex("f-l1", "logic", "Return vs Print Trace", "Explain why `def add(a, b): print(a + b)` causes `add(2, 3) * 2` to crash with TypeError.", "# Comment explanation\n", ["What does a function return without a `return` statement?", "`None`!", "Can Python multiply `None * 2`? No!"], "# Without return, add(2, 3) prints 5 then returns None.\n# Trying None * 2 raises TypeError because None cannot be multiplied."),
    ],
  },

  "py-m3-t11": {
    source: "built-in",
    crownTitle: "Recursion Royal Crown",
    conceptIntro:
      "Recursion happens when a function solves a big problem by calling a smaller version of itself — until it reaches a tiny base case whose answer is obvious. It is the gateway to trees, backtracking, divide-and-conquer, and dynamic programming!",
    whyItExists:
      "Many natural structures (folders inside folders, family trees, HTML tags, binary trees) are self-similar. Recursion mirrors their shape directly, making solutions astonishingly clean.",
    realWorldAnalogy:
      "Picture nested pink Russian Matryoshka dolls. To count how many dolls you have: open the outer doll. If it is empty (base case), return 1. Otherwise, return `1 + count_dolls(inner_doll)`.",
    technicalExplanation:
      "Every valid recursion needs: (1) a Base Case that stops calling itself, and (2) a Recursive Step that moves strictly closer to the base case. Each call sits on the call stack until the base case triggers unwinding.",
    syntaxSummary: "def solve(n):\n    if base_case: return base_answer\n    return combine(n, solve(smaller_n))",
    basicCode: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(4))`,
    lineByLine: [
      { line: 1, code: "def factorial(n):", explanation: "Defines our recursive function." },
      { line: 2, code: "    if n <= 1:", explanation: "Base case check — prevents infinite recursion!" },
      { line: 3, code: "        return 1", explanation: "Returns 1 immediately for 1! or 0!." },
      { line: 4, code: "    return n * factorial(n - 1)", explanation: "Suspends this frame on the call stack until `factorial(n - 1)` returns." },
      { line: 6, code: "print(factorial(4))", explanation: "Starts the chain: 4 * 3 * 2 * 1 = 24." },
    ],
    keywordsAndSymbols: [
      { term: "Base Case", meaning: "Stopping condition returning directly without a recursive call." },
      { term: "Call Stack", meaning: "LIFO stack holding every paused recursive call waiting for its child." },
      { term: "RecursionError", meaning: "Triggered when stack depth exceeds Python's limit (~1000 frames)." },
    ],
    internalExecution:
      "Frames push downward: `factorial(4)` -> `factorial(3)` -> `factorial(2)` -> `factorial(1)`. Once `1` returns, frames unwind upward multiplying `2*1=2`, `3*2=6`, `4*6=24`. Open the Recursion Visualizer to watch it live!",
    memoryDiagram: [
      { label: "Stack Top", value: "factorial(1) -> 1", note: "Base case hits!" },
      { label: "Waiting", value: "factorial(2) -> 2 * ?", note: "Resumes next" },
      { label: "Waiting", value: "factorial(3) -> 3 * ?", note: "Resumes third" },
      { label: "Bottom", value: "factorial(4) -> 4 * ?", note: "Returns 24 last" },
    ],
    dryRun: [
      { step: "Push", state: "f(4)->f(3)->f(2)->f(1)", output: "(winding down)" },
      { step: "Unwind 1", state: "f(1) returns 1", output: "" },
      { step: "Unwind 2", state: "f(2) returns 2*1 = 2", output: "" },
      { step: "Unwind 3", state: "f(3) returns 3*2 = 6", output: "" },
      { step: "Unwind 4", state: "f(4) returns 4*6 = 24", output: "24" },
    ],
    expectedOutput: "24",
    commonMistakes: [
      { mistake: "Missing base case", why: "The function calls itself forever until RecursionError.", fix: "Always write the base case on the very first lines." },
      { mistake: "Forgetting to `return` the recursive call", why: "Without `return`, the outer call receives `None`.", fix: "Write `return solve(smaller)` unless collecting into shared state." },
      { mistake: "Naive Fibonacci recursion", why: "Recomputes the exact same subproblems exponentially O(2^n).", fix: "Cache results with Memoization / DP (covered in DSA Chapter 6!)." },
    ],
    complexity: { time: "O(n) for factorial", space: "O(n) call stack", note: "Each call uses one frame on the call stack." },
    realWorldApplications: ["Tree and graph traversals (DFS)", "JSON / nested directory walkers", "Merge sort, Quick sort, Backtracking"],
    advancedExample: {
      title: "Recursive sum of nested numbers",
      code: `def sum_nested(data):
    total = 0
    for item in data:
        total += sum_nested(item) if isinstance(item, list) else item
    return total

print(sum_nested([1, [2, [3, 4]], 5]))`,
      explanation: "Handles arbitrary nesting depth cleanly — something awkward with fixed nested loops.",
    },
    exercises: [
      ex("rec-b1", "beginner", "Countdown", "Write `countdown(n)` printing `n` down to 1, then `'Blast off!'`.", "# Recursive countdown\n", ["Base case: `if n == 0: print('Blast off!'); return`.", "Print `n` before calling `countdown(n - 1)`.", "Call `countdown(5)`."], 'def countdown(n):\n    if n == 0:\n        print("Blast off!")\n        return\n    print(n)\n    countdown(n - 1)\ncountdown(5)'),
      ex("rec-b2", "beginner", "Sum 1 to N", "Write `sum_to(n)` returning `1 + 2 + ... + n` recursively.", "# Base case n <= 0\n", ["If `n <= 0`, return 0.", "Else return `n + sum_to(n - 1)`.", "Test with `sum_to(5)` -> 15."], "def sum_to(n):\n    if n <= 0:\n        return 0\n    return n + sum_to(n - 1)\nprint(sum_to(5))"),
      ex("rec-b3", "beginner", "Power Function", "Write `power(base, exp)` returning `base ** exp` recursively.", "# Assume exp >= 0\n", ["Base case: `exp == 0` returns 1.", "Recursive step: `base * power(base, exp - 1)`.", "Test `power(2, 5)` -> 32."], "def power(base, exp):\n    if exp == 0:\n        return 1\n    return base * power(base, exp - 1)\nprint(power(2, 5))"),
      ex("rec-i1", "intermediate", "Reverse String", "Write `rev(s)` returning string `s` reversed using recursion.", "# Think first char + rest\n", ["Base case: `len(s) <= 1` returns `s`.", "Recursive step: `rev(s[1:]) + s[0]`.", "Test `rev('pink')` -> 'knip'."], "def rev(s):\n    if len(s) <= 1:\n        return s\n    return rev(s[1:]) + s[0]\nprint(rev('pink'))"),
      ex("rec-i2", "intermediate", "Palindrome Check", "Write recursive `is_pal(s)` returning True if `s` reads the same forwards and backwards.", "# Compare ends\n", ["Base case: `len(s) <= 1` -> True.", "If `s[0] != s[-1]`, return False.", "Else return `is_pal(s[1:-1])`."], "def is_pal(s):\n    if len(s) <= 1:\n        return True\n    if s[0] != s[-1]:\n        return False\n    return is_pal(s[1:-1])\nprint(is_pal('level'))"),
      ex("rec-i3", "intermediate", "Sum Digits", "Write recursive `sum_digits(n)` returning sum of digits (e.g. `1234 -> 10`).", "# Use % 10 and // 10\n", ["Base case: `n < 10` returns `n`.", "Last digit is `n % 10`.", "Remaining number is `n // 10`."], "def sum_digits(n):\n    if n < 10:\n        return n\n    return (n % 10) + sum_digits(n // 10)\nprint(sum_digits(1234))"),
      ex("rec-a1", "advanced", "Generate All Subsets", "Write a recursive backtracking function returning all subsets of `[1, 2, 3]`.", "# Backtracking\n", ["For each index, branch: include item or skip item.", "At `idx == len(nums)`, append a copy of `path`.", "Pop after exploring the include branch."], "def subsets(nums):\n    res = []\n    def bt(i, path):\n        if i == len(nums):\n            res.append(path[:])\n            return\n        bt(i + 1, path)\n        path.append(nums[i])\n        bt(i + 1, path)\n        path.pop()\n    bt(0, [])\n    return res\nprint(subsets([1, 2, 3]))"),
      ex("rec-a2", "advanced", "Memoized Fibonacci", "Add a dictionary `memo` so `fib(40)` computes in milliseconds instead of hanging.", "# Top-down memoization\n", ["Pass `memo={}` or use `@lru_cache`.", "Check `if n in memo: return memo[n]`.", "Store result before returning."], "def fib(n, memo=None):\n    if memo is None: memo = {}\n    if n <= 1: return n\n    if n not in memo:\n        memo[n] = fib(n - 1, memo) + fib(n - 2, memo)\n    return memo[n]\nprint(fib(40))"),
      ex("rec-r1", "real-world", "Count Nested Comments", "Given nested dict `{ 'id': 1, 'replies': [...] }`, write `count_comments(node)`.", "# Tree traversal\n", ["Each node counts as `1`.", "Sum `count_comments(r)` for every `r` in `node['replies']`.", "Empty replies naturally stop the loop (implicit base case)."], "def count_comments(node):\n    return 1 + sum(count_comments(r) for r in node.get('replies', []))"),
      ex("rec-l1", "logic", "Space Complexity Check", "Explain why recursive `factorial(n)` uses O(n) space while a loop uses O(1).", "# Compare memory\n", ["How many stack frames stay alive at once in recursion?", "n frames!", "A loop overwrites one variable in place."], "# Recursion keeps n paused call frames on the stack until the base case returns -> O(n) space.\n# An iterative loop updates one accumulator variable -> O(1) space."),
    ],
  },

  "dsa-c1-t1": {
    source: "built-in",
    crownTitle: "Big-O Blossom Crown",
    conceptIntro:
      "Time and space complexity measure HOW FAST an algorithm's runtime and memory grow as the input size `n` explodes from 10 items to 10,000,000 items. Big-O gives engineers a universal language independent of laptop speed.",
    whyItExists:
      "Two programs can both pass small tests in 0.001 seconds — yet on production data, an O(n²) algorithm might freeze for 4 hours while an O(n log n) algorithm finishes in 0.2 seconds.",
    realWorldAnalogy:
      "Finding a friend's name in a printed phone book: reading page-by-page is O(n) (linear). Flipping to the middle and tearing off half every step is O(log n) (logarithmic). Checking the first line only is O(1) (constant).",
    technicalExplanation:
      "We drop constant multipliers (`2n -> O(n)`) and lower-order terms (`n² + n -> O(n²)`) to focus on the dominant growth curve as `n -> ∞`. Common hierarchy from fastest to slowest: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n).",
    syntaxSummary: "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n)",
    basicCode: `def has_duplicate_brute(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False

def has_duplicate_fast(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False`,
    lineByLine: [
      { line: 1, code: "def has_duplicate_brute(nums):", explanation: "Brute force checks every pair — O(n²) time, O(1) space." },
      { line: 2, code: "    for i in range(len(nums)):", explanation: "Outer loop runs n times." },
      { line: 3, code: "        for j in range(i + 1, len(nums)):", explanation: "Inner loop compares against all remaining items -> ~n²/2 checks." },
      { line: 8, code: "def has_duplicate_fast(nums):", explanation: "Optimized version trades O(n) extra memory for O(n) speed!" },
      { line: 9, code: "    seen = set()", explanation: "Hash set provides average O(1) membership lookups." },
      { line: 10, code: "    for x in nums:", explanation: "Single pass through the input list." },
    ],
    keywordsAndSymbols: [
      { term: "O(1)", meaning: "Constant — does not grow when `n` grows (e.g., list index lookup)." },
      { term: "O(log n)", meaning: "Logarithmic — cuts remaining work in half each step (Binary Search)." },
      { term: "O(n²)", meaning: "Quadratic — nested loop over all pairs; watch out when n > 10,000!" },
      { term: "Space-Time Tradeoff", meaning: "Using a bit of extra memory (like a hash set) to run dramatically faster." },
    ],
    internalExecution:
      "At `n = 100,000`: brute force executes ~5 BILLION pair comparisons; the hash-set version checks at most 100,000 items!",
    memoryDiagram: [
      { label: "Brute Force", value: "O(n²) time · O(1) space", note: "Zero extra memory, very slow on large n" },
      { label: "Hash Set", value: "O(n) time · O(n) space", note: "Stores up to n items, lightning fast" },
    ],
    dryRun: [
      { step: "n = 10", state: "Brute: 45 ops", output: "Fast: 10 ops" },
      { step: "n = 1,000", state: "Brute: 499,500 ops", output: "Fast: 1,000 ops" },
      { step: "n = 100,000", state: "Brute: 5,000,000,000 ops", output: "Fast: 100,000 ops" },
    ],
    expectedOutput: "Both return True/False identically — Fast scales 50,000× better at n=100k!",
    commonMistakes: [
      { mistake: "Keeping constants like O(2n + 5)", why: "Big-O describes growth shape, not exact CPU ticks.", fix: "Simplify to O(n)." },
      { mistake: "Forgetting hidden Python O(n) operations", why: "`x in my_list` inside a `for` loop is silently O(n²)!", fix: "Convert `my_list` to a `set` first for O(1) lookup." },
      { mistake: "Ignoring space complexity", why: "Memory limits matter just as much as time in interviews.", fix: "Always state BOTH Time and Space Big-O." },
    ],
    complexity: { time: "O(n) optimized vs O(n²) brute", space: "O(n) optimized vs O(1) brute", note: "Always identify the trade-off explicitly in interviews." },
    realWorldApplications: ["Estimating whether a solution passes LeetCode constraints (10⁸ ops rule)", "Choosing hash maps vs nested SQL/Python loops", "Preventing API latency spikes at scale"],
    advancedExample: {
      title: "The hidden O(n²) bug",
      code: `# BAD: O(n^2) because 'in list' scans linearly every iteration!
common = [x for x in list_a if x in list_b]

# GOOD: O(n + m)
set_b = set(list_b)
common = [x for x in list_a if x in set_b]`,
      explanation: "One line turns a 10-second freeze into an instant 5-millisecond query.",
    },
    exercises: [
      ex("c1-b1", "beginner", "Classify First Item Access", "Return the first element of `arr` and comment its Big-O time & space.", "def first_item(arr):\n    pass\n", ["Direct indexing `arr[0]` jumps straight to memory slot 0.", "Does it depend on `len(arr)`?", "Time: O(1), Space: O(1)."], "def first_item(arr):\n    return arr[0] if arr else None  # Time O(1), Space O(1)"),
      ex("c1-b2", "beginner", "Classify Single Loop", "Write `sum_list(nums)` using a loop and state its Time & Space complexity.", "def sum_list(nums):\n    pass\n", ["Loop over each element once.", "Use one accumulator variable `total = 0`.", "Time O(n), Space O(1)."], "def sum_list(nums):\n    total = 0\n    for x in nums:\n        total += x\n    return total  # Time O(n), Space O(1)"),
      ex("c1-b3", "beginner", "Drop the Constants", "Simplify `O(3n² + 50n + 1000)` as a Python string variable `big_o`.", 'big_o = ""\n', ["Keep only the fastest-growing term.", "Drop constant multiplier `3`.", 'Answer: "O(n^2)".'], 'big_o = "O(n^2)"\nprint(big_o)'),
      ex("c1-i1", "intermediate", "Spot the Hidden O(n²)", "Optimize `common = [x for x in a if x in b]` to O(n + m).", "def find_common(a, b):\n    return [x for x in a if x in b]\n", ["Convert `b` into a `set` before looping.", "Set lookup `x in set_b` is O(1) average.", "Preserve order by looping over `a`."], "def find_common(a, b):\n    b_set = set(b)\n    return [x for x in a if x in b_set]"),
      ex("c1-i2", "intermediate", "Logarithmic Halving Loop", "Write a loop starting at `n = 64` that halves `n //= 2` each step, counting steps.", "n = 64\nsteps = 0\n", ["Loop `while n > 1:`.", "Update `n //= 2` and `steps += 1`.", "Notice 64 takes only 6 steps (log2(64) = 6)!"], "n = 64\nsteps = 0\nwhile n > 1:\n    n //= 2\n    steps += 1\nprint(steps)"),
      ex("c1-i3", "intermediate", "Two Separate Loops", "What is the complexity of running a loop of length `n`, followed by a loop of length `m`?", "# Comment answer\n", ["Sequential loops ADD; nested loops MULTIPLY.", "So it is O(n + m), NOT O(n * m).", "Keep both variables if they can grow independently."], "# Time complexity is O(n + m) because loops run sequentially, not nested."),
      ex("c1-a1", "advanced", "Two Sum O(n)", "Given `nums` and `target`, find indices of two numbers summing to `target` in O(n) time.", "def two_sum(nums, target):\n    pass\n", ["Store seen `{value: index}` in a dictionary.", "For each `num`, check if `target - num` is already in `seen`.", "Return `[seen[need], i]` immediately."], "def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        need = target - x\n        if need in seen:\n            return [seen[need], i]\n        seen[x] = i\n    return []"),
      ex("c1-a2", "advanced", "10^8 Ops Constraint Rule", "If a problem states `n <= 10^5`, write a comment on which complexities pass and which time out.", "# Your analysis\n", ["O(n²) for 10⁵ is 10¹⁰ ops -> Time Limit Exceeded!", "O(n log n) is ~1.7×10⁶ ops -> Passes comfortably.", "O(n) is 10⁵ ops -> Super fast."], "# n=10^5: O(n^2) = 10^10 ops (TLE). O(n log n) ≈ 1.7M ops and O(n) = 100K ops pass easily."),
      ex("c1-r1", "real-world", "Avoid String Concat in Loop", "Explain why building a huge string with `s += part` in a loop can degrade toward O(n²) and fix with `''.join(parts)`.", "def join_words(words):\n    s = ''\n    for w in words:\n        s += w\n    return s\n", ["Strings in Python are immutable.", "Collect pieces in a list (or pass iterable) and join once at the end.", "Use `''.join(words)` -> O(total chars)."], "def join_words(words):\n    return ''.join(words)"),
      ex("c1-l1", "logic", "Order These Growth Rates", "Order from fastest to slowest: O(n²), O(1), O(n log n), O(2^n), O(log n), O(n).", 'order = []\n', ["Start with constant O(1).", "O(log n) beats O(n) which beats O(n log n).", "Exponential O(2^n) is slowest."], 'order = ["O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n^2)", "O(2^n)"]'),
    ],
  },

  "dsa-c1-t5": {
    source: "built-in",
    crownTitle: "Two-Pointer Tiara",
    conceptIntro:
      "The Two-Pointer technique places two index markers on a sequence (often at opposite ends, or one slow and one fast) and moves them deliberately to replace nested O(n²) loops with a sleek single O(n) pass!",
    whyItExists:
      "When data is sorted or symmetric (like palindromes), scanning all pairs wastes massive work. Two pointers exploit order to eliminate an entire row or column of pairs on every single step.",
    realWorldAnalogy:
      "Imagine two cute friends starting at opposite ends of a sorted ribbon of price tags. If their combined total is too pricey, the friend on the expensive right end steps left; if too cheap, the friend on the left end steps right!",
    technicalExplanation:
      "Maintain pointers `left` and `right` (or `slow` and `fast`). Every iteration guarantees at least one pointer progresses monotonically toward the end, proving strictly O(n) total moves and O(1) extra space.",
    syntaxSummary: "left, right = 0, len(arr) - 1\nwhile left < right:\n    # compare and move one pointer",
    basicCode: `def pair_sum_sorted(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        curr = nums[left] + nums[right]
        if curr == target:
            return [left, right]
        elif curr < target:
            left += 1
        else:
            right -= 1
    return []`,
    lineByLine: [
      { line: 1, code: "def pair_sum_sorted(nums, target):", explanation: "Assumes `nums` is sorted ascending." },
      { line: 2, code: "    left, right = 0, len(nums) - 1", explanation: "Starts pointers at smallest and largest elements." },
      { line: 3, code: "    while left < right:", explanation: "Stops once pointers meet (cannot reuse the same index)." },
      { line: 4, code: "        curr = nums[left] + nums[right]", explanation: "Computes current candidate pair sum." },
      { line: 5, code: "        if curr == target:", explanation: "Found the exact pair!" },
      { line: 7, code: "        elif curr < target:", explanation: "Sum is too small — advance `left` to get a bigger number." },
      { line: 10, code: "            right -= 1", explanation: "Sum is too big — retreat `right` to get a smaller number." },
    ],
    keywordsAndSymbols: [
      { term: "Opposite-End Pointers", meaning: "Move `left ->` and `<- right` toward each other (sorted pairs, palindromes, containers)." },
      { term: "Slow/Fast Pointers", meaning: "Same direction at different speeds (remove duplicates, cycle detection)." },
    ],
    internalExecution:
      "Each comparison removes an entire group of impossible pairs because the array is sorted. Total iterations <= n - 1. Open the Two-Pointer Visualizer to watch the arrows glide!",
    memoryDiagram: [
      { label: "left", value: "index 0", note: "Smallest remaining candidate" },
      { label: "right", value: "index n-1", note: "Largest remaining candidate" },
    ],
    dryRun: [
      { step: "1", state: "nums=[2,4,7,11,15], L=0(2), R=4(15), sum=17", output: ">11 -> R-=1" },
      { step: "2", state: "L=0(2), R=3(11), sum=13", output: ">11 -> R-=1" },
      { step: "3", state: "L=0(2), R=2(7), sum=9", output: "<11 -> L+=1" },
      { step: "4", state: "L=1(4), R=2(7), sum=11", output: "FOUND [1, 2]!" },
    ],
    expectedOutput: "[1, 2]",
    commonMistakes: [
      { mistake: "Forgetting input must be sorted for pair sum", why: "Eliminating `right` only works if smaller values lie to its left.", fix: "Verify sorted order first (or use a hash map if unsorted)." },
      { mistake: "Using `while left <= right` when distinct indices are required", why: "Pointer meets itself and pairs an element with itself.", fix: "Use `<` for pair problems." },
    ],
    complexity: { time: "O(n)", space: "O(1)", note: "Down from O(n²) brute force!" },
    realWorldApplications: ["Container With Most Water", "3Sum", "In-place array deduplication & palindrome checks"],
    advancedExample: {
      title: "Remove duplicates in-place (slow/fast)",
      code: `def remove_dups(nums):
    slow = 0
    for fast in range(1, len(nums)):
        if nums[fast] != nums[slow]:
            slow += 1
            nums[slow] = nums[fast]
    return slow + 1`,
      explanation: "`slow` tracks the write boundary of unique values while `fast` scouts ahead.",
    },
    exercises: [
      ex("tp-b1", "beginner", "Iterative Palindrome", "Check if string `s` is a palindrome using two pointers.", "def is_palindrome(s):\n    pass\n", ["Set `l, r = 0, len(s) - 1`.", "If `s[l] != s[r]`, return False.", "Move `l += 1`, `r -= 1`."], "def is_palindrome(s):\n    l, r = 0, len(s) - 1\n    while l < r:\n        if s[l] != s[r]: return False\n        l += 1; r -= 1\n    return True"),
      ex("tp-b2", "beginner", "Reverse List In-Place", "Reverse `arr` in place with O(1) extra space.", "def reverse_arr(arr):\n    pass\n", ["Swap `arr[l], arr[r] = arr[r], arr[l]`.", "Move inward.", "Return `arr`."], "def reverse_arr(arr):\n    l, r = 0, len(arr) - 1\n    while l < r:\n        arr[l], arr[r] = arr[r], arr[l]\n        l += 1; r -= 1\n    return arr"),
      ex("tp-b3", "beginner", "Pair Sum Sorted", "Return `[l, r]` where `nums[l] + nums[r] == target`.", "def pair_sum(nums, target):\n    pass\n", ["Start ends `0` and `len(nums)-1`.", "If sum < target move `l` right.", "Else move `r` left."], "def pair_sum(nums, target):\n    l, r = 0, len(nums) - 1\n    while l < r:\n        s = nums[l] + nums[r]\n        if s == target: return [l, r]\n        if s < target: l += 1\n        else: r -= 1\n    return []"),
      ex("tp-i1", "intermediate", "Move Zeroes Right", "Move all 0s to the end in-place while keeping non-zero relative order.", "def move_zeroes(nums):\n    pass\n", ["Use `slow` for next non-zero position.", "Loop `fast` over all indices.", "Swap when `nums[fast] != 0`."], "def move_zeroes(nums):\n    slow = 0\n    for fast in range(len(nums)):\n        if nums[fast] != 0:\n            nums[slow], nums[fast] = nums[fast], nums[slow]\n            slow += 1\n    return nums"),
      ex("tp-i2", "intermediate", "Sorted Squares", "Given sorted array with negatives `[-4,-1,0,3,10]`, return sorted squares in O(n).", "def sorted_squares(nums):\n    pass\n", ["Largest square is ALWAYS at one of the two ends!", "Fill result array from back to front.", "Compare `abs(nums[l])` vs `abs(nums[r])`."], "def sorted_squares(nums):\n    n = len(nums)\n    res = [0] * n\n    l, r = 0, n - 1\n    for i in range(n - 1, -1, -1):\n        if abs(nums[l]) > abs(nums[r]):\n            res[i] = nums[l] ** 2; l += 1\n        else:\n            res[i] = nums[r] ** 2; r -= 1\n    return res"),
      ex("tp-i3", "intermediate", "Remove Duplicates In-Place", "Return new length after deduplicating sorted `nums` in-place.", "def remove_dups(nums):\n    pass\n", ["Return 0 if empty.", "Advance `slow` only on new unique values.", "Return `slow + 1`."], "def remove_dups(nums):\n    if not nums: return 0\n    slow = 0\n    for fast in range(1, len(nums)):\n        if nums[fast] != nums[slow]:\n            slow += 1\n            nums[slow] = nums[fast]\n    return slow + 1"),
      ex("tp-a1", "advanced", "Container With Most Water", "Find maximum water area between two vertical lines `height` in O(n).", "def max_area(height):\n    pass\n", ["Area = `(r - l) * min(height[l], height[r])`.", "Always move the SHORTER wall inward!", "Track `best = max(best, area)`."], "def max_area(height):\n    l, r, best = 0, len(height) - 1, 0\n    while l < r:\n        best = max(best, (r - l) * min(height[l], height[r]))\n        if height[l] < height[r]: l += 1\n        else: r -= 1\n    return best"),
      ex("tp-a2", "advanced", "3Sum Unique Triplets", "Find all unique triplets summing to 0 in O(n²).", "def three_sum(nums):\n    pass\n", ["Sort `nums` first.", "Fix `i`, then run two pointers on `i+1 .. n-1`.", "Skip duplicate values carefully."], "def three_sum(nums):\n    nums.sort()\n    res = []\n    for i in range(len(nums) - 2):\n        if i > 0 and nums[i] == nums[i - 1]: continue\n        l, r = i + 1, len(nums) - 1\n        while l < r:\n            s = nums[i] + nums[l] + nums[r]\n            if s == 0:\n                res.append([nums[i], nums[l], nums[r]])\n                l += 1; r -= 1\n                while l < r and nums[l] == nums[l - 1]: l += 1\n            elif s < 0: l += 1\n            else: r -= 1\n    return res"),
      ex("tp-r1", "real-world", "Merge Two Sorted Feeds", "Combine two sorted timestamp lists into one sorted list in O(n + m).", "def merge_feeds(a, b):\n    pass\n", ["Maintain index `i` for `a` and `j` for `b`.", "Append smaller item and advance its pointer.", "Extend remaining tail."], "def merge_feeds(a, b):\n    i = j = 0; out = []\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]: out.append(a[i]); i += 1\n        else: out.append(b[j]); j += 1\n    out.extend(a[i:]); out.extend(b[j:])\n    return out"),
      ex("tp-l1", "logic", "Prove Why Shorter Moves", "In Container With Most Water, explain why moving the taller wall can never beat keeping it.", "# Proof comment\n", ["Width shrinks by 1 either way.", "Water height is capped by `min(left, right)`.", "Moving the taller wall can only keep or lower that min."], "# Width always shrinks. Since height is limited by the shorter wall, moving the taller wall can never increase the minimum height—so only moving the shorter wall can possibly improve area."),
    ],
  },

  "dsa-c2-t2": {
    source: "built-in",
    crownTitle: "Stack Satin Tiara",
    conceptIntro:
      "A Stack is a LIFO (Last-In, First-Out) data structure: the newest item you place on top is ALWAYS the first one you remove. Every Undo button, browser Back arrow, and Python call stack runs on this exact rule.",
    whyItExists:
      "Whenever you need to remember unfinished work in reverse order — matching opening brackets, tracking nested calls, or undoing recent edits — a stack gives O(1) push and O(1) pop with zero fuss.",
    realWorldAnalogy:
      "A neat stack of pastel pink porcelain plates! You place a new plate on the TOP (`push`), peek at the TOP plate (`peek`), and lift the TOP plate off (`pop`). You never yank from the bottom.",
    technicalExplanation:
      "In Python, a built-in `list` works brilliantly as a stack using `.append()` (push) and `.pop()` (pop) at the end — both O(1) amortized.",
    syntaxSummary: "stack = []\nstack.append(x)  # Push O(1)\nstack.pop()      # Pop O(1)",
    basicCode: `def is_valid_brackets(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack`,
    lineByLine: [
      { line: 2, code: 'pairs = {")": "(", "]": "[", "}": "{"}', explanation: "Maps every closing bracket to its matching opener." },
      { line: 3, code: "stack = []", explanation: "Tracks unmatched opening brackets waiting to be closed." },
      { line: 5, code: "if ch in pairs:", explanation: "When encountering a closing bracket, check the top of the stack." },
      { line: 6, code: "    if not stack or stack.pop() != pairs[ch]:", explanation: "Mismatch or empty stack means invalid immediately!" },
      { line: 9, code: "    stack.append(ch)", explanation: "Opening brackets push onto the top." },
      { line: 10, code: "return not stack", explanation: "Valid only if every opener was cleanly closed." },
    ],
    keywordsAndSymbols: [
      { term: "LIFO", meaning: "Last-In, First-Out ordering." },
      { term: "Monotonic Stack", meaning: "Stack kept strictly increasing/decreasing for O(n) Next Greater Element." },
    ],
    internalExecution: "Every character is pushed at most once and popped at most once -> guaranteed O(n) time. Try the interactive Stack & Queue lab!",
    memoryDiagram: [
      { label: "Top", value: "'['", note: "Must close first!" },
      { label: "Bottom", value: "'('", note: "Closes second" },
    ],
    dryRun: [
      { step: "'('", state: "stack: ['(']", output: "push" },
      { step: "'['", state: "stack: ['(', '[']", output: "push" },
      { step: "']'", state: "stack: ['(']", output: "pop '[' matches" },
      { step: "')'", state: "stack: []", output: "VALID True" },
    ],
    expectedOutput: "True for '([])', False for '([)]'",
    commonMistakes: [
      { mistake: "Popping from an empty stack", why: "Raises `IndexError`.", fix: "Always guard with `if not stack:` first." },
      { mistake: "Forgetting to check `len(stack) == 0` at the end", why: "`'((('` never mismatches during the loop!", fix: "Return `not stack`." },
    ],
    complexity: { time: "O(n)", space: "O(n)", note: "Push, pop, and peek are each O(1)." },
    realWorldApplications: ["Code editor bracket matching", "Undo / Redo history", "DFS traversal & call stacks"],
    advancedExample: {
      title: "Next Greater Element (Monotonic Stack)",
      code: `def next_greater(nums):
    res = [-1] * len(nums)
    stack = []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            res[stack.pop()] = x
        stack.append(i)
    return res`,
      explanation: "Finds the next bigger number to the right for EVERY element in O(n) total!",
    },
    exercises: [
      ex("st-b1", "beginner", "Push & Peek", "Push `'a'`, `'b'`, `'c'` to a list stack and print the top element without removing it.", "stack = []\n", ["Use `stack.append()` three times.", "Peek with `stack[-1]`.", "Print top and stack length."], 'stack = []\nstack.append("a"); stack.append("b"); stack.append("c")\nprint(stack[-1], len(stack))'),
      ex("st-b2", "beginner", "Reverse Word With Stack", "Use a stack to reverse `'crown'` character by character.", "word = 'crown'\n", ["Push all chars.", "Pop while `stack` is non-empty.", "Join popped chars."], "word = 'crown'\nstack = list(word)\nout = ''.join(stack.pop() for _ in range(len(stack)))\nprint(out)"),
      ex("st-b3", "beginner", "Valid Parentheses", "Implement `is_valid(s)` for `()`, `[]`, `{}`.", "def is_valid(s):\n    pass\n", ["Map closing -> opening.", "Pop and compare on close.", "Return `not stack`."], 'def is_valid(s):\n    m = {")":"(","]":"[","}":"{"}\n    st = []\n    for c in s:\n        if c in m:\n            if not st or st.pop() != m[c]: return False\n        else: st.append(c)\n    return not st'),
      ex("st-i1", "intermediate", "Backspace String Compare", "Given `'ab#c'` where `#` deletes previous char, return the final string.", "def process(s):\n    pass\n", ["Push normal characters.", "When `ch == '#'`, pop if non-empty.", "Return `''.join(stack)`."], "def process(s):\n    st = []\n    for c in s:\n        if c == '#':\n            if st: st.pop()\n        else: st.append(c)\n    return ''.join(st)"),
      ex("st-i2", "intermediate", "Min Stack Class", "Design a `MinStack` supporting `push`, `pop`, `top`, and `get_min` all in O(1).", "class MinStack:\n    pass\n", ["Keep a second `mins` stack tracking the running minimum.", "Push `min(val, mins[-1])`.", "`get_min()` simply returns `mins[-1]`."], "class MinStack:\n    def __init__(self): self.s, self.m = [], []\n    def push(self, x): self.s.append(x); self.m.append(x if not self.m else min(x, self.m[-1]))\n    def pop(self): self.m.pop(); return self.s.pop()\n    def top(self): return self.s[-1]\n    def get_min(self): return self.m[-1]"),
      ex("st-i3", "intermediate", "Evaluate RPN", "Evaluate Reverse Polish Notation `['2','1','+','3','*'] -> 9`.", "def eval_rpn(tokens):\n    pass\n", ["Push numbers as `int`.", "On operator, pop `b` then `a` (order matters!).", "Push computed result."], "def eval_rpn(tokens):\n    st = []\n    for t in tokens:\n        if t in '+-*/':\n            b, a = st.pop(), st.pop()\n            if t == '+': st.append(a + b)\n            elif t == '-': st.append(a - b)\n            elif t == '*': st.append(a * b)\n            else: st.append(int(a / b))\n        else: st.append(int(t))\n    return st[0]"),
      ex("st-a1", "advanced", "Daily Temperatures", "Return days until a warmer temp for each day using a monotonic stack.", "def daily_temps(temps):\n    pass\n", ["Store indices in decreasing temp stack.", "While current temp > top temp, pop index `prev` and record `i - prev`.", "Push `i`."], "def daily_temps(temps):\n    res = [0] * len(temps); st = []\n    for i, t in enumerate(temps):\n        while st and temps[st[-1]] < t:\n            p = st.pop(); res[p] = i - p\n        st.append(i)\n    return res"),
      ex("st-a2", "advanced", "Simplify Unix Path", "Turn `'/a/./b/../../c/'` into `'/c'` using a stack.", "def simplify_path(path):\n    pass\n", ["Split by `'/'`.", "Skip `''` and `'.'`; pop on `'..'`; push folder names.", "Join with leading `'/'`."], "def simplify_path(path):\n    st = []\n    for part in path.split('/'):\n        if part in ('', '.'): continue\n        if part == '..':\n            if st: st.pop()\n        else: st.append(part)\n    return '/' + '/'.join(st)"),
      ex("st-r1", "real-world", "Undo History Manager", "Write a tiny editor class with `type_text`, `undo`, and `current` using a stack of snapshots.", "class Editor:\n    pass\n", ["Keep `self.history = ['']`.", "On `type_text`, push new combined string.", "On `undo`, pop if `len > 1`."], "class Editor:\n    def __init__(self): self.h = ['']\n    def type_text(self, t): self.h.append(self.h[-1] + t)\n    def undo(self): \n        if len(self.h) > 1: self.h.pop()\n    def current(self): return self.h[-1]"),
      ex("st-l1", "logic", "Queue From Two Stacks", "Explain how to simulate FIFO queue behavior using two LIFO stacks in amortized O(1).", "# Comment explanation\n", ["Push incoming items onto `in_stack`.", "When dequeueing, if `out_stack` is empty, pour `in_stack` into `out_stack` (reversing order!).", "Pop from `out_stack`."], "# Push into in_stack. On pop, if out_stack is empty, pop all from in_stack into out_stack.\n# Each element moves at most once -> amortized O(1) FIFO queue."),
    ],
  },

  "dsa-c3-t2": {
    source: "built-in",
    crownTitle: "Binary Search Sovereign",
    conceptIntro:
      "Binary Search is the superstar divide-and-conquer algorithm: on sorted data, it inspects the middle element and instantly eliminates HALF of the remaining search space every single step. Searching 1,000,000 items takes at most 20 comparisons!",
    whyItExists:
      "Linear search checks every element one by one — O(n). When data is sorted (or a condition flips from False to True monotonically), Binary Search drops that to O(log n), making huge datasets feel instantaneous.",
    realWorldAnalogy:
      "Opening a thick rose-bound dictionary to find 'Sakura': you never flip from page 1! You open right to the middle (`mid`), see 'M', throw away the entire first half (A–M), and repeat until you land straight on 'Sakura'.",
    technicalExplanation:
      "Track `[left, right]` inclusive bounds. Compute `mid = left + (right - left) // 2`. Compare `nums[mid]` with `target`: equal -> found! Smaller -> move `left = mid + 1`; larger -> move `right = mid - 1`.",
    syntaxSummary: "while left <= right:\n    mid = left + (right - left) // 2",
    basicCode: `def binary_search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
    lineByLine: [
      { line: 2, code: "left, right = 0, len(nums) - 1", explanation: "Inclusive search window covers the entire sorted array." },
      { line: 3, code: "while left <= right:", explanation: "`<=` ensures we still check when window shrinks to 1 element." },
      { line: 4, code: "mid = left + (right - left) // 2", explanation: "Safe midpoint formula avoiding integer overflow in other languages." },
      { line: 5, code: "if nums[mid] == target:", explanation: "Exact hit! Return index immediately." },
      { line: 7, code: "elif nums[mid] < target: left = mid + 1", explanation: "Eliminate left half including `mid`." },
      { line: 9, code: "else: right = mid - 1", explanation: "Eliminate right half including `mid`." },
      { line: 11, code: "return -1", explanation: "Window became empty — target does not exist." },
    ],
    keywordsAndSymbols: [
      { term: "Search Invariant", meaning: "If `target` exists, it is guaranteed to lie inside `[left, right]`." },
      { term: "Lower Bound", meaning: "First index where `nums[i] >= target` (Python's `bisect.bisect_left`)." },
      { term: "Binary Search on Answer", meaning: "Searching over feasible answer values (like min shipping capacity)!" },
    ],
    internalExecution:
      "Each step cuts window size roughly in half: `n -> n/2 -> n/4 -> ... -> 1`. Hit the Binary Search tab in the Visual Lab to step through L, M, and R arrows live!",
    memoryDiagram: [
      { label: "left (L)", value: "index 0", note: "Lower boundary" },
      { label: "mid (M)", value: "index (L+R)//2", note: "Active comparison" },
      { label: "right (R)", value: "index n-1", note: "Upper boundary" },
    ],
    dryRun: [
      { step: "1", state: "arr=[2,5,8,12,16,23,38], target=23 · L=0, R=6, M=3 (12)", output: "12 < 23 -> eliminate [0..3]" },
      { step: "2", state: "L=4, R=6, M=5 (23)", output: "23 == 23 -> FOUND at index 5!" },
    ],
    expectedOutput: "5",
    commonMistakes: [
      { mistake: "Setting `left = mid` instead of `mid + 1`", why: "Causes an infinite loop when `left == right`!", fix: "Always exclude `mid` once tested (`mid + 1` or `mid - 1`)." },
      { mistake: "Using `<` instead of `<=`", why: "Skips checking the final single-element window.", fix: "Use `while left <= right:` for inclusive bounds." },
    ],
    complexity: { time: "O(log n)", space: "O(1) iterative", note: "Recursive binary search uses O(log n) stack space." },
    realWorldApplications: ["Database B-tree index lookups", "Git bisect finding the exact bug commit", "Koko Eating Bananas / search-on-answer interviews"],
    advancedExample: {
      title: "Lower Bound (First Occurrence)",
      code: `def lower_bound(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
      explanation: "Works cleanly even with duplicates and tells you the exact insertion point.",
    },
    exercises: [
      ex("bs-b1", "beginner", "Exact Binary Search", "Implement standard iterative `binary_search(nums, target)` returning index or -1.", "def binary_search(nums, target):\n    pass\n", ["Use `l, r = 0, len(nums)-1`.", "Loop `while l <= r:`.", "Exclude `mid` on both updates."], "def binary_search(nums, target):\n    l, r = 0, len(nums) - 1\n    while l <= r:\n        m = l + (r - l) // 2\n        if nums[m] == target: return m\n        if nums[m] < target: l = m + 1\n        else: r = m - 1\n    return -1"),
      ex("bs-b2", "beginner", "Search Insert Position", "Return index where `target` is found or should be inserted in sorted `nums`.", "def search_insert(nums, target):\n    pass\n", ["When the loop ends without finding target, `left` is the exact insertion index!", "Return `l` after the loop.", "Test `[1,3,5,6], 2 -> 1`."], "def search_insert(nums, target):\n    l, r = 0, len(nums) - 1\n    while l <= r:\n        m = (l + r) // 2\n        if nums[m] == target: return m\n        if nums[m] < target: l = m + 1\n        else: r = m - 1\n    return l"),
      ex("bs-b3", "beginner", "Count Max Steps", "Compute how many steps binary search needs for `n = 1,000,000` using `math.ceil(math.log2(n))`.", "import math\n", ["Call `math.log2(1_000_000)`.", "Round up with `math.ceil`.", "Smile at how tiny 20 is!"], "import math\nprint(math.ceil(math.log2(1_000_000)))"),
      ex("bs-i1", "intermediate", "First Occurrence With Duplicates", "Find the FIRST index of `target` in `[1, 2, 2, 2, 3]`.", "def first_pos(nums, target):\n    pass\n", ["When `nums[m] == target`, save `ans = m` and KEEP searching left (`r = m - 1`).", "Return `ans` (default -1).", "Check missing target."], "def first_pos(nums, target):\n    l, r, ans = 0, len(nums) - 1, -1\n    while l <= r:\n        m = (l + r) // 2\n        if nums[m] == target: ans = m; r = m - 1\n        elif nums[m] < target: l = m + 1\n        else: r = m - 1\n    return ans"),
      ex("bs-i2", "intermediate", "Integer Square Root", "Compute `floor(sqrt(x))` without calling `math.sqrt`.", "def my_sqrt(x):\n    pass\n", ["Binary search `m` in `[0, x]`.", "Compare `m * m` with `x`.", "Track best valid `ans`."], "def my_sqrt(x):\n    l, r, ans = 0, x, 0\n    while l <= r:\n        m = (l + r) // 2\n        if m * m <= x: ans = m; l = m + 1\n        else: r = m - 1\n    return ans"),
      ex("bs-i3", "intermediate", "Use `bisect_left`", "Use Python's built-in `bisect` module to find insertion index for `10` in `[2, 5, 10, 10, 18]`.", "import bisect\nnums = [2, 5, 10, 10, 18]\n", ["`bisect.bisect_left(nums, 10)` gives first index.", "Compare with `bisect_right`.", "Print both."], "import bisect\nnums = [2, 5, 10, 10, 18]\nprint(bisect.bisect_left(nums, 10), bisect.bisect_right(nums, 10))"),
      ex("bs-a1", "advanced", "Search Rotated Sorted Array", "Search `target` in rotated sorted array like `[4,5,6,7,0,1,2]` in O(log n).", "def search_rotated(nums, target):\n    pass\n", ["At least one half (`[l..m]` or `[m..r]`) is ALWAYS sorted!", "Check `if nums[l] <= nums[m]:` to see which half is sorted.", "Keep the half containing `target`."], "def search_rotated(nums, target):\n    l, r = 0, len(nums) - 1\n    while l <= r:\n        m = (l + r) // 2\n        if nums[m] == target: return m\n        if nums[l] <= nums[m]:\n            if nums[l] <= target < nums[m]: r = m - 1\n            else: l = m + 1\n        else:\n            if nums[m] < target <= nums[r]: l = m + 1\n            else: r = m - 1\n    return -1"),
      ex("bs-a2", "advanced", "Peak Element", "Find any index `i` where `nums[i]` is greater than its neighbors in O(log n).", "def find_peak(nums):\n    pass\n", ["Compare `nums[m]` vs `nums[m + 1]`.", "If rising, peak exists on the right (`l = m + 1`).", "Else peak exists at or left of `m` (`r = m`)."], "def find_peak(nums):\n    l, r = 0, len(nums) - 1\n    while l < r:\n        m = (l + r) // 2\n        if nums[m] < nums[m + 1]: l = m + 1\n        else: r = m\n    return l"),
      ex("bs-r1", "real-world", "First Bad Version", "Given `is_bad(v)` flipping False->True once, find the first bad version in `1..n`.", "def first_bad(n, is_bad):\n    pass\n", ["Classic monotonic binary search!", "Search `[1, n]`.", "If `is_bad(m)` is True, keep searching left `r = m`."], "def first_bad(n, is_bad):\n    l, r = 1, n\n    while l < r:\n        m = l + (r - l) // 2\n        if is_bad(m): r = m\n        else: l = m + 1\n    return l"),
      ex("bs-l1", "logic", "Why Overflow-Safe Mid?", "Explain why `l + (r - l) // 2` is taught even though Python integers have arbitrary precision.", "# Explain here\n", ["Think about C++/Java 32-bit signed integers.", "`l + r` can overflow past 2³¹ - 1.", "Good interview habit across every language."], "# In fixed-width languages (C++/Java), (l + r) can overflow 32-bit ints.\n# Writing l + (r - l) // 2 avoids overflow and shows strong engineering habits."),
    ],
  },

  "dsa-c6-t2": {
    source: "built-in",
    crownTitle: "DP Duchess Crown",
    conceptIntro:
      "Dynamic Programming (DP) is simply smart laziness: break a hard problem into overlapping subproblems, solve each unique subproblem ONCE, and save its answer in a cache or table so you never recompute it again.",
    whyItExists:
      "Naive recursion solves the exact same subproblem thousands or millions of times (exponential O(2^n)). DP turns those catastrophic waits into sleek polynomial O(n) or O(n·W) solutions.",
    realWorldAnalogy:
      "Imagine your professor asks 'What is 1+1+1+1+1?' (5). Then adds one more '+1' and asks again. You don't recount from scratch — you remember `5` and instantly answer `6`! That remembered answer is DP.",
    technicalExplanation:
      "Look for two signals: (1) Optimal Substructure — big answer built from best smaller answers. (2) Overlapping Subproblems — recursion tree visits identical states repeatedly. Workflow: Brute recursion -> Memoization (top-down dict) -> Tabulation (bottom-up array) -> Space optimization.",
    syntaxSummary: "dp = [0] * (n + 1)\ndp[0], dp[1] = 1, 1\nfor i in range(2, n + 1): dp[i] = dp[i-1] + dp[i-2]",
    basicCode: `def climb_stairs(n):
    if n <= 2:
        return n
    dp = [0] * (n + 1)
    dp[1], dp[2] = 1, 2
    for i in range(3, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]`,
    lineByLine: [
      { line: 2, code: "if n <= 2: return n", explanation: "Base cases: 1 way for 1 stair, 2 ways for 2 stairs." },
      { line: 4, code: "dp = [0] * (n + 1)", explanation: "Creates DP table where `dp[i]` means 'ways to reach stair i'." },
      { line: 5, code: "dp[1], dp[2] = 1, 2", explanation: "Seeds the table with base truth." },
      { line: 6, code: "for i in range(3, n + 1):", explanation: "Fills answers strictly from small subproblems to larger ones." },
      { line: 7, code: "dp[i] = dp[i - 1] + dp[i - 2]", explanation: "Recurrence: arrive at stair `i` from 1 step below or 2 steps below." },
    ],
    keywordsAndSymbols: [
      { term: "State", meaning: "Parameters uniquely describing a subproblem (e.g., index `i`, remaining capacity `w`)." },
      { term: "Transition", meaning: "Formula connecting a state to smaller solved states." },
      { term: "Memoization vs Tabulation", meaning: "Top-down recursion + cache vs bottom-up iterative table fill." },
    ],
    internalExecution:
      "Each cell in `dp` computes in O(1) using two already-filled cells. Try the DP Table tab in the Visual Lab to watch values ripple across!",
    memoryDiagram: [
      { label: "dp[1]", value: "1", note: "1" },
      { label: "dp[2]", value: "2", note: "1+1, 2" },
      { label: "dp[3]", value: "3", note: "dp[2]+dp[1]" },
      { label: "dp[4]", value: "5", note: "dp[3]+dp[2]" },
      { label: "dp[5]", value: "8", note: "dp[4]+dp[3]" },
    ],
    dryRun: [
      { step: "i=3", state: "dp[2]+dp[1] = 2+1", output: "dp[3] = 3" },
      { step: "i=4", state: "dp[3]+dp[2] = 3+2", output: "dp[4] = 5" },
      { step: "i=5", state: "dp[4]+dp[3] = 5+3", output: "dp[5] = 8" },
    ],
    expectedOutput: "climb_stairs(5) -> 8",
    commonMistakes: [
      { mistake: "Jumping straight to clever 2D table without defining `dp[i]` in English", why: "Confusion over what each cell represents causes off-by-one bugs.", fix: "Write a 1-line comment: `# dp[i] = ...` first!" },
      { mistake: "Off-by-one table length", why: "Need indices `0..n` inclusive.", fix: "Allocate `[0] * (n + 1)`." },
    ],
    complexity: { time: "O(n)", space: "O(n) -> optimizable to O(1)!", note: "Huge upgrade over O(2^n) naive recursion." },
    realWorldApplications: ["Git diff & spellcheck (Edit Distance)", "Route & resource scheduling", "Inventory / Knapsack optimization"],
    advancedExample: {
      title: "O(1) Space Optimization",
      code: `def climb_stairs_fast(n):
    if n <= 2: return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
      explanation: "Because each step only needs the previous TWO cells, drop the array entirely!",
    },
    exercises: [
      ex("dp-b1", "beginner", "Climbing Stairs", "Return distinct ways to climb `n` stairs taking 1 or 2 steps.", "def climb(n):\n    pass\n", ["Base: 1->1, 2->2.", "Transition: `dp[i] = dp[i-1] + dp[i-2]`.", "Test n=5 -> 8."], "def climb(n):\n    if n <= 2: return n\n    a, b = 1, 2\n    for _ in range(3, n + 1): a, b = b, a + b\n    return b"),
      ex("dp-b2", "beginner", "Fibonacci Tabulation", "Build `dp` list returning the `n`-th Fibonacci number.", "def fib(n):\n    pass\n", ["Handle `n <= 1`.", "`dp[0]=0, dp[1]=1`.", "Fill up to `n`."], "def fib(n):\n    if n <= 1: return n\n    dp = [0] * (n + 1); dp[1] = 1\n    for i in range(2, n + 1): dp[i] = dp[i-1] + dp[i-2]\n    return dp[n]"),
      ex("dp-b3", "beginner", "Tribonacci Number", "Each term sums the previous 3 terms (`0, 1, 1, 2, 4, ...`).", "def trib(n):\n    pass\n", ["Base: 0->0, 1->1, 2->1.", "Track `a, b, c` rolling forward.", "Update `a, b, c = b, c, a+b+c`."], "def trib(n):\n    if n == 0: return 0\n    if n <= 2: return 1\n    a, b, c = 0, 1, 1\n    for _ in range(3, n + 1): a, b, c = b, c, a + b + c\n    return c"),
      ex("dp-i1", "intermediate", "House Robber", "Max money without robbing two adjacent houses.", "def rob(nums):\n    pass\n", ["At each house: skip (`prev1`) or rob (`prev2 + x`).", "`take = max(prev1, prev2 + x)`.", "Shift `prev2, prev1 = prev1, take`."], "def rob(nums):\n    prev2 = prev1 = 0\n    for x in nums:\n        prev2, prev1 = prev1, max(prev1, prev2 + x)\n    return prev1"),
      ex("dp-i2", "intermediate", "Coin Change (Min Coins)", "Fewest coins to reach `amount`, or -1 if impossible.", "def coin_change(coins, amount):\n    pass\n", ["Fill `dp = [float('inf')] * (amount + 1)` with `dp[0] = 0`.", "For `a in 1..amount`, try each coin `c <= a`.", "`dp[a] = min(dp[a], 1 + dp[a - c])`."], "def coin_change(coins, amount):\n    dp = [float('inf')] * (amount + 1); dp[0] = 0\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a: dp[a] = min(dp[a], 1 + dp[a - c])\n    return -1 if dp[amount] == float('inf') else dp[amount]"),
      ex("dp-i3", "intermediate", "Unique Grid Paths", "Count paths from top-left to bottom-right moving only right or down.", "def unique_paths(m, n):\n    pass\n", ["First row and col are all 1s.", "Each cell = top + left.", "Return bottom-right."], "def unique_paths(m, n):\n    dp = [1] * n\n    for _ in range(1, m):\n        for j in range(1, n): dp[j] += dp[j - 1]\n    return dp[-1]"),
      ex("dp-a1", "advanced", "0/1 Knapsack", "Maximize value with weight limit `W` using each item at most once.", "def knapsack(weights, values, W):\n    pass\n", ["Use 1D `dp = [0] * (W + 1)`.", "Iterate capacity `w` BACKWARDS from `W` down to `wt` so items aren't reused!", "`dp[w] = max(dp[w], val + dp[w - wt])`."], "def knapsack(weights, values, W):\n    dp = [0] * (W + 1)\n    for wt, val in zip(weights, values):\n        for w in range(W, wt - 1, -1):\n            dp[w] = max(dp[w], val + dp[w - wt])\n    return dp[W]"),
      ex("dp-a2", "advanced", "Longest Common Subsequence", "Length of LCS between strings `a` and `b`.", "def lcs(a, b):\n    pass\n", ["Create `(m+1) x (n+1)` table of 0s.", "If `a[i-1] == b[j-1]`, add 1 to diagonal.", "Else take `max(top, left)`."], "def lcs(a, b):\n    m, n = len(a), len(b)\n    dp = [[0]*(n+1) for _ in range(m+1)]\n    for i in range(1, m+1):\n        for j in range(1, n+1):\n            if a[i-1] == b[j-1]: dp[i][j] = 1 + dp[i-1][j-1]\n            else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])\n    return dp[m][n]"),
      ex("dp-r1", "real-world", "Minimum Edit Distance", "Min insert/delete/replace ops turning word `a` into `b` (spellcheck!).", "def edit_distance(a, b):\n    pass\n", ["Initialize row 0 as `0..n` and col 0 as `0..m`.", "Match -> diagonal; mismatch -> `1 + min(ins, del, rep)`.", "Return `dp[m][n]`."], "def edit_distance(a, b):\n    m, n = len(a), len(b)\n    dp = [[0]*(n+1) for _ in range(m+1)]\n    for i in range(m+1): dp[i][0] = i\n    for j in range(n+1): dp[0][j] = j\n    for i in range(1, m+1):\n        for j in range(1, n+1):\n            if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1]\n            else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])\n    return dp[m][n]"),
      ex("dp-l1", "logic", "Memo vs Tabulation Choice", "Explain when you prefer Top-Down Memoization vs Bottom-Up Tabulation.", "# Compare trade-offs\n", ["Memoization only visits reachable states and feels natural from recursion.", "Tabulation avoids Python recursion limit & lets you optimize space.", "Great engineers know both!"], "# Memoization: natural to write, visits only needed states, risks RecursionError on huge n.\n# Tabulation: iterative (no stack limit), easier to optimize memory from O(n) to O(1)."),
    ],
  },
};
