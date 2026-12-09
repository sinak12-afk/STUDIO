export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  accent: 'primary' | 'secondary';
  image: string;
  alt: string;
}

export type PortfolioCategory =
  | 'all'
  | 'films'
  | 'photography'
  | 'motion'
  | 'animation'
  | 'commercials'
  | 'social';

export interface PortfolioItem {
  id: string;
  title: string;
  kicker: string;
  servicesLabel: string;
  primaryService: string;
  description: string;
  extendedNotes: string;
  categories: Exclude<PortfolioCategory, 'all'>[];
  image: string;
  alt: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface WhyUsItem {
  title: string;
  icon: string;
  accent: 'primary' | 'secondary';
}

export const STUDIO_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrA2HxSUrezNDWg_s9yRXO8lC3Y07mM2D0i_EP-Ri_NmLUiL8cOD1iLMQ3MnqD66XUDssOdj_v_Ufc_uv3UjqMwcEg3PpmTmm-i2oMx7YCGZ3x3vMvXE1KpukJVeYaoeTFN8VJdaN2BQ49ABL9PxsuwkUMGnrYeYcyqKRswRLtJyRNXnFwC1SN29md3iIu_T8bJreZx5JHr4PBt-wHQJadEjVRDRoYzjOURRSab8Pnzh59nt5AUNKz5Rmg',
  heroBg:
    'https://lh3.googleusercontent.com/aida/ALJJyrAtKvFbj7AC5r2dzjqKkHmSa2ywlAh_YWGNyh2-l5SYO1z8bhaAwwZrMAvXGtbrwncjQfRoNOXEpfLvRm6Ac6SSxt21Pnj6UpL6qPCNVYCTwbdOT6wxKUNh1qRqon-MCzAmTU1IJYMC9fHpNcRx2Wb1ol49BF89FPyFk3FbXuzPT7PYI9dLk0MUlK_PL_5IY-bgSLASe3uBBqY7ZbKoToFr2HODkQkTLIhSF2xPJjbjJqDbVE_Ua3k02Q',
  aboutBts:
    'https://lh3.googleusercontent.com/aida/ALJJyrDjka5V6hV4b-5a_qCrtdQA34g-D3NxIxuLknRP0ZgkM4IMYgZUDg5IF0M47I0OLT6k0XuPpOhGvdvkQf2gke5jE-DGP2ihO0WqHOF72cvOB1qgqEhGRiL3zbuVgnZRPfp9t0uidKAmRDwDI58PJdesDq1IXOqXbXtIanTHcSc6zMazed7wE-bDIS7iE_waYvKKH842h50t6yTaJVG3nBSofOOGrZWNb6vuIvtYx_zAqR8-rnVwBOfpObQ',
  showreelPoster:
    'https://lh3.googleusercontent.com/aida/ALJJyrCMvgAJtymkZgS-rg14o1zffOHO1PovmzQgwWeNVb931dMmgrsWKzHQDwpva-lekKxkJZogKOOpxVZ_dCoz81WW7nlHCt-ZtwIJAO94ejClf5QWB3nc02_e2V9CULfhhmKyEsdMc3_RGQljXiYZaw4wiuy7D2zUv4SdjugjV591vdt7QN_ZpDfsyPXzUwATTJ3BICKb8Wy399REaVcAmjl79CY_pVvsZcJviz4mp6EJ2-trQ7yNPUoUKVMY4THYpjDRJvk',
};

export const GOOGLE_BUSINESS_URL =
  'https://www.google.com/search?sca_esv=7a509275047593f5&biw=1920&bih=911&sxsrf=AKL5yDjgtZdn6wTzNY9CEVr57rIWP8ikIw%3A1796792959182&q=Nature%20of%20beauty%20studio&stick=H4sIAAAAAAAAAONgU1I1qDBOSkw1SEk1NDJNTElMskyzMqgwMTI1MLdISTY1TkkyNDFLXcQq7pdYUlqUqpCfppCUmlhaUqlQXFKakpkPAOpeAr5DAAAA&mat=CfhfMjMQSwzP&ved=2ahUKEwid_MOwx8WYAxV1RmwGHR84DR4QrMcEegQIHRAC';

