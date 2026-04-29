import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useStudent } from '../hooks/useStudent'
import StudentCard from '../components/StudentCard'
import Loader from '../components/Loader'

function StudentDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getStudentById } = useStudent();

    const [student, setStudent] = useState(null)
    const [notFound, setNotFound] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        setTimeout(() => {
            const found = getStudentById(id);

            if (found) {
                setStudent(found);
            }
            else {
                setNotFound(true);
            }
            setIsLoading(false);
        }, 600);
    }, [id]);

    if (isLoading) {
        return (
            <div style={centerStyle}>
                <Loader message="Fetching student profile..." />
            </div>
        )
    }

    if (notFound) {
        return (
            <div style={{ ...centerStyle, flexDirection: 'column', gap: '16px' }}>
                <div style={{ fontSize: '64px' }}>🔍</div>
                <h2 style={{ margin: 0, color: '#111827' }}>Student Not Found</h2>
                <p style={{ color: '#6b7280', margin: 0 }}>
                    No student with ID <code style={{ background: '#f3f4f6', padding: '2px 6px', borderRadius: '4px' }}>{id}</code> exists.
                </p>
                <button
                    onClick={() => navigate('/')}
                    style={{
                        padding: '10px 24px',
                        backgroundColor: '#6366f1',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '15px',
                        fontWeight: '600'
                    }}
                >
                    ← Back to Form
                </button>
            </div>
        )
    }

    return (
        <div style={{ ...centerStyle, flexDirection: 'column', gap: '24px', padding: '24px' }}>

            <div style={{
                backgroundColor: '#ecfdf5',
                border: '1px solid #6ee7b7',
                borderRadius: '10px',
                padding: '12px 20px',
                color: '#065f46',
                fontSize: '14px',
                fontWeight: '500'
            }}>
                ✅ Student enrolled successfully!
            </div>


            <StudentCard student={student} />

            <button
                onClick={() => navigate('/')}
                style={{
                    padding: '10px 24px',
                    backgroundColor: 'transparent',
                    color: '#6366f1',
                    border: '2px solid #6366f1',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '15px',
                    fontWeight: '600'
                }}
            >
                ← Enroll Another Student
            </button>
        </div>
    )
}

const centerStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f3ff',
    fontFamily: '"Segoe UI", sans-serif',
}

export default StudentDetailPage;