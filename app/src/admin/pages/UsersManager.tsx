import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { Plus, Trash2, Shield } from 'lucide-react';

interface User {
  id: number;
  username: string;
  role: string;
  created_at: string;
}

export default function UsersManager() {
  const [users, setUsers] = useState<User[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ username: '', password: '', role: 'admin' });
  const [saving, setSaving] = useState(false);

  const load = () => {
    api.getUsers().then(setUsers).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.createUser(form);
      setModalOpen(false);
      setForm({ username: '', password: '', role: 'admin' });
      load();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Remove this team member?')) return;
    try {
      await api.deleteUser(id);
      load();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-h2 text-pure-white">Team Members</h2>
          <p className="font-body-lg text-pure-white/50 mt-1">Manage who can access the admin dashboard</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-blood-red text-pure-white font-caption px-4 py-2.5 hover:bg-blood-red/90 transition-colors"
        >
          <Plus size={16} />
          Add Member
        </button>
      </div>

      <div className="bg-[#111] border border-pure-white/10 rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[500px]">
          <thead>
            <tr className="border-b border-pure-white/10">
              <th className="px-5 py-3 font-caption text-xs text-pure-white/40 uppercase">User</th>
              <th className="px-5 py-3 font-caption text-xs text-pure-white/40 uppercase">Role</th>
              <th className="px-5 py-3 font-caption text-xs text-pure-white/40 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-pure-white/5 hover:bg-pure-white/5 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blood-red/10 flex items-center justify-center">
                      <span className="font-caption text-blood-red text-xs uppercase">
                        {user.username[0]}
                      </span>
                    </div>
                    <span className="font-caption text-pure-white text-sm">{user.username}</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-caption uppercase tracking-wider rounded-sm ${
                    user.role === 'super_admin'
                      ? 'bg-blood-red/10 text-blood-red'
                      : 'bg-pure-white/10 text-pure-white/60'
                  }`}>
                    <Shield size={10} />
                    {user.role.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="p-1.5 text-pure-white/40 hover:text-blood-red transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={3} className="px-5 py-8 text-center font-caption text-pure-white/40 text-sm">
                  No team members found.
                </td>
              </tr>
            )}
          </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#111] border border-pure-white/10 w-full max-w-sm rounded-sm">
            <div className="p-6 border-b border-pure-white/10">
              <h3 className="font-h3 text-pure-white">Add Team Member</h3>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block font-caption text-xs text-pure-white/50 mb-1.5 uppercase">Username</label>
                <input
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  className="w-full bg-warm-white/5 border border-pure-white/10 px-3 py-2 text-sm text-pure-white focus:border-blood-red focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block font-caption text-xs text-pure-white/50 mb-1.5 uppercase">Password</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full bg-warm-white/5 border border-pure-white/10 px-3 py-2 text-sm text-pure-white focus:border-blood-red focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block font-caption text-xs text-pure-white/50 mb-1.5 uppercase">Role</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full bg-warm-white/5 border border-pure-white/10 px-3 py-2 text-sm text-pure-white focus:border-blood-red focus:outline-none"
                >
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 font-caption text-sm text-pure-white/60 hover:text-pure-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2 bg-blood-red text-pure-white font-caption text-sm hover:bg-blood-red/90 transition-colors disabled:opacity-50"
                >
                  {saving ? 'Adding...' : 'Add Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
