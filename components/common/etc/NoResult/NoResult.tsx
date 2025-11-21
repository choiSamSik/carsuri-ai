type NoResultProps = {
  children?: string;
};

const NoResult = ({ children = '' }: NoResultProps) => {
  return (
    <div className="w-full min-h-[calc(100dvh-314px)] flex flex-col items-center justify-center">
      <p className="text-body-md-regular text-text-cg-light">{children || '문의 내역이 없어요.'}</p>
    </div>
  );
};

export default NoResult;
