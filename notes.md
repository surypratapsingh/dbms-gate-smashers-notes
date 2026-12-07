# DBMS Complete Notes — Gate Smashers (140 lectures)

All 140 lectures of the [DBMS Complete Playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y), in course order, with the board diagram described for each.

Each entry gives what the lecture teaches, what the teacher draws on the board, and a direct link to the video.

## Foundations

### Lec 1 · DBMS Syllabus for GATE, UGC-NET, NIELIT, DSSSB

Roadmap lecture: the whole course is data modelling, relational model, SQL, normalization, transactions and indexing. Use it as a checklist for revision.

**On the board:** The teacher writes the full syllabus breakdown on the board and ticks each unit he will cover.

[Watch →](https://www.youtube.com/watch?v=kBdlM6hNDAE)

### Lec 2 · Introduction to DBMS with real-life examples

DBMS is the software layer between user and stored data that stores, retrieves and manages data. Real-life examples: banking, railway reservation, library records.

**On the board:** Board lists what a DBMS does: controlled redundancy, concurrency, security, backup and recovery.

[Watch →](https://www.youtube.com/watch?v=3EJlovevfcA)

### Lec 3 · File System vs DBMS

File system problems: redundancy, inconsistency, difficult access, data isolation, integrity, atomicity, concurrent access and security. DBMS fixes each one.

**On the board:** Two-column board: file system drawbacks on one side, DBMS advantages opposite them.

[Watch →](https://www.youtube.com/watch?v=ZtVw2iuFI2w)

### Lec 4 · 2-tier and 3-tier architecture

Two tier: client talks to the database server directly. Three tier: client to application server to database server, so business logic sits in the middle layer.

**On the board:** Architecture diagram with client, application server and database server boxes joined by arrows.

[Watch →](https://www.youtube.com/watch?v=VyvTabQHevw)

### Lec 5 · What is Schema and how to define it

Schema is the logical design of the database; instance is the data inside it at one moment. Schema changes rarely, instance changes constantly.

**On the board:** Schema diagram with table names and attributes drawn, no rows of data shown.

[Watch →](https://www.youtube.com/watch?v=pDX4NR4eY3A)

### Lec 6 · Three Schema Architecture

Three levels: internal (physical storage), conceptual (logical design) and external (views). Mappings connect them, and data independence follows from the separation.

**On the board:** Three stacked levels drawn on the board with mapping arrows between internal, conceptual and external.

[Watch →](https://www.youtube.com/watch?v=5fs1ldO6B5c)

### Lec 7 · Data Independence

Logical independence: change the conceptual schema without touching external views. Physical independence: change storage or indexes without touching the conceptual schema.

**On the board:** Board shows two arrows - one from external to conceptual, one from conceptual to internal.

[Watch →](https://www.youtube.com/watch?v=upUSGUSK5k0)

### Lec 8 · Integrity Constraints with Examples

Domain, key, entity integrity (primary key cannot be NULL) and referential integrity (foreign key must match a parent key or be NULL), plus NOT NULL, UNIQUE and CHECK.

**On the board:** Constraint names written on the left, the rule each enforces written beside them.

[Watch →](https://www.youtube.com/watch?v=YTJdBA9wZro)

## Keys and Constraints

### Lec 9 · Candidate Key and Primary Key

Super key is any set that uniquely identifies a tuple. Candidate key is a minimal super key. Primary key is the one candidate key the designer picks.

**On the board:** Board compares super key, candidate key and primary key with the same example table.

[Watch →](https://www.youtube.com/watch?v=mMxjKFiIKxs)

### Lec 10 · Primary Key in DBMS

Unique and NOT NULL, only one primary key per table, and it can be composite. Choosing it well keeps the table stable.

**On the board:** Example table with the primary key column underlined.

[Watch →](https://www.youtube.com/watch?v=Tp37HXfekNo)

### Lec 11 · Foreign Key in DBMS

A column in the child table that refers to the primary key of the parent. It can repeat and it can be NULL unless separately constrained.

**On the board:** Two tables drawn, parent key underlined, arrow from child column to parent key.

[Watch →](https://www.youtube.com/watch?v=UyqpQ3D2yCw)

### Lec 12 · Insert, Update and Delete with Foreign Key

Insert parent first, delete child first. An insert with a missing parent value fails; deleting a referenced parent row is blocked.

**On the board:** Before/after table states showing which operations are accepted and which are rejected.

[Watch →](https://www.youtube.com/watch?v=DM2lAomoDrg)

### Lec 13 · Question on Foreign Key

Exam pattern: given two tables, decide which inserts and deletes are legal. Apply the rule that every foreign key value must exist in the parent.

**On the board:** Question written on the board with the candidate options listed underneath.

[Watch →](https://www.youtube.com/watch?v=KknAgz0xGSU)

### Lec 14 · Foreign Key with ON DELETE CASCADE

Deleting a parent row automatically deletes matching child rows. Variants are SET NULL, ON UPDATE CASCADE and RESTRICT.

**On the board:** Parent and child rows drawn, then crossed out together after the cascade delete.

[Watch →](https://www.youtube.com/watch?v=Br2FInlVKcs)

### Lec 15 · Super Key in DBMS

Counting rule: with n attributes and one candidate key of size k there are 2^(n-k) super keys. With several candidate keys, add and subtract the overlaps.

**On the board:** Formula written large with a worked substitution underneath.

[Watch →](https://www.youtube.com/watch?v=QQqGfScdlzA)

## ER Model

### Lec 16 · Introduction to ER Model

Entities are rectangles, attributes ellipses, relationships diamonds. ER is the conceptual design that gets converted into tables later.

**On the board:** Basic ER diagram: one entity, its attributes around it, a relationship diamond.

[Watch →](https://www.youtube.com/watch?v=gbVev8RuZLg)

### Lec 17 · Types of Attributes in ER Model

Simple vs composite, single-valued vs multivalued (double ellipse), derived (dashed ellipse) and key attribute (underlined).

**On the board:** One entity with all attribute symbols drawn using the correct shape for each type.

[Watch →](https://www.youtube.com/watch?v=WEo3g6Ir-vA)

### Lec 18 · One to One Relationship

One entity of A relates to at most one of B. Converted with two tables, or often merged into one.

**On the board:** Two entities joined by a 1:1 line with the constraint written above the diamond.

[Watch →](https://www.youtube.com/watch?v=s6MH7f3SnsY)

### Lec 19 · One to Many Relationship

One A relates to many B, each B to one A. Two tables, with the foreign key on the many side.

**On the board:** Department to employee diagram with 1 and M marked at the two ends.

[Watch →](https://www.youtube.com/watch?v=rZxETdO_KUQ)

### Lec 20 · Many to Many Relationship

Many A to many B needs three tables: a junction table holding both primary keys as a composite key.

**On the board:** Student and course entities with M:N marked and the junction table drawn below.

[Watch →](https://www.youtube.com/watch?v=onR_sLhbZ4w)

### Lec 21 · Weak Entity Set with Example

A weak entity has no key of its own. It uses a partial key (dashed underline), a double diamond identifying relationship and total participation.

**On the board:** Weak entity in double rectangle with the owner entity, partial key and double diamond drawn.

[Watch →](https://www.youtube.com/watch?v=QP1w30bgcH0)

### Lec 22 · Minimize Tables in ER Model

M:N gives three tables, 1:M gives two with the foreign key on the many side, 1:1 gives two or one, multivalued attribute needs its own table.

**On the board:** Rules listed as a table with one example diagram beside each rule.

[Watch →](https://www.youtube.com/watch?v=Nxdq8RZ7Ayg)

### Lec 23 · Important Question on ER Model

Mixed question on cardinality, participation and converting the diagram into relations. Check every relationship becomes exactly one table or foreign key.

**On the board:** Full ER diagram with cardinalities labelled and the relation list written beside it.

[Watch →](https://www.youtube.com/watch?v=ibRwG8Pm-vI)

## Normalization

### Lec 24 · Introduction to Normalization: insertion, deletion and updation anomaly

Normalization removes redundancy so the three anomalies disappear: insertion, deletion and updation anomaly.

**On the board:** One big unnormalized table on the board, then the same data split into smaller tables.

[Watch →](https://www.youtube.com/watch?v=5GDTIUVlHB8)

### Lec 25 · First Normal Form (1NF)

Every attribute must hold a single atomic value: no multivalued attribute, no repeating group, no nested table.

**On the board:** A table with a multivalued cell rewritten into separate rows to satisfy 1NF.

[Watch →](https://www.youtube.com/watch?v=NlgZy30Dv9A)

### Lec 26 · Finding Closure of Functional Dependency

Start with X+, then keep adding right-hand sides whenever the left side is already inside. X is a candidate key when X+ is all attributes and no proper subset works.

**On the board:** Closure computed step by step with arrows showing each attribute added.

[Watch →](https://www.youtube.com/watch?v=bSdvM_0hzgc)

### Lec 27 · Functional Dependency and its properties

X to Y means each X value determines one Y value. Armstrong's axioms are reflexivity, augmentation and transitivity, and they are sound and complete.

**On the board:** The three axioms written with a small example table for each.

[Watch →](https://www.youtube.com/watch?v=qn5neFBpU40)

### Lec 28 · Second Normal Form (2NF)

No partial dependency: every non-prime attribute must depend on the whole candidate key, not part of it. Only composite keys can violate 2NF.

**On the board:** Table with a composite key, and the part of the key the non-prime attribute depends on circled.

[Watch →](https://www.youtube.com/watch?v=tkbAA--wKOc)

### Lec 29 · Third Normal Form with examples

No transitive dependency. For every non-trivial X to A, either X is a super key or A is a prime attribute.

**On the board:** Chain A to B to C drawn to show the transitive dependency being removed.

[Watch →](https://www.youtube.com/watch?v=IeSai2JVm78)

### Lec 30 · Boyce Codd Normal Form (BCNF)

For every non-trivial X to A, X must be a super key. BCNF is stricter than 3NF and every BCNF relation is in 3NF.

**On the board:** Side-by-side table comparing a 3NF relation that fails BCNF with its BCNF fix.

[Watch →](https://www.youtube.com/watch?v=mf_PbWPo7VM)

### Lec 31 · Does BCNF always ensure dependency preserving decomposition?

No. A BCNF decomposition can be lossless but lose functional dependencies. 3NF guarantees both losslessness and dependency preservation.

**On the board:** Decomposition drawn, with a striking-out of the dependency that is no longer enforceable.

[Watch →](https://www.youtube.com/watch?v=qwI0oe3-g9g)

### Lec 32 · Lossless and lossy decomposition, Fifth Normal Form

Lossless iff the common attributes form a super key of one fragment: (R1 intersection R2) determines R1 or R2. Otherwise joining creates spurious tuples.

**On the board:** Two fragments with their common attribute highlighted, then the join result shown.

[Watch →](https://www.youtube.com/watch?v=Sabwow_e2-M)

### Lec 33 · All Normal Forms with real-life examples (1NF to 5NF)

1NF atomic, 2NF no partial, 3NF no transitive, BCNF every determinant a super key, 4NF no multivalued dependency, 5NF no join dependency.

**On the board:** Ladder diagram of all six normal forms with the condition for each written beside it.

[Watch →](https://www.youtube.com/watch?v=EGEwkad_llA)

### Lec 34 · Minimal Cover (Canonical Cover)

Make every right-hand side single, remove extraneous left-hand attributes, then remove redundant dependencies. What remains has no redundancy.

**On the board:** FD list being reduced line by line, with removed parts struck through.

[Watch →](https://www.youtube.com/watch?v=sS-LJMTVVj8)

### Lec 35 · Practice Question on Normalization

Worked decomposition: find candidate keys from closures first, then test each dependency and decompose step by step.

**On the board:** Question written on the board with the solution built underneath in stages.

[Watch →](https://www.youtube.com/watch?v=4h8VoRnRvnE)

### Lec 36 · How to find out the Normal Form of a Relation

Find all candidate keys, mark prime attributes, then test 2NF, 3NF and BCNF in order. Stop at the first form that fails.

**On the board:** Flowchart on the board from candidate keys down to the normal form answer.

[Watch →](https://www.youtube.com/watch?v=wTJjpH2RUcQ)

### Lec 37 · How to solve Normalization questions

Longer examples combining closure, key finding and decomposition. Most marks are lost by mislabelling prime attributes.

**On the board:** Multi-part question with the FD set written above the relation.

[Watch →](https://www.youtube.com/watch?v=1yUkun2r0N4)

### Lec 38 · Important Question on Normalization

Larger attribute set with several candidate keys. The method stays the same: closures for keys, then normal-form tests for every dependency.

**On the board:** Relation with candidate keys listed and each FD ticked or crossed.

[Watch →](https://www.youtube.com/watch?v=EFdvRm5nse0)

### Lec 39 · Important Question on Normalization (Schemas)

Given decomposed schemas and an FD set, decide which schema violates which normal form, and whether the decomposition is lossless.

**On the board:** Several schemas drawn side by side with the projected dependencies under each.

[Watch →](https://www.youtube.com/watch?v=vYsVVM4TOLk)

### Lec 40 · Cover and Equivalence of Functional Dependencies

F covers G when every dependency of G is implied by F. They are equivalent when each covers the other, that is F+ equals G+.

**On the board:** Two different-looking FD sets on the board, then both closures computed to show equality.

[Watch →](https://www.youtube.com/watch?v=eIXC6NfKno4)

### Lec 41 · Dependency Preserving Decomposition

The union of the projected dependencies must imply all original ones. Check with closure: for each X to A, is A in X+ under the projected set?

**On the board:** Decomposition with projected FD lists under each fragment and a tick at the end.

[Watch →](https://www.youtube.com/watch?v=0oeap0QDslY)

### Lec 42 · Dependency Preserving Decomposition, Example 2

Worked case that is lossless but not dependency preserving. Losslessness and dependency preservation are independent properties.

**On the board:** Two examples side by side, one ticked and one crossed for dependency preservation.

[Watch →](https://www.youtube.com/watch?v=jxENwUU9j7w)

## Joins

### Lec 43 · Introduction to Joins and its types

A join combines rows of two relations on a condition. Types: inner (theta, equi, natural) and outer (left, right, full).

**On the board:** Classification tree of join types drawn on the board.

[Watch →](https://www.youtube.com/watch?v=zYH-e6tUYbw)

### Lec 44 · Natural Join operation

Joins on all commonly named attributes, keeps one copy of each common column. With no common attribute it becomes a Cartesian product.

**On the board:** Two tables with a shared attribute highlighted, then the joined result with one copy.

[Watch →](https://www.youtube.com/watch?v=jRxEjmjIIFs)

### Lec 45 · Self Join operation

A table joined with itself using two aliases, typically employee and manager from the same table.

**On the board:** One table drawn twice with aliases and arrows showing which row maps to which.

[Watch →](https://www.youtube.com/watch?v=6DQpvfdj6EE)

### Lec 46 · Equi Join operation

A theta join with only equality in the condition, but both copies of the joining column are kept. Natural join drops the duplicate.

**On the board:** Equi join result on the board with the duplicated column shown beside the natural join output.

[Watch →](https://www.youtube.com/watch?v=lUiPjkOQG9w)

### Lec 47 · Left Outer Join operation

All left rows are kept and unmatched right columns are filled with NULL. Useful for finding rows with no match.

**On the board:** Result table with NULL cells written in the unmatched rows.

[Watch →](https://www.youtube.com/watch?v=unxn0KnzBzk)

### Lec 48 · Right Outer Join operation

Mirror of the left outer join: all right rows are kept and unmatched left columns become NULL.

**On the board:** Result table with NULLs on the left side this time.

[Watch →](https://www.youtube.com/watch?v=t7J__TGqoQs)

### Lec 49 · Question on Inner, Left, Right and Full Outer Joins

Given two small tables, write the output of every join. Inner keeps matches only; outer joins add unmatched rows with NULLs.

**On the board:** Four result tables drawn, one under each join type.

[Watch →](https://www.youtube.com/watch?v=Cu9-mNbXkww)

## Relational Algebra

### Lec 50 · Introduction to Relational Algebra

Six basic operators: select, project, union, set difference, Cartesian product and rename. Join and intersection are derived.

**On the board:** The operator symbols written with a one-line meaning beside each.

[Watch →](https://www.youtube.com/watch?v=4YilEjkNPrQ)

### Lec 51 · Projection in Relational Algebra

Projection picks columns and removes duplicate tuples. Degree decreases and cardinality can decrease too.

**On the board:** Table before and after, with a duplicate row removed in the result.

[Watch →](https://www.youtube.com/watch?v=G9ixeTIyg8s)

### Lec 52 · Selection in Relational Algebra

Selection picks rows satisfying a predicate. Degree is unchanged and cardinality decreases. Selections commute.

**On the board:** Table with qualifying rows circled and the selection condition written above.

[Watch →](https://www.youtube.com/watch?v=2hUVf17DHVs)

### Lec 53 · Cross or Cartesian Product in Relational Algebra

Every tuple of R pairs with every tuple of S: cardinality is |R| times |S| and degree is the sum of degrees.

**On the board:** Two small tables and the full pairwise result written out.

[Watch →](https://www.youtube.com/watch?v=F6MBz_h3Uj8)

### Lec 54 · Set Difference in Relational Algebra

R minus S gives tuples in R not in S. Both operands must be union compatible, and the operator is not commutative.

**On the board:** Two tables with the surviving rows circled in the result.

[Watch →](https://www.youtube.com/watch?v=evDqDiJpw5k)

### Lec 55 · Union Operation in Relational Algebra

All tuples of either relation with duplicates removed; union-compatible operands are required.

**On the board:** Two tables merged with the duplicate tuple crossed out once.

[Watch →](https://www.youtube.com/watch?v=b0zitqncxP8)

### Lec 56 · Division Operation in Relational Algebra

Division answers for-all queries: values paired with every tuple of the divisor, for example students who took all courses.

**On the board:** Dividend table with the divisor table under it and the answer column circled.

[Watch →](https://www.youtube.com/watch?v=lbvCaETL2FI)

### Lec 57 · Rename Operator in Relational Algebra

Rename gives a relation or its attributes new names, needed to name intermediate results and to join a relation with itself.

**On the board:** Expression with the rename symbol applied and the resulting schema written beside it.

[Watch →](https://www.youtube.com/watch?v=2Q3B2mrrpAw)

### Lec 58 · Tuple Calculus in DBMS

A declarative language: the set of tuples t satisfying a predicate, using membership, comparisons, and the quantifiers exists and for-all.

**On the board:** Set-builder expression written with the quantifier and predicate parts labelled.

[Watch →](https://www.youtube.com/watch?v=SnsrohgiPo0)

## SQL Basics

### Lec 59 · Introduction to Structured Query Language

SQL is non-procedural: you state what you want and the optimiser decides how. It is standardised, works on sets of rows and embeds in host languages.

**On the board:** Feature list on the board, with the SQL command groups named underneath.

[Watch →](https://www.youtube.com/watch?v=323H_mOOWQ4)

### Lec 60 · All Types of SQL Commands: DDL, DML, DCL, TCL

DDL creates and alters structure, DML changes data, DCL grants permissions and TCL controls transactions. TRUNCATE is DDL, DELETE is DML.

**On the board:** Four columns, one per command type, with the commands listed under each.

[Watch →](https://www.youtube.com/watch?v=vUj-kUEC_oA)

### Lec 61 · Create table in SQL with execution

Create a table with column names, data types and constraints, then run it in Oracle and describe the structure.

**On the board:** The CREATE TABLE statement written on the board with each clause pointed at.

[Watch →](https://www.youtube.com/watch?v=R6Ps7aUNPE4)

### Lec 62 · CREATE Command (DDL) with implementation on Oracle

Live Oracle demo of CREATE, including inline and table-level constraints. DDL auto-commits and cannot be rolled back.

**On the board:** Statement on the board and the resulting empty table structure beside it.

[Watch →](https://www.youtube.com/watch?v=Nsv0MX3IDJE)

### Lec 63 · ALTER Command (DDL) with implementation

Add, modify or drop a column and add constraints. ALTER changes the structure of the table, not the rows.

**On the board:** Before and after table structures with the new column marked.

[Watch →](https://www.youtube.com/watch?v=NA3b8JRUmww)

### Lec 64 · Difference between ALTER and UPDATE

ALTER is DDL and changes the definition; UPDATE is DML and changes row values. ALTER commits implicitly, UPDATE needs COMMIT.

**On the board:** Two-column comparison table on the board.

[Watch →](https://www.youtube.com/watch?v=x56CHpL4GBE)

### Lec 65 · Difference between Delete, Drop and Truncate

DELETE removes rows and can be rolled back, TRUNCATE removes all rows and cannot, DROP removes the table itself with its structure.

**On the board:** Three outcomes drawn from the same table, one under each command.

[Watch →](https://www.youtube.com/watch?v=_m1aJdD-oD8)

### Lec 66 · Constraints in SQL

NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY with REFERENCES, CHECK and DEFAULT, written inline or as table constraints.

**On the board:** Each constraint written with the rule it enforces.

[Watch →](https://www.youtube.com/watch?v=PcMr6xoundk)

## SQL Queries

### Lec 67 · SQL Queries and Subqueries (part 1)

A subquery sits inside another query and runs first, feeding the outer query. Use it when the condition depends on an aggregate.

**On the board:** Outer query with the inner query boxed and an arrow showing the value passed out.

[Watch →](https://www.youtube.com/watch?v=_yog7h4BokQ)

### Lec 68 · SQL Queries and Subqueries (part 2): second highest salary

Second highest salary: maximum below the maximum, or ORDER BY with LIMIT and OFFSET, or a count of greater salaries.

**On the board:** Three solutions written side by side for comparison.

[Watch →](https://www.youtube.com/watch?v=9lLpe_detTY)

### Lec 69 · SQL Queries and Subqueries (part 3): GROUP BY

GROUP BY collapses rows with equal values into groups, and aggregates then compute per group. Every selected column must be grouped or aggregated.

**On the board:** Rows folded into groups with the aggregate computed per group.

[Watch →](https://www.youtube.com/watch?v=apNmMWgFFRg)

### Lec 70 · WITH clause and Common Table Expression

A CTE names a temporary result used by the main query. It improves readability over nesting and can be referenced more than once.

**On the board:** Nested query on one side and the same logic rewritten with WITH on the other.

[Watch →](https://www.youtube.com/watch?v=0vpzgsIS5Lg)

### Lec 71 · SQL Queries and Subqueries (part 4): HAVING clause

HAVING filters groups after aggregation while WHERE filters rows before it. WHERE cannot contain an aggregate, which is exactly why HAVING exists.

**On the board:** Query written twice, once wrong with WHERE and once correct with HAVING.

[Watch →](https://www.youtube.com/watch?v=iPEmGpI3OGU)

### Lec 72 · SQL Queries and Subqueries (part 5)

Practice combining join, GROUP BY and HAVING in one query. Build it in layers: join, then group, then filter groups.

**On the board:** Full query on the board with each clause numbered in execution order.

[Watch →](https://www.youtube.com/watch?v=4uOwq0ASCtc)

### Lec 73 · SQL Queries and Subqueries (part 6): IN and NOT IN

IN is shorthand for a chain of ORs. NOT IN returns rows matching nothing, and it breaks silently if the subquery returns NULL.

**On the board:** Two result sets compared, one with the NULL trap shown.

[Watch →](https://www.youtube.com/watch?v=jEqi2tpI4eE)

### Lec 74 · SQL Queries and Subqueries (part 7): IN and NOT IN in a subquery

When the subquery returns one column of many rows, IN handles it. Duplicates are ignored; NULLs in NOT IN are not.

**On the board:** Subquery result column written beside the outer query using IN.

[Watch →](https://www.youtube.com/watch?v=JNCHZlRqZUU)

### Lec 75 · EXISTS and NOT EXISTS subqueries (part 8)

EXISTS tests whether the subquery returns any row, stops at the first match, and is the safe way to write has-no-match queries.

**On the board:** Correlated EXISTS query with an arrow from outer row into the subquery.

[Watch →](https://www.youtube.com/watch?v=wA9GJZcB618)

### Lec 76 · LIKE command in SQL

Percent matches any sequence and underscore matches exactly one character. Escape a literal wildcard with ESCAPE.

**On the board:** Pattern table showing which strings match each LIKE pattern.

[Watch →](https://www.youtube.com/watch?v=iug2vvLQ9B8)

### Lec 77 · SEQUENCE in SQL with syntax and examples

A sequence is an independent object that generates numbers, used through NEXTVAL and CURRVAL. Gaps are normal because it never rolls back.

**On the board:** Sequence object drawn beside the table column that consumes it.

[Watch →](https://www.youtube.com/watch?v=EDZMYBNj7wM)

### Lec 78 · How an SQL query executes: order of execution

Logical order: FROM and JOIN, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT. SELECT runs after WHERE, so aliases cannot be used in WHERE.

**On the board:** The clauses stacked vertically in execution order with arrows down the list.

[Watch →](https://www.youtube.com/watch?v=wP2giPPgwqI)

### Lec 79 · SQL Aggregate Functions

SUM, AVG, COUNT, MIN and MAX take many rows and return one value. They ignore NULL except COUNT of star, which counts rows.

**On the board:** Each aggregate shown applied to the same example table.

[Watch →](https://www.youtube.com/watch?v=Yr4pHPZCshA)

### Lec 80 · How aggregate functions work on NULL values

NULL is unknown, not zero. AVG divides by the number of non-NULL rows, so use NVL before AVG when NULL means zero. COUNT of star counts all rows.

**On the board:** Table with NULL cells, and both COUNT variants computed underneath.

[Watch →](https://www.youtube.com/watch?v=pn9OI3sSKFE)

### Lec 81 · Correlated subquery in SQL

The inner query references the outer row, so it is evaluated once per outer row. Needed for per-group comparisons and Nth highest queries.

**On the board:** Outer row circled with an arrow into the inner query, repeated for the next row.

[Watch →](https://www.youtube.com/watch?v=0d419Vo2Po4)

### Lec 82 · Non-correlated subquery in SQL

Independent of the outer query: it runs once and produces a value or a set that the outer query consumes.

**On the board:** Inner query boxed separately with a single arrow pointing to the outer condition.

[Watch →](https://www.youtube.com/watch?v=kexRg0O2ir4)

### Lec 83 · Difference between joins, nested subquery and correlated subquery

Joins return columns from both tables and optimise well. Nested subqueries suit a single value. Correlated subqueries handle row-by-row comparison but cost more.

**On the board:** Three query forms side by side with their cost and output shape noted.

[Watch →](https://www.youtube.com/watch?v=bonJEipf3VU)

### Lec 84 · Find Nth highest salary in SQL

Count distinct salaries greater than the current one and require that count to equal N minus one. COUNT DISTINCT is what makes ties behave correctly.

**On the board:** Query written with N substituted by 2 and then by 3 to prove it generalises.

[Watch →](https://www.youtube.com/watch?v=fh4yBn0oTaM)

### Lec 85 · 3 important questions on SQL basic concepts

Rapid revision: order of execution, WHERE versus HAVING, and an aggregate NULL trap. These cover most objective SQL questions.

**On the board:** Three short questions with answers written beside them.

[Watch →](https://www.youtube.com/watch?v=BKQcn0sLZGM)

## PL/SQL and Views

### Lec 86 · Introduction to PL-SQL in DBMS

PL/SQL adds procedures, variables, loops and exceptions to SQL. A block is DECLARE, BEGIN, EXCEPTION, END, and one call can carry many statements.

**On the board:** Block structure written with each section labelled.

[Watch →](https://www.youtube.com/watch?v=iyJxCc9XRxU)

### Lec 121 · Basic PL-SQL programming with execution (part 1)

Declare variables, assign with the colon-equals operator, print with DBMS_OUTPUT, and handle errors in the exception section.

**On the board:** Program written on the board with the declare, begin and exception sections bracketed.

[Watch →](https://www.youtube.com/watch?v=2_1IgbDjqoQ)

### Lec 122 · PL-SQL programming with loops (part 2)

Basic loop with EXIT WHEN, WHILE loop that tests first, and FOR loop with a counter whose bounds are evaluated once.

**On the board:** Three loop skeletons written side by side with the iteration count beside each.

[Watch →](https://www.youtube.com/watch?v=yFA_ZzMynv0)

### Lec 123 · Single row and multi row functions in SQL

Single-row functions run once per row and return one result per row. Multi-row aggregate functions take many rows and return one value.

**On the board:** Two columns on the board, one listing per-row functions and one listing aggregates.

[Watch →](https://www.youtube.com/watch?v=-uVzU8dX_-M)

### Lec 124 · Character functions in SQL with execution

UPPER, LOWER, INITCAP, SUBSTR, LENGTH, INSTR, LPAD, RPAD, TRIM and REPLACE, demonstrated live in Oracle and nested inside each other.

**On the board:** Function calls written with their outputs beside them in a results block.

[Watch →](https://www.youtube.com/watch?v=NgTITZuT77Q)

### Lec 125 · View in database and types of views

A view is a stored query shown as a virtual table with no data of its own. It gives security and simplicity; views with joins or aggregates are read-only.

**On the board:** Base table drawn with the view above it as a filtered window.

[Watch →](https://www.youtube.com/watch?v=QngqhdLd1SE)

### Lec 135 · Simple vs complex vs materialized views

Simple views use one table and are often updatable. Complex views use joins or aggregates and are read-only. Materialized views store the result and must be refreshed.

**On the board:** Three views drawn over the same base table, with stored-result shown only for the materialized one.

[Watch →](https://www.youtube.com/watch?v=XI1rk1Uaf7U)

### Lec 136 · Procedures in PL-SQL: local vs stored procedure

A procedure is a named PL/SQL block with IN, OUT and IN OUT parameters. A local procedure lives inside a block; a stored procedure persists in the schema.

**On the board:** Procedure header and body written with the parameter modes labelled.

[Watch →](https://www.youtube.com/watch?v=v-XBdh7Xupc)

### Lec 137 · How to fetch data from a database using procedures

Single row data comes back through SELECT INTO, which raises NO_DATA_FOUND or TOO_MANY_ROWS. Many rows need an explicit cursor.

**On the board:** Procedure body with the SELECT INTO target and the exception handlers marked.

[Watch →](https://www.youtube.com/watch?v=ba0gZ2RYLfs)

### Lec 138 · What is Cursor in PL-SQL with example

A cursor points at a result set. Explicit cursors use OPEN, FETCH, EXIT WHEN percent NOTFOUND and CLOSE, with the FOUND, ROWCOUNT and ISOPEN attributes.

**On the board:** Cursor lifecycle drawn as four steps with the attributes listed beside them.

[Watch →](https://www.youtube.com/watch?v=2ege5FiH6Go)

### Lec 139 · %TYPE and %ROWTYPE in PL-SQL

Percent TYPE copies a column's data type; percent ROWTYPE copies a whole row's structure. Both follow schema changes automatically.

**On the board:** Table column and variable declared together with an arrow showing the type copied.

[Watch →](https://www.youtube.com/watch?v=Et7qpdC7Iag)

### Lec 140 · Data cleaning using SQL functions

TRIM for stray spaces, UPPER and LOWER for case, REPLACE and REGEXP_REPLACE for bad characters, NVL for NULLs, and DISTINCT plus ROWID to remove duplicates.

**On the board:** Dirty rows on one side cleaned into tidy rows on the other.

[Watch →](https://www.youtube.com/watch?v=JAkLCSGMRgE)

## Transactions

### Lec 87 · Introduction to Transaction Concurrency

A transaction is a logical unit of work. Concurrency means interleaving transactions so throughput rises while correctness is preserved.

**On the board:** Two transactions interleaved on a timeline with their operations listed.

[Watch →](https://www.youtube.com/watch?v=t5hsV9lC1rU)

### Lec 88 · ACID Properties of a Transaction

Atomicity (all or nothing), Consistency (constraints preserved), Isolation (no interference) and Durability (committed data survives failure).

**On the board:** Four properties written with the component responsible for each beside it.

[Watch →](https://www.youtube.com/watch?v=-GS0OxFJsYQ)

### Lec 89 · Transaction States

Active, partially committed, committed, failed and aborted, with terminated at the end. The recovery manager moves a transaction between them.

**On the board:** State diagram with one-way arrows from active through commit or abort.

[Watch →](https://www.youtube.com/watch?v=ObwYFVLB_VI)

### Lec 90 · Schedule: serial versus parallel

A schedule is the order of operations of several transactions. Serial means one after another; parallel or interleaved means operations mix.

**On the board:** Two schedules drawn, one strictly serial and one interleaved, over the same transactions.

[Watch →](https://www.youtube.com/watch?v=1cbmhsSJRWc)

### Lec 91 · All concurrency problems

Dirty read, lost update, unrepeatable read, phantom read and incorrect summary, each caused by an uncontrolled interleaving.

**On the board:** Each problem drawn as a small two-transaction timeline with the bad value circled.

[Watch →](https://www.youtube.com/watch?v=oP8yLMjmszE)

### Lec 92 · Write-Read conflict or dirty read problem

A transaction reads data written by another transaction that has not committed. If that transaction aborts, the read value never existed.

**On the board:** Timeline with the uncommitted write and the read shown, then a rollback arrow.

[Watch →](https://www.youtube.com/watch?v=r_oI0jLqlVY)

### Lec 93 · Read-Write conflict or unrepeatable read problem

The same row is read twice with different values because another transaction updated it in between. Read-write conflict.

**On the board:** Timeline with two reads of the same row and an update between them circled.

[Watch →](https://www.youtube.com/watch?v=vwIeKYGXmjI)

### Lec 94 · Irrecoverable versus recoverable schedules

A schedule is recoverable when every transaction reads only from committed transactions, so a commit order always exists that loses nothing.

**On the board:** Commit points marked on a timeline, with the bad ordering crossed out.

[Watch →](https://www.youtube.com/watch?v=g2gZKA8E1yA)

### Lec 95 · Cascading versus cascadeless schedule

Cascadeless means a transaction reads only committed values, so aborting one cannot force others to abort. Every cascadeless schedule is recoverable.

**On the board:** Timeline where one abort triggers two more aborts in the cascading case.

[Watch →](https://www.youtube.com/watch?v=Fxt1pk5LEBU)

### Lec 96 · Introduction to Serializability

A schedule is serializable if it is equivalent to some serial schedule. Conflict serializability and view serializability are the two tests.

**On the board:** Interleaved schedule beside the serial schedule it is equivalent to.

[Watch →](https://www.youtube.com/watch?v=s8QlJoL1G6w)

### Lec 97 · Conflict Equivalent Schedules

Two schedules are conflict equivalent when they involve the same operations and every pair of conflicting operations keeps its order.

**On the board:** Two schedules with the conflicting pairs numbered in the same order.

[Watch →](https://www.youtube.com/watch?v=ckqDozxECp0)

### Lec 98 · Conflict Serializability and the Precedence Graph

Draw a node per transaction and an edge Ti to Tj for each conflicting pair in that order. An acyclic graph means conflict serializable, and a topological order gives the serial order.

**On the board:** Precedence graph drawn with three nodes and a cycle highlighted in the second example.

[Watch →](https://www.youtube.com/watch?v=zv0ba0Iok1Y)

### Lec 99 · Introduction to View Serializability

View equivalent means same initial reads, same read-from relationships and same final writes. Every conflict serializable schedule is view serializable, not the reverse.

**On the board:** Two schedules compared point by point for the three view conditions.

[Watch →](https://www.youtube.com/watch?v=8LKM_RWeroM)

### Lec 100 · Shared and Exclusive Locking Protocol (part 1)

Shared locks allow concurrent reads, exclusive locks allow writes. The compatibility matrix decides whether a request is granted or waits.

**On the board:** Compatibility matrix with grant and wait cells marked.

[Watch →](https://www.youtube.com/watch?v=94C0V7f2zm4)

### Lec 101 · Drawbacks in Shared and Exclusive Locking (part 2)

Without rules about when locks are released, locking alone does not guarantee serializability, and it can also cause deadlock and starvation.

**On the board:** Schedule with premature unlock producing a non-serializable result.

[Watch →](https://www.youtube.com/watch?v=UsqtDD1VriY)

### Lec 102 · Two Phase Locking (2PL) Protocol

A growing phase acquires locks and a shrinking phase releases them, with no acquisition after the first release. This guarantees conflict serializability.

**On the board:** Lock count graph rising then falling with the lock point marked.

[Watch →](https://www.youtube.com/watch?v=1pUaEDNLWi4)

### Lec 103 · Drawbacks in 2 Phase Locking

2PL can still deadlock, can cascade rollbacks and can starve a transaction. It guarantees serializability, not freedom from these problems.

**On the board:** Two transactions waiting on each other drawn as a cycle.

[Watch →](https://www.youtube.com/watch?v=pZExswIjVsk)

### Lec 104 · Strict 2PL, Rigorous 2PL and Conservative 2PL

Strict 2PL holds exclusive locks until commit, rigorous 2PL holds all locks until commit, conservative 2PL acquires everything before starting and is deadlock free.

**On the board:** Three lock timelines compared above one another.

[Watch →](https://www.youtube.com/watch?v=z8Yqn91akV8)

### Lec 105 · Basic Timestamp Ordering Protocol

Each transaction gets a timestamp. Out-of-order conflicting read or write operations cause the younger transaction to abort and restart.

**On the board:** Read and write timestamps written on each data item with the rule beside them.

[Watch →](https://www.youtube.com/watch?v=27NtGV1vNoY)

### Lec 106 · Question on Timestamp Ordering Protocol

Worked numerical question: apply the read and write timestamp rules operation by operation and mark which transactions abort.

**On the board:** Operation sequence written vertically with timestamps updated beside each step.

[Watch →](https://www.youtube.com/watch?v=h60vaqrXHO8)

## Indexing and B-Trees

### Lec 107 · Why Indexing is used

An index is a small auxiliary file that maps search keys to block addresses, so fewer disk blocks are read. Indexing trades write cost and space for read speed.

**On the board:** Table blocks drawn with a small index file pointing into them.

[Watch →](https://www.youtube.com/watch?v=E--yzX05_k8)

### Lec 108 · Numerical example on I/O cost in indexing (part 1)

Cost is counted in block accesses: binary search over blocks, plus index blocks, plus one more access to fetch the record.

**On the board:** Formula written with the substitution of block size, record size and number of records below it.

[Watch →](https://www.youtube.com/watch?v=P24LAhp-ap8)

### Lec 109 · Numerical example on I/O cost in indexing (part 2)

Second cost example with a multilevel index, where each level reduces the number of blocks searched until the top fits in one block.

**On the board:** Levels drawn as a pyramid with block counts written beside each level.

[Watch →](https://www.youtube.com/watch?v=s_S_MpLoDEM)

### Lec 110 · Types of Indexes

Primary, clustered, secondary, multilevel, B-tree and hash indexes, classified by whether the search key is the ordering field and whether the index is dense or sparse.

**On the board:** Classification table with dense and sparse written as the two extremes.

[Watch →](https://www.youtube.com/watch?v=vjrHiaIfOl8)

### Lec 111 · Primary Index with example

Built on the ordering key field of a file. It is sparse, with one entry per data block pointing at its first record.

**On the board:** Sorted data blocks with a sparse index entry for the anchor record of each block.

[Watch →](https://www.youtube.com/watch?v=4E-MGnjMhRw)

### Lec 112 · Clustered Index in database with example

Built on a non-key ordering field: many records share a value, so the index has one entry per distinct value pointing at the first block of that group.

**On the board:** Data sorted by a repeating column with one index entry per distinct value.

[Watch →](https://www.youtube.com/watch?v=UpJ9ICmzaAM)

### Lec 113 · Secondary Index with example, multilevel indexing

Built on a non-ordering field, so it must be dense, with one entry per record. Because it is large, a multilevel index is built on top of it.

**On the board:** Dense index drawn with a second level above it pointing into the first.

[Watch →](https://www.youtube.com/watch?v=Ua08uVgsk4k)

### Lec 114 · Introduction to B-Tree and its structure

A balanced multi-level search tree where every node holds keys and data pointers, and all leaves are at the same level.

**On the board:** B-tree node drawn with block pointer, record pointer and key fields labelled.

[Watch →](https://www.youtube.com/watch?v=KcApkM5WYGw)

### Lec 115 · Insertion in B-Tree with example

Insert into the correct leaf, and when it overflows split it and push the middle key up, possibly cascading to the root.

**On the board:** Sequence of trees drawn step by step through one split.

[Watch →](https://www.youtube.com/watch?v=YUtUNlLNB5c)

### Lec 116 · How to find the Order of a B-Tree

Order p gives at most p children and p minus 1 keys, and at least ceil(p/2) children. Compute it from block size and pointer and key sizes.

**On the board:** Formula written with the block-size substitution worked out underneath.

[Watch →](https://www.youtube.com/watch?v=yGSHbjA4w0o)

### Lec 117 · Difference between B-Tree and B+ Tree

In a B-tree data pointers sit in every node; in a B+ tree data appears only in the leaves, which are linked, giving greater fanout and sequential access.

**On the board:** The two trees drawn side by side with the leaf link highlighted.

[Watch →](https://www.youtube.com/watch?v=BwUvgG29fPc)

### Lec 118 · Order of B+ Tree: leaf and non-leaf nodes

Non-leaf order p gives at most p children and p minus 1 keys; leaf order gives at most that many key-value pairs. Both are computed from the block size.

**On the board:** Two formulas written, one for the internal node and one for the leaf node.

[Watch →](https://www.youtube.com/watch?v=V-ayKf1CWQE)

## Recovery and Advanced

### Lec 119 · Immediate Database Modification and log-based recovery

Write the log record before the data block reaches disk, so undo is possible after a crash. Recovery uses both undo and redo.

**On the board:** Log entries written above the database blocks in the order they are flushed.

[Watch →](https://www.youtube.com/watch?v=47LvbDGD4cc)

### Lec 120 · Deferred Database Modification

Database writes are postponed until commit, so recovery needs only redo and never undo. The trade-off is that updates are held in memory longer.

**On the board:** Log with commit point marked, then the deferred writes applied after it.

[Watch →](https://www.youtube.com/watch?v=0YhOYqPeq0g)

### Lec 126 · What is RAID: RAID 0, 1, 4, 5, 6 and 10

RAID combines disks for performance or reliability: striping for speed, mirroring for safety, and parity for recovery. RAID 10 mirrors stripes.

**On the board:** Disk layouts drawn for each level, with the parity disk shaded.

[Watch →](https://www.youtube.com/watch?v=-6sA9nHlZDc)

### Lec 127 · Various objects in a database

Tables, views, sequences, indexes, synonyms and procedures are separate schema objects, each with its own DDL and privileges.

**On the board:** Object list on the board with a one-line purpose beside each.

[Watch →](https://www.youtube.com/watch?v=dCRMG-qDaHM)

### Lec 128 · Very important questions on DBMS basics and data modelling

Mixed objective questions on keys, ER modelling and constraints. Read the wording carefully: minimal is the word that separates super key from candidate key.

**On the board:** Question set with the chosen answer ticked and the reason noted.

[Watch →](https://www.youtube.com/watch?v=PJK3OWg5Ji0)

### Lec 129 · 4 important questions on advanced DBMS, big data and data warehouse

Questions on data warehouse concepts, OLTP versus OLAP, and big data characteristics. Warehouse stores subject-oriented historical data for analysis.

**On the board:** Comparison table of OLTP and OLAP written across the board.

[Watch →](https://www.youtube.com/watch?v=skplnGHCbqY)

### Lec 130 · Important question on Relational Algebra

Write a relational algebra expression for a natural-language query, usually combining selection, projection and division for for-all conditions.

**On the board:** Query written in English, then the algebra expression built step by step below it.

[Watch →](https://www.youtube.com/watch?v=AIaGnc2E5xc)

### Lec 131 · Codd's 12 Rules of RDBMS with examples

Codd's rules define what makes a system truly relational: information rule, guaranteed access, NULL treatment, dynamic catalogue and physical independence among them.

**On the board:** All twelve rules numbered on the board with a short note against each.

[Watch →](https://www.youtube.com/watch?v=CNdKfDDwqQI)

### Lec 132 · Top 15 SQL interview questions and answers

Interview set covering joins, WHERE versus HAVING, DELETE versus TRUNCATE, primary versus unique key and the Nth highest salary query.

**On the board:** Questions numbered down the board with short answers beside them.

[Watch →](https://www.youtube.com/watch?v=0xg4X79yHW4)

### Lec 133 · Introduction to Hadoop

Hadoop stores and processes huge data across machines: HDFS for storage, MapReduce for processing and YARN for resource management.

**On the board:** Hadoop ecosystem drawn with HDFS, MapReduce and YARN as three blocks.

[Watch →](https://www.youtube.com/watch?v=g_x4D2V1MP4)

### Lec 134 · Introduction to Big Data: small data vs big data

Big data is described by volume, velocity, variety, veracity and value. Small data fits on one machine; big data does not.

**On the board:** The five Vs written around a central big-data block.

[Watch →](https://www.youtube.com/watch?v=LOuAOZWJ9RA)
