import MiniJavaScriptVisitor from "./generated/MiniJavaScriptVisitor.js";

export default class CustomVisitor extends MiniJavaScriptVisitor {

    constructor() {
        super();
        this.memory = {};
    }

    visitProg(ctx) {
        return this.visitChildren(ctx);
    }

    visitVariableDeclaration(ctx) {

        const id = ctx.ID().getText();

        const value = this.visit(ctx.expr());

        this.memory[id] = value;

        return value;
    }

    visitPrintStatement(ctx) {

        const value = this.visit(ctx.expr());

        console.log("OUTPUT:", value);

        return value;
    }

    visitAdd(ctx) {
        return this.visit(ctx.expr(0)) + this.visit(ctx.expr(1));
    }

    visitSub(ctx) {
        return this.visit(ctx.expr(0)) - this.visit(ctx.expr(1));
    }

    visitMul(ctx) {
        return this.visit(ctx.expr(0)) * this.visit(ctx.expr(1));
    }

    visitDiv(ctx) {
        return this.visit(ctx.expr(0)) / this.visit(ctx.expr(1));
    }

    visitNumber(ctx) {
        return Number(ctx.getText());
    }

    visitIdentifier(ctx) {

        const id = ctx.getText();

        if (this.memory[id] !== undefined) {
            return this.memory[id];
        }

        throw new Error("Variable no definida: " + id);
    }

    visitParens(ctx) {
        return this.visit(ctx.expr());
    }
}