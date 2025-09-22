export function convertToNestedObject(flatObject: Record<string, string | undefined>) {
    const nestedObject: any = {};

    for (const path in flatObject) {
        const parts = path.split('.'); // Splitting "conditions[0].groups[0]" → ["conditions[0]", "groups[0]"]
        let current = nestedObject;

        parts.forEach((part, partIndex) => {
            const [key, index] = part.split(/\[|\]/).filter(Boolean);

            const partIsArray = index !== undefined;

            if (partIsArray) {
                if (!current[key]) {
                    current[key] = [];
                }

                if (partIndex === parts.length - 1) {
                    current[key][index] = flatObject[path];
                } else {
                    if (!current[key][index]) {
                        current[key][index] = {};
                    }

                    current = current[key][index];
                }
            } else {
                if (partIndex === parts.length - 1) {
                    current[key] = flatObject[path];
                } else {
                    if (!current[key]) {
                        current[key] = {};
                    }

                    current = current[key];
                }
            }
        });
    }

    return nestedObject;
}
