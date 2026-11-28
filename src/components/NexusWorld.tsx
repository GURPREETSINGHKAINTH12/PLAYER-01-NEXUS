import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Float,
  Sparkles,
  Stars,
  Text,
} from '@react-three/drei'
import type { Group, Mesh } from 'three'
import {
  ArrowUpRight,
  Code2,
  BrainCircuit,
  BookOpen,
  Compass,
  Cpu,
  GraduationCap,
  Trophy,
  UserRound,
  Zap,
} from 'lucide-react'
import './NexusWorld.css'

const destinations = [
  {
    id: 'character',
    number: '01',
    name: 'CHARACTER BASE',
    subtitle: 'IDENTITY & PROFILE',
    description:
      'Meet the developer behind the interface. Explore my background, goals and the story behind GSK.',
    icon: UserRound,
    color: '#55d9ff',
  },
  {
    id: 'skills',
    number: '02',
    name: 'SKILL TREE',
    subtitle: 'TECHNOLOGY & ABILITIES',
    description:
      'Explore my current technical foundations, programming languages and areas of learning.',
    icon: Cpu,
    color: '#a78bfa',
  },
  {
    id: 'missions',
    number: '03',
    name: 'MISSION CONTROL',
    subtitle: 'PROJECTS & BUILDS',
    description:
      'Enter the workshop to discover AI experiments, software projects and things I am building.',
    icon: Zap,
    color: '#54f0c1',
  },
  {
    id: 'achievements',
    number: '04',
    name: 'ACHIEVEMENT VAULT',
    subtitle: 'CERTIFICATES & MILESTONES',
    description:
      'A growing archive of completed learning milestones, certifications and accomplishments.',
    icon: Trophy,
    color: '#ffc66d',
  },
  {
    id: 'academy',
    number: '05',
    name: 'TRAINING ACADEMY',
    subtitle: 'EDUCATION & LEARNING',
    description:
      'Follow my academic journey and the knowledge I am developing along the way.',
    icon: GraduationCap,
    color: '#ff8bc8',
  },
]

function EnergyCore() {
  const coreRef = useRef<Mesh>(null)
  const ringRef = useRef<Mesh>(null)

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35
      coreRef.current.rotation.x += delta * 0.15
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.18
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.7) * 0.045
      coreRef.current.scale.setScalar(pulse)
    }
  })

  return (
    <group position={[0, 1.15, 0]}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.52, 2]} />
        <meshStandardMaterial
          color="#80eaff"
          emissive="#087ba8"
          emissiveIntensity={2.5}
          metalness={0.65}
          roughness={0.2}
          wireframe
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshBasicMaterial color="#e6fbff" />
      </mesh>

      <mesh ref={ringRef} rotation={[0.8, 0.2, 0]}>
        <torusGeometry args={[0.83, 0.018, 12, 100]} />
        <meshBasicMaterial color="#55d9ff" />
      </mesh>

      <pointLight color="#25bfff" intensity={12} distance={5} />
      <Text
        position={[0, -0.95, 0]}
        fontSize={0.2}
        color="#b9edff"
        anchorX="center"
        letterSpacing={0.18}
      >
        GSK CORE
      </Text>
    </group>
  )
}

function Portal({
  index,
  name,
  color,
  onSelect,
}: {
  index: number
  name: string
  color: string
  onSelect: () => void
}) {
  const groupRef = useRef<Group>(null)
  const angle = (index / destinations.length) * Math.PI * 2 - Math.PI / 2
  const radius = 3.35
  const position: [number, number, number] = [
    Math.cos(angle) * radius,
    0.85,
    Math.sin(angle) * radius,
  ]

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += delta * 0.12
      groupRef.current.position.y =
        0.85 + Math.sin(state.clock.elapsedTime * 1.4 + index) * 0.09
    }
  })

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(event) => {
        event.stopPropagation()
        onSelect()
      }}
    >
      <mesh>
        <torusGeometry args={[0.57, 0.055, 16, 64]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2.2}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>

      <mesh>
        <circleGeometry args={[0.48, 48]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, 0, -0.08]}>
        <torusGeometry args={[0.72, 0.012, 8, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.55} />
      </mesh>

      <Text
        position={[0, -0.88, 0.03]}
        fontSize={0.135}
        color="#e5f7ff"
        anchorX="center"
        letterSpacing={0.06}
      >
        {name}
      </Text>

      <pointLight color={color} intensity={1.6} distance={2.4} />
    </group>
  )
}

