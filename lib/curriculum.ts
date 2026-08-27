// Streetzgeeks Learn Lab — Curriculum data model & seed content
// MVP Track: Computer Science Fundamentals (DSA)

export type Resource = {
  title: string;
  url: string;
  source: string;
};

export type Unit = {
  slug: string;
  title: string;
  summary: string;
  explainer: string[];
  resources: Resource[];
  practice: string;
  jobMarket: string;
};

export type Module = {
  slug: string;
  number: number;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  units: Unit[];
};

export type Course = {
  slug: string;
  title: string;
  discipline: string;
  tagline: string;
  description: string;
  standards: string[];
  modules: Module[];
};

const csFundamentals: Course = {
  slug: "cs-fundamentals",
  title: "Computer Science Fundamentals",
  discipline: "Computer Science",
  tagline: "From 'how does a computer even work?' to passing technical interviews.",
  description:
    "A complete Data Structures & Algorithms path sequenced from easiest to hardest, mapped to standard university curricula and grounded in how these concepts show up in real engineering jobs.",
  standards: [
    "ACM/IEEE CS2013 Curriculum Guidelines (AL/DS knowledge areas)",
    "MIT 6.006 Introduction to Algorithms (OpenCourseWare)",
    "Harvard CS50 (free)",
    "Teach Yourself CS syllabus",
  ],
  modules: [
    {
      slug: "how-computers-think",
      number: 1,
      title: "How Computers Think",
      level: "Beginner",
      description:
        "Binary numbers, memory as a grid of boxes, and what actually happens when your code runs.",
      units: [
        {
          slug: "binary-and-data-representation",
          title: "Binary & How Computers Represent Data",
          summary: "Why everything is 0s and 1s, and how those become numbers, text, and images.",
          explainer: [
            "Computers are built from billions of tiny switches that can only be ON or OFF. Everything — this sentence, a song, your bank balance — is encoded as patterns of OFF (0) and ON (1).",
            "Counting in binary works exactly like decimal, except each place value doubles instead of going up by ten: 1, 2, 4, 8, 16... So binary 1011 means 8+0+2+1 = 11. Hexadecimal is just a shorthand where one digit covers four binary digits.",
            "Text becomes numbers through agreed tables like ASCII ('A' = 65). Images become grids of pixels, each pixel three numbers for red, green, blue. No magic — just consistent encodings everyone agreed on.",
            "Why care? Every encoding bug, every 'why is my integer negative?' overflow, and every bit-manipulation interview question starts here.",
          ],
          resources: [
            { title: "CS50 Lecture 0 — free Harvard intro", url: "https://cs50.harvard.edu/x/weeks/0/", source: "Harvard CS50" },
            { title: "Teach Yourself Computer Science reading list", url: "https://teachyourselfcs.com/", source: "TeachYourselfCS" },
          ],
          practice:
            "On paper: convert decimal 45 to binary and back; convert binary 11010110 to decimal. Then write a function toBin(n) that prints the binary representation of any positive integer WITHOUT built-in conversion functions.",
          jobMarket:
            "IP addresses and subnet masks (networking), color codes in frontend work, permission bits (chmod 755) in DevOps, and bitwise flags in real APIs all lean on this.",
        },
        {
          slug: "memory-and-variables",
          title: "Memory, Variables & Pointers (Intuition First)",
          summary: "Memory as numbered boxes; what a variable really is; why pointers exist.",
          explainer: [
            "RAM is a gigantic street of houses, each with a unique address. Every variable is a labeled house on that street; assignment copies contents from one house into another.",
            "A pointer is just an address written on paper. Instead of copying a whole warehouse of data, you carry its address. Python/JavaScript hide pointers, but references, object identity, and 'why did my function change the caller's list?' are pointer behavior underneath.",
            "Stack vs heap: the stack is fast short-term storage for function-local things (auto-cleaned); the heap is open space for big or long-lived objects you allocate deliberately.",
            "This intuition makes arrays, linked lists, recursion depth limits, and pass-by-value-vs-reference feel obvious instead of mystical.",
          ],
          resources: [
            { title: "Pointers in C — CS50 Week 4 notes", url: "https://cs50.harvard.edu/x/weeks/4/", source: "Harvard CS50" },
            { title: "Stack vs Heap explained", url: "https://stackoverflow.com/questions/79923/what-and-where-are-the-stack-and-heap", source: "Stack Overflow" },
          ],
          practice:
            "In Python run: a = [1,2,3]; b = a; b.append(4); print(a). Explain aloud why 'a' changed. Then repeat with integers (a = 5). Explain why results differ.",
          jobMarket:
            "Accidentally sharing object references and mutating shared state causes real production bugs daily; shallow vs deep copying is a classic first-weeks-on-the-job lesson.",
        },
        {
          slug: "what-is-an-algorithm",
          title: "What Is an Algorithm?",
          summary: "Precise step-by-step instructions — and how two correct solutions can differ wildly in cost.",
          explainer: [
            "An algorithm is a finite, unambiguous sequence of steps that solves a problem. A recipe is an algorithm; so is long division. The interesting question is never just 'does it work?' but 'at what cost?'",
            "Classic demo: finding a name in a phone book. Checking every page works. Opening the middle, discarding half, repeating — also works, but absurdly faster. Same problem, same input, radically different cost. That gap is what this entire course studies.",
            "Algorithms are language-independent. Merge sort is merge sort in Python, Rust, or pseudocode. That's why we focus on ideas first, syntax second.",
          ],
          resources: [
            { title: "Khan Academy: What is an algorithm?", url: "https://www.khanacademy.org/computing/computer-science/algorithms/intro-to-algorithms/v/what-are-algorithms", source: "Khan Academy" },
          ],
          practice:
            "Write precise step-by-step instructions for making a cup of tea, then re-read tomorrow and try to break them. Which edge case did you miss? Edge-case thinking IS algorithm design.",
          jobMarket:
            "'Describe how you'd approach X' questions test exactly this: translating vague reality into precise steps before writing code.",
        },
      ],
    },
    {
      slug: "complexity-analysis",
      number: 2,
      title: "Complexity Analysis (Big-O)",
      level: "Beginner",
      description:
        "How to measure an algorithm's cost abstractly — the single most-used concept in technical interviews.",
      units: [
        {
          slug: "big-o-intuition",
          title: "Big-O Intuition Without the Math Degree",
          summary: "Growth curves, the common complexity classes, and why constants don't matter at scale.",
          explainer: [
            "Big-O answers one question: as input grows, how does running time GROW? Not seconds (hardware-dependent) but the shape of growth.",
            "The classes you'll live with: O(1) constant (array index), O(log n) (binary search — doubling input adds ONE step), O(n) linear scan, O(n log n) good sorts, O(n²) nested loops, O(2^n) naive recursion (catastrophic).",
            "Constants drop away because Big-O describes growth shape, not exact time. A 5n O(n) solution beats an n² O(n²) solution once n grows — and modern datasets make n huge very often.",
            "Practical rule: one loop over n = O(n); loop inside loop = O(n²); halving each step = O(log n). This heuristic gets 90% of real analysis right.",
          ],
          resources: [
            { title: "Big-O notation visually explained", url: "https://www.youtube.com/watch?v=v4cd1O4zkGw", source: "YouTube — HackerRank" },
            { title: "Big-O Cheat Sheet with interactive graphs", url: "https://www.bigocheatsheet.com/", source: "bigocheatsheet.com" },
            { title: "MIT 6.006 Lecture 1: Asymptotic Complexity", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-1-course-overview-asymptotic-complexity/", source: "MIT OpenCourseWare" },
          ],
          practice:
            "State the complexity: (a) printing every item in a list; (b) comparing all pairs; (c) repeatedly halving until 1 item remains; (d) hash map lookup. Then analyze the loops of any recent code you wrote.",
          jobMarket:
            "'What's the time/space complexity?' is table stakes in interviews. In production, choosing O(n²) over O(n) on a million rows is seconds vs hours of runtime — it decides architectures.",
        },
        {
          slug: "analyzing-real-code",
          title: "Analyzing Real Code (Space Too!)",
          summary: "Reading unfamiliar code and estimating its cost — including memory, not just time.",
          explainer: [
            "Time complexity is half the story. Space complexity measures extra memory needed. Recursion vs iteration often trades stack space against speed.",
            "Hidden costs to watch: string concatenation in a loop creates new strings each iteration (intended O(n) becomes O(n²)); list slicing copies everything (extra space); recursion stacks up call frames (O(depth)).",
            "There's always a trade-off frontier: hash maps give O(1) lookups by spending O(n) memory. Articulating trade-offs explicitly — 'fast lookups for more memory' — is exactly what interviewers want to hear.",
          ],
          resources: [
            { title: "Algorithm Analysis chapter — free textbook", url: "https://runestone.academy/ns/books/published/pythonds/AlgorithmAnalysis/BigONotation.html", source: "Runestone Academy" },
            { title: "Time vs Space complexity trade-offs", url: "https://stackoverflow.com/questions/19113321/time-vs-space-complexity", source: "Stack Overflow" },
          ],
          practice:
            "Find any GitHub function >20 lines in a language you know. Estimate time AND space complexity and post your reasoning in the discussion below. Estimating unfamiliar code is the actual job skill.",
          jobMarket:
            "Code review at real companies regularly includes 'this will be O(n²) at our data size — refactor.' Being the person who spots this early builds reputation from week one.",
        },
      ],
    },
    {
      slug: "arrays-and-strings",
      number: 3,
      title: "Arrays & Strings",
      level: "Beginner",
      description:
        "The workhorse data structure — plus the two most reused interview patterns: two pointers and sliding window.",
      units: [
        {
          slug: "arrays-fundamentals",
          title: "Array Fundamentals & Why Indexing Is O(1)",
          summary: "Contiguous memory means instant access — and painful middle inserts.",
          explainer: [
            "An array stores elements side-by-side in contiguous memory. Element i lives at base + i × size, so any index is one computation away: O(1) random access. This single fact drives everything else about arrays.",
            "The flip side: inserting mid-array shifts every following element — O(n). Growing past capacity means allocating new space and copying everything. Other structures (linked lists, next) flip these trade-offs.",
            "Arrays become powerful with technique: sorting enables binary search; prefix sums give O(1) range sums after O(n) preprocessing; multiple 'pointers' can collapse quadratic problems to linear ones.",
          ],
          resources: [
            { title: "Array visualization tool", url: "https://www.cs.usfca.edu/~galles/visualization/ArrayList.html", source: "USF Interactive Visualizations" },
            { title: "Problem Solving with Algorithms and Data Structures (free book)", url: "https://runestone.academy/ns/books/published/pythonds/index.html", source: "Runestone Academy" },
          ],
          practice:
            "Implement reverse(arr) in place using two pointers swapping toward the middle. Then rotate(arr, k) using the reversal trick: reverse the whole array, then reverse each half. Both are classic warm-up interview questions.",
          jobMarket:
            "Bulk data processing, pagination windows, CSV/image buffers — all sit on arrays and their cost model. Reversal/rotation tricks appear verbatim in interviews everywhere.",
        },
        {
          slug: "two-pointers-pattern",
          title: "The Two-Pointer Pattern",
          summary: "Turn O(n²) pair-scanning into O(n) with indexes walking strategically from both ends.",
          explainer: [
            "Many problems ask about PAIRS: 'two numbers summing to a target', 'is this a palindrome?'. Naive scanning of all pairs costs O(n²); two pointers usually cut it to O(n).",
            "Pattern: put one pointer at each end of a SORTED array. Sum too big? Move right inward. Too small? Move left. Each move permanently eliminates one candidate — that's the correctness proof.",
            "Variants you'll reuse forever: slow/fast pointers for cycle detection (next module), converging pointers for palindromes, read/write pointers for in-place filtering.",
          ],
          resources: [
            { title: "Two-pointer technique — LeetCode explore card", url: "https://leetcode.com/explore/learn/card/array-and-string/", source: "LeetCode Explore" },
          ],
          practice:
            "Solve: (1) palindrome check ignoring spaces/punctuation; (2) Two Sum II on a sorted array; (3) Container With Most Water (LC #11). For each, write WHY moving your pointer was safe.",
          jobMarket:
            "Palindrome checks live in real text pipelines; window/range scans appear in log analysis. Two-pointer reasoning shows up in optimization discussions at every interview level.",
        },
        {
          slug: "sliding-window-pattern",
          title: "The Sliding Window Pattern",
          summary: "O(n) subarray analysis without recomputing — behind countless medium problems.",
          explainer: [
            "Problem shape: 'longest substring with property X', 'max sum subarray of length k'. Brute force examines every window in O(n·k); sliding windows let each element enter and leave once: O(n).",
            "Fixed-size variant: keep a running sum — subtract leaving element, add entering one. Variable-size variant: grow right freely; shrink left while constraint is violated; track best seen.",
            "Mental unlock: most subarray problems ARE sliding-window problems. Ask 'can I update my answer cheaply when the window shifts?' If yes — window it.",
          ],
          resources: [
            { title: "Window Sliding Technique explained", url: "https://www.geeksforgeeks.org/window-sliding-technique/", source: "GeeksforGeeks" },
            { title: "Longest Substring Without Repeating Characters (LC #3)", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", source: "LeetCode" },
          ],
          practice:
            "Solve: (1) max sum of k consecutive elements; (2) LC #3 even though it stings. First write brute force, THEN convert to a window; compare complexities.",
          jobMarket:
            "Moving-average analytics (sensor data, stock ticks, monitoring dashboards) are literally fixed-size sliding windows. Recognizing the pattern = recognizing what dashboards need under the hood.",
        },
      ],
    },
    {
      slug: "linked-lists",
      number: 4,
      title: "Linked Lists",
      level: "Intermediate",
      description:
        "Chains of nodes trading random access for cheap insertion — plus the famous cycle-detection trick.",
      units: [
        {
          slug: "linked-list-fundamentals",
          title: "Linked List Fundamentals & Array Trade-offs",
          summary: "Nodes + pointers; O(1) insert/delete vs O(n) access; building one from scratch.",
          explainer: [
            "A linked list is nodes scattered anywhere in memory, each holding data and a pointer to the next node. The head marks the entry; the last node points to null.",
            "Trade-offs vs arrays: insert/delete at a known position is O(1) — just rewiring two pointers — vs O(n) shifting for arrays. But reaching item i means walking from the head (O(n)) vs array's O(1). Lists also spend memory on pointers and suffer poor cache locality in practice.",
            "Implementing insertion/deletion by hand at least once is non-negotiable — the pointer gymnastics is where understanding forms. Doubly linked lists add a prev pointer for backward traversal at extra memory cost.",
          ],
          resources: [
            { title: "Linked List visualization (animated insert/delete)", url: "https://www.cs.usfca.edu/~galles/visualization/LinkedList.html", source: "USF Interactive Visualizations" },
            { title: "Linked Lists chapter — free textbook", url: "https://runestone.academy/ns/books/published/pythonds/BasicDS/ImplementinganUnorderedListLinkedLists.html", source: "Runestone Academy" },
          ],
          practice:
            "Build a singly linked list class from scratch: append, prepend, delete(value), and reverse() — by manipulating next pointers only, no library helpers. If you can implement reverse-in-place cold, this module is done.",
          jobMarket:
            "Undo/redo history, playlists, LRU caches, and blockchain-style chains are linked concepts in production. Reversal questions still appear constantly, especially for junior roles.",
        },
        {
          slug: "fast-slow-pointers",
          title: "Fast & Slow Pointers (Floyd's Cycle Detection)",
          summary: "Detect cycles, find middles, locate kth-from-end — one elegant pattern covers them all.",
          explainer: [
            "Two pointers start at the head: slow moves 1 step per loop, fast moves 2. No cycle → fast hits null. Cycle → fast laps slow and they must meet inside it. O(n) time, O(1) space, no visited-set required.",
            "Same kit solves other classics: finding the middle (fast finishes → slow is midway), and kth-from-end (advance runner k steps first, then walk both together).",
            "Key insight worth internalizing: relative speed. Inside the cycle fast closes the gap by ONE per step — guaranteeing a meeting instead of orbiting forever. Explaining this out loud is exactly what interviewers listen for.",
          ],
          resources: [
            { title: "Floyd's tortoise and hare algorithm", url: "https://en.wikipedia.org/wiki/Cycle_detection#Floyd%27s_tortoise_and_hare", source: "Wikipedia" },
          ],
          practice:
            "Add hasCycle() to your LinkedList using fast/slow. Then findMiddle(). Hard mode: Linked List Cycle II — find WHERE the cycle begins and explain the math for why resetting one pointer to head finds the entry point.",
          jobMarket:
            "Cycle detection guards real systems against infinite loops: broken parent-child references, circular imports, workflow engines revisiting states. This pattern ships in production libraries.",
        },
      ],
    },
    {
      slug: "stacks-and-queues",
      number: 5,
      title: "Stacks & Queues",
      level: "Intermediate",
      description:
        "Two 'access-restricted' structures whose constraints are their superpower — powering everything from undo buttons to CPU scheduling.",
      units: [
        {
          slug: "stacks-lifo",
          title: "Stacks (LIFO) & the Monotonic Stack Pattern",
          summary: "Last-in-first-out; balanced parentheses; the nearest-greater-element family of problems.",
          explainer: [
            "A stack lets you push and pop from one end only: Last In, First Out. That restriction sounds limiting but is exactly why it models nested structure — every '{' must be closed by its most recent unclosed partner.",
            "Classic application: matching brackets. Push openers; on each closer, check whether the top of the stack is the matching opener. Wrong match or empty stack = invalid. This exact question opens many interviews.",
            "The monotonic stack upgrade: keep the stack sorted as you scan an array, popping elements that break the invariant. It solves 'next greater element', 'largest rectangle in histogram' and daily-temperatures problems in O(n) where brute force is O(n²). The trick: each element is pushed once and popped once.",
          ],
          resources: [
            { title: "Stack visualization tool", url: "https://www.cs.usfca.edu/~galles/visualization/StackLL.html", source: "USF Interactive Visualizations" },
            { title: "Valid Parentheses (LeetCode #20)", url: "https://leetcode.com/problems/valid-parentheses/", source: "LeetCode" },
            { title: "Monotonic stack explained", url: "https://liuzhenglaichn.gitbook.io/algorithm/monotonic-stack", source: "Tech interview notes" },
          ],
          practice:
            "Implement a stack class (push/pop/peek/isMin-less helpers not needed yet). Solve Valid Parentheses (#20), then Daily Temperatures (#739). For #739 write down WHY brute force was O(n²) and how the stack made it O(n).",
          jobMarket:
            "Undo/redo stacks in editors, browser back-history, call stacks executing your code, expression parsing in calculators/compilers, and DFS implementations all run on stacks.",
        },
        {
          slug: "queues-and-deques",
          title: "Queues & Deques (FIFO)",
          summary: "First-in-first-out fairness; deques sliding windows; BFS's best friend (coming in graphs).",
          explainer: [
            "A queue adds at the back, removes from the front — First In, First Out. It encodes FAIRNESS: whoever arrived first gets served first. Print jobs, task schedulers, message queues in distributed systems — all FIFO by design.",
            "Implementation gotcha: with arrays, naively shifting everything forward on dequeue is O(n); use a ring buffer or a proper deque library instead, which gives O(1) operations at both ends.",
            "A deque (double-ended queue) extends queues to allow pushing/popping both ends — ideal for sliding-window maximum problems and for building both stacks and queues from one structure.",
            "Remember this when we hit graphs: BFS is defined by a queue the way DFS is defined by a stack.",
          ],
          resources: [
            { title: "Queue visualization tool", url: "https://www.cs.usfca.edu/~galles/visualization/QueueLL.html", source: "USF Interactive Visualizations" },
            { title: "Sliding Window Maximum (LeetCode #239)", url: "https://leetcode.com/problems/sliding-window-maximum/", source: "LeetCode" },
          ],
          practice:
            "Implement a queue using two stacks (LeetCode #232) — then explain amortized O(1). Bonus: use a deque to solve Sliding Window Maximum (#239).",
          jobMarket:
            "RabbitMQ/Kafka-style message queues literally run the internet's async plumbing. Job schedulers, rate limiters, and OS process queues are FIFO structures you'll configure and debug as an engineer.",
        },
      ],
    },
    {
      slug: "recursion-and-sorting",
      number: 6,
      title: "Recursion & Sorting",
      level: "Intermediate",
      description:
        "Thinking in self-similar steps, then applying it to the divide-and-conquer sorting algorithms every interviewer asks about.",
      units: [
        {
          slug: "recursion-fundamentals",
          title: "Recursion Fundamentals & the Call Stack",
          summary: "Base cases, recursive cases, and why 'it just calls itself' isn't magic.",
          explainer: [
            "A recursive function solves a problem by solving a SMALLER version of the same problem. Every correct recursion has two parts: a base case (when to stop) and a recursive case (how to shrink toward it).",
            "The magic trick is the call stack: each call gets its own frame with its own local variables. When you trace execution by hand — down to the base case, then values returning back up — recursion stops being mystical.",
            "Cost warning: depth costs memory (O(depth) stack frames). A bad base case gives a stack overflow. Techniques ahead: memoization turns exponential tree recursions linear (Dynamic Programming module), and any recursion can be converted to iteration using an explicit stack.",
            "Debugging ritual that always works: print your inputs at function entry, indent by depth. You'll SEE the branching tree of calls and instantly spot missing base cases.",
          ],
          resources: [
            { title: "Recursion — Khan Academy intro", url: "https://www.khanacademy.org/computing/computer-science/algorithms/recursive-algorithms/a/recursion", source: "Khan Academy" },
            { title: "CS50 Recursion short", url: "https://www.youtube.com/watch?v=t4MSwiqfLaY", source: "YouTube — CS50" },
          ],
          practice:
            "Write recursive factorial(n), fibonacci(n), and a recursive reverseString(s). For factorial, draw the full call-stack diagram for n=4 showing frames stacking up then unwinding. Then rewrite all three iteratively and compare trade-offs.",
          jobMarket:
            "Recursive thinking is mandatory for trees, JSON/XML parsing, file-system walking, org-chart/category traversal, and every top-down dynamic-programming interview question.",
        },
        {
          slug: "sorting-algorithms",
          title: "Sorting: Bubble, Merge & Quick Sort",
          summary: "Why O(n log n) is the ceiling for comparison sorts, and how merge/quick sort get there.",
          explainer: [
            "Bubble sort (compare neighbors, swap; repeat) is O(n²) — fine as a teaching tool, never in production. Its real lesson: nested passes over unsorted data are expensive.",
            "Merge sort splits the array in half recursively, sorts halves, then MERGES two sorted halves in linear time. Recurrence T(n)=2T(n/2)+O(n) resolves to O(n log n) — guaranteed, worst-case included. Cost: O(n) auxiliary memory for merging.",
            "Quick sort picks a pivot, partitions smaller/larger elements around it, recurses on both sides. Average O(n log n) with great constants and in-place partitioning — which is why standard library sorts descend from it — but worst case degrades to O(n²) with adversarial pivots (mitigated by random pivots).",
            "Key insight worth memorizing: no comparison-based sort can beat O(n log n). Counting/radix sort beat it only by exploiting assumptions about the data (small integer ranges).",
          ],
          resources: [
            { title: "15 sorting algorithms visualized (fascinating + educational)", url: "https://www.youtube.com/watch?v=kPRA0W1kECg", source: "YouTube — Timo Bingmann" },
            { title: "MIT 6.006 Lecture 3: Insertion Sort & Merge Sort", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-3-insertion-sort-merge-sort/", source: "MIT OpenCourseWare" },
            { title: "Sorting algorithm animations", url: "https://www.toptal.com/developers/sorting-algorithms", source: "Toptal" },
          ],
          practice:
            "Implement merge sort from scratch (split + merge helper) and verify against your language's built-in sort with random arrays. Then implement quicksort's Lomuto partition alone. Explain out loud where O(log n) comes from in both.",
          jobMarket:
            "'Implement merge sort' is a classic junior screen. Real-world: database ORDER BY, log-file ordering, external sorting of datasets bigger than RAM — merge sort's architecture powers them all.",
        },
      ],
    },
    {
      slug: "hashing",
      number: 7,
      title: "Hashing & Hash Maps",
      level: "Intermediate",
      description:
        "The O(1)-lookup machine behind caches, databases, and half of all medium-difficulty interview solutions.",
      units: [
        {
          slug: "hash-maps-fundamentals",
          title: "Hash Maps: How O(1) Lookup Actually Works",
          summary: "Hash functions, buckets, collisions — and the counting pattern that solves dozens of problems.",
          explainer: [
            "A hash map converts a key into an array index via a hash function, then stores the value at that index. Compute index → jump straight to it: O(1) average lookup.",
            "Collisions (two keys → same index) are inevitable, handled by chaining (list per bucket) or open addressing (probe next free slot). This explains real quirks: bad hash functions degrade maps to O(n), keys must be immutable.",
            "The most reusable interview pattern is COUNTING: scan while recording counts or seen-flags in a map, making each dupe/pair/anagram check O(1). Two Sum drops from O(n²) brute force to one-pass O(n).",
            "Trade-off, always: O(n) extra memory buys time. Stating that trade-off explicitly is interview gold.",
          ],
          resources: [
            { title: "Hash Table visualization tool", url: "https://www.cs.usfca.edu/~galles/visualization/OpenHash.html", source: "USF Interactive Visualizations" },
            { title: "Two Sum (LeetCode #1) — the most famous problem ever", url: "https://leetcode.com/problems/two-sum/", source: "LeetCode" },
            { title: "Hash tables chapter — free textbook", url: "https://runestone.academy/ns/books/published/pythonds/SortSearch/Hashing.html", source: "Runestone Academy" },
          ],
          practice:
            "Solve: (1) Two Sum (#1) one-pass with a map; (2) Group Anagrams (#49) — hint: design a canonical key per word; (3) Contains Duplicate (#217). For each state time AND space complexity and what the map stored.",
          jobMarket:
            "Database indexes, Redis/Memcached caches, DNS resolution, dedupe pipelines — hash maps at scale. In interviews 'can we use a hash map?' should be your first reflex on almost any array/string question.",
        },
      ],
    },
    {
      slug: "trees-and-bsts",
      number: 8,
      title: "Trees & Binary Search Trees",
      level: "Advanced",
      description:
        "Hierarchical data everywhere — file systems, the DOM, org charts, database indexes. Recursion's natural home.",
      units: [
        {
          slug: "tree-traversals",
          title: "Tree Basics & Traversals (preorder / inorder / postorder + BFS)",
          summary: "Terminology, three-line recursive DFS traversals, and level-order with a queue.",
          explainer: [
            "A tree is nodes with parent-child edges; binary trees allow max two children per node. Get fluent in depth/height/leaf vocabulary early — interviewers use it rapid-fire.",
            "Depth-first traversal comes in three flavors defined by WHEN you visit the node: preorder (node first — copying trees), inorder (left-node-right — prints BSTs SORTED!), postorder (children first — deletions, child-dependent values). Each is a three-line recursion.",
            "Breadth-first (level-order) uses a QUEUE: dequeue a node, enqueue its children, layer by layer. Minimum-depth and right-side-view questions are BFS in disguise.",
            "Meta-skill: nearly every tree problem is 'traverse, doing X at each node' plus bookkeeping. Whether you need children's results before the parent's decides pre/in/post for you.",
          ],
          resources: [
            { title: "Binary Search Tree visualization tool", url: "https://www.cs.usfca.edu/~galles/visualization/BST.html", source: "USF Interactive Visualizations" },
            { title: "Binary Tree Inorder Traversal (LeetCode #94)", url: "https://leetcode.com/problems/binary-tree-inorder-traversal/", source: "LeetCode" },
            { title: "Trees chapter — free textbook", url: "https://runestone.academy/ns/books/published/pythonds/Trees/toctree.html", source: "Runestone Academy" },
          ],
          practice:
            "Insert [50,30,70,20,40,60,80] into your own BST class. Implement all three DFS traversals + level-order with a queue; predict each output BY HAND before running. Your inorder must come out sorted — that proves you understood BSTs.",
          jobMarket:
            "DOM trees (React components!), file explorers, JSON editors, org charts, B-tree database indexes. Tree traversal appears in roughly half of all technical screens.",
        },
        {
          slug: "bst-properties-and-balancing",
          title: "BST Properties & Why Balancing Matters",
          summary: "O(log n) is only guaranteed when balanced — which is why AVL / Red-Black / B-trees exist.",
          explainer: [
            "A Binary Search Tree enforces order: left subtree < node < right subtree. Search navigates like a decision tree, eliminating half each step: O(log n)... IF balanced.",
            "Insert sorted data (1,2,3,...) and the tree degenerates into a linked list: O(n). Self-balancing trees fix this: AVL (strict rebalancing) and Red-Black (looser, cheaper rotations) guarantee O(log n) worst case.",
            "Real payoff: Red-Black trees power C++ std::map and Java TreeMap; B-trees generalize them for disks where minimizing DISK READS matters most — which is why every serious database index is a B-tree variant.",
            "Interview-level BST skills: validate a BST (naive neighbor-checking fails — pass min/max bounds down), kth-smallest via inorder, lowest common ancestor.",
          ],
          resources: [
            { title: "AVL Tree visualization", url: "https://www.cs.usfca.edu/~galles/visualization/AVLtree.html", source: "USF Interactive Visualizations" },
            { title: "Validate Binary Search Tree (LeetCode #98)", url: "https://leetcode.com/problems/validate-binary-search-tree/editorial/", source: "LeetCode" },
            { title: "Red-Black tree interactive demo", url: "https://www.cs.usfca.edu/~galles/visualization/RedBlack.html", source: "USF Interactive Visualizations" },
          ],
          practice:
            "Solve Validate BST (#98): first build the naive child-comparison version, construct a counterexample that fools it, THEN write the correct min/max-bounds solution. Bonus: Lowest Common Ancestor of a BST (#235).",
          jobMarket:
            "For DBAs: B-trees ARE why indexes make WHERE clauses fast while slowing writes. For engineers: ordered maps across standard libraries are balanced BSTs. Being able to explain 'why databases pick B-trees over plain BSTs' is a standout interview answer.",
        },
      ],
    },
  ],
};

const softwareEngineering: Course = {
  slug: "software-engineering",
  title: "Software Engineering",
  discipline: "Software Engineering",
  tagline:
    "From static pages to deployed fullstack apps — and looking professional doing it.",
  description:
    "The modern fullstack path: how the web actually works, version control and team collaboration, then building real applications with today's industry-standard tools.",
  standards: [
    "ACM/IEEE CS2013 Curriculum Guidelines (SE knowledge areas)",
    "MDN Web Docs Learning Area",
    "The Odin Project curriculum",
    "roadmap.sh Full Stack Developer roadmap",
  ],
  modules: [
    {
      slug: "how-the-web-works",
      number: 1,
      title: "How the Web Works",
      level: "Beginner",
      description:
        "Browsers, servers, DNS, HTTP requests and responses — the moving parts behind every website you've ever visited.",
      units: [
        {
          slug: "clients-servers-and-http",
          title: "Clients, Servers & HTTP",
          summary:
            "What happens between typing a URL and seeing a page: requests, responses, headers and status codes.",
          explainer: [
            "Every website interaction is a conversation between two programs: your browser (the client) asks for something, and a server somewhere answers. HTTP is simply the language they agree to speak — plain-text requests like 'GET /about' and responses carrying either data or an error.",
            "Each response carries a status code summarizing the outcome: 200 means success, 301 means 'moved permanently', 404 means 'nothing lives here', 500 means the server crashed handling you. Reading these instantly tells you which side broke — invaluable when debugging.",
            "DNS is the internet's phone book: before any request, the browser translates 'example.com' into an IP address. Caching happens at many layers (browser, OS, ISP) which is why freshly-updated DNS records sometimes take hours to reach everyone.",
            "HTTPS wraps the whole conversation in TLS encryption, so anyone snooping the network sees noise instead of passwords. It's non-negotiable today — browsers flag plain HTTP sites as 'Not secure'.",
          ],
          resources: [
            { title: "MDN — How the Web Works", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works", source: "MDN Web Docs" },
            { title: "What happens when you type google.com into your browser", url: "https://github.com/alex/what-happens-when#readme", source: "GitHub (alex/what-happens-when)" },
          ],
          practice:
            "Open your browser DevTools → Network tab, visit three websites, and inspect the requests. Find: one request returning 200, one 304 (cached), and try fetching a made-up URL on a real site to see the 404. Then write down, from memory, the full journey of a URL keystroke to rendered page.",
          jobMarket:
            "'Explain what happens when you type a URL' is one of the most common interview warm-ups for web roles. Frontend developers live in the Network tab daily; backend engineers design the responses those tabs show.",
        },
        {
          slug: "html-css-foundations",
          title: "HTML & CSS Foundations",
          summary:
            "Structure vs. presentation: semantic markup, the box model, flexbox/grid layouts that don't fall apart.",
          explainer: [
            "HTML describes meaning, not looks. Choosing tags by semantics (<nav>, <article>, <button> over <div onclick>) gives you accessibility, SEO and screen-reader support essentially for free.",
            "CSS applies styles through selectors, but the hard part isn't syntax — it's specificity and the cascade, the rules deciding which competing rule wins. Debugging 'why won't this style apply?' is almost always a specificity answer.",
            "Everything on a page is a rectangular box: margin outside, border, padding inside, content at center. Mastering this box model plus Flexbox (one-dimensional layouts) and Grid (two-dimensional layouts) covers virtually every production UI.",
            "Responsive design means laying out fluidly so the same page works from a phone to a 4K monitor — relative units, media queries, and mobile-first thinking rather than shrinking desktop designs.",
          ],
          resources: [
            { title: "MDN Learn: Structuring content with HTML", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML", source: "MDN Web Docs" },
            { title: "Flexbox Froggy (game)", url: "https://flexboxfroggy.com/", source: "Codepip" },
            { title: "CSS Grid Garden (game)", url: "https://cssgridgarden.com/", source: "Codepip" },
          ],
          practice:
            "Recreate a social-media post card (avatar, name, timestamp, text, like/share buttons) using semantic HTML. Then rebuild it responsive: single column on mobile, card row on desktop — using Flexbox or Grid only, no floats. Validate: does it survive 320px width?",
          jobMarket:
            "This is table stakes for every frontend interview. Expect questions on box model, position values, and 'how would you build this component?' Figma-to-code exercises are the standard practical round.",
        },
        {
          slug: "javascript-that-matters",
          title: "JavaScript That Matters",
          summary:
            "Values, functions, closures, and the event loop — plus DOM manipulation and async flows.",
          explainer: [
            "JavaScript runs the logic of the web: it receives events (clicks, keypresses, network responses), updates the DOM, and orchestrates asynchronous work. Its single-threaded event loop model means long-running work blocks everything — hence callbacks, promises and async/await to keep things flowing without threads.",
            "Closures are functions remembering the environment where they were created. They're everywhere in JS: event handlers capturing state, module patterns, React hooks — understanding them removes most 'why is my variable undefined?' confusion.",
            "Async/await is syntactic sugar over promises, letting asynchronous code read sequentially. But the underlying rule stays: await something slow, and the rest of your code continues via the event loop microtask queue.",
            "Modern development uses ES modules, const/let, destructuring and arrow functions as baseline literacy — reading framework docs assumes all of it fluently.",
          ],
          resources: [
            { title: "JavaScript.info — The Modern JavaScript Tutorial", url: "https://javascript.info/", source: "javascript.info" },
            { title: "Eloquent JavaScript (free book)", url: "https://eloquentjavascript.net/", source: "Marijn Haverbeke" },
            { title: "What the heck is the event loop anyway?", url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ", source: "JSConf (Philip Roberts)" },
          ],
          practice:
            "Build a tiny counter + fetch display: click buttons incrementing a counter saved in localStorage, and a button that fetches JSON from https://jsonplaceholder.typicode.com/users and renders names as list items — handling loading, error and empty states deliberately.",
          jobMarket:
            "Framework interviews still test vanilla JS hardest: promises vs callbacks, debounce/throttle implementations, closures in loops. Frameworks change yearly; this layer is your transferable foundation.",
        },
      ],
    },
    {
      slug: "git-and-collaboration",
      number: 2,
      title: "Git & Team Collaboration",
      level: "Beginner",
      description:
        "Version control as a team sport: branching, pull requests, review culture, and recovering from disasters.",
      units: [
        {
          slug: "git-essentials",
          title: "Git Essentials",
          summary:
            "Commits as snapshots, branches as cheap pointers, merge vs rebase — the mental model, not command memorization.",
          explainer: [
            "Git stores snapshots, not diffs: every commit is a full picture of your project, linked to its parent. This makes branches nearly free — just pointers to commits — which is why Git encourages branching constantly, unlike older systems where it was expensive.",
            "The staging area is what separates pros from beginners: you add specific hunks, compose them into meaningful commits, then commit. 'git add -p' lets you split messy working trees into clean logical commits reviewers will thank you for.",
            "Merge preserves history as-is, weaving two lines together; rebase rewrites your branch onto another tip, producing linear history. Rule of thumb: rebase your own unshared branches freely, never rewrite commits others may have pulled.",
            "The reflog is your safety net — almost nothing in Git is truly lost. Detached HEAD, force-pushed branches, botched rebases: they remain recoverable until garbage collection expires them.",
          ],
          resources: [
            { title: "Pro Git (free official book)", url: "https://git-scm.com/book/en/v2", source: "git-scm.com" },
            { title: "Learn Git Branching (interactive)", url: "https://learngitbranching.js.org/", source: "Peter Cottle" },
          ],
          practice:
            "Create a repo, make commits, branch 'feature', diverge both histories, then resolve a merge conflict on purpose (edit the same line in both places). Now redo the exercise with rebase. Finally: run 'git reflog', force-reset away a commit, and recover it — prove to yourself nothing is ever gone.",
          jobMarket:
            "Every engineering job screens for Git fluency — PR descriptions, clean history, conflict resolution are daily work. 'Have you ever recovered a lost commit?' answers separate people who use Git from people who understand it.",
        },
        {
          slug: "pull-requests-code-review",
          title: "Pull Requests & Code Review",
          summary:
            "Small PRs, clear descriptions, reviewing with empathy — how professional teams actually ship.",
          explainer: [
            "A pull request is more than 'merge my code' — it's a proposal with context: what problem this solves, why this approach, how it was tested. Small PRs (roughly under 400 changed lines) get reviewed properly; giant ones get rubber stamps.",
            "Good review comments critique code, not people: 'this function duplicates logic above, could we extract it?' beats 'bad code.' Authors respond by discussion or follow-up commits, not defensiveness. Teams thrive or drown by this culture alone.",
            "CI pipelines (GitHub Actions and friends) run tests and linters on every PR automatically — humans spend attention on design and correctness while machines catch regressions and style drift.",
            "Conventional commits and PR templates seem bureaucratic until you need to find which release introduced a bug — structured history turns archaeology into search.",
          ],
          resources: [
            { title: "Google's Code Review Guidelines", url: "https://google.github.io/eng-practices/review/", source: "Google eng-practices" },
            { title: "GitHub Flow (branching model)", url: "https://docs.github.com/en/get-started/using-github-flow", source: "GitHub Docs" },
          ],
          practice:
            "Open-source contribution sprint: find a small issue ('good first issue' label) in a repo you use, fork, branch, fix, open a real PR with description and screenshots. Going through maintainer review teaches more than ten simulated PRs with yourself.",
          jobMarket:
            "Interviewers frequently ask about your review process — a strong answer covers atomic commits, self-review before requesting others, and how you disagree respectfully about architecture. It signals team-readiness beyond raw coding skill.",
        },
      ],
    },
    {
      slug: "building-real-applications",
      number: 3,
      title: "Building Real Applications",
      level: "Intermediate",
      description:
        "React components, APIs, databases, auth and deployment — assembling the pieces into something users touch.",
      units: [
        {
          slug: "component-thinking-react",
          title: "Component Thinking (React)",
          summary:
            "Breaking UIs into reusable components, state ownership, and why lifting state up fixes half your bugs.",
          explainer: [
            "Components are functions from data to UI. The craft is decomposition: modal dialogs, form fields, list rows — each becomes a component with props as inputs. Reuse emerges naturally when components take data in and render, rather than reaching around.",
            "State management starts simple: local useState for owned data; lift to the closest common parent when siblings need sharing. Context solves threading props deep. Reach for global stores only when prop-drilling genuinely hurts — premature globalizing creates worse tangles than drilling.",
            "Rendering flows downward; data changes flow upward via callbacks. Once this feels obvious, frameworks stop feeling magical — diffing algorithms, hooks rules and server components all reduce to disciplined versions of this principle.",
            "Key insight for real apps: derive state instead of syncing copies. If lastName can be computed from fullName, store only the source of truth — duplicate state that must be kept in sync manually is a bug factory.",
          ],
          resources: [
            { title: "React Official Docs — Describing the UI", url: "https://react.dev/learn/describing-the-ui", source: "react.dev" },
            { title: "Thinking in React", url: "https://react.dev/learn/thinking-in-react", source: "react.dev" },
          ],
          practice:
            "Build a filterable product table from react.dev's example, solo and from scratch: search input, category filter, sortable columns. Deliberately note which component owns each piece of state and why — write your reasoning in comments.",
          jobMarket:
            "Frontend interviews are predominantly React-based worldwide: component design, controlled inputs, effect dependencies. 'Take-home: build X with Y' assessments assume exactly this skill set.",
        },
        {
          slug: "apis-databases-auth",
          title: "APIs, Databases & Auth",
          summary:
            "Designing endpoints, modeling data relationally, and session-vs-token authentication done sanely.",
          explainer: [
            "REST APIs map resources onto URLs and verbs: GET /tasks reads, POST /tasks creates, PATCH /tasks/:id partially updates. Well-designed APIs are boringly predictable — resource nouns, proper status codes, pagination from day one.",
            "Relational databases reward upfront modeling: tables, types, foreign keys, indexes. Most query slowness traces to missing indexes; most integrity bugs trace to nullable columns nobody validated. Constraints you declare protect data even against application bugs.",
            "Authentication answers 'who are you', authorization answers 'may you do this' — conflating them causes breaches. Passwords get hashed with salt (bcrypt/argon2, never plain SHA); sessions live in secure httpOnly cookies so JavaScript never touches tokens directly.",
            "Server-side enforcement is what counts: hiding a button client-side is UX, protecting the endpoint server-side is security. Every API route checks auth independently, no matter what the frontend thinks.",
          ],
          resources: [
            { title: "Supabase Docs (Postgres + auth)", url: "https://supabase.com/docs", source: "Supabase" },
            { title: "OWASP Top Ten", url: "https://owasp.org/www-project-top-ten/", source: "OWASP Foundation" },
          ],
          practice:
            "Extend a small task-manager app (yours or Supabase's starter): CRUD endpoints for tasks tied to logged-in users, with Row Level Security so users can only touch their own tasks. Try breaking another user's task via the API — confirm you get blocked server-side.",
          jobMarket:
            "Backend/fullstack interviews revolve around API design exercises and 'how would you secure this endpoint?' Understanding RLS/JWT/sessions in depth distinguishes hires who ship safe features unsupervised.",
        },
        {
          slug: "shipping-testing-deploying",
          title: "Shipping: Testing & Deploying",
          summary:
            "Test pyramids that stay useful, CI/CD pipelines, preview deploys, and monitoring what you shipped.",
          explainer: [
            "Testing earns its keep when focused: fast unit tests around business logic, integration tests over API + database, a few end-to-end journeys through critical user paths. Inverted pyramids full of brittle E2E tests rot; targeted coverage of money/logic paths survives refactors.",
            "CI (continuous integration) runs your suite automatically on every push — merges require green. CD takes green builds to production or staging: the machine handles repetitive promotion reliably where tired humans err.",
            "Modern platforms (Vercel, Netlify, Fly.io) deploy every branch as a preview URL, so reviewers click through features before merging — catching visual and UX bugs automation cannot see.",
            "Deployment is not the finish line: error tracking, basic metrics and logs tell you what's actually happening after release. Feature flags decouple shipping code from enabling features, giving calm rollouts and instant rollback levers.",
          ],
          resources: [
            { title: "Vitest (testing framework docs)", url: "https://vitest.dev/guide/", source: "VoidZero" },
            { title: "GitHub Actions Quickstart", url: "https://docs.github.com/en/actions/quickstart", source: "GitHub Docs" },
            { title: "Practical Test Pyramid", url: "https://martinfowler.com/articles/practical-test-pyramid.html", source: "martinfowler.com" },
          ],
          practice:
            "For your task-manager project: write unit tests for pure functions, one integration test hitting the tasks API with a test DB, and one Playwright/Cypress E2E covering 'login → create task → complete task'. Wire GitHub Actions to run them on push. Deploy the main branch publicly and share the URL.",
          jobMarket:
            "'Tell me about your CI setup' appears in nearly every mid-level interview. Evidence that you've personally taken a tested, deployed project with monitoring reads stronger than any listed technology stack.",
        },
      ],
    },
  ],
};

const dataAnalytics: Course = {
  slug: "data-analytics",
  title: "Data Analytics",
  discipline: "Data Analytics",
  tagline:
    "Turn raw data into decisions — spreadsheets, SQL, statistics and Python that employers actually use.",
  description:
    "A complete analytics path from your first spreadsheet formula to Python-driven analysis, sequenced from easiest to hardest and grounded in how analysts deliver value in real businesses.",
  standards: [
    "Google Data Analytics Professional Certificate syllabus (free audit)",
    "OpenIntro Statistics textbook",
    "MDN/Python Software Foundation beginner materials",
    "Kaggle Learn micro-courses",
  ],
  modules: [
    {
      slug: "spreadsheets-and-thinking-in-data",
      number: 1,
      title: "Spreadsheets & Thinking in Data",
      level: "Beginner",
      description:
        "Rows, columns and formulas as a mindset: cleaning messy data, asking answerable questions, and presenting a finding.",
      units: [
        {
          slug: "spreadsheet-fundamentals",
          title: "Spreadsheet Fundamentals",
          summary:
            "Formulas, references, sorting and filtering — the tool every analyst touches daily.",
          explainer: [
            "A spreadsheet is the fastest feedback loop in analytics: change one cell and dependent numbers recalculate instantly. Master relative vs absolute references ($ signs) early — copy-pasting formulas correctly is half of practical spreadsheet skill.",
            "Core functions form a surprisingly complete toolkit: SUM/AVERAGE/COUNT for aggregates, IF for logic, VLOOKUP/XLOOKUP or INDEX/MATCH for joining tables, SUMIFS/COUNTIFS for conditional aggregation. Most 'dashboard' work is clever composition of these.",
            "Sorting, filtering and pivot tables are where exploration happens. Pivot tables deserve special attention: they teach you the universal shape of analysis — group by dimension, aggregate measure, then drill down — which reappears in SQL GROUP BY and pandas groupby verbatim.",
            "Professional hygiene matters here too: never overwrite raw source data, keep calculations in dedicated columns/sheets, and document assumptions. Messy file structure destroys trust faster than wrong numbers.",
          ],
          resources: [
            { title: "Google Sheets Training Course", url: "https://support.google.com/a/users/answer/9282959", source: "Google Workspace Learning Center" },
            { title: "Excel Skills for Business (free to audit)", url: "https://www.coursera.org/learn/excel", source: "Coursera / Macquarie University" },
          ],
          practice:
            "Download a public dataset of sales orders (CSV). Compute: total revenue by product category, top 5 customers by spend, month-over-month revenue change — pivot tables first, then re-do each one with functions like SUMIFS. Compare answers; they must match exactly.",
          jobMarket:
            "Excel/Sheets proficiency is listed in nearly every junior analyst posting. Interviews often include live exercises: given a sheet with problems, find insights and present them — pivots and XLOOKUP speed decide who finishes.",
        },
        {
          slug: "cleaning-messy-data",
          title: "Cleaning Messy Data",
          summary:
            "Real datasets arrive dirty: duplicates, blanks, inconsistent formats — establish a repeatable cleaning workflow.",
          explainer: [
            "Analysts joke that 80% of the job is cleaning; the joke is accurate. Raw data contains duplicates, misspellings ('Nairobi', 'nairobi', 'NBO'), mixed date formats, blank cells that mean different things, and columns that secretly hold two facts at once.",
            "The discipline is systematic discovery before fixing: profile each column (type, range, distinct values, % missing), standardize deliberately (TRIM, LOWER, find-replace rules), handle missing values explicitly — drop rows, impute, or flag them as unknown — and write down which choice you made.",
            "Every transformation must be reversible or re-runnable. Cleaning steps hidden inside manual edits can't be audited or repeated when next month's dump arrives; scripted steps (or a clearly documented checklist) turn cleaning into a process instead of an incident.",
            "Validation closes the loop: row counts before/after, totals reconciling against source systems, sanity ranges (no negative ages). Announcing 'data quality: these caveats' earns analyst trust; silently hoping no one notices destroys careers.",
          ],
          resources: [
            { title: "OpenRefine official documentation", url: "https://openrefine.org/docs", source: "OpenRefine" },
            { title: "Tidy Data paper", url: "https://vita.had.co.nz/papers/tidy-data.html", source: "Hadley Wickham" },
          ],
          practice:
            "Find a deliberately messy public CSV (e.g., Kaggle's NYC property sales). Profile every column first, list all issues you found, fix them (dedupe, standardize city names, parse dates), and document each decision with before/after counts. Deliverable: cleaned file plus a one-page cleaning log.",
          jobMarket:
            "'Walk me through how you clean data' is a standard interview question — interviewers listen for profiling-first thinking, explicit missing-value strategy and documentation habits, not tool names. Dirty-data take-home tasks are common in hiring rounds.",
        },
      ],
    },
    {
      slug: "sql-the-analyst-workhorse",
      number: 2,
      title: "SQL: The Analyst Workhorse",
      level: "Beginner",
      description:
        "Querying real databases: SELECT to joins and window functions — the single most requested skill in analytics hiring.",
      units: [
        {
          slug: "select-where-group-by",
          title: "SELECT, WHERE & GROUP BY",
          summary:
            "Asking a database precise questions: filtering rows, aggregating groups, ordering results.",
          explainer: [
            "SQL is declarative: you describe the result you want, the database figures out how. SELECT picks columns, WHERE filters rows, GROUP BY collapses similar rows into aggregates (COUNT, SUM, AVG) with HAVING filtering those aggregates — the direct descendant of the pivot-table shape from module 1.",
            "The mental model that pays off forever: think of each query step operating on an intermediate table. FROM produces rows, WHERE removes some, GROUP BY clusters what's left, aggregates squash each cluster to one row, HAVING prunes clusters, ORDER BY sorts. Debugging a wrong query means checking which stage is off.",
            "NULLs behave differently from values: NULL = NULL is not true, COUNT(column) skips NULLs while COUNT(*) counts all rows, and comparisons against NULL vanish silently. Most 'why is my total off?' mysteries are NULLs.",
            "Dates and time zones cause their own class of bugs. Learn your database's date functions early — truncating timestamps to days, extracting months, computing intervals — because nearly every business question is 'over time'.",
          ],
          resources: [
            { title: "SQLBolt — interactive SQL lessons", url: "https://sqlbolt.com/", source: "SQLBolt" },
            { title: "Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/", source: "Mode Analytics" },
          ],
          practice:
            "Use SQLite/DB Browser on a public dataset (e.g., Chinook sample DB). Write ten queries of increasing difficulty: revenue by country, average order value by month, top 3 artists per genre using only joins + GROUP BY, and one query where you deliberately break it by forgetting GROUP BY rules and fix the error message.",
          jobMarket:
            "SQL is the #1 screened skill across data analyst, analytics engineer and even many PM interviews. Live SQL screens (write a query joining three tables with a filter and aggregation) decide first rounds at most companies.",
        },
        {
          slug: "joins-and-modeling-basics",
          title: "Joins & Data Modeling Basics",
          summary:
            "Combining tables correctly: INNER vs LEFT joins, keys, grain awareness, and star schemas in plain language.",
          explainer: [
            "Databases keep facts normalized across tables; analysis stitches them back together with JOINs on key columns. Choosing join type is choosing what survives: INNER keeps only matches, LEFT keeps everything from the left table plus matching right-side info (with NULLs where absent). Picking wrong changes totals silently — always compare row counts before and after a join.",
            "Cardinality is the trap: joining an orders table to customers is safe if customer IDs are unique on the customer side; joining to a monthly-spend summary where a customer appears twelve times multiplies your revenue rows. Checking the grain ('one row per what?') of both sides before every join prevents the classic duplicated-metrics bug.",
            "Analytics teams usually organize warehouses as star schemas: fact tables holding events/transactions at high volume, dimension tables describing entities (customers, products, dates). Analysts who understand this vocabulary read schemas instantly instead of guessing.",
            "CTEs (WITH clauses) make complex logic readable as named steps: cleaned_orders AS (...), orders_per_customer AS (...) rather than nested subqueries. Readability is correctness insurance — someone must debug this at 9am Monday.",
          ],
          resources: [
            { title: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/", source: "postgresqltutorial.com" },
            { title: "Kimball Group — Dimensional Modeling Techniques", url: "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/", source: "Kimball Group" },
          ],
          practice:
            "On the Chinook or Sakila sample DB: write each query twice, once with CTEs and once as subqueries, and note how much easier the CTE version is to modify. Then find one dataset pair where a LEFT join inflates row counts vs the source table; explain why, then fix it.",
          jobMarket:
            "Take-home SQL tests almost always feature a subtle join-grain gotcha; recognizing it and stating row-count checks aloud is precisely what senior reviewers look for in junior candidates.",
        },
        {
          slug: "window-functions-ranking-running-totals",
          title: "Window Functions: Ranking & Running Totals",
          summary:
            "ROW_NUMBER, RANK, LAG and running sums — calculations across related rows without collapsing them.",
          explainer: [
            "GROUP BY answers 'per group'; window functions answer 'within' — they compute across a set of related rows while keeping every row visible. PARTITION BY defines windows, ORDER BY inside them sets sequence, and the result lands on each row individually.",
            "The everyday toolkit: ROW_NUMBER/RANK/DENSE_RANK for top-N-per-group problems ('latest order per customer', 'top 5 products per region'), SUM() OVER() for running totals, LAG()/LEAD() for previous-vs-current comparisons and period-over-period deltas.",
            "Spotting window-function problems becomes instinct once you notice the phrasing: any question containing 'running', 'previous', 'change since', 'top N within each…' is a signal. Aggregates would collapse needed rows; windows preserve them.",
            "Frame choice matters subtly: ROWS vs RANGE affects running-total behavior around ties and repeated values. Test edge cases with tiny hand-made tables before trusting results on production volumes.",
          ],
          resources: [
            { title: "Window Functions guide", url: "https://mode.com/sql-tutorial/sql-window-functions/", source: "Mode Analytics" },
            { title: "Advanced SQL — Kaggle Learn", url: "https://www.kaggle.com/learn/advanced-sql", source: "Kaggle" },
          ],
          practice:
            "Classic ladder on Chinook: number invoices per customer chronologically (ROW_NUMBER), pull each customer's latest invoice and its total, compute month-over-month revenue change using LAG, and produce a cumulative yearly sales curve. Bonus: employees ranked by sales per region with DENSE_RANK — explain how ties differ from ROW_NUMBER.",
          jobMarket:
            "Window questions dominate mid-level analyst screens: 'second-highest sale per store', 'month-over-month growth' — near-verbatim asks. Fluent OVER (PARTITION BY ...) usage separates 'can write SELECT' candidates from hireable ones.",
        },
      ],
    },
    {
      slug: "statistics-and-python-for-analysis",
      number: 3,
      title: "Statistics & Python for Analysis",
      level: "Intermediate",
      description:
        "Descriptive stats, distributions and correlation pitfalls — then pandas and visualization to deliver full analyses.",
      units: [
        {
          slug: "descriptive-statistics-distributions",
          title: "Descriptive Statistics & Distributions",
          summary:
            "Mean vs median, spread, outliers, distributions — summarizing data without lying with it.",
          explainer: [
            "Every distribution has three stories: center (mean/median), spread (standard deviation, quartiles) and shape (skew, modality). The mean alone is a lie when data is skewed — one billionaire walks into a bar and the average patron is wealthy while nobody's income changed. Median with IQR is the honest summary for skewed money-like data.",
            "Outliers are decisions, not accidents: investigate first (data error? genuine extreme?), handle deliberately, disclose always. Removing them silently to prettify charts is how analysts get caught.",
            "Correlation measures linear association but invites two famous fallacies: correlation ≠ causation, and small samples manufacture drama. Confounders ('ice cream sales correlate with drownings') mean behind-the-scenes variables drive both; only experiments or careful design can support causal claims.",
            "Sampling underlies everything: you estimate populations from samples, and every statistic carries uncertainty. A grasp of standard error beats memorizing formulas — it tells you which differences between groups are real signal versus noise.",
          ],
          resources: [
            { title: "OpenIntro Statistics (free book)", url: "https://www.openintro.org/book/os/", source: "OpenIntro" },
            { title: "Khan Academy Statistics & Probability", url: "https://www.khanacademy.org/math/statistics-probability", source: "Khan Academy" },
          ],
          practice:
            "Take any real dataset (sales, salaries, housing): compute mean/median/mode plus std/quantiles, identify skew visually with histograms and boxplots, find outliers, investigate whether they're errors or truth. Write five bullet summaries a non-technical manager would understand — no jargon.",
          jobMarket:
            "'How would you check if this metric change is significant?' and spotting misleading averages appear in analyst interviews constantly. Business stakeholders probe whether your numbers mislead — statistics fluency protects both insights and reputation.",
        },
        {
          slug: "pandas-foundations",
          title: "Pandas Foundations",
          summary:
            "DataFrames as the Swiss-army knife: filtering, groupby, merging and reshaping — SQL thinking in Python form.",
          explainer: [
            "Pandas gives you SQL's power inside Python: DataFrames are tables, filter/groupby/join mirror WHERE/GROUP BY/JOIN. If you came through the SQL module, most methods will feel familiar — df[df.col > x] is WHERE, df.groupby('city').sum() is GROUP BY, merge() is JOIN.",
            "The groupby-split-apply-combine pattern is the heart of analysis work: split rows by key, apply an aggregation or transformation per piece, recombine. Practically all of business reporting reduces to fluent variations of this one idea.",
            "Know the rough edges early: chained indexing causes SettingWithCopyWarning havoc (use .loc), dtypes silently turn numbers into strings ('object') ruining math, dates need explicit parsing. Reading .info() and .describe() before anything else is the professional habit.",
            "Reshaping completes the toolkit — pivot/melt convert wide↔long forms because plotting libraries, databases and humans each prefer different shapes of the same data.",
          ],
          resources: [
            { title: "pandas Getting Started tutorials", url: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html", source: "pandas official docs" },
            { title: "Kaggle Learn — Pandas", url: "https://www.kaggle.com/learn/pandas", source: "Kaggle" },
          ],
          practice:
            "Re-run your SQL module exercises in pandas on the same dataset: filters, joins (merge), aggregations and top-N-per-group. Cross-check answers against your SQL results column by column — where they disagree, find out why (dtype! nulls!). Deliverable: a notebook showing parity between SQL and pandas results.",
          jobMarket:
            "Python/pandas appears in nearly every mid-and-above analyst JD. Take-home tasks are overwhelmingly 'notebook + dataset' formats: clean, analyze, chart, conclude. Cleanliness and narrative structure count as much as code cleverness.",
        },
        {
          slug: "visualization-and-storytelling",
          title: "Visualization & Data Storytelling",
          summary:
            "Charts that answer questions, dashboards that don't deceive, and structuring findings so people act.",
          explainer: [
            "A visualization is an argument made visible. Every chart choice encodes claims: bar length implies magnitude comparisons, line implies trend over ordered time, scatter implies relationship. Picking form after message — not before — keeps charts honest and useful.",
            "The classic distortions are well-documented: truncated y-axes exaggerating changes, pie charts hiding proportions beyond four slices, dual axes inventing relationships. Standard practice: zero-baseline bars, consistent scales, direct labels over legends.",
            "Structure communication like an executive memo: headline finding first ('Revenue dropped 12% in Q3, driven by churned mid-market accounts'), then evidence chart by chart, then recommendation. Titles stating conclusions ('Churn doubled in August') beat labels describing content ('Monthly churn rates').",
            "Dashboards earn recurring value when tied to decisions: every tile should trigger an action if its number crosses a threshold. Cute-but-unused metrics decay into wallpaper — curate ruthlessly.",
          ],
          resources: [
            { title: "Data Visualization course materials", url: "https://kieranhealy.org/publications/dataviz/", source: "Kieran Healy" },
            { title: "Storytelling with Data (blog)", url: "http://www.storytellingwithdata.com/blog", source: "SWD" },
            { title: "Matplotlib tutorials", url: "https://matplotlib.org/stable/tutorials/index.html", source: "Matplotlib" },
          ],
          practice:
            "Capstone mini-project: take your cleaned dataset from module 1, ask three real questions, answer them with pandas + matplotlib/seaborn charts, and assemble a single-page report (headline → three chart sections → recommendation). Bonus: build a dashboard version in a free BI tool (Looker Studio/Metabase) from the same data.",
          jobMarket:
            "Final-round analytics interviews often require presenting a portfolio project to non-technical interviewers — clarity of story decides offers more than model complexity. Publicly posting write-ups builds exactly this muscle and doubles as a portfolio.",
        },
      ],
    },
  ],
};

const networkingSecurity: Course = {
  slug: "networking-security",
  title: "Networking & Security",
  discipline: "Networking & Security",
  tagline:
    "How packets actually move — and how attackers (and defenders) think about every layer.",
  description:
    "From IP addresses and subnetting to protocols, firewalls and security fundamentals — the shared backbone for network engineers, sysadmins, DevOps and security roles.",
  standards: [
    "CompTIA Network+ (N10-008) exam objectives",
    "CompTIA Security+ (SY0-701) exam objectives",
    "Computer Networking: A Top-Down Approach (Kurose & Ross)",
    "OWASP Top Ten & CIS Critical Security Controls",
  ],
  modules: [
    {
      slug: "networking-fundamentals",
      number: 1,
      title: "Networking Fundamentals",
      level: "Beginner",
      description:
        "IP addressing, subnetting and the journey of a packet — the language every infrastructure role speaks.",
      units: [
        {
          slug: "ip-addressing-and-subnetting",
          title: "IP Addressing & Subnetting",
          summary:
            "IPv4 structure, private vs public ranges, CIDR notation and slicing networks with subnet masks.",
          explainer: [
            "An IPv4 address is 32 bits written as four octets (192.168.1.10), and every address is really two numbers packed together: the network portion (which neighborhood) and the host portion (which house). The subnet mask is the boundary marker deciding where one ends and the other begins.",
            "CIDR notation (/24, /16, /27) replaces memorizing mask formats: the number is simply how many leading bits are network. Each borrowed bit doubles the number of subnets and halves the hosts per subnet — the whole skill is bit arithmetic done calmly. A /26 gives 64 addresses, of which 62 are usable (network and broadcast reserved).",
            "Private ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) are free to use internally but not routable on the internet — NAT translates them at the edge. Recognizing an address as private/public, loopback (127.0.0.1) or APIPA (169.254.x.x meaning 'DHCP failed') is instant diagnostics.",
            "IPv6 exists because IPv4's 4.3 billion addresses ran out. Its 128-bit space and hexadecimal shorthand feel alien until you realize the concepts — prefixes instead of masks, link-local instead of APIPA — map one-to-one onto what you already know.",
          ],
          resources: [
            { title: "Practical Networking — Subnetting series", url: "https://www.practicalnetworking.net/series/packet-traveling/packet-traveling/", source: "Practical Networking" },
            { title: "Subnetting practice questions", url: "https://subnettingpractice.com/", source: "SubnettingPractice.com" },
          ],
          practice:
            "On paper only: given 192.168.10.0/24, carve it into 6 subnets of equal size — write each subnet's network address, usable range and broadcast. Then: does 10.4.7.23/16 belong to the same subnet as 10.4.200.1/16? Finally verify your answers with an online subnet calculator and reconcile any misses.",
          jobMarket:
            "Subnetting questions appear in virtually every network, sysadmin and cloud interview — AWS/Azure VPCs are subnets with a dashboard on top. Speed here (2-3 minutes per problem) is a hiring filter.",
        },
        {
          slug: "how-packets-travel",
          title: "How Packets Travel",
          summary:
            "MAC vs IP, ARP, routing, DNS and NAT — following one request across the internet.",
          explainer: [
            "Two addresses cooperate on every hop: MAC addresses deliver frames between directly-connected devices (change at every hop), IP addresses identify the endpoints end-to-end (never change). ARP bridges the two: 'who has 192.168.1.1? tell me your MAC' — resolved before any packet leaves your machine.",
            "Routing is hop-by-hop decision-making: each router reads the destination IP, consults its routing table (longest prefix match wins), and forwards toward the next hop. Default gateway is simply 'the router to ask when the destination isn't in my subnet'.",
            "DNS translates names to addresses through a hierarchy: resolver cache → local DNS → root → TLD → authoritative. TTL caching explains both why lookups are fast and why DNS changes propagate slowly.",
            "NAT lets a household or office share one public IP: the router rewrites source ports and remembers the mapping, so reply packets find their way back. It's also why you can't easily host a server from home without port forwarding.",
          ],
          resources: [
            { title: "Computer Networking: A Top-Down Approach (companion site)", url: "https://gaia.cs.umass.edu/kurose_ross/ppt.php", source: "Kurose & Ross" },
            { title: "Networking video series", url: "https://www.youtube.com/playlist?list=PLIFyRwBY_4bRLmKfP1vnZAQati8EFLUv4", source: "Practical Networking (YouTube)" },
          ],
          practice:
            "On your own machine: run ipconfig /ifconfig and identify each field (IP, mask, gateway, DNS). Then trace one real web request — nslookup the domain, tracert to it, and explain every hop category (your router, ISP, backbone, destination). Bonus: run arp -a and explain each entry.",
          jobMarket:
            "'Walk me through what happens when a packet leaves your laptop' is a standard sysadmin/network interview opener. Troubleshooting L1-L3 (cable → IP → DNS → gateway) systematically is the daily workflow of NOC and support roles.",
        },
      ],
    },
    {
      slug: "protocols-and-services",
      number: 2,
      title: "Protocols & Services",
      level: "Beginner",
      description:
        "TCP/UDP, the ports that run the internet, DHCP, and reading traffic with real tools.",
      units: [
        {
          slug: "tcp-udp-and-ports",
          title: "TCP, UDP & Ports",
          summary:
            "Reliable vs fire-and-forget transport, the handshake, and how port numbers multiplex connections.",
          explainer: [
            "TCP gives you reliability: the three-way handshake (SYN → SYN-ACK → ACK) opens a connection, sequence numbers detect loss, retransmissions repair it. UDP gives you speed and simplicity: fire packets, hope they arrive — perfect for video calls, gaming and DNS lookups where a late packet is worse than a lost one.",
            "Ports let one machine run thousands of conversations at once: the 4-tuple (source IP, source port, dest IP, dest port) uniquely identifies each connection. Well-known ports are vocabulary: 80/443 web, 22 SSH, 53 DNS, 3389 RDP, 3306 MySQL, 5432 Postgres.",
            "Connection states are diagnostic gold: SYN_SENT means you're waiting for a reply (firewall on the far side?), TIME_WAIT piles up after bursts of short connections, CLOSE_WAIT stuck forever usually means your application forgot to close a socket.",
            "Encapsulation is the story arc of every byte: data → TCP segment → IP packet → Ethernet frame, with each layer adding then stripping its header. Understanding this stack is what makes packet captures readable.",
          ],
          resources: [
            { title: "Wireshark official documentation", url: "https://www.wireshark.org/docs/", source: "Wireshark Foundation" },
            { title: "UDP vs TCP video explanation", url: "https://www.youtube.com/watch?v=x3ZO4clLoDc", source: "PowerCert Animated Videos" },
          ],
          practice:
            "Capture your own traffic with Wireshark: visit a website and find the full TCP handshake, one HTTP request (or TLS ClientHello if HTTPS), and DNS query. Filter with tcp.port == 443 and dns. Then open a terminal, run netstat -an, and identify one ESTABLISHED connection end-to-end.",
          jobMarket:
            "Wireshark literacy and port knowledge are listed directly in NOC, network engineer and security analyst postings. 'Which tool would you use to prove the app server is receiving packets?' — capture-based answers impress.",
        },
        {
          slug: "dhcp-dns-and-core-services",
          title: "DHCP, DNS & Core Services",
          summary:
            "The services that make networks self-configuring and human-usable — and what breaks when they fail.",
          explainer: [
            "DHCP hands out identity: a new device broadcasts a discover, a server offers an IP + mask + gateway + DNS (the 'lease'), and the device accepts. When troubleshooting starts with 'no internet', the first question is always 'did DHCP give you a valid address — or a 169.254 APIPA self-assignment?'",
            "DNS deserves respect proportional to its invisibility: records (A, AAAA, CNAME, MX, TXT) form a distributed database, and every lookup walks a hierarchy with caching at each level. Most 'the site is down' tickets are actually 'DNS is pointing at the old server until TTL expires'.",
            "Running these services teaches the universal pattern of infrastructure: a config file declaring behavior, a daemon consuming it, logs proving what happened, and ports that must be reachable. Whether the daemon is nginx, DNS or DHCP, the debugging rhythm is identical.",
            "Time (NTP) is the quiet dependency: certificates validate against clock skew, logs correlate by timestamp, databases order by it. One drift-skewed server can poison an entire investigation.",
          ],
          resources: [
            { title: "Cloudflare — What is DNS?", url: "https://www.cloudflare.com/learning/dns/what-is-dns/", source: "Cloudflare Learning Center" },
            { title: "RFC 2131 — Dynamic Host Configuration Protocol", url: "https://datatracker.ietf.org/doc/html/rfc2131", source: "IETF" },
          ],
          practice:
            "Set up a home-lab VM (VirtualBox/Proxmox): configure a static IP manually, then run a DHCP server for a second VM and confirm it leases correctly. Point one VM at a custom DNS server and create an A-record for a fake domain — then dig/nslookup it and trace which server answered.",
          jobMarket:
            "Home-lab evidence of running real services dominates IT-support and junior sysadmin interviews. 'Tell me about something you broke and fixed' answered with your own DHCP/DNS stories beats certifications alone.",
        },
      ],
    },
    {
      slug: "security-fundamentals",
      number: 3,
      title: "Security Fundamentals",
      level: "Intermediate",
      description:
        "Thinking like an attacker: the CIA triad, firewalls, encryption, common attacks and layered defense.",
      units: [
        {
          slug: "cia-triad-and-threat-modeling",
          title: "The CIA Triad & Threat Modeling",
          summary:
            "Confidentiality, integrity, availability — and asking 'who would want what, and how?' before designing defenses.",
          explainer: [
            "Every security control serves one or more of three goals: confidentiality (only authorized eyes), integrity (data isn't silently altered), availability (systems answer when needed). Naming which leg an attack breaks turns vague worry into engineering: ransomware is an availability attack, a database leak is confidentiality, a tampered invoice is integrity.",
            "Threat modeling is the professional habit: identify assets worth stealing, enumerate who might want them (external criminals, insiders, competitors, opportunists), list entry points, then prioritize defenses by likelihood × impact. Security without this is buying random locks for random doors.",
            "Authentication (who you are), authorization (what you may do) and accounting (what you did) — the AAA triple — structure every access system. Passwords prove identity badly on their own, which is why MFA (something you have/are in addition to something you know) is the single highest-value upgrade in most orgs.",
            "The weakest link is reliably human: phishing outperforms technical exploits because it's cheaper. Security awareness, least-privilege access and audit trails are controls every bit as technical as firewalls — they just target the wetware layer.",
          ],
          resources: [
            { title: "OWASP Top Ten", url: "https://owasp.org/www-project-top-ten/", source: "OWASP Foundation" },
            { title: "CIS Critical Security Controls", url: "https://www.cisecurity.org/controls", source: "Center for Internet Security" },
          ],
          practice:
            "Threat-model something you own: your home network or a small web app you've built. Write one page — assets, adversaries, entry points, existing controls, top 5 risks ranked, and one concrete mitigation per risk. Reuse this document in interviews; it demonstrates security thinking better than any buzzword list.",
          jobMarket:
            "Security interviews open with frameworks, not tools: 'how would you secure X?' Reward goes to candidates who start with assets and adversaries rather than jumping to product names. Security+ covers exactly this vocabulary.",
        },
        {
          slug: "firewalls-encryption-vpn",
          title: "Firewalls, Encryption & VPNs",
          summary:
            "Filtering traffic, symmetric vs asymmetric crypto, TLS in motion, and tunneling into private networks.",
          explainer: [
            "Firewalls enforce policy at boundaries: packet filters decide by IP/port, stateful firewalls track whole connections, and modern 'next-gen' boxes add application awareness. The universal rules hold regardless of generation: default-deny inbound, allow only what a documented service needs, log everything else.",
            "Symmetric encryption (AES) is fast but requires sharing a secret; asymmetric (RSA/ECC) solves sharing via keypairs but is slow. Every secure protocol, TLS included, is the hybrid: asymmetric handshake to agree on a session key, symmetric bulk encryption after.",
            "TLS is asymmetric crypto plus identity proof: certificates chain to trusted authorities, so 'https' means (1) encrypted, (2) you're really talking to who the name claims, (3) tamper-evident. Expired/mismatched certificates should halt you, not be clicked through.",
            "VPNs are tunnels with policies: traffic is encrypted and routed so remote devices behave as if inside the private network. WireGuard's lesson is that modern crypto can be simpler and faster — but a VPN is only as trustworthy as the devices hanging off its far end.",
          ],
          resources: [
            { title: "Cloudflare — What is TLS?", url: "https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/", source: "Cloudflare Learning Center" },
            { title: "Computerphile — Public Key Cryptography", url: "https://www.youtube.com/watch?v=GSIDS_lvRv4", source: "Computerphile" },
          ],
          practice:
            "Inspect TLS hands-on: use your browser DevTools or openssl s_client -connect example.com:443 to view a real certificate — issuer, validity, SANs, cipher suite. Then configure a host firewall (ufw/Windows Firewall) to allow only ports 22/80/443 and prove with nmap scans that everything else is filtered.",
          jobMarket:
            "Directly testable in interviews: explain the TLS handshake, read a certificate, write a firewall rule. Cloud security roles add 'how would you segment a VPC?' — same concepts, different nouns. Security+ content maps here nearly one-to-one.",
        },
        {
          slug: "common-attacks-and-defense-in-depth",
          title: "Common Attacks & Defense in Depth",
          summary:
            "How real breaches actually happen — and layering controls so no single failure is fatal.",
          explainer: [
            "The greatest hits haven't changed in a decade: phishing for credentials, unpatched known vulnerabilities, SQL injection, misconfigured cloud storage, and credential stuffing against reused passwords. Defenders who internalize this list stop optimizing for movie-hacker scenarios.",
            "Injection in one lesson: user input is data until sloppy code treats it as instructions (SQL, shell, HTML). Parameterized queries and output encoding neutralize the entire class — which is why the OWASP Top Ten still opens with it.",
            "Defense in depth accepts breach as an assumption and layers costs in the attacker's path: patching and MFA outside, least-privilege and segmentation inside, encryption at rest beneath, immutable backups and monitoring behind. Each layer converts 'company-ending incident' into 'Tuesday afternoon'.",
            "Detection matters as much as prevention: centralized logs, alerts on anomalies, and a practiced incident response plan ('who do we call in the first 15 minutes?') decide whether intrusions become headlines or footnotes. Backups only count if you have tested a restore.",
          ],
          resources: [
            { title: "TryHackMe — learning paths", url: "https://tryhackme.com/", source: "TryHackMe" },
            { title: "OverTheWire: Bandit wargame", url: "https://overthewire.org/wargames/bandit/", source: "OverTheWire" },
          ],
          practice:
            "Play your first 10 Bandit levels (SSH, Linux basics, permissions, hidden files) — they teach attacker-style thinking on real systems. Then audit one of your own projects: run an nmap scan against it, check for default credentials, confirm dependencies are patched, and write down every finding with severity.",
          jobMarket:
            "Hands-on platforms (TryHackMe/HTB ranks) are now commonly listed in junior security analyst postings — an active profile is portfolio evidence. The attack-pattern vocabulary here maps directly to SOC analyst daily triage work.",
        },
      ],
    },
  ],
};

const databaseAdmin: Course = {
  slug: "databases-dba",
  title: "Databases & DBA",
  discipline: "Databases & DBA",
  tagline:
    "How data is stored, retrieved and kept safe — the craft behind every production system.",
  description:
    "From relational modeling and SQL mastery to indexing, backups, replication and performance tuning — the skills behind database administrator, backend engineer and data engineering roles.",
  standards: [
    "CMU 15-445 Database Systems (free lectures)",
    "PostgreSQL official documentation",
    "Use The Index, Luke (SQL indexing guide)",
    "Designing Data-Intensive Applications (Kleppmann)",
  ],
  modules: [
    {
      slug: "relational-foundations",
      number: 1,
      title: "Relational Foundations",
      level: "Beginner",
      description:
        "Tables, keys, relationships and normalization — how data is modeled so it stays correct at scale.",
      units: [
        {
          slug: "tables-keys-and-relationships",
          title: "Tables, Keys & Relationships",
          summary:
            "The mental model behind every relational database — and why keys are promises, not just columns.",
          explainer: [
            "A relational database is a set of tables where every row is uniquely addressable. The primary key is the promise that one value identifies exactly one row — get this wrong and every downstream join, foreign key and cache quietly corrupts.",
            "Foreign keys turn 'we hope the data is consistent' into 'the database guarantees it'. A foreign key constraint is cheaper than a bug report, which is why referencing integrity belongs in the schema, not just application code.",
            "One-to-many, many-to-many and one-to-one cover nearly every real relationship. Many-to-many always becomes a join table — orders/products, students/courses, users/roles. Recognizing the pattern is half of data modeling.",
            "Normalization (1NF → 3NF) is about giving every fact exactly one home. 'Update anomalies' — changing a customer's address in five rows and missing one — are what un-normalized data costs you.",
          ],
          resources: [
            { title: "CMU 15-445 — Database Systems", url: "https://15445.courses.cs.cmu.edu/", source: "CMU" },
            { title: "PostgreSQL Tutorial — basics", url: "https://www.postgresqltutorial.com/", source: "PostgreSQLTutorial" },
          ],
          practice:
            "Design a schema for a library system: books, members, loans, fines. Draw every table, pick primary keys, add foreign keys, and resolve the book/author many-to-many with a join table. Then write the CREATE TABLE statements with constraints and run them in a free Postgres instance.",
          jobMarket:
            "'Explain your schema decisions' is a standard backend interview question. Candidates who can justify a join table or explain why a FK constraint matters sound like engineers; candidates who guess sound like tutorial-followers.",
        },
        {
          slug: "normalization-and-modeling",
          title: "Normalization & Data Modeling",
          summary:
            "When to split tables, when to denormalize — modeling for both correctness and read speed.",
          explainer: [
            "Normal forms are guidelines, not religion. 3NF kills update anomalies; stopping there keeps most OLTP schemas sane. Going further (BCNF and up) has diminishing returns in real systems.",
            "Denormalization is a deliberate read-speed tradeoff: duplicating data you update rarely to avoid an expensive join you run constantly. Every denormalization needs an answer to 'who keeps the copies in sync?'",
            "OLTP vs OLAP shapes everything: transactional systems favor normalized rows and fast writes; analytics favors wide, denormalized tables and fast scans. Tools follow the workload — Postgres for OLTP, columnar warehouses for OLAP.",
            "ER diagrams are communication tools: a box-and-line sketch that lets product, engineering and DBA argue about the same reality before a single migration ships.",
          ],
          resources: [
            { title: "Use The Index, Luke", url: "https://use-the-index-luke.com/", source: "UseTheIndexLuke" },
            { title: "dbdiagram.io — free ER diagram tool", url: "https://dbdiagram.io/", source: "dbdiagram" },
          ],
          practice:
            "Take your library schema and deliberately denormalize one part (e.g. cache a book's current loan status onto the book row). Document what application logic must now maintain consistency, and what queries got faster. This tradeoff narrative is exactly what senior interviews probe.",
          jobMarket:
            "Data modeling appears in DBA, backend and data-engineer interviews alike. Portfolio repos that include a schema diagram plus a written 'normalization decisions' README stand out immediately.",
        },
      ],
    },
    {
      slug: "sql-mastery",
      number: 2,
      title: "SQL Mastery",
      level: "Intermediate",
      description:
        "Joins, aggregation, window functions and query plans — SQL as a power tool, not a vocabulary test.",
      units: [
        {
          slug: "joins-aggregation-and-sets",
          title: "Joins, Aggregation & Set Logic",
          summary:
            "The queries that answer real business questions — and the NULL traps that break them.",
          explainer: [
            "INNER JOIN keeps matching rows; LEFT JOIN keeps everything from the left even without a match. Most 'why is my count wrong?' bugs are a join type chosen by vibes instead of intent.",
            "NULL is 'unknown', not zero or empty string. NULL never equals anything — including itself — which is why COUNT(column) skips NULLs and why NOT IN with a NULL silently returns nothing.",
            "GROUP BY collapses rows; every selected column must be either grouped or aggregated. HAVING filters groups after aggregation, WHERE filters rows before — confusing them is a classic beginner error.",
            "UNION deduplicates, UNION ALL doesn't (and is faster). CTEs (WITH clauses) turn unreadable nested queries into named, ordered steps — readability is a production requirement.",
          ],
          resources: [
            { title: "SQLBolt — interactive lessons", url: "https://sqlbolt.com/", source: "SQLBolt" },
            { title: "PostgreSQL Exercises", url: "https://pgexercises.com/", source: "PGExercises" },
          ],
          practice:
            "Complete all of pgexercises.com. Then, against your library schema, write: top-5 members by fines owed (with zero-fine members included via LEFT JOIN), monthly loan counts for the past year, and members who borrowed both 'X' and 'Y' but never 'Z'.",
          jobMarket:
            "Live SQL screens are near-universal for DBA, analyst and backend roles. Speed on joins + GROUP BY + HAVING under time pressure is a hirable, demonstrable skill.",
        },
        {
          slug: "window-functions-and-plans",
          title: "Window Functions & Reading Query Plans",
          summary:
            "Rankings, running totals and the EXPLAIN output that tells you why a query is slow.",
          explainer: [
            "Window functions compute across a set of rows without collapsing them: ROW_NUMBER, RANK, running SUMs, LAG/LEAD for period-over-period comparisons. They replace entire application-side loops with one declarative query.",
            "PARTITION BY is 'GROUP BY that doesn't squash rows' — ranking products within each category, or each user's latest order, become one-liners. The classic 'top-N per group' interview question is a window function.",
            "EXPLAIN ANALYZE is the DBA's stethoscope: it shows the actual execution plan — seq scans, index scans, join algorithms, row estimates. Reading a plan turns 'the query is slow' into 'this filter has no index'.",
            "Row estimate skew (planner expects 10 rows, gets 10 million) usually means stale statistics. ANALYZE/VACUUM are maintenance, not chores — the planner is only as good as the stats it's fed.",
          ],
          resources: [
            { title: "Window Functions — Postgres docs", url: "https://www.postgresql.org/docs/current/tutorial-window.html", source: "PostgreSQL" },
            { title: "explain.dalibo.com — visualize plans", url: "https://explain.dalibo.com/", source: "Dalibo" },
          ],
          practice:
            "Write a query ranking each member's loans by date using ROW_NUMBER, and one showing running monthly revenue with a window SUM. Then take your slowest query, run EXPLAIN ANALYZE, paste the plan into explain.dalibo.com, and fix the bottleneck (usually a missing index).",
          jobMarket:
            "'Walk me through a slow query you fixed' is a favorite senior question. Having a before/after EXPLAIN plan in your portfolio answers it with evidence instead of adjectives.",
        },
      ],
    },
    {
      slug: "operations-and-reliability",
      number: 3,
      title: "Operations & Reliability",
      level: "Advanced",
      description:
        "Indexes, transactions, backups, replication and tuning — keeping production data safe and fast.",
      units: [
        {
          slug: "indexes-transactions-and-acid",
          title: "Indexes, Transactions & ACID",
          summary:
            "B-trees, isolation levels and why 'it worked in dev' fails under concurrent production load.",
          explainer: [
            "An index is a sorted lookup structure (usually a B-tree) that turns a full-table scan into a targeted search. It makes reads faster, writes slightly slower, and costs storage — indexing is a budget, not a default.",
            "Composite index column order matters enormously: an index on (last_name, first_name) serves queries on last_name, but not on first_name alone. 'Leftmost prefix' is the rule most self-taught developers learn the hard way.",
            "ACID is the contract: Atomicity (all-or-nothing), Consistency (rules always hold), Isolation (concurrent transactions don't trample each other), Durability (committed data survives crashes). Transactions exist so multi-step changes can't half-happen.",
            "Isolation levels trade correctness for concurrency: READ COMMITTED is the common default; SERIALIZABLE is safest and slowest; phenomena like dirty reads and phantom reads name exactly what each level lets slide.",
          ],
          resources: [
            { title: "Use The Index, Luke — indexing", url: "https://use-the-index-luke.com/", source: "UseTheIndexLuke" },
            { title: "CMU 15-445 — Concurrency Control", url: "https://15445.courses.cs.cmu.edu/", source: "CMU" },
          ],
          practice:
            "Deliberately break things: run two concurrent transactions that both decrement the same stock balance without proper isolation and observe the lost update. Then fix it with SELECT ... FOR UPDATE or SERIALIZABLE isolation, and write up what you saw.",
          jobMarket:
            "Concurrency bugs are interview gold: questions like 'two users buy the last item simultaneously — what happens?' separate candidates who've operated databases from those who've only queried them.",
        },
        {
          slug: "backup-replication-and-tuning",
          title: "Backup, Replication & Tuning",
          summary:
            "The DBA's real job: assuming failure, and proving your restore works before you need it.",
          explainer: [
            "A backup you've never restored is a hope, not a backup. The 3-2-1 rule (three copies, two media, one offsite) plus scheduled restore drills is the difference between an incident and a career-ending event.",
            "Full, differential and incremental backups trade recovery time against storage. Point-in-time recovery (WAL archiving in Postgres, binlog in MySQL) lets you rewind to 30 seconds before the fat-fingered DROP TABLE.",
            "Replication serves two masters: high availability (a standby takes over when the primary dies) and read scaling (offload reports to replicas). Async replication risks replication lag — 'I updated it, where did it go?' — and failover always involves data-loss tradeoffs.",
            "Performance tuning is a loop, not an event: measure (pg_stat_statements, slow query log), fix the biggest offender (index, query rewrite, config), re-measure. Connection pooling (PgBouncer), memory settings and vacuum tuning come after the query-level wins.",
          ],
          resources: [
            { title: "PostgreSQL Backup & Restore docs", url: "https://www.postgresql.org/docs/current/backup.html", source: "PostgreSQL" },
            { title: "pg_stat_statements — query stats", url: "https://www.postgresql.org/docs/current/pgstatstatements.html", source: "PostgreSQL" },
          ],
          practice:
            "Spin up Postgres in Docker, load sample data (pagila), take a base backup with pg_basebackup, insert new rows, then use PITR to restore to a timestamp between them — proving you recovered the pre-insert state. Script it end-to-end and put it on GitHub.",
          jobMarket:
            "Restore drills, replication setups and tuning write-ups are the strongest DBA portfolio pieces that exist — they demonstrate exactly the on-call skills companies pay for, and almost no junior candidates have them.",
        },
      ],
    },
  ],
};

export const courses: Course[] = [
  csFundamentals,
  softwareEngineering,
  dataAnalytics,
  networkingSecurity,
  databaseAdmin,
];

export const disciplines = [
  {
    slug: "computer-science",
    name: "Computer Science Fundamentals",
    icon: "🧠",
    blurb: "DSA, algorithms, how computers work — the shared backbone of every tech career.",
    status: "live" as const,
  },
  {
    slug: "software-engineering",
    name: "Software Engineering",
    icon: "⚙️",
    blurb: "Fullstack web development, testing, architecture, clean code.",
    status: "live" as const,
  },
  {
    slug: "data-analytics",
    name: "Data Analytics",
    icon: "📊",
    blurb: "SQL, spreadsheets, statistics, Python for analysis, BI tools.",
    status: "live" as const,
  },
  {
    slug: "networking-security",
    name: "Networking & Security",
    icon: "🌐",
    blurb: "TCP/IP, subnetting, protocols, security fundamentals.",
    status: "live" as const,
  },
  {
    slug: "database-administration",
    name: "Databases & DBA",
    icon: "🗄️",
    blurb: "SQL mastery, normalization, indexing, backups, performance tuning.",
    status: "live" as const,
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getUnit(
  courseSlug: string,
  unitSlug: string
): { course: Course; module: Module; unit: Unit } | undefined {
  const course = getCourse(courseSlug);
  if (!course) return undefined;
  for (const mod of course.modules) {
    const unit = mod.units.find((u) => u.slug === unitSlug);
    if (unit) return { course, module: mod, unit };
  }
  return undefined;
}