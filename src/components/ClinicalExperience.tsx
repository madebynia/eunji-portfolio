import { clinical } from '../content/clinical';

type Props = { lang?: 'ko' | 'en'; level?: 'h2' | 'h3'; className: string; idPrefix: string };

// 전주기 흐름과 EDC 목록. 넓은 화면과 인쇄에서는 왼쪽에서 오른쪽으로, 폰에서는 위에서 아래로 읽는다.
export function ClinicalExperience({ lang = 'ko', level = 'h2', className, idPrefix }: Props) {
  const Title = level;
  const copy = clinical[lang];
  return (
    <>
      <section className={className} aria-labelledby={`${idPrefix}-cycle`}>
        <Title id={`${idPrefix}-cycle`}>{copy.cycleTitle}</Title>
        <ol className="trial-flow">{copy.cycle.map(step => <li key={step}>{step}</li>)}</ol>
      </section>
      <section className={className} aria-labelledby={`${idPrefix}-edc`}>
        <Title id={`${idPrefix}-edc`}>{copy.edcTitle}</Title>
        <dl className="facts edc-systems">
          {copy.edc.map(item => <div key={item.note}><dt>{item.note}</dt><dd>{item.systems.join(' · ')}</dd></div>)}
        </dl>
      </section>
    </>
  );
}
