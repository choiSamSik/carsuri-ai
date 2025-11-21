import React, { type ReactNode } from 'react';
import Image from 'next/image';

interface Props {
  children: ReactNode;
  close: () => void;
}

const DialogHeader: React.FC<Props> = ({ children, close }) => {
  return (
    <React.Fragment>
      <div className="popup-header">
        <h3>{children}</h3>
        <Image
          src="/images/icon_navi_cancel.png"
          alt="close"
          width={24}
          height={24}
          onClick={close}
        />
      </div>
      <hr className="!m-0" />
    </React.Fragment>
  );
};

export default DialogHeader;
