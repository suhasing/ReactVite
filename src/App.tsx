import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import { routes } from './route'


function App() {
  return (
    <>
    <Routes>
      {routes.map(({ path, component: Component }) => (
        <>
        <Route key={path} path={path} element={<Component />} />
        </>
      ))}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
    
    </>
  )
}

export default App
