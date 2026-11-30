// Curated, source-backed build notes for individual project pages, keyed by project slug.
//
// One flat imported BOM (line items + a set of file paths) is thin for the one query class this
// catalogue already ranks for: people deciding what to buy to build a known arm. The pages that
// outrank our SO-101 project page are hands-on build guides, so this states, in the words of the
// upstream repository's own README, what the arm is, which arm you are building, the motor gearing
// per arm, the repository's own list cost, the print recipe and where the assembly guide lives.
// Every number here is quoted from the cited upstream README (retrieved 2026-11-01); none of it is
// inferred, and the per-part observed catalogue prices stay separate.
//
// This is a SHARED module on purpose: the same structured data is rendered both by the React app
// (so human visitors actually read it) and by the worker's crawler prerender (worker/services/seo.ts).
// Keeping one source guarantees the crawler body and the rendered app never disagree — a build note
// that only the crawler could see would be both a ranking risk and useless to a builder.

export type EditorialInline = { text: string; href?: string };

export type EditorialBlock =
  | { type: "p"; segments: EditorialInline[] }
  | { type: "ul"; items: EditorialInline[][] };

export interface EditorialSection {
  heading: string;
  blocks: EditorialBlock[];
}

export const PROJECT_EDITORIAL: Record<string, EditorialSection[]> = {
  "therobotstudio-so-arm100": [
    {
      heading: "SO-101 at a glance",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The SO-101 is The RobotStudio's second-generation 6-DOF desktop arm, built with Hugging Face for the open-source LeRobot stack. Against the deprecated SO-100 it improved its wiring, updated the leader-arm motors and assembles without removing servo gears. It is a leader/follower pair: the follower carries the gripper and executes motion, while the leader is the hand-guided arm you move by hand to teleoperate the follower or collect training data.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            { text: "TheRobotStudio/SO-ARM100", href: "https://github.com/TheRobotStudio/SO-ARM100" },
            { text: " README (Apache-2.0)." },
          ],
        },
      ],
    },
    {
      heading: "Which arm are you building?",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "Leader + follower teleoperation set — 12 servos in total." }],
            [{ text: "Single follower arm — 6 servos." }],
          ],
        },
      ],
    },
    {
      heading: "Motors by arm and gear",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "Both arms use Feetech STS3215 bus servos, but the gearing differs: the leader only has to sense hand motion, not drive a load." },
          ],
        },
        {
          type: "ul",
          items: [
            [{ text: "Follower arm — 6 × STS3215 7.4 V, 1/345 gear (C001)." }],
            [{ text: "Leader arm — 1 × 1/345 (C001), 2 × 1/191 (C044), 3 × 1/147 (C046); 6 total." }],
            [{ text: "Leader + follower set — 7 × C001, 2 × C044, 3 × C046; 12 total." }],
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Torque: the 7.4 V servo is rated 16.5 kg·cm stall at 6 V; a 12 V STS3215 reaches 30 kg·cm. The 7.4 V part is sufficient for both arms and the leader is always 7.4 V. Fitting 12 V servos to the follower also requires a 12 V 5 A+ power supply." },
          ],
        },
      ],
    },
    {
      heading: "Typical cost (upstream list prices)",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "From the repository's own sourcing tables: one follower arm ≈ US$121.94; the full leader + follower set ≈ US$229.88, so the leader arm adds ≈ US$108. The two-arm set is ≈ €226.3 (EU) or ¥1343.16 (CN). These are the upstream README's figures, not supplier quotes; observed per-part catalogue prices appear separately above." },
          ],
        },
      ],
    },
    {
      heading: "3D printing the frame",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "Material PLA+, 0.4 mm nozzle at 0.2 mm layer height (or 0.6 mm nozzle at 0.4 mm)." }],
            [{ text: "15% infill; supports everywhere except slopes over 45° and screw holes on horizontal axes." }],
            [{ text: "Each arm prints as one pre-oriented STL: the Ender profile (220×220 mm bed) or the Prusa/UP profile (205×250 mm)." }],
            [{ text: "Print a gauge (servo or Lego size) first to check dimensional accuracy before committing the full arm." }],
          ],
        },
      ],
    },
    {
      heading: "Assembly",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "The SO-101 is built without removing servo gears, which is the main reason to choose it over the SO-100. The step-by-step build and LeRobot setup live in the " },
            { text: "LeRobot SO-101 guide", href: "https://huggingface.co/docs/lerobot/so101" },
            { text: ". Pre-built arms and part kits are offered by Seeed Studio, WowRobo, RobotEd, Robonine, PartaBot, ForgeMotion Labs and others linked from the repository." },
          ],
        },
      ],
    },
    {
      heading: "Where to buy the parts (by region)",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The repository publishes per-part purchase links for four regions, and the same servo is listed at a different price in each. One STS3215 is about US$13.89, €12.2, ¥97.72 or ¥2,980 depending on where you buy.",
            },
          ],
        },
        {
          type: "ul",
          items: [
            [{ text: "US — one follower arm ≈ US$121.94; the leader + follower set ≈ US$229.88." }],
            [{ text: "EU — the leader + follower set ≈ €226.3." }],
            [{ text: "China — the leader + follower set ≈ ¥1,343.16." }],
            [{ text: "Japan — the leader + follower set ≈ ¥44,530." }],
          ],
        },
        {
          type: "p",
          segments: [
            { text: "The full per-part links by region are in the " },
            { text: "upstream sourcing tables", href: "https://github.com/TheRobotStudio/SO-ARM100#sourcing-parts" },
            { text: " (Apache-2.0, retrieved 2026-11-14). These are the repository's own list prices, not observed supplier quotes — the per-part catalogue prices further up this page are the observed ones." },
          ],
        },
      ],
    },
    {
      heading: "Pre-built kits and printed frames",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "If you would rather not source the parts and print the frame yourself, the project links third-party kits that cover different levels of assembly:",
            },
          ],
        },
        {
          type: "ul",
          items: [
            [{ text: "Seeed Studio — low-cost kit that includes the 3D-printed parts." }],
            [{ text: "WowRobo — a parts kit and a fully assembled version." }],
            [{ text: "RobotEd (Switzerland) — printed frame kit, electronics kit, or a complete arm." }],
            [{ text: "Robonine — a parts kit bundled with a wrist camera and an ArUco cube." }],
            [{ text: "PartaBot (US) — assembled arms; also sells LeKiwi and Koch robots." }],
            [{ text: "ForgeMotion Labs (US) — printed frame kit, electronics kit, or a complete arm." }],
            [{ text: "RoboSEasy (South Korea), NeoBot (China), Autodiscovery (EU) — regional sellers." }],
            [{ text: "Phospho — an SO-100 follower-arm kit without a leader, aimed at VR-headset teleoperation." }],
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Vendor links are listed in the " },
            { text: "repository's kits section", href: "https://github.com/TheRobotStudio/SO-ARM100#kits" },
            { text: "." },
          ],
        },
      ],
    },
    {
      heading: "Extending the arm",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "XLeRobot — a dual-arm mobile robot built from 2× SO-101 arms plus a LeKiwi base, a 300 Wh battery, two wrist cameras and a head camera; the project quotes US$660 in total." }],
            [{ text: "AnySkin tactile sensing — adds touch to the gripper (sold by WOWROBO)." }],
            [{ text: "Camera mounts — an overhead mount (webcam or 32×32 UVC module) and wrist mounts for 32×32 UVC modules, RealSense D405 and D435/D435i, or a webcam." }],
            [{ text: "Compliant gripper — a TPU 95A finger on a PLA base for a softer, higher-friction grasp (two extra M3 screws, optional gripper tape)." }],
            [{ text: "Base mounts — a raised leader base, a 4040 aluminium-profile mount, and a print-alignment jig." }],
          ],
        },
        {
          type: "p",
          segments: [
            { text: "The optional-hardware STL files and build notes are in the repository's " },
            { text: "add-ons section", href: "https://github.com/TheRobotStudio/SO-ARM100#optional-hardware" },
            { text: " (Apache-2.0)." },
          ],
        },
      ],
    },
    {
      heading: "Checking the servos",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The servos are configured through the LeRobot library, so no separate tool is required to build the arm. For bench debugging, Feetech's own software runs on Windows and the open-source FT_SCServo_Debug_Qt on Ubuntu.",
            },
          ],
        },
      ],
    },
  ],
  "mobile-aloha": [
    {
      heading: "What Mobile ALOHA is",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "Mobile ALOHA is Stanford's low-cost whole-body teleoperation system for bimanual mobile manipulation (Fu, Zhao and Finn, CoRL 2024). It extends the ALOHA system with a wheeled mobile base and a whole-body teleoperation interface, and is used to collect demonstrations for imitation learning — the paper reports that co-training with existing static ALOHA data raises success rates on mobile tasks by up to 90%.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            { text: "mobile-aloha.github.io", href: "https://mobile-aloha.github.io/" },
            { text: " and the " },
            { text: "MarkFzp/mobile-aloha", href: "https://github.com/MarkFzp/mobile-aloha" },
            { text: " repository." },
          ],
        },
      ],
    },
    {
      heading: "Hardware the project uses (from its README)",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The public repository documents how to wire and run the hardware, but does not publish a priced parts list. What it states:",
            },
          ],
        },
        {
          type: "ul",
          items: [
            [{ text: "Two leader (master) arms and two follower (puppet) arms — four Interbotix arms in total, each with 9 Dynamixel motors (36 motors across the four)." }],
            [{ text: "The follower wrist and gripper motor is a Dynamixel XM430-W350; the README sets its current limit to 300 to protect the gripper." }],
            [{ text: "Mobile base: an AgileX Tracer, driven over CAN with the pyagxrobots SDK." }],
            [{ text: "Three cameras: left wrist, right wrist and an overhead (high) view." }],
            [{ text: "Software: ROS 1 Noetic on Ubuntu 18.04 or 20.04 (ROS 2 support is still in progress)." }],
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            { text: "MarkFzp/mobile-aloha README", href: "https://github.com/MarkFzp/mobile-aloha" },
            { text: " (retrieved 2026-11-15)." },
          ],
        },
      ],
    },
    {
      heading: "Why there is no bill of materials here yet",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "Mobile ALOHA's hardware is assembled from commercial arms and a commercial mobile base rather than a printed kit with a published parts list, and the repository ships the control software and gripper CAD but not a priced BOM. So this entry lists no resolved BOM lines: what the project documents is how to wire and operate the hardware, not what each part costs. Any per-part price should be checked against the component pages and the suppliers themselves.",
            },
          ],
        },
      ],
    },
  ],
  "nasa-jpl-open-source-rover": [
    {
      heading: "The JPL Open Source Rover at a glance",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The Open Source Rover (OSR) is NASA JPL's build-it-yourself, scaled-down version of the six-wheel rover design JPL uses on Mars. It has been public since 2017 and is built entirely from consumer off-the-shelf (COTS) parts — the base build needs no metal machining. JPL frames it as a teaching and learning platform for mechanical engineering, electronics, software and robotics that doubles as a research platform for rugged terrain; no prior skills are assumed. It is Apache-2.0 licensed and Open Source Hardware certified (US002551).",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            { text: "nasa-jpl/open-source-rover", href: "https://github.com/nasa-jpl/open-source-rover" },
            { text: " README (Apache-2.0, retrieved 2026-11-26)." },
          ],
        },
      ],
    },
    {
      heading: "The specs the project publishes",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "Top speed — about 1.6 m/s (a slow run; it varies with the motor you choose)." }],
            [{ text: "Motors — 10." }],
            [{ text: "Structural material — aluminium." }],
            [
              {
                text: "Total cost — the project's own figure is about US$1,600, which it notes is roughly the cost of a TurtleBot 3 Waffle.",
              },
            ],
          ],
        },
        {
          type: "p",
          segments: [
            {
              text: "Those are the repository's figures, not supplier quotes; the observed per-part catalogue prices appear separately above.",
            },
          ],
        },
      ],
    },
    {
      heading: "How it drives",
      blocks: [
        {
          type: "ul",
          items: [
            [
              {
                text: "Rocker-Bogie suspension — keeps all six wheels in contact with the ground while climbing obstacles.",
              },
            ],
            [
              {
                text: "Differential pivot — mechanically offloads weight from one side of the rover to the other while climbing.",
              },
            ],
            [
              {
                text: "Six-wheel Ackermann steering — sets where the wheels point and how fast each one turns.",
              },
            ],
          ],
        },
      ],
    },
    {
      heading: "Parts and cost",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "The mechanical assembly is built mostly from " },
            { text: "GoBilda", href: "https://www.gobilda.com" },
            { text: " parts; the full parts list lives in the repository's " },
            {
              text: "parts_list",
              href: "https://github.com/nasa-jpl/open-source-rover/tree/master/parts_list",
            },
            {
              text: ". Educational builders can apply through the repository for a 15% GoBilda discount. You can fit higher-RPM motors for more speed at the cost of stall torque — the README points at the GoBilda 5203 series — and the design accommodates different wheel sizes.",
            },
          ],
        },
      ],
    },
    {
      heading: "Build roadmap and effort",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "Stage 1 — order the parts (the README starts here because lead times are long)." }],
            [{ text: "Stage 2 — build the wiring, which has to exist before the mechanical assemblies." }],
            [{ text: "Stage 3 — make (solder) the electronics and the printed circuit board." }],
            [
              {
                text: "Stage 4 — build the mechanical assemblies: body, two rocker-bogies, and the drive and corner motor assemblies.",
              },
            ],
            [{ text: "Stage 5 — set up the operating system and the rover code on the Raspberry Pi." }],
          ],
        },
        {
          type: "p",
          segments: [
            {
              text: "JPL's own estimate is no less than 100 person-hours to build, and the repository says the base version needs no metal machining — only basic fabrication skills for the optional expansions.",
            },
          ],
        },
      ],
    },
    {
      heading: "Tools you will need",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "Mandatory: metric hex keys, pliers, wire snips and strippers, a soldering iron, solder and a digital multimeter. Optional: a 3D printer, a laser cutter (the body plates can also be ordered cut), a benchtop power supply for testing without the battery, and the usual Raspberry Pi peripherals.",
            },
          ],
        },
      ],
    },
    {
      heading: "The brain, the code and the battery",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "A Raspberry Pi is the rover's brain, chosen so it is easy to add, change and upgrade — any method of talking to a Pi (Bluetooth, WiFi, USB) can be wired into the control system, and the rover runs ROS. The software lives in the separate ",
            },
            { text: "osr-rover-code", href: "https://github.com/nasa-jpl/osr-rover-code" },
            {
              text: " repository, with step-by-step setup. On a 7.2 Ah battery the project reports at least three hours of driving on rough terrain; the rover shuts down when the pack falls below about 13–14 V, and you can extend range with a bigger or swappable battery.",
            },
          ],
        },
      ],
    },
    {
      heading: "Community, CAD and alternatives",
      blocks: [
        {
          type: "ul",
          items: [
            [
              {
                text: "A community Slack group for builders and modifications — run by the public, with JPL and Caltech noting no official affiliation.",
              },
            ],
            [{ text: "A live 3D model of the latest rover, viewable in a browser on OnShape." }],
            [
              {
                text: "Cheaper Mars-rover replicas the project links to: Sawppy Rover, ESA ExoMy, and a 3D-printed Curiosity/Perseverance-inspired rover.",
              },
            ],
          ],
        },
      ],
    },
  ],
  "xlerobot": [
    {
      heading: "XLeRobot at a glance",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "XLeRobot is a low-cost dual-arm mobile household robot from Gaotian (Vector) Wang's RobotPi Lab at Rice University, built as a personal project to give anyone a cheap platform for embodied AI. It stands on four other open projects: the two arms are SO-100/SO-101 arms from The RobotStudio, the wheeled base follows LeKiwi, and the low-cost electronics follow Bambot; the whole thing runs on Hugging Face's LeRobot stack. The current design is XLeRobot 0.2.0, described by the author as the first version fully capable of autonomous household tasks.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            { text: "Vector-Wangel/XLeRobot README", href: "https://github.com/Vector-Wangel/XLeRobot" },
            { text: " (Apache-2.0, retrieved 2026-11-26)." },
          ],
        },
      ],
    },
    {
      heading: "What the project says it costs",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "These are the repository's own figures for buying the parts yourself. They exclude 3D printing, tools, shipping and taxes, and they are the project's numbers, not supplier quotes; the observed per-part catalogue prices appear separately on this page.",
            },
          ],
        },
        {
          type: "ul",
          items: [
            [{ text: "Basic build — use your own laptop and a single RGB head camera: about US$660 / €680 / ¥3,999 / ₹87,000." }],
            [{ text: "Add a stereo dual-eye RGB head camera: +US$30." }],
            [{ text: "Add a Raspberry Pi: +US$79." }],
            [{ text: "Add an Intel RealSense RGBD head camera: +US$220." }],
          ],
        },
      ],
    },
    {
      heading: "Kits and documentation",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "A developer assembly kit (excluding the battery and the IKEA cart base) is offered in collaboration with WowRobo: around US$579 worldwide or ¥3,699 in China. The author states the project is non-profit and that he earns nothing from kit sales.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Build order, printing files and software are in the " },
            { text: "XLeRobot documentation", href: "https://xlerobot.readthedocs.io/en/latest/index.html" },
            {
              text: ": buy the parts from the materials list, print the frame, assemble (the author quotes under four hours in total), then run the LeRobot software. A dual-wheel base was released in December 2025 as a more stable and cheaper alternative to the default base.",
            },
          ],
        },
      ],
    },
    {
      heading: "Simulation and teleoperation",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The project ships URDFs and control scripts for simulation and teleoperation — keyboard, Xbox controller, Switch Joy-Con or Quest 3 VR — alongside a MuJoCo plus 3D Gaussian Splatting demo that runs in the browser.",
            },
          ],
        },
      ],
    },
  ],
  "openbot": [
    {
      heading: "OpenBot at a glance",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "OpenBot makes a smartphone the brain of a small, low-cost wheeled robot. The project supplies a 3D-printable robot body, microcontroller firmware and an app, so the phone does the sensing, compute and control while the printed body supplies the motors and drivetrain. It started at Intel's Intelligent Systems Lab and is now maintained by the OpenBot organisation under the MIT licence; it was published at ICRA 2021 by Matthias Müller and Vladlen Koltun.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            { text: "ob-f/OpenBot", href: "https://github.com/ob-f/OpenBot" },
            { text: " README (MIT, retrieved 2026-11-28)." },
          ],
        },
      ],
    },
    {
      heading: "What the project says it costs",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The repository states the robot body costs about US$50 in parts and is assembled from low-cost, readily available hobby hardware around a microcontroller such as an Arduino Nano. That is the project's own figure for the body only: the phone, tools and printing your own parts are separate, and the observed per-part catalogue prices on this page are supplier offers, not the project's estimate.",
            },
          ],
        },
      ],
    },
    {
      heading: "The body options",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "DIY: the original 3D-printed wheeled body, built on low-cost hobby hardware." }],
            [{ text: "Lite: a smaller, simplified variant developed for education." }],
            [
              {
                text: "Compact: a compact 3D-printed body for an ESP32 with an L298N motor driver; every part prints on a 180 mm printer and the lid is LEGO-compatible.",
              },
            ],
            [{ text: "RC-Truck: a 3D-printed body that drops onto an off-the-shelf 1:16 RC truck." }],
            [{ text: "Multi-Terrain Vehicle: blueprints for a general-purpose outdoor platform using the same framework." }],
            [{ text: "Ready-to-run: the RTR-TT and RTR-520 bodies are sold assembled for builders who would rather not print." }],
          ],
        },
        {
          type: "p",
          segments: [
            {
              text: "Any wheeled body built around a compatible microcontroller can run the OpenBot stack, so the printed designs are starting points rather than the only option.",
            },
          ],
        },
      ],
    },
    {
      heading: "The software stack",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The robot app runs on the phone (or computer) that sits on the robot. It talks to the body over a serial or Bluetooth link, streams video to a controller, and runs the driving policies.",
            },
          ],
        },
        {
          type: "ul",
          items: [
            [{ text: "Android: install the APK from the latest release, or build it in Android Studio." }],
            [{ text: "iOS: a beta built with Xcode; it is not on the App Store yet." }],
            [{ text: "Linux: a Python version for a Linux computer with a camera." }],
            [{ text: "Firmware: flash the Arduino sketch to the body's microcontroller." }],
            [{ text: "Playground: program the robot directly from the app." }],
            [
              {
                text: "Driving policy: train your own; the project warns this needs a high-end machine with a dedicated GPU and a good deal of patience.",
              },
            ],
          ],
        },
      ],
    },
    {
      heading: "What it can do",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The app supports advanced robotics workloads such as person following and real-time autonomous navigation, and the body can be driven manually from a game controller. The project also keeps a Slack channel and a list of community builds.",
            },
          ],
        },
      ],
    },
    {
      heading: "Source and citation",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "Repository: " },
            { text: "ob-f/OpenBot", href: "https://github.com/ob-f/OpenBot" },
            {
              text: " (MIT). Paper: Müller & Koltun, OpenBot: Turning Smartphones into Robots, ICRA 2021. Project site: ",
            },
            { text: "openbot.org", href: "https://www.openbot.org/" },
            { text: "." },
          ],
        },
      ],
    },
  ],
  "openmower": [
    {
      heading: "OpenMower at a glance",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "OpenMower is a community project that turns cheap off-the-shelf robotic mowers into RTK-GPS-guided, map-aware, app-controlled mowing robots. It began by disassembling the YardForce Classic 500 and replacing its factory brain with custom open-source hardware and software, to replace the random-walk navigation most mowers use with GPS-guided mapping. New builders are pointed at openmower.de rather than this repository, which is the project's central entry point.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            {
              text: "ClemensElflein/OpenMower",
              href: "https://github.com/ClemensElflein/OpenMower",
            },
            {
              text: " README (retrieved 2026-11-28). The repository documentation is licensed CC BY-NC-SA 4.0; the project as a whole is recorded as NOASSERTION because licences differ per repository.",
            },
          ],
        },
      ],
    },
    {
      heading: "What the project sets out to do",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "Autonomous lawn mowing." }],
            [{ text: "Good safety — an emergency stop if the mower is lifted or crashes." }],
            [{ text: "No perimeter wire — flexible support for multiple mowing areas." }],
            [{ text: "Low cost — the project aims to come in cheaper than a mid-range off-the-shelf product." }],
            [{ text: "Open — share the knowledge so others can build their own." }],
            [{ text: "Presentable — it should not be embarrassing to have one mowing your lawn." }],
            [
              {
                text: "Obstacle detection and avoidance, plus rain detection that pauses mowing until conditions improve.",
              },
            ],
          ],
        },
      ],
    },
    {
      heading: "How it works",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The build takes a compatible mower, removes its factory electronics and fits OpenMower's own mainboard, which runs the open_mower_ros ROS stack. RTK GPS gives the mower outdoor positioning, mowing areas are recorded and stored on maps, and a phone app is used to control the machine and manage those areas. No boundary wire is needed: instead of driving until it hits a border, the mower knows where it is and where the lawn edges are.",
            },
          ],
        },
      ],
    },
    {
      heading: "What it costs",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The project's build guide lists a hardware shopping list of about €700. That figure excludes the donor mower and the RTK base station, which are bought separately, so the real total depends on which compatible mower and base station you choose. These are the project's own numbers, not supplier quotes.",
            },
          ],
        },
      ],
    },
    {
      heading: "Skills and effort",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The project says the build needs intermediate electronics, Linux and mechanical skills, and that converting a YardForce-class mower typically takes a weekend. It carries an explicit safety warning: if you are not certain what you are doing, do not attempt it — ask in the project Discord first.",
            },
          ],
        },
      ],
    },
    {
      heading: "Which mowers are compatible",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "Many robotic mowers share the same SUMEC-manufactured hardware, sold under brands such as YardForce and Herkules, so upgrading one of them opens up a large pool of donor machines. The project asks builders to check compatibility on the ",
            },
            {
              text: "OpenMower website",
              href: "https://openmower.de/latest/docs/getting-started/",
            },
            { text: " before buying anything." },
          ],
        },
      ],
    },
    {
      heading: "The repositories",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "OpenMower is split across purpose-specific repositories, pulled in as submodules — clone everything at once with ",
            },
            {
              text: "git clone --recursive",
              href: "https://github.com/ClemensElflein/OpenMower",
            },
            { text: "." },
          ],
        },
        {
          type: "ul",
          items: [
            [
              {
                text: "Software — open_mower_ros (ROS navigation, planning and state machine), openmower-app (mobile and web app), OpenMowerOS (operating-system image).",
              },
            ],
            [
              {
                text: "Firmware — fw-openmower-v2 (mainboard motor control, sensors and hardware abstraction) and xesc_firmware (xESC motor-controller firmware).",
              },
            ],
            [
              {
                text: "Hardware — mainboard designs for a universal build, a YardForce-specific build and a Sabo / John Deere build.",
              },
            ],
          ],
        },
      ],
    },
    {
      heading: "Where to start and the community",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "The full documentation and step-by-step build guide live at " },
            { text: "openmower.de", href: "https://openmower.de" },
            {
              text: ". The project asks new builders to read the system-architecture overview and the step-by-step guide before buying anything, and hosts an active ",
            },
            {
              text: "Discord server",
              href: "https://discord.gg/jE7QNaSxW7",
            },
            { text: " with 2000+ members." },
          ],
        },
      ],
    },
  ],
  "opencat-quadruped-robot": [
    {
      heading: "OpenCat at a glance",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "OpenCat is Petoi's open-source framework for building and programming quadruped robots: an Arduino- and Raspberry Pi-based stack that handles gait coordination, servo control and IMU integration so a builder can focus on what sits on top of it. It is the framework behind two mini robot kits, the Bittle robot dog and the Nybble robot cat.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            { text: "PetoiCamp/OpenCat", href: "https://github.com/PetoiCamp/OpenCat-Quadruped-Robot" },
            { text: " README (MIT)." },
          ],
        },
      ],
    },
    {
      heading: "Where it came from",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "Inspired by Boston Dynamics' Spot, Dr. Rongzhong Li started OpenCat in his dorm at Wake Forest University in 2016, aiming to make agile quadruped robots affordable and hackable for researchers, educators and makers rather than only well-funded labs.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            {
              text: "The repository reports 30,000+ robots shipped across all channels, in 60+ countries, US$1M+ raised across two earlier Kickstarter and Indiegogo campaigns, and 14 academic papers citing the platform.",
            },
          ],
        },
      ],
    },
    {
      heading: "The hardware it runs on",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "This repository targets the NyBoard, a customised Arduino board based on the ATmega328P that coordinates up to 12 high-performance servos for walking, running, jumping and backflipping.",
            },
          ],
        },
        {
          type: "ul",
          items: [
            [{ text: "Bittle — a 9-DOF robot dog (1 servo on the head, 8 on the legs)." }],
            [{ text: "Nybble — an 11-DOF robot cat (2 on the head, 1 on the tail, 8 on the legs)." }],
          ],
        },
        {
          type: "p",
          segments: [
            {
              text: "It extends with Petoi's sensor pack, an intelligent camera module, or a Raspberry Pi / Nvidia Jetson Nano co-processor over wired or wireless links. The current generation (Bittle X, Nybble Q) runs on ESP32/BiBoard in the separate ",
            },
            { text: "OpenCatESP32", href: "https://github.com/PetoiCamp/OpenCatEsp32-Quadruped-Robot" },
            { text: " repository; this page covers the legacy NyBoard platform." },
          ],
        },
      ],
    },
    {
      heading: "What the framework gives you",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "Multi-language — C/C++, Python and block-based coding." }],
            [{ text: "Open hardware and software — fork, modify and extend it without vendor lock-in." }],
            [{ text: "Arduino and Raspberry Pi native, using the tools you already have." }],
            [{ text: "Sensor integration — cameras, touch, IMUs, ultrasonic and more." }],
            [{ text: "Sim-to-real — run reinforcement-learning experiments on an affordable robot." }],
            [{ text: "ROS compatible — community-documented SLAM, navigation and perception pipelines." }],
          ],
        },
      ],
    },
    {
      heading: "Getting started",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "The build and setup guide lives at " },
            { text: "docs.petoi.com", href: "https://docs.petoi.com" },
            {
              text: ". The repository's walkthrough: clone the repo, open OpenCat.ino and select your robot (BITTLE or NYBBLE) and board (NyBoard_V1_0), enter configuration mode to reset joint offsets and calibrate the IMU with the robot flat on a table, then switch to MAIN_SKETCH and re-upload. The Serial Monitor runs at 115200 baud with no line ending.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            {
              text: "A Bluetooth dongle adds Petoi's iOS/Android app for a friendlier calibration UI, and the robot can also be driven by infrared remote, Python or the Serial Monitor.",
            },
          ],
        },
      ],
    },
    {
      heading: "Community and research",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "Firmware hacking and porting happens in r/OpenCat, while r/Petoi and the Petoi Facebook group cover hardware questions, builds, quadruped coding, reinforcement-learning experiments and 3D-printed parts. The repository's research spotlight collects the academic work built on the platform.",
            },
          ],
        },
      ],
    },
  ],
  "donkeycar": [
    {
      heading: "Donkeycar at a glance",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "Donkeycar is a minimalist, modular self-driving library for Python, written for hobbyists and students so a small RC car can be taught to drive itself with fast experimentation and easy community contributions. The project reports it is actively used at high-school and university level for learning and research, and it ships a rich graphical interface plus a simulator so you can experiment with self-driving before you build a physical car.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            { text: "autorope/donkeycar", href: "https://github.com/autorope/donkeycar" },
            { text: " README (MIT). The catalogue lists this repository as robotics software for mobile robots, so its \u201cbill of materials\u201d is the software plus the hardware you choose, not a fixed parts list." },
          ],
        },
      ],
    },
    {
      heading: "What you would use it for",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "Build a robot and teach it to drive itself." }],
            [{ text: "Experiment with autopilots, GPS, computer vision and neural networks." }],
            [{ text: "Compete in self-driving races such as DIY Robocars, including online simulator races against competitors from around the world." }],
            [{ text: "Learn alongside an active online community." }],
          ],
        },
      ],
    },
    {
      heading: "A car is a pipeline of parts",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "A Donkeycar is organised as a vehicle template: a pipeline of software parts that run in order on each pass through the vehicle loop, reading inputs and writing outputs to the car's memory. The README's own description of a typical car:",
            },
          ],
        },
        {
          type: "ul",
          items: [
            [{ text: "Cameras \u2014 many kinds, including 3D cameras and lidar." }],
            [{ text: "GPS \u2014 position readings from a GPS receiver." }],
            [{ text: "Controllers \u2014 steering and throttle from PS3, PS4, XBox, WiiU, Nimbus and Logitech Bluetooth game controllers, a browser WebUI, or an onscreen phone touch controller." }],
            [{ text: "Motors \u2014 acceleration and steering across drivetrains including the ESC/steering-servo layout common to most RC cars, and differential drive." }],
            [{ text: "Data stores \u2014 telemetry such as camera images, steering and throttle inputs, and lidar data." }],
            [{ text: "Autopilot \u2014 drives the car (see below)." }],
          ],
        },
        {
          type: "p",
          segments: [
            { text: "If no existing part does what you want, the framework is built for you to write your own part and add it to a template." },
          ],
        },
      ],
    },
    {
      heading: "The three autopilots",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "Deep learning \u2014 trained from your own driving data; supports TensorFlow, TensorFlow Lite and PyTorch, with many model architectures." }],
            [{ text: "GPS path following \u2014 follows a recorded path." }],
            [{ text: "Computer vision \u2014 classical vision-based driving." }],
          ],
        },
      ],
    },
    {
      heading: "What you need to know first",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The README's own answer is nothing: it is designed as the \u201cHello World\u201d of autonomous driving. It helps to be comfortable with a little Python (the file you edit, myconfig.py, is a Python file), the Raspberry Pi, and the Linux command-line shell \u2014 but none of it is required to start.",
            },
          ],
        },
      ],
    },
    {
      heading: "Install and get driving",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "Donkeycar uses uv for environment management. On a Raspberry Pi, camera support needs system packages (python3-libcamera, python3-picamera2), so the README creates the venv with --system-site-packages on Python 3.13 (Raspberry Pi OS Trixie); then install from PyPI with donkeycar[pi] (or [macos] / [pc]). Once the venv is active, the donkey command is available from any directory.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            {
              text: "The documented flow is: build the car, install the software, choose an autopilot template, calibrate the car, then get driving.",
            },
          ],
        },
      ],
    },
    {
      heading: "Community and where to start",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "Build instructions and software documentation live at " },
            { text: "docs.donkeycar.com", href: "https://docs.donkeycar.com" },
            { text: "; project updates are at " },
            { text: "donkeycar.com", href: "https://donkeycar.com" },
            { text: "; and the community gathers on the " },
            { text: "Donkeycar Discord", href: "https://discord.gg/PN6kFeA" },
            { text: ". Races are run by DIY Robocars." },
          ],
        },
      ],
    },
  ],
  "nate711-stanforddoggoproject": [
    {
      heading: "Stanford Doggo at a glance",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "Stanford Doggo is a shoebox-sized, under-5 kg quadruped built by Stanford Student Robotics as an accessible platform for legged-robot research. The project states it holds the record among all robots for the highest vertical jumping agility (maximum jump height divided by the time from actuation to apogee) and can jump about twice as high as any existing quadruped. It is a research platform first: the README warns it is not meant to carry heavy loads or climb very aggressive terrain.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            { text: "Nate711/StanfordDoggoProject", href: "https://github.com/Nate711/StanfordDoggoProject" },
            { text: " README (MIT). Full technical details are published in the team's ICRA 2019 paper (" },
            { text: "arXiv:1905.04254", href: "https://arxiv.org/abs/1905.04254" },
            { text: ")." },
          ],
        },
      ],
    },
    {
      heading: "Project status: end-of-life, and the successor",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The README opens with a 2024 end-of-life notice: after six years the team has stopped supporting Stanford Doggo and is building a new robot, Pupper v3, whose preliminary documentation is public. The hardware and software here remain fully open and buildable; only upstream support has ended.",
            },
          ],
        },
        {
          type: "ul",
          items: [
            [
              {
                text: "Successor specs, as listed by the project: 400 W GIM4305 brushless motors, a Raspberry Pi 5, a reinforcement-learning locomotion policy out of the box, a Luxonis SR depth camera and an LCD for debugging \u2014 with a bill of materials the project puts at roughly US$1000.",
              },
            ],
            [
              { text: "Pupper v3 preliminary docs: " },
              { text: "pupper-v3-documentation.readthedocs.io", href: "https://pupper-v3-documentation.readthedocs.io/en/latest/index.html" },
              { text: ", linked from the Doggo README." },
            ],
          ],
        },
      ],
    },
    {
      heading: "What it can do",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "Walks, trots, bounds, pronks and jumps, driven by different open-loop leg trajectories." }],
            [{ text: "Weighs a little under 5 kg, which the README notes makes it easy and safe to develop on." }],
            [{ text: "Not designed to carry heavy loads or climb very aggressive terrain." }],
          ],
        },
      ],
    },
    {
      heading: "The mechanics (from the README's design notes)",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "Doggo has four 2-DOF legs of the SCARA flavour: each is a five-bar linkage whose two upper links are driven co-axially. The README is candid that the coaxial mechanism is the most complex part of the robot and the most troublesome to get right.",
            },
          ],
        },
        {
          type: "ul",
          items: [
            [
              {
                text: "Coaxial per-leg drive \u2014 two TMotor MN5212 motors per leg drive the coaxial shafts through 6 mm wide, 3 mm pitch GT2 belts (16T to 48T pulleys). The team printed the pulleys themselves (Xometry SLS) and used a waterjet aluminium bracket to hold belt tension.",
              },
            ],
            [{ text: "Legs \u2014 the links are waterjet-cut; the README used Big Blue Saw. Each joint is two deep-groove ball bearings in one link with a shoulder bolt threading into the opposing link." }],
            [{ text: "Feet \u2014 silicone, cast in a 3D-printed two-part mould." }],
            [{ text: "Frame \u2014 two 4 mm carbon-fibre side panels joined by two 1/32 in 5052 aluminium sheet parts; the panels are canted inwards, so the aluminium tabs were folded by hand rather than on a brake." }],
          ],
        },
      ],
    },
    {
      heading: "The electronics",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "Four ODrive v3.5 (48 V) motor controllers, two per leg, mounted on the carbon-fibre side panels." }],
            [{ text: "A Teensy 3.5 as the central brain, talking to the ODrives over four separate UART lines at 500,000 baud." }],
            [{ text: "A Sparkfun BNO080 IMU and a 5 mW XBee radio for telemetry and commands." }],
            [{ text: "Power and safety \u2014 a quadcopter power-distribution board, a Gigavac P105 Mini-Tactor relay that lets an off-board E-stop cut power, and two 1000 mAh 6S Tattu LiPo packs." }],
            [{ text: "Motor feedback \u2014 each motor carries an AS5047P encoder (this build uses its incremental interface)." }],
          ],
        },
      ],
    },
    {
      heading: "The software",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The brains are split between the ODrives and the Teensy. The documented flow is: flash the custom ODrive firmware onto the four motor controllers and configure them with doggo_setup.py (update the gear_ratio if your mechanics differ), then upload the Doggo code to the central microcontroller.",
            },
          ],
        },
        {
          type: "ul",
          items: [
            [{ text: "On power-up the four legs run a calibration routine to sync motors and encoders, then the robot enters an idle mode." }],
            [{ text: "From idle you send serial commands over the wireless XBee link to make it trot, jump and so on." }],
            [{ text: "A state machine switches between behaviours; gaits are produced by commanding different sinusoidal open-loop leg trajectories (flight and stance half-curves) with varied timing and virtual leg compliance." }],
          ],
        },
      ],
    },
    {
      heading: "Building one \u2014 where to start",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "The Hardware folder links the Fusion 360 CAD model, which the README says includes all the parts you need to source." }],
            [{ text: "Many custom parts are 3D-printed or waterjet (not manually milled), so most of the work is post-processing \u2014 for example drilling and tapping a set-screw hole on each waterjet leg assembly." }],
            [{ text: "The README links a work-in-progress bill of materials (a public Google Sheet) rather than a finished parts list." }],
            [{ text: "Code lives in Nate711/Doggo (the Teensy code) and the ODrive fork in Nate711/ODrive; the README owner is reachable by email or GitHub issue." }],
          ],
        },
      ],
    },
    {
      heading: "Source and citation",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "Every figure on this page is quoted from the " },
            { text: "Nate711/StanfordDoggoProject", href: "https://github.com/Nate711/StanfordDoggoProject" },
            { text: " README (MIT licence), retrieved 2026-11-29. If you reuse any of this project, the README asks you to cite the team's ICRA 2019 paper: " },
            { text: "arXiv:1905.04254", href: "https://arxiv.org/abs/1905.04254" },
            { text: "." },
          ],
        },
      ],
    },
  ],
  "koch-v1-1": [
    {
      heading: "Koch v1.1 at a glance",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "Koch v1.1 is a low-cost 6-DOF robot arm built as a leader/follower pair: the follower carries the gripper and executes motion, while the leader is the hand-guided arm you move to teach it. It is jess-moss's reworked version of Alexander Koch's original low-cost arm, with the assembly pain points filed down, and it is widely built as a LeRobot-compatible teleoperation and data-collection arm.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            { text: "jess-moss/koch-v1-1", href: "https://github.com/jess-moss/koch-v1-1" },
            { text: " README (Apache-2.0), which builds on " },
            { text: "AlexanderKoch-Koch/low_cost_robot", href: "https://github.com/AlexanderKoch-Koch/low_cost_robot" },
            { text: "." },
          ],
        },
      ],
    },
    {
      heading: "What v1.1 changed from the original Koch arm",
      blocks: [
        { type: "p", segments: [{ text: "The README lists the changes made to ease assembly:" }] },
        {
          type: "ul",
          items: [
            [{ text: "Hardware model clean-up — fixed screw interferences, removed extraneous material, standardised hole sizes and removed screws that fastened into plastic; added a board platform to the leader." }],
            [{ text: "A leader-arm platform, so the follower can pick objects off the ground (the original configuration could not)." }],
            [{ text: "No soldering iron and no manual voltage-converter adjustment — the DC converter was replaced." }],
            [{ text: "SolidWorks models added, so the community can contribute to the design." }],
            [{ text: "A wiring diagram added." }],
            [{ text: "An assembly video for both arms, with SolidWorks animations." }],
          ],
        },
      ],
    },
    {
      heading: "The two arms and their motors",
      blocks: [
        { type: "p", segments: [{ text: "Both arms use Robotis Dynamixel bus servos, 12 in total across the pair:" }] },
        {
          type: "ul",
          items: [
            [{ text: "Leader arm — 6 × Dynamixel XL330-M077-T." }],
            [{ text: "Follower arm — 2 × Dynamixel XL430-W250-T and 4 × Dynamixel XL330-M288-T." }],
            [{ text: "Both arms — one XL330 frame-and-idler-wheel set; the follower also needs an XL430 idler-wheel set." }],
          ],
        },
      ],
    },
    {
      heading: "What the repository says it costs",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "The README publishes its own regional sourcing tables. Its US totals are " },
            { text: "US$199 for the leader arm", href: "https://github.com/jess-moss/koch-v1-1" },
            { text: " and " },
            { text: "US$278 for the follower arm", href: "https://github.com/jess-moss/koch-v1-1" },
            { text: " (EU 305 € / 368 €, UK £222 / £285, CN ¥1,696 / ¥2,251, JP ¥6,993 / ¥15,446). These are the project's own figures for its own parts list, not supplier quotes — and the README warns its buy links currently cover only the US, EU, UK, China and Japan." },
          ],
        },
      ],
    },
    {
      heading: "Printing the parts",
      blocks: [
        { type: "p", segments: [{ text: "The structural parts are 3D printed. The README's suggested settings:" }] },
        {
          type: "ul",
          items: [
            [{ text: "Layer height ≥ 0.2 mm; nozzle ≤ 0.4 mm." }],
            [{ text: "Material: PLA+, ABS, PETG or another reasonably strong plastic." }],
            [{ text: "Infill ≈ 30%." }],
            [{ text: "Print one of each part in hardware/leader/STL (8 parts, including the Leader_Platform) and hardware/follower/STL (7 parts)." }],
            [{ text: "Optional parts: HuggingFace_Block and LeRobot_Block." }],
          ],
        },
      ],
    },
    {
      heading: "Electronics and power",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "One Waveshare Serial Bus Servo Driver Board per arm." }],
            [{ text: "Leader arm runs from a 5 V supply; the follower from 12 V, with a voltage reducer." }],
            [{ text: "Both arms connect to the computer over USB-C." }],
            [{ text: "No soldering and no manual converter adjustment are required to assemble it." }],
          ],
        },
      ],
    },
    {
      heading: "Assembling and running it",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "Assembly follows the project's own video walkthrough: " },
            { text: "assembly video (YouTube)", href: "https://www.youtube.com/watch?v=8nQIg9BwwTk" },
            { text: ". The README notes one deviation from the video: the Leader_Platform is now fastened with four M2x5 machine screws and four M2 nuts rather than snapped on, because the snap fit was loose on some printers — you temporarily remove the Waveshare driver board to reach the two rear fasteners." },
          ],
        },
      ],
    },
    {
      heading: "Source and citation",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "Every figure above is quoted from the " },
            { text: "jess-moss/koch-v1-1", href: "https://github.com/jess-moss/koch-v1-1" },
            { text: " README (Apache-2.0), retrieved 2026-11-29. Per-part observed catalogue prices, where we have them, stay separate from these upstream list prices." },
          ],
        },
      ],
    },
  ],
  "parol6-desktop-robot-arm": [
    {
      heading: "PAROL6 at a glance",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "PAROL6 is an open-source, 3D-printed 6-axis desktop robot arm from Source Robotics, designed — in the project's own words — like an industrial robot, in its mechanics, its control software and the way you use it. The STL files, the bill of materials, the building instructions and the control software are all published, so you can print and build it yourself or buy a kit or a finished arm.",
            },
          ],
        },
        {
          type: "p",
          segments: [
            { text: "Source: " },
            { text: "Source-Robotics/PAROL6-Desktop-robot-arm", href: "https://github.com/source-robotics/parol6-desktop-robot-arm" },
            { text: " README (retrieved 2026-11-30)." },
          ],
        },
      ],
    },
    {
      heading: "The specifications the repository quotes",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "6 axes, driven by stepper motors." }],
            [{ text: "408 mm reach." }],
            [{ text: "0.5 to 1 kg payload." }],
            [{ text: "0.1 mm repeatability." }],
            [{ text: "5.5 kg arm weight." }],
          ],
        },
      ],
    },
    {
      heading: "What is in the repository",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "STL files — every printed part, plus small-print-bed versions and the gripper holders." }],
            [{ text: "A bill of materials with a shop link and a reference image for every part." }],
            [{ text: "Building instructions (a PDF assembly manual) and a print table giving the print settings for each part." }],
            [{ text: "The control-board firmware (PlatformIO) and its separate test firmware." }],
            [{ text: "URDF and MuJoCo models for simulation, and an Extras folder covering Leap Motion hand control." }],
          ],
        },
        {
          type: "p",
          segments: [{ text: "The latest release bundles the print files, the BOM and the instructions as ready downloads." }],
        },
      ],
    },
    {
      heading: "Building, buying and running it",
      blocks: [
        {
          type: "ul",
          items: [
            [{ text: "Buy a kit or a built robot from Source Robotics at source-robotics.com." }],
            [{ text: "Build your own: the BOM, print files, print table and building instructions live in the repository, with the online build guide and quick start at docs.source-robotics.com/PAROL-docs." }],
            [{ text: "Program it: the PAROL Commander desktop software, a Python API, or ROS 2 with MoveIt." }],
            [{ text: "Simulate it: the URDF and MuJoCo models in parol6_description, pulled from robot_descriptions." }],
            [{ text: "Add a gripper: the SSG-48 adaptive electric gripper, the MSG AI stepper gripper, or pneumatic and vacuum end-effectors." }],
          ],
        },
      ],
    },
    {
      heading: "Licensing",
      blocks: [
        {
          type: "p",
          segments: [
            {
              text: "The hardware — the STL files, the BOM, the building instructions, the print table and the robot models — is under CERN-OHL-S-2.0, the CERN Open Hardware Licence v2 (strongly reciprocal); the control-board firmware is GPL-3.0, and its bundled libraries keep their own licences. The project notes that until 4 November 2026 the whole repository was under GPL-3.0, which is why older catalogue records may still show that identifier.",
            },
          ],
        },
      ],
    },
    {
      heading: "Community and safety",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "The project has an active community on its Discord, GitHub Discussions and Issues, and a build log on " },
            { text: "Hackaday", href: "https://hackaday.io/project/191860-parol6-desktop-robotic-arm" },
            { text: ". The repository carries a prominent safety warning: it involves lethal voltages and other serious hazards, and the full safety document must be read before using any project files." },
          ],
        },
      ],
    },
    {
      heading: "Source and citation",
      blocks: [
        {
          type: "p",
          segments: [
            { text: "Every figure above is quoted from the " },
            { text: "Source-Robotics/PAROL6-Desktop-robot-arm", href: "https://github.com/source-robotics/parol6-desktop-robot-arm" },
            { text: " README, retrieved 2026-11-30. Per-part observed catalogue prices, where we have them, stay separate from these upstream figures." },
          ],
        },
      ],
    },
  ],
};

export function projectEditorial(slug: string): EditorialSection[] | undefined {
  return PROJECT_EDITORIAL[slug];
}
