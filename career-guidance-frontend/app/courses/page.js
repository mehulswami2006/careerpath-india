'use client';
import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import CourseCard from '../../components/CourseCard';
import { SearchBar, FilterPanel } from '../../components/SearchBar';
import { courseAPI } from '../../services/api';

const mockCourses = [
  { id: 1, title: 'Full Stack Web Development', teacher: 'Dr. Priya Sharma', difficulty: 'Intermediate', duration: '8 weeks', price: 2999, icon: '💻', color: '#3b62f5', description: 'Master React, Node.js, and MongoDB to build modern web apps.', rating: 4.8, students: 1240, category: 'Technology' },
  { id: 2, title: 'Python for Data Science', teacher: 'Prof. Rajesh Kumar', difficulty: 'Beginner', duration: '6 weeks', price: 1999, icon: '🐍', color: '#7c3aed', description: 'Learn Python, Pandas, NumPy, and data visualization from scratch.', rating: 4.9, students: 2100, category: 'Technology' },
  { id: 3, title: 'JEE Mathematics Masterclass', teacher: 'Mr. Arjun Verma', difficulty: 'Advanced', duration: '12 weeks', price: 3999, icon: '📐', color: '#dc2626', description: 'Complete JEE prep for Calculus, Algebra, and Coordinate Geometry.', rating: 4.7, students: 850, category: 'Mathematics' },
  { id: 4, title: 'NEET Biology Crash Course', teacher: 'Dr. Meera Krishnan', difficulty: 'Advanced', duration: '10 weeks', price: 3499, icon: '🧬', color: '#059669', description: 'All NEET biology topics covered with MCQs and mock tests.', rating: 4.6, students: 1560, category: 'Science' },
  { id: 5, title: 'Machine Learning with TensorFlow', teacher: 'Mr. Kiran Reddy', difficulty: 'Advanced', duration: '10 weeks', price: 4999, icon: '🤖', color: '#7c3aed', description: 'Build ML models, neural networks, and deploy AI applications.', rating: 4.8, students: 780, category: 'AI/ML' },
  { id: 6, title: 'Spoken English & Communication', teacher: 'Ms. Sneha Gupta', difficulty: 'Beginner', duration: '4 weeks', price: 999, icon: '🗣️', color: '#d97706', description: 'Build confidence in English speaking for interviews and corporate life.', rating: 4.9, students: 3200, category: 'Languages' },
  { id: 7, title: 'Cybersecurity Fundamentals', teacher: 'Mr. Vikram Singh', difficulty: 'Intermediate', duration: '8 weeks', price: 2499, icon: '🔒', color: '#dc2626', description: 'Learn ethical hacking, network security, and cyber defense.', rating: 4.5, students: 640, category: 'Technology' },
  { id: 8, title: 'IAS Prelims General Studies', teacher: 'Prof. Arun Nair', difficulty: 'Advanced', duration: '16 weeks', price: 5999, icon: '🏛️', color: '#d97706', description: 'Comprehensive UPSC preparation covering history, polity, geography, and economy.', rating: 4.7, students: 920, category: 'Government' },
  { id: 9, title: 'CA Foundation Mathematics', teacher: 'Ms. Divya Nair', difficulty: 'Intermediate', duration: '8 weeks', price: 2999, icon: '📒', color: '#0891b2', description: 'Statistics, quantitative aptitude, and business mathematics for CA students.', rating: 4.6, students: 540, category: 'Finance' },
  { id: 10, title: 'Graphic Design with Adobe Suite', teacher: 'Ms. Pooja Mehta', difficulty: 'Beginner', duration: '6 weeks', price: 1799, icon: '🎨', color: '#ec4899', description: 'Learn Photoshop, Illustrator, and InDesign for professional design.', rating: 4.8, students: 1100, category: 'Creative' },
  { id: 11, title: 'Class 10 Science Complete', teacher: 'Mr. Rohit Sharma', difficulty: 'Beginner', duration: '14 weeks', price: 0, icon: '🔬', color: '#059669', description: 'Free course covering all CBSE Class 10 Science chapters with notes.', rating: 4.7, students: 8900, category: 'Science' },
  { id: 12, title: 'JavaScript & React Complete Guide', teacher: 'Dr. Priya Sharma', difficulty: 'Intermediate', duration: '10 weeks', price: 3499, icon: '⚛️', color: '#0891b2', description: 'From JS basics to advanced React hooks, Redux, and Next.js.', rating: 4.9, students: 1890, category: 'Technology' },
];

const categories = ['All', 'Technology', 'Mathematics', 'Science', 'AI/ML', 'Languages', 'Government', 'Finance', 'Creative'];
const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [enrolledIds, setEnrolledIds] = useState(new Set());
  const [enrollSuccess, setEnrollSuccess] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await courseAPI.getAll();
        setCourses(Array.isArray(data) && data.length > 0 ? data : mockCourses);
      } catch {
        setCourses(mockCourses);
      }
      setLoading(false);
    };
    load();
  }, []);

  const handleEnroll = async (course) => {
    try { await courseAPI.enroll(course.id); } catch {}
    setEnrolledIds(prev => new Set([...prev, course.id]));
    setEnrollSuccess(course.title);
    setTimeout(() => setEnrollSuccess(null), 3000);
  };

  const filtered = courses.filter(c => {
    const matchSearch = !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.teacher.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || c.category === category;
    const matchDiff = difficulty === 'All' || c.difficulty === difficulty;
    return matchSearch && matchCat && matchDiff;
  });

  return (
    <DashboardLayout>
      <div style={{ animation: 'slideUp 0.4s ease' }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #059669, #047857)',
          borderRadius: '20px', padding: '2.5rem', marginBottom: '2rem', color: 'white', textAlign: 'center'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>📚</div>
          <h1 style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '0.5rem' }}>Explore Courses</h1>
          <p style={{ opacity: 0.9, maxWidth: '480px', margin: '0 auto' }}>
            Learn from India&apos;s top educators. Courses designed for students, UPSC aspirants, and professionals.
          </p>
        </div>

        {/* Enroll success toast */}
        {enrollSuccess && (
          <div style={{
            position: 'fixed', top: '80px', right: '1.5rem', zIndex: 999,
            background: '#dcfce7', border: '1px solid #bbf7d0', borderRadius: '12px',
            padding: '0.875rem 1.25rem', fontSize: '0.875rem', fontWeight: '600',
            color: '#166534', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', animation: 'slideUp 0.3s ease'
          }}>
            {`🎉 Enrolled in "${enrollSuccess}"!`}
          </div>
        )}

        {/* Filters */}
        <div style={{ background: 'var(--card)', borderRadius: '16px', padding: '1.5rem', border: '1px solid var(--border)', marginBottom: '1.5rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <SearchBar value={search} onChange={setSearch} placeholder="Search courses or instructors..." icon="📚" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <FilterPanel filters={categories} activeFilter={category} onFilterChange={setCategory} label="Category:" />
            <FilterPanel filters={difficulties} activeFilter={difficulty} onFilterChange={setDifficulty} label="Difficulty:" />
          </div>
        </div>

        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: '500', marginBottom: '1rem' }}>
          <strong style={{ color: 'var(--text)' }}>{filtered.length}</strong> courses available
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <div className="loading-spinner" style={{ margin: '0 auto' }}></div>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--card)', borderRadius: '20px', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📚</div>
            <div style={{ fontWeight: '700', color: 'var(--text-secondary)' }}>No courses found</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {filtered.map(course => (
              <CourseCard
                key={course.id}
                course={course}
                onEnroll={handleEnroll}
                enrolled={enrolledIds.has(course.id)}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
