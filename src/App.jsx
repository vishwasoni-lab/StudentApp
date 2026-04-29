import { Routes, Route } from 'react-router-dom'
import StudentFormPage from './pages/StudentFormPage'
import StudentDetailPage from './pages/StudentDetailPage'
function App() {
  return (
    <Routes>
      <Route path="/" element={<StudentFormPage />}></Route>
      <Route path="/student/:id" element={<StudentDetailPage />}></Route>
    </Routes>
  );
}

export default App