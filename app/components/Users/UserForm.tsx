'use client';

import { useState } from "react";
import { Input } from "../ui/input";

type Props = {
  mode: "register" | 'create' | "edit";
  initialValues?: {
    id?: string;
    name?: string;
    email?: string;
  };
  onSuccess?: () => void;
}

export default function UserForm({
  mode,
  initialValues,
  onSuccess
}: Props) {
  const [name, setName] = useState(initialValues?.name ?? '');
  const [email, setEmail] = useState(initialValues?.email ?? '');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    try {
      setLoading(true)
      let url = '/api/users';
      let method: "POST" | "PUT" = 'POST';

      if (mode == 'edit' && initialValues?.id) {
        url = `/api/users/${initialValues.id}`;
        method = 'PUT';
      }

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      })
      const data = await res.json();
      if (onSuccess) onSuccess();
    } catch (e) {
      console.log(`Error Create User, ${e}`);
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="space-y-4">
      <Input
        label={'Name'}
        defaultValue={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        label={'Email'}
        defaultValue={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {mode !== 'edit' && (
        <Input
          label={'Password'}
          defaultValue={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      )}
      <button
        onClick={handleSave}
        disabled={loading}
        className="mt-2 px-4 py-2 bg-green-500 text-white rounded-lg"
      >{loading ? 'Saving...' : 'Save'}</button>
    </div>
  )
}