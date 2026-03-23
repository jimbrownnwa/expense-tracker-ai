import React from 'react';

interface SummaryCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
}

export default function SummaryCard({ title, value, subtitle, icon }: SummaryCardProps) {
  return (
    <div className="bg-[#171717] border border-[#262626] rounded-xl p-6 flex items-start gap-4">
      <div className="w-12 h-12 rounded-full bg-[#14b8a6]/10 flex items-center justify-center shrink-0 text-[#14b8a6]">
        {icon}
      </div>
      <div>
        <p className="text-sm text-[#a3a3a3]">{title}</p>
        <p className="text-2xl font-bold text-[#fafafa] mt-1">{value}</p>
        {subtitle && <p className="text-xs text-[#a3a3a3] mt-1">{subtitle}</p>}
      </div>
    </div>
  );
}
