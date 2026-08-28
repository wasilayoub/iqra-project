import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Upload, Layers, CheckCircle2, Star } from 'lucide-react';
import { getProjects, createProject, updateProject, deleteProject, uploadFile } from '../../services/api';
import { Project } from '../../types';

export const ManageProjects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  const fetchProjectsList = async () => {
    try {
      const data = await getProjects();
      setProjects(data);
    } catch (err) {
      console.error('Failed to load projects:', err);
    }
  };

  useEffect(() => {
    fetchProjectsList();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      try {
        const url = await uploadFile(e.target.files[0]);
        setEditingProject((prev) => ({ ...prev, image_url: url }));
      } catch (err) {
        console.error('Photo upload failed:', err);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.title) return;

    setLoading(true);
    try {
      if (isNew) {
        await createProject(editingProject);
        setFeedback('Project created successfully!');
      } else {
        await updateProject(editingProject.id!, editingProject);
        setFeedback('Project updated successfully!');
      }
      setEditingProject(null);
      setIsNew(false);
      fetchProjectsList();
      setTimeout(() => setFeedback(''), 3000);
    } catch (err) {
      console.error('Failed to save project:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteProject(id);
        fetchProjectsList();
      } catch (err) {
        console.error('Failed to delete project:', err);
      }
    }
  };

  const categories = [
    'Education',
    'Environment',
    'Youth Development',
    'Women Empowerment',
    'Community Service',
    'Health Awareness',
    'Skill Development',
    'Social Awareness',
    'Other'
  ];

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Manage Projects</h1>
          <p className="text-xs text-slate-400 mt-1">
            Add, update, or feature community and youth empowerment projects.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingProject({
              title: '',
              slug: '',
              category: 'Education',
              image_url: '',
              gallery_urls: '[]',
              date: '2026 - Present',
              location: 'London, UK',
              description: '',
              objective: '',
              volunteers_count: 50,
              beneficiaries_count: 500,
              results_impact: '',
              video_url: '',
              status: 'Active',
              featured: 1
            });
            setIsNew(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" /> Add New Project
        </button>
      </div>

      {feedback && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" /> {feedback}
        </div>
      )}

      {/* Editor Modal/Form */}
      {editingProject && (
        <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-white">
              {isNew ? 'Create New Project' : `Edit: ${editingProject.title}`}
            </h3>
            <button
              onClick={() => {
                setEditingProject(null);
                setIsNew(false);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-300 mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={editingProject.title || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Category</label>
                <select
                  value={editingProject.category || 'Education'}
                  onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Cover Image */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Cover Image URL / Upload</label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={editingProject.image_url || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, image_url: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
                <label className="cursor-pointer px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 shrink-0">
                  <Upload className="w-4 h-4 text-teal-400" />
                  <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Location</label>
                <input
                  type="text"
                  value={editingProject.location || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Date / Duration</label>
                <input
                  type="text"
                  value={editingProject.date || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, date: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Volunteers Count</label>
                <input
                  type="number"
                  value={editingProject.volunteers_count || 0}
                  onChange={(e) => setEditingProject({ ...editingProject, volunteers_count: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Beneficiaries</label>
                <input
                  type="number"
                  value={editingProject.beneficiaries_count || 0}
                  onChange={(e) => setEditingProject({ ...editingProject, beneficiaries_count: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Description</label>
              <textarea
                rows={3}
                value={editingProject.description || ''}
                onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Project Objective</label>
              <textarea
                rows={2}
                value={editingProject.objective || ''}
                onChange={(e) => setEditingProject({ ...editingProject, objective: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Results & Impact Outcome</label>
              <textarea
                rows={2}
                value={editingProject.results_impact || ''}
                onChange={(e) => setEditingProject({ ...editingProject, results_impact: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            <div className="flex items-center gap-6 pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-300">
                <input
                  type="checkbox"
                  checked={!!editingProject.featured}
                  onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked ? 1 : 0 })}
                  className="rounded text-teal-600 focus:ring-teal-500"
                />
                <span>Feature on Homepage</span>
              </label>

              <div className="flex items-center gap-2">
                <label className="text-xs font-bold text-slate-300">Status:</label>
                <select
                  value={editingProject.status || 'Active'}
                  onChange={(e) => setEditingProject({ ...editingProject, status: e.target.value })}
                  className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-white text-xs"
                >
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="Upcoming">Upcoming</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Project
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects List */}
      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-slate-950 rounded-2xl p-5 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={project.image_url}
                alt={project.title}
                className="w-16 h-12 rounded-xl object-cover shrink-0 border border-slate-700"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-[10px] font-bold">
                    {project.category}
                  </span>
                  {project.featured === 1 && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 fill-amber-300" /> Featured
                    </span>
                  )}
                  <span className="text-slate-500 text-xs">• {project.status}</span>
                </div>
                <h4 className="text-sm font-bold text-white mt-0.5">{project.title}</h4>
                <p className="text-xs text-slate-400">{project.beneficiaries_count}+ Beneficiaries • {project.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={() => {
                  setEditingProject(project);
                  setIsNew(false);
                }}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-teal-400"
                title="Edit Project"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(project.id!)}
                className="p-2 rounded-xl bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                title="Delete Project"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
