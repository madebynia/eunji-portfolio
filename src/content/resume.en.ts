// 영문 이력서(/resume/en) 문구. 한글 이력서(resume.ts, work.ts, profile.ts)에 있는 사실만 옮긴다.
// 한쪽 사실을 고치면 다른 쪽도 같이 고친다.
export const resumeEn = {
  role: 'Clinical Data Management · Study Setup, Data Validation, Database Lock',
  summary: [
    'Clinical data management professional with an oncology nursing background and hands-on experience from protocol review, eCRF design and database build through study setup, validation, query management, data cleaning and database lock.',
    'At the National Cancer Center in Korea, performed logic QC of data validation checks for about 30 oncology studies and developed the SOPs and validation manual that standardized the work. Also builds small tools that take over repetitive comparison and checking.',
  ],
  stats: [
    { value: 'About 30', label: 'Oncology studies: validation logic QC' },
    { value: '3 h → 1 h', label: 'Weekly recurring work, automated in Excel' },
    { value: '3 EDC systems', label: 'myTrial · CRScube · Maven' },
  ],
  experience: [
    {
      period: '2026 — Present',
      title: 'Data Management Associate',
      place: 'JNPMEDI · Data Management',
      points: [
        'Carry out clinical data management work from study setup through data validation and query issuance.',
        'Recently responsible for the setup and validation of an investigator-initiated medical device trial.',
      ],
    },
    {
      period: '2019 — 2025',
      title: 'Oncology Clinical Research & Data',
      place: 'National Cancer Center, Korea · Center for Clinical Trials',
      points: [
        'Carried out the full data management process, mainly for investigator-initiated trials (IITs): protocol review, eCRF design and database build, data cleaning and database lock.',
        'Performed logic QC of data validation checks for about 30 oncology studies, including anticancer drug, medical device and aspirin studies.',
        'Developed SOPs, a data validation specification (DVS) manual and DVS logic to standardize how the team worked.',
        'Worked with sponsors, CRAs, principal investigators and CRCs, and also handled study administration, contracts and hiring.',
      ],
    },
    {
      period: '2016 — 2017',
      title: 'Oncology Nurse',
      place: 'Korea Cancer Center Hospital · Surgical Oncology Ward',
      points: [
        'Cared for patients receiving chemotherapy, critically ill patients, and patients before and after surgery.',
        'Built a working understanding of chemotherapy schedules, toxicity and side effects that now informs data cleaning and query decisions.',
      ],
    },
  ],
  skillGroups: [
    {
      title: 'Data Management',
      items: ['Protocol Review', 'eCRF Design · Database Build', 'Study Setup · Validation', 'DVS Logic QC (Edit Checks)', 'UAT Scripts', 'Query Management', 'Data Cleaning · Database Lock'],
    },
    {
      title: 'Study',
      items: ['Oncology', 'Investigator-Initiated Trials', 'Post-Marketing Surveillance', 'Medical Devices', 'CDISC Standards (studying)'],
    },
    {
      title: 'EDC',
      items: ['myTrial', 'CRScube', 'Maven'],
    },
    {
      title: 'Process',
      items: ['SOPs / Manuals', 'Workflow Standardization', 'QC', 'Rule Design', 'Process Improvement'],
    },
    {
      title: 'Tools',
      items: ['SAS', 'Excel Automation', 'AI-assisted Development', 'React · TypeScript', 'Tauri · Rust'],
    },
  ],
  projects: [
    {
      slug: 'dm-tool',
      title: 'DM Tool',
      tags: 'Tauri · Rust · In development',
      summary: 'Windows desktop tool that compares the DVS with the database specification, drafts test cases, generates mock data with a key of expected rule violations, and masks and restores identifying values. Files are processed on the PC only. Tested with mock documents only.',
    },
    {
      slug: 'dm-skills',
      title: 'DM Skills',
      tags: 'CDASH · SDTM · AI skills',
      summary: 'AI skills for each stage of data management: CRF variable naming (CDASH and SDTM first), UAT data and scripts, DVS-based SAS queries, query messages, SAE field mapping checks and document review. A person makes the final decision.',
    },
    {
      slug: 'ddf-knowledge',
      title: 'DDF Knowledge',
      tags: 'CDISC · USDM · ICH M11',
      summary: 'Personal study index of public CDISC repositories and ICH M11 material, with the source, version and license of each reference and a script that checks for updates.',
    },
    {
      slug: 'nia-world',
      title: 'Nia World',
      tags: 'Android · Windows · Personal use',
      summary: 'Personal AI work app for assigning tasks, comparing answers from several AI assistants and tracking progress on a phone. Work is reviewed by a different AI model from the one that produced it.',
    },
  ],
  awards: [
    { period: '2026', title: 'Encouragement Award, AI Festival with Meta', body: 'AI picture book, original Korean title “엄마보다 먼저 온 달”.' },
    { period: '2026', title: 'AI TOP 100 2026, preliminary round project', body: 'Built a KakaoTalk channel agent in Python, deployed it on Cloud Run and tested it in a live channel.' },
  ],
  education: [
    { period: '2011 — 2015', title: 'The University of Suwon, Department of Nursing', meta: 'Graduated' },
    { period: '2015', title: 'Registered Nurse License', meta: 'Ministry of Health and Welfare, Korea' },
    { period: '2018', title: 'TOEIC 830', meta: 'English' },
    { period: '2023', title: 'ADsP (Advanced Data Analytics Semi-Professional)', meta: 'Korea Data Agency' },
  ],
};
