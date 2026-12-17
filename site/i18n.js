/* ==========================================================================
   SOUHAIL OUICHOU — PORTFOLIO / i18n.js
   Bilingual EN/FR layer: one HTML file, one dictionary, data-i18n attributes.
   - Resolution order: ?lang= URL param -> localStorage -> browser -> en
   - Runs at end of <body> (before script.js) so GSAP animates the strings
     that are actually displayed.
   - Swap modes: [data-i18n] textContent, [data-i18n-html] innerHTML,
     [data-i18n-aria] aria-label, [data-i18n-alt] alt, [data-i18n-title] title
   - On toggle: persists the choice, swaps text in place (no reload), updates
     <html lang>, document.title and the meta description, then fires the
     "i18n:applied" event so script.js can re-label stateful controls.
   ========================================================================== */
(function () {
  "use strict";

  /* --------------------------------------------------------------- dictionary */
  var I18N = {
    en: {
      "skip": "Skip to content",
      "cursor.view": "VIEW",
      "logo.aria": "Souhail Ouichou — home",
      "nav.status": `<span class="nav__pulse" aria-hidden="true"></span>Open to internships`,
      "nav.primary": "Primary",
      "nav.mobile": "Mobile",
      "nav.focus": `<span>01</span>Focus`,
      "nav.work": `<span>02</span>Work`,
      "nav.research": `<span>03</span>Research`,
      "nav.journey": `<span>04</span>Journey`,
      "nav.foundation": `<span>05</span>Foundation`,
      "nav.contact": `<span>06</span>Contact`,
      "theme.title": "Toggle light / dark",
      "theme.toLight": "Switch to light theme",
      "theme.toDark": "Switch to dark theme",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      "lang.toFr": "Switch to French",
      "lang.toEn": "Switch to English",

      "hero.meta": `Salé, Morocco <span>·</span> Systems &amp; security <span>·</span> C → ASM → RE`,
      "hero.l1": "Understanding",
      "hero.l2": "systems from",
      "hero.l3": `the <span class="lo">inside out.</span>`,
      "hero.lede": "I explore low-level programming, reverse engineering, and the security boundaries between software and hardware — building up from C and assembly toward operating systems, vulnerability research, and embedded devices.",
      "hero.cta": "View selected work",
      "hero.scroll": "Scroll to explore",
      "github.aria": "View Souhail Ouichou's GitHub profile",

      "panel.bar": "// current focus",
      "panel.active": "active",
      "panel.primary": "Primary track",
      "panel.studying": "Studying now",
      "panel.longterm": "Long-term",
      "panel.longtermVal": "Embedded · HW",
      "panel.side": "Side work",
      "panel.sideVal": "Agent bug-bounty",
      "panel.built": "Built by hand",
      "panel.builtVal": "8 projects",

      "marquee.words": `C <em>·</em> Assembly <em>·</em> Linux <em>·</em> Operating Systems <em>·</em> Reverse Engineering <em>·</em> Networking <em>·</em> Embedded Systems <em>·</em> Firmware <em>·</em> Hardware Security <em>·</em> `,

      "focus.label": "01 — Current focus",
      "focus.title": `Where my attention is<br><span class="accent">right now.</span>`,
      "focus.c1.h": "Low-level & assembly",
      "focus.c1.p": "The C/ASM boundary, calling conventions, the stack and memory layout — reading what the compiler actually emits (Heavy Wizardry 101).",
      "focus.c2.h": "Reverse engineering",
      "focus.c2.p": "Disassembly, static and dynamic analysis, and the fundamentals of exploitation — study and labs, on code I own or am authorized to test.",
      "focus.c3.h": "Systems & networking",
      "focus.c3.p": "Consolidating sockets, IPC, the network stack and containerized services into a dependable base to build on.",

      "work.label": "02 — Selected work",
      "work.title": `Built by hand —<br><span class="accent">systems first.</span>`,
      "card.caseBadge": "Case study",
      "card.viewGithub": "View on GitHub",
      "dom.systems": "Systems / C",
      "dom.networking": "Networking / C++",
      "dom.devops": "DevOps / Docker",
      "dom.ipc": "IPC / C",
      "aria.minishell": "View minishell on GitHub",
      "aria.myirc": "View my_irc on GitHub",
      "aria.philosophers": "View philosophers on GitHub",
      "aria.inception": "View inception on GitHub",
      "aria.minitalk": "View minitalk on GitHub",
      "aria.cub3d": "View cub3d on GitHub",
      "aria.fractol": "View fractol on GitHub",
      "aria.cpps": "View CPPS on GitHub",
      "aria.igran": "View IgranSense MVP on GitHub",
      "linkedin.aria": "View Souhail Ouichou's LinkedIn profile",
      "card.readCase": "Read the case study",
      "research.detail": "Experiment detail →",
      "aria.csMinishell": "Read the minishell case study",
      "work.minishell.desc": "A POSIX command interpreter: tokenization, expansion, pipelines, redirections, heredocs and interactive signal handling modeled on Bash.",
      "work.minishell.ev": `<b>Owned:</b> lexer, expansion, process execution and signal-state handling.`,
      "work.myirc.desc": "A multi-client IRC server in C++98 around non-blocking sockets and a single poll() loop, with per-client buffering, command dispatch and channels.",
      "work.myirc.ev": `<b>Hard part:</b> partial TCP reads — never treating one recv() as a message boundary.`,
      "work.more": "More hand-built work",
      "dom.concurrency": "Concurrency / C",
      "work.philosophers.desc": "Dining Philosophers with POSIX threads, ordered mutex acquisition and a dedicated observer for timing and termination.",
      "work.inception.desc": "Isolated Docker Compose stack from Debian base images: Nginx TLS, WordPress/PHP-FPM and MariaDB on a private network.",
      "work.minitalk.desc": "Bit-level IPC sending strings over UNIX signals with an acknowledgement handshake.",
      "dom.graphics": "Graphics / C",
      "work.cub3d.desc": "Software-rendered 2.5D raycaster: DDA projection, textured walls, map validation and direct framebuffer rendering.",
      "work.fractol.desc": "Real-time Mandelbrot/Julia explorer with cursor-centered zoom and per-pixel escape-time rendering.",
      "dom.oop": "OOP / C++",
      "work.cpps.desc": "C++98 suite: casts and RTTI, templates, STL containers and iterators, plus merge-insertion experiments.",
      "work.agents": "Agent-assisted · secondary (framing & review mine)",
      "dom.fullstack": "Full-stack / AI",
      "work.igran.desc": "Product MVP: FastAPI backend and REST design (owned), with a React/Vite frontend deployed end to end. Agents produced much of the implementation.",

      "research.label": "03 — Research & experiments",
      "research.title": `In progress —<br><span class="accent">not yet finished.</span>`,
      "research.note": "Exploratory work, kept separate from completed projects. Studies and experiments in motion — not shipped artifacts, and no results claimed.",
      "status.studying": "● Studying",
      "status.labs": "● Study & labs",
      "status.private": "● Private experiment",
      "research.r1.h": "x86-64 & reverse engineering",
      "research.r1.p": "The C/ASM boundary and binary analysis, through Heavy Wizardry 101 in a sandbox.",
      "research.r2.h": "Exploitation fundamentals",
      "research.r2.p": "Memory-safety bugs and controlled exploitation, on code I own or am authorized to test.",
      "research.r3.h": "Agent bug-bounty harness",
      "research.r3.p": "An agent-assisted recon/reporting harness. Framing, specs and review are mine; a side activity, not a security claim.",

      "journey.label": "04 — Technical journey",
      "journey.title": `A path built<br>through <span class="accent">detours.</span>`,
      "journey.1.role": "1337 Coding School",
      "journey.1.desc": "Low-level C and C++ projects: processes, threads, networking, graphics and container infrastructure. Left the cursus before completing it.",
      "journey.2.role": "Construction site manager",
      "journey.2.desc": "Coordinated teams, subcontractors, logistics, safety and budgets from groundwork to delivery — where plans meet reality.",
      "journey.3.role": "Store manager · delivery startup",
      "journey.3.desc": "Ran daily operations, inventory and logistics — deciding while things move.",
      "journey.4.role": "Independent & consolidating",
      "journey.4.desc": "Rebuilding depth, going lower into assembly and reverse engineering, and building in public.",

      "foundation.label": "05 — Foundation & direction",
      "foundation.title": `Honest confidence —<br>and where it's <span class="accent">heading.</span>`,
      "tier1.cat": "Foundations",
      "tier1.items": "C · C++98 · Linux · processes · file descriptors · sockets · pthreads",
      "tier2.cat": "Working knowledge",
      "tier3.cat": "Exploring now",
      "tier3.items": "x86-64 assembly · reverse engineering · embedded Linux · security automation",
      "foundation.beyondNote": "Beyond the terminal — long-term direction, not current claims",
      "beyond.1.h": "Embedded Linux",
      "beyond.1.p": "Board bring-up, cross-compilation, the userspace/kernel boundary.",
      "beyond.2.h": "Firmware",
      "beyond.2.p": "Reading, dumping and analyzing firmware; the update and trust chain.",
      "beyond.3.h": "Hardware protocols",
      "beyond.3.p": "UART, SPI, I²C and the bus-level attack surface.",
      "beyond.4.h": "Device security",
      "beyond.4.p": "Threat-modeling connected devices; small security hardware.",

      "contact.label": "06 — Contact",
      "contact.title": `If the work<br>is relevant,<br><span class="accent">reach out.</span>`,
      "contact.note": "Open to internships and collaboration around systems, security and embedded work. Best reached on GitHub or LinkedIn.",

      "footer.tagline": "Systems & security · Salé, Morocco",
      "footer.location": "Salé, Morocco",
      "footer.blog": "Read the journal",
      "blog.title": "Patterns in Code and Culture — blog",
      "blog.aria": "Blog — Patterns in Code and Culture",
      "doc.title": "Souhail Ouichou — Systems-oriented developer",
      "doc.desc": "Portfolio of Souhail Ouichou, a Morocco-based systems-oriented developer exploring low-level programming, C and assembly, reverse engineering, and the security boundaries between software and hardware."
    },

    fr: {
      "skip": "Aller au contenu",
      "cursor.view": "VOIR",
      "logo.aria": "Souhail Ouichou — accueil",
      "nav.status": `<span class="nav__pulse" aria-hidden="true"></span>Ouvert aux stages`,
      "nav.primary": "Principale",
      "nav.mobile": "Mobile",
      "nav.focus": `<span>01</span>Focus`,
      "nav.work": `<span>02</span>Travaux`,
      "nav.research": `<span>03</span>Recherche`,
      "nav.journey": `<span>04</span>Parcours`,
      "nav.foundation": `<span>05</span>Bases`,
      "nav.contact": `<span>06</span>Contact`,
      "theme.title": "Basculer clair / sombre",
      "theme.toLight": "Passer au thème clair",
      "theme.toDark": "Passer au thème sombre",
      "menu.open": "Ouvrir le menu",
      "menu.close": "Fermer le menu",
      "lang.toFr": "Passer en français",
      "lang.toEn": "Passer en anglais",

      "hero.meta": `Salé, Maroc <span>·</span> Systèmes &amp; sécurité <span>·</span> C → ASM → RE`,
      "hero.l1": "Comprendre",
      "hero.l2": "les systèmes",
      "hero.l3": `de <span class="lo">l'intérieur.</span>`,
      "hero.lede": "J'explore la programmation bas niveau, la rétro-ingénierie et les frontières de sécurité entre logiciel et matériel — en partant du C et de l'assembleur vers les systèmes d'exploitation, la recherche de vulnérabilités et les dispositifs embarqués.",
      "hero.cta": "Voir mes travaux",
      "hero.scroll": "Défiler pour explorer",
      "github.aria": "Voir le profil GitHub de Souhail Ouichou",

      "panel.bar": "// focus actuel",
      "panel.active": "actif",
      "panel.primary": "Axe principal",
      "panel.studying": "À l'étude",
      "panel.longterm": "Long terme",
      "panel.longtermVal": "Embarqué · HW",
      "panel.side": "En parallèle",
      "panel.sideVal": "Bug-bounty agents",
      "panel.built": "Faits main",
      "panel.builtVal": "8 projets",

      "marquee.words": `C <em>·</em> Assembleur <em>·</em> Linux <em>·</em> Systèmes d'exploitation <em>·</em> Rétro-ingénierie <em>·</em> Réseaux <em>·</em> Systèmes embarqués <em>·</em> Firmware <em>·</em> Sécurité matérielle <em>·</em> `,

      "focus.label": "01 — Focus actuel",
      "focus.title": `Où va mon attention<br><span class="accent">en ce moment.</span>`,
      "focus.c1.h": "Bas niveau & assembleur",
      "focus.c1.p": "La frontière C/ASM, les conventions d'appel, la pile et l'organisation de la mémoire — lire ce que le compilateur produit réellement (Heavy Wizardry 101).",
      "focus.c2.h": "Rétro-ingénierie",
      "focus.c2.p": "Désassemblage, analyse statique et dynamique, et les bases de l'exploitation — étude et labos, sur du code que je possède ou suis autorisé à tester.",
      "focus.c3.h": "Systèmes & réseaux",
      "focus.c3.p": "Consolider les sockets, l'IPC, la pile réseau et les services conteneurisés pour en faire une base fiable.",

      "work.label": "02 — Travaux choisis",
      "work.title": `Faits main —<br><span class="accent">les systèmes d'abord.</span>`,
      "card.caseBadge": "Étude de cas",
      "card.viewGithub": "Voir sur GitHub",
      "dom.systems": "Systèmes / C",
      "dom.networking": "Réseaux / C++",
      "dom.devops": "DevOps / Docker",
      "dom.ipc": "IPC / C",
      "aria.minishell": "Voir minishell sur GitHub",
      "aria.myirc": "Voir my_irc sur GitHub",
      "aria.philosophers": "Voir philosophers sur GitHub",
      "aria.inception": "Voir inception sur GitHub",
      "aria.minitalk": "Voir minitalk sur GitHub",
      "aria.cub3d": "Voir cub3d sur GitHub",
      "aria.fractol": "Voir fractol sur GitHub",
      "aria.cpps": "Voir CPPS sur GitHub",
      "aria.igran": "Voir IgranSense MVP sur GitHub",
      "linkedin.aria": "Voir le profil LinkedIn de Souhail Ouichou",
      "card.readCase": "Lire l'étude de cas",
      "research.detail": "Détail de l'expérience →",
      "aria.csMinishell": "Lire l'étude de cas minishell",
      "work.minishell.desc": "Un interpréteur de commandes POSIX : tokenisation, expansion, pipelines, redirections, heredocs et gestion interactive des signaux inspirée de Bash.",
      "work.minishell.ev": `<b>Réalisé :</b> lexer, expansion, exécution des processus et gestion de l'état des signaux.`,
      "work.myirc.desc": "Un serveur IRC multi-clients en C++98 autour de sockets non bloquantes et d'une seule boucle poll(), avec tampons par client, dispatch des commandes et canaux.",
      "work.myirc.ev": `<b>Le plus dur :</b> les lectures TCP partielles — ne jamais traiter un recv() comme une frontière de message.`,
      "work.more": "Autres travaux faits main",
      "dom.concurrency": "Concurrence / C",
      "work.philosophers.desc": "Le dîner des philosophes avec threads POSIX, acquisition ordonnée des mutex et un observateur dédié au timing et à l'arrêt.",
      "work.inception.desc": "Stack Docker Compose isolée à partir d'images Debian : Nginx TLS, WordPress/PHP-FPM et MariaDB sur un réseau privé.",
      "work.minitalk.desc": "IPC au bit près : transmission de chaînes via les signaux UNIX avec un protocole d'accusé de réception.",
      "dom.graphics": "Graphisme / C",
      "work.cub3d.desc": "Raycaster 2.5D rendu en logiciel : projection DDA, murs texturés, validation de carte et rendu direct dans le framebuffer.",
      "work.fractol.desc": "Explorateur Mandelbrot/Julia en temps réel avec zoom centré sur le curseur et rendu par temps d'échappement par pixel.",
      "dom.oop": "POO / C++",
      "work.cpps.desc": "Suite C++98 : casts et RTTI, templates, conteneurs et itérateurs STL, plus des expériences de tri par insertion-fusion.",
      "work.agents": "Assisté par agents · secondaire (cadrage & revue de moi)",
      "dom.fullstack": "Full-stack / IA",
      "work.igran.desc": "MVP produit : backend FastAPI et conception REST (réalisés), avec un frontend React/Vite déployé de bout en bout. Les agents ont produit une grande part de l'implémentation.",

      "research.label": "03 — Recherche & expérimentations",
      "research.title": `En cours —<br><span class="accent">pas encore terminé.</span>`,
      "research.note": "Travaux exploratoires, séparés des projets terminés. Études et expériences en mouvement — pas des livrables, et aucun résultat revendiqué.",
      "status.studying": "● À l'étude",
      "status.labs": "● Étude & labos",
      "status.private": "● Expérience privée",
      "research.r1.h": "x86-64 & rétro-ingénierie",
      "research.r1.p": "La frontière C/ASM et l'analyse de binaires, via Heavy Wizardry 101 en sandbox.",
      "research.r2.h": "Bases de l'exploitation",
      "research.r2.p": "Bugs de sûreté mémoire et exploitation contrôlée, sur du code que je possède ou suis autorisé à tester.",
      "research.r3.h": "Harnais de bug-bounty par agents",
      "research.r3.p": "Un harnais de reconnaissance/rapport assisté par agents. Le cadrage, les specs et la revue sont de moi ; une activité annexe, pas une revendication de sécurité.",

      "journey.label": "04 — Parcours technique",
      "journey.title": `Un parcours bâti<br>par <span class="accent">détours.</span>`,
      "journey.1.role": "1337 Coding School",
      "journey.1.desc": "Projets C et C++ bas niveau : processus, threads, réseaux, graphisme et infrastructure conteneurisée. Quitté le cursus avant de le terminer.",
      "journey.2.role": "Chef de chantier",
      "journey.2.desc": "Coordination des équipes, des sous-traitants, de la logistique, de la sécurité et des budgets, des fondations à la livraison — là où les plans rencontrent le réel.",
      "journey.3.role": "Gérant de magasin · startup de livraison",
      "journey.3.desc": "Gestion des opérations quotidiennes, des stocks et de la logistique — décider pendant que tout bouge.",
      "journey.4.role": "Indépendant & consolidation",
      "journey.4.desc": "Reconstruire la profondeur, descendre vers l'assembleur et la rétro-ingénierie, et construire en public.",

      "foundation.label": "05 — Bases & direction",
      "foundation.title": `Une confiance honnête —<br>et où elle <span class="accent">se dirige.</span>`,
      "tier1.cat": "Bases",
      "tier1.items": "C · C++98 · Linux · processus · descripteurs de fichiers · sockets · pthreads",
      "tier2.cat": "Connaissances pratiques",
      "tier3.cat": "En exploration",
      "tier3.items": "assembleur x86-64 · rétro-ingénierie · Linux embarqué · automatisation de sécurité",
      "foundation.beyondNote": "Au-delà du terminal — direction à long terme, pas des acquis actuels",
      "beyond.1.h": "Linux embarqué",
      "beyond.1.p": "Mise en route de cartes, compilation croisée, la frontière userspace/noyau.",
      "beyond.2.h": "Firmware",
      "beyond.2.p": "Lecture, extraction et analyse de firmware ; la chaîne de mise à jour et de confiance.",
      "beyond.3.h": "Protocoles matériels",
      "beyond.3.p": "UART, SPI, I²C et la surface d'attaque au niveau des bus.",
      "beyond.4.h": "Sécurité des appareils",
      "beyond.4.p": "Modélisation des menaces des objets connectés ; petit matériel orienté sécurité.",

      "contact.label": "06 — Contact",
      "contact.title": `Si le travail<br>vous parle,<br><span class="accent">écrivez-moi.</span>`,
      "contact.note": "Ouvert aux stages et aux collaborations autour des systèmes, de la sécurité et de l'embarqué. Joignable surtout via GitHub ou LinkedIn.",

      "footer.tagline": "Systèmes & sécurité · Salé, Maroc",
      "footer.location": "Salé, Maroc",
      "footer.blog": "Lire le journal",
      "blog.title": "Patterns in Code and Culture — blog",
      "blog.aria": "Blog — Patterns in Code and Culture",
      "doc.title": "Souhail Ouichou — Développeur orienté systèmes",
      "doc.desc": "Portfolio de Souhail Ouichou, développeur orienté systèmes basé au Maroc, explorant la programmation bas niveau, le C et l'assembleur, la rétro-ingénierie et les frontières de sécurité entre logiciel et matériel.",

      "csdoc.title": "minishell — étude de cas — Souhail Ouichou",
      "csdoc.desc": "Étude de cas : minishell, un interpréteur de commandes POSIX en C — problème, contraintes, architecture, implémentation, décisions, défis et résultat.",
      "cs.back": "Travaux choisis",
      "cs.role": "Solo · 2024",
      "cs.flags": "C99 · Valgrind-propre",
      "cs.lead": "Un interpréteur de commandes de style POSIX écrit en C — le projet où j'ai dû, pour la première fois, tenir tout un système en tête à la fois : l'analyse syntaxique, le contrôle des processus et l'état exact du terminal.",
      "cs.onpage": "Sur cette page",
      "cs.s.problem": "Problème",
      "cs.s.constraints": "Contraintes",
      "cs.s.arch": "Architecture",
      "cs.s.impl": "Implémentation",
      "cs.s.dec": "Décisions techniques",
      "cs.s.chal": "Défis",
      "cs.s.out": "Résultat & dépôt",
      "cs.problem.p": "Construire un shell fonctionnel qui se comporte comme Bash pour les cas courants : exécuter les commandes trouvées dans le <strong>PATH</strong>, les chaîner avec des pipes, rediriger l'entrée et la sortie, étendre les variables et rester réactif aux signaux — le tout sans fuite mémoire ni mauvaise gestion du terminal.",
      "cs.c1": "C99 avec un ensemble restreint de fonctions libc autorisées.",
      "cs.c2": "Valgrind-propre : aucune fuite, y compris sur les chemins d'erreur.",
      "cs.c3": "Une seule variable globale, réservée à la gestion des signaux.",
      "cs.c4": "Comportement vérifié par rapport à Bash pour le sous-ensemble requis.",
      "cs.arch.p": "L'entrée traverse un pipeline clair, afin que chaque étape puisse être testée isolément avant que l'exécuteur ne lance quoi que ce soit.",
      "cs.i1": "Un lexer écrit à la main qui suit l'état des guillemets simples et doubles tout en découpant sur les opérateurs.",
      "cs.i2": "Un parseur par descente récursive qui construit un petit AST de commandes/pipelines.",
      "cs.i3": "Expansion de <strong>$VAR</strong> et <strong>$?</strong> avec les bonnes règles de guillemets, en passe séparée.",
      "cs.i4": "Un exécuteur qui met en place les pipes avec <strong>dup2</strong>, fork par commande, puis restaure le terminal.",
      "cs.i5": "Les commandes intégrées (<strong>cd, export, unset, echo, pwd, env, exit</strong>) s'exécutent dans le parent quand elles doivent affecter son état.",
      "cs.d1b": "Séparer l'expansion de l'analyse",
      "cs.d1s": "Garder l'expansion sensible aux guillemets en passe à part a rendu les cas limites (expansions vides, guillemets dans les mots) traitables au lieu de les emmêler dans le parseur.",
      "cs.d2b": "Intégrées dans le parent quand elles ont un état",
      "cs.d2s": "cd/export/unset modifient l'environnement du shell lui-même : elles tournent dans le parent ; le reste dans des enfants forkés.",
      "cs.d3b": "Une globale de signal, réinitialisée à chaque invite",
      "cs.d3s": "La seule globale autorisée porte l'état des signaux ; le gestionnaire reste minuscule et le terminal est restauré à chaque nouvelle invite.",
      "cs.chal.p": "Les parties les plus dures furent les <strong>heredocs</strong> (lire jusqu'à un délimiteur tout en faisant l'expansion, et nettoyer en cas d'interruption) et le <strong>comportement des signaux</strong> — reproduire la gestion par Bash de Ctrl-C à l'invite par rapport à pendant l'exécution d'un enfant, sans laisser le terminal dans un état cassé.",
      "cs.out.p": "Un shell Valgrind-propre gérant pipelines, redirections, heredocs, expansion, commandes intégrées et signaux interactifs pour le sous-ensemble requis — et le projet qui a rendu le contrôle des processus concret pour moi.",
      "cs.repo": "Voir le dépôt",

      "rxdoc.title": "x86-64 & rétro-ingénierie — recherche — Souhail Ouichou",
      "rxdoc.desc": "Journal de recherche (en cours) : assembleur x86-64 et rétro-ingénierie — ce que j'étudie, comment, et ce que j'ai appris jusqu'ici. Étude et labos uniquement.",
      "rx.back": "Recherche & expérimentations",
      "rx.status": "● En cours · étude & labos",
      "rx.started": "Démarré en 2026",
      "rx.title": "x86-64 & rétro-ingénierie",
      "rx.lead": "Un parcours d'apprentissage, pas un projet terminé. Cette page est un journal vivant de ce que j'étudie et comment — volontairement sans résultats ni affirmations que je ne peux pas encore étayer.",
      "rx.notice": "<b>Statut : en cours.</b> Rien ici n'est présenté comme un résultat abouti. Tout le travail porte sur du code que je possède ou suis explicitement autorisé à tester.",
      "rx.s.what": "Ce que j'explore",
      "rx.s.why": "Pourquoi",
      "rx.s.approach": "Approche actuelle",
      "rx.s.learned": "Appris jusqu'ici",
      "rx.s.tools": "Outils",
      "rx.s.scope": "Cadre & éthique",
      "rx.what.p": "La frontière entre le C et l'assembleur x86-64, et comment relire un binaire compilé en un modèle mental : conventions d'appel, cadre de pile, disposition des données par le compilateur, et ce que l'analyse statique et dynamique peut récupérer.",
      "rx.why.p": "Tout ce qui est au-dessus de cette couche — shells, serveurs, conteneurs — finit par y aboutir. Comprendre la machine directement est la base du travail en sécurité et en embarqué que je vise.",
      "rx.a1": "Avancer dans <strong>Heavy Wizardry 101</strong> dans un bac à sable isolé.",
      "rx.a2": "Compiler de petits programmes C et lire l'assembleur produit en regard du source.",
      "rx.a3": "Avancer pas à pas dans un débogueur pour voir la pile et les registres changer.",
      "rx.learned.p": "Des notes, pas des conclusions : comment les arguments passent par les registres avant la pile sous l'ABI System V ; pourquoi le pointeur de cadre est optionnel ; et combien de structure un désassembleur peut reconstruire d'un binaire non dépouillé par rapport à un binaire dépouillé.",
      "rx.t1": "<strong>gdb</strong> — analyse dynamique, pas à pas, inspection mémoire.",
      "rx.t2": "<strong>objdump / readelf</strong> — désassemblage et disposition ELF.",
      "rx.t3": "<strong>Ghidra</strong> — analyse statique et décompilation pour les plus gros binaires.",
      "rx.scope.p": "Étude et labos uniquement, sur des binaires que je possède ou suis autorisé à analyser. Le but est de comprendre les systèmes en profondeur — la même compréhension dont ont besoin les défenseurs et les concepteurs d'appareils sécurisés."
    }
  };

  var DEFAULT = "en";
  var current = DEFAULT;

  /* ----------------------------------------------------------------- helpers */
  function pick() {
    var lang = null;
    try { lang = new URLSearchParams(location.search).get("lang"); } catch (e) { /* noop */ }
    if (lang !== "fr" && lang !== "en") {
      try { lang = localStorage.getItem("lang"); } catch (e) { /* private mode */ }
    }
    if (lang !== "fr" && lang !== "en") {
      var nav = (navigator.languages && navigator.languages.length ? navigator.languages[0] : navigator.language) || "";
      lang = nav.toLowerCase().indexOf("fr") === 0 ? "fr" : DEFAULT;
    }
    return lang;
  }

  function dict(lang) { return I18N[lang] || I18N[DEFAULT]; }

  /* -------------------------------------------------------------------- apply */
  function apply(lang) {
    current = lang;
    var d = dict(lang);
    var root = document.documentElement;

    root.lang = lang;
    root.dataset.lang = lang;

    var i, el;
    var text = document.querySelectorAll("[data-i18n]");
    for (i = 0; i < text.length; i++) {
      el = text[i];
      if (d[el.dataset.i18n] != null) el.textContent = d[el.dataset.i18n];
    }
    var html = document.querySelectorAll("[data-i18n-html]");
    for (i = 0; i < html.length; i++) {
      el = html[i];
      if (d[el.dataset.i18nHtml] != null) el.innerHTML = d[el.dataset.i18nHtml];
    }
    var aria = document.querySelectorAll("[data-i18n-aria]");
    for (i = 0; i < aria.length; i++) {
      el = aria[i];
      if (d[el.dataset.i18nAria] != null) el.setAttribute("aria-label", d[el.dataset.i18nAria]);
    }
    var alt = document.querySelectorAll("[data-i18n-alt]");
    for (i = 0; i < alt.length; i++) {
      el = alt[i];
      if (d[el.dataset.i18nAlt] != null) el.setAttribute("alt", d[el.dataset.i18nAlt]);
    }
    var title = document.querySelectorAll("[data-i18n-title]");
    for (i = 0; i < title.length; i++) {
      el = title[i];
      if (d[el.dataset.i18nTitle] != null) el.setAttribute("title", d[el.dataset.i18nTitle]);
    }

    /* Per-page document title/description: <html data-doc="…"> picks the key
       prefix (default "doc"); sub-pages set e.g. data-doc="csdoc". When a key is
       absent for the active language, the page's own <title>/<meta> is kept. */
    var dk = document.documentElement.getAttribute("data-doc") || "doc";
    if (d[dk + ".title"]) document.title = d[dk + ".title"];
    var meta = document.querySelector('meta[name="description"]');
    if (meta && d[dk + ".desc"]) meta.setAttribute("content", d[dk + ".desc"]);

    /* Language toggle: show the language the click will switch TO */
    var btn = document.getElementById("langToggle");
    if (btn) {
      var target = lang === "fr" ? "lang.toEn" : "lang.toFr";
      btn.textContent = lang === "fr" ? "EN" : "FR";
      btn.setAttribute("aria-label", d[target] || "");
      btn.setAttribute("title", d[target] || "");
    }

    document.dispatchEvent(new CustomEvent("i18n:applied", { detail: { lang: lang } }));
  }

  function setLang(lang) {
    if (lang !== "fr" && lang !== "en") return;
    try { localStorage.setItem("lang", lang); } catch (e) { /* private mode */ }
    apply(lang);
  }

  /* -------------------------------------------------------------------- boot */
  window.i18n = {
    t: function (key) { return dict(current)[key] != null ? dict(current)[key] : (I18N[DEFAULT][key] || ""); },
    lang: function () { return current; },
    set: setLang,
    apply: apply
  };

  apply(pick());

  var btn = document.getElementById("langToggle");
  if (btn) {
    btn.addEventListener("click", function () { setLang(current === "fr" ? "en" : "fr"); });
  }
})();
