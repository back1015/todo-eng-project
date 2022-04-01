module.exports = {
    env: {
        browser: true,
        es6: true,
    },
    extends: ["plugin:@typescript-eslint/eslint-recommended"],
    globals: {
        Atomics: "readonly",
        SharedArrayBuffer: "readonly",
    },
    parser: "@typescript-eslint/parser",
    parserOptions: {
        ecmaFeatures: {
            jsx: true,
        },
        ecmaVersion: 2018,
        sourceType: "module",
    },
    plugins: ["@typescript-eslint"],
    rules: {
        "no-debugger": "warn", // Disallows debugger
        "no-dupe-keys": "warn", // Disallows duplicate keys when creating objects
        "no-extra-semi": "warn", // Disallows extra semicolons
        eqeqeq: ["warn", "smart"], //Ensures type-safe equality operators are used
        // Typescript Specific
        "@typescript-eslint/type-annotation-spacing": "warn", // Keeps type annotation standardized (const foo: boolean)
        curly: "error",
    },
};
