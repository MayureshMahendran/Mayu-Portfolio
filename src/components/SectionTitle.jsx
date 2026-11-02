import React from 'react';

/**
 * SectionTitle reproduces the exact Davis template dual-layer title:
 * - Large semi-transparent background watermark (uppercase)
 * - Centered gold title with dual-accent horizontal underline
 */
const SectionTitle = ({ title }) => {
  return (
    <div className="container">
      <div className="st-section-heading">
        <h2 className="st-section-heading-subtitle">{title}</h2>
        <h4 className="st-section-heading-title">{title}</h4>
      </div>
      <div className="st-height-b25 st-height-lg-b25" />
    </div>
  );
};

export default SectionTitle;
