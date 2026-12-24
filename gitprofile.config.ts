// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'opkwisdom', // Your GitHub org/user name. (This is the only required config)
  },
  base: '/',
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: 'Github Projects',
      mode: 'manual', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'stars', // Sort projects by 'stars' or 'updated'
        limit: 8, // How many projects to display.
        exclude: {
          forks: false, // Forked projects will not be displayed if set to true.
          projects: [], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: ['opkwisdom/MAGE', 'opkwisdom/ConvX', 'opkwisdom/rag-dataset', 'opkwisdom/IR-REPO', 'opkwisdom/NIE-for-Improving-Children-Reading-Comprehension-Skills', 'opkwisdom/24-1-DA'],
      },
    },
    external: {},
  },
  seo: { title: 'Portfolio of Junho Han', description: 'NLP/IR researcher at SKKU', imageURL: '' },
  social: {
    linkedin: 'junho-han',
    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '', // example: 'pewdiepie'
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '', // example: '1/jeff-atwood'
    discord: '',
    telegram: '',
    website: '',
    phone: '',
    email: 'hjunho2357@gmail.com',
  },
  resume: {
    fileUrl:
      '', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    'Information Retrieval',
    'RAG',
    'Re-ranking',
    'PyTorch',
    'Git',
    'Docker',
    'C',
    'C++',
    'Python',
  ],
  experiences: [
    {
      company: 'NAVER',
      position: 'Research Intern, KGR Team',
      from: 'July 2026',
      to: 'October 2026',
      companyLink: 'https://www.navercorp.com',
    },
  ],
  certifications: [
    {
      name: '',
      body: '',
      year: '',
      link: '',
    },
  ],
  educations: [
    {
      institution: 'Sungkyunkwan University',
      degree: 'Combined M.S.-Ph.D. Student, NLPLAB',
      from: '2025',
      to: 'Present',
    },
    {
      institution: 'Sungkyunkwan University',
      degree: "Bachelor's Degree, Double Major in Statistics & Computer Science and Engineering",
      from: '2019',
      to: '2025',
    },
  ],
  publications: [
    {
      title: 'MAGE: Utility-Aware Re-ranking via Marginal Gain Estimator',
      conferenceName: 'WSDM 2027 Findings',
      authors: 'Junho Han, Minjun Choi, Keunha Kim and Youngjoong Ko',
      link: 'https://github.com/opkwisdom/MAGE',
      description:
        "Retrieval-Augmented Generation (RAG) grounds large language models (LLMs) in retrieved documents. However, retrieval relevance often differs from generation utility. Multi-stage pipelines add re-rankers to refine the initial ranking, but most cross-encoder re-rankers are trained to model query–document relevance. They do not model whether a document helps the LLM generate a correct answer. We introduce MAGE, a utility-based re-ranker that estimates each document's marginal gain, which is how much it improves the LLM's answer generation. MAGE predicts this signal from the LLM's hidden states via a lightweight module, the Contribution-Aware Former (CA-Former), and leaves the LLM frozen. Across three multi-hop QA benchmarks and three frozen readers, MAGE attains the best average F1, and the advantage holds under two unseen first-stage retrievers. Our analysis shows that these gains do not come from retrieving the answer more often, and cautions that containment-style retrieval metrics can mislead QA evaluation.",
    },
    {
      title: 'ConvX: A Lightweight Converter to Bridge Indexed Dense Representations and Large Language Models for Retrieval-Augmented Generation',
      conferenceName: 'ACL 2026 Findings',
      authors: 'Bonggeun Choi, Keunha Kim, Junho Han and Youngjoong Ko',
      link: 'https://aclanthology.org/2026.findings-acl.1823/',
      description:
        'Retrieval-Augmented Generation (RAG) has significantly advanced open-domain question answering systems by incorporating external knowledge into large language models. Despite its effectiveness, existing RAG pipelines suffer from critical efficiency limitations. In particular, modern transformer-based generators exhibit quadratic or higher computational complexity with respect to input sequence length and hidden dimensionality, leading to substantial inference latency as model scales and contextual inputs increase. This issue is exacerbated in RAG settings, where retrieved contexts substantially expand the input prompt. To alleviate this challenge, we propose an effective compression-based RAG framework, ConvX, that directly leverages indexed dense representations produced by a retriever, entirely substituting to long text contexts. Our approach expands a single dense representation into a fixed number of memory slots using a lightweight converter to provide rich lexical information. This design enables efficient knowledge integration while significantly reducing input length and computational overhead. Empirical evaluations demonstrate that the proposed model achieves competitive performances compared to the existing state-of-the-art model that uses a large ad-hoc context compressor, while offering substantially improved inference efficiency.',
    },
    {
      title: 'Korean Paper Based Retrieval Augmented Generation Dataset',
      journalName: 'KIISE 2026',
      authors: 'Junho Han, Minjun Choi, Keunha Kim and Youngjoong Ko',
      link: 'https://jok.kiise.or.kr/digital-library/106052',
      description:
        'Large language models (LLMs) trained on general domain data have limitations in specialized fields that are rich in information and technical terminology. Retrieval-augmented generation (RAG) improves answer accuracy and reliability by referencing external knowledge, making it particularly effective in specialized domains where pre-training data is scarce. However, there is a lack of public datasets for Korean specialized domains, highlighting the need for a dedicated retrieval-augmented generation dataset. This paper introduces a new Korean RAG dataset based on scientific and technical papers to support research in this area. We preprocessed existing document-query data to create a searchable corpus and extracted key phrases and key sentences suited for specialized applications. Additionally, we conducted a comprehensive quantitative evaluation of the dataset‘s quality. By reflecting the unique characteristics of scientific and technical papers, this dataset serves as a robust foundation for Korean RAG systems.',
    },
  ],
  // Display articles from your medium or dev account. (Optional)
  blog: {},
  googleAnalytics: {},
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: {},
  themeConfig: {
    defaultTheme: 'caramellatte',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: true,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: true,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'caramellatte',
      'abyss',
      'silk',
      'procyon',
    ],
  },

  // Optional Footer. Supports plain text or HTML.
  footer: `Made with <a 
      class="text-primary" href="https://github.com/arifszn/gitprofile"
      target="_blank"
      rel="noreferrer"
    >GitProfile</a> and ❤️`,

  enablePWA: true,
};

export default CONFIG;
