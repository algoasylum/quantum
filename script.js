/* ==========================================================================
   AlgoAsylum — Shared Interactive Behaviors (index.html + technical.html)
   Every module guards for DOM presence so both pages share one clean script.
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  let currentLens = "plain";
  let currentTopic = "encryption";
  let currentStage = 0;

  // ---------- 1. Plain-Language Teaching Example (index.html) ----------
  const strategyScenarios = {
    faster: {
      startUser: "“So is a quantum computer basically just a much faster laptop?”",
      startCoach:
        "That’s the single most common picture people start with—and it’s completely natural. A simpler analogy: <strong>is an airplane just a faster bicycle, or does it travel through a completely different medium?</strong>",
      choices: [
        {
          label: "A completely different way of moving—better for some trips, terrible for errands.",
          userReply: "A completely different way of moving—better for some trips, terrible for errands.",
          coachReply:
            "That’s the exact right intuition. You wouldn’t take a jet to buy groceries, and quantum computers aren’t built for everyday spreadsheets or email. They’re designed for a narrow family of hard problems where ordinary computers hit a wall."
        },
        {
          label: "Mostly different—so ordinary computers aren’t going anywhere.",
          userReply: "Mostly different—so ordinary computers aren’t going anywhere.",
          coachReply:
            "Exactly. In practice, quantum machines work alongside regular computers—never as a replacement for them. That one picture clears up half the confusion in most first-time rooms."
        }
      ]
    },
    changed: {
      startUser: "“Quantum computing has been ‘ten years away’ forever. What actually changed?”",
      startCoach:
        "Fair skepticism—people have earned it. Think about early airplanes or mobile phones: <strong>what’s the moment a lab curiosity quietly turns into a real engineering conversation?</strong>",
      choices: [
        {
          label: "When it becomes reliable enough to correct its own mistakes.",
          userReply: "When it becomes reliable enough to correct its own mistakes.",
          coachReply:
            "Spot on. For years, errors piled up faster than useful work could finish. What’s shifted recently is steady progress in error correction and software tools—meaning the field is moving from pure physics demos toward practical engineering."
        },
        {
          label: "When real software teams can actually work with it.",
          userReply: "When real software teams can actually work with it.",
          coachReply:
            "That’s right alongside error correction. Better languages, simulators, and cloud access let people learn and experiment well before broad commercial adoption arrives."
        }
      ]
    },
    start: {
      startUser: "“If someone doesn’t have a physics or coding background, where should they start?”",
      startCoach:
        "Not with equations. Start with <strong>three plain questions: what kinds of problems fit, what doesn’t fit, and what realistic timelines look like.</strong> Which of those usually comes up first in your meetings?",
      choices: [
        {
          label: "What fits vs. what doesn’t—people mostly want straight examples.",
          userReply: "What fits vs. what doesn’t—people mostly want straight examples.",
          coachReply:
            "Real examples always win. Walking through two clear fits (like molecules and certain optimization puzzles) alongside two clear non-fits (like everyday reporting) gives non-technical listeners steady footing in minutes."
        },
        {
          label: "Realistic timelines—nobody wants to guess wrong.",
          userReply: "Realistic timelines—nobody wants to guess wrong.",
          coachReply:
            "Separating near-term preparation (like updating long-life encryption standards) from longer-term research keeps priorities clear—and sets up much better conversations with technical and advisory leads."
        }
      ]
    }
  };

  function bindCoach({ promptsId, threadId, choicesId, resetId, scenarios, defaultKey }) {
    const promptsWrap = document.getElementById(promptsId);
    const thread = document.getElementById(threadId);
    const choices = document.getElementById(choicesId);
    const resetBtn = document.getElementById(resetId);
    if (!promptsWrap || !thread || !choices || !resetBtn) return;

    let activeKey = defaultKey;
    const buttons = promptsWrap.querySelectorAll(".coach-prompt");

    function append(cls, html) {
      const div = document.createElement("div");
      div.className = "msg " + cls;
      div.innerHTML = html;
      thread.appendChild(div);
    }

    function render(key) {
      activeKey = key;
      const sc = scenarios[key];
      thread.innerHTML = "";
      choices.innerHTML = "";
      append("msg-user", sc.startUser);
      append("msg-coach", sc.startCoach);

      sc.choices.forEach((choice) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "coach-choice-btn";
        btn.textContent = "→ " + choice.label;
        btn.addEventListener("click", () => {
          append("msg-user", `“${choice.userReply}”`);
          append("msg-coach", choice.coachReply);
          choices.innerHTML = "";
        });
        choices.appendChild(btn);
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const key = btn.dataset.strategy || btn.dataset.coach;
        render(key);
      });
    });

    resetBtn.addEventListener("click", () => render(activeKey));
    render(defaultKey);
  }

  bindCoach({
    promptsId: "strategy-prompts",
    threadId: "strategy-thread",
    choicesId: "strategy-choices",
    resetId: "strategy-reset",
    scenarios: strategyScenarios,
    defaultKey: "faster"
  });

  // ---------- 2. Technical Page Modules (technical.html) ----------
  const translatorData = {
    encryption: {
      question: "“Will quantum computers break our bank’s encryption next year?”",
      plainLabel: "How we explain it to a Board or CFO",
      plainText:
        "No—not next year. The real risk isn’t a sudden break tomorrow; it’s sensitive records stolen today and unlocked years later. The smart move right now is practical and classical: list where your sensitive data sits, and plan an orderly upgrade to modern quantum-safe standards.",
      plainNext: "Start with a straightforward cryptographic inventory—not a quantum computer purchase.",
      techLabel: "How we explain it to a CISO or Architect",
      techText:
        "Cryptographically relevant fault-tolerant QPUs running Shor’s algorithm remain well beyond near-term qubit counts and error thresholds. Immediate exposure is Harvest-Now-Decrypt-Later against long-retention data encrypted with RSA/ECC. Prioritize crypto-agility and staged migration toward NIST FIPS 203 (ML-KEM), 204 (ML-DSA), and 205 (SLH-DSA).",
      techNext: "Audit TLS/PKI inventories, key lifetimes, and HSM/vendor PQC roadmaps first."
    },
    roi: {
      question: "“If big commercial speedups aren’t here yet, why spend any time now?”",
      plainLabel: "How we explain it to a Board or CFO",
      plainText:
        "You shouldn’t buy a big ticket today. You should build a cheap compass. Organizations that wait until the headlines scream “it’s ready” usually overpay for hype and lack people who can tell a real opportunity from a sales pitch. Spending a little to get clear early saves a lot later.",
      plainNext: "Build shared judgment across leadership before funding large pilots.",
      techLabel: "How we explain it to an Engineering Lead",
      techText:
        "Hardware roadmaps are compressing from NISQ toward logical qubits, mid-circuit measurement, and hybrid GPU-QPU orchestration. Value today comes from rigorous classical baselines, honest resource estimation, and isolating problem structures (sparse Hamiltonians, dense combinatorial graphs) where future fault-tolerant speedups remain plausible.",
      techNext: "Benchmark classical solvers (HPC/GPU) first; track problem-level crossover estimates."
    },
    training: {
      question: "“Why don’t standard ‘Quantum 101’ workshops seem to stick?”",
      plainLabel: "How we explain it to a Board or CFO",
      plainText:
        "Because most courses try to cram a university physics chapter into two afternoons—and hand out a completion badge at the end. Three weeks later, nobody remembers it, and they still can’t decide whether a vendor proposal makes sense. Good learning mirrors the actual decisions people face.",
      plainNext: "Measure understanding with real reasoning checks, not attendance certificates.",
      techLabel: "How we explain it to a Program Lead",
      techText:
        "Certificate-driven programs trigger Goodhart’s Law: learners optimize for quiz recall rather than conceptual transfer. Effective readiness separates the abstraction stack (Executive → Formulation → Hybrid Engineering) and pairs LMS delivery with context-grounded Q&A (Chandră), Socratic questioning (Dhruvă), and auditable rubric scoring (Suryă).",
      techNext: "Instrument mastery gates per role instead of seat-time completion rates."
    }
  };

  const journeyStages = [
    {
      kicker: "Step 01 · Where It Starts",
      question: "“What should we actually pay attention to this year?”",
      plainBody:
        "A direct, focused conversation—no circuit diagrams. We align on what is practical today, what is still developing, and which questions are worth bringing back to your leadership team.",
      techBody:
        "A focused briefing covering fault-tolerance vs. NISQ horizons, modality trade-offs (trapped-ion connectivity & fidelity vs. superconducting gate speed), PQC urgency, and practical governance guardrails.",
      artifact: "A 1-page Clarity Note",
      artifactDesc: "A concise summary of realistic timelines, immediate priorities, and shared vocabulary.",
      tool: "A light diagnostic that helps surface where teams already agree—and where a quick clarification will save time later."
    },
    {
      kicker: "Step 02 · Narrowing Down",
      question: "“Which few problems genuinely deserve our time?”",
      plainBody:
        "Many early ideas turn out to be ordinary software or data projects. We sort methodically through the options—separating what classical tools already handle well from the rarer problems where quantum may matter.",
      techBody:
        "Problem-structure mapping across combinatorial optimization, molecular/materials simulation, and ML/linear-algebra bottlenecks—evaluated against data readiness, encoding overhead, and classical/GPU baselines.",
      artifact: "A Prioritized Shortlist",
      artifactDesc: "Two or three worthwhile candidates to track, plus clear notes on why others can wait.",
      tool: "Dhruvă walks teams through structured Socratic questions so weak assumptions surface early before engineering time is spent."
    },
    {
      kicker: "Step 03 · Building Understanding",
      question: "“What does each group in our organization actually need to know?”",
      plainBody:
        "Leaders, analysts, and engineers don’t need the same class. We match depth to each person’s day job—so understanding grows naturally without pulling everyone into physics lectures.",
      techBody:
        "Layered capability design (executive literacy, domain formulation, hybrid engineering workflows) supported by adaptive mastery checks and multilingual delivery where helpful.",
      artifact: "A Role-Sized Learning Plan",
      artifactDesc: "Clear tracks and outcomes tailored to the actual rooms you’re preparing.",
      tool: "Saraswatī sits directly on top of your existing LMS, keeping progress visible and tailored across roles."
    },
    {
      kicker: "Step 04 · Grounding Results",
      question: "“How do we know it worked—and keep it running ourselves?”",
      plainBody:
        "Good work leaves people independent. We favor plain before-and-after comparisons, clear expectations, and documentation your own team is comfortable explaining and owning.",
      techBody:
        "Reproducible benchmarking, noise-aware emulation before hardware runs, clear pass/fail acceptance criteria, and documented repositories targeting modern hybrid stacks (Guppy, TKET, Selene, CUDA-Q, Nexus).",
      artifact: "A Practical Handoff Pack",
      artifactDesc: "Documented benchmarks, checklists, and clear next steps your team can own.",
      tool: "Suryă keeps structured evaluation notes alongside learner exercises so progress stays transparent over time."
    }
  ];

  const coachScenarios = {
    gpu: {
      startUser: "“Why not just buy faster GPUs instead of thinking about quantum?”",
      startCoach:
        "Great instinct—most executives <em>should</em> ask that first. Before we jump to quantum: <strong>for your biggest bottleneck today, what happens if you simply throw 10× more ordinary servers at it?</strong>",
      choices: [
        {
          label: "It runs in minutes—just costs a bit more on cloud bills.",
          userReply: "It runs in minutes—just costs a bit more on cloud bills.",
          coachReply:
            "Then <strong>stay on GPUs and celebrate!</strong> Quantum isn’t a replacement for faster servers—it only shines when problems explode so fast that even 1,000× more servers still hit a wall. Helping teams avoid unnecessary quantum projects is half our job."
        },
        {
          label: "Even huge clusters take weeks—or simplify away the real physics.",
          userReply: "Even huge clusters take weeks—or simplify away the real physics.",
          coachReply:
            "<em>Now</em> you’ve spotted the right kind of problem. That doesn’t mean quantum replaces your GPUs tomorrow—it means your team should start quietly measuring that wall today, so you know the exact moment hybrid quantum-GPU tools become worth testing."
        }
      ]
    },
    vendor: {
      startUser: "“A vendor just pitched us a quantum pilot. How do we judge it?”",
      startCoach:
        "Love this question. Before reading slide 2 of their deck, let’s test one simple filter: <strong>did they offer to show how a strong classical solution performs on the exact same problem?</strong>",
      choices: [
        {
          label: "Not really—they only showed their quantum demo results.",
          userReply: "Not really—they only showed their quantum demo results.",
          coachReply:
            "That’s worth pausing on. Without a classical reference point, it’s hard to tell whether a result reflects real advantage or just a clean example. A simple, friendly question—<em>“How does our best non-quantum option compare?”</em>—usually opens a much better conversation."
        },
        {
          label: "Yes—and they were honest about where classical still wins.",
          userReply: "Yes—and they were honest about where classical still wins.",
          coachReply:
            "Keep talking to them. Next, ask what <strong>tangible capability your own team walks away with</strong> when the pilot ends—because a demo nobody inside understands isn’t an asset, it’s a receipt."
        }
      ]
    },
    staff: {
      startUser: "“Do we need to hire a team of quantum PhDs to be ready?”",
      startCoach:
        "Short answer: almost never at the start. Think about how you adopt any major technology—<strong>when your company started using cloud or AI, did your board and managers become kernel engineers first?</strong>",
      choices: [
        {
          label: "No—we trained leaders to ask smart questions, then grew specialists later.",
          userReply: "No—we trained leaders to ask smart questions, then grew specialists later.",
          coachReply:
            "Exactly. Quantum is no different. Start by giving decision-makers plain-English judgment and domain leads clear framing tools. Bring in deep specialists only once a real, baselined problem earns the investment."
        },
        {
          label: "Good point—maybe just 1–2 internal champions first?",
          userReply: "Good point—maybe just 1–2 internal champions first?",
          coachReply:
            "Spot on. One pragmatic internal champion paired with honest external coaching beats a premature hiring spree every single time—and keeps the effort lean and affordable."
        }
      ]
    }
  };

  bindCoach({
    promptsId: "coach-prompts",
    threadId: "coach-thread",
    choicesId: "coach-choices",
    resetId: "coach-reset",
    scenarios: coachScenarios,
    defaultKey: "gpu"
  });

  const lensBtns = document.querySelectorAll("[data-lens-set]");
  const dualNodes = document.querySelectorAll("[data-plain]");
  const trBadge = document.getElementById("translator-badge");

  if (lensBtns.length && trBadge) {
    const topicBtns = document.querySelectorAll(".topic-pill");
    const flipCardBtn = document.getElementById("flip-card-lens");
    const trQ = document.getElementById("translator-question");
    const trLabel = document.getElementById("translator-answer-label");
    const trText = document.getElementById("translator-answer-text");
    const trNext = document.getElementById("translator-next");

    const stageBtns = document.querySelectorAll(".journey-step");
    const stKicker = document.getElementById("stage-kicker");
    const stQ = document.getElementById("stage-question");
    const stBody = document.getElementById("stage-body");
    const stArtifact = document.getElementById("stage-artifact");
    const stArtifactDesc = document.getElementById("stage-artifact-desc");
    const stTool = document.getElementById("stage-tool");

    const rcBadge = document.getElementById("rc-badge");
    const rcCode = document.getElementById("rc-code");
    const rcTitle = document.getElementById("rc-title");
    const rcSummary = document.getElementById("rc-summary");
    const rcStep = document.getElementById("rc-step");
    const rcTechNote = document.getElementById("rc-tech-note");
    const rcTechText = document.getElementById("rc-tech-text");

    const rcState = { domain: "security", horizon: "now", readiness: "partial" };

    dualNodes.forEach((node) => {
      node.dataset.tech = node.textContent.trim();
    });

    function computeRealityCheck() {
      const { domain, horizon, readiness } = rcState;
      if (domain === "security") {
        return {
          badgeClass: "badge-act",
          badge: "Act Now · Classical Upgrade",
          code: "VERDICT 01 / PRACTICAL",
          title: "Protect long-life data today using modern, non-quantum standards.",
          summary:
            "You don’t need a quantum computer to address quantum security risk. The quiet threat is sensitive data copied today and unlocked years later. Inventory where encrypted data lives and prioritize records that must stay secret for 7–15+ years.",
          step: "Run a focused 2-week cryptographic inventory and vendor-readiness checklist before buying new hardware.",
          tech: "NIST finalized FIPS 203 (ML-KEM), 204 (ML-DSA), and 205 (SLH-DSA). Immediate action is protocol crypto-agility and PKI migration planning—zero QPU required."
        };
      }
      if (domain === "analytics") {
        return {
          badgeClass: "badge-wait",
          badge: "Stick With Classical",
          code: "VERDICT 02 / PRACTICAL",
          title: "Normal software and AI are usually the better fit here.",
          summary:
            "General reporting, dashboards, workflow automation, and standard enterprise AI are already well served by classical systems. Quantum computing is best saved for narrower, harder math problems.",
          step: "Keep investing in clean data, classical AI/ML, and strong engineering fundamentals. Revisit quantum if a specific simulation or hard optimization limit comes up.",
          tech: "Quantum linear-algebra / QML speedups generally require restrictive data-loading (QRAM) and sparsity assumptions that rarely hold on noisy tabular business data."
        };
      }
      if (domain === "chemistry") {
        if (horizon === "now") {
          return {
            badgeClass: "badge-explore",
            badge: "Baseline First · Learn Now",
            code: "VERDICT 03 / MEASURED",
            title: "Valuable long-term space—start with simulations and benchmarks, not production bets.",
            summary:
              "Simulating molecules and materials is one of the strongest long-term fits for quantum computing. Even so, within 12 months the real win is building internal fluency and comparing honestly against strong GPU-based chemistry tools.",
            step: "Pick one narrow molecular bottleneck and compare current HPC accuracy/cost before scoping any hybrid pilot.",
            tech: "Near-term work focuses on active-space selection, classical HPC baselines (DFT/CCSD(T)), and resource estimation / hybrid emulation (e.g., InQuanto, Selene) ahead of fault-tolerant QPUs."
          };
        }
        return {
          badgeClass: "badge-act",
          badge: "High-Fit Watch & Build",
          code: "VERDICT 04 / STRONG FIT",
          title: "One of the best reasons to build quiet capability over the next few years.",
          summary:
            "Chemistry, catalysts, battery materials, and pharma simulations naturally match how quantum systems behave. A 2–5+ year window is the ideal time to train domain leads so you’re ready the day hardware crosses your threshold.",
          step: "Pair one curious computational chemist with an executive sponsor to track milestones and run low-cost emulator experiments.",
          tech: "Strong asymptotic fit for ground-state energy estimation and strongly correlated systems as logical qubit counts scale past classical tensor-network and coupled-cluster limits."
        };
      }
      const label = domain === "finance" ? "Financial risk & portfolio" : "Routing & scheduling";
      if (readiness !== "clean") {
        return {
          badgeClass: "badge-explore",
          badge: "Fix Data & Baseline First",
          code: "VERDICT 05 / GROUNDWORK",
          title: `${label} problems are real—but messy baselines hide whether quantum helps.`,
          summary:
            "In 9 out of 10 companies, a disciplined classical optimization pass unlocks most of the savings before quantum even enters the room. Clean up the rules and measure your best current solver first.",
          step: "Spend 2–4 weeks writing down exact constraints and measuring your best standard solver as an honest yardstick.",
          tech: "Without a rigorous classical baseline (exact MILP, metaheuristics, GPU-accelerated Monte Carlo/SDP relaxation), QAOA or variational benchmarks routinely misattribute trivial tuning gains to quantum circuits."
        };
      }
      if (horizon === "now") {
        return {
          badgeClass: "badge-explore",
          badge: "Explore Selectively",
          code: "VERDICT 06 / CAUTIOUS",
          title: "Good candidate for a small learning pilot—not a production promise.",
          summary:
            "Because you already have clean data and a measured baseline, you can run a small, honest experiment focused on learning and reusable problem framing.",
          step: "Run a tightly scoped discovery sprint with clear go/no-go criteria against your existing classical solver.",
          tech: "Expect overhead from embedding/SWAP depth or sampling noise at current scales. Focus pilots on problem encoding, constraint handling, and hardware-aware resource estimation."
        };
      }
      return {
        badgeClass: "badge-act",
        badge: "Strategic Capability Bet",
        code: "VERDICT 07 / SMART BET",
        title: "Clean baseline + realistic timeline = smart place to build internal literacy.",
        summary:
          "You have a real hard problem, a clear yardstick, and time to build methodically. Equipping your team to track progress puts you ahead without betting on unproven timelines.",
        step: "Map 1–2 representative sub-problems and give domain leads a light, decision-focused readiness track.",
        tech: "Ideal for periodic re-benchmarking against evolving trapped-ion/neutral-atom hardware and logical-qubit roadmaps as fault-tolerant compilation matures."
      };
    }

    function renderTranslator() {
      const item = translatorData[currentTopic];
      const isTech = currentLens === "tech";
      trBadge.textContent = isTech ? "Engineering View" : "Boardroom View";
      trQ.textContent = item.question;
      trLabel.textContent = isTech ? item.techLabel : item.plainLabel;
      trText.textContent = isTech ? item.techText : item.plainText;
      trNext.textContent = isTech ? item.techNext : item.plainNext;
      flipCardBtn.textContent = isTech
        ? "Switch to Plain English view →"
        : "Switch to Deep Tech view →";
    }

    function renderStage() {
      const s = journeyStages[currentStage];
      const isTech = currentLens === "tech";
      stKicker.textContent = s.kicker;
      stQ.textContent = s.question;
      stBody.textContent = isTech ? s.techBody : s.plainBody;
      stArtifact.textContent = s.artifact;
      stArtifactDesc.textContent = s.artifactDesc;
      stTool.textContent = s.tool;
    }

    function renderRealityCheck() {
      const r = computeRealityCheck();
      rcBadge.className = "verdict-badge " + r.badgeClass;
      rcBadge.textContent = r.badge;
      rcCode.textContent = r.code;
      rcTitle.textContent = r.title;
      rcSummary.textContent = r.summary;
      rcStep.textContent = r.step;
      rcTechText.textContent = r.tech;
      rcTechNote.hidden = currentLens !== "tech";
    }

    function setLens(lens) {
      currentLens = lens;
      root.setAttribute("data-lens", lens);
      lensBtns.forEach((btn) => {
        const active = btn.dataset.lensSet === lens;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      dualNodes.forEach((node) => {
        node.textContent = lens === "tech" ? node.dataset.tech : node.dataset.plain;
      });
      renderTranslator();
      renderStage();
      renderRealityCheck();
    }

    lensBtns.forEach((btn) => btn.addEventListener("click", () => setLens(btn.dataset.lensSet)));
    flipCardBtn.addEventListener("click", () => setLens(currentLens === "plain" ? "tech" : "plain"));

    topicBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        topicBtns.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        currentTopic = btn.dataset.topic;
        renderTranslator();
      });
    });

    stageBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        stageBtns.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        currentStage = Number(btn.dataset.stage);
        renderStage();
      });
    });

    document.querySelectorAll(".rc-options").forEach((group) => {
      const key = group.dataset.rc;
      group.querySelectorAll(".rc-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          group.querySelectorAll(".rc-chip").forEach((c) => c.classList.remove("active"));
          chip.classList.add("active");
          rcState[key] = chip.dataset.val;
          renderRealityCheck();
        });
      });
    });

    setLens("plain");
  }

  // ---------- 3. Shared Mobile Menu & Contact Brief Generator ----------
  const navToggle = document.querySelector(".nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  const form = document.getElementById("contact-form");
  const statusBox = document.getElementById("form-status");
  const briefPreview = document.getElementById("brief-preview");
  const mailtoLaunch = document.getElementById("mailto-launch");
  const copyBriefBtn = document.getElementById("copy-brief");

  if (form && statusBox && briefPreview && mailtoLaunch) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const name = document.getElementById("f-name").value.trim();
      const org = document.getElementById("f-org").value.trim() || "—";
      const email = document.getElementById("f-email").value.trim();
      const topic = document.getElementById("f-topic").value;
      const notes = document.getElementById("f-notes").value.trim() || "(Happy to discuss on a short call.)";

      const subject = `AlgoAsylum Inquiry: ${topic} (${name})`;
      const body = [
        `Hi Shrirang,`,
        ``,
        `Name: ${name}`,
        `Organization: ${org}`,
        `Reply Email: ${email}`,
        `Focus: ${topic}`,
        ``,
        `Context:`,
        notes,
        ``,
        `Best,`,
        name
      ].join("\n");

      briefPreview.textContent = body;
      mailtoLaunch.href = `mailto:shrirang@algoasylum.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      statusBox.hidden = false;
    });
  }

  if (copyBriefBtn && briefPreview) {
    copyBriefBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(briefPreview.textContent);
        const orig = copyBriefBtn.textContent;
        copyBriefBtn.textContent = "Copied!";
        setTimeout(() => (copyBriefBtn.textContent = orig), 1800);
      } catch {
        copyBriefBtn.textContent = "Select & Copy Above";
      }
    });
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
