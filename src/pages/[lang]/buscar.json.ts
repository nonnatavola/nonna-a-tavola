import { searchIndex } from '../../lib/search';
import type { Lang } from '../../lib/i18n';
export const getStaticPaths = () => [{ params: { lang: 'en' } }, { params: { lang: 'it' } }];
export const GET = ({ params }: { params: { lang: Lang } }) => searchIndex(params.lang);
