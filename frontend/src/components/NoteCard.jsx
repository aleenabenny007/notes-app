import { FaEdit, FaTrash } from "react-icons/fa";
export default function ({ note, onEdit, onDelete }) {
    return <div className="card">
        <h3>{note.title}</h3>
        <p>{note.content}</p>
        <div className="actions">
            <button onClick={() => onEdit(note)}><FaEdit /></button>
            <button className="danger" onClick={() => onDelete(note.id)}><FaTrash /></button>
        </div>
    </div>
}