import { GithubLogoIcon, EnvelopeSimpleIcon } from '@phosphor-icons/react'
import type { Project } from '../types/project'
import { contactDestinations } from './socialLinks'

export const projects: Project[] = [
  {
    slug: 'SITS',
    imageUrl: '/projects/SITS.jpg',
    title: 'Smart Inventory Tracking System (Final Year Research Project)',
    period: 'Sept 2026 - Present',
    tools: ["Python", "PyTorch", "OpenCLIP", "ONNX Runtime", "OpenCV", "C++ (Arduino)", "ESP32-CAM", "Flask", "SQLite", "Telegram Bot API", "Docker"],
    description: 'A final year research project where I\'m building a low-cost inventory tracking system. An ESP32-CAM at a scanning point photographs an item at the press of a button and sends it over Wi-Fi to a local processing unit, which identifies it with an open-set CLIP model, estimates its fill level with OpenCV and sends low-stock alerts via Telegram. New items are added with a text label alone, so the system works anywhere from a kitchen to an electronics lab. The research focuses on telling apart items that differ only by texture, such as sugar, salt and flour, and on how far CLIP can be compressed (ONNX, INT8, MobileCLIP) for low-compute hardware without losing that accuracy.',
    links: [
      {
        label: 'Request Demo',
        href: `mailto:${contactDestinations.emailAddress}?subject=Discussion about Smart Inventory Tracking System`,
        IconComponent: EnvelopeSimpleIcon,
      },
    ],
  },
  {
    slug: 'Find A Placement',
    imageUrl: '/projects/Find_A_Placement.png',
    title: 'Find A Placement (for BCS Manchester), University of Salford HackCamp',
    period: 'Dec 2025 - Jan 2026',
    tools:["JavaScript", "PHP", "SQLite", "MVC", "SCRUM"],
    description: 'Placement platform built for BCS Manchester to boost undergraduate placement uptake by matching students with employers offering year-long industrial placements. Serves students, employers, career staff, and admins. Responsive PHP app with SQLite backend, Bootstrap UI, and JavaScript, with matching logic aligned to SFIA v8.',
    links: [
      {
        label: 'Request Demo',
        href: `mailto:${contactDestinations.emailAddress}?subject=Would like to see a demo of your work at University of Salford Hackcamp as a Scrum Master`,
        IconComponent: EnvelopeSimpleIcon,
      },
    ],
  },
  {
    slug: 'Analytics Engine',
    imageUrl: '/projects/Analytics_Engine.png',
    title: 'Analytics Engine',
    period: 'Dec 2025 - Present',
    tools: ["Java", "Spring Boot", "AWS EC2", "JUnit 5", "MockMvc",  "JPA", "H2", "Gradle", "Docker", "React", "TypeScript"],
    description: 'A data-profiling REST API built with Spring Boot, designed as a building block that could sit inside a larger data pipeline. Upload a CSV, JSON, NDJSON or Parquet file and it infers column types, counts nulls and unique values, and calculates min, max, mean, median, standard deviation and percentiles from p25 to p99. Each analysis is stored so it can be retrieved, downloaded as JSON or deleted through the API, and repeat uploads are detected with SHA-256 content hashing and served straight from cache. The API is documented with Swagger/OpenAPI, monitored with Spring Actuator, covered by unit and integration tests, and deployed on AWS EC2 with a React and TypeScript web UI on top. This allows users to use the API directly on the website and through the terminal.',
    links: [
      { label: 'View Code On Github', href: 'https://github.com/abdursujon/analytics-engine.git', IconComponent: GithubLogoIcon },
      { label: 'Launch', href: 'https://abdursujon.github.io/analytics-engine-ui/' },
    ],
  },
  {
    slug: 'Mango Tree',
    title: 'Mango-Tree (CLI Task Manager)',
    period: 'Oct 2026 - Present',
    tools: ["Python", "Typer", "Rich", "SQLite", "pipx", "Hatchling"],
    description: 'A command-line task manager for developers who work in the terminal, installed with a single pipx command and usable without any GUI. Tasks can be added with an optional owner, listed and filtered by owner or state (todo, in prog, done), started, finished, updated and deleted, with a count of all tasks and the database path available as commands. The interface is built with Typer and styled with Rich, and tasks are stored in a local SQLite database in the home folder, which can be moved to any directory with the MANGO_TREE_DB_DIR environment variable. The code separates the command-line layer, a service layer with custom exceptions for invalid input, and the database layer, and versions are published as GitHub releases.',
    links: [
      { label: 'View Code On Github', href: 'https://github.com/abdursujon/mango-tree.git', IconComponent: GithubLogoIcon },
      { label: 'Get The Tool', href: 'https://github.com/abdursujon/mango-tree#install' },
    ],
  },
  {
    slug: 'PetWatch',
    imageUrl: '/projects/PetWatch.png',
    title: 'PetWatch: Community Lost-Pet Tracker',
    period: 'Nov 2025 - Sept 2026',
    tools: ["PHP", "MariaDB", "JavaScript (ES6 Modules)", "Bootstrap 5", "Leaflet", "OpenStreetMap", "Nominatim API", "MVC"],
    description: 'A community web application that helps owners find lost pets through crowd-sourced sighting reports on an interactive map. Owners create, update and delete lost-pet records, and signed-in users report a sighting by clicking the map or using device geolocation, with the street address resolved through Nominatim reverse geocoding and cached on disk to stay within its rate limits. Sightings are plotted with Leaflet marker clustering, and a debounced live search with paginated infinite scroll, species filters and sorting keeps the map and list in sync. Built with plain PHP in an MVC structure, PDO prepared statements, session authentication with login rate limiting, role-based navigation and per-session tokens on every AJAX endpoint.',
    links: [
      { label: 'View Code On Github', href: 'https://github.com/abdursujon/petwatch.git', IconComponent: GithubLogoIcon },
      { label: 'Launch', href: 'https://sickly-impostors.poseidon.salford.ac.uk/clientserver/viewSightings.php' },
    ],
  },
  {
    slug: 'Binary Warrior',
    imageUrl: '/projects/Binary_Warrior.png',
    title: 'Binary Warrior (Android Game)',
    period: 'Dec 2026 - Present',
    tools: ["Kotlin", "Android Views (XML)", "Navigation Component", "View Binding", "ViewModel", "LiveData", "RecyclerView", "SurfaceView", "Accelerometer", "MVVM"],
    description: 'An educational Android game written in Kotlin that teaches secondary school students the physics topic of electricity. A school has lost power and monsters have broken its electrical components, so each enemy is an AQA GCSE circuit symbol drawn in 0s and 1s, and the player fires 1s to repair the broken bits. Taking a hit pauses the game and asks an electricity quiz question with four options, and only a wrong answer costs a heart. The player moves by touch or by tilting the phone with the accelerometer, and can draw a custom enemy or character that is converted into a 0s-and-1s shape and added to the game. The app uses MVVM with a single activity, a navigation graph across multiple fragments, view binding, RecyclerView lists built on ListAdapter with DiffUtil, a game loop on a SurfaceView thread and saved player progress across 4 levels.',
    links: [
      {
        label: 'Request Demo',
        href: `mailto:${contactDestinations.emailAddress}?subject=Would like to see a demo of Binary Warrior`,
        IconComponent: EnvelopeSimpleIcon,
      },
    ],
  },
  {
    slug: 'Zorp The Solar Alien',
    imageUrl: '/projects/Zorp_The_Solar_Alien.png',
    title: 'Zorp The Solar Alien',
    period: 'Mar 2026 - Present',
    tools: ["Java", "JavaFX", "Maven", "GitHub Actions", "MVC", "Factory Pattern", "Singleton Pattern"],
    description: 'A 2D educational game built in Java and JavaFX to teach primary school children about the Solar System. Players control Zorp, a stranded alien fighting to gather information about solar system and visit Sun to Neptune across 9 levels of 10 waves each, battling enemies and a unique boss on every planet while collecting fact cards to unlock the next world. The code is structured with MVC, Factory and Singleton patterns, runs on a fixed 60 updates-per-second game loop, and saves progress automatically. A GitHub Actions pipeline packages it with a bundled Java runtime for Windows, macOS and Linux on every tagged release.',
    links: [
      { label: 'Github', href: 'https://github.com/abdursujon/zorp-the-solar-alien.git', IconComponent: GithubLogoIcon },
      { label: 'Get The Game', href: 'https://github.com/abdursujon/zorp-the-solar-alien/releases/latest' },
    ],
  },
  {
    slug: 'Sujons.com',
    imageUrl: '/projects/project7.png',
    title: 'Template for This Website',
    period: 'Sept 2026 - Present',
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "Netlify", "GitHub GraphQL API", "Phosphor Icons", "oxlint"],
    description: 'The template behind this portfolio, built from scratch with React 19, TypeScript and Tailwind CSS. Every section reads from a typed data file, so adding a project, job or artwork means editing one array rather than the markup. A Netlify Function queries the GitHub GraphQL API to render a live two-year contribution calendar, and the site supports light and dark mode with a system-preference fallback. It also includes drawing and digital-art galleries, terms and privacy dialogs, a reusable UI component kit and a mobile-first responsive layout, deployed on Netlify with continuous deployment.',
    links: [
      { label: 'GET TEMPLATE', href: 'https://github.com/abdursujon/sujons.com.git', IconComponent: GithubLogoIcon },
      { label: 'Launch', href: 'https://sujons.com' },
    ],
  },
]