function WorldScene({
  onSelect,
}: {
  onSelect: (id: string) => void
}) {
  const platformRef = useRef<Mesh>(null)

  useFrame((state) => {
    if (platformRef.current) {
      platformRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.12) * 0.025
    }
  })

  return (
    <>
      <color attach="background" args={['#050914']} />
      <fog attach="fog" args={['#050914', 9, 19]} />

      <ambientLight intensity={0.65} />
      <pointLight position={[0, 7, 2]} color="#348bff" intensity={35} />
      <pointLight position={[-6, 2, -3]} color="#7c4dff" intensity={18} />
      <pointLight position={[6, 2, 3]} color="#00d9ff" intensity={14} />

      <Stars radius={75} depth={45} count={1600} factor={3} fade speed={0.5} />
      <Sparkles
        count={100}
        scale={[10, 5, 10]}
        size={2.2}
        speed={0.25}
        color="#77dfff"
        opacity={0.65}
      />

      <group ref={platformRef}>
        <mesh position={[0, -0.32, 0]}>
          <cylinderGeometry args={[4.65, 4.9, 0.34, 80]} />
          <meshStandardMaterial
            color="#101b31"
            metalness={0.8}
            roughness={0.32}
          />
        </mesh>

        <mesh position={[0, -0.13, 0]}>
          <cylinderGeometry args={[4.25, 4.25, 0.035, 80]} />
          <meshBasicMaterial color="#123b61" wireframe />
        </mesh>

        <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[4.35, 4.42, 96]} />
          <meshBasicMaterial color="#43cfff" />
        </mesh>

        <mesh position={[0, -0.095, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.2, 1.22, 96]} />
          <meshBasicMaterial color="#247cb8" />
        </mesh>

        <EnergyCore />

        {destinations.map((destination, index) => (
          <Portal
            key={destination.id}
            index={index}
            name={destination.name}
            color={destination.color}
            onSelect={() => onSelect(destination.id)}
          />
        ))}
      </group>

      <Float speed={0.7} rotationIntensity={0.12} floatIntensity={0.25}>
        <mesh position={[0, 3.5, -1]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial
            color="#5b9cff"
            emissive="#246dff"
            emissiveIntensity={1.8}
            wireframe
          />
        </mesh>
      </Float>
    </>
  )
}


function CharacterBase() {
  return (
    <div className="character-profile">
      <div className="character-profile-header">
        <div className="character-avatar">
          <span>GSK</span>
          <i />
        </div>

        <div className="character-identity">
          <span className="character-kicker">PLAYER 01 // VERIFIED IDENTITY</span>
          <h3>GURPREET SINGH KAINTH</h3>
          <p>ASPIRING AI DEVELOPER</p>
          <span className="character-online">
            <i /> PROFILE ACTIVE
          </span>
        </div>

        <div className="character-rank">
          <span>PLAYER CLASS</span>
          <strong>DEVELOPER</strong>
          <small>GSK_001</small>
        </div>
      </div>

      <div className="character-bio">
        <span className="character-section-label">01 / PLAYER BIO</span>
        <h4>WHERE IDEAS MEET ENGINEERING.</h4>
        <p>
          I'm Gurpreet Singh Kainth, a Computer Science Engineering student
          passionate about artificial intelligence, software development and
          emerging technologies. I enjoy exploring how technology can turn
          imaginative ideas into practical, real-world applications.
        </p>
        <p>
          My journey is focused on learning, experimenting and building.
          I'm continuously strengthening my programming foundations while
          exploring the possibilities of AI.
        </p>
      </div>

      <div className="character-info-grid">
        <article className="character-info-card">
          <BookOpen size={19} />
          <span>EDUCATION</span>
          <strong>Bachelor of Technology</strong>
          <p>Computer Science & Engineering</p>
        </article>

        <article className="character-info-card">
          <BrainCircuit size={19} />
          <span>MINOR SPECIALIZATION</span>
          <strong>Electronics & Telecommunication</strong>
          <p>Ballarpur Institute of Technology</p>
        </article>
      </div>

      <div className="character-learning">
        <div className="character-learning-heading">
          <span className="character-section-label">02 / CURRENT LEARNING PATH</span>
          <span>2024 — 2028</span>
        </div>

        <div className="character-tags">
          {['C', 'C++', 'Python', 'Java', 'DSA', 'Artificial Intelligence'].map(
            (skill) => (
              <span key={skill}>{skill}</span>
            )
          )}
        </div>
        <p>
          Building programming fundamentals, problem-solving ability and
          practical knowledge of AI and software technologies.
        </p>
      </div>

      <div className="character-links">
        <span className="character-section-label">03 / CONNECT WITH PLAYER 01</span>

        <div className="character-link-list">
          <a href="https://github.com/GURPREETSINGHKAINTH12"
             target="_blank" rel="noreferrer">
            <Code2 size={17} /> GITHUB <ArrowUpRight size={14} />
          </a>

          <a href="https://www.linkedin.com/in/gurpreet-singh-kainth-gsk17/"
             target="_blank" rel="noreferrer">
            <ArrowUpRight size={17} /> LINKEDIN <ArrowUpRight size={14} />
          </a>

          <a href="https://leetcode.com/u/Gurpreet_Singh_Kainth/"
             target="_blank" rel="noreferrer">
            <Code2 size={17} /> LEETCODE <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div className="character-profile-footer">
        <span>IDENTITY: GSK_001</span>
        <span>WHERE IMAGINATION GAINS ITS REALITY.</span>
      </div>
    </div>
  )
}


