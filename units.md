# Unit guide — what each unit actually tests

One short introduction per unit, then the revision checklist: the smallest set of skills that covers
the whole playlist. Read the introduction before the unit, and the checklist before the exam.

## Foundations

What a database is, why a DBMS beats a file system, and the three-level architecture everything later rests on. Revise schema versus instance and the two kinds of data independence before moving on.

## Keys and Constraints

Super key, candidate key, primary key and foreign key — the vocabulary every later unit uses. Practise deciding which inserts and deletes a foreign key allows, and how cascade changes the answer.

## ER Model

Drawing entities, attributes and relationships, then converting the diagram into tables. Cardinality and participation decide whether a relationship becomes one table, two tables or three.

## Normalization

Anomalies, functional dependencies, closure, every normal form, and the decompositions that keep data and dependencies. The longest and most examined unit — work the closure method until it is automatic.

## Joins

Inner, equi, natural, self and the three outer joins, worked out row by row on small tables. Writing the output table by hand is exactly what the questions ask.

## Relational Algebra

The six basic operators plus join and division, with degree and cardinality tracked at every step. Division is the one students skip — it is the for-all query.

## SQL Basics

DDL, DML, DCL and TCL, table creation with constraints, and the difference between ALTER, UPDATE, DELETE, TRUNCATE and DROP. Oracle syntax is used throughout.

## SQL Queries

Subqueries, correlated subqueries, GROUP BY, HAVING, IN, EXISTS, LIKE, and the logical order in which a query runs. Most marks come from the clauses that run before SELECT.

## PL/SQL and Views

Views, procedures, functions, cursors and triggers — the stored-programming side of SQL, where each object is defined once and reused.

## Transactions

ACID, schedules, serializability, conflict and view equivalence, concurrency-control protocols, and recovery from failure. Draw the precedence graph for every schedule question.

## Indexing and B-Trees

Dense and sparse indexes, multilevel indexing, and B / B+ trees with order, node size and fan-out. The numeric questions are formula work — practise the order and height formulas.

## Recovery and Advanced

Log-based recovery, checkpoints, shadow paging, and the advanced topics that close the course. Know which method needs an undo list and which needs redo.

## Revision checklist

- **Foundations:** explain file-system drawbacks, draw the three-schema architecture, and state both data independence rules.
- **Keys and Constraints:** count super keys from a candidate key, and predict the outcome of insert / update / delete under a foreign key with and without cascade.
- **ER Model:** convert any ER diagram into relations, including weak entities and multivalued attributes, and say how many tables result.
- **Normalization:** find every candidate key by closure, mark prime attributes, test 2NF → 3NF → BCNF in order, compute a minimal cover, and check a decomposition for losslessness and dependency preservation.
- **Joins:** write the output of inner, equi, natural, self, left, right and full outer joins on small tables.
- **Relational Algebra:** express a query in relational algebra and track degree and cardinality after each operator; write division for for-all questions.
- **SQL Basics:** write CREATE TABLE with every constraint, and separate ALTER from UPDATE and DELETE from TRUNCATE and DROP.
- **SQL Queries:** order the clauses a query runs in, and use GROUP BY / HAVING, IN / NOT IN, EXISTS, LIKE, correlated subqueries and WITH.
- **PL/SQL and Views:** define a view, procedure, function, cursor and trigger, and say what each one can and cannot do.
- **Transactions:** test a schedule for conflict serializability with a precedence graph, and name the protocol that prevents each anomaly.
- **Indexing and B-Trees:** compute B-tree / B+ tree order and height, and choose between dense and sparse indexing for a query.
- **Recovery and Advanced:** describe log-based recovery with checkpoints, and compare it with shadow paging.
