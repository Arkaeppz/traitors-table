// Painted rendering: plates, illustrated suit emblems, cards, hands.
// Card faces are parchment with a double gilt frame, corner flourishes
// and a hand-drawn suit emblem (flame / wave / rose / crown) shaded in
// three tones — the same painted class as the plates behind them.

const PLATES = {
  tavern: 'assets/tavern-plate.jpg',
  victory: 'assets/victory-plate.jpg',
  defeat: 'assets/defeat-plate.jpg',
};
const plateImgs = {};
for (const k in PLATES) { plateImgs[k] = new Image(); plateImgs[k].src = PLATES[k]; }

function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

function text(t, x, y, size, color, align, weight) {
  ctx.fillStyle = color || '#fff';
  ctx.font = (weight || 800) + ' ' + size + 'px Georgia,serif';
  ctx.textAlign = align || 'left';
  ctx.fillText(t, x, y);
}

function drawPlate(x, y, w, h, which, zoom, fx) {
  const im = plateImgs[which || 'tavern'];
  ctx.save(); rr(x, y, w, h, 18); ctx.clip();
  if (im.complete && im.naturalWidth) {
    const z = zoom || 1;
    const sw = im.naturalWidth / z, sh = im.naturalHeight / z;
    const sx = (im.naturalWidth - sw) * (fx == null ? 0.5 : fx);
    const sy = (im.naturalHeight - sh) / 2;
    ctx.drawImage(im, sx, sy, sw, sh, x, y, w, h);
  } else {
    ctx.fillStyle = '#17384a'; ctx.fillRect(x, y, w, h);
  }
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, 'rgba(255,243,196,.42)');
  g.addColorStop(1, 'rgba(255,183,3,.16)');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // Chandelier glow + velvet drapes: senja luxury over the painting.
  const glow = ctx.createRadialGradient(x+w/2,y+40,10,x+w/2,y+40,w*0.55);
  glow.addColorStop(0,'rgba(255,230,140,.55)'); glow.addColorStop(.45,'rgba(255,140,40,.20)');
  glow.addColorStop(1,'rgba(255,140,40,0)');
  ctx.fillStyle=glow; ctx.fillRect(x,y,w,h);
  [-1,1].forEach(side=>{ const dx=side<0?x:x+w;
    const dg=ctx.createLinearGradient(dx,0,dx-side*90,0);
    dg.addColorStop(0,'rgba(251,86,7,.55)'); dg.addColorStop(1,'rgba(251,86,7,0)');
    ctx.fillStyle=dg; ctx.fillRect(side<0?x:x+w-90,y,90,h); });
  // Chandelier: gilt ring, candles, hanging crystals over the table.
  ctx.save(); ctx.translate(x+w/2,y+54);
  ctx.strokeStyle='#e8b64c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-54);ctx.lineTo(0,-14);ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,0,120,20,0,0,7);ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,16,78,13,0,0,7);ctx.stroke();
  for(let i=0;i<9;i++){const cx=-112+i*28,cy=Math.sin(i/8*Math.PI)*-8;
    ctx.fillStyle='#fff3c4';ctx.fillRect(cx-2,cy-20,4,14);
    const fg=ctx.createRadialGradient(cx,cy-26,1,cx,cy-26,16);
    fg.addColorStop(0,'rgba(255,220,120,.95)');fg.addColorStop(1,'rgba(255,160,40,0)');
    ctx.fillStyle=fg;ctx.beginPath();ctx.arc(cx,cy-26,16,0,7);ctx.fill();
    ctx.fillStyle='#e9d5ff';ctx.beginPath();ctx.moveTo(cx,cy+8);ctx.lineTo(cx+4,cy+20);ctx.lineTo(cx,cy+30);ctx.lineTo(cx-4,cy+20);ctx.fill();}
  ctx.restore();
  // Coin + gem piles in the near corners: the stakes, in frame.
  [[x+92,y+h-44],[x+w-92,y+h-44]].forEach(([px,py],side)=>{
    for(let i=0;i<22;i++){const cx=px+((i*37)%76)-38,cy=py-Math.abs((i*23)%26);
      ctx.beginPath();ctx.ellipse(cx,cy,13,5,0,0,7);
      ctx.fillStyle=i%5?'#e8b64c':'#ffd166';ctx.fill();ctx.strokeStyle='#8a5a12';ctx.lineWidth=1;ctx.stroke();}
    ['#c2187a','#7c5cd6','#2e86ab'].forEach((g,i)=>{ctx.save();ctx.translate(px-24+i*24,py-30);ctx.rotate(.7);
      ctx.fillStyle=g;ctx.fillRect(-7,-7,14,14);ctx.strokeStyle='#fff7dd';ctx.strokeRect(-7,-7,14,14);ctx.restore();});});
  ctx.fillStyle='rgba(255,233,176,.85)';
  for(let i=0;i<26;i++){ const sx=x+((i*197)%Math.floor(w)), sy=y+((i*89)%Math.floor(h*0.6));
    ctx.beginPath();ctx.arc(sx,sy,i%3?1.4:2.4,0,7);ctx.fill(); }
  ctx.restore();
  // Gilt filigree corners on the frame.
  [[x+8,y+8,1,1],[x+w-8,y+8,-1,1],[x+8,y+h-8,1,-1],[x+w-8,y+h-8,-1,-1]].forEach(([cx,cy,dx,dy])=>{
    ctx.strokeStyle='#ffd166';ctx.lineWidth=3;ctx.lineCap='round';
    ctx.beginPath();ctx.arc(cx+dx*13,cy+dy*13,8,0,7);ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx+dx*4,cy+dy*30);ctx.quadraticCurveTo(cx+dx*30,cy+dy*30,cx+dx*30,cy+dy*4);ctx.stroke(); });
  ctx.strokeStyle = '#e8b64c'; ctx.lineWidth = 4; rr(x, y, w, h, 18); ctx.stroke();
  ctx.strokeStyle = 'rgba(251,86,7,.65)'; ctx.lineWidth = 1.5; rr(x+5, y+5, w-10, h-10, 14); ctx.stroke();
}