const skillCategories = [
  { id: 'programming', name: 'PROGRAMMING', icon: Code2 },
  { id: 'core', name: 'CORE CS', icon: Cpu },
  { id: 'ai', name: 'AI & TECHNOLOGY', icon: BrainCircuit },
  { id: 'development', name: 'DEVELOPMENT', icon: BookOpen },
]

const skillData = [
  {
    id: 'c',
    category: 'programming',
    name: 'C',
    stage: 'FOUNDATION',
    description: 'Fundamental knowledge of C programming, syntax, control structures and basic programming concepts.',
    focus: 'Strengthening programming fundamentals.',
  },
  {
    id: 'cpp',
    category: 'programming',
    name: 'C++',
    stage: 'FOUNDATION',
    description: 'Basic knowledge of C++ and object-oriented programming concepts.',
    focus: 'Building stronger programming foundations.',
  },
  {
    id: 'python',
    category: 'programming',
    name: 'PYTHON',
    stage: 'FOUNDATION',
    description: 'Basic Python programming knowledge, including syntax, functions and fundamental concepts.',
    focus: 'Exploring practical applications and AI development.',
  },
  {
    id: 'java',
    category: 'programming',
    name: 'JAVA',
    stage: 'FOUNDATION',
    description: 'Basic knowledge of Java programming and object-oriented concepts.',
    focus: 'Continuing to develop programming skills.',
  },
  {
    id: 'dsa',
    category: 'core',
    name: 'DATA STRUCTURES & ALGORITHMS',
    stage: 'BUILDING',
    description: 'Developing an understanding of data structures, algorithms and problem-solving techniques.',
    focus: 'Improving logical thinking and problem-solving.',
  },
  {
    id: 'cse',
    category: 'core',
    name: 'CORE COMPUTER SCIENCE',
    stage: 'FOUNDATION',
    description: 'Academic foundations across essential computer science concepts.',
    focus: 'Connecting theoretical concepts with practical applications.',
  },
  {
    id: 'ai',
    category: 'ai',
    name: 'ARTIFICIAL INTELLIGENCE',
    stage: 'EXPLORING',
    description: 'Exploring artificial intelligence, its applications and the technologies used to build intelligent systems.',
    focus: 'Learning AI concepts and developing practical projects.',
  },
  {
    id: 'problem-solving',
    category: 'development',
    name: 'PROBLEM SOLVING',
    stage: 'BUILDING',
    description: 'Developing analytical thinking and structured approaches to programming problems.',
    focus: 'Practising logical reasoning and algorithmic thinking.',
  },
  {
    id: 'software',
    category: 'development',
    name: 'SOFTWARE DEVELOPMENT',
    stage: 'EXPLORING',
    description: 'Exploring software development through personal projects and practical experimentation.',
    focus: 'Turning ideas into functional applications.',
  },
]

