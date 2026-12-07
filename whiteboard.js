// Draws the chalkboard panel: course terms, a per-unit sketch, board markup.
(function () {
  // Terms the course leans on, chalked in yellow inside the board panel.
  const TERMS = new RegExp('\\b(' + [
    'primary key', 'foreign key', 'candidate key', 'super key', 'partial key', 'composite key',
    'functional dependency', 'functional dependencies', 'normal form', 'BCNF', '3NF', '2NF', '1NF', '4NF', '5NF',
    'closure', 'prime attribute', 'prime attributes', 'transitive dependency', 'partial dependency',
    'cardinality', 'participation', 'weak entity', 'multivalued attribute', 'junction table',
    'relational algebra', 'cartesian product', 'set difference', 'projection', 'selection',
    'natural join', 'equi join', 'self join', 'outer join', 'inner join',
    'group by', 'having', 'subquery', 'correlated subquery', 'aggregate', 'aggregate functions',
    'precedence graph', 'serializability', 'concurrency', 'schedule', 'deadlock', 'rollback', 'commit',
    'transaction', 'transactions', 'recovery', 'checkpoint', 'shadow paging',
    'B+ tree', 'B tree', 'index', 'indexes', 'dense', 'sparse',
    'trigger', 'cursor', 'procedure', 'function', 'view', 'views',
    'tuple', 'tuples', 'relation', 'relations', 'attribute', 'attributes', 'table', 'tables',
    'schema', 'entity', 'relationship', 'query', 'degree', 'NULL', 'SQL', 'DBMS', 'LOCK'
  ].join('|') + ')\\b', 'gi');

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const chalk = (text) => esc(text).replace(TERMS, (m) => '<mark>' + m + '</mark>');

  // A small chalk sketch per unit: the shape that unit keeps drawing.
  const SKETCH = {
    'Foundations':
      '<rect x="34" y="8" width="92" height="22" rx="3"/><rect x="34" y="44" width="92" height="22" rx="3"/>' +
      '<rect x="34" y="80" width="92" height="22" rx="3"/><path d="M80 30v9M80 66v9"/>' +
      '<path d="M75 35l5 5 5-5M75 71l5 5 5-5"/>' +
      '<text x="80" y="23">external</text><text x="80" y="59">conceptual</text><text x="80" y="95">internal</text>',
    'Keys and Constraints':
      '<rect x="16" y="22" width="128" height="72" rx="3"/>' +
      '<path d="M16 44h128M16 66h128M16 88h128M54 22v72M98 22v72"/>' +
      '<path d="M22 39h26" stroke-width="2.6"/><path d="M22 96h128"/>' +
      '<text x="80" y="16">primary key</text><text x="34" y="39">id</text>',
    'ER Model':
      '<rect x="6" y="46" width="40" height="24" rx="3"/><path d="M86 46l16 12-16 12-16-12z"/>' +
      '<rect x="112" y="46" width="42" height="24" rx="3"/><path d="M46 58h22M102 58h10"/>' +
      '<ellipse cx="26" cy="20" rx="17" ry="8"/><path d="M26 28v18"/>' +
      '<text x="26" y="23">attr</text><text x="26" y="62">E1</text><text x="133" y="62">E2</text><text x="86" y="76">R</text>',
    'Normalization':
      '<rect x="6" y="16" width="60" height="44" rx="3"/><path d="M6 32h60M6 48h60M26 16v44M46 16v44"/>' +
      '<path d="M70 38h20"/><path d="M84 32l6 6-6 6"/><rect x="96" y="8" width="56" height="26" rx="3"/>' +
      '<rect x="96" y="52" width="56" height="26" rx="3"/><path d="M96 21h56M96 65h56"/>' +
      '<text x="36" y="88">1NF → 2NF → 3NF</text>',
    'Joins':
      '<rect x="4" y="20" width="46" height="34" rx="3"/><rect x="4" y="66" width="46" height="34" rx="3"/>' +
      '<path d="M54 78h20M66 72l6 6-6 6"/><rect x="82" y="46" width="66" height="34" rx="3"/>' +
      '<path d="M82 59h66M82 71h66M108 46v34"/><path d="M10 32h34M10 78h34"/>' +
      '<text x="112" y="40">join</text>',
    'Relational Algebra':
      '<circle cx="50" cy="50" r="32"/><text x="50" y="58" class="big">σ</text>' +
      '<circle cx="104" cy="50" r="32"/><text x="104" y="58" class="big">π</text>' +
      '<path d="M40 96h64"/><text x="72" y="112">R ⋈ S</text>',
    'SQL Basics':
      '<rect x="10" y="12" width="140" height="92" rx="5"/><path d="M10 30h140"/>' +
      '<circle cx="20" cy="21" r="3"/><circle cx="31" cy="21" r="3"/><circle cx="42" cy="21" r="3"/>' +
      '<path d="M22 44h66M22 58h90M22 72h54M22 86h74"/>' +
      '<text x="80" y="112">CREATE TABLE</text>',
    'SQL Queries':
      '<rect x="10" y="10" width="140" height="80" rx="4"/><rect x="26" y="30" width="108" height="44" rx="4"/>' +
      '<path d="M36 44h58M36 56h74"/><path d="M36 22h36"/>' +
      '<path d="M80 74v14M74 82l6 6 6-6"/><text x="80" y="108">outer ← inner</text>',
    'PL/SQL and Views':
      '<rect x="30" y="8" width="100" height="26" rx="4"/><text x="80" y="25">VIEW</text>' +
      '<path d="M80 34v16"/><path d="M74 44l6 6 6-6"/>' +
      '<rect x="14" y="52" width="132" height="44" rx="4"/><path d="M14 66h132M14 80h132M56 52v44M102 52v44"/>' +
      '<text x="80" y="110">base tables</text>',
    'Transactions':
      '<path d="M34 10v92M126 10v92"/><path d="M34 30h56M34 46h92M34 62h56M34 78h92M34 94h66"/>' +
      '<text x="34" y="8">T1</text><text x="126" y="8">T2</text><text x="80" y="112">schedule</text>',
    'Indexing and B-Trees':
      '<rect x="60" y="8" width="40" height="20" rx="3"/><path d="M80 28v14M80 42h-38M80 42h38"/>' +
      '<rect x="12" y="42" width="34" height="20" rx="3"/><rect x="63" y="42" width="34" height="20" rx="3"/>' +
      '<rect x="114" y="42" width="34" height="20" rx="3"/><path d="M29 62v12M80 62v12M131 62v12"/>' +
      '<path d="M18 74h22M69 74h22M120 74h22" stroke-dasharray="3 3"/><text x="80" y="104">order = fan-out</text>',
    'Recovery and Advanced':
      '<rect x="10" y="10" width="140" height="80" rx="4"/><path d="M10 26h140"/>' +
      '<path d="M20 38h96M20 50h72M20 62h88M20 74h60"/><circle cx="118" cy="68" r="16"/>' +
      '<text x="118" y="72">U</text><text x="80" y="108">log · undo / redo</text>',
  };

  function board(lec) {
    if (!lec.board) return '';
    // Long descriptions break at their colon so the board reads line by line.
    let lines = [lec.board];
    const cut = lec.board.indexOf(': ');
    if (lec.board.length > 105 && cut > 35) {
      lines = [lec.board.slice(0, cut + 1), lec.board.slice(cut + 2)];
    }
    const sketch = SKETCH[lec.unit]
      ? '<svg class="sketch" viewBox="0 0 160 120" aria-hidden="true" focusable="false">' +
        SKETCH[lec.unit] + '</svg>'
      : '';
    return '<figure class="board">' +
        '<div class="board-head"><span class="board-chip">On the board</span>' +
        '<span class="board-tools" aria-hidden="true"><i></i><i></i><i></i></span></div>' +
        '<div class="board-body">' +
          '<div class="chalk">' + lines.map((t) => '<p>' + chalk(t) + '</p>').join('') + '</div>' +
          sketch +
        '</div>' +
        '<span class="chalk-dust" aria-hidden="true"></span>' +
      '</figure>';
  }

  window.DBMSBoard = { board: board, chalk: chalk, TERMS: TERMS };
})();
