/* ================= catalogue ================= */
var READY = /*@READY@*/["dp-900"];
var COUNTS = /*@COUNTS@*/{};
var SG_URL = "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/";
var ASSOC_FACTS = [["700", "score needed to pass, on a 1–1,000 scale"], ["~100 min", "typical answering time; confirm when you book"], ["Case studies", "associate exams can include scenario-based case studies"], ["Renew yearly", "free online renewal assessment on Microsoft Learn"]];
var GUIDES = [
 { slug: "az-900", key: "az900", code: "AZ-900", level: "Fundamentals", title: "Microsoft Azure Fundamentals", cert: "Microsoft Certified: Azure Fundamentals", role: "For anyone starting with cloud concepts and Microsoft Azure.", asOf: "July 20, 2026", tags: ["Cloud concepts", "Azure services", "Governance"],
   audience: "You're starting an Azure career and want to show foundational knowledge of cloud concepts and Azure: architecture, core compute, networking and storage services, and the tools for securing, governing and managing Azure. Some IT experience helps.",
   why: "Start with AZ-900. It covers cloud concepts and the core Azure services, security and governance that every other Azure exam assumes.",
   facts: [["700", "score needed to pass, on a 1–1,000 scale"], ["~45 min", "typical answering time; confirm when you book"], ["No labs", "multiple choice, matching, yes/no and drag-and-drop items"], ["No expiry", "Fundamentals certifications don't need renewing"]],
   sugg: ["Availability zone", "Resource group", "Management group", "Azure Policy", "RBAC", "Conditional Access", "ExpressRoute", "Storage tiers", "Pricing calculator", "Azure Advisor"],
   domains: [
     { n: "Describe cloud concepts", short: "Cloud concepts", w: "25–30%", s: ["Describe cloud computing", "Describe the benefits of using cloud services", "Describe cloud service types"] },
     { n: "Describe Azure architecture and services", short: "Architecture and services", w: "35–40%", s: ["Describe the core architectural components of Azure", "Describe Azure compute and networking services", "Describe Azure storage services", "Describe Azure identity, access, and security"] },
     { n: "Describe Azure management and governance", short: "Management and governance", w: "30–35%", s: ["Describe cost management in Azure", "Describe features and tools in Azure for governance and compliance", "Describe features and tools for managing and deploying Azure resources", "Describe monitoring tools in Azure"] } ] },
 { slug: "dp-900", key: "dp900", code: "DP-900", level: "Fundamentals", title: "Microsoft Azure Data Fundamentals", cert: "Microsoft Certified: Azure Data Fundamentals", role: "For anyone starting out with data in the cloud.", asOf: "July 21, 2026", tags: ["Data concepts", "SQL basics", "Azure data services"],
   why: "Start with DP-900. It covers the core data concepts the other four exams assume.",
   facts: [["700", "score needed to pass, on a 1–1,000 scale"], ["~45 min", "typical answering time; confirm when you book"], ["No labs", "multiple choice, matching, yes/no and drag-and-drop items"], ["No expiry", "Fundamentals certifications don't need renewing"]],
   sugg: ["Parquet", "ACID", "Managed Instance", "Cosmos DB", "Archive", "Delta Lake", "Star schema", "Power BI", "KQL", "Normalization"],
   domains: [ { n: "Core data concepts", short: "Core concepts", w: "25–30%" }, { n: "Relational data on Azure", short: "Relational", w: "20–25%" }, { n: "Non-relational data on Azure", short: "Non-relational", w: "15–20%" }, { n: "Analytics workloads on Azure", short: "Analytics", w: "25–30%" } ] },
 { slug: "ai-901", key: "ai901", code: "AI-901", level: "Fundamentals", title: "Microsoft Azure AI Fundamentals", cert: "Microsoft Certified: Azure AI Fundamentals", role: "For beginners building generative AI, agents and AI apps with Microsoft Foundry.", asOf: "April 15, 2026", tags: ["Generative AI", "Agents", "Python"],
   audience: "You're at the start of a career in AI solution development. You understand AI concepts and Azure resources, and you can write basic Python and work with REST APIs, SDKs and CLIs to build lightweight AI apps in Microsoft Foundry.",
   why: "AI-901 fits. It's the Azure AI Fundamentals exam (it replaced AI-900): AI concepts plus hands-on generative AI, agents, speech, vision and information extraction with Microsoft Foundry.",
   facts: [["700", "score needed to pass, on a 1–1,000 scale"], ["Replaces AI-900", "retired June 30, 2026; same Azure AI Fundamentals certification"], ["Python", "basic Python, REST APIs and SDKs are expected"], ["No expiry", "Fundamentals certifications don't need renewing"]],
   sugg: ["Responsible AI", "Token", "Temperature", "System prompt", "Agent", "Content Understanding", "Speech", "Multimodal", "Model catalog", "Deployment"],
   domains: [
     { n: "Identify AI concepts and capabilities", short: "AI concepts", w: "40–45%", s: ["Describe principles of responsible AI", "Identify AI model components and configurations", "Identify AI workloads"] },
     { n: "Implement AI solutions by using Microsoft Foundry", short: "Foundry solutions", w: "55–60%", s: ["Implement generative AI apps and agents by using Foundry", "Implement AI solutions for text and speech by using Foundry", "Implement AI solutions with computer vision and image-generation capabilities by using Foundry", "Implement AI solutions for information extraction by using Foundry"] } ] },
 { slug: "pl-300", key: "pl300", code: "PL-300", level: "Associate", title: "Microsoft Power BI Data Analyst", cert: "Microsoft Certified: Power BI Data Analyst Associate", role: "For analysts who turn data into Power BI reports and dashboards.", asOf: "April 20, 2026", tags: ["Power Query", "DAX", "Power BI"],
   audience: "You turn data into business insight with clear visuals and help others analyze data for themselves. You work with business stakeholders, analytics engineers and data engineers, and you're expected to be comfortable with Power Query and DAX.",
   why: "PL-300 fits. It's the Power BI Data Analyst exam: preparing, modeling and visualizing data, then managing and securing Power BI.",
   facts: ASSOC_FACTS, sugg: ["CALCULATE", "Storage mode", "Merge", "Unpivot", "Star schema", "Row-level security", "Bookmark", "Drillthrough", "Workspace roles", "Incremental refresh"],
   domains: [
     { n: "Prepare the data", short: "Prepare", w: "25–30%", s: ["Get or connect to data", "Profile and clean the data", "Transform and load the data"] },
     { n: "Model the data", short: "Model", w: "25–30%", s: ["Design and implement a data model", "Create model calculations by using DAX", "Optimize model performance"] },
     { n: "Visualize and analyze the data", short: "Visualize", w: "25–30%", s: ["Create reports", "Enhance reports for usability and storytelling", "Identify patterns and trends"] },
     { n: "Manage and secure Power BI", short: "Manage", w: "15–20%", s: ["Create and manage workspaces and assets", "Secure and govern Power BI items"] } ] },
 { slug: "dp-600", key: "dp600", code: "DP-600", level: "Associate", title: "Implementing Analytics Solutions Using Microsoft Fabric", cert: "Microsoft Certified: Fabric Analytics Engineer Associate", role: "For analytics engineers who prepare data and build semantic models in Fabric.", asOf: "October 19, 2026", tags: ["SQL", "KQL", "DAX"],
   audience: "You build and manage analytics assets such as semantic models, warehouses and lakehouses: preparing and enriching data, securing and maintaining those assets, and managing semantic models. You work with architects, analysts, engineers and administrators, and query data with SQL, KQL and DAX.",
   why: "DP-600 fits. It's for analytics engineers who prepare data and build semantic models, warehouses and lakehouses in Microsoft Fabric.",
   facts: ASSOC_FACTS, sugg: ["Direct Lake", "Lakehouse", "Warehouse", "Shortcut", "Deployment pipeline", "Dataflow Gen2", "V-Order", "KQL", "Calculation group", "XMLA"],
   domains: [
     { n: "Maintain a data analytics solution", short: "Maintain", w: "25–30%", s: ["Implement security and governance", "Maintain the analytics development lifecycle"] },
     { n: "Prepare data", short: "Prepare", w: "45–50%", s: ["Get data", "Transform data", "Query and analyze data"] },
     { n: "Implement and manage semantic models", short: "Semantic models", w: "25–30%", s: ["Design and build semantic models", "Optimize enterprise-scale semantic models"] } ] },
 { slug: "dp-700", key: "dp700", code: "DP-700", level: "Associate", title: "Implementing Data Engineering Solutions Using Microsoft Fabric", cert: "Microsoft Certified: Fabric Data Engineer Associate", role: "For data engineers who build and run ingestion pipelines in Fabric.", asOf: null, tags: ["SQL", "PySpark", "KQL"],
   audience: "You know data loading patterns, data architectures and orchestration. You ingest and transform data, secure and manage an analytics solution, and monitor and optimize it, working with analytics engineers, architects, analysts and administrators. You should be comfortable with SQL, PySpark and KQL.",
   why: "DP-700 fits. It's for data engineers: loading patterns, batch and streaming ingestion, orchestration and monitoring in Microsoft Fabric.",
   facts: ASSOC_FACTS, sugg: ["Pipeline", "Notebook", "Eventstream", "Mirroring", "SCD Type 2", "OPTIMIZE", "Capacity Metrics", "Workspace roles", "Spark pool", "KQL"],
   domains: [
     { n: "Implement and manage an analytics solution", short: "Implement and manage", w: "30–35%", s: ["Configure Microsoft Fabric workspace settings", "Implement lifecycle management in Fabric", "Configure security and governance", "Orchestrate processes"] },
     { n: "Ingest and transform data", short: "Ingest and transform", w: "30–35%", s: ["Design and implement loading patterns", "Ingest and transform batch data", "Ingest and transform streaming data"] },
     { n: "Monitor and optimize an analytics solution", short: "Monitor and optimize", w: "30–35%", s: ["Monitor Fabric items", "Identify and resolve errors", "Optimize performance"] } ] },
 { slug: "dp-750", key: "dp750", code: "DP-750", level: "Associate", title: "Implementing Data Engineering Solutions Using Azure Databricks", cert: "Microsoft Certified: Azure Databricks Data Engineer Associate", role: "For data engineers building governed pipelines on Azure Databricks and Unity Catalog.", asOf: "March 11, 2026", tags: ["PySpark", "SQL", "Unity Catalog"],
   audience: "You integrate and model data, build optimized pipelines and troubleshoot workloads on Azure Databricks. You know SQL and Python, use Git and a development lifecycle, and are familiar with Microsoft Entra, Azure Data Factory and Azure Monitor.",
   why: "DP-750 fits. It's for data engineers on Azure Databricks: Unity Catalog security and governance, ingestion and transformation, Lakeflow pipelines and jobs, and operations.",
   facts: ASSOC_FACTS, sugg: ["Unity Catalog", "Auto Loader", "Liquid clustering", "Row filter", "Delta Sharing", "Lakeflow Jobs", "Asset Bundles", "Expectations", "Photon", "Serverless"],
   domains: [
     { n: "Set up and configure an Azure Databricks environment", short: "Set up", w: "15–20%", s: ["Select and configure compute in a workspace", "Create and organize objects in Unity Catalog"] },
     { n: "Secure and govern Unity Catalog objects", short: "Secure and govern", w: "15–20%", s: ["Secure Unity Catalog objects", "Govern Unity Catalog objects"] },
     { n: "Prepare and process data", short: "Prepare and process", w: "30–35%", s: ["Design and implement data modeling in Unity Catalog", "Ingest data into Unity Catalog", "Cleanse, transform, and load data into Unity Catalog", "Implement and manage data quality constraints in Unity Catalog"] },
     { n: "Deploy and maintain data pipelines and workloads", short: "Deploy and maintain", w: "30–35%", s: ["Design and implement data pipelines", "Implement Lakeflow Jobs", "Implement development lifecycle processes in Azure Databricks", "Monitor, troubleshoot, and optimize workloads in Azure Databricks"] } ] },
 { slug: "dp-300", key: "dp300", code: "DP-300", level: "Associate", title: "Administering Microsoft Azure SQL Solutions", cert: "Microsoft Certified: Azure Database Administrator Associate", role: "For database administrators running Azure SQL and SQL Server in the cloud and hybrid.", asOf: "October 27, 2026", tags: ["T-SQL", "HA/DR", "Performance tuning"],
   audience: "You manage cloud and on-premises databases built on Azure SQL services and SQL Server: availability, security and performance, plus migrations between on-premises and Azure. You know Azure SQL Database, Azure SQL Managed Instance, SQL Server on Azure VMs and T-SQL.",
   why: "DP-300 fits. It's the Azure database administrator exam: deploying, securing, monitoring, automating and protecting Azure SQL and SQL Server.",
   facts: ASSOC_FACTS, sugg: ["Failover group", "Query Store", "Always Encrypted", "TDE", "Elastic job", "Point-in-time restore", "Log shipping", "DMV", "Index maintenance", "Migration"],
   domains: [
     { n: "Plan and implement data platform resources", short: "Platform", w: "15–20%", s: ["Plan and deploy Azure SQL solutions", "Configure resources for scale and performance", "Plan and implement a migration strategy"] },
     { n: "Implement a secure environment", short: "Security", w: "20–25%", s: ["Configure database authentication and authorization", "Implement security for data at rest and data in transit", "Implement compliance controls for sensitive data"] },
     { n: "Monitor, configure, and optimize database resources", short: "Monitor and optimize", w: "20–25%", s: ["Monitor resource activity and performance", "Monitor and optimize query performance", "Configure database solutions for optimal performance"] },
     { n: "Configure and manage automation of tasks", short: "Automation", w: "15–20%", s: ["Create and manage SQL Server Agent jobs", "Automate deployment of database resources", "Create and manage database tasks in Azure"] },
     { n: "Plan and configure a high availability and disaster recovery (HA/DR) environment", short: "HA/DR", w: "20–25%", s: ["Plan an HA/DR strategy for database solutions", "Plan and perform backup and restore of a database", "Configure HA/DR for database solutions"] } ] },
 { slug: "dp-800", key: "dp800", code: "DP-800", level: "Associate", title: "Developing AI-Enabled Database Solutions", cert: "Microsoft Certified: SQL AI Developer Associate", role: "For developers who build AI features into SQL Server, Azure SQL and Fabric databases.", asOf: "March 12, 2026", tags: ["T-SQL", "Vectors and embeddings", "CI/CD"],
   audience: "You design and build AI-enabled database solutions on SQL Server, Azure SQL and SQL databases in Microsoft Fabric. You write T-SQL, use GitHub CI/CD and AI-assisted development tools, and understand embeddings, vectors and models. You work with app developers, DBAs, architects, AI engineers and security teams.",
   why: "DP-800 fits. It's for developers adding AI to SQL databases with T-SQL, embeddings, intelligent search and retrieval-augmented generation (RAG).",
   facts: ASSOC_FACTS, sugg: ["VECTOR", "Embedding", "RAG", "JSON", "Columnstore", "Always Encrypted", "SQL Database Projects", "Query Store", "Hybrid search", "Copilot"],
   domains: [
     { n: "Design and develop database solutions", short: "Develop", w: "35–40%", s: ["Design and implement database objects", "Implement programmability objects", "Write advanced T-SQL code", "Design and implement SQL solutions by using AI-assisted tools"] },
     { n: "Secure, optimize, and deploy database solutions", short: "Secure and deploy", w: "35–40%", s: ["Implement data security and compliance", "Optimize database performance", "Implement CI/CD by using SQL Database Projects", "Integrate SQL solutions with Azure services"] },
     { n: "Implement AI capabilities in database solutions", short: "AI capabilities", w: "25–30%", s: ["Design and implement models and embeddings", "Design and implement intelligent search", "Design and implement retrieval-augmented generation (RAG)"] } ] }
];
GUIDES.forEach(function(g){ g.status = READY.indexOf(g.slug) >= 0 ? "ready" : "soon"; g.counts = COUNTS[g.slug] || { obj: 0, cards: 0, qs: 0 }; });
function guideBySlug(s){ for (var i = 0; i < GUIDES.length; i++) if (GUIDES[i].slug === s) return GUIDES[i]; return null; }

