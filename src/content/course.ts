import type { Floor, Topic } from './types'

// The whole course: seven floors, their topics and their lessons, in the order of the class.
// A lesson gets an id when it is written. Without an id it is shown as "coming soon".
export const floors: Floor[] = [
  {
    number: 1,
    title: { az: 'giriş və hazırlıq', en: 'introduction & setup' },
    topics: [
      {
        id: 'introduction-and-daily-ai',
        title: { az: 'giriş və gündəlik AI', en: 'introduction & daily AI' },
        lessons: [
          { id: 'email-and-pc-setup', title: { az: 'tanışlıq, email və kompüterin qurulması', en: 'meeting, email and PC setups' } },
          { id: 'methodology-and-curriculum', title: { az: 'metodologiya və tədris proqramı', en: 'methodology & curriculum' } },
          { id: 'how-ai-works', title: { az: 'AI necə işləyir: modellər, növlər və alətlər', en: 'how AI works: models, types and tools' } },
          { id: 'platforms-and-languages', title: { az: 'platformalar və proqramlaşdırma dilləri', en: 'platforms & programming languages' } },
        ],
      },
      {
        id: 'git-and-ai-assisted-coding',
        title: { az: 'Git və AI ilə kod yazmaq', en: 'Git & AI-assisted coding' },
        lessons: [
          { id: 'introduction-to-git', title: { az: 'Git-ə giriş və əsas əmrlər', en: 'introduction to Git & basic commands' } },
          { id: 'branching-and-merging', title: { az: 'branching və merging', en: 'branching and merging' } },
          { id: 'ai-pair-programming', title: { az: 'Claude Code və Copilot ilə AI pair programming', en: 'AI pair programming with Claude Code and Copilot' } },
        ],
      },
    ],
  },
  {
    number: 2,
    title: { az: 'proqram arxitekturası', en: 'software architecture' },
    topics: [
      {
        id: 'algorithms-and-data-structures',
        title: { az: 'alqoritmlər və data strukturları', en: 'algorithms & data structures' },
        lessons: [
          { id: 'introduction-to-algorithms', title: { az: 'alqoritmlərə giriş', en: 'introduction to algorithms' } },
          { id: 'flowcharts', title: { az: 'flowchart ilə məsələ həlli', en: 'problem-solving with flowcharts' } },
          { id: 'variables-and-operations', title: { az: 'dəyişənlər, data tipləri, əməliyyatlar', en: 'variables, data types, operations' } },
          { id: 'conditions', title: { az: 'control flow: şərtlər', en: 'control flow: conditional statements' } },
          { id: 'loops', title: { az: 'dövrlər: təkrarlanan addımlar', en: 'loops: iterative constructs' } },
          { id: 'functions-and-modular-design', title: { az: 'funksiyalar və modullu dizayn', en: 'functions and modular design' } },
          { id: 'introduction-to-data-structures', title: { az: 'data strukturlarına giriş', en: 'introduction to data structures' } },
          { id: 'arrays-and-operations', title: { az: 'array-lər və əsas əməliyyatlar', en: 'arrays and basic operations' } },
          { id: 'linked-lists', title: { az: 'linked list-lər', en: 'linked lists' } },
          { id: 'stacks-and-queues', title: { az: 'stack və queue', en: 'stacks and queues' } },
          { id: 'trees', title: { az: 'ağaclar (trees)', en: 'trees' } },
        ],
      },
      {
        id: 'csharp-fundamentals',
        title: { az: 'C# əsasları', en: 'C# fundamentals' },
        lessons: [
          { id: 'introduction-to-csharp', title: { az: 'C# və onun ekosisteminə giriş', en: 'introduction to C# and its ecosystem' } },
          { id: 'csharp-syntax', title: { az: 'C# sintaksisinə giriş', en: 'introduction to C# syntax' } },
          { id: 'variables-and-data-types', title: { az: 'dəyişənlər və data tipləri', en: 'variables and data types' } },
          { id: 'types-objects-and-instances', title: { az: 'tiplər, obyektlər və instance-lar', en: 'types, objects and instances' } },
          { id: 'operators-and-expressions', title: { az: 'operatorlar və ifadələr', en: 'operators and expressions' } },
          { id: 'control-flow-statements', title: { az: 'control flow statement-ləri', en: 'control flow statements' } },
          { id: 'methods-and-parameters', title: { az: 'method-lar və parametrlər', en: 'methods and parameters' } },
          { id: 'debugging', title: { az: 'debugging', en: 'debugging' } },
          { id: 'arrays-in-csharp', title: { az: 'C#-da array-lər', en: 'arrays in C#' } },
          { id: 'strings', title: { az: 'string-lər və onlarla iş', en: 'strings and string manipulation' } },
          { id: 'exception-handling', title: { az: 'xətaların idarəsi (exception handling)', en: 'exception handling' } },
          { id: 'collections-and-lists', title: { az: 'collection-lar və list-lər', en: 'collections and lists' } },
          { id: 'enums', title: { az: 'enum-lar', en: 'enums' } },
        ],
      },
      {
        id: 'ai-development-tools',
        title: { az: 'AI proqramlaşdırma alətləri', en: 'AI development tools' },
        lessons: [
          { id: 'ai-coding-tools', title: { az: 'AI kod alətləri: Claude Code, Copilot, Cursor və Antigravity', en: 'AI coding tools: Claude Code, Copilot, Cursor and Antigravity' } },
          { id: 'ai-agents-mcp-and-local-models', title: { az: 'AI agentlər, MCP və lokal modellər', en: 'AI agents, MCP and local models' } },
        ],
      },
      {
        id: 'object-oriented-programming',
        title: { az: 'obyektyönümlü proqramlaşdırma', en: 'object-oriented programming' },
        lessons: [
          { id: 'introduction-to-oop', title: { az: 'OOP-yə giriş', en: 'introduction to OOP' } },
          { id: 'classes-and-objects', title: { az: 'class-lar və obyektlər', en: 'classes and objects' } },
          { id: 'constructors-and-object-lifetime', title: { az: 'constructor-lar və obyektin ömrü', en: 'constructors and object lifetime' } },
          { id: 'encapsulation', title: { az: 'encapsulation', en: 'encapsulation' } },
          { id: 'inheritance', title: { az: 'inheritance', en: 'inheritance' } },
          { id: 'polymorphism', title: { az: 'polymorphism', en: 'polymorphism' } },
          { id: 'abstraction', title: { az: 'abstraction', en: 'abstraction' } },
        ],
      },
      {
        id: 'csharp-advanced',
        title: { az: 'qabaqcıl C# və real tətbiqlər', en: 'C# advanced & real-world applications' },
        lessons: [
          { id: 'generics', title: { az: 'generics', en: 'generics' } },
          { id: 'linq', title: { az: 'LINQ', en: 'LINQ' } },
          { id: 'asynchronous-programming', title: { az: 'asinxron proqramlaşdırma', en: 'asynchronous programming' } },
          { id: 'dependency-injection', title: { az: 'dependency injection', en: 'dependency injection' } },
        ],
      },
      {
        id: 'llm-fundamentals',
        title: { az: 'LLM əsasları', en: 'LLM fundamentals' },
        lessons: [
          { id: 'how-llms-work', title: { az: 'LLM necə işləyir: token, embedding və kontekst', en: 'how LLMs work: tokens, embeddings, and context' } },
          { id: 'prompt-engineering', title: { az: 'prompt engineering əsasları', en: 'prompt engineering fundamentals' } },
          { id: 'limitations-and-responsible-ai', title: { az: 'məhdudiyyətlər, hallüsinasiyalar və məsuliyyətli AI', en: 'limitations, hallucinations, and responsible AI' } },
          { id: 'prompt-injection-and-llm-security', title: { az: 'prompt injection və LLM təhlükəsizliyi (OWASP LLM Top 10)', en: 'prompt injection and LLM security (OWASP LLM Top 10)' } },
        ],
      },
    ],
  },
  {
    number: 3,
    title: { az: 'database və SQL', en: 'database & SQL' },
    topics: [
      {
        id: 'sql-and-database-design',
        title: { az: 'SQL və database dizaynı', en: 'SQL & database design' },
        lessons: [
          { id: 'databases-and-types', title: { az: 'database-lər və növləri: SQL, NoSQL, fayl əsaslı', en: 'databases and their types: SQL, NoSQL, file-based' } },
          { id: 'creating-databases-and-tables', title: { az: 'database və cədvəl yaratmaq', en: 'creating databases and tables' } },
          { id: 'altering-tables', title: { az: 'cədvəlin strukturunu dəyişmək', en: 'altering table structures' } },
          { id: 'constraints', title: { az: 'constraint-lər: primary key, foreign key, unique, not null və check', en: 'constraints: primary key, foreign key, unique, not null, and check' } },
          { id: 'querying-data', title: { az: 'data sorğulamaq: SELECT, WHERE və ORDER BY', en: 'querying data: SELECT, WHERE and ORDER BY' } },
          { id: 'changing-data', title: { az: 'data əlavə etmək, dəyişmək və silmək (DML)', en: 'inserting, updating and deleting data (DML)' } },
          { id: 'joins', title: { az: 'cədvəlləri birləşdirmək: inner, left, right və full join', en: 'joining tables: inner, left, right, and full join' } },
          { id: 'aggregating-data', title: { az: 'datanı qruplaşdırmaq: GROUP BY, HAVING və subquery-lər', en: 'aggregating data: GROUP BY, HAVING and subqueries' } },
        ],
      },
      {
        id: 'entity-framework-core',
        title: { az: 'Entity Framework Core ilə ORM', en: 'ORM with Entity Framework Core' },
        lessons: [
          { id: 'introduction-to-orm', title: { az: 'ORM və Entity Framework-ə giriş', en: 'introduction to ORM and Entity Framework' } },
          { id: 'crud-operations', title: { az: 'Entity Framework ilə CRUD əməliyyatları', en: 'performing CRUD operations with Entity Framework' } },
          { id: 'relationships', title: { az: 'əlaqələr və navigation property-lər', en: 'modeling relationships and navigation properties' } },
          { id: 'migrations', title: { az: 'migration-lar və database sxeminin dəyişməsi', en: 'migrations and database schema evolution' } },
          { id: 'queries-and-performance', title: { az: 'LINQ ilə sorğular və performansın əsasları', en: 'querying with LINQ and performance essentials' } },
        ],
      },
      {
        id: 'ai-apps-with-dotnet',
        title: { az: '.NET ilə AI tətbiqləri qurmaq', en: 'building AI apps with .NET' },
        lessons: [
          { id: 'calling-an-ai-api', title: { az: 'C#-dan Claude / OpenAI API çağırmaq', en: 'calling the Claude / OpenAI API from C#' } },
          { id: 'structured-output-and-tools', title: { az: 'structured output və tool / function calling', en: 'structured output and tool / function calling' } },
          { id: 'conversation-state-and-memory', title: { az: 'söhbətin vəziyyəti və yaddaşı', en: 'managing conversation state and memory' } },
          { id: 'streaming-responses', title: { az: 'cavabları real vaxtda göstərmək (streaming)', en: 'streaming responses in real time' } },
          { id: 'multimodal-input', title: { az: 'multimodal giriş: şəkillər, PDF-lər və sənədlər', en: 'multimodal input: images, PDFs and documents' } },
          { id: 'building-an-mcp-server', title: { az: 'C#-da öz MCP serverini qurmaq', en: 'building your own MCP server in C#' } },
        ],
      },
    ],
  },
  {
    number: 4,
    title: { az: 'web proqramlaşdırma', en: 'web development' },
    topics: [
      {
        id: 'html-and-css',
        title: { az: 'web-in təməli: HTML və CSS', en: 'web foundations: HTML & CSS' },
        lessons: [
          { id: 'how-the-web-works', title: { az: 'internet, web və brauzer səhifəni necə çəkir', en: 'the internet, web and browser rendering' } },
          { id: 'backend-and-web-servers', title: { az: 'backend və web serverlər', en: 'backend & web servers' } },
          { id: 'html-basics', title: { az: 'HTML əsasları', en: 'HTML basics' } },
          { id: 'semantic-html', title: { az: 'semantik HTML', en: 'semantic HTML' } },
          { id: 'forms-and-validation', title: { az: 'formalar və validasiya', en: 'forms and validations' } },
          { id: 'ux-and-accessibility', title: { az: 'UX/UI prinsipləri və accessibility əsasları', en: 'UX/UI principles & accessibility basics' } },
          { id: 'css-basics', title: { az: 'CSS əsasları', en: 'CSS basics' } },
          { id: 'layouts-and-responsive-design', title: { az: 'layout və responsive dizayn', en: 'layouts & responsive design' } },
          { id: 'css-frameworks', title: { az: 'CSS framework-lər (məsələn, Tailwind)', en: 'CSS frameworks (e.g., Tailwind)' } },
        ],
      },
      {
        id: 'javascript',
        title: { az: 'JavaScript', en: 'JavaScript' },
        lessons: [
          { id: 'javascript-basics', title: { az: 'JavaScript əsasları', en: 'JavaScript basics' } },
          { id: 'dom-and-bom', title: { az: 'DOM və BOM ilə iş', en: 'DOM & BOM manipulation' } },
          { id: 'fetch-api-and-ajax', title: { az: 'Fetch API və AJAX', en: 'Fetch API and AJAX' } },
        ],
      },
      {
        id: 'aspnet-core-fundamentals',
        title: { az: 'ASP.NET Core əsasları', en: 'ASP.NET Core fundamentals' },
        lessons: [
          { id: 'introduction-to-aspnet-core', title: { az: 'ASP.NET Core-a giriş', en: 'introduction to ASP.NET Core' } },
          { id: 'setting-up-a-project', title: { az: 'ASP.NET Core layihəsi qurmaq', en: 'setting up an ASP.NET Core project' } },
          { id: 'service-container', title: { az: 'dependency injection (service container)', en: 'dependency injection (service container)' } },
          { id: 'middleware', title: { az: 'middleware', en: 'middleware' } },
          { id: 'configuration-and-options', title: { az: 'konfiqurasiya və options', en: 'configuration and options' } },
          { id: 'routing-and-model-binding', title: { az: 'routing və model binding', en: 'routing & model binding' } },
          { id: 'error-handling', title: { az: 'xətaların idarəsi', en: 'error handling' } },
          { id: 'entity-framework-core-in-aspnet-core', title: { az: 'ASP.NET Core-a Entity Framework Core qoşmaq', en: 'integrating Entity Framework Core in ASP.NET Core' } },
        ],
      },
      {
        id: 'mvc-and-razor',
        title: { az: 'web tətbiqlər: MVC və Razor', en: 'web apps: MVC & Razor' },
        lessons: [
          { id: 'mvc-and-razor-views', title: { az: 'MVC və Razor Views', en: 'MVC & Razor Views' } },
        ],
      },
      {
        id: 'apis-and-web-security',
        title: { az: 'ASP.NET Core ilə API və web təhlükəsizliyi', en: 'APIs & web security with ASP.NET Core' },
        lessons: [
          { id: 'restful-apis-with-controllers', title: { az: 'controller-lərlə RESTful API qurmaq', en: 'building RESTful APIs with controllers' } },
          { id: 'authentication-and-authorization-with-identity', title: { az: 'ASP.NET Core Identity ilə authentication və authorization', en: 'authentication & authorization with ASP.NET Core Identity' } },
          { id: 'calling-your-api-from-the-browser', title: { az: 'öz API-ni brauzerdən çağırmaq: fetch, CORS və auth', en: 'consuming your API from the browser: fetch, CORS and auth' } },
          { id: 'owasp-top-10', title: { az: 'web təhlükəsizliyinin əsasları: OWASP Top 10', en: 'web security essentials: OWASP Top 10' } },
          { id: 'secrets-and-dependency-security', title: { az: 'secret-lər, konfiqurasiya və dependency təhlükəsizliyi', en: 'secrets, configuration and dependency security' } },
        ],
      },
      {
        id: 'rag-agents-and-evals',
        title: { az: 'RAG, agentlər, eval-lar və optimallaşdırma', en: 'RAG, agents, evals & optimization' },
        lessons: [
          { id: 'vector-embeddings-and-semantic-search', title: { az: 'vector embedding və semantik axtarış', en: 'vector embeddings and semantic search' } },
          { id: 'vector-databases', title: { az: 'vector database-lərlə iş', en: 'working with vector databases' } },
          { id: 'building-a-rag-pipeline', title: { az: 'RAG pipeline qurmaq', en: 'building a RAG pipeline' } },
          { id: 'ai-agents-and-tool-use', title: { az: 'AI agentlər, tool use və müstəqil qərarlar', en: 'AI agents, tool use, and autonomous decisions' } },
          { id: 'evaluating-ai-features', title: { az: 'AI funksiyalarını qiymətləndirmək: eval dataset və metrikalar', en: 'evaluating AI features: eval datasets and metrics' } },
          { id: 'llm-as-judge-and-regression-tests', title: { az: 'LLM-as-judge və prompt-lar üçün regression testləri', en: 'LLM-as-judge and regression testing for prompts' } },
          { id: 'prompt-caching-and-cost', title: { az: 'prompt caching ilə xərc və performans', en: 'cost and performance optimization with prompt caching' } },
        ],
      },
      {
        id: 'architecture-caching-and-real-time',
        title: { az: 'arxitektura, caching və real vaxt', en: 'architecture, caching & real-time' },
        lessons: [
          { id: 'architecture-solid-and-design-patterns', title: { az: 'arxitektura, SOLID və design pattern-lər', en: 'architecture, SOLID and design patterns' } },
          { id: 'caching', title: { az: 'caching', en: 'caching' } },
          { id: 'real-time-communication', title: { az: 'real vaxtda əlaqə', en: 'real-time communication' } },
        ],
      },
      {
        id: 'production-readiness',
        title: { az: 'production-a hazırlıq: testlər, dayanıqlıq və müşahidə', en: 'production readiness: testing, resilience & observability' },
        lessons: [
          { id: 'unit-testing-tdd-and-mocking', title: { az: 'unit test, TDD və mocking', en: 'unit testing, TDD and mocking' } },
          { id: 'integration-testing-and-test-coverage', title: { az: 'integration test və test coverage', en: 'integration testing and test coverage' } },
          { id: 'resilience', title: { az: 'dayanıqlıq: retry, timeout və circuit breaker', en: 'resilience: retry, timeout and circuit breaker' } },
          { id: 'logging-and-health-checks', title: { az: 'müşahidə: structured logging və health check-lər', en: 'observability: structured logging and health checks' } },
          { id: 'monitoring-ai-cost-tokens-and-latency', title: { az: 'AI-ın xərcini, token-lərini və gecikməsini izləmək', en: 'monitoring AI cost, tokens and latency' } },
        ],
      },
    ],
  },
  {
    number: 5,
    title: { az: 'DevOps', en: 'DevOps' },
    topics: [
      {
        id: 'devops-and-deployment',
        title: { az: 'DevOps və deployment', en: 'DevOps & deployment' },
        lessons: [
          { id: 'what-is-devops', title: { az: 'DevOps nədir?', en: 'what is DevOps?' } },
          { id: 'hosting-models-and-environments', title: { az: 'hosting modelləri və mühitlər', en: 'hosting models & environments' } },
          { id: 'containerization', title: { az: 'konteynerləşdirmə', en: 'containerization' } },
          { id: 'ci-cd', title: { az: 'CI/CD anlayışları və workflow-lar', en: 'CI/CD concepts and workflows' } },
        ],
      },
    ],
  },
  {
    number: 6,
    title: { az: 'AI yekun layihəsi', en: 'AI capstone project' },
    topics: [
      {
        id: 'ai-capstone-project',
        title: { az: 'AI yekun layihəsi', en: 'AI capstone project' },
        lessons: [
          { id: 'choosing-the-project', title: { az: 'layihə seçmək, MVP həcmi və pitch', en: 'choosing the project, MVP scope and pitch' } },
          { id: 'requirements-and-tech-stack', title: { az: 'tələblər və tech stack', en: 'defining requirements and tech stack' } },
          { id: 'planning-the-architecture', title: { az: 'tətbiqin arxitekturasını planlamaq', en: 'planning application architecture' } },
          { id: 'designing-the-data-model', title: { az: 'AI ilə data modeli qurmaq', en: 'designing the data model with AI' } },
          { title: { az: 'CRUD və biznes məntiqi', en: 'implementing CRUD and business logic' } },
          { title: { az: 'istifadəçi interfeysi qurmaq', en: 'building the user interface' } },
          { title: { az: 'chat / RAG / agent funksiyası əlavə etmək', en: 'adding a chat / RAG / agent feature' } },
          { title: { az: 'validasiya və xətaların idarəsi', en: 'adding validation and error handling' } },
          { title: { az: 'AI ilə test və debugging', en: 'testing and debugging with AI' } },
          { title: { az: 'tətbiqi production-a çıxarmaq', en: 'deploying the application to production' } },
          { title: { az: 'demo və sənədləri hazırlamaq', en: 'preparing the demo and documentation' } },
          { title: { az: 'layihəni təqdim etmək', en: 'presenting the project' } },
        ],
      },
    ],
  },
  {
    number: 7,
    title: { az: 'işə düzəlmək', en: 'hiring' },
    topics: [
      {
        id: 'hiring-process',
        title: { az: 'IT-də işə qəbul prosesi', en: 'hiring process in tech' },
        lessons: [
          { id: 'tech-companies-and-salaries', title: { az: 'azərbaycanda IT şirkətləri və maaşlar', en: 'tech companies and salary landscape in azerbaijan' } },
          { id: 'developer-portfolio-and-linkedin', title: { az: 'AI dövründə developer portfolio və LinkedIn', en: 'developer portfolio & LinkedIn in the AI era' } },
          { id: 'technical-cv', title: { az: '.NET və AI rolları üçün texniki CV', en: 'technical CV for .NET and AI roles' } },
          { id: 'interview-stages', title: { az: 'backend və AI müsahibəsinin mərhələləri', en: 'backend & AI interview stages' } },
          { id: 'live-coding-and-take-home', title: { az: 'live coding, ev tapşırığı və AI qaydaları', en: 'live coding, take-home and AI tool policy' } },
        ],
      },
    ],
  },
]

