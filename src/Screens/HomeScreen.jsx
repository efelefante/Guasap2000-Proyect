import Sidebar from "../Components/Sidebar/Sidebar";

export default function HomeScreen() {
    return (
        <div className="app-layout">
            <Sidebar />
            <main className="empty-chat-panel">
                <h2>WhatsApp 2 Web</h2>
                <p>Selecciona un contacto de la lista para ver la conversación.</p>
            </main>
        </div>
    );
}