import { useState } from 'react'
import InputFeild from './InputFeild'
import Loader from './Loader'

function StudentForm({ onSubmit, loading }) {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        course: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }))
        }
    }

    const validate = () => {
        const newErrors = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Enter a valid email address';
        }

        if (!formData.course.trim()) {
            newErrors.course = 'Course is required';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) return;

        onSubmit(formData);
    }

    if (loading) {
        return <Loader message="Saving student data..." />
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <InputFeild
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                placeholder="e.g. Vishwa Soni"
            />

            <InputFeild
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="e.g. vishwa@example.com"
            />

            <InputFeild
                label="Course"
                name="course"
                value={formData.course}
                onChange={handleChange}
                error={errors.course}
                placeholder="e.g. Computer Science"
            />

            <button
                type="submit"
                disabled={loading}
                style={{
                    width: '100%',
                    padding: '12px',
                    backgroundColor: loading ? '#a5b4fc' : '#6366f1',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'background-color 0.2s',
                    marginTop: '8px'
                }}
            >
                Enroll Student →
            </button>
        </form>
    )
}

export default StudentForm;