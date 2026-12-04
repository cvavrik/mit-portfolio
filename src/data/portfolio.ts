export type ModalityTag =
  | "All"
  | "Wetware"
  | "Computational Bio"
  | "AI / ML"
  | "Hardware"
  | "Design";

export interface MediaAsset {
  filename: string;
  path: string;
  type: "image" | "video";
  caption: string;
  todoPlaceholder: string;
}

export interface ArchitectureNode {
  id: string;
  title: string;
  subtitle: string;
}

export interface ExecutionItem {
  title: string;
  description: string;
}

export interface MetricsTable {
  title: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface FeatureSpotlight {
  title: string;
  description: string;
  media: MediaAsset[];
  downloadLink?: OutcomeLink;
}

export interface OutcomeLink {
  label: string;
  url: string;
  isTodo?: boolean;
  download?: boolean;
}

export interface ProjectData {
  priority: number;
  slug:
    | "physarum"
    | "protein-design"
    | "django-vision"
    | "genofit"
    | "charlievavrik-com";
  route: string;
  title: string;
  subtitle?: string;
  role: string;
  timeline: string;
  tags: Exclude<ModalityTag, "All">[];
  stack: string;
  cardHook: string;
  thumbnail: MediaAsset;
  heroAsset?: MediaAsset;
  thesisHook: string;
  theTension: string;
  architectureFlowRaw: string;
  architectureNodes: ArchitectureNode[];
  architectureSummary: string;
  executionSubsystems: ExecutionItem[];
  metricsTable?: MetricsTable;
  spotlight?: FeatureSpotlight;
  processReceipts: MediaAsset[];
  outcomeLinks: OutcomeLink[];
  limitationToMitBridge: string;
}

export interface EssayItem {
  title: string;
  coreTheme: string;
  publishedUrl: string;
  isTodo?: boolean;
}

export interface GlobalSiteConfig {
  name: string;
  targetProgram: string;
  coreThesis: string;
  researchStatement: string;
  liveDomain: string;
  email: string;
  githubUrl: string;
  substackUrl: string;
  cvPdfPath: string;
  modalityTags: ModalityTag[];
  navItems: {
    label: string;
    href: string;
    external?: boolean;
  }[];
}

export const SITE_CONFIG: GlobalSiteConfig = {
  name: "Charlie Vavrik",
  targetProgram: "MIT Media Lab (MAS, MS/PhD, Fall 2027)",
  coreThesis:
    "Building tangible, AI-mediated hardware interfaces that translate latent biological intelligence into human-legible forms for real-time interaction and co-growth.",
  researchStatement:
    "I build tangible, AI-mediated interfaces that bridge biological intelligence and human affect, driving a shift from passive observation to active co-creation.",
  liveDomain: "https://charlievavrik.com/portfolio",
  email: "[TODO: Email]",
  githubUrl: "[TODO: GitHub URL]",
  substackUrl: "https://charlievavrik.substack.com/",
  cvPdfPath: "/assets/Charlie_Vavrik_CV.pdf",
  modalityTags: [
    "All",
    "Wetware",
    "Computational Bio",
    "AI / ML",
    "Hardware",
    "Design",
  ],
  navItems: [
    { label: "Work", href: "/" },
    { label: "Writing", href: "/writing" },
    { label: "About", href: "/about" },
    { label: "CV", href: "/assets/Charlie_Vavrik_CV.pdf", external: true },
  ],
};

export const PROJECTS: ProjectData[] = [
  {
    priority: 1,
    slug: "physarum",
    route: "/work/physarum",
    title: "PHYSARUM AND ME AND YOU",
    subtitle: "Rig, Bio-Typography & Exhibition",
    role: "Sole Builder & Curator",
    timeline: "2025–2026",
    tags: ["Wetware", "Hardware", "Design"],
    stack:
      "Physarum polycephalum, Agar & Sterilized Oats (Aseptic Home Setup), Canon Rebel EOS T6, Time-Lapse Intervalometer, Custom Lighting/Capture Rig, Final Cut Pro, B&W SVG Vectorization, Birdfont",
    cardHook:
      "Co-creating a live art exhibition with Physarum polycephalum—translating non-human biological agency into human-legible media.",
    thumbnail: {
      filename: "physarum_thumb.mp4",
      path: "/assets/physarum_thumb.mp4",
      type: "video",
      caption: "9-day Physarum polycephalum time-lapse growth preview",
      todoPlaceholder: "[TODO: physarum_thumb.mp4]",
    },
    heroAsset: {
      filename: "physarum_hero_loop.mp4",
      path: "/assets/physarum_hero_loop.mp4",
      type: "video",
      caption: "10–15s color-corrected 9-day growth loop",
      todoPlaceholder: "[TODO: physarum_hero_loop.mp4]",
    },
    thesisHook:
      "Co-creating a nine-day time-lapse exhibition, custom typeface, and essay with Physarum polycephalum—translating non-human biological agency into human-legible media from a Manhattan apartment with no wet-lab access.",
    theTension:
      "Paul Cézanne painted Mont Sainte-Victoire dozens of times trying to capture the dynamic act of perception, yet static oil paint struggles to bridge the divide between subject and object. Traditional bioengineering falls into a similar trap, flattening biological agency under deterministic control. I sought to explore what happens when creation becomes a two-way negotiation with a living medium: setting the initial environmental conditions for growth while allowing for the spatial intelligence and agency of Physarum polycephalum to play out.",
    architectureFlowRaw:
      "Home Aseptic Cultivation (Agar + Sterilized Oats) → Custom Apartment Capture Rig (Canon Rebel EOS T6 + Intervalometer + Controlled Lighting) → Post-Production & Cinematography (Color Correction, Time-Lapse Sequencing) → Dual Human-Legible Outputs: (1) Gallery Exhibition (Mapped to Reference Artwork + Curated Score) & (2) Custom Bio-Typeface (Frame Crop → B&W SVG → Birdfont).",
    architectureNodes: [
      {
        id: "cultivation",
        title: "Home Aseptic Cultivation",
        subtitle: "Agar + Sterilized Oats",
      },
      {
        id: "capture-rig",
        title: "Custom Capture Rig",
        subtitle: "Canon EOS T6 + Intervalometer + Controlled Lighting",
      },
      {
        id: "post-prod",
        title: "Post-Production",
        subtitle: "Color Correction & Time-Lapse Sequencing",
      },
      {
        id: "dual-outputs",
        title: "Dual Human-Legible Outputs",
        subtitle: "(1) Gallery Exhibition & Score · (2) Bio-Typeface (SVG → Birdfont)",
      },
    ],
    architectureSummary:
      "Because I had no wet-lab access, every process step—from sterile organismal cultivation to multi-day optical capture and exhibition production—had to be engineered to run reliably inside a cramped Manhattan apartment. The pipeline translates nine continuous days of biological growth into two human-legible formats: an interactive gallery installation and a novel digital typeface.",
    executionSubsystems: [
      {
        title: "Apartment Wetware Cultivation",
        description:
          "Developed an improvised aseptic cultivation protocol at home, running iteration after iteration to stabilize Physarum growth and control contamination across agar plates and oat-flake nutrient maps without lab infrastructure.",
      },
      {
        title: "Time-Lapse Hardware Rig & Cinematography",
        description:
          "Built a custom physical capture rig pairing a Canon Rebel EOS T6, an external intervalometer, and dialed-in framing and lighting to document nine continuous days of expansion and network pruning, followed by color correction and video post-production.",
      },
      {
        title: "Bio-Typography (Side Project)",
        description:
          "Scanned growth frames for emergent letterforms, cropped and converted them into black-and-white SVG vectors, imported and cleaned up each glyph in Birdfont, and compiled an installable custom font.",
      },
      {
        title: "Exhibition Curation & Production",
        description:
          "Organized and hosted PHYSARUM AND ME AND YOU in a Manhattan gallery space—mapping the organism's growth to a reference art piece, curating an accompanying musical score/playlist, and writing interpretive scripts and descriptive aids alongside a long-form Substack essay.",
      },
    ],
    spotlight: {
      title: "Bio-Typography: The Slime Mold Font",
      description:
        "Scanning nine days of Physarum polycephalum growth frames for emergent letterforms, each glyph was isolated, vectorized into black-and-white SVGs, cleaned in Birdfont, and compiled into a real, installable TrueType typeface.",
      media: [
        {
          filename: "physarum_font_o.png",
          path: "/assets/physarum_font_o.png",
          type: "image",
          caption:
            "Emergent 'O' glyph isolated from slime mold growth and framed in Birdfont.",
          todoPlaceholder: "[TODO: physarum_font_o.png]",
        },
        {
          filename: "physarum_font_video.mp4",
          path: "/assets/physarum_font_video.mp4",
          type: "video",
          caption:
            "Typing live with the compiled Slime Mold Font (.ttf).",
          todoPlaceholder: "[TODO: physarum_font_video.mp4]",
        },
      ],
      downloadLink: {
        label: "Download Slime Mold Font (.ttf)",
        url: "/assets/SlimeMoldFont.ttf",
        isTodo: false,
        download: true,
      },
    },
    processReceipts: [
      {
        filename: "physarum_poster.jpg",
        path: "/assets/physarum_poster.jpg",
        type: "image",
        caption:
          "Exhibition poster for PHYSARUM AND ME AND YOU (1030 6th Ave, Manhattan) with curatorial manifesto.",
        todoPlaceholder: "[TODO: physarum_poster.jpg]",
      },
      {
        filename: "physarum_crowd.jpg",
        path: "/assets/physarum_crowd.jpg",
        type: "image",
        caption:
          "Installation view from PHYSARUM AND ME AND YOU in Manhattan, with visitors interacting in front of the Mont Sainte-Victoire projection.",
        todoPlaceholder: "[TODO: physarum_crowd.jpg]",
      },
      {
        filename: "physarum_rig.jpg",
        path: "/assets/physarum_rig.jpg",
        type: "image",
        caption:
          "Apartment time-lapse rig setup: DSLR, intervalometer, and lighting calibration.",
        todoPlaceholder: "[TODO: physarum_rig.jpg]",
      },
      {
        filename: "physarum_plates.jpg",
        path: "/assets/physarum_plates.jpg",
        type: "image",
        caption:
          "Early cultivation iterations—debugging agar consistency and contamination without a wet lab.",
        todoPlaceholder: "[TODO: physarum_plates.jpg]",
      },
      {
        filename: "physarum_iterations.jpg",
        path: "/assets/physarum_iterations.jpg",
        type: "image",
        caption:
          "Process documentation capturing key engineering hurdles, failed runs, and artistic iterations.",
        todoPlaceholder: "[TODO: physarum_iterations.jpg]",
      },
    ],
    outcomeLinks: [
      {
        label: "Custom Slime Mold Font (.ttf)",
        url: "/assets/SlimeMoldFont.ttf",
        isTodo: false,
        download: true,
      },
      {
        label: "Substack Essay",
        url: "https://charlievavrik.substack.com/p/physarum-and-me-and-you",
        isTodo: false,
      },
    ],
    limitationToMitBridge:
      "Through this project I learned to culture living organisms under real-world constraints, build custom capture rigs, and translate biological agency into compelling human-legible media—yet my interaction remained limited after setting the initial plate conditions. At the Media Lab, I want to close that loop: pairing multimodal AI with real-time physical actuation to sense biological states at meaningful depths and co-steer living matter on the fly.",
  },
  {
    priority: 2,
    slug: "protein-design",
    route: "/work/protein-design",
    title: "De Novo Protein Design Workflow",
    subtitle: "Influenza A Epitope Mimotopes",
    role: "Independent Researcher (Advised by Dr. Keith Kozminski, UVA)",
    timeline: "2024–2025 (Echols Interdisciplinary Major Thesis)",
    tags: ["Computational Bio", "AI / ML"],
    stack:
      "RFdiffusion (v1.1.1 / ColabDesign), ProteinMPNN, AlphaFold / AlphaFold 3, Custom Batch Structural Analysis Software (Python), IEDB, UniProt, RCSB PDB Pairwise Alignment, Google Colab",
    cardHook:
      "De novo design of Influenza A discontinuous epitope mimotopes using an integrated RFdiffusion, ProteinMPNN, AlphaFold, and custom batch-evaluation pipeline.",
    thumbnail: {
      filename: "protein_thumb.png",
      path: "/assets/protein_thumb.png",
      type: "image",
      caption:
        "End-to-end computational pipeline integrating IEDB/UniProt, RFdiffusion, ProteinMPNN, and AlphaFold",
      todoPlaceholder: "[TODO: protein_thumb.png]",
    },
    heroAsset: {
      filename: "protein_hero_render.png",
      path: "/assets/protein_hero_render.png",
      type: "image",
      caption:
        "End-to-end computational pipeline integrating IEDB/UniProt, RFdiffusion, ProteinMPNN, and AlphaFold",
      todoPlaceholder: "[TODO: protein_hero_render.png]",
    },
    thesisHook:
      "An end-to-end generative structural biology pipeline that scaffolds discontinuous Influenza A Hemagglutinin epitopes into novel de novo protein mimotopes with high spatial fidelity.",
    theTension:
      "Rapidly mutating pathogens like Influenza A require novel vaccines that elicit neutralizing antibodies against discontinuous epitopes—amino acid residues distant in primary sequence but brought together in 3D space. Whole-antigen vaccines dilute immunity toward non-neutralizing sites, while traditional grafting onto pre-existing scaffolds or VLPs frequently distorts epitope geometry. I built and validated an end-to-end generative ML workflow to design entirely novel protein scaffolds around fixed discontinuous epitope residues from scratch.",
    architectureFlowRaw:
      "Epitope & Sequence Sourcing (IEDB + UniProt → AlphaFold 3 PDB) → Motif-Conditioned Backbone Generation (RFdiffusion Contigs) → Sequence Design (ProteinMPNN) → Structure Prediction (AlphaFold) → Custom Batch Inter-Residue Distance Analysis & Structural Validation (RCSB PDB RMSD & TM-Score).",
    architectureNodes: [
      {
        id: "sourcing",
        title: "Epitope & Sequence Sourcing",
        subtitle: "IEDB + UniProt → AlphaFold 3 PDB",
      },
      {
        id: "rfdiffusion",
        title: "Motif-Conditioned Backbones",
        subtitle: "RFdiffusion Contigs (v1.1.1)",
      },
      {
        id: "mpnn",
        title: "Inverse Folding",
        subtitle: "ProteinMPNN Sequence Design",
      },
      {
        id: "alphafold",
        title: "Structure Prediction",
        subtitle: "AlphaFold 3D Folding",
      },
      {
        id: "validation",
        title: "Custom Batch Validation",
        subtitle: "Pairwise Å Distance + RMSD & TM-Score",
      },
    ],
    architectureSummary:
      "Starting from the native Influenza A Hemagglutinin sequence and four discontinuous epitope residues (H45, K294, T384, N389 on Chain A), the pipeline fixes those spatial coordinates via RFdiffusion motif scaffolding, designs compatible sequences with ProteinMPNN, predicts folding with AlphaFold, and runs custom batch-comparison software to measure inter-residue epitope fidelity against the native reference alongside pairwise structural alignment.",
    executionSubsystems: [
      {
        title: "Target Formulation & Motif Conditioning",
        description:
          "Sourced the discontinuous neutralizing epitope (H45, K294, T384, N389) from IEDB and native HA sequence from UniProt (folded to PDB via AlphaFold 3), encoding the spatial constraints into RFdiffusion using the contig string 5-15/A45/5-199/A294/5-40/A384/1-4/A389/5-15 to generate variable-length connecting backbones.",
      },
      {
        title: "Generative Structural Pipeline",
        description:
          "Executed motif-conditioned backbone generation in RFdiffusion (v1.1.1 via sokrypton/ColabDesign), inverse folding in ProteinMPNN, and 3D structure prediction in AlphaFold—producing 70 distinct de novo protein scaffolds from identical input constraints.",
      },
      {
        title: "Custom Batch Evaluation Software & Quantitative Filtering",
        description:
          "Built custom software to compare generated PDB structures against the native Hemagglutinin reference in batches—automatically calculating pairwise inter-residue distances across the four target epitope residues to quantify how faithfully native geometry was preserved. Combined these batch distance metrics (< 3.0 Å avg. error) with RCSB PDB alignment thresholds (RMSD < 2.0 Å, TM-Score > 0.8): out of 70 generated designs, 22 achieved < 3.0 Å average epitope distance error and 16 passed all structural stability thresholds.",
      },
    ],
    metricsTable: {
      title: "Top 3 Lead Mimotopes",
      headers: [
        "Candidate",
        "Avg. Distance Diff",
        "RMSD",
        "TM-Score",
        "Notes",
      ],
      rows: [
        [
          "Design 1",
          "1.40 Å",
          "1.70 Å",
          "0.92",
          "Pairwise deviations 0.34–2.82 Å (2.4–10.3%)",
        ],
        ["Design 2", "1.82 Å", "0.84 Å", "0.92", "Lowest backbone RMSD"],
        ["Design 3", "1.96 Å", "1.68 Å", "0.92", "Sub-2 Å epitope fidelity"],
      ],
      footnote:
        "Filtered from 70 de novo generated scaffolds (22 < 3.0 Å avg. distance error; 16 passing RMSD < 2.0 Å and TM-Score > 0.8).",
    },
    processReceipts: [
      {
        filename: "thesis_fig3_3d_comparison.png",
        path: "/assets/thesis_fig3_3d_comparison.png",
        type: "image",
        caption:
          "3D structural comparison: native Influenza A Hemagglutinin discontinuous epitope (blue) vs. de novo mimotope scaffold (red).",
        todoPlaceholder: "[TODO: thesis_fig3_3d_comparison.png]",
      },
    ],
    outcomeLinks: [
      {
        label: "Full Undergraduate Thesis (PDF)",
        url: "/assets/Charlie_Vavrik_Thesis_2025.pdf",
        isTodo: false,
      },
      {
        label: "Computational Pipeline (ColabFold)",
        url: "https://github.com/sokrypton/colabfold",
        isTodo: false,
      },
      {
        label: "Batch Comparison Tool (ProteinStructureMapper)",
        url: "https://github.com/cvavrik/ProteinStructureMapper",
        isTodo: false,
      },
    ],
    limitationToMitBridge:
      "While this pipeline proved that biological deep learning models can navigate biology's high-dimensional latent space with high precision, its utility is limited as a computational simulation—wet-lab expression, biophysical characterization, and antibody-binding assays are needed to verify true antigenic mimicry. At the Media Lab, I want to bridge this exact gap: coupling biological ML techniques directly with wetware instrumentation so that computational models of biology can be grounded in wet-lab ground truth.",
  },
  {
    priority: 3,
    slug: "django-vision",
    route: "/work/django-vision",
    title: "DjangoVision",
    subtitle: "Embodied Telemetry & Voice Agent",
    role: "Sole Builder",
    timeline: "2026",
    tags: ["Hardware", "AI / ML"],
    stack:
      "Tapo Overhead IP Camera (RTSP), Ultralytics YOLO11n, OpenCV (HoughCircles), MobileNetV3-Small, Python, FastAPI, Ollama (llama3.2), gTTS & Web Speech API, iOS Shortcuts + NFC",
    cardHook:
      'A "physical-to-persona" edge computer-vision, NFC, and local LLM pipeline translating a real dog\'s eating, drinking, and walk telemetry into an embodied voice interface.',
    thumbnail: {
      filename: "django_thumb.mp4",
      path: "/assets/django_thumb.mp4",
      type: "video",
      caption:
        "Annotated overhead YOLO11n + HoughCircles feed with live fill telemetry",
      todoPlaceholder: "[TODO: django_thumb.mp4]",
    },
    heroAsset: {
      filename: "django_cv_feed.mp4",
      path: "/assets/django_cv_feed.mp4",
      type: "video",
      caption:
        "Annotated overhead YOLO11n + HoughCircles feed alongside live glassmorphic dashboard & voice UI",
      todoPlaceholder: "[TODO: django_cv_feed.mp4]",
    },
    thesisHook:
      'A "physical-to-persona" grounding pipeline that translates continuous edge computer-vision and NFC telemetry from a real dog\'s daily life into physiological drives for an embodied, local-LLM voice agent.',
    theTension:
      "What is stopping us from speaking with our pets? How do we translate non-human behavior and affect into human-legible media? I built DjangoVision to address that problem: passively sensing my dog Django's actual physical behavior and translating recorded signals into more meaningful representations of feeling and sentiment (hunger, thirst, energy) that can be used to truthfully ground a digital persona.",
    architectureFlowRaw:
      "Physical Sensors (Overhead Tapo RTSP Camera + Door NFC Tag / iOS Shortcuts) → Edge CV & State Machine (YOLO11n + HoughCircles Rim Lock + 4-State Hysteresis + Hybrid MobileNetV3/HSV Fill Estimator) → Telemetry & Drive Translation (24h Aggregation → Hunger/Thirst/Energy Drives) → Embodied Voice & Web UI (FastAPI + Local llama3.2 via Ollama + gTTS / Web Speech API).",
    architectureNodes: [
      {
        id: "sensors",
        title: "Physical Sensors",
        subtitle: "Overhead Tapo RTSP + Door NFC / iOS Shortcuts",
      },
      {
        id: "edge-cv",
        title: "Edge CV & State Machine",
        subtitle: "YOLO11n + HoughCircles + 4-State Hysteresis + Hybrid Fill CNN/HSV",
      },
      {
        id: "drive-translation",
        title: "Telemetry & Drive Translation",
        subtitle: "24h Aggregation → Hunger / Thirst / Energy Drives",
      },
      {
        id: "voice-ui",
        title: "Embodied Voice & Web UI",
        subtitle: "FastAPI + Local llama3.2 (Ollama) + gTTS / Web Speech",
      },
    ],
    architectureSummary:
      "An overhead Tapo RTSP camera and an iCloud-synced walk tracker continuously feed physical events into a single-instance Python daemon. Instead of dumping raw timestamps into a chatbot, a translation layer converts 24-hour eating, drinking, and walk telemetry into qualitative physiological drives injected invisibly into a local llama3.2 prompt—allowing Django to speak naturally about his real physical state through a push-to-talk web dashboard.",
    executionSubsystems: [
      {
        title: "Resilient Edge CV & Hysteresis State Machine (bowl_monitor.py)",
        description:
          "Paired Ultralytics YOLO11n (monitoring top-down dog/cat detections at conf=0.18) with OpenCV HoughCircles to dynamically lock onto nudged stainless-steel bowl rims rather than drifting static polygons. Built a 4-state debounce engine (IDLE → CONFIRMING → ENGAGED → DEBOUNCING_ABSENCE) to filter transient passes and absorb mid-meal detection dropouts, protected by an fcntl OS file lock.",
      },
      {
        title: "Hybrid Bowl Fill Volume Estimator",
        description:
          "Upgraded a custom-trained MobileNetV3-Small binary classifier into a continuous 0–100% tri-state (empty, partial, full) estimator by fusing CNN logit differences with an inner-circle HSV kibble mask and bare-steel specular glare detection.",
      },
      {
        title: "Physical-to-Persona Drive Translation",
        description:
          "Merged passive vision logs with iCloud-synced walk logs to compute qualitative hunger, thirst, and energy drives—grounding a local llama3.2 (Ollama) persona without robotic stat recitals.",
      },
      {
        title: "Real-World Edge-Case Engineering & Voice UI",
        description:
          "Solved physical-world failure modes—including touching-bowl overlap disambiguation (FOOD ↔ WATER hand-offs), hardwood-floor/kibble color collisions, and monochrome IR night-vision fallbacks—served through a FastAPI dark-mode glassmorphic dashboard with gTTS and Web Speech API voice chat.",
      },
    ],
    processReceipts: [
      {
        filename: "django_annotated_feed.png",
        path: "/assets/django_annotated_feed.png",
        type: "image",
        caption:
          "Annotated overhead Tapo RTSP feed showing YOLO11n bounding boxes, HoughCircles dynamic rim lock, and live fill estimation.",
        todoPlaceholder: "[TODO: django_annotated_feed.png]",
      },
      {
        filename: "django_edge_cases.png",
        path: "/assets/django_edge_cases.png",
        type: "image",
        caption:
          "Debugging physical edge cases: touching-bowl overlap disambiguation, bare-steel specular glare masking, and IR night-vision fallback.",
        todoPlaceholder: "[TODO: django_edge_cases.png]",
      },
      {
        filename: "django_dashboard.png",
        path: "/assets/django_dashboard.png",
        type: "image",
        caption:
          "Dark-mode FastAPI dashboard displaying live camera preview, food bowl fill progress, hydration/walk telemetry, and push-to-talk voice chat.",
        todoPlaceholder: "[TODO: django_dashboard.png]",
      },
    ],
    outcomeLinks: [
      {
        label: "GitHub Repo",
        url: "[TODO: GitHub Repo URL]",
        isTodo: true,
      },
      {
        label: "Demo Video / Voice Interaction Clip",
        url: "[TODO: Demo Video URL]",
        isTodo: true,
      },
    ],
    limitationToMitBridge:
      "DjangoVision proved I can ship a resilient, local-first multimodal translation stack that turns messy real-world sensing into an intuitive, truthful human interface—not just logging data, but translating physical state into legible agency. At the Media Lab, I want to extend this exact sensing-to-translation architecture from a pet's bowls to living cellular and molecular telemetry, turning opaque biological signals into tangible, human-interpretable modes of communication.",
  },
  {
    priority: 4,
    slug: "genofit",
    route: "/work/genofit",
    title: "GenoFit",
    subtitle: "Nucleate NextGen BioAgents Hackathon",
    role: "Project Lead (Team of 4: Charlie Vavrik, Hana Elmowafy, Arusha Kelkar, Kristina Villanti)",
    timeline: "June 2026",
    tags: ["AI / ML", "Design"],
    stack:
      "Python, FastAPI, SQLite, pdfplumber, Nebius Token Factory (openai/gpt-oss-120b-fast), Junction Wearable API (Oura/Fitbit/Garmin), Apple Health XML, HTML/CSS/JS, Cursor",
    cardHook:
      "A local-first pharmacogenomics and wearables platform that explains Apple Health, Oura, and Fitbit metrics through the lens of a user's GeneSight DNA report.",
    thumbnail: {
      filename: "genofit_thumb.jpg",
      path: "/assets/genofit_thumb.jpg",
      type: "image",
      caption:
        "Presenting GenoFit at the Nucleate NextGen BioAgents Hackathon",
      todoPlaceholder: "[TODO: genofit_thumb.jpg]",
    },
    heroAsset: {
      filename: "genofit_pitch.jpg",
      path: "/assets/genofit_pitch.jpg",
      type: "image",
      caption:
        "Presenting GenoFit to judges, earning a Top 10 finish at the Nucleate NextGen BioAgents Hackathon.",
      todoPlaceholder: "[TODO: genofit_pitch.jpg]",
    },
    thesisHook:
      "A local-first pharmacogenomics and wearables platform that interprets continuous biometric telemetry (HRV, sleep, resting HR, recovery) through the lens of a user's GeneSight gene variants.",
    theTension:
      "Consumers increasingly hold both static clinical health records (like GeneSight pharmacogenomic reports) and massive streams of continuous wearable data (Apple Health, Oura, Fitbit), yet the two live in completely separate silos—leaving people staring at opaque gene acronyms (COMT, MTHFR, CYP2D6) that can't be connected to sleep recovery scores. We built GenoFit to fuse these two biological layers into a single, local-first conversational interface that connects sources of health data to deliver more connected, meaningful insights.",
    architectureFlowRaw:
      "Biological Inputs (GeneSight PDF + Local Apple Health export.xml + Junction API for Oura/Fitbit/Garmin) → Dual Parsers (pdfplumber + LLM/Regex Gene Extraction & XML Metric Summarizer) → Local SQLite Session Store (genofit.db) → GenomeCoach Reasoning Layer (FastAPI + Nebius Token Factory / openai/gpt-oss-120b-fast) → Plain-English Web Chat UI.",
    architectureNodes: [
      {
        id: "bio-inputs",
        title: "Biological Inputs",
        subtitle: "GeneSight PDF + Apple Health export.xml + Junction API",
      },
      {
        id: "dual-parsers",
        title: "Dual Parsers",
        subtitle: "pdfplumber + LLM/Regex Gene Extraction & XML Summarizer",
      },
      {
        id: "sqlite-store",
        title: "Local Session Store",
        subtitle: "SQLite (genofit.db) — Zero Cloud Raw-Record Leakage",
      },
      {
        id: "genome-coach",
        title: "GenomeCoach Reasoning",
        subtitle: "FastAPI + Nebius Token Factory (gpt-oss-120b-fast)",
      },
      {
        id: "web-chat",
        title: "Plain-English Chat UI",
        subtitle: "Genotype-Grounded Biometric Q&A",
      },
    ],
    architectureSummary:
      "Users upload a GeneSight PDF and a local Apple Health export.xml (50–500 MB) or sync wearables via Junction. A FastAPI backend extracts structured gene-phenotype pairs and summarizes physiological metrics into a local SQLite database, grounding a GenomeCoach LLM interface on Nebius Token Factory so raw health records stay local while users query their biology in plain English.",
    executionSubsystems: [
      {
        title: "My Specific Contribution",
        description:
          "As Project Lead, I authored the product specifications and system requirements—aligning our team to pair a robust local-first technical backend with an intuitive, plain-English user interface—and led our final pitch to the judging panel, earning a Top 10 finish.",
      },
      {
        title: "Resilient Pharmacogenomic Parsing (parsers/genesight.py)",
        description:
          "Extracted raw clinical text via pdfplumber and mapped gene-phenotype pairs (COMT, SLC6A4, MTHFR, CYP2D6, CYP2C19, etc.) into structured JSON using GPT-OSS on Nebius, backed by a deterministic regex fallback if inference fails.",
      },
      {
        title: "Multi-Source Wearable Fusion (parsers/apple_health.py + Junction API)",
        description:
          "Built local parsing for large Apple Health XML exports (300+ MB) to compute HRV, sleep, resting HR, and recovery summaries, with optional Oura/Garmin/Fitbit metric merging via Junction's sandbox/OAuth API.",
      },
      {
        title: "Local-First Agentic Interface (GenomeCoach)",
        description:
          "Wired a FastAPI backend, SQLite session store (genofit.db), and lightweight HTML/CSS/JS frontend so users can ask plain-English questions about their biometric trends grounded directly in their pharmacogenomic profile.",
      },
    ],
    processReceipts: [],
    outcomeLinks: [
      {
        label: "GitHub Repo",
        url: "https://github.com/krxstxna/NewBiohack",
        isTodo: false,
      },
    ],
    limitationToMitBridge:
      "GenoFit demonstrated how powerfully a multimodal translation layer can demystify personal biology—turning static clinical PDFs and dense biometric exports into human-legible dialogue. At the Media Lab, I want to push this beyond retrospective health logs and screen-bound chat into tangible, real-time bio-interfaces where patients and designers can directly sense and converse with living cellular systems.",
  },
  {
    priority: 5,
    slug: "charlievavrik-com",
    route: "/work/charlievavrik-com",
    title: "charlievavrik.com",
    subtitle: "8-Bit Interactive Ocean & Kraken Boss Engine",
    role: "Sole Builder, Game Engine & Pixel-Art Designer",
    timeline: "2026",
    tags: ["Design"],
    stack:
      "TypeScript, React 19, HTML5 Canvas 2D (60fps custom OceanEngine), Web Audio API (zero-dependency 8-bit chiptune synth), Custom Pixel-Art Sprite Sheets, Vite, Tailwind CSS, Vercel Rewrites",
    cardHook:
      "A custom 60fps 8-bit HTML5 Canvas ocean ecosystem where visitors pilot a shark to chomp category fish, trigger crab bone-cleanup cycles, and unlock a hidden Kraken boss battle.",
    thumbnail: {
      filename: "ocean_scene.jpg",
      path: "/assets/ocean_scene.jpg",
      type: "image",
      caption:
        "Full-bleed 8-bit ocean canvas on charlievavrik.com: playable shark, 5 category fish, and bottom-dwelling cleanup crab",
      todoPlaceholder: "[TODO: ocean_scene.jpg]",
    },
    heroAsset: {
      filename: "ocean_scene.jpg",
      path: "/assets/ocean_scene.jpg",
      type: "image",
      caption:
        "Interactive 8-bit ocean ecosystem on charlievavrik.com — navigate by swimming into category fish instead of clicking static links",
      todoPlaceholder: "[TODO: ocean_scene.jpg]",
    },
    thesisHook:
      "Reimagining the personal website as a living, playable 8-bit marine ecosystem—built from scratch with a 1,800-line TypeScript Canvas 2D engine, Web Audio chiptune synthesizer, and a hidden multi-phase Kraken boss fight that rewards victors with a direct calendar invite.",
    theTension:
      "Most personal websites reduce a builder's identity to a sterile vertical list of hyperlinks—passive pages you skim in five seconds and forget. I wanted charlievavrik.com to embody the same playful, ecological curiosity that drives my research: turning navigation itself into an embodied interaction where every click or keypress steers a shark through a living underwater habitat.",
    architectureFlowRaw:
      "Pointer / Keyboard Input (WASD, Arrows, Click-to-Swim) → Custom 60fps Canvas 2D Engine (oceanEngine.ts: Shark Kinematics, 3-Stage Bite Approach, Lane-Based Fish AI & Crab Cleanup State Machine) → Dual-Layer Sprite Atlas (Procedural Pixel-Art Fallbacks → Async Custom PNG Hydration) → Procedural Web Audio 8-Bit Synth (audio.ts) & React Modal / Kraken Boss Overlay.",
    architectureNodes: [
      {
        id: "input",
        title: "Embodied Navigation",
        subtitle: "Pointer, Touch & WASD/Arrow Steering",
      },
      {
        id: "ocean-engine",
        title: "60fps Ocean Engine",
        subtitle: "Canvas 2D Physics, 3-Stage Bite & Crab Cleanup AI",
      },
      {
        id: "sprite-atlas",
        title: "Hybrid Sprite Atlas",
        subtitle: "Procedural Pixel Fallbacks → 16 Custom PNG Strips",
      },
      {
        id: "web-audio",
        title: "Procedural 8-Bit Audio",
        subtitle: "Zero-Asset Web Audio API Chiptune Synth",
      },
      {
        id: "boss-loop",
        title: "Hidden Kraken Boss",
        subtitle: "10-HP Ink/Swipe Battle → Calendar Booking Unlock",
      },
    ],
    architectureSummary:
      "Rather than importing a heavy game framework, the entire world runs on a lightweight, zero-dependency TypeScript simulation (`oceanEngine.ts`) rendered onto a pixel-snapped HTML5 Canvas with a separate React UI layer for retro modals, boss health HUD, and keyboard accessibility.",
    executionSubsystems: [
      {
        title: "Custom 60fps Ocean Simulation Engine (oceanEngine.ts)",
        description:
          "Wrote a 1,830-line Canvas 2D game loop with smooth shark acceleration, velocity-aligned flipping, a 3-stage proximity jaw-opening animation (swim → toothy grin → wide chomp), sinusoidal ambient kelp and rising bubbles, and 5 distinct lane-patrolling category fish (About tuna, Projects angelfish, Writing squid, Work pufferfish, Contact clownfish).",
      },
      {
        title: "Ecological Bone-Drop & Crab Cleanup State Machine",
        description:
          "When the shark chomps a category fish, the corresponding content modal opens while the eaten fish sinks to the seabed as pixel bones. A seabed crab automatically spawns, scuttles over to hoist the skeleton overhead, and carries it off-screen before the category fish fades back into the reef.",
      },
      {
        title: "Hidden Multi-Phase Kraken Boss Fight",
        description:
          "Designed a secret 10-HP boss encounter (`BossHud` + `BossOutcomeModal`) complete with 3 shark hearts, telegraphed tentacle swipes, rapid concentrated ink-jet bursts, and mid-fight teleportation across the screen. Defeating the Kraken unlocks a celebratory victory screen with a direct Google Calendar booking link.",
      },
      {
        title: "Hybrid Sprite Atlas & Procedural Web Audio Synth",
        description:
          "Built a dual-layer sprite loader (`spriteLoader.ts` + `pixelArt.ts`) that renders coded pixel-art fallbacks on frame 1 and hot-swaps 16 custom horizontal PNG sprite strips asynchronously. Paired it with a zero-asset Web Audio API synthesizer (`audio.ts`) generating retro chomps, bubble pops, editorial chimes, and boss battle SFX on the fly.",
      },
    ],
    processReceipts: [
      {
        filename: "ocean_kraken_boss.jpg",
        path: "/assets/ocean_kraken_boss.jpg",
        type: "image",
        caption:
          "Hidden Kraken boss battle: 10-HP encounter featuring telegraphed tentacle swipes, ink bursts, and a 3-heart shark survival loop.",
        todoPlaceholder: "[TODO: ocean_kraken_boss.jpg]",
      },
      {
        filename: "ocean_sprite_atlas.jpg",
        path: "/assets/ocean_sprite_atlas.jpg",
        type: "image",
        caption:
          "Custom horizontal pixel-art sprite strips (shark swim, 3-frame chomp, Kraken attack, and seabed cleanup crab) loaded into the Canvas 2D atlas.",
        todoPlaceholder: "[TODO: ocean_sprite_atlas.jpg]",
      },
    ],
    outcomeLinks: [
      {
        label: "Play Live at charlievavrik.com",
        url: "https://charlievavrik.com",
        isTodo: false,
      },
      {
        label: "GitHub Repo",
        url: "https://github.com/cvavrik/charlievavrik-site",
        isTodo: false,
      },
    ],
    limitationToMitBridge:
      "Building charlievavrik.com from raw Canvas 2D and Web Audio proved how much warmth, memorability, and delight emerges when interfaces behave like living ecosystems rather than static documents. At the Media Lab, I want to bring this same craft for playful, responsive world-building out of the browser and into physical, biologically coupled instruments.",
  },
];

export const ESSAYS: EssayItem[] = [
  {
    title: "Tolerability for Mechanistic Ignorance",
    coreTheme:
      'Why the future of biology may require us to abandon the "how" to achieve the "what"',
    publishedUrl:
      "https://charlievavrik.substack.com/p/tolerability-for-mechanistic-ignorance",
    isTodo: false,
  },
  {
    title: "Intelligent Atoms",
    coreTheme: "What makes for a good bio-product?",
    publishedUrl: "https://charlievavrik.substack.com/p/intelligent-atoms",
    isTodo: false,
  },
  {
    title: "How Material Ecology can Fix AI Stickiness",
    coreTheme: "From prompt engineering to prompt cultivation",
    publishedUrl:
      "https://charlievavrik.substack.com/p/how-material-ecology-can-fix-ai-stickiness",
    isTodo: false,
  },
];

export const ABOUT_DATA = {
  bioPhoto: {
    filename: "headshot_or_maker_photo.jpg",
    path: "/assets/headshot_or_maker_photo.jpg",
    type: "image" as const,
    caption: "Charlie Vavrik — Synthetic biologist, builder & technical writer",
    todoPlaceholder: "[TODO: headshot_or_maker_photo.jpg]",
  },
  paragraphs: [
    "I am a synthetic biologist, builder, and technical writer based in New York City. After designing my own Synthetic Biology major at the University of Virginia—where I researched de novo protein design—I advised biopharma teams on oncology strategy at Prescient, consulted on scientific observability at Transfyr.bio, and now write and develop bio x AI theses at Zetta Venture Partners alongside my Substack, Breadcrumbs.",
    "Outside of work, I cultivate slime mold under my bed, take Django to the dog park, and read as much as I can.",
  ],
};
