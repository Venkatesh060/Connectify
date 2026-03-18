import { useState } from "react";
import { useApp } from "../../context/AppContext";
import Modal from "../ui/Modal";
import { Input, Textarea } from "../ui/Input";
import Button from "../ui/Button";

export default function EditProfileModal({ isOpen, onClose }) {
  const { currentUser, updateProfile } = useApp();

  const [form, setForm] = useState({
    username: currentUser?.username || "",
    bio:      currentUser?.bio      || "",
    email:    currentUser?.email    || "",
  });

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = () => {
    if (!form.username.trim()) return;
    updateProfile({ ...currentUser, ...form });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Profile">
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Input label="Username"  name="username" value={form.username} onChange={handle} placeholder="your_handle" />
        <Input label="Email"     name="email"    value={form.email}    onChange={handle} placeholder="you@example.com" type="email" />
        <Textarea label="Bio"    name="bio"      value={form.bio}      onChange={(e) => setForm(f => ({ ...f, bio: e.target.value }))} placeholder="Tell the world about yourself…" rows={3} />
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "flex-end" }}>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button variant="primary" onClick={handleSave} disabled={!form.username.trim()}>
          Save Profile
        </Button>
      </div>
    </Modal>
  );
}
