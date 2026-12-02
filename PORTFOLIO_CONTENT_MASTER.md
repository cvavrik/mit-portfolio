# MIT Media Lab Portfolio — Editable Content & Media Master Sheet

> **How to use this document:** Edit any text, swap any `[TODO: ...]` links, or note which photo/video file you want in each media slot. Save your changes and hand this file back to me—I will sync every edit directly into `src/data/portfolio.ts` and `public/assets/`.

---

## 1. Global Links & Opening Cover Page (Full-Viewport Home Screen)

**Placement & Importance:** This is the first thing faculty see when they open your portfolio. It fills the entire screen (`100vw × 100vh`) with oversized display typography before the user scrolls or clicks **Selected Work →** into the horizontal carousel.

- **Display Name (Largest headline on the site):**
  Charlie Vavrik
- **Top-Left Label (Small utility eyebrow):**
  MIT Media Lab Portfolio
- **Research Statement (Primary paragraph directly beneath your name — 1–2 sentences max for punch):**
  I build tangible, AI-mediated interfaces that bridge biological intelligence and human affect, moving from passive observation of living systems to active co-creation.
- **Bottom-Left Target Groups Line (Italic subtitle above the bottom rule):**
  Multisensory Intelligence · Molecular Machines · Tangible Media
- **Primary Button Label (Bottom-right ochre circle button that glides into the carousel):**
  Selected Work
- **Global Contact & External Links (Used on Cover, About sheet, and Footer):**
  - **Live Domain:** `[TODO: Live Domain / URL]`
  - **Email (1-click Copy Email button):** `[TODO: Email]`
  - **GitHub URL:** `[TODO: GitHub URL]`
  - **Substack URL:** `https://charlievavrik.substack.com/`
  - **CV PDF Filename:** `Charlie_Vavrik_CV.pdf` *(Drop into `public/assets/` — Status: **MISSING**)*

---

## 2. Project 1 — PHYSARUM AND ME AND YOU

**Placement & Importance:** **Slide 1 in the Carousel** (your flagship lead project — first visual impression in the horizontal track). Appears under modality filters: `Wetware`, `Hardware`, `Design`.

### Metadata & Carousel Card
- **Title:** PHYSARUM AND ME AND YOU
- **Subtitle:** Rig, Bio-Typography & Exhibition
- **Role:** Sole Creator, Hardware Builder & Curator
- **Timeline:** 2025–2026
- **Modality Tags:** Wetware, Hardware, Design
- **Primary Lab Signal:** Tangible Media, Multisensory Intelligence
- **1-Line Carousel Hook (Shown on the bottom strip of Slide 1):**
  Co-creating a live art exhibition with Physarum polycephalum—translating non-human biological agency into human-legible media.
- **Stack / Mediums (Shown under Architecture in the expanded project view):**
  Physarum polycephalum, Agar & Sterilized Oats (Aseptic Home Setup), Canon Rebel EOS T6, External Intervalometer, Custom Lighting/Capture Rig, Final Cut Pro, B&W SVG Vectorization, Birdfont

### Media Slots (Importance & Placement)
1. **Carousel Card Thumbnail (`physarum_thumb.mp4`)** — *Status: **LIVE*** (`PaMaU short.mov`, compressed to 9.1 MB 720p MP4)
   - *Placement:* Takes up ~80% of Slide 1 in the horizontal carousel. Loops silently on autoplay.
   - *Caption:* 9-day Physarum polycephalum time-lapse growth preview
2. **Expanded Hero Media (`physarum_hero_loop.mp4`)** — *Status: **LIVE*** (same 9.1 MB MP4)
   - *Placement:* Large 16:9 widescreen hero at the top of the expanded project drawer.
   - *Caption:* 10–15s color-corrected 9-day growth loop
3. **Process Photo 1 (`physarum_rig.jpg`)** — *Status: **LIVE*** (`IMG_7979.JPG` — cardboard box capture rig with blue tape)
   - *Placement:* 2-column Process & Iteration grid (top-left). Proves hands-on DIY hardware ingenuity.
   - *Caption:* Apartment time-lapse rig setup: DSLR, intervalometer, and lighting calibration.
