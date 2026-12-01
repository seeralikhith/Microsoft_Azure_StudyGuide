module.exports = {
cards: [
 {d:1,s:"1.1",t:"Fairness",a:"Responsible AI principle: AI systems should treat all people fairly and not discriminate between groups."},
 {d:1,s:"1.1",t:"Reliability and safety",a:"Responsible AI principle: AI should perform consistently and safely, including in unexpected conditions."},
 {d:1,s:"1.1",t:"Privacy and security",a:"Responsible AI principle: AI should protect personal data and resist attacks."},
 {d:1,s:"1.1",t:"Inclusiveness",a:"Responsible AI principle: AI should empower and engage everyone, including people with disabilities."},
 {d:1,s:"1.1",t:"Transparency",a:"Responsible AI principle: people should understand how an AI system works, its purpose and its limits."},
 {d:1,s:"1.1",t:"Accountability",a:"Responsible AI principle: people and organizations remain responsible for how AI systems behave."},
 {d:1,s:"1.1",t:"Hallucination",a:"A confident but false or unsupported answer from a generative model."},
 {d:1,s:"1.1",t:"Jailbreak",a:"An attempt to trick a model into ignoring its rules and producing restricted content."},
 {d:1,s:"1.1",t:"Prompt injection",a:"Malicious instructions hidden in input or retrieved content that try to override the system message."},
 {d:1,s:"1.1",t:"Content filters (guardrails)",a:"Safety system that detects and blocks harmful categories such as hate, violence, sexual and self-harm content in prompts and outputs."},
 {d:1,s:"1.1",t:"Red teaming",a:"Deliberately probing an AI system for harms and weaknesses before release."},
 {d:1,s:"1.1",t:"Identify, measure, mitigate, operate",a:"The responsible generative AI process: find harms, evaluate them, reduce them in layers, then monitor in production."},
 {d:1,s:"1.2",t:"Token",a:"A unit of text a model processes, roughly four characters of English; usage is measured in tokens."},
 {d:1,s:"1.2",t:"Embedding",a:"A vector of numbers representing meaning; similar items have nearby vectors."},
 {d:1,s:"1.2",t:"Transformer",a:"The neural network architecture behind modern language models, using attention to relate tokens to each other."},
 {d:1,s:"1.2",t:"Attention",a:"The transformer mechanism that weighs how relevant each token is to the others in context."},
 {d:1,s:"1.2",t:"Context window",a:"The maximum number of tokens a model can consider at once, prompt and response combined."},
 {d:1,s:"1.2",t:"Large vs small language model",a:"LLMs are broadly capable but costlier; SLMs such as Phi are smaller, cheaper and faster for focused tasks."},
 {d:1,s:"1.2",t:"Multimodal model",a:"A model that accepts or produces more than one type of data, such as text plus images or audio."},
 {d:1,s:"1.2",t:"Reasoning model",a:"A model that spends extra computation working through steps before answering, for complex problems."},
 {d:1,s:"1.2",t:"Model catalog",a:"The Foundry collection of models from Microsoft, OpenAI and other providers, with benchmarks and deployment options."},
 {d:1,s:"1.2",t:"Global Standard deployment",a:"Pay-per-token deployment that routes requests to available capacity worldwide."},
 {d:1,s:"1.2",t:"Data Zone deployment",a:"Pay-per-token deployment that keeps processing within a geographic zone such as the EU or US."},
 {d:1,s:"1.2",t:"Provisioned throughput",a:"Reserved model capacity, measured in provisioned throughput units, for predictable volume and latency."},
 {d:1,s:"1.2",t:"Batch deployment",a:"Asynchronous processing of large request files at lower cost."},
 {d:1,s:"1.2",t:"Temperature",a:"Controls randomness: lower values give focused, repeatable output; higher values give more varied output."},
 {d:1,s:"1.2",t:"Top P",a:"Limits generation to the smallest set of likely tokens whose probabilities add up to P."},
 {d:1,s:"1.2",t:"Max tokens",a:"The maximum length of the model's response."},
 {d:1,s:"1.2",t:"System message",a:"Instructions that set the model's role, rules, tone and output format for a conversation."},
 {d:1,s:"1.3",t:"Generative AI",a:"AI that creates new content (text, images, code, audio) from prompts."},
 {d:1,s:"1.3",t:"Agentic AI",a:"AI agents that pursue goals by planning, using tools and taking actions, not only answering."},
 {d:1,s:"1.3",t:"Key phrase extraction",a:"Identifies the main talking points in a text."},
 {d:1,s:"1.3",t:"Entity detection",a:"Finds named entities such as people, places, organizations and dates, with categories."},
 {d:1,s:"1.3",t:"Sentiment analysis",a:"Classifies text as positive, negative, neutral or mixed, with confidence scores."},
 {d:1,s:"1.3",t:"Summarization",a:"Shortens text: extractive picks key sentences, abstractive writes new ones."},
 {d:1,s:"1.3",t:"PII detection",a:"Finds personal information such as phone numbers and emails, and can redact it."},
 {d:1,s:"1.3",t:"Speech recognition",a:"Converting spoken audio into text (speech to text)."},
 {d:1,s:"1.3",t:"Speech synthesis",a:"Converting text into natural-sounding spoken audio (text to speech)."},
 {d:1,s:"1.3",t:"Image classification",a:"Assigns a label to a whole image."},
 {d:1,s:"1.3",t:"Object detection",a:"Finds objects in an image and returns a label and bounding box for each."},
 {d:1,s:"1.3",t:"OCR",a:"Optical character recognition: reading printed or handwritten text from images and documents."},
 {d:1,s:"1.3",t:"Image generation",a:"Creating new images from text prompts with a generative model."},
 {d:1,s:"1.3",t:"Information extraction",a:"Pulling structured fields (names, totals, dates) out of text, documents, images, audio or video."},
 {d:2,s:"2.1",t:"Microsoft Foundry",a:"Microsoft's platform for building AI apps and agents: models, playgrounds, agents, evaluation and safety in projects."},
 {d:2,s:"2.1",t:"Foundry project",a:"A workspace in Foundry that holds deployments, agents, data connections and evaluations for one solution."},
 {d:2,s:"2.1",t:"Chat playground",a:"Foundry portal tool for testing a deployed model with system and user prompts before writing code."},
 {d:2,s:"2.1",t:"Deployment name",a:"The name you give a model deployment; client code uses it to call that model."},
 {d:2,s:"2.1",t:"Foundry SDK",a:"Client libraries (such as azure-ai-projects for Python) for working with Foundry projects, models and agents in code."},
 {d:2,s:"2.1",t:"Few-shot prompting",a:"Including a few example inputs and ideal outputs in a prompt to show the model what you want."},
 {d:2,s:"2.1",t:"Grounding",a:"Giving the model relevant source content and telling it to answer from that content, reducing made-up answers."},
 {d:2,s:"2.1",t:"Agent",a:"A model plus instructions plus tools that can carry on a conversation and take actions to complete tasks."},
 {d:2,s:"2.1",t:"Agent instructions",a:"The agent's system prompt: its goal, behavior, tone and limits."},
 {d:2,s:"2.1",t:"Knowledge tools",a:"Agent tools that ground answers in data, such as file search over uploaded files, web search grounding or Azure AI Search."},
 {d:2,s:"2.1",t:"Action tools",a:"Agent tools that do things: code interpreter, functions and OpenAPI-defined APIs."},
 {d:2,s:"2.1",t:"Thread and run",a:"A thread (conversation) stores messages; a run is the agent processing it, calling tools and replying."},
 {d:2,s:"2.1",t:"DefaultAzureCredential",a:"Azure Identity class that signs in with Microsoft Entra ID using whatever credential is available, avoiding hard-coded keys."},
 {d:2,s:"2.2",t:"Azure Language in Foundry Tools",a:"Prebuilt text analysis: sentiment, key phrases, entities, PII, summarization and language detection."},
 {d:2,s:"2.2",t:"Azure Speech in Foundry Tools",a:"Speech to text, text to speech, speech translation and voice features."},
 {d:2,s:"2.2",t:"Neural voice",a:"A natural-sounding synthetic voice used for text to speech."},
 {d:2,s:"2.2",t:"SSML",a:"Speech Synthesis Markup Language: controls pronunciation, pauses, pitch, rate and style in text to speech."},
 {d:2,s:"2.2",t:"Speech translation",a:"Translating spoken audio into text or speech in another language."},
 {d:2,s:"2.2",t:"Audio-capable multimodal model",a:"A model that accepts spoken input (and may reply with audio) to answer spoken prompts directly."},
 {d:2,s:"2.2",t:"TextAnalyticsClient",a:"Python client for Azure Language with methods like analyze_sentiment and extract_key_phrases."},
 {d:2,s:"2.3",t:"Vision input",a:"Sending an image in a prompt so a multimodal model can describe it or answer questions about it."},
 {d:2,s:"2.3",t:"Image-generation model",a:"A generative model that creates images from text prompts, subject to content filters."},
 {d:2,s:"2.3",t:"Azure Vision in Foundry Tools",a:"Prebuilt image analysis: captions, tags, objects, people and OCR (Read)."},
 {d:2,s:"2.3",t:"Read (OCR) feature",a:"Azure Vision feature that extracts printed and handwritten text with locations."},
 {d:2,s:"2.3",t:"Face detection vs recognition",a:"Detection finds faces; recognition identifies who they are and is a restricted, Limited Access capability."},
 {d:2,s:"2.3",t:"Bounding box",a:"The rectangle coordinates that show where a detected object or text is in an image."},
 {d:2,s:"2.4",t:"Azure Content Understanding",a:"Foundry Tools service that extracts structured information from documents, images, audio and video."},
 {d:2,s:"2.4",t:"Analyzer",a:"A Content Understanding configuration defining which fields to extract from a type of content."},
 {d:2,s:"2.4",t:"Field schema",a:"The list of fields an analyzer extracts, each with a name, type and description."},
 {d:2,s:"2.4",t:"Extract, generate, classify",a:"Field methods: extract values present in content, generate values such as summaries, or classify into categories."},
 {d:2,s:"2.4",t:"Confidence score",a:"How sure the service is about an extracted value; low scores should go to human review."},
 {d:2,s:"2.4",t:"Asynchronous analysis",a:"Submit content for analysis, then poll an operation URL until the result is ready."}
],
qs: [
 {d:1,s:"1.1",q:"A loan-approval model approves fewer applicants from one ethnic group with the same financial profile. Which responsible AI principle is violated?",o:["Transparency","Fairness","Inclusiveness","Reliability and safety"],a:[1],x:"Fairness means treating people equitably and not discriminating between groups."},
 {d:1,s:"1.1",q:"An app tells users they're chatting with an AI and explains what it can't do. Which principle does this support?",o:["Transparency","Accountability","Privacy and security","Fairness"],a:[0],x:"Transparency is helping people understand the system, its purpose and its limits."},
 {d:1,s:"1.1",q:"A speech app is designed to work well for people with speech impairments and different accents. Which principle?",o:["Inclusiveness","Fairness","Reliability and safety","Accountability"],a:[0],x:"Inclusiveness means designing AI that empowers everyone, including people with disabilities."},
 {d:1,s:"1.1",q:"An organization requires human review and a named owner for every AI system decision process. Which principle?",o:["Accountability","Transparency","Inclusiveness","Privacy and security"],a:[0],x:"Accountability keeps people responsible for AI systems and their outcomes."},
 {d:1,s:"1.1",q:"A medical triage model is tested extensively against rare and unusual cases before release. Which principle?",o:["Reliability and safety","Fairness","Transparency","Inclusiveness"],a:[0],x:"Reliability and safety means performing consistently and safely, even in unexpected conditions."},
 {d:1,s:"1.1",q:"A user writes a prompt designed to make the model ignore its rules and produce restricted content. What is this?",o:["A jailbreak attempt","Grounding","Few-shot prompting","Summarization"],a:[0],x:"Jailbreaks try to bypass a model's safety rules; content filters and system messages help defend against them."},
 {d:1,s:"1.1",q:"Which TWO measures help reduce harmful or inaccurate generative AI output?",o:["Content filters (guardrails)","Grounding answers in trusted data","Raising the temperature","Removing the system message"],a:[0,1],x:"Safety systems filter harmful content; grounding reduces ungrounded answers. Higher temperature increases randomness."},
 {d:1,s:"1.2",q:"What is a token in a language model?",o:["A unit of text the model processes","An authentication key","A model deployment","A content filter category"],a:[0],x:"Models process and bill text in tokens, roughly four characters of English each."},
 {d:1,s:"1.2",q:"You need consistent, factual answers to policy questions. How should you set temperature?",o:["Low, such as 0–0.3","High, such as 1.5","It has no effect","Set it to the max tokens value"],a:[0],x:"Low temperature makes output more focused and repeatable."},
 {d:1,s:"1.2",q:"A long document plus your question exceeds the model's limit. Which property is the constraint?",o:["The context window","Temperature","Top P","The deployment type"],a:[0],x:"The context window caps the total tokens of prompt and response."},
 {d:1,s:"1.2",q:"Your app has steady, high request volume and needs consistent latency. Which deployment type fits?",o:["Provisioned throughput","Global Standard","Batch","Standard with no quota"],a:[0],x:"Provisioned throughput reserves capacity for predictable volume and latency."},
 {d:1,s:"1.2",q:"Customer data must be processed within the European Union, with more capacity than a single region offers. Which deployment type?",o:["Data Zone (EU)","Global Standard","Batch","Provisioned in any region"],a:[0],x:"Data Zone deployments keep processing within a geographic zone such as the EU."},
 {d:1,s:"1.2",q:"You must summarize 2 million archived documents overnight at the lowest cost. Which deployment type?",o:["Batch","Provisioned throughput","Standard regional for real-time","Data Zone"],a:[0],x:"Batch processes large asynchronous workloads at lower cost."},
 {d:1,s:"1.2",q:"A task needs careful multi-step problem solving, such as a complex scheduling puzzle. Which kind of model fits best?",o:["A reasoning model","An embedding model","A speech model","An image-generation model"],a:[0],x:"Reasoning models spend extra computation working through steps before answering."},
 {d:1,s:"1.2",q:"Which TWO statements describe how generative language models work?",o:["They use the transformer architecture with attention","They predict the next token based on context","They look answers up in a database by default","They only work with images"],a:[0,1],x:"Transformers use attention to model context and generate output token by token."},
 {d:1,s:"1.2",q:"You need to convert product descriptions into vectors for semantic search. Which model type?",o:["An embedding model","A chat model","An image-generation model","A speech synthesis model"],a:[0],x:"Embedding models return vectors that capture meaning."},
 {d:1,s:"1.2",q:"A small on-device assistant needs a cheap, fast model for simple, focused tasks. What should you consider?",o:["A small language model such as Phi","The largest available reasoning model","An image model","A speech translation model"],a:[0],x:"Small language models trade breadth for lower cost and latency."},
 {d:1,s:"1.3",q:"A company wants to know whether product reviews are positive or negative. Which workload?",o:["Sentiment analysis","Object detection","Speech synthesis","Image generation"],a:[0],x:"Sentiment analysis classifies opinion in text."},
 {d:1,s:"1.3",q:"An assistant must book meetings by checking calendars and sending invites on the user's behalf. Which workload?",o:["Agentic AI","Key phrase extraction","OCR","Image classification"],a:[0],x:"Agents plan and use tools to take actions, not just answer."},
 {d:1,s:"1.3",q:"You need to find where each product appears on shelf photos, with its position. Which workload?",o:["Object detection","Image classification","Sentiment analysis","Summarization"],a:[0],x:"Object detection returns labels plus bounding boxes; classification labels only the whole image."},
 {d:1,s:"1.3",q:"Call recordings must be turned into searchable text. Which workload?",o:["Speech recognition","Speech synthesis","Image generation","Entity detection"],a:[0],x:"Speech recognition converts speech to text."},
 {d:1,s:"1.3",q:"Emails must be scanned for people, organizations and dates mentioned in them. Which technique?",o:["Entity detection","Sentiment analysis","Speech synthesis","Object detection"],a:[0],x:"Entity detection (NER) finds and categorizes named items in text."},
 {d:1,s:"1.3",q:"Which TWO are text analysis techniques?",o:["Key phrase extraction","Summarization","Object detection","Speech synthesis"],a:[0,1],x:"Key phrases and summarization analyze text; the others are vision and speech workloads."},
 {d:1,s:"1.3",q:"Scanned receipts must become records with merchant, date and total fields. Which workload?",o:["Information extraction","Image generation","Speech recognition","Sentiment analysis"],a:[0],x:"Information extraction maps content into structured fields."},
 {d:2,s:"2.1",q:"Where do you quickly test a deployed model's behavior with different system messages before writing code?",o:["The chat playground in the Foundry portal","Azure Monitor","Azure Policy","A content filter"],a:[0],x:"The chat playground lets you try prompts and parameters, then view sample code."},
 {d:2,s:"2.1",q:"Your code calls a model deployed as 'support-chat' that's based on a GPT model. What do you pass as the model in the API call?",o:["The deployment name, support-chat","The model family name only","The project name","The resource group name"],a:[0],x:"API calls target your deployment name."},
 {d:2,s:"2.1",q:"Answers must follow a strict JSON shape with name and price fields. What is the most effective prompt technique?",o:["Specify the format in the system message and show an example","Raise the temperature","Shorten the user prompt","Remove the system message"],a:[0],x:"Explicit format instructions plus an example (few-shot) produce consistent structure."},
 {d:2,s:"2.1",q:"A support bot invents return policies. What best reduces this?",o:["Ground it with the real policy text and instruct it to answer only from that context","Increase max tokens","Use a larger temperature","Add more emojis to the prompt"],a:[0],x:"Grounding with trusted content reduces hallucinations."},
 {d:2,s:"2.1",q:"Which TWO parts, along with a model, define a Foundry agent?",o:["Instructions","Tools","A storage redundancy setting","A DNS zone"],a:[0,1],x:"An agent is a model plus instructions plus tools."},
 {d:2,s:"2.1",q:"An agent must answer questions from a set of uploaded PDF manuals. Which tool should you add?",o:["A file search (knowledge) tool over the manuals","Code interpreter only","Image generation","Speech synthesis"],a:[0],x:"Knowledge tools such as file search ground answers in your documents."},
 {d:2,s:"2.1",q:"An agent must calculate statistics from an uploaded CSV file. Which tool helps most?",o:["Code interpreter","Web search grounding","Speech to text","A content filter"],a:[0],x:"Code interpreter runs code in a sandbox to analyze data."},
 {d:2,s:"2.1",q:"Your client app should authenticate to a Foundry project without storing keys in code. What should it use?",o:["Microsoft Entra ID, for example DefaultAzureCredential","A key pasted into the source file","Anonymous access","A shared password in a config file in Git"],a:[0],x:"Entra ID authentication avoids embedding secrets."},
 {d:2,s:"2.1",q:"In the agent model, what stores the history of messages between a user and an agent?",o:["A thread (conversation)","A deployment","An analyzer","A content filter"],a:[0],x:"Threads hold messages; runs process them."},
 {d:2,s:"2.1",q:"An agent needs to call your company's order-status REST API. Which tool type fits?",o:["An OpenAPI or function tool","File search","Image generation","Speech translation"],a:[0],x:"Action tools such as OpenAPI definitions or functions let agents call APIs."},
 {d:2,s:"2.2",q:"An app must return sentiment and confidence scores for thousands of reviews in a consistent structure. Which option fits best?",o:["Azure Language in Foundry Tools","Azure Speech","An image-generation model","Azure Vision"],a:[0],x:"Azure Language provides prebuilt, structured text analysis."},
 {d:2,s:"2.2",q:"A kiosk must read order confirmations aloud in a natural voice. Which capability?",o:["Text to speech with Azure Speech","Speech to text","Key phrase extraction","OCR"],a:[0],x:"Text to speech (speech synthesis) produces spoken audio."},
 {d:2,s:"2.2",q:"You need to control pauses and pronunciation of product names in synthesized speech. What should you use?",o:["SSML","Top P","Few-shot prompting","A vector index"],a:[0],x:"SSML controls how text is spoken."},
 {d:2,s:"2.2",q:"Users should be able to ask a question out loud and get an answer from a deployed model without a separate transcription step. What should you use?",o:["A multimodal model that accepts audio input","An embedding model","Azure Vision Read","A text-only model with no audio support"],a:[0],x:"Audio-capable multimodal models can respond to spoken prompts directly."},
 {d:2,s:"2.2",q:"Which Python method returns sentiment for a list of documents with Azure Language?",o:["TextAnalyticsClient.analyze_sentiment","SpeechRecognizer.recognize_once_async","ImageAnalysisClient.analyze","SpeechSynthesizer.speak_text_async"],a:[0],x:"analyze_sentiment on TextAnalyticsClient returns sentiment and confidence scores."},
 {d:2,s:"2.2",q:"A conference wants live captions of a speaker translated into Spanish. Which capability?",o:["Speech translation","Sentiment analysis","Image generation","Entity linking"],a:[0],x:"Speech translation converts spoken audio into another language."},
 {d:2,s:"2.2",q:"Which TWO are features of Azure Speech in Foundry Tools?",o:["Speech to text","Text to speech with neural voices","Object detection","Invoice field extraction"],a:[0,1],x:"Speech covers recognition, synthesis and translation."},
 {d:2,s:"2.3",q:"An app must answer 'Is this returned bike damaged?' from a customer photo. What's the simplest approach?",o:["Send the image with the question to a multimodal model","Use speech synthesis","Use key phrase extraction","Use an embedding model only"],a:[0],x:"Multimodal models can interpret images included in prompts."},
 {d:2,s:"2.3",q:"Marketing needs new illustrations created from text descriptions. Which model type?",o:["An image-generation model","An OCR model","A sentiment model","A speech model"],a:[0],x:"Image-generation models create new images from prompts."},
 {d:2,s:"2.3",q:"You need to read handwritten text from scanned notes with its positions. Which Azure Vision feature?",o:["Read (OCR)","Caption","Tags","Face detection"],a:[0],x:"The Read feature extracts printed and handwritten text with locations."},
 {d:2,s:"2.3",q:"Which statement about face capabilities is correct?",o:["Face identification is a restricted (Limited Access) capability","Face identification is open to everyone with no review","Face detection always identifies the person","Face features are part of speech services"],a:[0],x:"Detecting faces differs from identifying people; identification requires approval."},
 {d:2,s:"2.3",q:"Which TWO results does object detection return?",o:["A label for each object","A bounding box for each object","A spoken description","A sentiment score"],a:[0,1],x:"Object detection returns what each object is and where it is."},
 {d:2,s:"2.3",q:"You want a one-sentence description of every image in a catalog using a prebuilt API. Which feature?",o:["Azure Vision captioning","Speech recognition","Entity detection","Batch deployment"],a:[0],x:"Captioning describes the image in a sentence."},
 {d:2,s:"2.4",q:"Accounts payable wants invoice number, vendor, total and due date pulled from PDF invoices. Which service?",o:["Azure Content Understanding","Azure Speech","Azure Vision captioning","An image-generation model"],a:[0],x:"Content Understanding extracts structured fields from documents."},
 {d:2,s:"2.4",q:"In Content Understanding, what defines which values an analyzer returns?",o:["Its field schema","The temperature setting","The deployment type","A DNS record"],a:[0],x:"The field schema lists fields with names, types and descriptions."},
 {d:2,s:"2.4",q:"A call center wants a transcript, summary and customer sentiment from each recorded call. What should you use?",o:["Content Understanding with an audio analyzer","Azure Vision Read","An embedding model","Image generation"],a:[0],x:"Content Understanding analyzes audio, producing transcripts and generated fields."},
 {d:2,s:"2.4",q:"Extraction accuracy for a field is poor. What should you try first?",o:["Improve the field's description so it's clearer and more specific","Raise the temperature","Switch to speech synthesis","Remove the field schema"],a:[0],x:"Field descriptions act as instructions for extraction."},
 {d:2,s:"2.4",q:"How do apps typically get Content Understanding results?",o:["Submit content, then poll the operation until it completes","Results are returned instantly in the same request every time","By reading a DNS record","Through speech synthesis"],a:[0],x:"Analysis is asynchronous: submit, then poll the operation location."},
 {d:2,s:"2.4",q:"Which TWO content types can Content Understanding analyze?",o:["Video","Documents and forms","DNS zones","Virtual networks"],a:[0,1],x:"It handles documents, images, audio and video."},
 {d:2,s:"2.4",q:"Some extracted totals have low confidence scores. What's the responsible approach?",o:["Send low-confidence results to a person for review","Ignore confidence scores","Delete the documents","Increase max tokens"],a:[0],x:"Human review of uncertain results supports reliability and accountability."}
],
 scen: [
  {
   "d": 1,
   "s": "1.1",
   "t": "A hiring model [[scores women lower]] than men with [[identical experience]].",
   "o": [
    "Fairness",
    "Transparency",
    "Inclusiveness",
    "Accountability"
   ],
   "a": 0,
   "x": "Unequal outcomes between groups break fairness."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "A chatbot [[tells users it's an AI]] and [[explains its limits]].",
   "o": [
    "Transparency",
    "Fairness",
    "Reliability and safety",
    "Privacy and security"
   ],
   "a": 0,
   "x": "Explaining what the system is and does is transparency."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "A voice app is designed for people with [[different accents and speech impairments]].",
   "o": [
    "Inclusiveness",
    "Fairness",
    "Accountability",
    "Transparency"
   ],
   "a": 0,
   "x": "Designing for everyone is inclusiveness."
  },
  {
   "d": 1,
   "s": "1.1",
   "t": "The team [[red-teams]] the model to [[find harmful outputs before release]].",
   "o": [
    "Identify and measure harms",
    "Operate",
    "Fine-tuning",
    "Grounding"
   ],
   "a": 0,
   "x": "Red-teaming identifies and measures potential harms."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Answers to [[compliance questions]] must be [[consistent and factual]].",
   "o": [
    "Lower the temperature",
    "Raise the temperature",
    "Raise max tokens",
    "Remove the system message"
   ],
   "a": 0,
   "x": "Low temperature gives focused, repeatable output."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "[[Customer data must be processed in the EU]], with more capacity than one region.",
   "o": [
    "Data Zone deployment",
    "Global Standard deployment",
    "Batch deployment",
    "Provisioned in any region"
   ],
   "a": 0,
   "x": "Data Zone keeps processing inside the zone."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "An app has [[steady, high volume]] and needs [[predictable latency]].",
   "o": [
    "Provisioned throughput",
    "Global Standard",
    "Batch",
    "Free tier"
   ],
   "a": 0,
   "x": "Provisioned throughput reserves capacity."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "Product descriptions must become [[vectors for semantic search]].",
   "o": [
    "An embedding model",
    "An image model",
    "A speech model",
    "A reasoning model"
   ],
   "a": 0,
   "x": "Embedding models return vectors."
  },
  {
   "d": 1,
   "s": "1.2",
   "t": "A [[long contract plus the question]] is too big for the model to accept.",
   "o": [
    "The context window limit",
    "Temperature",
    "Top P",
    "The deployment type"
   ],
   "a": 0,
   "x": "The context window caps tokens in prompt and response."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "An assistant must [[book meetings by checking calendars]] and [[sending invites]].",
   "o": [
    "Agentic AI",
    "Sentiment analysis",
    "OCR",
    "Image classification"
   ],
   "a": 0,
   "x": "Planning and acting with tools is agentic AI."
  },
  {
   "d": 1,
   "s": "1.3",
   "t": "Shelf photos must show [[where each product is]], with a box around it.",
   "o": [
    "Object detection",
    "Image classification",
    "Speech recognition",
    "Summarization"
   ],
   "a": 0,
   "x": "Object detection returns labels and bounding boxes."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "A bot [[invents return policies]]. The fix is to supply the [[real policy text]] and answer only from it.",
   "o": [
    "Grounding",
    "Raising temperature",
    "Batch deployment",
    "Speech synthesis"
   ],
   "a": 0,
   "x": "Grounding reduces made-up answers."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Replies must follow an [[exact JSON format]]; the prompt includes [[two example outputs]].",
   "o": [
    "Few-shot prompting",
    "Zero-shot prompting",
    "Fine-tuning",
    "Embedding"
   ],
   "a": 0,
   "x": "Examples in the prompt are few-shot prompting."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "An agent must [[calculate totals from an uploaded spreadsheet]].",
   "o": [
    "Code interpreter tool",
    "File search tool",
    "Web grounding",
    "Speech synthesis"
   ],
   "a": 0,
   "x": "Code interpreter runs code over files."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "An agent must answer from [[a set of uploaded PDF manuals]].",
   "o": [
    "File search (knowledge) tool",
    "Code interpreter",
    "Image generation",
    "Translator"
   ],
   "a": 0,
   "x": "File search grounds answers in your files."
  },
  {
   "d": 2,
   "s": "2.1",
   "t": "Client code should sign in to Foundry [[without storing keys in code]].",
   "o": [
    "Microsoft Entra ID (DefaultAzureCredential)",
    "An API key in the source file",
    "Anonymous access",
    "A shared password"
   ],
   "a": 0,
   "x": "Entra ID authentication avoids embedded secrets."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Reviews need [[sentiment scores in a consistent structure]] at scale.",
   "o": [
    "Azure Language",
    "Azure Speech",
    "Azure Vision",
    "An image model"
   ],
   "a": 0,
   "x": "Azure Language returns structured sentiment."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "A kiosk must [[read text aloud in a natural voice]] and [[control pronunciation]].",
   "o": [
    "Text to speech with SSML",
    "Speech to text",
    "Key phrase extraction",
    "OCR"
   ],
   "a": 0,
   "x": "Text to speech uses SSML for pronunciation and pauses."
  },
  {
   "d": 2,
   "s": "2.2",
   "t": "Live captions must be [[translated from English speech into Spanish]].",
   "o": [
    "Speech translation",
    "Sentiment analysis",
    "Text to speech only",
    "Entity recognition"
   ],
   "a": 0,
   "x": "Speech translation converts spoken language."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "An app must answer [[“Is this returned bike damaged?”]] from a [[customer photo]].",
   "o": [
    "Send the image to a multimodal model",
    "Use speech to text",
    "Use key phrase extraction",
    "Use an embedding model only"
   ],
   "a": 0,
   "x": "Multimodal models answer questions about images."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "Scanned notes need their [[handwritten text extracted]] with positions.",
   "o": [
    "Azure Vision Read (OCR)",
    "Image generation",
    "Face detection",
    "Azure Speech"
   ],
   "a": 0,
   "x": "The Read feature extracts printed and handwritten text."
  },
  {
   "d": 2,
   "s": "2.3",
   "t": "An app wants to [[identify who a person is]] from their face.",
   "o": [
    "Face identification, a Limited Access feature",
    "Image captioning",
    "Object detection",
    "Any open API with no approval"
   ],
   "a": 0,
   "x": "Face identification requires approval."
  },
  {
   "d": 2,
   "s": "2.4",
   "t": "Accounts payable needs [[invoice number, vendor and total]] from [[PDF invoices]].",
   "o": [
    "Content Understanding or Document Intelligence",
    "Azure Speech",
    "Image generation",
    "Azure Translator"
   ],
   "a": 0,
   "x": "Extraction services turn documents into fields."
  },
  {
   "d": 2,
   "s": "2.4",
   "t": "A call center wants a [[transcript, summary and sentiment]] from [[each recorded call]].",
   "o": [
    "Content Understanding with an audio analyzer",
    "Azure Vision",
    "An embedding model",
    "Image generation"
   ],
   "a": 0,
   "x": "Content Understanding analyzes audio into generated fields."
  },
  {
   "d": 2,
   "s": "2.4",
   "t": "Some extracted totals have [[low confidence scores]].",
   "o": [
    "Route them to a person for review",
    "Ignore the scores",
    "Delete the documents",
    "Raise the temperature"
   ],
   "a": 0,
   "x": "Human review of uncertain results supports reliability and accountability."
  }
 ]
};
