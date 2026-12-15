import { assetUrl } from './asset-url.js'
import { FONT_FACE } from './font.js'

var paper = 'url("' + assetUrl('assets/paper.svg') + '")'
var notebook = 'linear-gradient(rgba(72,185,205,.12) 1px, transparent 1px),' +
  'linear-gradient(90deg, rgba(72,185,205,.12) 1px, transparent 1px),' +
  'linear-gradient(rgba(255,255,255,.64), rgba(255,255,255,.64)), ' + paper

function cut(selector, declarations, points) {
  return selector + ' { ' + declarations +
    ' -webkit-clip-path: polygon(' + points + ');' +
    ' clip-path: polygon(' + points + '); }'
}

var sheetCut = '1% 0, 27% 1.3%, 49% 0, 72% 1%, 99% 0, 100% 19%, 98.8% 48%,' +
  ' 100% 78%, 99% 100%, 71% 98.8%, 49% 100%, 23% 98.7%, 0 100%, 1.2% 71%, 0 48%, 1% 22%'
var stripCut = '2% 5%, 22% 0, 48% 3%, 73% 0, 99% 5%, 97% 28%, 100% 52%,' +
  ' 97% 96%, 68% 100%, 43% 97%, 2% 100%, 0 69%'
// Fixed corner cuts keep the border straight even on wide TVs.
function corners(a, b) {
  return a + 'px 0, calc(100% - ' + b + 'px) 0, 100% ' + b + 'px, 100% calc(100% - ' +
    a + 'px), calc(100% - ' + a + 'px) 100%, ' + b + 'px 100%, 0 calc(100% - ' + b + 'px), 0 ' + a + 'px'
}
var cardCut = corners(17, 10)
var entryCut = corners(9, 6)
var innerCut = corners(6, 3)

