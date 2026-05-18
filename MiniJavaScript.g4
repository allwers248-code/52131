grammar MiniJavaScript;

prog: statement+ EOF;

statement
    : variableDeclaration
    | printStatement
    ;

variableDeclaration
    : LET ID ASSIGN expr SEMI
    ;

printStatement
    : CONSOLE DOT LOG LPAREN expr RPAREN SEMI
    ;

expr
    : expr MUL expr      # Mul
    | expr DIV expr      # Div
    | expr ADD expr      # Add
    | expr SUB expr      # Sub
    | NUMBER             # Number
    | ID                 # Identifier
    | LPAREN expr RPAREN # Parens
    ;

LET     : 'let';
CONSOLE : 'console';
LOG     : 'log';

ADD     : '+';
SUB     : '-';
MUL     : '*';
DIV     : '/';

ASSIGN  : '=';
SEMI    : ';';
DOT     : '.';

LPAREN  : '(';
RPAREN  : ')';

ID      : [a-zA-Z_][a-zA-Z0-9_]*;
NUMBER  : [0-9]+;

WS : [ \t\r\n]+ -> skip;