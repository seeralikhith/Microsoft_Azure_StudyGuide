module.exports = {
cards: [
 {d:1,s:"1.1",t:"Power Query",a:"Power BI's data connection and transformation engine. Each step you apply is recorded in the M language and replayed on every refresh."},
 {d:1,s:"1.1",t:"Import mode",a:"Data is copied into the model and compressed by the VertiPaq engine. Fastest queries and full features, but it needs refreshing."},
 {d:1,s:"1.1",t:"DirectQuery",a:"Data stays in the source and Power BI sends queries when visuals load. Near real-time and suited to huge data, but slower and with some limits."},
 {d:1,s:"1.1",t:"Dual storage mode",a:"A table that can behave as Import or DirectQuery depending on the query. Used for dimension tables in composite models."},
 {d:1,s:"1.1",t:"Direct Lake",a:"Fabric storage mode that reads Delta tables in OneLake straight into memory: Import-like speed without copying data."},
 {d:1,s:"1.1",t:"Composite model",a:"A model that mixes storage modes, or extends a published semantic model with local tables."},
 {d:1,s:"1.1",t:"Live connection",a:"A report connected to a published semantic model or Analysis Services. No Power Query and no model edits; only report-level measures."},
 {d:1,s:"1.1",t:"Power Query parameter",a:"A named value (such as a server name) used in query steps so you can switch sources without editing them; changeable in the service."},
 {d:1,s:"1.1",t:"Privacy levels",a:"Private, Organizational or Public. They control whether data from one source can be sent to another when queries are combined."},
 {d:1,s:"1.1",t:"On-premises data gateway",a:"Software that securely connects the Power BI service to on-premises sources for scheduled refresh and DirectQuery. Personal mode serves one user and Import only."},
 {d:1,s:"1.2",t:"Column quality",a:"Power Query profiling view showing the percentage of valid, error and empty values in each column."},
 {d:1,s:"1.2",t:"Column distribution",a:"Power Query profiling view showing distinct and unique counts plus a small histogram for each column."},
 {d:1,s:"1.2",t:"Column profile",a:"Detailed statistics and value distribution for one selected column. Profiling uses the top 1,000 rows unless you change it."},
 {d:1,s:"1.2",t:"Distinct vs unique",a:"Distinct counts how many different values exist; unique counts values that appear exactly once. For A, A, B, C: 3 distinct, 2 unique."},
 {d:1,s:"1.2",t:"Query folding",a:"Power Query translating steps into a native source query, so the source does the work. Check it with View Native Query."},
 {d:1,s:"1.2",t:"Fill down",a:"Copies the value above into blank cells below it. Fixes report-style exports where a heading appears only once per group."},
 {d:1,s:"1.2",t:"Trim vs Clean",a:"Trim removes leading and trailing spaces. Clean removes non-printable characters. Neither touches spaces between words."},
 {d:1,s:"1.2",t:"Replace errors",a:"Swaps cell-level errors (often from type conversion) for a value you choose. Keep errors first to see what went wrong."},
 {d:1,s:"1.3",t:"Merge queries",a:"Joins two queries on matching columns, adding columns from the second. Join kinds: left/right/full outer, inner, left/right anti."},
 {d:1,s:"1.3",t:"Append queries",a:"Stacks queries with the same columns on top of each other, adding rows. The Power Query version of a union."},
 {d:1,s:"1.3",t:"Unpivot columns",a:"Turns columns into attribute/value pairs, such as Jan…Dec columns into Month and Amount. Unpivot other columns handles new columns automatically."},
 {d:1,s:"1.3",t:"Pivot column",a:"Turns the values of one column into new columns, aggregating another column. The reverse of unpivot."},
 {d:1,s:"1.3",t:"Reference vs Duplicate",a:"Reference starts a new query from another query's output and picks up its changes. Duplicate copies all the steps and is independent."},
 {d:1,s:"1.3",t:"Enable load",a:"Query setting that controls whether a query becomes a model table. Turn it off for staging or helper queries."},
 {d:1,s:"1.3",t:"Left anti join",a:"Merge kind that returns rows in the first table with no match in the second. Ideal for finding orphan records."},
 {d:1,s:"1.3",t:"Group By",a:"Power Query transformation that aggregates rows, such as total sales per region."},
 {d:1,s:"1.3",t:"Column from examples",a:"Creates a new column by inferring the transformation from sample values you type."},
 {d:1,s:"1.3",t:"Dataflow",a:"Power Query prep that runs in the service and saves reusable tables; Dataflow Gen2 is the Fabric version."},
 {d:2,s:"2.1",t:"Cardinality (relationship)",a:"How rows relate between two tables: one-to-many, one-to-one or many-to-many. One-to-many from dimension to fact is standard."},
 {d:2,s:"2.1",t:"Cross-filter direction",a:"Whether filters flow one way (single) or both ways along a relationship. Single is the default and the safer choice."},
 {d:2,s:"2.1",t:"Inactive relationship",a:"A dashed-line relationship that does nothing until a measure activates it with USERELATIONSHIP."},
 {d:2,s:"2.1",t:"Role-playing dimension",a:"One dimension used for several roles, like a Date table for order date and ship date: one active relationship, the rest inactive."},
 {d:2,s:"2.1",t:"Date table",a:"A table with one row per day and no gaps, marked as a date table. Required for reliable time intelligence."},
 {d:2,s:"2.1",t:"Auto date/time",a:"Option that creates hidden date tables for every date column. Turn it off in larger models and use your own date table."},
 {d:2,s:"2.1",t:"Sort by column",a:"Sorts one column by another, such as Month Name by Month Number, so months don't appear alphabetically."},
 {d:2,s:"2.1",t:"Data category",a:"Column property such as City, Country, Web URL or Image URL that tells visuals how to use the values."},
 {d:2,s:"2.2",t:"Measure vs calculated column",a:"A measure is evaluated at query time in filter context and isn't stored. A calculated column is computed at refresh, row by row, and stored."},
 {d:2,s:"2.2",t:"Filter context",a:"The set of filters applied to a calculation by slicers, visual axes, filters and CALCULATE."},
 {d:2,s:"2.2",t:"Row context",a:"The current row when DAX evaluates a calculated column or an iterator such as SUMX."},
 {d:2,s:"2.2",t:"CALCULATE",a:"Evaluates an expression in a modified filter context. The core of almost every advanced DAX pattern."},
 {d:2,s:"2.2",t:"Iterator functions",a:"SUMX, AVERAGEX, COUNTX, RANKX and friends: evaluate an expression for each row of a table, then aggregate the results."},
 {d:2,s:"2.2",t:"DIVIDE",a:"Safe division that returns BLANK (or an alternate value) when the denominator is zero, instead of an error."},
 {d:2,s:"2.2",t:"Time intelligence",a:"DAX functions such as TOTALYTD, SAMEPERIODLASTYEAR and DATEADD that compare periods. They need a marked date table."},
 {d:2,s:"2.2",t:"USERELATIONSHIP",a:"Activates an inactive relationship for one CALCULATE, such as calculating sales by ship date."},
 {d:2,s:"2.2",t:"REMOVEFILTERS",a:"Removes filters from a table or columns inside CALCULATE. Used for percent-of-total measures. ALL does the same as a filter argument."},
 {d:2,s:"2.2",t:"Semi-additive measure",a:"A value that adds across some dimensions but not time, such as stock on hand. Use the last date's value, not a sum."},
 {d:2,s:"2.2",t:"Variables (VAR)",a:"Store an intermediate result in a measure with VAR … RETURN. Easier to read and avoids repeating calculations."},
 {d:2,s:"2.2",t:"Calculation group",a:"Reusable logic (YTD, prior year, YoY %) applied to any measure through SELECTEDMEASURE(), so you don't write every variant."},
 {d:2,s:"2.2",t:"Quick measure",a:"A dialog that writes DAX for common patterns such as running totals or year-over-year change."},
 {d:2,s:"2.2",t:"SELECTEDVALUE",a:"Returns the single value of a column in the current filter context, or an alternate result if there are several."},
 {d:2,s:"2.3",t:"Column cardinality",a:"The number of distinct values in a column. High cardinality compresses poorly and is a major driver of model size."},
 {d:2,s:"2.3",t:"Performance Analyzer",a:"Power BI Desktop pane that times each visual's DAX query, visual display and other work, and copies the query."},
 {d:2,s:"2.3",t:"DAX query view",a:"A Desktop view for writing and running DAX queries (EVALUATE) against your model."},
 {d:2,s:"2.3",t:"Incremental refresh",a:"A refresh policy that keeps historical partitions and refreshes only recent data, using RangeStart and RangeEnd parameters."},
 {d:2,s:"2.3",t:"Aggregation table",a:"A small summary table that answers high-level queries quickly while detail stays in a large, often DirectQuery, table."},
 {d:3,s:"3.1",t:"Visual, page and report filters",a:"Filters scoped to one visual, every visual on a page, or every page of the report."},
 {d:3,s:"3.1",t:"Slicer",a:"An on-canvas filter readers click: list, dropdown, numeric or date range, or relative date."},
 {d:3,s:"3.1",t:"Sync slicers",a:"Pane that applies one slicer's selection, and optionally its visibility, across several pages."},
 {d:3,s:"3.1",t:"Conditional formatting",a:"Colors, data bars, icons or links driven by a gradient, rules or a field value. Set per field in a visual."},
 {d:3,s:"3.1",t:"Report theme",a:"A built-in or JSON theme that sets colors, fonts and default visual formatting for the whole report."},
 {d:3,s:"3.1",t:"Paginated report",a:"A pixel-perfect, printable, multi-page report built in Power BI Report Builder (.rdl), with parameters and exports."},
 {d:3,s:"3.1",t:"Top N filter",a:"A filter that keeps the top or bottom N items ranked by a measure."},
 {d:3,s:"3.1",t:"Small multiples",a:"Splits one visual into a grid of identical small charts, one per category value."},
 {d:3,s:"3.2",t:"Bookmark",a:"A saved report state: filters, slicers, sort, drill, visibility and page. Options let you capture data, display or current page."},
 {d:3,s:"3.2",t:"Selection pane",a:"Lists every object on a page to show, hide, rename and layer them. Bookmarks remember its visibility settings."},
 {d:3,s:"3.2",t:"Drillthrough",a:"Right-click a value to open a detail page filtered to it. Configured by adding fields to the target page's drillthrough well."},
 {d:3,s:"3.2",t:"Drill down",a:"Moving to the next level of a hierarchy inside the same visual, such as Year to Quarter to Month."},
 {d:3,s:"3.2",t:"Edit interactions",a:"Controls whether selecting in one visual filters, highlights or has no effect on each other visual on the page."},
 {d:3,s:"3.2",t:"Report page tooltip",a:"A small report page shown when hovering over a data point, giving extra detail in context."},
 {d:3,s:"3.2",t:"Field parameter",a:"Lets readers switch which measure or dimension a visual displays, usually through a slicer."},
 {d:3,s:"3.2",t:"Button actions",a:"Back, Bookmark, Drill through, Page navigation, Q&A, Web URL, and Apply or Clear all slicers."},
 {d:3,s:"3.3",t:"Analytics pane",a:"Adds reference lines (constant, average, median, percentile, min, max), trend lines, error bars and forecasts to supported visuals."},
 {d:3,s:"3.3",t:"Forecast",a:"Analytics pane feature that projects a line chart with a continuous date axis into the future, with a confidence band."},
 {d:3,s:"3.3",t:"Anomaly detection",a:"Finds and explains unexpected values in a line chart with a date axis."},
 {d:3,s:"3.3",t:"Key influencers",a:"AI visual that ranks the factors driving a metric or outcome and shows top segments."},
 {d:3,s:"3.3",t:"Decomposition tree",a:"AI visual that breaks a measure down across dimensions level by level, with optional high/low value AI splits."},
 {d:3,s:"3.3",t:"Q&A visual",a:"Lets readers ask questions in natural language and get a chart as the answer."},
 {d:3,s:"3.3",t:"Smart narrative",a:"Generates a text summary of the key points in a visual or page, updating as filters change."},
 {d:3,s:"3.3",t:"Bins and groups",a:"Bins split a number or date into equal bands; groups combine chosen values into custom categories."},
 {d:4,s:"4.1",t:"Workspace roles",a:"Admin (everything), Member (share, manage app, add lower roles), Contributor (create and publish content), Viewer (view only)."},
 {d:4,s:"4.1",t:"App audience",a:"A group inside a workspace app that sees its own chosen subset of reports and dashboards."},
 {d:4,s:"4.1",t:"Scheduled refresh limits",a:"Up to 8 refreshes a day for models in shared capacity (Pro), up to 48 on Premium or Fabric capacity."},
 {d:4,s:"4.1",t:"Deployment pipeline",a:"Moves content through Development, Test and Production stages and compares what changed."},
 {d:4,s:"4.1",t:"Deployment rules",a:"Per-stage settings in a deployment pipeline that change data sources or parameter values, such as pointing Production at the production database."},
 {d:4,s:"4.1",t:"Lineage view and impact analysis",a:"Show how data flows from sources through semantic models to reports, and which items a change would affect."},
 {d:4,s:"4.1",t:"Publish to web",a:"Creates a public embed code anyone on the internet can open. No security; admins can disable it."},
 {d:4,s:"4.1",t:"Data alert",a:"An email or notification when a dashboard card, KPI or gauge tile crosses a threshold you set."},
 {d:4,s:"4.1",t:"Subscription",a:"Scheduled email with a snapshot and link to a report page or dashboard."},
 {d:4,s:"4.1",t:"Power BI Project (.pbip)",a:"Saves a report and model as folders of text files so they can go into Git source control."},
 {d:4,s:"4.1",t:"Template (.pbit)",a:"A Power BI file containing the report, model and queries but no data, used as a starting point."},
 {d:4,s:"4.2",t:"Row-level security (RLS)",a:"Roles with DAX filters that limit which rows a user sees. Defined in Desktop; members assigned in the service."},
 {d:4,s:"4.2",t:"Dynamic RLS",a:"A single role whose filter compares a column with USERPRINCIPALNAME(), so each user sees only their own rows."},
 {d:4,s:"4.2",t:"USERPRINCIPALNAME()",a:"DAX function returning the signed-in user's sign-in name (usually their email), used in dynamic RLS."},
 {d:4,s:"4.2",t:"Object-level security (OLS)",a:"Hides entire tables or columns from a role. Configured with external tools such as Tabular Editor."},
 {d:4,s:"4.2",t:"Build permission",a:"Semantic model permission to create new reports, composite models and Analyze in Excel workbooks on it."},
 {d:4,s:"4.2",t:"Sensitivity label",a:"A Microsoft Purview classification such as Confidential applied to Power BI items; it follows data into exports."},
 {d:4,s:"4.2",t:"Promoted vs Certified",a:"Promoted: set by people who can edit the item. Certified: set only by reviewers the Power BI admin authorizes."}
],
qs: [
 {d:1,s:"1.1",q:"Your sales table has 3 billion rows in Azure SQL Database, and users must see changes within minutes. You don't want to copy the data into Power BI. Which storage mode should the table use?",o:["Import","DirectQuery","Dual","A live connection to a published semantic model"],a:[1],x:"DirectQuery leaves the data in the source and queries it when visuals load, so results are current and no copy is stored. Import would copy the data and need refreshing."},
 {d:1,s:"1.1",q:"In a composite model, a Product dimension relates to an Import fact table and to a DirectQuery fact table. Which storage mode gives the best performance for Product?",o:["Import","DirectQuery","Dual","Direct Lake"],a:[2],x:"Dual lets the table act as cached data with the Import fact and as DirectQuery with the DirectQuery fact, avoiding slow cross-source joins."},
 {d:1,s:"1.1",q:"You connect Power BI Desktop to a published semantic model using a live connection. What can you do?",o:["Add Power Query steps to clean the data","Create report-level measures and build visuals","Add calculated columns to the remote tables","Change relationships in the remote model"],a:[1],x:"A live connection uses the remote model as it is. You can build visuals and add report-level measures, but not Power Query steps, columns or relationship changes."},
 {d:1,s:"1.1",q:"A semantic model imports data from an on-premises SQL Server. What's required for scheduled refresh in the Power BI service?",o:["An on-premises data gateway","A VNet data gateway","Nothing; the service connects directly","A Premium capacity"],a:[0],x:"The service can't reach on-premises sources directly. A standard on-premises data gateway brokers the connection for refresh."},
 {d:1,s:"1.1",q:"You want to switch a report between development and production SQL servers without editing every query step. What should you use?",o:["Power Query parameters","Bookmarks","Row-level security","A calculated table"],a:[0],x:"A ServerName parameter used in the source step lets you change servers in one place, including from the semantic model settings in the service."},
 {d:1,s:"1.2",q:"Column profiling in Power Query shows 100% valid values, but refresh fails on bad dates near the end of a large file. What's the most likely reason?",o:["Profiling is based on the top 1,000 rows by default","Column quality ignores date columns","The Trim step removed the errors","Query folding hides errors"],a:[0],x:"Profiling looks at the first 1,000 rows unless you switch the status bar setting to profile the entire data set."},
 {d:1,s:"1.2",q:"A column contains the values A, A, B, C. What are its distinct and unique counts?",o:["Distinct 3, unique 2","Distinct 2, unique 3","Distinct 4, unique 3","Distinct 3, unique 3"],a:[0],x:"There are three different values (A, B, C), so 3 distinct. Only B and C appear exactly once, so 2 unique."},
 {d:1,s:"1.2",q:"An Excel export shows a region name only on the first row of each group, with blanks below it. Which transformation fills in the blanks?",o:["Fill down","Replace errors","Transpose","Unpivot columns"],a:[0],x:"Fill down copies the value above into the blank cells below it, restoring the region on every row."},
 {d:1,s:"1.2",q:"Customer names have extra spaces at the start and end. Which Power Query transformation fixes this?",o:["Trim","Clean","Capitalize Each Word","Split column"],a:[0],x:"Trim removes leading and trailing whitespace. Clean removes non-printable characters instead."},
 {d:1,s:"1.2",q:"Which statement about query folding is true?",o:["It translates Power Query steps into a native query that the source runs","It merges all queries into a single table","It only applies to Excel sources","It compresses data inside the model"],a:[0],x:"Folding pushes work to the source as a native query, such as SQL, which makes refresh faster and enables incremental refresh."},
 {d:1,s:"1.3",q:"Sales2025 and Sales2026 have the same columns and you need one table with all the rows. Which operation should you use?",o:["Append queries","Merge queries","Pivot column","Group By"],a:[0],x:"Append stacks tables with the same columns, adding rows. Merge joins tables side by side."},
 {d:1,s:"1.3",q:"You need to add each customer's segment from the Customers query to every row of the Orders query, matching on CustomerID. What should you use?",o:["Merge queries with a left outer join","Append queries","Unpivot columns","Transpose"],a:[0],x:"A left outer merge keeps every order and brings in matching columns from Customers."},
 {d:1,s:"1.3",q:"A budget table has columns Product, Jan, Feb … Dec. You need columns Product, Month and Amount. What should you do?",o:["Select Product and choose Unpivot other columns","Pivot the month columns","Transpose the table","Group by Product"],a:[0],x:"Unpivot other columns turns the month columns into Month/Amount rows and still works if new month columns are added later."},
 {d:1,s:"1.3",q:"Which merge join kind returns only the orders whose CustomerID has no match in the Customers table?",o:["Left anti","Inner","Full outer","Right outer"],a:[0],x:"Left anti keeps rows from the first table that have no match in the second, which is ideal for finding orphans."},
 {d:1,s:"1.3",q:"A staging query feeds three other queries but shouldn't appear as a table in the model. What should you do?",o:["Clear Enable load on the staging query","Delete the staging query","Hide the table in Report view","Set its storage mode to DirectQuery"],a:[0],x:"With load disabled, the query still runs to feed the queries that reference it, but no table is created in the model."},
 {d:1,s:"1.3",q:"What's the difference between referencing and duplicating a query?",o:["A reference starts from the original query's output and picks up its changes; a duplicate copies the steps and is independent","A duplicate updates when the original changes; a reference doesn't","They behave identically","References only work with Excel sources"],a:[0],x:"Reference builds on the original's result, so changes flow through. Duplicate is a separate copy of every step."},
 {d:2,s:"2.1",q:"Sales[OrderDateKey] and Sales[ShipDateKey] both relate to 'Date'[DateKey], and one relationship is drawn as a dashed line. What does that mean?",o:["It's inactive and only used when a measure calls USERELATIONSHIP","It's bidirectional","It's a many-to-many relationship","It's broken and must be deleted"],a:[0],x:"Only one active path is allowed between two tables. The dashed line is inactive until USERELATIONSHIP activates it inside CALCULATE."},
 {d:2,s:"2.1",q:"Month names in a visual sort as April, August, December and so on. What should you do?",o:["Set Sort by column on Month Name to Month Number","Change the data type to Date","Create a hierarchy","Mark the table as a date table"],a:[0],x:"Sort by column orders Month Name by its numeric month, so January comes first."},
 {d:2,s:"2.1",q:"Which TWO are requirements for marking a table as a date table?",o:["A Date column with unique values","No missing dates between the first and last date","Bidirectional relationships to the fact tables","At least one calculated column"],a:[0,1],x:"The marked date column must be of Date type, unique and contiguous. Relationships and calculated columns aren't requirements."},
 {d:2,s:"2.1",q:"Which model design is recommended for most Power BI models?",o:["A star schema with one-to-many, single-direction relationships from dimensions to facts","One flat table with every column","Bidirectional relationships between all tables","Many-to-many relationships between fact tables"],a:[0],x:"Star schemas are simpler, faster and give predictable filter behavior."},
 {d:2,s:"2.1",q:"A map visual places some city names in the wrong country. What should you set on the City column first?",o:["Data category to City","Default summarization to Count","Sort by column","The format to Text"],a:[0],x:"The City data category tells map visuals how to geocode the values. Adding a Country column to location also helps."},
 {d:2,s:"2.2",q:"Which statement about measures and calculated columns is true?",o:["Measures are evaluated at query time in filter context; calculated columns are computed at refresh and stored","Both recalculate when a slicer changes","Calculated columns respond to slicers; measures don't","Measures are stored in the model like columns"],a:[0],x:"Calculated columns are fixed values per row after refresh. Measures recalculate for every filter context."},
 {d:2,s:"2.2",q:"Which measure returns sales for the West region regardless of other region filters?",o:["CALCULATE ( [Total Sales], Geography[Region] = \"West\" )","SUM ( Geography[Region] = \"West\" )","FILTER ( [Total Sales], \"West\" )","RELATED ( [Total Sales], \"West\" )"],a:[0],x:"A filter argument in CALCULATE on Region replaces any existing filter on that column with Region = West."},
 {d:2,s:"2.2",q:"You need revenue as Quantity × UnitPrice summed across rows, without adding a calculated column. Which function is designed for this?",o:["SUMX","SUM","DIVIDE","DISTINCTCOUNT"],a:[0],x:"SUMX iterates the table, computes Quantity × UnitPrice for each row, then sums the results."},
 {d:2,s:"2.2",q:"Which expression returns BLANK instead of an error when sales are zero?",o:["DIVIDE ( [Profit], [Sales] )","[Profit] / [Sales]","SUM ( Sales[Profit] ) / SUM ( Sales[Amount] )","ROUND ( [Profit] / [Sales], 2 )"],a:[0],x:"DIVIDE handles a zero denominator safely and can return an alternate result. The / operator returns an error or infinity."},
 {d:2,s:"2.2",q:"You need sales for the same period in the previous year. Which function fits?",o:["SAMEPERIODLASTYEAR","TOTALYTD","RANKX","ALLEXCEPT"],a:[0],x:"CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date])) shifts the current dates back one year."},
 {d:2,s:"2.2",q:"Each product's share of total sales must ignore any filter on Product. Which pattern is correct?",o:["DIVIDE ( [Total Sales], CALCULATE ( [Total Sales], REMOVEFILTERS ( Product ) ) )","DIVIDE ( [Total Sales], SUM ( Product[ProductKey] ) )","CALCULATE ( [Total Sales], Product )","[Total Sales] / COUNTROWS ( Product )"],a:[0],x:"The denominator removes Product filters to get the all-products total; the numerator keeps the current product."},
 {d:2,s:"2.2",q:"An inventory table stores units on hand for every day. Summing it across a month gives a far-too-high number. What do you need?",o:["A semi-additive measure that takes the last date's value","An additive SUM measure","A calculated column","A COUNTROWS measure"],a:[0],x:"Stock levels add across products but not across time. Use LASTDATE, LASTNONBLANK or CLOSINGBALANCEMONTH to take the period-end value."},
 {d:2,s:"2.2",q:"You want YTD, prior year and YoY % logic to apply to dozens of existing measures without writing each variant. What should you create?",o:["A calculation group","A calculated table","A field parameter","A hierarchy"],a:[0],x:"A calculation group's items use SELECTEDMEASURE() to apply the same time logic to whichever measure is in the visual."},
 {d:2,s:"2.2",q:"Which expression counts how many different customers placed orders?",o:["DISTINCTCOUNT ( Sales[CustomerID] )","COUNT ( Sales[CustomerID] )","COUNTROWS ( Sales )","SUM ( Sales[CustomerID] )"],a:[0],x:"DISTINCTCOUNT counts different values. COUNT counts non-blank values, including repeats; COUNTROWS counts order rows."},
 {d:2,s:"2.3",q:"Which TWO changes reduce the size of an Import model?",o:["Remove columns that no report uses","Split a DateTime column into separate Date and Time columns","Change relationships to bidirectional","Add a calculated column for every ratio"],a:[0,1],x:"Fewer columns and lower cardinality compress better. Bidirectional filters and extra calculated columns don't shrink the model."},
 {d:2,s:"2.3",q:"A report page is slow. Which Power BI Desktop feature shows how long each visual's DAX query and rendering take?",o:["Performance Analyzer","Query dependencies","Manage roles","Lineage view"],a:[0],x:"Performance Analyzer records DAX query, visual display and other time for each visual and can copy the query."},
 {d:2,s:"2.3",q:"You're setting up incremental refresh. What must the two Power Query parameters be called?",o:["RangeStart and RangeEnd","StartDate and EndDate","FromDate and ToDate","RefreshStart and RefreshEnd"],a:[0],x:"Incremental refresh looks for Date/Time parameters named exactly RangeStart and RangeEnd."},
 {d:3,s:"3.1",q:"Which visual best shows how monthly sales trend over two years?",o:["Line chart","Pie chart","Card","Treemap"],a:[0],x:"Line charts show change over continuous time."},
 {d:3,s:"3.1",q:"A filter must apply to every page of a report. Where should you add it?",o:["Filters on all pages (report level)","Filters on this visual","Filters on this page","A drillthrough filter"],a:[0],x:"Report-level filters apply to all pages."},
 {d:3,s:"3.1",q:"Table cells should turn red when margin is below 10% and green above 20%. What should you use?",o:["Conditional formatting with rules","A report theme","A bookmark","A report page tooltip"],a:[0],x:"Rules-based conditional formatting sets colors by value ranges."},
 {d:3,s:"3.1",q:"Finance needs a multi-page, printable invoice list that exports exactly to PDF. What should you build?",o:["A paginated report in Power BI Report Builder","A dashboard","A report page tooltip","A mobile layout"],a:[0],x:"Paginated reports are pixel-perfect and designed for printing and multi-page output."},
 {d:3,s:"3.1",q:"Readers want the same Region slicer selection to apply on three report pages. What should you use?",o:["Sync slicers","Edit interactions","A report theme","Drill down"],a:[0],x:"The Sync slicers pane links a slicer's selection across chosen pages."},
 {d:3,s:"3.1",q:"A bar chart should show only the 10 products with the highest sales. Which filter should you use?",o:["A Top N filter by Total Sales","A basic filter","A relative date filter","An advanced filter on product name"],a:[0],x:"Top N keeps the top items ranked by a measure and updates as data changes."},
 {d:3,s:"3.2",q:"A user right-clicks a product on an overview page and should jump to a detail page filtered to that product. What should you configure?",o:["Drillthrough on the detail page using the Product field","A bookmark","Drill down on a hierarchy","Sync slicers"],a:[0],x:"Adding Product to the detail page's drillthrough well makes the Drill through option appear on that field elsewhere."},
 {d:3,s:"3.2",q:"A button should show a hidden help panel without resetting the reader's slicer choices. How should you set up the bookmark?",o:["Capture display and visibility from the Selection pane, and clear the Data option","Capture Data only","Capture Current page only","Use a report-level filter"],a:[0],x:"Clearing Data means the bookmark doesn't overwrite filters or slicers; it only changes what's visible."},
 {d:3,s:"3.2",q:"Selecting a bar in one chart shouldn't filter a nearby card. What should you change?",o:["Edit interactions and set the card to None","Turn off the Filters pane","Delete the relationship","Add a bookmark"],a:[0],x:"Edit interactions controls how each visual responds to selections in another."},
 {d:3,s:"3.2",q:"Readers want to switch a chart between Sales, Profit and Units with a slicer. What should you use?",o:["A field parameter","A calculated column","A hierarchy","Row-level security"],a:[0],x:"A field parameter creates a slicer that swaps the measure (or dimension) shown in the visual."},
 {d:3,s:"3.2",q:"Which statement about drill down and drillthrough is correct?",o:["Drill down moves through hierarchy levels inside a visual; drillthrough opens another page filtered by the selected value","Both open another page","Drillthrough moves through levels inside a visual","Drill down only works on maps"],a:[0],x:"Drill down stays in the visual; drillthrough navigates to a target page."},
 {d:3,s:"3.3",q:"Which visual identifies the factors that most influence whether a customer gives a low rating?",o:["Key influencers","Decomposition tree","Gauge","Ribbon chart"],a:[0],x:"Key influencers ranks the factors associated with an outcome or a change in a metric."},
 {d:3,s:"3.3",q:"An analyst wants to break total sales down by region, then product, then channel, choosing each split interactively. Which visual fits?",o:["Decomposition tree","Key influencers","Funnel","KPI"],a:[0],x:"The decomposition tree drills a measure across dimensions in any order the user chooses."},
 {d:3,s:"3.3",q:"Where do you add an average line and a trend line to a chart?",o:["The Analytics pane","The Format pane title settings","Power Query","The Selection pane"],a:[0],x:"Reference lines, trend lines, forecasts and error bars are in the Analytics pane."},
 {d:3,s:"3.3",q:"Which TWO features are available for a line chart with a continuous date axis?",o:["Forecast","Find anomalies","Key influencers splits","Row-level security"],a:[0,1],x:"Line charts over time support forecasting and anomaly detection."},
 {d:3,s:"3.3",q:"You want customer ages grouped into 10-year bands. What should you create?",o:["Bins on the Age column","A hierarchy","A bookmark","A RANKX measure"],a:[0],x:"Bins split a numeric column into equal-size bands."},
 {d:4,s:"4.1",q:"Which workspace role can publish and update the app but can't delete the workspace or remove Admins?",o:["Member","Contributor","Viewer","Admin"],a:[0],x:"Members manage content, sharing and the app. Only Admins manage other Admins or delete the workspace."},
 {d:4,s:"4.1",q:"A Contributor wants to share a report directly with a colleague. What happens?",o:["They can't; sharing requires Member or Admin","They can share with anyone","They can share only with external users","They can share only from Power BI Desktop"],a:[0],x:"Contributors create and publish content but can't share items or grant access."},
 {d:4,s:"4.1",q:"You need to deliver curated reports to 2,000 sales staff, with managers and reps seeing different reports. What should you use?",o:["An app with multiple audiences","Publish to web","The Viewer role for each user in the workspace","Emailing .pbix files"],a:[0],x:"App audiences let one app show different content to different groups."},
 {d:4,s:"4.1",q:"A semantic model lives in a Pro (shared capacity) workspace. How many scheduled refreshes per day can it have?",o:["8","48","24","Unlimited"],a:[0],x:"Shared capacity allows up to 8 scheduled refreshes a day; Premium or Fabric capacity allows 48."},
 {d:4,s:"4.1",q:"Reports move from Development to Test to Production, and Production must point at the production database automatically. What should you use?",o:["A deployment pipeline with deployment rules","Publish to web","A data alert","Sync slicers"],a:[0],x:"Deployment rules swap data sources or parameter values for each pipeline stage."},
 {d:4,s:"4.1",q:"Where can you set an alert that emails you when sales drop below a threshold?",o:["On a card, KPI or gauge tile pinned to a dashboard","On any table visual in a report","In Power Query","In Manage roles"],a:[0],x:"Data alerts are set on dashboard tiles that show a single number: cards, KPIs and gauges."},
 {d:4,s:"4.2",q:"You defined RLS roles in Power BI Desktop and published the model. What must happen before the rules apply to users?",o:["Assign users or security groups to the roles in the semantic model's Security settings","Nothing; roles apply to everyone automatically","Re-create the roles in workspace settings","Add the users to the workspace Admin role"],a:[0],x:"Roles are defined in Desktop, but membership is assigned in the Power BI service."},
 {d:4,s:"4.2",q:"Which role filter makes each salesperson see only their own rows?",o:["[SalespersonEmail] = USERPRINCIPALNAME ()","[SalespersonEmail] = \"ana@contoso.com\"","USERELATIONSHIP ( Sales[Email], Users[Email] )","SELECTEDVALUE ( Users[Email] )"],a:[0],x:"Dynamic RLS compares a column with the signed-in user's principal name."},
 {d:4,s:"4.2",q:"A workspace Member says RLS isn't hiding any rows from them. Why?",o:["RLS applies only to users with Viewer access; Admins, Members and Contributors see all data","The DAX filter is wrong","RLS works only in Desktop","Members need a Premium licence"],a:[0],x:"People who can edit the workspace bypass RLS. Test as a Viewer or with Test as role."},
 {d:4,s:"4.2",q:"An analyst needs to build a new report on a shared semantic model in another workspace. Which permission do they need on the model?",o:["Build","Reshare","Read only","Write on the workspace"],a:[0],x:"Build permission allows creating reports and composite models on a semantic model."},
 {d:4,s:"4.2",q:"Which TWO statements about endorsement are true?",o:["Certified content can only be endorsed by users the Power BI admin authorizes","Promoted content can be set by people who can edit the item","Promotion requires Premium capacity","Certification hides content from other users"],a:[0,1],x:"Anyone with edit rights can promote; certification is restricted to admin-authorized reviewers."},
 {d:4,s:"4.2",q:"Reports must carry a Confidential classification that stays with data exported to Excel. What should you apply?",o:["A Microsoft Purview sensitivity label","A report theme","Row-level security","An app audience"],a:[0],x:"Sensitivity labels classify items and follow data into supported exports."}
],
 scen: [
  {
   "d": 1,
   "s": "1.1",
   "t": "Reports must show sales [[current to the minute]] from a [[10-billion-row]] SQL table.",
   "o": [
    "DirectQuery",
    "Import",
    "Excel export",
    "Manual refresh"
   ],
   "a": 0,
   "x": "DirectQuery queries the source live without copying it."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "Visuals must be [[as fast as possible]] and a [[nightly refresh]] is acceptable.",
   "o": [
    "Import",
    "DirectQuery",
    "Live connection to a spreadsheet",
    "Dual only"
   ],
   "a": 0,
   "x": "Import stores data in the model for the fastest queries."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "The Power BI service must refresh data from an [[on-premises SQL Server]].",
   "o": [
    "On-premises data gateway",
    "Sensitivity label",
    "Row-level security",
    "Bookmarks"
   ],
   "a": 0,
   "x": "The gateway connects the service to on-premises sources."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "Developers must [[switch from the test server to production]] without editing each query.",
   "o": [
    "Parameters",
    "Bookmarks",
    "Drillthrough",
    "Calculated columns"
   ],
   "a": 0,
   "x": "Parameters hold values such as server names."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "You need the [[percentage of errors and empty values]] in each column.",
   "o": [
    "Column quality",
    "Column distribution",
    "Performance analyzer",
    "Q&A"
   ],
   "a": 0,
   "x": "Column quality shows valid, error and empty percentages."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "Monthly files with the [[same columns]] must be [[combined into one table]].",
   "o": [
    "Append queries",
    "Merge queries",
    "Unpivot",
    "Pivot"
   ],
   "a": 0,
   "x": "Append stacks rows from tables with matching columns."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "Order rows need the [[customer's name from another table]], matched on CustomerID.",
   "o": [
    "Merge queries",
    "Append queries",
    "Group By",
    "Transpose"
   ],
   "a": 0,
   "x": "Merge joins tables side by side on a key."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "A table has [[one column per month]]; analysis needs [[Month and Amount columns]].",
   "o": [
    "Unpivot columns",
    "Pivot column",
    "Merge queries",
    "Split column"
   ],
   "a": 0,
   "x": "Unpivot turns columns into attribute-value rows."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "A Date table relates to Sales by [[OrderDate (active)]] and [[ShipDate]]. One measure must use ShipDate.",
   "o": [
    "USERELATIONSHIP in the measure",
    "Make both relationships active",
    "Bidirectional filtering",
    "A many-to-many relationship"
   ],
   "a": 0,
   "x": "Inactive relationships are activated per measure with USERELATIONSHIP."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Each product has [[many sales rows]]; each sale has [[one product]].",
   "o": [
    "One-to-many from Product to Sales",
    "Many-to-many",
    "One-to-one",
    "No relationship"
   ],
   "a": 0,
   "x": "Dimension to fact is one-to-many."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Time intelligence functions return wrong results; the model has [[no continuous date table]].",
   "o": [
    "Create and mark a date table",
    "Add a bookmark",
    "Use DirectQuery",
    "Add a slicer"
   ],
   "a": 0,
   "x": "Time intelligence needs a marked, continuous date table."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Total Sales must [[respond to slicers and filters]] in every visual.",
   "o": [
    "A measure",
    "A calculated column",
    "A calculated table",
    "A parameter"
   ],
   "a": 0,
   "x": "Measures evaluate in the current filter context."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Revenue must be computed as [[Price × Quantity for each row]], then summed.",
   "o": [
    "SUMX",
    "SUM",
    "COUNTROWS",
    "DISTINCT"
   ],
   "a": 0,
   "x": "SUMX iterates rows, then sums the results."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "A card should show sales [[for the same period last year]].",
   "o": [
    "SAMEPERIODLASTYEAR",
    "TOTALYTD",
    "RELATED",
    "USERELATIONSHIP"
   ],
   "a": 0,
   "x": "SAMEPERIODLASTYEAR shifts dates back one year."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "A measure must show sales [[only for the Bikes category]], ignoring the category slicer.",
   "o": [
    "CALCULATE with a filter",
    "A calculated column",
    "SUMX",
    "A bookmark"
   ],
   "a": 0,
   "x": "CALCULATE modifies filter context."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "A report page is slow; you need [[which visual takes longest]].",
   "o": [
    "Performance analyzer",
    "Q&A",
    "Key influencers",
    "Sync slicers"
   ],
   "a": 0,
   "x": "Performance analyzer times each visual."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "The model is too big; many [[columns are never used]] in reports.",
   "o": [
    "Remove unused columns",
    "Add calculated columns",
    "Enable bidirectional filters",
    "Add more visuals"
   ],
   "a": 0,
   "x": "Fewer columns and lower cardinality shrink the model."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Executives want [[one big number]] for revenue against a [[target]].",
   "o": [
    "KPI visual",
    "Scatter chart",
    "Matrix",
    "Map"
   ],
   "a": 0,
   "x": "KPI shows a value with a target and status."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Users should [[right-click a customer]] to open a [[page about that customer]].",
   "o": [
    "Drillthrough",
    "Bookmarks",
    "Sync slicers",
    "Q&A"
   ],
   "a": 0,
   "x": "Drillthrough opens a filtered detail page."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "A [[button]] must switch between [[a chart view and a table view]].",
   "o": [
    "Bookmarks",
    "Drillthrough",
    "Report page tooltip",
    "Gateway"
   ],
   "a": 0,
   "x": "Bookmarks save visibility; buttons apply them."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "A [[year slicer]] should apply to [[every page]] of the report.",
   "o": [
    "Sync slicers",
    "Drillthrough",
    "Bookmarks only",
    "Row-level security"
   ],
   "a": 0,
   "x": "Sync slicers share a slicer across pages."
  },
  {
   "d": 3,
   "s": "3.3",
   "t": "Managers ask [[what drives customer churn]].",
   "o": [
    "Key influencers",
    "Decomposition tree",
    "Card",
    "Gauge"
   ],
   "a": 0,
   "x": "Key influencers finds factors behind a metric."
  },
  {
   "d": 3,
   "s": "3.3",
   "t": "Analysts want to [[break revenue down by any dimension, in any order]].",
   "o": [
    "Decomposition tree",
    "Key influencers",
    "Line chart",
    "KPI"
   ],
   "a": 0,
   "x": "The decomposition tree supports ad hoc drill-down."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "A colleague must [[edit reports but not share or manage access]].",
   "o": [
    "Contributor",
    "Member",
    "Admin",
    "Viewer"
   ],
   "a": 0,
   "x": "Contributors edit content but can't share."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "Reports must reach [[500 users as one curated package]].",
   "o": [
    "Publish an app",
    "Share each report",
    "Export to PDF",
    "Email the .pbix"
   ],
   "a": 0,
   "x": "Apps distribute curated content to audiences."
  },
  {
   "d": 4,
   "s": "4.1",
   "t": "A large fact table should [[refresh only the last few days]] each night.",
   "o": [
    "Incremental refresh",
    "DirectQuery",
    "Q&A",
    "Drillthrough"
   ],
   "a": 0,
   "x": "Incremental refresh updates recent partitions only."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "Sales reps must [[see only their own region's rows]], based on [[who signs in]].",
   "o": [
    "Dynamic row-level security with USERPRINCIPALNAME",
    "Workspace Viewer role",
    "Sensitivity label",
    "Bookmarks"
   ],
   "a": 0,
   "x": "Dynamic RLS filters rows by the signed-in user."
  },
  {
   "d": 4,
   "s": "4.2",
   "t": "A semantic model has been [[reviewed by authorized people]] and should show that it's [[trusted]].",
   "o": [
    "Certified endorsement",
    "Promoted endorsement",
    "Sensitivity label",
    "Featured app"
   ],
   "a": 0,
   "x": "Certified means authorized reviewers vouch for it."
  }
 ]
};