// --- Illustrated suit emblems, drawn at (0,0) inside a r-radius medallion ---

function emblemFlame(s, r) {
  // Layered flame: outer tongue, inner tongue, bright core, ember sparks.
  const tongue = (w, h, lean, fill) => {
    ctx.beginPath();
    ctx.moveTo(-w, r * 0.62);
    ctx.bezierCurveTo(-w * 1.15, r * 0.1, -w * 0.25, -r * 0.25, lean, -h);
    ctx.bezierCurveTo(w * 0.55, -r * 0.3, w * 1.1, r * 0.15, w, r * 0.62);
    ctx.bezierCurveTo(w * 0.4, r * 0.85, -w * 0.4, r * 0.85, -w, r * 0.62);
    ctx.fillStyle = fill; ctx.fill();
  };
  tongue(r * 0.52, r * 0.95, r * 0.12, s.dark);
  tongue(r * 0.4, r * 0.78, r * 0.05, s.color);
  tongue(r * 0.24, r * 0.52, 0, '#f2a541');
  tongue(r * 0.12, r * 0.3, 0, '#ffe3a3');
  ctx.fillStyle = s.color;
  [[-0.62, -0.35, 0.07], [0.58, -0.55, 0.06], [0.4, -0.95, 0.05]].forEach(([px, py, pr]) => {
    ctx.beginPath(); ctx.arc(px * r, py * r, pr * r, 0, 7); ctx.fill();
  });
  // Log the flame sits on.
  ctx.strokeStyle = '#5a3a1e'; ctx.lineWidth = r * 0.13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-r * 0.55, r * 0.78); ctx.lineTo(r * 0.55, r * 0.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-r * 0.5, r * 0.68); ctx.lineTo(r * 0.5, r * 0.82); ctx.stroke();
}

