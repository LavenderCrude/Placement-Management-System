-- Sample data for local testing (run after schema.sql)
USE placement_db;

DELETE FROM interviews;
DELETE FROM offers;
DELETE FROM applications;
DELETE FROM jobs;
DELETE FROM companies;

INSERT INTO companies (company_name, hr_name, email) VALUES
  ('Google', 'Jane HR', 'campus@google.example'),
  ('Amazon', 'Alex HR', 'university@amazon.example'),
  ('Infosys', 'Priya HR', 'campus@infosys.example');

INSERT INTO jobs (company_id, title, description, min_cgpa, branch, deadline) VALUES
  ((SELECT id FROM companies WHERE company_name = 'Google' LIMIT 1),
   'Software Engineer Intern',
   'Backend and systems focus. Strong DSA required.',
   7.00,
   'CSE',
   DATE_ADD(CURDATE(), INTERVAL 30 DAY)),
  ((SELECT id FROM companies WHERE company_name = 'Amazon' LIMIT 1),
   'SDE-1',
   'Full stack role.',
   6.50,
   'CSE',
   DATE_ADD(CURDATE(), INTERVAL 45 DAY)),
  ((SELECT id FROM companies WHERE company_name = 'Infosys' LIMIT 1),
   'Systems Engineer',
   'Training and deployment.',
   6.00,
   NULL,
   DATE_ADD(CURDATE(), INTERVAL 20 DAY));
