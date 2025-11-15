import React from 'react';

export default function Toast({ message, type = 'info' }: { message: string; type?: 'info' | 'success' | 'error' }) {
    if (!message) return null;
    const cls = type === 'success' ? 'bg-green-600' : type === 'error' ? 'bg-red-600' : 'bg-neutral-800';
    return (
        <div className={`fixed bottom-4 right-4 px-4 py-2 text-white rounded ${cls}`} role="status">
            {message}
        </div>
    );
}
