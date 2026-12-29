/**
 * Tests for AJAXRequest.isValidURL (#76)
 */

const { loadAJAXRequest, resetContext } = require('./helpers/loader');

describe('AJAXRequest.isValidURL', () => {
    let AJAXRequest;

    beforeEach(() => {
        resetContext();
        AJAXRequest = loadAJAXRequest({
            mocks: {
                console: { ...console, info: jest.fn(), warn: jest.fn() }
            }
        });
    });

    describe('valid URLs — should return true', () => {
        test('standard https URL', () => {
            expect(AJAXRequest.isValidURL('https://api.github.com')).toBe(true);
        });

        test('standard http URL', () => {
            expect(AJAXRequest.isValidURL('http://example.com')).toBe(true);
        });

        test('URL with path', () => {
            expect(AJAXRequest.isValidURL('https://api.github.com/repos/user/repo')).toBe(true);
        });

        test('URL with query string', () => {
            expect(AJAXRequest.isValidURL('https://packagist.org/packages/list.json?vendor=webfiori')).toBe(true);
        });

        test('URL with port', () => {
            expect(AJAXRequest.isValidURL('https://api.example.com:8443/v2')).toBe(true);
        });

        test('IPv4 address', () => {
            expect(AJAXRequest.isValidURL('http://192.168.1.1')).toBe(true);
        });

        test('IPv4 with port and path', () => {
            expect(AJAXRequest.isValidURL('http://192.168.1.1:8080/api')).toBe(true);
        });

        // #76 — localhost was rejected, should be true
        test('localhost (#76)', () => {
            expect(AJAXRequest.isValidURL('http://localhost')).toBe(true);
        });

        test('localhost with port (#76)', () => {
            expect(AJAXRequest.isValidURL('http://localhost:3000')).toBe(true);
        });

        test('localhost with path (#76)', () => {
            expect(AJAXRequest.isValidURL('http://localhost:3000/api/users')).toBe(true);
        });

        test('localhost with query string (#76)', () => {
            expect(AJAXRequest.isValidURL('http://localhost:8080/search?q=test')).toBe(true);
        });

        test('https localhost (#76)', () => {
            expect(AJAXRequest.isValidURL('https://localhost:3000')).toBe(true);
        });

        // #77 — IPv6 literals must be bracketed and accepted
        test('IPv6 loopback (#77)', () => {
            expect(AJAXRequest.isValidURL('http://[::1]')).toBe(true);
        });

        test('IPv6 loopback with port and path (#77)', () => {
            expect(AJAXRequest.isValidURL('http://[::1]:8080/api')).toBe(true);
        });

        test('IPv6 URL with path (#77)', () => {
            expect(AJAXRequest.isValidURL('http://[::1]/path')).toBe(true);
        });

        test('IPv6 global address (#77)', () => {
            expect(AJAXRequest.isValidURL('https://[2001:db8::1]/api/users')).toBe(true);
        });

        test('IPv6 with query string (#77)', () => {
            expect(AJAXRequest.isValidURL('https://[fe80::1]:8443/search?q=test')).toBe(true);
        });
    });

    describe('invalid URLs — should return false', () => {
        test('empty string', () => {
            expect(AJAXRequest.isValidURL('')).toBe(false);
        });

        test('plain string with no domain structure', () => {
            expect(AJAXRequest.isValidURL('not-a-url')).toBe(false);
        });

        test('string with spaces', () => {
            expect(AJAXRequest.isValidURL('http://example .com')).toBe(false);
        });

        test('unbracketed IPv6 literal', () => {
            expect(AJAXRequest.isValidURL('http://::1')).toBe(false);
        });

        test('empty IPv6 brackets', () => {
            expect(AJAXRequest.isValidURL('http://[]')).toBe(false);
        });

        test('non-hex characters inside IPv6 brackets', () => {
            expect(AJAXRequest.isValidURL('http://[zz::1]')).toBe(false);
        });
    });
});
