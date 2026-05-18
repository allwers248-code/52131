// Generated from MiniJavaScript.g4 by ANTLR 4.9.3
// jshint ignore: start
import antlr4 from 'antlr4';
import MiniJavaScriptListener from './MiniJavaScriptListener.js';
import MiniJavaScriptVisitor from './MiniJavaScriptVisitor.js';


const serializedATN = ["\u0003\u608b\ua72a\u8133\ub9ed\u417c\u3be7\u7786",
    "\u5964\u0003\u0011@\u0004\u0002\t\u0002\u0004\u0003\t\u0003\u0004\u0004",
    "\t\u0004\u0004\u0005\t\u0005\u0004\u0006\t\u0006\u0003\u0002\u0006\u0002",
    "\u000e\n\u0002\r\u0002\u000e\u0002\u000f\u0003\u0002\u0003\u0002\u0003",
    "\u0003\u0003\u0003\u0005\u0003\u0016\n\u0003\u0003\u0004\u0003\u0004",
    "\u0003\u0004\u0003\u0004\u0003\u0004\u0003\u0004\u0003\u0005\u0003\u0005",
    "\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005\u0003\u0005",
    "\u0003\u0006\u0003\u0006\u0003\u0006\u0003\u0006\u0003\u0006\u0003\u0006",
    "\u0003\u0006\u0005\u0006-\n\u0006\u0003\u0006\u0003\u0006\u0003\u0006",
    "\u0003\u0006\u0003\u0006\u0003\u0006\u0003\u0006\u0003\u0006\u0003\u0006",
    "\u0003\u0006\u0003\u0006\u0003\u0006\u0007\u0006;\n\u0006\f\u0006\u000e",
    "\u0006>\u000b\u0006\u0003\u0006\u0002\u0003\n\u0007\u0002\u0004\u0006",
    "\b\n\u0002\u0002\u0002B\u0002\r\u0003\u0002\u0002\u0002\u0004\u0015",
    "\u0003\u0002\u0002\u0002\u0006\u0017\u0003\u0002\u0002\u0002\b\u001d",
    "\u0003\u0002\u0002\u0002\n,\u0003\u0002\u0002\u0002\f\u000e\u0005\u0004",
    "\u0003\u0002\r\f\u0003\u0002\u0002\u0002\u000e\u000f\u0003\u0002\u0002",
    "\u0002\u000f\r\u0003\u0002\u0002\u0002\u000f\u0010\u0003\u0002\u0002",
    "\u0002\u0010\u0011\u0003\u0002\u0002\u0002\u0011\u0012\u0007\u0002\u0002",
    "\u0003\u0012\u0003\u0003\u0002\u0002\u0002\u0013\u0016\u0005\u0006\u0004",
    "\u0002\u0014\u0016\u0005\b\u0005\u0002\u0015\u0013\u0003\u0002\u0002",
    "\u0002\u0015\u0014\u0003\u0002\u0002\u0002\u0016\u0005\u0003\u0002\u0002",
    "\u0002\u0017\u0018\u0007\u0003\u0002\u0002\u0018\u0019\u0007\u000f\u0002",
    "\u0002\u0019\u001a\u0007\n\u0002\u0002\u001a\u001b\u0005\n\u0006\u0002",
    "\u001b\u001c\u0007\u000b\u0002\u0002\u001c\u0007\u0003\u0002\u0002\u0002",
    "\u001d\u001e\u0007\u0004\u0002\u0002\u001e\u001f\u0007\f\u0002\u0002",
    "\u001f \u0007\u0005\u0002\u0002 !\u0007\r\u0002\u0002!\"\u0005\n\u0006",
    "\u0002\"#\u0007\u000e\u0002\u0002#$\u0007\u000b\u0002\u0002$\t\u0003",
    "\u0002\u0002\u0002%&\b\u0006\u0001\u0002&-\u0007\u0010\u0002\u0002\'",
    "-\u0007\u000f\u0002\u0002()\u0007\r\u0002\u0002)*\u0005\n\u0006\u0002",
    "*+\u0007\u000e\u0002\u0002+-\u0003\u0002\u0002\u0002,%\u0003\u0002\u0002",
    "\u0002,\'\u0003\u0002\u0002\u0002,(\u0003\u0002\u0002\u0002-<\u0003",
    "\u0002\u0002\u0002./\f\t\u0002\u0002/0\u0007\b\u0002\u00020;\u0005\n",
    "\u0006\n12\f\b\u0002\u000223\u0007\t\u0002\u00023;\u0005\n\u0006\t4",
    "5\f\u0007\u0002\u000256\u0007\u0006\u0002\u00026;\u0005\n\u0006\b78",
    "\f\u0006\u0002\u000289\u0007\u0007\u0002\u00029;\u0005\n\u0006\u0007",
    ":.\u0003\u0002\u0002\u0002:1\u0003\u0002\u0002\u0002:4\u0003\u0002\u0002",
    "\u0002:7\u0003\u0002\u0002\u0002;>\u0003\u0002\u0002\u0002<:\u0003\u0002",
    "\u0002\u0002<=\u0003\u0002\u0002\u0002=\u000b\u0003\u0002\u0002\u0002",
    "><\u0003\u0002\u0002\u0002\u0007\u000f\u0015,:<"].join("");


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.PredictionContextCache();

