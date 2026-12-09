import { companies, copy, kateAtSana, linkedIn, type Language } from './profile';
import { press, voyage } from './press';

export function profileMarkdown(lang: Language) {
  const t = copy[lang];
  return [
    '# Kathryn “Kate” Gorsuch, FNP-C',
    t.bio,
    '## ' + t.aboutTitle, t.alivio, t.telehealth,
    `[${t.interviewLink}](${press[0].href})`,
    '## ' + t.roots, t.about,
    '## ' + t.openingClinic, t.launchStory,
    `[${t.voyageLink}](${voyage.href})`,
    '## ' + t.education,
    'University of Michigan — ' + t.michigan,
    'Vanderbilt University — ' + t.vanderbilt,
    t.credential + ' (FNP-C). ' + t.experience,
    `[${t.more}](${kateAtSana}) · [LinkedIn](${linkedIn})`,
    '## ' + t.work,
    companies.map(c => `- [${c.name}](${c.url})`).join('\n'),
    '## ' + t.mediaTitle,
    press.map(p => `- [${p.name}](${p.href}) — ${p[lang]}`).join('\n'),
  ].join('\n\n') + '\n';
}
