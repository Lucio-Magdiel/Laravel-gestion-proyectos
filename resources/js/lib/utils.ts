import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/**
 * Formatea un número como moneda con el formato $X,XXX.XX
 * @param value - El valor a formatear
 * @param locale - El locale a utilizar, por defecto es 'es-MX'
 * @returns String formateado como moneda
 */
export function formatCurrency(value: number, locale = 'es-MX'): string {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
}
