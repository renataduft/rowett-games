/* Neepy, drawn so that the eyes, arms and mouth can move. Used by the game (NEEPY) and the printable feeder (neepyPrint). */
var NK = '<pattern id="ID" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#c0392b"/><rect y="8" width="24" height="8" fill="#1f2430" opacity=".55"/><rect x="8" width="8" height="24" fill="#1f2430" opacity=".55"/><rect y="11" width="24" height="2" fill="#2e8b57"/><rect x="11" width="2" height="24" fill="#2e8b57"/><rect y="2" width="24" height="1.5" fill="#f2b705"/><rect x="2" width="1.5" height="24" fill="#f2b705"/></pattern>';
function neepyDefs(k){ return '<defs>' + NK.replace("ID", k + "kt") + '<linearGradient id="' + k + 'gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a9e"/><stop offset=".42" stop-color="#b98cc6"/><stop offset=".6" stop-color="#f6e3a8"/><stop offset="1" stop-color="#efd48a"/></linearGradient></defs>'; }
var N_LEAF = '<path d="M150 60q-30-40-50-30 20 6 40 34zM150 60q8-46 30-50-12 20-22 52zM150 60q34-26 56-14-24 2-48 20z" fill="#3f8f4e" stroke="#2c6b39" stroke-width="3" stroke-linejoin="round"/>';
var N_BODY = 'M150 60C236 60 254 146 232 198C214 234 182 250 150 250C118 250 86 234 68 198C46 146 64 60 150 60z';
function nHat(k){ return '<g transform="translate(0 -30)"><path d="M96 96Q150 52 204 96Q206 108 150 108Q94 108 96 96z" fill="#2b3a55" stroke="#17213a" stroke-width="3"/><path d="M98 104Q150 114 202 104" stroke="url(#' + k + 'kt)" stroke-width="9" fill="none"/><circle cx="150" cy="62" r="12" fill="#d6453d" stroke="#8e2a25" stroke-width="3"/></g>'; }
function nKilt(k){ return '<path d="M68 204Q150 232 232 204L222 232Q150 268 78 232z" fill="url(#' + k + 'kt)" stroke="#8e2a25" stroke-width="3"/><path d="M68 204Q150 232 232 204" stroke="#5a3a1e" stroke-width="7" fill="none"/><rect x="140" y="215" width="20" height="13" rx="3" fill="#f2b705" stroke="#5a3a1e" stroke-width="2"/><rect x="142" y="231" width="16" height="21" rx="5" fill="#fff7e8" stroke="#5a3a1e" stroke-width="2"/>'; }
function arm(d, x, y, c){ return '<g class="' + c + '"><path d="' + d + '" stroke="#6a4479" stroke-width="19" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#b98cc6" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="12" fill="#efd48a" stroke="#6a4479" stroke-width="3.5"/></g>'; }
var NEEPY = '<svg class="neepy idle" viewBox="0 0 300 300" role="img" aria-label="Neepy the neep">' + neepyDefs("n") +
  '<ellipse cx="150" cy="284" rx="76" ry="9" fill="#20401a" opacity=".25"/>' +
  '<g class="n-all"><g class="n-legs"><path d="M134 240L128 272M166 240L172 272" stroke="#6a4479" stroke-width="15" stroke-linecap="round"/><ellipse cx="124" cy="276" rx="19" ry="8.5" fill="#1f2430"/><ellipse cx="176" cy="276" rx="19" ry="8.5" fill="#1f2430"/></g>' +
  '<g class="n-top"><g class="n-leaf">' + N_LEAF + '</g>' +
  '<g class="a-down">' + arm("M64 178Q36 194 34 222", 34, 224, "al") + arm("M236 178Q264 194 266 222", 266, 224, "ar") + '</g>' +
  '<g class="a-up">' + arm("M66 168Q34 144 36 104", 36, 100, "al") + arm("M234 168Q266 144 264 104", 264, 100, "ar") + '</g>' +
  '<path d="' + N_BODY + '" fill="url(#ngr)" stroke="#6a4479" stroke-width="5"/>' + nKilt("n") + nHat("n") +
  '<g class="eyes-open"><ellipse cx="124" cy="116" rx="15" ry="18" fill="#fff" stroke="#1f2a28" stroke-width="3.5"/><ellipse cx="176" cy="116" rx="15" ry="18" fill="#fff" stroke="#1f2a28" stroke-width="3.5"/>' +
  '<g class="pupils"><circle cx="124" cy="118" r="8.5" fill="#1f2a28"/><circle cx="127" cy="115" r="2.8" fill="#fff"/><circle cx="176" cy="118" r="8.5" fill="#1f2a28"/><circle cx="179" cy="115" r="2.8" fill="#fff"/></g></g>' +
  '<g class="eyes-happy" fill="none" stroke="#1f2a28" stroke-width="6" stroke-linecap="round"><path d="M109 122Q124 102 139 122M161 122Q176 102 191 122"/></g>' +
  '<g class="cheeks" fill="#f29a9a" opacity=".85"><ellipse cx="92" cy="150" rx="13" ry="8"/><ellipse cx="208" cy="150" rx="13" ry="8"/></g>' +
  '<g class="puff" fill="#c99bd4" stroke="#6a4479" stroke-width="3"><circle cx="100" cy="164" r="19"/><circle cx="200" cy="164" r="19"/></g>' +
  '<g class="m m-smile"><path d="M124 158Q150 182 176 158" stroke="#1f2a28" stroke-width="6" fill="none" stroke-linecap="round"/></g>' +
  '<g class="m m-talk"><ellipse cx="150" cy="167" rx="19" ry="14" fill="#4a1430" stroke="#1f2a28" stroke-width="4"/><path d="M138 174Q150 164 162 174Q150 184 138 174z" fill="#f07c7c"/></g>' +
  '<g class="m m-open"><path d="M150 138C186 138 200 152 198 168C195 192 174 203 150 203C126 203 105 192 102 168C100 152 114 138 150 138z" fill="#4a1430" stroke="#1f2a28" stroke-width="5"/><path d="M121 194Q150 164 179 194Q150 206 121 194z" fill="#f07c7c"/><path d="M132 141h36v9q-18 5-36 0z" fill="#fff"/></g>' +
  '<g class="m m-chew"><path d="M130 168Q140 160 150 168Q160 176 170 168" stroke="#1f2a28" stroke-width="6" fill="none" stroke-linecap="round"/></g>' +
  '<g class="m m-grin"><path d="M118 154H182Q178 192 150 192Q122 192 118 154z" fill="#4a1430" stroke="#1f2a28" stroke-width="5" stroke-linejoin="round"/><path d="M130 184Q150 168 170 184Q150 198 130 184z" fill="#f07c7c"/></g>' +
  '</g></g></svg>';
