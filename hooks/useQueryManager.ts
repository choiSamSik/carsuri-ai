import { useRouter, usePathname } from 'next/navigation';

const useQueryManager = () => {
  const { replace } = useRouter();
  const pathname = usePathname();

  const updateQuery = (updates: { [key: string]: string | null | undefined }) => {
    const params = new URLSearchParams(window.location.search);

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === undefined) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    replace(`${pathname}?${params.toString()}`);
  };

  return { updateQuery };
};

export default useQueryManager;
