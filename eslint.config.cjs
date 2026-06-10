const js = require("@eslint/js");
const tseslint = require("@typescript-eslint/eslint-plugin");
const prettierRecommended = require("eslint-plugin-prettier/recommended");

module.exports = [
    {
        ignores: ["node_modules", "dist", ".vscode", "*.log"],
    },
    js.configs.recommended,
    ...tseslint.configs["flat/recommended-type-checked"],
    prettierRecommended,
    {
        files: ["src/**/*.ts"],
        languageOptions: {
            parserOptions: {
                project: "./tsconfig.json",
                tsconfigRootDir: __dirname,
                ecmaVersion: "latest",
            },
        },
        rules: {
            "prettier/prettier": "error",
            "@typescript-eslint/no-unused-vars": "error",
            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/explicit-function-return-type": "off",
        },
    },
];
