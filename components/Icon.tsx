'use client';

import Image from 'next/image';
import Link from 'next/link';

type IconProps = {
  data?: any;
};

const Icon = ({ data }: IconProps) => {
  const imagePath = `/images/icons/${data.code}.png`;

  return (
    // <AuthLink href={`/property/category?query=${data.code}`}>
    <Link href={`/property/category?query=${data.code}`}>
      <Image src={imagePath} alt="" width={48} height={48} className="thumbnail" unoptimized />
      <p className="category-name mt-2">{data.name}</p>
    </Link>
    // </AuthLink>
  );
};

export default Icon;