4. **Process Photo 2 (`physarum_plates.jpg`)** — *Status: **LIVE*** (`IMG_7774.jpeg` — agar container with oats)
   - *Placement:* 2-column Process & Iteration grid (top-right). Shows wetware cultivation.
   - *Caption:* Early cultivation iterations—debugging agar consistency and contamination without a wet lab.
5. **Process Photo 3 (`physarum_font_process.png`)** — *Status: **MISSING (Placeholder)***
   - *Placement:* 2-column Process & Iteration grid (middle-left). Shows the emergent bio-typography pipeline.
   - *Caption:* Bio-typography pipeline: cropping emergent slime mold letterforms → B&W SVG → Birdfont glyph framing.
6. **Process Photo 4 (`physarum_gallery.jpg`)** — *Status: **LIVE*** (`IMG_0174.JPG` — Charlie standing in front of projected Mont Sainte-Victoire + slime mold)
   - *Placement:* 2-column Process & Iteration grid (middle-right). High-impact exhibition proof. *(Note: `IMG_2710.jpeg` of visitors raising their arms in front of the projection is also copied as `physarum_crowd.jpg` if you want to include or swap it in!)*
   - *Caption:* Installation view from PHYSARUM AND ME AND YOU in Manhattan, paired with reference artwork and score.
7. **Process Photo 5 (`physarum_iterations.jpg`)** — *Status: **LIVE*** (`IMG_7899.jpeg` — contaminated/early agar plate)
   - *Placement:* 2-column Process & Iteration grid (bottom). Honest "messy middle" engineering receipt.
   - *Caption:* Process documentation capturing key engineering hurdles, failed runs, and artistic iterations.

### Expanded 7-Block Copy
- **Thesis Hook (Large intro paragraph at top of drawer):**
  Co-creating a nine-day time-lapse exhibition, custom typeface, and essay with Physarum polycephalum—translating non-human biological agency into human-legible media from a Manhattan apartment with no wet-lab access.
- **The Tension:**
  Paul Cézanne painted Mont Sainte-Victoire dozens of times trying to capture the dynamic act of perception, yet static oil paint struggles to bridge the divide between subject and object. Traditional bioengineering falls into a similar trap, flattening biological agency under deterministic control. I sought to explore what happens when creation becomes a two-way negotiation with a living medium: setting the initial environmental conditions for growth while allowing for the spatial intelligence and agency of Physarum polycephalum to play out.
- **System Architecture Diagram Nodes (4 boxes connected by ochre arrows):**
  1. `Home Aseptic Cultivation` — Agar + Sterilized Oats
  2. `Custom Capture Rig` — Canon EOS T6 + Intervalometer + Controlled Lighting
  3. `Post-Production` — Color Correction & Time-Lapse Sequencing
  4. `Dual Human-Legible Outputs` — (1) Gallery Exhibition & Score · (2) Bio-Typeface (SVG → Birdfont)
- **System Architecture Summary:**
  Because I had no wet-lab access, every layer—from sterile organismal cultivation to multi-day optical capture and exhibition production—had to be engineered to run reliably inside a tiny Manhattan apartment. The pipeline translates nine continuous days of biological growth into two human-legible formats: an interactive gallery installation and a novel digital typeface.
- **Execution Bullets:**
  - **Apartment Wetware Cultivation:** Developed an improvised aseptic cultivation protocol at home, running iteration after iteration to stabilize Physarum growth and control contamination across agar plates and oat-flake nutrient maps without lab infrastructure.
  - **Time-Lapse Hardware Rig & Cinematography:** Built a custom physical capture rig pairing a Canon Rebel EOS T6, an external intervalometer, and dialed-in framing and lighting to document nine continuous days of expansion and network pruning, followed by color correction and video post-production.
  - **Bio-Typography (Side Project):** Scanned growth frames for emergent letterforms, cropped and converted them into black-and-white SVG vectors, imported and cleaned up each glyph in Birdfont, and compiled an installable custom font.
  - **Exhibition Curation & Production:** Organized and hosted PHYSARUM AND ME AND YOU in a Manhattan gallery space—mapping the organism's growth to a reference art piece, curating an accompanying musical score/playlist, and writing interpretive scripts and descriptive aids alongside a long-form Substack essay.
