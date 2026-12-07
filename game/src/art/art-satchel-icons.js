export function paintRichSatchelItemIcon(ctx, itemId, x, y, size = 50) {
  const cx = x + size * 0.5;
  const cy = y + size * 0.5;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = '#151210';

  if (itemId === 'brass_pin') {
    paintBrassPinGlyph(ctx);
  } else if (itemId === 'vermilion_seal') {
    paintVermilionSealGlyph(ctx);
  } else if (itemId === 'jade_token') {
    paintJadeTokenGlyph(ctx);
  } else if (itemId === 'dry_ledger') {
    paintDryLedgerGlyph(ctx);
  } else if (itemId === 'amber_flask') {
    paintAmberFlaskGlyph(ctx);
  } else if (itemId === 'mill_gear_key') {
    paintMillGearKeyGlyph(ctx);
  } else if (itemId === 'river_charter') {
    paintRiverCharterGlyph(ctx);
  } else if (itemId === 'guild_seal') {
    paintGuildSealGlyph(ctx);
  } else if (itemId === 'ledger_slab') {
    paintLedgerSlabGlyph(ctx);
  } else if (itemId === 'weir_key') {
    paintWeirKeyGlyph(ctx);
  } else {
    paintAffidavitGlyph(ctx);
  }
  ctx.restore();
}

export function getSatchelIconMetadata(itemId) {
  return SATCHEL_ICON_META[itemId] || SATCHEL_ICON_META.brass_pin;
}

function paintBrassPinGlyph(ctx) {
  ctx.fillStyle = '#f6c74d';
  ctx.beginPath();
  ctx.arc(-8, -9, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-2, -4);
  ctx.lineTo(15, 13);
  ctx.lineTo(10, 18);
  ctx.lineTo(-7, 1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function paintVermilionSealGlyph(ctx) {
  ctx.fillStyle = '#df4833';
  ctx.fillRect(-12, -5, 24, 18);
  ctx.strokeRect(-12, -5, 24, 18);
  ctx.fillStyle = '#f6a168';
  ctx.fillRect(-6, -16, 12, 11);
  ctx.strokeRect(-6, -16, 12, 11);
}

function paintJadeTokenGlyph(ctx) {
  ctx.fillStyle = '#38d9a9';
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
  ctx.fillStyle = '#d6fff0';
  ctx.fillRect(-3.5, -8, 7, 16);
}

function paintDryLedgerGlyph(ctx) {
  ctx.fillStyle = '#d8c59e';
  ctx.fillRect(-13, -15, 26, 30);
  ctx.strokeRect(-13, -15, 26, 30);
  ctx.fillStyle = '#6f4b28';
  ctx.fillRect(-13, -15, 6, 30);
  ctx.strokeStyle = '#3c2b1d';
  ctx.beginPath();
  ctx.moveTo(-4, -7);
  ctx.lineTo(9, -7);
  ctx.moveTo(-4, 0);
  ctx.lineTo(9, 0);
  ctx.moveTo(-4, 7);
  ctx.lineTo(6, 7);
  ctx.stroke();
}

function paintAmberFlaskGlyph(ctx) {
  ctx.fillStyle = '#f29e38';
  ctx.beginPath();
  ctx.arc(0, 5, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe099';
  ctx.fillRect(-5, -14, 10, 9);
  ctx.strokeRect(-5, -14, 10, 9);
}

function paintMillGearKeyGlyph(ctx) {
  ctx.fillStyle = '#9db4bd';
  ctx.beginPath();
  ctx.arc(-7, -7, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(0, -3, 16, 6);
  ctx.strokeRect(0, -3, 16, 6);
  ctx.fillRect(9, 3, 5, 7);
  ctx.strokeRect(9, 3, 5, 7);
}

function paintRiverCharterGlyph(ctx) {
  ctx.fillStyle = '#e7ddc4';
  ctx.fillRect(-14, -12, 28, 24);
  ctx.strokeRect(-14, -12, 28, 24);
  ctx.fillStyle = '#38c79b';
  ctx.beginPath();
  ctx.arc(6, 5, 5, 0, Math.PI * 2);
  ctx.fill();
}

function paintGuildSealGlyph(ctx) {
  ctx.fillStyle = '#ffd059';
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#c83b2b';
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();
}

function paintLedgerSlabGlyph(ctx) {
  ctx.fillStyle = '#2d404c';
  ctx.fillRect(-13, -15, 26, 30);
  ctx.strokeRect(-13, -15, 26, 30);
  ctx.strokeStyle = '#5bf5c4';
  ctx.beginPath();
  ctx.moveTo(-7, -6);
  ctx.lineTo(7, -6);
  ctx.moveTo(-7, 1);
  ctx.lineTo(7, 1);
  ctx.moveTo(-7, 8);
  ctx.lineTo(4, 8);
  ctx.stroke();
}

function paintWeirKeyGlyph(ctx) {
  ctx.fillStyle = '#e6b84c';
  ctx.fillRect(-14, -3, 22, 6);
  ctx.strokeRect(-14, -3, 22, 6);
  ctx.beginPath();
  ctx.arc(10, 0, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function paintAffidavitGlyph(ctx) {
  ctx.fillStyle = '#f2e8d2';
  ctx.fillRect(-12, -15, 24, 30);
  ctx.strokeRect(-12, -15, 24, 30);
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
  amber_flask: { hue: '#f29e38', tag: 'Oil Flask' },
  mill_gear_key: { hue: '#9db4bd', tag: 'Gear Key' },
  river_charter: { hue: '#e7ddc4', tag: 'Charter' },
  guild_seal: { hue: '#ffd059', tag: 'Guild Seal' },
  ledger_slab: { hue: '#5bf5c4', tag: 'Debt Slab' },
  weir_key: { hue: '#e6b84c', tag: 'Weir Key' },
  signed_affidavit: { hue: '#f2e8d2', tag: 'Affidavit' },
};
