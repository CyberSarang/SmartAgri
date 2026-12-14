import { useState } from 'react';
import {
  ARDUINO_SKETCH,
  ATTACHED_PDFS,
  BOM_CATEGORIES,
  DEMO_PROTOCOL,
} from '../data/projectData';

export type DossierTab = 'bom' | 'code' | 'protocol';

interface ProjectDossierDrawerProps {
  open: boolean;
  activeTab: DossierTab;
  onTabChange: (tab: DossierTab) => void;
  onClose: () => void;
}

export function ProjectDossierDrawer({
  open,
  activeTab,
  onTabChange,
  onClose,
}: ProjectDossierDrawerProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<boolean>(false);

  const totalItems = BOM_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopySketch = async () => {
    try {
      await navigator.clipboard.writeText(ARDUINO_SKETCH);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <div
        className="drawer-backdrop"
        hidden={!open}
        onClick={onClose}
      />
      <aside
        className="bag-drawer dossier-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-drawer-title"
        hidden={!open}
      >
        <div className="drawer-header">
          <div>
            <h2 id="dossier-drawer-title" className="drawer-title">
              Project Dossier
            </h2>
            <p className="drawer-subtitle">
              EXTC-STUBBLE-DIGEST-V1 · College Presentation Kit
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close project dossier"
            onClick={onClose}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 256 256"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="200"
                y1="56"
                x2="56"
                y2="200"
                stroke="currentColor"
                strokeWidth="20"
                strokeLinecap="round"
              />
              <line
                x1="200"
                y1="200"
                x2="56"
                y2="56"
                stroke="currentColor"
                strokeWidth="20"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="drawer-tab-bar" role="tablist" aria-label="Dossier sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'bom'}
            className={`drawer-tab-btn${activeTab === 'bom' ? ' is-active' : ''}`}
            onClick={() => onTabChange('bom')}
          >
            Materials ({totalItems})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'code'}
            className={`drawer-tab-btn${activeTab === 'code' ? ' is-active' : ''}`}
            onClick={() => onTabChange('code')}
          >
            Arduino C++
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'protocol'}
            className={`drawer-tab-btn${activeTab === 'protocol' ? ' is-active' : ''}`}
            onClick={() => onTabChange('protocol')}
          >
            Demo &amp; PDFs
          </button>
        </div>

        <div className="drawer-body">
          {activeTab === 'bom' && (
            <div className="dossier-section">
              <div className="bom-progress-row">
                <span className="bom-progress-label">Lab Demo Checklist</span>
                <span className="bom-progress-count tabular-nums">
                  {checkedCount} / {totalItems} ready
                </span>
              </div>

              {BOM_CATEGORIES.map((category) => (
                <div key={category.id} className="bom-category">
                  <h3 className="bom-cat-title">{category.title}</h3>
                  <ul className="bom-list">
                    {category.items.map((item) => {
                      const isChecked = Boolean(checkedItems[item.id]);
                      return (
                        <li key={item.id} className="bom-item">
                          <label className="bom-check-label">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleItem(item.id)}
                              className="bom-checkbox"
                            />
                            <span className={`bom-item-text${isChecked ? ' is-checked' : ''}`}>
                              <strong>{item.name}</strong>
                              <span className="bom-item-spec">{item.spec}</span>
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'code' && (
            <div className="dossier-section">
              <div className="code-toolbar">
                <span className="code-meta">Arduino Uno / Nano · 9600 baud · Pin A0</span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={handleCopySketch}
                >
                  {copied ? 'Copied Sketch' : 'Copy Code'}
                </button>
              </div>
              <pre className="arduino-code-block">
                <code>{ARDUINO_SKETCH}</code>
              </pre>
            </div>
          )}

          {activeTab === 'protocol' && (
            <div className="dossier-section">
              <div className="protocol-note">
                Power the Arduino via USB and open the Serial Monitor at 9600 baud. Dim room lighting slightly if the matte-black enclosure is not fully sealed.
              </div>

              <ol className="protocol-list">
                {DEMO_PROTOCOL.map((step) => (
                  <li key={step.step} className="protocol-item">
                    <span className="protocol-num tabular-nums">{step.step}.</span>
                    <div>
                      <h3 className="protocol-title">{step.title}</h3>
                      <p className="protocol-desc">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="pdf-docs-block">
                <h3 className="bom-cat-title">Source Project Documents</h3>
                <div className="pdf-links-list">
                  {ATTACHED_PDFS.map((doc) => (
                    <a
                      key={doc.href}
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pdf-link-card"
                    >
                      <div>
                        <div className="pdf-link-title">{doc.title}</div>
                        <div className="pdf-link-meta">{doc.meta}</div>
                      </div>
                      <span className="pdf-link-action">Open PDF</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
