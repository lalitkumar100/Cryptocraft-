import { Route, Routes } from "react-router-dom"
import EntryPage from "@/pages/entry.jsx"

function App() {
  return (
    <Routes>
      <Route path="/" element={<EntryPage />} />
    </Routes>
  )
}

export default App
