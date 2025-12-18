import React, { useState, useEffect } from 'react';
import { Trash2, Edit2, Plus, Search, X } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

export default function EquipmentTracker() {
  const [equipment, setEquipment] = useState([]);
  const [filteredEquipment, setFilteredEquipment] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [formData, setFormData] = useState({
    name: '',
    type: 'Machine',
    status: 'Active',
    lastCleanedDate: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEquipment();
  }, []);

  useEffect(() => {
    filterAndSortEquipment();
  }, [equipment, searchTerm, sortConfig]);

  const fetchEquipment = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/equipment`);
      const data = await response.json();
      setEquipment(data);
    } catch (error) {
      alert('Error fetching equipment: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortEquipment = () => {
    let filtered = equipment.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aVal = a[sortConfig.key];
        let bVal = b[sortConfig.key];

        if (sortConfig.key === 'lastCleanedDate') {
          aVal = new Date(aVal);
          bVal = new Date(bVal);
        }

        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    setFilteredEquipment(filtered);
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.lastCleanedDate) newErrors.lastCleanedDate = 'Last cleaned date is required';
    
    const selectedDate = new Date(formData.lastCleanedDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate > today) newErrors.lastCleanedDate = 'Date cannot be in the future';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const url = editingId 
        ? `${API_URL}/equipment/${editingId}`
        : `${API_URL}/equipment`;
      
      const method = editingId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error('Failed to save equipment');

      await fetchEquipment();
      resetForm();
    } catch (error) {
      alert('Error saving equipment: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this equipment?')) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/equipment/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete equipment');

      await fetchEquipment();
    } catch (error) {
      alert('Error deleting equipment: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      type: item.type,
      status: item.status,
      lastCleanedDate: item.lastCleanedDate.split('T')[0]
    });
    setEditingId(item._id);
    setShowForm(true);
    setErrors({});
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'Machine',
      status: 'Active',
      lastCleanedDate: ''
    });
    setEditingId(null);
    setShowForm(false);
    setErrors({});
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '30px', borderRadius: '12px', marginBottom: '30px', color: 'white' }}>
        <h1 style={{ margin: '0 0 10px 0', fontSize: '32px' }}>Equipment Tracker</h1>
        <p style={{ margin: 0, opacity: 0.9 }}>Manage your equipment inventory efficiently</p>
      </div>

      <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: '1', minWidth: '250px' }}>
          <Search size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
          <input
            type="text"
            placeholder="Search equipment..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '12px 12px 12px 42px', 
              border: '2px solid #e0e0e0', 
              borderRadius: '8px',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          />
        </div>
        
        <button
          onClick={() => setShowForm(true)}
          disabled={loading}
          style={{
            padding: '12px 24px',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '600',
            opacity: loading ? 0.6 : 1
          }}
        >
          <Plus size={20} /> Add Equipment
        </button>
      </div>

      {showForm && (
        <div style={{ 
          background: 'white', 
          padding: '25px', 
          borderRadius: '12px', 
          marginBottom: '25px', 
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          border: '2px solid #667eea'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ margin: 0, fontSize: '20px' }}>
              {editingId ? 'Edit Equipment' : 'Add New Equipment'}
            </h2>
            <button
              onClick={resetForm}
              style={{ 
                background: 'transparent', 
                border: 'none', 
                cursor: 'pointer',
                padding: '5px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <X size={24} color="#666" />
            </button>
          </div>

          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '14px' }}>
                  Equipment Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: `2px solid ${errors.name ? '#ef4444' : '#e0e0e0'}`,
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                />
                {errors.name && <span style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.name}</span>}
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '14px' }}>
                  Type *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                >
                  <option>Machine</option>
                  <option>Vessel</option>
                  <option>Tank</option>
                  <option>Mixer</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '14px' }}>
                  Status *
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Under Maintenance</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '14px' }}>
                  Last Cleaned Date *
                </label>
                <input
                  type="date"
                  value={formData.lastCleanedDate}
                  onChange={(e) => setFormData({ ...formData, lastCleanedDate: e.target.value })}
                  max={new Date().toISOString().split('T')[0]}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: `2px solid ${errors.lastCleanedDate ? '#ef4444' : '#e0e0e0'}`,
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                />
                {errors.lastCleanedDate && <span style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px', display: 'block' }}>{errors.lastCleanedDate}</span>}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                onClick={handleSubmit}
                disabled={loading}
                style={{
                  padding: '12px 30px',
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  opacity: loading ? 0.6 : 1
                }}
              >
                {editingId ? 'Update' : 'Add'} Equipment
              </button>
              <button
                onClick={resetForm}
                disabled={loading}
                style={{
                  padding: '12px 30px',
                  background: '#6b7280',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  opacity: loading ? 0.6 : 1
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        {loading && !showForm ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>Loading...</div>
        ) : filteredEquipment.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
            {searchTerm ? 'No equipment found matching your search' : 'No equipment added yet'}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f9fafb', borderBottom: '2px solid #e5e7eb' }}>
                  <th onClick={() => handleSort('name')} style={{ padding: '16px', textAlign: 'left', fontWeight: '600', cursor: 'pointer', userSelect: 'none' }}>
                    Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </th>
                  <th onClick={() => handleSort('type')} style={{ padding: '16px', textAlign: 'left', fontWeight: '600', cursor: 'pointer', userSelect: 'none' }}>
                    Type {sortConfig.key === 'type' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </th>
                  <th onClick={() => handleSort('status')} style={{ padding: '16px', textAlign: 'left', fontWeight: '600', cursor: 'pointer', userSelect: 'none' }}>
                    Status {sortConfig.key === 'status' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </th>
                  <th onClick={() => handleSort('lastCleanedDate')} style={{ padding: '16px', textAlign: 'left', fontWeight: '600', cursor: 'pointer', userSelect: 'none' }}>
                    Last Cleaned {sortConfig.key === 'lastCleanedDate' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </th>
                  <th style={{ padding: '16px', textAlign: 'center', fontWeight: '600' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEquipment.map((item) => (
                  <tr key={item._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '16px' }}>{item.name}</td>
                    <td style={{ padding: '16px' }}>{item.type}</td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: '600',
                        background: item.status === 'Active' ? '#d1fae5' : item.status === 'Inactive' ? '#fee2e2' : '#fef3c7',
                        color: item.status === 'Active' ? '#065f46' : item.status === 'Inactive' ? '#991b1b' : '#92400e'
                      }}>
                        {item.status}
                      </span>
                    </td>
                    <td style={{ padding: '16px' }}>{new Date(item.lastCleanedDate).toLocaleDateString()}</td>
                    <td style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button
                          onClick={() => handleEdit(item)}
                          disabled={loading}
                          style={{
                            padding: '8px',
                            background: '#3b82f6',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            opacity: loading ? 0.6 : 1
                          }}
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          disabled={loading}
                          style={{
                            padding: '8px',
                            background: '#ef4444',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            opacity: loading ? 0.6 : 1
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div style={{ marginTop: '20px', padding: '15px', background: '#fef3c7', borderRadius: '8px', fontSize: '14px', color: '#92400e' }}>
        <strong>Note:</strong> Make sure your backend server is running on http://localhost:5000
      </div>
    </div>
  );
}