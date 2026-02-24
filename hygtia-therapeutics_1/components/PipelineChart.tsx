
import React from 'react';
import { PipelineItem } from '../types';

interface PipelineChartProps {
  items: PipelineItem[];
  showLegend?: boolean;
}

const phases = ["Discovery", "Pre-clinical", "Phase 1", "Phase 2", "Phase 3"];

const PipelineChart: React.FC<PipelineChartProps> = ({ items, showLegend = true }) => {
  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[800px] bg-white rounded-xl shadow-sm border border-slate-100 p-6">
        <div className="grid grid-cols-[1fr_2fr_5fr] gap-4 mb-4 font-semibold text-slate-500 text-sm uppercase tracking-wider pb-2 border-b">
          <div>Program</div>
          <div>Indication</div>
          <div className="grid grid-cols-5 text-center">
            {phases.map((p, i) => (
              <div key={i} className="px-2 border-l border-slate-100 first:border-l-0">{p}</div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-[1fr_2fr_5fr] gap-4 items-center">
              <div className="font-bold text-slate-700">{item.program}</div>
              <div className="text-slate-600 text-sm">{item.indication}</div>
              <div className="relative h-6 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full pipeline-gradient rounded-full transition-all duration-1000 flex items-center justify-end pr-2"
                  style={{ width: `${(item.phase + 1) * 20}%` }}
                >
                    <div className="w-4 h-4 bg-white/30 rounded-full backdrop-blur-sm border border-white/50"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showLegend && (
          <div className="mt-8 flex flex-wrap gap-4 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <div className="w-3 h-3 rounded-full bg-green-800"></div>
              <span>Discovery</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <div className="w-3 h-3 rounded-full bg-green-600"></div>
              <span>Preclinical</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span>Clinical Trials</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PipelineChart;
