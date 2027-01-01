import * as T from 'three';
import { limitAim } from './combat';
import type { RuntimeContext } from './main';
type RuntimeDeps = Pick<
  RuntimeContext,
  | '$'
  | 'aimDirection'
  | 'aimHit'
  | 'aimLimited'
  | 'aimPlane'
  | 'aimPoint'
  | 'aimRaycaster'
  | 'aimSource'
  | 'arcadeAudio'
  | 'black'
  | 'camera'
  | 'chase'
  | 'clamp'
  | 'difficulty'
  | 'gamepadPrev'
  | 'joy'
  | 'mouseX'
  | 'mouseY'
  | 'muted'
  | 'padBlocked'
  | 'player'
  | 'reset'
  | 'rollStart'
  | 'selectMode'
  | 'setState'
  | 'soundButton'
  | 'state'
  | 'touchX'
  | 'touchY'
>;

export function updateAimImpl(ctx: RuntimeDeps, p: Gamepad | null | undefined): void {
  const rx = p?.axes[2] || 0,
    ry = p?.axes[3] || 0;
  if (Math.hypot(rx, ry) > 0.15) ctx.aimSource = 'pad';
  let x = 0,
    y = 0;
  if (ctx.aimSource === 'mouse') {
    ctx.aimRaycaster.setFromCamera(
      new T.Vector2((ctx.mouseX / innerWidth) * 2 - 1, 1 - (ctx.mouseY / innerHeight) * 2),
      ctx.camera,
    );
    if (ctx.aimRaycaster.ray.intersectPlane(ctx.aimPlane, ctx.aimHit)) {
      x = ctx.aimHit.x - ctx.player.position.x;
      y = ctx.aimHit.y - ctx.player.position.y;
    }
  } else if (ctx.aimSource === 'pad') {
    x = rx * 12;
    y = -ry * 8;
  }
  const a = limitAim(x, y);
  ctx.aimLimited = a.limited;
  ctx.aimPoint.set(ctx.player.position.x + a.x, ctx.player.position.y + a.y, -75);
  ctx.aimDirection.copy(ctx.aimPoint).sub(ctx.player.position).normalize();
}
export function padImpl(ctx: RuntimeDeps): Gamepad | null | undefined {
  let p: Gamepad | null | undefined;
  if (!ctx.padBlocked) {
    try {
      p = Array.from(navigator.getGamepads?.() || []).find(Boolean);
    } catch {
      ctx.padBlocked = true;
    }
  }
  ctx.$('padState').textContent = p ? 'GAMEPAD CONNECTED' : 'KEYBOARD / GAMEPAD';
  let b = p?.buttons.map((a) => a.pressed) || [];
  const click = (i: number) => b[i] && !ctx.gamepadPrev[i];
  if (ctx.state === 'menu' && click(3)) ctx.reset(false, false, true);
  else if ((ctx.state === 'menu' || ctx.state === 'end') && click(2)) ctx.reset(false, true);
  else if (ctx.state === 'menu' && (click(14) || click(15)))
    ctx.selectMode((ctx.difficulty + (click(15) ? 1 : 2)) % 3);
  else if (ctx.state === 'menu' && (click(0) || click(9))) ctx.reset();
  else if (ctx.state === 'play') {
    if (click(9)) ctx.setState('paused');
    else if (click(4)) ctx.rollStart(-1);
    else if (click(5)) ctx.rollStart(1);
  } else if (ctx.state === 'paused' && (click(9) || click(0))) ctx.setState('play');
  else if (ctx.state === 'end' && click(0)) ctx.reset(false, ctx.black, !!ctx.chase);
  ctx.gamepadPrev = b;
  return p;
}
export function joyMoveImpl(ctx: RuntimeDeps, e: PointerEvent): void {
  const r = ctx.joy.getBoundingClientRect();
  ctx.touchX = ctx.clamp((e.clientX - r.left - r.width / 2) / (r.width * 0.38), -1, 1);
  ctx.touchY = ctx.clamp(-(e.clientY - r.top - r.height / 2) / (r.height * 0.38), -1, 1);
  ctx.$('stick').style.transform =
    'translate(' + ctx.touchX * 32 + 'px,' + -ctx.touchY * 32 + 'px)';
}
export function refreshSoundImpl(ctx: RuntimeDeps): void {
  const label = ctx.muted ? 'SOUND OFF' : ctx.arcadeAudio.blocked ? 'TAP FOR SOUND' : 'SOUND ON';
  if (ctx.soundButton.textContent !== label) {
    ctx.soundButton.textContent = label;
    ctx.soundButton.setAttribute('aria-label', label);
  }
}
