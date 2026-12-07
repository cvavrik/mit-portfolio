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
        filename: "physarum_raw_growth.jpg",
        path: "/assets/physarum_raw_growth.jpg",
        type: "image",
        caption:
          "Unedited raw DSLR frame captured mid-growth inside the cardboard rig: yellow Physarum veins foraging across oat-flake nutrient nodes.",
        todoPlaceholder: "[TODO: physarum_raw_growth.jpg]",
      },
      {
        filename: "physarum_rig.jpg",
        path: "/assets/physarum_rig.jpg",
        type: "image",
        caption:
          "DIY cardboard capture enclosure built on my desk—blocking ambient apartment light while holding the DSLR lens above the agar dish.",
        todoPlaceholder: "[TODO: physarum_rig.jpg]",
      },
      {
        filename: "physarum_plates.jpg",
        path: "/assets/physarum_plates.jpg",
        type: "image",
        caption:
          "Home wetware setup: Physarum polycephalum inoculated on agar with oat-flake nutrient nodes inside a kitchen container.",
        todoPlaceholder: "[TODO: physarum_plates.jpg]",
      },
      {
        filename: "physarum_iterations.jpg",
        path: "/assets/physarum_iterations.jpg",
        type: "image",
        caption:
          "Failed run: bacterial and fungal contamination on an early agar plate—part of debugging aseptic technique without a wet lab.",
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
      "Tapo Overhead IP Camera (RTSP), Ultralytics YOLO11n, OpenCV, MobileNetV3, Python, FastAPI, Ollama (llama3.2), gTTS & Web Speech API, iOS Shortcuts + NFC",
    cardHook:
      'A "physical-to-persona" computer-vision, NFC, and local LLM pipeline translating a real dog\'s eating, drinking, and walk habits into a grounded voice interface.',
    thumbnail: {
      filename: "django_voice_ui.jpg",
      path: "/assets/django_voice_ui.jpg",
      type: "image",
      caption:
        "DjangoVision live voice interface — push-to-talk persona grounded in real-time walk, meal, and bowl-fill telemetry",
      todoPlaceholder: "[TODO: django_voice_ui.jpg]",
    },
    heroAsset: {
      filename: "django_voice_ui.jpg",
      path: "/assets/django_voice_ui.jpg",
      type: "image",
      caption:
        "Embodied voice UI: Django responds naturally to \"How's it going?\" using live post-walk and food-bowl state rather than raw telemetry dumps.",
      todoPlaceholder: "[TODO: django_voice_ui.jpg]",
    },
    thesisHook:
      'A "physical-to-persona" pipeline that translates continuous overhead camera vision and NFC walk logs from a real dog\'s daily life into hunger, thirst, and energy states for a local-LLM voice agent.',
    theTension:
      "What is stopping us from speaking with our pets? How do we translate non-human behavior and affect into human-legible media? I built DjangoVision to address that problem: passively sensing my dog Django's actual physical behavior and translating recorded signals into more meaningful representations of feeling and sentiment (hunger, thirst, energy) that can be used to truthfully ground a digital persona.",
    architectureFlowRaw:
      "Physical Sensors (Overhead Tapo Camera + Door NFC Tag / iOS Shortcuts) → Vision & Bowl Tracking (YOLO11n + OpenCV Rim Tracking + Visit Debouncing + Bowl Fill Classifier) → Drive Translation (24h Activity Summary → Hunger / Thirst / Energy States) → Voice & Web UI (FastAPI + Local llama3.2 via Ollama + Speech Synthesis).",
    architectureNodes: [
      {
        id: "sensors",
        title: "Physical Sensors",
        subtitle: "Overhead Tapo Camera + Door NFC / iOS Shortcuts",
      },
      {
        id: "edge-cv",
        title: "Vision & Bowl Tracking",
        subtitle: "YOLO11n + OpenCV Rim Tracking + Bowl Fill Classifier",
      },
      {
        id: "drive-translation",
        title: "Drive Translation",
        subtitle: "24h Activity Summary → Hunger / Thirst / Energy",
      },
      {
        id: "voice-ui",
        title: "Voice & Web UI",
        subtitle: "FastAPI + Local llama3.2 (Ollama) + Voice Chat",
      },
    ],
    architectureSummary:
      "An overhead Tapo camera and an iCloud-synced walk tracker continuously feed Django's daily routines into a local Python background service. Instead of dumping raw timestamps into a chatbot, a translation layer summarizes 24 hours of eating, drinking, and walks into plain-language hunger, thirst, and energy states—passed into a local llama3.2 prompt so Django can talk naturally about how he's actually doing through a push-to-talk web dashboard.",
    executionSubsystems: [
      {
        title: "Overhead Vision & Bowl Tracking (bowl_monitor.py)",
        description:
          "Paired YOLO11n with OpenCV circle detection so the camera dynamically tracks Django's stainless-steel bowls even when he nudges them out of place. Added a multi-step confirmation timer so brief walk-bys or momentary camera dropouts don't log false meals.",
      },
      {
        title: "Bowl Fill Level Estimator",
        description:
          "Trained a lightweight MobileNetV3 image classifier and combined it with simple color and glare checks inside the food bowl rim to estimate how full the bowl is (0–100%, from empty to full) before and after meals.",
      },
      {
        title: "Physical-to-Persona Drive Translation",
        description:
          "Merged passive vision logs with iCloud-synced NFC walk logs to compute qualitative hunger, thirst, and energy drives—grounding a local llama3.2 (Ollama) persona so it talks naturally rather than reciting stats.",
      },
      {
        title: "Real-World Edge Cases & Voice Dashboard",
        description:
          "Iterated through messy apartment failure modes—like Django's head crossing between touching food and water bowls, kibble blending in with hardwood floors, and nighttime infrared footage—all surfaced in a clean FastAPI dark-mode dashboard with push-to-talk voice chat.",
      },
    ],
    processReceipts: [
      {
        filename: "django_dashboard_full.jpg",
        path: "/assets/django_dashboard_full.jpg",
        type: "image",
        caption:
          "Live telemetry dashboard at 100% bowl fill: overhead Tapo camera paired with real-time food level, hydration visits, NFC walk logs, and Django's current energy state.",
        todoPlaceholder: "[TODO: django_dashboard_full.jpg]",
      },
      {
        filename: "django_dashboard_empty.jpg",
        path: "/assets/django_dashboard_empty.jpg",
        type: "image",
        caption:
          "Post-meal readout: the bowl classifier tracks kibble dropping step-by-step across a meal (83% → 77% → 58% → 9% → 1%) as Django finishes eating.",
        todoPlaceholder: "[TODO: django_dashboard_empty.jpg]",
      },
      {
        filename: "django_annotated_feed.jpg",
        path: "/assets/django_annotated_feed.jpg",
        type: "image",
        caption:
          "Close-up of the overhead camera feed: separate tracking boxes locked onto the FOOD (0% EMPTY) and WATER bowls despite stainless-steel glare.",
        todoPlaceholder: "[TODO: django_annotated_feed.jpg]",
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
    subtitle: "8-Bit Playable Ocean Personal Site",
    role: "Sole Builder",
    timeline: "2026",
    tags: ["Design"],
    stack:
      "TypeScript, React 19, HTML5 Canvas 2D, Web Audio API, Custom Pixel-Art Sprites, Vite, Tailwind CSS",
    cardHook:
      "A playful 8-bit ocean personal site where visitors swim around as a shark, chomp fish to open pages, and stumble onto a secret Kraken boss fight.",
    thumbnail: {
      filename: "ocean_scene.jpg",
      path: "/assets/ocean_scene.jpg",
      type: "image",
      caption:
        "The live 8-bit ocean canvas at charlievavrik.com — steer the shark with WASD, arrows, or clicks to eat category fish",
      todoPlaceholder: "[TODO: ocean_scene.jpg]",
    },
    heroAsset: {
      filename: "ocean_scene.jpg",
      path: "/assets/ocean_scene.jpg",
      type: "image",
      caption:
        "Live view of charlievavrik.com — an interactive underwater homepage where each menu item is a swimming fish",
      todoPlaceholder: "[TODO: ocean_scene.jpg]",
    },
    thesisHook:
      "A lighthearted personal site built as a playable 8-bit ocean: pilot a shark to chomp your way through About, Projects, Writing, Work, and Contact—plus a hidden Kraken boss fight if you hang around long enough.",
    theTension:
      "Personal websites usually feel like a dry resume bolted onto a landing page. I wanted mine to be genuinely fun to poke around in—something that rewards curiosity with little ecological details (like fish bones sinking to the seabed for a crab to clean up) and a goofy secret boss fight.",
    architectureFlowRaw:
      "WASD / Click-to-Swim Input → Canvas 2D Ocean Loop (Shark, Category Fish & Cleanup Crab) → Custom Pixel-Art Sprites & 8-Bit Web Audio SFX → Retro Content Modals & Hidden Kraken Fight.",
    architectureNodes: [
      {
        id: "input",
        title: "Swim Controls",
        subtitle: "WASD, Arrow Keys, or Click-to-Swim",
      },
      {
        id: "ocean-engine",
        title: "Canvas 2D Reef",
        subtitle: "Shark, 5 Category Fish & Seabed Crab",
      },
      {
        id: "sprites-audio",
        title: "Sprites & 8-Bit Audio",
        subtitle: "Custom Pixel Strips + Web Audio SFX",
      },
      {
        id: "modals-boss",
        title: "Modals & Secret Boss",
        subtitle: "Retro Pages + Hidden Kraken Fight",
      },
    ],
    architectureSummary:
      "Built as a lightweight HTML5 Canvas 2D scene layered underneath React retro modals, paired with custom pixel-art sprite strips and synthesized 8-bit chomp, bubble, and chime sound effects using the Web Audio API.",
    executionSubsystems: [
      {
        title: "Playable Shark Navigation",
        description:
          "Visitors steer a shark with keyboard or mouse/touch; as the shark closes in on a category fish (About tuna, Projects angelfish, Writing squid, Work pufferfish, Contact clownfish), it opens its jaw, chomps the fish, and pops open the corresponding retro modal.",
      },
      {
        title: "Fish-Bone & Crab Cleanup Loop",
        description:
          "After a fish gets eaten, its pixel skeleton drifts down to the ocean floor while a crab scuttles in to hoist the bones overhead and haul them off-screen before the fish respawns.",
      },
      {
        title: "Secret Kraken Boss Fight",
        description:
          "Hidden in the reef is a playful 10-HP Kraken encounter with ink bursts, tentacle swipes, and 3 shark hearts—beating it pops up a victory screen with a link to grab time on my calendar.",
      },
      {
        title: "Custom Pixel Sprites & Chiptune SFX",
        description:
          "Put together custom horizontal sprite sheets for the shark, fish, crab, and Kraken alongside lightweight Web Audio API sound effects (chomps, bubble pops, and chimes) with no external audio files.",
      },
    ],
    processReceipts: [
      {
        filename: "ocean_about_modal.jpg",
        path: "/assets/ocean_about_modal.jpg",
        type: "image",
        caption:
          "The retro About window opened by chomping the tuna, complete with pixel-art borders and a direct CV download.",
        todoPlaceholder: "[TODO: ocean_about_modal.jpg]",
      },
      {
        filename: "ocean_projects_modal.jpg",
        path: "/assets/ocean_projects_modal.jpg",
        type: "image",
        caption:
          "Mid-swim moment: after chomping the About tuna, its fish bones sink on the left while the shark heads toward the Projects angelfish.",
        todoPlaceholder: "[TODO: ocean_projects_modal.jpg]",
      },
      {
        filename: "ocean_kraken_boss.jpg",
        path: "/assets/ocean_kraken_boss.jpg",
        type: "image",
        caption:
          "The hidden Kraken boss fight—complete with a 10-HP health bar and 3 shark hearts.",
        todoPlaceholder: "[TODO: ocean_kraken_boss.jpg]",
      },
      {
        filename: "ocean_writing_modal.jpg",
        path: "/assets/ocean_writing_modal.jpg",
        type: "image",
        caption:
          "The retro Writing window triggered by chomping the squid, linking straight out to Breadcrumbs essays.",
        todoPlaceholder: "[TODO: ocean_writing_modal.jpg]",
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
      "This started purely as a fun weekend experiment to see if a personal site could feel more like an arcade toy than a LinkedIn page—a reminder that playful, tactile interaction design makes technical work way more memorable.",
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
