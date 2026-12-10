
export function setByPath(source, path, value) {
    const segments = path.split('.');
    const root = { ...source };

    let cursor = root;

    for (let i = 0; i < segments.length - 1; i += 1) {
        const key = segments[i];
        const existing = cursor[key];
        const nextIsIndex = /^\d+$/.test(segments[i + 1]);

        if (Array.isArray(existing)) {
            cursor[key] = [...existing];
        } else if (existing !== null && typeof existing === 'object') {
            cursor[key] = { ...existing };
        } else {
            cursor[key] = nextIsIndex ? [] : {};
        }

        cursor = cursor[key];
    }

    cursor[segments.at(-1)] = value;
    return root;
}