- **Limitation → MIT Media Lab Bridge:**
  Through this project I learned to culture living organisms under real-world constraints, build custom capture rigs, and translate non-human agency into compelling human-legible media—yet my interaction remained passive and one-way after setting the initial plate conditions. At the Media Lab, I want to close that loop: pairing multimodal AI with real-time physical actuation to sense biological states at native depth and co-steer living matter on the fly.
- **Outcome Links:**
  - Exhibition Gallery & Time-Lapse Reel: `[TODO: URL]`
  - Custom Slime Mold Font: `[TODO: Font Download URL]`
  - Substack Essay: `[TODO: Substack Essay URL]`

---

## 3. Project 2 — De Novo Protein Design Workflow

**Placement & Importance:** **Slide 2 in the Carousel** (your deepest computational biology & academic research credential — primary signal for Molecular Machines). Appears under modality filters: `Computational Bio`, `AI / ML`.

### Metadata & Carousel Card
- **Title:** De Novo Protein Design Workflow
- **Subtitle:** Influenza A Epitope Mimotopes
- **Role:** Independent Researcher (Advised by Dr. Keith Kozminski, UVA)
- **Timeline:** 2024–2025 (Echols Interdisciplinary Major Thesis)
- **Modality Tags:** Computational Bio, AI / ML
- **Primary Lab Signal:** Molecular Machines, Multisensory Intelligence
- **1-Line Carousel Hook:**
  De novo design of Influenza A discontinuous epitope mimotopes using an integrated RFdiffusion, ProteinMPNN, AlphaFold, and custom batch-evaluation pipeline.
- **Stack / Mediums:**
  RFdiffusion (v1.1.1 / ColabDesign), ProteinMPNN, AlphaFold / AlphaFold 3, Custom Batch Structural Analysis Software (Python), IEDB, UniProt, RCSB PDB Pairwise Alignment, Google Colab

### Media Slots (Importance & Placement)
1. **Carousel Card Thumbnail (`protein_thumb.png`)** — *Status: **LIVE*** (`Screenshot 2026-11-30 at 10.39.25 AM.png` — 3D blue native HA vs. red de novo mimotope)
   - *Placement:* Main visual (~80%) of Slide 2 in the horizontal carousel.
   - *Caption:* 3D structural overlay of native Influenza A HA epitope vs. de novo mimotope scaffold
2. **Expanded Hero Media (`protein_hero_render.png`)** — *Status: **LIVE*** (same 3D side-by-side render)
   - *Placement:* Widescreen hero at the top of the expanded drawer.
   - *Caption:* 3D side-by-side of native Influenza A HA epitope (blue) vs. de novo mimotope scaffold (red), Thesis Fig. 3
3. **Process Figure 1 (`thesis_fig1_pipeline.png`)** — *Status: **LIVE*** (`Screenshot 2026-11-30 at 10.40.40 AM.png` — IEDB/UniProt → RFdiffusion → ProteinMPNN → AlphaFold diagram)
   - *Placement:* Process & Iteration grid (top-left). Visualizes the full ML pipeline.
   - *Caption:* End-to-end computational pipeline integrating IEDB/UniProt, RFdiffusion, ProteinMPNN, and AlphaFold.
4. **Process Figure 2 (`thesis_fig2_histogram.png`)** — *Status: **MISSING (Placeholder)***
   - *Placement:* Process & Iteration grid (top-right). Quantitative proof of filtering across 70 designs.
   - *Caption:* Distribution of average inter-residue distance differences (Å) across all 70 generated designs (22 below 3 Å; 16 passing RMSD < 2 Å & TM-Score > 0.8).
5. **Process Figure 3 (`thesis_fig3_3d_comparison.png`)** — *Status: **LIVE*** (same 3D structural comparison)
   - *Placement:* Process & Iteration grid (bottom-left). *(Consider swapping or removing if redundant with the Hero Media above.)*
   - *Caption:* 3D structural comparison: native Influenza A Hemagglutinin discontinuous epitope (blue) vs. de novo mimotope scaffold (red).
