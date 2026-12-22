// Testlerde next/font/local: yükleyici Next derleyicisi olmadan çalışmaz; yalnızca ad ve sınıf döner
export default (opts: { variable?: string } = {}) => ({
  className: 'font-local',
  variable: opts.variable ? 'var-' + opts.variable.replace(/^--/, '') : '',
  style: { fontFamily: "'arabic'" }
});
