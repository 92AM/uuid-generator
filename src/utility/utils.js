import {v1 as uuidv1, v4 as uuidv4} from 'uuid';
import {NIL_UUID, UUID_NIL, UUID_V1, UUID_V4} from './UuidConstants';

export const generateUuids = (type, count = 1) => {
    switch (type) {
        case UUID_V1:
            return Array.from({length: count}, () => uuidv1());
        case UUID_V4:
            return Array.from({length: count}, () => uuidv4());
        case UUID_NIL:
            return [NIL_UUID];
        default:
            return [];
    }
};

export const formatUuid = (uuid, {uppercase = false, noHyphens = false}) => {
    let result = uuid;
    if (noHyphens) result = result.replace(/-/g, '');
    if (uppercase) result = result.toUpperCase();
    return result;
};

// Older browsers, and pages served over plain http, have no navigator.clipboard.
const legacyCopy = (text) => new Promise((resolve, reject) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        const copied = document.execCommand && document.execCommand('copy');
        copied ? resolve() : reject(new Error('Copy command was rejected'));
    } catch (error) {
        reject(error);
    } finally {
        document.body.removeChild(textarea);
    }
});

export const copyToClipboard = (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
    }
    return legacyCopy(text);
};
