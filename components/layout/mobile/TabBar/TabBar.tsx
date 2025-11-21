'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import './style.scss';
import clsx from 'clsx';
import MenuMoreStore from '@/store/menu-more.store';
import useIsMobileUrl from '@/hooks/useIsMobileUrl';

const TabBar = () => {
  const path = usePathname();
  const { menuMoreOpen, closeMenuMore, toggleMenuMore } = MenuMoreStore((state) => ({
    menuMoreOpen: state.menuMoreOpen,
    closeMenuMore: state.closeMenuMore,
    toggleMenuMore: state.toggleMenuMore,
  }));
  const isMobile = useIsMobileUrl();
  const router = useRouter();

  return (
    <nav className="tab-bar z-50">
      <ul className="gnb">
        <li>
          <a href={`${process.env.NEXT_PUBLIC_BDS_PALANET}/m/main.ytp`}>
            <div className="icon home" />
            <span className="gnb-name">홈</span>
          </a>
        </li>
        <li>
          <a href={`${process.env.NEXT_PUBLIC_BDS_PALANET}/m/map/realprice_map.ytp`}>
            <div className="icon realprice" />
            <span className="gnb-name">실거래</span>
          </a>
        </li>
        <li>
          <Link
            href="/property"
            onClick={() => {
              closeMenuMore();
            }}
          >
            <div
              className={clsx(
                'icon',
                'property',
                path !== '/m/menu' &&
                  path !== '/menu' &&
                  // path !== '/property/my' &&
                  // path !== '/m/property/my' &&
                  'active',
              )}
            />
            <span
              className={clsx(
                'gnb-name',
                path !== '/m/menu' &&
                  path !== '/menu' &&
                  // path !== '/property/my' &&
                  // path !== '/m/property/my' &&
                  'active',
              )}
            >
              자산관리
            </span>
          </Link>
        </li>
        <li>
          <a href={`${process.env.NEXT_PUBLIC_BDS_PALANET}/offer/list.ytp`}>
            <div className="icon deal" />
            <span className="gnb-name">딜정보</span>
          </a>
        </li>
        <li>
          <div
            onClick={() => {
              isMobile ? router.push('/m/menu') : toggleMenuMore();
            }}
          >
            {/* <a href={`${process.env.NEXT_PUBLIC_BDS_PALANET}/m/aside.ytp`}> */}
            <div
              className={clsx(
                (menuMoreOpen || path === '/m/menu' || path === '/menu') && 'active',
                'icon all',
              )}
            />
            <span
              className={clsx(
                (menuMoreOpen || path === '/m/menu' || path === '/menu') && 'active',
                'gnb-name',
              )}
            >
              전체
            </span>
          </div>
        </li>
      </ul>
    </nav>
  );
};

export default TabBar;
