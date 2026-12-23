import { useParams, Link } from 'react-router-dom';
import { getElementById, getSameGroupElements, getSamePeriodElements } from '../data';
import Breadcrumb from '../components/Breadcrumb';
import AccordionSection from '../components/AccordionSection';
import OverviewCard from '../components/detail/OverviewCard';
import BasicInfoPanel from '../components/detail/BasicInfoPanel';
import ElectronVisualization from '../components/detail/ElectronVisualization';
import PropertyPanel from '../components/detail/PropertyPanel';
import { RelatedElementChips, RelatedCompounds } from '../components/detail/RelatedElements';

export default function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const element = getElementById(Number(id));

  if (!element) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-6">
        <i className="fa-solid fa-triangle-exclamation text-4xl text-[var(--neon-magenta)]" />
        <p className="text-lg">未找到该元素</p>
        <Link
          to="/"
          className="px-4 py-2 rounded-lg border border-[var(--neon-cyan)]/40 text-[var(--neon-cyan)] hover:bg-[var(--neon-cyan)]/10 transition-colors text-sm"
        >
          返回周期表
        </Link>
      </div>
    );
  }

  const detail = element.detail;
  const sameGroup = getSameGroupElements(element);
  const samePeriod = getSamePeriodElements(element);

  return (
    <div className="min-h-screen px-4 md:px-8 py-6 max-w-7xl mx-auto">
      <Breadcrumb
        items={[
          { label: '元素周期表', to: '/' },
          { label: '元素详情' },
          { label: `${element.nameCn} (${element.symbol})` },
        ]}
      />

      <div className="mt-5">
        <OverviewCard element={element} />
      </div>

      <div className="mt-6 columns-1 lg:columns-2 gap-5">
        <div className="break-inside-avoid mb-5">
          <BasicInfoPanel element={element} />
        </div>

        <div className="break-inside-avoid mb-5">
          <ElectronVisualization element={element} />
        </div>

        <div className="break-inside-avoid mb-5">
          <PropertyPanel element={element} />
        </div>

        <div className="break-inside-avoid mb-5">
          <AccordionSection
            title="存在与制备"
            icon="fa-solid fa-mountain"
            accentColor="var(--neon-cyan)"
          >
            <p>{detail?.description ?? '暂无数据'}</p>
          </AccordionSection>
        </div>

        <div className="break-inside-avoid mb-5">
          <AccordionSection
            title="主要用途"
            icon="fa-solid fa-screwdriver-wrench"
            accentColor="var(--neon-green)"
          >
            {detail && detail.uses.length > 0 ? (
              <ul className="space-y-2">
                {detail.uses.map((use, useIndex) => (
                  <li key={useIndex} className="flex items-start gap-2">
                    <i className="fa-solid fa-angle-right mt-1 text-[10px] text-[var(--neon-green)]" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>暂无数据</p>
            )}
          </AccordionSection>
        </div>

        <div className="break-inside-avoid mb-5">
          <AccordionSection
            title="发现历史"
            icon="fa-solid fa-clock-rotate-left"
            accentColor="var(--neon-purple)"
          >
            <p>{detail?.history ?? '暂无数据'}</p>
          </AccordionSection>
        </div>

        <div className="break-inside-avoid mb-5">
          <AccordionSection
            title="安全与环境"
            icon="fa-solid fa-shield-halved"
            accentColor="var(--neon-magenta)"
          >
            <p>{detail?.safety ?? '暂无数据'}</p>
          </AccordionSection>
        </div>

        <div className="break-inside-avoid mb-5">
          <AccordionSection
            title="高中考点"
            icon="fa-solid fa-graduation-cap"
            accentColor="var(--neon-cyan)"
          >
            {detail && detail.examPoints.length > 0 ? (
              <ul className="space-y-2">
                {detail.examPoints.map((point, pointIndex) => (
                  <li key={pointIndex} className="flex items-start gap-2">
                    <i className="fa-solid fa-star mt-1 text-[10px] text-[var(--neon-cyan)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>暂无数据</p>
            )}
          </AccordionSection>
        </div>

        <div className="break-inside-avoid mb-5">
          <AccordionSection
            title="易错点与推断线索"
            icon="fa-solid fa-lightbulb"
            accentColor="#ffd166"
          >
            <div className="space-y-3">
              {detail && detail.commonMistakes.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[var(--neon-magenta)] mb-1.5">易错点</p>
                  <ul className="space-y-1.5">
                    {detail.commonMistakes.map((mistake, mistakeIndex) => (
                      <li key={mistakeIndex} className="flex items-start gap-2">
                        <i className="fa-solid fa-xmark mt-1 text-[10px] text-[var(--neon-magenta)]" />
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {detail && detail.inferenceClues.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[var(--neon-green)] mb-1.5">推断题线索</p>
                  <ul className="space-y-1.5">
                    {detail.inferenceClues.map((clue, clueIndex) => (
                      <li key={clueIndex} className="flex items-start gap-2">
                        <i className="fa-solid fa-magnifying-glass mt-1 text-[10px] text-[var(--neon-green)]" />
                        <span>{clue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {!detail && <p>暂无数据</p>}
            </div>
          </AccordionSection>
        </div>

        <div className="break-inside-avoid mb-5">
          <RelatedElementChips
            title="同族元素"
            icon="fa-solid fa-layer-group"
            accentColor="var(--neon-cyan)"
            elements={sameGroup}
          />
        </div>

        <div className="break-inside-avoid mb-5">
          <RelatedElementChips
            title="同周期元素"
            icon="fa-solid fa-arrows-left-right"
            accentColor="var(--neon-purple)"
            elements={samePeriod}
          />
        </div>

        <div className="break-inside-avoid mb-5">
          <RelatedCompounds compounds={detail?.relatedCompounds ?? []} />
        </div>
      </div>

      <div className="mt-3 flex justify-center">
        <Link
          to="/"
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[var(--neon-cyan)]/50 transition-all duration-200 text-sm"
        >
          <i className="fa-solid fa-arrow-left text-xs" />
          返回元素周期表
        </Link>
      </div>
    </div>
  );
}