function emblemWave(s, r) {
  // Moon over three crested waves with foam dots.
  ctx.beginPath(); ctx.arc(r * 0.38, -r * 0.55, r * 0.3, 0, 7);
  ctx.fillStyle = '#f2dda8'; ctx.fill();
  ctx.beginPath(); ctx.arc(r * 0.52, -r * 0.66, r * 0.26, 0, 7);
  ctx.fillStyle = s.pale; ctx.globalAlpha = 0.0; ctx.fill(); ctx.globalAlpha = 1;
  const wave = (y, amp, fill) => {
    ctx.beginPath();
    ctx.moveTo(-r * 0.85, y);
    for (let i = 0; i < 3; i++) {
      const x0 = -r * 0.85 + i * r * 0.57;
      ctx.bezierCurveTo(x0 + r * 0.14, y - amp, x0 + r * 0.3, y - amp, x0 + r * 0.42, y);
      ctx.bezierCurveTo(x0 + r * 0.5, y + amp * 0.5, x0 + r * 0.55, y + amp * 0.4, x0 + r * 0.57, y);
    }
    ctx.lineTo(r * 0.85, r * 0.85); ctx.lineTo(-r * 0.85, r * 0.85);
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  };
  wave(r * 0.05, r * 0.34, s.color);
  wave(r * 0.34, r * 0.3, s.dark);
  wave(r * 0.6, r * 0.26, '#0d2c3f');
  ctx.fillStyle = '#eaf6fb';
  [[-0.55, -0.08], [0.02, -0.14], [0.58, -0.06], [-0.3, 0.22], [0.34, 0.2]].forEach(([px, py]) => {
    ctx.beginPath(); ctx.arc(px * r, py * r, r * 0.055, 0, 7); ctx.fill();
  });
}

function emblemRose(s, r) {
  // Thorn rose: stem with thorns, two leaves, spiralled petals.
  ctx.strokeStyle = s.dark; ctx.lineWidth = r * 0.09; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, r * 0.9);
  ctx.bezierCurveTo(-r * 0.18, r * 0.45, r * 0.16, r * 0.2, 0, -r * 0.08);
  ctx.stroke();
  // Thorns.
  ctx.fillStyle = s.dark;
  [[-0.1, 0.55, -1], [0.1, 0.32, 1]].forEach(([px, py, dir]) => {
    ctx.beginPath();
    ctx.moveTo(px * r, py * r);
    ctx.lineTo((px + dir * 0.3) * r, (py - 0.1) * r);
    ctx.lineTo(px * r, (py + 0.14) * r);
    ctx.closePath(); ctx.fill();
  });
  // Leaves.
  const leaf = (x, y, dir) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + dir * r * 0.4, y - r * 0.22, x + dir * r * 0.62, y + r * 0.02, x + dir * r * 0.66, y + r * 0.16);
    ctx.bezierCurveTo(x + dir * r * 0.34, y + r * 0.24, x + dir * r * 0.12, y + r * 0.16, x, y);
    ctx.fillStyle = s.color; ctx.fill();
    ctx.strokeStyle = s.dark; ctx.lineWidth = r * 0.035;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dir * r * 0.6, y + r * 0.12); ctx.stroke();
  };
  leaf(-r * 0.06, r * 0.62, -1);
  leaf(r * 0.06, r * 0.44, 1);
  // Petals: outer ring, inner ring, spiral heart.
  const petalRing = (rad, n, fill, phase) => {
    for (let i = 0; i < n; i++) {
      const a = phase + (i / n) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * rad * 0.62, -r * 0.42 + Math.sin(a) * rad * 0.62,
        rad * 0.52, rad * 0.36, a, 0, 7);
      ctx.fillStyle = fill; ctx.fill();
      ctx.strokeStyle = 'rgba(35,64,44,.55)'; ctx.lineWidth = r * 0.03; ctx.stroke();
    }
  };
  petalRing(r * 0.52, 6, '#c65b6e', 0.3);
  petalRing(r * 0.36, 5, '#a83a50', 0.9);
  ctx.beginPath(); ctx.arc(0, -r * 0.42, r * 0.17, 0, 7);
  ctx.fillStyle = '#7e2438'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, -r * 0.42, r * 0.09, 0.4, 5.2);
  ctx.strokeStyle = '#e8a0ae'; ctx.lineWidth = r * 0.045; ctx.stroke();
}

