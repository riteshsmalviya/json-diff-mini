function isPlainObject(val) {
  return val !== null && typeof val === "object" && !Array.isArray(val);
}

function diffArrays(arr1, arr2) {
  const maxLen = Math.max(arr1.length, arr2.length);
  const changes = [];

  for (let i = 0; i < maxLen; i++) {
    if (i >= arr1.length) {
      changes.push({ index: i, type: "added", to: arr2[i] });
    } else if (i >= arr2.length) {
      changes.push({ index: i, type: "removed", from: arr1[i] });
    } else {
      const v1 = arr1[i];
      const v2 = arr2[i];

      if (isPlainObject(v1) && isPlainObject(v2)) {
        const nested = deepDiff(v1, v2);
        if (Object.keys(nested).length > 0) {
          changes.push({ index: i, type: "modified", diff: nested });
        }
      } else if (Array.isArray(v1) && Array.isArray(v2)) {
        if (JSON.stringify(v1) !== JSON.stringify(v2)) {
          changes.push({ index: i, type: "modified", from: v1, to: v2 });
        }
      } else if (v1 !== v2) {
        changes.push({ index: i, type: "modified", from: v1, to: v2 });
      }
    }
  }

  return changes.length > 0 ? { from: arr1, to: arr2, changes } : null;
}

function deepDiff(obj1, obj2) {
  const result = {};
  const keys = new Set([
    ...Object.keys(obj1 ?? {}),
    ...Object.keys(obj2 ?? {}),
  ]);

  for (const key of keys) {
    const v1 = obj1?.[key];
    const v2 = obj2?.[key];

    if (v1 === v2) continue;

    if (isPlainObject(v1) && isPlainObject(v2)) {
      const nested = deepDiff(v1, v2);
      if (Object.keys(nested).length > 0) {
        result[key] = nested;
      }
    } else if (Array.isArray(v1) && Array.isArray(v2)) {
      const arrDiff = diffArrays(v1, v2);
      if (arrDiff !== null) {
        result[key] = arrDiff;
      }
    } else {
      result[key] = { from: v1, to: v2 };
    }
  }

  return result;
}

function diff(obj1, obj2) {
  if (!isPlainObject(obj1) || !isPlainObject(obj2)) {
    throw new TypeError("Both arguments must be plain objects");
  }
  return deepDiff(obj1, obj2);
}

module.exports = { diff };
