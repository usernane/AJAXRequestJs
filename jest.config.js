/** @type {import('jest').Config} */
module.exports = {
    testEnvironment: 'jsdom',
    roots: ['<rootDir>/tests'],
    testMatch: ['**/*.test.js'],
    verbose: true,
    collectCoverageFrom: [
        'AJAXRequest.js',
        '!**/node_modules/**'
    ],
    // Tests execute the source in a separate VM context. V8 collects coverage
    // from those scripts when the loader supplies the original filename.
    coverageProvider: 'v8',
    // Baseline on Node 18/20/22/24: 94.97% statements/lines, 90.79% branches,
    // 87.5% functions. Raise these floors as coverage improves.
    coverageThreshold: {
        global: {
            statements: 94,
            branches: 89,
            functions: 86,
            lines: 94
        }
    },
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov', 'html']
};
