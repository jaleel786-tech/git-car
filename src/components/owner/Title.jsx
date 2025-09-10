import React from 'react';

const Title = ({ title, subTitle, align = 'center' }) => {
  return (
    <div className={`text-center ${align === 'left' ? 'text-left' : ''}`}>
      <h1 className='font-medium text-3xl'>{title}</h1>
      <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-[156px]'>{subTitle}</p>
    </div>
  );
};

export default Title;
