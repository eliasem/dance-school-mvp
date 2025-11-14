INSERT INTO class (id, type, level) VALUES (1, 'bachata', 1);
INSERT INTO class (id, type, level) VALUES (2, 'bachata', 2);
INSERT INTO class (id, type, level) VALUES (3, 'salsa', 1);
INSERT INTO class (id, type, level) VALUES (4, 'salsa', 2);
INSERT INTO class (id, type, level) VALUES (5, 'salsa', 3);
INSERT INTO class (id, type) VALUES (6, 'reggeaton');


-- Monday
INSERT INTO class_session VALUES (1, 1, 1, '18:30', 20);
INSERT INTO class_session VALUES (2, 2, 1, '19:30', 20);
INSERT INTO class_session VALUES (3, 5, 1, '20:30', 20);

-- Tuesday
INSERT INTO class_session VALUES (4, 3, 2, '18:30', 20);
INSERT INTO class_session VALUES (5, 4, 2, '19:30', 20);
INSERT INTO class_session VALUES (6, 6, 2, '20:30', 20);

-- Wednesday
INSERT INTO class_session VALUES (7, 1, 3, '18:30', 20);
INSERT INTO class_session VALUES (8, 2, 3, '19:30', 20);
INSERT INTO class_session VALUES (9, 5, 3, '20:30', 20);

-- Thursday
INSERT INTO class_session VALUES (10, 3, 4, '18:30', 20);
INSERT INTO class_session VALUES (11, 4, 4, '19:30', 20);

-- Friday
INSERT INTO class_session VALUES (13, 6, 5, '18:30', 20);
INSERT INTO class_session VALUES (14, 5, 5, '19:30', 20);
