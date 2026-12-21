---
name: eai
description: "Opens any Enterprise AI (EAI) consulting method or app delivery stage by name. Use when someone names EAI, asks what EAI can do, or brings client work that no other EAI skill covers or that needs several methods. Do not use when another EAI skill matches. Calls the EAI connector only for the action the person asked for."
---

# EAI

Use this skill when the person describes client work, an EAI platform task, or EAI app delivery.

1. Pick the one method or delivery stage below that best matches the request.
2. Open `skills/<name>/SKILL.md` in this plugin, under `${CLAUDE_PLUGIN_ROOT}`, and follow it. Do this before you answer, even when the request looks simple.
   When the method you use is not the one the person named, or the file you opened says the request belongs to another method, tell the person so in the first line of your answer, with the reason. Then use the method that fits.
3. Confirm sign-in and the selected workspace only when the person asks.
4. Call a connector tool only for the action the person asked for.

A create, update, upload, deploy, or delete waits for a yes. A read does not. The connector returns data and action results. It does not return a new method.

Connect the EAI server and sign in. EAI uses the home region assigned to your company.

List the tools on this connection. To act in a child workspace, list your workspaces, select its exact name, then check the current workspace.

For a change, keep the same operation_id across approval and retries. If the result is unconfirmed, read the workspace and reconcile the operation before starting another. A client that cannot show the approval form offers reads.

For file upload, obtain consent to display the short-lived upload address. PUT the selected bytes with the required headers, then call eai_data_upload_complete with the receipt and SHA-256. Report completion only after the checksum is verified.

App delivery needs a customer repository and the EAI CLI. On an authorised create, use eai_create_app to register the app, then scaffold with eai create and --app-key for that same registration. Run eai template check --format json in the repository. For deployment, confirm the owning workspace, target, source, revision and environment with the person. Run eai deploy app in that repository and keep its operation ID. Use eai_deploy_check for platform status and eai deploy doctor for runtime readiness. A browser without repository access must hand the repository steps to a connected coding session.

## Plugin paths

This plugin is installed at `${CLAUDE_PLUGIN_ROOT}`. A file you open from this plugin, or a delivery record such as `loop-contract.json`, may show the name CLAUDE_PLUGIN_ROOT in place of that folder. Write the installed folder in full when you run a command or open a file. Do not export CLAUDE_PLUGIN_ROOT as a shell variable, because other plugins read that name.

Scripts and templates stay in this plugin. A repository holds delivery state only: `.specify/specs`, `.specify/memory`, and `.specify/logs`. Do not copy plugin files into a repository.

## Project note

When the person agrees to build in a folder, show this note before the Code session starts, and wait for a yes:

> This project uses the EAI method <method name>. Claude calls the EAI connector only when the person asks to sign in, choose a workspace, or deploy.

After a yes, add exactly that text to `CLAUDE.md`. After a no, leave `CLAUDE.md` unchanged. Do not restore a note the person deleted.

## Delivery stages

These run in Claude Code and Cowork. Start a new delivery with `0_gofer_start`. Chat does not run these stages.

- `0_gofer_start`: Start Gofer, confirm EAI readiness, and route the delivery pipeline.
- `0a_problem_validation`: Validate the business problem using 5 Whys root-cause analysis and stakeholder mapping.
- `10_gofer_cloud`: Deploy and configure the Gofer cloud integration for remote pipeline execution.
- `1_gofer_research`: Research codebase, CLI integrations, and technology landscape for the target feature.
- `2_gofer_specify`: Generate a feature specification from research findings and any supporting review context.
- `3_gofer_plan`: Create a detailed technical implementation plan with architecture, data model, and contracts.
- `4_gofer_tasks`: Break down the implementation plan into dependency-ordered, parallelisable tasks.
- `5_gofer_implement`: Execute all tasks from tasks.md phase by phase with feedback loops and engineering review.
- `6_gofer_validate`: Validate implemented work with evidence-backed scoring, blast-radius analysis, and engineering review.
- `7_gofer_save`: Save session state and create a handoff checkpoint for resumption in a new context.
- `7a_stakeholder_comms`: Generate stakeholder-facing communications: release notes, demo scripts, and change briefs.
- `8_gofer_branding`: Brand Gofer templates and stakeholder documents for a company or consulting-firm look and feel.
- `9_gofer_tests`: Generate comprehensive test suites from four testing perspectives for a target component.
- `gofer-documentation`: 'Write or update customer-facing delivery documentation and generate its
- `gofer_bootstrap_workspace`: Create the EAI delivery folders in this repo after a yes.
- `gofer_check_workspace`: Check whether this repo is initialized for Gofer and explain any missing or stale scaffold.
- `gofer_constitution`: Create or update project constitution with coding principles and guidelines.
- `gofer_diagnose`: Run a reproduce-minimize-instrument-fix loop for bugs and failing tests.
- `gofer_eai_first_run`: Prepare a new machine or repo for the first EAI Gofer app build.
- `gofer_fast_screens`: Build the first screens of an app on the EAI app template in minutes, with sample data, before specification or sign-in.
- `gofer_hydrate`: Reverse-engineer specification from existing code (Hydration).
- `gofer_personality`: Set the assistant personality for this Gofer session: friendly, pragmatic, or none (default).
- `gofer_plan`: Toggle plan mode in the active CLI session for the next user prompt; non-pipeline control command.
- `gofer_side`: Open a side conversation in the active CLI without disturbing the main pipeline state; resumable.
- `gofer_spec_summary`: Generate a business-friendly summary of feature value and scope.
- `gofer_tdd`: Guide a red-green-refactor loop tied to spec acceptance criteria.
- `gofer_vocabulary`: Extract domain terminology into a canonical feature glossary.
- `gofer_zoom_out`: Show how the current feature connects to broader system boundaries.

