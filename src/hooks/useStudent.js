import { useState,useEffect, use } from 'react'

const STORAGE_KEY = 'student_data';

function loadStudents(){
    const stored = localStorage.getItem(STORAGE_KEY);

    return stored ? JSON.parse(stored) : [];
}
    
function saveStudents(students){
    localStorage.setItem(STORAGE_KEY,JSON.stringify(students));
}

export function useStudent(){
    
    const [students,setStudents] = useState(loadStudents);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        saveStudents(students);
    },[students]);

    const addStudent = (formData) => {

        return new Promise((resolve) => {
            setLoading(true);

            setTimeout(()=> {
                const newStudent = {
                    id: Date.now().toString(),
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    course: formData.course.trim(),
                    enrolledAt: new Date().toLocaleDateString()
                }

                setStudents((prev) => [...prev,newStudent]);
                setLoading(false);

                resolve(newStudent);
            },1500)
        })
    }

    const getStudentById = (id) => {
        const found = students.find((s) => s.id === id);

        if(!found){
            return null;
        }
        return found;
    }

    return {students,loading,addStudent,getStudentById}
}