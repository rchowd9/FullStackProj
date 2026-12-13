import { NextResponse } from 'next/server';

const quests = [
  {
    id: 'mobile-kotlin-null-safety',
    title: 'Null-Safe Navigation',
    difficulty: 'Beginner',
    xp: 160,
    category: 'Mobile Development',
    concept: 'Kotlin Null Safety',
    prompt: 'A Kotlin API returns a nullable profile. Which approach safely reads its display name and provides a fallback when the profile or name is null?',
    choices: ['profile!!.name ?: "Guest"', 'profile?.name ?: "Guest"', 'profile.name ?? "Guest"', 'profile?.name!!'],
    correctAnswer: 'profile?.name ?: "Guest"',
    explanation: 'Kotlin’s safe-call operator skips property access when the receiver is null, and the Elvis operator supplies a fallback for a null result.',
    choiceExplanations: {
      'profile!!.name ?: "Guest"': 'The not-null assertion can throw before the fallback is evaluated.',
      'profile?.name ?: "Guest"': 'Correct. The safe call handles a nullable profile and the Elvis operator handles a nullable name.',
      'profile.name ?? "Guest"': 'Kotlin does not use ??, and direct property access is unsafe if profile is null.',
      'profile?.name!!': 'The not-null assertion can still throw when either profile or name is null.',
    },
  },
  {
    id: 'mobile-kotlin-coroutines',
    title: 'Keep the UI Responsive',
    difficulty: 'Intermediate',
    xp: 300,
    category: 'Mobile Development',
    concept: 'Kotlin Coroutines',
    prompt: 'An Android screen must fetch data without blocking the UI and then render the result. Which coroutine approach is best?',
    choices: ['Run the network request on the main thread', 'Launch work in a lifecycle-aware scope, use an IO dispatcher for the request, then update UI state on the main dispatcher', 'Start an unmanaged thread for every request', 'Use runBlocking inside the click handler'],
    correctAnswer: 'Launch work in a lifecycle-aware scope, use an IO dispatcher for the request, then update UI state on the main dispatcher',
    explanation: 'A lifecycle-aware coroutine scope cancels work with its owner, while dispatcher selection keeps blocking I/O off the UI thread and UI updates on the main thread.',
    choiceExplanations: {
      'Run the network request on the main thread': 'Network work can block rendering and cause an unresponsive-app error.',
      'Launch work in a lifecycle-aware scope, use an IO dispatcher for the request, then update UI state on the main dispatcher': 'Correct. This keeps I/O off the main thread, safely updates the UI, and ties cancellation to the screen lifecycle.',
      'Start an unmanaged thread for every request': 'Unmanaged threads complicate cancellation and can outlive the screen.',
      'Use runBlocking inside the click handler': 'runBlocking blocks the caller, which would freeze the UI while the request runs.',
    },
  },
  {
    id: 'mobile-kotlin-collections',
    title: 'Transform a Score List',
    difficulty: 'Beginner',
    xp: 180,
    category: 'Mobile Development',
    concept: 'Kotlin Collections',
    prompt: 'What value does this Kotlin collection pipeline return?',
    code: 'listOf(70, 84, 92)\n  .filter { it >= 80 }\n  .map { it + 5 }',
    choices: ['[89, 97]', '[75, 89, 97]', '[84, 92]', '[70, 84, 92, 5]'],
    correctAnswer: '[89, 97]',
    explanation: 'filter keeps only scores of at least 80, producing [84, 92]. map then adds 5 to each value, resulting in [89, 97].',
    choiceExplanations: {
      '[89, 97]': 'Correct. Filtering removes 70, and mapping adds 5 to both remaining scores.',
      '[75, 89, 97]': 'The filter runs before map, so the score of 70 is removed rather than increased to 75.',
      '[84, 92]': 'These are the values after filtering but before the map transformation adds 5.',
      '[70, 84, 92, 5]': 'map transforms each retained value; it does not append 5 to the collection.',
    },
  },
  {
    id: 'mobile-kotlin-data-class-copy',
    title: 'Copy a Data Class',
    difficulty: 'Beginner',
    xp: 200,
    category: 'Mobile Development',
    concept: 'Kotlin Data Classes',
    prompt: 'What does `updated` contain after this Kotlin code runs?',
    code: 'data class User(val name: String, val score: Int)\n\nval original = User("Mia", 12)\nval updated = original.copy(score = 15)',
    choices: ['User(name=Mia, score=15)', 'User(name=Mia, score=12)', 'User(name=null, score=15)', 'The code does not compile because data classes cannot be copied'],
    correctAnswer: 'User(name=Mia, score=15)',
    explanation: 'A data class generates a copy function with named parameters. Passing score = 15 replaces only the score, while name is copied from the original.',
    choiceExplanations: {
      'User(name=Mia, score=15)': 'Correct. copy updates the score while retaining the original name.',
      'User(name=Mia, score=12)': 'The copy call explicitly overrides score with 15.',
      'User(name=null, score=15)': 'The name is a non-null property and is copied from the original instance.',
      'The code does not compile because data classes cannot be copied': 'Kotlin data classes generate a copy function for this purpose.',
    },
  },
  {
    id: 'mobile-ios-swiftui-state',
    title: 'SwiftUI State Ownership',
    difficulty: 'Intermediate',
    xp: 320,
    category: 'Mobile Development',
    concept: 'SwiftUI State',
    prompt: 'A child SwiftUI view needs to edit a value owned by its parent. Which approach keeps one source of truth?',
    choices: ['Create a separate @State copy in the child', 'Pass the value as a constant and mutate it locally', 'Pass a @Binding from the parent-owned @State', 'Store the value in a global variable'],
    correctAnswer: 'Pass a @Binding from the parent-owned @State',
    explanation: 'A binding gives the child read/write access to state owned by its parent without creating a second source of truth.',
    choiceExplanations: {
      'Create a separate @State copy in the child': 'A separate state value can drift out of sync with the parent.',
      'Pass the value as a constant and mutate it locally': 'A constant value cannot be mutated, and local mutation would not update the parent.',
      'Pass a @Binding from the parent-owned @State': 'Correct. The parent remains the source of truth while the child can read and write through the binding.',
      'Store the value in a global variable': 'Global mutable state obscures ownership and makes updates harder to reason about.',
    },
  },
  {
    id: 'systems-incident-budget',
    title: 'Incident Budget',
    difficulty: 'Advanced',
    xp: 620,
    category: 'System Design',
    concept: 'Reliability Engineering',
    prompt: 'Your checkout API has a 99.95% monthly availability target. A deploy is ready, but its error budget is already exhausted. What is the most responsible next move?',
    choices: ['Ship immediately because the target is only an average', 'Pause the feature deploy and prioritize reliability work', 'Delete the availability target', 'Add retries to every client without measuring impact'],
    correctAnswer: 'Pause the feature deploy and prioritize reliability work',
    explanation: 'An exhausted error budget signals that reliability is below the agreed service level. Feature work should pause while the team restores the budget and learns from the incidents.',
    choiceExplanations: {
      'Ship immediately because the target is only an average': 'A monthly average still represents a user-facing reliability contract.',
      'Pause the feature deploy and prioritize reliability work': 'Correct. The error budget gives the team a concrete tradeoff between shipping and stability.',
      'Delete the availability target': 'Removing the measurement hides the problem instead of improving the service.',
      'Add retries to every client without measuring impact': 'Unbounded retries can amplify an outage and create a retry storm.',
    },
  },
  {
    id: 'security-session-replay',
    title: 'Replay Window',
    difficulty: 'Advanced',
    xp: 640,
    category: 'Cybersecurity',
    concept: 'Threat Modeling',
    prompt: 'A payment endpoint accepts a signed request containing a timestamp, but it does not remember request IDs. Which threat remains most plausible?',
    choices: ['A replay attack using a previously valid request', 'A SQL query becoming faster', 'A cache miss on a public asset', 'A compiler optimizing the signature'],
    correctAnswer: 'A replay attack using a previously valid request',
    explanation: 'A valid signature proves authenticity, but without freshness or request-id tracking, an attacker may resend a captured request.',
    choiceExplanations: {
      'A replay attack using a previously valid request': 'Correct. Nonces, timestamps with a narrow window, and idempotency records help close this gap.',
      'A SQL query becoming faster': 'Query speed is unrelated to whether a signed request can be reused.',
      'A cache miss on a public asset': 'Caching does not explain the security weakness in the payment endpoint.',
      'A compiler optimizing the signature': 'Compiler behavior does not make a captured valid request safe from reuse.',
    },
  },
  {
    id: 'distributed-queue-ordering',
    title: 'Queue Fork',
    difficulty: 'Advanced',
    xp: 660,
    category: 'Distributed Systems',
    concept: 'Message Delivery',
    prompt: 'Two workers process account events from a queue. An update can arrive twice and out of order. Which design best protects the final account balance?',
    choices: ['Make the handler idempotent and apply version checks', 'Trust network order and ignore duplicates', 'Retry forever until the queue is empty', 'Use a larger message payload'],
    correctAnswer: 'Make the handler idempotent and apply version checks',
    explanation: 'Idempotency makes duplicates harmless, while version checks reject stale events when delivery order is not guaranteed.',
    choiceExplanations: {
      'Make the handler idempotent and apply version checks': 'Correct. The consumer acknowledges the realities of at-least-once, unordered delivery.',
      'Trust network order and ignore duplicates': 'Distributed networks do not guarantee either property.',
      'Retry forever until the queue is empty': 'Retries do not repair stale ordering and can block progress.',
      'Use a larger message payload': 'More data does not establish ordering or duplicate safety.',
    },
  },
  {
    id: 'ml-drift-signal',
    title: 'Drift Signal',
    difficulty: 'Advanced',
    xp: 600,
    category: 'Machine Learning',
    concept: 'Production ML',
    prompt: 'A fraud model keeps its offline accuracy, but approval rates drop after a new product launch. Which investigation should come first?',
    choices: ['Compare production feature distributions with training data', 'Increase model depth immediately', 'Delete the newest training examples', 'Judge quality only from offline accuracy'],
    correctAnswer: 'Compare production feature distributions with training data',
    explanation: 'A product change can shift real-world inputs without changing the old benchmark. Feature and label drift checks reveal whether production no longer resembles training.',
    choiceExplanations: {
      'Compare production feature distributions with training data': 'Correct. Monitoring the input population tests the most likely production change first.',
      'Increase model depth immediately': 'A larger model can amplify the issue and skips diagnosis.',
      'Delete the newest training examples': 'Removing data without evidence can make the model less representative.',
      'Judge quality only from offline accuracy': 'Offline accuracy may remain stable while the live population changes.',
    },
  },
  {
    id: 'ai-agent-goal',
    title: 'Agent Intent',
    difficulty: 'Beginner',
    xp: 120,
    category: 'AI',
    concept: 'Agents',
    prompt: 'What is the primary goal of an AI agent?',
    choices: ['To store data only', 'To perform tasks toward a goal using available inputs', 'To replace all software engineers', 'To avoid using models entirely'],
    correctAnswer: 'To perform tasks toward a goal using available inputs',
    explanation: 'AI agents are designed to interpret context and act to accomplish a goal, often using tools or reasoning.'
  },
  {
    id: 'ai-search',
    title: 'Search Strategy',
    difficulty: 'Intermediate',
    xp: 240,
    category: 'AI',
    concept: 'Reasoning',
    prompt: 'Which approach is most associated with AI systems that reason over multiple steps before responding?',
    choices: ['One-shot lookup', 'Chain-of-thought style planning', 'Manual spreadsheet entry', 'Hard-coded HTML'],
    correctAnswer: 'Chain-of-thought style planning',
    explanation: 'Modern AI systems often break a problem into intermediate reasoning steps before giving a final answer.'
  },
  {
  id: 'ai-rl-policy',
  title: 'Reward Route',
  difficulty: 'Intermediate',
  xp: 260,
  category: 'AI',
  concept: 'Reinforcement Learning',
  prompt: 'In reinforcement learning, what does a policy represent?',
  choices: ['A set of labels', 'A mapping from states to actions', 'A database schema', 'A loss function'],
  correctAnswer: 'A mapping from states to actions',
  explanation: 'A policy defines how an agent chooses actions based on the current state.'
},
  {
    id: 'ml-supervised',
    title: 'Labeled Learning',
    difficulty: 'Beginner',
    xp: 150,
    category: 'Machine Learning',
    concept: 'Supervised Learning',
    prompt: 'Which type of machine learning relies on labeled examples during training?',
    choices: ['Unsupervised learning', 'Supervised learning', 'Data mining only', 'Rule-based scripting'],
    correctAnswer: 'Supervised learning',
    explanation: 'Supervised learning uses labeled inputs and outputs so the model learns a mapping from examples to target labels.'
  },
  {
    id: 'ml-overfitting',
    title: 'Bias vs Variance',
    difficulty: 'Advanced',
    xp: 500,
    category: 'Machine Learning',
    concept: 'Model Evaluation',
    prompt: 'What is the main issue when a model performs very well on training data but poorly on new data?',
    choices: ['Underfitting', 'Overfitting', 'Data leakage', 'Feature scaling'],
    correctAnswer: 'Overfitting',
    explanation: 'Overfitting happens when the model learns noise or memorizes the training set instead of generalizing to unseen examples.'
  },
  {
  id: 'ml-regularization',
  title: 'Penalty Power',
  difficulty: 'Advanced',
  xp: 500,
  category: 'Machine Learning',
  concept: 'Regularization',
  prompt: 'Why is regularization used in machine learning?',
  choices: ['To increase model size', 'To prevent overfitting by penalizing complexity', 'To remove all features', 'To guarantee perfect accuracy'],
  correctAnswer: 'To prevent overfitting by penalizing complexity',
  explanation: 'Regularization discourages overly complex models that memorize training data.'
},
  {
    id: 'mining-association',
    title: 'Pattern Mining',
    difficulty: 'Intermediate',
    xp: 270,
    category: 'Data Mining',
    concept: 'Association Rules',
    prompt: 'What is the goal of association rule mining?',
    choices: ['To generate executable code', 'To find frequent relationships among items in data', 'To compress images', 'To compare CPU speeds'],
    correctAnswer: 'To find frequent relationships among items in data',
    explanation: 'Association rule mining discovers patterns like “customers who buy A also often buy B.”'
  },
  {
    id: 'mining-dimensions',
    title: 'Feature Clutter',
    difficulty: 'Advanced',
    xp: 420,
    category: 'Data Mining',
    concept: 'Dimensionality Reduction',
    prompt: 'Why is dimensionality reduction useful in data mining?',
    choices: ['It creates more labels automatically', 'It reduces noise and makes high-dimensional data easier to analyze', 'It turns all data into binary form', 'It guarantees perfect predictions'],
    correctAnswer: 'It reduces noise and makes high-dimensional data easier to analyze',
    explanation: 'Dimensionality reduction helps simplify large feature spaces while preserving the important structure in the data.'
  },
  {
    id: 'ds-structure-choice',
    title: 'Structure Choice',
    difficulty: 'Intermediate',
    xp: 360,
    category: 'Data Structures',
    concept: 'Choosing Structures',
    prompt: 'A service needs fast lookup by user ID, while preserving insertion order is not important. Which structure is the best default?',
    choices: ['Hash map', 'Stack', 'Queue', 'Binary tree with no ordering guarantee'],
    correctAnswer: 'Hash map',
    explanation: 'A hash map is designed for average constant-time lookup by key when ordering is not required.',
    choiceExplanations: {
      'Hash map': 'Correct. Keys map directly to values and provide fast average lookup.',
      'Stack': 'A stack is optimized for last-in, first-out access, not arbitrary key lookup.',
      'Queue': 'A queue is optimized for first-in, first-out processing.',
      'Binary tree with no ordering guarantee': 'Without an ordering or balancing property, lookup can degrade to a linear scan.',
    },
  },
  {
    id: 'ds-tree-traversal',
    title: 'Traversal Trail',
    difficulty: 'Advanced',
    xp: 480,
    category: 'Data Structures',
    concept: 'Trees',
    prompt: 'You need to process every node in a tree and do not know its maximum depth. Which traversal approach avoids risking call-stack overflow?',
    choices: ['An iterative traversal with an explicit stack', 'Always use recursive depth-first search', 'Inspect only the root node', 'Sort the node values first'],
    correctAnswer: 'An iterative traversal with an explicit stack',
    explanation: 'An explicit stack moves traversal state from the call stack into managed data, making deep or adversarial trees safer to process.',
    choiceExplanations: {
      'An iterative traversal with an explicit stack': 'Correct. It preserves depth-first behavior while controlling memory explicitly.',
      'Always use recursive depth-first search': 'Deep trees can exceed the language runtime call-stack limit.',
      'Inspect only the root node': 'The root does not represent the complete tree.',
      'Sort the node values first': 'Sorting does not traverse or discover the tree structure.',
    },
  },
  {
    id: 'ds-graph-bfs',
    title: 'Shortest Route',
    difficulty: 'Advanced',
    xp: 520,
    category: 'Data Structures',
    concept: 'Graphs',
    prompt: 'In an unweighted social graph, you need the fewest connection hops between two people. Which algorithm is the natural first choice?',
    choices: ['Breadth-first search', 'Depth-first search only', 'Insertion sort', 'Binary search on names'],
    correctAnswer: 'Breadth-first search',
    explanation: 'Breadth-first search explores the graph level by level, so the first time it reaches a node it has found the fewest-edge path from the start.',
    choiceExplanations: {
      'Breadth-first search': 'Correct. Each frontier represents one additional hop.',
      'Depth-first search only': 'DFS can find a path but does not guarantee the fewest hops without extra work.',
      'Insertion sort': 'Sorting is not a graph traversal strategy.',
      'Binary search on names': 'Binary search needs ordered random-access data, not graph connections.',
    },
  },
  {
    id: 'dbms-normalization',
    title: 'Schema Cleanup',
    difficulty: 'Beginner',
    xp: 130,
    category: 'DBMS',
    concept: 'Normalization',
    prompt: 'What is the main purpose of normalization in a database?',
    choices: ['To speed up all queries equally', 'To reduce redundancy and improve data integrity', 'To hide all table names', 'To convert SQL into JSON'],
    correctAnswer: 'To reduce redundancy and improve data integrity',
    explanation: 'Normalization organizes data to minimize duplication and keep records consistent across the database.'
  },
  {
    id: 'dbms-index',
    title: 'Index Boost',
    difficulty: 'Intermediate',
    xp: 260,
    category: 'DBMS',
    concept: 'Indexing',
    prompt: 'Why are database indexes created?',
    choices: ['To rewrite SQL queries', 'To speed up data lookup for common searches', 'To store backups permanently', 'To encrypt table rows'],
    correctAnswer: 'To speed up data lookup for common searches',
    explanation: 'Indexes let databases locate rows faster without scanning every record in a table.'
  },
  {
    id: 'sql-join',
    title: 'Join the Records',
    difficulty: 'Beginner',
    xp: 160,
    category: 'SQL',
    concept: 'INNER JOIN',
    prompt: 'You need only orders that have a matching customer row. Which SQL operation expresses that relationship?',
    choices: ['INNER JOIN on the customer key', 'CROSS JOIN without a condition', 'UNION of both tables', 'ORDER BY the customer name'],
    correctAnswer: 'INNER JOIN on the customer key',
    explanation: 'An INNER JOIN returns rows where the join condition matches in both tables.'
  },
  {
    id: 'sql-group-having',
    title: 'Aggregate Filter',
    difficulty: 'Intermediate',
    xp: 280,
    category: 'SQL',
    concept: 'GROUP BY and HAVING',
    prompt: 'Which clause filters grouped results to departments with more than five employees?',
    choices: ['WHERE COUNT(*) > 5', 'HAVING COUNT(*) > 5', 'ORDER BY COUNT(*) > 5', 'LIMIT COUNT(*) > 5'],
    correctAnswer: 'HAVING COUNT(*) > 5',
    explanation: 'HAVING filters groups after aggregation; WHERE filters individual rows before GROUP BY.'
  },
  {
    id: 'sql-window-function',
    title: 'Keep Each Row',
    difficulty: 'Advanced',
    xp: 460,
    category: 'SQL',
    concept: 'Window Functions',
    prompt: 'You need each employee row alongside the average salary for that employee’s department. Which approach preserves individual rows?',
    choices: ['AVG(salary) OVER (PARTITION BY department_id)', 'GROUP BY department_id only', 'DISTINCT salary', 'ORDER BY AVG(salary)'],
    correctAnswer: 'AVG(salary) OVER (PARTITION BY department_id)',
    explanation: 'A window aggregate computes a value across each department partition while retaining each employee row.'
  },
  {
    id: 'sql-transaction',
    title: 'Atomic Transfer',
    difficulty: 'Intermediate',
    xp: 320,
    category: 'SQL',
    concept: 'Transactions',
    prompt: 'A bank transfer must debit one account and credit another, or neither change should persist. Which database feature should wrap both updates?',
    choices: ['A transaction with COMMIT or ROLLBACK', 'A view', 'An index', 'A non-transactional sequence'],
    correctAnswer: 'A transaction with COMMIT or ROLLBACK',
    explanation: 'A transaction makes related writes atomic: commit both changes together or roll them back together.'
  },
  {
    id: 'sql-index-tradeoff',
    title: 'Index Tradeoff',
    difficulty: 'Intermediate',
    xp: 300,
    category: 'SQL',
    concept: 'Indexing',
    prompt: 'What is a common tradeoff when adding an index to speed up reads on a frequently updated table?',
    choices: ['Writes can become slower and storage use increases', 'Every query becomes constant time', 'The table no longer needs constraints', 'The index automatically encrypts the rows'],
    correctAnswer: 'Writes can become slower and storage use increases',
    explanation: 'Indexes take storage and must be maintained on inserts, updates, and deletes, so they trade write cost for selected read improvements.'
  },
  {
    id: 'sql-null-check',
    title: 'Find Missing Values',
    difficulty: 'Beginner',
    xp: 180,
    category: 'SQL',
    concept: 'NULL Handling',
    prompt: 'Which condition correctly finds rows where a customer email has not been provided?',
    choices: ['email = NULL', 'email IS NULL', 'email == NULL', 'email IN (NULL)'],
    correctAnswer: 'email IS NULL',
    explanation: 'NULL represents an unknown or missing value, so SQL uses IS NULL rather than ordinary equality comparisons.'
  },
  {
    id: 'sql-foreign-key',
    title: 'Protect References',
    difficulty: 'Intermediate',
    xp: 300,
    category: 'SQL',
    concept: 'Foreign Keys',
    prompt: 'An orders table stores customer_id. Which constraint prevents an order from referring to a customer that does not exist?',
    choices: ['A CHECK constraint on the order total', 'A FOREIGN KEY from orders.customer_id to customers.id', 'An ORDER BY on customer_id', 'A non-unique index on orders.customer_id'],
    correctAnswer: 'A FOREIGN KEY from orders.customer_id to customers.id',
    explanation: 'A foreign key enforces referential integrity by requiring each non-null customer_id to match a referenced customer row.'
  },
  {
    id: 'sql-upsert',
    title: 'Insert or Update',
    difficulty: 'Intermediate',
    xp: 320,
    category: 'SQL',
    concept: 'Conflict Handling',
    prompt: 'In PostgreSQL, which clause inserts a row unless its unique key already exists, in which case it updates the existing row?',
    choices: ['ON CONFLICT (...) DO UPDATE', 'GROUP BY ... HAVING', 'UNION ALL', 'CREATE OR REPLACE VIEW'],
    correctAnswer: 'ON CONFLICT (...) DO UPDATE',
    explanation: 'PostgreSQL upserts use INSERT ... ON CONFLICT with a conflict target and a DO UPDATE action.'
  },
  {
    id: 'os-scheduling',
    title: 'Scheduler Showdown',
    difficulty: 'Intermediate',
    xp: 280,
    category: 'Operating Systems',
    concept: 'Process Scheduling',
    prompt: 'What does a process scheduler decide?',
    choices: ['Which application should run next', 'How many users can log in', 'Whether a database is normalized', 'How to compress a file'],
    correctAnswer: 'Which application should run next',
    explanation: 'A scheduler manages CPU time allocation so processes get a fair and efficient share of execution.'
  },
  {
    id: 'os-memory',
    title: 'Memory Maze',
    difficulty: 'Advanced',
    xp: 430,
    category: 'Operating Systems',
    concept: 'Memory Management',
    prompt: 'Why is virtual memory important?',
    choices: ['It lets the system use more memory than may physically be available', 'It makes files smaller automatically', 'It prevents all CPU interrupts', 'It replaces the file system'],
    correctAnswer: 'It lets the system use more memory than may physically be available',
    explanation: 'Virtual memory extends logical memory space and helps systems run larger workloads by managing paging and swapping.'
  },
  {
    id: 'design-scalability',
    title: 'Scale Like a Pro',
    difficulty: 'Intermediate',
    xp: 310,
    category: 'System Design',
    concept: 'Scalability',
    prompt: 'What is scalability in system design?',
    choices: ['The ability to handle increased load without major redesign', 'A way to reduce storage cost only', 'The process of writing SQL queries', 'A method to prevent code compilation'],
    correctAnswer: 'The ability to handle increased load without major redesign',
    explanation: 'Scalable systems can grow with demand by adding capacity or distributing work efficiently.'
  },
  {
    id: 'design-caching',
    title: 'Cache Quest',
    difficulty: 'Advanced',
    xp: 470,
    category: 'System Design',
    concept: 'Caching',
    prompt: 'Why do large systems use caches?',
    choices: ['To remove the need for databases', 'To reduce repeated expensive work and improve latency', 'To guarantee security', 'To replace all load balancers'],
    correctAnswer: 'To reduce repeated expensive work and improve latency',
    explanation: 'Caching stores frequently accessed data closer to the caller so repeated requests can be served faster.'
  },
  {
  id: 'design-loadbalancing',
  title: 'Balance Beam',
  difficulty: 'Intermediate',
  xp: 310,
  category: 'System Design',
  concept: 'Load Balancing',
  prompt: 'What is the main purpose of a load balancer?',
  choices: ['To store backups', 'To distribute traffic across multiple servers', 'To compress logs', 'To remove caching'],
  correctAnswer: 'To distribute traffic across multiple servers',
  explanation: 'Load balancers improve reliability and performance by spreading workload.'
},

{
  id: 'crypto-symmetric',
  title: 'Key Match',
  difficulty: 'Intermediate',
  xp: 260,
  category: 'Cryptography',
  concept: 'Symmetric Encryption',
  prompt: 'What characterizes symmetric encryption?',
  choices: ['Different keys for encryption and decryption', 'Same key for encryption and decryption', 'No keys used', 'Only hashes are generated'],
  correctAnswer: 'Same key for encryption and decryption',
  explanation: 'Symmetric encryption uses one shared key for both operations.'
},

  {
    id: 'crypto-hash',
    title: 'Hashing Hunt',
    difficulty: 'Beginner',
    xp: 140,
    category: 'Cryptography',
    concept: 'Hash Functions',
    prompt: 'What is a hash function mainly used for?',
    choices: ['To encrypt data in reverse', 'To generate a fixed-size digest from input data', 'To store all user passwords in plain text', 'To create an index for a CPU'],
    correctAnswer: 'To generate a fixed-size digest from input data',
    explanation: 'A hash function maps input data to a fixed digest useful for integrity checks and password storage workflows.'
  },
  {
  id: 'crypto-rsa',
  title: 'RSA Reveal',
  difficulty: 'Advanced',
  xp: 480,
  category: 'Cryptography',
  concept: 'Public Key Cryptography',
  prompt: 'What makes RSA a public-key algorithm?',
  choices: ['It uses hashing only', 'It uses separate public and private keys', 'It stores keys in plain text', 'It requires no math'],
  correctAnswer: 'It uses separate public and private keys',
  explanation: 'RSA relies on key pairs for secure communication.'
},

{
  id: 'cyber-authentication',
  title: 'Auth Basics',
  difficulty: 'Beginner',
  xp: 150,
  category: 'Cybersecurity',
  concept: 'Authentication',
  prompt: 'What is the main purpose of authentication in cybersecurity?',
  choices: ['To identify and verify users', 'To encrypt all files', 'To delete unused accounts', 'To monitor CPU usage'],
  correctAnswer: 'To identify and verify users',
  explanation: 'Authentication ensures that only legitimate users can access systems or data.'
},

{
  id: 'cyber-phishing',
  title: 'Phishing Alert',
  difficulty: 'Intermediate',
  xp: 280,
  category: 'Cybersecurity',
  concept: 'Threats',
  prompt: 'Which attack tricks users into revealing sensitive information through fake emails or websites?',
  choices: ['Phishing', 'SQL injection', 'DDoS', 'Man-in-the-middle'],
  correctAnswer: 'Phishing',
  explanation: 'Phishing attacks impersonate trusted sources to steal credentials or personal data.'
},

{
  id: 'cyber-zero-trust',
  title: 'Zero Trust',
  difficulty: 'Advanced',
  xp: 480,
  category: 'Cybersecurity',
  concept: 'Access Control',
  prompt: 'What is the principle behind zero trust security?',
  choices: ['Always trust internal users', 'Never trust, always verify', 'Encrypt only external traffic', 'Allow anonymous access'],
  correctAnswer: 'Never trust, always verify',
  explanation: 'Zero trust requires continuous verification of all users and devices, regardless of location.'
},

{
  id: 'arch-cpu-components',
  title: 'CPU Core',
  difficulty: 'Beginner',
  xp: 140,
  category: 'Computer Architecture',
  concept: 'CPU',
  prompt: 'Which component of the CPU performs arithmetic and logical operations?',
  choices: ['Control Unit', 'ALU', 'Cache', 'Registers'],
  correctAnswer: 'ALU',
  explanation: 'The Arithmetic Logic Unit (ALU) handles mathematical and logical computations.'
},

{
  id: 'arch-cache',
  title: 'Cache Clarity',
  difficulty: 'Intermediate',
  xp: 290,
  category: 'Computer Architecture',
  concept: 'Memory Hierarchy',
  prompt: 'Why are CPU caches used?',
  choices: ['To store backups', 'To reduce latency by keeping frequently used data close', 'To replace RAM', 'To encrypt memory'],
  correctAnswer: 'To reduce latency by keeping frequently used data close',
  explanation: 'Caches provide faster access to data than main memory, improving performance.'
}, 

{
  id: 'arch-risc-vs-cisc',
  title: 'Instruction Styles',
  difficulty: 'Advanced',
  xp: 500,
  category: 'Computer Architecture',
  concept: 'Instruction Sets',
  prompt: 'What distinguishes RISC from CISC architectures?',
  choices: ['RISC uses simpler instructions executed faster', 'CISC avoids using instructions', 'RISC encrypts all instructions', 'CISC eliminates memory'],
  correctAnswer: 'RISC uses simpler instructions executed faster',
  explanation: 'RISC emphasizes a small set of simple instructions, while CISC uses more complex ones.'
},

{
  id: 'se-testing-pyramid',
  title: 'Pyramid Precision',
  difficulty: 'Advanced',
  xp: 510,
  category: 'Software Engineering',
  concept: 'Testing',
  prompt: 'Why is relying heavily on end-to-end tests risky?',
  choices: ['They run extremely fast', 'They are brittle and slow to execute', 'They eliminate the need for unit tests', 'They guarantee perfect coverage'],
  correctAnswer: 'They are brittle and slow to execute',
  explanation: 'End-to-end tests are expensive and prone to breaking, so balanced test layers are essential.'
}, 

{
  id: 'se-design-singleton',
  title: 'Singleton Scrutiny',
  difficulty: 'Advanced',
  xp: 500,
  category: 'Software Engineering',
  concept: 'Design Patterns',
  prompt: 'Why is the Singleton pattern often discouraged in large systems?',
  choices: ['It increases performance', 'It introduces hidden global state and tight coupling', 'It guarantees thread safety', 'It simplifies dependency injection'],
  correctAnswer: 'It introduces hidden global state and tight coupling',
  explanation: 'Singletons act like global variables, making testing and modular design more difficult.'
}, 

{
  id: 'se-event-sourcing',
  title: 'Event Echo',
  difficulty: 'Advanced',
  xp: 530,
  category: 'Software Engineering',
  concept: 'Architecture',
  prompt: 'What is a key advantage of event sourcing?',
  choices: ['It removes the need for databases', 'It provides a complete history of state changes', 'It eliminates concurrency issues', 'It guarantees constant-time queries'],
  correctAnswer: 'It provides a complete history of state changes',
  explanation: 'Event sourcing stores all events, enabling auditability and reconstruction of past states.'
},

{
  id: 'ds-cap-theorem',
  title: 'CAP Conundrum',
  difficulty: 'Advanced',
  xp: 550,
  category: 'Distributed Systems',
  concept: 'CAP Theorem',
  prompt: 'In a partitioned distributed system, why might an AP design be chosen over CP?',
  choices: ['To guarantee strict consistency', 'To maintain availability despite network failures', 'To reduce server count', 'To eliminate replication'],
  correctAnswer: 'To maintain availability despite network failures',
  explanation: 'AP systems prioritize availability when partitions occur, accepting eventual consistency.'
}, 

{
  id: 'ds-2pc-limitations',
  title: 'Commit Crisis',
  difficulty: 'Advanced',
  xp: 560,
  category: 'Distributed Systems',
  concept: 'Distributed Transactions',
  prompt: 'What is a major limitation of two-phase commit (2PC)?',
  choices: ['It scales infinitely', 'It can block indefinitely if the coordinator fails', 'It eliminates all network latency', 'It guarantees perfect fault tolerance'],
  correctAnswer: 'It can block indefinitely if the coordinator fails',
  explanation: '2PC is not fault-tolerant; coordinator failure can halt the entire transaction.'
}, 

{
  id: 'ds-lamport-clocks',
  title: 'Logical Time',
  difficulty: 'Advanced',
  xp: 570,
  category: 'Distributed Systems',
  concept: 'Clock Synchronization',
  prompt: 'What problem do Lamport clocks solve?',
  choices: ['Encrypting timestamps', 'Ordering events without relying on physical time', 'Reducing CPU usage', 'Guaranteeing global consistency'],
  correctAnswer: 'Ordering events without relying on physical time',
  explanation: 'Lamport clocks provide logical ordering in distributed systems where physical clocks may drift.'
}, 

{
  id: 'net-tcp-congestion',
  title: 'Congestion Chaos',
  difficulty: 'Advanced',
  xp: 560,
  category: 'Computer Networking',
  concept: 'TCP Internals',
  prompt: 'Which TCP congestion control phase is responsible for probing the network capacity by increasing the congestion window exponentially?',
  choices: ['Slow Start', 'Congestion Avoidance', 'Fast Recovery', 'Fast Retransmit'],
  correctAnswer: 'Slow Start',
  explanation: 'Slow Start exponentially increases cwnd until a threshold is reached, allowing TCP to probe available bandwidth.'
},

{
  id: 'net-bgp-convergence',
  title: 'BGP Breakdown',
  difficulty: 'Advanced',
  xp: 590,
  category: 'Computer Networking',
  concept: 'Routing Protocols',
  prompt: 'Why is BGP convergence notoriously slow in large-scale networks?',
  choices: ['It uses link-state flooding', 'It relies on path-vector updates and avoids periodic refreshes', 'It recalculates all shortest paths constantly', 'It encrypts all routing tables'],
  correctAnswer: 'It relies on path-vector updates and avoids periodic refreshes',
  explanation: 'BGP’s path-vector design and incremental updates cause slow convergence, especially under instability.'
},

{
  id: 'net-dns-cache-poison',
  title: 'DNS Danger',
  difficulty: 'Advanced',
  xp: 600,
  category: 'Computer Networking',
  concept: 'Security',
  prompt: 'What makes DNS cache poisoning particularly dangerous in distributed systems?',
  choices: ['DNS uses encrypted records', 'Poisoned entries propagate across resolvers and redirect massive traffic', 'DNS servers never replicate data', 'TTL values prevent caching'],
  correctAnswer: 'Poisoned entries propagate across resolvers and redirect massive traffic',
  explanation: 'Cache poisoning can spread incorrect mappings across DNS infrastructure, enabling large-scale redirection attacks.'
},

{
  id: 'oop-lsp-violation',
  title: 'Substitution Snare',
  difficulty: 'Advanced',
  xp: 580,
  category: 'OOP',
  concept: 'SOLID Principles',
  prompt: 'Which scenario violates the Liskov Substitution Principle (LSP)?',
  choices: ['A subclass requiring fewer preconditions', 'A subclass throwing unexpected exceptions for valid base-class inputs', 'A subclass extending functionality safely', 'A subclass overriding methods with compatible behavior'],
  correctAnswer: 'A subclass throwing unexpected exceptions for valid base-class inputs',
  explanation: 'LSP requires subclasses to behave consistently with base-class expectations; unexpected exceptions break substitutability.'
},

{
  id: 'oop-metaprogramming',
  title: 'Meta Madness',
  difficulty: 'Advanced',
  xp: 570,
  category: 'OOP',
  concept: 'Reflection',
  prompt: 'Why is runtime reflection considered dangerous in large OOP systems?',
  choices: ['It prevents polymorphism', 'It bypasses type safety and can break encapsulation', 'It disables inheritance', 'It forces static linking'],
  correctAnswer: 'It bypasses type safety and can break encapsulation',
  explanation: 'Reflection allows modifying or accessing private members, increasing risk of runtime errors and security issues.'
},

{
  id: 'oop-object-lifecycle',
  title: 'Lifecycle Labyrinth',
  difficulty: 'Advanced',
  xp: 590,
  category: 'OOP',
  concept: 'Memory & Lifecycle',
  prompt: 'In languages with manual memory management, what makes object lifecycle management particularly challenging?',
  choices: ['Objects never reference each other', 'Circular references can cause memory leaks without garbage collection', 'Constructors always free memory', 'Destructors run automatically at compile time'],
  correctAnswer: 'Circular references can cause memory leaks without garbage collection',
  explanation: 'Manual memory management requires careful handling of reference cycles to avoid leaks.'
},
{
 id: 'html-semantic-main',
 title: 'Landmark the Page',
 difficulty: 'Beginner',
 xp: 150,
 category: 'HTML',
 concept: 'Semantic HTML',
 prompt: 'Which HTML element most clearly identifies the primary content of a page?',
 choices: ['<main>', '<div>', '<section id="wrapper">', '<span>'],
 correctAnswer: '<main>',
 explanation: 'The main element defines the dominant content of the page and gives assistive technologies a useful landmark.',
 choiceExplanations: {
   '<main>': 'Correct. It represents the primary content and is not repeated across pages.',
   '<div>': 'A div is a generic container with no semantic meaning.',
   '<section id="wrapper">': 'A section groups related content and should have a heading; it is not the primary-content landmark.',
   '<span>': 'A span is an inline, presentational container rather than a page landmark.'
 }
},
{
 id: 'css-flex-centering',
 title: 'Center with Flexbox',
 difficulty: 'Beginner',
 xp: 160,
 category: 'CSS',
 concept: 'Flexbox',
 prompt: 'Which CSS pair centers a flex item horizontally and vertically inside its flex container?',
 choices: ['justify-content: center; align-items: center;', 'float: center; text-align: middle;', 'position: absolute; margin: none;', 'display: grid; columns: center;'],
 correctAnswer: 'justify-content: center; align-items: center;',
 explanation: 'For a flex container, justify-content controls the main axis and align-items controls the cross axis.',
 choiceExplanations: {
   'justify-content: center; align-items: center;': 'Correct. These properties center items on both flex axes.',
   'float: center; text-align: middle;': 'There is no float: center value, and text-align: middle is not valid alignment syntax.',
   'position: absolute; margin: none;': 'Absolute positioning does not automatically center items, and margin: none is not the standard reset.',
   'display: grid; columns: center;': 'Grid is a valid layout system, but columns: center is not the property pair used to center grid items.'
 }
},
{
 id: 'php-safe-output',
 title: 'Escape Browser Output',
 difficulty: 'Intermediate',
 xp: 280,
 category: 'PHP',
 concept: 'Secure Rendering',
 prompt: 'A PHP page displays a name submitted by a user. What should it do before placing the name in HTML?',
 choices: ['Pass it directly to echo', 'Convert special characters with htmlspecialchars', 'Remove every space', 'Store it in the browser title only'],
 correctAnswer: 'Convert special characters with htmlspecialchars',
 explanation: 'htmlspecialchars converts HTML-sensitive characters so untrusted text is displayed as text instead of interpreted markup.',
 choiceExplanations: {
   'Pass it directly to echo': 'Direct output can allow user-controlled markup or scripts to be interpreted by the browser.',
   'Convert special characters with htmlspecialchars': 'Correct. Escaping HTML-sensitive characters safely renders untrusted text.',
   'Remove every space': 'Removing spaces changes the name and does not provide safe HTML escaping.',
   'Store it in the browser title only': 'Moving the value elsewhere does not make rendering it in HTML safe.'
 }
},
{
 id: 'frontend-accessibility',
  title: 'Accessible Semantics',
  difficulty: 'Beginner',
  xp: 170,
  category: 'Frontend Development',
  concept: 'Web Accessibility',
  prompt: 'When a button triggers an action, what is the best semantic choice to keep screen readers and keyboard users well-supported?',
  choices: ['<div onclick="save()">Save</div>', '<button type="button">Save</button>', '<span role="button">Save</span>', '<input type="text" value="Save">'],
  correctAnswer: '<button type="button">Save</button>',
  explanation: 'Native button semantics provide keyboard support, built-in focus states, and screen reader semantics.',
  choiceExplanations: {
    '<div onclick="save()">Save</div>': 'A generic div needs manual keyboard and accessibility work, and it does not expose button semantics automatically.',
    '<button type="button">Save</button>': 'Correct. A native button is focusable, clickable by keyboard, and announced appropriately by assistive technologies.',
    '<span role="button">Save</span>': 'Role can help, but it still requires more careful keyboard handling than a native button with correct semantics.',
    '<input type="text" value="Save">': 'This is a text field, not an action trigger, so it is the wrong element for a button-like action.'
  }
},
{
   id: 'typescript-inferred-types',
   title: 'Let TypeScript Infer',
   difficulty: 'Beginner',
   xp: 180,
   category: 'TypeScript',
   concept: 'Type Inference',
   prompt: 'What is the inferred type of `status` in this TypeScript code?',
   code: 'const status = "ready";',
   choices: ['string', '"ready"', 'unknown', 'never'],
   correctAnswer: '"ready"',
   explanation: 'A const initialized with a string literal is inferred as the literal type "ready", not the broader mutable string type.',
   choiceExplanations: {
     'string': 'A let variable may be widened to string, but const string initialization preserves the literal type.',
     '"ready"': 'Correct. TypeScript narrows this const to the literal value "ready".',
     'unknown': 'TypeScript can infer the concrete initialized value without requiring an unknown type.',
     'never': 'never represents code that cannot complete or values that can never occur, not this string value.'
   }
},
{
   id: 'typescript-interface-union',
   title: 'Shape the Response',
   difficulty: 'Intermediate',
   xp: 280,
   category: 'TypeScript',
   concept: 'Union Types',
   prompt: 'A loader result is either `{ status: "success"; data: User[] }` or `{ status: "error"; message: string }`. Which pattern safely narrows the union?',
   choices: ['data.map(...) immediately', 'if (result.status === "success") data.map(...)', 'Use JSON.parse(result)', 'Cast result as User[]'],
   correctAnswer: 'if (result.status === "success") data.map(...)',
   explanation: 'Checking the discriminant status lets TypeScript narrow the union and safely expose data only in the success branch.',
   choiceExplanations: {
     'data.map(...) immediately': 'The error branch has no data property, so TypeScript should reject this access.',
     'if (result.status === "success") data.map(...)': 'Correct. The shared status discriminant narrows the result to the success object.',
     'Use JSON.parse(result)': 'JSON.parse does not provide type narrowing for this object union.',
     'Cast result as User[]': 'An assertion hides the union and can turn a real runtime mismatch into an unsafe assumption.'
   }
},
{
   id: 'typescript-generics',
   title: 'One Function, Many Types',
   difficulty: 'Intermediate',
   xp: 300,
   category: 'TypeScript',
   concept: 'Generics',
   prompt: 'Which generic signature preserves the relationship between an input and its output?',
   choices: ['function first(value: unknown): unknown', 'function first<T>(value: T): T', 'function first(value: any): any', 'function first(value: string[]): string'],
   correctAnswer: 'function first<T>(value: T): T',
   explanation: 'A type parameter T links the input and output, preserving the caller-provided type for inference and type checking.',
   choiceExplanations: {
     'function first(value: unknown): unknown': 'unknown is safe but loses the specific type relationship.',
     'function first<T>(value: T): T': 'Correct. T represents the same unknown-at-declaration type in the input and output.',
     'function first(value: any): any': 'any disables useful checking and does not communicate the relationship.',
     'function first(value: string[]): string': 'This signature only works for string arrays and does not use generics.'
   }
},
{
   id: 'typescript-keyof',
   title: 'Keyed Access',
   difficulty: 'Advanced',
   xp: 460,
   category: 'TypeScript',
   concept: 'Keyof',
   prompt: 'Given `const user = { id: 1, name: "Ada" }`, which utility type-safe helper signature lets callers read any existing property?',
   choices: ['function get<T>(object: T, key: keyof T): T[keyof T]', 'function get(object: object, key: string): unknown', 'function get<T>(object: T, key: keyof T): T', 'function get<T, K>(object: T, key: K): T[K]'],
   correctAnswer: 'function get<T>(object: T, key: keyof T): T[keyof T]',
   explanation: 'The key is constrained to keyof T, and T[keyof T] represents the union of values exposed by that object.',
   choiceExplanations: {
     'function get<T>(object: T, key: keyof T): T[keyof T]': 'Correct. It accepts only a real key and permits the corresponding value types.',
     'function get(object: object, key: string): unknown': 'The key can be invalid and the return relationship is lost.',
     'function get<T>(object: T, key: keyof T): T': 'This narrows the key but incorrectly returns the entire object.',
     'function get<T, K>(object: T, key: K): T[K]': 'K is unconstrained, so indexing T with arbitrary K is unsafe.'
   }
},
{
   id: 'typescript-never',
   title: 'Exhaustive Switch',
   difficulty: 'Advanced',
   xp: 500,
   category: 'TypeScript',
   concept: 'Exhaustiveness',
   prompt: 'For a discriminated union, how can a default branch make a switch future-proof against a newly added variant?',
   choices: ['const impossible: never = state', 'const impossible: unknown = state', 'throw new Error(String(state))', 'Delete the default branch'],
   correctAnswer: 'const impossible: never = state',
   explanation: 'Assigning the remaining state to never means an exhaustive switch produces a compile-time error if a union variant is missed.',
   choiceExplanations: {
     'const impossible: never = state': 'Correct. A remaining non-never value cannot be assigned to never, revealing an unhandled variant.',
     'const impossible: unknown = state': 'unknown accepts every value and does not enforce exhaustiveness.',
     'throw new Error(String(state))': 'This is a reasonable fallback, but it does not itself establish a never-based compile-time check.',
     'Delete the default branch': 'Removing the fallback may omit runtime and compile-time exhaustiveness handling.'
   }
},
{
   id: 'typescript-unknown',
   title: 'Do Not Trust JSON',
   difficulty: 'Beginner',
   xp: 200,
   category: 'TypeScript',
   concept: 'Unknown',
   prompt: 'What is the safest default type for a value returned by JSON.parse?',
   choices: ['unknown', 'any', 'string', 'never'],
   correctAnswer: 'unknown',
   explanation: 'JSON.parse can return any JSON-compatible shape, so unknown requires callers to validate or narrow the value before use.',
   choiceExplanations: {
     'unknown': 'Correct. It prevents assumptions until runtime validation or narrowing occurs.',
     'any': 'any bypasses type checking and hides malformed JSON shapes.',
     'string': 'JSON may produce objects, arrays, numbers, booleans, or null.',
     'never': 'never claims the parse result cannot exist and is incorrect.'
   }
},
{
  id: 'typescript-pick',
  title: 'Select Object Properties',
  difficulty: 'Intermediate',
  xp: 320,
  category: 'TypeScript',
  concept: 'Utility Types',
  prompt: 'Which implementation of MyPick<T, K> creates an object type containing only keys from K?',
  code: 'interface User {\n  id: number;\n  name: string;\n  email: string;\n}',
  choices: [
    'type MyPick<T, K> = { [P in keyof T]: T[P] };',
    'type MyPick<T, K extends keyof T> = { [P in K]: T[P] };',
    'type MyPick<T, K extends keyof T> = Omit<T, K>;',
    'type MyPick<T, K> = T[K];'
  ],
  correctAnswer: 'type MyPick<T, K extends keyof T> = { [P in K]: T[P] };',
  explanation: 'Mapped types iterate over the selected keys K, and T[P] copies each corresponding property type.',
  choiceExplanations: {
    'type MyPick<T, K> = { [P in keyof T]: T[P] };': 'This implementation keeps every key of T instead of limiting the result to K.',
    'type MyPick<T, K extends keyof T> = { [P in K]: T[P] };': 'Correct. K is constrained to keys of T and P is mapped over only those keys.',
    'type MyPick<T, K extends keyof T> = Omit<T, K>;': 'Omit removes K, so this produces the opposite result.',
    'type MyPick<T, K> = T[K];': 'K is not constrained and T[K] represents a union of selected property values, not an object type.'
  }
},
{
  id: 'typescript-omit',
  title: 'Exclude Object Properties',
  difficulty: 'Intermediate',
  xp: 330,
  category: 'TypeScript',
  concept: 'Utility Types',
  prompt: 'Which implementation removes every key in K from an object type T?',
  choices: [
    'type MyOmit<T, K extends PropertyKey> = { [P in keyof T]: P extends K ? never : T[P] };',
    'type MyOmit<T, K extends PropertyKey> = { [P in keyof T as P extends K ? never : P]: T[P] };',
    'type MyOmit<T, K extends keyof T> = Pick<T, K>;',
    'type MyOmit<T, K> = Extract<keyof T, K>;'
  ],
  correctAnswer: 'type MyOmit<T, K extends PropertyKey> = { [P in keyof T as P extends K ? never : P]: T[P] };',
  explanation: 'A key remapping with never removes matching properties while preserving all of the other property keys and types.',
  choiceExplanations: {
    'type MyOmit<T, K extends PropertyKey> = { [P in keyof T]: P extends K ? never : T[P] };': 'Changing a property value to never does not remove the property key.',
    'type MyOmit<T, K extends PropertyKey> = { [P in keyof T as P extends K ? never : P]: T[P] };': 'Correct. Remapping matching keys to never excludes them from the result.',
    'type MyOmit<T, K extends keyof T> = Pick<T, K>;': 'Pick keeps K instead of excluding it.',
    'type MyOmit<T, K> = Extract<keyof T, K>;': 'Extract produces keys shared with K rather than an object type with those keys removed.'
  }
},
{
  id: 'typescript-extract',
  title: 'Extract Matching Union Members',
  difficulty: 'Intermediate',
  xp: 340,
  category: 'TypeScript',
  concept: 'Conditional Types',
  prompt: 'What does this custom Extract implementation return for MyExtract<string | number | boolean, string | number>?',
  code: 'type MyExtract<T, U> = T extends U ? T : never;',
  choices: ['boolean', 'string | number', 'string | number | boolean', 'never'],
  correctAnswer: 'string | number',
  explanation: 'Conditional types distribute over a union when T is a naked type parameter, so matching members are retained while boolean is excluded.',
  choiceExplanations: {
    'boolean': 'boolean does not extend string | number.',
    'string | number': 'Correct. Both string and number extend the constraint union.',
    'string | number | boolean': 'The boolean member is excluded because it is not assignable to string | number.',
    'never': 'never would mean every union member failed, which is not the case.'
  }
},
{
  id: 'typescript-union-intersection',
  title: 'Convert a Union to an Intersection',
  difficulty: 'Advanced',
  xp: 520,
  category: 'TypeScript',
  concept: 'Advanced Conditional Types',
  prompt: 'Which signature correctly creates an intersection from each member of a union T?',
  choices: [
    'type UnionToIntersection<T> = T;',
    'type UnionToIntersection<T> = (T extends unknown ? (value: T) => void : never) extends (value: infer I) => void ? I : never;',
    'type UnionToIntersection<T> = Extract<T, object>;',
    'type UnionToIntersection<T> = T extends object ? keyof T : never;'
  ],
  correctAnswer: 'type UnionToIntersection<T> = (T extends unknown ? (value: T) => void : never) extends (value: infer I) => void ? I : never;',
  explanation: 'Wrapping each union member in a function parameter and inferring that parameter from a contravariant position causes TypeScript to combine the members.',
  choiceExplanations: {
    'type UnionToIntersection<T> = T;': 'This preserves the union rather than converting it.',
    'type UnionToIntersection<T> = (T extends unknown ? (value: T) => void : never) extends (value: infer I) => void ? I : never;': 'Correct. Function parameter inference combines the distributed union members into an intersection.',
    'type UnionToIntersection<T> = Extract<T, object>;': 'Extract filters a union but does not convert it to an intersection.',
    'type UnionToIntersection<T> = T extends object ? keyof T : never;': 'This produces a key union rather than merging the object shapes.'
  }
},
{
  id: 'typescript-required-keys',
  title: 'Find Required Property Keys',
  difficulty: 'Advanced',
  xp: 480,
  category: 'TypeScript',
  concept: 'Key Remapping',
  prompt: 'Which implementation extracts the required keys from a type T?',
  choices: [
    'type GetRequiredKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? never : K }[keyof T];',
    'type GetRequiredKeys<T> = { [K in keyof T]: T[K] }[keyof T];',
    'type GetRequiredKeys<T> = keyof T;',
    'type GetRequiredKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? K : never }[keyof T];'
  ],
  correctAnswer: 'type GetRequiredKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? never : K }[keyof T];',
  explanation: 'An empty object is assignable to an optional property shape, so required keys are those for which that check is false.',
  choiceExplanations: {
    'type GetRequiredKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? never : K }[keyof T];': 'Correct. This maps each required key to itself and optional keys to never.',
    'type GetRequiredKeys<T> = { [K in keyof T]: T[K] }[keyof T];': 'This produces value types, not property keys.',
    'type GetRequiredKeys<T> = keyof T;': 'keyof T includes both required and optional properties.',
    'type GetRequiredKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? K : never }[keyof T];': 'This extracts optional keys instead of required keys.'
  }
},
{
  id: 'typescript-optional-keys',
  title: 'Find Optional Property Keys',
  difficulty: 'Advanced',
  xp: 480,
  category: 'TypeScript',
  concept: 'Key Remapping',
  prompt: 'Which implementation extracts the optional keys from a type T?',
  choices: [
    'type GetOptionalKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? K : never }[keyof T];',
    'type GetOptionalKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? never : K }[keyof T];',
    'type GetOptionalKeys<T> = keyof T;',
    'type GetOptionalKeys<T> = { [K in keyof T]: T[K] }[keyof T];'
  ],
  correctAnswer: 'type GetOptionalKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? K : never }[keyof T];',
  explanation: 'Because an empty object is assignable to a shape containing only optional properties, the {} check identifies optional keys.',
  choiceExplanations: {
    'type GetOptionalKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? K : never }[keyof T];': 'Correct. Optional keys remain, while required keys are replaced with never.',
    'type GetOptionalKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? never : K }[keyof T];': 'This implementation extracts required keys.',
    'type GetOptionalKeys<T> = keyof T;': 'keyof T includes both required and optional properties.',
    'type GetOptionalKeys<T> = { [K in keyof T]: T[K] }[keyof T];': 'This produces value types rather than property keys.'
  }
},
{
  id: 'devops-observability',
  title: 'Signal Before Scale',
  difficulty: 'Intermediate',
  xp: 330,
  category: 'DevOps',
  concept: 'Observability',
  prompt: 'A service is consistently slow after deployment. Which step gives the clearest first signal?',
  choices: ['Increase replica count without measuring', 'Check logs, traces, and latency metrics to isolate the bottleneck', 'Delete old containers', 'Disable health checks'],
  correctAnswer: 'Check logs, traces, and latency metrics to isolate the bottleneck',
  explanation: 'Observability helps you connect symptoms to the affected service, dependency, and request path before scaling or guessing.',
  choiceExplanations: {
    'Increase replica count without measuring': 'More instances may mask the issue without diagnosing the real bottleneck or leak.',
    'Check logs, traces, and latency metrics to isolate the bottleneck': 'Correct. This narrows the problem to the exact service, dependency, or route that is slowing the response.',
    'Delete old containers': 'Deleting work may remove evidence or take healthy capacity offline without solving the cause.',
    'Disable health checks': 'Health checks are meant to keep services safe and discover failures, not hide them.'
  }
},
{
  id: 'cloud-scaling',
  title: 'Elasticity',
  difficulty: 'Intermediate',
  xp: 360,
  category: 'Cloud Computing',
  concept: 'Autoscaling',
  prompt: 'Which cloud design best handles bursts without wasting cost during quiet periods?',
  choices: ['Keep a fixed cluster of oversized servers', 'Use autoscaling policies that match demand patterns and health checks', 'Run every request on a single instance', 'Disable instance health checks'],
  correctAnswer: 'Use autoscaling policies that match demand patterns and health checks',
  explanation: 'Autoscaling adds capacity when demand rises and removes excess capacity when traffic settles.',
  choiceExplanations: {
    'Keep a fixed cluster of oversized servers': 'A fixed cluster wastes cost during idle periods and cannot respond well to real demand spikes.',
    'Use autoscaling policies that match demand patterns and health checks': 'Correct. This scales capacity as demand changes while preserving reliability through health-based safety checks.',
    'Run every request on a single instance': 'A single instance creates a bottleneck and offers no elasticity during spikes.',
    'Disable instance health checks': 'Without health checks, unhealthy instances can remain in the pool and worsen outages.'
  }
},
{
  id: 'platform-golden-path',
  title: 'Golden Path',
  difficulty: 'Advanced',
  xp: 490,
  category: 'Platform Engineering',
  concept: 'Developer Experience',
  prompt: 'Why do platform teams often create a standard internal workflow instead of leaving every team to build its own tooling?',
  choices: ['It makes every project slower to ship', 'It reduces repeated setup, enforces guardrails, and increases reliability', 'It eliminates the need for CI/CD', 'It removes all architectural decisions'],
  correctAnswer: 'It reduces repeated setup, enforces guardrails, and increases reliability',
  explanation: 'A shared platform standardizes the path to production while keeping the team’s responsibilities consistent.',
  choiceExplanations: {
    'It makes every project slower to ship': 'A standard workflow is often faster because it removes duplicate setup and reduces errors, not because it adds friction.',
    'It reduces repeated setup, enforces guardrails, and increases reliability': 'Correct. Platform standards make delivery consistent and reduce the chance of fragile, ad hoc setups.',
    'It eliminates the need for CI/CD': 'CI/CD remains important; the platform makes it easier to use safely and consistently.',
    'It removes all architectural decisions': 'Platforms still require architecture decisions; they just provide a safer default path.'
  }
},
{
  id: 'product-north-star',
  title: 'North Star Signal',
  difficulty: 'Beginner',
  xp: 210,
  category: 'Product Strategy',
  concept: 'Product Thinking',
  prompt: 'What is the best way to prioritize a product roadmap when teams have competing requests?',
  choices: ['Choose features by loudest stakeholder voice', 'Tie work to user value, measurable outcomes, and business impact', 'Ship everything in the next sprint', 'Keep all experiments without review'],
  correctAnswer: 'Tie work to user value, measurable outcomes, and business impact',
  explanation: 'Product roadmaps should align to customer value and outcome metrics rather than opinion or urgency alone.',
  choiceExplanations: {
    'Choose features by loudest stakeholder voice': 'The loudest voice is not always the most valuable or most aligned with user needs.',
    'Tie work to user value, measurable outcomes, and business impact': 'Correct. Great product decisions balance evidence, urgency, and value to the customer and business.',
    'Ship everything in the next sprint': 'A broad backlog can dilute focus and confuse users instead of delivering the most valuable changes.',
    'Keep all experiments without review': 'Unchecked experimentation creates waste and makes it harder to learn from the right signals.'
  }
},
{
  id: 'security-alert-fatigue',
  title: 'Alert Fatigue',
  difficulty: 'Advanced',
  xp: 540,
  category: 'Security Operations',
  concept: 'Detection Engineering',
  prompt: 'A team gets hundreds of alerts every day. What improves security response without missing real incidents?',
  choices: ['Turn off noisy alerts entirely', 'Prioritize actionable signals, enrich telemetry, and tune false positives', 'Ignore logs from production', 'Route every alert to the same engineer without triage'],
  correctAnswer: 'Prioritize actionable signals, enrich telemetry, and tune false positives',
  explanation: 'Good detection engineering reduces noise and makes meaningful signs of compromise easier to recognize quickly.',
  choiceExplanations: {
    'Turn off noisy alerts entirely': 'Silencing alerts completely creates blind spots and increases the chance of missing genuine incidents.',
    'Prioritize actionable signals, enrich telemetry, and tune false positives': 'Correct. Better signal quality and triage reduce noise while keeping high-value alerts visible.',
    'Ignore logs from production': 'Production logs provide the evidence needed to investigate incidents and validate detections.',
    'Route every alert to the same engineer without triage': 'Unstructured routing creates bottlenecks and degrades real response quality.'
  }
}

];

