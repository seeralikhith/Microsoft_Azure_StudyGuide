module.exports = {
 "cards": [
  {
   "d": 1,
   "s": "1.1",
   "t": "Structured data",
   "a": "Data with a fixed schema: every row has the same columns of defined types. Lives in relational tables or delimited files such as CSV."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "Semi-structured data",
   "a": "Self-describing data whose fields can vary from record to record, often nested. JSON, XML and YAML are typical."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "Unstructured data",
   "a": "Data with no predefined model: images, video, audio, PDFs and free-form text. Usually kept in blob storage or a data lake."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Parquet",
   "a": "Columnar binary file format with row groups and efficient compression. The default choice for analytics and the file format under Delta Lake."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Avro",
   "a": "Row-based binary file format with a JSON schema header. Good for serialization, streaming and write-heavy workloads."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "ORC",
   "a": "Optimized Row Columnar: a columnar format organized in stripes, created for Apache Hive."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "BLOB",
   "a": "Binary large object: any binary data, such as images, video or application files."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "OLTP",
   "a": "Online transaction processing. Many small, concurrent reads and writes that record business events, protected by ACID transactions."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "OLAP",
   "a": "Online analytical processing. Read-heavy queries that aggregate large volumes of historical data from a warehouse or model."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "ACID",
   "a": "Atomicity (all or nothing), Consistency (valid state to valid state), Isolation (concurrent transactions don't interfere), Durability (committed data survives failures)."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Key-value database",
   "a": "Stores each record as a unique key plus a value the database treats as opaque. Very fast lookups by key."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Document database",
   "a": "Stores records as JSON-like documents whose fields the database can index and query."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Column-family database",
   "a": "Wide-column store: rows hold groups of related columns and can have different columns. Apache Cassandra is the classic example."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Graph database",
   "a": "Stores entities as nodes and relationships as edges, so traversing connections is fast."
  },
  {
   "d": 1,
   "s": "1.4",
   "t": "Database administrator",
   "a": "Keeps databases available, secure and performing: backups and restore, high availability, patching, users and permissions."
  },
  {
   "d": 1,
   "s": "1.4",
   "t": "Data engineer",
   "a": "Builds and runs the pipelines and stores that ingest, clean and transform data for analysis."
  },
  {
   "d": 1,
   "s": "1.4",
   "t": "Data analyst",
   "a": "Explores data, builds models and creates reports and dashboards that turn data into business insight."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Primary key",
   "a": "One or more columns whose values uniquely identify each row. Can't be NULL."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Foreign key",
   "a": "A column that references the primary key of another table, creating a relationship between the two tables."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Normalization",
   "a": "Designing tables so each entity has its own table and each fact is stored once, linked by keys. Cuts duplication and update errors at the cost of more joins."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "DDL",
   "a": "Data Definition Language: CREATE, ALTER, DROP, RENAME. Defines and changes database objects."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "DML",
   "a": "Data Manipulation Language: SELECT, INSERT, UPDATE, DELETE. Reads and changes the data in tables."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "DCL",
   "a": "Data Control Language: GRANT, DENY, REVOKE. Manages permissions."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "View",
   "a": "A virtual table defined by a saved SELECT query. Simplifies complex queries and can hide columns."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Stored procedure",
   "a": "Named, parameterized SQL code saved in the database and run with EXEC. Encapsulates business logic."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Index",
   "a": "A structure that speeds up queries on chosen columns, like the index of a book. Costs storage and adds work to inserts and updates."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Azure SQL Database",
   "a": "Fully managed PaaS relational database, always on the latest SQL Server engine. Single database or elastic pool, with serverless and Hyperscale options."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Elastic pool",
   "a": "A set of Azure SQL databases sharing one pool of compute and storage. Suits many databases with unpredictable, varying usage."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Azure SQL Managed Instance",
   "a": "PaaS with near-100% SQL Server compatibility, including SQL Server Agent, cross-database queries, Database Mail and linked servers. Runs in your virtual network."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "SQL Server on Azure VMs",
   "a": "IaaS: full SQL Server on a Windows or Linux VM you control, OS included. For lift-and-shift and OS-level access."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Azure Database for PostgreSQL",
   "a": "Managed PaaS for community PostgreSQL (flexible server) with automated backups, patching, high availability and extensions such as PostGIS."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Azure Database for MySQL",
   "a": "Managed PaaS for community MySQL (flexible server). A common choice for LAMP-stack web apps."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Serverless (Azure SQL Database)",
   "a": "Compute tier that scales automatically with demand and pauses when idle, so you pay mostly for storage while paused."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "DTU vs vCore",
   "a": "Two purchase models for Azure SQL Database. DTU bundles CPU, memory and I/O into one measure; vCore lets you choose compute and storage separately."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Block blob",
   "a": "The default blob type. Data is stored in blocks uploaded and managed individually. For files, images, video and backups."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Page blob",
   "a": "Collection of 512-byte pages for random read/write access, up to 8 TB. Backs virtual machine disks."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Append blob",
   "a": "Blob optimized for appending: new blocks go on the end and existing blocks can't change. Ideal for logs."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Blob access tiers",
   "a": "Hot (frequent access), Cool (30-day minimum), Cold (90-day minimum), Archive (offline, 180-day minimum). Colder means cheaper storage and costlier access."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Rehydration",
   "a": "Moving an Archive-tier blob back to an online tier so it can be read. Can take up to 15 hours at standard priority."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Hierarchical namespace",
   "a": "Storage account setting that turns Blob storage into Azure Data Lake Storage Gen2: real directories, POSIX-style ACLs and Hadoop-compatible access."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Azure Files",
   "a": "Fully managed file shares accessed over SMB or NFS and mounted like a network drive. Up to 100 TiB per share."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Azure File Sync",
   "a": "Caches Azure file shares on on-premises Windows Servers so local users get fast access to cloud files."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Azure Table storage",
   "a": "Low-cost NoSQL key-value store. Entities are identified by PartitionKey + RowKey, and each entity can have different properties."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Azure Cosmos DB",
   "a": "Fully managed, globally distributed NoSQL database with several APIs, automatic indexing, single-digit ms latency and up to 99.999% availability."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Request unit (RU)",
   "a": "Cosmos DB's currency for throughput. Every read, write and query costs RUs; you provision RU/s or use serverless."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Partition key",
   "a": "Property that decides how Cosmos DB spreads items across partitions. A good one spreads storage and requests evenly."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Cosmos DB consistency levels",
   "a": "Strong, Bounded staleness, Session (the default), Consistent prefix, Eventual. Stronger consistency costs latency and availability."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Cosmos DB for NoSQL",
   "a": "The native API: JSON documents queried with SQL-like syntax such as SELECT * FROM c."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Cosmos DB for MongoDB",
   "a": "Compatible with the MongoDB wire protocol, so existing MongoDB drivers and apps work with few changes."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Cosmos DB for Apache Cassandra",
   "a": "Column-family API compatible with Cassandra Query Language (CQL)."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Cosmos DB for Apache Gremlin",
   "a": "Graph API: vertices and edges queried with the Gremlin traversal language."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Cosmos DB for Table",
   "a": "Key-value API compatible with Azure Table storage apps, adding global distribution and automatic secondary indexing."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "ETL",
   "a": "Extract, transform, load: data is transformed in a separate engine before it lands in the target store."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "ELT",
   "a": "Extract, load, transform: raw data lands in the target (often a lake) first and is transformed there using its compute."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Data warehouse",
   "a": "Relational store optimized for analytical reads, usually modeled as a star schema. Schema is applied on write."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Data lake",
   "a": "File store for raw data in any format at low cost. Schema is applied on read, typically with Spark."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Lakehouse",
   "a": "Lake files in an open table format (usually Delta Lake) with a relational layer on top, so the same data serves SQL and Spark with ACID transactions."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Delta Lake",
   "a": "Open-source table format: Parquet files plus a transaction log, adding ACID transactions, schema enforcement, updates and time travel."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Star schema",
   "a": "A fact table of numeric measures surrounded by dimension tables of descriptive attributes, joined by keys."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Snowflake schema",
   "a": "A star schema whose dimension tables are normalized further into sub-dimensions."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Fact table",
   "a": "Holds the numeric measures of business events (quantity, amount) plus keys to the dimensions. Usually the largest table."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Dimension table",
   "a": "Holds descriptive attributes of an entity (product, customer, date) used to filter and group facts."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Medallion architecture",
   "a": "Lakehouse layering: Bronze (raw), Silver (cleaned and conformed), Gold (business-ready)."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Microsoft Fabric",
   "a": "Unified SaaS analytics platform: Data Factory, Data Engineering, Data Warehouse, Data Science, Real-Time Intelligence, Databases and Power BI on one lake."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "OneLake",
   "a": "Fabric's single, tenant-wide data lake, built on ADLS Gen2 and storing tables in Delta Parquet format."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "OneLake shortcut",
   "a": "A pointer that makes data in another location (ADLS, Amazon S3, another workspace) appear in OneLake without copying it."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Fabric mirroring",
   "a": "Continuously replicates an operational database, such as Azure SQL Database or Cosmos DB, into OneLake in near real time."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Azure Databricks",
   "a": "The Databricks platform on Azure, built on Apache Spark, with notebooks, Delta Lake, Databricks SQL and Unity Catalog."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Apache Spark",
   "a": "Open-source distributed engine that processes data in memory across a cluster, from Python, Scala, SQL or R."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Azure Data Factory",
   "a": "Cloud service for orchestrating data movement and transformation pipelines across many connectors."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "Batch processing",
   "a": "Collecting data over a period and processing it together on a schedule. High latency, large volumes, complex analysis."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "Stream processing",
   "a": "Processing each event, or a tiny micro-batch, as it arrives. Low latency over unbounded data."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "Tumbling window",
   "a": "Fixed-size, non-overlapping time windows used to aggregate a stream, such as a count every 5 minutes."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "Azure Event Hubs",
   "a": "Big-data streaming ingestion service handling millions of events per second, with a Kafka-compatible endpoint."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "Azure Stream Analytics",
   "a": "PaaS real-time stream processing. A job reads inputs, runs a SQL-like query and writes outputs."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "Eventstream",
   "a": "Fabric item that captures, transforms and routes streaming events without code."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "Eventhouse",
   "a": "Fabric store for real-time data, holding KQL databases optimized for time-series, telemetry and logs."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "KQL",
   "a": "Kusto Query Language: a pipe-based, read-only query language used in Eventhouse and Azure Data Explorer."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "Activator",
   "a": "Fabric Real-Time Intelligence item that watches data and triggers alerts or actions when conditions are met."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "Power BI Desktop",
   "a": "Free Windows app for connecting to data, shaping it with Power Query, modeling it and authoring reports."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "Power BI service",
   "a": "Cloud SaaS where reports are published, shared, refreshed and assembled into dashboards and apps."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "Report vs dashboard",
   "a": "A report has one or more pages of interactive visuals from one semantic model. A dashboard is one page of tiles pinned from one or more reports, built in the service."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "Measure",
   "a": "A numeric value aggregated (sum, count, average) when sliced by dimensions. Defined with DAX in Power BI."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "Hierarchy",
   "a": "An ordered set of attributes, such as Year > Quarter > Month, that lets users drill down."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "Matrix visual",
   "a": "Cross-tab table with grouped rows and columns plus subtotals, similar to a pivot table."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "Power Query",
   "a": "The data connection and transformation editor in Power BI, Excel and Dataflows."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "DAX",
   "a": "Data Analysis Expressions: the formula language for measures and calculated columns in Power BI models."
  }
 ],
 "qs": [
  {
   "d": 1,
   "s": "1.1",
   "q": "A retailer stores customer profiles as JSON documents. Some documents include a loyalty number and others don't. How is this data best classified?",
   "o": [
    "Structured",
    "Semi-structured",
    "Unstructured",
    "Relational"
   ],
   "a": [
    1
   ],
   "x": "JSON carries its own field names and lets fields vary between records, which makes it semi-structured. Structured data has a fixed schema that every row follows."
  },
  {
   "d": 1,
   "s": "1.1",
   "q": "Which of these is an example of unstructured data?",
   "o": [
    "Rows in a SQL table",
    "An XML purchase order",
    "A folder of product photos",
    "A CSV export of sales"
   ],
   "a": [
    2
   ],
   "x": "Images, video, audio and free-form documents have no predefined data model. XML is semi-structured; SQL tables and CSV files are structured."
  },
  {
   "d": 1,
   "s": "1.2",
   "q": "Your data engineers want a file format that is columnar and compresses well, so analytical queries that read a few columns across billions of rows run fast. Which format fits?",
   "o": [
    "CSV",
    "Avro",
    "Parquet",
    "JSON"
   ],
   "a": [
    2
   ],
   "x": "Parquet (like ORC) stores data by column and compresses well, so a query reads only the columns it needs. Avro is row-based, which suits write-heavy and streaming serialization, and CSV and JSON are plain text read row by row."
  },
  {
   "d": 1,
   "s": "1.2",
   "q": "Which file format is row-based, stores its schema as JSON in a header, and holds the data in binary?",
   "o": [
    "Avro",
    "ORC",
    "Parquet",
    "XML"
   ],
   "a": [
    0
   ],
   "x": "Avro is a row-based binary format with a JSON schema header. ORC and Parquet are columnar; XML is text."
  },
  {
   "d": 1,
   "s": "1.3",
   "q": "An online banking system handles thousands of small deposits and withdrawals per second, and each must be all-or-nothing. Which workload is this?",
   "o": [
    "Analytical (OLAP)",
    "Transactional (OLTP)",
    "Batch analytics",
    "Streaming analytics"
   ],
   "a": [
    1
   ],
   "x": "Many small, concurrent writes that must each be all-or-nothing (ACID) mark a transactional (OLTP) workload. Analytical and batch workloads read large amounts of history, and streaming analytics analyzes events as they arrive instead of recording them."
  },
  {
   "d": 1,
   "s": "1.3",
   "q": "Which ACID property guarantees that a transaction either completes fully or has no effect at all?",
   "o": [
    "Atomicity",
    "Consistency",
    "Isolation",
    "Durability"
   ],
   "a": [
    0
   ],
   "x": "Atomicity makes a transaction one indivisible unit: if any part fails, the whole transaction is rolled back. Consistency keeps data valid by the database's rules, isolation separates concurrent transactions, and durability keeps committed changes."
  },
  {
   "d": 1,
   "s": "1.3",
   "q": "Two users update stock levels at the same moment, and neither sees the other's half-finished change. Which ACID property is at work?",
   "o": [
    "Atomicity",
    "Consistency",
    "Isolation",
    "Durability"
   ],
   "a": [
    2
   ],
   "x": "Isolation keeps concurrent transactions from seeing or interfering with each other's unfinished work. Atomicity is about all-or-nothing, consistency about valid data, and durability about committed changes surviving a failure."
  },
  {
   "d": 1,
   "s": "1.3",
   "q": "Which TWO statements describe analytical workloads?",
   "o": [
    "They are optimized for reading and aggregating large volumes of data",
    "They usually work on historical data loaded periodically from operational systems",
    "They are heavily normalized to make single-row inserts fast",
    "They are designed for thousands of concurrent single-row updates"
   ],
   "a": [
    0,
    1
   ],
   "x": "Analytical workloads read and aggregate large volumes of historical data. Normalization for fast single-row writes and high-concurrency updates describe transactional systems."
  },
  {
   "d": 1,
   "s": "1.4",
   "q": "Who is typically responsible for database backups, high availability and granting users access to databases?",
   "o": [
    "Data analyst",
    "Data engineer",
    "Database administrator",
    "Data scientist"
   ],
   "a": [
    2
   ],
   "x": "Running databases (availability, backup and restore, and permissions) is the database administrator's job. Data engineers build pipelines and data stores, analysts build reports, and data scientists build models."
  },
  {
   "d": 1,
   "s": "1.4",
   "q": "Who designs and builds the pipelines that move and transform data from operational systems into an analytical store?",
   "o": [
    "Data engineer",
    "Database administrator",
    "Data analyst",
    "Business user"
   ],
   "a": [
    0
   ],
   "x": "Data engineers build the ingestion and transformation pipelines and the stores that analytics runs on. Database administrators keep databases running and secure, and analysts work with the data once it has landed."
  },
  {
   "d": 1,
   "s": "1.4",
   "q": "Who explores data and builds interactive Power BI reports for business decision-makers?",
   "o": [
    "Database administrator",
    "Data engineer",
    "Data analyst",
    "Network administrator"
   ],
   "a": [
    2
   ],
   "x": "Data analysts explore and model data and present insights in reports and dashboards. Data engineers prepare the data analysts use, and database administrators run the databases it comes from."
  },
  {
   "d": 1,
   "s": "1.2",
   "q": "A graph database stores data as:",
   "o": [
    "Tables linked by foreign keys",
    "Nodes and edges",
    "Key-value pairs only",
    "Column families"
   ],
   "a": [
    1
   ],
   "x": "Graph databases store entities as nodes (vertices) and relationships as edges, so following connections is fast. Tables linked by foreign keys are relational, and key-value pairs and column families are other NoSQL models."
  },
  {
   "d": 1,
   "s": "1.2",
   "q": "An app fetches a shopping-cart record by its unique ID with very low latency, and the database never needs to look inside the stored value. Which NoSQL model is the simplest fit?",
   "o": [
    "Key-value",
    "Graph",
    "Column-family",
    "Relational"
   ],
   "a": [
    0
   ],
   "x": "A key-value store treats the value as opaque and is built for fast reads and writes by key, which is all a cart lookup needs. Graph and column-family stores add structure this app doesn't use, and a relational table needs a fixed schema."
  },
  {
   "d": 1,
   "s": "1.2",
   "q": "Which statement about CSV files is correct?",
   "o": [
    "They count as unstructured data, because they're plain text files",
    "They hold structured, delimited data that most tools can read",
    "They store data in a compressed, columnar binary format, like Parquet",
    "They can't include a header row"
   ],
   "a": [
    1
   ],
   "x": "CSV is delimited text with the same fields on every line, so it is structured data even though it's plain text. It is row-based and uncompressed, unlike columnar Parquet, and a header row with the column names is optional."
  },
  {
   "d": 2,
   "s": "2.1",
   "q": "In a relational table, which column uniquely identifies each row?",
   "o": [
    "Foreign key",
    "Primary key",
    "Index",
    "View"
   ],
   "a": [
    1
   ],
   "x": "A primary key holds a unique, non-null value for every row. A foreign key points to a row in another table, an index speeds up lookups, and a view is a saved query."
  },
  {
   "d": 2,
   "s": "2.1",
   "q": "The SalesOrder table has a CustomerID column that refers to the CustomerID column in the Customer table. In SalesOrder, CustomerID is a:",
   "o": [
    "Primary key",
    "Foreign key",
    "Composite key",
    "Stored procedure"
   ],
   "a": [
    1
   ],
   "x": "A column that references another table's primary key is a foreign key. It creates the relationship between the tables."
  },
  {
   "d": 2,
   "s": "2.1",
   "q": "What is the main purpose of normalization?",
   "o": [
    "To speed up analytical queries by combining tables",
    "To reduce duplicate data and keep it consistent",
    "To encrypt sensitive columns",
    "To store unstructured data in tables"
   ],
   "a": [
    1
   ],
   "x": "Normalization splits data into entity tables linked by keys so each fact is stored once. The trade-off is more joins, which is why warehouses often denormalize."
  },
  {
   "d": 2,
   "s": "2.1",
   "q": "Which SQL statement belongs to the Data Definition Language (DDL)?",
   "o": [
    "SELECT",
    "INSERT",
    "CREATE TABLE",
    "GRANT"
   ],
   "a": [
    2
   ],
   "x": "DDL statements (CREATE, ALTER, DROP, RENAME) define database objects. SELECT and INSERT are DML; GRANT is DCL."
  },
  {
   "d": 2,
   "s": "2.1",
   "q": "GRANT, DENY and REVOKE belong to which category of SQL statements?",
   "o": [
    "DDL",
    "DML",
    "DCL",
    "Transaction control"
   ],
   "a": [
    2
   ],
   "x": "Data Control Language (DCL) statements such as GRANT, DENY and REVOKE manage permissions. DDL defines objects (CREATE, ALTER, DROP), DML reads and changes data (SELECT, INSERT, UPDATE, DELETE), and transaction control commits or rolls back work."
  },
  {
   "d": 2,
   "s": "2.1",
   "q": "Which statement changes values in existing rows of a table?",
   "o": [
    "ALTER",
    "UPDATE",
    "INSERT",
    "CREATE"
   ],
   "a": [
    1
   ],
   "x": "UPDATE is DML and changes data in rows. ALTER is DDL and changes the structure of an object, such as adding a column."
  },
  {
   "d": 2,
   "s": "2.1",
   "q": "A developer runs DELETE FROM Product; with no WHERE clause. What happens?",
   "o": [
    "Nothing happens, because DELETE requires a WHERE clause",
    "Every row is removed, but the table itself still exists",
    "The table and its definition are dropped from the database",
    "Only the first row in the table is removed"
   ],
   "a": [
    1
   ],
   "x": "Without a WHERE clause, DELETE removes every row, but the empty table and its definition remain. DROP TABLE is the statement that removes the table itself, and no SQL statement needs a WHERE clause to run."
  },
  {
   "d": 2,
   "s": "2.1",
   "q": "Which database object is a virtual table based on the results of a SELECT query?",
   "o": [
    "Index",
    "View",
    "Stored procedure",
    "Trigger"
   ],
   "a": [
    1
   ],
   "x": "A view is a saved SELECT query that you can query as if it were a table. A stored procedure runs code when called, a trigger runs code when data changes, and an index speeds up lookups."
  },
  {
   "d": 2,
   "s": "2.1",
   "q": "Which database object holds named, parameterized SQL code that runs on the server when called?",
   "o": [
    "View",
    "Index",
    "Stored procedure",
    "Primary key"
   ],
   "a": [
    2
   ],
   "x": "A stored procedure is named SQL code that accepts parameters and runs on the server with EXEC. A view is a saved query without parameters, an index speeds up lookups, and a primary key identifies each row."
  },
  {
   "d": 2,
   "s": "2.1",
   "q": "You add an index on the LastName column of a large table. Which statement is true?",
   "o": [
    "Lookups by LastName get faster, but inserts and updates do a little more work",
    "The table no longer needs a primary key, because the new index identifies each row",
    "Every query on the table gets faster, and inserts and updates cost nothing extra",
    "The index holds a full second copy of the table, so the original rows can go"
   ],
   "a": [
    0
   ],
   "x": "Like a book's index, it lets lookups by LastName skip most of the table. The cost is storage and upkeep: every insert, update and delete must change the index too. It doesn't replace the table's rows or its primary key."
  },
  {
   "d": 2,
   "s": "2.2",
   "q": "You're migrating an on-premises SQL Server that uses SQL Server Agent jobs and cross-database queries. You want a fully managed service and as few changes as possible. What should you use?",
   "o": [
    "Azure SQL Database single database",
    "Azure SQL Managed Instance",
    "SQL Server on Azure Virtual Machines",
    "Azure Database for MySQL"
   ],
   "a": [
    1
   ],
   "x": "Managed Instance is fully managed PaaS and keeps instance-level features such as SQL Server Agent and cross-database queries. SQL Database is database-scoped; a VM is not fully managed."
  },
  {
   "d": 2,
   "s": "2.2",
   "q": "Your app needs a specific SQL Server version plus third-party software installed on the same server, so you need OS-level access. Which option fits?",
   "o": [
    "Azure SQL Database",
    "Azure SQL Managed Instance",
    "SQL Server on an Azure VM",
    "Azure Cosmos DB"
   ],
   "a": [
    2
   ],
   "x": "Only SQL Server on an Azure virtual machine (IaaS) gives you the operating system, so you pick the exact version and install other software. Managed Instance is very compatible with SQL Server but is a managed service with no OS access."
  },
  {
   "d": 2,
   "s": "2.2",
   "q": "A SaaS company gives each customer its own database. Usage per database is unpredictable, and the company wants databases to share resources to control cost. What should it use?",
   "o": [
    "Azure SQL Database elastic pool",
    "SQL Server on Azure VMs",
    "Azure SQL Managed Instance",
    "Azure Table storage"
   ],
   "a": [
    0
   ],
   "x": "An elastic pool lets many databases share one set of resources, so quiet tenants make room for busy ones within a fixed budget. Managed Instance and VMs suit moving a whole server, and Table storage isn't a relational database."
  },
  {
   "d": 2,
   "s": "2.2",
   "q": "Which TWO of these are platform-as-a-service (PaaS) offerings?",
   "o": [
    "Azure SQL Database",
    "Azure SQL Managed Instance",
    "SQL Server on Azure Virtual Machines",
    "SQL Server on an on-premises server"
   ],
   "a": [
    0,
    1
   ],
   "x": "SQL Database and Managed Instance are PaaS. SQL Server on Azure VMs is IaaS, and an on-premises server isn't a cloud service."
  },
  {
   "d": 2,
   "s": "2.2",
   "q": "An application already runs on PostgreSQL. The team wants Azure to handle patching, backups and high availability without changing the database engine. What should they use?",
   "o": [
    "Azure SQL Database",
    "Azure Database for PostgreSQL",
    "Azure Cosmos DB for NoSQL",
    "Azure Table storage"
   ],
   "a": [
    1
   ],
   "x": "Azure Database for PostgreSQL is managed community PostgreSQL, so the app keeps its engine while Azure handles patching, backups and high availability. Azure SQL runs only the SQL Server engine, and the other two options are NoSQL."
  },
  {
   "d": 2,
   "s": "2.2",
   "q": "A development database is used a few hours a week. You want compute to pause automatically when idle so you pay mostly for storage. Which option fits?",
   "o": [
    "Azure SQL Database serverless",
    "SQL Server on Azure VMs",
    "Azure SQL Managed Instance",
    "Azure SQL Database elastic pool"
   ],
   "a": [
    0
   ],
   "x": "The serverless tier scales compute with demand and pauses automatically when idle, so while paused you pay only for storage. None of the other options pauses on its own when the database goes idle."
  },
  {
   "d": 3,
   "s": "3.1",
   "q": "Which blob type is optimized for append operations, such as writing log entries?",
   "o": [
    "Block blob",
    "Page blob",
    "Append blob",
    "Archive blob"
   ],
   "a": [
    2
   ],
   "x": "Append blobs only let you add blocks at the end, which suits logs. Block blobs suit files uploaded whole, page blobs back VM disks, and Archive is an access tier, not a blob type."
  },
  {
   "d": 3,
   "s": "3.1",
   "q": "Which blob type supports random read and write access and backs virtual machine disks?",
   "o": [
    "Block blob",
    "Page blob",
    "Append blob",
    "Cool blob"
   ],
   "a": [
    1
   ],
   "x": "Page blobs are collections of 512-byte pages built for random reads and writes, which is what VM disks need. Block blobs suit files uploaded whole, append blobs suit logs, and Cool is an access tier, not a blob type."
  },
  {
   "d": 3,
   "s": "3.1",
   "q": "You must keep scanned contracts for 7 years at the lowest possible storage cost. They're almost never read, and waiting hours for retrieval is acceptable. Which access tier fits?",
   "o": [
    "Hot",
    "Cool",
    "Cold",
    "Archive"
   ],
   "a": [
    3
   ],
   "x": "Archive has the lowest storage cost (with a 180-day minimum). Its data is offline and must be rehydrated before reading, which can take hours. Cool and Cold cost more to store but can be read at once."
  },
  {
   "d": 3,
   "s": "3.1",
   "q": "A blob is in the Archive tier. What must happen before an application can read it?",
   "o": [
    "Nothing; the app can read it directly, just at a higher cost per read",
    "It must be rehydrated to an online tier such as Hot or Cool",
    "It must first be copied into an Azure Files share",
    "The storage account must first be upgraded to premium"
   ],
   "a": [
    1
   ],
   "x": "Archive blobs are offline: an app can't read one until it is rehydrated to an online tier (Hot, Cool or Cold) or copied to an online blob, which can take hours. Cool and Cold are the tiers you can read directly at a higher access cost."
  },
  {
   "d": 3,
   "s": "3.1",
   "q": "What must you enable on a storage account to use it as Azure Data Lake Storage Gen2?",
   "o": [
    "Geo-redundant storage",
    "The hierarchical namespace",
    "Static website hosting",
    "Azure File Sync"
   ],
   "a": [
    1
   ],
   "x": "ADLS Gen2 is Blob storage with the hierarchical namespace turned on, which adds real directories and POSIX-style ACLs. Geo-redundancy, static websites and File Sync are separate features that don't make it a data lake."
  },
  {
   "d": 3,
   "s": "3.1",
   "q": "An application being lifted and shifted to Azure reads and writes files through an SMB network share. Which service provides this with the least change?",
   "o": [
    "Azure Blob storage",
    "Azure Files",
    "Azure Table storage",
    "Azure Cosmos DB"
   ],
   "a": [
    1
   ],
   "x": "Azure Files provides managed file shares over SMB (and NFS) that mount like a network drive, so the app's file code doesn't change. Blob storage is reached through REST APIs, and Table storage and Cosmos DB store entities, not files."
  },
  {
   "d": 3,
   "s": "3.1",
   "q": "In Azure Table storage, what uniquely identifies an entity?",
   "o": [
    "The Timestamp property",
    "PartitionKey plus RowKey",
    "An auto-increment ID column",
    "A foreign key to a parent table"
   ],
   "a": [
    1
   ],
   "x": "Every entity has a PartitionKey and a RowKey, and together they form its unique key (and the fastest way to find it). Timestamp is set by the service on every change, and Table storage has no auto-increment columns or foreign keys."
  },
  {
   "d": 3,
   "s": "3.1",
   "q": "Which statement about Azure Table storage is true?",
   "o": [
    "It supports joins and foreign keys between its tables",
    "Entities in the same table can have different sets of properties",
    "Every table needs a fixed schema defined before any data is inserted",
    "It stores each entity as a file inside a folder hierarchy"
   ],
   "a": [
    1
   ],
   "x": "Table storage is a schemaless key-value store, so entities in one table can carry different properties. It has no joins, foreign keys or predefined schema, and it stores entities, not files."
  },
  {
   "d": 3,
   "s": "3.2",
   "q": "A company wants to move a MongoDB application to Azure Cosmos DB with minimal code changes. Which API should it choose?",
   "o": [
    "NoSQL",
    "MongoDB",
    "Apache Cassandra",
    "Table"
   ],
   "a": [
    1
   ],
   "x": "Cosmos DB for MongoDB speaks the MongoDB wire protocol, so existing drivers and code keep working. The NoSQL, Cassandra and Table APIs would each mean rewriting the data access code."
  },
  {
   "d": 3,
   "s": "3.2",
   "q": "You're building a social app that must traverse relationships such as friends of friends. Which Azure Cosmos DB API fits best?",
   "o": [
    "Apache Gremlin",
    "Apache Cassandra",
    "MongoDB",
    "PostgreSQL"
   ],
   "a": [
    0
   ],
   "x": "The Gremlin API is a graph database: people are vertices and friendships are edges, so traversals such as friends of friends are fast. Cassandra is wide-column, MongoDB stores documents, and PostgreSQL is relational, where this needs repeated joins."
  },
  {
   "d": 3,
   "s": "3.2",
   "q": "Which of these is NOT a feature of Azure Cosmos DB?",
   "o": [
    "Turnkey global distribution with multi-region writes",
    "Automatic indexing of all properties by default",
    "Single-digit millisecond latency at the 99th percentile",
    "A fixed schema that must be defined before inserting items"
   ],
   "a": [
    3
   ],
   "x": "Cosmos DB is schema-agnostic: it indexes whatever properties your items have, with no schema defined first. Global distribution, automatic indexing and single-digit millisecond latency are all real features."
  },
  {
   "d": 3,
   "s": "3.2",
   "q": "Throughput in Azure Cosmos DB is measured in:",
   "o": [
    "Database transaction units (DTUs)",
    "Request units per second (RU/s)",
    "Input/output operations per second (IOPS)",
    "Virtual cores (vCores)"
   ],
   "a": [
    1
   ],
   "x": "Every Cosmos DB operation (a read, a write, a query) costs request units, and throughput is provisioned or autoscaled in RU/s. DTUs and vCores are purchase models of Azure SQL Database, and IOPS measures disk input and output."
  },
  {
   "d": 3,
   "s": "3.2",
   "q": "Which Azure Cosmos DB API uses a column-family (wide-column) data model?",
   "o": [
    "Apache Cassandra",
    "Apache Gremlin",
    "NoSQL",
    "Table"
   ],
   "a": [
    0
   ],
   "x": "Apache Cassandra is a column-family (wide-column) database, and Cosmos DB for Apache Cassandra supports CQL. Gremlin is a graph API, NoSQL stores JSON documents, and Table stores key-value entities."
  },
  {
   "d": 3,
   "s": "3.2",
   "q": "An existing Azure Table storage app now needs global distribution and lower latency without a rewrite. What should you use?",
   "o": [
    "Azure Cosmos DB for Table",
    "Azure SQL Database",
    "Azure Files",
    "Azure Cosmos DB for Apache Gremlin"
   ],
   "a": [
    0
   ],
   "x": "Cosmos DB for Table works with the existing Table storage SDKs and adds global distribution, guaranteed low latency and automatic secondary indexes. SQL Database and Gremlin would mean a new data model, and Azure Files stores files."
  },
  {
   "d": 4,
   "s": "4.1",
   "q": "How does ELT differ from ETL?",
   "o": [
    "ELT loads raw data into the target first, then transforms it there with the target's compute",
    "ELT transforms data in a separate engine first, then loads only the cleaned result into the target",
    "ELT works only with real-time streams, so it can't be used for scheduled batch loads",
    "ELT skips the transform step and leaves all reshaping of the data to the report designer"
   ],
   "a": [
    0
   ],
   "x": "In ELT the raw data lands in the target (often a lake, lakehouse or warehouse) first, and the target's own compute transforms it. Transforming in a separate engine before loading is ETL. Both still transform data, and both suit batch loads."
  },
  {
   "d": 4,
   "s": "4.1",
   "q": "In a star schema, where is a numeric value such as SalesAmount stored?",
   "o": [
    "Dimension table",
    "Fact table",
    "Lookup view",
    "Index"
   ],
   "a": [
    1
   ],
   "x": "Fact tables hold the numeric measures of business events (such as SalesAmount) plus keys to the dimensions. Dimension tables hold the descriptive attributes you slice by, such as product, customer and date."
  },
  {
   "d": 4,
   "s": "4.1",
   "q": "Which statement describes a data lake?",
   "o": [
    "A relational database that applies a fixed schema when data is written",
    "A file store for raw data in many formats, with schema applied when it's read",
    "A Power BI workspace that holds the reports and dashboards built on a warehouse",
    "A transactional database that records each order and payment as it happens"
   ],
   "a": [
    1
   ],
   "x": "A data lake stores raw files cheaply in any format (CSV, JSON, Parquet, images) and applies structure when the data is read (schema on read). A relational database or warehouse applies its schema when data is written (schema on write)."
  },
  {
   "d": 4,
   "s": "4.1",
   "q": "Which open-source table format adds ACID transactions, schema enforcement and time travel to Parquet files in a lakehouse?",
   "o": [
    "CSV",
    "Delta Lake",
    "Avro",
    "XML"
   ],
   "a": [
    1
   ],
   "x": "Delta Lake adds a transaction log beside the Parquet files, which brings ACID transactions, schema enforcement and time travel (reading earlier versions). CSV, Avro and XML are file formats with no transaction log."
  },
  {
   "d": 4,
   "s": "4.1",
   "q": "Which Microsoft service is a unified software-as-a-service analytics platform built around a single tenant-wide data lake called OneLake?",
   "o": [
    "Azure HDInsight",
    "Microsoft Fabric",
    "Azure SQL Managed Instance",
    "Azure Files"
   ],
   "a": [
    1
   ],
   "x": "Microsoft Fabric is SaaS and brings Data Factory, data engineering, warehousing, real-time intelligence and Power BI together on OneLake. HDInsight runs open-source clusters such as Hadoop and Spark that you size yourself."
  },
  {
   "d": 4,
   "s": "4.1",
   "q": "Which service is an Apache Spark–based analytics platform from the creators of Delta Lake, with collaborative notebooks and Unity Catalog for governance?",
   "o": [
    "Azure Databricks",
    "Azure Stream Analytics",
    "Azure Table storage",
    "Power BI"
   ],
   "a": [
    0
   ],
   "x": "Azure Databricks is the Databricks platform on Azure, built on Spark, with Delta Lake, collaborative notebooks and Unity Catalog. Stream Analytics runs SQL-like queries over streams, and Power BI builds reports."
  },
  {
   "d": 4,
   "s": "4.2",
   "q": "Which statement best describes stream processing?",
   "o": [
    "Data is collected for hours and then processed in one large scheduled job",
    "Each event is processed continuously as it arrives, with low latency",
    "Data must be loaded into a warehouse first, then queried in batches",
    "Only historical data is analyzed, never data that has just arrived"
   ],
   "a": [
    1
   ],
   "x": "Streaming handles unbounded data event by event (or in tiny micro-batches), with latency of seconds or less. Collecting data for hours and processing it in one scheduled job is batch processing."
  },
  {
   "d": 4,
   "s": "4.2",
   "q": "Every night at 2 AM, a job processes the previous day's sales and refreshes reports. What kind of processing is this?",
   "o": [
    "Stream processing",
    "Batch processing",
    "Transactional processing",
    "Event-driven alerting"
   ],
   "a": [
    1
   ],
   "x": "Collecting data over a period and processing it together on a schedule is batch processing. Stream processing handles each event as it arrives, and transactional processing records individual business events."
  },
  {
   "d": 4,
   "s": "4.2",
   "q": "You need to ingest millions of telemetry events per second from applications into Azure for downstream processing. Which service is designed for this?",
   "o": [
    "Azure Event Hubs",
    "Azure Files",
    "Azure SQL Database",
    "Power BI Desktop"
   ],
   "a": [
    0
   ],
   "x": "Event Hubs is a big-data event ingestion service that scales to millions of events per second and holds them for downstream readers. Azure Files and SQL Database aren't built for that rate, and Power BI Desktop builds reports."
  },
  {
   "d": 4,
   "s": "4.2",
   "q": "Which service runs SQL-like queries over data streams from Event Hubs or IoT Hub and can send results to Power BI in real time?",
   "o": [
    "Azure Stream Analytics",
    "Azure Data Factory",
    "Azure Table storage",
    "Azure SQL Managed Instance"
   ],
   "a": [
    0
   ],
   "x": "A Stream Analytics job reads inputs such as Event Hubs, applies a SQL-like query (often over time windows) and writes to outputs such as Power BI. Data Factory moves and transforms data in batches, not continuously over streams."
  },
  {
   "d": 4,
   "s": "4.2",
   "q": "In Microsoft Fabric Real-Time Intelligence, where do you store streaming telemetry and query it with KQL?",
   "o": [
    "Eventhouse (KQL database)",
    "Power BI dashboard",
    "Azure Files share",
    "A warehouse queried only with T-SQL"
   ],
   "a": [
    0
   ],
   "x": "An Eventhouse holds KQL databases built for time-series, telemetry and log data. A Fabric warehouse is queried with T-SQL, a dashboard only displays data, and a file share can't be queried with KQL."
  },
  {
   "d": 4,
   "s": "4.2",
   "q": "Which Microsoft Fabric item automatically takes action, such as sending an alert, when streaming data meets a condition?",
   "o": [
    "Activator",
    "OneLake",
    "Dataflow Gen2",
    "Lakehouse"
   ],
   "a": [
    0
   ],
   "x": "Activator watches data and triggers alerts or actions (such as an email, a Teams message or a Power Automate flow) when your conditions are met. OneLake stores data, Dataflow Gen2 transforms it, and a lakehouse holds tables and files."
  },
  {
   "d": 4,
   "s": "4.3",
   "q": "Which Power BI component is the free Windows application used to connect to data, build a data model and author reports?",
   "o": [
    "Power BI service",
    "Power BI Desktop",
    "Power BI mobile app",
    "Power BI dashboard"
   ],
   "a": [
    1
   ],
   "x": "Power BI Desktop is the free authoring tool on Windows. Reports are then published to the Power BI service, where they are shared and dashboards are built, and the mobile app is for viewing them."
  },
  {
   "d": 4,
   "s": "4.3",
   "q": "Which visual best shows a single headline number, such as total revenue this year?",
   "o": [
    "Card",
    "Scatter chart",
    "Matrix",
    "Line chart"
   ],
   "a": [
    0
   ],
   "x": "A card shows one value in large type, which suits a headline figure. A scatter chart compares two measures, a matrix shows a grid of values, and a line chart shows a trend over time."
  },
  {
   "d": 4,
   "s": "4.3",
   "q": "Which visual best reveals whether two numeric measures, such as ad spend and sales, are correlated?",
   "o": [
    "Pie chart",
    "Scatter chart",
    "Card",
    "Treemap"
   ],
   "a": [
    1
   ],
   "x": "A scatter chart plots one measure against another, so a pattern in the dots shows correlation. Pie charts and treemaps show parts of a whole, and a card shows a single number."
  },
  {
   "d": 4,
   "s": "4.3",
   "q": "In a Power BI model, Year > Quarter > Month > Day that lets users drill down is an example of a:",
   "o": [
    "Measure",
    "Hierarchy",
    "Relationship",
    "Slicer"
   ],
   "a": [
    1
   ],
   "x": "A hierarchy orders fields from general to specific (Year, Quarter, Month, Day) so users can drill down and up. A measure is a calculation, a relationship links tables, and a slicer filters a report page."
  },
  {
   "d": 4,
   "s": "4.3",
   "q": "Which TWO statements are true of Power BI dashboards?",
   "o": [
    "A dashboard is a single page of tiles",
    "A dashboard can show tiles pinned from several reports",
    "Dashboards are authored in Power BI Desktop",
    "A dashboard has many pages built on one semantic model"
   ],
   "a": [
    0,
    1
   ],
   "x": "Dashboards are created in the Power BI service, fit on one page, and can combine tiles from multiple reports. Multi-page canvases on one model are reports."
  },
  {
   "d": 4,
   "s": "4.3",
   "q": "In a Power BI semantic model, a calculation such as Total Sales = SUM(Sales[Amount]) is a:",
   "o": [
    "Measure",
    "Dimension",
    "Hierarchy",
    "Relationship"
   ],
   "a": [
    0
   ],
   "x": "A measure is an aggregated calculation written in DAX and evaluated in whatever context the visual applies, such as one year or one region. Dimension tables hold descriptive attributes, hierarchies order fields, and relationships link tables."
  }
 ],
 scen: [
  {
   "d": 1,
   "s": "1.1",
   "t": "A retailer's product records have [[different attributes per item]] (shoes have sizes, TVs have screen types) and are exported as [[JSON]]. What kind of data is this?",
   "o": [
    "Structured",
    "Semi-structured",
    "Unstructured"
   ],
   "a": 1,
   "x": "Field names travel with each record and vary between items: semi-structured."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "A hospital stores [[scanned X-ray images]] and [[doctors' voice notes]]. What kind of data is this?",
   "o": [
    "Structured",
    "Semi-structured",
    "Unstructured"
   ],
   "a": 2,
   "x": "Images and audio have no schema: unstructured."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Analysts query [[only a few columns]] from [[billions of rows]] in the data lake. Which file format reads fastest?",
   "o": [
    "CSV",
    "Parquet",
    "JSON",
    "XML"
   ],
   "a": 1,
   "x": "Parquet is columnar and compressed, so queries read only the columns they need."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "A streaming job writes events [[row by row]] and needs the [[schema stored with the data]]. Which format fits?",
   "o": [
    "Avro",
    "Parquet",
    "CSV",
    "XML"
   ],
   "a": 0,
   "x": "Avro is a row-based binary format that embeds its schema."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "An online shop records [[thousands of small orders per minute]] and each payment must be [[all or nothing]]. Which workload is this?",
   "o": [
    "Transactional (OLTP)",
    "Analytical (OLAP)",
    "Batch analytics"
   ],
   "a": 0,
   "x": "Many small ACID writes of current data is OLTP."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "Managers want [[five years of history]] [[aggregated by region and month]] for a dashboard. Which workload is this?",
   "o": [
    "Transactional (OLTP)",
    "Analytical (OLAP)",
    "Streaming"
   ],
   "a": 1,
   "x": "Large aggregations over history are analytical."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "Logs, images and CSV files are kept in their [[raw, original format]] [[for later exploration]]. Where do they live?",
   "o": [
    "Data warehouse",
    "Data lake",
    "OLTP database"
   ],
   "a": 1,
   "x": "A data lake stores raw files of any format; a warehouse holds modeled tables."
  },
  {
   "d": 1,
   "s": "1.4",
   "t": "Someone must [[schedule backups]], [[patch the database]] and control who can sign in. Which role?",
   "o": [
    "Data engineer",
    "Database administrator",
    "Data analyst"
   ],
   "a": 1,
   "x": "Database administrators guard availability, security and recovery."
  },
  {
   "d": 1,
   "s": "1.4",
   "t": "A team member [[builds pipelines]] that [[move and transform]] data into a lakehouse. Which role?",
   "o": [
    "Data engineer",
    "Database administrator",
    "Data analyst"
   ],
   "a": 0,
   "x": "Data engineers build data movement and storage."
  },
  {
   "d": 1,
   "s": "1.4",
   "t": "A colleague [[creates Power BI reports]] and [[explains trends]] to the sales director. Which role?",
   "o": [
    "Data engineer",
    "Database administrator",
    "Data analyst"
   ],
   "a": 2,
   "x": "Data analysts model, visualize and explain data."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "In a bank transfer, the debit and the credit must [[both happen or neither does]]. Which ACID property?",
   "o": [
    "Atomicity",
    "Consistency",
    "Isolation",
    "Durability"
   ],
   "a": 0,
   "x": "Atomicity: the transaction is all or nothing."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Once an order is [[committed]], it must [[survive a power failure]]. Which ACID property?",
   "o": [
    "Atomicity",
    "Consistency",
    "Isolation",
    "Durability"
   ],
   "a": 3,
   "x": "Durability: committed changes persist."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Two people booking the [[same seat at the same time]] must [[not see each other's unfinished changes]]. Which ACID property?",
   "o": [
    "Atomicity",
    "Consistency",
    "Isolation",
    "Durability"
   ],
   "a": 2,
   "x": "Isolation keeps concurrent transactions apart."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Customer addresses repeat in every order row, so updates miss copies. Designers [[split the data into related tables]] to [[remove duplication]]. What is this?",
   "o": [
    "Normalization",
    "Denormalization",
    "Indexing",
    "Partitioning"
   ],
   "a": 0,
   "x": "Normalization stores each fact once in related tables."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Users need a [[saved query]] they can select from [[like a table]], without storing data twice. What should you create?",
   "o": [
    "View",
    "Index",
    "Stored procedure",
    "Table"
   ],
   "a": 0,
   "x": "A view is a virtual table defined by a query."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Searches by last name are slow on a large table. What [[speeds up lookups]] like the [[index of a book]]?",
   "o": [
    "Index",
    "View",
    "Stored procedure",
    "Trigger"
   ],
   "a": 0,
   "x": "An index finds rows without scanning the whole table."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "An admin runs a statement to [[give a user permission]] to read a table. Which statement family is it?",
   "o": [
    "DDL",
    "DML",
    "DCL"
   ],
   "a": 2,
   "x": "GRANT, DENY and REVOKE are data control language."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "A company wants to [[lift and shift]] SQL Server databases that use [[SQL Server Agent]] and [[cross-database queries]], [[without managing the OS]].",
   "o": [
    "Azure SQL Database",
    "Azure SQL Managed Instance",
    "SQL Server on Azure VMs",
    "Azure Database for PostgreSQL"
   ],
   "a": 1,
   "x": "Managed Instance has near-100% compatibility, including instance-level features, as a managed service."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "A vendor app needs [[full control of the operating system]] and a specific SQL Server version.",
   "o": [
    "Azure SQL Database",
    "Azure SQL Managed Instance",
    "SQL Server on Azure VMs",
    "Azure Database for MySQL"
   ],
   "a": 2,
   "x": "Only a VM (IaaS) gives OS-level control."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "A new cloud app needs a [[fully managed]] relational database that [[scales automatically]] with minimal admin.",
   "o": [
    "Azure SQL Database",
    "SQL Server on Azure VMs",
    "Azure Files",
    "Azure Table storage"
   ],
   "a": 0,
   "x": "Azure SQL Database is PaaS, with serverless auto-scaling."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "A team runs an open-source app on [[PostgreSQL]] and wants a [[managed service]] in Azure.",
   "o": [
    "Azure Database for PostgreSQL",
    "Azure SQL Managed Instance",
    "Azure Cosmos DB for MongoDB",
    "Azure Database for MySQL"
   ],
   "a": 0,
   "x": "Azure Database for PostgreSQL is managed community PostgreSQL."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "A website serves [[millions of images and videos]] and keeps [[old backups at the lowest cost]].",
   "o": [
    "Azure Blob Storage",
    "Azure Files",
    "Azure Table storage",
    "Azure SQL Database"
   ],
   "a": 0,
   "x": "Blob Storage holds objects, with cool, cold and archive tiers for backups."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "An on-premises Windows [[file share]] moves to Azure and must still be [[mounted over SMB]] by existing servers.",
   "o": [
    "Azure Blob Storage",
    "Azure Files",
    "Azure Data Lake Storage Gen2",
    "Azure Table storage"
   ],
   "a": 1,
   "x": "Azure Files provides managed SMB and NFS shares."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Big-data jobs need storage with [[real folders and file-level permissions]] (a [[hierarchical namespace]]).",
   "o": [
    "Azure Blob Storage (flat)",
    "Azure Data Lake Storage Gen2",
    "Azure Files",
    "Azure Table storage"
   ],
   "a": 1,
   "x": "Data Lake Gen2 adds a hierarchical namespace to Blob Storage."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Compliance backups are [[rarely read]], and [[retrieval can take hours]]. Which access tier?",
   "o": [
    "Hot",
    "Cool",
    "Cold",
    "Archive"
   ],
   "a": 3,
   "x": "Archive is the cheapest tier; blobs must be rehydrated before reading."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "An app needs a [[cheap key-value store]] where rows are found by [[PartitionKey and RowKey]].",
   "o": [
    "Azure Table storage",
    "Azure Files",
    "Azure SQL Database",
    "Azure Blob Storage"
   ],
   "a": 0,
   "x": "Table storage is NoSQL key-value addressed by PartitionKey + RowKey."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "A social app must find [[friends of friends]] and follow [[relationships]] quickly.",
   "o": [
    "Azure Cosmos DB for Apache Gremlin",
    "Azure Cosmos DB for Apache Cassandra",
    "Azure Cosmos DB for Table",
    "Azure SQL Database"
   ],
   "a": 0,
   "x": "Gremlin is the graph API: vertices and edges."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "An existing app uses [[MongoDB drivers]] and must move to Azure [[with minimal code changes]].",
   "o": [
    "Azure Cosmos DB for MongoDB",
    "Azure Cosmos DB for NoSQL",
    "Azure Database for PostgreSQL",
    "Azure Table storage"
   ],
   "a": 0,
   "x": "The MongoDB API is wire-compatible with existing MongoDB apps."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "A global app needs [[single-digit millisecond]] reads and [[multi-region writes]] for JSON documents.",
   "o": [
    "Azure Cosmos DB",
    "Azure SQL Database",
    "Azure Table storage",
    "Azure Files"
   ],
   "a": 0,
   "x": "Cosmos DB is globally distributed with low latency and multi-region writes."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Users must always [[read their own writes]] within their session, at good performance; it's Cosmos DB's [[default]] level.",
   "o": [
    "Strong",
    "Session",
    "Eventual",
    "Bounded staleness"
   ],
   "a": 1,
   "x": "Session consistency is the default and guarantees read-your-writes per session."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "A company wants [[one SaaS platform]] for data engineering, warehousing, real-time analytics and [[Power BI]], with all data in [[OneLake]].",
   "o": [
    "Microsoft Fabric",
    "Azure Databricks",
    "Azure SQL Database",
    "Azure Event Hubs"
   ],
   "a": 0,
   "x": "Microsoft Fabric unifies these workloads on OneLake."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Data scientists and engineers want a [[Spark-based]] platform with [[notebooks]] for big data and machine learning.",
   "o": [
    "Azure Databricks",
    "Azure Stream Analytics",
    "Azure SQL Managed Instance",
    "Power BI"
   ],
   "a": 0,
   "x": "Azure Databricks is a managed Apache Spark platform."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Data must be copied [[on a schedule]] from many sources and [[orchestrated]] into a data lake (ETL/ELT).",
   "o": [
    "Azure Data Factory",
    "Azure Files",
    "Azure Cosmos DB",
    "Power BI"
   ],
   "a": 0,
   "x": "Data Factory pipelines move and orchestrate data."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Analysts query cleaned history in a [[relational, modeled store]] using [[SQL]] and a star schema.",
   "o": [
    "Data warehouse",
    "Data lake",
    "OLTP database",
    "Blob container"
   ],
   "a": 0,
   "x": "A data warehouse holds modeled, relational data for analytics."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "A factory needs [[alerts within seconds]] when a [[sensor temperature]] gets too high.",
   "o": [
    "Stream processing",
    "Batch processing",
    "Nightly ETL",
    "Archive storage"
   ],
   "a": 0,
   "x": "Low-latency, per-event processing is streaming."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "An app must [[ingest millions of events per second]] from devices before they're processed.",
   "o": [
    "Azure Event Hubs",
    "Azure Stream Analytics",
    "Power BI",
    "Azure SQL Database"
   ],
   "a": 0,
   "x": "Event Hubs is the big-data ingestion service."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "A team wants [[SQL-like queries]] over a [[live stream]], such as an average every five minutes.",
   "o": [
    "Azure Stream Analytics",
    "Azure Event Hubs",
    "Azure Data Factory",
    "Azure Files"
   ],
   "a": 0,
   "x": "Stream Analytics runs SQL-like queries with time windows over streams."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "A report must show [[monthly revenue over two years]] to reveal a [[trend]].",
   "o": [
    "Line chart",
    "Pie chart",
    "Card",
    "Scatter chart"
   ],
   "a": 0,
   "x": "Line charts show change over time."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "Executives want [[one big number]]: total sales this year.",
   "o": [
    "Card",
    "Line chart",
    "Matrix",
    "Map"
   ],
   "a": 0,
   "x": "A card displays a single value."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "In a star schema, the table with [[sales amounts and quantities]] ([[numeric, many rows]]) is a…",
   "o": [
    "Fact table",
    "Dimension table",
    "Lookup view",
    "Index"
   ],
   "a": 0,
   "x": "Fact tables hold measures; dimensions describe them."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "Business users want a [[single page]] of [[pinned tiles]] from several reports in the Power BI service.",
   "o": [
    "Dashboard",
    "Report",
    "Semantic model",
    "Dataflow"
   ],
   "a": 0,
   "x": "A dashboard is one page of pinned tiles, in the Power BI service only."
  }
 ]
};
