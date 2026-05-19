let active = null;

export function start(title) {
  active = { title, startedAt: Date.now() };
  return active;
}

export function complete() {
  const done = active;
  active = null;
  return done;
}
