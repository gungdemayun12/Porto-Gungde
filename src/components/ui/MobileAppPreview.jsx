/**
 * MobileAppPreview — a self-contained, screenshot-free product visual for
 * mobile projects. Renders a phone mockup next to an editorial stats panel so
 * the card stays crisp on every screen size without shipping heavy images.
 *
 * Two visual themes are supported:
 *  - `run`   — GPS running companion (Run Track), orange accent, live map.
 *  - `notes` — task + finance companion (CatatKu), teal accent, task list.
 *
 * Theme data lives in THEMES; the layout is shared so both stay consistent.
 */
import Icon from './Icon';
import './MobileAppPreview.css';

const PANEL_ROUTE =
  'M14 112 C 30 86, 52 100, 66 78 S 94 44, 112 58 S 142 92, 160 66 S 186 26, 208 40';
const SCREEN_ROUTE =
  'M24 66 L24 44 Q24 40 28 40 L76 40 Q80 40 80 36 L80 20 L130 20 L130 58 L110 58';

const THEMES = {
  run: {
    // Phone screen (top half)
    appMark: 'R',
    appName: 'Run Track',
    chip: 'GPS',
    heroValue: '5.24',
    heroUnit: 'KM',
    metrics: [
      ['PACE', '5\u203242\u2033'],
      ['TIME', '29:58'],
      ['KCAL', '428'],
    ],
    cta: 'PAUSE',
    // Editorial panel
    eyebrow: 'GPS RUNNING',
    eyebrowIcon: 'fa-solid fa-location-crosshairs',
    primary: '5.24',
    primaryUnit: 'KM',
    stats: [
      ['PACE', '5\u203242\u2033', '/km'],
      ['TIME', '29:58', ''],
      ['CAL', '428', ''],
    ],
    tag: 'Android \u00b7 APK',
  },
  notes: {
    appMark: 'C',
    appName: 'CatatKu',
    chip: 'SYNC',
    heroValue: 'Rp 2,4jt',
    heroUnit: 'SALDO',
    metrics: [
      ['TUGAS', '12'],
      ['SELESAI', '8'],
      ['DOMPET', '3'],
    ],
    cta: 'CATAT',
    eyebrow: 'TASKS & FINANCE',
    eyebrowIcon: 'fa-solid fa-clipboard-check',
    primary: '12',
    primaryUnit: 'TUGAS',
    stats: [
      ['SALDO', 'Rp 2,4jt', ''],
      ['ANGGARAN', '78%', ''],
      ['TABUNGAN', '5jt', ''],
    ],
    tag: 'Android \u00b7 APK',
  },
};

export default function MobileAppPreview({
  variant = 'card',
  icon,
  theme = 'run',
  appName,
  className = '',
}) {
  const data = THEMES[theme] || THEMES.run;
  const name = appName || data.appName;

  return (
    <div
      className={`app-preview app-preview--${variant} app-preview--theme-${theme} ${className}`.trim()}
      aria-hidden="true"
    >
      <span className="app-preview__glow" />
      <span className="app-preview__grid" />

      {theme !== 'notes' && (
        <svg className="app-preview__route" viewBox="0 0 240 140" fill="none" preserveAspectRatio="none">
          <path className="app-preview__route-line" d={PANEL_ROUTE} />
          <circle className="app-preview__route-dot" cx="208" cy="40" r="3.4" />
        </svg>
      )}

      <div className="app-preview__inner">
        {/* Phone mockup */}
        <div className="app-phone">
          <div className="app-phone__screen">
            <div className="app-phone__status">
              <span>9:41</span>
              <span className="app-phone__notch" />
              <span className="app-phone__signal"><i /><i /><i /></span>
            </div>

            <div className="app-phone__app">
              {icon ? (
                <img src={icon} alt="" />
              ) : (
                <span className="app-phone__app-mark">{data.appMark}</span>
              )}
              <span className="app-phone__app-name">{name}</span>
              <span className="app-phone__gps"><i />{data.chip}</span>
            </div>

            {theme === 'notes' ? (
              <div className="app-phone__notes">
                <div className="app-phone__tasks">
                  <span className="app-phone__section-label">Tugas hari ini</span>
                  {['Catat belanja', 'Tinjau anggaran', 'Rencana besok'].map((task, index) => (
                    <div className="app-phone__task" key={task}>
                      <span className={`app-phone__checkbox${index === 0 ? ' is-done' : ''}`}>{index === 0 ? '✓' : ''}</span>
                      <span>{task}</span>
                    </div>
                  ))}
                </div>
                <div className="app-phone__finance">
                  <span className="app-phone__section-label">Pengeluaran</span>
                  <div className="app-phone__finance-summary">
                    <svg viewBox="0 0 64 64" className="app-phone__donut" fill="none">
                      <circle cx="32" cy="32" r="24" stroke="#304c47" strokeWidth="10" />
                      <circle cx="32" cy="32" r="24" stroke="#2dd4bf" strokeWidth="10" strokeDasharray="83 151" transform="rotate(-90 32 32)" />
                      <circle cx="32" cy="32" r="24" stroke="#a0d6cc" strokeWidth="10" strokeDasharray="37 151" strokeDashoffset="-87" transform="rotate(-90 32 32)" />
                    </svg>
                    <div className="app-phone__legend"><span>Belanja</span><span>Tagihan</span><span>Lainnya</span></div>
                  </div>
                </div>
              </div>
            ) : (
              <>
            <div className="app-phone__map">
              <svg viewBox="0 0 160 84" fill="none" preserveAspectRatio="none">
                <g className="app-phone__map-blocks">
                  <rect x="32" y="7" width="38" height="24" rx="3" />
                  <rect x="90" y="28" width="30" height="22" rx="3" />
                  <rect x="34" y="49" width="36" height="28" rx="3" />
                  <rect x="139" y="30" width="18" height="42" rx="3" />
                </g>
                <path className="app-phone__map-streets" d="M0 40H80 M24 0V84 M80 0V84 M0 66H80 M80 20H160 M130 0V84 M80 58H160" />
                <path className="app-phone__map-path" d={SCREEN_ROUTE} />
                <circle className="app-phone__map-start" cx="24" cy="66" r="3" />
                <circle className="app-phone__map-dot" cx="110" cy="58" r="3" />
              </svg>
              <span className="app-phone__map-chip">GPS</span>
            </div>

            <div className="app-phone__distance">
              <strong>{data.heroValue}</strong>
              <span>{data.heroUnit}</span>
            </div>

            <div className="app-phone__metrics">
              {data.metrics.map(([label, value]) => (
                <div key={label}><span>{label}</span><b>{value}</b></div>
              ))}
            </div>

            <div className="app-phone__cta">
              <span className="app-phone__pause" />
              {data.cta}
            </div>
              </>
            )}
          </div>
        </div>

        {/* Editorial stats panel */}
        <div className="app-preview__panel">
          <span className="app-preview__eyebrow">
            <Icon className={data.eyebrowIcon} />
            {data.eyebrow}
          </span>
          <span className="app-preview__title">{name}</span>
          <span className="app-preview__sample">Ilustrasi UI · Data contoh</span>

          <div className="app-preview__primary">
            <strong>{data.primary}</strong>
            <span>{data.primaryUnit}</span>
          </div>

          <div className="app-preview__stats">
            {data.stats.map(([label, value, suffix]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>
                  {value}
                  {suffix ? <small>{suffix}</small> : null}
                </strong>
              </div>
            ))}
          </div>

          <span className="app-preview__tag">
            <Icon className="fa-brands fa-android" />
            {data.tag}
          </span>
        </div>
      </div>
    </div>
  );
}