export default class MiniJavaScriptParser extends antlr4.Parser {

    static grammarFileName = "MiniJavaScript.g4";
    static literalNames = [ null, "'let'", "'console'", "'log'", "'+'", 
                            "'-'", "'*'", "'/'", "'='", "';'", "'.'", "'('", 
                            "')'" ];
    static symbolicNames = [ null, "LET", "CONSOLE", "LOG", "ADD", "SUB", 
                             "MUL", "DIV", "ASSIGN", "SEMI", "DOT", "LPAREN", 
                             "RPAREN", "ID", "NUMBER", "WS" ];
    static ruleNames = [ "prog", "statement", "variableDeclaration", "printStatement", 
                         "expr" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = MiniJavaScriptParser.ruleNames;
        this.literalNames = MiniJavaScriptParser.literalNames;
        this.symbolicNames = MiniJavaScriptParser.symbolicNames;
    }

    get atn() {
        return atn;
    }

    sempred(localctx, ruleIndex, predIndex) {
    	switch(ruleIndex) {
    	case 4:
    	    		return this.expr_sempred(localctx, predIndex);
        default:
            throw "No predicate with index:" + ruleIndex;
       }
    }

    expr_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 0:
    			return this.precpred(this._ctx, 7);
    		case 1:
    			return this.precpred(this._ctx, 6);
    		case 2:
    			return this.precpred(this._ctx, 5);
    		case 3:
    			return this.precpred(this._ctx, 4);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };




	prog() {
	    let localctx = new ProgContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, MiniJavaScriptParser.RULE_prog);
	    var _la = 0; // Token type
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 11; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 10;
	            this.statement();
	            this.state = 13; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===MiniJavaScriptParser.LET || _la===MiniJavaScriptParser.CONSOLE);
	        this.state = 15;
	        this.match(MiniJavaScriptParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	statement() {
	    let localctx = new StatementContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, MiniJavaScriptParser.RULE_statement);
	    try {
	        this.state = 19;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case MiniJavaScriptParser.LET:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 17;
	            this.variableDeclaration();
	            break;
	        case MiniJavaScriptParser.CONSOLE:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 18;
	            this.printStatement();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	variableDeclaration() {
	    let localctx = new VariableDeclarationContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, MiniJavaScriptParser.RULE_variableDeclaration);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 21;
	        this.match(MiniJavaScriptParser.LET);
	        this.state = 22;
	        this.match(MiniJavaScriptParser.ID);
	        this.state = 23;
	        this.match(MiniJavaScriptParser.ASSIGN);
	        this.state = 24;
	        this.expr(0);
	        this.state = 25;
	        this.match(MiniJavaScriptParser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	printStatement() {
	    let localctx = new PrintStatementContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, MiniJavaScriptParser.RULE_printStatement);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 27;
	        this.match(MiniJavaScriptParser.CONSOLE);
	        this.state = 28;
	        this.match(MiniJavaScriptParser.DOT);
	        this.state = 29;
	        this.match(MiniJavaScriptParser.LOG);
	        this.state = 30;
	        this.match(MiniJavaScriptParser.LPAREN);
	        this.state = 31;
	        this.expr(0);
	        this.state = 32;
	        this.match(MiniJavaScriptParser.RPAREN);
	        this.state = 33;
	        this.match(MiniJavaScriptParser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	expr(_p) {
		if(_p===undefined) {
		    _p = 0;
		}
	    const _parentctx = this._ctx;
	    const _parentState = this.state;
	    let localctx = new ExprContext(this, this._ctx, _parentState);
	    let _prevctx = localctx;
	    const _startState = 8;
	    this.enterRecursionRule(localctx, 8, MiniJavaScriptParser.RULE_expr, _p);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 42;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case MiniJavaScriptParser.NUMBER:
	            localctx = new NumberContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;

	            this.state = 36;
	            this.match(MiniJavaScriptParser.NUMBER);
	            break;
	        case MiniJavaScriptParser.ID:
	            localctx = new IdentifierContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 37;
	            this.match(MiniJavaScriptParser.ID);
	            break;
	        case MiniJavaScriptParser.LPAREN:
	            localctx = new ParensContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 38;
	            this.match(MiniJavaScriptParser.LPAREN);
	            this.state = 39;
	            this.expr(0);
	            this.state = 40;
	            this.match(MiniJavaScriptParser.RPAREN);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 58;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,4,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                this.state = 56;
	                this._errHandler.sync(this);
	                var la_ = this._interp.adaptivePredict(this._input,3,this._ctx);
	                switch(la_) {
	                case 1:
	                    localctx = new MulContext(this, new ExprContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, MiniJavaScriptParser.RULE_expr);
	                    this.state = 44;
	                    if (!( this.precpred(this._ctx, 7))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 7)");
	                    }
	                    this.state = 45;
	                    this.match(MiniJavaScriptParser.MUL);
	                    this.state = 46;
	                    this.expr(8);
	                    break;

	                case 2:
	                    localctx = new DivContext(this, new ExprContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, MiniJavaScriptParser.RULE_expr);
	                    this.state = 47;
	                    if (!( this.precpred(this._ctx, 6))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 6)");
	                    }
	                    this.state = 48;
	                    this.match(MiniJavaScriptParser.DIV);
	                    this.state = 49;
	                    this.expr(7);
	                    break;

	                case 3:
	                    localctx = new AddContext(this, new ExprContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, MiniJavaScriptParser.RULE_expr);
	                    this.state = 50;
	                    if (!( this.precpred(this._ctx, 5))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 5)");
	                    }
	                    this.state = 51;
	                    this.match(MiniJavaScriptParser.ADD);
	                    this.state = 52;
	                    this.expr(6);
	                    break;

	                case 4:
	                    localctx = new SubContext(this, new ExprContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, MiniJavaScriptParser.RULE_expr);
	                    this.state = 53;
	                    if (!( this.precpred(this._ctx, 4))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 4)");
	                    }
	                    this.state = 54;
	                    this.match(MiniJavaScriptParser.SUB);
	                    this.state = 55;
	                    this.expr(5);
	                    break;

	                } 
	            }
	            this.state = 60;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,4,this._ctx);
	        }

	    } catch( error) {
	        if(error instanceof antlr4.error.RecognitionException) {
		        localctx.exception = error;
		        this._errHandler.reportError(this, error);
		        this._errHandler.recover(this, error);
		    } else {
		    	throw error;
		    }
	    } finally {
	        this.unrollRecursionContexts(_parentctx)
	    }
	    return localctx;
	}


}

