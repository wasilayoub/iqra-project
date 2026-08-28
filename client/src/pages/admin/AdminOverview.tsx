import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  UserPlus,
  MessageSquare,
  Layers,
  Calendar,
  Newspaper,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles
} from 'lucide-react';
import { getAdminOverview } from '../../services/api';

export const AdminOverview: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await getAdminOverview();
        setData(res);
      } catch (err) {
        console.error('Failed to load admin overview:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOverview();
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400">
        <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-xs">Loading admin metrics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Dashboard Overview</h1>
          <p className="text-xs text-slate-400 mt-1">
            Live metrics, incoming applications, and quick management controls.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            System Live & Connected
          </span>
        </div>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Volunteers */}
        <Link
          to="/admin/volunteers"
          className="bg-slate-950 rounded-2xl p-6 border border-slate-800 hover:border-teal-500/50 shadow-sm transition space-y-3 block group"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            {data?.volunteers?.pending > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold">
                {data.volunteers.pending} Pending
              </span>
            )}
          </div>
          <div>
            <span className="text-2xl font-black text-white">{data?.volunteers?.total || 0}</span>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Volunteer Applicants</h4>
          </div>
        </Link>

        {/* Members */}
        <Link
          to="/admin/members"
          className="bg-slate-950 rounded-2xl p-6 border border-slate-800 hover:border-teal-500/50 shadow-sm transition space-y-3 block group"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </div>
            {data?.members?.pending > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold">
                {data.members.pending} Pending
              </span>
            )}
          </div>
          <div>
            <span className="text-2xl font-black text-white">{data?.members?.total || 0}</span>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Membership Applications</h4>
          </div>
        </Link>

        {/* Inquiries */}
        <Link
          to="/admin/messages"
          className="bg-slate-950 rounded-2xl p-6 border border-slate-800 hover:border-teal-500/50 shadow-sm transition space-y-3 block group"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            {data?.messages?.unread > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-extrabold">
                {data.messages.unread} Unread
              </span>
            )}
          </div>
          <div>
            <span className="text-2xl font-black text-white">{data?.messages?.total || 0}</span>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contact Inquiries</h4>
          </div>
        </Link>

        {/* Active Projects */}
        <Link
          to="/admin/projects"
          className="bg-slate-950 rounded-2xl p-6 border border-slate-800 hover:border-teal-500/50 shadow-sm transition space-y-3 block group"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-black text-white">{data?.projects || 0}</span>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Projects</h4>
          </div>
        </Link>
      </div>

      {/* Tables: Recent Volunteers & Recent Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Volunteers */}
        <div className="bg-slate-950 rounded-3xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-teal-400" />
              <span>Recent Volunteer Applications</span>
            </h3>
            <Link to="/admin/volunteers" className="text-xs text-teal-400 hover:underline">
              View All →
            </Link>
          </div>

          {data?.recentVolunteers?.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No applications received yet.</p>
          ) : (
            <div className="space-y-2">
              {data?.recentVolunteers?.map((vol: any) => (
                <div
                  key={vol.id}
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-white block">{vol.full_name}</span>
                    <span className="text-slate-400 text-[11px]">{vol.volunteer_category} • {vol.email}</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      vol.status === 'pending'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-emerald-500/20 text-emerald-300'
                    }`}
                  >
                    {vol.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Contact Messages */}
        <div className="bg-slate-950 rounded-3xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-400" />
              <span>Recent Inquiries</span>
            </h3>
            <Link to="/admin/messages" className="text-xs text-blue-400 hover:underline">
              View All →
            </Link>
          </div>

          {data?.recentMessages?.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No inquiries received yet.</p>
          ) : (
            <div className="space-y-2">
              {data?.recentMessages?.map((msg: any) => (
                <div
                  key={msg.id}
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-white block">{msg.name}</span>
                    <span className="text-slate-400 text-[11px] truncate max-w-xs block">{msg.subject}</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      msg.status === 'unread'
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {msg.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
