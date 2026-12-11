// SINGLE SOURCE OF TRUTH. The website AND the AI agent both read this file.
// Edit it and both update automatically.

export const profile = {
  name: "Harshitha Chowdary",
  role: "Senior Data Engineer · Cloud Data Platforms · AI/ML Data Infrastructure",
  tagline: "I build the data platforms that production analytics and AI applications run on.",
  location: "New York City, NY",
  email: "harshithac2303@gmail.com",
  links: {
    github: "https://github.com/Harshitha-CM",
    linkedin: "https://linkedin.com/in/harshithaac",
  },
  about:
    "Data Engineer with 5+ years of experience designing production-scale data platforms, distributed processing systems, and reliable batch and streaming pipelines using Python, SQL, Apache Spark, Kafka, and Databricks. Works across AWS, Azure, and GCP, with expertise in ETL/ELT, data modeling, workflow orchestration, performance optimization, and data quality. Skilled at building analytics-ready datasets and integrating data platforms with LLM-powered applications and machine learning workflows.",
  certifications: [
    "Databricks Certified Generative AI Engineer Associate (Databricks)",
    "AWS Certified Data Engineer – Associate (Amazon Web Services)",
  ],
  skills: {
    Programming: ["Python", "SQL", "Scala", "Go", "Java", "Bash"],
    "Data Engineering": ["Apache Spark", "PySpark", "Kafka", "Apache Flink", "Databricks", "Delta Lake", "Spark Structured Streaming", "Airflow", "dbt", "ETL/ELT", "Data Modeling"],
    "Cloud & Databases": ["AWS (S3, Glue, Lambda, Kinesis, Redshift)", "Azure (Data Factory, Databricks, Synapse)", "GCP (BigQuery, Dataflow, Cloud Run)", "Snowflake", "PostgreSQL", "MySQL"],
    "AI & ML": ["Databricks Genie", "LLMs", "RAG", "LangChain", "OpenAI API", "FAISS", "Vector Search", "Embeddings", "Scikit-learn", "XGBoost"],
    "DevOps & Orchestration": ["Terraform", "Docker", "Kubernetes", "Astronomer", "Tekton", "Azure DevOps", "GitHub", "CI/CD", "REST APIs"],
    "Data Reliability": ["Data Quality", "Schema Evolution", "Data Validation", "Data Reconciliation", "Data Lineage", "Anomaly Detection", "Pipeline Monitoring"],
  } as Record<string, string[]>,
  projects: [
    {
      name: "Agentic Portfolio",
      summary:
        "This site: a portfolio with an AI agent that answers questions about me, grounded in one profile file, with streaming responses and guardrails against making things up.",
      tech: ["Next.js", "Claude API", "Tailwind", "Streaming"],
      link: "https://github.com/Harshitha-CM/portfolio",
    },
    {
      name: "QueryPilot: Self-Correcting Data Analyst Agent",
      summary:
        "Text-to-SQL agent that writes queries, runs them in a read-only DuckDB sandbox (AST guard, locked config, row cap, timeout), reads its own errors and retries. Includes a 50-question execution-accuracy benchmark with a one-shot baseline.",
      tech: ["Python", "Claude API", "DuckDB", "sqlglot", "Streamlit"],
      link: "https://github.com/Harshitha-CM/querypilot",
    },
    {
      name: "Distributed Data Ingestion and Processing Engine",
      summary:
        "Event-processing engine in Go (goroutines, channels, worker pools) ingesting from REST APIs and Kafka, with batching, schema validation, automated retries and dead-letter processing, persisted to PostgreSQL.",
      tech: ["Go", "Kafka", "PostgreSQL", "Docker"],
      link: "",
    },
    {
      name: "AI-Powered Resume Analyzer and Job Matcher",
      summary:
        "LLM-powered app that analyzes candidate profiles against job requirements, using RAG with embeddings and FAISS semantic retrieval, plus Logistic Regression and XGBoost for relevance ranking.",
      tech: ["Python", "LangChain", "OpenAI API", "FAISS", "XGBoost", "Streamlit"],
      link: "https://github.com/Harshitha-CM/resume-job-matcher",
    },
    {
      name: "Cloud-Based Sentiment Analysis on Historical Texts",
      summary:
        "NLP pipelines over 15+ historical text datasets; improved distributed processing efficiency by 35% via MapReduce optimization, LDA topic modeling and PCA.",
      tech: ["AWS Glue", "Lambda", "Step Functions", "Hadoop", "Hive", "NLP"],
      link: "",
    },
  ],
  experience: [
    {
      title: "Senior Data Engineer",
      org: "SG Analytics, New York City, NY",
      period: "Sep 2025 – Present",
      highlights: [
        "Modernized production Apache Flink streaming pipelines and dbt/Redshift workloads by migrating to Databricks and Spark Structured Streaming, re-engineering Kafka transformations and validating source-to-target consistency.",
        "Architected batch and real-time pipelines with Python, SQL, PySpark, Kafka and Delta Lake, producing validated analytics-ready datasets for analytics and AI applications.",
        "Designed reliable Delta Lake workflows: incremental ingestion, MERGE operations, schema evolution, idempotent writes.",
        "Developed an LLM-powered conversational analytics application using Databricks Genie, Python, SQL and Delta Lake, enabling natural-language querying of curated Gold-layer datasets and business metrics.",
        "Built reusable Python/SQL data-quality frameworks: schema validation, anomaly detection, automated reconciliation, failed-record handling.",
        "Orchestrated pipelines with Apache Airflow and Astronomer (dependency management, retries, failure monitoring).",
        "Engineered GCP infrastructure (BigQuery, Dataflow, Cloud Run) with Terraform, Tekton and GitHub CI/CD.",
      ],
    },
    {
      title: "Azure Data Engineer",
      org: "ADP, Atlanta, GA",
      period: "Jan 2024 – Aug 2025",
      highlights: [
        "Built enterprise pipelines with Python, SQL, PySpark, Azure Data Factory, Databricks and Airflow, processing 150M+ monthly payroll and tax records at 99.9% SLA compliance.",
        "Developed reusable PySpark frameworks (incremental ingestion, schema evolution, automated validation, fault tolerance), cutting data refresh cycles by several hours.",
        "Designed dimensional models and optimized distributed SQL across Azure Synapse, BigQuery and Databricks, improving downstream query performance by 45%.",
        "Optimized Spark workloads (partition pruning, Z-ordering, caching), reducing Databricks compute costs by 30%.",
        "Automated infrastructure and CI/CD with Terraform, Azure DevOps, Docker and Kubernetes, improving release velocity by 60%.",
      ],
    },
    {
      title: "Associate Data Engineer",
      org: "Edvensoft Solutions, Chennai, India",
      period: "May 2021 – Jul 2023",
      highlights: [
        "Developed batch ETL pipelines with Python, SQL, AWS Glue, Lambda, Step Functions, Airflow and Redshift.",
        "Built real-time event-processing pipelines with Apache Flink and Amazon Kinesis, enabling sub-minute processing for fraud analytics.",
        "Built reusable Python ingestion frameworks integrating PostgreSQL, MySQL, REST APIs and S3 with incremental loading, validation and reconciliation.",
        "Optimized Redshift queries and S3 data lake architecture: 2x query performance, 40% lower analytical costs.",
      ],
    },
  ],
  education: [
    {
      school: "University of North Carolina at Charlotte",
      degree: "Master of Science in Computer Science",
      period: "May 2025",
    },
  ],
  extra: [] as string[],
};

export type Profile = typeof profile;
