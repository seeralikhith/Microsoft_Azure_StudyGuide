module.exports = {
cards: [
 {d:1,s:"1.1",t:"Cloud computing",a:"Delivering compute, storage, networking and services over the internet, paying only for what you use."},
 {d:1,s:"1.1",t:"Shared responsibility model",a:"Security duties split between provider and customer. The provider always owns the physical datacenter; the customer always owns data, devices, accounts and identities."},
 {d:1,s:"1.1",t:"Public cloud",a:"Cloud services owned and run by a provider and shared by many customers; no hardware to buy."},
 {d:1,s:"1.1",t:"Private cloud",a:"Cloud resources used by a single organization, on-premises or hosted; more control, more cost."},
 {d:1,s:"1.1",t:"Hybrid cloud",a:"Public and private clouds connected so workloads and data can move between them."},
 {d:1,s:"1.1",t:"Multi-cloud",a:"Using services from more than one public cloud provider."},
 {d:1,s:"1.1",t:"CapEx vs OpEx",a:"CapEx: buying infrastructure up front. OpEx: paying for services as you consume them, the cloud model."},
 {d:1,s:"1.1",t:"Consumption-based model",a:"Pay only for the resources you use, with no up-front cost and the ability to stop paying when you stop using."},
 {d:1,s:"1.1",t:"Azure Reservations",a:"A 1- or 3-year commitment to specific resources in exchange for a large discount."},
 {d:1,s:"1.1",t:"Azure savings plan for compute",a:"A 1- or 3-year commitment to an hourly compute spend, applied flexibly across services and regions."},
 {d:1,s:"1.1",t:"Spot VMs",a:"Unused Azure capacity at deep discounts that can be evicted when Azure needs it back."},
 {d:1,s:"1.1",t:"Azure Hybrid Benefit",a:"Reuse existing Windows Server and SQL Server licences with Software Assurance to cut Azure costs."},
 {d:1,s:"1.1",t:"Serverless",a:"Running code or workflows without managing servers; the platform scales automatically and you pay per execution."},
 {d:1,s:"1.2",t:"High availability",a:"Keeping a service running despite failures, measured against an SLA such as 99.99% uptime."},
 {d:1,s:"1.2",t:"SLA",a:"Service-level agreement: Microsoft's commitment to uptime and connectivity for a service, with credits if missed."},
 {d:1,s:"1.2",t:"Composite SLA",a:"The combined SLA of services that depend on each other: multiply their SLAs, which gives a lower figure."},
 {d:1,s:"1.2",t:"Vertical scaling",a:"Scaling up or down: adding or removing CPU and memory on a single resource."},
 {d:1,s:"1.2",t:"Horizontal scaling",a:"Scaling out or in: adding or removing instances of a resource."},
 {d:1,s:"1.2",t:"Elasticity",a:"Automatically adding and removing resources as demand rises and falls."},
 {d:1,s:"1.2",t:"Reliability",a:"The ability to recover from failures and keep working, for example with zones and region pairs."},
 {d:1,s:"1.2",t:"Predictability",a:"Confidence in performance (autoscale, load balancing) and in cost (forecasting, budgets)."},
 {d:1,s:"1.2",t:"Manageability",a:"Management of the cloud (autoscale, monitoring, templates) and in the cloud (portal, CLI, APIs)."},
 {d:1,s:"1.3",t:"IaaS",a:"Infrastructure as a service: rent VMs, storage and networks; you manage the OS and everything above it."},
 {d:1,s:"1.3",t:"PaaS",a:"Platform as a service: the provider manages infrastructure, OS and runtime; you manage apps and data."},
 {d:1,s:"1.3",t:"SaaS",a:"Software as a service: a complete application you use, such as Microsoft 365; you manage data and users."},
 {d:2,s:"2.1",t:"Azure region",a:"A geographic area containing one or more datacenters connected by a low-latency network."},
 {d:2,s:"2.1",t:"Region pair",a:"Two regions in the same geography that back each other up; updates roll out to one at a time."},
 {d:2,s:"2.1",t:"Sovereign region",a:"An isolated instance of Azure for legal or government needs: Azure Government (US) and Azure operated by 21Vianet (China)."},
 {d:2,s:"2.1",t:"Availability zone",a:"Physically separate datacenters within a region, each with independent power, cooling and networking."},
 {d:2,s:"2.1",t:"Resource",a:"A manageable item in Azure, such as a VM, storage account, database or virtual network."},
 {d:2,s:"2.1",t:"Resource group",a:"A logical container for related resources. Each resource belongs to exactly one; groups can't be nested."},
 {d:2,s:"2.1",t:"Subscription",a:"A billing and access-management boundary that contains resource groups."},
 {d:2,s:"2.1",t:"Management group",a:"A container for organizing subscriptions; policies and access applied to it are inherited."},
 {d:2,s:"2.1",t:"Azure hierarchy",a:"Management groups → subscriptions → resource groups → resources."},
 {d:2,s:"2.2",t:"Azure Virtual Machines",a:"IaaS servers in Azure with full control of the operating system."},
 {d:2,s:"2.2",t:"Virtual Machine Scale Sets",a:"Groups of identical, load-balanced VMs that scale automatically."},
 {d:2,s:"2.2",t:"Availability set",a:"Spreads VMs across fault domains (racks) and update domains (maintenance groups) within a datacenter."},
 {d:2,s:"2.2",t:"Azure Virtual Desktop",a:"Desktop and app virtualization in Azure, including multi-session Windows."},
 {d:2,s:"2.2",t:"Containers",a:"Lightweight, portable packages of an app and its dependencies; run on Container Instances, Container Apps or AKS."},
 {d:2,s:"2.2",t:"Azure Kubernetes Service",a:"Managed Kubernetes for orchestrating many containers."},
 {d:2,s:"2.2",t:"Azure Functions",a:"Serverless, event-driven compute that runs code on demand."},
 {d:2,s:"2.2",t:"Azure App Service",a:"PaaS for hosting web apps, REST APIs and mobile back ends."},
 {d:2,s:"2.2",t:"Virtual network (VNet)",a:"A private network in Azure for isolation, segmentation, routing and connectivity."},
 {d:2,s:"2.2",t:"Subnet",a:"A range of IP addresses within a VNet used to group and isolate resources."},
 {d:2,s:"2.2",t:"VNet peering",a:"Connects virtual networks privately over the Microsoft backbone, including across regions."},
 {d:2,s:"2.2",t:"Azure DNS",a:"Hosts DNS domains in Azure; private DNS zones resolve names within virtual networks."},
 {d:2,s:"2.2",t:"VPN Gateway",a:"Sends encrypted traffic between Azure and on-premises (or between VNets) over the public internet."},
 {d:2,s:"2.2",t:"ExpressRoute",a:"A private connection from on-premises to Azure through a connectivity provider, not over the public internet."},
 {d:2,s:"2.2",t:"Private endpoint",a:"A private IP address in your VNet for a PaaS service, using Azure Private Link."},
 {d:2,s:"2.2",t:"Network security group",a:"Rules that allow or deny inbound and outbound traffic for subnets or network interfaces."},
 {d:2,s:"2.3",t:"Storage account",a:"A uniquely named container for Azure Blob, Files, Queue and Table data."},
 {d:2,s:"2.3",t:"Blob Storage",a:"Object storage for unstructured data such as images, video and backups."},
 {d:2,s:"2.3",t:"Azure Files",a:"Fully managed file shares accessed over SMB or NFS."},
 {d:2,s:"2.3",t:"Queue Storage",a:"Stores messages for asynchronous communication between app components."},
 {d:2,s:"2.3",t:"Azure Disk Storage",a:"Managed disks that act as VM operating system and data disks."},
 {d:2,s:"2.3",t:"Access tiers",a:"Hot (frequent), Cool (30 days min), Cold (90 days min), Archive (offline, 180 days min)."},
 {d:2,s:"2.3",t:"LRS",a:"Locally redundant storage: three copies in one datacenter."},
 {d:2,s:"2.3",t:"ZRS",a:"Zone-redundant storage: three copies across availability zones in one region."},
 {d:2,s:"2.3",t:"GRS",a:"Geo-redundant storage: LRS in the primary region plus asynchronous copies in the paired region."},
 {d:2,s:"2.3",t:"GZRS",a:"Geo-zone-redundant storage: ZRS in the primary region plus copies in the paired region."},
 {d:2,s:"2.3",t:"RA-GRS / RA-GZRS",a:"Geo-redundant options that also allow reading from the secondary region."},
 {d:2,s:"2.3",t:"AzCopy",a:"Command-line tool to copy and sync data to and from storage accounts."},
 {d:2,s:"2.3",t:"Azure Storage Explorer",a:"Free desktop app with a graphical interface for managing storage data."},
 {d:2,s:"2.3",t:"Azure File Sync",a:"Syncs Windows file servers with Azure Files and can tier rarely used files to the cloud."},
 {d:2,s:"2.3",t:"Azure Migrate",a:"A hub for discovering, assessing and migrating on-premises servers, databases and web apps to Azure."},
 {d:2,s:"2.3",t:"Azure Data Box",a:"A physical device for moving large amounts of data to Azure offline."},
 {d:2,s:"2.4",t:"Microsoft Entra ID",a:"Microsoft's cloud identity and access service (formerly Azure Active Directory)."},
 {d:2,s:"2.4",t:"Microsoft Entra Domain Services",a:"Managed domain services (domain join, Group Policy, LDAP, Kerberos) without running domain controllers."},
 {d:2,s:"2.4",t:"Single sign-on",a:"Signing in once to access many applications."},
 {d:2,s:"2.4",t:"Multifactor authentication",a:"Requiring two or more of: something you know, something you have, something you are."},
 {d:2,s:"2.4",t:"Passwordless authentication",a:"Signing in without a password using Windows Hello for Business, Microsoft Authenticator or FIDO2 keys."},
 {d:2,s:"2.4",t:"External identities",a:"Letting people outside your organization, such as partners (B2B guests) or customers, sign in to your apps."},
 {d:2,s:"2.4",t:"Conditional Access",a:"If-then policies that use signals like user, location, device and risk to allow, require MFA or block sign-in."},
 {d:2,s:"2.4",t:"Azure RBAC",a:"Role-based access control: a security principal gets a role at a scope, inherited downward."},
 {d:2,s:"2.4",t:"Owner, Contributor, Reader",a:"Owner: full access including granting access. Contributor: manage resources, no access granting. Reader: view only."},
 {d:2,s:"2.4",t:"Zero Trust",a:"Security model: verify explicitly, use least-privilege access, assume breach."},
 {d:2,s:"2.4",t:"Defense in depth",a:"Layered security: physical, identity and access, perimeter, network, compute, application, data."},
 {d:2,s:"2.4",t:"Microsoft Defender for Cloud",a:"Security posture management and threat protection for Azure, hybrid and multicloud resources."},
 {d:3,s:"3.1",t:"Pricing calculator",a:"Estimates the cost of Azure resources before you deploy them."},
 {d:3,s:"3.1",t:"TCO calculator",a:"Compares the total cost of ownership of on-premises infrastructure with running it in Azure."},
 {d:3,s:"3.1",t:"Microsoft Cost Management",a:"Analyzes Azure spending, sets budgets and alerts, and surfaces savings recommendations."},
 {d:3,s:"3.1",t:"Budget",a:"A spending threshold that triggers alerts (and optional actions) as costs approach it."},
 {d:3,s:"3.1",t:"Tags",a:"Name-value labels on resources for cost reporting, ownership and organization."},
 {d:3,s:"3.1",t:"Egress charges",a:"Data leaving Azure or moving between regions is charged; most inbound data is free."},
 {d:3,s:"3.2",t:"Azure Policy",a:"Evaluates resources against rules and can deny, audit or remediate non-compliant ones."},
 {d:3,s:"3.2",t:"Policy initiative",a:"A group of Azure Policy definitions assigned together toward one goal."},
 {d:3,s:"3.2",t:"Resource lock",a:"Prevents accidental deletion (Delete/CanNotDelete) or any change (ReadOnly), even by Owners."},
 {d:3,s:"3.2",t:"Microsoft Purview",a:"Unified data governance and compliance: data map, catalog, classification, lineage and protection."},
 {d:3,s:"3.3",t:"Azure portal",a:"Web-based graphical console for building, managing and monitoring Azure."},
 {d:3,s:"3.3",t:"Azure Cloud Shell",a:"Browser-based Bash or PowerShell, authenticated and ready with Azure tools."},
 {d:3,s:"3.3",t:"Azure CLI",a:"Cross-platform command-line tool using az commands."},
 {d:3,s:"3.3",t:"Azure PowerShell",a:"PowerShell Az module with cmdlets such as New-AzVM."},
 {d:3,s:"3.3",t:"Azure Arc",a:"Extends Azure management, policy and security to servers, Kubernetes and data services outside Azure."},
 {d:3,s:"3.3",t:"Infrastructure as code",a:"Defining infrastructure in files that can be versioned, reviewed and deployed repeatably."},
 {d:3,s:"3.3",t:"Azure Resource Manager",a:"The deployment and management layer that handles every request to Azure."},
 {d:3,s:"3.3",t:"ARM template",a:"A declarative JSON file describing resources to deploy; idempotent and repeatable."},
 {d:3,s:"3.3",t:"Bicep",a:"A simpler language for declaring Azure resources that compiles to ARM templates."},
 {d:3,s:"3.4",t:"Azure Advisor",a:"Personalized best-practice recommendations for reliability, security, performance, cost and operational excellence."},
 {d:3,s:"3.4",t:"Azure Service Health",a:"Personalized information on Azure incidents, planned maintenance and advisories affecting your services."},
 {d:3,s:"3.4",t:"Resource Health",a:"Shows the health of an individual Azure resource and its history."},
 {d:3,s:"3.4",t:"Azure Monitor",a:"Collects and analyzes metrics and logs from Azure, on-premises and applications."},
 {d:3,s:"3.4",t:"Log Analytics",a:"Azure Monitor tool for querying log data with Kusto Query Language (KQL)."},
 {d:3,s:"3.4",t:"Azure Monitor alerts",a:"Notify you or trigger actions (through action groups) when metric or log conditions are met."},
 {d:3,s:"3.4",t:"Application Insights",a:"Application performance monitoring in Azure Monitor: requests, failures, dependencies and availability."}
],
qs: [
 {d:1,s:"1.1",q:"Under the shared responsibility model, which responsibility always stays with the customer, whatever the service type?",o:["Physical datacenter security","The operating system","Data, devices, accounts and identities","Network hardware"],a:[2],x:"The customer always owns information and data, devices, and accounts and identities. Physical infrastructure is always the provider's."},
 {d:1,s:"1.1",q:"A company keeps sensitive workloads in its own datacenter but uses Azure for others, with both connected. Which cloud model is this?",o:["Public cloud","Private cloud","Hybrid cloud","Multi-cloud"],a:[2],x:"Hybrid cloud combines private (on-premises) and public cloud environments that work together."},
 {d:1,s:"1.1",q:"Which statement describes the consumption-based model?",o:["You buy servers up front and depreciate them","You pay only for the resources you use, with no up-front cost","You pay a fixed monthly fee regardless of use","You must commit to three years"],a:[1],x:"Consumption-based pricing is operating expense: pay for what you use and stop paying when you stop."},
 {d:1,s:"1.1",q:"A batch job can be interrupted and restarted, and the company wants the lowest possible VM price. Which option fits?",o:["Azure Reservations","Spot VMs","Pay-as-you-go","Azure Dedicated Host"],a:[1],x:"Spot VMs use spare capacity at deep discounts but can be evicted, which suits interruptible work."},
 {d:1,s:"1.1",q:"A VM runs the same size 24/7 for the next three years. How can the company cut its compute cost the most?",o:["Azure Reservations for 3 years","Spot VMs","Pay-as-you-go","Scale out to more VMs"],a:[0],x:"Reservations give the biggest discounts for steady, predictable workloads over 1 or 3 years."},
 {d:1,s:"1.1",q:"Which TWO statements describe serverless computing?",o:["You don't manage the servers","You pay only when your code runs","You must choose and patch the operating system","It always runs on dedicated hardware"],a:[0,1],x:"Serverless services like Azure Functions handle servers and scaling for you and bill per execution."},
 {d:1,s:"1.1",q:"Buying servers and networking equipment for an on-premises datacenter is an example of what?",o:["Capital expenditure (CapEx)","Operational expenditure (OpEx)","Consumption-based pricing","Serverless"],a:[0],x:"Up-front spending on physical infrastructure is CapEx; cloud services are typically OpEx."},
 {d:1,s:"1.2",q:"An app needs more instances automatically during a sale and fewer afterwards. Which cloud benefit is this?",o:["Elasticity","Predictability","Governance","Manageability"],a:[0],x:"Elasticity is automatically adding and removing resources as demand changes."},
 {d:1,s:"1.2",q:"You increase a VM from 2 vCPUs to 8 vCPUs. What kind of scaling is this?",o:["Vertical scaling (scale up)","Horizontal scaling (scale out)","Elasticity","Load balancing"],a:[0],x:"Adding capacity to one resource is vertical scaling."},
 {d:1,s:"1.2",q:"A service has a 99.99% SLA. Roughly how much downtime per month does that allow?",o:["About 4 minutes","About 43 minutes","About 7 hours","About 1 day"],a:[0],x:"99.99% allows about 4.4 minutes per month; 99.9% allows about 43.8 minutes."},
 {d:1,s:"1.2",q:"An app depends on a web tier with a 99.95% SLA and a database with a 99.99% SLA. What happens to the composite SLA?",o:["It's lower than either SLA","It's higher than either SLA","It equals the higher SLA","It equals the lower SLA"],a:[0],x:"Multiplying dependent SLAs (0.9995 × 0.9999) gives about 99.94%, lower than each."},
 {d:1,s:"1.2",q:"Which benefit lets you forecast your cloud spending and keep it under control?",o:["Cost predictability","High availability","Elasticity","Reliability"],a:[0],x:"Cost predictability comes from tools like the pricing calculator, budgets and Cost Management."},
 {d:1,s:"1.2",q:"Using templates and policies to keep every deployment within company standards is an example of which benefit?",o:["Governance","Elasticity","Scalability","High availability"],a:[0],x:"Governance keeps resources compliant with rules and standards."},
 {d:1,s:"1.3",q:"A company wants to move an existing server to the cloud unchanged and keep control of the operating system. Which service type?",o:["IaaS","PaaS","SaaS","Serverless"],a:[0],x:"IaaS gives you VMs where you control the OS: ideal for lift-and-shift."},
 {d:1,s:"1.3",q:"Developers want to deploy a web app without managing servers or patching the OS. Which service type?",o:["PaaS","IaaS","SaaS","On-premises"],a:[0],x:"PaaS such as Azure App Service manages the platform so developers focus on code."},
 {d:1,s:"1.3",q:"Microsoft 365 is an example of which service type?",o:["SaaS","PaaS","IaaS","Hybrid"],a:[0],x:"SaaS is a complete application you use; the provider manages everything beneath it."},
 {d:1,s:"1.3",q:"In which service type is the customer responsible for the operating system?",o:["IaaS","PaaS","SaaS","All three"],a:[0],x:"Only in IaaS does the customer manage the OS."},
 {d:2,s:"2.1",q:"What is an availability zone?",o:["Physically separate datacenters within an Azure region","Two regions that back each other up","A group of subscriptions","A logical container for resources"],a:[0],x:"Availability zones are separate locations inside a region with independent power, cooling and networking."},
 {d:2,s:"2.1",q:"Which statement about region pairs is true?",o:["Planned updates roll out to one region of the pair at a time","Both regions are in the same datacenter","They're the same as availability zones","Every service must be deployed to both"],a:[0],x:"Region pairs reduce downtime risk: updates are sequential and one region is prioritized for recovery."},
 {d:2,s:"2.1",q:"Which Azure regions are physically and logically isolated for the US government?",o:["Azure Government (a sovereign region)","Any region pair in the US","Availability zones","Edge zones"],a:[0],x:"Azure Government is a sovereign cloud for US government agencies and partners."},
 {d:2,s:"2.1",q:"Which order shows the Azure hierarchy from top to bottom?",o:["Management groups → subscriptions → resource groups → resources","Subscriptions → management groups → resources → resource groups","Resource groups → subscriptions → resources → management groups","Resources → resource groups → subscriptions → management groups"],a:[0],x:"Management groups contain subscriptions, which contain resource groups, which contain resources."},
 {d:2,s:"2.1",q:"Which TWO statements about resource groups are true?",o:["Each resource belongs to exactly one resource group","Deleting a resource group deletes the resources in it","Resource groups can be nested","A resource group can belong to several subscriptions"],a:[0,1],x:"Resources live in one resource group, and deleting the group removes its contents. Groups can't be nested."},
 {d:2,s:"2.1",q:"You need one policy to apply to 12 subscriptions in the finance department. Where should you assign it?",o:["To a management group containing those subscriptions","To each resource group","To one subscription only","To the storage accounts"],a:[0],x:"Management groups let policies and access be inherited by every subscription underneath."},
 {d:2,s:"2.1",q:"A company wants separate billing for development and production. What should it use?",o:["Separate subscriptions","Separate resource groups","Separate availability zones","Tags only"],a:[0],x:"Subscriptions are billing boundaries; tags help reporting but don't separate billing."},
 {d:2,s:"2.2",q:"You need many identical VMs that add instances automatically when CPU is high. What should you use?",o:["Virtual Machine Scale Sets","Availability sets","Azure Virtual Desktop","A single larger VM"],a:[0],x:"Scale Sets manage identical VMs with autoscale and load balancing."},
 {d:2,s:"2.2",q:"Which service runs small pieces of code in response to events, with no servers to manage?",o:["Azure Functions","Azure Virtual Machines","Azure Kubernetes Service","Azure Virtual Desktop"],a:[0],x:"Azure Functions is serverless, event-driven compute."},
 {d:2,s:"2.2",q:"Which service orchestrates and manages large numbers of containers?",o:["Azure Kubernetes Service","Azure Container Instances","Azure App Service","Azure Functions"],a:[0],x:"AKS is managed Kubernetes for orchestration. Container Instances runs single containers simply."},
 {d:2,s:"2.2",q:"Employees need Windows desktops and apps delivered from the cloud to any device. Which service fits?",o:["Azure Virtual Desktop","Azure App Service","Azure Functions","Azure DNS"],a:[0],x:"Azure Virtual Desktop provides desktop and app virtualization."},
 {d:2,s:"2.2",q:"Which connection links an on-premises network to Azure privately, without going over the public internet?",o:["ExpressRoute","VPN Gateway site-to-site","VNet peering","Azure DNS"],a:[0],x:"ExpressRoute uses a private connection through a connectivity provider."},
 {d:2,s:"2.2",q:"Remote workers need encrypted connections from their laptops to an Azure virtual network. What should you configure?",o:["VPN Gateway point-to-site","ExpressRoute","VNet peering","A public endpoint"],a:[0],x:"Point-to-site VPN connects individual devices over an encrypted tunnel."},
 {d:2,s:"2.2",q:"Two virtual networks in different regions must communicate privately. What should you use?",o:["Global VNet peering","Azure DNS","A public IP on every VM","Azure Policy"],a:[0],x:"VNet peering (including across regions) connects VNets over the Microsoft backbone."},
 {d:2,s:"2.2",q:"An Azure SQL database should be reachable only through a private IP address in your virtual network. What should you create?",o:["A private endpoint","A public endpoint","A network security group only","An availability set"],a:[0],x:"Private endpoints (Azure Private Link) give PaaS services a private IP inside your VNet."},
 {d:2,s:"2.2",q:"Which TWO resources must every Azure VM have?",o:["A virtual network subnet with a network interface","An OS disk","A public IP address","A load balancer"],a:[0,1],x:"A VM needs a network interface on a VNet subnet and an OS disk. A public IP is optional."},
 {d:2,s:"2.3",q:"Which redundancy option keeps three copies of data across availability zones in one region?",o:["ZRS","LRS","GRS","RA-GRS"],a:[0],x:"Zone-redundant storage spreads copies across zones; LRS keeps them in one datacenter."},
 {d:2,s:"2.3",q:"An app must still read its data if the primary region becomes unavailable. Which TWO options allow reading from the secondary region?",o:["RA-GRS","RA-GZRS","LRS","ZRS"],a:[0,1],x:"Only read-access geo-redundant options allow reads from the secondary region before a failover."},
 {d:2,s:"2.3",q:"Compliance documents must be kept for 7 years at the lowest cost and are almost never read. Which access tier?",o:["Archive","Hot","Cool","Premium"],a:[0],x:"Archive is the cheapest tier for rarely accessed data; it must be rehydrated before reading."},
 {d:2,s:"2.3",q:"Which storage service provides SMB file shares that servers can mount like a network drive?",o:["Azure Files","Blob Storage","Queue Storage","Table Storage"],a:[0],x:"Azure Files offers managed SMB and NFS shares."},
 {d:2,s:"2.3",q:"You need to move 60 TB of data to Azure, but your internet connection is slow. What should you use?",o:["Azure Data Box","AzCopy","Azure Storage Explorer","Azure File Sync"],a:[0],x:"Data Box ships a physical device for large offline transfers."},
 {d:2,s:"2.3",q:"A team wants to copy files to Blob Storage from a script. Which tool fits best?",o:["AzCopy","Azure Data Box","Azure Migrate","Azure Advisor"],a:[0],x:"AzCopy is the command-line tool for copying and syncing storage data."},
 {d:2,s:"2.3",q:"Branch offices need a Windows file server that keeps frequently used files locally and the rest in Azure. What should you use?",o:["Azure File Sync","AzCopy","Queue Storage","Azure Data Box"],a:[0],x:"Azure File Sync caches Azure Files on Windows Server, with cloud tiering."},
 {d:2,s:"2.3",q:"Which service helps you discover and assess on-premises servers before migrating them to Azure?",o:["Azure Migrate","Azure Arc","Azure Policy","Azure DNS"],a:[0],x:"Azure Migrate is the hub for discovery, assessment and migration."},
 {d:2,s:"2.4",q:"Which service provides cloud-based identity and access management for Azure and Microsoft 365?",o:["Microsoft Entra ID","Azure Policy","Microsoft Purview","Azure Key Vault"],a:[0],x:"Microsoft Entra ID (formerly Azure AD) handles identities, authentication and SSO."},
 {d:2,s:"2.4",q:"Legacy apps that need Kerberos and Group Policy must move to Azure without running domain controllers. What should you use?",o:["Microsoft Entra Domain Services","Conditional Access","Azure RBAC","Microsoft Defender for Cloud"],a:[0],x:"Entra Domain Services provides managed domain join, Group Policy, LDAP and Kerberos."},
 {d:2,s:"2.4",q:"Users signing in from outside the corporate network must complete MFA; others don't. What should you configure?",o:["Conditional Access","Azure RBAC","Resource locks","Azure Policy"],a:[0],x:"Conditional Access applies sign-in requirements based on signals such as location."},
 {d:2,s:"2.4",q:"A user needs to create and manage resources in one resource group, but must not grant access to others. Which role and scope?",o:["Contributor on that resource group","Owner on the subscription","Reader on the resource group","User Access Administrator on the subscription"],a:[0],x:"Contributor can manage resources but not access; scoping it to the resource group follows least privilege."},
 {d:2,s:"2.4",q:"Which principle is part of the Zero Trust model?",o:["Assume breach","Trust everything inside the network","Use permanent admin rights","Skip verification for internal users"],a:[0],x:"Zero Trust: verify explicitly, use least-privilege access, and assume breach."},
 {d:2,s:"2.4",q:"Which layer sits at the core of the defense-in-depth model?",o:["Data","Perimeter","Physical security","Network"],a:[0],x:"Defense in depth wraps layers (physical, identity, perimeter, network, compute, application) around data."},
 {d:2,s:"2.4",q:"Which service gives you a secure score and security recommendations across Azure and on-premises?",o:["Microsoft Defender for Cloud","Azure Advisor only","Azure Service Health","Azure Arc"],a:[0],x:"Defender for Cloud provides security posture management (secure score) and threat protection."},
 {d:2,s:"2.4",q:"Which TWO are passwordless authentication methods?",o:["Windows Hello for Business","FIDO2 security keys","A longer password","Security questions"],a:[0,1],x:"Windows Hello, Microsoft Authenticator and FIDO2 keys replace passwords."},
 {d:3,s:"3.1",q:"Before deploying new VMs and storage, you want an estimate of their monthly cost. Which tool should you use?",o:["Pricing calculator","TCO calculator","Azure Advisor","Service Health"],a:[0],x:"The pricing calculator estimates the cost of resources you plan to deploy."},
 {d:3,s:"3.1",q:"Management wants to compare the cost of running its on-premises datacenter with moving to Azure. Which tool?",o:["TCO calculator","Pricing calculator","Azure Monitor","Microsoft Purview"],a:[0],x:"The total cost of ownership calculator compares on-premises and Azure costs."},
 {d:3,s:"3.1",q:"Finance wants an email when a department's Azure spending reaches 80% of its monthly limit. What should you configure?",o:["A budget with an alert in Cost Management","A resource lock","An Azure Policy","Service Health alerts"],a:[0],x:"Budgets in Microsoft Cost Management trigger alerts at thresholds."},
 {d:3,s:"3.1",q:"Which network traffic is generally free in Azure?",o:["Data coming into Azure (ingress)","Data leaving Azure (egress)","Data between regions","Data over ExpressRoute premium"],a:[0],x:"Ingress is mostly free; egress and cross-region transfers are charged."},
 {d:3,s:"3.1",q:"You need cost reports grouped by department across many resource groups. What should you add to resources?",o:["Tags such as Department = Finance","Resource locks","Availability zones","Management groups"],a:[0],x:"Tags label resources for cost reporting and grouping."},
 {d:3,s:"3.2",q:"Resources may only be created in West Europe and North Europe. What should you use?",o:["Azure Policy with an allowed locations rule","Azure RBAC","A resource lock","Tags"],a:[0],x:"Azure Policy enforces rules on resource properties such as location."},
 {d:3,s:"3.2",q:"A production database must not be deleted accidentally, even by Owners. What should you apply?",o:["A Delete (CanNotDelete) resource lock","Azure Policy audit effect","Reader role","Tags"],a:[0],x:"Locks override permissions until removed; a Delete lock blocks deletion."},
 {d:3,s:"3.2",q:"Which statement about a ReadOnly lock is true?",o:["Authorized users can read the resource but not change or delete it","It blocks only deletion","It encrypts the resource","It hides the resource from the portal"],a:[0],x:"ReadOnly prevents changes and deletion; Delete locks only prevent deletion."},
 {d:3,s:"3.2",q:"The company needs to discover and classify sensitive data across Azure, on-premises and SaaS sources. Which service?",o:["Microsoft Purview","Azure Policy","Azure Advisor","Azure Arc"],a:[0],x:"Microsoft Purview provides data governance, classification and lineage."},
 {d:3,s:"3.2",q:"What's the difference between Azure Policy and Azure RBAC?",o:["Policy controls resource properties and compliance; RBAC controls what users can do","They're the same feature","RBAC controls costs; Policy controls identities","Policy only applies to storage"],a:[0],x:"RBAC is about user actions at a scope; Policy is about which resources and settings are allowed."},
 {d:3,s:"3.3",q:"An admin wants to run Azure CLI commands from a browser without installing anything. What should they use?",o:["Azure Cloud Shell","Azure Storage Explorer","Azure Arc","Azure Advisor"],a:[0],x:"Cloud Shell is a browser-based, pre-authenticated Bash or PowerShell environment."},
 {d:3,s:"3.3",q:"On-premises servers and VMs in another cloud must be governed with Azure Policy and RBAC. What should you use?",o:["Azure Arc","Azure Migrate","ExpressRoute","Azure Virtual Desktop"],a:[0],x:"Azure Arc projects external resources into Azure Resource Manager for management."},
 {d:3,s:"3.3",q:"You want to deploy the same set of resources repeatedly and consistently from a file under version control. What should you use?",o:["An ARM template or Bicep file","The Azure portal","Azure Advisor","Resource locks"],a:[0],x:"Infrastructure as code with ARM templates or Bicep gives repeatable, declarative deployments."},
 {d:3,s:"3.3",q:"Which service processes every request to create, update or delete Azure resources, whether from the portal, CLI or API?",o:["Azure Resource Manager","Azure Monitor","Microsoft Entra ID","Azure DNS"],a:[0],x:"Azure Resource Manager is the deployment and management layer for all requests."},
 {d:3,s:"3.4",q:"You want recommendations to improve the cost, security and reliability of your existing resources. Which service?",o:["Azure Advisor","Azure Service Health","Azure Policy","TCO calculator"],a:[0],x:"Azure Advisor gives personalized best-practice recommendations."},
 {d:3,s:"3.4",q:"You want to know whether an Azure outage is affecting the regions and services your subscription uses. Which service?",o:["Azure Service Health","Azure Advisor","Application Insights","Microsoft Purview"],a:[0],x:"Service Health reports incidents and planned maintenance that affect you."},
 {d:3,s:"3.4",q:"Developers need to track their web app's request rates, failures and dependency calls. Which feature?",o:["Application Insights","Azure Advisor","Resource locks","Azure Arc"],a:[0],x:"Application Insights is Azure Monitor's application performance monitoring."},
 {d:3,s:"3.4",q:"Which TWO capabilities are part of Azure Monitor?",o:["Log Analytics","Alerts with action groups","Azure Policy","Pricing calculator"],a:[0,1],x:"Azure Monitor includes metrics, Log Analytics, alerts and Application Insights."}
],
 scen: [
  {
   "d": 1,
   "s": "1.1",
   "t": "A company wants to [[stop buying servers up front]] and [[pay only for what it uses]]. Which benefit is this?",
   "o": [
    "Consumption-based (OpEx) pricing",
    "Capital expenditure",
    "Private cloud",
    "Vertical scaling"
   ],
   "a": 0,
   "x": "The cloud moves spending from CapEx to OpEx with pay-as-you-go pricing."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "A bank keeps some systems [[in its own datacenter]] and [[connects them to Azure]] for others.",
   "o": [
    "Hybrid cloud",
    "Public cloud",
    "Private cloud",
    "Multi-cloud"
   ],
   "a": 0,
   "x": "Public and private working together is hybrid."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "A startup uses [[Azure and another public cloud provider]] to avoid lock-in.",
   "o": [
    "Multi-cloud",
    "Hybrid cloud",
    "Private cloud",
    "Sovereign cloud"
   ],
   "a": 0,
   "x": "Several public providers is multi-cloud."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "In a SaaS app, who is responsible for [[user accounts and the data they create]]?",
   "o": [
    "The customer",
    "Microsoft",
    "The internet provider",
    "Nobody"
   ],
   "a": 0,
   "x": "Data, devices, accounts and identities are always the customer's."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "An online store [[adds servers automatically]] during a sale and [[removes them afterwards]].",
   "o": [
    "Elasticity",
    "High availability",
    "Predictability",
    "Governance"
   ],
   "a": 0,
   "x": "Automatic scaling out and in with demand is elasticity."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "A VM is resized to [[more CPU and memory]].",
   "o": [
    "Vertical scaling (scale up)",
    "Horizontal scaling (scale out)",
    "Elasticity",
    "Load balancing"
   ],
   "a": 0,
   "x": "A bigger machine is vertical scaling."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "A service promises [[99.95% uptime]] and keeps running when a server fails.",
   "o": [
    "High availability",
    "Scalability",
    "Agility",
    "Predictability"
   ],
   "a": 0,
   "x": "Staying up despite failures, backed by an SLA, is high availability."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "Developers want to [[deploy code without managing the OS]] or patching servers.",
   "o": [
    "PaaS",
    "IaaS",
    "SaaS",
    "On-premises"
   ],
   "a": 0,
   "x": "PaaS manages the platform; you bring the app."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "An admin needs [[full control of the operating system]] for custom software.",
   "o": [
    "IaaS",
    "PaaS",
    "SaaS",
    "Serverless"
   ],
   "a": 0,
   "x": "IaaS gives OS-level control."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "Staff use [[Microsoft 365 email and Teams]], which the company doesn't install or manage.",
   "o": [
    "SaaS",
    "PaaS",
    "IaaS",
    "Hybrid"
   ],
   "a": 0,
   "x": "Finished software delivered as a service is SaaS."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "An app must survive [[the failure of a single datacenter]] within a region.",
   "o": [
    "Availability zones",
    "Region pairs",
    "Resource groups",
    "Management groups"
   ],
   "a": 0,
   "x": "Zones are separate datacenters inside a region."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Resources for one project should be [[deployed, managed and deleted together]].",
   "o": [
    "Resource group",
    "Subscription",
    "Management group",
    "Region"
   ],
   "a": 0,
   "x": "A resource group shares a lifecycle."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "A policy must apply to [[many subscriptions at once]].",
   "o": [
    "Management group",
    "Resource group",
    "Availability set",
    "Tag"
   ],
   "a": 0,
   "x": "Management groups sit above subscriptions."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "A government agency needs a [[physically isolated Azure cloud]] for compliance.",
   "o": [
    "Sovereign region",
    "Availability zone",
    "Region pair",
    "Edge zone"
   ],
   "a": 0,
   "x": "Sovereign regions such as Azure Government are isolated clouds."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Code should run [[only when a file is uploaded]], and the company wants to [[pay only per execution]].",
   "o": [
    "Azure Functions",
    "Azure Virtual Machines",
    "Azure Virtual Desktop",
    "Azure Kubernetes Service"
   ],
   "a": 0,
   "x": "Event-driven, pay-per-run code is Functions (serverless)."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "A team needs [[full Kubernetes control]] for dozens of microservices.",
   "o": [
    "Azure Kubernetes Service",
    "Azure Container Instances",
    "Azure App Service",
    "Azure Functions"
   ],
   "a": 0,
   "x": "AKS is managed Kubernetes."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "A [[private connection to Azure that doesn't use the internet]] is required.",
   "o": [
    "ExpressRoute",
    "VPN Gateway",
    "VNet peering",
    "Azure DNS"
   ],
   "a": 0,
   "x": "ExpressRoute is a dedicated private link."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Two [[Azure virtual networks]] must communicate privately.",
   "o": [
    "VNet peering",
    "ExpressRoute",
    "Point-to-site VPN",
    "Azure Front Door"
   ],
   "a": 0,
   "x": "Peering connects VNets over the Microsoft backbone."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "Data must survive a [[regional outage]] at the [[lowest geo-redundant cost]].",
   "o": [
    "GRS",
    "LRS",
    "ZRS",
    "GZRS"
   ],
   "a": 0,
   "x": "GRS copies to the paired region; GZRS costs more."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "Compliance files are kept for [[seven years]] and [[retrieval can take hours]].",
   "o": [
    "Archive tier",
    "Hot tier",
    "Cool tier",
    "Premium SSD"
   ],
   "a": 0,
   "x": "Archive is cheapest and offline; rehydration takes hours."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "An on-premises [[file share]] must be [[mounted over SMB]] after moving to Azure.",
   "o": [
    "Azure Files",
    "Blob Storage",
    "Queue Storage",
    "Table Storage"
   ],
   "a": 0,
   "x": "Azure Files provides SMB and NFS shares."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "[[80 TB]] must move to Azure but the [[network is too slow]].",
   "o": [
    "Azure Data Box",
    "AzCopy",
    "Azure File Sync",
    "ExpressRoute"
   ],
   "a": 0,
   "x": "Data Box ships a physical appliance."
  },
  {
   "d": 2,
   "s": "2.4",
   "t": "Users must [[prove who they are with a second factor]] such as a phone app.",
   "o": [
    "Multifactor authentication",
    "Azure RBAC",
    "Resource locks",
    "Azure Policy"
   ],
   "a": 0,
   "x": "MFA strengthens authentication."
  },
  {
   "d": 2,
   "s": "2.4",
   "t": "[[If a sign-in comes from an unknown country]], [[require MFA]].",
   "o": [
    "Conditional Access",
    "Single sign-on",
    "Azure Policy",
    "Defender for Cloud"
   ],
   "a": 0,
   "x": "Conditional Access applies if-then rules to sign-ins."
  },
  {
   "d": 2,
   "s": "2.4",
   "t": "A support team should [[restart VMs but not delete them]].",
   "o": [
    "Azure RBAC role",
    "Resource lock",
    "Azure Policy",
    "Tags"
   ],
   "a": 0,
   "x": "RBAC grants specific permissions at a scope."
  },
  {
   "d": 2,
   "s": "2.4",
   "t": "Security is designed to [[always verify]], use [[least privilege]] and [[assume breach]].",
   "o": [
    "Zero Trust",
    "Defense in depth",
    "Shared responsibility",
    "Single sign-on"
   ],
   "a": 0,
   "x": "Those are the three Zero Trust principles."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "A manager wants to [[compare on-premises costs with Azure]] before migrating.",
   "o": [
    "TCO calculator",
    "Pricing calculator",
    "Azure Advisor",
    "Service Health"
   ],
   "a": 0,
   "x": "The TCO calculator compares on-premises and Azure."
  },
  {
   "d": 3,
   "s": "3.1",
   "t": "Finance needs [[costs reported by department]].",
   "o": [
    "Tags",
    "Resource locks",
    "Availability zones",
    "Management groups only"
   ],
   "a": 0,
   "x": "Tag resources, then group costs by tag."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Nobody, [[not even an owner]], should be able to [[delete a production database]] by mistake.",
   "o": [
    "CanNotDelete resource lock",
    "Azure Policy",
    "Azure Advisor",
    "RBAC Reader role"
   ],
   "a": 0,
   "x": "Locks override permissions until removed."
  },
  {
   "d": 3,
   "s": "3.2",
   "t": "Resources may only be created in [[approved regions]], and [[non-compliant ones are denied]].",
   "o": [
    "Azure Policy",
    "Resource lock",
    "Microsoft Purview",
    "Service Trust Portal"
   ],
   "a": 0,
   "x": "Policy enforces rules at deployment."
  },
  {
   "d": 3,
   "s": "3.3",
   "t": "Infrastructure must be [[deployed the same way every time from code]].",
   "o": [
    "ARM templates or Bicep",
    "Azure portal clicks",
    "Azure Advisor",
    "Service Health"
   ],
   "a": 0,
   "x": "Infrastructure as code gives repeatable deployments."
  },
  {
   "d": 3,
   "s": "3.3",
   "t": "[[On-premises servers and other clouds]] must be [[managed from Azure]].",
   "o": [
    "Azure Arc",
    "Azure Migrate",
    "ExpressRoute",
    "Azure Policy only"
   ],
   "a": 0,
   "x": "Arc projects outside resources into Azure management."
  },
  {
   "d": 3,
   "s": "3.4",
   "t": "An admin wants an email when [[an Azure outage affects their resources]].",
   "o": [
    "Service Health alert",
    "Azure Advisor",
    "Pricing calculator",
    "Resource lock"
   ],
   "a": 0,
   "x": "Service Health reports incidents and maintenance for your resources."
  },
  {
   "d": 3,
   "s": "3.4",
   "t": "A team wants [[recommendations to reduce cost]], such as [[resizing underused VMs]].",
   "o": [
    "Azure Advisor",
    "Azure Monitor alerts",
    "Service Health",
    "Application Insights"
   ],
   "a": 0,
   "x": "Advisor gives cost, security, reliability and performance recommendations."
  }
 ]
};
