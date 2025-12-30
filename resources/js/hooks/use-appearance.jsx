import { useCallback, useEffect, useState } from 'react';

// Removed the 'export type Appearance' line entirely

const prefersDark = () => {
    if (typeof window === 'undefined') {
        return false;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

// Removed type annotations from parameters
const setCookie = (name, value, days = 365) => {
    if (typeof document === 'undefined') {
        return;
    }

    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
};

// Removed 'Appearance' type from parameter
const applyTheme = (appearance) => {
    const isDark =
        appearance === 'dark' || (appearance === 'system' && prefersDark());

    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
};

const mediaQuery = () => {
    if (typeof window === 'undefined') {
        return null;
    }

    return window.matchMedia('(prefers-color-scheme: dark)');
};

const handleSystemThemeChange = () => {
    // Removed 'as Appearance' casting
    const currentAppearance = localStorage.getItem('appearance');
    applyTheme(currentAppearance || 'system');
};

export function initializeTheme() {
    // Removed 'as Appearance' casting
    const savedAppearance = localStorage.getItem('appearance') || 'system';

    applyTheme(savedAppearance);

    mediaQuery()?.addEventListener('change', handleSystemThemeChange);
}

export function useAppearance() {
    // Removed <Appearance> generic from useState
    const [appearance, setAppearance] = useState('system');

    // Removed type from 'mode' parameter
    const updateAppearance = useCallback((mode) => {
        setAppearance(mode);

        localStorage.setItem('appearance', mode);
        setCookie('appearance', mode);

        applyTheme(mode);
    }, []);

    useEffect(() => {
        // Removed 'as Appearance | null' casting
        const savedAppearance = localStorage.getItem('appearance');

        updateAppearance(savedAppearance || 'system');

        return () =>
            mediaQuery()?.removeEventListener(
                'change',
                handleSystemThemeChange,
            );
    }, [updateAppearance]);

    // Removed 'as const' casting
    return { appearance, updateAppearance };
}