// Every lesson of some topics, in one list.
export function lessonsOf(topics: Topic[]) {
  return topics.flatMap((topic) => topic.lessons)
}

// Every written lesson of some topics.
export function readyLessonIds(topics: Topic[]): string[] {
  return lessonsOf(topics).flatMap((lesson) => lesson.id ?? [])
}

// Where a written lesson is: its floor, its topic and its place in the course list.
export function findLesson(lessonId: string | undefined) {
  if (lessonId === undefined) return undefined
  for (const floor of floors) {
    for (const topic of floor.topics) {
      const lesson = topic.lessons.find((one) => one.id === lessonId)
      if (lesson) return { floor, topic, lesson }
    }
  }
  return undefined
}

export function findTopic(topicId: string | undefined) {
  for (const floor of floors) {
    const topic = floor.topics.find((one) => one.id === topicId)
    if (topic) return { floor, topic }
  }
  return undefined
}

// The three quizzes of the course, and the topics they ask about.
export const courseQuizzes = [
  {
    number: 1,
    title: { az: 'alqoritmlər, C# və OOP', en: 'algorithms, C# and OOP' },
    topicIds: ['algorithms-and-data-structures', 'csharp-fundamentals', 'object-oriented-programming', 'csharp-advanced'],
  },
  {
    number: 2,
    title: { az: 'SQL, EF Core və ASP.NET Core', en: 'SQL, EF Core and ASP.NET Core' },
    topicIds: ['sql-and-database-design', 'entity-framework-core', 'aspnet-core-fundamentals', 'mvc-and-razor'],
  },
  {
    number: 3,
    title: { az: 'API təhlükəsizliyi, AI funksiyaları və production', en: 'API security, AI features and production' },
    topicIds: ['apis-and-web-security', 'rag-agents-and-evals', 'architecture-caching-and-real-time', 'production-readiness'],
  },
]
