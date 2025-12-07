import { useState, useEffect } from 'react';

// API Base URL - change this to your backend URL
const API_URL = 'http://localhost:5000/api';

function App() {
  const [cases, setCases] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    case_number: '',
    title: '',
    description: '',
    status: 'Open',
    priority: 'Medium',
    lead_investigator: '',
    location: '',
    date_reported: ''
  });

  // Fetch all cases when component loads
  useEffect(() => {
    fetchCases();
  }, []);

  // READ: Fetch all cases
  const fetchCases = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/cases`);
      const data = await response.json();
      setCases(data);
    } catch (error) {
      alert('Error fetching cases: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // CREATE: Add new case
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/cases`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        alert('Case created successfully!');
        setShowForm(false);
        resetForm();
        fetchCases();
      }
    } catch (error) {
      alert('Error creating case: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // UPDATE: Edit case
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/cases/${selectedCase.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        alert('Case updated successfully!');
        setSelectedCase(null);
        resetForm();
        fetchCases();
      }
    } catch (error) {
      alert('Error updating case: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // DELETE: Remove case
  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this case?')) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/cases/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        alert('Case deleted successfully!');
        fetchCases();
      }
    } catch (error) {
      alert('Error deleting case: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // View case details
  const viewCase = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/cases/${id}`);
      const data = await response.json();
      setSelectedCase(data);
      setFormData({
        case_number: data.case_number,
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority,
        lead_investigator: data.lead_investigator,
        location: data.location,
        date_reported: data.date_reported?.split('T')[0] || ''
      });
    } catch (error) {
      alert('Error fetching case details: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      case_number: '',
      title: '',
      description: '',
      status: 'Open',
      priority: 'Medium',
      lead_investigator: '',
      location: '',
      date_reported: ''
    });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getPriorityColor = (priority) => {
    const colors = {
      Low: 'bg-green-100 text-green-800',
      Medium: 'bg-yellow-100 text-yellow-800',
      High: 'bg-orange-100 text-orange-800',
      Critical: 'bg-red-100 text-red-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Open': 'bg-blue-100 text-blue-800',
      'Under Investigation': 'bg-purple-100 text-purple-800',
      'Closed': 'bg-gray-100 text-gray-800',
      'Cold Case': 'bg-slate-100 text-slate-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🔍</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Forensic Case Manager</h1>
                <p className="text-slate-400 text-sm">Digital Investigation System</p>
              </div>
            </div>
            <button
              onClick={() => {
                setShowForm(true);
                setSelectedCase(null);
                resetForm();
              }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
            >
              + New Case
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-slate-800 p-6 rounded-lg shadow-xl">
              <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
              <p className="text-white mt-4">Loading...</p>
            </div>
          </div>
        )}

        {/* Form Modal */}
        {(showForm || selectedCase) && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4 overflow-y-auto">
            <div className="bg-slate-800 rounded-xl shadow-2xl max-w-3xl w-full my-8">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-t-xl">
                <h2 className="text-2xl font-bold text-white">
                  {selectedCase ? 'Edit Case' : 'Create New Case'}
                </h2>
              </div>
              
              <form onSubmit={selectedCase ? handleUpdate : handleSubmit} className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-2 font-medium">Case Number *</label>
                    <input
                      type="text"
                      name="case_number"
                      value={formData.case_number}
                      onChange={handleInputChange}
                      className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                      disabled={selectedCase}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-slate-300 mb-2 font-medium">Date Reported *</label>
                    <input
                      type="date"
                      name="date_reported"
                      value={formData.date_reported}
                      onChange={handleInputChange}
                      className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-medium">Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-medium">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-2 font-medium">Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Open</option>
                      <option>Under Investigation</option>
                      <option>Closed</option>
                      <option>Cold Case</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-2 font-medium">Priority</label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleInputChange}
                      className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                      <option>Critical</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-2 font-medium">Lead Investigator</label>
                    <input
                      type="text"
                      name="lead_investigator"
                      value={formData.lead_investigator}
                      onChange={handleInputChange}
                      className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-2 font-medium">Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all"
                  >
                    {selectedCase ? 'Update Case' : 'Create Case'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setSelectedCase(null);
                      resetForm();
                    }}
                    className="flex-1 bg-slate-700 text-white py-3 rounded-lg font-medium hover:bg-slate-600 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Cases Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((caseItem) => (
            <div key={caseItem.id} className="bg-slate-800 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-slate-700">
              <div className="bg-gradient-to-r from-slate-700 to-slate-600 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 text-sm font-mono">{caseItem.case_number}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${getPriorityColor(caseItem.priority)}`}>
                    {caseItem.priority}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{caseItem.title}</h3>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(caseItem.status)}`}>
                  {caseItem.status}
                </span>
              </div>
              
              <div className="p-4 space-y-3">
                <p className="text-slate-300 text-sm line-clamp-2">{caseItem.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span>👤</span>
                    <span>{caseItem.lead_investigator || 'Unassigned'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <span>📍</span>
                    <span>{caseItem.location || 'N/A'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <span>📅</span>
                    <span>{new Date(caseItem.date_reported).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-3">
                  <button
                    onClick={() => viewCase(caseItem.id)}
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-all"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(caseItem.id)}
                    className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {cases.length === 0 && !loading && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📂</div>
            <h3 className="text-2xl font-bold text-white mb-2">No Cases Found</h3>
            <p className="text-slate-400">Create your first forensic case to get started</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;