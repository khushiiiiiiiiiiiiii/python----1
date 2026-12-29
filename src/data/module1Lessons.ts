import type { ExerciseItem, LessonContent } from "../types/academy";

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

export const MODULE_1_EXTRA_LESSONS: Record<string, LessonContent> = {
  "py-m1-t4": {
    source: "built-in",
    crownTitle: "Studio Setup Tiara",
    conceptIntro:
      "Before writing real software, you set up a cozy, reliable workspace: installing Python 3.12+, choosing an editor like VS Code, and learning how to run a `.py` file from your terminal in one second.",
    whyItExists:
      "Writing Python in a plain notepad lacks syntax highlighting, error underlines, and quick execution. A clean IDE (Integrated Development Environment) acts like a smart assistant that catches typos before you even hit Run.",
    realWorldAnalogy:
      "Think of setting up your Barbie Dreamhouse studio desk: you need good lighting (dark/light theme), a pink pen holder (extensions), and a clean sketchbook (project folder) so every coding session feels effortless.",
    technicalExplanation:
      "Installing Python gives you the `python` (or `python3`) interpreter executable, the standard library, and `pip` (the package installer). An editor like VS Code connects to that interpreter to offer autocomplete, linting, debugging, and an integrated terminal.",
    syntaxSummary: "python3 --version\npython3 hello.py",
    basicCode: `import sys
print("Python version:", sys.version_info.major, sys.version_info.minor)
print("Executable path ready!")`,
    lineByLine: [
      { line: 1, code: "import sys", explanation: "Loads Python's built-in `sys` module containing runtime environment details." },
      { line: 2, code: 'print("Python version:", sys.version_info.major, sys.version_info.minor)', explanation: "Prints the major (e.g. 3) and minor (e.g. 12) Python version installed." },
      { line: 3, code: 'print("Executable path ready!")', explanation: "Confirms your script runs cleanly from top to bottom." },
    ],
    keywordsAndSymbols: [
      { term: "IDE", meaning: "Integrated Development Environment — code editor + terminal + debugger in one app." },
      { term: "Terminal / Shell", meaning: "Text interface where you run commands like `python3 app.py`." },
      { term: "PATH", meaning: "Operating system list telling the terminal where `python3` lives." },
    ],
    internalExecution:
      "When you type `python3 hello.py`, your shell searches PATH for the Python binary, launches CPython, passes the file path as an argument, compiles to bytecode, and runs it.",
    memoryDiagram: [
      { label: "VS Code", value: "edits .py", note: "Highlights syntax & errors" },
      { label: "Terminal", value: "python3 app.py", note: "Launches CPython binary" },
      { label: "sys.version", value: "3.12+", note: "Active runtime version" },
    ],
    dryRun: [
      { step: "Line 1", state: "sys loaded", output: "" },
      { step: "Line 2", state: "reads major & minor", output: "Python version: 3 12" },
      { step: "Line 3", state: "finishes", output: "Executable path ready!" },
    ],
    expectedOutput: "Python version: 3 12\nExecutable path ready!",
    commonMistakes: [
      { mistake: "Forgetting to check 'Add Python to PATH' on Windows", why: "The terminal won't recognize `python` as a command.", fix: "Enable PATH during installation or reinstall checking that box." },
      { mistake: "Forgetting to save before running", why: "Python runs the file on disk, not unsaved editor buffers.", fix: "Enable Auto Save in VS Code." },
      { mistake: "Running inside the wrong folder", why: "Python says `No such file or directory` if `app.py` isn't in the current working directory.", fix: "Use `ls` / `dir` to confirm your file is listed." },
    ],
    complexity: { time: "O(1)", space: "O(1)", note: "Checking runtime info runs in constant time." },
    realWorldApplications: ["Setting up team dev containers", "Picking the right Python interpreter inside VS Code virtual environments", "Checking Python version compatibility in CI/CD pipelines"],
    advancedExample: {
      title: "Inspect exact interpreter executable",
      code: `import sys
print("Running from:", sys.executable)
print("Platform:", sys.platform)`,
      explanation: "Knowing `sys.executable` saves hours when debugging why an installed package isn't found.",
    },
    exercises: [
      ex("m1t4-b1", "beginner", "Print Python Check", "Print `'Studio ready for Python!'`.", "# Your code\n", ["Use `print(...)`.", "Keep matching quotes.", "Run mentally."], 'print("Studio ready for Python!")'),
      ex("m1t4-b2", "beginner", "Read Major Version", "Import `sys` and print `sys.version_info.major`.", "import sys\n", ["Access `.major`.", "Pass it to `print()`.", "Expected: `3`."], "import sys\nprint(sys.version_info.major)"),
      ex("m1t4-b3", "beginner", "File Extension Rule", "Store the standard Python file extension in `ext`.", 'ext = ""\n', ["Python scripts end with dot + two letters.", "It is `.py`.", "Print `ext`."], 'ext = ".py"\nprint(ext)'),
      ex("m1t4-i1", "intermediate", "Show OS Platform", "Import `platform` and print `platform.system()`.", "import platform\n", ["Call `platform.system()`.", "Don't forget parentheses `()`.", "Print result."], "import platform\nprint(platform.system())"),
      ex("m1t4-i2", "intermediate", "Minimum Version Check", "Check if `sys.version_info >= (3, 10)` and print `'Modern Python!'` or `'Upgrade Python'`.", "import sys\n", ["Tuples compare element by element.", "Use `if ... else:`.", "Indent properly."], 'import sys\nif sys.version_info >= (3, 10):\n    print("Modern Python!")\nelse:\n    print("Upgrade Python")'),
      ex("m1t4-i3", "intermediate", "Print Current Folder", "Use `os.getcwd()` to print your current working directory.", "import os\n", ["`os.getcwd()` returns a string path.", "Pass it into `print()`.", "No arguments needed."], "import os\nprint(os.getcwd())"),
      ex("m1t4-a1", "advanced", "Format Environment Summary", "Build an f-string showing Python version and OS in one clean line.", "import sys, platform\n", ["Grab `major` and `minor`.", "Grab `platform.system()`.", "Combine with `f\"...\"`."], 'import sys, platform\nprint(f"Python {sys.version_info.major}.{sys.version_info.minor} on {platform.system()}")'),
      ex("m1t4-a2", "advanced", "List Folder Files", "Use `os.listdir('.')` and print how many items exist in the current directory.", "import os\n", ["Store `items = os.listdir('.')`.", "Use `len(items)`.", "Print the count."], "import os\nitems = os.listdir('.')\nprint(len(items))"),
      ex("m1t4-r1", "real-world", "VS Code Checklist", "Write 3 comment lines describing the 3 settings you should enable for clean Python coding.", "# Your checklist\n", ["Auto Save prevents running stale files.", "Python extension adds autocomplete.", "Format on save keeps PEP 8 clean."], "# 1. Enable Auto Save so disk always matches editor.\n# 2. Install the official Python & Pylance extension.\n# 3. Enable 4-space tabs and format on save."),
      ex("m1t4-l1", "logic", "Wrong Folder Mystery", "Explain in comments why `python3 app.py` fails with 'can't open file' even though `app.py` exists on your Desktop.", "# Explain\n", ["Terminal only looks in the current working directory.", "If terminal is in Downloads, it won't see Desktop files.", "Use `cd` or full path."], "# The terminal searches only the current working directory by default.\n# Navigating into the folder containing app.py (or passing its full path) fixes it."),
    ],
  },

  "py-m1-t5": {
    source: "built-in",
    crownTitle: "Hello World Diadem",
    conceptIntro:
      "Writing and executing your very first program is a rite of passage for every software engineer. A single line — `print(\"Hello, World!\")` — verifies your entire pipeline from human thought to glowing pixels on screen.",
    whyItExists:
      "Before building complex apps, professionals always run the tiniest possible working check (a smoke test) to prove the environment, syntax, and output channel all work smoothly.",
    realWorldAnalogy:
      "Just like tapping a stage microphone and saying 'Testing, 1-2!' before a concert, Hello World tests your coding stage before the big show.",
    technicalExplanation:
      "`print` is a built-in function accepting any number of values, converting each to readable text (`str()`), joining them with `sep` (default `' '`), and ending with `end` (default `'\\n'` newline).",
    syntaxSummary: 'print("Hello, World!")\nprint("A", "B", sep=" -> ", end="!")',
    basicCode: `print("Hello, World!")
print("Day 1", "Python", sep=" · ")
print("Ready to shine", end="!\n")`,
    lineByLine: [
      { line: 1, code: 'print("Hello, World!")', explanation: "Outputs the classic greeting followed by a newline." },
      { line: 2, code: 'print("Day 1", "Python", sep=" · ")', explanation: "Uses custom separator `sep` between arguments instead of a plain space." },
      { line: 3, code: 'print("Ready to shine", end="!\\n")', explanation: "Replaces default ending newline with `!` followed by a newline." },
    ],
    keywordsAndSymbols: [
      { term: "sep", meaning: "Keyword parameter controlling what sits between multiple printed values." },
      { term: "end", meaning: "Keyword parameter controlling what prints at the very end (default newline `\\n`)." },
      { term: "\\n", meaning: "Escape sequence representing a line break." },
    ],
    internalExecution:
      "Python sends characters to `sys.stdout` (standard output stream). Your terminal or console listens to that stream and draws the text.",
    memoryDiagram: [
      { label: "stdout line 1", value: "Hello, World!", note: "flushed with \\n" },
      { label: "stdout line 2", value: "Day 1 · Python", note: "custom sep" },
    ],
    dryRun: [
      { step: "Line 1", state: "writes greeting", output: "Hello, World!" },
      { step: "Line 2", state: "joins with sep", output: "Day 1 · Python" },
      { step: "Line 3", state: "uses end", output: "Ready to shine!" },
    ],
    expectedOutput: "Hello, World!\nDay 1 · Python\nReady to shine!",
    commonMistakes: [
      { mistake: "Capitalizing `Print()`", why: "Python is case-sensitive — `Print` does not exist.", fix: "Always use lowercase `print()`." },
      { mistake: "Mismatched quotes `print(\"Hi')`", why: "Opening double quote must close with a double quote.", fix: "Use matching pairs." },
      { mistake: "Forgetting parentheses (Python 2 style)", why: "In Python 3, `print` is a function requiring `()`.", fix: "Always wrap arguments in `(...)`." },
    ],
    complexity: { time: "O(k) chars printed", space: "O(1)", note: "Proportional to text length." },
    realWorldApplications: ["Quick debugging traces", "CLI dashboards and progress output", "Formatting structured reports"],
    advancedExample: {
      title: "Print a multi-line banner with triple quotes",
      code: `print("""
  PinkPy Academy
  Zero -> Pro Python
""")`,
      explanation: "Triple quotes preserve line breaks cleanly inside a single string literal.",
    },
    exercises: [
      ex("m1t5-b1", "beginner", "Hello PinkPy", "Print `'Hello, PinkPy!'`.", "# Code\n", ["Use lowercase `print`.", "Wrap text in quotes.", "Check spelling."], 'print("Hello, PinkPy!")'),
      ex("m1t5-b2", "beginner", "Three Separate Lines", "Print your name, favorite color, and goal on 3 separate lines.", "# Code\n", ["Call `print()` 3 times.", "Or use `\\n` inside one string.", "Keep it clean."], 'print("Khushi")\nprint("Pink")\nprint("Master Python & DSA")'),
      ex("m1t5-b3", "beginner", "Custom Separator", "Print `'Python'`, `'DSA'`, `'Crowns'` separated by `' -> '`.", "# Code\n", ["Pass all 3 strings to `print()`.", "Add `sep=' -> '`.", "Check spacing."], 'print("Python", "DSA", "Crowns", sep=" -> ")'),
      ex("m1t5-i1", "intermediate", "Single Line Two Prints", "Use two `print()` calls that appear on the SAME line using `end=' '`.", "# Code\n", ["Set `end=' '` on the first print.", "Second print runs on the same line.", "Check output."], 'print("Hello", end=" ")\nprint("Coder!")'),
      ex("m1t5-i2", "intermediate", "Fix Case Bug", "Fix `Print('Ready')` so it executes.", "Print('Ready')\n", ["Python is case-sensitive.", "Change `P` to `p`.", "Done!"], "print('Ready')"),
      ex("m1t5-i3", "intermediate", "Escape Quotes", "Print the exact text: `She said \"Code is magic!\"`.", "# Escape inner quotes\n", ["Use single outer quotes or `\\\"`.", "Check both quotes appear.", "Test mentally."], 'print(\'She said "Code is magic!"\')'),
      ex("m1t5-a1", "advanced", "Pretty Box Banner", "Print a 3-line ASCII box containing `PINKPY`.", "# Box banner\n", ["Top and bottom: `+--------+`.", "Middle: `| PINKPY |`.", "Align widths."], 'print("+--------+")\nprint("| PINKPY |")\nprint("+--------+")'),
      ex("m1t5-a2", "advanced", "Join With Star", "Print numbers 1, 2, 3, 4 separated by ` * ` using `sep`.", "# Use sep\n", ["Pass integers `1, 2, 3, 4`.", "Add `sep=' * '`.", "Python converts ints to text automatically."], 'print(1, 2, 3, 4, sep=" * ")'),
      ex("m1t5-r1", "real-world", "Receipt Formatter", "Print a mini café receipt with item name, price, and total aligned nicely.", "# Mini receipt\n", ["Use 3-4 `print()` lines.", "Include a divider line `'--------'`.", "Show total clearly."], 'print("Rose Latte   $5")\nprint("Macaron      $3")\nprint("----------------")\nprint("Total        $8")'),
      ex("m1t5-l1", "logic", "Why Smoke Tests Matter", "Write 2 comment lines explaining why senior engineers start with a tiny 'Hello World' check.", "# Comment\n", ["Isolates setup issues from logic bugs.", "Saves debugging hours later.", "Proves end-to-end flow."], "# A tiny smoke test verifies the environment works before adding complex logic.\n# If anything fails later, you know the bug is in your new code, not the setup."),
    ],
  },

  "py-m1-t6": {
    source: "built-in",
    crownTitle: "Indentation Duchess Crown",
    conceptIntro:
      "Syntax is Python's grammar. Unlike languages full of curly braces `{}` and semicolons `;`, Python uses clean **indentation** (4 spaces) to show which lines belong inside an `if`, `for`, `def`, or `class` block.",
    whyItExists:
      "In other languages, developers can format code sloppily and mislead human readers while braces do something different. Python forces visual layout and logical structure to match 100%.",
    realWorldAnalogy:
      "Think of a bullet outline in a pretty pink study notebook: main heading on the left margin, sub-points indented neatly underneath. Your eyes grasp the hierarchy instantly!",
    technicalExplanation:
      "The tokenizer tracks an indent stack (`INDENT` and `DEDENT` tokens). Lines at the same indentation depth belong to the same block. Single-line `#` comments are ignored completely during execution and explain *why* something exists.",
    syntaxSummary: "if score >= 90:\n    print('Royal A+')  # 4 spaces inside block",
    basicCode: `score = 92
if score >= 90:
    # This indented line belongs to the if-block
    print("Gold crown unlocked!")
print("Always runs (back at margin)")`,
    lineByLine: [
      { line: 1, code: "score = 92", explanation: "Margin-level variable assignment." },
      { line: 2, code: "if score >= 90:", explanation: "Colon `:` announces a new indented block starts next." },
      { line: 3, code: "    # This indented line belongs to the if-block", explanation: "Comment explaining intent — ignored by the PVM." },
      { line: 4, code: '    print("Gold crown unlocked!")', explanation: "Runs ONLY because `score >= 90` is True." },
      { line: 5, code: 'print("Always runs (back at margin)")', explanation: "Back at 0 spaces, so it runs regardless of the `if` result." },
    ],
    keywordsAndSymbols: [
      { term: "INDENT / DEDENT", meaning: "Internal tokens Python emits when leading spaces increase or decrease." },
      { term: "# comment", meaning: "Human note ignored by Python. Explain WHY, not obvious WHAT." },
      { term: "PEP 8", meaning: "Official style guide recommending 4 spaces per indent level (no mixing tabs & spaces)." },
    ],
    internalExecution:
      "During lexing, Python compares each line's leading whitespace with the indent stack. Any mismatch raises `IndentationError` before the program runs.",
    memoryDiagram: [
      { label: "Indent 0", value: "top-level", note: "lines 1, 2, 5" },
      { label: "Indent 4", value: "if-block", note: "line 4" },
    ],
    dryRun: [
      { step: "Line 1", state: "score=92", output: "" },
      { step: "Line 2", state: "92 >= 90 -> True", output: "" },
      { step: "Line 4", state: "inside block", output: "Gold crown unlocked!" },
      { step: "Line 5", state: "outer margin", output: "Always runs (back at margin)" },
    ],
    expectedOutput: "Gold crown unlocked!\nAlways runs (back at margin)",
    commonMistakes: [
      { mistake: "Mixing tabs and spaces", why: "Looks identical visually but raises `TabError`.", fix: "Configure your editor to insert 4 spaces per Tab." },
      { mistake: "Forgetting the colon `:`", why: "`if x > 0` without `:` is a SyntaxError.", fix: "Always end block headers with `:`." },
      { mistake: "Over-commenting obvious code", why: "`x = x + 1 # add 1 to x` adds noise.", fix: "Comment intent, edge cases, and non-obvious trade-offs." },
    ],
    complexity: { time: "O(1)", space: "O(1)", note: "Indentation affects parsing only, not runtime speed." },
    realWorldApplications: ["Readable pull requests", "Nested conditionals and loops", "Clean multi-function architecture"],
    advancedExample: {
      title: "Docstrings vs inline comments",
      code: `def greet(name: str) -> str:
    """Return a warm welcome message for a learner."""
    return f"Welcome, {name}!"`,
      explanation: "Docstrings (`\"\"\"...\"\"\"`) become live documentation accessible via `help(greet)`.",
    },
    exercises: [
      ex("m1t6-b1", "beginner", "Fix Missing Indent", "Fix indentation so `'Yes!'` prints inside the `if`.", "if True:\nprint('Yes!')\n", ["Add 4 spaces before `print`.", "Check colon exists.", "Done!"], "if True:\n    print('Yes!')"),
      ex("m1t6-b2", "beginner", "Fix Missing Colon", "Fix the header syntax error.", "if 5 > 2\n    print('Five wins')\n", ["Look at the end of line 1.", "Add `:`.", "Verify indentation."], "if 5 > 2:\n    print('Five wins')"),
      ex("m1t6-b3", "beginner", "Write a Why Comment", "Add a concise comment explaining why `TAX_RATE = 0.18` is stored in a constant.", "TAX_RATE = 0.18\n", ["Explain WHY instead of repeating 'sets TAX_RATE'.", "Mention avoiding magic numbers.", "Start with `#`."], "# Centralized so tax updates happen in one place across invoices.\nTAX_RATE = 0.18"),
      ex("m1t6-i1", "intermediate", "Predict Output Scope", "Which line runs when `x = 1`? Fix indentation if `'Always'` should print regardless.", "x = 1\nif x > 5:\n    print('Big')\n    print('Always')\n", ["Unindent `'Always'` back to column 0.", "Then only `'Big'` depends on the `if`.", "Print result."], "x = 1\nif x > 5:\n    print('Big')\nprint('Always')"),
      ex("m1t6-i2", "intermediate", "Nested Indent Block", "Write an outer `if x > 0:` and an inner `if x % 2 == 0:` indented 8 spaces.", "x = 8\n", ["Outer block = 4 spaces.", "Inner block = 8 spaces.", "Print `'Positive even'`."], "x = 8\nif x > 0:\n    if x % 2 == 0:\n        print('Positive even')"),
      ex("m1t6-i3", "intermediate", "Write a Function Docstring", "Add a 1-line docstring inside `def add(a, b): return a + b`.", "def add(a, b):\n    return a + b\n", ["Put triple quotes right beneath `def`.", "Indented 4 spaces.", "Describe what it returns."], 'def add(a, b):\n    """Return the sum of two numbers."""\n    return a + b'),
      ex("m1t6-a1", "advanced", "Debug Mixed Indents", "Rewrite this broken 2-and-4-space snippet cleanly using 4 spaces everywhere.", "for i in range(2):\n  x = i * 2\n    print(x)\n", ["All lines in the same block must align identically.", "Use 4 spaces for both lines inside the loop.", "Check output: 0, 2."], "for i in range(2):\n    x = i * 2\n    print(x)"),
      ex("m1t6-a2", "advanced", "Multi-Line Expression", "Wrap a long addition cleanly across 3 lines using parentheses `(...)` (no backslash needed!).", "total = 10 + 20 + 30 + 40\n", ["Parentheses let Python continue expressions across lines implicitly.", "PEP 8 prefers `(...)` over `\\`.", "Print `total`."], "total = (\n    10 + 20\n    + 30 + 40\n)\nprint(total)"),
      ex("m1t6-r1", "real-world", "Refactor Noisy Comments", "Replace redundant comments with clean self-documenting names and one meaningful comment.", "x = 10 # set x to 10\ny = x * 60 # multiply x by 60\n", ["Rename `x` -> `minutes` and `y` -> `seconds`.", "Drop obvious comments.", "Code now explains itself!"], "minutes = 10\nseconds = minutes * 60\nprint(seconds)"),
      ex("m1t6-l1", "logic", "Why Python Bans Braces", "Write a 2-line explanation of how indentation prevents a mismatch between code layout and logic.", "# Explain\n", ["In brace languages, sloppy indents can fool readers.", "In Python, layout IS the block structure.", "Reader and interpreter agree."], "# Indentation guarantees visual structure always matches real execution blocks.\n# This prevents bugs where code looks inside an if-statement but actually runs outside it."),
    ],
  },

  "py-m1-t8": {
    source: "built-in",
    crownTitle: "Datatype Doll Crown",
    conceptIntro:
      "Data types tell Python what kind of value an object represents — whole numbers (`int`), decimals (`float`), text (`str`), truth values (`bool`), or intentional emptiness (`None`).",
    whyItExists:
      "Operations depend on type! Adding two numbers `2 + 3` produces `5`, whereas adding two strings `'2' + '3'` joins them into `'23'`. Knowing types prevents sneaky bugs.",
    realWorldAnalogy:
      "Think of labeled beauty drawers: lipsticks (`str`), perfume mL (`float`), crown counts (`int`), 'In stock?' toggle (`bool`), and empty reserved slot (`None`).",
    technicalExplanation:
      "In Python, types live on *objects*, not variable names. You can inspect any object's type at runtime using `type(value)` or safely check inheritance with `isinstance(value, int)`.",
    syntaxSummary: "int (42) · float (3.14) · str ('hi') · bool (True) · None",
    basicCode: `age = 20          # int
gpa = 9.4         # float
name = "Aria"     # str
enrolled = True   # bool
note = None       # NoneType
print(type(age), type(gpa), type(name), type(enrolled), type(note))`,
    lineByLine: [
      { line: 1, code: "age = 20", explanation: "Whole number -> `int` (arbitrary precision in Python!)." },
      { line: 2, code: "gpa = 9.4", explanation: "Decimal floating-point number -> `float`." },
      { line: 3, code: 'name = "Aria"', explanation: "Unicode text sequence -> `str`." },
      { line: 4, code: "enrolled = True", explanation: "Boolean truth value (`True` or `False`, capitalized)." },
      { line: 5, code: "note = None", explanation: "Special singleton representing 'no value yet'." },
      { line: 6, code: "print(type(...))", explanation: "Prints each object's exact runtime class." },
    ],
    keywordsAndSymbols: [
      { term: "type(x)", meaning: "Returns the exact class/type of `x`." },
      { term: "isinstance(x, T)", meaning: "Preferred check whether `x` is an instance of type `T`." },
      { term: "None", meaning: "Represents absence of value (check with `x is None`)." },
    ],
    internalExecution:
      "Every Python value is a heap-allocated `PyObject` carrying a type pointer and reference count alongside its payload.",
    memoryDiagram: [
      { label: "age", value: "20 (int)", note: "exact whole number" },
      { label: "gpa", value: "9.4 (float)", note: "IEEE 754 decimal approx" },
      { label: "enrolled", value: "True (bool)", note: "subclass of int" },
    ],
    dryRun: [
      { step: "1-5", state: "5 typed objects created", output: "" },
      { step: "6", state: "calls type()", output: "<class 'int'> <class 'float'> ..." },
    ],
    expectedOutput: "<class 'int'> <class 'float'> <class 'str'> <class 'bool'> <class 'NoneType'>",
    commonMistakes: [
      { mistake: "Writing `true` instead of `True`", why: "Booleans are capitalized in Python.", fix: "Use `True` and `False`." },
      { mistake: "Expecting `0.1 + 0.2 == 0.3`", why: "Binary floats have tiny rounding error (`0.30000000000000004`).", fix: "Use `math.isclose()` or `decimal.Decimal` for money." },
      { mistake: "Adding `str + int` directly", why: "`'Age: ' + 20` raises TypeError.", fix: "Use an f-string `f'Age: {20}'`." },
    ],
    complexity: { time: "O(1)", space: "O(1)", note: "Checking `type()` is instant." },
    realWorldApplications: ["Validating API JSON payloads", "Preventing float rounding bugs in finance", "Database schema mapping"],
    advancedExample: {
      title: "Check floats safely with math.isclose",
      code: `import math
print(0.1 + 0.2 == 0.3)              # False!
print(math.isclose(0.1 + 0.2, 0.3))  # True!`,
      explanation: "Always compare floating-point results with a tiny tolerance.",
    },
    exercises: [
      ex("m1t8-b1", "beginner", "Create All 5 Types", "Create variables for `int`, `float`, `str`, `bool`, and `None` and print their types.", "# Your code\n", ["Use `type(x)`.", "Remember `True`/`False`/`None` are capitalized.", "Print all 5."], 'a, b, c, d, e = 7, 2.5, "hi", True, None\nprint(type(a), type(b), type(c), type(d), type(e))'),
      ex("m1t8-b2", "beginner", "String vs Int Plus", "Print `2 + 3` and `'2' + '3'` and observe the difference.", "# Compare\n", ["First line adds numbers -> 5.", "Second joins text -> '23'.", "Print both."], 'print(2 + 3)\nprint("2" + "3")'),
      ex("m1t8-b3", "beginner", "Check isinstance", "Verify `isinstance(42, int)` returns `True`.", "# Code\n", ["Call `isinstance(42, int)`.", "Wrap in `print()`.", "Returns True."], "print(isinstance(42, int))"),
      ex("m1t8-i1", "intermediate", "Fix TypeError", "Fix `msg = 'Crowns: ' + 5` using an f-string.", "msg = 'Crowns: ' + 5\nprint(msg)\n", ["Add `f` before the quote.", "Put `{5}` inside.", "Print `msg`."], 'msg = f"Crowns: {5}"\nprint(msg)'),
      ex("m1t8-i2", "intermediate", "Float Precision Check", "Test `math.isclose(0.1 + 0.2, 0.3)` and print both raw equality and `isclose`.", "import math\n", ["Compare `==` first.", "Then compare `math.isclose(...)`.", "Notice why finance avoids raw floats."], "import math\nprint(0.1 + 0.2 == 0.3)\nprint(math.isclose(0.1 + 0.2, 0.3))"),
      ex("m1t8-i3", "intermediate", "Truthiness Test", "Print `bool(0)`, `bool(1)`, `bool('')`, `bool('pink')`, `bool([])`.", "# Predict then print\n", ["Empty/zero values are falsy.", "Non-empty/non-zero are truthy.", "Call `bool()` on each."], "print(bool(0), bool(1), bool(''), bool('pink'), bool([]))"),
      ex("m1t8-a1", "advanced", "Bool Is Int Subclass", "Check `isinstance(True, int)` and print `True + True`!", "# Fun Python fact\n", ["`bool` inherits from `int` (`True == 1, False == 0`).", "So `True + True` is `2`!", "Handy for counting conditions like `sum(x > 0 for x in nums)`."], "print(isinstance(True, int), True + True)"),
      ex("m1t8-a2", "advanced", "Count Positives Cleanly", "Count how many items in `nums = [-2, 5, 0, 9, -1, 4]` are positive using `sum(x > 0 for x in nums)`.", "nums = [-2, 5, 0, 9, -1, 4]\n", ["`x > 0` produces True/False.", "Because True == 1, `sum()` counts them!", "Expected: 3."], "nums = [-2, 5, 0, 9, -1, 4]\nprint(sum(x > 0 for x in nums))"),
      ex("m1t8-r1", "real-world", "Validate User Age", "Write `is_valid_age(x)` checking `isinstance(x, int) and not isinstance(x, bool) and 0 <= x <= 120`.", "# Guard against bool!\n", ["Remember `bool` counts as `int` unless excluded!", "Check range 0..120.", "Test with `20`, `True`, `-5`."], "def is_valid_age(x):\n    return isinstance(x, int) and not isinstance(x, bool) and 0 <= x <= 120"),
      ex("m1t8-l1", "logic", "Why None Exists", "Explain in comments why `None` is better than using `0` or `''` for a missing quiz score.", "# Explain\n", ["0 means the student scored zero!", "`None` clearly distinguishes 'not taken yet' from 'scored 0'.", "Prevents skewing averages."], "# 0 is a real score (student failed); None means 'no score recorded yet'.\n# Separating missing data from zero prevents wrong averages and subtle bugs."),
    ],
  },

  "py-m1-t9": {
    source: "built-in",
    crownTitle: "Casting Pearl Tiara",
    conceptIntro: "Type conversion (casting) transforms a value from one type into another — like turning user text `'42'` into the real integer `42` so you can do math with it.",
    whyItExists: "`input()`, CSV files, and web forms ALWAYS arrive as strings. Without explicit casting, you could never add prices or compare ages reliably.",
    realWorldAnalogy: "Exchanging currency at the airport: both notes hold value, yet you convert pink boutique tokens into local coins before paying at the kiosk.",
    technicalExplanation: "Implicit conversion happens automatically (`3 + 2.5 -> 5.5` float). Explicit conversion uses constructors: `int()`, `float()`, `str()`, `bool()`, `list()`, `set()`.",
    syntaxSummary: "int('42') -> 42 · float('3.5') -> 3.5 · str(10) -> '10'",
    basicCode: `raw_age = "21"
age = int(raw_age)
next_year = age + 1
print(f"Next year you turn {next_year}")`,
    lineByLine: [
      { line: 1, code: 'raw_age = "21"', explanation: "String simulating text typed by a user." },
      { line: 2, code: "age = int(raw_age)", explanation: "Explicitly casts `'21'` to integer `21`." },
      { line: 3, code: "next_year = age + 1", explanation: "Now math works smoothly -> `22`." },
      { line: 4, code: 'print(f"Next year you turn {next_year}")', explanation: "Outputs formatted message." },
    ],
    keywordsAndSymbols: [
      { term: "Implicit Cast", meaning: "Python widens types safely (e.g., `int + float -> float`)." },
      { term: "Explicit Cast", meaning: "Calling `int()`, `float()`, `str()`, `list()` manually." },
      { term: "ValueError", meaning: "Raised when content can't convert (like `int('abc')`)." },
    ],
    internalExecution: "Casting constructs a brand-new object of the target type; the original string object remains unchanged (immutable).",
    memoryDiagram: [
      { label: "raw_age", value: '"21" (str)', note: "unchanged!" },
      { label: "age", value: "21 (int)", note: "newly constructed" },
    ],
    dryRun: [
      { step: "1", state: "raw_age='21'", output: "" },
      { step: "2", state: "age=21", output: "" },
      { step: "3-4", state: "next_year=22", output: "Next year you turn 22" },
    ],
    expectedOutput: "Next year you turn 22",
    commonMistakes: [
      { mistake: "`int('3.14')` directly", why: "Raises `ValueError` because of the decimal dot.", fix: "Do `int(float('3.14'))`." },
      { mistake: "Assuming `bool('False')` is False", why: "ANY non-empty string is truthy!", fix: "Compare `s.lower() == 'true'`." },
    ],
    complexity: { time: "O(k) digits/chars", space: "O(k)", note: "Proportional to string length." },
    realWorldApplications: ["Parsing CLI & form inputs", "Cleaning CSV columns before math", "Converting JSON lists to sets for fast lookups"],
    advancedExample: {
      title: "Safe parser helper",
      code: `def parse_int(text, default=0):
    try:
        return int(text.strip())
    except ValueError:
        return default`,
      explanation: "Prevents crashing apps when users type spaces or typos.",
    },
    exercises: [
      ex("m1t9-b1", "beginner", "String to Int", "Convert `'15'` and `'27'` to ints and print their sum.", "a, b = '15', '27'\n", ["Wrap with `int()`.", "Add them.", "Expected: 42."], "a, b = '15', '27'\nprint(int(a) + int(b))"),
      ex("m1t9-b2", "beginner", "Float to Int", "Convert `9.9` to `int` and print it (notice truncation, not rounding!).", "x = 9.9\n", ["Call `int(x)`.", "Result is 9.", "Use `round(x)` if you want rounding."], "x = 9.9\nprint(int(x))"),
      ex("m1t9-b3", "beginner", "Deduplicate via Set", "Cast `[1, 2, 2, 3, 3]` to a `set` and back to `list`.", "nums = [1, 2, 2, 3, 3]\n", ["Use `list(set(nums))`.", "Print result.", "Order isn't guaranteed for sets."], "nums = [1, 2, 2, 3, 3]\nprint(list(set(nums)))"),
      ex("m1t9-i1", "intermediate", "Fix Decimal String Cast", "Convert `'49.95'` safely to integer `49`.", "price = '49.95'\n", ["Cast to `float` first.", "Then cast to `int`.", "Print result."], "price = '49.95'\nprint(int(float(price)))"),
      ex("m1t9-i2", "intermediate", "String Bool Trap", "Parse `'false'` into real boolean `False`.", "raw = 'false'\n", ["Don't use `bool(raw)` — that's True!", "Use `raw.strip().lower() == 'true'`.", "Print it."], "raw = 'false'\nprint(raw.strip().lower() == 'true')"),
      ex("m1t9-i3", "intermediate", "Sum String Digits", "Given `s = '1234'`, sum all its digits using `int(d)`.", "s = '1234'\n", ["Loop characters of `s`.", "Cast each char with `int(ch)`.", "Expected: 10."], "s = '1234'\nprint(sum(int(ch) for ch in s))"),
      ex("m1t9-a1", "advanced", "Safe Int Parser", "Write `to_int(s, fallback=None)` returning `fallback` on invalid text.", "# Handle ValueError\n", ["Wrap `int(s)` in `try/except ValueError:`.", "Return `fallback` in `except`.", "Test `'42'` and `'oops'`."], "def to_int(s, fallback=None):\n    try:\n        return int(s)\n    except ValueError:\n        return fallback"),
      ex("m1t9-a2", "advanced", "Hex to Decimal", "Convert hex string `'ff'` to decimal `255` using `int('ff', 16)`.", "# Base 16\n", ["`int()` accepts a second `base` argument!", "Pass `16`.", "Expected: 255."], "print(int('ff', 16))"),
      ex("m1t9-r1", "real-world", "CSV Row Cleaner", "Convert `['10', '20.5', ' 30 ']` into floats and print their average.", "row = ['10', '20.5', ' 30 ']\n", ["Strip spaces and cast with `float()`.", "Divide `sum()` by `len()`.", "Print average."], "row = ['10', '20.5', ' 30 ']\nvals = [float(x.strip()) for x in row]\nprint(sum(vals) / len(vals))"),
      ex("m1t9-l1", "logic", "Why Implicit Str+Int Fails", "Explain why Python refuses `'5' + 3` while JavaScript allows it.", "# Comment\n", ["Is `'5' + 3` supposed to be `8` or `'53'`?", "Python prefers explicit over ambiguous guesses.", "Prevents silent data bugs."], "# '5' + 3 is ambiguous: 8 or '53'? Python follows 'explicit is better than implicit' so it raises TypeError rather than guessing wrong."),
    ],
  },

  "py-m1-t10": {
    source: "built-in",
    crownTitle: "Dialogue Ribbon Crown",
    conceptIntro: "Input and Output (I/O) turn static scripts into interactive experiences. `input()` reads what a human types; `f-strings` format your output with beauty and precision.",
    whyItExists: "Software is built for people. Collecting inputs cleanly and presenting crystal-clear formatted outputs turns calculations into usable tools.",
    realWorldAnalogy: "Ordering at a pink patisserie: the barista asks 'What drink?' (`input()`), makes it, and calls out '1 Rose Latte for Maya — $5.50!' (f-string `print()`).",
    technicalExplanation: "`input(prompt)` pauses execution until Enter is pressed and **always returns a `str`**. Modern f-strings (`f\"{val:.2f}\"`) embed variables and format specifiers directly with best-in-class speed and readability.",
    syntaxSummary: 'name = input("Name: ")\nprint(f"Hi {name}, score = {pct:.1f}%")',
    basicCode: `name = "Maya"
score = 0.875
print(f"{name} scored {score:.1%} on Module 1!")`,
    lineByLine: [
      { line: 1, code: 'name = "Maya"', explanation: "Sample user input name." },
      { line: 2, code: "score = 0.875", explanation: "Decimal fraction representing 87.5%." },
      { line: 3, code: 'print(f"{name} scored {score:.1%} on Module 1!")', explanation: "`:.1%` automatically multiplies by 100 and formats to 1 decimal place with `%`." },
    ],
    keywordsAndSymbols: [
      { term: "input()", meaning: "Reads a line from keyboard, always returning `str`." },
      { term: "f\"...{expr}...\"", meaning: "Formatted string literal evaluating expressions right inside `{}`." },
      { term: ":.2f", meaning: "Format spec displaying 2 digits after the decimal point." },
    ],
    internalExecution: "Python reads bytes from `sys.stdin` until newline, strips the trailing newline, and returns a Unicode `str` object.",
    memoryDiagram: [
      { label: "stdin", value: "keyboard -> str", note: "always text!" },
      { label: "f-string", value: "formatted str", note: "fast bytecode interpolation" },
    ],
    dryRun: [{ step: "Line 3", state: "score formatted as 87.5%", output: "Maya scored 87.5% on Module 1!" }],
    expectedOutput: "Maya scored 87.5% on Module 1!",
    commonMistakes: [
      { mistake: "Doing `n = input('Age: '); n + 1`", why: "`input()` returns a string, causing TypeError.", fix: "Wrap with `int(input('Age: '))`." },
      { mistake: "Forgetting the leading `f` before quotes", why: "Prints literal `{name}` instead of its value.", fix: "Always put `f\"...\"`." },
    ],
    complexity: { time: "O(k) chars", space: "O(k)", note: "Fastest formatting method in Python." },
    realWorldApplications: ["CLI tools & interactive quizzes", "Invoice & email formatting", "Readable debug logs (`f'{x=}'`)"],
    advancedExample: {
      title: "Self-documenting debug f-string",
      code: `price = 19.5
qty = 3
print(f"{price=}, {qty=}, total={price*qty:.2f}")`,
      explanation: "Adding `=` prints both the variable name AND its value automatically!",
    },
    exercises: [
      ex("m1t10-b1", "beginner", "Format Money", "Format `amount = 49.5` as `'$49.50'` using an f-string.", "amount = 49.5\n", ["Use `:.2f` inside `{}`.", "Prefix with `$`.", "Print it."], 'amount = 49.5\nprint(f"${amount:.2f}")'),
      ex("m1t10-b2", "beginner", "Greeting F-String", "Given `name = 'Lina'`, print `'Welcome back, Lina!'` using an f-string.", "name = 'Lina'\n", ["Start with `f\"`.", "Insert `{name}`.", "Done!"], 'name = "Lina"\nprint(f"Welcome back, {name}!")'),
      ex("m1t10-b3", "beginner", "Thousands Separator", "Print `1250000` formatted with commas as `'1,250,000'`.", "n = 1250000\n", ["Use `{n:,}`.", "Super clean for dashboards!", "Print it."], 'n = 1250000\nprint(f"{n:,}")'),
      ex("m1t10-i1", "intermediate", "Debug Equal Sign", "Print `f'{a=}, {b=}'` for `a=7, b=9`.", "a, b = 7, 9\n", ["Put `=` right after variable name inside `{}`.", "Prints `a=7, b=9`.", "Handy debugging trick!"], 'a, b = 7, 9\nprint(f"{a=}, {b=}")'),
      ex("m1t10-i2", "intermediate", "Clean Whitespace", "Given `raw = '  aria  '`, strip whitespace and title-case it inside an f-string.", "raw = '  aria  '\n", ["Chain `.strip().title()`.", "Place inside `{}`.", "Expected: `'Aria'`."], 'raw = "  aria  "\nprint(f"Hello, {raw.strip().title()}!")'),
      ex("m1t10-i3", "intermediate", "Percentage Display", "Format `done = 14, total = 16` as `'87.5%'`.", "done, total = 14, 16\n", ["Compute `done / total`.", "Format with `:.1%`.", "Print result."], 'done, total = 14, 16\nprint(f"{done / total:.1%}")'),
      ex("m1t10-a1", "advanced", "Aligned Table Row", "Print `'Matcha'` left-aligned in 12 chars and `'$4.50'` right-aligned in 8 chars.", "item, price = 'Matcha', '$4.50'\n", ["Use `{item:<12}` and `{price:>8}`.", "Creates crisp terminal tables.", "Print line."], 'item, price = "Matcha", "$4.50"\nprint(f"{item:<12}{price:>8}")'),
      ex("m1t10-a2", "advanced", "Zero-Padded Code", "Format `id_num = 7` as `'ID-0007'`.", "id_num = 7\n", ["Use `{id_num:04d}`.", "Pads with leading zeros to width 4.", "Print result."], 'id_num = 7\nprint(f"ID-{id_num:04d}")'),
      ex("m1t10-r1", "real-world", "Split Multi-Value Input", "Given `line = '10 20 30'`, parse into a list of 3 ints and print their sum.", "line = '10 20 30'\n", ["Call `line.split()`.", "Convert each with `map(int, ...)` or comprehension.", "Print `sum(...)`."], "line = '10 20 30'\nprint(sum(int(x) for x in line.split()))"),
      ex("m1t10-l1", "logic", "Why input() Returns str", "Explain why `input()` returns text even when a user types `42`.", "# Explain\n", ["Keyboard sends characters, not typed objects.", "User might type `'hello'` or `'42'`.", "Explicit casting avoids hidden crashes."], "# input() cannot know if you wanted text ('007' zip code) or math (7), so it safely returns str and lets you cast explicitly."),
    ],
  },

  "py-m1-t11": {
    source: "built-in",
    crownTitle: "Operator Opal Tiara",
    conceptIntro: "Operators are the verbs of Python — symbols that calculate (`+ - * / // % **`), compare (`== != < >`), combine logic (`and or not`), and check membership (`in`).",
    whyItExists: "Data alone is static. Operators express relationships, rules, math formulas, and yes/no checks that drive every decision in your program.",
    realWorldAnalogy: "Think of buttons on a sparkly calculator (`+`, `*`, `=`) paired with yes/no bouncers (`and`, `or`, `not`) guarding a VIP club door.",
    technicalExplanation: "Logical `and` and `or` use **short-circuit evaluation**: Python stops evaluating as soon as the outcome is guaranteed (e.g., `x != 0 and 10 / x > 2` never divides by zero!).",
    syntaxSummary: "+ - * / // % **  |  == != < <= > >=  |  and or not  |  in",
    basicCode: `age = 20
has_ticket = True
can_enter = age >= 18 and has_ticket
print("Enter:", can_enter, "| Rem:", 17 % 5, "| Pow:", 2 ** 4)`,
    lineByLine: [
      { line: 1, code: "age = 20", explanation: "Numeric variable." },
      { line: 2, code: "has_ticket = True", explanation: "Boolean variable." },
      { line: 3, code: "can_enter = age >= 18 and has_ticket", explanation: "True only when BOTH conditions are True." },
      { line: 4, code: 'print("Enter:", can_enter, "| Rem:", 17 % 5, "| Pow:", 2 ** 4)', explanation: "Shows boolean, modulo remainder (2), and exponent (16)." },
    ],
    keywordsAndSymbols: [
      { term: "// vs /", meaning: "`/` always returns float; `//` floors to integer division." },
      { term: "%", meaning: "Modulo — remainder after division (awesome for even/odd & circular queues!)." },
      { term: "Short-circuit", meaning: "`and`/`or` stop early once the outcome is known." },
    ],
    internalExecution: "Chained comparisons like `0 < x < 10` evaluate `x` once and short-circuit efficiently.",
    memoryDiagram: [
      { label: "17 // 5", value: "3", note: "whole quotient" },
      { label: "17 % 5", value: "2", note: "leftover remainder" },
    ],
    dryRun: [{ step: "3", state: "True and True", output: "Enter: True | Rem: 2 | Pow: 16" }],
    expectedOutput: "Enter: True | Rem: 2 | Pow: 16",
    commonMistakes: [
      { mistake: "Using `=` instead of `==` in conditions", why: "`=` assigns; `==` compares.", fix: "Use `==` inside `if`/`while`." },
      { mistake: "Using `^` for exponentiation", why: "`^` is bitwise XOR in Python!", fix: "Use `**` for powers." },
    ],
    complexity: { time: "O(1)", space: "O(1)", note: "Basic arithmetic and comparisons are constant time." },
    realWorldApplications: ["Access control rules", "Circular ring buffer wrapping (`idx = (idx + 1) % n`)", "Even/odd & divisibility checks"],
    advancedExample: {
      title: "Chained comparison elegance",
      code: `score = 88
if 80 <= score < 90:
    print("Grade A-")`,
      explanation: "Unique to Python — reads just like textbook math.",
    },
    exercises: [
      ex("m1t11-b1", "beginner", "Power & Modulo", "Print `3 ** 4` and `29 % 6`.", "# Code\n", ["`**` is power.", "`%` is remainder.", "Expected: 81 and 5."], "print(3 ** 4, 29 % 6)"),
      ex("m1t11-b2", "beginner", "Range Check", "Check if `x = 15` is between 10 and 20 using chained comparison.", "x = 15\n", ["Write `10 <= x <= 20`.", "Print result.", "Expected: True."], "x = 15\nprint(10 <= x <= 20)"),
      ex("m1t11-b3", "beginner", "Membership Check", "Check if `'py'` is inside `'pinkpy'` using `in`.", "# Use in\n", ["`'py' in 'pinkpy'`.", "Case-sensitive!", "Print result."], "print('py' in 'pinkpy')"),
      ex("m1t11-i1", "intermediate", "Short-Circuit Guard", "Safely check `x != 0 and (10 / x) > 2` with `x = 0`.", "x = 0\n", ["Put `x != 0` FIRST.", "Python skips division when `x == 0`.", "Prints False with no error!"], "x = 0\nprint(x != 0 and (10 / x) > 2)"),
      ex("m1t11-i2", "intermediate", "Leap Year Formula", "Check if `year = 2024` is a leap year (`div by 4 and not 100, or div by 400`).", "year = 2024\n", ["Combine with `and`, `or`, `%`.", "Use parentheses for clarity.", "2024 -> True."], "year = 2024\nprint((year % 4 == 0 and year % 100 != 0) or year % 400 == 0)"),
      ex("m1t11-i3", "intermediate", "Wrap Index", "Wrap `idx = 7` around a circular list of length `5` using `%`.", "idx, n = 7, 5\n", ["`idx % n` wraps into `0..4`.", "Expected: 2.", "Print result."], "idx, n = 7, 5\nprint(idx % n)"),
      ex("m1t11-a1", "advanced", "Default Fallback with `or`", "Given `nickname = ''`, set `display = nickname or 'Guest'`.", "nickname = ''\n", ["`or` returns the first truthy operand!", "Empty string is falsy.", "Prints `'Guest'`."], "nickname = ''\ndisplay = nickname or 'Guest'\nprint(display)"),
      ex("m1t11-a2", "advanced", "Spot XOR vs Power", "Print `2 ** 3` vs `2 ^ 3` and note why they differ.", "# Compare\n", ["`**` is exponentiation (8).", "`^` is bitwise XOR (010 ^ 011 = 001 = 1).", "Never confuse them!"], "print(2 ** 3, 2 ^ 3)  # 8 vs 1"),
      ex("m1t11-r1", "real-world", "Eligibility Rule", "Write a boolean checking `is_member or (cart_total >= 500 and not is_blocked)`.", "is_member, cart_total, is_blocked = False, 650, False\n", ["Translate English straight into Python boolean logic.", "Check operator precedence.", "Expected: True."], "is_member, cart_total, is_blocked = False, 650, False\nprint(is_member or (cart_total >= 500 and not is_blocked))"),
      ex("m1t11-l1", "logic", "Precedence Check", "Explain what `True or False and False` evaluates to and why.", "# Explain\n", ["`and` binds tighter than `or`!", "Evaluates `True or (False and False)` -> `True`.", "Always add parentheses when ambiguous."], "# `and` has higher precedence than `or`, so it evaluates True or (False and False) == True."),
    ],
  },

  "py-m1-t12": {
    source: "built-in",
    crownTitle: "Expression Satin Crown",
    conceptIntro: "An expression is any piece of code that evaluates to a single value (like `2 + 3 * 4`). Understanding operator precedence ensures Python computes formulas in the exact order you expect.",
    whyItExists: "Tiny precedence mistakes produce silent wrong math — the hardest kind of bug because the code doesn't crash!",
    realWorldAnalogy: "Like PEMDAS/BODMAS from school: handle parentheses first, then exponents, then multiply/divide, then add/subtract.",
    technicalExplanation: "Statement vs Expression: expressions produce values (`x + 1`, `len(a)`). Statements perform actions (`if`, `for`, `import`). Parentheses override precedence cleanly and make complex formulas readable for teammates.",
    syntaxSummary: "(a + b) * c  # parentheses always win!",
    basicCode: `a = 2 + 3 * 4
b = (2 + 3) * 4
print("No parens:", a, "| With parens:", b)`,
    lineByLine: [
      { line: 1, code: "a = 2 + 3 * 4", explanation: "`*` runs before `+` -> `2 + 12 = 14`." },
      { line: 2, code: "b = (2 + 3) * 4", explanation: "Parentheses run first -> `5 * 4 = 20`." },
      { line: 3, code: 'print("No parens:", a, "| With parens:", b)', explanation: "Shows the huge difference." },
    ],
    keywordsAndSymbols: [
      { term: "Expression", meaning: "Produces a value (can sit on the right of `=`)." },
      { term: "Precedence", meaning: "Order in which operators evaluate: `()` -> `**` -> `* / // %` -> `+ -` -> comparisons -> `not` -> `and` -> `or`." },
      { term: "Associativity", meaning: "`**` is right-to-left (`2**3**2 == 2**9 == 512`)." },
    ],
    internalExecution: "Python's AST automatically nests higher-precedence operations deeper in the tree so they evaluate first.",
    memoryDiagram: [
      { label: "a", value: "14", note: "2 + (3 * 4)" },
      { label: "b", value: "20", note: "(2 + 3) * 4" },
    ],
    dryRun: [{ step: "3", state: "a=14, b=20", output: "No parens: 14 | With parens: 20" }],
    expectedOutput: "No parens: 14 | With parens: 20",
    commonMistakes: [
      { mistake: "Writing `a + b / 2` for average", why: "Divides only `b` by 2!", fix: "Use `(a + b) / 2`." },
      { mistake: "Assuming `-2 ** 2 == 4`", why: "`**` binds tighter than unary `-` -> `-(2**2) = -4`!", fix: "Write `(-2) ** 2`." },
    ],
    complexity: { time: "O(1)", space: "O(1)", note: "Evaluating expressions takes constant steps." },
    realWorldApplications: ["Physics, finance, and compound interest formulas", "Average/percentage calculations", "Clean conditional expressions"],
    advancedExample: {
      title: "Ternary conditional expression",
      code: `score = 84
label = "Pass" if score >= 60 else "Revise"
print(label)`,
      explanation: "Compact single-value expression replacing verbose 4-line `if/else` assignments.",
    },
    exercises: [
      ex("m1t12-b1", "beginner", "Fix Average Formula", "Fix `avg = 10 + 20 / 2` so it computes 15.0.", "avg = 10 + 20 / 2\nprint(avg)\n", ["Add parentheses around `10 + 20`.", "Divide result by 2.", "Expected: 15.0."], "avg = (10 + 20) / 2\nprint(avg)"),
      ex("m1t12-b2", "beginner", "Predict 2 + 3 * 4", "Assign your prediction as `ans` and verify `ans == 2 + 3 * 4`.", "ans = 0\n", ["Multiplication beats addition.", "3 * 4 = 12, then + 2.", "Answer is 14."], "ans = 14\nprint(ans == 2 + 3 * 4)"),
      ex("m1t12-b3", "beginner", "Ternary Label", "Use a conditional expression to set `mood = 'Happy' if done else 'Studying'`.", "done = True\n", ["Syntax: `A if cond else B`.", "One clean line.", "Print `mood`."], "done = True\nmood = 'Happy' if done else 'Studying'\nprint(mood)"),
      ex("m1t12-i1", "intermediate", "Unary Minus Power Trap", "Print `-2 ** 2` and `(-2) ** 2`.", "# Compare\n", ["First gives -4.", "Second gives 4.", "Always parenthesize negative bases!"], "print(-2 ** 2, (-2) ** 2)"),
      ex("m1t12-i2", "intermediate", "Right-Associative Power", "Print `2 ** 3 ** 2` and `(2 ** 3) ** 2`.", "# Compare\n", ["`**` evaluates right-to-left: `2 ** 9 = 512`.", "Parenthesized gives `8 ** 2 = 64`.", "Print both."], "print(2 ** 3 ** 2, (2 ** 3) ** 2)"),
      ex("m1t12-i3", "intermediate", "Celsius to Fahrenheit", "Convert `c = 25` using `f = c * 9 / 5 + 32`.", "c = 25\n", ["`25 * 9 = 225`, `/ 5 = 45`, `+ 32 = 77`.", "Expected: 77.0.", "Print `f`."], "c = 25\nprint(c * 9 / 5 + 32)"),
      ex("m1t12-a1", "advanced", "Compound Interest Expression", "Compute `P * (1 + r) ** t` for `P=1000, r=0.1, t=2`.", "P, r, t = 1000, 0.1, 2\n", ["Keep parentheses around `1 + r`.", "Power applies to `(1 + r)` before multiplying `P`.", "Expected: 1210.0."], "P, r, t = 1000, 0.1, 2\nprint(round(P * (1 + r) ** t, 2))"),
      ex("m1t12-a2", "advanced", "Walrus Operator Peek", "Use `if (n := len('pinkpy')) > 4:` to compute and check in one expression.", "# Python 3.8+ walrus :=\n", ["`:=` assigns inside an expression.", "Keep parentheses around `n := ...`.", "Print `n`."], "if (n := len('pinkpy')) > 4:\n    print('Length is', n)"),
      ex("m1t12-r1", "real-world", "Split Bill With Tip", "Compute per-person share for `bill=2400, tip_pct=10, people=4` clearly with intermediate variables.", "bill, tip_pct, people = 2400, 10, 4\n", ["Compute `total = bill * (1 + tip_pct / 100)`.", "Divide by `people`.", "Expected: 660.0."], "bill, tip_pct, people = 2400, 10, 4\ntotal = bill * (1 + tip_pct / 100)\nprint(round(total / people, 2))"),
      ex("m1t12-l1", "logic", "Readability vs Cleverness", "Explain in comments why adding clear parentheses helps even when you memorized precedence.", "# Explain\n", ["Teammates shouldn't mentally parse subtle rules.", "Explicit grouping prevents future edit bugs.", "Zero runtime cost."], "# Explicit parentheses communicate intent immediately, prevent bugs during edits, and carry zero runtime performance cost."),
    ],
  },

  "py-m1-t13": {
    source: "built-in",
    crownTitle: "Decision Diamond Crown",
    conceptIntro: "Conditional statements (`if`, `elif`, `else`) let your program make smart decisions and take different paths based on data.",
    whyItExists: "Without branching, a program is just a straight railroad track doing the same thing every time. Conditionals add intelligence: validating passwords, picking discounts, grading quizzes.",
    realWorldAnalogy: "Like choosing your outfit: IF it's raining, grab an umbrella; ELIF it's sunny, wear pink sunglasses; ELSE wear a cozy cardigan.",
    technicalExplanation: "Python checks conditions top-to-bottom and executes **only the first** True branch, skipping all remaining `elif`/`else` blocks. Modern Python 3.10+ also offers `match/case` structural pattern matching.",
    syntaxSummary: "if cond1:\n    ...\nelif cond2:\n    ...\nelse:\n    ...",
    basicCode: `score = 86
if score >= 90:
    grade = "Royal S+"
elif score >= 80:
    grade = "Diamond A"
else:
    grade = "Keep Practicing"
print(grade)`,
    lineByLine: [
      { line: 2, code: "if score >= 90:", explanation: "First branch -> False for 86." },
      { line: 4, code: "elif score >= 80:", explanation: "Second branch -> True for 86! Runs and skips `else`." },
      { line: 8, code: "print(grade)", explanation: "Prints `'Diamond A'`." },
    ],
    keywordsAndSymbols: [
      { term: "elif", meaning: "Short for 'else if' — checked only if all earlier branches were False." },
      { term: "else", meaning: "Catch-all branch running when every prior condition was False." },
      { term: "Guard Clause", meaning: "Returning early on invalid input to keep code flat and readable." },
    ],
    internalExecution: "Branching jumps straight past untaken bytecode blocks using conditional jump instructions (`POP_JUMP_IF_FALSE`).",
    memoryDiagram: [
      { label: "score", value: "86", note: "enters elif branch" },
      { label: "grade", value: '"Diamond A"', note: "skips else" },
    ],
    dryRun: [
      { step: "if", state: "86 >= 90 False", output: "skip" },
      { step: "elif", state: "86 >= 80 True", output: "grade='Diamond A'" },
      { step: "print", state: "done", output: "Diamond A" },
    ],
    expectedOutput: "Diamond A",
    commonMistakes: [
      { mistake: "Using separate `if`s instead of `elif`", why: "Multiple blocks can fire unexpectedly and overwrite `grade`.", fix: "Use `elif` for mutually exclusive tiers." },
      { mistake: "Ordering broad check before narrow check", why: "`if score >= 50` before `if score >= 90` steals all A students!", fix: "Check strictest condition first." },
    ],
    complexity: { time: "O(1)", space: "O(1)", note: "Only one matching branch executes." },
    realWorldApplications: ["Auth & permission checks", "Pricing tiers & coupon rules", "Interview edge-case guards"],
    advancedExample: {
      title: "Guard clauses flatten nested ifs",
      code: `def divide(a, b):
    if b == 0:
        return None
    return a / b`,
      explanation: "Handling edge cases immediately keeps the happy path crystal clear.",
    },
    exercises: [
      ex("m1t13-b1", "beginner", "Even or Odd", "Print `'Even'` if `n % 2 == 0` else `'Odd'` for `n = 7`.", "n = 7\n", ["Use `% 2 == 0`.", "Include `else:`.", "Expected: Odd."], 'n = 7\nprint("Even" if n % 2 == 0 else "Odd")'),
      ex("m1t13-b2", "beginner", "Positive / Negative / Zero", "Classify `n = -3` into `'Positive'`, `'Negative'`, or `'Zero'`.", "n = -3\n", ["Use `if`, `elif`, `else`.", "Check `n > 0`, `n < 0`, else zero.", "Expected: Negative."], 'n = -3\nif n > 0: print("Positive")\nelif n < 0: print("Negative")\nelse: print("Zero")'),
      ex("m1t13-b3", "beginner", "Max of Two", "Print the larger of `a = 14` and `b = 29`.", "a, b = 14, 29\n", ["Compare `if a > b:`.", "Or use `max(a, b)`.", "Expected: 29."], "a, b = 14, 29\nprint(a if a > b else b)"),
      ex("m1t13-i1", "intermediate", "Fix Branch Order", "Fix ordering so `score = 95` prints `'A'` instead of `'C'`.", "score = 95\nif score >= 50: print('C')\nelif score >= 90: print('A')\n", ["Check `>= 90` FIRST.", "Narrowest condition always goes on top.", "Test with 95 and 60."], "score = 95\nif score >= 90: print('A')\nelif score >= 50: print('C')"),
      ex("m1t13-i2", "intermediate", "FizzBuzz Single Value", "Print `'FizzBuzz'` if divisible by 3 and 5, `'Fizz'` if 3, `'Buzz'` if 5, else `n`.", "n = 15\n", ["Check `% 15 == 0` FIRST!", "Then `% 3`, then `% 5`.", "15 -> FizzBuzz."], 'n = 15\nif n % 15 == 0: print("FizzBuzz")\nelif n % 3 == 0: print("Fizz")\nelif n % 5 == 0: print("Buzz")\nelse: print(n)'),
      ex("m1t13-i3", "intermediate", "Ticket Price Tiers", "Age < 12 -> $5, 12..64 -> $12, 65+ -> $8.", "age = 20\n", ["Use `if`, `elif`, `else`.", "Order ascending.", "20 -> $12."], 'age = 20\nif age < 12: print("$5")\nelif age < 65: print("$12")\nelse: print("$8")'),
      ex("m1t13-a1", "advanced", "Triangle Type", "Given sides `a, b, c`, print Equilateral, Isosceles, or Scalene.", "a, b, c = 5, 5, 8\n", ["Check `a == b == c` first.", "Then `a == b or b == c or a == c`.", "Else Scalene."], 'a, b, c = 5, 5, 8\nif a == b == c: print("Equilateral")\nelif a == b or b == c or a == c: print("Isosceles")\nelse: print("Scalene")'),
      ex("m1t13-a2", "advanced", "Match / Case Status", "Use Python 3.10 `match status:` to label 200='OK', 404='Not Found', _='Other'.", "status = 404\n", ["`match status:` followed by `case 200:`.", "Use `case _:` as default.", "Prints `'Not Found'`."], 'status = 404\nmatch status:\n    case 200: print("OK")\n    case 404: print("Not Found")\n    case _: print("Other")'),
      ex("m1t13-r1", "real-world", "Shipping Fee Calculator", "Free shipping if `is_vip` or `order >= 1000`, else $49 (express adds $99).", "is_vip, order, express = False, 750, True\n", ["Calculate base fee first.", "Add 99 if express.", "Print final fee."], "is_vip, order, express = False, 750, True\nfee = 0 if (is_vip or order >= 1000) else 49\nif express:\n    fee += 99\nprint(fee)"),
      ex("m1t13-l1", "logic", "Guard Clause Benefit", "Explain why early `return` guard clauses beat deeply nested `if` pyramids.", "# Explain\n", ["Less indentation means lower cognitive load.", "Failure paths stay obvious right at the top.", "Easier to unit test."], "# Guard clauses handle invalid cases up front and return early, flattening indentation so the main logic reads straight top-to-bottom."),
    ],
  },

  "py-m1-t14": {
    source: "built-in",
    crownTitle: "Loop Loveliness Crown",
    conceptIntro: "Loops repeat work effortlessly: `for` walks through every item of a sequence or range; `while` keeps repeating as long as a condition remains True.",
    whyItExists: "Computers shine at repetition. Whether summing 10 million sales rows or retrying a network call, loops turn giant repetitive tasks into 3 clean lines.",
    realWorldAnalogy: "Like checking every pearl on a necklace (`for pearl in necklace`) versus dancing until the song stops (`while music_playing`).",
    technicalExplanation: "`for` leverages Python's iterator protocol. `range(start, stop, step)` generates numbers lazily (O(1) memory!). `break` exits immediately; `continue` skips to the next iteration.",
    syntaxSummary: "for i in range(5): ...  |  while cond: ...",
    basicCode: `total = 0
for i in range(1, 6):
    total += i
print("Sum 1..5:", total)`,
    lineByLine: [
      { line: 1, code: "total = 0", explanation: "Accumulator initialized before loop." },
      { line: 2, code: "for i in range(1, 6):", explanation: "Produces 1, 2, 3, 4, 5 (6 is excluded)." },
      { line: 3, code: "    total += i", explanation: "Adds current `i` into running total." },
      { line: 4, code: 'print("Sum 1..5:", total)', explanation: "Prints `15` after loop completes." },
    ],
    keywordsAndSymbols: [
      { term: "range(a, b)", meaning: "Lazy integer sequence from `a` up to `b - 1`." },
      { term: "break", meaning: "Exits the innermost loop immediately." },
      { term: "continue", meaning: "Skips the rest of the current turn and starts the next." },
    ],
    internalExecution: "`range()` computes values on demand rather than allocating a giant list in RAM.",
    memoryDiagram: [
      { label: "i", value: "1 -> 2 -> 3 -> 4 -> 5", note: "loop counter" },
      { label: "total", value: "1 -> 3 -> 6 -> 10 -> 15", note: "running sum" },
    ],
    dryRun: [
      { step: "i=1", state: "total=1", output: "" },
      { step: "i=3", state: "total=6", output: "" },
      { step: "i=5", state: "total=15", output: "Sum 1..5: 15" },
    ],
    expectedOutput: "Sum 1..5: 15",
    commonMistakes: [
      { mistake: "Infinite `while` loop", why: "Forgot to update the variable inside the condition.", fix: "Ensure every iteration moves closer to stopping." },
      { mistake: "Expecting `range(5)` to include 5", why: "Stop is always exclusive (`0,1,2,3,4`).", fix: "Use `range(1, n + 1)` to include `n`." },
    ],
    complexity: { time: "O(n)", space: "O(1)", note: "Lazy `range` uses constant memory." },
    realWorldApplications: ["Processing files, datasets, and queues", "Polling/retry loops", "Scanning arrays for DSA solutions"],
    advancedExample: {
      title: "for / else search pattern",
      code: `for x in [2, 4, 6]:
    if x == 5:
        print("Found!")
        break
else:
    print("Not found — no break occurred")`,
      explanation: "Python's loop `else` runs ONLY if the loop finished naturally without hitting `break`.",
    },
    exercises: [
      ex("m1t14-b1", "beginner", "Print 1 to 5", "Loop with `range()` and print 1, 2, 3, 4, 5.", "# Code\n", ["Use `range(1, 6)`.", "Stop is exclusive.", "Print `i`."], "for i in range(1, 6):\n    print(i)"),
      ex("m1t14-b2", "beginner", "Sum Even Numbers", "Sum all even numbers from 2 to 20 inclusive.", "# Code\n", ["Use `range(2, 21, 2)`.", "Pass straight to `sum()` or loop.", "Expected: 110."], "print(sum(range(2, 21, 2)))"),
      ex("m1t14-b3", "beginner", "While Countdown", "Use `while` to print 5 down to 1.", "n = 5\n", ["Loop `while n > 0:`.", "Print `n`, then `n -= 1`.", "Don't forget to decrement!"], "n = 5\nwhile n > 0:\n    print(n)\n    n -= 1"),
      ex("m1t14-i1", "intermediate", "Skip Multiples of 3", "Print 1..10 skipping multiples of 3 using `continue`.", "# Use continue\n", ["If `i % 3 == 0: continue`.", "Then `print(i)`.", "Check 3, 6, 9 skipped."], "for i in range(1, 11):\n    if i % 3 == 0: continue\n    print(i)"),
      ex("m1t14-i2", "intermediate", "First Number > 50", "Loop over `[12, 30, 58, 70]` and `break` on the first number > 50.", "nums = [12, 30, 58, 70]\n", ["Print `x` then `break`.", "Should print only 58.", "Use `if x > 50:`."], "for x in [12, 30, 58, 70]:\n    if x > 50:\n        print(x)\n        break"),
      ex("m1t14-i3", "intermediate", "Factorial Loop", "Compute `6!` using a `for` loop.", "ans = 1\n", ["Multiply `ans *= i` for `i in range(1, 7)`.", "Expected: 720.", "Space is O(1)!"], "ans = 1\nfor i in range(1, 7):\n    ans *= i\nprint(ans)"),
      ex("m1t14-a1", "advanced", "Prime Check", "Check if `n = 29` is prime by testing divisors up to `int(n ** 0.5)`.", "n = 29\n", ["No divisor past sqrt(n) can exist without a smaller pair.", "Use `for ... else:`!", "29 -> True."], "n = 29\nis_prime = n > 1\nfor d in range(2, int(n ** 0.5) + 1):\n    if n % d == 0:\n        is_prime = False\n        break\nprint(is_prime)"),
      ex("m1t14-a2", "advanced", "Reverse Digits Loop", "Reverse integer `1234` into `4321` using `% 10` and `// 10`.", "n = 1234\nrev = 0\n", ["`rev = rev * 10 + (n % 10)`.", "`n //= 10`.", "Stop when `n == 0`."], "n, rev = 1234, 0\nwhile n > 0:\n    rev = rev * 10 + n % 10\n    n //= 10\nprint(rev)"),
      ex("m1t14-r1", "real-world", "Retry Counter", "Simulate up to 3 login attempts breaking on the matching PIN `'1234'`.", "attempts = ['0000', '1234', '9999']\n", ["Loop with `enumerate(attempts, start=1)`.", "Break on `'1234'`.", "Print attempt number."], "for i, pin in enumerate(['0000', '1234', '9999'], 1):\n    if pin == '1234':\n        print(f'Unlocked on try {i}')\n        break"),
      ex("m1t14-l1", "logic", "for vs while Choice", "Explain when you choose `for` vs `while`.", "# Explain\n", ["Known collection/count -> `for`.", "Wait until dynamic condition changes -> `while`.", "Safer against infinite loops."], "# Use `for` when iterating over a known collection or range; use `while` when repeating until a condition changes unpredictably."),
    ],
  },

  "py-m1-t15": {
    source: "built-in",
    crownTitle: "Grid Glamour Tiara",
    conceptIntro: "A nested loop places one loop inside another. For EVERY single turn of the outer loop, the inner loop runs all the way from start to finish — unlocking grids, matrices, pairs, and tables.",
    whyItExists: "Real data is often 2D (spreadsheets, images, game boards, DP tables) or involves comparing pairs (`i, j`).",
    realWorldAnalogy: "Like sweeping a 3-story Barbie Dreamhouse: outer loop picks the floor (1, 2, 3); inner loop visits every room on that floor.",
    technicalExplanation: "Outer runs `R` times and inner runs `C` times -> total work `O(R × C)`. When both equal `n`, that's `O(n²)` — always notice nested loops during DSA complexity checks!",
    syntaxSummary: "for r in range(rows):\n    for c in range(cols):\n        ...",
    basicCode: `for r in range(1, 4):
    for c in range(1, 4):
        print(f"({r},{c})", end=" ")
    print()`,
    lineByLine: [
      { line: 1, code: "for r in range(1, 4):", explanation: "Outer loop selects row 1, then 2, then 3." },
      { line: 2, code: "    for c in range(1, 4):", explanation: "Inner loop prints columns 1, 2, 3 on the current row." },
      { line: 3, code: '        print(f"({r},{c})", end=" ")', explanation: "Keeps cells on the same line." },
      { line: 4, code: "    print()", explanation: "Starts a fresh line after finishing each row." },
    ],
    keywordsAndSymbols: [
      { term: "O(n²)", meaning: "Quadratic growth when both loops scale with input size `n`." },
      { term: "j = i + 1", meaning: "Starts inner loop after outer to inspect unique pairs without duplicates." },
    ],
    internalExecution: "The inner loop resets completely each time the outer loop advances by 1.",
    memoryDiagram: [
      { label: "r=1", value: "c=1,2,3", note: "row 1" },
      { label: "r=2", value: "c=1,2,3", note: "row 2" },
      { label: "r=3", value: "c=1,2,3", note: "row 3" },
    ],
    dryRun: [
      { step: "r=1", state: "c=1..3", output: "(1,1) (1,2) (1,3)" },
      { step: "r=2", state: "c=1..3", output: "(2,1) (2,2) (2,3)" },
      { step: "r=3", state: "c=1..3", output: "(3,1) (3,2) (3,3)" },
    ],
    expectedOutput: "(1,1) (1,2) (1,3) \n(2,1) (2,2) (2,3) \n(3,1) (3,2) (3,3) ",
    commonMistakes: [
      { mistake: "Reusing the same counter variable `i` in both loops", why: "Inner loop overwrites the outer counter logic.", fix: "Use distinct names like `r, c` or `i, j`." },
      { mistake: "Putting `print()` inside the inner loop by mistake", why: "Breaks the 2D grid into one vertical column.", fix: "Put `print()` aligned with the inner `for`." },
    ],
    complexity: { time: "O(R · C)", space: "O(1)", note: "Watch out for O(n²) on huge arrays!" },
    realWorldApplications: ["Processing pixels in images", "Checking pairs in brute-force DSA", "2D DP tables and chess boards"],
    advancedExample: {
      title: "Unique pairs only (avoid duplicate (b,a))",
      code: `items = ["A", "B", "C"]
for i in range(len(items)):
    for j in range(i + 1, len(items)):
        print(items[i], items[j])`,
      explanation: "Starting `j` at `i + 1` cuts pair checks in half!",
    },
    exercises: [
      ex("m1t15-b1", "beginner", "3x3 Star Grid", "Print a 3x3 square of `*` characters.", "# Code\n", ["Outer runs 3 times.", "Inner prints `'*'` with `end=' '`.", "Blank `print()` ends row."], "for _ in range(3):\n    for _ in range(3):\n        print('*', end=' ')\n    print()"),
      ex("m1t15-b2", "beginner", "Multiplication Row", "Print `1..3` multiplication table.", "# Code\n", ["`r * c` inside nested loops.", "Loop `range(1, 4)`.", "Newline per row."], "for r in range(1, 4):\n    for c in range(1, 4):\n        print(r * c, end=' ')\n    print()"),
      ex("m1t15-b3", "beginner", "All Pairs", "Print all unique pairs from `['a','b','c']`.", "items = ['a', 'b', 'c']\n", ["Inner starts at `i + 1`.", "Prints `(a,b)`, `(a,c)`, `(b,c)`.", "Clean!"], "items = ['a', 'b', 'c']\nfor i in range(len(items)):\n    for j in range(i + 1, len(items)):\n        print(items[i], items[j])"),
      ex("m1t15-i1", "intermediate", "Sum 2D Matrix", "Compute sum of `[[1,2,3],[4,5,6]]` with nested loops.", "grid = [[1, 2, 3], [4, 5, 6]]\n", ["Outer loops rows.", "Inner loops values.", "Expected: 21."], "grid = [[1, 2, 3], [4, 5, 6]]\ntotal = 0\nfor row in grid:\n    for val in row:\n        total += val\nprint(total)"),
      ex("m1t15-i2", "intermediate", "Diagonal Elements", "Print main diagonal items where `r == c`.", "m = [[1,2,3],[4,5,6],[7,8,9]]\n", ["Single loop `m[i][i]` is even cleaner!", "Expected: 1, 5, 9.", "Print each."], "m = [[1,2,3],[4,5,6],[7,8,9]]\nfor i in range(len(m)):\n    print(m[i][i])"),
      ex("m1t15-i3", "intermediate", "Count Total Cells", "Count how many pairs exist in a list of length `n = 5` using `i < j`.", "n = 5\n", ["Formula is `n*(n-1)//2 = 10`.", "Verify with nested loop.", "Print count."], "n, cnt = 5, 0\nfor i in range(n):\n    for j in range(i + 1, n):\n        cnt += 1\nprint(cnt)"),
      ex("m1t15-a1", "advanced", "Transpose Matrix", "Transpose `[[1,2,3],[4,5,6]]` into `[[1,4],[2,5],[3,6]]`.", "m = [[1, 2, 3], [4, 5, 6]]\n", ["Outer loops column index `c`.", "Inner builds `[m[r][c] for r in range(rows)]`.", "Print transposed."], "m = [[1, 2, 3], [4, 5, 6]]\nprint([[m[r][c] for r in range(len(m))] for c in range(len(m[0]))])"),
      ex("m1t15-a2", "advanced", "Break Outer Cleanly", "Find target `5` inside a 2D grid and exit both loops using a helper function `return`.", "grid = [[1,2],[5,6],[7,8]]\n", ["Returning inside a function breaks BOTH loops effortlessly!", "Return `(r, c)`.", "Return `None` if missing."], "def find(grid, target):\n    for r, row in enumerate(grid):\n        for c, val in enumerate(row):\n            if val == target: return (r, c)\n    return None\nprint(find([[1,2],[5,6],[7,8]], 5))"),
      ex("m1t15-r1", "real-world", "Seat Chart Generator", "Generate seat labels `1A, 1B, 1C, 2A, 2B, 2C`.", "rows, cols = [1, 2], ['A', 'B', 'C']\n", ["Loop rows outer, cols inner.", "Format `f'{r}{c}'`.", "Collect in a list."], "print([f'{r}{c}' for r in [1, 2] for c in ['A', 'B', 'C']])"),
      ex("m1t15-l1", "logic", "Why n=10,000 Hurts", "Estimate iterations for nested loops over `n = 10,000`.", "# Estimate\n", ["10,000 * 10,000 = 100,000,000.", "Slow in Python!", "Always look for hash map / two-pointer O(n) upgrades."], "# 10,000^2 = 100 million iterations—often causing timeouts. Prefer O(n) or O(n log n) patterns when n is large."),
    ],
  },

  "py-m1-t16": {
    source: "built-in",
    crownTitle: "Pattern Princess Crown",
    conceptIntro: "Pattern programming trains your brain to map **row number `r` -> spaces & symbols**. Once you nail pyramids and diamonds, index math for matrices, sliding windows, and DP tables becomes second nature!",
    whyItExists: "Every visual pattern is a miniature math puzzle connecting loop variables to exact output geometry — pure logical gym training for beginners.",
    realWorldAnalogy: "Like knitting a cute pink sweater row by row: row 1 gets 4 spaces + 1 stitch, row 2 gets 3 spaces + 3 stitches — the pattern emerges from simple rules.",
    technicalExplanation: "For a centered pyramid of height `n` at row `i` (0-indexed): leading spaces = `n - i - 1`, stars = `2 * i + 1`. Python's string multiplication (`' ' * k`) keeps solutions breathtakingly clean!",
    syntaxSummary: "for i in range(n):\n    print(' ' * (n - i - 1) + '*' * (2 * i + 1))",
    basicCode: `n = 4
for i in range(n):
    spaces = " " * (n - i - 1)
    stars = "*" * (2 * i + 1)
    print(spaces + stars)`,
    lineByLine: [
      { line: 1, code: "n = 4", explanation: "Pyramid height (4 rows)." },
      { line: 2, code: "for i in range(n):", explanation: "Row index `i` goes 0, 1, 2, 3." },
      { line: 3, code: '    spaces = " " * (n - i - 1)', explanation: "Leading spaces shrink: 3, 2, 1, 0." },
      { line: 4, code: '    stars = "*" * (2 * i + 1)', explanation: "Stars grow by odd numbers: 1, 3, 5, 7." },
      { line: 5, code: "    print(spaces + stars)", explanation: "Joins spaces and stars into a symmetrical row." },
    ],
    keywordsAndSymbols: [
      { term: "String * k", meaning: "Repeats a string `k` times concisely (`'*' * 5 == '*****'`)." },
      { term: "Row Formula", meaning: "Express spaces/symbols as a function of current row `i` and total height `n`." },
    ],
    internalExecution: "String repetition allocates one tight buffer per row rather than concatenating inside an inner character loop.",
    memoryDiagram: [
      { label: "i=0", value: "3 spaces + 1 star", note: "   *" },
      { label: "i=1", value: "2 spaces + 3 stars", note: "  ***" },
      { label: "i=2", value: "1 space + 5 stars", note: " *****" },
      { label: "i=3", value: "0 spaces + 7 stars", note: "*******" },
    ],
    dryRun: [
      { step: "Row 0", state: "spaces=3, stars=1", output: "   *" },
      { step: "Row 3", state: "spaces=0, stars=7", output: "*******" },
    ],
    expectedOutput: "   *\n  ***\n *****\n*******",
    commonMistakes: [
      { mistake: "Off-by-one trailing or leading space", why: "Mixing 0-indexed and 1-indexed formulas.", fix: "Write a tiny table for `i=0, 1, 2` before coding." },
      { mistake: "Hardcoding spaces instead of using `n`", why: "Breaks when height `n` changes.", fix: "Always express counts relative to `n` and `i`." },
    ],
    complexity: { time: "O(n²)", space: "O(n) per row", note: "Printing an n×n shape necessarily outputs ~n² characters." },
    realWorldApplications: ["Developing index intuition for 2D arrays & matrices", "Console UI layouts and ASCII charts", "Warm-up logic fluency"],
    advancedExample: {
      title: "Hollow square border",
      code: `n = 5
for r in range(n):
    if r in (0, n - 1):
        print("*" * n)
    else:
        print("*" + " " * (n - 2) + "*")`,
      explanation: "Separating boundary rows from interior rows makes geometric logic crisp.",
    },
    exercises: [
      ex("m1t16-b1", "beginner", "Right Triangle", "Print `*`, `**`, `***`, `****` for `n = 4`.", "n = 4\n", ["Use `'*' * i`.", "Loop `range(1, n + 1)`.", "Clean 2 lines!"], "for i in range(1, 5):\n    print('*' * i)"),
      ex("m1t16-b2", "beginner", "Inverted Triangle", "Print 4 stars down to 1 star.", "n = 4\n", ["Loop `range(n, 0, -1)`.", "Print `'*' * i`.", "Check 4, 3, 2, 1."], "for i in range(4, 0, -1):\n    print('*' * i)"),
      ex("m1t16-b3", "beginner", "Number Steps", "Print `1`, `12`, `123`, `1234`.", "n = 4\n", ["Inner prints `j` from `1..i` with `end=''`.", "Newline after row.", "Check output."], "for i in range(1, 5):\n    print(''.join(str(j) for j in range(1, i + 1)))"),
      ex("m1t16-i1", "intermediate", "Centered Pyramid", "Print a symmetrical star pyramid of height `n = 5`.", "n = 5\n", ["Spaces = `n - i - 1`.", "Stars = `2 * i + 1`.", "Test `i=0` -> 4 spaces, 1 star."], "n = 5\nfor i in range(n):\n    print(' ' * (n - i - 1) + '*' * (2 * i + 1))"),
      ex("m1t16-i2", "intermediate", "Right-Aligned Triangle", "Print right-aligned stars of height 4.", "n = 4\n", ["Spaces = `n - i`.", "Stars = `i`.", "Loop `1..n`."], "n = 4\nfor i in range(1, n + 1):\n    print(' ' * (n - i) + '*' * i)"),
      ex("m1t16-i3", "intermediate", "Hollow Square", "Print a hollow `5x5` star border.", "n = 5\n", ["Top/bottom rows are full stars.", "Middle rows: star + `(n-2)` spaces + star.", "Test visually."], "n = 5\nfor r in range(n):\n    print('*' * n if r in (0, n - 1) else '*' + ' ' * (n - 2) + '*')"),
      ex("m1t16-a1", "advanced", "Full Diamond", "Print a diamond with middle width 7 (`n = 4`).", "n = 4\n", ["Top half: `i = 0..n-1`.", "Bottom half: `i = n-2..0`.", "Reuse the exact same formula!"], "n = 4\nrows = list(range(n)) + list(range(n - 2, -1, -1))\nfor i in rows:\n    print(' ' * (n - i - 1) + '*' * (2 * i + 1))"),
      ex("m1t16-a2", "advanced", "Floyd's Triangle", "Print consecutive numbers: `1 / 2 3 / 4 5 6 / 7 8 9 10`.", "n = 4\nnum = 1\n", ["Keep a counter `num` outside both loops.", "Print `i` numbers on row `i`, incrementing `num`.", "Check last number is 10."], "n, num = 4, 1\nfor i in range(1, n + 1):\n    line = []\n    for _ in range(i):\n        line.append(str(num)); num += 1\n    print(' '.join(line))"),
      ex("m1t16-r1", "real-world", "Horizontal Bar Chart", "Given `data = [('M1', 8), ('M2', 5), ('M3', 10)]`, print labeled ASCII bar chart using `█`.", "data = [('M1', 8), ('M2', 5), ('M3', 10)]\n", ["Format label left-aligned.", "Repeat `'█' * val`.", "Add numeric value at end."], "for label, val in [('M1', 8), ('M2', 5), ('M3', 10)]:\n    print(f'{label}: {\"█\" * val} ({val})')"),
      ex("m1t16-l1", "logic", "Secret Formula Method", "Write a 3-step comment strategy for cracking ANY unseen interview pattern problem.", "# Strategy\n", ["1. Make a small table of `(row, spaces, symbols)`.", "2. Spot linear formulas relative to `n` and `row`.", "3. Test row 0 and last row first."], "# 1. Build a table of (row_index, spaces, symbols) for n=4.\n# 2. Derive formulas in terms of row and n.\n# 3. Verify boundaries (first and last rows) before coding."),
    ],
  },
};
