function diff(obj1, obj2) {
  const changes = {};

  for (const key of new Set([...Object.keys(obj1), ...Object.keys(obj2)])) {
    if (obj1[key] !== obj2[key]) {
      changes[key] = { from: obj1[key], to: obj2[key] };
    }
  }

  return changes;
}

module.exports = { diff };
