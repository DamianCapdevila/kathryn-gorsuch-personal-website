import type { APIRoute } from 'astro';
import { copy, sana, kateAtSana } from '../data/profile';
import { press } from '../data/press';
export const GET: APIRoute = ({ site }) => new Response([
  '# Kathryn “Kate” Gorsuch, FNP-C',
  '> ' + copy.en.bio,
  copy.es.bio,
  '## Profile / Perfil',
  `- [English profile](${new URL('/index.md', site)})\n- [Perfil en español](${new URL('/es/index.md', site)})`,
  '## Sana Mujer',
  `- [Sana Mujer](${sana})\n- [Perfil clínico de Kate](${kateAtSana})`,
  '## Publications and resources / Publicaciones y recursos',
  press.map(p => `- [${p.name}](${p.href}): ${p.en}. / ${p.es}.`).join('\n'),
].join('\n\n') + '\n');
