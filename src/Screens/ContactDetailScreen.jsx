import React, { useContext, useState } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'

export default function ContactDetailScreen() {
    const { contact_selected, handleSendMessage } = useContext(ContactDetailContext)
    const [mensaje, setMensaje] = useState('')

    if (!contact_selected) {
        return <div>Contacto no encontrado</div>
    }

    function handleSubmit(e) {
        e.preventDefault()
        if (!mensaje.trim()) return

        handleSendMessage(mensaje)
        setMensaje('')
    }

    return (
        <section className="chat-panel">
            <header>
                <Link to="/">← Contactos</Link>
                <h2>{contact_selected.nombre}</h2>
                <p>Última conexión: {contact_selected.ultima_conexion}</p>
            </header>

            <div className="messages-list">
                {contact_selected.mensajes.map((msg, index) => {
                    const esMio = msg.autor === 'YO'
                    return (
                        <div
                            key={index}
                            className={`message-bubble ${esMio ? 'message-bubble--mine' : ''}`}
                        >
                            <strong>{msg.autor}:</strong> {msg.contenido}
                            <span className="message-meta">
                                {msg.fecha} · {msg.estado}
                            </span>
                        </div>
                    )
                })}
            </div>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Escribe un mensaje..."
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    aria-label="Escribe un mensaje"
                />
                <button type="submit">Enviar</button>
            </form>
        </section>
    )
}