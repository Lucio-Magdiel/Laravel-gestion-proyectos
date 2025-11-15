import React from 'react';

type ToastType = 'info' | 'success' | 'error';

export type ToastMessage = { id: string; message: string; type: ToastType };

const ToastContext = React.createContext<{
    push: (message: string, type?: ToastType) => void;
} | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = React.useState<ToastMessage[]>([]);

    function push(message: string, type: ToastType = 'info') {
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        const t = { id, message, type };
        setToasts((s) => [...s, t]);
        // auto remove after 3s
        setTimeout(() => {
            setToasts((s) => s.filter((x) => x.id !== id));
        }, 3000);
    }

    return (
        <ToastContext.Provider value={{ push }}>
            {children}
            <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
                {toasts.map((t) => (
                    <div key={t.id} className={`px-4 py-2 text-white rounded ${t.type === 'success' ? 'bg-green-600' : t.type === 'error' ? 'bg-red-600' : 'bg-neutral-800'}`} role="status">
                        {t.message}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const ctx = React.useContext(ToastContext);
    if (!ctx) throw new Error('useToast must be used inside a ToastProvider');
    return ctx;
}

export default ToastProvider;
