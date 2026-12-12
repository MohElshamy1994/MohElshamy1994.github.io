// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "Boards I have designed, built and brought up, from concept to tested hardware.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Publications and research contributions in hardware design and embedded systems.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Complete curriculum vitae including education, experience, skills, and achievements.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "news-completed-senior-hardware-design-role-at-tatweer-middle-east-amp-amp-africa-delivering-production-ready-automotive-telematics-systems",
          title: 'Completed Senior Hardware Design role at Tatweer Middle East &amp;amp;amp; Africa, delivering production-ready...',
          description: "",
          section: "News",},{id: "news-started-ph-d-program-in-electrical-and-computer-engineering-at-new-mexico-state-university",
          title: 'Started Ph.D. program in Electrical and Computer Engineering at New Mexico State University!...',
          description: "",
          section: "News",},{id: "news-received-my-m-sc-in-electrical-and-computer-engineering-from-nmsu-and-joined-the-precision-ranching-team-as-a-hardware-engineering-intern-designing-the-electronics-for-a-virtual-fence-livestock-collar",
          title: 'Received my M.Sc. in Electrical and Computer Engineering from NMSU and joined the...',
          description: "",
          section: "News",},{id: "projects-automotive-power-manager",
          title: 'Automotive Power Manager',
          description: "Power sequencing, fault isolation and surge protection for smart driving-test cars.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/10_project/";
            },},{id: "projects-multi-protocol-data-logger",
          title: 'Multi-Protocol Data Logger',
          description: "RS485, RS232, GPRS and Wi-Fi logger with 16 digital and 16 analog inputs.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/11_project/";
            },},{id: "projects-contactless-elevator-buttons",
          title: 'Contactless Elevator Buttons',
          description: "Touchless floor selection with capacitive proximity sensing.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/12_project/";
            },},{id: "projects-medical-chair-controller",
          title: 'Medical Chair Controller',
          description: "Motor positioning controller with LCD and multi-channel actuator outputs.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/13_project/";
            },},{id: "projects-iot-high-power-switch",
          title: 'IoT High-Power Switch',
          description: "Wi-Fi relay board with opto-isolation for remote industrial loads.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/14_project/";
            },},{id: "projects-analog-pid-controller-kit",
          title: 'Analog PID Controller Kit',
          description: "Teaching kit with hardware P, I and D tuning and a motor-driver stage.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/15_project/";
            },},{id: "projects-elevator-floor-announcer",
          title: 'Elevator Floor Announcer',
          description: "Voice announcements and 7-segment display for commercial elevator controllers.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/16_project/";
            },},{id: "projects-200-w-pure-sine-inverter",
          title: '200 W Pure Sine Inverter',
          description: "12 V to 220 V / 50 Hz SPWM inverter, scope-verified and load-tested.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/17_project/";
            },},{id: "projects-dual-axis-solar-tracker",
          title: 'Dual-Axis Solar Tracker',
          description: "ATmega2560 tracker with MOSFET drivers and light-sensor feedback.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/18_project/";
            },},{id: "projects-digital-pid-motor-control",
          title: 'Digital PID Motor Control',
          description: "Hardware-in-the-loop and standalone PID with encoder feedback on Arduino.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/19_project/";
            },},{id: "projects-automotive-telematics-unit",
          title: 'Automotive Telematics Unit',
          description: "Tracking, driver-behavior monitoring and OBD-II diagnostics for UAE police vehicles.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-cnc-controller-on-pic",
          title: 'CNC Controller on PIC',
          description: "Multi-axis stepper controller taking G-code over a parallel port.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/20_project/";
            },},{id: "projects-home-automation-system",
          title: 'Home Automation System',
          description: "16-channel Wi-Fi relay system, three revisions to a wall-mounted PCB.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/21_project/";
            },},{id: "projects-smart-wi-fi-touch-switch",
          title: 'Smart Wi-Fi Touch Switch',
          description: "Drop-in touch wall switch with relay output and phone control.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/22_project/";
            },},{id: "projects-medical-gas-pressure-alarm",
          title: 'Medical Gas Pressure Alarm',
          description: "PIC-based alarm for hospital oxygen, vacuum and air lines.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/23_project/";
            },},{id: "projects-embedded-learning-kit",
          title: 'Embedded Learning Kit',
          description: "AVR, PIC, Arduino and ARM teaching platform on a robot chassis.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/24_project/";
            },},{id: "projects-virtual-fence-livestock-collar",
          title: 'Virtual Fence Livestock Collar',
          description: "Solar-powered two-pod collar with LoRaWAN, GNSS and a high-voltage stimulus module: hardware and firmware.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/25_project/";
            },},{id: "projects-zynq-7000-system-on-module",
          title: 'Zynq-7000 System-on-Module',
          description: "10-layer high-speed SoM: Zynq-7000, DDR3L, eMMC, Gigabit Ethernet, USB 2.0.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/26_project/";
            },},{id: "projects-vehicle-impound-monitor",
          title: 'Vehicle Impound Monitor',
          description: "Ultra-low-power tracker with 12-month battery life and tamper detection.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-industrial-iot-controller",
          title: 'Industrial IoT Controller',
          description: "Low-power ESP8266 + ATmega2560 I/O controller with a custom SMPS.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-t-can-bus-debugger",
          title: 'T-CAN Bus Debugger',
          description: "Dual-channel CAN analyzer on ESP32 and MCP2515, tested in real vehicles.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/moh-elshamy", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/MohElshamy1994", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=OIW1wDYAAAAJ", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Mohamed-Elshamy-6/", "_blank");
        },
      },{
        id: 'social-youtube',
        title: 'YouTube',
        section: 'Socials',
        handler: () => {
          window.open("https://youtube.com/@AIPlus_ME", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
