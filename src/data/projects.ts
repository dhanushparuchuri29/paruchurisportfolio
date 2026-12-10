import { Project } from '../types/portfolio';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'project-hail-mary',
    title: 'Can You Remember Who You Were | Cinematic Story & Sound Design',
    category: 'Cinematic Edits',
    client: 'Narrative Short & Sound Design Spec',
    year: '2026',
    duration: '00:31',
    aspectRatio: '2.39:1',
    software: ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    shortDescription: 'A high-impact motivational story combining fast flashback cuts, atmospheric voiceover pacing, and detailed audio sound design.',
    fullDescription: 'An emotional, fast-paced personal narrative cut around the central question: "Can you remember who you were before the world told you who you should be?" Features tight jump cuts, nostalgic film textures, street foley, and dramatic audio risers that keep the viewer locked in.',
    editingProcess: [
      'Built the narrative structure around the spoken voiceover cadence',
      'Designed complex sound effects layers (camera shutter, whooshes, street ambiance, bass drops)',
      'Created nostalgic blur and memory dissolves for the college flashbacks',
      'Color graded for natural twilight warm tones with soft highlight roll-offs'
    ],
    externalUrl: 'https://youtu.be/Ozp4GkxUCLQ?si=c8qxJPuEykA1IxCD',
    thumbnailUrl: '/assets/aistudio/remember_sound_design_thumb.webp',
    isFeatured: true,
    colorGradeTags: ['Filmic Twilight', 'Warm Sunset Tone', 'Clean Skin Colors'],
    gridSpan: 'wide'
  },
  {
    id: 'game-edit',
    title: 'Game Edit | SchoolBoy Runaway YouTube Hook',
    category: 'Game Edits',
    client: 'Gaming YouTube Channel · SchoolBoy Runaway',
    year: '2026',
    duration: '00:54',
    aspectRatio: '16:9',
    software: ['Adobe Premiere Pro', 'After Effects'],
    shortDescription: 'A high-energy gaming YouTube hook with punchy captions, facecam-over-gameplay, pop-up graphics and sound design that keeps viewers watching.',
    fullDescription: 'An opening hook for a gaming video where the creator plays SchoolBoy Runaway. It cuts between the facecam and gameplay, uses bold word-by-word captions, pop-up cards and meme graphics, plus screen shakes, glitches and sound effects timed to every beat to keep retention high from the first second.',
    editingProcess: [
      'Tight jump cuts on the talking parts, landing on word boundaries',
      'Facecam picture-in-picture over gameplay, with callouts on key moments',
      'Pop-up graphics, title cards and kinetic word-by-word captions',
      'Sound effects, whooshes and impacts synced to cuts and visual gags'
    ],
    // Streams from the jsDelivr CDN (pinned to the commit that added it); this site's copy is the fallback.
    videoUrl: 'https://cdn.jsdelivr.net/gh/dhanushparuchuri29/paruchurisportfolio@d8847f1/public/videos/game-edit-720p.mp4',
    videoFallbackUrl: '/videos/game-edit-720p.mp4',
    previewUrl: '/videos/game-edit-preview.mp4',
    thumbnailUrl: '/assets/aistudio/game_edit_thumb.webp',
    isFeatured: true,
    colorGradeTags: ['Neon Facecam Glow', 'Punchy Gameplay Colour', 'High-Retention Pacing'],
    gridSpan: 'normal'
  },
  {
    id: 'automotive-cinematics',
    title: 'Automotive Cinematics | 2027 BMW X5 Reel',
    category: 'Car Video Editing',
    client: 'Hendrick BMW Northlake · 2027 BMW X5 Reel',
    year: '2026',
    duration: '00:39',
    aspectRatio: '9:16',
    software: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    shortDescription: 'A cinematic automotive edit showcasing visual storytelling, dynamic cuts, smooth transitions and rich color grading.',
    fullDescription: 'A cinematic automotive edit showcasing visual storytelling, dynamic cuts, smooth transitions and rich color grading. Built as a vertical dealership reel for the 2027 BMW X5, it moves from tight design details and a top-down reveal into the interior, performance and a direct call to action.',
    editingProcess: [
      'Structured the reel as a story: reveal, presenter hook, interior, performance, call to action',
      'Cut on music beats with speed ramps and match cuts between exterior and interior details',
      'Designed smooth motion transitions and animated kinetic title cards',
      'Graded for glossy, high-contrast reflections and clean, true-to-life paint tones'
    ],
    // Served from the jsDelivr CDN (pinned to the commit that added the file): it streams much
    // faster than Netlify for visitors in India. The copy on this site is the fallback.
    videoUrl: 'https://cdn.jsdelivr.net/gh/dhanushparuchuri29/paruchurisportfolio@33c23c9/public/videos/automotive-cinematics-720p.mp4',
    videoFallbackUrl: '/videos/automotive-cinematics-720p.mp4',
    previewUrl: '/videos/automotive-cinematics-preview.mp4',
    breakdown: {
      duration: 39.03,
      // Shot changes detected from the final export (ffmpeg scene detection)
      shotStarts: [0, 1, 2, 3, 4, 5, 10.53, 12.03, 13.8, 16.9, 17.53, 18.53, 19.53, 21.3, 22.4, 24.03, 26.03, 26.97, 28.53, 29.53, 31.53, 32.03, 33.03, 33.6, 37.1],
      spriteUrl: '/videos/automotive-cinematics-shots.webp'
    },
    thumbnailUrl: '/assets/aistudio/automotive_cinematics_thumb.webp',
    isFeatured: true,
    colorGradeTags: ['Glossy Reflections', 'Cool Blue Highlights', 'Deep Contrast Blacks'],
    gridSpan: 'normal'
  },
  {
    id: 'documentary-edit',
    title: 'Documentary Edit | Visual Storytelling & Pacing',
    category: 'Cinematic Edits',
    client: 'Visual Storytelling Cohort',
    year: '2026',
    duration: '00:27',
    aspectRatio: '16:9',
    software: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    shortDescription: 'A high-impact documentary-style edit combining kinetic typography, paper-tear collage motion graphics, and punchy audio sound design.',
    fullDescription: 'Crafted in a signature documentary storytelling style designed for high audience retention. Built around the core theme that video editing is the invisible art shaping what we see and feel. Features layered paper-rip collage transitions, custom animated typography, archival overlays, and punchy sound foley timed precisely to the narrator\'s vocal cadence.',
    editingProcess: [
      'Structured narrative pacing to synchronize with the voiceover\'s emotional beats',
      'Created custom paper-tear textures, film burns, and archival split-screen collages',
      'Designed multi-layered sound effects: paper rumbles, glitch sweeps, and camera shutters',
      'Graded in DaVinci Resolve with film print contrast, warm highlights, and subtle grain'
    ],
    externalUrl: 'https://youtu.be/tcYeG3RStbw?si=rM5AT6JgPdpFKAHi',
    thumbnailUrl: '/assets/aistudio/documentary_edit_thumb.webp',
    isFeatured: true,
    colorGradeTags: ['Documentary Contrast', 'Punchy Paper Texture', 'Warm Highlights'],
    gridSpan: 'normal'
  },
  {
    id: 'motion-experiments',
    title: 'Kinetic UI & Motion Graphics | Holographic Cards & Titles',
    category: 'Motion Graphics',
    client: 'Kinetic UI & Motion Design Showcase',
    year: '2026',
    duration: '00:02',
    aspectRatio: '16:9',
    software: ['Adobe After Effects', 'Cinema 4D', 'Illustrator'],
    shortDescription: 'High-energy 3D kinetic UI card animation featuring glowing neon borders, ambient volumetric lighting, and holographic typography.',
    fullDescription: 'A sleek futuristic motion graphics experiment featuring floating kinetic UI cards, luminous cyan and electric violet borders, and volumetric particle atmosphere. Crafted in After Effects with 3D camera sweeps, ease curves, and light trails designed for high-impact brand openers and modern interfaces.',
    editingProcess: [
      'Modeled rounded glass UI card geometry with glossy refraction and neon edges',
      'Choreographed elastic bezier easing for the title card reveal and 3D flip',
      'Layered ambient depth-of-field blur and subtle chromatic aberration',
      'Rendered in ultra-high resolution with smooth optical motion blur'
    ],
    videoUrl: '/assets/aistudio/motion_graphics.mp4',
    previewUrl: '/assets/aistudio/motion_graphics.mp4',
    thumbnailUrl: '/assets/aistudio/motion_graphics_thumb.webp',
    isFeatured: true,
    colorGradeTags: ['Holographic Cyan', 'Electric Violet Glow', 'Deep Contrast Black'],
    gridSpan: 'normal'
  },
  {
    id: 'visual-stories',
    title: 'Visual Stories | Fast-Paced Creator Edit & VFX',
    category: 'Cinematic Edits',
    client: 'Tharun Speaks Cohort Spec',
    year: '2026',
    duration: '00:22',
    aspectRatio: '16:9',
    software: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    shortDescription: 'Fast-paced YouTube edit combining dynamic jump cuts, green screen keying, kinetic title animations, and punchy sound design.',
    fullDescription: 'An intense, high-retention creator edit demonstrating modern YouTube storytelling techniques. Features tight jump cuts to eliminate pauses, green screen replacement into an industrial warehouse and neon tunnel, animated kinetic subtitles, chromatic split glitch transitions, and layered sound effects (whooshes, risers, and impact hits).',
    editingProcess: [
      'Aggressive pacing to eliminate dead air while preserving natural speech cadence',
      'Ultra-clean chroma keying to isolate subject and composite custom 3D background environments',
      'Custom kinetic typography animations with pop-in emphasis and tracking',
      'Layered micro-sound design synchronized with every cut, visual gag, and transition'
    ],
    externalUrl: 'https://youtu.be/-Cv3gQDWc9g?si=jHaz4hyKO7RW2yOi',
    thumbnailUrl: '/assets/aistudio/visual_stories_thumb.webp',
    isFeatured: true,
    colorGradeTags: ['Punchy Contrast', 'Clean Chroma Key', 'Neon Ambience'],
    gridSpan: 'wide'
  }
];
