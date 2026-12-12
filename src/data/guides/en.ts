import type { Guide } from './types';

export const enGuides: Guide[] = [
  {
    id: 'ats-guide',
    locale: 'en',
    slug: 'ats-compatible-resume-guide',
    title: 'ATS-Compatible Resume: How Applicant Tracking Systems Actually Work',
    metaDescription: 'Learn how Applicant Tracking Systems parse resumes without myths, which formatting choices break text extraction, and how to structure a clean Word resume.',
    quickAnswer: 'An Applicant Tracking System (ATS) is a recruiting database that parses your resume into searchable fields—it rarely auto-rejects candidates on its own. Most ATS problems happen when multi-column graphics, text boxes, or tables scramble your work history during parsing, making your skills invisible to recruiter keyword searches.',
    updatedAt: '2026-12-12',
    readingTime: '7 min read',
    sections: [
      {
        heading: 'What does an ATS actually do when you submit your resume?',
        paragraphs: [
          'Contrary to popular internet claims that a "robot automatically rejects 75% of resumes," modern Applicant Tracking Systems like Greenhouse, Lever, Workday, and Taleo primarily function as structured databases. When you upload a file, the parser extracts your contact details, job titles, employers, dates, and skills into standardized profile fields.',
          'Recruiters then filter and search inside that database using job titles, required certifications, location, and core skills. If your file uses visual columns, floating text boxes, or header/footer contact blocks, the parser may merge unrelated lines or skip critical sections altogether.'
        ]
      },
      {
        heading: 'Which resume layout parses most reliably across major ATS platforms?',
        paragraphs: [
          'A single-column document built with standard headings and native paragraph styles consistently outperforms decorative templates. Recruiters read dozens of profiles per hour and prefer predictable hierarchy over graphic bars or skill percentages.'
        ],
        table: {
          headers: ['Design Element', 'Decorative Multi-Column CV', 'Clean Single-Column ATS CV'],
          rows: [
            ['File format', 'Image-heavy PDF or graphic export', 'Native .docx (or text-selectable PDF)'],
            ['Layout flow', '2–3 sidebars, text boxes, floating icons', 'Top-to-bottom single column'],
            ['Section headings', 'Creative labels ("My Story", "Toolbox")', 'Standard labels ("Experience", "Skills", "Education")'],
            ['Skill ratings', 'Progress bars or 4/5 star icons (unreadable)', 'Plain comma-separated or grouped text terms'],
            ['Contact details', 'Placed inside document header/footer', 'Placed directly in the main document body']
          ]
        }
      },
      {
        heading: 'How should you format dates, job titles, and skills for clean parsing?',
        paragraphs: [
          'Parsers rely on predictable patterns to associate each bullet point with the right employer and timeframe. Consistency matters far more than visual flair.'
        ],
        bullets: [
          'Use standard section titles: Summary, Experience, Skills, Education, and Certifications.',
          'Format dates consistently as Month YYYY – Month YYYY (e.g., March 2023 – Present) on the same line or directly below the role title.',
          'Write out acronyms at least once alongside the full term (for example, "Search Engine Optimization (SEO)" or "Customer Relationship Management (CRM)").',
          'Keep contact information—name, email, phone, city/country, and LinkedIn URL—at the top of page one outside the Word header area.'
        ]
      },
      {
        heading: 'Should you send a .docx file or a PDF?',
        paragraphs: [
          'Unless an application portal explicitly requests PDF only, submitting a clean Microsoft Word (.docx) file is the safest baseline because virtually every legacy and modern ATS parser was built around Word XML structures. If you export to PDF, verify that you can highlight and copy every line of text in the exact reading order.'
        ]
      }
    ],
    faqs: [
      { question: 'Do ATS systems automatically reject resumes with a low score?', answer: 'Most employers do not use automated score cutoffs. Instead, recruiters search by keywords and review applicants manually—meaning broken parsing hides you from search results rather than triggering an automatic bot rejection.' },
      { question: 'Are Canva or graphic resume templates bad for ATS?', answer: 'Templates built with layered text boxes, multi-column grids, or vector shapes frequently scramble reading order when parsed. Simple single-column documents in Word avoid these parsing errors.' },
      { question: 'How long should an ATS-compatible resume be?', answer: 'In the US and UK, one page works best for early-career candidates and two pages for experienced professionals with 5+ years of relevant work. Relevance and clarity matter more than squeezing text into tiny margins.' }
    ]
  },
  {
    id: 'ai-tailoring-guide',
    locale: 'en',
    slug: 'tailor-resume-job-description-ai',
    title: 'How to Tailor Your Resume to a Job Description with AI Without Sounding Generic',
    metaDescription: 'A practical 4-step workflow to use AI prompts to align your resume with a job description truthfully, avoid robotic buzzwords, and pass recruiter review.',
    quickAnswer: 'To tailor your resume with AI effectively, never ask a model to "rewrite my resume from scratch." Instead, use AI first to extract the top 8–10 concrete requirements from the job posting, map only your genuine experience against those gaps, and edit every bullet point so it reflects real metrics and natural human phrasing.',
    updatedAt: '2026-12-12',
    readingTime: '6 min read',
    sections: [
      {
        heading: 'Why do most AI-rewritten resumes get ignored by recruiters?',
        paragraphs: [
          'When candidates paste a resume and job ad into an AI tool with a vague prompt like "optimize this for the job," the output almost always suffers from two fatal flaws: inflated buzzwords ("spearheaded synergistic cross-functional paradigms") and invented responsibilities the candidate cannot defend in an interview.',
          'Hiring managers read hundreds of AI-polished applications every week and spot generic phrasing immediately. AI works best as an analytical assistant that compares two texts—not as a ghostwriter inventing your career.'
        ]
      },
      {
        heading: 'What is a practical 4-step workflow for tailoring with AI?',
        paragraphs: [
          'Keep a master resume containing all your projects, tools, and measurable outcomes, then run a structured comparison for each targeted application:'
        ],
        bullets: [
          'Step 1 – Extract hard requirements: Ask the AI to list the top technical skills, domain responsibilities, and exact phrasing repeated in the job posting.',
          'Step 2 – Audit your master resume: Ask the AI to compare your master resume against that list and flag where you already have matching experience that is buried or phrased differently.',
          'Step 3 – Rewrite bullet points with constraints: Prompt the AI to suggest 2–3 factual bullet variations using your real numbers, strictly forbidding buzzwords and unverified claims.',
          'Step 4 – Human verification: Read every line aloud. If you cannot explain a bullet point in 30 seconds during an interview, cut or rewrite it.'
        ]
      },
      {
        heading: 'How do generic AI outputs compare to structured prompting?',
        paragraphs: [
          'Small changes in how you constrain an AI prompt dramatically change the usefulness and credibility of the result.'
        ],
        table: {
          headers: ['Aspect', 'Unconstrained AI Prompt', 'Structured Evidence-Based Prompt'],
          rows: [
            ['Source of facts', 'Guesses or exaggerates missing skills', 'Restricted strictly to your master resume'],
            ['Vocabulary', 'Heavy filler ("dynamic", "results-driven")', 'Mirrors exact tools and terms from the job ad'],
            ['Interview readiness', 'High risk of awkward follow-up questions', 'Every claim maps to a real project you can explain'],
            ['Editing effort', 'Requires heavy cleanup to sound human', 'Needs only light tone adjustment before sending']
          ]
        }
      }
    ],
    faqs: [
      { question: 'Can recruiters tell if I used AI to help tailor my resume?', answer: 'Recruiters rarely mind if you used AI for structure and clarity, but they quickly reject resumes filled with repetitive cliché verbs and vague claims lacking specific outcomes.' },
      { question: 'Should I tailor my resume for every single job application?', answer: 'Focus deep tailoring on your top-priority roles where you meet at least 60–70% of the core criteria. For similar roles in the same function, small adjustments to your summary and top bullets are usually enough.' },
      { question: 'Does tailoring guarantee an interview?', answer: 'No resume method can guarantee interviews because hiring depends on headcount, timing, internal candidates, and market competition. Clear tailoring simply ensures your relevant experience is easy to find.' }
    ]
  }
];
