# DBMS Complete Notes — Gate Smashers (140 lectures)

All 140 lectures of the [DBMS Complete Playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y), in course order, with the board diagram described for each.

Each entry gives what the lecture teaches, what the teacher draws on the board, and a direct link to the video.

## Foundations

### Lec 1 · DBMS Syllabus for GATE, UGC-NET, NIELIT, DSSSB

Roadmap lecture. The course is: data modelling (ER) -> relational model and algebra -> SQL -> normalization -> transactions and concurrency -> indexing and file organisation -> recovery. Use it as a checklist; every later unit maps to one block of that syllabus.

**On the board:** The teacher writes the full syllabus breakdown on the board and ticks each unit he will cover.

[Watch →](https://www.youtube.com/watch?v=kBdlM6hNDAE)

### Lec 2 · Introduction to DBMS with real-life examples

DBMS = software layer between users and stored data that stores, retrieves and manages data. Services: controlled redundancy, concurrency, security and authorisation, integrity, backup and recovery, efficient query processing. Data = raw facts; information = processed data. Users: DBA, application programmer, end user (naive vs sophisticated).

**On the board:** Board lists what a DBMS does: controlled redundancy, concurrency, security, backup and recovery.

[Watch →](https://www.youtube.com/watch?v=3EJlovevfcA)

### Lec 3 · File System vs DBMS

File-system problems: data redundancy, inconsistency, difficult access (a program per query), data isolation, integrity buried in code, no atomicity, concurrent-access anomalies, weak security. A DBMS fixes each with a central catalogue, declared constraints, transactions and grants. Its cost: extra software, hardware and complexity.

**On the board:** Two-column board: file system drawbacks on one side, DBMS advantages opposite them.

[Watch →](https://www.youtube.com/watch?v=ZtVw2iuFI2w)

### Lec 4 · 2-tier and 3-tier architecture

A tier is a layer. 2-tier: client (presentation + application logic) talks to the database server directly - simple and cheap, but poor scalability and weak security because the client sends SQL directly. 3-tier: client (presentation) -> application server (business logic) -> database server - better security, scalability, maintainability; the web standard. Exam: which tier holds business logic? -> application server.

**On the board:** Architecture diagram with client, application server and database server boxes joined by arrows.

[Watch →](https://www.youtube.com/watch?v=VyvTabQHevw)

### Lec 5 · What is Schema and how to define it

Schema = the logical design: relations, attributes, domains, constraints. Instance = the actual data at one moment. Schema changes rarely and is defined with DDL; instance changes constantly through DML. A schema diagram shows tables and relationships with no data.

**On the board:** Schema diagram with table names and attributes drawn, no rows of data shown.

[Watch →](https://www.youtube.com/watch?v=pDX4NR4eY3A)

### Lec 6 · Three Schema Architecture

Internal level (physical: file organisation, indexes), conceptual level (logical: all entities, attributes, constraints), external level (views, one per user group). Mappings connect external<->conceptual and conceptual<->internal. Its whole purpose is to separate storage from design from user view.

**On the board:** Three stacked levels drawn on the board with mapping arrows between internal, conceptual and external.

[Watch →](https://www.youtube.com/watch?v=5fs1ldO6B5c)

### Lec 7 · Data Independence

Logical independence: change the conceptual schema (add/drop an attribute) without touching external views - hard to achieve. Physical independence: change the internal schema (index, file organisation) without touching the conceptual schema - easier, and the DBMS provides it. Trap: physical independence is the easy one, logical is the difficult one.

**On the board:** Board shows two arrows - one from external to conceptual, one from conceptual to internal.

[Watch →](https://www.youtube.com/watch?v=upUSGUSK5k0)

### Lec 8 · Integrity Constraints with Examples

Domain constraint (allowed type/values), key constraint (uniqueness), entity integrity (primary key never NULL), referential integrity (foreign key value must match a referenced key or be NULL), plus NOT NULL, UNIQUE, CHECK, DEFAULT. Constraints are declared in the schema and enforced by the DBMS, not by application code.

**On the board:** Constraint names written on the left, the rule each enforces written beside them.

[Watch →](https://www.youtube.com/watch?v=YTJdBA9wZro)

## Keys and Constraints

### Lec 9 · Candidate Key and Primary Key

Super key: any attribute set that uniquely identifies a tuple; it may contain redundant attributes. Candidate key: a minimal super key (no proper subset is a super key). Primary key: the one candidate key chosen by the designer; the rest are alternate keys.

**On the board:** Board compares super key, candidate key and primary key with the same example table.

[Watch →](https://www.youtube.com/watch?v=mMxjKFiIKxs)

### Lec 10 · Primary Key in DBMS

Unique and NOT NULL, only one per relation, may be composite. Any relation always has at least one candidate key; choosing between them is a design decision (short, stable, non-null attributes win).

**On the board:** Example table with the primary key column underlined.

[Watch →](https://www.youtube.com/watch?v=Tp37HXfekNo)

### Lec 11 · Foreign Key in DBMS

An attribute (or set) in a child relation whose values must appear in the parent's primary key or unique key. Unlike a primary key it can be NULL and can repeat unless separately constrained. It is the mechanism of referential integrity and of relationships between tables.

**On the board:** Two tables drawn, parent key underlined, arrow from child column to parent key.

[Watch →](https://www.youtube.com/watch?v=UyqpQ3D2yCw)

### Lec 12 · Insert, Update and Delete with Foreign Key

Insert into the child fails if the parent value does not exist. Deleting or updating a referenced parent row is rejected while child rows point at it, unless the constraint specifies CASCADE / SET NULL. Order matters: insert parent first, delete child first.

**On the board:** Before/after table states showing which operations are accepted and which are rejected.

[Watch →](https://www.youtube.com/watch?v=DM2lAomoDrg)

### Lec 13 · Question on Foreign Key

Exam pattern: given two tables, decide which insert/delete operations are legal, or count how many foreign keys a schema can have. Rule to apply: every FK value is a PK value of the parent, or NULL.

**On the board:** Question written on the board with the candidate options listed underneath.

[Watch →](https://www.youtube.com/watch?v=KknAgz0xGSU)

### Lec 14 · Foreign Key with ON DELETE CASCADE

On deleting a parent row, matching child rows are deleted automatically. Variants: ON DELETE SET NULL, ON UPDATE CASCADE, RESTRICT / NO ACTION (reject). Cascade is convenient but dangerous - one delete can wipe many rows.

**On the board:** Parent and child rows drawn, then crossed out together after the cascade delete.

[Watch →](https://www.youtube.com/watch?v=Br2FInlVKcs)

### Lec 15 · Super Key in DBMS

Counting rule: with n attributes and one candidate key of size k, the number of super keys is 2^(n-k) (any subset of the remaining attributes may be added). With several candidate keys, add the counts and subtract the overlaps (inclusion-exclusion).

**On the board:** Formula written large with a worked substitution underneath.

[Watch →](https://www.youtube.com/watch?v=QQqGfScdlzA)

## ER Model

### Lec 16 · Introduction to ER Model

Entities (rectangle), attributes (ellipse), relationships (diamond), connecting lines; entity type (schema) vs entity set (instances). ER is a conceptual design tool: it is converted into tables later.

**On the board:** Basic ER diagram: one entity, its attributes around it, a relationship diamond.

[Watch →](https://www.youtube.com/watch?v=gbVev8RuZLg)

### Lec 17 · Types of Attributes in ER Model

Simple vs composite (name -> first, last), single-valued vs multivalued (double ellipse, e.g. phone numbers), derived (dashed ellipse, e.g. age from DOB), key attribute (underlined), complex (composite + multivalued). Multivalued attributes become separate tables.

**On the board:** One entity with all attribute symbols drawn using the correct shape for each type.

[Watch →](https://www.youtube.com/watch?v=WEo3g6Ir-vA)

### Lec 18 · One to One Relationship

One entity of A relates to at most one of B and vice versa. Conversion: 2 tables with the key of one placed as a unique foreign key in the other, or often merged into a single table. Example: person <-> passport.

**On the board:** Two entities joined by a 1:1 line with the constraint written above the diamond.

[Watch →](https://www.youtube.com/watch?v=s6MH7f3SnsY)

### Lec 19 · One to Many Relationship

One A relates to many B, but each B relates to one A. Conversion: 2 tables; the foreign key goes on the many side (no new table needed). Example: department -> employees.

**On the board:** Department to employee diagram with 1 and M marked at the two ends.

[Watch →](https://www.youtube.com/watch?v=rZxETdO_KUQ)

### Lec 20 · Many to Many Relationship

Many A to many B. Conversion: 3 tables - a junction table holding both primary keys as a composite key (plus any relationship attributes). Example: student <-> course.

**On the board:** Student and course entities with M:N marked and the junction table drawn below.

[Watch →](https://www.youtube.com/watch?v=onR_sLhbZ4w)

### Lec 21 · Weak Entity Set with Example

An entity with no key of its own; identified by its owner through an identifying relationship (double diamond) using a partial key (dashed underline). Always has total participation in that relationship. Example: loan-payment, dependent-of-employee.

**On the board:** Weak entity in double rectangle with the owner entity, partial key and double diamond drawn.

[Watch →](https://www.youtube.com/watch?v=QP1w30bgcH0)

### Lec 22 · Minimize Tables in ER Model

Counting questions. Rules: M:N -> 3 tables; 1:M -> 2 tables; 1:1 -> 2 tables or 1 if merged; multivalued attribute -> extra table; weak entity -> extra table; composite attribute -> no extra table. Watch for total participation on the many side, which allows merging.

**On the board:** Rules listed as a table with one example diagram beside each rule.

[Watch →](https://www.youtube.com/watch?v=Nxdq8RZ7Ayg)

### Lec 23 · Important Question on ER Model

Mixed exam question on cardinality, participation (total vs partial), and converting the diagram to relations. Draw the tables first, then check every relationship is represented exactly once.

**On the board:** Full ER diagram with cardinalities labelled and the relation list written beside it.

[Watch →](https://www.youtube.com/watch?v=ibRwG8Pm-vI)

## Normalization

### Lec 24 · Introduction to Normalization: insertion, deletion and updation anomaly

Normalization removes redundancy so three anomalies disappear. Insertion anomaly: cannot insert a fact without inventing unrelated data. Deletion anomaly: deleting one fact destroys another. Updation anomaly: the same fact stored many times must be updated everywhere or the data becomes inconsistent. Solution: decompose into smaller relations using functional dependencies.

**On the board:** One big unnormalized table on the board, then the same data split into smaller tables.

[Watch →](https://www.youtube.com/watch?v=5GDTIUVlHB8)

### Lec 25 · First Normal Form (1NF)

Every attribute holds a single atomic value: no multivalued attribute, no repeating group, no nested table. A relation with a set-valued cell is not a relation at all. 1NF is the entry requirement for every higher form.

**On the board:** A table with a multivalued cell rewritten into separate rows to satisfy 1NF.

[Watch →](https://www.youtube.com/watch?v=NlgZy30Dv9A)

### Lec 26 · Finding Closure of Functional Dependency

X+ = all attributes determined by X. Algorithm: start with X+ = X; repeatedly, if A -> B and A subset of X+, add B to X+; stop when nothing changes. X is a candidate key iff X+ = all attributes and no proper subset of X has that property. This single algorithm answers most key and normal-form questions.

**On the board:** Closure computed step by step with arrows showing each attribute added.

[Watch →](https://www.youtube.com/watch?v=bSdvM_0hzgc)

### Lec 27 · Functional Dependency and its properties

X -> Y: each X value determines exactly one Y value. Armstrong's axioms: reflexivity (if Y subset X then X -> Y), augmentation (X -> Y implies XZ -> YZ), transitivity (X -> Y, Y -> Z implies X -> Z). These are sound and complete. Derived rules: union, decomposition, pseudo-transitivity. Note: X -> Y does not imply Y -> X.

**On the board:** The three axioms written with a small example table for each.

[Watch →](https://www.youtube.com/watch?v=qn5neFBpU40)

### Lec 28 · Second Normal Form (2NF)

No partial dependency: every non-prime attribute is fully functionally dependent on the whole candidate key, not on a part of it. Test: for each non-trivial FD X -> A where A is non-prime, X must not be a proper subset of any candidate key. Only composite keys can violate 2NF.

**On the board:** Table with a composite key, and the part of the key the non-prime attribute depends on circled.

[Watch →](https://www.youtube.com/watch?v=tkbAA--wKOc)

### Lec 29 · Third Normal Form with examples

No transitive dependency. For every non-trivial FD X -> A, either X is a super key or A is a prime attribute. Equivalent wording: a non-prime attribute must not determine another non-prime attribute. 3NF always allows a lossless, dependency-preserving decomposition.

**On the board:** Chain A to B to C drawn to show the transitive dependency being removed.

[Watch →](https://www.youtube.com/watch?v=IeSai2JVm78)

### Lec 30 · Boyce Codd Normal Form (BCNF)

For every non-trivial FD X -> A, X must be a super key - no exception for prime attributes. BCNF is stricter than 3NF: a relation in 3NF can fail BCNF when a non-super-key determines a prime attribute. Every BCNF relation is in 3NF; the converse is false.

**On the board:** Side-by-side table comparing a 3NF relation that fails BCNF with its BCNF fix.

[Watch →](https://www.youtube.com/watch?v=mf_PbWPo7VM)

### Lec 31 · Does BCNF always ensure dependency preserving decomposition?

No. A BCNF decomposition can be lossless yet lose some functional dependencies, so the constraints must be enforced by joins or triggers. 3NF guarantees both losslessness and dependency preservation; BCNF guarantees only losslessness. That trade-off is the exam point.

**On the board:** Decomposition drawn, with a striking-out of the dependency that is no longer enforceable.

[Watch →](https://www.youtube.com/watch?v=qwI0oe3-g9g)

### Lec 32 · Lossless and lossy decomposition, Fifth Normal Form

A decomposition of R into R1, R2 is lossless iff (R1 intersect R2) -> R1 or (R1 intersect R2) -> R2, i.e. the common attributes form a super key of at least one part. Otherwise joining produces spurious tuples (lossy). 4NF removes multivalued dependencies; 5NF (project-join NF) removes join dependencies.

**On the board:** Two fragments with their common attribute highlighted, then the join result shown.

[Watch →](https://www.youtube.com/watch?v=Sabwow_e2-M)

### Lec 33 · All Normal Forms with real-life examples (1NF to 5NF)

1NF atomic -> 2NF no partial dependency -> 3NF no transitive dependency -> BCNF every determinant is a super key -> 4NF no non-trivial MVD -> 5NF no join dependency. Each form implies all the ones before it. For GATE, the usual question is highest normal form this relation satisfies.

**On the board:** Ladder diagram of all six normal forms with the condition for each written beside it.

[Watch →](https://www.youtube.com/watch?v=EGEwkad_llA)

### Lec 34 · Minimal Cover (Canonical Cover)

Steps: (1) make every right-hand side a single attribute; (2) remove extraneous attributes from left-hand sides (drop A from AX -> B if X -> B still holds); (3) remove redundant FDs (drop X -> A if A in X+ computed without it). Result has no redundant attribute and no redundant dependency.

**On the board:** FD list being reduced line by line, with removed parts struck through.

[Watch →](https://www.youtube.com/watch?v=sS-LJMTVVj8)

### Lec 35 · Practice Question on Normalization

Worked decomposition question: find candidate keys from closures, test each FD against the definition, then decompose step by step. Always state the candidate keys first - every normal-form decision depends on which attributes are prime.

**On the board:** Question written on the board with the solution built underneath in stages.

[Watch →](https://www.youtube.com/watch?v=4h8VoRnRvnE)

### Lec 36 · How to find out the Normal Form of a Relation

Procedure: find all candidate keys -> mark prime attributes -> check 2NF (partial), then 3NF (transitive), then BCNF (determinant not a super key). Stop at the first form that fails; that is the answer. This is the single most examined algorithm in the unit.

**On the board:** Flowchart on the board from candidate keys down to the normal form answer.

[Watch →](https://www.youtube.com/watch?v=wTJjpH2RUcQ)

### Lec 37 · How to solve Normalization questions

Longer worked examples combining closure, key finding and decomposition. Keep the FD set written above the relation and tick off each condition; most lost marks come from mis-identifying prime attributes.

**On the board:** Multi-part question with the FD set written above the relation.

[Watch →](https://www.youtube.com/watch?v=1yUkun2r0N4)

### Lec 38 · Important Question on Normalization

Exam-style question with a larger attribute set and several candidate keys. Method is unchanged: closures for keys, then normal-form tests against every FD.

**On the board:** Relation with candidate keys listed and each FD ticked or crossed.

[Watch →](https://www.youtube.com/watch?v=EFdvRm5nse0)

### Lec 39 · Important Question on Normalization (Schemas)

Given a set of decomposed schemas plus FDs, decide which schema violates which normal form, or whether the decomposition is lossless. Use the R1 intersect R2 -> R1 test for losslessness and the projection of F for dependency preservation.

**On the board:** Several schemas drawn side by side with the projected dependencies under each.

[Watch →](https://www.youtube.com/watch?v=vYsVVM4TOLk)

### Lec 40 · Cover and Equivalence of Functional Dependencies

F covers G if every FD in G is implied by F (G subset of F+). F and G are equivalent if each covers the other, i.e. F+ = G+. Two FD sets can look different and still be equivalent; the minimal cover is the canonical representative.

**On the board:** Two different-looking FD sets on the board, then both closures computed to show equality.

[Watch →](https://www.youtube.com/watch?v=eIXC6NfKno4)

### Lec 41 · Dependency Preserving Decomposition

A decomposition is dependency preserving if the union of the FDs projected onto each fragment implies all original FDs: (F1 union F2 union ...) + = F+. Test: for each original FD X -> A, check whether A in X+ under the projected set. 3NF decompositions always pass; BCNF may fail.

**On the board:** Decomposition with projected FD lists under each fragment and a tick at the end.

[Watch →](https://www.youtube.com/watch?v=0oeap0QDslY)

### Lec 42 · Dependency Preserving Decomposition, Example 2

Second worked example, including a case that is lossless but not dependency preserving - the standard trick question. Check losslessness and dependency preservation separately; one never implies the other.

**On the board:** Two examples side by side, one ticked and one crossed for dependency preservation.

[Watch →](https://www.youtube.com/watch?v=jxENwUU9j7w)

## Joins

### Lec 43 · Introduction to Joins and its types

A join combines rows from two relations on a condition. Need: data is normalized into separate tables, so queries must recombine it. Types: inner (theta, equi, natural) and outer (left, right, full). Cross product is the degenerate case with no condition.

**On the board:** Classification tree of join types drawn on the board.

[Watch →](https://www.youtube.com/watch?v=zYH-e6tUYbw)

### Lec 44 · Natural Join operation

Joins on all commonly named attributes, keeps one copy of each common column, and is an equi join with the duplicate attribute removed. If the tables share no attribute it degenerates into a Cartesian product. Order of operands does not matter; it is associative and commutative.

**On the board:** Two tables with a shared attribute highlighted, then the joined result with one copy.

[Watch →](https://www.youtube.com/watch?v=jRxEjmjIIFs)

### Lec 45 · Self Join operation

A table joined to itself, requiring two aliases (e.g. employee and manager from the same Employee table). Used for hierarchies and for comparing rows within one relation.

**On the board:** One table drawn twice with aliases and arrows showing which row maps to which.

[Watch →](https://www.youtube.com/watch?v=6DQpvfdj6EE)

### Lec 46 · Equi Join operation

A theta join whose condition uses only equality (=), but both copies of the joining column are kept. Natural join = equi join + duplicate-column removal. Non-equality conditions (<, >, !=) make it a general theta join.

**On the board:** Equi join result on the board with the duplicated column shown beside the natural join output.

[Watch →](https://www.youtube.com/watch?v=lUiPjkOQG9w)

### Lec 47 · Left Outer Join operation

All rows of the left relation are kept; unmatched right-side columns are filled with NULL. Used to find rows with no match (which departments have no employees).

**On the board:** Result table with NULL cells written in the unmatched rows.

[Watch →](https://www.youtube.com/watch?v=unxn0KnzBzk)

### Lec 48 · Right Outer Join operation

Mirror image: all rows of the right relation are kept, unmatched left columns become NULL. A full outer join keeps unmatched rows from both sides.

**On the board:** Result table with NULLs on the left side this time.

[Watch →](https://www.youtube.com/watch?v=t7J__TGqoQs)

### Lec 49 · Question on Inner, Left, Right and Full Outer Joins

Given two small tables, write the result of each join. Count rows carefully: inner join = matching pairs only; outer joins add the unmatched rows with NULLs. This is a standard 4-mark GATE question.

**On the board:** Four result tables drawn, one under each join type.

[Watch →](https://www.youtube.com/watch?v=Cu9-mNbXkww)

## Relational Algebra

### Lec 50 · Introduction to Relational Algebra

A procedural query language: the six basic operators are sigma (select), pi (project), union, set difference, Cartesian product and rename; join and intersection are derived. Input and output are both relations, so operators compose.

**On the board:** The operator symbols written with a one-line meaning beside each.

[Watch →](https://www.youtube.com/watch?v=4YilEjkNPrQ)

### Lec 51 · Projection in Relational Algebra

pi picks columns and removes duplicate tuples from the result. Degree (number of attributes) decreases; cardinality can decrease because of duplicate elimination. pi_A(pi_B(R)) = pi_A(R) when A subset of B.

**On the board:** Table before and after, with a duplicate row removed in the result.

[Watch →](https://www.youtube.com/watch?v=G9ixeTIyg8s)

### Lec 52 · Selection in Relational Algebra

sigma picks rows satisfying a predicate; degree is unchanged, cardinality decreases. Selection is commutative: sigma_c1(sigma_c2(R)) = sigma_c2(sigma_c1(R)). A cascade of selections can be combined with AND.

**On the board:** Table with qualifying rows circled and the selection condition written above.

[Watch →](https://www.youtube.com/watch?v=2hUVf17DHVs)

### Lec 53 · Cross or Cartesian Product in Relational Algebra

R x S pairs every tuple of R with every tuple of S: cardinality = |R| x |S|, degree = deg(R) + deg(S). Meaningless alone; it is the base for theta joins (sigma_condition(R x S)).

**On the board:** Two small tables and the full pairwise result written out.

[Watch →](https://www.youtube.com/watch?v=F6MBz_h3Uj8)

### Lec 54 · Set Difference in Relational Algebra

R - S: tuples in R that are not in S. Requires union compatibility - same degree and compatible domains. Not commutative. Duplicate elimination is implicit (relations are sets).

**On the board:** Two tables with the surviving rows circled in the result.

[Watch →](https://www.youtube.com/watch?v=evDqDiJpw5k)

### Lec 55 · Union Operation in Relational Algebra

R union S: all tuples in either, duplicates removed, union-compatible operands required. Commutative and associative; |R union S| <= |R| + |S|.

**On the board:** Two tables merged with the duplicate tuple crossed out once.

[Watch →](https://www.youtube.com/watch?v=b0zitqncxP8)

### Lec 56 · Division Operation in Relational Algebra

R / S: find values of R's non-S attributes that are paired with every tuple of S. Answers for-all queries (students who took all courses).

**On the board:** Dividend table with the divisor table under it and the answer column circled.

[Watch →](https://www.youtube.com/watch?v=lbvCaETL2FI)

### Lec 57 · Rename Operator in Relational Algebra

rho_S(R) renames the relation; rho_S(A1,...,An)(R) renames relations and attributes. Needed to (a) name intermediate results and (b) join a relation with itself using two different names.

**On the board:** Expression with the rename symbol applied and the resulting schema written beside it.

[Watch →](https://www.youtube.com/watch?v=2Q3B2mrrpAw)

### Lec 58 · Tuple Calculus in DBMS

A non-procedural (declarative) language: { t | P(t) } where t ranges over tuples and P is a formula using membership, comparisons, AND, OR, NOT and the quantifiers exists and for-all. Division and for-all queries are easiest here. Relational algebra and safe tuple calculus have the same expressive power.

**On the board:** Set-builder expression written with the quantifier and predicate parts labelled.

[Watch →](https://www.youtube.com/watch?v=SnsrohgiPo0)

## SQL Basics

### Lec 59 · Introduction to Structured Query Language

SQL is a non-procedural language: you state what you want, the optimiser decides how. Features: standardised (ANSI/ISO), works on sets of rows, supports DDL, DML, views and constraints, embeddable in host languages, and is the universal interface to relational databases. It is not a general-purpose programming language and has no loops of its own.

**On the board:** Feature list on the board, with the SQL command groups named underneath.

[Watch →](https://www.youtube.com/watch?v=323H_mOOWQ4)

### Lec 60 · All Types of SQL Commands: DDL, DML, DCL, TCL

DDL - CREATE, ALTER, DROP, TRUNCATE, RENAME (structure; auto-commit). DML - INSERT, UPDATE, DELETE (data; can be rolled back). DQL - SELECT. DCL - GRANT, REVOKE (permissions). TCL - COMMIT, ROLLBACK, SAVEPOINT (transaction control). Exam trap: TRUNCATE is DDL, DELETE is DML.

**On the board:** Four columns, one per command type, with the commands listed under each.

[Watch →](https://www.youtube.com/watch?v=vUj-kUEC_oA)

### Lec 61 · Create table in SQL with execution

CREATE TABLE name ( col1 type constraint, ... ); with types NUMBER/INT, VARCHAR2/VARCHAR, DATE, CHAR. Execute it in the editor and check the confirmation message; the table then appears in the schema browser.

**On the board:** The CREATE TABLE statement written on the board with each clause pointed at.

[Watch →](https://www.youtube.com/watch?v=R6Ps7aUNPE4)

### Lec 62 · CREATE Command (DDL) with implementation on Oracle

Live Oracle demo: create a table, define data types and inline constraints, then describe the structure with DESC table. DDL statements auto-commit and cannot be rolled back.

**On the board:** Statement on the board and the resulting empty table structure beside it.

[Watch →](https://www.youtube.com/watch?v=Nsv0MX3IDJE)

### Lec 63 · ALTER Command (DDL) with implementation

ALTER TABLE t ADD (col type) - new column; MODIFY (col type) - change type/size; DROP COLUMN c; RENAME COLUMN a TO b; ADD CONSTRAINT. In Oracle, modifying a column's type requires it to be empty. ALTER changes structure.

**On the board:** Before and after table structures with the new column marked.

[Watch →](https://www.youtube.com/watch?v=NA3b8JRUmww)

### Lec 64 · Difference between ALTER and UPDATE

ALTER is DDL and changes the table's definition (columns, constraints); UPDATE is DML and changes row values. ALTER commits implicitly; UPDATE needs COMMIT and can be rolled back. Same word change, completely different layer.

**On the board:** Two-column comparison table on the board.

[Watch →](https://www.youtube.com/watch?v=x56CHpL4GBE)

### Lec 65 · Difference between Delete, Drop and Truncate

DELETE: DML, row-by-row, supports WHERE, rollback possible, triggers fire, slower. TRUNCATE: DDL, removes all rows, no WHERE, faster, resets the high-water mark, cannot be rolled back. DROP: removes the table itself (structure + data + indexes + constraints).

**On the board:** Three outcomes drawn from the same table, one under each command.

[Watch →](https://www.youtube.com/watch?v=_m1aJdD-oD8)

### Lec 66 · Constraints in SQL

NOT NULL (column must have a value), UNIQUE (no duplicates, NULLs allowed), PRIMARY KEY (unique + not null), FOREIGN KEY ... REFERENCES (referential integrity, with ON DELETE CASCADE), CHECK (row-level condition), DEFAULT (value when omitted). Constraints can be named, inline (column) or out-of-line (table).

**On the board:** Each constraint written with the rule it enforces.

[Watch →](https://www.youtube.com/watch?v=PcMr6xoundk)

## SQL Queries

### Lec 67 · SQL Queries and Subqueries (part 1)

A subquery is a query inside another; the inner query runs first and feeds the outer. Use it when the condition depends on an aggregate (salary > average salary). Rules: no ORDER BY inside the subquery, and it must return the shape the outer expects (single value, one column, or a table).

**On the board:** Outer query with the inner query boxed and an arrow showing the value passed out.

[Watch →](https://www.youtube.com/watch?v=_yog7h4BokQ)

### Lec 68 · SQL Queries and Subqueries (part 2): second highest salary

Second highest salary: maximum below the maximum, or ORDER BY with LIMIT and OFFSET, or a count of greater salaries. Three standard solutions: (1) SELECT MAX(sal) FROM emp WHERE sal < (SELECT MAX(sal) FROM emp); (2) ORDER BY sal DESC LIMIT 1 OFFSET 1; (3) correlated count of distinct salaries greater. Handle ties and the empty case explicitly.

**On the board:** Three solutions written side by side for comparison.

[Watch →](https://www.youtube.com/watch?v=9lLpe_detTY)

### Lec 69 · SQL Queries and Subqueries (part 3): GROUP BY

GROUP BY collapses rows sharing a value into groups; aggregates then compute per group. Rule: every column in the SELECT list must be either grouped or inside an aggregate. SELECT dept, COUNT(*) FROM emp GROUP BY dept;

**On the board:** Rows folded into groups with the aggregate computed per group.

[Watch →](https://www.youtube.com/watch?v=apNmMWgFFRg)

### Lec 70 · WITH clause and Common Table Expression

A CTE names a temporary result used by the main query. It improves readability over nesting and can be referenced more than once. WITH name AS (query) SELECT ... defines a named temporary result usable in the main query, supports recursion (WITH RECURSIVE), and exists only for that statement.

**On the board:** Nested query on one side and the same logic rewritten with WITH on the other.

[Watch →](https://www.youtube.com/watch?v=0vpzgsIS5Lg)

### Lec 71 · SQL Queries and Subqueries (part 4): HAVING clause

HAVING filters groups after aggregation; WHERE filters rows before. ... GROUP BY dept HAVING COUNT(*) > 5 is legal; HAVING on a non-aggregated, non-grouped column is not. WHERE cannot contain aggregates - that is exactly why HAVING exists.

**On the board:** Query written twice, once wrong with WHERE and once correct with HAVING.

[Watch →](https://www.youtube.com/watch?v=iPEmGpI3OGU)

### Lec 72 · SQL Queries and Subqueries (part 5)

Mixed practice combining joins, GROUP BY and HAVING in one query. Build it in layers: join first, group second, filter groups last.

**On the board:** Full query on the board with each clause numbered in execution order.

[Watch →](https://www.youtube.com/watch?v=4uOwq0ASCtc)

### Lec 73 · SQL Queries and Subqueries (part 6): IN and NOT IN

col IN (list) is shorthand for a chain of ORs. With a subquery, IN accepts a multi-row, single-column result. NOT IN returns rows whose value matches nothing - and it breaks silently if the subquery returns NULL (use NOT EXISTS instead).

**On the board:** Two result sets compared, one with the NULL trap shown.

[Watch →](https://www.youtube.com/watch?v=jEqi2tpI4eE)

### Lec 74 · SQL Queries and Subqueries (part 7): IN and NOT IN in a subquery

Worked examples where the subquery returns a column of values, including duplicate handling (IN ignores duplicates) and the classic NOT IN + NULL pitfall.

**On the board:** Subquery result column written beside the outer query using IN.

[Watch →](https://www.youtube.com/watch?v=JNCHZlRqZUU)

### Lec 75 · EXISTS and NOT EXISTS subqueries (part 8)

EXISTS tests whether the subquery returns any row; it is a correlated test, stops at the first match, and is usually faster than IN on large data. NULLs cause no trouble, unlike NOT IN. NOT EXISTS is the safe has-no-match query.

**On the board:** Correlated EXISTS query with an arrow from outer row into the subquery.

[Watch →](https://www.youtube.com/watch?v=wA9GJZcB618)

### Lec 76 · LIKE command in SQL

Pattern matching: % = any sequence (zero or more characters), _ = exactly one character. LIKE 'A%' starts with A; LIKE '_a%' second letter a; escape a literal wildcard with ESCAPE. Case sensitivity depends on the DBMS, hence UPPER(col) LIKE ... in Oracle.

**On the board:** Pattern table showing which strings match each LIKE pattern.

[Watch →](https://www.youtube.com/watch?v=iug2vvLQ9B8)

### Lec 77 · SEQUENCE in SQL with syntax and examples

A database object that generates numbers: CREATE SEQUENCE s START WITH 1 INCREMENT BY 1; used with s.NEXTVAL (next value) and s.CURRVAL (last value issued in the session). Independent of tables, never rolls back, so gaps are normal. In modern SQL: IDENTITY / AUTO_INCREMENT.

**On the board:** Sequence object drawn beside the table column that consumes it.

[Watch →](https://www.youtube.com/watch?v=EDZMYBNj7wM)

### Lec 78 · How an SQL query executes: order of execution

Logical order: FROM / JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT. SELECT is evaluated after WHERE, which is why a column alias defined in SELECT cannot be used in WHERE (but can in ORDER BY).

**On the board:** The clauses stacked vertically in execution order with arrows down the list.

[Watch →](https://www.youtube.com/watch?v=wP2giPPgwqI)

### Lec 79 · SQL Aggregate Functions

SUM, AVG, COUNT, MIN, MAX - many rows in, one value out. They ignore NULL except COUNT(*), which counts rows. COUNT(col) counts non-NULL values only. Aggregates cannot appear in WHERE, and mixing them with non-grouped columns is an error.

**On the board:** Each aggregate shown applied to the same example table.

[Watch →](https://www.youtube.com/watch?v=Yr4pHPZCshA)

### Lec 80 · How aggregate functions work on NULL values

NULL is unknown, not zero. COUNT(*) counts all rows; COUNT(col) skips NULLs. SUM/AVG/MIN/MAX ignore NULLs, so AVG divides by the number of non-NULL rows, which inflates the average - use AVG(NVL(col,0)) when NULL means zero. Aggregate over an empty set returns NULL, except COUNT which returns 0.

**On the board:** Table with NULL cells, and both COUNT variants computed underneath.

[Watch →](https://www.youtube.com/watch?v=pn9OI3sSKFE)

### Lec 81 · Correlated subquery in SQL

The inner query references the outer row, so it is re-evaluated once per outer row (slow but powerful): SELECT * FROM emp e WHERE sal > (SELECT AVG(sal) FROM emp WHERE dept = e.dept);. Needed for Nth highest and per-group comparisons.

**On the board:** Outer row circled with an arrow into the inner query, repeated for the next row.

[Watch →](https://www.youtube.com/watch?v=0d419Vo2Po4)

### Lec 82 · Non-correlated subquery in SQL

Independent of the outer query: it executes once, produces a value or set, and the outer query uses it. Faster than correlated, and the usual form for compare with the overall average.

**On the board:** Inner query boxed separately with a single arrow pointing to the outer condition.

[Watch →](https://www.youtube.com/watch?v=kexRg0O2ir4)

### Lec 83 · Difference between joins, nested subquery and correlated subquery

Joins return columns from both tables and are usually optimised well. Nested (non-correlated) subqueries are best for one value from another table. Correlated subqueries handle row-by-row comparison but can be O(n^2). Many nested subqueries can be rewritten as joins - know both directions.

**On the board:** Three query forms side by side with their cost and output shape noted.

[Watch →](https://www.youtube.com/watch?v=bonJEipf3VU)

### Lec 84 · Find Nth highest salary in SQL

Classic solution: SELECT sal FROM emp e WHERE N-1 = (SELECT COUNT(DISTINCT sal) FROM emp WHERE sal > e.sal);. Alternatives: ORDER BY sal DESC LIMIT 1 OFFSET N-1, or DENSE_RANK() in a window-function version. COUNT(DISTINCT) is what makes ties behave correctly.

**On the board:** Query written with N substituted by 2 and then by 3 to prove it generalises.

[Watch →](https://www.youtube.com/watch?v=fh4yBn0oTaM)

### Lec 85 · 3 important questions on SQL basic concepts

Rapid revision: order of execution, difference between WHERE and HAVING, and one aggregate/NULL trap. These three cover most objective SQL questions.

**On the board:** Three short questions with answers written beside them.

[Watch →](https://www.youtube.com/watch?v=BKQcn0sLZGM)

## PL/SQL and Views

### Lec 86 · Introduction to PL-SQL in DBMS

Oracle's procedural extension of SQL: variables, IF, loops, exceptions and reusable blocks, with SQL embedded. Block structure: DECLARE (optional declarations) -> BEGIN ... EXCEPTION ... END;. One request can carry many SQL statements, cutting network round trips.

**On the board:** Block structure written with each section labelled.

[Watch →](https://www.youtube.com/watch?v=iyJxCc9XRxU)

### Lec 121 · Basic PL-SQL programming with execution (part 1)

Declare variables, assign with the colon-equals operator, print with DBMS_OUTPUT, and handle errors in the exception section. First program: declare variables (%TYPE, CONSTANT), assign with :=, print with DBMS_OUTPUT.PUT_LINE, and handle errors (WHEN OTHERS, NO_DATA_FOUND, ZERO_DIVIDE).

**On the board:** Program written on the board with the declare, begin and exception sections bracketed.

[Watch →](https://www.youtube.com/watch?v=2_1IgbDjqoQ)

### Lec 122 · PL-SQL programming with loops (part 2)

Basic loop with EXIT WHEN, WHILE loop that tests first, and FOR loop with a counter whose bounds are evaluated once. Three loop forms: basic LOOP ... EXIT WHEN cond; END LOOP;, WHILE cond LOOP ... END LOOP;, FOR i IN 1..10 LOOP ... END LOOP;. Reverse and stepped FOR loops are supported.

**On the board:** Three loop skeletons written side by side with the iteration count beside each.

[Watch →](https://www.youtube.com/watch?v=yFA_ZzMynv0)

### Lec 123 · Single row and multi row functions in SQL

Single-row functions run once per row and return one result per row. Multi-row aggregate functions take many rows and return one value. Single-row: UPPER, LOWER, SUBSTR, LENGTH, ROUND, NVL, TO_CHAR, SYSDATE. Multi-row (aggregate): SUM, AVG, COUNT, MIN, MAX - always paired with GROUP BY when mixed with columns.

**On the board:** Two columns on the board, one listing per-row functions and one listing aggregates.

[Watch →](https://www.youtube.com/watch?v=-uVzU8dX_-M)

### Lec 124 · Character functions in SQL with execution

UPPER, LOWER, INITCAP, SUBSTR, LENGTH, INSTR, LPAD, RPAD, TRIM and REPLACE, demonstrated live in Oracle and nested inside each other. Case: UPPER, LOWER, INITCAP. Manipulation: SUBSTR(s,pos,len), LENGTH, INSTR, LPAD/RPAD, TRIM/LTRIM/RTRIM, REPLACE, CONCAT/||.

**On the board:** Function calls written with their outputs beside them in a results block.

[Watch →](https://www.youtube.com/watch?v=NgTITZuT77Q)

### Lec 125 · View in database and types of views

A view is a stored query shown as a virtual table with no data of its own. It gives security and simplicity; views with joins or aggregates are read-only. Simple views on one table are updatable; views with joins, aggregates, GROUP BY, DISTINCT or UNION are read-only.

**On the board:** Base table drawn with the view above it as a filtered window.

[Watch →](https://www.youtube.com/watch?v=QngqhdLd1SE)

### Lec 135 · Simple vs complex vs materialized views

Simple views use one table and are often updatable. Complex views use joins or aggregates and are read-only. Materialized views store the result and must be refreshed. Simple view: one base table, no aggregates - usually updatable. Complex view: joins, aggregates, GROUP BY, subqueries - read-only. Materialized view: the result is physically stored and refreshed (ON COMMIT / ON DEMAND), trading storage and staleness for speed.

**On the board:** Three views drawn over the same base table, with stored-result shown only for the materialized one.

[Watch →](https://www.youtube.com/watch?v=XI1rk1Uaf7U)

### Lec 136 · Procedures in PL-SQL: local vs stored procedure

A procedure is a named PL/SQL block with IN, OUT and IN OUT parameters. A local procedure lives inside a block; a stored procedure persists in the schema. CREATE OR REPLACE PROCEDURE p (x IN NUMBER) IS ... BEGIN ... END; called with EXEC p(5) or from another block. Stored in the database, compiled once, reusable. Difference from a function: a function must RETURN a value, a procedure need not.

**On the board:** Procedure header and body written with the parameter modes labelled.

[Watch →](https://www.youtube.com/watch?v=v-XBdh7Xupc)

### Lec 137 · How to fetch data from a database using procedures

Single row data comes back through SELECT INTO, which raises NO_DATA_FOUND or TOO_MANY_ROWS. Many rows need an explicit cursor. A procedure that runs a SELECT needs an INTO target or a cursor.

**On the board:** Procedure body with the SELECT INTO target and the exception handlers marked.

[Watch →](https://www.youtube.com/watch?v=ba0gZ2RYLfs)

### Lec 138 · What is Cursor in PL-SQL with example

A cursor points at a result set. Explicit cursors use OPEN, FETCH, EXIT WHEN percent NOTFOUND and CLOSE, with the FOUND, ROWCOUNT and ISOPEN attributes. Implicit cursor: created by Oracle for every DML statement (SQL%ROWCOUNT, SQL%FOUND).

**On the board:** Cursor lifecycle drawn as four steps with the attributes listed beside them.

[Watch →](https://www.youtube.com/watch?v=2ege5FiH6Go)

### Lec 139 · %TYPE and %ROWTYPE in PL-SQL

Percent TYPE copies a column's data type; percent ROWTYPE copies a whole row's structure. Both follow schema changes automatically. var table.col%TYPE copies a column's data type; rec table%ROWTYPE copies an entire row's structure. Both bind the PL/SQL variable to the table definition, so a column type change needs no code edit.

**On the board:** Table column and variable declared together with an arrow showing the type copied.

[Watch →](https://www.youtube.com/watch?v=Et7qpdC7Iag)

### Lec 140 · Data cleaning using SQL functions

TRIM for stray spaces, UPPER and LOWER for case, REPLACE and REGEXP_REPLACE for bad characters, NVL for NULLs, and DISTINCT plus ROWID to remove duplicates. Practical cleaning toolkit: TRIM/LTRIM/RTRIM for stray spaces, UPPER/LOWER/INITCAP for case consistency, REPLACE and REGEXP_REPLACE for bad characters, NVL/COALESCE for NULLs, TO_DATE/TO_CHAR for date formats, and DISTINCT/ROWID tricks to find and remove duplicates before loading.

**On the board:** Dirty rows on one side cleaned into tidy rows on the other.

[Watch →](https://www.youtube.com/watch?v=JAkLCSGMRgE)

## Transactions

### Lec 87 · Introduction to Transaction Concurrency

A transaction is a logical unit of work. Concurrency means interleaving transactions so throughput rises while correctness is preserved. A transaction moves through states: active, partially committed, committed, failed, aborted, terminated.

**On the board:** Two transactions interleaved on a timeline with their operations listed.

[Watch →](https://www.youtube.com/watch?v=t5hsV9lC1rU)

### Lec 88 · ACID Properties of a Transaction

Atomicity (all or nothing), Consistency (constraints preserved), Isolation (no interference) and Durability (committed data survives failure). Each property has a component responsible: atomicity/durability by recovery, consistency by constraints, isolation by concurrency control.

**On the board:** Four properties written with the component responsible for each beside it.

[Watch →](https://www.youtube.com/watch?v=-GS0OxFJsYQ)

### Lec 89 · Transaction States

Active, partially committed, committed, failed and aborted, with terminated at the end. The recovery manager moves a transaction between them: commit makes changes permanent, abort rolls them back.

**On the board:** State diagram with one-way arrows from active through commit or abort.

[Watch →](https://www.youtube.com/watch?v=ObwYFVLB_VI)

### Lec 90 · Schedule: serial versus parallel

A schedule is the order of operations of several transactions. Serial means one after another; parallel/interleaved means operations mix. The DBMS interleaves to improve throughput while keeping the result equivalent to some serial order.

**On the board:** Two schedules drawn, one strictly serial and one interleaved, over the same transactions.

[Watch →](https://www.youtube.com/watch?v=1cbmhsSJRWc)

### Lec 91 · All concurrency problems

Dirty read, lost update, unrepeatable read, phantom read and incorrect summary, each caused by an uncontrolled interleaving. Each has a standard fix via isolation levels.

**On the board:** Each problem drawn as a small two-transaction timeline with the bad value circled.

[Watch →](https://www.youtube.com/watch?v=oP8yLMjmszE)

### Lec 92 · Write-Read conflict or dirty read problem

A transaction reads data written by another transaction that has not committed. If that transaction aborts, the read value never existed. Fix: read only committed values.

**On the board:** Timeline with the uncommitted write and the read shown, then a rollback arrow.

[Watch →](https://www.youtube.com/watch?v=r_oI0jLqlVY)

### Lec 93 · Read-Write conflict or unrepeatable read problem

The same row is read twice with different values because another transaction updated it in between. Read-write conflict. Fix: lock the row for the whole transaction.

**On the board:** Timeline with two reads of the same row and an update between them circled.

[Watch →](https://www.youtube.com/watch?v=vwIeKYGXmjI)

### Lec 94 · Irrecoverable versus recoverable schedules

A schedule is recoverable when every transaction reads only from committed transactions, so a commit order always exists that loses nothing. If a transaction reads uncommitted data and the writer aborts, the reader must abort too.

**On the board:** Commit points marked on a timeline, with the bad ordering crossed out.

[Watch →](https://www.youtube.com/watch?v=g2gZKA8E1yA)

### Lec 95 · Cascading versus cascadeless schedule

Cascadeless means a transaction reads only committed values, so aborting one cannot force others to abort. Every cascadeless schedule is recoverable. Cascading rollback is the chain of aborts triggered by one abort.

**On the board:** Timeline where one abort triggers two more aborts in the cascading case.

[Watch →](https://www.youtube.com/watch?v=Fxt1pk5LEBU)

### Lec 96 · Introduction to Serializability

A schedule is serializable if it is equivalent to some serial schedule. Conflict serializability and view serializability are the two tests. Conflict serializability is checked with a precedence graph.

**On the board:** Interleaved schedule beside the serial schedule it is equivalent to.

[Watch →](https://www.youtube.com/watch?v=s8QlJoL1G6w)

### Lec 97 · Conflict Equivalent Schedules

Two schedules are conflict equivalent when they involve the same operations and every pair of conflicting operations keeps its order. Conflicting pairs are read-write, write-read, write-write on the same data item by different transactions.

**On the board:** Two schedules with the conflicting pairs numbered in the same order.

[Watch →](https://www.youtube.com/watch?v=ckqDozxECp0)

### Lec 98 · Conflict Serializability and the Precedence Graph

Draw a node per transaction and an edge Ti -> Tj for each conflicting pair in that order. An acyclic graph means conflict serializable, and a topological order gives the serial order.

**On the board:** Precedence graph drawn with three nodes and a cycle highlighted in the second example.

[Watch →](https://www.youtube.com/watch?v=zv0ba0Iok1Y)

### Lec 99 · Introduction to View Serializability

View equivalent means same initial reads, same read-from relationships and same final writes. Every conflict serializable schedule is view serializable, not the reverse. View serializability is more permissive but harder to test.

**On the board:** Two schedules compared point by point for the three view conditions.

[Watch →](https://www.youtube.com/watch?v=8LKM_RWeroM)

### Lec 100 · Shared and Exclusive Locking Protocol (part 1)

Shared locks allow concurrent reads, exclusive locks allow writes. The compatibility matrix decides whether a request is granted or waits: S compatible with S, X compatible with nothing.

**On the board:** Compatibility matrix with grant and wait cells marked.

[Watch →](https://www.youtube.com/watch?v=94C0V7f2zm4)

### Lec 101 · Drawbacks in Shared and Exclusive Locking (part 2)

Without rules about when locks are released, locking alone does not guarantee serializability, and it can also cause deadlock and starvation. Two-phase locking fixes the serializability problem.

**On the board:** Schedule with premature unlock producing a non-serializable result.

[Watch →](https://www.youtube.com/watch?v=UsqtDD1VriY)

### Lec 102 · Two Phase Locking (2PL) Protocol

A growing phase acquires locks and a shrinking phase releases them, with no acquisition after the first release. This guarantees conflict serializability. The point of first release is the lock point.

**On the board:** Lock count graph rising then falling with the lock point marked.

[Watch →](https://www.youtube.com/watch?v=1pUaEDNLWi4)

### Lec 103 · Drawbacks in 2 Phase Locking

2PL can still deadlock, can cascade rollbacks and can starve a transaction. It guarantees serializability, not freedom from these problems. Strict/rigorous variants avoid cascading rollbacks.

**On the board:** Two transactions waiting on each other drawn as a cycle.

[Watch →](https://www.youtube.com/watch?v=pZExswIjVsk)

### Lec 104 · Strict 2PL, Rigorous 2PL and Conservative 2PL

Strict 2PL holds exclusive locks until commit, rigorous 2PL holds all locks until commit, conservative 2PL acquires everything before starting and is deadlock free.

**On the board:** Three lock timelines compared above one another.

[Watch →](https://www.youtube.com/watch?v=z8Yqn91akV8)

### Lec 105 · Basic Timestamp Ordering Protocol

Each transaction gets a timestamp. Out-of-order conflicting read or write operations cause the younger transaction to abort and restart. Read timestamp and write timestamp are stored per data item.

**On the board:** Read and write timestamps written on each data item with the rule beside them.

[Watch →](https://www.youtube.com/watch?v=27NtGV1vNoY)

### Lec 106 · Question on Timestamp Ordering Protocol

Worked numerical question: apply the read and write timestamp rules operation by operation and mark which transactions abort. Thomas's write rule is the variant that skips obsolete writes.

**On the board:** Operation sequence written vertically with timestamps updated beside each step.

[Watch →](https://www.youtube.com/watch?v=h60vaqrXHO8)

## Indexing and B-Trees

### Lec 107 · Why Indexing is used

An index is a small auxiliary file that maps search keys to block addresses, so fewer disk blocks are read. Indexing trades write cost and space for read speed. Cost is counted in block accesses.

**On the board:** Table blocks drawn with a small index file pointing into them.

[Watch →](https://www.youtube.com/watch?v=E--yzX05_k8)

### Lec 108 · Numerical example on I/O cost in indexing (part 1)

Cost is counted in block accesses: binary search over blocks, plus index blocks, plus one more access to fetch the record. Compare sequential scan cost with indexed access cost.

**On the board:** Formula written with the substitution of block size, record size and number of records below it.

[Watch →](https://www.youtube.com/watch?v=P24LAhp-ap8)

### Lec 109 · Numerical example on I/O cost in indexing (part 2)

Second cost example with a multilevel index, where each level reduces the number of blocks searched until the top fits in one block.

**On the board:** Levels drawn as a pyramid with block counts written beside each level.

[Watch →](https://www.youtube.com/watch?v=s_S_MpLoDEM)

### Lec 110 · Types of Indexes

Primary, clustered, secondary, multilevel, B-tree and hash indexes, classified by whether the search key is the ordering field and whether the index is dense or sparse. Dense = one entry per record; sparse = one entry per block.

**On the board:** Classification table with dense and sparse written as the two extremes.

[Watch →](https://www.youtube.com/watch?v=vjrHiaIfOl8)

### Lec 111 · Primary Index with example

Built on the ordering key field of a file. It is sparse, with one entry per data block pointing at its first record. The data file must be sorted on the key.

**On the board:** Sorted data blocks with a sparse index entry for the anchor record of each block.

[Watch →](https://www.youtube.com/watch?v=4E-MGnjMhRw)

### Lec 112 · Clustered Index in database with example

Built on a non-key ordering field: many records share a value, so the index has one entry per distinct value pointing at the first block of that group. Data file sorted on that field.

**On the board:** Data sorted by a repeating column with one index entry per distinct value.

[Watch →](https://www.youtube.com/watch?v=UpJ9ICmzaAM)

### Lec 113 · Secondary Index with example, multilevel indexing

Built on a non-ordering field, so it must be dense, with one entry per record. Because it is large, a multilevel index is built on top of it.

**On the board:** Dense index drawn with a second level above it pointing into the first.

[Watch →](https://www.youtube.com/watch?v=Ua08uVgsk4k)

### Lec 114 · Introduction to B-Tree and its structure

A balanced multi-level search tree where every node holds keys and data pointers, and all leaves are at the same level. Each node has at most p children and p-1 keys, at least ceil(p/2) children.

**On the board:** B-tree node drawn with block pointer, record pointer and key fields labelled.

[Watch →](https://www.youtube.com/watch?v=KcApkM5WYGw)

### Lec 115 · Insertion in B-Tree with example

Insert into the correct leaf, and when it overflows split it and push the middle key up, possibly cascading to the root. The tree stays balanced after every insertion.

**On the board:** Sequence of trees drawn step by step through one split.

[Watch →](https://www.youtube.com/watch?v=YUtUNlLNB5c)

### Lec 116 · How to find the Order of a B-Tree

Order p gives at most p children and p-1 keys, and at least ceil(p/2) children. Compute it from block size and pointer and key sizes: (p-1)*key + p*ptr <= block size.

**On the board:** Formula written with the block-size substitution worked out underneath.

[Watch →](https://www.youtube.com/watch?v=yGSHbjA4w0o)

### Lec 117 · Difference between B-Tree and B+ Tree

In a B-tree data pointers sit in every node; in a B+ tree data appears only in the leaves, which are linked, giving greater fanout and sequential access. B+ tree is preferred for databases.

**On the board:** The two trees drawn side by side with the leaf link highlighted.

[Watch →](https://www.youtube.com/watch?v=BwUvgG29fPc)

### Lec 118 · Order of B+ Tree: leaf and non-leaf nodes

Non-leaf order p gives at most p children and p-1 keys; leaf order gives at most that many key-value pairs. Both are computed from the block size, with leaves holding an extra pointer to the next leaf.

**On the board:** Two formulas written, one for the internal node and one for the leaf node.

[Watch →](https://www.youtube.com/watch?v=V-ayKf1CWQE)

## Recovery and Advanced

### Lec 119 · Immediate Database Modification and log-based recovery

Write the log record before the data block reaches disk, so undo is possible after a crash. Recovery uses both undo and redo. Immediate modification writes data to disk as soon as possible.

**On the board:** Log entries written above the database blocks in the order they are flushed.

[Watch →](https://www.youtube.com/watch?v=47LvbDGD4cc)

### Lec 120 · Deferred Database Modification

Database writes are postponed until commit, so recovery needs only redo and never undo. The trade-off is that updates are held in memory longer, and a crash before commit loses nothing on disk.

**On the board:** Log with commit point marked, then the deferred writes applied after it.

[Watch →](https://www.youtube.com/watch?v=0YhOYqPeq0g)

### Lec 126 · What is RAID: RAID 0, 1, 4, 5, 6 and 10

RAID combines disks for performance or reliability: striping for speed, mirroring for safety, and parity for recovery. RAID 10 mirrors stripes. Levels: RAID 0 striping, RAID 1 mirroring, RAID 4/5/6 parity, RAID 10 striped mirrors.

**On the board:** Disk layouts drawn for each level, with the parity disk shaded.

[Watch →](https://www.youtube.com/watch?v=-6sA9nHlZDc)

### Lec 127 · Various objects in a database

Tables, views, sequences, indexes, synonyms and procedures are separate schema objects, each with its own DDL and privileges. Each has its own CREATE statement and grantable privileges.

**On the board:** Object list on the board with a one-line purpose beside each.

[Watch →](https://www.youtube.com/watch?v=dCRMG-qDaHM)

### Lec 128 · Very important questions on DBMS basics and data modelling

Mixed objective questions on keys, ER modelling and constraints. Read the wording carefully: minimal is the word that separates super key from candidate key.

**On the board:** Question set with the chosen answer ticked and the reason noted.

[Watch →](https://www.youtube.com/watch?v=PJK3OWg5Ji0)

### Lec 129 · 4 important questions on advanced DBMS, big data and data warehouse

Questions on data warehouse concepts, OLTP versus OLAP, and big data characteristics. Warehouse stores subject-oriented historical data for analysis. OLTP = many short transactions; OLAP = analytical queries over historical data.

**On the board:** Comparison table of OLTP and OLAP written across the board.

[Watch →](https://www.youtube.com/watch?v=skplnGHCbqY)

### Lec 130 · Important question on Relational Algebra

Write a relational algebra expression for a natural-language query, usually combining selection, projection and division for for-all conditions.

**On the board:** Query written in English, then the algebra expression built step by step below it.

[Watch →](https://www.youtube.com/watch?v=AIaGnc2E5xc)

### Lec 131 · Codd's 12 Rules of RDBMS with examples

Codd's rules define what makes a system truly relational: information rule, guaranteed access, NULL treatment, dynamic catalogue and physical independence among them. A system satisfying all is a fully relational DBMS.

**On the board:** All twelve rules numbered on the board with a short note against each.

[Watch →](https://www.youtube.com/watch?v=CNdKfDDwqQI)

### Lec 132 · Top 15 SQL interview questions and answers

Interview set covering joins, WHERE versus HAVING, DELETE versus TRUNCATE, primary versus unique key and the Nth highest salary query.

**On the board:** Questions numbered down the board with short answers beside them.

[Watch →](https://www.youtube.com/watch?v=0xg4X79yHW4)

### Lec 133 · Introduction to Hadoop

Hadoop stores and processes huge data across machines: HDFS for storage, MapReduce for processing and YARN for resource management. Designed for commodity hardware clusters.

**On the board:** Hadoop ecosystem drawn with HDFS, MapReduce and YARN as three blocks.

[Watch →](https://www.youtube.com/watch?v=g_x4D2V1MP4)

### Lec 134 · Introduction to Big Data: small data vs big data

Big data is described by volume, velocity, variety, veracity and value. Small data fits on one machine; big data does not. The five Vs are the standard characterisation.

**On the board:** The five Vs written around a central big-data block.

[Watch →](https://www.youtube.com/watch?v=LOuAOZWJ9RA)
