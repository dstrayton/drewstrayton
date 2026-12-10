const portfolio = {
  "name": "Drew Strayton",
  "initials": "DS",
  "title": "Mechanical Engineer",
  "headline": "Drew Strayton",
  "intro": "I turn ideas into practical designs through CAD, hands-on prototyping, and testing. My experience spans custom fabrication, manufacturing automation, and product development.",
  "about": "I’m Drew Strayton, a mechanical engineer from Frederick, Maryland, with a background in both design and manufacturing engineering. I graduated from Wake Forest University in 2024 and am pursuing a Master of Engineering in Design and Technology Innovation at Duke University, with expected graduation in December 2027.",
  "approach": "My professional experience has taken me from CAD models and rapid prototypes to automated equipment and fabrication-ready designs and drawing packages. I am passionate about solving hands-on engineering problems and turning ideas into physical products, processes, and experiences. My goal is to utilize my experience in mechanical and electrical engineering to design and build creative solutions that improve how people live and bring joy to their spaces.",
  "heroImage": "assets/images/headshot.jpg",
  "heroImageAlt": "Headshot for Drew Strayton",
  "portrait": "",
  "portraitAlt": "Drew Strayton",
  "email": "dstray44@gmail.com",
  "linkedin": "https://www.linkedin.com/in/drew-strayton/",
  "github": "",
  "skills": [
    "SolidWorks (CSWP)",
    "Creo",
    "Autodesk Inventor",
    "Fusion 360",
    "3D printing & prototyping",
    "Electrical drawings & cabinet wiring",
    "PLC programming",
    "SAP",
    "Power BI",
    "Microsoft Office"
  ],
  "projects": [
    {
      "id": "design-build",
      "title": "Cystoscope Design",
      "category": "Conceptual Design",
      "year": "",
      "summary": "A handheld cystoscope design study spanning concept sketches, CAD development, component integration, manufacturing, and structural analysis.",
      "image": "assets/images/Cystoscope.PNG",
      "imageAlt": "Cystoscope design rendering",
      "page": "cystoscope.html",
      "tools": [
        "Fusion 360",
        "Mechanical Design",
        "Design for Manufacturing",
        "FEA"
      ],
      "role": "Concept development and mechanical design",
      "timeline": "Academic design project",
      "challenge": "...",
      "process": "...",
      "outcome": "...",
      "gallery": [],
      "link": "",
      "linkLabel": "View project",
      "previewKind": "cystoscope"
    },
    {
      "id": "spo2-clip",
      "title": "Pediatric SpO₂ Clip",
      "category": "Conceptual Design",
      "year": "",
      "summary": "A friendlier finger clip: a pediatric pulse oximeter concept combining a spring-loaded housing, a closed fingertip pocket, and a wrist strap to address everyday movement.",
      "image": "assets/images/spo2/hero.png",
      "imageAlt": "Pediatric SpO₂ clip concept rendered in a pediatric exam-room setting",
      "previewKind": "spo2",
      "tools": [
        "Fusion 360",
        "Mechanical design",
        "Draft analysis",
        "Static-stress simulation",
        "Rendering & animation",
        "Cost estimation"
      ],
      "role": "Concept development, mechanical CAD, visualization, and preliminary cost modeling.",
      "timeline": "Conceptual design study",
      "challenge": "A closer look at the design brief and the problem behind this project is coming soon.",
      "process": "Concept sketches, design decisions, and development images will be added here.",
      "outcome": "The finished design and project reflections will be added here.",
      "gallery": [],
      "link": "",
      "linkLabel": "View project",
      "placeholder": false,
      "caseTitle": "A friendlier\nfinger clip.",
      "caseIntro": "Designed around a small but frustrating problem: keeping a finger clip in place on a child’s moving hand.",
      "caseOutcome": "The project brings together concept sketches, a hinged CAD assembly, electronics packaging, enclosure draft analysis, an initial structural simulation, rendered product views, and a presentation video. A preliminary cost model connects those design decisions to a proposed component list. Physical prototyping is the next step toward evaluating fit and retention.",
      "caseSections": [
        {
          "number": "01",
          "title": "Start with the moment it slips off.",
          "eyebrow": "THE DESIGN PROBLEM",
          "body": [
            "A finger clip only serves its purpose while it stays in position. For children, a loose or easily displaced clip can mean interruptions and repeated repositioning. This project focuses on that interaction: how the device opens, where the finger sits, and what helps keep the clip attached as the hand moves.",
            "The goal was to develop a more approachable pediatric concept that pairs the familiar clip format with additional retention. Comfort, fit, and ease of placement are design priorities to evaluate through prototyping. Below are sketches of the initial design, focusing on an incorporated wristband, imagery for kids, and a rounded, comforting form."
          ],
          "media": [
            {
              "src": "assets/images/spo2/concept-sketches.png",
              "alt": "Early form and retention sketches",
              "label": "Early form and retention sketches",
              "caption": "Early sketches explore the clip form, finger placement, and different ways to retain the device.",
              "download": "assets/images/spo2/concept-sketches.pdf"
            },
            {
              "src": "assets/images/spo2/final-sketches.png",
              "alt": "Refined orthographic and perspective sketches",
              "label": "Refined orthographic and perspective sketches",
              "caption": "Refined views bring together the display, opening tabs, hinge, and adjustable strap.",
              "download": "assets/images/spo2/final-sketches.pdf"
            }
          ]
        },
        {
          "title": "CAD Design",
          "eyebrow": "ENCLOSURE, ELECTRONICS & RETENTION",
          "body": [
            "The CAD design divides each of the upper and lower shells into two halves, reducing material usage while creating internal space for the light diodes and PCB. The fingertip pocket is dual molded with a rubber cushion to provide a softer contact surface.",
            "A torsion spring holds pressure on the finger and is kept in place using two press-fit caps. The hinge arrangement allows the clip to open for placement while keeping the spring and housing halves aligned.",
            "All electronics are powered by a coin-cell battery and wired to the PCB, including the LCD and light diodes. The internal layout brings the circuit board, display, wiring, and sensor openings into the same compact enclosure.",
            "The wrist strap provides additional retention and attaches using barbed features, eliminating the need for additional screws."
          ],
          "media": [
            {
              "src": "assets/images/spo2/overall-cad.png",
              "alt": "Full strap CAD assembly",
              "label": "Full strap CAD assembly",
              "caption": "The full CAD assembly shows the strap geometry and adjustment holes."
            },
            {
              "src": "assets/images/spo2/strap-ball.png",
              "alt": "Ball-ended strap detail",
              "label": "Ball-ended strap detail",
              "caption": "Close-up of the ball-ended strap fastening feature."
            },
            {
              "src": "assets/images/spo2/strap-pin.png",
              "alt": "Barbed strap pin detail",
              "label": "Barbed strap pin detail",
              "caption": "Close-up of the barbed pin geometry explored for strap retention."
            },
            {
              "src": "assets/images/spo2/closed-cad.png",
              "alt": "Closed CAD assembly",
              "label": "Closed CAD assembly",
              "caption": "The assembled model establishes the relationship between the housing halves and finger-contact surfaces."
            },
            {
              "src": "assets/images/spo2/open-cad.png",
              "alt": "Open CAD assembly",
              "label": "Open CAD assembly",
              "caption": "The opening view shows the hinge axis, spring region, and optical opening."
            },
            {
              "src": "assets/images/spo2/hinge-cad.png",
              "alt": "Hinge and torsion spring detail",
              "label": "Hinge and torsion spring detail",
              "caption": "The rear view exposes the hinge rod and torsion spring between the housing halves."
            },
            {
              "src": "assets/images/spo2/pcb-cad.png",
              "alt": "Internal electronics packaging",
              "label": "Internal electronics packaging",
              "caption": "A representative PCB is packaged within the upper enclosure alongside screw bosses and wire routing. The model illustrates packaging rather than a validated circuit design."
            }
          ],
          "number": "02"
        },
        {
          "title": "Consider how the shells would be made.",
          "eyebrow": "DESIGN FOR MANUFACTURING",
          "body": [
            "Draft-analysis views examine the enclosure components, including internal walls, bosses, mounting features, and the hinge region. The color maps make changes in face orientation visible and help identify areas for further moldability review."
          ],
          "media": [
            {
              "src": "assets/images/spo2/top-draft.png",
              "alt": "Upper housing draft analysis",
              "label": "Upper housing draft analysis",
              "caption": "Upper-shell analysis highlights internal walls, mounting bosses, and the sensor opening."
            },
            {
              "src": "assets/images/spo2/top-cover-draft.png",
              "alt": "Upper cover draft analysis",
              "label": "Upper cover draft analysis",
              "caption": "The cover view examines the screw features and display opening."
            },
            {
              "src": "assets/images/spo2/bottom-draft.png",
              "alt": "Lower housing draft analysis",
              "label": "Lower housing draft analysis",
              "caption": "The lower housing view includes hinge lugs, finger-contact geometry, and the optical opening."
            },
            {
              "src": "assets/images/spo2/bottom-base-draft.png",
              "alt": "Lower base draft analysis",
              "label": "Lower base draft analysis",
              "caption": "The base view shows the internal platform and mounting bosses."
            }
          ],
          "number": "03"
        },
        {
          "title": "Review the enclosure under load.",
          "eyebrow": "STRUCTURAL SIMULATION",
          "body": [
            "A Fusion 360 static-stress study was used to explore the upper enclosure’s response to an applied load. This is used to mimic the pressure it would feel when being pinched to open up the finger pocket. The supplied safety-factor easily exceeds the required limit."
          ],
          "media": [
            {
              "src": "assets/images/spo2/fea.png",
              "alt": "Upper enclosure static-stress safety-factor result",
              "label": "Upper enclosure static-stress safety-factor result",
              "caption": "Fusion 360 safety-factor plot: reported minimum 9.162 under the study’s modeled conditions."
            }
          ],
          "number": "04"
        },
        {
          "number": "05",
          "title": "Think beyond the outside shape.",
          "eyebrow": "LABOR & BILL OF MATERIALS (LBM)",
          "body": [
            "A preliminary bill of materials and cost model considered the housing halves, hinge covers, spring rod, torsion spring, optical components, display, battery, wrist strap, screws, and populated PCB. This extended the design exercise from an exterior concept to the parts and assembly work behind it.",
            "The cost work uses estimates rather than supplier quotations or production results. The next step is to connect the model to a finalized parts list, manufacturing assumptions, and an assembly sequence."
          ],
          "media": [
            {
              "src": "assets/images/spo2/lbm.png",
              "alt": "SpO₂ clip labor and bill of materials with component, assembly, packaging, tooling, and production-volume cost estimates",
              "label": "Labor & bill of materials",
              "caption": "LBM comparing component, assembly, tooling, and packaging cost estimates across production quantities of 5,000, 50,000, 150,000, and 500,000 units."
            }
          ]
        },
        {
          "number": "06",
          "title": "Make the interaction easy to understand.",
          "eyebrow": "RENDERING & COMMUNICATION",
          "body": [
            "Open and closed renderings communicate the device’s appearance, finger-contact surfaces, display, and strap. The contextual images place the concept in a pediatric setting, while the project video brings the design work together by simulating assembly."
          ],
          "media": [
            {
              "src": "assets/images/spo2/closed-render.png",
              "alt": "Closed clip rendering",
              "label": "Closed clip rendering",
              "caption": "Rounded enclosure, display graphic, and blue finger-contact surfaces."
            },
            {
              "src": "assets/images/spo2/open-render.png",
              "alt": "Open clip rendering",
              "label": "Open clip rendering",
              "caption": "The open view reveals the finger-contact area and sensor opening."
            },
            {
              "src": "assets/images/spo2/strap-render.png",
              "alt": "Clip and wrist strap rendering",
              "label": "Clip and wrist strap rendering",
              "caption": "The longer strap provides an additional attachment around the wrist."
            },
            {
              "src": "assets/images/spo2/open-context.png",
              "alt": "Open clip in presentation context",
              "label": "Open clip in presentation context",
              "caption": "The open product rendering communicates the finger-entry area in the same setting as the hero image.",
              "wide": true
            }
          ]
        }
      ],
      "caseHero": {
        "src": "assets/images/spo2/hero.png",
        "alt": "Pediatric SpO₂ clip concept",
        "label": "Pediatric SpO₂ clip concept",
        "caption": "The final presentation render pairs the white-and-blue enclosure with a wrist-retention strap."
      },
      "caseVideo": {
        "src": "assets/images/spo2/project-video.mp4",
        "poster": "assets/images/spo2/hero.png",
        "caption": "Assembly animation presenting the pediatric clip concept and its components."
      },
      "caseNextSteps": []
    },
    {
      "id": "speech-accessibility",
      "title": "Making Financial Phone Support More Accessible",
      "category": "Conceptual Design",
      "year": "2026",
      "summary": "UX research exploring how phone-based financial support can help people with speech disabilities access assistance with greater confidence.",
      "image": "assets/images/speech-accessibility/project-cover.svg",
      "imageAlt": "Speech bubble and waveform illustration for the speech accessibility research case study",
      "page": "speech-accessibility.html",
      "tools": [
        "UX Research",
        "Interview Moderation",
        "Research Synthesis",
        "Systems Thinking"
      ],
      "role": "Researcher; conducted two interviews and took notes for three more, alongside shared team research responsibilities.",
      "timeline": "Fall 2026 · Approximately two months",
      "challenge": "Understand barriers in phone-based financial support for people with speech disabilities.",
      "process": "Nine remote team interviews, iterative recruitment, qualitative synthesis, and system mapping.",
      "outcome": "Four insights and two priority opportunity areas for future solution development.",
      "gallery": [],
      "link": "",
      "linkLabel": "",
      "previewKind": "speech",
      "placeholder": false
    },
    {
      "id": "filament-finder",
      "title": "Filament Finder",
      "category": "Conceptual Design",
      "year": "2026",
      "summary": "An AI-assisted material selection tool that turns project details and ranked priorities into filament recommendations backed by experimental data, material descriptions, and customer reviews.",
      "image": "images/filament-finder/hero-spool.png",
      "imageAlt": "Mint-teal filament spool beside a material recommendation document",
      "page": "filament-finder.html",
      "tools": [
        "Product Design",
        "Python",
        "LLM Agents",
        "PCA"
      ],
      "role": "Product concept, interface design, data preparation, agent workflow, PCA analysis, and evaluation.",
      "timeline": "Fall 2026",
      "challenge": "Help beginner and intermediate makers select filament based on project needs.",
      "process": "Combined experimental data, material descriptions, and customer reviews with a tool-using LLM workflow and an offline PCA comparison.",
      "outcome": "A working Streamlit application and a 25-case baseline-versus-agent benchmark.",
      "gallery": [],
      "link": "https://530-final-strayton.streamlit.app/",
      "linkLabel": "Open Filament Finder",
      "placeholder": false
    },
    {
      "id": "future-of-making",
      "title": "The Future of Making",
      "category": "Conceptual Design",
      "year": "2026",
      "summary": "Exploring the future of making through signal research, contrasting scenarios, a co-design workshop, and MakeIt—followed by an individual third-future iteration.",
      "image": "assets/images/future-of-making/facilitators-introducing-the-local-and-locked-scenarios-beside-the-workshop-poster.webp",
      "imageAlt": "Introducing Local and Locked futures to participants beside the workshop poster",
      "page": "future-of-making.html",
      "tools": [
        "Design Futures",
        "Co-design",
        "Workshop Facilitation",
        "Digital Prototyping"
      ],
      "role": "Signal research, shared futures development, material-recovery concept, MakeIt design and prototyping, co-facilitation, and individual Guided scenario.",
      "timeline": "Fall 2026",
      "challenge": "Explore how emerging changes could shape access, independence, and responsibility in making.",
      "process": "Signal research, scenario building, backcasting, opportunity development, prototyping, and community co-design.",
      "outcome": "MakeIt concept prototype and a Guided future balancing everyday access with targeted safeguards.",
      "gallery": [],
      "link": "",
      "linkLabel": "",
      "placeholder": false
    },
    {
      "id": "disc-golf-simulator",
      "title": "Disc Golf Simulator",
      "category": "Design & Build",
      "year": "",
      "summary": "A senior design project connecting a wireless disc module, a physical throwing bay, and a playable virtual course.",
      "image": "assets/images/disc-golf/finalbay.jpg",
      "imageAlt": "Completed Team Fwooosh disc golf simulator bay",
      "previewKind": "disc",
      "tools": [
        "System integration",
        "Electronics",
        "Fabrication",
        "Interactive experience"
      ],
      "role": "Project details coming soon.",
      "timeline": "Project timeline coming soon.",
      "challenge": "A closer look at the design brief and the problem behind this project is coming soon.",
      "process": "Concept sketches, design decisions, and development images will be added here.",
      "outcome": "The finished design and project reflections will be added here.",
      "gallery": [],
      "link": "",
      "linkLabel": "View project",
      "placeholder": false,
      "page": "disc-golf.html"
    },
    {
      "id": "crayola-boat",
      "title": "Crayola Boat",
      "category": "Design & Build",
      "year": "",
      "summary": "A Crayola-inspired boat built for Charlotte’s BYOB competition, supported by a Duke Innovation Co-Lab grant and recognized with the Open Division Style Award.",
      "image": "assets/images/crayola-boat/finalassembly.jpg",
      "imageAlt": "Completed Crayola crayon box boat",
      "previewKind": "boat",
      "tools": [
        "CAD design",
        "3D printing",
        "Laser cutting",
        "Fabrication"
      ],
      "role": "Project details coming soon.",
      "timeline": "Project timeline coming soon.",
      "challenge": "A closer look at the design brief and the problem behind this project is coming soon.",
      "process": "Concept sketches, design decisions, and development images will be added here.",
      "outcome": "The finished design and project reflections will be added here.",
      "gallery": [],
      "link": "",
      "linkLabel": "View project",
      "placeholder": false,
      "page": "crayola-boat.html"
    }
  ],
  "resume": {
    "pdf": "assets/documents/Strayton_Resume.pdf",
    "summary": "Mechanical engineer and Engineer in Training (E.I.T.) with experience in design engineering, manufacturing, automation, and rapid prototyping. Pursuing a Master of Engineering in Design and Technology Innovation at Duke University.",
    "credentials": [
      "Engineer in Training (E.I.T.)",
      "Certified SolidWorks Professional (CSWP)"
    ],
    "experience": [
      {
        "title": "Design Engineering Intern",
        "organization": "Dimensional Innovations · Overland Park, KS",
        "dates": "June 2026 – August 2026",
        "bullets": [
          "Translated design concepts into manufacturable SolidWorks assemblies and bills of materials while sourcing components.",
          "Developed fabrication, assembly, and electrical drawing packages for custom elements.",
          "Incorporated design-review feedback and validation testing to improve solutions."
        ]
      },
      {
        "title": "Manufacturing Engineer",
        "organization": "Parker Hannifin Aerospace Filtration · Lancaster, PA",
        "dates": "June 2025 – June 2026",
        "bullets": [
          "Supported new product startups through 3D design, physical prototyping, and manufacturing process development.",
          "Troubleshot manufacturing issues to improve process performance, quality, and efficiency.",
          "Collaborated with automation vendors and integrators to design, test, and integrate new production equipment."
        ]
      },
      {
        "title": "Manufacturing Engineering Leadership Development Associate",
        "organization": "Parker Hannifin Innovation Center · Columbia, TN",
        "dates": "June 2024 – June 2025",
        "bullets": [
          "Used Inventor and 3D printing for rapid prototyping to solve manufacturing problems.",
          "Designed and implemented automated manufacturing machinery to reduce costs and increase throughput.",
          "Led research into the feasibility of 3D printing for mass production and presented findings to company leadership."
        ]
      },
      {
        "title": "Lean Manufacturing Engineering Intern",
        "organization": "Parker Hannifin Aerospace Filtration · Greensboro, NC",
        "dates": "May 2023 – December 2023",
        "bullets": [
          "Modeled components and drafted drawings for more than 20 filtration products and fixtures in SolidWorks and Inventor.",
          "Tested and validated tight dimensional tolerances on aerospace components.",
          "Led multiple new product introductions, assembling full shop packets and releasing them in the local ERP system."
        ]
      }
    ],
    "education": [
      {
        "title": "Master of Engineering, Design and Technology Innovation",
        "organization": "Duke University · Durham, NC",
        "dates": "Expected December 2027",
        "bullets": []
      },
      {
        "title": "Bachelor of Science, Engineering",
        "organization": "Wake Forest University · Winston-Salem, NC",
        "dates": "May 2024",
        "bullets": [
          "Mechanical and electrical engineering concentrations; minor in mathematics.",
          "GPA: 3.87"
        ]
      }
    ],
    "projects": [
      {
        "title": "Dispense and Weld Machine",
        "organization": "Engineering project",
        "dates": "February 2025 – September 2025",
        "bullets": [
          "Developed an automated system integrating dual welds and adhesive dispensing in one machine.",
          "Applied human-centered design principles for accessibility, ergonomics, and employee safety.",
          "Delivered $250K in annual labor savings while improving throughput, weld consistency, and process efficiency."
        ]
      },
      {
        "title": "Polyurethane Quad-Sealing Production Mold",
        "organization": "Engineering project",
        "dates": "August 2024 – December 2024",
        "bullets": [
          "Developed a mold to seal a 2 ft × 2 ft × 4 in filter on four sides in polyurethane in a single dispense shot.",
          "Used resin 3D printing to achieve tight tolerances around the filter geometry.",
          "Developed full-size aluminum tooling through iterative 3D-printed prototyping and validation."
        ]
      },
      {
        "title": "Disc Golf Simulator",
        "organization": "Engineering project",
        "dates": "August 2023 – May 2024",
        "bullets": [
          "Created a disc module with onboard sensors to track throw data and send it to a local computer.",
          "Developed software to display a throw projection in a gamified environment.",
          "Participated in monthly stakeholder design reviews and demonstrated the simulator at a project showcase."
        ]
      }
    ],
    "leadership": [
      {
        "title": "Machine Shop Instructor",
        "organization": "make717 – Lancaster Community Makerspace · Lancaster, PA",
        "dates": "August 2025 – June 2026",
        "bullets": [
          "Organized and led training workshops on manual and CNC machining.",
          "Handled equipment maintenance, validation, and standard operating procedure documentation."
        ]
      }
    ]
  },
  "subtitle": "Mechanical Engineer"
};
