import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { Link } from 'react-router'

export default function ContactList() {
    const result = useContext(ContactContext)
    const contacts = result.contacts

    if (contacts.length === 0) {
        return <span>No hay contactos agregados</span>
    }

    const contactListJSX = []

    for (const contact of contacts) {
        const ultimo_mensaje =
            contact.mensajes?.length > 0
                ? contact.mensajes[contact.mensajes.length - 1].contenido
                : "Sin mensajes aún"

        contactListJSX.push(
            <Link key={contact.id} to={'/contact/' + contact.id}>
                <h2>{contact.nombre}</h2>
                <p>{ultimo_mensaje}</p>
                <div>{contact.ultima_conexion}</div>
            </Link>
        )
    }

    return (
        <div>
            {contactListJSX}
        </div>
    )
}