function SkillTree() {
  const [activeCategory, setActiveCategory] = useState('programming')
  const [selectedSkillId, setSelectedSkillId] = useState('python')

  const visibleSkills = skillData.filter(
    (skill) => skill.category === activeCategory
  )

  const selectedSkill =
    skillData.find((skill) => skill.id === selectedSkillId) ??
    skillData[2]

  const selectCategory = (category: string) => {
    setActiveCategory(category)
    const firstSkill = skillData.find(
      (skill) => skill.category === category
    )
    if (firstSkill) setSelectedSkillId(firstSkill.id)
  }

  return (
    <div className="skill-tree">
      <div className="skill-tree-heading">
        <div>
          <span className="character-section-label">
            01 / ABILITY DATABASE
          </span>
          <h3>SKILLS & <span>TECHNOLOGIES.</span></h3>
          <p>
            Every skill is part of the journey. Select an ability to explore
            its current learning stage and focus.
          </p>
        </div>
        <div className="skill-tree-index">
          <BrainCircuit size={25} />
          <span>GSK // SKILL MATRIX</span>
          <strong>09 ABILITIES</strong>
        </div>
      </div>

      <div className="skill-category-list" aria-label="Skill categories">
        {skillCategories.map((category) => {
          const Icon = category.icon
          const active = activeCategory === category.id

          return (
            <button
              type="button"
              key={category.id}
              className={`skill-category-button ${active ? 'skill-category-active' : ''}`}
              onClick={() => selectCategory(category.id)}
              aria-pressed={active}
            >
              <Icon size={17} />
              <span>{category.name}</span>
            </button>
          )
        })}
      </div>

      <div className="skill-tree-content">
        <div className="skill-node-area">
          <div className="skill-node-heading">
            <span>SELECT AN ABILITY</span>
            <span>{visibleSkills.length} NODES AVAILABLE</span>
          </div>

          <div className="skill-node-grid">
            {visibleSkills.map((skill, index) => (
              <button
                type="button"
                key={skill.id}
                className={`skill-node ${selectedSkillId === skill.id ? 'skill-node-active' : ''}`}
                onClick={() => setSelectedSkillId(skill.id)}
                aria-pressed={selectedSkillId === skill.id}
              >
                <span className="skill-node-number">
                  NODE 0{index + 1}
                </span>
                <span className="skill-node-name">{skill.name}</span>
                <span className="skill-node-stage">{skill.stage}</span>
              </button>
            ))}
          </div>
        </div>

        <article className="skill-detail-panel" aria-live="polite">
          <span className="character-section-label">
            02 / ABILITY INTEL
          </span>
          <div className="skill-detail-symbol">
            <Cpu size={27} />
          </div>
          <span className="skill-detail-label">SELECTED ABILITY</span>
          <h4>{selectedSkill.name}</h4>
          <span className={`skill-stage-badge skill-stage-${selectedSkill.stage.toLowerCase()}`}>
            {selectedSkill.stage}
          </span>
          <p>{selectedSkill.description}</p>

          <div className="skill-focus">
            <span>CURRENT FOCUS</span>
            <strong>{selectedSkill.focus}</strong>
          </div>

          <div className="skill-detail-footer">
            <span>PLAYER: GSK_001</span>
            <span>LEARNING IN PROGRESS</span>
          </div>
        </article>
      </div>

      <div className="skill-tree-footer">
        <span><i /> KNOWLEDGE IS A WORK IN PROGRESS</span>
        <span>LEARN // BUILD // EVOLVE</span>
      </div>
    </div>
  )
}


