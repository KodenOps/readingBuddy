// Runs before first paint so the saved theme applies without a flash of the
// wrong palette. Kept in a plain module so the layout can inline it and the
// provider can share the storage key.
export const THEME_KEY = 'reading-buddy:theme'

export const themeScript = `(function(){try{var m=localStorage.getItem('${THEME_KEY}')||'system';var d=m==='dark'||(m==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.dataset.theme=d?'dark':'light';r.style.colorScheme=d?'dark':'light';}catch(e){}})()`