const choiceExplanations: Record<string, Record<string, string>> = {
  'ai-agent-goal': {
    'To store data only': 'Wrong because storage is one possible tool, not an agent\'s goal. Agents use context and available tools to take actions toward an objective.',
    'To replace all software engineers': 'Wrong because an agent is defined by goal-directed behavior, not by replacing a profession. It can assist people while still operating within a specific task.',
    'To avoid using models entirely': 'Wrong because agents commonly rely on models to interpret inputs and choose actions. Avoiding models does not describe an agent\'s purpose.'
  },
  'ai-search': {
    'One-shot lookup': 'Wrong because a lookup retrieves an answer in one step and does not describe breaking a problem into intermediate reasoning steps.',
    'Manual spreadsheet entry': 'Wrong because manual data entry is a human workflow, not a reasoning strategy used by an AI system.',
    'Hard-coded HTML': 'Wrong because HTML defines document structure and does not provide multi-step planning or reasoning.'
  },
  'ai-rl-policy': {
    'A set of labels': 'Wrong because labels describe data or categories; a reinforcement learning policy must guide the agent\'s behavior.',
    'A database schema': 'Wrong because a schema describes stored data, while a policy decides what action to take from a state.',
    'A loss function': 'Wrong because a loss function measures error during learning; it is not the state-to-action rule used to act.'
  },
  'ml-supervised': {
    'Unsupervised learning': 'Wrong because unsupervised learning works without target labels and instead looks for structure in unlabeled data.',
    'Data mining only': 'Wrong because data mining is a broad set of discovery techniques, not the specific learning setup defined by labeled examples.',
    'Rule-based scripting': 'Wrong because hand-written rules do not learn a mapping from labeled input-output examples.'
  },
  'ml-overfitting': {
    'Underfitting': 'Wrong because underfitting means the model is too simple to perform well even on training data, which is the opposite pattern.',
    'Data leakage': 'Wrong because leakage is an evaluation-data problem that can make results misleading; it is not the name for memorizing training examples.',
    'Feature scaling': 'Wrong because scaling changes feature ranges to help optimization. It does not explain poor performance on unseen data after strong training performance.'
  },
  'ml-regularization': {
    'To increase model size': 'Wrong because regularization discourages unnecessary complexity rather than expanding the model.',
    'To remove all features': 'Wrong because regularization may shrink some weights, but it does not require deleting every feature.',
    'To guarantee perfect accuracy': 'Wrong because regularization manages generalization tradeoffs; no technique guarantees perfect predictions.'
  },
  'mining-association': {
    'To generate executable code': 'Wrong because association rules describe relationships in data; they do not compile or generate application code.',
    'To compress images': 'Wrong because image compression reduces file size, while association mining looks for items that occur together.',
    'To compare CPU speeds': 'Wrong because hardware benchmarking is unrelated to discovering co-occurrence patterns in records.'
  },
  'mining-dimensions': {
    'It creates more labels automatically': 'Wrong because dimensionality reduction transforms features; it does not create supervised target labels.',
    'It turns all data into binary form': 'Wrong because reducing dimensions selects or combines features and does not require binary encoding.',
    'It guarantees perfect predictions': 'Wrong because fewer, cleaner features can help analysis, but prediction accuracy is never guaranteed.'
  },
  'dbms-normalization': {
    'To speed up all queries equally': 'Wrong because normalization can add joins and does not make every query faster.',
    'To hide all table names': 'Wrong because access control and permissions protect schema details; normalization organizes the data itself.',
    'To convert SQL into JSON': 'Wrong because serialization changes representation, while normalization reduces repeated data and update anomalies.'
  },
  'dbms-index': {
    'To rewrite SQL queries': 'Wrong because indexes support the database query engine; they do not rewrite the SQL a developer sends.',
    'To store backups permanently': 'Wrong because backups preserve recoverable copies, while indexes are lookup structures that can be rebuilt.',
    'To encrypt table rows': 'Wrong because encryption protects confidentiality; an index is designed to locate matching rows efficiently.'
  },
  'sql-join': {
    'CROSS JOIN without a condition': 'A CROSS JOIN pairs every order with every customer, including unrelated rows.',
    'UNION of both tables': 'UNION combines compatible result rows; it does not match related records across tables.',
    'ORDER BY the customer name': 'ORDER BY sorts a result but does not determine which orders have a matching customer.'
  },
  'sql-group-having': {
    'WHERE COUNT(*) > 5': 'WHERE is evaluated before grouping, so it cannot filter the result of COUNT(*).',
    'ORDER BY COUNT(*) > 5': 'ORDER BY sorts rows; it does not remove groups that fail a condition.',
    'LIMIT COUNT(*) > 5': 'LIMIT expects a row count, not a condition for filtering aggregate groups.'
  },
  'sql-window-function': {
    'GROUP BY department_id only': 'Grouping only by department collapses employee rows into one row per department.',
    'DISTINCT salary': 'DISTINCT removes duplicate salary values and does not calculate department averages.',
    'ORDER BY AVG(salary)': 'Ordering by an aggregate does not add that aggregate alongside each employee row.'
  },
  'sql-transaction': {
    'A view': 'A view presents query results; it does not make multiple updates atomic.',
    'An index': 'An index can accelerate lookups but does not control whether related writes commit together.',
    'A non-transactional sequence': 'A sequence generates values and does not make account updates atomic.'
  },
  'sql-index-tradeoff': {
    'Every query becomes constant time': 'An index can speed up particular access patterns, but it does not change every query to constant time; some queries still scan or sort many rows.',
    'The table no longer needs constraints': 'Indexes do not replace integrity rules such as foreign keys, CHECK constraints, or required-column constraints.',
    'The index automatically encrypts the rows': 'An index is a lookup structure, not an encryption feature; it does not encrypt table data.'
  },
  'sql-null-check': {
    'email = NULL': 'Ordinary equality with NULL evaluates to unknown, not true; use IS NULL to test for missing values.',
    'email == NULL': 'SQL uses = for ordinary equality, and equality with NULL still does not test for missing values.',
    'email IN (NULL)': 'IN uses equality-style matching, which cannot match an unknown NULL value.'
  },
  'sql-foreign-key': {
    'A CHECK constraint on the order total': 'A CHECK constraint validates a row expression, such as a non-negative total; it does not verify a customer row exists.',
    'An ORDER BY on customer_id': 'ORDER BY only sorts query output and does not constrain stored data.',
    'A non-unique index on orders.customer_id': 'An index can help lookups but does not enforce that the referenced customer exists.'
  },
  'sql-upsert': {
    'GROUP BY ... HAVING': 'These clauses aggregate and filter query results; they do not handle insert conflicts.',
    'UNION ALL': 'UNION ALL combines query result sets and does not update a row that conflicts with a unique key.',
    'CREATE OR REPLACE VIEW': 'This defines a view and does not insert or update table rows.'
  },
  'os-scheduling': {
    'How many users can log in': 'Wrong because login capacity is an authentication and resource policy concern, not the CPU scheduler\'s immediate decision.',
    'Whether a database is normalized': 'Wrong because normalization is a database design choice and has nothing to do with selecting the next runnable process.',
    'How to compress a file': 'Wrong because compression is an application or system service; scheduling decides which process receives CPU time.'
  },
  'os-memory': {
    'It makes files smaller automatically': 'Wrong because file compression changes file representation, while virtual memory manages addresses and pages for running programs.',
    'It prevents all CPU interrupts': 'Wrong because interrupts are part of CPU and device coordination; virtual memory does not eliminate them.',
    'It replaces the file system': 'Wrong because the file system manages persistent files, while virtual memory manages a process\'s logical memory space.'
  },
  'design-scalability': {
    'A way to reduce storage cost only': 'Wrong because storage efficiency can help, but scalability is about handling growth in demand across system resources.',
    'The process of writing SQL queries': 'Wrong because SQL is a data-access language; scalability concerns how the whole system grows under load.',
    'A method to prevent code compilation': 'Wrong because compilation is a build concern and has no relationship to serving more users or requests.'
  },
  'design-caching': {
    'To remove the need for databases': 'Wrong because caches usually complement databases and can be repopulated; they are not the system\'s durable source of truth.',
    'To guarantee security': 'Wrong because caching is primarily a performance technique and can even introduce security concerns if data is shared incorrectly.',
    'To replace all load balancers': 'Wrong because caches store reusable results, while load balancers distribute requests across service instances.'
  },
  'design-loadbalancing': {
    'To store backups': 'Wrong because backup systems preserve data for recovery; a load balancer routes live requests.',
    'To compress logs': 'Wrong because log compression reduces storage usage and does not distribute application traffic.',
    'To remove caching': 'Wrong because caching and load balancing solve different performance problems and are commonly used together.'
  },
  'crypto-symmetric': {
    'Different keys for encryption and decryption': 'Wrong because that describes asymmetric encryption. Symmetric encryption reuses one shared secret key.',
    'No keys used': 'Wrong because encryption requires a secret key to transform and recover protected data.',
    'Only hashes are generated': 'Wrong because hashing creates a one-way digest, while symmetric encryption supports reversible encryption and decryption.'
  },
  'crypto-hash': {
    'To encrypt data in reverse': 'Wrong because a hash is not reversible encryption; it produces a digest that is designed to be difficult to invert.',
    'To store all user passwords in plain text': 'Wrong because password systems should store salted password hashes, never the original plain-text passwords.',
    'To create an index for a CPU': 'Wrong because a hash function maps data to a digest for integrity or lookup uses; it does not create a CPU index.'
  },
  'crypto-rsa': {
    'It uses hashing only': 'Wrong because RSA uses public-key operations based on a key pair; hashing alone does not provide its encryption or signature behavior.',
    'It stores keys in plain text': 'Wrong because key storage is an operational security issue, not what makes an algorithm public-key.',
    'It requires no math': 'Wrong because RSA depends on number theory and modular arithmetic, especially operations involving large prime factors.'
  },
  'cyber-authentication': {
    'To encrypt all files': 'Wrong because encryption protects data confidentiality, while authentication establishes who a user is.',
    'To delete unused accounts': 'Wrong because account lifecycle management is separate from verifying a user\'s identity at sign-in.',
    'To monitor CPU usage': 'Wrong because CPU monitoring is observability, not an identity and access control function.'
  },
  'cyber-phishing': {
    'SQL injection': 'Wrong because SQL injection targets an application\'s database queries, rather than persuading a person to surrender information.',
    'DDoS': 'Wrong because a DDoS overwhelms a service with traffic; it does not primarily use deceptive messages to steal credentials.',
    'Man-in-the-middle': 'Wrong because that attack intercepts communication between parties, while phishing impersonates a trusted source to trick the victim.'
  },
  'cyber-zero-trust': {
    'Always trust internal users': 'Wrong because zero trust rejects location-based assumptions and verifies internal users just as it verifies external users.',
    'Encrypt only external traffic': 'Wrong because encryption scope is not the zero-trust principle; verification and least privilege apply regardless of network location.',
    'Allow anonymous access': 'Wrong because zero trust requires strong identity checks rather than treating unknown users as trusted.'
  },
  'arch-cpu-components': {
    'Control Unit': 'Wrong because the control unit directs instruction execution; it does not perform the arithmetic or logical calculation itself.',
    'Cache': 'Wrong because cache stores frequently needed data and instructions close to the CPU; it is not the calculation unit.',
    'Registers': 'Wrong because registers hold small, fast pieces of data, while the ALU performs operations on those values.'
  },
  'arch-cache': {
    'To store backups': 'Wrong because backups are durable recovery copies, while CPU caches hold temporary copies for faster access.',
    'To replace RAM': 'Wrong because cache is a smaller, faster layer that works alongside RAM rather than replacing its capacity.',
    'To encrypt memory': 'Wrong because encryption protects confidentiality; cache primarily reduces the time needed to reach frequently used data.'
  },
  'arch-risc-vs-cisc': {
    'CISC avoids using instructions': 'Wrong because CISC does use instructions; its distinction is that those instructions may be more complex and feature-rich.',
    'RISC encrypts all instructions': 'Wrong because RISC describes instruction-set design, not an encryption requirement.',
    'CISC eliminates memory': 'Wrong because both architectures use memory; instruction complexity does not remove the memory hierarchy.'
  },
  'se-testing-pyramid': {
    'They run extremely fast': 'Wrong because end-to-end tests usually involve real services and I/O, which makes them slower than unit tests.',
    'They eliminate the need for unit tests': 'Wrong because broad tests do not replace the fast, focused feedback and isolation provided by unit tests.',
    'They guarantee perfect coverage': 'Wrong because an end-to-end path covers only selected workflows and cannot guarantee every behavior is exercised.'
  },
  'se-design-singleton': {
    'It increases performance': 'Wrong because a shared instance does not inherently improve performance and can introduce contention or hidden dependencies.',
    'It guarantees thread safety': 'Wrong because singleton construction and shared mutable state still require explicit synchronization.',
    'It simplifies dependency injection': 'Wrong because global access hides dependencies, making injection, replacement, and testing more difficult.'
  },
  'se-event-sourcing': {
    'It removes the need for databases': 'Wrong because event sourcing is a persistence model and still requires storage for the event log and often projections.',
    'It eliminates concurrency issues': 'Wrong because events still need ordering and conflict handling; recording history does not remove concurrency.',
    'It guarantees constant-time queries': 'Wrong because reconstructing state or querying projections has costs that depend on the event and read model design.'
  },
  'ds-cap-theorem': {
    'To guarantee strict consistency': 'Wrong because an AP choice accepts eventual consistency during a partition in order to keep serving requests.',
    'To reduce server count': 'Wrong because CAP concerns consistency, availability, and partitions, not the number of servers used.',
    'To eliminate replication': 'Wrong because distributed availability generally relies on replication; AP does not remove it.'
  },
  'ds-2pc-limitations': {
    'It scales infinitely': 'Wrong because coordination and participant messaging add overhead, so 2PC does not scale without limit.',
    'It eliminates all network latency': 'Wrong because 2PC requires multiple network rounds and is therefore affected by network latency.',
    'It guarantees perfect fault tolerance': 'Wrong because a failed coordinator can leave participants waiting, which is the protocol\'s classic blocking limitation.'
  },
  'ds-lamport-clocks': {
    'Encrypting timestamps': 'Wrong because Lamport clocks assign logical counters; they do not provide confidentiality for timestamp data.',
    'Reducing CPU usage': 'Wrong because logical clocks help reason about event order and are not primarily an optimization for computation.',
    'Guaranteeing global consistency': 'Wrong because Lamport clocks capture a partial ordering, not a globally consistent state or total knowledge.'
  },
  'net-tcp-congestion': {
    'Congestion Avoidance': 'Wrong because congestion avoidance increases cwnd more cautiously, typically linearly, after the initial exponential probing phase.',
    'Fast Recovery': 'Wrong because fast recovery responds to detected packet loss; it is not the phase that performs exponential startup growth.',
    'Fast Retransmit': 'Wrong because fast retransmit resends a suspected lost segment after duplicate acknowledgments, rather than probing capacity.'
  },
  'net-bgp-convergence': {
    'It uses link-state flooding': 'Wrong because BGP is a path-vector protocol; link-state flooding describes a different routing approach.',
    'It recalculates all shortest paths constantly': 'Wrong because BGP exchanges path-vector updates incrementally and is not constantly running a link-state shortest-path calculation.',
    'It encrypts all routing tables': 'Wrong because encryption is unrelated to the update and path-selection behavior that affects convergence speed.'
  },
  'net-dns-cache-poison': {
    'DNS uses encrypted records': 'Wrong because ordinary DNS records are not inherently protected by encryption, and encryption would not itself describe poisoning impact.',
    'DNS servers never replicate data': 'Wrong because resolver caches and replicated infrastructure are precisely why a false mapping can spread widely.',
    'TTL values prevent caching': 'Wrong because TTL values control cache lifetime; they do not prevent caching or guarantee that a poisoned entry is harmless.'
  },
  'oop-lsp-violation': {
    'A subclass requiring fewer preconditions': 'Wrong because accepting at least the inputs the base type accepts preserves substitutability.',
    'A subclass extending functionality safely': 'Wrong because compatible extensions do not violate LSP when existing base-class expectations still hold.',
    'A subclass overriding methods with compatible behavior': 'Wrong because compatible overrides preserve the contract clients rely on and are consistent with LSP.'
  },
  'oop-metaprogramming': {
    'It prevents polymorphism': 'Wrong because reflection can inspect or alter runtime types; it does not inherently prevent polymorphic dispatch.',
    'It disables inheritance': 'Wrong because inheritance still exists, but reflection can bypass the boundaries that make inherited code predictable.',
    'It forces static linking': 'Wrong because reflection is a runtime mechanism and is not defined by how code is linked.'
  },
  'oop-object-lifecycle': {
    'Objects never reference each other': 'Wrong because objects commonly reference one another, and those relationships are part of the lifecycle challenge.',
    'Constructors always free memory': 'Wrong because constructors initialize objects; freeing memory is a separate responsibility handled by destruction or explicit release.',
    'Destructors run automatically at compile time': 'Wrong because destruction happens during execution, and manual-memory languages require deliberate lifetime management.'
  },
  'frontend-accessibility': {
    '<div onclick="save()">Save</div>': 'Wrong because a generic div does not have native button behavior or keyboard/focus semantics built in.',
    '<span role="button">Save</span>': 'Wrong because it can be made accessible, but a native button is safer and simpler for a straightforward action control.',
    '<input type="text" value="Save">': 'Wrong because it is a text field, not an action element, and it would be confusing as a button control.'
  },
  'devops-observability': {
    'Increase replica count without measuring': 'Wrong because scaling without diagnosis can hide a faulty dependency or route while increasing cost and complexity.',
    'Delete old containers': 'Wrong because removing infrastructure without evidence can make service availability worse while losing historical context.',
    'Disable health checks': 'Wrong because health checks are meant to surface failure early, not hide it.'
  },
  'cloud-scaling': {
    'Keep a fixed cluster of oversized servers': 'Wrong because it wastes capacity during low traffic and still leaves the service unable to adapt gracefully to spikes.',
    'Run every request on a single instance': 'Wrong because a single instance becomes a bottleneck and offers no resilience during demand surges.',
    'Disable instance health checks': 'Wrong because unhealthy nodes would stay in the pool and make the service less reliable.'
  },
  'platform-golden-path': {
    'It makes every project slower to ship': 'Wrong because the platform reduces duplicate work and repeated setup. A good golden path speeds delivery while keeping guardrails in place.',
    'It eliminates the need for CI/CD': 'Wrong because CI/CD is still necessary; a platform just makes the workflow repeatable and supported.',
    'It removes all architectural decisions': 'Wrong because platforms provide a default path, not a complete elimination of engineering choices.'
  },
  'product-north-star': {
    'Choose features by loudest stakeholder voice': 'Wrong because stakeholder volume does not equal user impact or measurable business value.',
    'Ship everything in the next sprint': 'Wrong because broad delivery without prioritization dilutes focus and creates more confusion than clarity.',
    'Keep all experiments without review': 'Wrong because unreviewed experiments create wasted effort and make it harder to learn which ideas actually help customers.'
  },
  'security-alert-fatigue': {
    'Turn off noisy alerts entirely': 'Wrong because silencing alerts removes visibility and can leave real incidents unnoticed.',
    'Ignore logs from production': 'Wrong because production logs are a key source of evidence for detecting and investigating attacks.',
    'Route every alert to the same engineer without triage': 'Wrong because operational bottlenecks and poor prioritization make real incidents slower to resolve.'
  }
};