export const STUDIO_CONTACT = {
  name: 'Nature of Beauty Studio',
  tagline: 'Capturing Beauty. Creating Stories.',
  address: 'Nekkundi Dommasandra, Varthur Main Road, Bengaluru, Karnataka – 560087, India.',
  shortAddress: 'Varthur Main Road · Bengaluru 560087',
  phoneDisplay: '+91 74116 93330',
  phoneHref: 'tel:+917411693330',
  whatsappHref: 'https://wa.me/917411693330',
  email: 'hello@natureofbeautystudio.in',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Nekkundi+Dommasandra,+Varthur+Main+Road,+Bengaluru,+Karnataka+560087,+India&output=embed',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Creative Storytelling',
    description: 'Narratives shaped for emotional resonance.',
    icon: 'auto_stories',
    accent: 'primary' as const,
  },
  {
    title: 'Professional Production',
    description: 'Cinema-grade optics, lighting, and crew.',
    icon: 'movie',
    accent: 'primary' as const,
  },
  {
    title: 'Attention to Detail',
    description: 'Frame-accurate grading and composition.',
    icon: 'center_focus_strong',
    accent: 'secondary' as const,
  },
  {
    title: 'End-to-End Solutions',
    description: 'From initial concept to final master.',
    icon: 'layers',
    accent: 'secondary' as const,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'video-editing',
    title: 'Video Editing',
    shortDesc: 'Editing & Storytelling',
    fullDesc: 'Editing & Storytelling — post-production crafted for pacing and impact.',
    icon: 'content_cut',
    accent: 'primary',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDPUQV60VtoE15p6OmsfkFe86LmESKJaYwS_3LIgFHOYi_aW25Ehj_8RJtfyX0ML54ZI0m3FkD9qbulz6SPv3YDfP_wFa0CVxGFcRdKbdOPLT4_UEUiaPlQoWcVkIGHoanwg9vkSznRAXwnWa-mTIWZ-xsKqrNbIF6kZMy8RpRZm6ADocMi6v72VaQrMX09I1dk-0vu3rrtpf1YJEeUTc3Y_GZxrnF3A-Iizdy-xr2VRxpXHZn-A8K99eMlRkuHCA',
    alt: 'Video Editing post-production suite',
  },
  {
    id: 'videography',
    title: 'Videography',
    shortDesc: 'Professional Video Shooting',
    fullDesc: 'Professional Video Shooting for brands, events, and creative projects.',
    icon: 'videocam',
    accent: 'primary',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDY1HfLtvYQ37PMbSLmrNHyVXLmq8RNEOf-wpQVsgToufiTsMmt_GCubLKGp2z5BA55aSWG6yF-NvLtENXuFDijBb102VD_V2vqZuWiz3TszT4cKqncNtyu5KkVYeeeWO7a2TPd1xeaOvUblD5vi23-D3wHtmuyC6JHNMet6hH_5mXb5rAbzxEdeQQdxwWIaYmZzI_tChdZxVv9npHJX3SGA8xfgj0qw8Rv6hcnooSk831VMxSJEzc3gyLM5rI',
    alt: 'Videography gimbal shoot',
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    shortDesc: 'Creative Visual Animation',
    fullDesc: 'Creative Visual Animation, kinetic typography, and brand graphics.',
    icon: 'animation',
    accent: 'secondary',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDoK_SLt8xkcSR71IvhNlpF23Sf7jNn-yGv_NrC6tWTYJZXveyxfhA3Ow3yvOxdX_8WDdL7X29315_ozKNFdKXoexv9VfFR6aLq4UhXBaj6qdljuEPi3HavqCCamgMxo-BEiHlWFISawi5DK9HhXkFRiZgkA0H8T3uHqSROoShCqP7ujfR4LKR55jl1Auq1MOUppTUPidcVsQq77BHSVwFx0mvnCwteEKIoV4_ZEaO2onL8HJMrm60DhzMzDcBH9A4',
    alt: 'Motion Graphics kinetic typography display',
  },
  {
    id: '2d-animation',
    title: '2D Animation',
    shortDesc: 'Animation & Design',
    fullDesc: 'Animation & Design — character, educational, and explainer videos.',
    icon: 'draw',
    accent: 'secondary',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCQmwfKCaPsxBbl_j9g4ioOz3ONQ9796ovul5FCQcX6s9-ov93-JyTRL99UPQPC0mtA82ZONCZ_8QD1EQ7lheOfZR2daXWYLWqaaWdDoFgd7iLAgv-ibswwFbMbA2wyrC2quZ3zyvHJZK6zTg5Q4G0_W8Aiu-rbHpIhwnD6dU639fk3tbbbcDKMcLTvrV8R1YTxFRplGDxABBpcgs_ec6-1zN-FwPiuZxLa84zMxuD9WoR0IqBSWxMR21F4vOM',
    alt: '2D Animation pen display illustration',
  },
  {
    id: 'photography',
    title: 'Photography',
    shortDesc: 'Creative Photography',
    fullDesc: 'Creative Photography — editorial portraits and artistic compositions.',
    icon: 'photo_camera',
    accent: 'secondary',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAH9gXXJt31aTciuG9x-YbRtmnjWy-BUwF4Obp7eif838CqgW4JgaHlNAe-o7xeblP9wDp4Jb_fz55P6af2sM3YAMviBpfer79dYg_H7rjT05ZP_2aCWeE0eJ7FUTftKtyPgbvk4hAXnJOGbBxPDyybxXU7zxtyiwkyW76HW910-sXP36GpPc1ETBHslZy750C4rt2VeArYNvxNRSHWErv_ihSWZKa6Fm7W8CmS0c8C9O7UhyFpcO0XlXH89hk',
    alt: 'Editorial studio photography setup',
  },
  {
    id: 'color-grading',
    title: 'Color Grading',
    shortDesc: 'Cinematic Color Correction',
    fullDesc: 'Cinematic Color Correction, visual consistency, and mood enhancement.',
    icon: 'palette',
    accent: 'secondary',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBruGINJ-pF2UQPr_6QXvJIxdkPlgXWzUmVKC0wj2rqgBeCVXtDX5KnwcVRr-fdP99-x8l49OfQt510epYfi50DQoSn7kBRdXaTr3ZM_pkp4-sniuMTJ9Xh3P0pNeHDME9fzbYEMptiIDi4m54-_DWIr3yiA91J-a1qYn6R3hSc3sr6eN6wTBRkNkeo9XZKsOIlnPDEZYpwqqArETUFD61mNQxKgeoVAdn5b1jgkkrWm8oWaOal65ghStmuMg0pMw',
    alt: 'Color Grading control panel suite',
  },
  {
    id: 'vfx',
    title: 'Visual Effects (VFX)',
    shortDesc: 'Visual Enhancement',
    fullDesc: 'Visual Enhancement — compositing and green-screen replacement.',
    icon: 'auto_fix_high',
    accent: 'primary',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBl5UjS0wze3pDgV_SXNrE_OQN37FkHHs19W43GVJNs6gh2eFtHsupDVhWbAXIZpcEizndfiBqftZYMM9x700gVG5-Iw3o8jla0QiyJRqsRmKWGKmRdvSbUIq9Fx-5SdCnZUIdvRTzyyudgsPjpD56dyoFz1qNIu6kwAdARNVQSrtXHu2u0fSmS3IkivC5CT1HlIBGguqxjaT_C8xtB83tyWtgnlRl5z1CT_lcm12XPfvC7-g',
    alt: 'Visual Effects compositing workstation',
  },
  {
    id: 'cinematography',
    title: 'Cinematography',
    shortDesc: 'Camera & Lighting',
    fullDesc: 'Camera & Lighting — cinematic framing and visual direction.',
    icon: 'cinematic_blur',
    accent: 'primary',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBV_gzplJM1y8uN6PlesLBJxotBUwrEkw6uABukrWSz1MHG3t3vLddxPUrx2E2Ri8S_XbHylyfXkewctHMecVTdRsSN0ePukCbiWWgKnurYtYZrS_H4_4YoE4Owjr703WJrwxjT4CzTk_AUVO2ed_cz7RqYXniNr2oYCojQtWsw6whEbIE7XHLRcIdPBlIiK60CWmIaTsIVRIusOXOWdf9Mt_rOzAoNJEiO7J9PK8BVe5Ny8DynNJb4AUdixDuoCVU',
    alt: 'Cinematography anamorphic camera rig',
  },
  {
    id: 'ad-film-production',
    title: 'Ad Film Production',
    shortDesc: 'Commercial & Brand Videos',
    fullDesc: 'Commercial & Brand Videos built for lasting audience impact.',
    icon: 'campaign',
    accent: 'primary',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB35do2c0bu4k39IHPeKW66gPpRErM5WqvivIzkbUfaL5sjSp5tn5ouQbTzszZwdCqTsM0SnvWcoQtfd-E0frZnMmruC0FGh0UDjppnvu1QU9j5rz5LgCkzaH7rMPp3ZnVXbhC5XJaIFkPQBog9z9vzzoXQBRkOIDRXHWZFB5QR7KTPvOOm9d-3qSjIJQrkYRSlnC5ZK31_HpIWYZn7YIStzTwIkq5CnaEaj_MXwM70sjXAyKcyHlPg2A',
    alt: 'Ad Film Production commercial studio set',
  },
  {
    id: 'social-media-content',
    title: 'Social Media Content',
    shortDesc: 'Reels & Digital Campaigns',
    fullDesc: 'Reels & Digital Campaigns for Instagram, YouTube Shorts, and social.',
    icon: 'smartphone',
    accent: 'secondary',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCWgZ9OdRnXOXhIAMTZJ4o55GuTd3myqAQSlTQWAd9WJTpFok7FhA_B4JPhqvNu-dcwJdLhJa4vuOA3JT-NuZZnkublWeo80RDt2PEloE8cxjfu04EiUDlShGSkvlJ3ghFKKxzws0XNRZuKILx_pxBBOGPgeJ3e1IauoPh5n_OgQuLpYIXA6v0UWdOkR4qjKVIgqjD6nOUBwG1SDtuMxIpMeTnPspbg_V3FqwvLNLCdoamEC39sL_im5YMnzNQv',
    alt: 'Social Media Content vertical gimbal setup',
  },
];

