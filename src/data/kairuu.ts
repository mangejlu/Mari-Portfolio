/**
 * The Kairuu case study, word for word from Mari's reworked case study doc.
 *
 * Kept as data so the page can render it as interactive pieces. Don't add
 * claims here that aren't in the doc: anything the doc asks for but doesn't
 * supply yet is a `placeholder` on the page instead.
 */

export const kairuu = {
  overview: [
    'Teachers already have the knowledge and expertise needed to deliver meaningful lessons. However, organizing resources, preparing content, and keeping materials up to date can require significant time and effort.',
    'Kairuu is an AI-assisted educational platform designed to simplify this process by bringing document organization and learning resource creation into one place.',
    'Educators can upload existing materials, organize their content, and generate editable lesson plans, quizzes, flashcards, and assignments.',
    'As part of a five-person university startup team, I contributed to the product’s UX/UI design, visual identity, and front-end development.',
  ],

  challenge:
    'Design an approachable platform that helps educators work more efficiently without requiring advanced technical skills or giving up control of their content.',

  problem: {
    heading: 'When preparing a lesson becomes harder than teaching it',
    intro:
      'Educators often rely on multiple tools to store documents, organize resources, and create teaching materials. The fragmented workflow can make it difficult to find existing content, maintain consistency, and reuse materials across lessons. Our initial research highlighted three recurring challenges:',
    challenges: [
      {
        title: 'Fragmented content organization',
        body: 'Teaching materials are distributed across different locations, making previously created resources difficult to retrieve.',
        art: 'scattered',
      },
      {
        title: 'Time-consuming content creation',
        body: 'Turning existing knowledge into structured, professional-looking lessons requires additional work beyond the teaching itself.',
        art: 'time',
      },
      {
        title: 'Difficult content maintenance',
        body: 'When information changes, educators may need to manually update multiple resources that contain the same material.',
        art: 'updates',
      },
    ],
  },

  research: {
    intro:
      'To better understand the challenges of preparing and using educational materials, we conducted exploratory research with 5 participants, representing two sides of the learning experience: educators who create teaching materials and students who use them.',
    groups: [
      {
        key: 'educator',
        label: 'Educators',
        count: 3,
        body: 'Explored how teachers organize materials, prepare lessons, create assessments, and manage existing resources.',
      },
      {
        key: 'student',
        label: 'Students',
        count: 2,
        body: 'Explored how students learn independently and what they need from educational resources.',
      },
    ],
    note: 'The educator interviews were semi-structured and lasted approximately 30–45 minutes each.',
  },

  userTypes: [
    {
      name: 'Teachers',
      image: 'kairuu-persona-teacher',
      alt: 'A smiling teacher in glasses standing in front of a chalkboard.',
      body: 'Teachers who are developing their teaching practices, need additional support structuring lessons and creating professional educational materials.',
      needs: [
        'Simple tools for organizing teaching materials.',
        'Templates and guidance for creating lessons.',
        'Efficient ways to produce quizzes and assignments.',
        'Confidence in the quality of generated resources.',
      ],
    },
    {
      name: 'Independent Tutors',
      image: 'kairuu-persona-tutor',
      alt: 'Two people looking at sticky notes arranged on a dark board.',
      body: 'Educators who prepare personalized learning materials for individual students or smaller groups.',
      needs: [
        'Fast content creation.',
        'Reusable teaching resources.',
        'Flexibility to adapt materials to different students.',
        'A centralized place to manage their content.',
      ],
    },
    {
      name: 'Students',
      image: 'kairuu-persona-students',
      alt: 'A student holding a notebook, standing among classmates writing at their desks.',
      body: 'Students were included to understand how educational materials support independent learning. Their feedback informed the broader understanding of learning needs, importance of structured content and feedback. However, students are not currently established as direct users of the educator-facing MVP.',
      needs: [],
    },
  ],

  userTypesClose:
    'The research highlighted opportunities to simplify content organization, reduce repetitive preparation work, and support educators with AI-assisted creation while maintaining their control over the final materials.',

  hmw: 'How might we help educators organize and transform existing teaching materials into reusable learning resources while reducing manual effort?',

  /** Same wording as the FigJam wall picture; read out to screen readers. */
  insights: [
    {
      title: 'Finding content can be as difficult as creating it',
      body: 'Educators had trouble finding materials they’d already made. Sometimes they ended up recreating content instead of reusing it.',
    },
    {
      title: 'Content preparation requires significant effort',
      body: 'Educators knew what they wanted to teach. They struggled with the time it took to turn it into structured, presentable resources.',
    },
    {
      title: 'Updating materials creates repetitive work',
      body: 'A change to existing content can require multiple manual updates. Related resources may need updating too.',
    },
    {
      title: 'Students benefit from structure and feedback',
      body: 'Student interviews suggested that useful, well-structured materials matter. The amount of content isn’t the only thing that counts.',
    },
    {
      title: 'AI should assist rather than replace educators',
      body: 'The product should help educators generate content. Educators should still be able to review, correct, and customize the results.',
    },
  ],

  competition: {
    intro:
      'We examined products addressing different parts of the educator workflow, including Formswrite, Google Drive, Notion, Raindrop, and TheDrive.ai.',
    questions: [
      'How do existing products help users organize and retrieve content?',
      'How do AI-powered tools transform uploaded documents into new resources?',
      'How do these products support editing and reusing existing materials?',
    ],
    products: [
      { name: 'Formswrite', logo: 'formswrite', note: 'Very relevant because of its AI-assisted quiz and assessment creation capabilities.' },
      { name: 'Google Drive', logo: 'google-drive', note: 'A reference for familiar file organization.' },
      { name: 'Notion', logo: 'notion', note: 'Examples of flexible content structures and reusable templates.' },
      { name: 'Raindrop', logo: 'raindrop', note: 'An additional reference for content organization and AI-assisted file management.' },
      { name: 'TheDrive.ai', logo: 'thedrive', note: 'An additional reference for content organization and AI-assisted file management.' },
    ],
    opportunities: [
      'A simple upload experience that minimizes initial decisions.',
      'Familiar navigation and content organization.',
      'A guided workflow for generating educational resources.',
      'Editable AI-generated content.',
      'A centralized library supporting future retrieval and reuse.',
    ],
  },

  experience: {
    intro:
      'The primary audience was new educators, with independent tutors identified as a secondary audience. The experience needed to accommodate users who might be comfortable teaching but not necessarily confident using digital tools. These below were our guiding principles:',
    principles: [
      { title: 'Make the experience approachable', body: 'Prioritize clear navigation, recognizable interactions, and understandable terminology.' },
      { title: 'Organize before creating', body: 'Help educators establish order in their existing materials before introducing additional creation tasks.' },
      { title: 'Capture the teaching context', body: 'Understand the intended audience, resource type, and learning objective before generating content.' },
      { title: 'Keep educators in control', body: 'Treat AI-generated resources as editable drafts rather than finished teaching materials.' },
    ],
  },

  ia: {
    intro:
      'We organized the platform around four primary destinations based on the competitive analysis and research. Our goal was to make the platform easy to understand.',
    /** `children` are read off the user flow chart in the doc. */
    destinations: [
      {
        name: 'Dashboard',
        body: 'Access recent activity and common actions.',
        children: ['Personal dashboard', 'My documents', 'Upload', 'Create', 'My content', 'Home'],
      },
      {
        name: 'Documents',
        body: 'Upload and organize existing teaching materials.',
        children: ['Navigate existing folders and documents', 'Upload', 'AI-generated structure', '“Organizing…” loading screen', 'Move folders and documents around freely'],
      },
      {
        name: 'Generate',
        body: 'Create educational resources using AI.',
        children: ['Content creation options', 'Forms: box, target audience, name, objective', 'Create class / exam / activity', 'Created content view', 'Create another · Publish · See created content'],
      },
      {
        name: 'Library',
        body: 'Find, edit, and reuse previously generated content.',
        children: ['Content search bar and sections', 'Search / filter', 'List, most recent first', 'Select one to view or edit'],
      },
    ],
    close:
      'The goal was to create a navigation structure that educators could understand without extensive onboarding.',
  },

  core: {
    intro: 'The experience was designed around a sequence of main tasks and/or activities.',
    steps: [
      {
        title: 'Upload materials',
        body: 'Educators can upload existing documents, presentations, and media, including PDF, DOCX, PPTX, and MP4 files.',
        image: 'kairuu-upload',
        alt: 'The Kairuu upload screen, with a large drop area that accepts PDF, DOCX, PPTX and MP4 files.',
        chips: ['PDF', 'DOCX', 'PPTX', 'MP4'],
      },
      {
        title: 'Review and edit',
        body: 'Generated content remains editable, allowing teachers to refine objectives, questions, timing, and lesson content.',
        image: 'kairuu-resource',
        alt: 'A generated lesson plan in Kairuu, showing lesson objectives and a timed introduction.',
        chips: ['Objectives', 'Questions', 'Timing', 'Lesson content'],
      },
      {
        title: 'Save and reuse',
        body: 'Completed resources are stored in a searchable library where educators can retrieve and modify them for future lessons.',
        image: 'kairuu-library',
        alt: 'The Kairuu library, with filters for classes, quizzes, video, text and flashcards.',
        chips: ['Search', 'Retrieve', 'Modify'],
      },
    ],
  },

  visual: {
    intro: 'The visual identity was designed to support extended periods of organizing, reviewing, and creating educational content.',
    color:
      'A restrained color palette combines green, teal, indigo, and blue to communicate progress, focus, and dependability. Since teachers may spend extended periods organizing documents, preparing lessons, and reviewing content, the intention is to create a calm, approachable, and professional working environment that minimizes visual distractions. I selected green as the primary color to reflect learning, growth, and progress, aligning Kairuu’s visual identity with its educational purpose. Muted teal complements the primary green, while indigo introduces contrast and helps establish visual hierarchy.',
    palette: [
      { hex: '#38A169', name: 'Shamrock', role: 'Primary green. Learning, growth and progress' },
      { hex: '#6BAF92', name: 'Muted teal', role: 'Complements the primary green' },
      { hex: '#5A5FCF', name: 'Slate indigo', role: 'Introduces contrast, establishes hierarchy' },
      { hex: '#2C5282', name: 'Dusk blue', role: 'The blue in the palette' },
      { hex: '#F1F5F9', name: 'Platinum', role: 'Background and surfaces' },
    ],
    type:
      'The interface uses Nunito, a rounded typeface selected to create a friendly and approachable experience. I selected Nunito for its rounded letterforms, soft terminals, and friendly visual character, aiming to make the interface feel approachable rather than technically intimidating. Its range of font weights also supports a clear visual hierarchy across navigation, instructional content, dashboards, and generated learning resources.',
    priorities: [
      'Clear visual hierarchy.',
      'Recognizable navigation patterns.',
      'Readable content.',
      'Consistent components.',
      'Reduced visual complexity.',
    ],
    close: 'The objective was to make the interface feel supportive rather than technically intimidating.',
  },

  testing: [
    'We conducted three moderated usability testing sessions with two university educators and one external participant to evaluate how users interacted with the prototype.',
    'According to the project documentation, participants were able to navigate the complete flow without prompting.',
    'The sessions also revealed three usability issues, which were addressed in the prototype.',
  ],

  outcomes: {
    status:
      'Kairuu is currently under development and undergoing university approval. As a result, the product has not yet been evaluated in real classroom environments.',
    caveat:
      'The prototype usability sessions provided encouraging initial feedback, but they do not establish improvements in teacher productivity.',
    target: 'The team identified a target of reducing the time required to organize a set of teaching materials by 50%.',
    measures: [
      'Time required to organize teaching materials.',
      'Time required to create and finalize learning resources.',
      'Task completion rates.',
      'Content retrieval and reuse.',
      'Educator confidence in AI-generated materials.',
    ],
    close: 'These measures will help determine whether the proposed experience delivers meaningful value in real teaching workflows.',
  },

  future: [
    {
      title: 'Connected content updates',
      body: 'One of the strongest themes from educator interviews was the difficulty of updating reused content. A future iteration should explore how changes to source materials could be reflected across related educational resources.',
    },
    {
      title: 'Student-facing learning experiences',
      body: 'Although students participated in the initial research, the current product focuses on educator workflows. Future exploration could investigate how generated resources are delivered to students and how their learning outcomes could inform future teaching materials.',
    },
    {
      title: 'First-upload confidence',
      body: 'The first upload is a critical moment in the experience. Further usability testing should evaluate whether educators understand what happens to their files, how materials are organized, and how to correct unexpected results.',
    },
  ],

  /** The usability fixes, in Mari's words. Each has a before/after screen pair. */
  fixes: [
    {
      key: 'meaning',
      label: 'What’s a Kairuu?',
      body: 'The dashboard and the create page now have a short “What’s a Kairuu?” box with three real examples. The landing page, sidebar and login page explain it in plain words too.',
    },
    {
      key: 'options',
      label: 'Fewer options',
      body: 'Making something now takes four steps: what to make, files, settings and review. Settings only asks what matters for the type you picked, so a quiz asks how many questions and what style. Learning goals and tone are tucked under “More options”.',
    },
    {
      key: 'preview',
      label: 'Review first',
      body: 'Before anything is made, the review step lists the files Kairuu will read (you can remove any) and every setting with a “Change” link. It sums it all up in one line, like “A 20-question multiple-choice quiz…”.',
    },
    {
      key: 'upload',
      label: 'Upload and confirm',
      body: 'Uploaded files are sorted into subject folders. You can move a file or rename a folder, then click “Save these folders”. There’s a demo with 12 sample files for testing, and the save message links straight to making a quiz from that folder.',
    },
    {
      key: 'edit',
      label: 'Find and edit',
      body: 'Search and the type filters in the library work now. Every resource has a real edit mode for questions, answers and sections, with Save and Cancel.',
    },
  ],

  links: {
    /** The improved version, after the usability-testing corrections. */
    prototype: 'https://sway-cactus-75767139.figma.site',
    /** The first version, kept as the "before" in the testing section. */
    before: 'https://azul-mount-41363409.figma.site',
    /** Not in the doc yet. Fill in and the button turns on. */
    github: '',
  },
} as const;
