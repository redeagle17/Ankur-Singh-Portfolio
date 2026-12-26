import { forwardRef } from 'react';
import { SITE } from '../data/portfolio.js';

const BackgroundPhoto = forwardRef(function BackgroundPhoto(_, ref) {
  return (
    <div className="bg-stage" aria-hidden="true">
      <div className="bg-photo-wrap" ref={ref}>
        <img src={SITE.photoUrl} alt="" className="bg-photo" />
      </div>
    </div>
  );
});

export default BackgroundPhoto;
