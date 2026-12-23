import { numAr, toArDigits } from './drills';

/* 1'den 100'e sayılar, sayarken söylendiği biçimde: rehberdeki tam tablo ve tablo görseli. Arapçası rakam alıştırmasıyla ortaktır (drills.ts) */
const ONES = ['sıfr', 'vâhid', 'isnân', 'selâse', 'erba‘a', 'hamse', 'sitte', 'seb‘a', 'semâniye', 'tis‘a', '‘aşere', 'ehade ‘aşere', 'isnâ ‘aşere', 'selâsete ‘aşere', 'erba‘ate ‘aşere',
  'hamsete ‘aşere', 'sittete ‘aşere', 'seb‘ate ‘aşere', 'semâniyete ‘aşere', 'tis‘ate ‘aşere'];
const TENS = ['', '', '‘işrûn', 'selâsûn', 'erba‘ûn', 'hamsûn', 'sittûn', 'seb‘ûn', 'semânûn', 'tis‘ûn'];
/** Bileşik sayının önündeki birler: vâhidun ve ‘işrûn */
const JOIN = ['', 'vâhidun', 'isnâni', 'selâsetun', 'erba‘atun', 'hamsetun', 'sittetun', 'seb‘atun', 'semâniyetun', 'tis‘atun'];

const numTl = (n: number) => (n < 20 ? ONES[n] : n === 100 ? 'mie' : n % 10 ? `${JOIN[n % 10]} ve ${TENS[Math.floor(n / 10)]}` : TENS[n / 10]);
/** [sayı, Arapça rakam, yazılışı, okunuşu] */
export const numberRow = (n: number): [string, string, string, string] => [String(n), toArDigits(n), numAr(n), numTl(n)];
