export type RoomId = 'inicio' | 'associacao' | 'equipe' | 'cuidados' | 'participar';

export interface CameraPose {
  position: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}

export interface SkyPalette {
  zenith: string;
  horizon: string;
  sunGlow: string;
  waterTint: string;
  fogColor: string;
}

export interface RoomChapter {
  id: RoomId;
  indexLabel: string;
  navLabel: string;
  eyebrow: string;
  titlePrefix: string;
  titleItalic: string;
  subtitle: string;
  camera: CameraPose;
  palette: SkyPalette;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  badge: string;
  specialty: string;
  quote: string;
  focusAreas: string[];
  portraitUrl: string;
  officialCardUrl: string;
  accentColor: string;
}

export interface CarePillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
}

export const ROOM_CHAPTERS: RoomChapter[] = [
  {
    id: 'inicio',
    indexLabel: '01',
    navLabel: 'Santuário',
    eyebrow: 'Arcoverde · Pernambuco',
    titlePrefix: 'Um santuário de',
    titleItalic: 'acolhimento, ciência e leveza',
    subtitle:
      'Associação de Fibromialgia de Arcoverde — conectando associados, profissionais dedicados e informação de qualidade para transformar a dor invisível em cuidado real.',
    camera: {
      position: [0.0, 2.35, 13.6],
      lookAt: [0.0, 2.15, -3.5],
      fov: 46,
    },
    palette: {
      zenith: '#cfc0e6',
      horizon: '#f7e4df',
      sunGlow: '#ffdcb8',
      waterTint: '#b8a5cf',
      fogColor: '#ebd9e4',
    },
  },
  {
    id: 'associacao',
    indexLabel: '02',
    navLabel: 'A Associação',
    eyebrow: 'Nossa Missão & Raízes',
    titlePrefix: 'Do Sertão do Moxotó,',
    titleItalic: 'voz e cuidado para quem sente',
    subtitle:
      'Nascida em Arcoverde, a Associação reúne pessoas com fibromialgia, familiares e especialistas para construir uma rede humana de acolhimento, orientação e conquista de direitos.',
    camera: {
      position: [-4.15, 2.05, 5.4],
      lookAt: [0.6, 2.05, -0.4],
      fov: 44,
    },
    palette: {
      zenith: '#bfb0df',
      horizon: '#f5dfd8',
      sunGlow: '#f9cfa9',
      waterTint: '#aa97c7',
      fogColor: '#e6d3e1',
    },
  },
  {
    id: 'equipe',
    indexLabel: '03',
    navLabel: 'Equipe Oficial',
    eyebrow: 'Profissionais Credenciados',
    titlePrefix: 'Cuidado multidisciplinar',
    titleItalic: 'com quem caminha junto',
    subtitle:
      'Conheça os profissionais oficiais que apoiam a Associação de Fibromialgia de Arcoverde com orientações, acompanhamentos e ações voltadas à qualidade de vida dos associados.',
    camera: {
      position: [3.95, 2.25, 4.9],
      lookAt: [-0.2, 2.25, -1.2],
      fov: 44,
    },
    palette: {
      zenith: '#b4a3d8',
      horizon: '#f0daf0',
      sunGlow: '#f5d2be',
      waterTint: '#9f8cc0',
      fogColor: '#dfd0e8',
    },
  },
  {
    id: 'cuidados',
    indexLabel: '04',
    navLabel: 'Caminhos',
    eyebrow: 'Degraus de Bem-Estar',
    titlePrefix: 'Cada degrau importa',
    titleItalic: 'na jornada contra a dor crônica',
    subtitle:
      'O manejo da fibromialgia exige escuta, movimento adaptado, alimentação consciente e apoio comunitário — um passo de cada vez, no seu ritmo.',
    camera: {
      position: [0.15, 2.65, -0.6],
      lookAt: [0.0, 3.65, -13.5],
      fov: 46,
    },
    palette: {
      zenith: '#a89bd4',
      horizon: '#f5e2d5',
      sunGlow: '#ffe0b5',
      waterTint: '#9b8bb8',
      fogColor: '#e5d4e0',
    },
  },
  {
    id: 'participar',
    indexLabel: '05',
    navLabel: 'Faça Parte',
    eyebrow: 'Rede de Apoio em Arcoverde',
    titlePrefix: 'Você não precisa',
    titleItalic: 'atravessar esse caminho só',
    subtitle:
      'Associe-se, participe das ações presenciais e rodas de acolhimento em Arcoverde ou torne-se um profissional parceiro da nossa causa.',
    camera: {
      position: [-2.6, 4.45, 9.8],
      lookAt: [0.0, 1.85, -2.5],
      fov: 48,
    },
    palette: {
      zenith: '#9c8ac9',
      horizon: '#f4d9cf',
      sunGlow: '#ffd4a3',
      waterTint: '#8e7cab',
      fogColor: '#decad9',
    },
  },
];

