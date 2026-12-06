export const usaaWork = [
  {
    title: 'Agent frameworks',
    detail: 'Built a reusable MCP and tool-calling framework with Gemini, LangChain, and LangGraph. A paid-search pilot saved about 50% of the time spent on search-query and competitor-report workflows.',
  },
  {
    title: 'Call summarization',
    detail: 'Led a call summarization workflow processing about 250,000 transcripts per day. Built LLM-as-a-judge monitoring to score quality and catch malformed outputs early.',
  },
  {
    title: 'Document intelligence',
    detail: 'Designed a claims document classification and extraction system that reduced LLM calls by about 94%. Built a human review tool with Streamlit and AWS Textract.',
  },
];

export const experience = [
  {
    company: 'USAA',
    role: 'Data Scientist I',
    period: 'June 2024 – Present',
    tags: 'Agentic AI · LLM evaluation · Snowflake · AI governance',
    highlights: [
      ...usaaWork.map(({ detail }) => detail),
      'Built a natural-language analytics framework using Snowflake Intelligence, translating catalog metadata into semantic models and validating agent responses.',
      'Developed a model-agnostic evaluation framework for search and question answering with automated dataset generation. Tracked prompts, parameters, and metadata for reproducible transcript evaluations.',
      'Automated production monitoring and partnered with Engineering, Legal, Compliance, and Model Operations on risk documentation and operational handoff.',
    ],
  },
  {
    company: 'Abecedarian',
    role: 'Machine Learning Engineer',
    period: 'March 2024 – June 2024',
    tags: 'RAG · Google PaLM · Pinecone',
    highlights: [
      'Built a conversational AI instructor with document chunking, embeddings, and semantic search. Reduced response time by 90% and added guardrails to mitigate hallucinations.',
    ],
  },
  {
    company: 'Greenstand',
    role: 'Machine Learning Engineer',
    period: 'March 2024 – June 2024',
    tags: 'Computer vision · CVAT · AWS',
    highlights: [
      'Reduced image annotation time from 20 hours to one hour with a semi-automated multimodal pipeline integrating CVAT, S3, and Lambda.',
      'Contributed to Grounding DINO for zero-shot object detection and achieved 0.79 IoU on plant segmentation using DeepLabV3+ and MobileNetV3.',
    ],
  },
  {
    company: 'Raysecur',
    role: 'Machine Learning Engineer Intern',
    period: 'January 2023 – August 2023',
    tags: 'Computer vision · Airflow · SageMaker · MLflow',
    highlights: [
      'Fine-tuned MobileNetV3 for abnormal-item detection in terahertz images, achieving 97% accuracy and 0.95 recall.',
      'Built an Airflow image ingestion pipeline that reduced data maintenance time by 30%.',
      'Built a retrieval-based onboarding assistant with Hugging Face and LangChain using product manuals.',
    ],
  },
  {
    company: 'Qualcomm',
    role: 'Senior Software Engineer',
    period: 'July 2017 – February 2021',
    tags: 'Python · Test automation · ETL · NLP',
    highlights: [
      'Led a seven-person team building automation frameworks and ETL pipelines for engineering test data.',
      'Built an NLP chatbot module that cut query time from two minutes to ten seconds and validated the user experience through A/B testing.',
      'Designed reusable Python workflows for IoT chipset tests, reducing testing time by 25%.',
    ],
  },
  {
    company: 'National Institute of Technology Warangal',
    role: 'Research Assistant',
    period: 'July 2015 – June 2017',
    tags: 'Data science · Machine learning',
    highlights: [],
  },
];
