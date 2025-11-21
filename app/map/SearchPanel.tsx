'use client';
import { useState, useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { Search, MapPin, X, Building2, Car } from 'lucide-react';
import clsx from 'clsx';
import { IGetReqOrdersQueries } from '@/app/api/control/v1/orders';

interface SearchPanelProps {
  className?: string;
  onSearch: (lat: number, lng: number) => void;
  onCarSearch: (carNumber : string) => void;
  onCarSearchResult?: (results: any[]) => void;
}

export interface SearchPanelRef {
  clearSearch: () => void;
}

const SearchPanel = forwardRef<SearchPanelRef, SearchPanelProps>(({ className, onSearch, onCarSearch }, ref) => {
  const [keyword, setKeyword] = useState<string>('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const placesRef = useRef<any>(null);
  const geocoderRef = useRef<any>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // 외부에서 호출할 수 있는 메서드 노출
  useImperativeHandle(ref, () => ({
    clearSearch: () => {
      setKeyword('');
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }));

  useEffect(() => {
    if (window.kakao && window.kakao.maps) {
      window.kakao.maps.load(() => {
        placesRef.current = new window.kakao.maps.services.Places();
        geocoderRef.current = new window.kakao.maps.services.Geocoder();
      });
    }
  }, []);

  // 차량번호 패턴 감지
  const isCarNumber = (text: string): boolean => {
    const carNumberPattern = /^(\d{2,3}[가-힣]\d{4})|([가-힣]{2}\d{2,3}[가-힣]\d{4})$/;
    return carNumberPattern.test(text.replace(/\s/g, ''));
  };

  // 주소 자동완성 검색
  useEffect(() => {
    if (!keyword.trim() || isCarNumber(keyword.trim())) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    if (!placesRef.current || !geocoderRef.current) {
      return;
    }

    const timer = setTimeout(() => {
      const allResults: any[] = [];

      geocoderRef.current.addressSearch(keyword, (addressResults: any, addressStatus: any) => {
        if (addressStatus === window.kakao.maps.services.Status.OK) {
          const formattedAddresses = addressResults.map((item: any) => ({
            ...item,
            type: 'address',
            display_name: item.address_name,
            road_address: item.road_address?.address_name || null,
            jibun_address: item.address?.address_name || item.address_name,
          }));
          allResults.push(...formattedAddresses);
        }

        placesRef.current.keywordSearch(keyword, (placeResults: any, placeStatus: any) => {
          if (placeStatus === window.kakao.maps.services.Status.OK) {
            const formattedPlaces = placeResults.map((item: any) => ({
              ...item,
              type: 'place',
              display_name: item.place_name,
              road_address: item.road_address_name || null,
              jibun_address: item.address_name,
            }));
            allResults.push(...formattedPlaces);
          }

          if (allResults.length > 0) {
            const sortedResults = [
              ...allResults.filter(item => item.type === 'address'),
              ...allResults.filter(item => item.type === 'place'),
            ];
            setSuggestions(sortedResults.slice(0, 8));
            setShowSuggestions(true);
          } else {
            setSuggestions([]);
            setShowSuggestions(false);
          }
        });
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [keyword]);

  // 외부 클릭 감지
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectSuggestion = (item: any) => {
    setKeyword(item.display_name);
    setShowSuggestions(false);
    console.log(item);
    onSearch(Number(item.y), Number(item.x));
  };

  const handleSearch = () => {
    if (!keyword.trim()) return;

    if (isCarNumber(keyword.trim())) {
      onCarSearch(keyword.trim());
      setShowSuggestions(false);
    } else {
      setShowSuggestions(false);
      if (placesRef.current && geocoderRef.current) {
        geocoderRef.current.addressSearch(keyword, (addressResults: any, addressStatus: any) => {
          if (addressStatus === window.kakao.maps.services.Status.OK && addressResults.length > 0) {
            const first = addressResults[0];
            onSearch(Number(first.y), Number(first.x));
          } else {
            placesRef.current.keywordSearch(keyword, (placeResults: any, placeStatus: any) => {
              if (placeStatus === window.kakao.maps.services.Status.OK && placeResults.length > 0) {
                const first = placeResults[0];
                onSearch(Number(first.y), Number(first.x));
              } else {
                alert('검색 결과를 찾을 수 없습니다.');
              }
            });
          }
        });
      }
    }
  };

  const handleClear = () => {
    setKeyword('');
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  return (
    <div ref={panelRef} className={clsx("relative z-50 shadow-sm", className)}>
      <div className="relative z-50">
        <div className='bg-[#fff]'>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-40" />
            <input
              ref={inputRef}
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              onFocus={() => {
                if (suggestions.length > 0) {
                  setShowSuggestions(true);
                }
              }}
              placeholder="주소, 장소 또는 차량번호를 검색하세요"
              className="w-full pl-10 pr-20 py-2.5 border-2 border-solid border-primary-dark bg-[#fff] rounded-md text-body-md-regular focus:outline-none focus:border-primary-main"
            />
            {keyword && (
              <button
                onClick={handleClear}
                className="absolute right-12 top-1/2 -translate-y-1/2 text-gray-40 hover:text-gray-60 w-[32px] h-[32px] inline-flex items-center justify-center"
              >
                <X size={16} />
              </button>
            )}
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-[32px] h-[32px] bg-primary-main text-white rounded hover:bg-primary-dark transition-colors"
            >
              <Search size={20} strokeWidth={3} color="#fff" />
            </button>
          </div>
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <div className="max-h-[300px] overflow-y-auto border border-gray-40 border-solid bg-[#fff] absolute w-full z-50 shadow-xl shadow-coolgray-40 top-[calc(100%+5px)]">
            {suggestions.map((item, index) => (
              <button
                key={index}
                onClick={() => handleSelectSuggestion(item)}
                className="w-full px-4 py-3 text-left hover:bg-gray-05 border-b border-gray-10 last:border-b-0  hover:bg-coolgray-10"
              >
                <div className="flex items-start gap-2">
                  {item.type === 'address' ? (
                    <MapPin size={16} strokeWidth={3} className="text-primary-main mt-1 flex-shrink-0" />
                  ) : (
                    <Building2 size={16} strokeWidth={2} className="text-green-600 mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-body-sm-strong text-gray-90 truncate">
                        {item.display_name}
                      </p>
                      <span className="text-body-xs-regular text-gray-40 flex-shrink-0">
                        {item.type === 'address' ? '지역' : '장소'}
                      </span>
                    </div>
                    <div className={'flex flex-col mt-1'}>
                      {item.road_address && (
                        <p className="text-body-xs-regular text-gray-60 truncate">
                          도로명: {item.road_address}
                        </p>
                      )}
                      {item.jibun_address && (
                        <p className="text-body-xs-regular text-gray-60 truncate">
                          지번: {item.jibun_address}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

SearchPanel.displayName = 'SearchPanel';

export default SearchPanel;