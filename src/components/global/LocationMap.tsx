import React from 'react';

interface LocationMapProps {
  /** Optional extra classes on the outer wrapper */
  className?: string;
  /** Section heading text (defaults to “Atrašanās vieta”) */
  title?: string;
  /** The `src` URL for the iframe */
  src?: string;
}

const LocationMap: React.FC<LocationMapProps> = ({
  className = '',
  title = 'Atrašanās vieta',
  src = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2617.823528013125!2d20.997844238295723!3d56.51394588388485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46faa614d79ad73f%3A0x1735514f5637cc74!2zTGllcMSBamFzIErFq3JuaWVjxKtiYXMga29sZWTFvmE!5e0!3m2!1slv!2slv!4v1752474466685!5m2!1slv!2slv'
}) => (
  <div className={`${className}`}>
    <div className="w-full h-96 rounded overflow-hidden shadow">
      <iframe
        title={title}
        src={src}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  </div>
);

export default LocationMap;