function emblemCrown(s, r) {
  // Gilt crown: three points with orbs, jewel band, cross finial.
  const bandY = r * 0.42;
  ctx.beginPath();
  ctx.moveTo(-r * 0.78, bandY);
  ctx.lineTo(-r * 0.66, -r * 0.42);
  ctx.lineTo(-r * 0.3, -r * 0.02);
  ctx.lineTo(0, -r * 0.62);
  ctx.lineTo(r * 0.3, -r * 0.02);
  ctx.lineTo(r * 0.66, -r * 0.42);
  ctx.lineTo(r * 0.78, bandY);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, -r * 0.62, 0, bandY);
  g.addColorStop(0, '#f2dda8'); g.addColorStop(0.55, s.color); g.addColorStop(1, s.dark);
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = s.dark; ctx.lineWidth = r * 0.05; ctx.stroke();
  // Point orbs.
  [[-0.66, -0.52], [0, -0.74], [0.66, -0.52]].forEach(([px, py]) => {
    ctx.beginPath(); ctx.arc(px * r, py * r, r * 0.11, 0, 7);
    ctx.fillStyle = '#ffe9b0'; ctx.fill();
    ctx.strokeStyle = s.dark; ctx.lineWidth = r * 0.035; ctx.stroke();
  });
  // Band with jewels.
  rr(-r * 0.8, bandY, r * 1.6, r * 0.34, r * 0.08);
  ctx.fillStyle = s.dark; ctx.fill();
  const jewels = ['#c0392b', '#2e86ab', '#5a9367', '#c0392b', '#2e86ab'];
  jewels.forEach((j, i) => {
    const x = -r * 0.58 + i * r * 0.29;
    ctx.beginPath();
    ctx.moveTo(x, bandY + r * 0.05);
    ctx.lineTo(x + r * 0.1, bandY + r * 0.17);
    ctx.lineTo(x, bandY + r * 0.29);
    ctx.lineTo(x - r * 0.1, bandY + r * 0.17);
    ctx.closePath(); ctx.fillStyle = j; ctx.fill();
  });
  // Shine strokes on the points.
  ctx.strokeStyle = 'rgba(255,244,200,.8)'; ctx.lineWidth = r * 0.045; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.3); ctx.lineTo(-r * 0.44, r * 0.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(r * 0.08, -r * 0.44); ctx.lineTo(r * 0.14, r * 0.2); ctx.stroke();
}

function emblemMask(s, r) {
  // Velvet masquerade mask: two eye slits, gilt trim, ribbon tails.
  ctx.beginPath();
  ctx.moveTo(-r*0.85,-r*0.25);
  ctx.bezierCurveTo(-r*0.5,-r*0.75,r*0.5,-r*0.75,r*0.85,-r*0.25);
  ctx.bezierCurveTo(r*0.7,r*0.45,r*0.25,r*0.55,0,r*0.3);
  ctx.bezierCurveTo(-r*0.25,r*0.55,-r*0.7,r*0.45,-r*0.85,-r*0.25);
  const g=ctx.createLinearGradient(0,-r*0.7,0,r*0.55);
  g.addColorStop(0,'#e84393'); g.addColorStop(.6,s.color); g.addColorStop(1,s.dark);
  ctx.fillStyle=g; ctx.fill();
  ctx.strokeStyle='#e8b64c'; ctx.lineWidth=r*0.06; ctx.stroke();
  ctx.fillStyle='#2a0618';
  [-0.38,0.38].forEach(px=>{ctx.beginPath();ctx.ellipse(px*r,-r*0.18,r*0.2,r*0.1,px<0?-0.25:0.25,0,7);ctx.fill();});
  ctx.strokeStyle='#ffd166'; ctx.lineWidth=r*0.05; ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-r*0.8,-r*0.3);ctx.quadraticCurveTo(-r*1.0,r*0.3,-r*0.72,r*0.85);ctx.stroke();
  ctx.beginPath();ctx.moveTo(r*0.8,-r*0.3);ctx.quadraticCurveTo(r*1.0,r*0.3,r*0.72,r*0.85);ctx.stroke();
  ctx.beginPath();ctx.arc(0,-r*0.52,r*0.12,0,7);ctx.fillStyle='#ffd166';ctx.fill();
}
function emblemMoon(s, r) {
  // Onyx crescent over a faceted gem, stars around.
  ctx.beginPath();ctx.arc(-r*0.08,-r*0.34,r*0.52,0,7);ctx.fillStyle='#e9d5ff';ctx.fill();
  ctx.beginPath();ctx.arc(r*0.18,-r*0.5,r*0.46,0,7);ctx.fillStyle=s.pale;ctx.fill();
  ctx.fillStyle='#ffd166';
  [[0.62,-0.7],[0.8,-0.25],[-0.72,-0.72]].forEach(([px,py])=>{
    ctx.beginPath();ctx.moveTo(px*r,(py-0.14)*r);ctx.lineTo((px+0.05)*r,py*r);
    ctx.lineTo(px*r,(py+0.14)*r);ctx.lineTo((px-0.05)*r,py*r);ctx.closePath();ctx.fill();});
  const gem=(x,y,w,h,fill)=>{ctx.beginPath();ctx.moveTo(x,y-h);ctx.lineTo(x+w,y);
    ctx.lineTo(x,y+h);ctx.lineTo(x-w,y);ctx.closePath();ctx.fillStyle=fill;ctx.fill();};
  gem(0,r*0.48,r*0.34,r*0.42,s.color); gem(-r*0.1,r*0.4,r*0.16,r*0.3,'#a78bfa');
  ctx.strokeStyle=s.dark;ctx.lineWidth=r*0.04;
  ctx.beginPath();ctx.moveTo(-r*0.34,r*0.48);ctx.lineTo(r*0.34,r*0.48);ctx.stroke();
}
function emblemKey(s,r){ctx.strokeStyle=s.dark;ctx.lineWidth=r*.16;ctx.lineCap='round';
 ctx.beginPath();ctx.arc(-r*.34,-r*.34,r*.42,0,7);ctx.stroke();
 ctx.strokeStyle='#e8b64c';ctx.lineWidth=r*.07;ctx.beginPath();ctx.arc(-r*.34,-r*.34,r*.3,0,7);ctx.stroke();
 ctx.strokeStyle=s.dark;ctx.lineWidth=r*.17;ctx.beginPath();ctx.moveTo(-r*.05,-r*.05);ctx.lineTo(r*.68,r*.68);ctx.stroke();
 ctx.lineWidth=r*.13;ctx.beginPath();ctx.moveTo(r*.42,r*.42);ctx.lineTo(r*.72,r*.3);ctx.stroke();
 ctx.beginPath();ctx.moveTo(r*.6,r*.6);ctx.lineTo(r*.9,r*.48);ctx.stroke();
 ctx.beginPath();ctx.arc(-r*.34,-r*.34,r*.13,0,7);ctx.fillStyle='#c0392b';ctx.fill();}
