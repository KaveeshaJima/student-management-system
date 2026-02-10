import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [students, setStudents] = useState([])
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '' })
  const [editingId, setEditingId] = useState(null) // දැනට Edit කරන Student ගේ ID එක

  const fetchStudents = () => {
    axios.get('http://localhost:8080/api/students')
      .then(res => setStudents(res.data))
      .catch(err => console.error("Data ගේන්න බැහැ මචං:", err))
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  // Edit බටන් එක එබුවම Form එකට ඩේටා දාන හැටි
  const handleEdit = (student) => {
    setEditingId(student.id)
    setFormData({ 
      firstName: student.firstName, 
      lastName: student.lastName, 
      email: student.email 
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingId) {
      // UPDATE කරනවා නම් (PUT Request)
      axios.put(`http://localhost:8080/api/students/${editingId}`, formData)
        .then(() => {
          alert("Student Update වුණා! ✨")
          resetForm()
          fetchStudents()
        })
    } else {
      // අලුතින් ADD කරනවා නම් (POST Request)
      axios.post('http://localhost:8080/api/students', formData)
        .then(() => {
          alert("Student ඇඩ් වුණා! ✅")
          resetForm()
          fetchStudents()
        })
    }
  }

  const resetForm = () => {
    setFormData({ firstName: '', lastName: '', email: '' })
    setEditingId(null)
  }

  const deleteStudent = (id) => {
    if(window.confirm("මූව අයින් කරන්නමද ඕනේ?")) {
      axios.delete(`http://localhost:8080/api/students/${id}`)
        .then(() => fetchStudents())
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-10">
        
        <h1 className="text-4xl font-black text-center text-blue-700 uppercase tracking-widest">
          Student Management System
        </h1>

        {/* --- FORM SECTION --- */}
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-blue-100 transition-all">
          <h2 className="text-xl font-bold mb-4 text-slate-700">
            {editingId ? "Update Student" : "Add New Student"}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input 
              type="text" placeholder="First Name" 
              className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
              value={formData.firstName}
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
              required
            />
            <input 
              type="text" placeholder="Last Name" 
              className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
              value={formData.lastName}
              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
              required
            />
            <input 
              type="email" placeholder="Email Address" 
              className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            <div className="md:col-span-3 flex gap-2">
              <button type="submit" className={`flex-1 ${editingId ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-600 hover:bg-blue-800'} text-white font-bold py-3 rounded-xl transition-all shadow-lg`}>
                {editingId ? "Update Student 🛠️" : "Save Student 🚀"}
              </button>
              {editingId && (
                <button onClick={resetForm} className="bg-slate-500 text-white px-6 rounded-xl font-bold hover:bg-slate-600">Cancel</button>
              )}
            </div>
          </form>
        </div>

        {/* --- TABLE SECTION --- */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
          <table className="w-full text-left">
            <thead className="bg-slate-800 text-white">
              <tr>
                <th className="p-4 font-bold uppercase text-sm text-center">ID</th>
                <th className="p-4 font-bold uppercase text-sm">Full Name</th>
                <th className="p-4 font-bold uppercase text-sm">Email</th>
                <th className="p-4 font-bold uppercase text-sm text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map(s => (
                <tr key={s.id} className="hover:bg-blue-50 transition-colors">
                  <td className="p-4 text-blue-600 font-bold text-center">#{s.id}</td>
                  <td className="p-4 font-medium text-slate-700">{s.firstName} {s.lastName}</td>
                  <td className="p-4 text-slate-500">{s.email}</td>
                  <td className="p-4 text-center space-x-2">
                    <button onClick={() => handleEdit(s)} className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg font-bold hover:bg-blue-600 hover:text-white transition-all">Edit</button>
                    <button onClick={() => deleteStudent(s.id)} className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-600 hover:text-white transition-all">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}

export default App