'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import axios from 'axios';
import { APIS } from '../api';

// 마크다운 렌더링을 위한 라이브러리
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface StructuredMessage {
  type: 'simple' | 'structured' | 'product_list';
  products?: any;
  summary?: string;
  content: string;
  points?: string[];
  recommendation?: string;
  links?: Array<{ text: string; url: string }>;
  action?: 'request_location';
}

// ReactMarkdown 커스텀 렌더러 - Simple 타입용
const SimpleMarkdownRenderers = {
  p: ({ ...props }) => (
    <p className="text-body-sm-regular leading-relaxed" {...props} />
  ),
  strong: ({ ...props }) => (
    <strong className="font-bold" {...props} />
  ),
  em: ({ ...props }) => (
    <em className="italic" {...props} />
  ),
  ul: ({ ...props }) => (
    <ul className="list-disc pl-5 space-y-1" {...props} />
  ),
  li: ({ ...props }) => (
    <li className="text-body-sm-regular" {...props} />
  ),
};

// ReactMarkdown 커스텀 렌더러 - Structured/Product List 타입용
const StructuredMarkdownRenderers = {
  p: ({ ...props }) => (
    <p className="text-body-md-regular leading-relaxed whitespace-pre-wrap" {...props} />
  ),
  ul: ({ ...props }) => (
    <ul className="list-disc pl-5 space-y-1" {...props} />
  ),
  li: ({ ...props }) => (
    <li className="text-body-md-regular" {...props} />
  ),
  strong: ({ ...props }) => (
    <strong className="font-bold" {...props} />
  ),
  em: ({ ...props }) => (
    <em className="italic" {...props} />
  ),
  h1: ({ ...props }) => (
    <h1 className="text-xl font-bold mt-4 mb-2" {...props} />
  ),
  h2: ({ ...props }) => (
    <h2 className="text-lg font-bold mt-3 mb-2" {...props} />
  ),
  h3: ({ ...props }) => (
    <h3 className="text-base font-bold mt-2 mb-1" {...props} />
  ),
};

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Array<{role: string, content: string | StructuredMessage}>>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const suggestedQuestions = [
    "오늘 이곳의 날씨 어때?",
    "내 주변 주유소",
    "근처 개방된 화장실",
    "엔진오일 등급별 차이는",
    "내차에 들어가는 배터리 용량은?",
    "카쿠리의 장/단점은?",
    "자동차 보험 저렴한 곳"
  ];

  const fetchGetZone = async() => {
    try {
      const res = await APIS.reserves.v1.products.getProductList({
        typeIds: ['engine_oil'],
        carId: 738,
        productSort: 'DEFAULT'
      });
      return res;
    } catch (error: any) {
      if (error.name === 'AbortError') {
        console.log('Zone API 호출이 중단됨');
        return null;
      }
      throw error;
    }
  }

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('위치 권한 거부:', error);
        }
      );
    }
    setTimeout(() => {
      fetchGetZone();
    }, 1000)
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!isLoading && messages.length > 0) {
      inputRef.current?.focus();
    }
  }, [isLoading]);

  // 위치 권한 요청 함수
  const requestLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          
          // 마지막 사용자 메시지 찾아서 재전송
          const lastUserMessage = messages.filter(m => m.role === 'user').pop();
          if (lastUserMessage) {
            setIsLoading(true);
            const enrichedMessage = `${lastUserMessage.content} (내 위치: 위도 ${position.coords.latitude}, 경도 ${position.coords.longitude})`;
            
            fetch('/api/chat', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ 
                messages: [...messages.filter(m => m.role !== 'assistant' || (typeof m.content === 'object' && m.content.action !== 'request_location')).map(m => ({
                  role: m.role,
                  content: typeof m.content === 'string' ? m.content : JSON.stringify(m.content)
                })), { role: 'user', content: enrichedMessage }]
              }),
            })
            .then(res => res.json())
            .then(jsonResponse => {
              setMessages(prev => [...prev.filter(m => !(m.role === 'assistant' && typeof m.content === 'object' && m.content.action === 'request_location')), {
                role: 'assistant',
                content: jsonResponse,
              }]);
            })
            .catch(error => {
              console.error('Error:', error);
            })
            .finally(() => {
              setIsLoading(false);
            });
          }
        },
        (error) => {
          console.error('위치 권한 거부:', error);
          setMessages(prev => [...prev.filter(m => !(m.role === 'assistant' && typeof m.content === 'object' && m.content.action === 'request_location')), {
            role: 'assistant',
            content: {
              type: 'simple',
              content: '위치 권한이 거부됐어. 수동으로 지역을 알려줘도 돼.'
            }
          }]);
        }
      );
    }
  };

  const handleLocationDecline = () => {
    setMessages(prev => [...prev.filter(m => !(m.role === 'assistant' && typeof m.content === 'object' && m.content.action === 'request_location')), {
      role: 'assistant',
      content: {
        type: 'simple',
        content: '알았어. 수동으로 지역을 알려줘도 돼.'
      }
    }]);
  };

  // Structured 메시지 렌더링
  const renderStructuredMessage = (data: StructuredMessage) => {
    // Simple 타입
    if (data.type === 'simple') {
      return (
        <div className="markdown-content">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={SimpleMarkdownRenderers}
          >
            {data.content}
          </ReactMarkdown>
        </div>
      );
    }

    // Product List 타입
    if (data.type === 'product_list') {
      return (
        <div className="space-y-3 relative">
          {data.content && (
            <div className="mb-4 markdown-content">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={StructuredMarkdownRenderers}
              >
                {data.content}
              </ReactMarkdown>
            </div>
          )}

          {/* 상품 카드 */}
          {data.products && data.products.length > 0 && (
            <div className="space-y-3 flex overflow-auto">
              <div className="flex gap-4">
                {data.products.map((product, idx) => (
                  <div key={idx} className="bg-[#fff] border border-coolgray-20 rounded-lg overflow-hidden hover:border-primary-main transition-colors w-[400px]">
                    {/* 이미지 */}
                    {product.thumbnailImage && (
                      <div className="w-full h-40 bg-[#fff] relative">
                        <img 
                          src={product.thumbnailImage} 
                          alt={product.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    
                    <div className="p-4">
                      {/* 상단: 브랜드 & 베스트셀러 */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-body-sm-medium text-coolgray-60">{product.brandName}</span>
                        <div className="flex gap-2">
                          {product.recommendationStatus === 'BEST_SELLER' && (
                            <span className="px-2 py-1 bg-primary-light text-primary-main text-label-xs-strong rounded">
                              베스트셀러
                            </span>
                          )}
                          {product.recommendationStatus === 'RECOMMEND_CARSURI' && (
                            <span className="px-2 py-1 bg-blue-10 text-primary-dark text-label-xs-strong rounded">
                              카수리 추천
                            </span>
                          )}
                        </div>
                      </div>

                      {/* 상품명 */}
                      <h3 className="text-body-md-strong text-text-default mb-1">{product.name}</h3>
                      
                      {/* 부품명 */}
                      {product.partName && (
                        <p className="text-body-sm-regular text-coolgray-50 mb-2">{product.partName}</p>
                      )}

                      {/* 등급 */}
                      {product.gradeName && (
                        <div className="inline-flex items-center gap-1 px-2 py-1 bg-coolgray-10 rounded mb-2">
                          <span className="text-label-xs-default text-coolgray-70">{product.gradeName}</span>
                        </div>
                      )}

                      {/* 설명 */}
                      {product.subExplain && (
                        <p className="text-body-sm-regular text-text-light mb-3">{product.subExplain}</p>
                      )}

                      {/* 하단: 가격 & 상세보기 */}
                      <div className="flex items-center justify-between pt-3 border-t border-coolgray-20">
                        <span className="text-body-lg-strong text-primary-main">{product.price}</span>
                        {product.introPageUrl && (
                          <a
                            href={product.introPageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 bg-primary-main text-text-white rounded-lg text-body-sm-medium hover:bg-primary-dark transition-colors"
                          >
                            상세보기
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.recommendation && (
            <div className="bg-blue-10 rounded-lg p-3 mt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">💡</span>
                <span className="text-body-lg-strong text-primary-dark">추천</span>
              </div>
              <p className="text-body-sm-regular text-text-default">{data.recommendation}</p>
            </div>
          )}

          {data.links && data.links.length > 0 && (
            <div className="pt-2 flex gap-3">
              {data.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-link-sm-default text-text-link hover:text-text-link-hover underline"
                >
                  🔗 {link.text}
                </a>
              ))}
            </div>
          )}
        </div>
      );
    }

    // Structured 타입
    return (
      <div className="space-y-3 relative">
        {data.content && (
          <div className="markdown-content">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={StructuredMarkdownRenderers}
            >
              {data.content}
            </ReactMarkdown>
          </div>
        )}

        {/* 위치 권한 요청 버튼 */}
        {data.action === 'request_location' && (
          <div className="flex gap-2 mt-3">
            <button
              onClick={requestLocation}
              className="px-4 py-2 bg-primary-main text-text-white rounded-lg text-body-sm-medium hover:bg-primary-dark transition-colors"
            >
              위치권한 허용
            </button>
            <button
              onClick={handleLocationDecline}
              className="px-4 py-2 bg-coolgray-30 text-text-default rounded-lg text-body-sm-medium hover:bg-coolgray-40 transition-colors"
            >
              아니오
            </button>
          </div>
        )}

        {data.points && data.points.length > 0 && (
          <div className="bg-text-white rounded-lg p-3">
            <ul className="space-y-1">
              {data.points.map((point, idx) => (
                <li key={idx} className="text-body-sm-regular text-text-light flex items-start gap-2">
                  <span className="text-primary-main">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.recommendation && (
          <div className="bg-blue-10 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">💡</span>
              <span className="text-body-lg-strong text-primary-dark">추천</span>
            </div>
            <p className="text-body-sm-regular text-text-default">{data.recommendation}</p>
          </div>
        )}

        {data.links && data.links.length > 0 && (
          <div className="pt-2 flex gap-3">
            {data.links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-link-sm-default text-text-link hover:text-text-link-hover underline"
              >
                🔗 {link.text}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  };

  const sendMessage = async (messageText?: string) => {
    const textToSend = messageText || input;
    if (!textToSend.trim() || isLoading) return;

    let enrichedMessage = textToSend;
    if ((textToSend.includes('주변') || textToSend.includes('근처')) && userLocation) {
      enrichedMessage = `${textToSend} (내 위치: 위도 ${userLocation.lat}, 경도 ${userLocation.lng})`;
    }

    const userMessage = { role: 'user', content: textToSend };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          messages: [...messages.map(m => ({
            role: m.role,
            content: typeof m.content === 'string' ? m.content : JSON.stringify(m.content)
          })), { role: 'user', content: enrichedMessage }]
        }),
      });

      if (!response.ok) {
        throw new Error('API 호출 실패');
      }

      const jsonResponse = await response.json();
      
      // 디버깅용 로그
      console.log('API Response:', jsonResponse);
      console.log('Content:', jsonResponse.content);
      
      setMessages([...newMessages, {
        role: 'assistant',
        content: jsonResponse,
      }]);

    } catch (error) {
      console.error('Error:', error);
      setMessages([...newMessages, {
        role: 'assistant',
        content: {
          type: 'simple',
          content: '죄송합니다. 오류가 발생했습니다.',
        },
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-opacity-white-100">
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto">
          {messages.length === 0 ? (
            <div className="space-y-6 pt-8">
              <div className="space-y-2">
                <h1 className="text-heading-sm-strong text-primary-main">
                  <span className='text-primary-dark text-heading-lg-medium font-extrabold'>AI CARSURI</span> 무엇이든 물어보세요!
                </h1>
                {!userLocation && (
                  <p className="text-body-sm-regular text-text-soft">
                    💡 위치 권한을 허용하면 주변 정보를 더 정확하게 알려드릴 수 있어요
                  </p>
                )}
              </div>

              <div className="">
                {suggestedQuestions.map((question, idx) => (
                  <button
                    key={idx}
                    onClick={() => sendMessage(question)}
                    className="w-full flex items-center gap-3 rounded-2xl transition-colors text-left hover:border-primary-main p-3 border border-solid border-coolgray-20 [&+&]:mt-3"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-coolgray-50" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-body-sm-regular text-text-default">{question}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start relative'}`}>
                  {
                    msg.role === 'assistant' && typeof msg.content === 'object' && (
                      <div className='absolute flex items-center gap-3 top-[-12px] left-[15px] bg-[#fff] px-2 rounded-xl border border-solid border-primary-dark'>
                        <p className='text-primary-dark font-extrabold'>AI CARSURI</p>
                      </div>
                    )
                  }
                  <div className={`max-w-[90%] ${
                    msg.role === 'user' 
                      ? 'bg-primary-main text-text-white rounded-3xl rounded-tr-md' 
                      : 'bg-coolgray-10 rounded-3xl rounded-tl-md pt-6 min-w-[140px]'
                  } px-5 py-3`}>
                    {msg.role === 'assistant' && typeof msg.content === 'object'
                      ? renderStructuredMessage(msg.content as StructuredMessage)
                      : <p className="text-body-sm-strong leading-relaxed whitespace-pre-wrap">{msg.content as string}</p>
                    }
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-coolgray-10 rounded-3xl rounded-tl-md px-5 py-3">
                    <div className="flex items-center gap-3">
                      <svg className="w-4 h-4 animate-spin text-primary-main" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="text-body-sm-regular text-text-soft">생각 중...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="pb-4">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            className="flex-1 border border-solid border-coolgray-30 rounded-full px-5 py-3 text-body-sm-regular focus:outline-none focus:border-primary-main"
            placeholder="카수리에게 무엇이든 물어 보세요!"
            disabled={isLoading}
          />
          <button 
            onClick={() => sendMessage()}
            disabled={isLoading || !input.trim()}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
              isLoading || !input.trim()
                ? 'bg-coolgray-30 cursor-not-allowed' 
                : 'bg-primary-main hover:bg-primary-dark'
            }`}
          >
            <svg 
              className="w-6 h-6 text-text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M5 10l7-7m0 0l7 7m-7-7v18" 
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}