function emblemHeart(s,r){ctx.beginPath();ctx.moveTo(0,r*.78);
 ctx.bezierCurveTo(-r*1.05,r*.1,-r*.72,-r*.78,-r*.3,-r*.78);
 ctx.bezierCurveTo(-r*.08,-r*.78,0,-r*.55,0,-r*.38);
 ctx.bezierCurveTo(0,-r*.55,r*.08,-r*.78,r*.3,-r*.78);
 ctx.bezierCurveTo(r*.72,-r*.78,r*1.05,r*.1,0,r*.78);
 const g=ctx.createLinearGradient(0,-r*.8,0,r*.8);g.addColorStop(0,'#e74c3c');g.addColorStop(1,s.dark);
 ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#ffd166';ctx.lineWidth=r*.05;ctx.stroke();
 ctx.strokeStyle='#f5e6c8';ctx.lineWidth=r*.09;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(-r*.55,-r*.72);ctx.lineTo(r*.5,r*.55);ctx.stroke();
 ctx.strokeStyle='#e8b64c';ctx.lineWidth=r*.12;ctx.beginPath();ctx.moveTo(-r*.72,-r*.42);ctx.lineTo(-r*.38,-r*.78);ctx.stroke();}
const EMBLEMS = { ember: emblemFlame, tide: emblemWave, thorn: emblemRose, gilt: emblemCrown, velvet: emblemMask, onyx: emblemMoon, ivory: emblemKey, crimson: emblemHeart };

function drawEmblem(card, x, y, r) {
  const s = suitOf(card);
  ctx.save();
  ctx.translate(x, y);
  // Medallion wash behind the emblem, suit-pale like a painted roundel.
  ctx.beginPath(); ctx.arc(0, 0, r * 1.12, 0, 7);
  ctx.fillStyle = s.pale; ctx.globalAlpha = 0.55; ctx.fill(); ctx.globalAlpha = 1;
  ctx.strokeStyle = s.dark; ctx.lineWidth = Math.max(1.5, r * 0.045); ctx.stroke();
  EMBLEMS[card.suit](s, r);
  ctx.restore();
}

// Deterministic parchment speckle so faces read as painted stock.
function parchment(w, h, seed) {
  const rnd = seededRandom(seed * 7919 + 13);
  ctx.fillStyle = 'rgba(146,110,64,.16)';
  for (let i = 0; i < 46; i++) {
    ctx.beginPath();
    ctx.arc(-w / 2 + rnd() * w, -h / 2 + rnd() * h, 0.8 + rnd() * 1.8, 0, 7);
    ctx.fill();
  }
}

