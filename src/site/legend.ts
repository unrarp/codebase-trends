// What sits around the chart: the legend above it and the numbered model releases below.
import type { Annotation } from '../types.ts';
import { $, el, type Props } from './dom.ts';
import { cap, fmt } from './format.ts';
import type { Group } from './groups.ts';
import { FIX, type Term } from './help.ts';

const item = (cls: string, text: string, props: Props<'span'> = {}): HTMLSpanElement =>
  el('span', props, el('span', { className: `sw ${cls}` }), text);

export function renderLegend(groups: Group[], major: Annotation[], term: Term): void {
  $('legend').replaceChildren(
    ...groups.map((g) => el('span', {}, el('span', { className: 'sw', style: `background:${g.color}` }), cap(g.key))),
    el('span', {}, el('span', { className: 'sw line' }), el('span', {}, term('fix', FIX), ' (right axis)')),
    ...(major.length ? [el('span', {}, el('span', { className: 'sw marker' }), 'Major model release')] : []),
    item('hatch', 'No new data since the last update', { id: 'legend-hatch', hidden: true }),
  );
}

export function renderReleases(major: Annotation[]): void {
  // Dates are hidden on narrow screens (the marker on the chart gives them) and always in the link's title.
  $('releases').replaceChildren(
    ...major.map((m, i) =>
      el(
        'li',
        {},
        el('span', { className: 'n', textContent: String(i + 1) }),
        el('a', {
          href: m.source,
          target: '_blank',
          rel: 'noopener',
          title: `${m.label} · ${fmt(m.date, true)} · ${m.source}`,
          textContent: m.label,
        }),
        el('span', { className: 'date', textContent: fmt(m.date) }),
      ),
    ),
  );
}
