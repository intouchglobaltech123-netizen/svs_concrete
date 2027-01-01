// Vector redraw of the mark on the SVS visiting card.
export const LOGO_VIEWBOX = [80, 90, 1050, 945]

export const LOGO_PATHS = {
  arcs: [
    'M183 412C240 230 400 108 600 108C760 108 880 180 960 285C870 200 770 152 650 152C480 152 340 250 278 412Z',
    'M1027 710C960 900 810 1018 615 1018C460 1018 330 950 237 835C330 920 440 970 570 970C740 970 870 870 930 710Z',
  ],
  s: [
    'M95 693L148 625H358Q380 624 380 608Q380 593 358 593H228Q130 590 130 516Q130 441 228 441H366L406 510H226Q208 511 208 526Q208 542 226 543H372Q460 547 460 617Q460 693 372 693Z',
    'M618 690L664 620H993Q1013 619 1013 603Q1013 586 993 585H856Q757 582 757 508Q760 432 856 432H1113L1068 498H855Q837 499 837 513Q837 529 855 530H1008Q1095 534 1095 606Q1095 688 1000 688Z',
  ],
  v: ['M380 442H470L567 587L526 654Z', 'M692 433H784L611 692H562Q536 690 530 668Z'],
}

export const LOGO_NAVY = '#232C68'
export const LOGO_RED = '#D83B42'

// tone="light" turns the navy letters white for dark backgrounds.
export function LogoMark({ id, className = '', tone = 'dark' }) {
  return (
    <svg id={id} viewBox={LOGO_VIEWBOX.join(' ')} className={className} aria-hidden="true">
      <g fill={LOGO_RED}>{[...LOGO_PATHS.arcs, ...LOGO_PATHS.v].map((d) => <path key={d} d={d} />)}</g>
      <g fill={tone === 'light' ? '#fff' : LOGO_NAVY}>{LOGO_PATHS.s.map((d) => <path key={d} d={d} />)}</g>
    </svg>
  )
}
