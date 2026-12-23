import { Fragment } from 'react';
import { Ar } from './AppProvider';

/** Düz Türkçe cümlenin içindeki Arapça parçaları doğru yönde ve yazı tipinde gösterir */
const PART = /([\u0621-\u06D3][\u0600-\u06FF\s]*[\u0621-\u06FF]|[\u0621-\u06D3])/;
export function ArText({ text }: { text: string }) {
  return <>{text.split(PART).map((x, i) => (i % 2 ? <Ar key={i} t={x} /> : <Fragment key={i}>{x}</Fragment>))}</>;
}
