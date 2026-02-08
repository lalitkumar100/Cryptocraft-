import { Route, Routes } from "react-router-dom"
import EntryPage from "@/pages/entry.jsx"
import Steganography from "@/pages/Steganography.jsx"

function App() {
  return (
    <Routes>
      <Route path="/" element={<EntryPage />} />
      <Route path="/steganography" element={<Steganography />} />
    </Routes>
  )
}

export default App