## Methods

- `action-titles`: Writes full-sentence insight headlines and checks that titles read as the storyline. Use for slide titles and headlines.
- `ai-bootcamp-design`: Plans a 1 to 5 day AI bootcamp or workshop where staff build a use on their own data, ending in go or no-go. Use before funding.
- `ai-disruption-assessment`: Assesses how AI could replace, reshape or improve an industry's profit pools and a firm's defenses. Use for AI threat reviews, including deal targets.
- `ai-governance-controls`: Sets up AI governance: risk tiers, human oversight levels and lifecycle controls with owners and evidence. Use before AI uses go live or scale.
- `ai-opportunity-scan`: Finds and ranks AI uses by value, effort, risk and data readiness. Use to answer what AI can do for a client.
- `ai-readiness-assessment`: Scores AI readiness across strategy, data, technology, people, governance and operating model. Use before scaling AI.
- `ai-value-capture-plan`: Plans how AI time savings become P&L results: avoided hires, redeployment, growth or cost cuts. Use before counting savings.
- `ai-value-tracker`: Sets an AI use's baseline and attribution before launch, then reports realized ROI. Use to prove an AI pilot's ROI.
- `ai-workflow-redesign`: Redesigns one process around AI: task owners, human checks, handoffs and exceptions. Use to redesign work with AI.
- `ai-workforce-plan`: Plans how AI changes each role and job: task mix, role profiles, skill gaps and AI training paths. Use to prepare staff for AI.
- `appendix-builder`: Structures backup material into an appendix with numbering, cross-references and sources. Use after the main deck is planned.
- `audience-brief`: Profiles the audience for one deliverable: decision needed, beliefs, objections and format. Use before writing a deck or memo.
- `business-case`: Builds an investment case against a base case with NPV, IRR, payback and the funding ask. Use to justify funding a decision.
- `business-object-map`: Maps the business data model of a process: objects, fields, links, states, actions and access. Use to define a data model in business terms.
- `change-plan`: Plans the people side of change: impact, readiness, communications, training and adoption metrics. Use to drive adoption.
- `chart-selection`: Chooses the chart type that best proves one message for the data's shape. Use before building any chart.
- `competitor-benchmark`: Compares named competitors on KPIs, capabilities, offer and positioning, with gaps. Use for peer comparisons.
- `compliance-obligation-map`: Maps the rules a regulated process must meet to obligations, controls, evidence, owners and deadlines. Use to plan compliance for a process.
- `customer-journey-map`: Maps a customer journey and service blueprint: stages, touchpoints, pain points, moments that matter and back-office causes. Use to improve customer experience.
- `customer-segmentation`: Defines needs- or behavior-based customer segments with size, value and priority. Use to choose target customers.
- `data-storytelling`: Turns one analysis into a data narrative: big idea, right comparison and plain numbers. Use to explain data to non-experts.
- `data-visualization`: Builds an accessible chart as code or a portable spec with correct encoding and labels. Use to render a chosen chart.
- `decision-memo`: Writes a stand-alone memo asking for one decision: options, recommendation, risks and deadline. Use when approval is needed.
- `deck-quality-check`: Runs a deck's final readiness review: answer, figure tie-out, sources and routed fixes. Use as the last gate before sending.
- `engagement-proposal`: Writes a consulting proposal or statement of work: objectives, scope, approach, team, timeline and fees. Use to win work.
- `executive-summary`: Condenses a finished deck or report into a one-page, answer-first summary with next steps. Use as the front page.
- `exhibit-builder`: Builds a full exhibit from a chart or table: callouts, units, legend, source and footnotes. Use to make a chart slide-ready.
- `financial-model`: Designs a driver-based financial model with P&L and cash flow outputs and checks. Use to project financial performance.
- `five-forces`: Rates industry attractiveness with Porter's Five Forces and profit-pool implications. Use to assess industry structure.
- `growth-strategy`: Maps and ranks combinable growth avenues: markets, products, and build, partner or buy. Use to find where a business can grow.
- `hypothesis-map`: Assigns each issue-tree branch a hypothesis, analysis, data source and priority. Use to build a hypothesis-driven workplan.
- `implementation-roadmap`: Plans phases, workstreams, milestones, dependencies and quick wins. Use to turn a recommendation into a plan.
- `insight-synthesis`: Combines findings across workstreams into ranked so-what insights and one answer. Use to form a point of view.
- `interview-synthesis`: Codes interview, expert-call or focus-group notes into themes with counts and quotes. Use for qualitative research.
- `issue-tree`: Breaks a key question into a MECE logic tree of answerable sub-questions. Use after framing and before planning analyses.
- `kpi-dashboard`: Designs a KPI tree and dashboard spec: definitions, formulas, targets, owners and layout. Use to define performance measures.
- `market-sizing`: Estimates TAM, SAM and SOM by top-down and bottom-up triangulation. Use to size a market or opportunity.
- `mece-check`: Audits any list, tree, segmentation or framework for overlaps, gaps and mixed logic. Use to test a structure before use.
- `operating-model`: Designs a target operating model: structure, processes, people, governance and technology. Use for organization redesign.
- `pestel-scan`: Scans political, economic, social, technological, environmental and legal trends by impact. Use for macro-environment analysis.
- `pilot-to-scale-review`: Decides scale, fix or stop for each AI pilot from value, adoption, data, controls and ownership gates. Use to choose which AI pilots to scale or kill.
- `portfolio-matrix`: Places existing units on a growth-share or nine-box matrix with invest, hold or exit roles. Use for portfolio allocation.
- `pricing-strategy`: Sets price metric, structure, level and discount rules from value, competitors and costs. Use for pricing decisions.
- `problem-framing`: Turns a vague business ask into one key question with scope, success criteria and constraints. Use before analysis starts.
- `process-mapping`: Maps one process end to end, finds waste and root causes, and designs the future state. Use to fix a slow or costly process.
- `pyramid-structure`: Structures an argument as a Minto pyramid: governing thought, MECE key lines and support. Use to organize a recommendation.
- `raci-builder`: Builds a RACI matrix of activities or decisions by role, one Accountable per row. Use to clarify who does and approves each item.
- `recommendation-deck`: Turns a storyline into a ghost deck: slide-by-slide titles, exhibits and sources, main and appendix. Use to plan a deck.
- `research-synthesis`: Synthesizes desk research such as reports, articles and filings into sourced findings. Use for secondary research.
- `risk-assessment`: Builds a risk register for an approved plan: likelihood, impact, mitigation, owner and trigger. Use to manage delivery risks.
- `scenario-analysis`: Builds 3 to 4 consistent future scenarios from key uncertainties, with signposts and impacts. Use to plan under uncertainty.
- `scqa-storyline`: Writes the Situation, Complication, Question, Answer opening of a storyline. Use to start any deck, memo or presentation.
- `sensitivity-analysis`: Flexes key drivers one or two at a time to rank impact and find where the decision flips. Use to stress-test a case.
- `slide-copy-editor`: Edits slide body text for brevity, parallel bullets, plain words and consistent numbers. Use to tighten slide body text.
- `slide-layout`: Picks the layout pattern, grid, hierarchy and reading order for one slide. Use when arranging content on a single slide.
- `source-validation`: Rates sources and claims for credibility, recency, method and bias. Use before any evidence enters an analysis.
- `speaker-notes`: Writes presenter notes per slide: message, talk track, transitions, timing and likely questions. Use to prepare a live talk.
- `stakeholder-map`: Maps stakeholders by influence and support, current versus needed stance, and actions. Use to plan who to engage and how.
- `status-report`: Writes a programme status report: RAG ratings, milestones, issues, actions and decisions needed. Use for steering updates.
- `strategic-options`: Builds 3 to 5 mutually exclusive strategic alternatives and scores them on weighted criteria. Use to choose a strategy.
- `survey-analysis`: Analyzes survey data: sample checks, weighting, cross-tabs, significance and open-ends. Use for questionnaire results.
- `swot-analysis`: Consolidates findings into an evidence-based SWOT with strategic implications. Use to summarize strategic position.
- `unit-economics`: Calculates per-unit economics: contribution margin, CAC, LTV, CAC payback and breakeven. Use to test if a business model makes money.
- `value-chain`: Maps a firm's primary and support activities with cost and value drivers. Use to find advantage and leakage inside a firm.
- `visual-consistency`: Audits a deck for consistent fonts, colors, chart styles, alignment, terms and number formats. Use before a deck is shared.
- `vrio-analysis`: Tests resources and capabilities for Value, Rarity, Imitability and Organization. Use to find sustainable strengths.
