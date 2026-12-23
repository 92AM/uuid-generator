import {copyToClipboard, formatUuid, generateUuids} from './utils';
import {UUID_NIL, UUID_V1, UUID_V4} from './UuidConstants';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

describe('generateUuids', () => {
    it('generates the requested number of v4 uuids', () => {
        const values = generateUuids(UUID_V4, 5);
        expect(values).toHaveLength(5);
        values.forEach(v => expect(v).toMatch(UUID_REGEX));
        expect(new Set(values).size).toBe(5);
    });

    it('generates v1 uuids', () => {
        const [value] = generateUuids(UUID_V1, 1);
        expect(value).toMatch(UUID_REGEX);
        expect(value[14]).toBe('1');
    });

    it('always returns a single nil uuid', () => {
        expect(generateUuids(UUID_NIL, 10)).toEqual(['00000000-0000-0000-0000-000000000000']);
    });

    it('returns an empty list for an unknown type', () => {
        expect(generateUuids('nope', 3)).toEqual([]);
    });
});

describe('formatUuid', () => {
    const uuid = 'abcdef12-3456-7890-abcd-ef1234567890';

    it('leaves the uuid alone by default', () => {
        expect(formatUuid(uuid, {})).toBe(uuid);
    });

    it('uppercases', () => {
        expect(formatUuid(uuid, {uppercase: true})).toBe('ABCDEF12-3456-7890-ABCD-EF1234567890');
    });

    it('removes hyphens', () => {
        expect(formatUuid(uuid, {noHyphens: true})).toBe('abcdef1234567890abcdef1234567890');
    });

    it('does both', () => {
        expect(formatUuid(uuid, {uppercase: true, noHyphens: true})).toBe('ABCDEF1234567890ABCDEF1234567890');
    });
});

describe('copyToClipboard', () => {
    afterEach(() => {
        delete navigator.clipboard;
        delete document.execCommand;
    });

    it('uses the async clipboard api when available', async () => {
        const writeText = jest.fn(() => Promise.resolve());
        Object.assign(navigator, {clipboard: {writeText}});

        await copyToClipboard('hello');

        expect(writeText).toHaveBeenCalledWith('hello');
    });

    it('falls back to execCommand when the clipboard api is missing', async () => {
        document.execCommand = jest.fn(() => true);

        await copyToClipboard('hello');

        expect(document.execCommand).toHaveBeenCalledWith('copy');
    });

    it('rejects when the fallback fails', async () => {
        document.execCommand = jest.fn(() => false);

        await expect(copyToClipboard('hello')).rejects.toThrow();
    });
});
