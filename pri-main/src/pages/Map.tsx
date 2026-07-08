import React, { useCallback, useEffect, useRef, useState } from "react";
import BorderGlow from "../components/border";
import SplitText from "../components/splittext";

/* ============================================================
   TYPES
============================================================ */
interface Location {
  id: string;
  name: string;
  x: number; // % of map image width
  y: number; // % of map image height
  eyebrow?: string;
  images: string[]; // one image = no arrows; 2+ = gallery with dots
  description?: string;
  facts?: Record<string, string>;
}

/* ============================================================
   LOCATION DATA
   ------------------------------------------------------------
   This is the ONE place you edit to add a building/block.
   x / y are a % of the map image (0–100).
============================================================ */
const LOCATIONS: Location[] = [
  {
    id: "cricketField",
    name: "Cricket Field",
    x: 33,
    y: 32.8,
    eyebrow: "Sports Complex · Outdoor",
    images: ["public/cricket.jpeg"],
    description:
      "The cricket field sits at the heart of Thapar's sports zone, ringed by the synthetic running track and framed by the campus's dense tree cover. It's a full-size ground used for inter-hostel tournaments, practice nets, and open play through the year.",
    facts: {
      Location: "Center of the sports zone, inside the running track loop",
      Surface: "Turf outfield with a prepared natural pitch",
      "Used for": "Inter-hostel matches, practice sessions, PT classes",
      Nearby: "Synthetic Track, OAT, Tennis Court, Sports Complex"
    }
  },
  {
    id: "syntheticTrack",
    name: "Synthetic Track",
    x: 19,
    y: 50.1,
    eyebrow: "Sports Complex · Outdoor",
    images: ["public/synthetic-track.png"],
    description:
      "A 400m synthetic athletics track used for practice and sports events, wrapping around the cricket field and OAT.",
    facts: {
      Length: "400m",
      "Used for": "Athletics practice, sports meets"
    }
  },
  {
    id: "csBlock",
    name: "CS Block",
    x: 61.5,
    y: 44.5,
    eyebrow: "Department · CSED",
    images: ["public/cs-block-1.png", "public/cs-block-2.png"],
    description:
      "Home to the Computer Science and Engineering Department (CSED) — lecture rooms, labs, and faculty offices.",
    facts: {
      Department: "CSED",
      "Also nearby": "LP 110–111, Venture Lab, Library"
    }
  },
  {
    id: "Sports Complex",
    name: "Sports Complex",
    x: 42.5,
    y: 46,
    eyebrow: "Sports Complex",
    images: ["public/sports.jpeg"],
    description: "Multi-purpose hall featuring premium courts for badminton, basketball, volleyball, and table tennis.",
    facts: { Indoor: "Arena" }
  },
  
  {
    id: "OAT",
    name: "Open Air Theatre",
    x: 27.1,
    y: 47,
    eyebrow: "Cultural Hub · TIET",
    images: ["public/oat.png"],
    description: "The vibrant heart of Thapar's cultural life, hosting major events, street plays, musical nights.",
    facts: {
      "Capacity": "Large outdoor seating",
    "Purpose": "Cultural events & fests"
     }
  },
  {
    id: "COS",
    name: "COS",
    x: 25.5,
    y: 54,
    eyebrow: "Student Hub · TIET",
    images: ["public/cos.jpeg"],
    description: "The ultimate campus hangout spot featuring food joints, retail shops, and a vibrant open area where students gather, relax, and socialize after classes.",
    facts: {"Type": "Student Hangout & Retail",
    "Facilities": "Eateries, Shops & Open Spaces"
     }
  },
  {
    id: "library",
    name: "Library",
    x: 64.5,
    y: 57.5,
    eyebrow: "Academic",
    images: ["public/library.png"],
    description: "The central library, next to the LT and LP 101–103 lecture blocks.",
    facts: {}
  },
  {
    id: "tslas",
    name: "TSLAS",
    x: 76.5,
    y: 35,
    eyebrow: "Academic",
    images: ["public/tslas.png"],
    description: "An innovative, interdisciplinary hub blending sciences, humanities, management, and social sciences with global university pathways and student-centric pedagogy.",
    facts: {"Programs": "BA, BSc, BCom, BBA (Hons.)",
    "Focus": "Interdisciplinary Education"}
  },
  {
    id: "cBlockEced",
    name: "C Block",
    x: 70,
    y: 69.3,
    eyebrow: "Department · ECED",
    images: ["public/c-block.jpg"],
    description: "Home to the Electronics & Communication Engineering Department (ECED).",
    facts: { Department: "ECED" }
  },
  {
    id: "hostelPG1",
    name: "Hostel PG-1 — Dhriti Hall",
    x: 45.5,
    y: 80,
    eyebrow: "Hostel · Girls",
    images: ["public/campus-map.jpg"],
    description:
      "Dhriti Hall, the newest addition to the Thapar Institute of Engineering & Technology campus, is a modern hostel designed exclusively for female residents, offering 928 air-conditioned double-occupancy rooms with shared facilities.",
    facts: { "Total Capacity": "928" }
  },
  {
    id: "hostelQ",
    name: "Hostel Q — Vahni Hall",
    x: 49.5,
    y: 80,
    eyebrow: "Hostel · Girls",
    images: ["public/hostel-q.jpg"],
    description:
      "Hostel Q is the newest addition to the Thapar Institute campus's state-of-the-art housing facilities. Designed exclusively for female residents, it offers 928 double-seater rooms with air conditioning and shared restrooms.",
    facts: { "Total Capacity": "928" }
  },
  {
    id: "hostelE",
    name: "Hostel E — Vasudha Hall Block E",
    x: 47.5,
    y: 47,
    eyebrow: "Hostel · Girls",
    images: ["public/hostel-g.jpg"],
    description:
      "Hostel E is one of the girls' hostels on campus, offering a range of facilities to create a comfortable and conducive environment for female students. Various room configurations are available to accommodate different preferences and needs.",
    facts: { "Total Capacity": "234" }
  },
  {
    id: "hostelG",
    name: "Hostel G — Vasudha Hall Block G",
    x: 47.5,
    y: 58,
    eyebrow: "Hostel · Girls",
    images: ["public/hostel-g.jpg"],
    description:
      "Hostel G is beautiful and charming, surrounded by majestic lawns that add to its appeal. Recently renovated, it offers accommodation for 234 girls, with various room options available so students can choose according to their preferences.",
    facts: { "Total Capacity": "234" }
  },
  {
    id: "hostelI",
    name: "Hostel I — Ira Hall",
    x: 53,
    y: 44,
    eyebrow: "Hostel · Girls",
    images: ["public/hostel-i.jpg"],
    description:
      "Hostel I at Thapar Institute of Engineering & Technology, Patiala, offers female students affordable and socially comfortable accommodation.",
    facts: { "Total Capacity": "406" }
  },
  {
    id: "hostelN",
    name: "Hostel N — Ananta Hall",
    x: 53.5,
    y: 57,
    eyebrow: "Hostel · Girls",
    images: ["public/hostel-n-1.jpg", "public/hostel-n-2.png"],
    description:
      "Iconic Ananta Hall is a newly constructed multistory girls' hostel at Thapar Institute of Engineering & Technology. It is regarded as one of the country's finest hostels and boasts state-of-the-art facilities.",
    facts: { "Total Capacity": "500" }
  },
  {
    id: "KRAVINGS",
    name: "Kravings",
    x: 47.5,
    y: 65,
    eyebrow: "Eatery · COS Complex",
    images: ["public/kravings.jpg"],
    description: "A favorite student food joint located at the COS complex, famous for its quick bites, refreshing beverages, and late-afternoon snacks.",
    facts: {
    "Type": "Café & Fast Food",
    "Location": "COS Complex"
  }
  },
  {
    id: "LT",
  name: "Learning Theatre",
  x: 62.5,
  y: 51.5,
  eyebrow: "Academic Infrastructure · TIET",
  images: ["public/learning-theatre.jpg"],
  description: "State-of-the-art, tiered lecture halls featuring modern acoustics, advanced projection systems, and interactive layouts designed for an immersive lecture experience.",
  facts: {
    "Type": "Smart Lecture Halls",
    "Design": "Tiered / Amphitheater Style"
  }
},
{
  id: "DEAN_VISITORS",
  name: "Dean's Office & Visitor's Lounge",
  x: 69.5,
  y: 49,
  eyebrow: "Administration & Hospitality · TIET",
  images: ["public/dean-visitors.png"],
  description: "The central administrative hub for student welfare and activities, featuring a premium waiting lounge to receive parents, official guests, and recruiters.",
  facts: {
    "Location": "Administrative Block",
    "Purpose": "Student Affairs & Guest Reception"
  }
},
{
  id: "HEALTH_CENTRE",
  name: "Health Centre",
  x: 60.5,
  y: 31.5,
  eyebrow: "Medical & Wellness · TIET",
  images: ["public/health-centre.png"],
  description: "The campus medical facility providing 24/7 emergency medical care, general OPD consultations, routine checkups, and ambulance services for all students and staff.",
  facts: {
    "Availability": "24/7 Medical Care",
    "Services": "OPD, Emergency & Ambulance"
  }
},
{
  id: "MECHANICAL_WORKSHOP",
  name: "Mechanical Engineering Workshop",
  x: 71.5,
  y: 58,
  eyebrow: "Academic & Practical Training · TIET",
  images: ["public/mechanical-workshop.jpg"],
  description: "A sprawling hands-on training facility equipped with industrial machinery, welding bays, foundry setups, and lathe sections where students learn core manufacturing and fabrication skills.",
  facts: {
    "Department": "Mechanical Engineering",
    "Focus": "Hands-on Engineering & Fabrication"
  }
},
{
  id: "ELC_BUILDING",
  name: "Experiential Learning Centre (ELC)",
  x: 81.5,
  y: 58,
  eyebrow: "Innovation & Incubation · TIET",
  images: ["public/elc-building.jpg"],
  description: "A state-of-the-art facility focused on hands-on engineering, creative design, and entrepreneurial prototyping. It features maker spaces, high-tech labs, and co-working areas to turn student ideas into real-world projects.",
  facts: {
    "Purpose": "Experiential Learning & Innovation",
    "Facilities": "Maker Spaces & Prototyping Labs"
  }
},
{
  id: "VENTURE_LAB",
  name: "Venture Lab",
  x: 70,
  y: 37,
  eyebrow: "Innovation & Entrepreneurship · TIET",
  images: ["public/venture-lab.png"],
  description: "The startup incubator and acceleration hub at Thapar, dedicated to nurturing student entrepreneurs with mentorship, seed funding, co-working spaces, and legal support to launch scalable businesses.",
  facts: {
    "Purpose": "Startup Incubation & Funding",
    "Focus": "Entrepreneurship & Commercialization"
  }
},
{
  id: "SWIMMING_POOL",
  name: "Swimming Pool",
  x: 44.5,
  y: 53,
  eyebrow: "Sports & Recreation · TIET",
  images: ["public/swimming.jpeg"],
  description: "A beautifully maintained, standard competitive swimming pool equipped with clean filtration systems, shower rooms, and training lanes for recreation, fitness, and inter-hostel aquatic events.",
  facts: {
    "Type": "Outdoor Standard Pool",
    "Activities": "Recreational & Competitive Swimming"
  }
},
{
  id: "TAN",
  name: "Teaching and Academic Network (TAN)",
  x: 55.5,
  y: 65,
  eyebrow: "Academic Infrastructure · TIET",
  images: ["public/tan-building.jpg"],
  description: "A cutting-edge academic wing housing smart classrooms advanced computer centers and collaborative spaces designed to optimize digital learning and faculty-student interaction",
  facts: {
    "Purpose": "Digital Learning & Modern Lectures",
    "Facilities": "Smart Classrooms & Computer Labs"
  }
},
{
  id: "HOSTEL_F",
  name: "Hostel F",
  x: 52.5,
  y: 65,
  eyebrow: "Student Accommodation · TIET",
  images: ["public/campus-map.jpg"],
  description: "One of the established boys hostels at Thapar providing a comfortable residential environment with lush green lawns spacious common areas and clean dining facilities",
  facts: {
    "Type": "Boys Hostel",
    "Amenities": "Mess Common Room & Wi-Fi"
  }
},
{
  id: "G_BLOCK",
  name: "G Block",
  x: 60.5,
  y: 65,
  eyebrow: "Academic Block · TIET",
  images: ["public/g-block.jpg"],
  description: "A prominent academic block housing multiple department classrooms faculty rooms and modern engineering laboratories designed for interactive technical education",
  facts: {
    "Type": "Academic & Research Building",
    "Facilities": "Classrooms Labs & Faculty Cabins"
  }
},
{
  id: "MAIN_AUDI",
  name: "Main Auditorium",
  x: 66,
  y: 89,
  eyebrow: "Cultural & Events · TIET",
  images: ["public/main-auditorium.jpg"],
  description: "The premier indoor event venue at Thapar featuring a massive seating capacity high-end acoustics and modern staging systems for convocations cultural performances and guest lectures",
  facts: {
    "Type": "Indoor Auditorium",
    "Purpose": "Convocations Fests & Mega Events"
  }
},
{
  id: "B_BLOCK",
  name: "B Block",
  x: 70,
  y: 74,
  eyebrow: "Academic Block · TIET",
  images: ["public/b block.jpeg"],
  description: "One of the legacy academic blocks housing the Electrical and Instrumentation Engineering Department (EIED) along with core foundation labs and lecture halls",
  facts: {
    "Department": "Electrical and Instrumentation Engineering",
    "Facilities": "Lecture Rooms & Electrical Labs"
  }
},
{
  id: "D_BLOCK",
  name: "D Block",
  x: 70,
  y: 65,
  eyebrow: "Academic Block · TIET",
  images: ["public/d block.jpeg"],
  description: "A key academic block housing the Civil Engineering Department along with computing laboratories lecture rooms and faculty offices",
  facts: {
    "Department": "Civil Engineering & Computer Science",
    "Facilities": "Structural Labs & Computing Centres"
  }
},
{
  id: "E_BLOCK",
  name: "E Block",
  x: 74,
  y: 71.5,
  eyebrow: "Academic Block · TIET",
  images: ["public/e-block.jpg"],
  description: "A major academic block housing the Electronics and Communication Engineering department along with advanced embedded systems and chemical engineering labs",
  facts: {
    "Department": "Electronics & Chemical Engineering",
    "Facilities": "Hardware Labs & Research Centres"
  }
},
{
  id: "F_BLOCK",
  name: "F Block",
  x: 74,
  y: 66.5,
  eyebrow: "Academic Block · TIET",
  images: ["public/f-block.jpg"],
  description: "An academic building mainly utilized for Computer Science lectures tutorial sessions and faculty interaction rooms",
  facts: {
    "Department": "Computer Science Engineering",
    "Facilities": "Tutorial Rooms & Faculty Cabins"
  }
},
{
  id: "H_BLOCK",
  name: "H Block",
  x: 77.3,
  y: 79.5,
  eyebrow: "Academic Block · TIET",
  images: ["public/h-block.png"],
  description: "The academic block dedicated to Chemistry and Biochemistry housing comprehensive wet labs research apparatus and foundational science lecture halls",
  facts: {
    "Department": "School of Chemistry & Sciences",
    "Facilities": "Chemistry Labs & Research Wings"
  }
},
{
  id: "DIRECTORATE",
  name: "Directorate Office",
  x: 70.5,
  y: 78,
  eyebrow: "Apex Administration · TIET",
  images: ["public/directorate-1.png", "public/directorate-2.png"],
  description: "The highest administrative office at Thapar housing the Director and leadership team responsible for strategic vision institutional growth and policy decisions",
  facts: {
    "Location": "Main Administrative Block",
    "Purpose": "Apex Executive & Leadership"
  }
},
{
    id: "hostelM",
    name: "Hostel M — Anantam Hall",
    x: 18.2,
    y: 70.5,
    eyebrow: "Hostel · Boys",
    images: ["public/hostel-m-1.jpg", "public/hostel-m-2.png"],
    description:
      "Anantam Hall is one of the residential halls in the western hostel cluster, close to Shiv Mandir, the Gurudwara, and the Western Gate.",
    facts: { "Total Capacity": "1148" }
  },
  {
    id: "hostelD",
    name: "Hostel D — Neeram Hall",
    x: 11.4,
    y: 84.5,
    eyebrow: "Hostel · Boys",
    images: ["public/hostel-d.jpg"],
    description:
      "Neeram Hall is the latest addition to the exceptional range of hostel facilities. This 928-seater hostel provides double-seater rooms with shared washrooms for boys. Each room is fully furnished, with a study table, chair, wardrobe, bookrack, shoe rack, mattress, geyser, curtains, and dustbins. Students also benefit from amenities such as water coolers and RO systems for their convenience. The hostel features four elevators, ensuring easy access to all floors, with power backup available in emergencies.",
    facts: { "Total Capacity": "928" }
  },
  {
    id: "hostelC",
    name: "Hostel C — Prithvi Hall",
    x: 18.2,
    y: 84.5,
    eyebrow: "Hostel · Boys",
    images: ["public/hostel-c.jpg"],
    description:
      "Prithvi Hall is one of the oldest hostels equipped with modern amenities. With a total capacity of 387, the hostel offers air-conditioned accommodation in two-seater and three-seater rooms, each featuring a shared washroom for students.",
    facts: { "Total Capacity": "387" }
  },
  {
    id: "hostelO",
    name: "Hostel O — Vyom Hall",
    x: 23.4,
    y: 84.5,
    eyebrow: "Hostel · Boys",
    images: ["public/hostel-o.jpg"],
    description:
      "Vyom Hall is the latest addition to the exceptional range of hostel facilities on the Thapar Institute campus. This 928-seater hostel provides double-seater rooms with shared washrooms for boys.",
    facts: { "Total Capacity": "928" }
  },
  {
    id: "hostelB",
    name: "Hostel B — Amritam Hall",
    x: 27.5,
    y: 82.7,
    eyebrow: "Hostel · Boys",
    images: ["public/hostel-b.jpg"],
    description:
      "Amritam Hall offers a comfortable and enjoyable student environment with its easy-going and relaxing atmosphere.",
    facts: { "Total Capacity": "724" }
  },
  {
    id: "hostelA",
    name: "Hostel A — Agira Hall",
    x: 37.5,
    y: 82.7,
    eyebrow: "Hostel · Boys",
    images: ["public/hostel-a.jpg"],
    description:
      "Agira Hall is the latest addition to the exceptional range of hostel facilities. This 928-seater hostel provides double-seater rooms with shared washrooms for boys.",
    facts: { "Total Capacity (Single Rooms)": "928" }
  },
  {
    id: "hostelJ",
    name: "Hostel J — Tejas Hall",
    x: 27.5,
    y: 66,
    eyebrow: "Hostel · Boys",
    images: ["public/hostel-j.jpg"],
    description:
      "Tejas Hall is a multistoried boys hostel at Thapar Institute of Engineering & Technology, offering state-of-the-art facilities. It is considered one of the finest hostels designed to provide residents with a comfortable and convenient living experience.",
    facts: { "Total Capacity": "1170" }
  },
  {
    id: "hostelH",
    name: "Hostel H — Vyan Hall",
    x: 37.5,
    y: 66,
    eyebrow: "Hostel · Boys",
    images: ["public/hostel-h.jpg"],
    description:
      "Vyan Hall is a spacious and well-equipped hostel providing ample space for residents. Sixty of its rooms, housing 240 students, are air-conditioned, offering an added level of comfort.",
    facts: { "Total Capacity": "680" }
  },
  {
    id: "hostelK",
    name: "Hostel K — Ambaram Hall",
    x: 33.8,
    y: 14.3,
    eyebrow: "Hostel · Boys",
    images: ["public/hostel-k.jpg"],
    description:
      "Ambaram Hall is a well-equipped hostel that offers comfortable accommodation for students, close to the Polytechnic Gate and the sports zone.",
    facts: { "Total Capacity": "600" }
  },
  {
    id: "hostelL",
    name: "Hostel L — Viyat Hall",
    x: 48.3,
    y: 15.3,
    eyebrow: "Hostel · Boys",
    images: ["public/hostel-l.jpg"],
    description:
      "Viyat Hall is a student residential facility at Thapar Institute of Engineering and Technology in Patiala. This 300-bedded hostel offers a comfortable and modern living experience to its residents.",
    facts: { "Total Capacity": "300" }
  }
  // Add more blocks here following the same shape ↑
];