function cornerFlourish(x, y, dirX, dirY, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + dirX * 16, y);
  ctx.quadraticCurveTo(x, y, x, y + dirY * 16);
  ctx.stroke();
  ctx.beginPath(); ctx.arc(x + dirX * 5, y + dirY * 5, 2.2, 0, 7);
  ctx.fillStyle = color; ctx.fill();
}

function drawCard(card, x, y, w, h, faceUp, tilt, glow) {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(tilt || 0);
  if (glow) { ctx.shadowColor = '#ffbe0b'; ctx.shadowBlur = 42; }
  rr(-w / 2, -h / 2, w, h, 14);
  const face = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
  if (faceUp) { face.addColorStop(0, '#fbf3df'); face.addColorStop(1, '#eed9ae'); }
  else { face.addColorStop(0, '#ff8c42'); face.addColorStop(.55,'#fb5607'); face.addColorStop(1, '#c73e00'); }
  ctx.fillStyle = face; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = faceUp ? suitOf(card).dark : '#d9a441';
  ctx.lineWidth = 5; ctx.stroke();
  if (!faceUp) {
    ctx.strokeStyle = 'rgba(217,164,65,.85)'; ctx.lineWidth = 2;
    rr(-w / 2 + 11, -h / 2 + 11, w - 22, h - 22, 10); ctx.stroke();
    // Painted card back: gilt sun over harbour waves.
    ctx.beginPath(); ctx.arc(0, -h * 0.16, w * 0.2, 0, 7);
    ctx.fillStyle = '#d9a441'; ctx.fill();
    ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * w * 0.27, -h * 0.16 + Math.sin(a) * w * 0.27);
      ctx.lineTo(Math.cos(a) * w * 0.36, -h * 0.16 + Math.sin(a) * w * 0.36);
      ctx.stroke();
    }
    ctx.strokeStyle='rgba(232,182,76,.35)';ctx.lineWidth=1.2;
    for(let d=-3;d<=3;d++){ctx.beginPath();ctx.moveTo(d*w*0.16,-h/2+14);ctx.lineTo(d*w*0.16+h*0.32,h/2-14);ctx.stroke();
      ctx.beginPath();ctx.moveTo(d*w*0.16,-h/2+14);ctx.lineTo(d*w*0.16-h*0.32,h/2-14);ctx.stroke();}
    ctx.strokeStyle = 'rgba(168,211,230,.9)'; ctx.lineWidth = 3;
    for (let row = 0; row < 3; row++) {
      const wy = h * 0.14 + row * h * 0.11;
      ctx.beginPath();
      for (let i = 0; i <= 4; i++) {
        const wx = -w * 0.34 + i * w * 0.17;
        if (i === 0) ctx.moveTo(wx, wy);
        else ctx.quadraticCurveTo(wx - w * 0.085, wy - 7, wx, wy);
      }
      ctx.stroke();
    }
    ctx.restore();
    return;
  }
  const s = suitOf(card);
  parchment(w, h, card.value * 6 + SUITS.indexOf(s));
  // Suit banner across the top: colour reads before the name does.
  ctx.save(); rr(-w/2+3,-h/2+3,w-6,30,12); ctx.clip();
  const bg=ctx.createLinearGradient(-w/2,0,w/2,0);
  bg.addColorStop(0,s.dark); bg.addColorStop(.5,s.color); bg.addColorStop(1,s.dark);
  ctx.fillStyle=bg; ctx.fillRect(-w/2,-h/2,w,34); ctx.restore();
  text(s.name.toUpperCase(),0,-h/2+24,15,'#fff7dd','center');
  // Holographic foil sweep: violet-to-gold diagonal sheen, clipped to face.
  ctx.save(); rr(-w/2+3,-h/2+3,w-6,h-6,12); ctx.clip();
  const foil = ctx.createLinearGradient(-w/2,-h/2,w/2,h/2);
  foil.addColorStop(0,'rgba(255,255,255,0)'); foil.addColorStop(.38,'rgba(255,190,11,.22)');
  foil.addColorStop(.5,'rgba(255,209,102,.34)'); foil.addColorStop(.62,'rgba(255,140,40,.16)');
  foil.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle = foil; ctx.fillRect(-w/2,-h/2,w,h); ctx.restore();
  if (card.value >= 15) { // rarity gem for court-and-above faces
    ctx.save(); ctx.translate(w/2-20,-h/2+24); ctx.rotate(Math.PI/4);
    ctx.fillStyle = card.value>=21 ? '#c084fc' : '#e8b64c'; ctx.fillRect(-7,-7,14,14);
    ctx.strokeStyle='#fff7dd'; ctx.lineWidth=1.5; ctx.strokeRect(-7,-7,14,14); ctx.restore();
  }
  // Double gilt frame + corner flourishes.
  ctx.strokeStyle = 'rgba(217,164,65,.9)'; ctx.lineWidth = 1.8;
  rr(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14, 10); ctx.stroke();
  cornerFlourish(-w / 2 + 12, -h / 2 + 12, 1, 1, s.dark);
  cornerFlourish(w / 2 - 12, -h / 2 + 12, -1, 1, s.dark);
  cornerFlourish(-w / 2 + 12, h / 2 - 12, 1, -1, s.dark);
  cornerFlourish(w / 2 - 12, h / 2 - 12, -1, -1, s.dark);
  // Value + mini emblem top-left, mirrored bottom-right.
  text(card.value, -w / 2 + 13, -h / 2 + 66, 34, s.color);
  drawEmblem(card, -w / 2 + 25, -h / 2 + 88, 11);
  // Hero emblem centre.
  drawEmblem(card, 0, -h * 0.04, Math.min(w, h) * 0.32);
  // Name ribbon + cost.
  rr(-w/2+10, h/2-62, w-20, 56, 8);
  ctx.fillStyle='rgba(251,243,223,.88)'; ctx.fill();
  ctx.strokeStyle='rgba(217,164,65,.8)'; ctx.lineWidth=1.2; ctx.stroke();
  const parts = card.name.split(' of ');
  text(parts[0], 0, h / 2 - 42, parts[0].length > 8 ? 15 : 20, '#33241a', 'center');
  text('of ' + parts[1], 0, h / 2 - 23, 16, s.dark, 'center');
  const rarity = card.value>=29?'MYTHIC':card.value>=21?'ROYAL':card.value>=15?'COURT':'COMMON';
  text(card.cost + ' · ' + rarity, 0, h / 2 - 6, 11.5, card.value>=21?'#7c3aed':s.dark, 'center');
  ctx.restore();
}

