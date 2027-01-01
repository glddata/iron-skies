// One finger releasing must not cancel a second contact or physical keyboard.
export function bindFlightButtons(root: HTMLElement) {
  let rollQueued = false,
    missilePointer: number | undefined;
  // Keep a single tap through frame gaps, recoil cooldown and roll lockout.
  // A normal lift ends auto-fire. Only a fired volley consumes the tap.
  let firePointer: number | undefined;
  const contacts = new Map<number, HTMLElement>(),
    held = new Set<string>();
  function release(e: PointerEvent) {
    const b = contacts.get(e.pointerId);
    if (!b) return;
    contacts.delete(e.pointerId);
    if (e.type !== 'pointerup' && missilePointer === e.pointerId) missilePointer = undefined;
    if (e.type !== 'pointerup' && firePointer === e.pointerId) firePointer = undefined;
    if (e.type === 'pointercancel' && b.dataset.key === 'KeyE') rollQueued = false;
    for (const other of contacts.values()) if (other === b) return;
    held.delete(b.dataset.key!);
    b.classList.remove('held');
  }
  function reset() {
    for (const b of contacts.values()) b.classList.remove('held');
    rollQueued = false;
    missilePointer = undefined;
    firePointer = undefined;
    contacts.clear();
    held.clear();
  }
  for (const type of ['contextmenu', 'selectstart', 'dragstart', 'touchstart']) {
    root.addEventListener(
      type,
      (e) => {
        if (e.cancelable) e.preventDefault();
      },
      { passive: false },
    );
  }
  root.querySelectorAll<HTMLElement>('[data-key]').forEach((b) => {
    b.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      try {
        b.setPointerCapture(e.pointerId);
      } catch {
        // Some browsers have already ended a short touch by dispatch time.
        // Window listeners below still handle the matching release.
      }
      if (b.dataset.key === 'KeyF') missilePointer = e.pointerId;
      if (b.dataset.key === 'Space') firePointer = e.pointerId;
      if (b.dataset.key === 'KeyE' && !held.has('KeyE')) rollQueued = true;
      contacts.set(e.pointerId, b);
      held.add(b.dataset.key!);
      b.classList.add('held');
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const)
      b.addEventListener(type, release);
  });
  window.addEventListener('pointerup', release, true);
  window.addEventListener('pointercancel', release, true);
  window.addEventListener('blur', reset);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reset();
  });
  return {
    held,
    reset,
    takeMissile() {
      const pressed = missilePointer !== undefined;
      missilePointer = undefined;
      return pressed;
    },
    get fireQueued() {
      return firePointer !== undefined;
    },
    clearFire() {
      firePointer = undefined;
    },
    takeRoll() {
      const pressed = rollQueued;
      rollQueued = false;
      return pressed;
    },
  };
}
