const icons={
 mortar:'<path d="M2 21h20M7 20l-3-3L15 4l4 3L8 20M14 3l6 5M12 15l5 6M4 13l7 6"/>',
 skyguard:'<path d="M12 2c-4 4-4 10-3 14h6c1-4 1-10-3-14ZM8 11l-4 5v3l5-3m7-5 4 5v3l-5-3M12 19v3M9 9h6"/>',
 shield:'<path d="M12 2 3 6v6c0 5 6 9 9 10 3-1 9-5 9-10V6L12 2Zm0 4v12"/>',
 camera:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/><circle cx="9" cy="12" r="3"/>',
 speaker:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
 silent:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
 arrow:'<path d="M4 12h15M13 5l7 7-7 7"/>',
 next:'<path d="m8 5 7 7-7 7"/>',
 play:'<path d="M4 20 12 3l8 17-8-5z"/><path d="M12 15v6"/>',
 team:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 6 0 0 1 14 0v1M16 5a3 3 0 1 1 0 6m2 3q4 1 4 6"/>',
 book:'<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1ZM12 6v14"/>',
 gear:'<path d="m9 3 1-1h4l1 3 3 .9 2-.6 2 4-2 2v2l2 2-2 4-3-.7-2 1-1 2.4h-4l-1-2.6-2-1-3 .7-2-4 2-2v-2l-2-2 2-4 3 .7 2-.9Z"/><circle cx="12" cy="12" r="3.3"/>',
 full:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',
 back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 map:'<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="12" ry="3" transform="rotate(-28 12 12)"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="3.6"/>',
 save:'<path d="M4 3h13l4 4v14H3V3Zm3 18v-8h10v8M8 3v5h8V3"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 target:'<circle cx="12" cy="12" r="7"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',
 bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
 shop:'<path d="M3 21h18V8l-9-5-9 5ZM7 21v-9h10v9M7 16h10"/>',
 log:'<path d="M4 3h16v18H4zM8 8h8m-8 4h8m-8 4h5"/>',
 import:'<path d="M4 15v5h16v-5M12 2v13m-5-5 5 5 5-5"/>'
}
export const icon=(k)=>'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" fill="none">'+icons[k]+'</svg>'
export const emblem='<svg aria-hidden="true" viewBox="0 0 82 56" fill="currentColor"><path d="M41 1 63 44 41 33 19 44ZM41 40l8 4-8 11-8-11Z"/><path d="M2 16h22l-3 6H8zm9 10h8l-3 6zm69-10H58l3 6h13zm-9 10h-8l3 6Z"/></svg>'
// Custom vector title lettering, scaled as a single continuous wordmark.
export const brand='<svg class="brand" viewBox="0 0 699 70" fill="currentColor" aria-label="Riftborne" role="img"><defs><path id="r" fill-rule="evenodd" d="M0 1h54l11 11v26L54 48l16 21H49L31 45H16v24H0zm16 14v16h30l3-3V18l-3-3z"/></defs><use href="#r"/><path d="M82 1h16v68H82zM115 1h63v14h-47v14h36v14h-36v26h-16zM187 1h69v14h-26v54h-17V15h-26z"/><path fill-rule="evenodd" d="M269 1h54l11 10v16l-7 7 9 9v16l-10 10h-57zm16 14v13h30l3-3v-7l-3-3zm0 26v14h32l3-3v-8l-3-3zM362 1h46l12 12v44l-12 12h-46l-12-12V13zm9 14-5 5v30l5 5h28l5-5V20l-5-5z"/><use href="#r" x="437"/><path d="M520 1h17l38 43V1h16v68h-17l-38-43v43h-16zM608 1h67v14h-51v13h41v13h-41v14h51v14h-67z"/></svg>'