function drawHand(cards, cx, y, w, h, faceUp, selected) {
  const gap = w * 1.04;
  const start = cx - gap * (cards.length - 1) / 2;
  cards.forEach((c, i) => drawCard(
    c, start + i * gap - w / 2,
    y - (i === selected ? 30 : 0) + Math.sin((typeof animT==='number'?animT:0) * 2.4 + i * 1.1) * 7,
    w, h, faceUp, (i - (cards.length - 1) / 2) * 0.025 + Math.sin((typeof animT==='number'?animT:0)*1.8+i)*0.012, i === selected));
}

function panel(x, y, w, h, fill) {
  rr(x, y, w, h, 16);
  if (fill) ctx.fillStyle = fill;
  else { const g=ctx.createLinearGradient(x,y,x,y+h);
    g.addColorStop(0,'rgba(255,250,232,.97)'); g.addColorStop(1,'rgba(255,232,190,.97)');
    ctx.fillStyle=g; }
  ctx.fill();
  ctx.strokeStyle = '#e8b64c'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(251,86,7,.55)'; ctx.lineWidth = 1;
  rr(x+4,y+4,w-8,h-8,12); ctx.stroke();
}
function breadthStrip(y) {
  const items=[['144','TABLES'],['288','CARDS'],['144','RIVALS'],['72','EVENTS'],['72','RELICS'],['48','BOSSES']];
  items.forEach(([n,l],i)=>{ const x=330+i*148;
    text(n,x,y,34,'#fb5607','center'); text(l,x,y+24,15,'#3a2410','center'); });
}

// Soft scrim: darkens a band of the plate without hiding the painting.
function scrim(x, y, w, h, alpha) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, 'rgba(5,14,22,0)');
  g.addColorStop(0.25, 'rgba(5,14,22,' + alpha + ')');
  g.addColorStop(0.8, 'rgba(5,14,22,' + alpha + ')');
  g.addColorStop(1, 'rgba(5,14,22,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}
