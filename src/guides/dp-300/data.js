module.exports = {
cards: [
 {d:1,s:"1.1",t:"Azure SQL Database",a:"Fully managed PaaS database; no OS or instance to manage. Single databases or elastic pools."},
 {d:1,s:"1.1",t:"Azure SQL Managed Instance",a:"Managed SQL Server instance with near-full compatibility: SQL Agent, cross-database queries, CLR, Service Broker, Database Mail."},
 {d:1,s:"1.1",t:"SQL Server on Azure VMs",a:"IaaS: full control of OS and SQL Server; you patch and manage it. Choose it for OS access or unsupported PaaS features."},
 {d:1,s:"1.1",t:"DTU purchasing model",a:"Bundled compute, memory and I/O in Basic, Standard and Premium tiers; simple but less flexible."},
 {d:1,s:"1.1",t:"vCore purchasing model",a:"Choose vCores, memory and storage separately; supports Azure Hybrid Benefit and reserved capacity."},
 {d:1,s:"1.1",t:"General Purpose tier",a:"Compute separated from remote premium storage; balanced price and performance for most workloads."},
 {d:1,s:"1.1",t:"Business Critical tier",a:"Local SSD and a four-replica group for fast failover; one free readable secondary; In-Memory OLTP."},
 {d:1,s:"1.1",t:"Hyperscale tier",a:"SQL Database tier with page servers and a log service: up to 128 TB, fast scaling, snapshot backups and fast restores."},
 {d:1,s:"1.1",t:"Serverless compute",a:"Auto-scales between min and max vCores and bills per second; General Purpose serverless can auto-pause."},
 {d:1,s:"1.1",t:"Auto-pause delay",a:"Idle time after which a General Purpose serverless database pauses; only storage is billed while paused."},
 {d:1,s:"1.1",t:"SQL IaaS Agent extension",a:"VM extension that enables portal management, automated backup, Key Vault integration, storage configuration and licence changes."},
 {d:1,s:"1.1",t:"Azure Hybrid Benefit",a:"Reuse SQL Server licences with Software Assurance to cut vCore and VM costs."},
 {d:1,s:"1.1",t:"Logical server",a:"The Azure resource that hosts SQL databases and pools; holds firewall rules, admin and auditing settings."},
 {d:1,s:"1.1",t:"VM disk caching for SQL",a:"Data disks: read-only caching. Log disk: no caching. tempdb: local ephemeral SSD (D: drive)."},
 {d:1,s:"1.1",t:"SQL Server enabled by Azure Arc",a:"Manage on-premises or other-cloud SQL Servers from Azure: inventory, Defender, pay-as-you-go licensing."},
 {d:1,s:"1.2",t:"Elastic pool",a:"Databases sharing a set of eDTUs or vCores; suits many databases with varied, unpredictable usage."},
 {d:1,s:"1.2",t:"Read scale-out",a:"Routes ApplicationIntent=ReadOnly connections to a replica in Premium, Business Critical and Hyperscale."},
 {d:1,s:"1.2",t:"Hyperscale named replica",a:"An extra readable replica with its own name, size and security, for scaling out reads."},
 {d:1,s:"1.2",t:"Table partitioning",a:"Splits a table across partitions by a key using a partition function and scheme; helps maintenance and switching data."},
 {d:1,s:"1.2",t:"Sharding",a:"Spreading data across many databases by a key; elastic database tools route queries with a shard map."},
 {d:1,s:"1.2",t:"Page compression",a:"Compresses rows plus repeated values on each page; saves storage and I/O at some CPU cost."},
 {d:1,s:"1.2",t:"Columnstore index",a:"Column-oriented, highly compressed storage that speeds up analytic scans and aggregations."},
 {d:1,s:"1.2",t:"Instance pools",a:"Managed Instance option to host several smaller instances on pre-provisioned compute."},
 {d:1,s:"1.3",t:"Online migration",a:"Source stays live while data syncs; brief cutover. Minimal downtime."},
 {d:1,s:"1.3",t:"Offline migration",a:"Source is unavailable during the copy; simpler but longer downtime."},
 {d:1,s:"1.3",t:"Azure Database Migration Service",a:"Managed service for online and offline migrations to Managed Instance and SQL VMs, and offline to SQL Database."},
 {d:1,s:"1.3",t:"Azure Migrate (SQL)",a:"Discovers SQL Server estates and recommends Azure SQL targets and sizes."},
 {d:1,s:"1.3",t:"Managed Instance link",a:"Distributed availability group replicating SQL Server to Managed Instance in near real time, for migration or DR."},
 {d:1,s:"1.3",t:"Log Replay Service",a:"Migrates to Managed Instance by continuously restoring backups from Blob Storage until cutover."},
 {d:1,s:"1.3",t:"BACPAC",a:"File with schema and data exported by SqlPackage; imports into SQL Database or Managed Instance."},
 {d:1,s:"1.3",t:"Compatibility level",a:"Database setting that controls optimizer behavior; raise it after migration once tested."},
 {d:2,s:"2.1",t:"Microsoft Entra-only authentication",a:"Server setting that disables SQL authentication so only Entra identities can sign in."},
 {d:2,s:"2.1",t:"Microsoft Entra admin",a:"The Entra user or group set as administrator on a logical server or managed instance."},
 {d:2,s:"2.1",t:"Contained database user",a:"User defined in the database without a login in master; e.g. CREATE USER [x] FROM EXTERNAL PROVIDER."},
 {d:2,s:"2.1",t:"db_datareader",a:"Fixed database role that can read all tables and views."},
 {d:2,s:"2.1",t:"db_ddladmin",a:"Fixed database role that can create, alter and drop objects."},
 {d:2,s:"2.1",t:"DENY vs REVOKE",a:"DENY blocks a permission and overrides grants; REVOKE removes an existing GRANT or DENY."},
 {d:2,s:"2.1",t:"Least privilege",a:"Grant only the permissions a principal needs, ideally through roles and schemas."},
 {d:2,s:"2.1",t:"Azure RBAC vs SQL permissions",a:"RBAC manages the Azure resource (create, scale, configure); SQL permissions control data access."},
 {d:2,s:"2.2",t:"Transparent data encryption (TDE)",a:"Encrypts data files, log and backups at rest; on by default in Azure SQL; service- or customer-managed key."},
 {d:2,s:"2.2",t:"Customer-managed TDE key",a:"TDE protector stored in Azure Key Vault (BYOK); needs soft delete and purge protection."},
 {d:2,s:"2.2",t:"Always Encrypted",a:"Client-side column encryption; the database engine and admins never see plaintext."},
 {d:2,s:"2.2",t:"Deterministic encryption",a:"Same plaintext gives the same ciphertext; supports equality filters, joins and grouping."},
 {d:2,s:"2.2",t:"Randomized encryption",a:"Different ciphertext each time; more secure, but no searching without secure enclaves."},
 {d:2,s:"2.2",t:"Column master key / column encryption key",a:"The CMK (in Key Vault or a certificate store) protects the CEK, which encrypts column data."},
 {d:2,s:"2.2",t:"Secure enclaves",a:"Trusted memory region allowing rich computations (ranges, LIKE) on Always Encrypted columns."},
 {d:2,s:"2.2",t:"Server-level firewall rule",a:"IP range allowed to reach all databases on a logical server."},
 {d:2,s:"2.2",t:"Database-level firewall rule",a:"IP range for one database, set with sp_set_database_firewall_rule; checked first and moves with the database."},
 {d:2,s:"2.2",t:"Private endpoint",a:"Private IP for the server in your virtual network via Private Link; pair with disabling public access."},
 {d:2,s:"2.2",t:"Virtual network rule",a:"Allows traffic from a subnet with a Microsoft.Sql service endpoint."},
 {d:2,s:"2.2",t:"Minimum TLS version",a:"Server setting that rejects connections using older TLS; set 1.2 or higher."},
 {d:2,s:"2.3",t:"Data Discovery and Classification",a:"Discovers and labels sensitive columns with information types and sensitivity labels; visible in audit logs."},
 {d:2,s:"2.3",t:"Dynamic data masking",a:"Masks column values in results for users without UNMASK; stored data is unchanged."},
 {d:2,s:"2.3",t:"Masking functions",a:"default(), email(), random(), partial(prefix, padding, suffix) and datetime()."},
 {d:2,s:"2.3",t:"Row-level security",a:"Inline table-valued predicate function plus security policy that filters or blocks rows per user."},
 {d:2,s:"2.3",t:"Block predicate",a:"RLS predicate that prevents writes violating the rule, e.g. AFTER INSERT or BEFORE UPDATE."},
 {d:2,s:"2.3",t:"Auditing destinations",a:"Azure Storage, Log Analytics workspace or Event Hubs."},
 {d:2,s:"2.3",t:"Microsoft Defender for SQL",a:"Vulnerability assessment plus Advanced Threat Protection (SQL injection, unusual access, brute force)."},
 {d:2,s:"2.3",t:"Ledger table",a:"Tamper-evident table with cryptographic digests; updatable (keeps history) or append-only."},
 {d:2,s:"2.3",t:"Database digest",a:"Hash of the ledger state saved to immutable storage or Azure Confidential Ledger to verify integrity."},
 {d:3,s:"3.1",t:"Baseline",a:"Normal performance measurements used to spot abnormal behavior."},
 {d:3,s:"3.1",t:"sys.dm_db_resource_stats",a:"Per-database CPU, I/O and memory every 15 seconds for about one hour."},
 {d:3,s:"3.1",t:"sys.resource_stats",a:"In master: five-minute resource averages for 14 days (SQL Database)."},
 {d:3,s:"3.1",t:"Extended Events",a:"Lightweight tracing system for capturing events such as deadlocks and long queries."},
 {d:3,s:"3.1",t:"Database watcher",a:"Azure service collecting detailed monitoring data from many Azure SQL resources into one store with dashboards."},
 {d:3,s:"3.1",t:"Diagnostic settings",a:"Stream resource logs and metrics to Log Analytics, Storage or Event Hubs."},
 {d:3,s:"3.1",t:"Query Performance Insight",a:"Portal view of top queries by CPU, duration and execution count in SQL Database."},
 {d:3,s:"3.1",t:"Intelligent Insights",a:"Built-in AI detection of performance degradation with root-cause analysis."},
 {d:3,s:"3.2",t:"Query Store",a:"Captures query text, plans and runtime statistics over time; on by default in Azure SQL."},
 {d:3,s:"3.2",t:"Plan forcing",a:"Pin a known-good plan for a query in Query Store (sp_query_store_force_plan)."},
 {d:3,s:"3.2",t:"Query Store hints",a:"Apply query options such as RECOMPILE or MAXDOP to a query by ID, without changing code."},
 {d:3,s:"3.2",t:"Parameter sniffing",a:"A plan compiled for one parameter value is reused for others, causing poor performance for some values."},
 {d:3,s:"3.2",t:"PAGEIOLATCH waits",a:"Waiting to read data pages from disk: I/O pressure or scans from missing indexes."},
 {d:3,s:"3.2",t:"LCK_M waits",a:"Sessions waiting on locks held by others: blocking."},
 {d:3,s:"3.2",t:"SOS_SCHEDULER_YIELD",a:"Wait indicating CPU pressure."},
 {d:3,s:"3.2",t:"RESOURCE_SEMAPHORE",a:"Queries waiting for memory grants."},
 {d:3,s:"3.2",t:"Key lookup",a:"Extra lookup into the clustered index for columns not in a nonclustered index; fix with INCLUDE columns."},
 {d:3,s:"3.2",t:"Estimated vs actual plan",a:"Estimated shows the optimizer's guess; actual adds real row counts and warnings after execution."},
 {d:3,s:"3.2",t:"Intelligent query processing",a:"Optimizer features such as adaptive joins, memory grant feedback and parameter-sensitive plans, enabled by compatibility level."},
 {d:3,s:"3.3",t:"Index reorganize",a:"Light, online defragmentation of the leaf level; doesn't update statistics."},
 {d:3,s:"3.3",t:"Index rebuild",a:"Recreates the index; can be ONLINE and RESUMABLE; updates the index's statistics."},
 {d:3,s:"3.3",t:"sys.dm_db_index_physical_stats",a:"DMV that reports index fragmentation and page counts."},
 {d:3,s:"3.3",t:"Automatic tuning",a:"FORCE_LAST_GOOD_PLAN (default on) and, in SQL Database, CREATE_INDEX and DROP_INDEX."},
 {d:3,s:"3.3",t:"Database scoped configuration",a:"Per-database settings such as MAXDOP, LEGACY_CARDINALITY_ESTIMATION and PARAMETER_SNIFFING."},
 {d:3,s:"3.3",t:"Resource Governor",a:"Limits CPU, memory and I/O per workload group in SQL Server and Managed Instance."},
 {d:3,s:"3.3",t:"Accelerated database recovery",a:"Speeds up recovery and rollback with a persistent version store; always on in Azure SQL Database."},
 {d:3,s:"3.3",t:"OPTIMIZE_FOR_AD_HOC_WORKLOADS",a:"Caches a small stub for single-use queries to save plan cache memory."},
 {d:4,s:"4.1",t:"SQL Server Agent",a:"Job scheduler in SQL Server and Managed Instance (not SQL Database); data stored in msdb."},
 {d:4,s:"4.1",t:"Job step",a:"A unit of work in an Agent job, such as T-SQL or SSIS, with retry and on-success/failure actions."},
 {d:4,s:"4.1",t:"Operator",a:"A person or group that receives Agent notifications, usually by Database Mail."},
 {d:4,s:"4.1",t:"Agent alert",a:"Fires on an error number, severity or performance condition and notifies operators or runs a job."},
 {d:4,s:"4.1",t:"Proxy",a:"Lets a job step run under a credential's security context instead of the Agent service account."},
 {d:4,s:"4.1",t:"Database Mail",a:"Sends email from the database engine; needed for operator notifications."},
 {d:4,s:"4.2",t:"ARM template",a:"JSON infrastructure-as-code file that declares Azure resources for repeatable deployment."},
 {d:4,s:"4.2",t:"Bicep",a:"Concise language that compiles to ARM templates."},
 {d:4,s:"4.2",t:"What-if",a:"Preview of the changes a template deployment would make."},
 {d:4,s:"4.2",t:"DACPAC",a:"Compiled database schema package deployed with SqlPackage Publish."},
 {d:4,s:"4.2",t:"SqlPackage",a:"Command-line tool to publish DACPACs and export or import BACPACs."},
 {d:4,s:"4.3",t:"Elastic jobs",a:"Run T-SQL on a schedule across many Azure SQL databases using an elastic job agent."},
 {d:4,s:"4.3",t:"Job database",a:"Azure SQL database that stores elastic job definitions, history and state."},
 {d:4,s:"4.3",t:"Target group",a:"Set of servers, pools or databases an elastic job runs against; evaluated at run time."},
 {d:4,s:"4.3",t:"Azure Automation runbook",a:"Scheduled PowerShell or Python script, e.g. to scale databases on a timetable."},
 {d:4,s:"4.3",t:"Action group",a:"Azure Monitor list of notifications and actions (email, SMS, runbook, webhook) triggered by alerts."},
 {d:4,s:"4.3",t:"Maintenance window",a:"Setting that chooses when Azure applies planned maintenance to your database."},
 {d:5,s:"5.1",t:"RPO",a:"Recovery point objective: the maximum acceptable data loss, measured in time."},
 {d:5,s:"5.1",t:"RTO",a:"Recovery time objective: the maximum acceptable downtime."},
 {d:5,s:"5.1",t:"Zone redundancy",a:"Spreads replicas across availability zones to survive a datacenter failure."},
 {d:5,s:"5.1",t:"Active geo-replication",a:"Up to four readable secondaries of a SQL Database in any region; per database, separate endpoints."},
 {d:5,s:"5.1",t:"Failover group",a:"Databases that fail over together to another region, with stable read-write and read-only listener endpoints."},
 {d:5,s:"5.1",t:"Geo-restore",a:"Restore from geo-redundant backups to any region; lowest cost, highest RPO and RTO."},
 {d:5,s:"5.1",t:"Always On availability group",a:"Database-level HA/DR with primary and secondary replicas, readable secondaries and a listener."},
 {d:5,s:"5.1",t:"Failover cluster instance",a:"Instance-level HA on shared storage; one node active at a time."},
 {d:5,s:"5.1",t:"Log shipping",a:"Backs up logs on the primary and restores them on a standby on a schedule; manual failover."},
 {d:5,s:"5.2",t:"Automated backups",a:"Full weekly, differential every 12 or 24 hours, log about every 10 minutes."},
 {d:5,s:"5.2",t:"Point-in-time restore",a:"Restore to any moment within retention (1–35 days) as a new database."},
 {d:5,s:"5.2",t:"Long-term retention",a:"Keeps weekly, monthly or yearly full backups for up to 10 years."},
 {d:5,s:"5.2",t:"Backup storage redundancy",a:"LRS, ZRS, GRS or GZRS for backups; geo-redundant needed for geo-restore."},
 {d:5,s:"5.2",t:"COPY_ONLY backup",a:"Ad hoc backup that doesn't affect the backup chain; the only user backup on Managed Instance."},
 {d:5,s:"5.2",t:"Backup to URL",a:"SQL Server backs up directly to Azure Blob Storage using a credential."},
 {d:5,s:"5.2",t:"Tail-log backup",a:"Backup of the log not yet backed up, taken before a restore to avoid losing work."},
 {d:5,s:"5.2",t:"Full recovery model",a:"Keeps the log until backed up; enables point-in-time restore, AGs and log shipping."},
 {d:5,s:"5.3",t:"Planned failover",a:"Synchronizes before switching roles; no data loss."},
 {d:5,s:"5.3",t:"Forced failover",a:"Switches immediately when the primary is down; recent transactions may be lost."},
 {d:5,s:"5.3",t:"Cloud witness",a:"Azure Storage account used as the quorum witness for a Windows Server failover cluster."},
 {d:5,s:"5.3",t:"Distributed network name (DNN)",a:"Listener option for AGs and FCIs on Azure VMs that avoids an Azure Load Balancer."},
 {d:5,s:"5.3",t:"Synchronous vs asynchronous commit",a:"Synchronous: no data loss, automatic failover, nearby replicas. Asynchronous: distant DR, possible data loss."},
 {d:5,s:"5.3",t:"sys.dm_geo_replication_link_status",a:"DMV showing geo-replication role, state and replication lag in SQL Database."}
],
qs: [
 {d:1,s:"1.1",q:"An app needs SQL Server Agent jobs, cross-database queries and Database Mail, with no OS management. Which option?",o:["Azure SQL Database single database","Azure SQL Managed Instance","SQL Server on an Azure VM","Azure SQL Database elastic pool"],a:[1],x:"Managed Instance supports instance-level features without OS management."},
 {d:1,s:"1.1",q:"A vendor app requires SQL Server Reporting Services on the same server and access to the OS. Which option?",o:["Azure SQL Managed Instance","Azure SQL Database","SQL Server on an Azure VM","Azure SQL Database Hyperscale"],a:[2],x:"Only a VM gives OS access and runs SSRS alongside SQL Server."},
 {d:1,s:"1.1",q:"A dev database is used a few hours a day at unpredictable times. You want to minimize compute cost. Which configuration?",o:["Business Critical provisioned","General Purpose serverless with auto-pause","Hyperscale provisioned","Premium DTU"],a:[1],x:"Serverless auto-pause bills only storage while idle."},
 {d:1,s:"1.1",q:"Which tier provides the lowest I/O latency, built-in readable secondary and In-Memory OLTP?",o:["General Purpose","Basic","Business Critical","Standard"],a:[2],x:"Business Critical uses local SSD and a replica set with a free read replica."},
 {d:1,s:"1.1",q:"A database will grow to 60 TB and must restore quickly regardless of size. Which tier?",o:["Hyperscale","General Purpose","Business Critical","Premium DTU"],a:[0],x:"Hyperscale scales to 128 TB with snapshot-based fast restores."},
 {d:1,s:"1.1",q:"On a SQL Server VM, how should the transaction log disk's host caching be set?",o:["Read-only","Read/write","None","It doesn't matter"],a:[2],x:"Log writes are sequential; use no caching. Data disks use read-only caching."},
 {d:1,s:"1.1",q:"Where should tempdb go on a SQL Server Azure VM for best performance?",o:["The OS disk","The local ephemeral SSD (D: drive)","A Standard HDD","An Azure Files share"],a:[1],x:"tempdb is recreated at startup, so the fast local SSD is ideal."},
 {d:1,s:"1.1",q:"Which TWO benefits come from registering a SQL Server VM with the SQL IaaS Agent extension?",o:["Automated backup","Portal management of SQL Server settings","Automatic conversion to SQL Database","Elastic pool support"],a:[0,1],x:"The extension enables portal management, automated backup, Key Vault integration and more."},
 {d:1,s:"1.2",q:"A SaaS provider has 300 tenant databases with varied, unpredictable usage peaks. What reduces cost most?",o:["Elastic pool","One Business Critical database per tenant","Hyperscale named replicas","A SQL Server VM per tenant"],a:[0],x:"Elastic pools share resources across databases with different peaks."},
 {d:1,s:"1.2",q:"Reporting queries slow down a Business Critical OLTP database. What's the cheapest fix?",o:["Use read scale-out with ApplicationIntent=ReadOnly","Add geo-replication to another region","Move to General Purpose","Disable Query Store"],a:[0],x:"Business Critical includes a free readable replica for read scale-out."},
 {d:1,s:"1.2",q:"You must quickly remove a year of old data from a very large table with minimal logging. What design helps?",o:["Table partitioning with partition switching","Row-level security","Dynamic data masking","A larger log file"],a:[0],x:"Partition switching moves whole partitions as a metadata operation."},
 {d:1,s:"1.2",q:"Which procedure estimates the space saved by page compression?",o:["sp_estimate_data_compression_savings","sp_spaceused","sp_updatestats","sp_helpindex"],a:[0],x:"It estimates savings for row, page and columnstore compression."},
 {d:1,s:"1.2",q:"Which TWO tiers support read scale-out replicas?",o:["Business Critical","General Purpose","Hyperscale","Basic"],a:[0,2],x:"Premium, Business Critical and Hyperscale provide readable replicas."},
 {d:1,s:"1.3",q:"You must migrate a 2 TB SQL Server database to Managed Instance with minimal downtime. Which option fits?",o:["BACPAC export and import","Managed Instance link","Script schema and copy with bcp","Detach and attach"],a:[1],x:"Managed Instance link replicates continuously; cut over when ready."},
 {d:1,s:"1.3",q:"Which tool should you use first to discover SQL Servers on-premises and get Azure SQL target and size recommendations?",o:["Azure Migrate","SqlPackage","SQL Server Agent","Azure Site Recovery"],a:[0],x:"Azure Migrate discovers SQL estates and recommends targets and sizes."},
 {d:1,s:"1.3",q:"Which target can't restore a native SQL Server .bak file?",o:["Azure SQL Managed Instance","SQL Server on Azure VM","Azure SQL Database","SQL Server 2022 on-premises"],a:[2],x:"SQL Database uses BACPAC, DMS or replication instead of native restore."},
 {d:1,s:"1.3",q:"Log Replay Service is used for migrations to which target?",o:["Azure SQL Managed Instance","Azure SQL Database","Azure Cosmos DB","Azure Database for PostgreSQL"],a:[0],x:"LRS restores backups from Blob Storage into Managed Instance."},
 {d:1,s:"1.3",q:"After migrating, a few queries regress when you raise the compatibility level. What helps you find and fix them quickly?",o:["Query Store","Dynamic data masking","Ledger","Elastic jobs"],a:[0],x:"Query Store compares plans before and after and lets you force a good plan."},
 {d:2,s:"2.1",q:"You must ensure only Microsoft Entra identities can sign in to a logical server. What should you configure?",o:["A server-level firewall rule","Microsoft Entra-only authentication","Dynamic data masking","TDE with a customer-managed key"],a:[1],x:"Entra-only authentication disables SQL authentication."},
 {d:2,s:"2.1",q:"An App Service uses a managed identity. How do you give it access to one Azure SQL database?",o:["CREATE USER [app] FROM EXTERNAL PROVIDER and add it to a role","Give it Contributor on the server","Add its IP to the firewall only","Create a SQL login with a password in app settings"],a:[0],x:"Create a contained user for the identity and grant permissions."},
 {d:2,s:"2.1",q:"A user is in a role granted SELECT on a schema, and also has DENY SELECT on one table in that schema. What happens?",o:["They can read the table","They can't read that table","They get an error on every table","DENY only applies to admins"],a:[1],x:"DENY overrides GRANT."},
 {d:2,s:"2.1",q:"An engineer has the SQL Server Contributor role on the server. What can they do?",o:["Manage the server and databases as Azure resources","Read all customer data","Bypass row-level security","Decrypt Always Encrypted columns"],a:[0],x:"Azure RBAC manages resources; data access needs SQL permissions."},
 {d:2,s:"2.1",q:"Which fixed database role lets a deployment account create and alter tables but not read data by default?",o:["db_ddladmin","db_datareader","db_owner","db_datawriter"],a:[0],x:"db_ddladmin covers DDL statements."},
 {d:2,s:"2.1",q:"Which TWO practices follow least privilege for database access?",o:["Grant permissions to roles and add users to roles","Grant permissions at schema level when possible","Make every app account db_owner","Share one admin login across teams"],a:[0,1],x:"Roles and schema-level grants keep permissions minimal and manageable."},
 {d:2,s:"2.2",q:"DBAs must not be able to read salary values, but the app must. What should you use?",o:["Transparent data encryption","Always Encrypted","Dynamic data masking","Database-level firewall rules"],a:[1],x:"Always Encrypted keeps keys in the client; the server never sees plaintext."},
 {d:2,s:"2.2",q:"You need to look up rows by an Always Encrypted national ID column with equality. Which encryption type?",o:["Deterministic","Randomized","TDE","Backup encryption"],a:[0],x:"Deterministic encryption allows equality comparisons."},
 {d:2,s:"2.2",q:"Compliance requires you to control and rotate the key protecting data at rest in Azure SQL. What should you do?",o:["Use TDE with a customer-managed key in Azure Key Vault","Turn off TDE","Use dynamic data masking","Use a database-level firewall rule"],a:[0],x:"Customer-managed TDE keys (BYOK) live in Key Vault."},
 {d:2,s:"2.2",q:"A firewall rule must apply to only one database and move with it during geo-replication. How do you create it?",o:["sp_set_database_firewall_rule in that database","The server Networking page in the portal","An NSG on the subnet","sp_set_firewall_rule in master"],a:[0],x:"Database-level rules are created with T-SQL in the database."},
 {d:2,s:"2.2",q:"Traffic from your virtual network must reach Azure SQL over a private IP, and public access must be blocked. What should you configure?",o:["A private endpoint and disable public network access","Allow Azure services to access the server","A server-level IP rule for 0.0.0.0","Read scale-out"],a:[0],x:"Private Link gives a private IP; disabling public access blocks the internet path."},
 {d:2,s:"2.2",q:"Which TWO statements about TDE are true?",o:["It encrypts backups as well as data and log files","It's on by default for new Azure SQL databases","It hides data from DBAs who query tables","It requires app code changes"],a:[0,1],x:"TDE is transparent at rest; admins still see plaintext through queries."},
 {d:2,s:"2.3",q:"Support staff should see only the last four digits of card numbers, without changing stored data. What should you use?",o:["Dynamic data masking with partial()","Always Encrypted randomized","Row-level security","TDE"],a:[0],x:"partial() masks all but chosen characters in results."},
 {d:2,s:"2.3",q:"Each sales rep must see only their own customers in a shared table. What should you implement?",o:["Row-level security with a filter predicate","Dynamic data masking","A database-level firewall rule","Column-level encryption"],a:[0],x:"RLS filter predicates restrict rows per user."},
 {d:2,s:"2.3",q:"You need alerts on potential SQL injection attempts against Azure SQL. What should you enable?",o:["Microsoft Defender for SQL","Query Store","Elastic jobs","Read scale-out"],a:[0],x:"Defender's threat protection detects SQL injection and anomalous access."},
 {d:2,s:"2.3",q:"Audit logs must be queried with KQL alongside other Azure logs. Which audit destination?",o:["Log Analytics workspace","Azure Storage only","Event Hubs only","A local file"],a:[0],x:"Log Analytics supports KQL queries and workbooks."},
 {d:2,s:"2.3",q:"Auditors need cryptographic proof that financial records weren't altered. What should you use?",o:["Ledger tables","Dynamic data masking","Read scale-out","Database scoped configuration"],a:[0],x:"Ledger provides tamper-evidence with digests."},
 {d:2,s:"2.3",q:"Which TWO features help identify and label sensitive columns and find security misconfigurations?",o:["Data Discovery and Classification","Defender for SQL vulnerability assessment","Elastic pools","Automatic tuning"],a:[0,1],x:"Classification labels sensitive data; vulnerability assessment finds misconfigurations."},
 {d:2,s:"2.3",q:"A user with ad hoc query access tries to read masked columns. Which statement is true?",o:["Masking isn't encryption; they might infer values with crafted queries","Masked data is encrypted on disk","Masking blocks all queries on the column","Masking also hides data from db_owner"],a:[0],x:"Masking only changes displayed results; it isn't a security boundary on its own."},
 {d:3,s:"3.1",q:"You need CPU and I/O usage for a SQL Database over the last 10 days at five-minute granularity. Which source?",o:["sys.resource_stats in master","sys.dm_db_resource_stats","sys.dm_exec_requests","sys.dm_os_wait_stats"],a:[0],x:"sys.resource_stats keeps 14 days of five-minute data; dm_db_resource_stats covers about an hour."},
 {d:3,s:"3.1",q:"You want to capture deadlock graphs in Azure SQL Database. What should you use?",o:["Extended Events session","SQL Server Profiler","Database Mail","Elastic jobs"],a:[0],x:"Extended Events capture deadlocks with low overhead."},
 {d:3,s:"3.1",q:"The team must be emailed when CPU stays above 85% for 15 minutes. What should you create?",o:["An Azure Monitor metric alert with an action group","A Query Store hint","A database-level firewall rule","An elastic pool"],a:[0],x:"Metric alerts evaluate thresholds and notify via action groups."},
 {d:3,s:"3.1",q:"You need a central, low-latency monitoring store and dashboards for dozens of Azure SQL databases. What fits?",o:["Database watcher","sys.dm_exec_sessions","Ledger","Dynamic data masking"],a:[0],x:"Database watcher collects monitoring data from many resources into one store."},
 {d:3,s:"3.1",q:"Which TWO are useful for establishing a performance baseline?",o:["Azure Monitor metrics collected over time","Query Store runtime statistics","Dynamic data masking","Row-level security"],a:[0,1],x:"Metrics and Query Store history describe normal behavior."},
 {d:3,s:"3.2",q:"After a plan change, a key query became much slower. What's the fastest fix without code changes?",o:["Force the previous plan in Query Store","Rebuild every index","Restart the server","Lower the compatibility level of all databases"],a:[0],x:"Query Store lets you force a known-good plan."},
 {d:3,s:"3.2",q:"Top waits are PAGEIOLATCH_SH. What's the most likely cause?",o:["Reading data pages from disk, often from scans or I/O limits","CPU pressure","Waiting for memory grants","Network latency to the client"],a:[0],x:"PAGEIOLATCH waits are I/O reads of data pages."},
 {d:3,s:"3.2",q:"Which query finds blocking sessions right now?",o:["sys.dm_exec_requests where blocking_session_id <> 0","sys.resource_stats","sys.dm_db_index_physical_stats","sys.dm_db_missing_index_details"],a:[0],x:"dm_exec_requests shows the blocking session for each waiting request."},
 {d:3,s:"3.2",q:"A stored procedure is fast for most customers but very slow for one large customer. What is the likely cause?",o:["Parameter sniffing","TDE overhead","Firewall rules","Backup redundancy"],a:[0],x:"A plan compiled for small inputs is reused for a much larger one."},
 {d:3,s:"3.2",q:"An actual plan shows estimated rows 10 but actual rows 2 million. What should you check first?",o:["Outdated statistics","The firewall","Backup retention","Database Mail"],a:[0],x:"Large estimate errors usually mean stale or missing statistics."},
 {d:3,s:"3.2",q:"You want a query to always use RECOMPILE but can't change the app's code. What should you use?",o:["A Query Store hint","A database-level firewall rule","Dynamic data masking","A new elastic pool"],a:[0],x:"Query Store hints apply options to a query without code changes."},
 {d:3,s:"3.2",q:"Which TWO signs suggest a nonclustered index is missing a column?",o:["Key lookups in the plan","Rows returned from a missing index DMV for that query","WRITELOG waits","Geo-replication lag"],a:[0,1],x:"Key lookups and missing index suggestions both point to adding INCLUDE columns."},
 {d:3,s:"3.3",q:"An index is 45% fragmented and the table must stay available. What should you run?",o:["ALTER INDEX … REBUILD WITH (ONLINE = ON)","DROP INDEX","DBCC SHRINKDATABASE","ALTER INDEX … DISABLE"],a:[0],x:"Online rebuild removes heavy fragmentation while staying available."},
 {d:3,s:"3.3",q:"A rebuild must pause at the end of a maintenance window and continue the next night. Which option?",o:["RESUMABLE = ON","SORT_IN_TEMPDB = OFF","MAXDOP = 1","FILLFACTOR = 100"],a:[0],x:"Resumable index operations can pause and resume."},
 {d:3,s:"3.3",q:"Which automatic tuning option is on by default in Azure SQL Database?",o:["FORCE_LAST_GOOD_PLAN","CREATE_INDEX","DROP_INDEX","None"],a:[0],x:"FORCE_LAST_GOOD_PLAN is on by default; index options are opt-in."},
 {d:3,s:"3.3",q:"One database regresses with the new cardinality estimator, but others are fine. What should you change?",o:["Set LEGACY_CARDINALITY_ESTIMATION = ON in that database's scoped configuration","Lower the compatibility level for the whole server","Disable Query Store","Turn off TDE"],a:[0],x:"Database scoped configuration changes the setting per database."},
 {d:3,s:"3.3",q:"On Managed Instance, ad hoc reporting must not take more than 30% CPU. What should you configure?",o:["Resource Governor","Automatic tuning CREATE_INDEX","Dynamic data masking","Read scale-out"],a:[0],x:"Resource Governor caps resources for a workload group."},
 {d:3,s:"3.3",q:"Which TWO statements about index maintenance are true?",o:["Rebuild updates the index's statistics","Reorganize is always an online operation","Reorganize updates statistics with a full scan","Rebuild can never run online"],a:[0,1],x:"Rebuild refreshes statistics; reorganize is online but doesn't update stats."},
 {d:4,s:"4.1",q:"Where are SQL Server Agent jobs and their history stored?",o:["msdb","master","tempdb","model"],a:[0],x:"Agent metadata and history live in msdb."},
 {d:4,s:"4.1",q:"You need a T-SQL maintenance job on a schedule in Azure SQL Database. What should you use?",o:["SQL Server Agent","Elastic jobs","Log shipping","Database Mail"],a:[1],x:"SQL Database has no Agent; use elastic jobs."},
 {d:4,s:"4.1",q:"An Agent job should email the DBA team when it fails. Which TWO are needed?",o:["Database Mail configured","An operator with the team's email","A private endpoint","Query Store enabled"],a:[0,1],x:"Notifications go to operators through Database Mail."},
 {d:4,s:"4.1",q:"A job step needs file system rights the Agent service account lacks. What should you use?",o:["A proxy based on a credential","db_owner","A firewall rule","Read scale-out"],a:[0],x:"Proxies run steps under a credential's security context."},
 {d:4,s:"4.1",q:"Which job step type is NOT supported by SQL Server Agent on Managed Instance?",o:["CmdExec","Transact-SQL","SSIS","None; all types work"],a:[0],x:"Managed Instance doesn't support CmdExec or PowerShell steps."},
 {d:4,s:"4.2",q:"You need to deploy identical Azure SQL servers and databases to dev, test and prod from source control. What should you use?",o:["Bicep or ARM templates in a pipeline","Manual portal deployment","Database Mail","Dynamic data masking"],a:[0],x:"Infrastructure as code gives repeatable, declarative deployments."},
 {d:4,s:"4.2",q:"How can you preview the changes a Bicep deployment will make?",o:["Run a what-if deployment","Run DBCC CHECKDB","Query sys.resource_stats","Use SET STATISTICS IO ON"],a:[0],x:"What-if shows creates, changes and deletes before deploying."},
 {d:4,s:"4.2",q:"Which tool publishes schema changes from a DACPAC to an Azure SQL database?",o:["SqlPackage","Azure Site Recovery","AzCopy","Azure Migrate"],a:[0],x:"SqlPackage /Action:Publish deploys DACPACs."},
 {d:4,s:"4.2",q:"Which TWO can create an Azure SQL database from a script?",o:["az sql db create","New-AzSqlDatabase","sp_add_job","sys.dm_exec_requests"],a:[0,1],x:"Azure CLI and Azure PowerShell both create databases."},
 {d:4,s:"4.3",q:"Where are elastic job definitions and run history stored?",o:["In the job database","In msdb of each target","In master","In Log Analytics only"],a:[0],x:"The elastic job agent uses an Azure SQL job database."},
 {d:4,s:"4.3",q:"What's the recommended way for elastic jobs to authenticate to target databases?",o:["A user-assigned managed identity","A shared SQL admin password in the job text","Anonymous access","Windows authentication"],a:[0],x:"Microsoft Entra user-assigned managed identity is recommended."},
 {d:4,s:"4.3",q:"A database should scale up at 7 AM and down at 7 PM every weekday. What fits?",o:["An Azure Automation runbook on a schedule","Dynamic data masking","A failover group","Ledger"],a:[0],x:"Runbooks can run PowerShell to change service objectives on a schedule."},
 {d:4,s:"4.3",q:"A new database is added to a server in an elastic job target group. What happens at the next run?",o:["It's included automatically","It's ignored until you re-create the group","The job fails","Only the master database runs"],a:[0],x:"Target groups are evaluated at run time."},
 {d:4,s:"4.3",q:"Which TWO are components of elastic jobs?",o:["Elastic job agent","Target group","SQL Server Agent operator","Failover group listener"],a:[0,1],x:"Elastic jobs use an agent, a job database, target groups and jobs with steps."},
 {d:5,s:"5.1",q:"Several databases must fail over together to another region, and apps must keep the same connection string. What should you use?",o:["A failover group","Active geo-replication per database","Geo-restore","Long-term retention"],a:[0],x:"Failover groups move databases together and provide stable listeners."},
 {d:5,s:"5.1",q:"You need DR for Azure SQL Managed Instance to another region. What should you configure?",o:["A failover group","Active geo-replication","Log shipping","Elastic jobs"],a:[0],x:"Managed Instance uses failover groups; active geo-replication is SQL Database only."},
 {d:5,s:"5.1",q:"What is the lowest-cost DR option for Azure SQL Database, accepting hours of downtime?",o:["Geo-restore from geo-redundant backups","Failover group with a hot secondary","Active geo-replication with four secondaries","Business Critical zone-redundant"],a:[0],x:"Geo-restore uses backups; no secondary compute is paid for."},
 {d:5,s:"5.1",q:"A database must survive a datacenter (zone) failure within one region. What should you enable?",o:["Zone redundancy","Long-term retention","Read scale-out","Dynamic data masking"],a:[0],x:"Zone redundancy spreads replicas across availability zones."},
 {d:5,s:"5.1",q:"On Azure VMs, which option protects the whole SQL Server instance, including logins and Agent jobs, using shared storage?",o:["Failover cluster instance","Availability group","Log shipping","Geo-restore"],a:[0],x:"FCIs protect the instance; AGs protect databases."},
 {d:5,s:"5.1",q:"Which TWO describe RPO and RTO correctly?",o:["RPO is the maximum acceptable data loss","RTO is the maximum acceptable downtime","RPO is the time to restore","RTO is the number of replicas"],a:[0,1],x:"RPO measures data loss; RTO measures downtime."},
 {d:5,s:"5.2",q:"A user deleted rows 30 minutes ago in Azure SQL Database. What do you do?",o:["Point-in-time restore to a new database and copy the rows back","Restore over the existing database","Use geo-restore","Use long-term retention"],a:[0],x:"PITR restores to a new database; copy the missing data back."},
 {d:5,s:"5.2",q:"Regulations require monthly backups kept for 7 years. What should you configure?",o:["Long-term retention","PITR retention of 35 days","Geo-replication","A failover group"],a:[0],x:"LTR keeps weekly, monthly or yearly backups up to 10 years."},
 {d:5,s:"5.2",q:"What is the maximum point-in-time restore retention for Azure SQL Database?",o:["35 days","7 days","90 days","10 years"],a:[0],x:"PITR retention is configurable from 1 to 35 days."},
 {d:5,s:"5.2",q:"Backups must never leave the primary region for data residency. Which backup storage redundancy?",o:["Locally or zone-redundant","Geo-redundant","Geo-zone-redundant","Read-access geo-redundant"],a:[0],x:"LRS and ZRS keep backups in one region; geo-restore then isn't available."},
 {d:5,s:"5.2",q:"How do you take an on-demand backup of a Managed Instance database?",o:["BACKUP DATABASE … TO URL WITH COPY_ONLY","BACKUP DATABASE … TO DISK","Export a BACPAC only","It's not possible"],a:[0],x:"Managed Instance supports COPY_ONLY backups to URL."},
 {d:5,s:"5.2",q:"Which TWO are true about restores in Azure SQL Database?",o:["A restore creates a new database","You can restore a deleted database within retention","You can overwrite the existing database in place","Restores need SQL Server Agent"],a:[0,1],x:"Restores always create a new database, including from deleted databases."},
 {d:5,s:"5.2",q:"Before restoring a damaged SQL Server VM database in full recovery, what should you try to take?",o:["A tail-log backup","A BACPAC","A DACPAC","A COPY_ONLY differential"],a:[0],x:"The tail-log backup captures transactions since the last log backup."},
 {d:5,s:"5.3",q:"You want to test DR for a failover group without data loss. Which operation?",o:["Planned failover","Forced failover","Geo-restore","Drop the primary"],a:[0],x:"Planned failover synchronizes first."},
 {d:5,s:"5.3",q:"The primary region is down and the business accepts possible data loss to restore service. What should you run?",o:["Forced failover","Planned failover","Point-in-time restore","Index rebuild"],a:[0],x:"Forced failover proceeds without synchronization."},
 {d:5,s:"5.3",q:"What's the usual quorum witness for a Windows Server failover cluster on Azure VMs?",o:["Cloud witness (Azure Storage)","File share on the primary VM","Disk witness on the OS disk","No witness"],a:[0],x:"A cloud witness uses an Azure Storage account."},
 {d:5,s:"5.3",q:"An availability group on Azure VMs needs a listener without an Azure Load Balancer. Which TWO options?",o:["Distributed network name (DNN)","Deploy replicas in multiple subnets","Read scale-out","Elastic pool"],a:[0,1],x:"DNN listeners or multi-subnet designs avoid the load balancer."},
 {d:5,s:"5.3",q:"Which commit mode should a replica in a distant DR region use?",o:["Asynchronous commit","Synchronous commit","No commit","Snapshot commit"],a:[0],x:"Asynchronous avoids latency on the primary; some data loss is possible."},
 {d:5,s:"5.3",q:"Which DMV shows geo-replication lag for Azure SQL Database?",o:["sys.dm_geo_replication_link_status","sys.dm_db_resource_stats","sys.dm_exec_requests","sys.resource_stats"],a:[0],x:"It reports replication state and lag."}
],
 scen: [
  {
   "d": 1,
   "s": "1.1",
   "t": "An app needs [[SQL Agent jobs]] and [[cross-database queries]] with [[no OS management]].",
   "o": [
    "Azure SQL Managed Instance",
    "Azure SQL Database",
    "SQL Server on an Azure VM",
    "Elastic pool"
   ],
   "a": 0,
   "x": "Managed Instance supports instance-level features without OS access."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "A dev database is used [[a few hours a day]]; [[compute cost]] must be minimal.",
   "o": [
    "General Purpose serverless with auto-pause",
    "Business Critical provisioned",
    "Hyperscale provisioned",
    "Premium DTU"
   ],
   "a": 0,
   "x": "Auto-pause bills only storage while idle."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "A database will grow to [[80 TB]] and must [[restore quickly]].",
   "o": [
    "Hyperscale",
    "General Purpose",
    "Business Critical",
    "Basic"
   ],
   "a": 0,
   "x": "Hyperscale scales to 128 TB with snapshot backups."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Reporting queries slow a [[Business Critical]] database. What's the [[cheapest fix]]?",
   "o": [
    "Read scale-out with ApplicationIntent=ReadOnly",
    "Add geo-replication",
    "Move to General Purpose",
    "Disable Query Store"
   ],
   "a": 0,
   "x": "Business Critical includes a free readable replica."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "[[300 tenant databases]] have [[unpredictable usage peaks]].",
   "o": [
    "Elastic pool",
    "One Business Critical database each",
    "Hyperscale named replicas",
    "A VM per tenant"
   ],
   "a": 0,
   "x": "Pools share resources across databases with different peaks."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "Migrate a 2 TB SQL Server database to [[Managed Instance]] with [[minimal downtime]].",
   "o": [
    "Managed Instance link",
    "BACPAC export and import",
    "Detach and attach",
    "Script and bcp"
   ],
   "a": 0,
   "x": "The link replicates continuously; cut over when ready."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Only [[Microsoft Entra identities]] may sign in to the server.",
   "o": [
    "Microsoft Entra-only authentication",
    "Server firewall rule",
    "Dynamic data masking",
    "TDE"
   ],
   "a": 0,
   "x": "Entra-only authentication disables SQL logins."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "An App Service [[managed identity]] needs access to one database.",
   "o": [
    "CREATE USER … FROM EXTERNAL PROVIDER and add to a role",
    "Contributor on the server",
    "Add its IP to the firewall only",
    "A SQL login in app settings"
   ],
   "a": 0,
   "x": "Create a contained user for the identity."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "[[DBAs must not see salary values]], but the app must.",
   "o": [
    "Always Encrypted",
    "TDE",
    "Dynamic data masking",
    "Database firewall rule"
   ],
   "a": 0,
   "x": "Always Encrypted keeps keys on the client."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "A firewall rule must apply to [[one database only]] and [[move with it]] in geo-replication.",
   "o": [
    "sp_set_database_firewall_rule",
    "Portal networking page",
    "NSG on the subnet",
    "sp_set_firewall_rule in master"
   ],
   "a": 0,
   "x": "Database-level rules are created in the database with T-SQL."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Traffic must use a [[private IP]] and [[public access must be blocked]].",
   "o": [
    "Private endpoint and disable public network access",
    "Allow Azure services",
    "0.0.0.0 rule",
    "Read scale-out"
   ],
   "a": 0,
   "x": "Private Link plus disabling public access."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "Support should see only the [[last four digits]] of card numbers, [[without changing stored data]].",
   "o": [
    "Dynamic data masking with partial()",
    "Always Encrypted",
    "Row-level security",
    "TDE"
   ],
   "a": 0,
   "x": "Masking changes query results only."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "Auditors need [[cryptographic proof]] that rows [[weren't altered]].",
   "o": [
    "Ledger tables",
    "Dynamic data masking",
    "Read scale-out",
    "Elastic jobs"
   ],
   "a": 0,
   "x": "Ledger provides tamper evidence."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "You need resource usage for the [[last 10 days]] at [[five-minute granularity]].",
   "o": [
    "sys.resource_stats in master",
    "sys.dm_db_resource_stats",
    "sys.dm_exec_requests",
    "sys.dm_os_wait_stats"
   ],
   "a": 0,
   "x": "sys.resource_stats keeps 14 days of 5-minute data."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Capture [[deadlock graphs]] in Azure SQL Database.",
   "o": [
    "Extended Events",
    "SQL Profiler",
    "Database Mail",
    "Elastic jobs"
   ],
   "a": 0,
   "x": "Extended Events capture deadlocks with low overhead."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "A key query [[got slower after a plan change]]. Fix it [[without code changes]].",
   "o": [
    "Force the previous plan in Query Store",
    "Rebuild every index",
    "Restart the server",
    "Lower every database's compatibility level"
   ],
   "a": 0,
   "x": "Query Store can force a known-good plan."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Top waits are [[PAGEIOLATCH_SH]].",
   "o": [
    "Reading data pages from disk",
    "CPU pressure",
    "Memory grants",
    "Network latency"
   ],
   "a": 0,
   "x": "PAGEIOLATCH is I/O on data pages."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "A procedure is fast for most customers but [[very slow for one large customer]].",
   "o": [
    "Parameter sniffing",
    "TDE overhead",
    "Firewall rules",
    "Backup redundancy"
   ],
   "a": 0,
   "x": "A plan compiled for small inputs is reused for a large one."
  },
  {
   "d": 3,
   "s": "3.3",
   "t": "A rebuild must [[pause at the end of the maintenance window]] and [[continue tomorrow]].",
   "o": [
    "RESUMABLE = ON",
    "SORT_IN_TEMPDB = OFF",
    "MAXDOP = 1",
    "FILLFACTOR = 100"
   ],
   "a": 0,
   "x": "Resumable index operations pause and resume."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "You need a scheduled T-SQL job on [[Azure SQL Database]].",
   "o": [
    "Elastic jobs",
    "SQL Server Agent",
    "Log shipping",
    "Database Mail"
   ],
   "a": 0,
   "x": "SQL Database has no Agent; use elastic jobs."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "An Agent job should [[email the DBA team on failure]].",
   "o": [
    "Database Mail plus an operator",
    "A private endpoint",
    "Query Store",
    "Read scale-out"
   ],
   "a": 0,
   "x": "Notifications go to operators via Database Mail."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "Identical servers and databases must be deployed to [[dev, test and prod from source control]].",
   "o": [
    "Bicep or ARM templates in a pipeline",
    "Manual portal clicks",
    "Database Mail",
    "Masking"
   ],
   "a": 0,
   "x": "Infrastructure as code gives repeatable deployments."
  },
  {
   "d": 5,
   "s": "5.1",
   "t": "[[Several databases]] must fail over together, and apps must keep [[the same connection string]].",
   "o": [
    "Failover group",
    "Active geo-replication per database",
    "Geo-restore",
    "Long-term retention"
   ],
   "a": 0,
   "x": "Failover groups provide stable listeners."
  },
  {
   "d": 5,
   "s": "5.1",
   "t": "You need regional DR for [[Azure SQL Managed Instance]].",
   "o": [
    "Failover group",
    "Active geo-replication",
    "Log shipping",
    "Elastic jobs"
   ],
   "a": 0,
   "x": "Active geo-replication is SQL Database only."
  },
  {
   "d": 5,
   "s": "5.2",
   "t": "A user deleted rows [[30 minutes ago]] in Azure SQL Database.",
   "o": [
    "Point-in-time restore to a new database, then copy rows back",
    "Restore over the existing database",
    "Geo-restore",
    "Long-term retention"
   ],
   "a": 0,
   "x": "PITR restores to a new database."
  },
  {
   "d": 5,
   "s": "5.2",
   "t": "Regulations require [[monthly backups kept for seven years]].",
   "o": [
    "Long-term retention",
    "35-day PITR",
    "Geo-replication",
    "Failover group"
   ],
   "a": 0,
   "x": "LTR keeps backups up to 10 years."
  },
  {
   "d": 5,
   "s": "5.3",
   "t": "The primary region is down and the business [[accepts possible data loss]] to restore service.",
   "o": [
    "Forced failover",
    "Planned failover",
    "Point-in-time restore",
    "Index rebuild"
   ],
   "a": 0,
   "x": "Forced failover doesn't wait to synchronize."
  },
  {
   "d": 5,
   "s": "5.3",
   "t": "A Windows cluster for an availability group on Azure VMs needs a [[quorum witness]].",
   "o": [
    "Cloud witness (Azure Storage)",
    "File share on the primary",
    "Disk witness on the OS disk",
    "No witness"
   ],
   "a": 0,
   "x": "A cloud witness uses a storage account."
  }
 ]
};
