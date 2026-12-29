"use client";

import { useState } from "react";
import {
  ArrowDown, Box, Check, ChevronDown, DraftingCompass, House, Layers3, Lightbulb,
  Printer, RotateCcw, ScanLine, Smartphone, View,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { fieldGuide } from "@/lib/fieldGuide";
import { studio } from "@/lib/studio";

const projects = [Box, House, Printer, DraftingCompass, View];

// Each diagram highlights the part of the project to inspect.
function Diagram({ project }: { project: number }) {
  return (
    <svg viewBox="0 0 360 190" className="field-illustration" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <g opacity=".15" strokeWidth="1">
        {Array.from({length: 13}, (_,i) => (
          <path key={i} d={`M${i*32-180} 70l240 113 M${i*32-4} 183l240-113`} />
        ))}
      </g>
      {project === 0 && <>
        <ellipse cx="180" cy="140" rx="69" ry="16" fill="currentColor" opacity=".11" stroke="none" />
        <path fill="#dc733b" d="M128 68L141 138Q180 158 219 138L232 68Z" />
        <path fill="#ffac6b" d="M121 53V71C135 93 225 93 239 71V53Z" />
        <ellipse cx="180" cy="53" rx="59" ry="17" fill="#ffc48d" />
        <ellipse cx="180" cy="53" rx="48" ry="11" fill="#803719" />
        <path d="M150 96L154 129M159 99L163 132" stroke="#ffe5c4" strokeWidth="4" />
        <path d="M109 87C-28 122 129 173 254 143M95 50C-8 86 77 123 222 108S339 45 255 40" strokeDasharray="5 6" />
        <path d="M83 45l13 5-8 11M244 136l12 7-7 10" />
        <g transform="translate(279 81) rotate(17)">
          <rect width="30" height="55" rx="6" fill="#fff9ee" />
          <path d="M11 6h7M11 49h7" /><rect x="5" y="12" width="20" height="28" rx="2" fill="#ffb989" stroke="none" />
        </g>
      </>}
      {project === 1 && <>
        <path d="M46 114V49L153 12L310 68V135L198 177Z" fill="#f4faf6" />
        <path d="M46 114L153 76L310 135M153 76V12" />
        <path d="M75 102V57L109 45V91Z" fill="#b3d9d6" />
        <path d="M182 100V61L264 91V130L231 142L149 112V88Z" fill="#ffb47f" />
        <path d="M182 61L168 66V81L149 88L232 119L264 106M232 119V142M168 81L251 111M153 120v5m76 20v5m31-17v6" />
        <path d="M166 5L321 61M165 0v10M321 55v11" strokeDasharray="4 4" />
      </>}
      {project === 2 && <>
        <path d="M59 121L183 82L301 121L178 166Z" fill="#ffe0b1" />
        <path d="M59 121v10l119 45 123-45v-10M178 166v10" />
        {Array.from({length:6},(_,i)=><path key={i} fill="#ff9155" transform={`translate(0 ${i*-6})`} d="M122 108l58-20 58 20v7l-58 22-58-22ZM122 108l58 21 58-21M180 129v8" />)}
        <path fill="#fff6e9" fillRule="evenodd" d="M122 78l58-20 58 20-58 21ZM160 78l20 7 20-7-20-7Z" />
        <path d="M148 12h64v25l-22 9-5 10h-10l-5-10-22-9Z" fill="#a2d7d5" />
        <path d="M148 37h64M170 46h20M180 56v10" />
      </>}
      {project === 3 && <>
        <path fill="#fff8ee" d="M108 113V38L162 18L186 27V83L264 111V128L207 150Z" />
        <path fill="#9bd2d7" d="M108 113V38L132 47V103L207 130V150Z" />
        <path d="M108 38L132 47L186 27M132 103L186 83M207 130L264 111" />
        <ellipse cx="183" cy="109" rx="13" ry="5" fill="#ffa475" /><ellipse cx="222" cy="113" rx="13" ry="5" fill="#ffa475" />
        <path d="M96 33L78 27M96 111L78 105M85 30V108M127 131L209 162M127 124V138M209 155V169M184 109L152 66M222 113L259 72" strokeDasharray="4 4" />
        <circle cx="259" cy="72" r="4" fill="currentColor" /><circle cx="152" cy="66" r="4" fill="currentColor" />
      </>}
      {project === 4 && <>
        <path d="M113 137L162 122L242 137L194 153Z" fill="currentColor" opacity=".13" />
        <path d="M137 131L144 94M215 131L207 94M175 111V93" strokeWidth="5" />
        <path d="M136 52Q175 23 214 52L209 87Q175 107 141 87Z" fill="#e58847" />
        <ellipse cx="175" cy="90" rx="42" ry="13" fill="#ffc08a" />
        <rect x="123" y="13" width="104" height="163" rx="16" strokeWidth="4" />
        <path d="M161 22h28M163 166h24M96 54V31h21M96 133v23h21M254 54V31h-21M254 133v23h-21" strokeWidth="4"/>
      </>}
    </svg>
  );
}

export function Projects() {
  const { lang, t } = useLanguage();
  const guide = fieldGuide[lang];
  const [index, setIndex] = useState(0);
  const item = guide.projects[index];
  const format = item.format;
  const name = t.exports.formats.find(f => f.id === format)?.name;
  return (
    <section id="projects" className="field-area">
      <div className="product-wrap">
        <p className="section-kicker"><Layers3 size={18} aria-hidden />{studio[lang].tag}</p>
        <h2 className="md-section-title">{guide.heading}</h2>
        <p className="field-intro">{guide.intro}</p>
        <div className="project-choices" role="group" aria-label={guide.heading}>
          {guide.projects.map((entry,i) => {
            const Icon = projects[i];
            return <button key={i} type="button" aria-pressed={index === i} aria-controls="project-steps" onClick={() => setIndex(i)}>
              <Icon size={18} aria-hidden />{entry.label}
            </button>;
          })}
        </div>
        <div className="project-content" id="project-steps" aria-live="polite">
          <div className="project-method">
            <h3>{item.goal}</h3>
            <ol>{item.steps.map((step,i) => <li key={i}>
              <span aria-hidden>{i + 1}</span>
              <div><h4>{guide.stages[i]}</h4><p>{step}</p></div>
            </li>)}</ol>
            <a className="field-link" href={format === "guide" ? "#guide" : `#export-${format}`}>
              {name ? `${guide.next} ${name}` : guide.first}<ArrowDown size={17} aria-hidden />
            </a>
          </div>
          <aside className={`project-art art-${index}`}>
            <Diagram project={index} />
            <div><h4><Lightbulb size={19} aria-hidden />{guide.verify}</h4><p>{item.check}</p></div>
          </aside>
        </div>
        <p className="version-note"><Smartphone size={17} aria-hidden />{guide.version}</p>
      </div>
    </section>
  );
}

export function Troubleshooting() {
  const { lang } = useLanguage();
  const guide = fieldGuide[lang];
  const [checked, setChecked] = useState<number[]>([]);
  const complete = checked.length === guide.checklist.length;
  return (
    <section id="tips" className="field-area tips-area">
      <div className="product-wrap tips-layout">
        <div>
          <p className="section-kicker"><Lightbulb size={18} aria-hidden />{studio[lang].fixes}</p>
          <h2 className="md-section-title">{guide.problems}</h2>
          <p className="field-intro">{guide.prompt}</p>
          <div className="fixes">
            {guide.fixes.map((fix, i) =>
              <details key={i}>
                <summary>{fix.symptom}<ChevronDown aria-hidden size={20} /></summary>
                <p>{fix.try}</p>
                <p><strong>{guide.verify}. </strong>{fix.check}</p>
              </details>)}
          </div>
        </div>
        <aside className="field-checklist">
          <ScanLine size={28} aria-hidden />
          <h3>{guide.practice}</h3>
          {guide.checklist.map((label,i) =>
            <label key={i}>
              <input type="checkbox" checked={checked.includes(i)}
                onChange={e => setChecked(e.target.checked ? [...checked, i] : checked.filter(n => n !== i))} />
              {label}
            </label>)}
          <progress value={checked.length} max={guide.checklist.length} aria-label={guide.practice} />
          <div className="checklist-stats">
            <span role="status">{complete ? <><Check size={17} aria-hidden />{guide.done}</> : `${checked.length} / ${guide.checklist.length}`}</span>
            <button type="button" onClick={() => setChecked([])} disabled={!checked.length}>
              <RotateCcw aria-hidden size={15} />{guide.clear}
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