6. **Process Figure 4 (`thesis_table1_2_metrics.png`)** — *Status: **MISSING (Placeholder)***
   - *Placement:* Process & Iteration grid (bottom-right). Shows exact Å and TM-score validation table.
   - *Caption:* Quantitative validation metrics for top 3 lead designs and residue-pair distance deviations (0.34–2.82 Å).

### Expanded 7-Block Copy
- **Thesis Hook:**
  An end-to-end generative structural biology pipeline that scaffolds discontinuous Influenza A Hemagglutinin epitopes into novel de novo protein mimotopes with sub-2 Å spatial fidelity.
- **The Tension:**
  Rapidly mutating pathogens like Influenza A require vaccines that elicit neutralizing antibodies against discontinuous epitopes—amino acid residues distant in primary sequence but brought together in 3D space. Whole-antigen vaccines dilute immunity toward non-neutralizing sites, while traditional grafting onto pre-existing scaffolds or VLPs frequently distorts epitope geometry. I built and validated an end-to-end generative ML workflow to design entirely novel protein scaffolds around fixed discontinuous epitope residues from scratch.
- **System Architecture Diagram Nodes (5 boxes):**
  1. `Epitope & Sequence Sourcing` — IEDB + UniProt → AlphaFold 3 PDB
  2. `Motif-Conditioned Backbones` — RFdiffusion Contigs (v1.1.1)
  3. `Inverse Folding` — ProteinMPNN Sequence Design
  4. `Structure Prediction` — AlphaFold 3D Folding
  5. `Custom Batch Validation` — Pairwise Å Distance + RMSD & TM-Score
- **System Architecture Summary:**
  Starting from the native Influenza A Hemagglutinin sequence and four discontinuous epitope residues (H45, K294, T384, N389 on Chain A), the pipeline fixes those spatial coordinates via RFdiffusion motif scaffolding, designs compatible sequences with ProteinMPNN, predicts folding with AlphaFold, and runs custom batch-comparison software to measure inter-residue epitope fidelity against the native reference alongside pairwise structural alignment.
- **Execution Bullets:**
  - **Target Formulation & Motif Conditioning:** Sourced the discontinuous neutralizing epitope (H45, K294, T384, N389) from IEDB and native HA sequence from UniProt (folded to PDB via AlphaFold 3), encoding the spatial constraints into RFdiffusion using the contig string `5-15/A45/5-199/A294/5-40/A384/1-4/A389/5-15` to generate variable-length connecting backbones.
  - **Generative Structural Pipeline:** Executed motif-conditioned backbone generation in RFdiffusion (v1.1.1 via `sokrypton/ColabDesign`), inverse folding in ProteinMPNN, and 3D structure prediction in AlphaFold—producing 70 distinct de novo protein scaffolds from identical input constraints.
  - **Custom Batch Evaluation Software & Quantitative Filtering:** Built custom software to compare generated PDB structures against the native Hemagglutinin reference in batches—automatically calculating pairwise inter-residue distances across the four target epitope residues to quantify how faithfully native geometry was preserved. Combined these batch distance metrics (< 3.0 Å avg. error) with RCSB PDB alignment thresholds (RMSD < 2.0 Å, TM-Score > 0.8): out of 70 generated designs, 22 achieved < 3.0 Å average epitope distance error and 16 passed all structural stability thresholds.
  - **Top 3 Lead Mimotopes:** Design 1: 1.40 Å avg. distance diff | 1.70 Å RMSD | 0.92 TM-Score (pairwise residue deviations of 0.34–2.82 Å, or 2.4–10.3%). Design 2: 1.82 Å avg. distance diff | 0.84 Å RMSD | 0.92 TM-Score. Design 3: 1.96 Å avg. distance diff | 1.68 Å RMSD | 0.92 TM-Score.
- **Limitation → MIT Media Lab Bridge:**
  While this pipeline proved that generative structural models can navigate biology's high-dimensional latent space with high precision, it stopped at the screen—requiring wet-lab expression, biophysical characterization, and antibody-binding assays to verify true antigenic mimicry. At the Media Lab, I want to bridge this exact gap: coupling biological ML techniques directly with wetware instrumentation so models and living systems can communicate legibly in real time.
