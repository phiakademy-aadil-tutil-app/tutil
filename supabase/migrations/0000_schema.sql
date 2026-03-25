-- TUTIL Database Schema and RLS Policies

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table
CREATE TYPE user_role AS ENUM ('superadmin', 'admin', 'tutor', 'student', 'parent');

CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    role user_role NOT NULL DEFAULT 'student',
    email TEXT UNIQUE,
    name TEXT NOT NULL,
    avatar_url TEXT,
    phone TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Institutes Table
CREATE TABLE institutes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    admin_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    address TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Courses Table
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    institute_id UUID NOT NULL REFERENCES institutes(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    duration TEXT,
    fee_amount NUMERIC NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'active',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Subjects Table
CREATE TABLE subjects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Junction Tables
CREATE TABLE tutors_institutes (
    tutor_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    institute_id UUID REFERENCES institutes(id) ON DELETE CASCADE,
    PRIMARY KEY (tutor_id, institute_id)
);

CREATE TABLE tutors_courses (
    tutor_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    PRIMARY KEY (tutor_id, course_id)
);

CREATE TABLE students_courses (
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    fee_status TEXT NOT NULL DEFAULT 'unpaid',
    PRIMARY KEY (student_id, course_id)
);

CREATE TABLE parents_students (
    parent_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    PRIMARY KEY (parent_id, student_id)
);

-- 6. Content Tables
CREATE TABLE notes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT, -- Markdown content
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE pyqs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    file_url TEXT NOT NULL,
    year INTEGER,
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE mcqs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    options JSONB NOT NULL, -- Array of strings
    correct_option_index INTEGER NOT NULL,
    explanation TEXT,
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE pictographs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    image_url TEXT NOT NULL,
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE diagrams (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    image_url TEXT NOT NULL,
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Tracking & Finance
CREATE TABLE attendance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    date DATE NOT NULL,
    student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    status TEXT NOT NULL CHECK (status IN ('present', 'absent', 'late')),
    marked_by UUID REFERENCES profiles(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(date, student_id, subject_id)
);

CREATE TABLE payments (
    razorpay_order_id TEXT PRIMARY KEY,
    razorpay_payment_id TEXT,
    razorpay_signature TEXT,
    amount NUMERIC NOT NULL,
    status TEXT NOT NULL DEFAULT 'created',
    user_id UUID NOT NULL REFERENCES profiles(id),
    course_id UUID NOT NULL REFERENCES courses(id),
    receipt_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE quiz_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES profiles(id),
    subject_id UUID NOT NULL REFERENCES subjects(id),
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    answers JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    read BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Row Level Security Setup
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutes ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutors_institutes ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutors_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE students_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE parents_students ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE pyqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE mcqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE pictographs ENABLE ROW LEVEL SECURITY;
ALTER TABLE diagrams ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Helper function to get current user role
CREATE OR REPLACE FUNCTION get_user_role()
RETURNS user_role AS $$
  SELECT role FROM profiles WHERE id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- Profiles Policies
CREATE POLICY "Users can read their own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Superadmin can read all profiles" ON profiles
    FOR ALL USING (get_user_role() = 'superadmin');
CREATE POLICY "Tutors can read relevant students" ON profiles
    FOR SELECT USING (
        get_user_role() IN ('tutor', 'admin')
    );
CREATE POLICY "Parents can read linked students" ON profiles
    FOR SELECT USING (
        auth.uid() IN (SELECT parent_id FROM parents_students WHERE student_id = profiles.id)
        OR id = auth.uid()
    );

-- Institutes Policies
CREATE POLICY "Anyone can read institutes" ON institutes
    FOR SELECT USING (true);
CREATE POLICY "Superadmin full access to institutes" ON institutes
    FOR ALL USING (get_user_role() = 'superadmin');
CREATE POLICY "Admins can update their institutes" ON institutes
    FOR UPDATE USING (admin_id = auth.uid());

-- Courses Policies
CREATE POLICY "Anyone can read active courses" ON courses
    FOR SELECT USING (status = 'active' OR get_user_role() = 'superadmin' OR institute_id IN (SELECT id FROM institutes WHERE admin_id = auth.uid()));
CREATE POLICY "Admins full access to their courses" ON courses
    FOR ALL USING (institute_id IN (SELECT id FROM institutes WHERE admin_id = auth.uid()));
CREATE POLICY "Superadmin full access to courses" ON courses
    FOR ALL USING (get_user_role() = 'superadmin');

-- Subjects Policies
CREATE POLICY "Anyone can read subjects" ON subjects
    FOR SELECT USING (true);
CREATE POLICY "Admins full access to their subjects" ON subjects
    FOR ALL USING (course_id IN (SELECT id FROM courses WHERE institute_id IN (SELECT id FROM institutes WHERE admin_id = auth.uid())));
CREATE POLICY "Superadmin full access to subjects" ON subjects
    FOR ALL USING (get_user_role() = 'superadmin');

-- Tutors Courses Policies
CREATE POLICY "Tutors can see their assignments" ON tutors_courses
    FOR SELECT USING (auth.uid() = tutor_id OR get_user_role() IN ('superadmin', 'admin'));

-- Students Courses Policies
CREATE POLICY "Students see their enrollments" ON students_courses
    FOR SELECT USING (auth.uid() = student_id OR get_user_role() IN ('superadmin', 'admin', 'tutor'));
CREATE POLICY "Parents see their children's enrollments" ON students_courses
    FOR SELECT USING (student_id IN (SELECT student_id FROM parents_students WHERE parent_id = auth.uid()));

-- Attendance Policies
CREATE POLICY "Students see own attendance" ON attendance
    FOR SELECT USING (auth.uid() = student_id);
CREATE POLICY "Parents see children's attendance" ON attendance
    FOR SELECT USING (student_id IN (SELECT student_id FROM parents_students WHERE parent_id = auth.uid()));
CREATE POLICY "Tutors mark attendance" ON attendance
    FOR ALL USING (get_user_role() IN ('tutor', 'admin', 'superadmin'));

-- Payments Policies
CREATE POLICY "Users see their payments" ON payments
    FOR SELECT USING (auth.uid() = user_id OR get_user_role() IN ('superadmin', 'admin'));

-- Notifications Policies
CREATE POLICY "Users fully manage own notifications" ON notifications
    FOR ALL USING (auth.uid() = user_id);
