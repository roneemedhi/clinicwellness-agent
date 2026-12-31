import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#12261a", "#f0fdf4"],
  ["#12261a", "#ffffff"],
  ["#36594a", "#f0fdf4"],
  ["#36594a", "#ffffff"],
  ["#166534", "#f0fdf4"],
  ["#166534", "#ffffff"],
  ["#ffffff", "#166534"],
  ["#eef7f0", "#071a0e"],
  ["#eef7f0", "#102b1a"],
  ["#bbe8c9", "#071a0e"],
  ["#bbe8c9", "#102b1a"],
  ["#86efac", "#071a0e"],
  ["#86efac", "#102b1a"],
  ["#071a0e", "#86efac"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("clinicwellness-agent theme contrast tests passed");
