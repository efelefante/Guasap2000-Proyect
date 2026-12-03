import { createContext, useState } from "react"
import { initialContactState } from "../data/contactData"

export const ContactContext = createContext()

export function ContactContextProvider(props) {
    console.log("Contexto de contactos general activado")
    const [contacts, setContacts] = useState(initialContactState)

    function getContactById(contact_id) {
        for (const contact of contacts) {
            if (Number(contact.id) === Number(contact_id)) {
                return contact
            }
        }
        return null
    }

    function agregarMensaje(contact_id, contenido) {
        const textoLimpio = contenido.trim()
        if (!textoLimpio) return

        const horaActual = new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        })

        const nuevoMensaje = {
            autor: 'YO',
            contenido: textoLimpio,
            estado: 'RECIBIDO',
            fecha: `Hoy a las ${horaActual}`
        }

        setContacts((prevContacts) =>
            prevContacts.map((contact) => {
                if (Number(contact.id) === Number(contact_id)) {
                    return {
                        ...contact,
                        mensajes: [...contact.mensajes, nuevoMensaje]
                    }
                }
                return contact
            })
        )
    }

    const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        agregarMensaje: agregarMensaje
    }

    return (
        <ContactContext.Provider value={providerValues}>
            {props.children}
        </ContactContext.Provider>
    )
}