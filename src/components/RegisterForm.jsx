import { useState } from "react";
import { usePostRegister } from "../hooks/usePostRegister";

export default function RegisterForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { mutate, isPending, isError } = usePostRegister();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => alert("Muvaffaqiyatli!"),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Ism" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="password" type="password" placeholder="Parol" value={form.password} onChange={handleChange} />
      <button disabled={isPending}>
        {isPending ? "Yuborilmoqda..." : "Ro'yxatdan o'tish"}
      </button>
      {isError && <p>Xatolik yuz berdi</p>}
    </form>
  );
}