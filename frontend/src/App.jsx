import { useEffect, useMemo, useState } from "react"; import axios from "axios"; import { FaPlus } from "react-icons/fa"; import NoteCard from "./components/NoteCard"; import NoteForm from "./components/NoteForm";

const API = `${import.meta.env.VITE_API_URL}/notes`;

export default function App() {
    const [n, setN] = useState([]); const [e, setE] = useState(null); const [s, setS] = useState("");
    const load = () => axios.get(API).then(r => setN(r.data)); useEffect(load, []);
    const save = async (d) => { e ? await axios.put(`${API}/${e.id}`, d) : await axios.post(API, d); setE(null); load(); }
    const del = async (id) => { if (confirm("Delete this note?")) { await axios.delete(`${API}/${id}`); load(); } }
    const f = useMemo(() => n.filter(x => [x.title, x.content].some(v => v.toLowerCase().includes(s.trim().toLowerCase()))), [n, s]);
    return <div className="app"><header><h1>Notes</h1><input placeholder="Search notes..." value={s} onChange={i => setS(i.target.value)} /></header><NoteForm editing={e} onSave={save} />
        <div className="grid">{f.length ? f.map(x => <NoteCard key={x.id} note={x} onEdit={setE} onDelete={del} />) : <div className="empty">No matching notes.</div>}</div><button className="fab" onClick={() => document.querySelector("form").scrollIntoView({ behavior: "smooth" })}><FaPlus /></button></div>
}