import antlr4 from "antlr4";
import fs from "fs";

import MiniJavaScriptLexer from "./generated/MiniJavaScriptLexer.js";
import MiniJavaScriptParser from "./generated/MiniJavaScriptParser.js";

import CustomVisitor from "./CustomVisitor.js";

const input = fs.readFileSync("input.txt", "utf8");

const chars = new antlr4.InputStream(input);

const lexer = new MiniJavaScriptLexer(chars);

const tokens = lexer.getAllTokens();

console.log("\nTABLA LEXEMA -> TOKEN\n");

tokens.forEach(token => {

    if (token.type !== -1) {

        console.log(
            token.text + " -> TOKEN_" + token.type
        );
    }
});

const chars2 = new antlr4.InputStream(input);

const lexer2 = new MiniJavaScriptLexer(chars2);

const tokenStream = new antlr4.CommonTokenStream(lexer2);

const parser = new MiniJavaScriptParser(tokenStream);

parser.buildParseTrees = true;

const tree = parser.prog();

if (parser._syntaxErrors === 0) {
    console.log("\nEntrada válida.");
} else {
    console.log("\nEntrada inválida.");
}

console.log("\nÁRBOL SINTÁCTICO:\n");

console.log(tree.toStringTree(parser.ruleNames));

console.log("\nINTERPRETACIÓN:\n");

const visitor = new CustomVisitor();

visitor.visit(tree);