export type Source = { label: string; url: string };

export type TimelineItem = {
  slug: string;
  date: string;
  period: string;
  title: string;
  role: string;
  organization: string;
  icon: string;
  color: string;
  image: string;
  alt: string;
  /** Photographer / rights holder, as required by the image's license. */
  imageCredit?: string;
  /** Page documenting the photo's license (e.g., the Wikimedia Commons file page). */
  imageCreditUrl?: string;
  summary: string;
  detail: string;
  highlights: string[];
  hint?: string;
  callout?: string;
  link?: string;
  linkLabel?: string;
  highlightsTitle?: string;
  campus?: boolean;
  /** References backing the facts on the story page. */
  sources?: Source[];
};

export const timeline: TimelineItem[] = [
  {
    slug: "promys", date: "JUN 2025 → AUG 2025", period: "Mathematics", title: "PROMYS", role: "First-Year Participant", organization: "Boston University", icon: "π", color: "mint", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Boston%20University%20East%20Campus%20May%202014.jpg?width=1400", alt: "Boston University's East Campus along Commonwealth Avenue, home of PROMYS", imageCredit: "4300streetcar, CC BY 4.0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Boston_University_East_Campus_May_2014.jpg", summary: "Six summer weeks of exploratory number theory, long proof attempts, new friends, and the joy of finding a path through a hard problem.", detail: "At Boston University’s Program in Mathematics for Young Scientists (PROMYS), I spent a six-week intensive exploring number theory and mathematical discovery through proof-based p-sets and collaborative inquiry. For six weeks at 744 Commonwealth Avenue, alongside roughly 80 first-year students selected internationally and a staff of mathematicians, there were no lectures and no worked examples — just conjectures, failed proofs, office-hour arguments, and theorems we proved and presented ourselves. The experience made sustained mathematical discovery part of my daily routine.", highlights: ["Six-week intensive in exploratory number theory and math discovery on BU's campus", "Admitted on a proof-based problem set of eight open-ended questions", "Lecture-free pedagogy: students discover, prove, and defend results daily", "Built collaboration and mathematical research skills with ~80 first-year students selected internationally"], link: "https://www.promys.org",
  },
  {
    slug: "why-feature-scaling-works",
    date: "SEP 28, 2026",
    period: "Publication",
    title: "Why Feature Scaling Works",
    role: "First Author",
    organization: "Oxford Journal of Student Scholarship",
    icon: "∇",
    color: "mint",
    campus: false,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rosenbrockfunction2.jpg",
    alt: "Three-dimensional surface of the Rosenbrock function — the ill-conditioned landscape gradient descent must navigate",
    imageCredit: "Public domain, via Wikimedia Commons",
    imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Rosenbrockfunction2.jpg",
    summary: "My published paper explores how feature scaling shapes the path gradient descent takes toward a solution — a key challenge for LLMs.",
    detail: "In Why Feature Scaling Works: Condition Number as the Key to Gradient Descent Convergence, the work I pursued across grades 11–12, I study how the condition number of the Hessian helps explain why scaling choices affect convergence. The paper compares standardisation, min-max scaling, robust scaling, and PCA whitening through experiments with different dataset sizes and feature imbalances. The finding, proved and published: feature scaling improves gradient descent convergence — a key challenge for LLMs.",
    highlightsTitle: "About the paper",
    highlights: [
      "Published September 28, 2026 · Volume 11, Issue 6",
      "Proves feature scaling improves gradient descent convergence — a key challenge for LLMs",
      "Examines the limits of whitening when data contains outliers",
      "DOI: 10.65161/recxYS7FqdJd63gJy",
    ],
    link: "https://www.oxfordjss.org/sep-2026-vol-11-issue-6/why-feature-scaling-works-condition-number-as-the-key-to-gradient-descent-convergence",
    linkLabel: "READ THE PAPER",
    sources: [
      { label: "Oxford Journal of Student Scholarship, Vol. 11, Issue 6 (Sep 28, 2026) — published paper", url: "https://www.oxfordjss.org/sep-2026-vol-11-issue-6/why-feature-scaling-works-condition-number-as-the-key-to-gradient-descent-convergence" },
    ],
  },
  {
    "slug": "courtbook",
    "callout": "Announced by the City of Los Altos in an official press release (Dec. 18, 2026); story pending in the Los Altos Town Crier.",
    "date": "GRADES 10–11",
    "period": "Technology & Community",
    "title": "CourtBook, LLC",
    "role": "Founder & Developer",
    "organization": "CourtBook, LLC (LARD Passion Project)",
    "icon": "◉",
    "color": "blue",
    "campus": false,
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Empty%20clay%20tennis%20court%20in%20Melbourne%20Australia%20looking%20down%20the%20middle.jpg?width=1400",
    "alt": "An empty public tennis court seen down the center line",
    "imageCredit": "KeepActive Australia, CC BY-SA 4.0, via Wikimedia Commons",
    "imageCreditUrl": "https://commons.wikimedia.org/wiki/File:Empty_clay_tennis_court_in_Melbourne_Australia_looking_down_the_middle.jpg",
    "summary": "Turning the search for an open tennis court into a computer-vision platform piloting with six cities.",
    "detail": "I founded CourtBook, LLC — a Los Altos Recreation Department (LARD) passion project — to help communities understand how their courts are used. I built a computer-vision platform and weatherproof camera for real-time court tracking. Working with Manny Hernandez and Jaime Chew at the Los Altos Parks and Recreation Department, we moved from a McKenzie Court dashboard proposal into equipment preparation and discussions about service scope, installation, and privacy — and we are now piloting with six cities and contracted with Los Altos, pending publication in the Los Altos town Crier.",
    "highlightsTitle": "Building with the community",
    "highlights": [
        "Built a computer-vision platform and weatherproof camera for real-time court tracking",
        "Piloting with six cities on court usage data services",
        "Awarded a contract with the Los Altos Recreation Department, pending publication in the Los Altos town Crier",
        "Designed the proposed service around occupancy data and numerical analysis, with no stored video",
        "Live at McKenzie Park and Montclaire Park, with city-funded equipment and one year of data services"
    ],
    "link": "https://www.losaltosca.gov/m/newsflash/home/detail/42",
    "linkLabel": "READ THE CITY OF LOS ALTOS PRESS RELEASE",
    "sources": [
      { label: "City of Los Altos — Press Release: Los Altos Partners with Local High School Student to Bring CourtBook (Dec. 18, 2026)", url: "https://www.losaltosca.gov/m/newsflash/home/detail/42" },
      { label: "City of Los Altos — Pickleball courts, live CourtBook camera", url: "https://www.losaltosca.gov/Pickleball" },
      { label: "East Bay Times — High school student launches pickleball platform for Los Altos (Dec. 30, 2026)", url: "https://www.eastbaytimes.com/2026/12/30/high-school-student-launches-pickleball-platform-for-los-altos/" },
    ]
},
  {
    slug: "advanced-student-investigation", date: "GRADES 11–12", period: "Research", title: "Alzheimer’s Research", role: "Student Researcher", organization: "ASI (LAHS) · UCSF + Duygu Lab · ASDRP", icon: "⌬", color: "pink", image: "https://commons.wikimedia.org/wiki/Special:FilePath/5eli%20assembly-1.jpg", alt: "Crystal structure of the TREM2 ectodomain (PDB entry 5ELI), the docking target of the project", imageCredit: "Render of RCSB PDB entry 5ELI, CC0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:5eli_assembly-1.jpg", summary: "Using Python and molecular design to explore Alzheimer’s trial data and potential TREM2 agonists.", detail: "Through Advanced Science Investigations (ASI) at LAHS, with research experiences at UCSF, the Duygu Lab, and ASDRP, I decomposed Alzheimer's trial data with Python and designed TREM2 agonists in silico and in vitro, presenting findings to faculty and at the Synopsys Science Fair. My junior-year project was mentored by Stanford Asst. Prof. Andy Tsai. On the TREM2 project — a microglial receptor whose activation promotes clearance of amyloid-β plaques — we designed 232 analogs of the C1 small-molecule agonist scaffold and docked every one with SwissDock and AutoDock Vina against chain A of the 5ELI crystal structure, profiling ADMET properties with SwissADME. Two leads emerged: A4M (−7.0/−7.1 kcal/mol, strong drug-like profile) and A58M (−7.7/−7.8 kcal/mol via a hydrogen bond with Ser65). Synthesis for that junior-year project has now been completed — from the 91%-yield condensation to the A1 starting material and the Suzuki–Miyaura couplings through to the final target compounds. A second research project is currently underway, with compound synthesis in progress.", highlights: ["Poster: “Targeting TREM2: In Silico Design of a Small Molecule Agonist” at the Synopsys Science Fair, mentored by Stanford Asst. Prof. Andy Tsai", "Docked 232 C1 analogs (SwissDock + AutoDock Vina vs. TREM2 structure 5ELI); leads A4M and A58M beat both controls, VG-3927 and C1", "Junior-year TREM2 project completed end to end — synthesis of the target compounds finished", "Second research project currently underway, with synthesis in progress", "Presented findings to faculty and at the Synopsys Science Fair", "SCVSEFA Honorable Mention, Synopsys Science Fair", "Top 25 recognition (est. 1%) from CENIC / UC San Diego Supercomputer Center"], link: "https://science-fair.org/",
    sources: [
      { label: "Cho et al., Structure-Based Virtual Screening Identifies TREM2-Targeted Small Molecules that Enhance Microglial Phagocytosis (bioRxiv, 2025) — source of the C1 scaffold", url: "https://doi.org/10.1101/2025.08.23.671917" },
      { label: "RCSB PDB entry 5ELI — the TREM2 crystal structure used for docking", url: "https://www.rcsb.org/structure/5ELI" },
    ],
  },
  {
    "slug": "trellis-ai-internship",
    "date": "GRADE 11 · SIX WEEKS",
    "period": "Internship",
    "title": "Building at Trellis AI",
    "role": "Research Engineer Intern",
    "organization": "Trellis AI (YC-backed, Series A)",
    "icon": "✦",
    "color": "lavender",
    "campus": false,
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Conservation%20Virtual%20Office%20Hours%20(20121129-OSEC-LSC-0053).jpg?width=1400",
    "alt": "A team collaborating at computers in a modern office setting",
    "imageCredit": "U.S. Department of Agriculture, public domain, via Wikimedia Commons",
    "imageCreditUrl": "https://commons.wikimedia.org/wiki/File:Conservation_Virtual_Office_Hours_(20121129-OSEC-LSC-0053).jpg",
    "summary": "Shipping developer tools and AI workflows to help infusion patients reach treatment sooner.",
    "detail": "During a six-week research engineering internship at Trellis AI — a YC-backed, Series A startup accelerating treatment for infusion patients — I built developer tools, including a Slack–Claude codebase integration, and shipped four end-to-end features. I automated more than 15,000 workflows with LLMs, accelerating treatment by more than 30,000 weeks, learning how engineering decisions translate into practical improvements in patient operations.",
    "highlights": [
        "Shipped four end-to-end features",
        "Built a Slack–Claude codebase integration",
        "Automated more than 15,000 workflows with LLMs, accelerating treatment by more than 30,000 weeks",
        "Trellis AI Hackathon Best Hack — “CEO Video Clone,” employed in 4 dozen contract deals"
    ]
},
  {
    "slug": "school-club-leadership",
    "date": "GRADES 10–12",
    "period": "Leadership",
    "title": "Ideas into School Communities",
    "role": "Co-President & School Clubs Leader",
    "organization": "TEDxLAHS · AMDC · BEAM · TACER (TEEN CERT extension) · STATS Club",
    "icon": "✦",
    "color": "yellow",
    "campus": false,
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Los%20Altos%20High%20School%20(Los%20Altos,%20California).jpg?width=1400",
    "alt": "Los Altos High School, where the student clubs are based",
    "imageCredit": "Ixfd64, CC BY-SA 4.0, via Wikimedia Commons",
    "imageCreditUrl": "https://commons.wikimedia.org/wiki/File:Los_Altos_High_School_(Los_Altos,_California).jpg",
    "summary": "Organizing talks, competitions, and student projects that give shared interests room to grow.",
    "detail": "Across TEDxLAHS, AMDC, BEAM, TACER, and STATS Club, I have helped bring students together around ideas and practical projects. My work includes organizing a TEDx conference with PTSA grants, leading AMDC through the HCSSiM Data Science Competition and BEAM's FoodRight startup pitch, and extending community emergency preparedness by leading TACER, a TEEN CERT extension, and the STATS Club.",
    "highlights": [
        "Organized a TEDx conference with PTSA grants",
        "Led AMDC through the HCSSiM Data Science Competition",
        "Led BEAM's FoodRight startup pitch",
        "Led TACER, a TEEN CERT extension, and STATS Club"
    ]
},
  {
    slug: "buddies4math", date: "GRADES 9–10", period: "Community", title: "Buddies4Math", role: "Volunteer Math Tutor", organization: "Buddies4Math · Student-Led Bay Area Math Tutoring Program", icon: "∑", color: "yellow", image: "https://commons.wikimedia.org/wiki/Special:FilePath/PANCHAYATH%20LEVEL%20SPECIFIC%20LEARNING%20DISABILITY%20SUPPORT%20CENTRE%2CCHERUPUZHA.jpg", alt: "Children working through a hands-on learning activity together", imageCredit: "Radhakrishnan Kannur, CC0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:PANCHAYATH_LEVEL_SPECIFIC_LEARNING_DISABILITY_SUPPORT_CENTRE,CHERUPUZHA.jpg", summary: "Making room for the small, confidence-building breakthroughs that happen when math feels friendly.", detail: "With Buddies4Math, a student-led Bay Area math tutoring program, I prepared algebra lessons for three cohorts of 20 students and directed education with two tutors. Alongside everyday problem-solving, I supported AMC prep, hosted guest lectures, and led Purple Comet participation.", highlights: ["Prepared algebra lessons for three cohorts of 20 students", "Directed education with two tutors", "Supported AMC prep, hosted guest lectures, and Purple Comet participation"], link: "https://buddies4math.org/",
  },
  {
    "slug": "uchicago-summer-mathematics",
    "date": "GRADE 11 · SIX WEEKS",
    "period": "Mathematics",
    "title": "UChicago Summer Mathematics",
    "role": "Summer REU Participant",
    "organization": "UChicago REU / UChicago Experience",
    "icon": "π",
    "color": "coral",
    "campus": false,
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/58%20032179%20University%20of%20Chicago%20quad.jpg?width=1400",
    alt: "The University of Chicago quad, site of the summer mathematics program",
    imageCredit: "Downtowngal, CC BY-SA 4.0, via Wikimedia Commons",
    imageCreditUrl: "https://commons.wikimedia.org/wiki/File:58_032179_University_of_Chicago_quad.jpg",
    "summary": "Exploring advanced mathematics through coursework and research seminars.",
    "detail": "Selected for the UChicago summer experience, I engaged in six weeks of advanced mathematics coursework and research seminars, earning a certificate of achievement. It was another opportunity to work beyond the familiar classroom syllabus and follow mathematical questions in greater depth.",
    "highlights": [
        "Selected to engage in advanced mathematics coursework",
        "Participation in research seminars",
        "Certificate of achievement"
    ]
},
  {
    slug: "varsity-tennis", date: "GRADES 10–12", period: "Athletics", title: "Varsity Tennis", role: "Co-Captain", organization: "Los Altos High School", icon: "◉", color: "coral", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tennis%20Player%20in%20Action.jpg?width=1400", alt: "A tennis player mid-swing on the court", imageCredit: "Johnnybam, CC BY-SA 4.0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Tennis_Player_in_Action.jpg", summary: "Showing up, rallying hard, and leading by the example set during the quiet hours of the off-season.", detail: "As co-captain of the Los Altos High School varsity tennis team, I led a group of 18 student-athletes through daily after-school practices and represented our school in doubles during league and postseason competition.", highlights: ["Co-captain of 18 student-athletes", "Daily after-school practices and team leadership", "Doubles competition in league and postseason play"], hint: "Campus easter egg: double-click either player on the tennis court to swap in a legend — or type a name anywhere ('federer', 'nadal', 'djokovic', 'serena', 'agassi'). 'deuce' shuffles the lineup; 'rishi' calls it back.",
  },
  {
    slug: "hiller-aviation", date: "JUL 2023 → AUG 2023", period: "Community", title: "Hiller Aviation", role: "Volunteer, Aircraft Maintenance", organization: "Hiller Aviation Museum", icon: "✈", color: "blue", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hiller%20Aviation%20Museum%20front.JPG?width=1400", alt: "The front entrance of the Hiller Aviation Museum in San Carlos, California", imageCredit: "BrokenSphere, CC BY-SA 3.0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Hiller_Aviation_Museum_front.JPG", summary: "Helping young visitors get their imaginations off the ground—one exhibit, question, and paper airplane at a time.", detail: "At the Hiller Aviation Museum in San Carlos, I supported hands-on aviation activities, helped visitors engage with the museum's collection of historic aircraft, and assisted with upkeep and restoration work. Working with campers and museum staff brought the mechanics and history of flight to life.", highlights: ["Supported campers and hands-on aviation education", "Helped maintain exhibits and historic aircraft", "Explained foundational concepts in aeronautics and flight"], link: "https://www.hiller.org",
  },
  {
    slug: "seva-kutir", date: "ANNUAL · TWO-WEEK VISITS", period: "Service", title: "Seva Kutir", role: "Volunteer", organization: "Seva Kutir (Delhi, India)", icon: "❋", color: "pink", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Govt.%20Blind%20School%2C%20Cooch%20Behar%2005.jpg?width=1400", alt: "Students at a government school for the blind in India", imageCredit: "Kingshuk Mondal, CC BY 4.0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Govt._Blind_School,_Cooch_Behar_05.jpg", campus: false, summary: "Two weeks a year, every year, teaching English and playing games with kids at a school for the visually impaired.", detail: "During annual two-week visits to Delhi, India, I volunteer at Seva Kutir, a government school for visually impaired kids — teaching English, serving meals, and playing games.", highlights: ["Volunteered at a government school for visually impaired kids in Delhi, India", "Annual two-week visits", "Taught English, served meals, and played games"],
  },
  {
    slug: "beam", date: "GRADES 9–12 · 2 HR/WEEK · 10 WK/YEAR", period: "Entrepreneurship", title: "BEAM", role: "Member", organization: "BEAM — Business, Entrepreneurship, and Math Club", icon: "◈", color: "yellow", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Food%20Safety%20-%20Cut%20Waste%20in%20Refrigerators%20(20200608-FSIS-LSC-0109).jpg?width=1400", alt: "An open refrigerator stocked with food", imageCredit: "USDA, public domain, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Food_Safety_-_Cut_Waste_in_Refrigerators_(20200608-FSIS-LSC-0109).jpg", campus: false, summary: "Pitching a computer-vision startup with students an ocean away.", detail: "As a member of BEAM (Business, Entrepreneurship, and Math Club) from ninth through twelfth grade, I collaborated with German students to pitch “FoodRight,” a computer-vision startup that identifies fridge contents and recommends meals.", highlights: ["Collaborated with German students across chapters", "Pitched “FoodRight,” a computer-vision startup that identifies fridge contents and recommends meals", "Two hours a week, ten weeks a year across grades 9–12"],
  },
  {
    slug: "amdc", date: "GRADE 11 · 6 HR/WEEK · 4 WK/YEAR", period: "Mathematics", title: "AMDC", role: "Member", organization: "AMDC — Applied Math and Data Science Club", icon: "∴", color: "mint", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Scatter%20plot%20showing%20strong%20positive%20correlation.jpg?width=1400", alt: "A scatter plot showing strong positive correlation between two variables", imageCredit: "Monika Wahi, CC BY-SA 4.0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Scatter_plot_showing_strong_positive_correlation.jpg", campus: false, summary: "Applying modeling and data science to contest problems, one dataset at a time.", detail: "As a member of AMDC (Applied Math and Data Science Club), I applied mathematical modeling and data science techniques to contest problems, including the HCSSiM Data Science Competition.", highlights: ["Applied mathematical modeling and data science techniques to contest problems", "Competed in the HCSSiM Data Science Competition"],
  },
  {
    slug: "stats-club", date: "GRADES 11–12 · 2 HR/WEEK · 5 WK/YEAR", period: "Mathematics", title: "Stats Club", role: "Secretary", organization: "Stats Club, Los Altos High School", icon: "⚄", color: "blue", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dice%20(typical%20role%20playing%20game%20dice).jpg?width=1400", alt: "An assortment of polyhedral dice used in tabletop games", imageCredit: "Diacritica, CC BY-SA 3.0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Dice_(typical_role_playing_game_dice).jpg", campus: false, summary: "Turning dice, games, and box scores into lessons about uncertainty.", detail: "As Secretary of Stats Club, I led presentations and hands-on activities exploring Bayesian inference, game theory, and sports analytics.", highlights: ["Led presentations and hands-on activities as Secretary", "Explored Bayesian inference, game theory, and sports analytics"],
  },
  {
    slug: "rocket-club", date: "GRADE 12 · 4 HR/WEEK · 7 WK/YEAR", period: "Engineering", title: "Rocket Club", role: "Member", organization: "Rocket Club, Los Altos High School", icon: "▲", color: "coral", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Model%20rockets%20ready%20for%20liftoff%20at%20a%20club%20launch.jpg?width=1400", alt: "Model rockets lined up and ready for liftoff at a club launch", imageCredit: "National Association of Rocketry, CC BY-SA 3.0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Model_rockets_ready_for_liftoff_at_a_club_launch.jpg", campus: false, summary: "Building high-power rockets and working toward certification, one launch at a time.", detail: "As a member of Rocket Club, I build high-power rockets toward NAR and Tripoli certifications and thrust vector control projects.", highlights: ["Builds high-power rockets toward NAR and Tripoli certifications", "Works on thrust vector control projects"],
  },
  {
    slug: "oneup-los-altos", date: "GRADES 10–12 · 2 HR/WEEK · 12 WK/YEAR", period: "Leadership", title: "OneUp@Los Altos", role: "Treasurer", organization: "OneUp@Los Altos — Financial Literacy Club", icon: "$", color: "yellow", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Piggy-bank-968302.jpg?width=1400", alt: "A ceramic piggy bank sitting on a table", imageCredit: "stevepb, CC0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Piggy-bank-968302.jpg", campus: false, summary: "Teaching the money skills class doesn't schedule — budgets, markets, and real-world finance.", detail: "As Treasurer of OneUp@Los Altos (Financial Literacy Club), I taught financial literacy through practical case studies and economic analysis, organized inter-chapter competitions, and applied finance to real-world issues.", highlights: ["Taught financial literacy through practical case studies and economic analysis", "Organized inter-chapter competitions", "Applied finance to real-world issues"],
  },
  {
    slug: "honors-recognition", date: "GRADES 9–12", period: "Recognition", title: "Honors & Awards", role: "Recipient", organization: "Research, hacking, service, and the classroom", icon: "✵", color: "lavender", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Laurel%20wreath%20Hugo%202010.jpg?width=1400", alt: "A golden laurel wreath, an ancient symbol of victory", imageCredit: "Johan Anglemark, CC BY-SA 2.0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Laurel_wreath_Hugo_2010.jpg", campus: false, summary: "The recognition that followed the work — from publications and contracts to National Merit.", detail: "A running record of the honors and awards listed in my Common App, across research, technology, and service.", highlightsTitle: "Honors & awards", highlights: [
      "National Merit Scholarship Semifinalist",
      "AP Scholar with Distinction · AP Calculus AB subscore: 5",
      "President's Volunteer Service Award, GOLD (9th grade)",
      "Published author, Oxford Journal of Student Scholarship: “Why Feature Scaling Works” (grade 12)",
      "Awarded contract with the Los Altos Recreation Department, pending publication in the Los Altos town Crier (grades 11, 12)",
      "SCVSEFA Honorable Mention, Synopsys Science Fair (grade 11)",
      "CENIC/UC San Diego Supercomputer Center Recognition, Top 25 (est. 1%) (grade 11)",
      "Trellis AI Hackathon Best Hack — “CEO Video Clone,” employed in 4 dozen contract deals (grade 11)",
    ],
  },
  {
    slug: "los-altos-high-school", date: "AUG 2023 → NOW", period: "Education", title: "Los Altos High School", role: "Student", organization: "Los Altos High School", icon: "✦", color: "lavender", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Los%20altos%20high%20school%20may%202020.jpg?width=1400", alt: "Los Altos High School campus on Almond Avenue, Los Altos, California", imageCredit: "Ovinus Real, CC BY-SA 4.0, via Wikimedia Commons", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Los_altos_high_school_may_2020.jpg", summary: "Learning broadly, building deeply, and following the questions that make class spill into the rest of the day.", detail: "I study at Los Altos High School, a comprehensive public school of about 2,170 students in the heart of Silicon Valley. I have loaded my schedule with the hardest courses I can find — from Algebra II Honors as a ninth-grader to a run of AP classes across disciplines — and my classes regularly spill into the rest of the day: research at the school's Advanced Science Investigations capstone, meetings for the student TEDx chapter, and late rallies on the tennis courts.", highlights: ["3.98 unweighted GPA · 4.5+ weighted GPA through junior year", "Seven AP courses: Computer Science A, Human Geography, Calculus BC, Chemistry, Physics 1, English Language, and US History", "Four years of Mandarin Chinese alongside the math and science sequence", "ACT: 35"],
    sources: [
      { label: "LAHS 2025–26 School Profile (Mountain View-Los Altos Union High School District)", url: "https://www.mvla.net" },
    ],
  },
];