export const PORTFOLIO_FILTERS: { id: PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'films', label: 'Films' },
  { id: 'photography', label: 'Photography' },
  { id: 'motion', label: 'Motion Graphics' },
  { id: 'animation', label: 'Animation' },
  { id: 'commercials', label: 'Commercials' },
  { id: 'social', label: 'Social Media' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'editorial-portrait-series',
    title: 'Editorial Portrait Series',
    kicker: 'Photography · Sample Media',
    servicesLabel: 'Photography · Color Grading',
    primaryService: 'Photography',
    description: 'Sample placeholder — click to preview project detail layout.',
    extendedNotes:
      'Sample editorial photography placeholder awaiting final studio portfolio upload. Produced with studio key lighting, medium-format framing, and film-emulation color grading.',
    categories: ['photography'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDDkh06crciJ88noSRVVWw_t5KAt5u-hoZIpJiR1_ur5RiVLyXM37wYoXjHM1ttFBr7FLGcvtXa-_-7PakJ5R-sf7W3MJlE4vCsDtiu42dGc744u_q-EIt8r1ce-DYJsbfjinXYTcTEcehwhmzqLIhVuAbqPAaHoEgYs4obQFmpe2fPXEEPkE_LHRo6yMQKTPqbk-T9HtyV1e1R7vkorWKusJE_fJM5Rusc205BPHKssUeHPQwiG93pXtgdnw',
    alt: 'Sample Editorial Portrait',
    deliverables: ['Studio Lighting Setup', 'High-Resolution Stills', 'Color Mastered Exports'],
  },
  {
    id: 'architectural-brand-film',
    title: 'Architectural Brand Film',
    kicker: 'Films · Commercials · Sample Media',
    servicesLabel: 'Cinematography · Ad Film Production',
    primaryService: 'Ad Film Production',
    description: 'Sample placeholder — click to preview project detail layout.',
    extendedNotes:
      'Sample commercial film placeholder awaiting final studio portfolio upload. Shot with anamorphic cinema lenses, motorized gimbal movement, and atmospheric sound design.',
    categories: ['films', 'commercials'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCJrjsxPqLYJXcnTMbLxOlyv3V2sZkEHQSrb5MTeL3oy-rxAIqejuV6coTXBgAvi96Pv2dA04bJC2plma47ibC_wlP_U31cWJiXEZmgEKLG7cR0r20GJe2pz-0PMbrikvmu10jP0S2WRczPPev8s5WKdckHzk2zqqAs7lXsBM2_Xknpf7PRvChDEqjcIVdK470qne3F2_8A7jwJDrTojU4_aby6tU_c_-sEDGeLVqvzc-74neaPi-cVz8RoDQ',
    alt: 'Sample Brand Film Still',
    deliverables: ['4K Master Film', 'Anamorphic Cinematography', 'DI Color Grade'],
  },
  {
    id: 'kinetic-brand-identity',
    title: 'Kinetic Brand Identity',
    kicker: 'Motion Graphics · Sample Media',
    servicesLabel: 'Motion Graphics · 2D Animation · Social Media',
    primaryService: 'Motion Graphics',
    description: 'Sample placeholder — click to preview project detail layout.',
    extendedNotes:
      'Sample motion graphics placeholder awaiting final studio portfolio upload. Crafted for multi-platform digital launches with kinetic typography and vector motion.',
    categories: ['motion', 'animation', 'social'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBOTYldfCLADtyCzi0QnE8bge0pZKuzFcg8ebg8n-sm4b6K6Bx1EgmO533C-oKhgmYTmA4knQUW9H45PF8EfHnmhOOSoFp5Yr_CdMELe1XFwnxB9gL61ozjUivNgZ3TFaS49fd5wwDlGSCeZM-1Q-C9dfytwHpWVnzZNtcjSenkLpJNK6HGsS0rPuzv3s4IvbKJjdv9YF6F7vGfxno5TryUU-Ilcon5S199NqdMMElJIaEltFpYs0wWD4uJ5w',
    alt: 'Sample Motion Graphics Frame',
    deliverables: ['Kinetic Title Package', '2D Vector Animation', '9:16 Social Cutdowns'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: "Understand the client's vision.",
    icon: 'explore',
  },
  {
    number: '02',
    title: 'Conceptualise',
    description: 'Develop ideas and creative direction.',
    icon: 'lightbulb',
  },
  {
    number: '03',
    title: 'Produce',
    description: 'Capture and create high-quality visual content.',
    icon: 'videocam',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'Edit, animate, grade and perfect the project.',
    icon: 'tune',
  },
  {
    number: '05',
    title: 'Deliver',
    description: 'Provide the final professional content.',
    icon: 'verified',
  },
];

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    title: 'Complete creative solutions under one roof',
    icon: 'apartment',
    accent: 'primary',
  },
  {
    title: 'Cinematic visual storytelling',
    icon: 'movie_filter',
    accent: 'primary',
  },
  {
    title: 'Customised creative concepts',
    icon: 'design_services',
    accent: 'secondary',
  },
  {
    title: 'Professional production workflow',
    icon: 'workflow',
    accent: 'secondary',
  },
  {
    title: 'Attention to visual detail',
    icon: 'visibility',
    accent: 'primary',
  },
  {
    title: 'Content tailored to different platforms',
    icon: 'devices',
    accent: 'primary',
  },
];

export const BUDGET_OPTIONS = [
  'Under ₹50,000',
  '₹50,000 – ₹1,50,000',
  '₹1,50,000 – ₹5,00,000',
  '₹5,00,000+',
];

export const SERVICE_SELECT_OPTIONS = [
  'Cinematography',
  'Ad Film Production',
  'Video Editing',
  'Videography',
  'Motion Graphics',
  '2D Animation',
  'Photography',
  'Color Grading',
  'Visual Effects (VFX)',
  'Social Media Content',
];
