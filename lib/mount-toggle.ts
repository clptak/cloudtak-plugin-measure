import { createApp, type App } from 'vue';
import MeasureToggle from '../components/MeasureToggle.vue';

const ROOT_ID = 'measure-toggle-root';

let toggleApp: App | null = null;
let toggleEl: HTMLElement | null = null;

/**
 * Host node only. Unless CloudTAK draws the button (`native`), MeasureToggle
 * teleports it to <body>.
 */
export function mountMeasureToggle(native = false): void {
    if (toggleApp) return;

    const el = document.createElement('div');
    el.id = ROOT_ID;
    el.hidden = true;
    document.body.appendChild(el);
    toggleEl = el;

    toggleApp = createApp(MeasureToggle, { native });
    toggleApp.mount(el);
}

export function unmountMeasureToggle(): void {
    if (toggleApp) {
        toggleApp.unmount();
        toggleApp = null;
    }
    toggleEl?.remove();
    toggleEl = null;
    document.getElementById(ROOT_ID)?.remove();
}
