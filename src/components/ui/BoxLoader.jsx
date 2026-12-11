/**
 * BoxLoader — empat balok 3D yang berjalan mengelilingi satu sama lain.
 *
 * Diadaptasi dari komponen kiriman (React + CSS keyframes box1-box4) ke
 * konvensi proyek ini: JSX biasa, gaya di BoxLoader.css terpisah, tanpa
 * shadcn atau TypeScript. Gerakannya dipertahankan apa adanya, sedangkan
 * warna wajah memakai token tema agar menyatu di mode terang maupun gelap.
 */
import './BoxLoader.css';

const BOXES = ['box-1', 'box-2', 'box-3', 'box-4'];
const FACES = ['front', 'right', 'top', 'back'];

export default function BoxLoader({ className = '' }) {
  return (
    <div
      className={`box-loader ${className}`.trim()}
      aria-hidden="true"
      role="presentation"
    >
      <div className="boxes">
        {BOXES.map((box) => (
          <div key={box} className={`box ${box}`}>
            {FACES.map((face) => (
              <div key={face} className={`face face-${face}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