/* ============================================================
   COMPONENT
============================================================ */
export default function CampusMap() {
  const mapFrameRef = useRef<HTMLDivElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);

  const [hovered, setHovered] = useState<Location | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ left: 0, top: 0 });
  const [activeLocation, setActiveLocation] = useState<Location | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const currentImages = activeLocation?.images?.length ? activeLocation.images : ["campus-map.jpg"];
  const hasGallery = currentImages.length > 1;

  const showTooltip = useCallback((e: React.MouseEvent | React.FocusEvent, loc: Location) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setTooltipPos({ left: rect.left + rect.width / 2, top: rect.top });
    setHovered(loc);
  }, []);

  const hideTooltip = useCallback(() => setHovered(null), []);

  const openModal = useCallback((loc: Location) => {
    setActiveLocation(loc);
    setImageIndex(0);
    setIsModalOpen(true);
    setHovered(null);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    // Reset active location after modal closes
    setTimeout(() => {
      setActiveLocation(null);
    }, 300);
  }, []);

  const showNextImage = useCallback(() => {
    if (currentImages.length < 2) return;
    setImageIndex((i) => (i + 1) % currentImages.length);
  }, [currentImages.length]);

  const showPrevImage = useCallback(() => {
    if (currentImages.length < 2) return;
    setImageIndex((i) => (i - 1 + currentImages.length) % currentImages.length);
  }, [currentImages.length]);

  // Lock body scroll while modal is open, focus the close button
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
      modalCloseRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  // Escape closes modal, arrow keys navigate gallery
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isModalOpen) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") showNextImage();
      if (e.key === "ArrowLeft") showPrevImage();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen, closeModal, showNextImage, showPrevImage]);

  // Hide tooltip on scroll / resize
  useEffect(() => {
    window.addEventListener("scroll", hideTooltip, { passive: true });
    window.addEventListener("resize", hideTooltip);
    return () => {
      window.removeEventListener("scroll", hideTooltip);
      window.removeEventListener("resize", hideTooltip);
    };
  }, [hideTooltip]);

  return (
    <>
      <style>{`
        .cm-root {
          --mist:        #0b0c13;
          --panel:       #FFFFFF;
          --ink:         #1F2A1C;
          --ink-muted:   #5B6B54;
          --maroon:      #8C1D40;
          --maroon-dark: #6B1631;
          --gold:        #C9A227;
          --line:        #D6DECB;

          --font-display: "Fraunces", serif;
          --font-body:    "Inter", system-ui, sans-serif;
          --font-mono:    "JetBrains Mono", monospace;

          --radius-lg: 20px;
          --radius-sm: 10px;
          --shadow-lg: 0 30px 60px -20px rgba(31, 42, 28, 0.35);

          background: var(--mist);
          color: var(--ink);
          font-family: var(--font-body);
          -webkit-font-smoothing: antialiased;
          min-height: 100%;
        }
        .cm-root * { box-sizing: border-box; }

        .cm-page-header {
          max-width: 1100px;
          margin: 0 auto;
          padding: 48px 24px 24px;
          text-align: center;
        }
        .cm-eyebrow {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--maroon);
          margin-bottom: 10px;
        }
        .cm-page-header h1 {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: clamp(32px, 5vw, 52px);
          margin: 0 0 10px;
          color: var(--ink);
        }
        .cm-subhead {
          font-size: 15px;
          color: var(--ink-muted);
          margin: 0;
        }

        .cm-map-shell {
          max-width: 1400px;
          margin: 0 auto 64px;
          padding: 0 24px;
        }
        .cm-map-frame {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          line-height: 0;
        }
        .cm-map-image {
          display: block;
          width: 100%;
          height: auto;
          user-select: none;
        }

        /* Override BorderGlow styles to work with our map */
        .cm-map-border-glow {
          --card-bg: #0b0c13 !important;
          border: 1px solid var(--line) !important;
          box-shadow: var(--shadow-lg) !important;
        }
        .cm-map-border-glow .border-glow-inner {
          border-radius: 20px !important;
          overflow: hidden !important;
        }

        .cm-marker {
          position: absolute;
          transform: translate(-50%, -50%);
          width: 34px;
          height: 34px;
          padding: 0;
          border: none;
          background: transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          -webkit-tap-highlight-color: transparent;
          z-index: 10;
        }
        .cm-marker-dot {
          position: relative;
          z-index: 2;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--maroon);
          border: 3px solid #fff;
          box-shadow: 0 2px 6px rgba(0,0,0,0.35);
          transition: transform 0.18s ease, background 0.18s ease;
        }
        .cm-marker-pulse {
          position: absolute;
          z-index: 1;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--maroon);
          opacity: 0.55;
          animation: cm-pulse 2.2s ease-out infinite;
        }
        @keyframes cm-pulse {
          0%   { transform: scale(1);   opacity: 0.55; }
          100% { transform: scale(2.8); opacity: 0; }
        }
        .cm-marker:hover .cm-marker-dot,
        .cm-marker:focus-visible .cm-marker-dot,
        .cm-marker.is-active .cm-marker-dot {
          transform: scale(1.25);
          background: var(--gold);
        }
        .cm-marker:focus-visible { outline: none; }
        .cm-marker:focus-visible .cm-marker-dot {
          box-shadow: 0 0 0 4px rgba(140, 29, 64, 0.35), 0 2px 6px rgba(0,0,0,0.35);
        }
        @media (prefers-reduced-motion: reduce) {
          .cm-marker-pulse { animation: none; opacity: 0.25; }
        }

        .cm-tooltip {
          position: fixed;
          z-index: 57.5;
          transform: translate(-50%, calc(-100% - 20px));
          background: var(--ink);
          color: #fff;
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 13px;
          white-space: nowrap;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }
        .cm-tooltip::after {
          content: "";
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          border: 6px solid transparent;
          border-top-color: var(--ink);
        }
        .cm-tooltip-name {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 14px;
        }
        .cm-tooltip-hint {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--gold);
        }

        .cm-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 97.5;
          background: rgba(20, 26, 17, 0.55);
          backdrop-filter: blur(3px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.22s ease;
        }
        .cm-modal-overlay.is-open {
          opacity: 1;
          visibility: visible;
        }
        .cm-modal-card {
          position: relative;
          width: min(760px, 100%);
          max-height: 88vh;
          overflow-y: auto;
          background: var(--panel);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          display: grid;
          grid-template-columns: 1fr 1fr;
          transform: translateY(18px) scale(0.97);
          transition: transform 0.25s ease;
        }
        .cm-modal-overlay.is-open .cm-modal-card {
          transform: translateY(0) scale(1);
        }
        .cm-modal-close {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 2.5;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: none;
          background: rgba(255,255,255,0.9);
          color: var(--ink);
          font-size: 22px;
          line-height: 1;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .cm-modal-close:hover { background: var(--maroon); color: #fff; }

        .cm-modal-media {
          position: relative;
          background: var(--mist);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .cm-modal-media img {
          width: 100%;
          height: auto;
          border-radius: var(--radius-sm);
        }

        .cm-modal-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 2;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: none;
          background: rgba(255,255,255,0.9);
          color: var(--ink);
          font-size: 18px;
          line-height: 1;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .cm-modal-arrow:hover { background: var(--maroon); color: #fff; }
        .cm-modal-arrow.cm-prev { left: 10px; }
        .cm-modal-arrow.cm-next { right: 10px; }

        .cm-modal-dots {
          position: absolute;
          bottom: 10px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          display: flex;
          gap: 6px;
        }
        .cm-modal-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: rgba(31, 42, 28, 0.3);
        }
        .cm-modal-dot.is-active {
          background: var(--maroon);
        }

        .cm-modal-body {
          padding: 36px 32px 32px 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .cm-modal-eyebrow {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--maroon);
        }
        .cm-modal-body h2 {
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 600;
          margin: 0;
          color: var(--ink);
        }
        .cm-modal-body p {
          font-size: 14.5px;
          line-height: 1.6;
          color: var(--ink-muted);
          margin: 0;
        }
        .cm-modal-facts {
          margin: 8px 0 0;
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 8px 14px;
          font-size: 13px;
        }
        .cm-modal-facts dt {
          font-family: var(--font-mono);
          color: var(--gold);
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 0.05em;
          align-self: start;
          padding-top: 2px;
        }
        .cm-modal-facts dd {
          margin: 0;
          color: var(--ink);
        }

        /* SplitText styles */
        .split-parent {
          display: inline-block;
          width: 100%;
        }
        .split-char {
          display: inline-block;
          will-change: transform, opacity;
        }

        @media (max-width: 680px) {
          .cm-modal-card { grid-template-columns: 1fr; max-height: 92vh; }
          .cm-modal-body { padding: 24px 22px 28px; }
          .cm-marker { width: 28px; height: 28px; }
          .cm-marker-dot, .cm-marker-pulse { width: 13px; height: 13px; }
        }
      `}</style>

      <div className="cm-root">
        <header className="cm-page-header">
          <span className="cm-eyebrow">Thapar Institute of Engineering &amp; Technology</span>
          <h1>Campus Map</h1>
          <p className="cm-subhead">Hover a marker for a quick look, click it to open the full record.</p>
        </header>

        <main className="cm-map-shell">
          <BorderGlow
            className="cm-map-border-glow"
            edgeSensitivity={30}
            glowColor="40 80 80"
            backgroundColor="#0b0c13"
            borderRadius={20}
            glowRadius={40}
            glowIntensity={1.0}
            coneSpread={25}
            animated={false}
            colors={['#c084fc', '#f472b6', '#38bdf8']}
            fillOpacity={0.3}
          >
            <div className="cm-map-frame" ref={mapFrameRef}>
              <img
                src="public/campus-map.jpg"
                alt="Thapar Institute campus map"
                className="cm-map-image"
                draggable={false}
              />

              {LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  className={`cm-marker${activeLocation?.id === loc.id && isModalOpen ? " is-active" : ""}`}
                  style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                  aria-haspopup="dialog"
                  aria-label={`${loc.name} — show details`}
                  onMouseEnter={(e) => showTooltip(e, loc)}
                  onMouseLeave={hideTooltip}
                  onFocus={(e) => showTooltip(e, loc)}
                  onBlur={hideTooltip}
                  onClick={() => openModal(loc)}
                >
                  <span className="cm-marker-dot" />
                  <span className="cm-marker-pulse" aria-hidden="true" />
                </button>
              ))}
            </div>
          </BorderGlow>
        </main>

        {/* Hover tooltip */}
        {hovered && (
          <div
            className="cm-tooltip"
            role="status"
            style={{ left: tooltipPos.left, top: tooltipPos.top }}
          >
            <span className="cm-tooltip-name">{hovered.name}</span>
            <span className="cm-tooltip-hint">click for details</span>
          </div>
        )}

        {/* Detail modal */}
        <div
          className={`cm-modal-overlay${isModalOpen ? " is-open" : ""}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="cm-modal-card" role="dialog" aria-modal="true" aria-labelledby="cmModalTitle">
            <button className="cm-modal-close" ref={modalCloseRef} aria-label="Close" onClick={closeModal}>
              &times;
            </button>
            <div className="cm-modal-media">
              <img src={currentImages[imageIndex]} alt={activeLocation?.name ?? ""} />

              {hasGallery && (
                <>
                  <button className="cm-modal-arrow cm-prev" aria-label="Previous image" onClick={showPrevImage}>
                    &#8249;
                  </button>
                  <button className="cm-modal-arrow cm-next" aria-label="Next image" onClick={showNextImage}>
                    &#8250;
                  </button>
                  <div className="cm-modal-dots">
                    {currentImages.map((_, i) => (
                      <span key={i} className={`cm-modal-dot${i === imageIndex ? " is-active" : ""}`} />
                    ))}
                  </div>
                </>
              )}
            </div>
            <div className="cm-modal-body">
              <span className="cm-modal-eyebrow">{activeLocation?.eyebrow ?? ""}</span>
              
              {/* Location name with SplitText effect */}
              <SplitText
                key={activeLocation?.id || 'modal-title'}
                text={activeLocation?.name ?? ""}
                tag="h2"
                className="cm-modal-title"
                textAlign="left"
                delay={30}
                duration={0.8}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 30, rotateX: -10 }}
                to={{ opacity: 1, y: 0, rotateX: 0 }}
                threshold={0.1}
                rootMargin="-50px"
                triggerOnMount={true}
              />
              
              <p>{activeLocation?.description ?? ""}</p>
              <dl className="cm-modal-facts">
                {Object.entries(activeLocation?.facts ?? {}).map(([label, value]) => (
                  <React.Fragment key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}