- **Outcome Links & Note:**
  - Full Undergraduate Thesis PDF: `[TODO: Thesis PDF URL]`
  - Code, Batch-Comparison Software & Colab Notebooks: `[TODO: GitHub URL]`
  - Extra Note: Co-authored protein engineering manuscript submitted for peer review.

---

## 4. Project 3 — django_vision

**Placement & Importance:** **Slide 3 in the Carousel** (your strongest systems engineering, edge CV, and embodied AI demonstration — primary signal for Multisensory Intelligence & Tangible Media). Appears under modality filters: `Hardware`, `AI / ML`.

### Metadata & Carousel Card
- **Title:** django_vision
- **Subtitle:** Embodied Telemetry & Voice Agent
- **Role:** Sole Builder
- **Timeline:** 2026
- **Modality Tags:** Hardware, AI / ML
- **Primary Lab Signal:** Multisensory Intelligence, Tangible Media
- **1-Line Carousel Hook:**
  A "physical-to-persona" edge computer-vision, NFC, and local LLM pipeline translating a real dog's eating, drinking, and walk telemetry into an embodied voice interface.
- **Stack / Mediums:**
  Tapo Overhead IP Camera (RTSP), Ultralytics YOLO11n, OpenCV (HoughCircles), MobileNetV3-Small, Python, FastAPI, Ollama (llama3.2), gTTS & Web Speech API, iOS Shortcuts + NFC

### Media Slots (Importance & Placement)
1. **Carousel Card Thumbnail (`django_thumb.mp4`)** — *Status: **MISSING (Placeholder)***
   - *Placement:* Main ~80% visual loop on Slide 3. High priority — an annotated overhead YOLO/bowl-rim loop will make this slide pop immediately.
   - *Caption:* Annotated overhead YOLO11n + HoughCircles feed with live fill telemetry
2. **Expanded Hero Media (`django_cv_feed.mp4`)** — *Status: **MISSING (Placeholder)***
   - *Placement:* Widescreen hero loop at the top of the expanded drawer.
   - *Caption:* Annotated overhead YOLO11n + HoughCircles feed alongside live glassmorphic dashboard & voice UI
3. **Process Image 1 (`django_annotated_feed.png`)** — *Status: **MISSING (Placeholder)***
   - *Placement:* Process & Iteration grid (top-left). Shows CV bounding boxes & dynamic rim lock.
   - *Caption:* Annotated overhead Tapo RTSP feed showing YOLO11n bounding boxes, HoughCircles dynamic rim lock, and live fill estimation.
4. **Process Image 2 (`django_edge_cases.png`)** — *Status: **MISSING (Placeholder)***
   - *Placement:* Process & Iteration grid (top-right). Shows real-world edge-case debugging.
   - *Caption:* Debugging physical edge cases: touching-bowl overlap disambiguation, bare-steel specular glare masking, and IR night-vision fallback.
5. **Process Image 3 (`django_dashboard.png`)** — *Status: **MISSING (Placeholder)***
   - *Placement:* Process & Iteration grid (bottom). Shows the live voice/telemetry web UI.
   - *Caption:* Dark-mode FastAPI dashboard displaying live camera preview, food bowl fill progress, hydration/walk telemetry, and push-to-talk voice chat.

### Expanded 7-Block Copy
- **Thesis Hook:**
  A "physical-to-persona" grounding pipeline that translates continuous edge computer-vision and NFC telemetry from a real dog's daily life into physiological drives for an embodied, local-LLM voice agent.
- **The Tension:**
  Continuous physical behavior is messy, unscripted, and high-bandwidth—most monitoring tools either drown users in raw surveillance footage or reduce living routines to sterile spreadsheets, while most AI personas are ungrounded chatbots with an eerie, uncanny-valley personality. I built django_vision to bridge that gap: passively sensing my dog Django's actual physical behavior and translating recorded signals into more meaningful representations of feeling and sentiment (hunger, thirst, energy) that can be used to truthfully ground a digital persona.