MiniJavaScriptParser.EOF = antlr4.Token.EOF;
MiniJavaScriptParser.LET = 1;
MiniJavaScriptParser.CONSOLE = 2;
MiniJavaScriptParser.LOG = 3;
MiniJavaScriptParser.ADD = 4;
MiniJavaScriptParser.SUB = 5;
MiniJavaScriptParser.MUL = 6;
MiniJavaScriptParser.DIV = 7;
MiniJavaScriptParser.ASSIGN = 8;
MiniJavaScriptParser.SEMI = 9;
MiniJavaScriptParser.DOT = 10;
MiniJavaScriptParser.LPAREN = 11;
MiniJavaScriptParser.RPAREN = 12;
MiniJavaScriptParser.ID = 13;
MiniJavaScriptParser.NUMBER = 14;
MiniJavaScriptParser.WS = 15;

MiniJavaScriptParser.RULE_prog = 0;
MiniJavaScriptParser.RULE_statement = 1;
MiniJavaScriptParser.RULE_variableDeclaration = 2;
MiniJavaScriptParser.RULE_printStatement = 3;
MiniJavaScriptParser.RULE_expr = 4;

class ProgContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MiniJavaScriptParser.RULE_prog;
    }

	EOF() {
	    return this.getToken(MiniJavaScriptParser.EOF, 0);
	};

	statement = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(StatementContext);
	    } else {
	        return this.getTypedRuleContext(StatementContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.enterProg(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.exitProg(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof MiniJavaScriptVisitor ) {
	        return visitor.visitProg(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class StatementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MiniJavaScriptParser.RULE_statement;
    }

	variableDeclaration() {
	    return this.getTypedRuleContext(VariableDeclarationContext,0);
	};

	printStatement() {
	    return this.getTypedRuleContext(PrintStatementContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.enterStatement(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.exitStatement(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof MiniJavaScriptVisitor ) {
	        return visitor.visitStatement(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class VariableDeclarationContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MiniJavaScriptParser.RULE_variableDeclaration;
    }

	LET() {
	    return this.getToken(MiniJavaScriptParser.LET, 0);
	};

	ID() {
	    return this.getToken(MiniJavaScriptParser.ID, 0);
	};

	ASSIGN() {
	    return this.getToken(MiniJavaScriptParser.ASSIGN, 0);
	};

	expr() {
	    return this.getTypedRuleContext(ExprContext,0);
	};

	SEMI() {
	    return this.getToken(MiniJavaScriptParser.SEMI, 0);
	};

	enterRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.enterVariableDeclaration(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.exitVariableDeclaration(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof MiniJavaScriptVisitor ) {
	        return visitor.visitVariableDeclaration(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class PrintStatementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MiniJavaScriptParser.RULE_printStatement;
    }

	CONSOLE() {
	    return this.getToken(MiniJavaScriptParser.CONSOLE, 0);
	};

	DOT() {
	    return this.getToken(MiniJavaScriptParser.DOT, 0);
	};

	LOG() {
	    return this.getToken(MiniJavaScriptParser.LOG, 0);
	};

	LPAREN() {
	    return this.getToken(MiniJavaScriptParser.LPAREN, 0);
	};

	expr() {
	    return this.getTypedRuleContext(ExprContext,0);
	};

	RPAREN() {
	    return this.getToken(MiniJavaScriptParser.RPAREN, 0);
	};

	SEMI() {
	    return this.getToken(MiniJavaScriptParser.SEMI, 0);
	};

	enterRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.enterPrintStatement(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.exitPrintStatement(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof MiniJavaScriptVisitor ) {
	        return visitor.visitPrintStatement(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ExprContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = MiniJavaScriptParser.RULE_expr;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class DivContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	expr = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExprContext);
	    } else {
	        return this.getTypedRuleContext(ExprContext,i);
	    }
	};

	DIV() {
	    return this.getToken(MiniJavaScriptParser.DIV, 0);
	};

	enterRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.enterDiv(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.exitDiv(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof MiniJavaScriptVisitor ) {
	        return visitor.visitDiv(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniJavaScriptParser.DivContext = DivContext;

class AddContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	expr = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExprContext);
	    } else {
	        return this.getTypedRuleContext(ExprContext,i);
	    }
	};

	ADD() {
	    return this.getToken(MiniJavaScriptParser.ADD, 0);
	};

	enterRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.enterAdd(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.exitAdd(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof MiniJavaScriptVisitor ) {
	        return visitor.visitAdd(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniJavaScriptParser.AddContext = AddContext;

class SubContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	expr = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExprContext);
	    } else {
	        return this.getTypedRuleContext(ExprContext,i);
	    }
	};

	SUB() {
	    return this.getToken(MiniJavaScriptParser.SUB, 0);
	};

	enterRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.enterSub(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.exitSub(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof MiniJavaScriptVisitor ) {
	        return visitor.visitSub(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniJavaScriptParser.SubContext = SubContext;

class IdentifierContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	ID() {
	    return this.getToken(MiniJavaScriptParser.ID, 0);
	};

	enterRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.enterIdentifier(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.exitIdentifier(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof MiniJavaScriptVisitor ) {
	        return visitor.visitIdentifier(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniJavaScriptParser.IdentifierContext = IdentifierContext;

class NumberContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	NUMBER() {
	    return this.getToken(MiniJavaScriptParser.NUMBER, 0);
	};

	enterRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.enterNumber(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.exitNumber(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof MiniJavaScriptVisitor ) {
	        return visitor.visitNumber(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniJavaScriptParser.NumberContext = NumberContext;

class MulContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	expr = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExprContext);
	    } else {
	        return this.getTypedRuleContext(ExprContext,i);
	    }
	};

	MUL() {
	    return this.getToken(MiniJavaScriptParser.MUL, 0);
	};

	enterRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.enterMul(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.exitMul(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof MiniJavaScriptVisitor ) {
	        return visitor.visitMul(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniJavaScriptParser.MulContext = MulContext;

class ParensContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	LPAREN() {
	    return this.getToken(MiniJavaScriptParser.LPAREN, 0);
	};

	expr() {
	    return this.getTypedRuleContext(ExprContext,0);
	};

	RPAREN() {
	    return this.getToken(MiniJavaScriptParser.RPAREN, 0);
	};

	enterRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.enterParens(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof MiniJavaScriptListener ) {
	        listener.exitParens(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof MiniJavaScriptVisitor ) {
	        return visitor.visitParens(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

MiniJavaScriptParser.ParensContext = ParensContext;


MiniJavaScriptParser.ProgContext = ProgContext; 
MiniJavaScriptParser.StatementContext = StatementContext; 
MiniJavaScriptParser.VariableDeclarationContext = VariableDeclarationContext; 
MiniJavaScriptParser.PrintStatementContext = PrintStatementContext; 
MiniJavaScriptParser.ExprContext = ExprContext; 