export var TABLE_STYLES = [
  FONT_FACE,
  '* { box-sizing: border-box; }',
  'html, body { width: 100%; height: 100%; margin: 0; overflow: hidden; }',
  'html { font-size: calc(6px + 1.2vmin); }',
  '@media (max-width: 500px), (max-height: 500px) { html { font-size: 12px; } }',
  '@media (min-width: 1500px) and (min-height: 1500px) { html { font-size: 24px; } }',
  'h1, h2, p { margin: 0; font-weight: normal; }',
  '[hidden], .broken-picture-phone-table-status:empty { display: none !important; }',
  '.broken-picture-phone-table { position: relative; z-index: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 100%; padding: 4vmin; overflow: hidden; text-align: center; color: #172663; font: 1rem/1.2 "Lilita One", sans-serif; word-wrap: break-word; background: #b8d9cd; background-image: radial-gradient(rgba(23,38,99,.08) 1px, transparent 1px); background-size: 22px 22px; }',
  cut('.broken-picture-phone-table::before', 'content: ""; position: absolute; z-index: 0; top: 2.4vmin; right: 2.4vmin; bottom: 2.4vmin; left: 2.4vmin; background: #fffef8; background-image: ' + notebook + '; background-size: 22px 22px, 22px 22px, cover, cover; filter: drop-shadow(3px 6px 2px rgba(23,38,99,.2));', sheetCut),
  '.broken-picture-phone-table-logo { position: absolute; z-index: 3; top: 3.5vmin; left: 50%; width: 25vw; max-width: 440px; height: auto; transform: translateX(-50%); }',
  '.broken-picture-phone-table[data-phase="starting"] > .broken-picture-phone-table-logo { top: 50%; width: 58vw; max-width: 650px; transform: translate(-50%, -50%); }',
  '.broken-picture-phone-table[data-phase="starting"] .broken-picture-phone-waiting-cat { display: none; }',
  '.broken-picture-phone-waiting-cat { position: relative; z-index: 2; display: block; flex: none; width: 42vmin; max-width: 520px; height: auto; margin: 7vh auto -3.4vmin; }',
  '.broken-picture-phone-table:not([data-phase="waiting_for_players"]) .broken-picture-phone-title { padding: 0; background: transparent; color: #fffef8; text-shadow: -2px -2px #172663, 2px -2px #172663, -2px 2px #172663, 2px 2px #172663; -webkit-clip-path: none; clip-path: none; }',
  cut('.broken-picture-phone-title', 'position: relative; z-index: 1; max-width: 94%; margin: 0 auto; padding: .45em 1em; color: #172663; background: #ffbf37; font-size: 6.4vmin; line-height: 1.18;', stripCut),
  '.broken-picture-phone-table[data-phase="waiting_for_players"] .broken-picture-phone-title { font-size: 5.6vmin; padding-top: .85em; }',
  '.broken-picture-phone-table[data-phase="waiting_for_players"] .broken-picture-phone-table-status { font-size: 1.35rem; color: #172663; padding: 0; filter: none; }',
  '.broken-picture-phone-table[data-phase="waiting_for_players"] .broken-picture-phone-table-status::before { display: none; }',
  '.broken-picture-phone-ready-row { position: relative; z-index: 1; display: flex; align-items: center; justify-content: center; max-width: 100%; margin-top: 1.5vh; }',
  '.broken-picture-phone-table-status { position: relative; z-index: 1; margin: 0; padding: .65em 1em; border: 0; color: #fff; font-size: 2rem; line-height: 1.2; background: transparent; filter: drop-shadow(2px 4px 2px rgba(23,38,99,.18)); }',
  cut('.broken-picture-phone-table-status::before', 'content: ""; position: absolute; z-index: -1; top: 0; right: 0; bottom: 0; left: 0; background: #009eab;', stripCut),
  cut('.broken-picture-phone-timer', ' position: relative; z-index: 1; flex: none; width: 5.2em; margin-left: 1em; padding: .55em .15em; color: white; font-size: 1.5rem; background: #f5326c; box-shadow: 2px 4px 0 #172663; transform: rotate(2deg);', stripCut),
  '.broken-picture-phone-table-results { padding: 3vmin 4vmin; }',
  '.broken-picture-phone-panel { position: relative; z-index: 1; width: 94%; max-width: 1500px; height: 100%; padding: calc(3.6rem + 12px) 2.5vw 3.2rem; background: transparent; filter: drop-shadow(3px 6px 2px rgba(23,38,99,.24)); }',
  cut('.broken-picture-phone-panel::before', 'content: ""; position: absolute; z-index: 0; top: 0; right: 0; bottom: 0; left: 0; background: #f5326c; pointer-events: none;', cardCut),
  cut('.broken-picture-phone-panel::after', 'content: ""; position: absolute; z-index: 0; top: 8px; right: 8px; bottom: 8px; left: 8px; background: #fffef8; background-image: ' + notebook + '; background-size: 22px 22px, 22px 22px, cover, cover; pointer-events: none;', corners(12, 5)),
  '.broken-picture-phone-panel-title { position: absolute; z-index: 2; top: 8px; left: 50%; max-width: 92%; padding: .55em 1em; overflow: hidden; color: #fff; font-size: 1.5rem; line-height: 1.1; white-space: nowrap; text-overflow: ellipsis; background: transparent; transform: translateX(-50%); filter: drop-shadow(1px 2px 1px rgba(23,38,99,.2)); }',
  cut('.broken-picture-phone-panel-title::before', 'content: ""; position: absolute; z-index: -1; top: 0; right: 0; bottom: 0; left: 0; background: #009eab;', stripCut),
  '.broken-picture-phone-panel > .broken-picture-phone-table-logo { position: absolute; z-index: 2; top: auto; right: 14px; bottom: 8px; left: auto; width: 100px; max-width: 20%; height: auto; transform: none; }',
  '.broken-picture-phone-entries { position: relative; z-index: 1; height: 100%; overflow-x: hidden; overflow-y: auto; }',
  '.broken-picture-phone-entries::-webkit-scrollbar { display: none; }',
  '.broken-picture-phone-entry { -webkit-animation: reveal .8s cubic-bezier(.22,1,.36,1); animation: reveal .8s cubic-bezier(.22,1,.36,1); }',
  '.broken-picture-phone-entry + .broken-picture-phone-entry { margin-top: 1.8vh; }',
  '.broken-picture-phone-entry-label { margin-bottom: 1px; color: #172663; font-size: 1rem; line-height: 1.1; }',
  '.broken-picture-phone-entry-text { position: relative; z-index: 1; padding: .65em 1em; border: 0; color: #172663; font-size: 1.4rem; line-height: 1.25; background: transparent; }',
  cut('.broken-picture-phone-entry-text::before', 'content: ""; position: absolute; z-index: -1; top: 0; right: 0; bottom: 0; left: 0; background: #ffbd3e;', entryCut),
  cut('.broken-picture-phone-entry-text::after', 'content: ""; position: absolute; z-index: -1; top: 6px; right: 8px; bottom: 6px; left: 8px; background: #fffef8; background-image: ' + notebook + '; background-size: 18px 18px, 18px 18px, cover, cover;', innerCut),
  cut('.broken-picture-phone-drawing-paper', ' margin: 0 auto; width: 34vh; height: 34vh; min-width: 120px; min-height: 120px; max-width: 300px; max-height: 300px; padding: 6px; background: #172663;', entryCut),
  cut('.broken-picture-phone-entry-image', 'display: block; width: 100%; height: 100%; background: #fffef8;', innerCut),
  '@-webkit-keyframes reveal { from { opacity: 0; -webkit-transform: translateY(56px) rotate(-3deg) scale(.96); } 65% { opacity: 1; -webkit-transform: translateY(-8px) rotate(1deg); } 85% { -webkit-transform: translateY(3px) rotate(-.4deg); } }',
  '@keyframes reveal { from { opacity: 0; transform: translateY(56px) rotate(-3deg) scale(.96); } 65% { opacity: 1; transform: translateY(-8px) rotate(1deg); } 85% { transform: translateY(3px) rotate(-.4deg); } }',
  '@media (max-height: 500px) { .broken-picture-phone-waiting-cat { width: 42vmin; } .broken-picture-phone-title { font-size: 5.8vmin; } .broken-picture-phone-table[data-phase="waiting_for_players"] .broken-picture-phone-title { font-size: 5.4vmin; } .broken-picture-phone-table-results { padding: 2vmin 3vmin; } .broken-picture-phone-panel { padding-top: calc(3.6rem + 12px); padding-bottom: 3rem; } .broken-picture-phone-drawing-paper { width: 30vh; height: 30vh; min-width: 96px; min-height: 96px; } }',
  '@media (max-width: 400px) { .broken-picture-phone-table[data-phase="waiting_for_players"] .broken-picture-phone-table-status { left: -1px; } .broken-picture-phone-table-logo { width: 32vw; } .broken-picture-phone-table-status { font-size: 1.45rem; } .broken-picture-phone-panel { width: 98%; padding-right: 3vw; padding-left: 3vw; } .broken-picture-phone-entry-text { font-size: 1.15rem; } .broken-picture-phone-panel-title { max-width: 94%; font-size: 1.2rem; } }',
].join('\n')
