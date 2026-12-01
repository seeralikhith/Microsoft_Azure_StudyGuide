module.exports = {
cards: [
 {d:1,s:"1.1",t:"Fabric workspace roles",a:"Admin, Member, Contributor and Viewer. Contributors create and edit items; Members also share; Admins also manage Admins and delete the workspace."},
 {d:1,s:"1.1",t:"Viewer role in Fabric",a:"Can view items and query warehouse or SQL analytics endpoint data (subject to SQL permissions), but can't use Spark or read OneLake files directly."},
 {d:1,s:"1.1",t:"ReadData permission",a:"Item permission that lets a user query all data in a lakehouse's SQL analytics endpoint or a warehouse through SQL."},
 {d:1,s:"1.1",t:"ReadAll permission",a:"Item permission that lets a user read the underlying OneLake files, for example with Spark notebooks."},
 {d:1,s:"1.1",t:"Column-level security",a:"Restricts which columns a user can SELECT, using GRANT on specific columns in a warehouse or SQL endpoint."},
 {d:1,s:"1.1",t:"Row-level security (warehouse)",a:"A security policy with an inline table-valued predicate function that filters rows per user in T-SQL queries."},
 {d:1,s:"1.1",t:"Dynamic data masking",a:"Shows masked values (such as xxxx@xxxx.com) to non-privileged users. Not encryption: unmasked data is still stored."},
 {d:1,s:"1.1",t:"OneLake data access roles",a:"Roles that restrict which folders and tables in a lakehouse a user can read through OneLake and Spark."},
 {d:1,s:"1.1",t:"Object-level security (OLS)",a:"Semantic model feature that hides whole tables or columns from a role, usually set in Tabular Editor."},
 {d:1,s:"1.1",t:"Sensitivity label",a:"Microsoft Purview classification applied to Fabric items; it flows downstream to items built from them and into exports."},
 {d:1,s:"1.1",t:"Endorsement",a:"Promoted (item editors), Certified (admin-approved reviewers) and Master data (core reference items) badges that signal trust."},
 {d:1,s:"1.1",t:"Impact analysis",a:"Shows which downstream items (models, reports, dashboards) depend on an item, so you know who a change will affect."},
 {d:1,s:"1.1",t:"Domains",a:"Admin-defined business areas that group workspaces for data mesh style governance and discovery."},
 {d:1,s:"1.2",t:"Git integration",a:"Connects a Fabric workspace to a branch in Azure DevOps or GitHub so you can commit changes and update from the repo."},
 {d:1,s:"1.2",t:"Deployment pipeline",a:"Promotes content between workspaces mapped to stages such as Development, Test and Production (2 to 10 stages)."},
 {d:1,s:"1.2",t:"Deployment rules",a:"Per-stage overrides for data sources and parameters, so Production content points at production data."},
 {d:1,s:"1.2",t:"Power BI Desktop project (.pbip)",a:"Saves a report and semantic model as folders of text files for source control."},
 {d:1,s:"1.2",t:"TMDL",a:"Tabular Model Definition Language: a readable text format for semantic model definitions, used in .pbip projects."},
 {d:1,s:"1.2",t:"Power BI template (.pbit)",a:"A report and model definition without data, used as a reusable starting point."},
 {d:1,s:"1.2",t:"Power BI data source file (.pbids)",a:"A small file that opens Power BI Desktop already connected to a specific data source."},
 {d:1,s:"1.2",t:"XMLA endpoint",a:"Lets tools like Tabular Editor and SSMS read and (when enabled) write semantic models on Fabric or Premium capacity."},
 {d:1,s:"1.2",t:"SQL database project",a:"A .sqlproj that defines warehouse schema as code, built into a DACPAC and deployed."},
 {d:2,s:"2.1",t:"Lakehouse",a:"Fabric item that stores files and Delta tables in OneLake; processed with Spark and queried read-only with T-SQL via its SQL analytics endpoint."},
 {d:2,s:"2.1",t:"Warehouse",a:"Fabric item with full T-SQL support (DDL, DML, multi-table transactions) over Delta tables in OneLake."},
 {d:2,s:"2.1",t:"SQL analytics endpoint",a:"An automatically created, read-only T-SQL interface over a lakehouse's Delta tables. You can create views but not modify data."},
 {d:2,s:"2.1",t:"Eventhouse",a:"Fabric store for real-time data containing KQL databases, optimized for telemetry, logs and time series."},
 {d:2,s:"2.1",t:"OneLake",a:"The single, tenant-wide data lake behind every Fabric item, storing tables in Delta Parquet format."},
 {d:2,s:"2.1",t:"Shortcut",a:"A pointer that makes data in OneLake, ADLS Gen2, Amazon S3, Google Cloud Storage or Dataverse appear in a lakehouse without copying it."},
 {d:2,s:"2.1",t:"Mirroring",a:"Continuous, near real-time replication of an operational database (Azure SQL, Cosmos DB, Snowflake and more) into OneLake as Delta tables."},
 {d:2,s:"2.1",t:"Copy activity",a:"Pipeline activity that moves data from a source to a destination at scale, with many connectors."},
 {d:2,s:"2.1",t:"Copy job",a:"A simple Fabric item for batch or incremental data copies without building a pipeline."},
 {d:2,s:"2.1",t:"Dataflow Gen2",a:"Power Query-based, low-code data preparation in Fabric that writes results to a destination such as a lakehouse or warehouse."},
 {d:2,s:"2.1",t:"COPY INTO",a:"T-SQL statement that loads files (Parquet or CSV) from storage into a warehouse table at high speed."},
 {d:2,s:"2.1",t:"OneLake catalog",a:"The Fabric hub for discovering, exploring and connecting to data items you have access to."},
 {d:2,s:"2.2",t:"Medallion architecture",a:"Layering data as bronze (raw), silver (cleaned and conformed) and gold (business-ready star schemas and aggregates)."},
 {d:2,s:"2.2",t:"Surrogate key",a:"A system-generated key (usually an integer) for a dimension row, independent of the source's business key. Needed for Type 2 history."},
 {d:2,s:"2.2",t:"SCD Type 1",a:"Slowly changing dimension that overwrites old values; no history kept."},
 {d:2,s:"2.2",t:"SCD Type 2",a:"Slowly changing dimension that adds a new row per change, with effective dates and a current-row flag, preserving history."},
 {d:2,s:"2.2",t:"CTAS",a:"CREATE TABLE AS SELECT: creates and fills a warehouse table from a query in one statement."},
 {d:2,s:"2.2",t:"MERGE (Delta)",a:"Upserts rows into a Delta table: update when matched, insert when not matched. Common for Type 1 dimensions."},
 {d:2,s:"2.2",t:"V-Order",a:"Fabric's write-time Parquet optimization that speeds up reads by Direct Lake, SQL and Spark."},
 {d:2,s:"2.2",t:"OPTIMIZE",a:"Delta command that compacts many small files into fewer, larger ones for faster reads."},
 {d:2,s:"2.2",t:"Z-Order",a:"Delta technique that co-locates related values in the same files to speed up filters on chosen columns."},
 {d:2,s:"2.2",t:"VACUUM",a:"Deletes data files no longer referenced by a Delta table and older than the retention period (7 days by default), removing time travel history."},
 {d:2,s:"2.2",t:"Spark notebook",a:"Interactive code (PySpark, Spark SQL, Scala, R) run on Fabric Spark to transform data at scale."},
 {d:2,s:"2.3",t:"Visual query editor",a:"No-code, drag-and-drop query builder for warehouses and SQL analytics endpoints."},
 {d:2,s:"2.3",t:"Three-part naming",a:"database.schema.table syntax for querying across warehouses and lakehouse SQL endpoints in the same workspace."},
 {d:2,s:"2.3",t:"Window functions",a:"T-SQL functions with OVER (PARTITION BY … ORDER BY …): ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, running SUM."},
 {d:2,s:"2.3",t:"RANK vs DENSE_RANK",a:"RANK leaves gaps after ties (1, 1, 3); DENSE_RANK doesn't (1, 1, 2)."},
 {d:2,s:"2.3",t:"KQL queryset",a:"A Fabric item for writing, saving and sharing KQL queries against eventhouse databases."},
 {d:2,s:"2.3",t:"KQL summarize",a:"Groups rows and calculates aggregates, such as summarize avg(Temp) by DeviceId, bin(Timestamp, 5m)."},
 {d:2,s:"2.3",t:"KQL project vs extend",a:"project chooses which columns to keep; extend adds calculated columns."},
 {d:2,s:"2.3",t:"CTE",a:"Common table expression: a named subquery defined with WITH, used to make complex T-SQL readable."},
 {d:3,s:"3.1",t:"Direct Lake",a:"Semantic model storage mode that loads Delta tables from OneLake into memory on demand, giving near-Import speed without importing."},
 {d:3,s:"3.1",t:"Framing",a:"The Direct Lake refresh: a fast metadata operation that points the model at the latest version of each Delta table."},
 {d:3,s:"3.1",t:"DirectQuery fallback",a:"Direct Lake on the SQL endpoint switching to DirectQuery, for example for SQL views, SQL security or exceeded guardrails."},
 {d:3,s:"3.1",t:"DirectLakeBehavior",a:"Model property: Automatic (fallback allowed), DirectLakeOnly (no fallback; errors instead) or DirectQueryOnly."},
 {d:3,s:"3.1",t:"Composite model",a:"A semantic model mixing storage modes, such as a DirectQuery fact with Import or Dual dimensions."},
 {d:3,s:"3.1",t:"Bridge table",a:"A table that resolves a many-to-many relationship, such as linking customers and shared bank accounts."},
 {d:3,s:"3.1",t:"Calculation group",a:"A set of calculation items that apply logic (YTD, prior year, currency) to any measure through SELECTEDMEASURE()."},
 {d:3,s:"3.1",t:"Dynamic format string",a:"A DAX expression that sets a measure's format by context, such as showing currency symbols per country."},
 {d:3,s:"3.1",t:"Field parameter",a:"Lets report users switch which measures or dimensions a visual shows."},
 {d:3,s:"3.1",t:"DAX window functions",a:"OFFSET, INDEX and WINDOW return rows relative to the current one, for comparisons like previous month or moving averages."},
 {d:3,s:"3.1",t:"DAX variables",a:"VAR … RETURN stores intermediate results once, improving readability and performance."},
 {d:3,s:"3.2",t:"Best Practice Analyzer",a:"Tabular Editor feature that checks a model against rules for performance, naming and DAX quality."},
 {d:3,s:"3.2",t:"DAX Studio",a:"External tool for running and timing DAX queries and inspecting model size (VertiPaq Analyzer)."},
 {d:3,s:"3.2",t:"Aggregations",a:"Summary tables that answer high-level queries quickly while detail stays in a large table, often DirectQuery."},
 {d:3,s:"3.2",t:"Incremental refresh",a:"Refresh policy that splits a table into partitions and refreshes only recent ones, using RangeStart and RangeEnd."},
 {d:3,s:"3.2",t:"Query scale-out",a:"Read-only replicas of a semantic model that spread report queries across copies for high concurrency."},
 {d:3,s:"3.2",t:"Large semantic model storage format",a:"Setting that lets models on capacity grow beyond 10 GB and enables features like query scale-out."},
 {d:3,s:"3.2",t:"Direct Lake guardrails",a:"Capacity-size limits (such as rows per table and model memory). Exceeding them causes fallback or errors."},
 {d:3,s:"3.2",t:"Enhanced refresh API",a:"REST API for refreshing specific tables or partitions of a semantic model, with more control than scheduled refresh."},
 {d:3,s:"3.2",t:"KEEPFILTERS",a:"DAX modifier that adds a filter to the existing context instead of replacing it."}
],
qs: [
 {d:1,s:"1.1",q:"A contractor must query a warehouse with T-SQL but shouldn't see any other items in the workspace. What should you grant?",o:["Workspace Viewer role","Item permission on the warehouse with ReadData","Workspace Contributor role","Workspace Member role"],a:[1],x:"Sharing the single warehouse with ReadData lets them query its data through SQL without access to the rest of the workspace."},
 {d:1,s:"1.1",q:"Data scientists need to read a lakehouse's files from Spark notebooks in their own workspace. Which permission is required on the lakehouse?",o:["ReadData","Build","ReadAll","Reshare"],a:[2],x:"ReadAll grants access to the underlying OneLake data for Spark and OneLake APIs. ReadData only covers SQL queries."},
 {d:1,s:"1.1",q:"Support staff may see a customer's name and city but not their phone number when querying the warehouse. What should you use?",o:["Column-level security with GRANT SELECT on allowed columns","A sensitivity label","Semantic model RLS","A deployment rule"],a:[0],x:"Column-level security grants SELECT on specific columns only."},
 {d:1,s:"1.1",q:"Each regional manager querying the warehouse with SQL must see only their region's rows. What should you implement?",o:["A security policy with a predicate function (row-level security)","Dynamic data masking","Object-level security in the semantic model","Workspace Viewer roles per region"],a:[0],x:"Warehouse RLS uses an inline table-valued function as a filter predicate in a security policy."},
 {d:1,s:"1.1",q:"Which statement about dynamic data masking is true?",o:["It obscures values in query results for non-privileged users but doesn't encrypt the stored data","It encrypts data at rest","It removes the column from the table","It applies only in Power BI reports"],a:[0],x:"Masking changes what's shown in results; the real values are still stored and visible to privileged users."},
 {d:1,s:"1.1",q:"A lakehouse is labeled Confidential. What happens to a new semantic model and report built from it?",o:["They inherit the Confidential label","They have no label until an admin applies one","They're blocked from being created","They become Certified"],a:[0],x:"Sensitivity labels flow downstream to items created from labeled data."},
 {d:1,s:"1.1",q:"Before changing a column in a shared semantic model, you want to see which reports and dashboards will be affected. What should you use?",o:["Impact analysis","Query scale-out","A deployment rule","Dynamic data masking"],a:[0],x:"Impact analysis lists downstream items and their owners."},
 {d:1,s:"1.1",q:"Which TWO badges can only be applied by users the Fabric admin has authorized?",o:["Certified","Master data","Promoted","Favorite"],a:[0,1],x:"Certified and Master data endorsements are restricted to authorized users; Promoted can be applied by item editors."},
 {d:1,s:"1.2",q:"Your team wants version history, branches and pull requests for semantic models and reports in a Fabric workspace. What should you configure?",o:["Git integration with Azure DevOps or GitHub","A deployment pipeline only","Query scale-out","Publish to web"],a:[0],x:"Git integration connects the workspace to a repository branch for commits and history."},
 {d:1,s:"1.2",q:"Content moves from Development to Test to Production, and Production must use the production lakehouse connection automatically. What should you use?",o:["Deployment pipeline with deployment rules","Git integration only","A .pbids file","Dynamic data masking"],a:[0],x:"Deployment rules override data sources or parameter values for each pipeline stage."},
 {d:1,s:"1.2",q:"Which file format stores a semantic model as readable text that's easy to diff in source control?",o:["TMDL inside a Power BI project (.pbip)","A .pbix file","A .pbit template","A .pbids file"],a:[0],x:"Power BI projects save models in TMDL text files, which work well with Git."},
 {d:1,s:"1.2",q:"You want colleagues to open Power BI Desktop already connected to your SQL endpoint, with no report content. What should you share?",o:["A .pbids data source file","A .pbit template","A .pbip project","An exported PDF"],a:[0],x:"A .pbids file contains only connection information."},
 {d:1,s:"1.2",q:"You need Tabular Editor to modify a semantic model published to a Fabric capacity. What must be enabled?",o:["The XMLA endpoint set to read/write","Query scale-out","Publish to web","Large semantic model format only"],a:[0],x:"Tools write to models through the XMLA endpoint, which must allow read/write in capacity settings."},
 {d:1,s:"1.2",q:"What's the maximum number of stages you can configure in a Fabric deployment pipeline?",o:["3","5","10","Unlimited"],a:[2],x:"Deployment pipelines support between 2 and 10 stages."},
 {d:2,s:"2.1",q:"A team of SQL developers needs to run INSERT, UPDATE and multi-table transactions with T-SQL. Which Fabric item fits?",o:["Lakehouse","Warehouse","Eventhouse","Dataflow Gen2"],a:[1],x:"Warehouses support full T-SQL DML and transactions. A lakehouse's SQL endpoint is read-only."},
 {d:2,s:"2.1",q:"You need lakehouse access to Parquet files in an Amazon S3 bucket without copying them. What should you create?",o:["A shortcut","A mirrored database","A Copy job","A deployment pipeline"],a:[0],x:"Shortcuts reference external data in place, including Amazon S3."},
 {d:2,s:"2.1",q:"An Azure SQL Database must be available in OneLake as Delta tables, kept in sync in near real time with no pipelines to maintain. What should you use?",o:["Mirroring","A shortcut","A notebook on a schedule","Dataflow Gen2"],a:[0],x:"Mirroring continuously replicates supported databases into OneLake."},
 {d:2,s:"2.1",q:"A user tries to run UPDATE against a lakehouse table through its SQL analytics endpoint. What happens?",o:["It fails; the SQL analytics endpoint is read-only","It succeeds and updates the Delta table","It updates only the cached copy","It converts the lakehouse to a warehouse"],a:[0],x:"The SQL analytics endpoint supports reads and views, not data modification. Use Spark or a warehouse to change data."},
 {d:2,s:"2.1",q:"Device telemetry arrives continuously and analysts need to query the last few minutes with KQL. Which combination fits?",o:["Eventstream into an eventhouse","Nightly pipeline into a warehouse","Dataflow Gen2 into a lakehouse","Shortcut to a CSV file"],a:[0],x:"Eventstreams capture streaming data; eventhouses store it for fast KQL queries."},
 {d:2,s:"2.1",q:"An analyst who knows Power Query wants to clean data and load it into a lakehouse table without writing code. What should they use?",o:["Dataflow Gen2 with a lakehouse destination","A Spark notebook","COPY INTO","A KQL queryset"],a:[0],x:"Dataflow Gen2 is low-code Power Query that writes to a chosen destination."},
 {d:2,s:"2.1",q:"Which T-SQL statement loads Parquet files from Azure Storage into a warehouse table most efficiently?",o:["COPY INTO","INSERT VALUES","BULK INSERT from a local disk","SELECT INTO a temp table"],a:[0],x:"COPY INTO is the high-throughput way to load files into a Fabric warehouse."},
 {d:2,s:"2.1",q:"You must copy several tables from an on-premises SQL Server every night with an incremental watermark, using minimal configuration. Which TWO options fit?",o:["A Copy job","A pipeline with a Copy activity","A KQL queryset","A semantic model"],a:[0,1],x:"Both a Copy job and a pipeline Copy activity move data on a schedule; the Copy job is the simpler guided option."},
 {d:2,s:"2.1",q:"Which statement about shortcuts and mirroring is correct?",o:["Shortcuts reference data in place; mirroring maintains a replicated copy in OneLake","Both copy data into OneLake","Shortcuts replicate data every hour","Mirroring only works for files"],a:[0],x:"Shortcuts avoid copying. Mirroring creates and maintains a replica."},
 {d:2,s:"2.2",q:"A customer moves to a new region. Past sales must stay reported under the old region and new sales under the new one. Which dimension type do you need?",o:["Type 2 slowly changing dimension","Type 1 slowly changing dimension","A degenerate dimension","A junk dimension"],a:[0],x:"Type 2 adds a new row with effective dates, so history keeps the old region."},
 {d:2,s:"2.2",q:"A spelling mistake in a product name must be corrected everywhere, with no need to keep the old value. Which approach fits?",o:["Type 1: overwrite the value","Type 2: add a new row","Type 3: add a previous-value column","Delete and recreate the table"],a:[0],x:"Type 1 overwrites without history."},
 {d:2,s:"2.2",q:"Which Spark SQL statement updates matching customers and inserts new ones into a Delta table in one step?",o:["MERGE INTO","INSERT OVERWRITE","CREATE TABLE AS SELECT","VACUUM"],a:[0],x:"MERGE performs an upsert: WHEN MATCHED THEN UPDATE, WHEN NOT MATCHED THEN INSERT."},
 {d:2,s:"2.2",q:"Direct Lake reports on a lakehouse are slow on cold queries, and the tables have thousands of tiny files. What should you run?",o:["OPTIMIZE (with V-Order) to compact the files","VACUUM with zero retention","A deployment pipeline","DBCC SHRINKDATABASE"],a:[0],x:"OPTIMIZE compacts small files; V-Order further speeds up reads."},
 {d:2,s:"2.2",q:"What does VACUUM do on a Delta table?",o:["Removes unreferenced data files older than the retention period, which limits time travel","Compacts small files","Sorts data by chosen columns","Adds V-Order to existing files"],a:[0],x:"VACUUM deletes old files. OPTIMIZE compacts; Z-Order clusters."},
 {d:2,s:"2.2",q:"Which statement about V-Order is true?",o:["It's a write-time optimization of Parquet files that speeds up reads by Power BI and SQL","It's a T-SQL index type","It deletes duplicate rows","It's the same thing as Z-Order"],a:[0],x:"V-Order optimizes how Parquet is written so Direct Lake and SQL read it faster."},
 {d:2,s:"2.2",q:"In which medallion layer should the star schema used by Power BI live?",o:["Gold","Bronze","Silver","Landing"],a:[0],x:"Gold holds business-ready data such as star schemas and aggregates."},
 {d:2,s:"2.2",q:"You need to create and populate a new warehouse table from a SELECT that joins three tables, in one statement. What should you use?",o:["CREATE TABLE AS SELECT (CTAS)","COPY INTO","ALTER TABLE","CREATE VIEW"],a:[0],x:"CTAS creates and fills a table from query results."},
 {d:2,s:"2.2",q:"Which TWO tasks are typical of the silver layer?",o:["Removing duplicates and fixing data types","Standardizing values from different sources","Building executive aggregate tables","Storing raw files exactly as received"],a:[0,1],x:"Silver is cleaned and conformed data. Raw files are bronze; business aggregates are gold."},
 {d:2,s:"2.3",q:"You need each salesperson's sales alongside their previous order's amount in T-SQL. Which function fits?",o:["LAG","RANK","NTILE","STRING_AGG"],a:[0],x:"LAG returns a value from the previous row in the partition order."},
 {d:2,s:"2.3",q:"Three products tie for first place. Which function returns 1, 1, 1, 2 for the next product?",o:["DENSE_RANK","RANK","ROW_NUMBER","NTILE"],a:[0],x:"DENSE_RANK doesn't leave gaps after ties; RANK would return 4 for the next product."},
 {d:2,s:"2.3",q:"In a warehouse, you need to join a table to a table in another lakehouse in the same workspace. How do you reference it?",o:["With a three-part name: LakehouseName.schema.table","With a shortcut only","It's not possible across items","With a linked server"],a:[0],x:"Cross-database queries in the same workspace use three-part names."},
 {d:2,s:"2.3",q:"A business user wants to build a query against the warehouse by dragging tables and choosing columns, without writing SQL. What should they use?",o:["The visual query editor","A KQL queryset","A Spark notebook","The XMLA endpoint"],a:[0],x:"The visual query editor is the no-code option for warehouses and SQL endpoints."},
 {d:2,s:"2.3",q:"Which KQL operator calculates average temperature per device in 5-minute bins?",o:["summarize avg(Temperature) by DeviceId, bin(Timestamp, 5m)","project avg(Temperature)","extend avg(Temperature) by DeviceId","where avg(Temperature) by 5m"],a:[0],x:"summarize groups and aggregates; bin rounds timestamps into intervals."},
 {d:2,s:"2.3",q:"In KQL, which operator adds a calculated column while keeping all existing columns?",o:["extend","project","summarize","take"],a:[0],x:"extend adds columns; project chooses which columns to keep."},
 {d:2,s:"2.3",q:"You need to remove duplicate rows, keeping the latest per CustomerID, in T-SQL. Which pattern works?",o:["ROW_NUMBER() OVER (PARTITION BY CustomerID ORDER BY ModifiedDate DESC) and keep row 1","RANK() without PARTITION BY","SUM() OVER ()","NTILE(2)"],a:[0],x:"Numbering rows within each customer by date and keeping row 1 keeps the latest record."},
 {d:2,s:"2.3",q:"Which tool lets you run DAX queries against a semantic model directly inside Power BI Desktop?",o:["DAX query view","Visual query editor","KQL queryset","SQL query editor"],a:[0],x:"DAX query view runs EVALUATE queries against the model."},
 {d:3,s:"3.1",q:"A 2-billion-row fact table lives in a Fabric lakehouse. You want near-Import performance without scheduled imports of the data. Which storage mode should the semantic model use?",o:["Direct Lake","Import","DirectQuery","Dual"],a:[0],x:"Direct Lake reads Delta tables from OneLake into memory without importing, so reports stay fast and current."},
 {d:3,s:"3.1",q:"What happens when a Direct Lake semantic model is refreshed?",o:["It reframes to the latest Delta table versions without copying data","It imports all rows again","It rebuilds the lakehouse","It deletes old Delta versions"],a:[0],x:"A Direct Lake refresh is framing: a fast metadata update."},
 {d:3,s:"3.1",q:"After adding SQL views and RLS in the SQL analytics endpoint, Direct Lake report queries become slower. What's the likely cause?",o:["Queries are falling back to DirectQuery","V-Order was removed","The model switched to Import","Query scale-out was turned off"],a:[0],x:"Direct Lake on the SQL endpoint falls back to DirectQuery for SQL views and SQL-level security."},
 {d:3,s:"3.1",q:"You want a Direct Lake model to raise an error rather than silently fall back to DirectQuery. What should you set?",o:["DirectLakeBehavior to DirectLakeOnly","DirectLakeBehavior to Automatic","Storage mode to Dual","Large semantic model format off"],a:[0],x:"DirectLakeOnly disables fallback, so problems surface instead of degrading performance."},
 {d:3,s:"3.1",q:"Which data can a Direct Lake semantic model read?",o:["Delta tables in OneLake","CSV files in the Files section","An on-premises SQL Server","Excel files on SharePoint"],a:[0],x:"Direct Lake works only with Delta tables in OneLake."},
 {d:3,s:"3.1",q:"You have 40 measures and need YTD, prior-year and YoY % versions of each without writing 120 new measures. What should you create?",o:["A calculation group","A field parameter","A composite model","A bridge table"],a:[0],x:"Calculation items apply the same logic to any measure using SELECTEDMEASURE()."},
 {d:3,s:"3.1",q:"Customers can share bank accounts, and accounts can have several customers. How should you model this?",o:["With a bridge table between Customer and Account","With a single bidirectional one-to-one relationship","By merging both tables into one","With an inactive relationship"],a:[0],x:"A bridge (factless) table resolves many-to-many relationships cleanly."},
 {d:3,s:"3.1",q:"Which DAX function returns the value from the previous row in a sorted set, such as last month's sales?",o:["OFFSET","SELECTEDVALUE","RELATED","TREATAS"],a:[0],x:"OFFSET (with WINDOW and INDEX) is one of the DAX window functions for relative row comparisons."},
 {d:3,s:"3.2",q:"A report used by 3,000 people at 9 AM is slow because of concurrent queries, not slow DAX. What should you enable?",o:["Query scale-out","Incremental refresh","Dynamic data masking","A deployment pipeline"],a:[0],x:"Query scale-out adds read-only replicas to spread concurrent queries."},
 {d:3,s:"3.2",q:"Which DAX change usually makes a measure faster?",o:["Replacing FILTER(Sales, RELATED(Product[Color]) = \"Red\") with the filter argument Product[Color] = \"Red\"","Wrapping every measure in SUMX","Adding bidirectional relationships","Adding calculated columns to the fact table"],a:[0],x:"Column filter arguments are evaluated efficiently by the storage engine; FILTER over a whole table iterates every row."},
 {d:3,s:"3.2",q:"Summary visuals over a 5-billion-row DirectQuery table are slow, but detail queries are rare. What should you add?",o:["An aggregation table","Query scale-out","A calculated column","A report theme"],a:[0],x:"Aggregations answer summary queries from a small cached table."},
 {d:3,s:"3.2",q:"A semantic model on capacity needs to grow beyond 10 GB. What should you turn on?",o:["Large semantic model storage format","Auto date/time","Publish to web","Personal gateway"],a:[0],x:"The large semantic model storage format removes the 10 GB limit on capacity."},
 {d:3,s:"3.2",q:"Which TWO tools help you find inefficient DAX and model design?",o:["DAX Studio","Tabular Editor's Best Practice Analyzer","Deployment rules","Sensitivity labels"],a:[0,1],x:"DAX Studio times queries and shows model size; Best Practice Analyzer flags rule violations."},
 {d:3,s:"3.2",q:"You must refresh only the most recent partition of a large table on demand, from an automated process. What should you use?",o:["The enhanced refresh REST API (or XMLA)","A full scheduled refresh","Query scale-out","A .pbids file"],a:[0],x:"Enhanced refresh and XMLA let you refresh specific tables or partitions."}
],
 scen: [
  {
   "d": 1,
   "s": "1.1",
   "t": "A developer must [[create and edit items]] but [[not share them or change access]].",
   "o": [
    "Contributor",
    "Member",
    "Admin",
    "Viewer"
   ],
   "a": 0,
   "x": "Contributors edit content without managing access."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "Managers must see [[only rows for their region]] in a warehouse.",
   "o": [
    "Row-level security",
    "Column-level security",
    "Sensitivity label",
    "Workspace Viewer role"
   ],
   "a": 0,
   "x": "RLS filters rows per user."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "Most users must [[not see the Salary column]], but HR must.",
   "o": [
    "Column-level security",
    "Row-level security",
    "Endorsement",
    "Deployment rules"
   ],
   "a": 0,
   "x": "CLS restricts access to specific columns."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "Exported reports must [[stay protected as Confidential]] outside Fabric.",
   "o": [
    "Sensitivity labels",
    "RLS",
    "Git integration",
    "Shortcuts"
   ],
   "a": 0,
   "x": "Purview labels travel with exported data."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Teams want [[branches, pull requests and history]] for Fabric items.",
   "o": [
    "Git integration",
    "Deployment pipelines only",
    "XMLA endpoint",
    "Sensitivity labels"
   ],
   "a": 0,
   "x": "Git integration connects workspaces to source control."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Content must [[move from Test to Production]] with [[a different data source per stage]].",
   "o": [
    "Deployment pipelines with deployment rules",
    "Git commit",
    "Shortcuts",
    "Mirroring"
   ],
   "a": 0,
   "x": "Deployment rules change parameters and sources per stage."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "A modeler wants to [[edit a published semantic model in Tabular Editor]].",
   "o": [
    "XMLA read-write endpoint",
    "Dataflow Gen2",
    "SQL analytics endpoint",
    "Eventstream"
   ],
   "a": 0,
   "x": "XMLA endpoints allow external tools to edit models."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Engineers [[use Spark notebooks]] on [[raw files and Delta tables]].",
   "o": [
    "Lakehouse",
    "Warehouse",
    "Eventhouse",
    "Semantic model"
   ],
   "a": 0,
   "x": "Lakehouses are built for Spark and files."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "SQL developers need [[UPDATE, DELETE and multi-table transactions]] in T-SQL.",
   "o": [
    "Warehouse",
    "Lakehouse SQL analytics endpoint",
    "Eventhouse",
    "Dataflow Gen2"
   ],
   "a": 0,
   "x": "The warehouse supports full T-SQL DML; the lakehouse endpoint is read only."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Use data in [[ADLS Gen2]] [[without copying it]] into Fabric.",
   "o": [
    "OneLake shortcut",
    "Pipeline Copy",
    "Mirroring",
    "Dataflow Gen2"
   ],
   "a": 0,
   "x": "Shortcuts reference data in place."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "An [[Azure SQL Database]] must be [[replicated into OneLake in near real time]] for analytics.",
   "o": [
    "Mirroring",
    "Shortcut",
    "Manual export",
    "Notebook only"
   ],
   "a": 0,
   "x": "Mirroring continuously replicates supported databases."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "An analyst with [[no coding skills]] must [[clean and shape]] a source before loading it.",
   "o": [
    "Dataflow Gen2",
    "PySpark notebook",
    "T-SQL stored procedure",
    "KQL"
   ],
   "a": 0,
   "x": "Dataflow Gen2 offers low-code Power Query."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Reports must show sales by the region a customer [[was in at the time of the sale]].",
   "o": [
    "SCD Type 2",
    "SCD Type 1",
    "A shortcut",
    "Direct Lake"
   ],
   "a": 0,
   "x": "Type 2 keeps history with validity dates."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "Analysts want to [[query lakehouse tables with T-SQL]].",
   "o": [
    "SQL analytics endpoint",
    "KQL queryset",
    "Dataflow Gen2",
    "Deployment pipeline"
   ],
   "a": 0,
   "x": "Every lakehouse exposes a read-only SQL analytics endpoint."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "A modeler wants to [[write and test DAX queries]] inside Power BI Desktop.",
   "o": [
    "DAX query view",
    "Visual query editor",
    "KQL queryset",
    "SQL analytics endpoint"
   ],
   "a": 0,
   "x": "DAX query view runs DAX queries against the model."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "A model over [[large Delta tables in OneLake]] must be fast [[without waiting for import refresh]].",
   "o": [
    "Direct Lake",
    "Import",
    "DirectQuery",
    "Live connection to Excel"
   ],
   "a": 0,
   "x": "Direct Lake reads Delta tables directly."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "YTD, prior year and growth must apply to [[dozens of measures]] [[without duplicating them]].",
   "o": [
    "Calculation group",
    "Field parameters",
    "Calculated columns",
    "Bookmarks"
   ],
   "a": 0,
   "x": "Calculation groups reuse logic across measures."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Users want to [[choose which measure a chart shows]] from a slicer.",
   "o": [
    "Field parameters",
    "Calculation group",
    "RLS",
    "Perspective"
   ],
   "a": 0,
   "x": "Field parameters let users switch measures or dimensions."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "A Direct Lake model [[falls back to DirectQuery]] and slows down. What should you check first?",
   "o": [
    "Guardrails exceeded or unsupported features such as SQL views",
    "The theme",
    "Bookmarks",
    "Workspace name"
   ],
   "a": 0,
   "x": "Fallback happens when guardrails are exceeded or features need DirectQuery."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "You want [[automated rules]] that flag [[model design anti-patterns]].",
   "o": [
    "Best Practice Analyzer in Tabular Editor",
    "Performance analyzer",
    "Git integration",
    "Deployment rules"
   ],
   "a": 0,
   "x": "BPA checks models against best-practice rules."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "An Import table holds [[five years of data]]; only [[recent days change]].",
   "o": [
    "Incremental refresh",
    "Direct Lake fallback",
    "Bidirectional filters",
    "Sensitivity labels"
   ],
   "a": 0,
   "x": "Incremental refresh updates recent partitions only."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "A semantic model must grow [[beyond 10 GB]] in Premium capacity.",
   "o": [
    "Large semantic model storage format",
    "DirectQuery only",
    "More visuals",
    "A smaller theme"
   ],
   "a": 0,
   "x": "The large model format lifts the default size limit."
  }
 ]
};
