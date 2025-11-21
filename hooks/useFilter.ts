import { useEffect, useState } from 'react';
import useQueryManager from './useQueryManager';

interface Props {
  key: string;
  defaultQuery: string;
  searchParams: { [key: string]: string };
  removeWhenChange?: boolean;
  resetObj?: { [key: string]: string | undefined };
}

export const useFilter = ({
  defaultQuery,
  key,
  searchParams = {},
  removeWhenChange = false,
  resetObj = {},
}: Props) => {
  const { updateQuery } = useQueryManager();
  const [selected, setSelected] = useState(defaultQuery);

  const onClick = (query: string) => {
    const updatedQuery: { [key: string]: string | undefined } = { [key]: query };

    Object.entries(resetObj).forEach(([resetKey, resetValue]) => {
      updatedQuery[resetKey] = resetValue;
    });

    if (removeWhenChange) {
      Object.keys(searchParams).forEach((paramKey) => {
        if (paramKey !== key && !resetObj[paramKey]) {
          updatedQuery[paramKey] = undefined;
        }
      });
    }

    setSelected(query);
    updateQuery(updatedQuery);
  };

  useEffect(() => {
    if (searchParams[key] !== selected && typeof searchParams[key] === 'string') {
      onClick(searchParams[key]);
    } else if (!searchParams[key]) {
      onClick(defaultQuery);
    }
  }, []);

  return {
    selected,
    onClick,
  };
};
