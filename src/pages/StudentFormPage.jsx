import { useNavigate } from 'react-router-dom'
import StudentForm from '../components/StudentForm'
import { useStudent } from '../hooks/useStudent'

function StudentFormPage(){
    const navigate = useNavigate();
    const { loading, addStudent } = useStudent();

    const handleSubmit = async (formData) => {
        const newStudent = await addStudent(formData);

        navigate(`/student/${newStudent.id}`)
    }

    return(
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#f5f3ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            fontFamily: '"Segoe UI", sans-serif'
        }}>
            <div style={{
                backgroundColor: '#fff',
                borderRadius: '20px',
                padding: '40px',
                width: '100%',
                maxWidth: '480px',
                boxShadow: '0 8px 40px rgba(99,102,241,0.12)'
            }}>

                <div style={{marginBottom: '32px'}}>
                    <div style={{fontSize: '32px',marginBottom: '8px'}}>🎓</div>
                    <h1 style={{ margin: '0 0 8px', fontSize: '24px', color: '#111827', fontWeight: '700' }}>
                        Student Enrollment
                    </h1>
                    <p style={{ margin: 0, color: '#6b7280', fontSize: '14px' }}>
                        Fill in the details below to register a new student.
                    </p>
                </div>

                <StudentForm onSubmit={handleSubmit} loading={loading}/>
            </div>

        </div>
    )
}

export default StudentFormPage;