- **System Architecture Diagram Nodes (4 boxes):**
  1. `Physical Sensors` — Overhead Tapo RTSP + Door NFC / iOS Shortcuts
  2. `Edge CV & State Machine` — YOLO11n + HoughCircles + 4-State Hysteresis + Hybrid Fill CNN/HSV
  3. `Telemetry & Drive Translation` — 24h Aggregation → Hunger / Thirst / Energy Drives
  4. `Embodied Voice & Web UI` — FastAPI + Local llama3.2 (Ollama) + gTTS / Web Speech
- **System Architecture Summary:**
  An overhead Tapo RTSP camera and an iCloud-synced walk tracker continuously feed physical events into a single-instance Python daemon. Instead of dumping raw timestamps into a chatbot, a translation layer converts 24-hour eating, drinking, and walk telemetry into qualitative physiological drives injected invisibly into a local llama3.2 prompt—allowing Django to speak naturally about his real physical state through a push-to-talk web dashboard.
- **Execution Bullets:**
  - **Resilient Edge CV & Hysteresis State Machine (`bowl_monitor.py`):** Paired Ultralytics YOLO11n (monitoring top-down dog/cat detections at `conf=0.18`) with OpenCV HoughCircles to dynamically lock onto nudged stainless-steel bowl rims rather than drifting static polygons. Built a 4-state debounce engine (`IDLE → CONFIRMING → ENGAGED → DEBOUNCING_ABSENCE`) to filter transient passes and absorb mid-meal detection dropouts, protected by an `fcntl` OS file lock.
  - **Hybrid Bowl Fill Volume Estimator:** Upgraded a custom-trained MobileNetV3-Small binary classifier into a continuous 0–100% tri-state (empty, partial, full) estimator by fusing CNN logit differences with an inner-circle HSV kibble mask and bare-steel specular glare detection.
  - **Physical-to-Persona Drive Translation:** Merged passive vision logs (`django_telemetry.jsonl`) with iCloud-synced NFC walk logs (`django_walks.csv`) to compute qualitative hunger, thirst, and energy drives—grounding a local llama3.2 (Ollama) persona without robotic stat recitals.
  - **Real-World Edge-Case Engineering & Voice UI:** Solved physical-world failure modes—including touching-bowl overlap disambiguation (FOOD ↔ WATER hand-offs), hardwood-floor/kibble color collisions, and monochrome IR night-vision fallbacks—served through a FastAPI dark-mode glassmorphic dashboard with gTTS and Web Speech API voice chat.
- **Limitation → MIT Media Lab Bridge:**
  django_vision proved I can ship a resilient, local-first multimodal translation stack that turns messy real-world sensing into an intuitive, truthful human interface—not just logging data, but translating physical state into legible agency. At the Media Lab, I want to extend this exact sensing-to-translation architecture from a pet's bowls to living cellular and molecular telemetry, turning inscrutable biological signals into tangible, human-interpretable modes of communication.
- **Outcome Links:**
  - GitHub Repo: `[TODO: GitHub Repo URL]`
  - Demo Video / Voice Interaction Clip: `[TODO: Demo Video URL]`

---

## 5. Project 4 — GenoFit

**Placement & Importance:** **Slide 4 in the Carousel** (shows team leadership, rapid shipping, and multimodal human-health data fusion). Appears under modality filters: `AI / ML`, `Design`.

### Metadata & Carousel Card
- **Title:** GenoFit
- **Subtitle:** Nucleate NextGen BioAgents Hackathon
- **Role:** Project Lead (Team of 4: Charlie Vavrik, Hana Elmowafy, Arusha Kelkar, Kristina Villanti)
- **Timeline:** June 2026
- **Modality Tags:** AI / ML, Design
- **Primary Lab Signal:** Multisensory Intelligence
- **1-Line Carousel Hook:**
  A local-first pharmacogenomics and wearables platform that explains Apple Health, Oura, and Fitbit metrics through the lens of a user's GeneSight DNA report.
