import React, { useEffect, useState } from 'react';
import { MessageSquare, Trash2, CheckCircle2, Mail, Phone, Clock, Search, Eye } from 'lucide-react';
import { getContactMessages, updateContactMessageStatus, deleteContactMessage } from '../../services/api';
import { ContactMessage } from '../../types';

export const ManageMessages: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  const fetchMessagesList = async () => {
    setLoading(true);
    try {
      const data = await getContactMessages({
        status: statusFilter !== 'all' ? statusFilter : undefined
      });
      setMessages(data);
    } catch (err) {
      console.error('Failed to load contact messages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessagesList();
  }, [statusFilter]);

  const handleToggleStatus = async (msg: ContactMessage, newStatus: 'read' | 'replied' | 'unread') => {
    try {
      await updateContactMessageStatus(msg.id!, newStatus);
      if (selectedMessage && selectedMessage.id === msg.id) {
        setSelectedMessage({ ...selectedMessage, status: newStatus });
      }
      fetchMessagesList();
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Delete this message?')) {
      try {
        await deleteContactMessage(id);
        if (selectedMessage?.id === id) setSelectedMessage(null);
        fetchMessagesList();
      } catch (err) {
        console.error('Failed to delete message:', err);
      }
    }
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Contact Inquiries</h1>
          <p className="text-xs text-slate-400 mt-1">
            Read messages received through the public contact form and manage response status.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {['all', 'unread', 'read', 'replied'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                statusFilter === st
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400">
          <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs">Loading inquiries...</p>
        </div>
      ) : messages.length === 0 ? (
        <div className="py-20 text-center text-slate-500 bg-slate-950 rounded-3xl border border-slate-800 p-12">
          <MessageSquare className="w-12 h-12 mx-auto text-slate-700 mb-3" />
          <h3 className="text-base font-bold text-slate-300">No inquiries found in this category</h3>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`bg-slate-950 rounded-2xl p-6 border transition ${
                msg.status === 'unread' ? 'border-teal-500/50 bg-slate-950/90' : 'border-slate-800'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-white">{msg.name}</h4>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      msg.status === 'unread'
                        ? 'bg-rose-500/20 text-rose-300'
                        : msg.status === 'replied'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {msg.status}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500">{msg.created_at}</span>
              </div>

              <div className="pt-3 space-y-2">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                  <span className="text-teal-400 font-bold">Subject: {msg.subject}</span>
                  <span>•</span>
                  <span>Email: <a href={`mailto:${msg.email}`} className="text-slate-300 hover:underline">{msg.email}</a></span>
                  {msg.phone && (
                    <>
                      <span>•</span>
                      <span>Phone: <a href={`tel:${msg.phone}`} className="text-slate-300 hover:underline">{msg.phone}</a></span>
                    </>
                  )}
                </div>

                <p className="text-xs text-slate-300 bg-slate-900/60 p-4 rounded-xl border border-slate-800 whitespace-pre-line leading-relaxed">
                  {msg.message}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleStatus(msg, msg.status === 'unread' ? 'read' : 'unread')}
                    className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold"
                  >
                    Mark as {msg.status === 'unread' ? 'Read' : 'Unread'}
                  </button>
                  <button
                    onClick={() => handleToggleStatus(msg, 'replied')}
                    className="px-3 py-1 rounded-lg bg-emerald-950/60 hover:bg-emerald-900 text-emerald-300 text-xs font-semibold"
                  >
                    Mark as Replied
                  </button>
                </div>

                <button
                  onClick={() => handleDelete(msg.id!)}
                  className="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
