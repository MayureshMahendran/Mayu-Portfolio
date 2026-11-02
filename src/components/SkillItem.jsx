import React from 'react';

const SkillItem = ({ title, progress }) => {
  return (
    <div className="mb-6 last:mb-0">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-[15px] font-medium text-[#fdfeff] tracking-wide m-0">
          {title}
        </h4>
        <span className="text-[14px] font-semibold text-[#fec544] font-mono">
          {progress}
        </span>
      </div>
      <div className="st-progressbar">
        <div
          className="st-progressbar-in"
          style={{ width: progress }}
          role="progressbar"
          aria-valuenow={parseInt(progress, 10)}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label={title}
        />
      </div>
    </div>
  );
};

export default SkillItem;