- **Stack / Mediums:**
  Python, FastAPI, SQLite, pdfplumber, Nebius Token Factory (openai/gpt-oss-120b-fast), Junction Wearable API (Oura/Fitbit/Garmin), Apple Health XML, HTML/CSS/JS, Cursor

### Media Slots (Importance & Placement)
1. **Carousel Card Thumbnail (`genofit_thumb.jpg`)** — *Status: **LIVE*** (`251A0975.jpeg` — Charlie pitching GenoFit with team at Nucleate, compressed to 294 KB)
   - *Placement:* Main ~80% visual on Slide 4. *(Can be swapped for a UI walkthrough `.mp4` later if you record one.)*
   - *Caption:* Presenting GenoFit at the Nucleate NextGen BioAgents Hackathon
2. **Expanded Hero Media (`genofit_walkthrough.mp4`)** — *Status: **MISSING (Placeholder)***
   - *Placement:* Widescreen hero demo at top of the expanded drawer.
   - *Caption:* 15s UI demo: GeneSight PDF + Apple Health upload → GenomeCoach Q&A
3. **Process Image 1 (`genofit_onboarding.png`)** — *Status: **MISSING (Placeholder)***
   - *Placement:* Process & Iteration grid (left). Shows the dual-upload onboarding UI.
   - *Caption:* Onboarding & dual-upload flow: ingesting a GeneSight PDF alongside Apple Health XML / Junction wearable sync.
4. **Process Image 2 (`genofit_pitch.jpg`)** — *Status: **LIVE*** (`251A0975.jpeg` — team pitching to judges)
   - *Placement:* Process & Iteration grid (right).
   - *Caption:* Presenting GenoFit to judges, earning a Top 10 finish at the Nucleate NextGen BioAgents Hackathon.

### Expanded 7-Block Copy
- **Thesis Hook:**
  A local-first pharmacogenomics and wearables platform that interprets continuous biometric telemetry (HRV, sleep, resting HR, recovery) through the lens of a user's GeneSight gene variants.
- **The Tension:**
  Consumers increasingly hold both static clinical genetic PDFs (like GeneSight pharmacogenomic reports) and massive streams of continuous wearable telemetry (Apple Health, Oura, Fitbit), yet the two live in completely separate silos—leaving people staring at opaque gene acronyms (COMT, MTHFR, CYP2D6) and unexplained recovery scores. We built GenoFit to fuse these two biological layers into a single, local-first conversational interface that connects sources of health data to deliver more connected, meaningful insights.
- **System Architecture Diagram Nodes (5 boxes):**
  1. `Biological Inputs` — GeneSight PDF + Apple Health export.xml + Junction API
  2. `Dual Parsers` — pdfplumber + LLM/Regex Gene Extraction & XML Summarizer
  3. `Local Session Store` — SQLite (genofit.db) — Zero Cloud Raw-Record Leakage
  4. `GenomeCoach Reasoning` — FastAPI + Nebius Token Factory (gpt-oss-120b-fast)
  5. `Plain-English Chat UI` — Genotype-Grounded Biometric Q&A
- **System Architecture Summary:**
  Users upload a GeneSight PDF and a local Apple Health `export.xml` (50–500 MB) or sync wearables via Junction. A FastAPI backend extracts structured gene-phenotype pairs and summarizes physiological metrics into a local SQLite database, grounding a GenomeCoach LLM interface on Nebius Token Factory so raw health records stay local while users query their biology in plain English.
- **Execution Bullets:**
  - **My Specific Contribution:** `[TODO: Add 1–2 sentences specifying what you personally built as Project Lead distinct from teammates.]`
  - **Resilient Pharmacogenomic Parsing (`parsers/genesight.py`):** Extracted raw clinical text via `pdfplumber` and mapped gene-phenotype pairs (COMT, SLC6A4, MTHFR, CYP2D6, CYP2C19, etc.) into structured JSON using GPT-OSS on Nebius, backed by a deterministic regex fallback if inference fails.
  - **Multi-Source Wearable Fusion (`parsers/apple_health.py` + Junction API):** Built local parsing for large Apple Health XML exports (300+ MB) to compute HRV, sleep, resting HR, and recovery summaries, with optional Oura/Garmin/Fitbit metric merging via Junction's sandbox/OAuth API.
  - **Local-First Agentic Interface (GenomeCoach):** Wired a FastAPI backend, SQLite session store (`genofit.db`), and lightweight HTML/CSS/JS frontend so users can ask plain-English questions about their biometric trends grounded directly in their pharmacogenomic profile.