const missions = [
  {
    id: 'fateh',
    number: '01',
    name: 'FATEH AI SYSTEM',
    classification: 'PERSONAL AI ASSISTANT',
    status: 'IN DEVELOPMENT',
    statusType: 'development',
    icon: BrainCircuit,
    color: '#55d9ff',
    summary: 'A local-first personal AI assistant designed to bring conversation, voice and desktop productivity together.',
    description: 'FATEH is being developed as a desktop AI system with a local language model, a Python backend and a modern interactive interface. The goal is to create a useful assistant while keeping local execution at the centre of the experience.',
    features: [
      'Local LLM integration through Ollama',
      'FastAPI backend and SQLite conversation storage',
      'Voice transcription with faster-whisper',
      'Piper text-to-speech integration',
      'React interface with an Electron desktop shell',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'Electron', 'Ollama', 'SQLite'],
    note: 'Core chat, transcription and desktop integration milestones have been tested. Further voice and assistant capabilities remain under development.',
  },
  {
    id: 'waterwatch',
    number: '02',
    name: 'WATERWATCH AI',
    classification: 'AI CAPSTONE PROJECT',
    status: 'PLANNING',
    statusType: 'planning',
    icon: Cpu,
    color: '#54f0c1',
    summary: 'A dataset-driven AI project focused on water-related analysis and insights.',
    description: 'WaterWatch AI is a planned academic capstone exploring how data and artificial intelligence can help analyse water-related challenges. The project direction is dataset-based, without depending on physical sensors or IoT hardware.',
    features: [
      'Dataset-driven project direction',
      'AI-based analysis approach',
      'English and Hindi language support as a project goal',
      'Academic capstone development',
    ],
    technologies: ['Python', 'Artificial Intelligence', 'Data Analysis'],
    note: 'Project concept selected. Dataset selection, implementation and evaluation are still to be completed.',
  },
  {
    id: 'nexus',
    number: '03',
    name: 'PLAYER 01: NEXUS',
    classification: 'INTERACTIVE DEVELOPER PORTFOLIO',
    status: 'IN DEVELOPMENT',
    statusType: 'development',
    icon: Code2,
    color: '#a78bfa',
    summary: 'A neo-retro interactive portfolio that turns a developer journey into an explorable digital world.',
    description: 'NEXUS combines a cinematic 3D-inspired environment with a recruiter-friendly interface. Visitors can explore profile information, technical foundations and project missions through five interactive destinations.',
    features: [
      'Interactive 3D world with five destination portals',
      'Deferred loading for the 3D experience',
      'Character Base profile and education panel',
      'Interactive Skill Tree with selectable abilities',
      'Responsive desktop and mobile layouts',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Three.js', 'React Three Fiber', 'Drei', 'Lucide'],
    note: 'The 3D world, Character Base and Skill Tree are implemented and tested. Mission Control and the remaining destinations are being developed.',
  },
]

function MissionControl() {
  const [selectedMissionId, setSelectedMissionId] = useState('fateh')

  const selectedMission =
    missions.find((mission) => mission.id === selectedMissionId) ??
    missions[0]

  const MissionIcon = selectedMission.icon

  return (
    <div className="mission-control">
      <div className="mission-control-heading">
        <div>
          <span className="character-section-label">
            01 / ACTIVE OPERATIONS
          </span>
          <h3>PROJECT <span>MISSIONS.</span></h3>
          <p>
            Explore the ideas, experiments and applications taking shape
            inside the GSK development universe.
          </p>
        </div>

        <div className="mission-control-index">
          <Zap size={25} />
          <span>GSK // MISSION LOG</span>
          <strong>03 PROJECT FILES</strong>
        </div>
      </div>

      <div className="mission-card-grid">
        {missions.map((mission) => {
          const Icon = mission.icon
          const active = selectedMissionId === mission.id

          return (
            <button
              type="button"
              key={mission.id}
              className={`mission-card ${active ? 'mission-card-active' : ''}`}
              onClick={() => setSelectedMissionId(mission.id)}
              style={{ '--mission-color': mission.color } as CSSProperties}
              aria-pressed={active}
            >
              <div className="mission-card-top">
                <span>MISSION {mission.number}</span>
                <Icon size={21} />
              </div>

              <div className="mission-card-copy">
                <span>{mission.classification}</span>
                <strong>{mission.name}</strong>
                <p>{mission.summary}</p>
              </div>

              <div className="mission-card-bottom">
                <span className={`mission-status mission-status-${mission.statusType}`}>
                  <i /> {mission.status}
                </span>
                <ArrowUpRight size={17} />
              </div>
            </button>
          )
        })}
      </div>

      <article
        className="mission-briefing"
        style={{ '--mission-color': selectedMission.color } as CSSProperties}
        aria-live="polite"
      >
        <div className="mission-briefing-header">
          <div>
            <span className="character-section-label">
              02 / MISSION INTELLIGENCE
            </span>
            <span className="mission-briefing-number">
              FILE GSK-{selectedMission.number}
            </span>
          </div>
          <span className={`mission-status mission-status-${selectedMission.statusType}`}>
            <i /> {selectedMission.status}
          </span>
        </div>

        <div className="mission-briefing-title">
          <div className="mission-briefing-icon">
            <MissionIcon size={29} />
          </div>
          <div>
            <span>{selectedMission.classification}</span>
            <h4>{selectedMission.name}</h4>
          </div>
        </div>

        <p className="mission-briefing-description">
          {selectedMission.description}
        </p>

        <div className="mission-briefing-columns">
          <div className="mission-feature-list">
            <span className="mission-subheading">MISSION OBJECTIVES</span>
            {selectedMission.features.map((feature) => (
              <div className="mission-feature" key={feature}>
                <span><i /></span>
                <p>{feature}</p>
              </div>
            ))}
          </div>

          <div className="mission-tech-list">
            <span className="mission-subheading">TECHNOLOGY LOADOUT</span>
            <div className="mission-tech-tags">
              {selectedMission.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="mission-development-note">
          <span>DEVELOPMENT LOG</span>
          <p>{selectedMission.note}</p>
        </div>

        <div className="mission-briefing-footer">
          <span>DEVELOPER: GSK_001</span>
          <span>SOURCE REPOSITORY: NOT CONNECTED</span>
        </div>
      </article>

      <div className="mission-control-footer">
        <span><i /> PROJECT INTELLIGENCE DATABASE</span>
        <span>IMAGINE // ENGINEER // BUILD</span>
      </div>
    </div>
  )
}


function AchievementVault() {
  const credentials = [
    {
      id: 'smarted-ai',
      number: '01',
      category: 'INTERNSHIP // AI DEVELOPMENT',
      title: 'Artificial Intelligence Internship',
      issuer: 'SmartED Innovations',
      date: '04 NOV 2026',
      icon: BrainCircuit,
      featured: true,
      description: 'Practical AI internship involving AI chatbot development, Python programming and the use of AI tools.',
      evidence: [
        { label: 'INTERNSHIP CERTIFICATE', file: 'smarted-ai-internship.pdf' },
        { label: 'AI COURSE CERTIFICATE', file: 'smarted-ai-course.pdf' },
      ],
    },
    {
      id: 'cisco-modern-ai',
      number: '02',
      category: 'ARTIFICIAL INTELLIGENCE',
      title: 'Introduction to Modern AI',
      issuer: 'Cisco Networking Academy',
      date: '05 OCT 2026',
      icon: BrainCircuit,
      description: 'AI and machine learning foundations, LLMs, chatbots, multimodal prompting and using tools with language models.',
      evidence: [{ label: 'VIEW CERTIFICATE', file: 'cisco-introduction-to-modern-ai.pdf' }],
    },
    {
      id: 'ibm-ai',
      number: '03',
      category: 'ARTIFICIAL INTELLIGENCE',
      title: 'AI Fundamentals: Foundations for Understanding AI',
      issuer: 'IBM SkillsBuild',
      date: '30 AUG 2026',
      icon: Cpu,
      description: 'A foundational AI learning credential from IBM SkillsBuild.',
      evidence: [{ label: 'VIEW CERTIFICATE', file: 'ibm-ai-fundamentals.pdf' }],
      verify: 'https://www.credly.com/go/JwcmVSRg',
    },
    {
      id: 'cisco-data',
      number: '04',
      category: 'DATA & ANALYTICS',
      title: 'Data Analytics Essentials',
      issuer: 'Cisco Networking Academy',
      date: '10 SEP 2026',
      icon: BookOpen,
      description: 'Hands-on learning in data formats and acquisition, data preparation, basic statistics, Excel, SQL and Tableau.',
      evidence: [{ label: 'VIEW CERTIFICATE', file: 'cisco-data-analytics-essentials.pdf' }],
    },
    {
      id: 'tata-genai',
      number: '05',
      category: 'PRACTICAL JOB SIMULATION',
      title: 'GenAI Powered Data Analytics',
      issuer: 'Tata · Forage',
      date: '02 OCT 2026',
      icon: Code2,
      description: 'Practical tasks in exploratory data analysis, risk profiling, AI-based delinquency prediction and business reporting.',
      evidence: [{ label: 'VIEW CERTIFICATE', file: 'tata-genai-data-analytics.pdf' }],
    },
    {
      id: 'python-fullstack',
      number: '06',
      category: 'INTERNSHIP // SOFTWARE DEVELOPMENT',
      title: 'Python Full Stack Developer',
      issuer: 'Internship programme',
      date: '10 NOV 2026',
      icon: Code2,
      description: 'Completed an eight-week programme covering Python, Django, SQL, HTML, CSS, JavaScript, jQuery and Git.',
      evidence: [{ label: 'VIEW CERTIFICATE', file: 'python-full-stack-internship.pdf' }],
    },
  ]

  return (
    <div className="achievement-vault">
      <div className="achievement-vault-heading">
        <div>
          <span className="character-section-label">01 / VERIFIED PROGRESS</span>
          <h3>ACHIEVEMENT <span>VAULT.</span></h3>
          <p>A curated record of technical learning, practical experience and milestones.</p>
        </div>
        <div className="achievement-vault-index">
          <Trophy size={25} />
          <span>GSK // CREDENTIAL ARCHIVE</span>
          <strong>06 FEATURED RECORDS</strong>
        </div>
      </div>

      <div className="achievement-grid">
        {credentials.map((credential) => {
          const Icon = credential.icon
          return (
            <article
              className={`achievement-card ${credential.featured ? 'achievement-card-featured' : ''}`}
              key={credential.id}
            >
              <div className="achievement-card-top">
                <span>RECORD {credential.number}</span>
                <Icon size={22} />
              </div>
              <span className="achievement-category">{credential.category}</span>
              <h4>{credential.title}</h4>
              <div className="achievement-issuer">{credential.issuer}</div>
              <p>{credential.description}</p>
              <div className="achievement-card-bottom">
                <span>{credential.date}</span>
                <div className="achievement-links">
                  {credential.evidence.map((item) => (
                    <a href={`/certificates/${item.file}`} target="_blank" rel="noreferrer" key={item.file}>
                      {item.label} <ArrowUpRight size={14} />
                    </a>
                  ))}
                  {credential.verify && (
                    <a href={credential.verify} target="_blank" rel="noreferrer">
                      VERIFY <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="achievement-vault-note">
        <Trophy size={18} />
        <p>Selected for relevance to AI development, data analytics and software engineering. Additional credentials are kept outside this featured collection.</p>
      </div>
    </div>
  )
}


function TrainingAcademy() {
  const education = [
    {
      number: '01',
      stage: 'SECONDARY EDUCATION',
      qualification: 'SSC',
      institution: 'Dilasagram Convent High School',
      location: 'Ballarpur, Maharashtra',
      year: '2022',
      icon: BookOpen,
      color: '#55d9ff',
    },
    {
      number: '02',
      stage: 'HIGHER SECONDARY EDUCATION',
      qualification: 'HSC // SCIENCE',
      institution: 'Inspire Jr. College Of Science',
      location: 'Chandrapur, Maharashtra',
      year: '2024',
      icon: GraduationCap,
      color: '#a78bfa',
    },
    {
      number: '03',
      stage: 'UNDERGRADUATE EDUCATION',
      qualification: 'B.TECH // COMPUTER SCIENCE & ENGINEERING',
      institution: 'Ballarpur Institute of Technology',
      location: 'Ballarpur, Maharashtra',
      year: '2024 — 2028',
      icon: Cpu,
      color: '#ff8bc8',
      current: true,
    },
  ]

  const learningAreas = [
    {
      icon: Code2,
      title: 'PROGRAMMING FOUNDATIONS',
      detail: 'C, C++, Python and Java',
    },
    {
      icon: BrainCircuit,
      title: 'COMPUTER SCIENCE',
      detail: 'Data Structures, Algorithms and core CS concepts',
    },
    {
      icon: Cpu,
      title: 'AI EXPLORATION',
      detail: 'Exploring Artificial Intelligence and practical applications',
    },
    {
      icon: Zap,
      title: 'BUILD & EXPERIMENT',
      detail: 'Applying knowledge through personal software projects',
    },
  ]

  return (
    <div className="training-academy">
      <div className="academy-header">
        <div>
          <span className="character-section-label">05 / THE LEARNING JOURNEY</span>
          <h3>TRAINING <span>ACADEMY.</span></h3>
          <p>
            Every skill has a starting point. This is the academic journey
            behind PLAYER 01.
          </p>
        </div>
        <div className="academy-current-status">
          <GraduationCap size={27} />
          <span>PLAYER STATUS</span>
          <strong>UNDERGRADUATE</strong>
        </div>
      </div>

      <div className="academy-degree-card">
        <div className="academy-degree-top">
          <span>01 // CURRENT PROGRAM</span>
          <span className="academy-live"><i /> IN PROGRESS</span>
        </div>
        <GraduationCap className="academy-degree-icon" size={34} />
        <h4>Bachelor of Technology</h4>
        <p className="academy-degree-branch">
          Computer Science &amp; Engineering
        </p>
        <p className="academy-degree-minor">
          Minor: Electronics &amp; Telecommunication
        </p>
        <div className="academy-degree-footer">
          <span>Ballarpur Institute of Technology</span>
          <strong>2024 — 2028</strong>
        </div>
      </div>

      <div className="academy-subheading">
        <span>02 / EDUCATION TIMELINE</span>
        <span>PAST → PRESENT</span>
      </div>

      <div className="academy-timeline">
        {education.map((record) => {
          const Icon = record.icon
          return (
            <article className="academy-record" key={record.number}>
              <div
                className="academy-record-icon"
                style={{ color: record.color, borderColor: `${record.color}66` }}
              >
                <Icon size={21} />
              </div>
              <div className="academy-record-content">
                <span className="academy-record-stage">{record.stage}</span>
                <h4>{record.qualification}</h4>
                <strong>{record.institution}</strong>
                <span className="academy-record-location">{record.location}</span>
              </div>
              <div className="academy-record-year">
                {record.current && <span>CURRENT</span>}
                <strong>{record.year}</strong>
              </div>
            </article>
          )
        })}
      </div>

      <div className="academy-subheading">
        <span>03 / LEARNING DIRECTIVES</span>
        <span>CONTINUOUS DEVELOPMENT</span>
      </div>

      <div className="academy-learning-grid">
        {learningAreas.map((area) => {
          const Icon = area.icon
          return (
            <article className="academy-learning-card" key={area.title}>
              <Icon size={21} />
              <h4>{area.title}</h4>
              <p>{area.detail}</p>
            </article>
          )
        })}
      </div>

      <div className="academy-footer-note">
        <BookOpen size={19} />
        <p>
          The journey is ongoing. Learning, experimenting and building
          remain part of the mission.
        </p>
      </div>
    </div>
  )
}

export default function NexusWorld() {
  const [selectedId, setSelectedId] = useState('missions')
  const selected =
    destinations.find((destination) => destination.id === selectedId) ??
    destinations[2]
  const SelectedIcon = selected.icon

  const selectDestination = (id: string) => {
    setSelectedId(id)
  }

  return (
    <section className="nexus-world">
      <div className="world-heading">
        <div>
          <span className="world-kicker">
            <Compass size={14} />
            NEXUS EXPLORATION ZONE
          </span>
          <h2>
            CHOOSE YOUR <span>DESTINATION.</span>
          </h2>
          <p>
            Five gateways. One developer journey. Select a portal to explore.
          </p>
        </div>

        <div className="world-coordinates">
          <span>WORLD STATUS</span>
          <strong><i /> EXPLORATION ACTIVE</strong>
        </div>
      </div>

      <div className="world-stage">
        <div className="world-stage-label">
          <span>SECTOR 001 / CENTRAL NEXUS</span>
          <span>3D ENVIRONMENT // INTERACTIVE</span>
        </div>

        <Canvas
          camera={{ position: [0, 6.2, 10.8], fov: 43 }}
          dpr={[1, 1.6]}
          gl={{ antialias: true, alpha: false }}
        >
          <WorldScene onSelect={selectDestination} />
        </Canvas>

        <div className="world-stage-footer">
          <span>GSK // PLAYER 01</span>
          <span>SELECT A GATEWAY TO BEGIN</span>
        </div>
      </div>

      <div className="world-destinations" aria-label="World destinations">
        {destinations.map((destination) => {
          const Icon = destination.icon
          const active = selectedId === destination.id

          return (
            <button
              type="button"
              key={destination.id}
              className={`destination-button ${active ? 'destination-active' : ''}`}
              onClick={() => selectDestination(destination.id)}
              style={{ '--destination-color': destination.color } as CSSProperties}
              aria-pressed={active}
            >
              <span className="destination-number">{destination.number}</span>
              <Icon size={19} />
              <span className="destination-name">{destination.name}</span>
              <ArrowUpRight size={14} className="destination-arrow" />
            </button>
          )
        })}
      </div>

      <div className="destination-details" aria-live="polite">
        <div
          className="destination-detail-icon"
          style={{ color: selected.color, borderColor: `${selected.color}66` }}
        >
          <SelectedIcon size={23} />
        </div>

        <div className="destination-detail-copy">
          <span>{selected.number} / {selected.subtitle}</span>
          <h3>{selected.name}</h3>
          <p>{selected.description}</p>
        </div>

        <span className="destination-detail-status">
          <i /> DESTINATION SELECTED
        </span>
      </div>

      {selectedId === 'character' && <CharacterBase />}
      {selectedId === 'skills' && <SkillTree />}
      {selectedId === 'missions' && <MissionControl />}
      {selectedId === 'achievements' && <AchievementVault />}
      {selectedId === 'academy' && <TrainingAcademy />}

      <p className="world-note">
        TIP: Select a glowing portal in the 3D world or use the destination
        controls below it.
      </p>
    </section>
  )
}
