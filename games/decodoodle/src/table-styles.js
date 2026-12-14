import { assetUrl } from './asset-url.js'

// Only the phone can load the modern layout rules in visual-styles.js.
var paper = 'url("' + assetUrl('assets/reference-origami-white-paper.jpg') + '")'
var tissue = 'url("' + assetUrl('assets/reference-origami-tissue.jpg') + '")'
var notebook = 'linear-gradient(rgba(72,185,205,.15) 1px, transparent 1px),' +
  'linear-gradient(90deg, rgba(72,185,205,.15) 1px, transparent 1px),' +
  'linear-gradient(rgba(255,255,255,.66), rgba(255,255,255,.66)), ' + paper

export var TABLE_STYLES = [
  '@font-face { font-family: "Lilita One"; src: url("' + assetUrl('assets/lilita-one-regular.ttf') + '"); }',
  '* { box-sizing: border-box; }',
  'html, body { width: 100%; height: 100%; margin: 0; overflow: hidden; }',
  'html { font-size: calc(6px + 1.2vmin); }',
  '@media (max-width: 500px), (max-height: 500px) { html { font-size: 12px; } }',
  '@media (min-width: 1500px) and (min-height: 1500px) { html { font-size: 24px; } }',
  'h1, h2, p { margin: 0; font-weight: normal; }',
  '[hidden], .broken-picture-phone-table-status:empty { display: none !important; }',
  '.broken-picture-phone-table {',
  '  position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center;',
  '  width: 100%; height: 100%; padding: 4vmin; text-align: center; overflow: hidden;',
  '  font: 1rem/1.2 "Lilita One", sans-serif; color: #172663; word-wrap: break-word;',
  '  background: #fffef8; background-image: ' + notebook + '; background-size: 20px 20px, 20px 20px, cover, cover;',
  '}',
  '.broken-picture-phone-table-logo { position: absolute; width: 180px; top: 12px; left: 50%; transform: translateX(-50%); }',
  '.broken-picture-phone-table[data-phase="starting"] > img { top: 50%; width: 65vw; max-width: 380px; transform: translate(-50%, -50%); }',
  '.broken-picture-phone-title { font-size: 5vmin; color: #fffef8; text-shadow: -2px -2px #172663, 2px -2px #172663, -2px 2px #172663, 2px 2px #172663; }',
  '.broken-picture-phone-ready-row { display: flex; align-items: center; margin-top: 8px; max-width: 100%; }',
  '.broken-picture-phone-table-status, .broken-picture-phone-panel-title {',
  '  padding: 11px 19px; border: 5px solid #cae7e1; color: white; font-size: 1.6rem;',
  '  background: linear-gradient(rgba(0,158,171,.79), rgba(0,140,150,.79)), ' + tissue + '; background-size: auto, 220px;',
  '  box-shadow: 1px 3px 3px rgba(23,38,99,.22);',
  '}',
  '.broken-picture-phone-timer { flex: none; margin-left: 14px; width: 5.2em; padding: 10px 0; font-size: 1.24rem; color: white; background: #e7265e; transform: rotate(3deg); }',
  '@media (max-height: 480px) { .broken-picture-phone-table-logo { width: 25vh; top: 2vh; } .broken-picture-phone-title { font-size: 24px; } }',
  '.broken-picture-phone-table-results { padding: 3rem 5% 12px; }',
  '.broken-picture-phone-panel {',
  '  position: relative; width: 94%; max-width: 980px; height: 100%; padding: calc(1rem + 22px) 16px 32px;',
  '  border: 8px solid #f5326c; background: #fffef8 ' + paper + ' center/cover; box-shadow: 2px 4px 4px rgba(23,38,99,.22);',
  '}',
  '.broken-picture-phone-panel-title { position: absolute; z-index: 1; top: 0; left: 50%; transform: translate(-50%, -50%); font-size: 1.35rem; white-space: nowrap; max-width: 95%; overflow: hidden; text-overflow: ellipsis; }',
  '.broken-picture-phone-panel > img { top: auto; left: auto; right: 8px; bottom: 0; width: 96px; transform: none; }',
  '.broken-picture-phone-entries { position: relative; height: 100%; overflow-x: hidden; overflow-y: auto; overflow-anchor: none; }',
  '.broken-picture-phone-entries::-webkit-scrollbar { display: none; }',
  '.broken-picture-phone-entry { -webkit-animation: reveal .8s cubic-bezier(.22,1,.36,1); animation: reveal .8s cubic-bezier(.22,1,.36,1); }',
  '.broken-picture-phone-entry + .broken-picture-phone-entry { margin-top: 1.2vmin; }',
  '.broken-picture-phone-entry-label { margin-bottom: .6vmin; }',
  '.broken-picture-phone-entry-text { padding: 5px 11px; border: solid #ffbd3e; border-width: 8px 10px; font-size: 1.1rem;',
  '  background-image: ' + notebook + '; background-size: 20px 20px, 20px 20px, cover, cover; }',
  '.broken-picture-phone-drawing-paper { margin: 0 auto; width: 32vh; height: 32vh; min-width: 120px; min-height: 120px; max-width: 220px; max-height: 220px; border: 5px solid #172663; }',
  '.broken-picture-phone-entry-image { display: block; width: 100%; height: 100%; background: #fffef8; }',
  '@-webkit-keyframes reveal { from { opacity: 0; -webkit-transform: translateY(56px) rotate(-3deg) scale(.96); } 65% { opacity: 1; -webkit-transform: translateY(-8px) rotate(1deg); } 85% { -webkit-transform: translateY(3px) rotate(-.4deg); } }',
  '@keyframes reveal { from { opacity: 0; transform: translateY(56px) rotate(-3deg) scale(.96); } 65% { opacity: 1; transform: translateY(-8px) rotate(1deg); } 85% { transform: translateY(3px) rotate(-.4deg); } }',
].join('\n')