- **Limitation → MIT Media Lab Bridge:**
  GenoFit demonstrated how powerfully a multimodal translation layer can demystify personal biology—turning static clinical PDFs and dense biometric exports into human-legible dialogue. At the Media Lab, I want to push this beyond retrospective health logs and screen-bound chat into tangible, real-time bio-interfaces where patients and designers can directly sense and converse with living cellular systems.
- **Outcome Links:**
  - GitHub Repo: `https://github.com/krxstxna/NewBiohack` *(LIVE)*
  - Live Demo / Pitch Deck: `[TODO: Live Demo URL / Pitch Deck Link]`

---

## 6. Writing Sheet — Breadcrumbs (Substack)

**Placement & Importance:** **Slide 5 in the Carousel** (visible under `All`, and directly reachable via the `Writing` nav link on the opening cover). Demonstrates intellectual depth, synthesis, and communication craft.

- **Sheet Heading:** Breadcrumbs
- **Substack Link:** `https://charlievavrik.substack.com/`
- **Bottom Footer Caption:** Essays on synthetic biology, material ecology, and mechanistic understanding.
- **Selected Essays (3 Rows):**
  1. **Tolerability for Mechanistic Ignorance**
     - *1-Line Takeaway:* How the meaning of "understanding" will and ought to change
     - *Published URL:* `[TODO: Published Essay URL]`
  2. **Intelligent Atoms**
     - *1-Line Takeaway:* Why synthetic biology needs stronger product strategy and how to get there
     - *Published URL:* `[TODO: Published Essay URL]`
  3. **How Material Ecology can Fix AI Stickiness**
     - *1-Line Takeaway:* What Neri Oxman's practice of Material Ecology can teach us about improving AI use
     - *Published URL:* `[TODO: Published Essay URL]`

---

## 7. About & Contact Sheet

**Placement & Importance:** **Slide 6 (Final Sheet) in the Carousel** (directly reachable via the `About` nav link on the opening cover). Grounds the portfolio in your human voice, maker identity, and contact links.

### Media Slot
- **Bio / Maker Photo (`headshot_or_maker_photo.jpg`)** — *Status: **MISSING (Placeholder)***
  - *Placement:* Left 5 columns (square 4:4 portrait) on the About sheet. Warm, candid maker or gallery photo works best.
  - *Caption:* Charlie Vavrik — Synthetic biologist, hardware tinkerer & technical writer

### Bio Paragraphs
- **Paragraph 1:**
  I am a synthetic biologist, hardware tinkerer, and technical writer based in New York City. After designing my own Synthetic Biology major at the University of Virginia—where I researched de novo protein design—I advised biopharma teams on oncology strategy at Prescient, consulted on scientific observability at Transfyr.bio, and now write and develop bio x AI theses at Zetta Venture Partners alongside my Substack, Breadcrumbs.
- **Paragraph 2:**
  Outside of work, I cultivate Physarum polycephalum slime molds under my bed, take Django to the dog park, and read as much as I can. Across all of these lanes, I am drawn to the same question: how do we build physical, AI-mediated instruments that let humans converse with biology without flattening its complexity?

---

## 8. Interactive Sprite Assets (Top Carousel Scrubber)

**Placement & Importance:** Appears fixed at the top center once you scroll from the Opening Cover into the Carousel. Purely delightful, biological signature interaction.

- **8-Bit Slime Mold Avatar (`physarum_sprite.png`)** — *Status: **LIVE*** (4-frame transparent pixelated sprite sheet; crawls left/right with scroll, flips horizontally on reverse, rests on Frame 1 when idle).
- **8-Bit Oat Flakes (`oat_flake.png`)** — *Status: **LIVE*** (Row of 19 tiny `10×10px` pixelated oats along the scrubber track that get eaten as the slime mold passes over them and pop back in 1.2s later).
