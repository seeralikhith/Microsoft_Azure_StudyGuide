module.exports = {
cards: [
 {d:1,s:"1.1",t:"Serverless compute",a:"Databricks-managed compute for notebooks, jobs and pipelines that starts in seconds with no cluster configuration."},
 {d:1,s:"1.1",t:"All-purpose compute",a:"Interactive compute for development, shared by users; higher rate; set auto-termination."},
 {d:1,s:"1.1",t:"Job compute",a:"Classic compute created for a job run and terminated afterwards; cheaper than all-purpose."},
 {d:1,s:"1.1",t:"SQL warehouse",a:"Compute for SQL queries, dashboards and BI tools; serverless, pro or classic."},
 {d:1,s:"1.1",t:"Standard access mode",a:"Compute shared by multiple users with Unity Catalog isolation (formerly shared)."},
 {d:1,s:"1.1",t:"Dedicated access mode",a:"Compute assigned to one user or group (formerly single user)."},
 {d:1,s:"1.1",t:"Databricks Runtime LTS",a:"Long-term support runtime version; preferred for stable production workloads."},
 {d:1,s:"1.1",t:"Photon",a:"Vectorized query engine that accelerates SQL and DataFrame workloads."},
 {d:1,s:"1.1",t:"Compute policy",a:"Rules that limit compute settings and enforce tags to control cost and standardize configuration."},
 {d:1,s:"1.1",t:"Instance pool",a:"Idle, ready VMs that classic compute attaches to for faster start."},
 {d:1,s:"1.1",t:"Autoscaling",a:"Adds or removes workers between a min and max based on load."},
 {d:1,s:"1.1",t:"Auto-termination",a:"Stops all-purpose compute after a set idle time to save cost."},
 {d:1,s:"1.2",t:"Metastore",a:"Top-level Unity Catalog container; one per region, attached to workspaces."},
 {d:1,s:"1.2",t:"Three-level namespace",a:"catalog.schema.object addressing for tables, views, volumes and functions."},
 {d:1,s:"1.2",t:"Managed table",a:"Unity Catalog manages its storage and lifecycle; dropping it deletes the data files."},
 {d:1,s:"1.2",t:"External table",a:"Data lives at a path you manage; dropping it removes only metadata."},
 {d:1,s:"1.2",t:"Volume",a:"Governed storage for non-tabular files, addressed as /Volumes/catalog/schema/volume/."},
 {d:1,s:"1.2",t:"Storage credential",a:"Unity Catalog object wrapping an Azure managed identity (Access Connector) to reach storage."},
 {d:1,s:"1.2",t:"External location",a:"A storage path combined with a storage credential; governs access to that path."},
 {d:1,s:"1.2",t:"Workspace-catalog binding",a:"Limits a catalog to chosen workspaces, e.g. prod data only in the prod workspace."},
 {d:1,s:"1.2",t:"Lakehouse Federation",a:"Connections and foreign catalogs that query external databases in place, governed by Unity Catalog."},
 {d:1,s:"1.2",t:"Materialized view",a:"Precomputed query results stored and refreshed (incrementally when possible)."},
 {d:1,s:"1.2",t:"Streaming table",a:"Delta table that processes new source data incrementally, each row once."},
 {d:2,s:"2.1",t:"Privilege inheritance",a:"Privileges granted on a catalog or schema apply to the objects inside it."},
 {d:2,s:"2.1",t:"USE CATALOG / USE SCHEMA",a:"Required to access anything inside a catalog or schema, in addition to object privileges."},
 {d:2,s:"2.1",t:"SELECT / MODIFY",a:"Read table data / insert, update and delete table data."},
 {d:2,s:"2.1",t:"READ VOLUME / WRITE VOLUME",a:"Read or write files in a Unity Catalog volume."},
 {d:2,s:"2.1",t:"Row filter",a:"SQL function attached to a table that returns TRUE for rows a user may see."},
 {d:2,s:"2.1",t:"Column mask",a:"SQL function attached to a column that returns the real or masked value per user."},
 {d:2,s:"2.1",t:"is_account_group_member()",a:"Function used in filters, masks and dynamic views to check group membership."},
 {d:2,s:"2.1",t:"Dynamic view",a:"View that uses functions like is_account_group_member to filter rows or mask columns."},
 {d:2,s:"2.1",t:"Service principal",a:"Non-human identity for jobs and CI/CD; avoids dependence on a person's account."},
 {d:2,s:"2.1",t:"Secret scope",a:"Secure store for credentials (Azure Key Vault-backed or Databricks-backed), read with dbutils.secrets.get."},
 {d:2,s:"2.1",t:"Object ownership",a:"The owner can grant privileges and manage the object; transfer it to a group for continuity."},
 {d:2,s:"2.2",t:"Data lineage",a:"Automatically captured table and column dependencies across notebooks, jobs, pipelines and dashboards."},
 {d:2,s:"2.2",t:"system.access.audit",a:"System table of audit events: who did what, when, across the account."},
 {d:2,s:"2.2",t:"system.billing.usage",a:"System table of billable usage for cost attribution by job, warehouse or tag."},
 {d:2,s:"2.2",t:"Tags",a:"Key-value labels on catalogs, schemas, tables and columns for discovery and policies."},
 {d:2,s:"2.2",t:"Delta Sharing",a:"Open protocol for sharing live data securely without copying it."},
 {d:2,s:"2.2",t:"Share and recipient",a:"A share groups tables to share; a recipient is who receives it; grant SELECT on the share."},
 {d:2,s:"2.2",t:"Open sharing",a:"Delta Sharing to any platform using a credential file from an activation link."},
 {d:2,s:"2.2",t:"Databricks-to-Databricks sharing",a:"Delta Sharing between Unity Catalog metastores using a sharing identifier."},
 {d:2,s:"2.2",t:"VACUUM",a:"Deletes data files no longer referenced, older than the retention period (default 7 days)."},
 {d:2,s:"2.2",t:"Catalog Explorer",a:"UI to browse, search, document and see lineage and permissions of Unity Catalog objects."},
 {d:3,s:"3.1",t:"Medallion architecture",a:"Bronze (raw), silver (cleaned and conformed), gold (business-ready) layers."},
 {d:3,s:"3.1",t:"Star schema",a:"Fact table of measures joined to dimension tables; the standard gold model for BI."},
 {d:3,s:"3.1",t:"SCD Type 1",a:"Overwrite the dimension row; no history."},
 {d:3,s:"3.1",t:"SCD Type 2",a:"Add a new row per change with validity dates or a current flag; keeps history."},
 {d:3,s:"3.1",t:"Liquid clustering",a:"Flexible data layout with CLUSTER BY keys that can change; replaces partitioning and Z-ORDER for most tables."},
 {d:3,s:"3.1",t:"CLUSTER BY AUTO",a:"Lets Databricks choose and adjust clustering keys from query patterns."},
 {d:3,s:"3.1",t:"Identity column",a:"GENERATED ALWAYS AS IDENTITY: auto-incrementing surrogate keys."},
 {d:3,s:"3.1",t:"Generated column",a:"Column computed from others, e.g. YEAR(order_date)."},
 {d:3,s:"3.1",t:"Informational constraints",a:"Primary and foreign keys in Databricks document relationships but aren't enforced."},
 {d:3,s:"3.1",t:"Partitioning",a:"Physically splitting data by a column; only for very large tables with low-cardinality filters."},
 {d:3,s:"3.2",t:"Auto Loader",a:"cloudFiles source that incrementally ingests new files with schema inference and evolution."},
 {d:3,s:"3.2",t:"Checkpoint location",a:"Where a stream records progress so it restarts exactly where it left off; one per stream."},
 {d:3,s:"3.2",t:"Schema location",a:"Where Auto Loader stores the inferred schema and its evolution."},
 {d:3,s:"3.2",t:"_rescued_data",a:"Auto Loader column that captures data not matching the schema instead of failing."},
 {d:3,s:"3.2",t:"COPY INTO",a:"Idempotent SQL batch load of files; skips files already loaded."},
 {d:3,s:"3.2",t:"read_files()",a:"SQL table-valued function to read files of many formats, batch or streaming."},
 {d:3,s:"3.2",t:"Lakeflow Connect",a:"Managed ingestion connectors for databases (CDC) and SaaS applications."},
 {d:3,s:"3.2",t:"trigger(availableNow=True)",a:"Processes all available data in batches, then stops: incremental batch on a schedule."},
 {d:3,s:"3.2",t:"File notification mode",a:"Auto Loader mode using storage events and queues; scales better than directory listing for many files."},
 {d:3,s:"3.3",t:"MERGE INTO",a:"Upsert: update matched rows, insert new ones, optionally delete, in one atomic operation."},
 {d:3,s:"3.3",t:"AUTO CDC",a:"Declarative pipeline flow (formerly APPLY CHANGES) that applies CDC data as SCD Type 1 or 2, using KEYS and SEQUENCE BY."},
 {d:3,s:"3.3",t:"Change Data Feed",a:"Delta feature that records row-level changes; read with table_changes() or readChangeFeed."},
 {d:3,s:"3.3",t:"Schema evolution",a:"Allowing new columns on write with mergeSchema or automatic schema evolution in MERGE."},
 {d:3,s:"3.3",t:"Schema enforcement",a:"Delta rejects writes whose columns or types don't match the table schema."},
 {d:3,s:"3.3",t:"replaceWhere",a:"Overwrite only the rows matching a predicate, such as a single date."},
 {d:3,s:"3.3",t:"explode()",a:"Turns each element of an array into its own row."},
 {d:3,s:"3.3",t:"VARIANT type",a:"Type for semi-structured data such as JSON, queried with path syntax."},
 {d:3,s:"3.3",t:"Window function",a:"Calculation across related rows, e.g. row_number() over a partition for deduplication."},
 {d:3,s:"3.3",t:"Time travel",a:"Query or restore earlier table versions with VERSION AS OF or TIMESTAMP AS OF."},
 {d:3,s:"3.4",t:"CHECK constraint",a:"Delta table rule that fails the whole write if any row violates it."},
 {d:3,s:"3.4",t:"Expectation",a:"Pipeline data quality rule; by default violating rows are kept and counted."},
 {d:3,s:"3.4",t:"ON VIOLATION DROP ROW",a:"Expectation action that drops invalid rows and records the count."},
 {d:3,s:"3.4",t:"ON VIOLATION FAIL UPDATE",a:"Expectation action that stops the pipeline update when a row is invalid."},
 {d:3,s:"3.4",t:"Quarantine table",a:"Separate table that captures invalid rows for review instead of discarding them."},
 {d:3,s:"3.4",t:"Data quality monitoring",a:"Profiles tables over time and detects anomalies in freshness, volume and distributions."},
 {d:4,s:"4.1",t:"Lakeflow Spark Declarative Pipelines",a:"Framework (formerly Delta Live Tables) to declare streaming tables, materialized views and flows; manages orchestration and retries."},
 {d:4,s:"4.1",t:"Triggered pipeline",a:"Processes available data then stops; run on a schedule."},
 {d:4,s:"4.1",t:"Continuous pipeline",a:"Runs constantly for low-latency updates."},
 {d:4,s:"4.1",t:"Development vs production mode",a:"Development reuses compute and doesn't retry; production restarts compute and retries on failure."},
 {d:4,s:"4.1",t:"Flow",a:"Pipeline unit that writes data into a target table, e.g. append flows or AUTO CDC flows."},
 {d:4,s:"4.1",t:"Watermark",a:"Threshold for how late streaming data may arrive, letting Spark finalize windows and drop state."},
 {d:4,s:"4.1",t:"Pipeline event log",a:"Record of a pipeline's progress, lineage, data quality metrics and errors."},
 {d:4,s:"4.2",t:"Lakeflow Jobs",a:"Orchestration (formerly Workflows) of tasks in a DAG with triggers, parameters and alerts."},
 {d:4,s:"4.2",t:"File arrival trigger",a:"Starts a job when new files land in a storage location or volume."},
 {d:4,s:"4.2",t:"Table update trigger",a:"Starts a job when specified tables are updated."},
 {d:4,s:"4.2",t:"Task values",a:"Small values one task sets (dbutils.jobs.taskValues.set) and later tasks read."},
 {d:4,s:"4.2",t:"For each task",a:"Runs a nested task repeatedly over a list of inputs."},
 {d:4,s:"4.2",t:"If/else condition task",a:"Branches the job based on a comparison of values."},
 {d:4,s:"4.2",t:"Run if",a:"Task dependency setting such as all succeeded, at least one failed or all done."},
 {d:4,s:"4.2",t:"Repair run",a:"Reruns only failed and skipped tasks of a job run."},
 {d:4,s:"4.2",t:"Max concurrent runs",a:"Job setting that limits simultaneous runs; 1 prevents overlap."},
 {d:4,s:"4.3",t:"Git folder",a:"Workspace folder linked to a Git repository for branches, commits and pull requests."},
 {d:4,s:"4.3",t:"Databricks Asset Bundles",a:"Infrastructure as code for jobs, pipelines and code in databricks.yml with deployment targets."},
 {d:4,s:"4.3",t:"Bundle target",a:"Named environment (dev, test, prod) with its own workspace and settings."},
 {d:4,s:"4.3",t:"databricks bundle deploy",a:"CLI command that deploys a bundle's resources to a target workspace."},
 {d:4,s:"4.3",t:"Databricks CLI",a:"Command-line tool for bundles, workspace and API operations, used in CI/CD."},
 {d:4,s:"4.3",t:"Development mode (bundles)",a:"Prefixes resource names with the user and pauses schedules for isolated dev deployments."},
 {d:4,s:"4.4",t:"Spark UI",a:"Shows jobs, stages and tasks; used to find skew, spill and shuffle bottlenecks."},
 {d:4,s:"4.4",t:"Data skew",a:"Uneven data across partitions so a few tasks take much longer."},
 {d:4,s:"4.4",t:"Spill",a:"Data written to disk when task memory is insufficient; slows stages."},
 {d:4,s:"4.4",t:"Adaptive query execution",a:"Spark re-optimizes at runtime: coalesces partitions, switches join strategies, handles skew."},
 {d:4,s:"4.4",t:"Broadcast join",a:"Sends a small table to every executor to avoid a shuffle."},
 {d:4,s:"4.4",t:"OPTIMIZE",a:"Compacts small files and applies clustering to a Delta table."},
 {d:4,s:"4.4",t:"Predictive optimization",a:"Automatically runs OPTIMIZE, VACUUM and ANALYZE on Unity Catalog managed tables."},
 {d:4,s:"4.4",t:"DESCRIBE HISTORY",a:"Lists a Delta table's versions with operation, user and time."},
 {d:4,s:"4.4",t:"Query profile",a:"Visual breakdown of a SQL query's operators, time and rows, for tuning."}
],
qs: [
 {d:1,s:"1.1",q:"A nightly production job runs on an all-purpose cluster. What change reduces cost most simply?",o:["Run it on job compute or serverless jobs","Increase the cluster's max workers","Use a larger driver","Disable Photon"],a:[0],x:"Job compute and serverless are cheaper for automated runs than all-purpose compute."},
 {d:1,s:"1.1",q:"Several analysts share one cluster and must only see data allowed by Unity Catalog. Which access mode?",o:["Dedicated","No isolation shared","Standard","Legacy passthrough"],a:[2],x:"Standard access mode supports multiple users with Unity Catalog isolation."},
 {d:1,s:"1.1",q:"Admins must stop engineers creating very large clusters and must tag all compute with a cost center. What should they use?",o:["A compute policy","A secret scope","A Git folder","Delta Sharing"],a:[0],x:"Compute policies restrict settings and enforce tags."},
 {d:1,s:"1.1",q:"BI users run SQL dashboards with many concurrent queries. Which compute fits best?",o:["A serverless SQL warehouse","Single-node all-purpose cluster","Job compute","An instance pool alone"],a:[0],x:"SQL warehouses are built for SQL and BI concurrency."},
 {d:1,s:"1.1",q:"Classic job clusters take minutes to start. What reduces start time without switching to serverless?",o:["An instance pool","A larger metastore","More catalogs","Disabling autoscaling"],a:[0],x:"Pools keep idle VMs ready to attach."},
 {d:1,s:"1.1",q:"Which TWO settings help control the cost of interactive compute?",o:["Auto-termination","Autoscaling with a sensible max","Disabling Unity Catalog","Using the oldest runtime"],a:[0,1],x:"Auto-termination stops idle compute; autoscaling limits size to the load."},
 {d:1,s:"1.2",q:"A table's data files must remain when the table is dropped, because other tools read them. Which table type?",o:["External table","Managed table","Materialized view","Temporary view"],a:[0],x:"Dropping an external table removes only metadata."},
 {d:1,s:"1.2",q:"Where should you store raw CSV and image files so access is governed by Unity Catalog?",o:["A volume","A DBFS mount","A local driver folder","A cluster library"],a:[0],x:"Volumes provide governed file storage."},
 {d:1,s:"1.2",q:"Which TWO objects are needed to let Unity Catalog access an ADLS Gen2 path you manage?",o:["A storage credential","An external location","A SQL warehouse","A secret scope"],a:[0,1],x:"An external location pairs a path with a storage credential."},
 {d:1,s:"1.2",q:"The prod catalog must not be accessible from the dev workspace, even by users with grants. What should you configure?",o:["Workspace-catalog binding","A row filter","A compute policy","Delta Sharing"],a:[0],x:"Binding limits a catalog to selected workspaces."},
 {d:1,s:"1.2",q:"Analysts need to query an Azure SQL database from Databricks without copying data, governed by Unity Catalog. What should you use?",o:["Lakehouse Federation","Auto Loader","COPY INTO","Delta Sharing"],a:[0],x:"Federation creates a foreign catalog over the external database."},
 {d:1,s:"1.2",q:"How do you fully qualify a table in Unity Catalog?",o:["catalog.schema.table","workspace.table","metastore.table","schema.table only"],a:[0],x:"Unity Catalog uses a three-level namespace."},
 {d:2,s:"2.1",q:"Analysts have SELECT on sales.gold.orders but get a permission error. What's most likely missing?",o:["USE CATALOG on sales and USE SCHEMA on gold","MODIFY on the table","CREATE TABLE on the schema","Ownership of the table"],a:[0],x:"USE CATALOG and USE SCHEMA are needed on the parents."},
 {d:2,s:"2.1",q:"Only members of the hr group may see full email addresses; everyone else sees a masked value. What should you implement?",o:["A column mask function","A row filter","A table CHECK constraint","A VACUUM schedule"],a:[0],x:"Column masks return the real or masked value per user."},
 {d:2,s:"2.1",q:"Regional managers must see only rows for their region in one shared table. What should you implement?",o:["A row filter","A column mask","A storage credential","An external table"],a:[0],x:"Row filters restrict which rows each user sees."},
 {d:2,s:"2.1",q:"A production job fails whenever its creator is on leave because it runs as them. What should you change?",o:["Run the job as a service principal","Grant the creator more privileges","Use all-purpose compute","Disable notifications"],a:[0],x:"Service principals give jobs a stable identity."},
 {d:2,s:"2.1",q:"A notebook needs a database password. Where should it come from?",o:["A Key Vault-backed secret scope via dbutils.secrets.get","A notebook cell","A widget default value","A table comment"],a:[0],x:"Secret scopes keep credentials out of code."},
 {d:2,s:"2.1",q:"Which TWO statements about Unity Catalog privileges are true?",o:["Privileges on a schema apply to tables in it","Grant to account groups rather than individuals","SELECT on a table also grants USE CATALOG","DENY overrides GRANT"],a:[0,1],x:"Privileges inherit downward; groups simplify management. Unity Catalog has no DENY."},
 {d:2,s:"2.2",q:"Before changing a column, you need every downstream table and dashboard that uses it. What should you check?",o:["Column-level lineage in Catalog Explorer","The Spark UI","The cluster event log","DESCRIBE DETAIL"],a:[0],x:"Lineage shows downstream dependencies."},
 {d:2,s:"2.2",q:"Security wants to query who changed table permissions last week. Where?",o:["system.access.audit","system.billing.usage","DESCRIBE HISTORY","The Spark UI"],a:[0],x:"Audit system tables record permission changes and access."},
 {d:2,s:"2.2",q:"A partner without Databricks needs read access to live gold tables without copying data. What should you use?",o:["Delta Sharing open sharing","Export CSVs nightly","Lakehouse Federation","A column mask"],a:[0],x:"Open sharing works with any platform via a credential file."},
 {d:2,s:"2.2",q:"Finance wants monthly Databricks cost by job and team tag. Which source?",o:["system.billing.usage","system.access.audit","The pipeline event log","Catalog Explorer comments"],a:[0],x:"Billing usage system tables attribute cost."},
 {d:2,s:"2.2",q:"After VACUUM with a 1-hour retention, a user can't time travel to yesterday's version. Why?",o:["VACUUM removed the files older versions needed","Time travel is disabled by Unity Catalog","The table is external","Photon was off"],a:[0],x:"VACUUM deletes unreferenced files, limiting time travel."},
 {d:2,s:"2.2",q:"Which TWO help users discover and understand data in Unity Catalog?",o:["Table and column comments","Tags","Instance pools","Auto-termination"],a:[0,1],x:"Comments and tags document and label data for discovery."},
 {d:3,s:"3.1",q:"Which medallion layer should hold cleaned, deduplicated and conformed data?",o:["Silver","Bronze","Gold","Landing"],a:[0],x:"Silver holds cleaned and conformed data; gold is business-ready."},
 {d:3,s:"3.1",q:"A customer dimension must keep the history of address changes. Which approach?",o:["SCD Type 2","SCD Type 1","Delete and reload","A temporary view"],a:[0],x:"Type 2 adds a row per change with validity dates."},
 {d:3,s:"3.1",q:"A new large table is filtered by different columns over time. Which layout is recommended?",o:["Liquid clustering","Partition by customer_id","Z-ORDER without OPTIMIZE","No layout ever"],a:[0],x:"Liquid clustering keys can change and avoid over-partitioning."},
 {d:3,s:"3.1",q:"Which constraint is enforced on Delta tables in Azure Databricks?",o:["CHECK","FOREIGN KEY","PRIMARY KEY","UNIQUE"],a:[0],x:"NOT NULL and CHECK are enforced; keys are informational."},
 {d:3,s:"3.1",q:"You need auto-incrementing surrogate keys in a dimension. What should you use?",o:["GENERATED ALWAYS AS IDENTITY","A generated column using YEAR()","A row filter","CLUSTER BY AUTO"],a:[0],x:"Identity columns generate surrogate keys."},
 {d:3,s:"3.1",q:"Which TWO describe good partitioning practice?",o:["Partition only very large tables","Use low-cardinality columns such as date","Partition by a unique ID column","Create partitions of a few KB each"],a:[0,1],x:"Over-partitioning creates many small files; prefer liquid clustering otherwise."},
 {d:3,s:"3.2",q:"New JSON files arrive in storage all day. You need incremental ingestion with schema evolution. What should you use?",o:["Auto Loader","COPY INTO run manually","Lakehouse Federation","A materialized view only"],a:[0],x:"Auto Loader incrementally processes new files and evolves schemas."},
 {d:3,s:"3.2",q:"A batch load from a folder must be safe to rerun without duplicating files already loaded. Which SQL command?",o:["COPY INTO","INSERT INTO … SELECT","CREATE TABLE AS SELECT","OPTIMIZE"],a:[0],x:"COPY INTO is idempotent and skips loaded files."},
 {d:3,s:"3.2",q:"An hourly job should process all new files and then stop. Which streaming trigger?",o:["trigger(availableNow=True)","trigger(continuous='1 second')","No trigger","processingTime='0 seconds' forever"],a:[0],x:"availableNow processes available data then stops."},
 {d:3,s:"3.2",q:"Where does Auto Loader put values that don't fit the expected schema?",o:["The _rescued_data column","A dropped-rows log only","The checkpoint","The driver log"],a:[0],x:"The rescued data column captures mismatched data."},
 {d:3,s:"3.2",q:"You need managed CDC ingestion from an on-premises SQL Server into Unity Catalog with minimal code. What fits?",o:["Lakeflow Connect","A dynamic view","Delta Sharing","VACUUM"],a:[0],x:"Lakeflow Connect provides managed database and SaaS connectors."},
 {d:3,s:"3.2",q:"Which TWO are required for a reliable Auto Loader stream?",o:["A unique checkpoint location","A schema location when inferring schema","A SQL warehouse","A column mask"],a:[0,1],x:"Checkpoints track progress; the schema location stores inferred schemas."},
 {d:3,s:"3.3",q:"You need to upsert changed customer rows into a silver table by customer_id. Which statement?",o:["MERGE INTO","COPY INTO","INSERT OVERWRITE","VACUUM"],a:[0],x:"MERGE updates matches and inserts new rows atomically."},
 {d:3,s:"3.3",q:"A MERGE fails because multiple source rows match the same target row. What should you do?",o:["Deduplicate the source, e.g. keep the latest row per key","Run VACUUM first","Disable the Delta log","Switch to an external table"],a:[0],x:"Each target row can match at most one source row."},
 {d:3,s:"3.3",q:"In a declarative pipeline, CDC events must update a dimension as SCD Type 2. What should you use?",o:["AUTO CDC with STORED AS SCD TYPE 2","COPY INTO","A row filter","CLUSTER BY AUTO"],a:[0],x:"AUTO CDC (formerly APPLY CHANGES) handles ordering and SCD types."},
 {d:3,s:"3.3",q:"Downstream jobs should read only rows changed since the last run of a Delta table. What should you enable?",o:["Change Data Feed","Photon","Auto-termination","Deletion of the Delta log"],a:[0],x:"Change Data Feed records row-level changes."},
 {d:3,s:"3.3",q:"A write adds a new column and fails with a schema mismatch. How do you allow it?",o:["Enable schema evolution, e.g. mergeSchema","Run OPTIMIZE","Add a row filter","Use a SQL warehouse"],a:[0],x:"Delta enforces schema unless evolution is enabled."},
 {d:3,s:"3.3",q:"You must overwrite only one day's data in a table. Which option?",o:["replaceWhere","mode('overwrite') with no condition","VACUUM","COPY INTO with force"],a:[0],x:"replaceWhere overwrites only rows matching the predicate."},
 {d:3,s:"3.3",q:"Which TWO functions help flatten nested JSON?",o:["explode()","from_json()","row_number()","current_timestamp()"],a:[0,1],x:"from_json parses strings into structs; explode turns arrays into rows."},
 {d:3,s:"3.4",q:"A pipeline should continue but discard rows with a null order_id. Which expectation?",o:["EXPECT (order_id IS NOT NULL) ON VIOLATION DROP ROW","EXPECT (order_id IS NOT NULL) ON VIOLATION FAIL UPDATE","EXPECT (order_id IS NOT NULL) with no action","A CHECK constraint"],a:[0],x:"DROP ROW removes invalid rows and records the count."},
 {d:3,s:"3.4",q:"Any invalid transaction date must stop the pipeline update. Which action?",o:["ON VIOLATION FAIL UPDATE","ON VIOLATION DROP ROW","No action (warn)","VACUUM"],a:[0],x:"FAIL UPDATE stops the update."},
 {d:3,s:"3.4",q:"With an expectation that has no ON VIOLATION clause, what happens to invalid rows?",o:["They're kept and counted in metrics","They're dropped","The pipeline fails","They're moved to _rescued_data"],a:[0],x:"The default action is warn: keep the row and record the violation."},
 {d:3,s:"3.4",q:"Invalid rows must be kept for later review, not lost. What pattern?",o:["Quarantine them into a separate table","DROP ROW","FAIL UPDATE","VACUUM them"],a:[0],x:"Quarantine tables preserve bad rows for investigation."},
 {d:3,s:"3.4",q:"You want alerts when a table's daily row count drops sharply or data stops arriving. What should you use?",o:["Data quality monitoring","A column mask","A Git folder","Workspace-catalog binding"],a:[0],x:"Data quality monitoring detects freshness and volume anomalies."},
 {d:3,s:"3.4",q:"Which TWO statements about Delta CHECK constraints are true?",o:["A violating row fails the whole write","They're added with ALTER TABLE … ADD CONSTRAINT","They silently drop bad rows","They're only informational"],a:[0,1],x:"CHECK constraints are enforced and reject the transaction."},
 {d:4,s:"4.1",q:"You need a pipeline where the platform handles dependencies, retries and incremental processing from SQL definitions. What should you use?",o:["Lakeflow Spark Declarative Pipelines","A single notebook with %run calls","COPY INTO alone","An instance pool"],a:[0],x:"Declarative pipelines manage orchestration and incremental processing."},
 {d:4,s:"4.1",q:"A gold aggregate must always reflect current silver data, including updates. Which object?",o:["Materialized view","Streaming table","Temporary view","External volume"],a:[0],x:"Materialized views return correct results for current inputs."},
 {d:4,s:"4.1",q:"Data must be available within seconds of arriving, around the clock. Which pipeline mode?",o:["Continuous","Triggered","Development","Manual"],a:[0],x:"Continuous mode keeps processing for low latency."},
 {d:4,s:"4.1",q:"A streaming aggregation's state keeps growing because late events can arrive at any time. What should you add?",o:["A watermark","A column mask","More catalogs","A secret scope"],a:[0],x:"Watermarks bound lateness so old state can be dropped."},
 {d:4,s:"4.1",q:"Which TWO describe production mode for a declarative pipeline?",o:["It restarts compute and retries on failure","It's intended for scheduled, reliable runs","It reuses compute for quick development","It disables expectations"],a:[0,1],x:"Production mode favors reliability; development mode favors fast iteration."},
 {d:4,s:"4.2",q:"A job should start as soon as new files land in a volume. Which trigger?",o:["File arrival","Scheduled every minute","Continuous","Manual"],a:[0],x:"File arrival triggers start runs when files appear."},
 {d:4,s:"4.2",q:"A run failed at task 4 of 6. How do you rerun without repeating tasks 1–3?",o:["Repair the run","Start a new run","Clone the job","Delete the job history"],a:[0],x:"Repair runs execute only failed and skipped tasks."},
 {d:4,s:"4.2",q:"Task A computes a row count that task B must use. How should A pass it?",o:["dbutils.jobs.taskValues.set","A global variable","Write it to the driver log","A cluster tag"],a:[0],x:"Task values pass small values between tasks."},
 {d:4,s:"4.2",q:"The same notebook must run once per country in a list. Which task type?",o:["For each","If/else condition","Run job","SQL alert"],a:[0],x:"For each runs a nested task for every input."},
 {d:4,s:"4.2",q:"A long job sometimes overlaps its next scheduled run. What should you set?",o:["Max concurrent runs = 1","More retries","A bigger driver","A row filter"],a:[0],x:"Limiting concurrency prevents overlapping runs."},
 {d:4,s:"4.2",q:"Which TWO can start a Lakeflow Job automatically?",o:["A schedule","A table update trigger","A column mask","A Git commit message in a notebook"],a:[0,1],x:"Jobs support schedule, file arrival, table update and continuous triggers."},
 {d:4,s:"4.3",q:"You need jobs, pipelines and code deployed consistently to dev, test and prod from Git. What should you use?",o:["Databricks Asset Bundles","Manual export of notebooks","Delta Sharing","Instance pools"],a:[0],x:"Bundles define resources as code with per-environment targets."},
 {d:4,s:"4.3",q:"Which command deploys a bundle to the prod target?",o:["databricks bundle deploy -t prod","databricks fs cp","databricks clusters create","databricks secrets put"],a:[0],x:"bundle deploy with -t picks the target."},
 {d:4,s:"4.3",q:"Engineers need branches and pull requests for notebooks in the workspace. What should they use?",o:["Git folders","Volumes","SQL warehouses","Secret scopes"],a:[0],x:"Git folders connect the workspace to a Git provider."},
 {d:4,s:"4.3",q:"How should a CI/CD pipeline authenticate to Azure Databricks?",o:["As a service principal","With an engineer's personal token","Anonymously","With the workspace admin's password"],a:[0],x:"Service principals are the recommended identity for automation."},
 {d:4,s:"4.3",q:"Which TWO practices make transformation code testable?",o:["Put logic in importable Python functions or modules","Write pytest unit tests run in CI","Chain everything with %run only","Hard-code table names in every cell"],a:[0,1],x:"Modular functions can be unit tested with pytest in CI."},
 {d:4,s:"4.4",q:"In the Spark UI, one task in a stage takes 40 minutes while others take 1 minute. What's the likely issue?",o:["Data skew","Too many catalogs","Missing secret scope","Auto-termination"],a:[0],x:"A few slow tasks indicate uneven data distribution."},
 {d:4,s:"4.4",q:"Queries on a table are slow because it has thousands of tiny files. What should you run?",o:["OPTIMIZE","VACUUM only","DESCRIBE HISTORY","GRANT SELECT"],a:[0],x:"OPTIMIZE compacts small files."},
 {d:4,s:"4.4",q:"A large table is joined to a 10 MB lookup table with a big shuffle. What helps?",o:["Broadcast the small table","Partition the lookup by ID","Disable AQE","Increase VACUUM retention"],a:[0],x:"Broadcast joins avoid shuffling the large table."},
 {d:4,s:"4.4",q:"A bad write corrupted a Delta table an hour ago. How do you recover quickly?",o:["RESTORE TABLE … TO VERSION AS OF an earlier version","Drop and recreate the table","Run OPTIMIZE","Change the access mode"],a:[0],x:"Time travel restores an earlier version."},
 {d:4,s:"4.4",q:"You want OPTIMIZE, VACUUM and ANALYZE to run automatically on Unity Catalog managed tables. What should you enable?",o:["Predictive optimization","A compute policy","Instance pools","Workspace-catalog binding"],a:[0],x:"Predictive optimization maintains managed tables automatically."},
 {d:4,s:"4.4",q:"Which TWO places help diagnose why a declarative pipeline update failed?",o:["The pipeline event log","The pipeline's update details in the UI","system.billing.usage","Catalog Explorer comments"],a:[0,1],x:"The event log and update details show errors, lineage and metrics."}
],
 scen: [
  {
   "d": 1,
   "s": "1.1",
   "t": "A nightly production job runs on [[all-purpose compute]]. How do you [[cut cost simply]]?",
   "o": [
    "Use job compute or serverless",
    "Add more workers",
    "Use a bigger driver",
    "Disable Photon"
   ],
   "a": 0,
   "x": "Job compute and serverless are cheaper for automated runs."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "Many analysts [[share one cluster]] and must see only what Unity Catalog allows.",
   "o": [
    "Standard access mode",
    "Dedicated access mode",
    "No isolation",
    "SQL warehouse only"
   ],
   "a": 0,
   "x": "Standard mode isolates users with Unity Catalog."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "Admins must [[stop huge clusters]] and [[enforce a cost-center tag]].",
   "o": [
    "Compute policy",
    "Secret scope",
    "Delta Sharing",
    "Row filter"
   ],
   "a": 0,
   "x": "Compute policies restrict settings and require tags."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Files must [[remain after the table is dropped]] because other tools read them.",
   "o": [
    "External table",
    "Managed table",
    "Materialized view",
    "Temporary view"
   ],
   "a": 0,
   "x": "Dropping an external table removes only metadata."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Raw images and CSVs must be [[governed by Unity Catalog]] but aren't tables.",
   "o": [
    "A volume",
    "A DBFS mount",
    "A cluster library",
    "A temp view"
   ],
   "a": 0,
   "x": "Volumes govern non-tabular files."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "The prod catalog must [[not be reachable from the dev workspace]].",
   "o": [
    "Workspace-catalog binding",
    "Row filter",
    "Compute policy",
    "Delta Sharing"
   ],
   "a": 0,
   "x": "Binding limits catalogs to chosen workspaces."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Analysts have SELECT on a table but [[get permission errors]].",
   "o": [
    "They need USE CATALOG and USE SCHEMA",
    "They need MODIFY",
    "They need ownership",
    "They need a bigger cluster"
   ],
   "a": 0,
   "x": "Parent USE privileges are required."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Only the [[hr group]] may see [[full email addresses]].",
   "o": [
    "Column mask",
    "Row filter",
    "External location",
    "VACUUM"
   ],
   "a": 0,
   "x": "Column masks return real or masked values per user."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "A production job [[breaks when its creator leaves]].",
   "o": [
    "Run it as a service principal",
    "Give the creator more rights",
    "Use all-purpose compute",
    "Turn off notifications"
   ],
   "a": 0,
   "x": "Service principals give jobs a stable identity."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Before changing a column you need [[every downstream table and dashboard]].",
   "o": [
    "Column lineage in Catalog Explorer",
    "Spark UI",
    "Driver logs",
    "DESCRIBE DETAIL"
   ],
   "a": 0,
   "x": "Lineage shows downstream dependencies."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "A partner [[without Databricks]] needs [[live read access]] to gold tables.",
   "o": [
    "Delta Sharing (open sharing)",
    "Nightly CSV export",
    "Lakehouse Federation",
    "Column mask"
   ],
   "a": 0,
   "x": "Open sharing works with any platform."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "A customer dimension must [[keep every past address]].",
   "o": [
    "SCD Type 2",
    "SCD Type 1",
    "Delete and reload",
    "Temporary view"
   ],
   "a": 0,
   "x": "Type 2 adds rows with validity dates."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "A new table is filtered by [[different columns over time]].",
   "o": [
    "Liquid clustering",
    "Partition by a unique ID",
    "No layout ever",
    "Z-ORDER without OPTIMIZE"
   ],
   "a": 0,
   "x": "Liquid clustering keys can change."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "JSON files [[arrive all day]]; ingestion must be [[incremental]] with [[schema evolution]].",
   "o": [
    "Auto Loader",
    "COPY INTO run by hand",
    "Lakehouse Federation",
    "Delta Sharing"
   ],
   "a": 0,
   "x": "Auto Loader tracks new files and evolves schemas."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "A batch load must be [[safe to rerun]] without duplicating files.",
   "o": [
    "COPY INTO",
    "INSERT INTO SELECT",
    "OPTIMIZE",
    "VACUUM"
   ],
   "a": 0,
   "x": "COPY INTO is idempotent."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "An hourly job should [[process all new files, then stop]].",
   "o": [
    "trigger(availableNow=True)",
    "Continuous trigger",
    "No trigger",
    "A materialized view"
   ],
   "a": 0,
   "x": "availableNow processes available data then stops."
  },
  {
   "d": 3,
   "s": "3.3",
   "t": "Changed customer rows must be [[upserted by customer_id]].",
   "o": [
    "MERGE INTO",
    "COPY INTO",
    "INSERT OVERWRITE",
    "VACUUM"
   ],
   "a": 0,
   "x": "MERGE updates matches and inserts new rows."
  },
  {
   "d": 3,
   "s": "3.3",
   "t": "A MERGE fails because [[several source rows match one target row]].",
   "o": [
    "Deduplicate the source first",
    "Run VACUUM",
    "Use an external table",
    "Disable Photon"
   ],
   "a": 0,
   "x": "Each target row can match only one source row."
  },
  {
   "d": 3,
   "s": "3.3",
   "t": "Downstream jobs should read [[only rows changed since the last run]].",
   "o": [
    "Change Data Feed",
    "Photon",
    "Auto-termination",
    "A volume"
   ],
   "a": 0,
   "x": "Change Data Feed records row-level changes."
  },
  {
   "d": 3,
   "s": "3.4",
   "t": "A pipeline must [[continue]] but [[discard rows with a null order_id]].",
   "o": [
    "ON VIOLATION DROP ROW",
    "ON VIOLATION FAIL UPDATE",
    "No action (warn)",
    "A CHECK constraint"
   ],
   "a": 0,
   "x": "DROP ROW removes invalid rows and counts them."
  },
  {
   "d": 3,
   "s": "3.4",
   "t": "Any [[invalid date must stop]] the pipeline update.",
   "o": [
    "ON VIOLATION FAIL UPDATE",
    "ON VIOLATION DROP ROW",
    "Warn",
    "VACUUM"
   ],
   "a": 0,
   "x": "FAIL UPDATE stops the update."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "A gold aggregate must [[always reflect current silver data]], including updates.",
   "o": [
    "Materialized view",
    "Streaming table",
    "Temporary view",
    "Volume"
   ],
   "a": 0,
   "x": "Materialized views stay correct for current inputs."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "A job should start [[as soon as files land]] in a volume.",
   "o": [
    "File arrival trigger",
    "Every-minute schedule",
    "Continuous trigger",
    "Manual run"
   ],
   "a": 0,
   "x": "File arrival triggers start on new files."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "A run failed at task 4 of 6; rerun [[without repeating tasks 1–3]].",
   "o": [
    "Repair the run",
    "Start a new run",
    "Clone the job",
    "Delete history"
   ],
   "a": 0,
   "x": "Repair reruns only failed and skipped tasks."
  },
  {
   "d": 4,
   "s": "4.3",
   "t": "Jobs and pipelines must deploy [[consistently to dev, test and prod from Git]].",
   "o": [
    "Databricks Asset Bundles",
    "Manual notebook export",
    "Delta Sharing",
    "Instance pools"
   ],
   "a": 0,
   "x": "Bundles define resources as code with targets."
  },
  {
   "d": 4,
   "s": "4.4",
   "t": "In the Spark UI, [[one task runs 40 minutes]] while the rest take one.",
   "o": [
    "Data skew",
    "Too many catalogs",
    "Missing secret scope",
    "Auto-termination"
   ],
   "a": 0,
   "x": "A few slow tasks point to skew."
  },
  {
   "d": 4,
   "s": "4.4",
   "t": "A big table is joined to a [[10 MB lookup table]] with a [[huge shuffle]].",
   "o": [
    "Broadcast the small table",
    "Partition the lookup by ID",
    "Disable AQE",
    "Increase VACUUM retention"
   ],
   "a": 0,
   "x": "Broadcast joins avoid shuffling the large table."
  }
 ]
};
