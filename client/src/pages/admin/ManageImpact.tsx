import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, TrendingUp, CheckCircle2 } from 'lucide-react';
import { getImpactStats, updateImpactStat, createImpactStat, deleteImpactStat } from '../../services/api';
import { useOrg } from '../../context/OrgContext';
import { ImpactStat } from '../../types';

export const ManageImpact: React.FC = () => {
  const { impactStats, refreshStats } = useOrg();
  const [stats, setStats] = useState<ImpactStat[]>([]);
  const [editingStat, setEditingStat] = useState<Partial<ImpactStat> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    setStats(impactStats);
  }, [impactStats]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStat?.label || editingStat.numeric_value === undefined) return;

    setLoading(true);
    try {
      if (isNew) {
        await createImpactStat(editingStat);
        setFeedback('Impact stat created successfully!');
      } else {
        await updateImpactStat(editingStat.id!, editingStat);
        setFeedback('Impact stat updated successfully!');
      }
      await refreshStats();
      setEditingStat(null);
      setIsNew(false);
      setTimeout(() => setFeedback(''), 3000);
    } catch (err) {
      console.error('Failed to save stat:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Delete this impact statistic?')) {
      try {
        await deleteImpactStat(id);
        await refreshStats();
      } catch (err) {
        console.error('Failed to delete stat:', err);
      }
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Impact Statistics</h1>
          <p className="text-xs text-slate-400 mt-1">
            Update metrics and animated numbers displayed on the homepage and impact dashboard.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingStat({
              stat_key: `custom_stat_${Date.now()}`,
              label: '',
              value: '1,000+',
              numeric_value: 1000,
              prefix: '',
              suffix: '+',
              icon: 'Users',
              description: '',
              order_index: stats.length + 1
            });
            setIsNew(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" /> Add Metric
        </button>
      </div>

      {feedback && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" /> {feedback}
        </div>
      )}

      {/* Editor Modal/Form */}
      {editingStat && (
        <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-white">
              {isNew ? 'Create New Impact Metric' : `Edit: ${editingStat.label}`}
            </h3>
            <button
              onClick={() => {
                setEditingStat(null);
                setIsNew(false);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Metric Label *</label>
                <input
                  type="text"
                  required
                  value={editingStat.label || ''}
                  onChange={(e) => setEditingStat({ ...editingStat, label: e.target.value })}
                  placeholder="e.g. Youth Reached"
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Numeric Value (For Counter) *</label>
                <input
                  type="number"
                  required
                  value={editingStat.numeric_value || 0}
                  onChange={(e) => setEditingStat({ ...editingStat, numeric_value: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Suffix (e.g. +, %)</label>
                <input
                  type="text"
                  value={editingStat.suffix || ''}
                  onChange={(e) => setEditingStat({ ...editingStat, suffix: e.target.value })}
                  placeholder="+"
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Description / Subtitle</label>
              <input
                type="text"
                value={editingStat.description || ''}
                onChange={(e) => setEditingStat({ ...editingStat, description: e.target.value })}
                placeholder="Empowered through mentorship & workshops"
                className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingStat(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Metric
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="bg-slate-950 rounded-2xl p-5 border border-slate-800 flex items-center justify-between gap-4"
          >
            <div>
              <span className="text-2xl font-black text-teal-400">
                {stat.numeric_value.toLocaleString()}{stat.suffix}
              </span>
              <h4 className="text-sm font-bold text-white mt-0.5">{stat.label}</h4>
              <p className="text-xs text-slate-400 mt-1 line-clamp-1">{stat.description}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  setEditingStat(stat);
                  setIsNew(false);
                }}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-teal-400"
                title="Edit Metric"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(stat.id!)}
                className="p-2 rounded-xl bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                title="Delete Metric"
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
