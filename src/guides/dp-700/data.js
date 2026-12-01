module.exports = {
cards: [
 {d:1,s:"1.1",t:"Starter pool",a:"A pre-warmed default Spark cluster in every workspace, so notebook sessions start in seconds."},
 {d:1,s:"1.1",t:"Custom Spark pool",a:"A Spark pool you define with node size, autoscale minimum and maximum nodes, and dynamic executor allocation."},
 {d:1,s:"1.1",t:"Environment",a:"A Fabric item bundling libraries, Spark properties, runtime version and compute settings, attachable to notebooks and jobs or set as the workspace default."},
 {d:1,s:"1.1",t:"High concurrency mode",a:"Lets multiple notebooks, including pipeline notebook activities, share one Spark session to save start-up time and cost."},
 {d:1,s:"1.1",t:"Native execution engine",a:"Vectorized C++ execution for Fabric Spark that speeds up Spark SQL and DataFrame queries without code changes."},
 {d:1,s:"1.1",t:"Apache Airflow job",a:"A Fabric item for orchestrating workflows as Python DAGs with managed Apache Airflow."},
 {d:1,s:"1.1",t:"OneLake workspace setting",a:"Controls whether apps outside Fabric, such as OneLake file explorer or Azure Databricks, can access the workspace's OneLake data."},
 {d:1,s:"1.2",t:"Git integration",a:"Connects a workspace to a branch and folder in Azure DevOps or GitHub; you commit item changes and update the workspace from Git."},
 {d:1,s:"1.2",t:"Branch out",a:"Creates a new workspace connected to a new Git branch, for isolated feature development."},
 {d:1,s:"1.2",t:"Deployment pipeline",a:"Promotes items between workspaces mapped to 2–10 stages, with comparison, selective deployment and rules."},
 {d:1,s:"1.2",t:"Deployment rules",a:"Per-stage overrides for data sources and parameters in a deployment pipeline."},
 {d:1,s:"1.2",t:"Database project",a:"Warehouse or SQL database schema defined as code, built into a DACPAC and deployed through CI/CD."},
 {d:1,s:"1.2",t:"Variable library",a:"A Fabric item holding named values that differ per deployment stage, read by pipelines and notebooks."},
 {d:1,s:"1.3",t:"Item permissions",a:"Sharing a single item with Read, ReadData (SQL), ReadAll (OneLake/Spark), Build or Write, without workspace access."},
 {d:1,s:"1.3",t:"Row-level security (T-SQL)",a:"A security policy using an inline table-valued predicate function to filter rows per user in a warehouse or SQL endpoint."},
 {d:1,s:"1.3",t:"Column-level security",a:"GRANT SELECT on specific columns so users can't read the rest."},
 {d:1,s:"1.3",t:"OneLake data access roles",a:"Folder- and table-level read permissions in a lakehouse that apply to OneLake and Spark access."},
 {d:1,s:"1.3",t:"Dynamic data masking",a:"Obscures column values in query results for users without UNMASK permission; the real data is still stored."},
 {d:1,s:"1.3",t:"Workspace monitoring",a:"Collects logs and metrics for workspace items into a monitoring eventhouse you can query with KQL."},
 {d:1,s:"1.3",t:"Workspace identity",a:"A managed identity for a workspace, used for trusted access to firewall-protected storage accounts."},
 {d:1,s:"1.3",t:"Sensitivity labels and endorsement",a:"Purview labels classify items and flow downstream; endorsement marks items Promoted, Certified or Master data."},
 {d:1,s:"1.4",t:"Pipeline vs dataflow vs notebook",a:"Pipelines orchestrate and copy; Dataflow Gen2 does low-code Power Query transforms; notebooks run Spark code for complex logic."},
 {d:1,s:"1.4",t:"Lookup activity",a:"Reads rows or a single value, such as a list of tables from a control table, for use later in the pipeline."},
 {d:1,s:"1.4",t:"ForEach activity",a:"Loops over an array, running inner activities in parallel (with a batch count) or sequentially."},
 {d:1,s:"1.4",t:"Get Metadata activity",a:"Returns information about files and folders, such as a child item list or whether a file exists."},
 {d:1,s:"1.4",t:"Dependency conditions",a:"How activities connect: on success, on failure, on completion and on skip."},
 {d:1,s:"1.4",t:"Pipeline parameters and variables",a:"Parameters are set when a run starts and don't change; variables can be set and appended during the run."},
 {d:1,s:"1.4",t:"Dynamic expression",a:"Pipeline expression such as @pipeline().parameters.Table or @activity('Lookup').output.firstRow that builds values at run time."},
 {d:1,s:"1.4",t:"Event-based trigger",a:"Starts a pipeline when an event happens, such as a file arriving in OneLake or Azure Storage."},
 {d:1,s:"1.4",t:"Parameter cell",a:"A notebook cell toggled as the parameter cell; its variables are overridden by values passed from a pipeline."},
 {d:1,s:"1.4",t:"notebookutils",a:"Fabric utility library for chaining notebooks (notebook.run, runMultiple), returning exit values and working with files and credentials."},
 {d:1,s:"1.4",t:"Metadata-driven pipeline",a:"A pattern where Lookup reads a control table and ForEach runs a parameterized Copy for each entry."},
 {d:2,s:"2.1",t:"Full load",a:"Replacing all data in the target on each run. Simple; suits small tables or sources without change tracking."},
 {d:2,s:"2.1",t:"Incremental load",a:"Loading only new or changed rows since the last run."},
 {d:2,s:"2.1",t:"Watermark",a:"The highest ModifiedDate or ID loaded so far, stored in a control table; the next run loads rows above it."},
 {d:2,s:"2.1",t:"Change data capture (CDC)",a:"Reading inserts, updates and deletes from the source's change log, so deletes are captured too."},
 {d:2,s:"2.1",t:"Upsert",a:"Update existing rows and insert new ones in one operation, usually with MERGE."},
 {d:2,s:"2.1",t:"Inferred member",a:"A placeholder dimension row created when a fact arrives before its dimension data, updated later."},
 {d:2,s:"2.1",t:"SCD Type 2 load",a:"Expire the current row (end date, IsCurrent = 0) and insert a new row with the changed attributes and a new surrogate key."},
 {d:2,s:"2.2",t:"Shortcut",a:"A OneLake pointer to data in another location (OneLake, ADLS Gen2, S3, GCS, Dataverse) that's read in place, without copying."},
 {d:2,s:"2.2",t:"Mirroring",a:"Continuous replication of a supported database into OneLake as Delta tables."},
 {d:2,s:"2.2",t:"Explicit schema",a:"Defining a StructType when reading files in Spark, which is faster and safer than inferring types."},
 {d:2,s:"2.2",t:"partitionBy",a:"Writes a Delta table into folders by column value. Use low-cardinality columns such as year or date."},
 {d:2,s:"2.2",t:"mergeSchema",a:"Delta write option that adds new columns to the table schema instead of rejecting the write."},
 {d:2,s:"2.2",t:"Schema enforcement",a:"Delta's default behavior of rejecting writes whose columns or types don't match the table."},
 {d:2,s:"2.2",t:"Delta MERGE",a:"Upserts a source DataFrame into a Delta table: whenMatchedUpdate and whenNotMatchedInsert."},
 {d:2,s:"2.2",t:"dropDuplicates",a:"PySpark method that removes duplicate rows, optionally based on a subset of key columns."},
 {d:2,s:"2.2",t:"Write modes",a:"append adds rows; overwrite replaces the table or partition; errorifexists and ignore are other options."},
 {d:2,s:"2.3",t:"Eventstream",a:"No-code Fabric item that captures streaming events, transforms them, and routes them to destinations such as an eventhouse or lakehouse."},
 {d:2,s:"2.3",t:"Eventstream sources",a:"Azure Event Hubs, Azure IoT Hub, database CDC, custom endpoints, sample data and Fabric or Azure events."},
 {d:2,s:"2.3",t:"Tumbling window",a:"Fixed-size, non-overlapping time windows; each event belongs to exactly one window."},
 {d:2,s:"2.3",t:"Hopping window",a:"Fixed-size windows that overlap because they advance by a hop smaller than their size."},
 {d:2,s:"2.3",t:"Sliding window",a:"Produces output only when an event enters or leaves the window."},
 {d:2,s:"2.3",t:"Session window",a:"Groups events that arrive close together, closing after a period of inactivity."},
 {d:2,s:"2.3",t:"Structured Streaming",a:"Spark's streaming API: readStream and writeStream on DataFrames, often reading and writing Delta tables."},
 {d:2,s:"2.3",t:"Checkpoint location",a:"Where a streaming query stores progress so it can restart exactly where it stopped."},
 {d:2,s:"2.3",t:"Streaming watermark",a:"withWatermark sets how late events can arrive and still be included in windowed aggregates."},
 {d:2,s:"2.3",t:"Update policy",a:"Eventhouse feature that transforms data during ingestion and writes it into another table."},
 {d:2,s:"2.3",t:"Materialized view (KQL)",a:"An eventhouse view that keeps an aggregation continuously up to date for fast queries."},
 {d:2,s:"2.3",t:"OneLake availability",a:"Eventhouse setting that exposes KQL tables as Delta tables in OneLake for Spark, SQL and Power BI."},
 {d:3,s:"3.1",t:"Monitoring hub",a:"Central view of runs for pipelines, notebooks, Spark jobs, dataflows and semantic model refreshes."},
 {d:3,s:"3.1",t:"Capacity Metrics app",a:"Shows capacity unit consumption, smoothing, throttling and the items using the most capacity."},
 {d:3,s:"3.1",t:"Capacity units (CU)",a:"The measure of Fabric compute. Each F SKU provides a number of CUs; overuse leads to smoothing and throttling."},
 {d:3,s:"3.1",t:"Throttling",a:"Fabric delaying or rejecting work when a capacity has used more than its allowance over time."},
 {d:3,s:"3.1",t:"Spark application details",a:"Monitoring page for a Spark run with jobs, stages, logs and a link to the Spark UI."},
 {d:3,s:"3.1",t:"Query insights",a:"Warehouse system views (queryinsights schema) with history of executed and long-running queries."},
 {d:3,s:"3.1",t:"Activator alert",a:"A rule that watches data or events and sends a notification or starts an action when a condition is met."},
 {d:3,s:"3.2",t:"Activity retry",a:"Pipeline activity setting for retry count and interval, used to survive transient failures."},
 {d:3,s:"3.2",t:"Fail activity",a:"Stops a pipeline run with a custom error message and code."},
 {d:3,s:"3.2",t:"On-failure path",a:"A dependency that runs the next activity only if the previous one failed, for alerts or cleanup."},
 {d:3,s:"3.2",t:"Out-of-memory in Spark",a:"Often caused by collect() on large data, skewed joins or undersized nodes. Fix the code or scale the pool."},
 {d:3,s:"3.2",t:"Data skew",a:"A few keys holding most rows, so one task does most of the work. Salting keys or broadcasting helps."},
 {d:3,s:"3.2",t:"Snapshot isolation conflict",a:"A warehouse error when two transactions modify the same table concurrently; retry or serialize the loads."},
 {d:3,s:"3.3",t:"OPTIMIZE",a:"Compacts small Delta files into larger ones; can add ZORDER BY and V-Order."},
 {d:3,s:"3.3",t:"V-Order",a:"Fabric's write-time Parquet optimization for faster reads by Direct Lake, SQL and Spark."},
 {d:3,s:"3.3",t:"Z-Order",a:"Co-locates related values in files so filters on those columns skip more data."},
 {d:3,s:"3.3",t:"VACUUM",a:"Removes Delta files no longer referenced and older than the retention period; limits time travel."},
 {d:3,s:"3.3",t:"Broadcast join",a:"Sends a small table to every executor so a join avoids shuffling the large table."},
 {d:3,s:"3.3",t:"Adaptive query execution",a:"Spark re-optimizes plans at run time, such as coalescing partitions and switching join strategies."},
 {d:3,s:"3.3",t:"cache()",a:"Keeps a DataFrame in memory after first use so repeated actions don't recompute it."},
 {d:3,s:"3.3",t:"Degree of copy parallelism",a:"Copy activity setting for how many parallel threads read and write data."},
 {d:3,s:"3.3",t:"Eventhouse caching policy",a:"Keeps recent data in hot cache (SSD and memory) for fast queries; older data stays in cheaper storage."}
],
qs: [
 {d:1,s:"1.1",q:"Data engineers complain that notebook sessions take minutes to start. They use default settings and small workloads. What should you check first?",o:["That notebooks use the starter pool rather than a custom pool","That V-Order is enabled","That Git integration is connected","That the workspace has a domain"],a:[0],x:"Starter pools are pre-warmed and start in seconds; custom pools take longer to spin up."},
 {d:1,s:"1.1",q:"Every notebook and Spark job in a workspace must use the same set of Python libraries and Spark properties. What should you configure?",o:["An environment set as the workspace default","A deployment rule","A shortcut","A variable in each notebook"],a:[0],x:"Environments bundle libraries and Spark settings and can be attached to items or set as the workspace default."},
 {d:1,s:"1.1",q:"Many short notebooks run one after another in a pipeline and each waits for its own Spark session. What reduces start-up time and cost?",o:["High concurrency mode for pipelines","A larger custom pool","Mirroring","Dynamic data masking"],a:[0],x:"High concurrency lets notebook activities share a Spark session."},
 {d:1,s:"1.1",q:"Which workspace setting lets analysts browse the workspace's OneLake data from OneLake file explorer?",o:["The OneLake setting allowing access from apps external to Fabric","The Spark starter pool","The domain setting","The Airflow pool"],a:[0],x:"OneLake workspace settings control external app access to OneLake data."},
 {d:1,s:"1.2",q:"A developer needs an isolated workspace connected to a new feature branch to work on pipeline changes. What should they use?",o:["Branch out from the Git-connected workspace","A deployment pipeline","A shortcut","Export a template"],a:[0],x:"Branch out creates a new workspace connected to a new branch."},
 {d:1,s:"1.2",q:"Items move from Dev to Test to Prod workspaces, and the lakehouse connection must differ in each stage. What should you use? (Choose the best option.)",o:["A deployment pipeline with deployment rules","Git integration alone","Copy the items manually","A custom Spark pool"],a:[0],x:"Deployment rules (or a variable library) supply stage-specific connections."},
 {d:1,s:"1.2",q:"You want warehouse schema changes (tables, views, procedures) reviewed in pull requests and deployed consistently. What should you use?",o:["A database project in source control","A Dataflow Gen2","Query insights","An eventstream"],a:[0],x:"Database projects define schema as code and deploy it as a DACPAC."},
 {d:1,s:"1.2",q:"Which TWO statements about Git integration in Fabric are true?",o:["It supports Azure DevOps and GitHub","A workspace connects to one branch at a time","It stores the lakehouse's table data in the repo","It replaces the need for capacities"],a:[0,1],x:"Git stores item definitions, not lakehouse data, and each workspace syncs with a single branch."},
 {d:1,s:"1.3",q:"Analysts using Spark must read only the /sales folder of a lakehouse, not /hr. What should you configure?",o:["OneLake data access roles","T-SQL row-level security","A sensitivity label","Workspace Viewer role"],a:[0],x:"OneLake data access roles secure folders and tables for OneLake and Spark access."},
 {d:1,s:"1.3",q:"Users querying a warehouse should see email addresses as aXXX@XXXX.com unless they're administrators. What should you use?",o:["Dynamic data masking","Column-level security","Object-level security","Mirroring"],a:[0],x:"Masking returns obscured values to users without UNMASK permission."},
 {d:1,s:"1.3",q:"You need to query detailed logs of operations across items in a workspace with KQL. What should you enable?",o:["Workspace monitoring","Capacity Metrics app","Git integration","High concurrency"],a:[0],x:"Workspace monitoring stores logs in an eventhouse queried with KQL."},
 {d:1,s:"1.3",q:"Each sales manager running T-SQL against the warehouse must see only their territory. What should you implement?",o:["A security policy with a filter predicate","OneLake data access roles","Dynamic data masking","A deployment rule"],a:[0],x:"Row-level security in the warehouse uses security policies and predicate functions."},
 {d:1,s:"1.3",q:"A pipeline must read an Azure Storage account that only allows trusted services through its firewall. What helps Fabric connect securely?",o:["Workspace identity with trusted workspace access","A personal gateway","Publish to web","A starter pool"],a:[0],x:"A workspace identity can be granted access for trusted workspace access to firewall-enabled storage."},
 {d:1,s:"1.4",q:"You need to load 50 tables listed in a control table, using one parameterized Copy activity. Which TWO activities should you use?",o:["Lookup","ForEach","Until","Fail"],a:[0,1],x:"Lookup reads the list; ForEach loops over it running the parameterized Copy."},
 {d:1,s:"1.4",q:"A cleanup step should run only when the load activity fails. How do you connect it?",o:["With the on-failure dependency","With the on-success dependency","With the on-skip dependency","Inside a ForEach"],a:[0],x:"The on-failure path runs only when the previous activity fails."},
 {d:1,s:"1.4",q:"A pipeline must start as soon as a new file lands in an Azure Storage container. What should you use?",o:["An event-based (storage event) trigger","A daily schedule","A ForEach loop","A Lookup activity"],a:[0],x:"Event triggers start pipelines when storage events occur."},
 {d:1,s:"1.4",q:"A pipeline passes a table name to a notebook. How does the notebook receive it?",o:["A cell marked as the parameter cell defines a default that the pipeline overrides","An environment variable on the capacity","A deployment rule","A shortcut"],a:[0],x:"Values from the Notebook activity override variables in the toggled parameter cell."},
 {d:1,s:"1.4",q:"Which expression reads a pipeline parameter named TableName?",o:["@pipeline().parameters.TableName","@activity('TableName').output","@variables('TableName').firstRow","$TableName"],a:[0],x:"Pipeline parameters are referenced with @pipeline().parameters.<name>."},
 {d:1,s:"1.4",q:"A business analyst needs low-code transformations with Power Query, while a data engineer needs to orchestrate copy and notebook steps. Which pairing fits?",o:["Dataflow Gen2 for the analyst, a pipeline for orchestration","Notebooks for both","KQL for both","A semantic model for both"],a:[0],x:"Dataflow Gen2 is low-code Power Query; pipelines orchestrate activities."},
 {d:2,s:"2.1",q:"An Orders table has a reliable ModifiedDate column and you only want rows changed since the last run. Which pattern fits?",o:["Watermark-based incremental load","Full load every run","Append all rows every run","A shortcut"],a:[0],x:"A watermark stores the last ModifiedDate loaded and filters the next run."},
 {d:2,s:"2.1",q:"Your incremental load must also capture rows deleted in the source. What should you use?",o:["Change data capture (or mirroring)","A ModifiedDate watermark","A full load of only new rows","A tumbling window"],a:[0],x:"Watermarks can't see deletes; CDC reads inserts, updates and deletes."},
 {d:2,s:"2.1",q:"Sales facts can arrive before the matching customer exists in the dimension. How should you handle it?",o:["Insert an inferred member in the dimension and update it later","Drop the fact rows","Load facts with a NULL key forever","Delete the dimension"],a:[0],x:"An inferred member keeps the fact's key valid until the real customer data arrives."},
 {d:2,s:"2.1",q:"In what order should you load a star schema?",o:["Dimensions first, then facts with surrogate key lookups","Facts first, then dimensions","Both at the same time without lookups","Only facts; dimensions are optional"],a:[0],x:"Facts need dimension surrogate keys, so dimensions load first."},
 {d:2,s:"2.1",q:"A product's category changes and history must be preserved. Which TWO steps happen in an SCD Type 2 load?",o:["Mark the current row as expired with an end date","Insert a new row with a new surrogate key","Overwrite the category in place","Delete old fact rows"],a:[0,1],x:"Type 2 expires the old row and inserts a new one; facts keep pointing to the version current at the time."},
 {d:2,s:"2.2",q:"Large CSV files load slowly in Spark and sometimes get wrong data types. What should you change?",o:["Read them with an explicit schema instead of inferring it","Partition by OrderID","Use collect() first","Disable Delta"],a:[0],x:"An explicit StructType avoids a slow inference pass and wrong types."},
 {d:2,s:"2.2",q:"Which column is the best choice for partitioning a large Delta table of orders?",o:["OrderYear","OrderID","CustomerEmail","A random GUID"],a:[0],x:"Low-cardinality columns like year make useful partitions; IDs create millions of tiny files."},
 {d:2,s:"2.2",q:"A source adds a new column and your Delta append now fails. The new column should be kept. What should you do?",o:["Write with option mergeSchema = true","Switch to overwrite mode and drop the column","Turn off schema enforcement on the capacity","Convert the table to CSV"],a:[0],x:"mergeSchema evolves the table schema to include new columns."},
 {d:2,s:"2.2",q:"Which PySpark approach updates existing customers and inserts new ones into a Delta table?",o:["DeltaTable.merge with whenMatchedUpdateAll and whenNotMatchedInsertAll","df.write.mode(\"append\")","df.write.mode(\"overwrite\") on the whole table every time","spark.read.table"],a:[0],x:"Delta MERGE performs an upsert."},
 {d:2,s:"2.2",q:"You need lakehouse access to files in Google Cloud Storage without copying them. What should you create?",o:["A shortcut","A mirrored database","A Copy job","An eventstream"],a:[0],x:"Shortcuts reference external storage in place, including Google Cloud Storage."},
 {d:2,s:"2.2",q:"A transformation team knows only SQL and works inside the warehouse. Which engine fits?",o:["T-SQL (stored procedures, CTAS)","PySpark notebooks","KQL update policies","Eventstream"],a:[0],x:"Match the engine to skills and store: T-SQL in a warehouse."},
 {d:2,s:"2.2",q:"Which write mode adds rows to an existing Delta table without touching existing data?",o:["append","overwrite","errorifexists","ignore"],a:[0],x:"append adds rows; overwrite replaces data."},
 {d:2,s:"2.3",q:"Telemetry arrives in Azure Event Hubs and must land in an eventhouse with a filter applied, without writing code. What should you use?",o:["An eventstream","A Spark batch notebook","A Copy job","A deployment pipeline"],a:[0],x:"Eventstreams capture from Event Hubs, transform without code and route to an eventhouse."},
 {d:2,s:"2.3",q:"You need a count of events every 5 minutes, with each event counted once. Which window should you use?",o:["Tumbling","Hopping","Sliding","Session"],a:[0],x:"Tumbling windows are fixed and don't overlap."},
 {d:2,s:"2.3",q:"You need a 10-minute average updated every 5 minutes. Which window fits?",o:["Hopping","Tumbling","Session","Snapshot"],a:[0],x:"Hopping windows overlap: size 10 minutes, hop 5 minutes."},
 {d:2,s:"2.3",q:"A Structured Streaming job restarts after a failure and must continue exactly where it stopped. What must it have?",o:["A checkpoint location","A tumbling window","A shortcut","A larger starter pool"],a:[0],x:"The checkpoint stores stream progress and state for recovery."},
 {d:2,s:"2.3",q:"User activity should be grouped into visits that end after 15 minutes without events. Which window fits?",o:["Session","Tumbling","Hopping","Snapshot"],a:[0],x:"Session windows close after a gap of inactivity."},
 {d:2,s:"2.3",q:"In an eventhouse, raw JSON events should be parsed into a typed table automatically as they're ingested. What should you use?",o:["An update policy","A deployment rule","VACUUM","A ForEach activity"],a:[0],x:"Update policies transform ingested data into another table."},
 {d:2,s:"2.3",q:"Spark and Power BI need to read eventhouse tables without copying them. What should you turn on?",o:["OneLake availability for the eventhouse","Mirroring","High concurrency","Dynamic data masking"],a:[0],x:"OneLake availability exposes KQL tables as Delta tables in OneLake."},
 {d:3,s:"3.1",q:"Which tool shows that a Fabric capacity is being throttled and which items consume the most capacity units?",o:["Fabric Capacity Metrics app","Monitoring hub","Git integration","Query insights"],a:[0],x:"The Capacity Metrics app reports CU usage, smoothing and throttling."},
 {d:3,s:"3.1",q:"Where do you check whether last night's pipeline runs succeeded and which activity failed?",o:["Monitoring hub","Capacity Metrics app","Deployment pipeline","OneLake catalog"],a:[0],x:"The Monitoring hub lists runs and links to activity-level details."},
 {d:3,s:"3.1",q:"A Spark job is slow and you need to see which stage takes longest. Where should you look?",o:["Spark application details and the Spark UI","The Capacity Metrics app","Query insights","A sensitivity label"],a:[0],x:"Spark monitoring shows jobs, stages and tasks for the run."},
 {d:3,s:"3.1",q:"You need to find the longest-running queries in a warehouse over the past week. What should you query?",o:["The queryinsights views","The Monitoring hub","Workspace roles","Eventstream data insights"],a:[0],x:"Query insights keeps history of warehouse queries and their durations."},
 {d:3,s:"3.1",q:"The team wants a Teams message when any pipeline in the workspace fails. Which TWO options work?",o:["An Activator alert on pipeline failure events","A Teams or Outlook activity on the pipeline's on-failure path","VACUUM","A shortcut"],a:[0,1],x:"Activator can watch job events; pipelines can also send notifications on failure."},
 {d:3,s:"3.2",q:"A Copy activity fails occasionally with transient network errors but succeeds on rerun. What should you configure?",o:["Retry count and interval on the activity","A larger custom Spark pool","Dynamic data masking","A shortcut"],a:[0],x:"Retries handle transient errors automatically."},
 {d:3,s:"3.2",q:"A notebook fails with out-of-memory errors right after calling collect() on a large DataFrame. What's the best fix?",o:["Avoid collect(); write results to a table or aggregate first","Add more partitions to the source table","Turn on high concurrency","Disable V-Order"],a:[0],x:"collect() pulls all rows to the driver; keep large data distributed."},
 {d:3,s:"3.2",q:"Two pipelines update the same warehouse table at the same time and one fails with a conflict error. What should you do?",o:["Serialize the loads or add retry logic","Enable mirroring","Add a shortcut","Increase the starter pool size"],a:[0],x:"Warehouse snapshot isolation raises write-write conflicts; avoid concurrent updates to the same table or retry."},
 {d:3,s:"3.2",q:"A Delta append fails because the incoming data has an extra column that shouldn't be added. What's the right fix?",o:["Select only the target's columns before writing","Use mergeSchema","Delete the table","Switch to CSV"],a:[0],x:"Schema enforcement is protecting the table; align the columns since the new column isn't wanted."},
 {d:3,s:"3.2",q:"A pipeline should stop with a clear custom error when a Lookup returns no rows. What should you use?",o:["An If Condition that runs a Fail activity","A ForEach activity","A Copy job","A retry policy"],a:[0],x:"The Fail activity ends the run with your own message and code."},
 {d:3,s:"3.3",q:"A lakehouse table has thousands of tiny Parquet files and queries are slow. What should you run?",o:["OPTIMIZE","VACUUM","DROP TABLE","ANALYZE only"],a:[0],x:"OPTIMIZE compacts small files; VACUUM only deletes unreferenced old files."},
 {d:3,s:"3.3",q:"Queries usually filter a large Delta table by CustomerID. What improves file skipping?",o:["OPTIMIZE … ZORDER BY (CustomerID)","Partition by CustomerID","VACUUM RETAIN 0 HOURS","Disable statistics"],a:[0],x:"Z-Order co-locates CustomerID values; partitioning on a high-cardinality column would create too many files."},
 {d:3,s:"3.3",q:"A large fact DataFrame joins a 2 MB product table and the shuffle is slow. What should you do?",o:["Use a broadcast join for the product table","Broadcast the fact table","Collect both to the driver","Repartition to one partition"],a:[0],x:"Broadcasting the small table avoids shuffling the large one."},
 {d:3,s:"3.3",q:"A DataFrame is used by four later actions in the same notebook and is recomputed each time. What helps?",o:["cache() the DataFrame","VACUUM the source","Add a parameter cell","Use a tumbling window"],a:[0],x:"Caching keeps it in memory after the first computation."},
 {d:3,s:"3.3",q:"Analysts mostly query the last 7 days of eventhouse data and want those queries fastest. What should you configure?",o:["A hot cache policy covering 7 days","A 7-day VACUUM","A deployment rule","A larger starter pool"],a:[0],x:"The caching policy keeps recent data in hot cache for fast queries."},
 {d:3,s:"3.3",q:"Which TWO settings increase Copy activity throughput for many tables?",o:["Degree of copy parallelism","ForEach batch count with parallel execution","Sequential ForEach","A Fail activity"],a:[0,1],x:"Parallel copies and parallel ForEach iterations move more data at once."}
],
 scen: [
  {
   "d": 1,
   "s": "1.1",
   "t": "Notebook sessions take minutes to start; the team wants them [[ready in seconds]].",
   "o": [
    "Use the starter pool",
    "Add more partitions",
    "Enable VACUUM",
    "Use a deployment pipeline"
   ],
   "a": 0,
   "x": "Starter pools have pre-warmed nodes."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "Several notebooks should [[share one Spark session]] to avoid start-up time.",
   "o": [
    "High concurrency mode",
    "Custom pool only",
    "Mirroring",
    "Eventstream"
   ],
   "a": 0,
   "x": "High concurrency lets notebooks share a session."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "All notebooks must use [[the same libraries and Spark settings]].",
   "o": [
    "An environment attached to the workspace",
    "A shortcut",
    "A Copy job",
    "A KQL queryset"
   ],
   "a": 0,
   "x": "Environments hold libraries and Spark properties."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Warehouse [[schema changes must be versioned and deployed as code]].",
   "o": [
    "Database projects (DACPAC)",
    "Dataflow Gen2",
    "Shortcuts",
    "Activator"
   ],
   "a": 0,
   "x": "SQL database projects manage schema as code."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "Support staff should see [[email addresses as xxxx@xxxx.com]].",
   "o": [
    "Dynamic data masking",
    "Row-level security",
    "Workspace Viewer role",
    "Sensitivity label"
   ],
   "a": 0,
   "x": "Masking hides values from non-privileged users."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "A user needs to [[read one lakehouse]] but [[nothing else in the workspace]].",
   "o": [
    "Share the item (item permissions)",
    "Workspace Member role",
    "Workspace Admin role",
    "Capacity admin"
   ],
   "a": 0,
   "x": "Item permissions grant access to a single item."
  },
  {
   "d": 1,
   "s": "1.4",
   "t": "Steps must run [[in order]], [[retry on failure]] and run [[every night at 2:00]].",
   "o": [
    "Data pipeline with a schedule",
    "Dataflow Gen2 only",
    "A shortcut",
    "Eventhouse"
   ],
   "a": 0,
   "x": "Pipelines orchestrate, retry and schedule."
  },
  {
   "d": 1,
   "s": "1.4",
   "t": "A load must start [[as soon as a file lands]] in storage.",
   "o": [
    "Storage event trigger on a pipeline",
    "Daily schedule",
    "Manual run",
    "Mirroring"
   ],
   "a": 0,
   "x": "Event triggers react to file arrival."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Only rows [[changed since the last run]] should load, using a [[LastModified column]].",
   "o": [
    "Incremental load with a watermark",
    "Full load",
    "SCD Type 1",
    "VACUUM"
   ],
   "a": 0,
   "x": "A high-water mark tracks what was loaded."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Reports need [[every historical value]] of a customer's segment, with [[start and end dates]].",
   "o": [
    "SCD Type 2",
    "SCD Type 1",
    "Full load",
    "Shortcut"
   ],
   "a": 0,
   "x": "Type 2 keeps history rows."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "[[Raw data lands as-is]], is [[cleaned next]], then [[shaped for reports]]. Which design is this?",
   "o": [
    "Medallion architecture (bronze, silver, gold)",
    "Star schema only",
    "Lambda architecture",
    "Mirroring"
   ],
   "a": 0,
   "x": "Bronze raw, silver cleaned, gold business-ready."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Data in [[Amazon S3]] must be used in Fabric [[without copying]].",
   "o": [
    "Shortcut",
    "Copy activity",
    "Dataflow Gen2",
    "Mirroring"
   ],
   "a": 0,
   "x": "Shortcuts reference external storage in place."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "An [[Azure Cosmos DB]] database must be [[available in OneLake in near real time]].",
   "o": [
    "Mirroring",
    "Shortcut",
    "Daily Copy activity",
    "Notebook export"
   ],
   "a": 0,
   "x": "Mirroring replicates supported databases continuously."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "[[Terabytes]] must be copied [[on a schedule]] with [[high throughput]].",
   "o": [
    "Copy activity or Copy job",
    "Dataflow Gen2",
    "Activator",
    "KQL queryset"
   ],
   "a": 0,
   "x": "Copy is built for scale."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Files need [[complex parsing with custom Python]] before loading.",
   "o": [
    "Notebook",
    "Dataflow Gen2",
    "Shortcut",
    "Eventstream"
   ],
   "a": 0,
   "x": "Notebooks run code for complex logic."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "IoT events must be [[ingested, filtered and routed without code]].",
   "o": [
    "Eventstream",
    "Notebook",
    "Copy job",
    "Deployment pipeline"
   ],
   "a": 0,
   "x": "Eventstream is the no-code streaming tool."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "Analysts want [[KQL queries]] over [[the last hour of telemetry]].",
   "o": [
    "Eventhouse (KQL database)",
    "Warehouse",
    "Dataflow Gen2",
    "Shortcut"
   ],
   "a": 0,
   "x": "Eventhouses are built for KQL on events."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "Operations wants an [[alert in Teams when a value crosses a threshold]].",
   "o": [
    "Activator",
    "VACUUM",
    "Mirroring",
    "Git integration"
   ],
   "a": 0,
   "x": "Activator triggers actions on conditions."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "Report a [[5-minute average every minute]].",
   "o": [
    "Hopping window",
    "Tumbling window",
    "Session window",
    "Snapshot window"
   ],
   "a": 0,
   "x": "Hopping windows overlap: fixed size, smaller hop."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "Count events in [[fixed, non-overlapping 10-minute blocks]].",
   "o": [
    "Tumbling window",
    "Hopping window",
    "Sliding window",
    "Session window"
   ],
   "a": 0,
   "x": "Tumbling windows are fixed and back to back."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "You need to know whether [[last night's pipeline runs succeeded]].",
   "o": [
    "Monitor hub",
    "Capacity Metrics app",
    "Git history",
    "Sensitivity labels"
   ],
   "a": 0,
   "x": "The Monitor hub shows run history."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Jobs slow down; you suspect the [[capacity is throttled]].",
   "o": [
    "Capacity Metrics app",
    "Monitor hub only",
    "Deployment pipeline",
    "Dataflow Gen2"
   ],
   "a": 0,
   "x": "Capacity Metrics shows CU usage and throttling."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "A pipeline fails sometimes due to [[transient network errors]].",
   "o": [
    "Set a retry policy on the activity",
    "Delete the pipeline",
    "Turn off V-Order",
    "Use a shortcut"
   ],
   "a": 0,
   "x": "Retries handle transient failures."
  },
  {
   "d": 3,
   "s": "3.3",
   "t": "A Delta table has [[thousands of tiny files]] and reads are slow.",
   "o": [
    "Run OPTIMIZE",
    "Run VACUUM only",
    "Add more columns",
    "Disable V-Order"
   ],
   "a": 0,
   "x": "OPTIMIZE compacts small files."
  },
  {
   "d": 3,
   "s": "3.3",
   "t": "Old Delta files [[waste storage]] after many updates.",
   "o": [
    "Run VACUUM",
    "Run OPTIMIZE",
    "Add a shortcut",
    "Enable mirroring"
   ],
   "a": 0,
   "x": "VACUUM removes unreferenced files past retention."
  }
 ]
};