export const DEVELOPER_CREDIT = {
  name: 'Angelo Araujo',
  label: 'Dev',
  url: 'https://angeloriano.github.io/angelo-araujo-portfolio/',
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'dra-roberta-lima',
    name: 'Dra. Roberta Lima',
    role: 'Fisioterapeuta Oficial',
    badge: 'Fisioterapia · Acompanhamento',
    specialty: 'Fisioterapia e Reabilitação Funcional',
    quote:
      'A Associação de Fibromialgia de Arcoverde tem a alegria de apresentar a Dra. Roberta Lima como nossa Fisioterapeuta Oficial, que estará contribuindo com orientações, acompanhamentos e ações de cuidado voltadas à qualidade de vida dos nossos associados.',
    focusAreas: [
      'Orientações posturais e alívio de pontos dolorosos',
      'Movimento terapêutico gradual e seguro',
      'Ações educativas e acompanhamento aos associados',
    ],
    portraitUrl: './images/roberta-portrait.jpg',
    officialCardUrl: './images/roberta-card.jpg',
    accentColor: '#6b2fb5',
  },
  {
    id: 'dr-mozart',
    name: 'Dr. Mozart',
    role: 'Nutricionista Oficial',
    badge: 'Nutrição · Bem-Estar',
    specialty: 'Nutrição Clínica e Qualidade de Vida',
    quote:
      'Cuidando da saúde, do bem-estar e da qualidade de vida das pessoas com Fibromialgia — apoiando nossos associados em Arcoverde com orientação nutricional acolhedora e baseada em evidências.',
    focusAreas: [
      'Estratégias alimentares anti-inflamatórias',
      'Suporte à energia, sono e saúde intestinal',
      'Orientação nutricional integrada ao tratamento',
    ],
    portraitUrl: './images/mozart-portrait.jpg',
    officialCardUrl: './images/mozart-card.jpg',
    accentColor: '#2c7a4b',
  },
  {
    id: 'dra-ana-paula-tenorio',
    name: 'Dra. Ana Paula Tenório',
    role: 'Psicóloga Oficial',
    badge: 'Psicologia · Saúde Emocional',
    specialty: 'Psicologia Clínica e Acolhimento',
    quote:
      'Psicóloga Oficial da Associação de Fibromialgia de Arcoverde — oferecendo escuta qualificada, acolhimento emocional e suporte psicológico para o enfrentamento diário da dor crônica.',
    focusAreas: [
      'Manejo emocional do estresse, ansiedade e fadiga',
      'Estratégias psicológicas de enfrentamento à dor',
      'Fortalecimento da autoestima e do bem-estar',
    ],
    portraitUrl: './images/ana-paula-portrait.jpg',
    officialCardUrl: './images/ana-paula-card.jpg',
    accentColor: '#7b3fe4',
  },
  {
    id: 'dr-cazuza',
    name: 'Dr. Cazuza',
    role: 'Psicanalista Oficial',
    badge: 'Psicanálise · Escuta Profunda',
    specialty: 'Psicanálise e Cuidado Subjetivo',
    quote:
      'Psicanalista Oficial da Associação de Fibromialgia de Arcoverde — acolhendo a dimensão subjetiva da dor e promovendo espaço de fala e cuidado integral aos associados.',
    focusAreas: [
      'Escuta psicanalítica sensível à dor invisível',
      'Elaboração emocional de sobrecargas e vivências',
      'Apoio contínuo aos associados em Arcoverde',
    ],
    portraitUrl: './images/cazuza-portrait.jpg',
    officialCardUrl: './images/cazuza-card.jpg',
    accentColor: '#5c2d91',
  },
  {
    id: 'larissa-vidal',
    name: 'Larissa Vidal',
    role: 'Profissional Parceira',
    badge: 'Fisioterapia Ortofuncional · Parceria',
    specialty: 'Fisioterapeuta Ortofuncional',
    quote:
      'Fisioterapeuta Ortofuncional, atuando no cuidado da dor, na melhora da funcionalidade, postura, mobilidade e qualidade de vida das pessoas com Fibromialgia.',
    focusAreas: [
      'Cuidado direcionado da dor musculoesquelética',
      'Melhora da funcionalidade, postura e mobilidade',
      'Apoio à qualidade de vida de pessoas com fibromialgia',
    ],
    portraitUrl: './images/larissa-portrait.jpg',
    officialCardUrl: './images/larissa-card.jpg',
    accentColor: '#6b2fb5',
  },
];

export const CARE_PILLARS: CarePillar[] = [
  {
    number: '01',
    title: 'Fisioterapia & Ortofuncional',
    subtitle: 'Dra. Roberta Lima & Larissa Vidal',
    description:
      'Alongamentos assistidos, alinhamento postural, funcionalidade, mobilidade e exercícios progressivos que respeitam os limites individuais.',
    tag: 'Corpo em Equilíbrio',
  },
  {
    number: '02',
    title: 'Nutrição Anti-Inflamatória',
    subtitle: 'Com Dr. Mozart',
    description:
      'Escolhas alimentares pensadas para modular processos inflamatórios, reduzir o cansaço persistente e favorecer o bem-estar diário.',
    tag: 'Vitalidade',
  },
  {
    number: '03',
    title: 'Psicologia, Psicanálise & Escuta',
    subtitle: 'Dra. Ana Paula Tenório & Dr. Cazuza',
    description:
      'Acolhimento psicológico e psicanalítico, rodas de conversa e escuta sem julgamentos para cuidar da saúde emocional de quem sente.',
    tag: 'Saúde Mental',
  },
  {
    number: '04',
    title: 'Informação & Direitos',
    subtitle: 'Associação Arcoverde',
    description:
      'Campanhas em Arcoverde, orientação sobre direitos da pessoa com fibromialgia e combate ao preconceito contra dores crônicas.',
    tag: 'Dignidade',
  },
];
