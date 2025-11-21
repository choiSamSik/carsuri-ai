import React from 'react';
import './style.scss';

const prefix = process.env.NEXT_PUBLIC_BDS_PALANET;
const menus = [
  {
    title: '광고/제휴/기업매물',
    href: '/etc/adPartner.ytp',
  },
  {
    title: '이용약관',
    href: '/etc/terms.ytp?tc=agree',
  },
  {
    title: '개인정보처리방침',
    href: '/etc/terms.ytp?tc=private',
  },
  {
    title: '이메일무단수집거부',
    href: '/etc/terms.ytp?tc=email',
  },
  {
    title: '매물관리정책',
    href: '/etc/terms.ytp?tc=realty',
  },
  {
    title: '위치기반 이용약관',
    href: '/etc/terms.ytp?tc=location',
  },
  {
    title: '책임한계',
    href: '/etc/terms.ytp?tc=limit',
  },
].map((el) => ({ ...el, href: `${prefix}/${el.href}` }));

const Footer: React.FC = () => {
  return (
    <footer className="relative z-[50] min-w-[1280px] border-t border-solid border-gray-20">
      <div className="footer-inner">
        <div></div>
        <div className="left">
          <ul className="footer-menu">
            {menus.map((menu) => (
              <li key={menu.title}>
                <a href={menu.href}>{menu.title}</a>
              </li>
            ))}
            <li>
              <a href="https://367.co.kr/champ" target="_blank">
                원격지원
              </a>
            </li>
          </ul>
          <p>
            <span>㈜부동산플래닛</span>
            <span>대표 정수민, 엄현포</span>
            <span>서울시 강남구 영동대로 702 화천회관빌딩 7층</span>
          </p>
          <p>
            <span>사업자 등록번호 881-81-01896</span>
            <span>통신판매업신고 2020-서울강남-02001</span>
            <span>TEL 1661-0903</span>
            <span>FAX 02-752-2835</span>
            <span>MAIL planet@ytp.co.kr</span>
          </p>
          <p className="copyright">ⓒ RealtyPlanet Co., Ltd. All rights reserved.</p>
        </div>
        <div className="box-sns">
          <a href="https://www.facebook.com/bdsplanet" className="facebook" target="_blank">
            부동산플래닛 페이스북
          </a>
          <a href="https://blog.naver.com/bdschamp" className="naverblog" target="_blank">
            부동산플래닛 네이버블로그
          </a>
          <a href="https://pf.kakao.com/_xnXlQC" className="kakaotalk" target="_blank">
            부동산플래닛 카카오톡
          </a>
        </div>
      </div>
    </footer>
  );
};

export default React.memo(Footer);
