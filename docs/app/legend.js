// What sits around the chart: the legend above it and the numbered model releases below.
import { $, el } from './dom.ts';
import { cap, fmt } from './format.ts';
import { FIX } from './help.ts';
const item = (cls, text, props = {})=>el('span', props, el('span', {
        className: `sw ${cls}`
    }), text);
export function renderLegend(groups, major, term) {
    $('legend').replaceChildren(...groups.map((g)=>el('span', {}, el('span', {
            className: 'sw',
            style: `background:${g.color}`
        }), cap(g.key))), el('span', {}, el('span', {
        className: 'sw line'
    }), el('span', {}, term('fix', FIX), ' (right axis)')), ...major.length ? [
        el('span', {}, el('span', {
            className: 'sw marker'
        }), 'Major model release')
    ] : [], item('hatch', 'No new data since the last update', {
        id: 'legend-hatch',
        hidden: true
    }));
}
export function renderReleases(major) {
    // Dates are hidden on narrow screens (the marker on the chart gives them) and always in the link's title.
    $('releases').replaceChildren(...major.map((m, i)=>el('li', {}, el('span', {
            className: 'n',
            textContent: String(i + 1)
        }), el('a', {
            href: m.source,
            target: '_blank',
            rel: 'noopener',
            title: `${m.label} · ${fmt(m.date, true)} · ${m.source}`,
            textContent: m.label
        }), el('span', {
            className: 'date',
            textContent: fmt(m.date)
        }))));
}
//# sourceMappingURL=legend.js.map
