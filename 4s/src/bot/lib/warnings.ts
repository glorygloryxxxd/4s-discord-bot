interface Warning {
  moderatorId: string;
  reason: string;
  timestamp: number;
}

const store = new Map<string, Warning[]>();

function key(guildId: string, userId: string) {
  return `${guildId}:${userId}`;
}

export function addWarning(guildId: string, userId: string, moderatorId: string, reason: string) {
  const k = key(guildId, userId);
  const existing = store.get(k) ?? [];
  existing.push({ moderatorId, reason, timestamp: Date.now() });
  store.set(k, existing);
}

export function getWarnings(guildId: string, userId: string): Warning[] {
  return store.get(key(guildId, userId)) ?? [];
}

export function clearWarnings(guildId: string, userId: string) {
  store.delete(key(guildId, userId));
}
