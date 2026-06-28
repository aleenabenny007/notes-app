import { useEffect, useState } from "react";
export default function ({ editing, onSave }) {
    const [t, setT] = useState(""), [c, setC] = useState("");
    useEffect(() => { setT(editing?.title || ""); setC(editing?.content || "") }, [editing]);
    return <form onSubmit={e => { e.preventDefault(); onSave({ title: t, content: c }); setT(""); setC(""); }}>
        <input value={t} onChange={e => setT(e.target.value)} placeholder="Title" required />
        <textarea value={c} onChange={e => setC(e.target.value)} placeholder="Write your note..." required />
        <button>{editing ? "Update" : "Add"} Note</button></form>
}