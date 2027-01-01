import { useState } from 'react';
import { epsSource, epsSteps, type Piece } from '../content/epsDemo';

function Masked({ pieces, masked }: { pieces: readonly Piece[]; masked: boolean }) {
  return <>{pieces.map((piece, index) => typeof piece === 'string' ? piece : <mark key={index} className={masked ? 'pii is-masked' : 'pii'}>{masked ? `[${piece.tag}]` : piece.value}</mark>)}</>;
}

// 대표 프로젝트 카드의 그림: 가리기 전과 뒤
export function PrivacyPreview() {
  return (
    <div className="privacy-preview">
      <div><p className="privacy-label">원문 (지어낸 문장)</p><p><Masked pieces={epsSource} masked={false} /></p></div>
      <div><p className="privacy-label">AI가 보는 글</p><p><Masked pieces={epsSource} masked /></p></div>
    </div>
  );
}

export function PrivacyDemo() {
  const [step, setStep] = useState(0);
  const current = epsSteps[step];
  return (
    <section className="detail-block" aria-labelledby="privacy-demo-heading">
      <h2 id="privacy-demo-heading">데모: 가리고, 맡기고, 되돌리기</h2>
      <p className="demo-disclaimer">지어낸 문장으로 만든 예시입니다. 실제 프로그램 화면이 아니라 하는 일을 보여주는 그림입니다.</p>
      <div className="demo-try">
        <div className="demo-options" role="group" aria-label="단계 고르기">
          {epsSteps.map((item, index) => (
            <button key={item.key} type="button" className="button" aria-pressed={index === step} onClick={() => setStep(index)}>{item.label}</button>
          ))}
        </div>
        <div role="status">
          <p className="privacy-text"><Masked pieces={current.pieces} masked={current.masked} /></p>
          <p className="privacy-caption">{current.caption}</p>
        </div>
      </div>
    </section>
  );
}
