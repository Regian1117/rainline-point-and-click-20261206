export function paintRichSatchelItemIcon(ctx, itemId, x, y, size = 52) {
  const cx = x + size * 0.5;
  const cy = y + size * 0.5;
  const s = size / 50;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#24170e';

  if (itemId === 'brass_pin') paintBrassPinGlyph(ctx);
  else if (itemId === 'vermilion_seal') paintVermilionSealGlyph(ctx);
  else if (itemId === 'jade_token') paintJadeTokenGlyph(ctx);
  else if (itemId === 'dry_ledger') paintDryLedgerGlyph(ctx);
  else if (itemId === 'amber_flask') paintAmberFlaskGlyph(ctx);
  else if (itemId === 'mill_gear_key') paintMillGearKeyGlyph(ctx);
  else if (itemId === 'river_charter') paintRiverCharterGlyph(ctx);
  else if (itemId === 'guild_seal') paintGuildSealGlyph(ctx);
  else if (itemId === 'ledger_slab') paintLedgerSlabGlyph(ctx);
  else if (itemId === 'weir_key') paintWeirKeyGlyph(ctx);
  else paintAffidavitGlyph(ctx);
  ctx.restore();
}

export function getSatchelIconMetadata(itemId) {
  return SATCHEL_ICON_META[itemId] || SATCHEL_ICON_META.brass_pin;
}

function paintBrassPinGlyph(ctx) {
  const g = ctx.createLinearGradient(-14, -14, 16, 16);
  g.addColorStop(0, '#ffe88a');
  g.addColorStop(1, '#cf881e');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(-8, -9, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-2, -4);
  ctx.lineTo(16, 14);
  ctx.lineTo(10, 19);
  ctx.lineTo(-7, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff9d6';
  ctx.beginPath();
  ctx.arc(-10, -11, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

function paintVermilionSealGlyph(ctx) {
  ctx.fillStyle = '#d93d28';
  ctx.fillRect(-13, -4, 26, 18);
  ctx.strokeRect(-13, -4, 26, 18);
  ctx.fillStyle = '#f69e5c';
  ctx.fillRect(-6, -16, 12, 12);
  ctx.strokeRect(-6, -16, 12, 12);
  ctx.fillStyle = '#ffd9b0';
  ctx.fillRect(-10, -2, 20, 4);
}

function paintJadeTokenGlyph(ctx) {
  const g = ctx.createLinearGradient(-15, -15, 15, 15);
  g.addColorStop(0, '#74f7cc');
  g.addColorStop(1, '#1d9e77');
  ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    const px = Math.cos(a) * 16;
    const py = Math.sin(a) * 16;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fbf2dc';
  ctx.fillRect(-3.5, -8, 7, 16);
  ctx.strokeRect(-3.5, -8, 7, 16);
}

function paintDryLedgerGlyph(ctx) {
  ctx.fillStyle = '#e8d7b2';
  ctx.fillRect(-13, -15, 26, 30);
  ctx.strokeRect(-13, -15, 26, 30);
  ctx.fillStyle = '#7c4c24';
  ctx.fillRect(-13, -15, 7, 30);
  ctx.strokeRect(-13, -15, 7, 30);
  ctx.strokeStyle = '#3c2b1d';
  ctx.beginPath();
  ctx.moveTo(-3, -7); ctx.lineTo(10, -7);
  ctx.moveTo(-3, 0); ctx.lineTo(10, 0);
  ctx.moveTo(-3, 7); ctx.lineTo(7, 7);
  ctx.stroke();
}

function paintAmberFlaskGlyph(ctx) {
  const g = ctx.createRadialGradient(-4, 1, 2, 0, 5, 14);
  g.addColorStop(0, '#ffdf8c');
  g.addColorStop(1, '#d9781c');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 5, 13.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe5a8';
  ctx.fillRect(-5, -14, 10, 9);
  ctx.strokeRect(-5, -14, 10, 9);
}

function paintMillGearKeyGlyph(ctx) {
  ctx.fillStyle = '#9bb5bf';
  ctx.beginPath();
  ctx.arc(-8, -7, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(-1, -3, 17, 6);
  ctx.strokeRect(-1, -3, 17, 6);
  ctx.fillRect(9, 3, 5, 7);
  ctx.strokeRect(9, 3, 5, 7);
}

function paintRiverCharterGlyph(ctx) {
  ctx.fillStyle = '#f2e6ca';
  ctx.fillRect(-14, -12, 28, 24);
  ctx.strokeRect(-14, -12, 28, 24);
  ctx.strokeStyle = '#4f3822';
  ctx.beginPath();
  ctx.moveTo(-9, -5); ctx.lineTo(9, -5);
  ctx.moveTo(-9, 1); ctx.lineTo(5, 1);
  ctx.stroke();
  ctx.fillStyle = '#2ab88c';
  ctx.beginPath();
  ctx.arc(6, 6, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function paintGuildSealGlyph(ctx) {
  ctx.fillStyle = '#ffd55e';
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#c83b2b';
  ctx.beginPath();
  ctx.arc(0, 0, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function paintLedgerSlabGlyph(ctx) {
  ctx.fillStyle = '#324854';
  ctx.fillRect(-13, -15, 26, 30);
  ctx.strokeRect(-13, -15, 26, 30);
  ctx.strokeStyle = '#68fad0';
  ctx.beginPath();
  ctx.moveTo(-7, -6); ctx.lineTo(7, -6);
  ctx.moveTo(-7, 1); ctx.lineTo(7, 1);
  ctx.moveTo(-7, 8); ctx.lineTo(4, 8);
  ctx.stroke();
}

function paintWeirKeyGlyph(ctx) {
  ctx.fillStyle = '#f0c050';
  ctx.fillRect(-14, -3, 22, 6);
  ctx.strokeRect(-14, -3, 22, 6);
  ctx.beginPath();
  ctx.arc(10, 0, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function paintAffidavitGlyph(ctx) {
  ctx.fillStyle = '#f7edd6';
  ctx.fillRect(-12, -15, 24, 30);
  ctx.strokeRect(-12, -15, 24, 30);
  ctx.strokeStyle = '#4e3824';
  ctx.beginPath();
  ctx.moveTo(-7, -7); ctx.lineTo(7, -7);
  ctx.moveTo(-7, -1); ctx.lineTo(7, -1);
  ctx.stroke();
  ctx.fillStyle = '#d94833';
  ctx.beginPath();
  ctx.arc(5, 8, 5, 0, Math.PI * 2);
  ctx.fill();
}

const SATCHEL_ICON_META = {
  brass_pin: { hue: '#f6c74d', tag: 'Brass Pin' },
  vermilion_seal: { hue: '#df4833', tag: 'Tea Seal' },
  jade_token: { hue: '#38d9a9', tag: 'Jade Token' },
  dry_ledger: { hue: '#d8c59e', tag: 'Dry Ledger' },
  amber_flask: { hue: '#f29e38', tag: 'Amber Oil Flask' },
  mill_gear_key: { hue: '#9db4bd', tag: 'Mill Gear Key' },
  river_charter: { hue: '#e7ddc4', tag: 'River Charter' },
  guild_seal: { hue: '#ffd059', tag: 'Guild Seal' },
  ledger_slab: { hue: '#5bf5c4', tag: 'Carved Slab' },
  weir_key: { hue: '#e6b84c', tag: 'Weir Key' },
  signed_affidavit: { hue: '#f2e8d2', tag: 'Affidavit' },
};