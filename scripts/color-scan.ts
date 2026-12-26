import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const DIRS = ['app', 'components', 'data', 'lib'];
const ALLOWED = path.join('lib', 'tokens.ts');

const NAMES = (
  'aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown ' +
  'burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan ' +
  'darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid ' +
  'darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet ' +
  'deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ' +
  'ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki ' +
  'lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow ' +
  'lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray ' +
  'lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine ' +
  'mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise ' +
  'mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab ' +
  'orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru ' +
  'pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown ' +
  'seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan ' +
  'teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'
).split(' ');

const HEX = /(?<![\w/&])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/i;
const FUNCTION = /(?<![\w-])(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i;
// Propiedades que aceptan color, en CSS (kebab) y en objetos de estilo o atributos SVG (camel).
const PROPERTY =
  /(?<![\w-])(?:--[\w-]+|[a-z-]*color|[a-zA-Z]*Color|(?:background|border|outline)(?:-[a-z]+|[A-Z][a-zA-Z]*)*|box-?[sS]hadow|text-?[sS]hadow|fill|stroke)["']?\s*[:=]\s*/g;
const NAMED = new RegExp(`(?<![\\w.-])(?:${NAMES.join('|')})(?![\\w-])`, 'i');

function namedColor(source: string, isCss: boolean): boolean {
  return [...source.matchAll(PROPERTY)].some((match) => {
    const rest = source.slice(match.index + match[0].length);
    // En CSS el valor llega hasta ; o }; en TS un color con nombre va siempre entre comillas.
    const value = isCss ? rest.match(/^[^;{}]*/)?.[0] : rest.match(/^\{?\s*(["'`])(.*?)\1/)?.[2];
    return NAMED.test(value ?? '');
  });
}

function hasColor(file: string, content: string): boolean {
  const isCss = file.endsWith('.css');
  const code = content.replace(/\/\*[\s\S]*?\*\//g, ' ');
  const source = isCss ? code : code.replace(/(?<=^|\s)\/\/.*$/gm, '');
  return HEX.test(source) || FUNCTION.test(source) || namedColor(source, isCss);
}

/** Archivos, relativos a `root`, con un color literal fuera de lib/tokens.ts (003-CA-001). */
export function colorLeaks(root: string): string[] {
  return DIRS.flatMap((dir) => {
    const base = path.join(root, dir);
    if (!statSync(base, { throwIfNoEntry: false })) return [];
    return readdirSync(base, { recursive: true, encoding: 'utf8' }).map((file) => path.join(dir, file));
  }).filter(
    (file) => /\.(css|tsx?)$/.test(file) && file !== ALLOWED && hasColor(file, readFileSync(path.join(root, file), 'utf8')),
  );
}
