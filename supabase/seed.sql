-- Seed script for TUTIL

-- 1. Create Mock Users (Requires inserting into auth.users in real usage, but for seeded profiles we can use gen_random_uuid())
DO $$
DECLARE
    sa_id UUID := gen_random_uuid();
    ad_id UUID := gen_random_uuid();
    tu_id UUID := gen_random_uuid();
    st_id UUID := gen_random_uuid();
    pa_id UUID := gen_random_uuid();
    inst_id UUID := gen_random_uuid();
    crs_id UUID := gen_random_uuid();
    sub_id UUID := gen_random_uuid();
BEGIN

    -- Insert Profiles
    INSERT INTO profiles (id, role, name, phone) VALUES 
        (sa_id, 'superadmin', 'Super Admin User', '9999999999'),
        (ad_id, 'admin', 'Institute Admin', '8888888888'),
        (tu_id, 'tutor', 'Expert Tutor', '7777777777'),
        (st_id, 'student', 'John Doe Student', '6666666666'),
        (pa_id, 'parent', 'Jane Doe Parent', '5555555555');

    -- Insert Institute
    INSERT INTO institutes (id, name, admin_id, address) VALUES
        (inst_id, 'Excel Academy India', ad_id, '123 Education Lane, Mumbai');

    -- Insert Course
    INSERT INTO courses (id, institute_id, title, description, duration, fee_amount) VALUES
        (crs_id, inst_id, 'Class 10 CBSE Crash Course', 'Intensive prep for boards.', '6 months', 15000);

    -- Insert Subject
    INSERT INTO subjects (id, course_id, title, description) VALUES
        (sub_id, crs_id, 'Mathematics', 'Algebra, Geometry, and Math basics.');

    -- Bind Tutors and Students
    INSERT INTO tutors_institutes (tutor_id, institute_id) VALUES (tu_id, inst_id);
    INSERT INTO tutors_courses (tutor_id, course_id) VALUES (tu_id, crs_id);
    INSERT INTO students_courses (student_id, course_id, fee_status) VALUES (st_id, crs_id, 'paid');
    INSERT INTO parents_students (parent_id, student_id) VALUES (pa_id, st_id);

    -- Insert Mock Content
    INSERT INTO notes (subject_id, title, content, created_by) VALUES
        (sub_id, 'Trigonometry Basics', '# Intro to Trig\n\nSin(theta) = Opp / Hyp', tu_id);

END $$;