export async function GET() {
  return NextResponse.json({
    quests: quests.map((quest) => ({
      ...quest,
      choiceExplanations: {
        ...quest.choiceExplanations,
        ...choiceExplanations[quest.id],
        [quest.correctAnswer]: quest.explanation,
      },
    })),
  });
}

export async function POST(request: Request) {
  if (request.headers.get('content-length')) {
    const contentLength = Number(request.headers.get('content-length'));
    if (Number.isFinite(contentLength) && contentLength > 8_000) {
      return NextResponse.json({ error: 'Request exceeds the 8 KB limit.' }, { status: 413 });
    }
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid quest answer payload.' }, { status: 400 });
  }

  const { questId, answer } = body as { questId?: unknown; answer?: unknown };
  if (typeof questId !== 'string' || typeof answer !== 'string') {
    return NextResponse.json({ error: 'Provide a quest ID and answer.' }, { status: 400 });
  }

  const quest = quests.find((item) => item.id === questId);
  if (!quest) {
    return NextResponse.json({ error: 'Quest not found.' }, { status: 404 });
  }

  const isCorrect = quest.correctAnswer === answer;
  return NextResponse.json({
    questId,
    isCorrect,
    xpAwarded: isCorrect ? quest.xp : 0,
    correctAnswer: quest.correctAnswer,
    explanation: quest.explanation,
  });
}
