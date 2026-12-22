function diagram(id) {
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const ice = `<path fill="#b3ccf7" stroke="none" d="M36 206l197-40 139 45-225 41Z"/>
 <path fill="#fff" d="M94 39l150-17 71 28-148 21Z"/><path fill="#91b6ee" d="M94 39l73 32v159l-73-37Z"/>
 <path fill="#f9fcff" d="M167 71l148-21v157l-148 23Z"/><path fill="#184b9e" d="M177 81l128-18v68l-128 19Z"/>
 <path fill="#82acf6" d="M177 81l128-18-22 48-87 14Z"/><path fill="#cee3ff" d="M177 81l128-18 16 26-129 19Z"/><path d="M200 102l110-16"/>
 ${repeat(7, (i) => `<g transform="translate(${185 + 16 * i} ${133 - 2.25 * i}) rotate(${i % 2 ? 11 : -15})"><rect width="13" height="11" rx="3" fill="white" stroke-width="1.2"/></g>`)}
 <path d="M167 166l148-23M100 48v139l60 30M179 211l122-19"/><path fill="#ffc049" d="M271 155l29-4v13l-29 4Z"/>
 ${repeat(11, (i) => `<path d="M${184 + i * 7} ${178 - i}v24"/>`)}
 <g fill="#fff">${repeat(3, (i) => `<g transform="translate(${44 + i * 26} ${191 - (i % 2) * 20})"><path d="M0 0l17-4 12 7-16 5v16L0 16Z"/><path fill="#96c1ff" d="M13 8l16-5v16l-16 5Z"/><path d="M0 0l13 8"/></g>`)}</g>
 <path d="M281 114h62l19-23M113 98H53L36 81" stroke-dasharray="4 4"/><circle cx="281" cy="114" r="4" fill="#ffb838"/>`;
  const port = `<path fill="#abc8fb" stroke="none" d="M8 179L218 91l186 69-210 94Z"/>${repeat(4, (i) => `<path fill="#fff" d="M${35 + i * 53} ${97 - 20 * i}v85h7V${97 - 20 * i}Z"/>`)}
 <path fill="#fff" d="M24 100l86-53 167-32-82 36Z"/><path fill="#6095ee" d="M110 47l167-32 108 56-174 57Z"/>${repeat(12, (i) => `<path d="M${114 + i * 14} ${47 - i * 2.7}l${99 + i * 0.75} ${79 - i * 2}" stroke-width="1.1"/>`)}
 <path fill="#fff" d="M24 100l86-53 101 81 174-57v8l-174 58-101-79-86 50Z"/>${repeat(4, (i) => `<path fill="white" d="M${201 + i * 55} ${130 - i * 18}v101h9V${130 - i * 18}Z"/>`)}
 <path d="M35 134L67 84M164 102l38 58 45-34M40 199l146 49M42 195l-4 9m150 39-4 10"/>
 <path fill="#ffbf3b" d="M67 156l32-22 34-17 41 9 19 33-6 26-52 21-68-21Z"/><path fill="#e8f2ff" d="M89 155l14-17 41 14 14 23Z"/><path d="M67 163l68 21 58-25M135 184v22"/><circle fill="#19325f" cx="153" cy="201" r="9"/><circle fill="#19325f" cx="83" cy="187" r="9"/>`;
  const hitch = `<path fill="#accaf9" stroke="none" d="M32 190l136-23 223 15-147 52Z"/><path fill="#225bb7" d="M87 68l212-33 23 11v123L101 214l-21-13Z"/>
 <path fill="#ffc44f" d="M101 79l221-33v126l-221 42Z"/><path fill="#dceaff" d="M133 103l154-23v73l-154 30Z"/><path fill="#6a9ff1" d="M133 103l19-3v70l-19 13Z"/><path d="M152 170l135-25M87 68l14 11M82 201l19 13"/>
 ${repeat(2, (i) => `<g transform="translate(${88 + i * 190} ${159 - i * 35})"><path fill="#ed9026" d="M0 0l28 9v29l19 6v-28l12 4v37L0 42Z"/><circle cx="12" cy="25" r="5" fill="white"/><path d="M9-72v-28l-16-4v-7l31 5v37" fill="#173c7f"/></g>`)}
 <path fill="#ffbf3b" d="M189 42l26 6v-22l13 4v78l-39-9Z"/>${repeat(4, (i) => `<circle cx="201" cy="${53 + i * 12}" r="3" fill="white"/>`)}<path d="M90 227l228-45M92 234l-4-14m232-31-4-14"/>`;
  return `<svg class="art" aria-hidden="true" viewBox="0 0 420 268" fill="none" stroke="#123769" stroke-linejoin="round" stroke-width="2.3">${{ ice, port, hitch }[id]}</svg>`;
}
