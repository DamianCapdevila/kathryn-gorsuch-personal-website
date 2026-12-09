import { profileMarkdown } from '../data/summary';
export function getStaticPaths() {
  return [
    { params: { profile: 'index' }, props: { lang: 'en' as const } },
    { params: { profile: 'es/index' }, props: { lang: 'es' as const } },
  ];
}
export function GET({ props }: { props: { lang: 'en' | 'es' } }) {
  return new Response(profileMarkdown(props.lang), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
