const { transform } = require('typescript');

/** @type {import('tailwindcss').Config} */
module.exports = {
  mode: 'jit',
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
    './public/**/*.{ts,tsx,js,jsx}',
  ],
  settings: {
    tailwindcss: {
      callees: ['clsx'],
      tags: ['tw'],
    },
  },
  variants: {
    extend: {
      last: ['last-child'],
      first: ['first-child'],
    },
  },
  theme: {
    container: {},
    extend: {
      textAlign: {
        inherit: 'inherit',
      },
      keyframes: {
        'gradient-rotate': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },        
        reverse: {
          '0%': { transform: 'rotate(0)' },
          '100%': { transform: 'rotate(180deg)' },
        },
        highlightAnimation: {
          '0%': {
            backgroundColor: '#ffffff',
          },
          '50%': {
            backgroundColor: '#f2f4f8',
          },
          '100%': {
            backgroundColor: '#ffffff',
          },
        },
        growRotate: {
          '0%': {
            transform: 'scale(1) rotate(0deg)',
          },
          '50%': {
            transform: 'scale(1.2) rotate(10deg)',
          },
          '100%': {
            transform: 'scale(1) rotate(0deg)',
          },
        },
        rotateInfinite: {
          '0%': {
            transform: 'rotate(0deg)',
          },
          '100%': {
            transform: 'rotate(-360deg)',
          },
        },
        rotateOnce: {
          '0%': {
            transform: 'rotate(0deg)',
          },
          '100%': {
            transform: 'rotate(-360deg)',
          },
        },
        'bounce-horizontal': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(10px)' },
        }
      },

      boxShadow: {
        'custom' : '0px 3px 3px 0px rgba(0, 0, 0, 0.10)',
        'custom-2' : '0px 0px 16px 0px rgba(0, 0, 0, 0.08)'
      },

      backgroundImage: {
        'gradient-custom': 'linear-gradient(180deg, #CDEDFF 0%, #FFF2E8 100%)',
        'property-background': 'linear-gradient(180deg, #f7f7f7 8.4%, #eaf0f8 90.54%)',
        'gradient-bottom': 'linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, #FFFFFF 50%)',
        'gradient-company':
          'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.08) 100%)',
        'gradient-finish': 'linear-gradient(180deg, #F6F2FF 8.4%, #ECF4FF 90.54%)',
      },
      animation: {
        reverse: 'reverse .2s linear',
        'grow-rotate': 'growRotate 0.3s ease-in-out',
        'rotate-infinite': 'rotateInfinite 1.2s linear infinite',
        'rotate-once': 'rotateOnce 0.4s ease-in-out',
        'gradient-rotate': 'gradient-rotate 3s ease infinite',
        highlight: 'highlightAnimation 2s ease-out',

        spacing: {
          xxs: '16px',
          xs: '18px',
          sm: '20px',
          md: '24px',
          lg: '32px',
          xlg: '40px',
        },
      },
    },
    screens: {
      'xs': '0px',
      'sm': '600px',
      'md': '900px',
      'lg': '1200px',
      'xl': '1536px',
    },
    fontSize: {
      'body-xs-light': ['12px', { lineHeight: '18px', fontWeight: '300' }],
      'body-sm-light': ['14px', { lineHeight: '20px', fontWeight: '300' }],
      'body-md-light': ['16px', { lineHeight: '24px', fontWeight: '300' }],
      'body-lg-light': ['18px', { lineHeight: '28px', fontWeight: '300' }],

      'body-xs-regular': ['12px', { lineHeight: '18px', fontWeight: '400' }],
      'body-sm-regular': ['14px', { lineHeight: '20px', fontWeight: '400' }],
      'body-md-regular': ['16px', { lineHeight: '24px', fontWeight: '400' }],
      'body-lg-regular': ['18px', { lineHeight: '28px', fontWeight: '400' }],

      'body-xs-medium': ['12px', { lineHeight: '18px', fontWeight: '500' }],
      'body-sm-medium': ['14px', { lineHeight: '20px', fontWeight: '500' }],
      'body-md-medium': ['16px', { lineHeight: '24px', fontWeight: '500' }],
      'body-lg-medium': ['18px', { lineHeight: '28px', fontWeight: '500' }],

      'body-xs-strong': ['12px', { lineHeight: '18px', fontWeight: '700' }],
      'body-sm-strong': ['14px', { lineHeight: '20px', fontWeight: '700' }],
      'body-md-strong': ['16px', { lineHeight: '24px', fontWeight: '700' }],
      'body-lg-strong': ['18px', { lineHeight: '28px', fontWeight: '700' }],

      'body-material-small': ['0.8125rem', {lineHeight: '1.5', fontWeight:'400'}],

      'label-xxs-light': [
        '10px',
        { lineHeight: '14px', fontWeight: '300', letterSpacing: '-0.5px' },
      ],
      'label-xs-light': [
        '12px',
        { lineHeight: '16px', fontWeight: '300', letterSpacing: '-0.5px' },
      ],
      'label-sm-light': [
        '14px',
        { lineHeight: '18px', fontWeight: '300', letterSpacing: '-0.5px' },
      ],
      'label-md-light': [
        '16px',
        { lineHeight: '20px', fontWeight: '300', letterSpacing: '-0.5px' },
      ],
      'label-lg-light': [
        '18px',
        { lineHeight: '24px', fontWeight: '300', letterSpacing: '-0.5px' },
      ],

      'label-xxs-default': [
        '10px',
        { lineHeight: '14px', fontWeight: '500', letterSpacing: '-0.5px' },
      ],
      'label-xs-default': [
        '12px',
        { lineHeight: '16px', fontWeight: '500', letterSpacing: '-0.5px' },
      ],
      'label-sm-default': [
        '14px',
        { lineHeight: '18px', fontWeight: '500', letterSpacing: '-0.5px' },
      ],
      'label-md-default': [
        '16px',
        { lineHeight: '20px', fontWeight: '500', letterSpacing: '-0.5px' },
      ],
      'label-lg-default': [
        '18px',
        { lineHeight: '24px', fontWeight: '500', letterSpacing: '-0.5px' },
      ],

      'label-xxs-strong': [
        '10px',
        { lineHeight: '14px', fontWeight: '700', letterSpacing: '-0.5px' },
      ],
      'label-xs-strong': [
        '12px',
        { lineHeight: '16px', fontWeight: '700', letterSpacing: '-0.5px' },
      ],
      'label-sm-strong': [
        '14px',
        { lineHeight: '18px', fontWeight: '700', letterSpacing: '-0.5px' },
      ],
      'label-md-strong': [
        '16px',
        { lineHeight: '20px', fontWeight: '700', letterSpacing: '-0.5px' },
      ],
      'label-lg-strong': [
        '18px',
        { lineHeight: '24px', fontWeight: '700', letterSpacing: '-0.5px' },
      ],

      'link-lg-light': ['18px', { lineHeight: '24px', fontWeight: 400, letterSpacing: '-0.5px' }],
      'link-md-light': ['16px', { lineHeight: '20px', fontWeight: 400, letterSpacing: '-0.5px' }],
      'link-sm-light': ['14px', { lineHeight: '18px', fontWeight: 400, letterSpacing: '-0.5px' }],
      'link-lg-default': ['18px', { lineHeight: '24px', fontWeight: 500, letterSpacing: '-0.5px' }],
      'link-md-default': ['16px', { lineHeight: '20px', fontWeight: 500, letterSpacing: '-0.5px' }],
      'link-sm-default': ['14px', { lineHeight: '18px', fontWeight: 500, letterSpacing: '-0.5px' }],
      'link-lg-strong': ['18px', { lineHeight: '24px', fontWeight: 700, letterSpacing: '-0.5px' }],
      'link-md-strong': ['16px', { lineHeight: '20px', fontWeight: 700, letterSpacing: '-0.5px' }],
      'link-sm-strong': ['14px', { lineHeight: '18px', fontWeight: 700, letterSpacing: '-0.5px' }],
      'link-xs-strong': ['12px', { lineHeight: '18px', fontWeight: 700 }],

      'heading-xs-medium': ['20px', { lineHeight: '28px', fontWeight: 500 }],
      'heading-sm-medium': ['24px', { lineHeight: '32px', fontWeight: 500 }],
      'heading-md-medium': ['28px', { lineHeight: '36px', fontWeight: 500 }],
      'heading-lg-medium': ['32px', { lineHeight: '40px', fontWeight: 500 }],
      'heading-xl-medium': ['36px', { lineHeight: '44px', fontWeight: 500 }],
      'heading-xxl-medium': ['40px', { lineHeight: '52px', fontWeight: 500 }],

      'heading-xs-strong': ['20px', { lineHeight: '28px', fontWeight: 700 }],
      'heading-sm-strong': ['24px', { lineHeight: '32px', fontWeight: 700 }],
      'heading-md-strong': ['28px', { lineHeight: '36px', fontWeight: 700 }],
      'heading-lg-strong': ['32px', { lineHeight: '40px', fontWeight: 700 }],
      'heading-xl-strong': ['36px', { lineHeight: '44px', fontWeight: 700 }],
      'heading-xxl-strong': ['40px', { lineHeight: '52px', fontWeight: 700 }],

      'display-xxs': ['32px', { lineHeight: '40px', fontWeight: 700 }],
      'display-xs': ['40px', { lineHeight: '48px', fontWeight: 700 }],
      'display-sm': ['48px', { lineHeight: '60px', fontWeight: 700 }],
      'display-md': ['60px', { lineHeight: '72px', fontWeight: 700 }],
      'display-lg': ['80px', { lineHeight: '100px', fontWeight: 700 }],
    },
    colors: {
      transparent: 'transparent',
      // primary: {
      //   dark: {
      //     50: '#002b43',
      //     40: '#024469',
      //     30: '#005a8e',
      //     20: '#0071b2',
      //     10: '#0081cc',
      //   },
      //   default: '#129ded',
      //   light: {
      //     40: '#ecf8ff',
      //     30: '#cdedff',
      //     20: '#92d7ff',
      //     10: '#58c2ff',
      //   },
      // },
      primary: {
        main: '#2196f3',
        dark: '#1976d2',
        light: '#64b5f6',
      },
      secondary: {
        light: '#7891ee',
        default: '#516fdd',
        dark: '#4c5bca',
      },
      tertiary: {
        light: '#be9bf4',
        default: '#a772fd',
        dark: '#8563e9',
      },
      accent: {
        light: '#ff8cca',
        default: '#ff55b1',
        dark: '#ee2d94',
      },
      carsuri : {
        jinblue : '#3182f6' 
      },
      error: '#fa4d56',
      success: '#42be65',

      gray: {
        100: '#161616',
        90: '#262626',
        80: '#393939',
        70: '#525252',
        60: '#6f6f6f',
        50: '#8d8d8d',
        40: '#a8a8a8',
        30: '#c6c6c6',
        20: '#e0e0e0',
        15: '#ededed',
        10: '#f4f4f4',
      },

      coolgray: {
        100: '#121619',
        90: '#21272a',
        80: '#343a3f',
        70: '#4d5358',
        60: '#697077',
        50: '#878d96',
        40: '#a2a9b0',
        30: '#c1c7cd',
        20: '#dde1e6',
        15: '#e8ebef',
        10: '#f2f4f8',
      },

      red: {
        100: '#2d0709',
        90: '#520408',
        80: '#750e13',
        70: '#a2191f',
        60: '#da1e28',
        50: '#fa4d56',
        40: '#ff8389',
        30: '#ffb3b8',
        20: '#ffd7d9',
        10: '#fff1f1',
      },

      pink: {
        100: '#4a0028',
        90: '#7e0044',
        80: '#a40058',
        70: '#df0078',
        60: '#ee2d94',
        50: '#ff55b1',
        40: '#ff8cca',
        30: '#ffaeda',
        20: '#ffc7e5',
        10: '#ffeaf5',
      },

      purple: {
        100: '#1c0f30',
        90: '#31135e',
        80: '#491d8b',
        70: '#6929c4',
        60: '#8a3ffc',
        50: '#a56eff',
        40: '#be95ff',
        30: '#d4bbff',
        20: '#e8daff',
        10: '#f6f2ff',
        'opacity-10': '#8A3FFC1A',
      },
      blue: {
        100: '#001141',
        90: '#001D6C',
        80: '#002D9C',
        70: '#0043CE',
        60: '#0F62FE',
        50: '#4589FF',
        40: '#78A9FF',
        30: '#A6C8FF',
        20: '#D0E2FF',
        10: '#EDF5FF',
        'opacity-10': '#516FDD1A',
      },

      cyon: {
        100: '#061727',
        90: '#012749',
        80: '#003a6d',
        70: '#00539a',
        60: '#0072c3',
        50: '#1192e8',
        40: '#33b1ff',
        30: '#82cfff',
        20: '#bae6ff',
        10: '#e5f6ff',
      },

      teal: {
        100: '#081a1c',
        90: '#022b30',
        80: '#004144',
        70: '#005d5d',
        60: '#007d79',
        50: '#009d9a',
        40: '#08bdba',
        30: '#3ddbd9',
        20: '#9ef0f0',
        10: '#d9fbfb',
      },

      green: {
        100: ' #071908',
        90: '#022d0d',
        80: '#044317',
        70: '#0e6027',
        60: '#198038',
        50: '#24a148',
        40: '#42be65',
        30: '#6fdc8c',
        20: '#a7f0ba',
        10: '#defbe6',
      },

      orange: {
        100: '#231000',
        90: '#3e1a00',
        80: '#5e2900',
        70: '#8a3800',
        60: '#ba4e00',
        50: '#eb6200',
        40: '#ff832b',
        30: '#ffb784',
        20: '#ffd9be',
        10: '#fff2e8',
      },

      yellow: {
        100: '#1c1500',
        90: '#302400',
        80: '#483700',
        70: '#684e00',
        60: '#8e6a00',
        50: '#b28600',
        40: '#d2a106',
        30: '#f1c21b',
        20: '#fddc69',
        10: '#fcf4d6',
      },

      opacity: {
        black: {
          100: '#000000',
          90: '#000000e5',
          80: '#000000cc',
          70: '#000000b2',
          60: '#00000099',
          50: '#00000080',
          40: '#00000066',
          30: '#0000004d',
          20: '#00000033',
          10: '#0000001a',
          5: '#0000000d',
        },
        white: {
          100: '#ffffff',
          90: '#ffffffe5',
          80: '#ffffffcc',
          70: '#ffffffb2',
          60: '#ffffff99',
          50: '#ffffff80',
          40: '#ffffff66',
          30: '#ffffff4d',
          20: '#ffffff33',
          10: '#ffffff1a',
          5: '#ffffff0d',
        },
      },

      gradient: {
        start: '#EDF5FF',
        end: '#F6F2FF',
        'opacity-white': {
          start: '#ffffff00',
          end: '#ffffff',
        },
      },

      legacy: {
        'blue-muted': '#7790ad',
        // 'border-gray': '#ddd',
        'border-gray': '#ccc',
        'text-default': '#222',
      },

      sns: {
        naver: '#00C73C',
        kakao: '#FEE500',
        facebook: '#1877F2',
      },

      // 텍스트 색상 정의
      text: {
        default: '#161616', // gray-100
        light: '#393939', // gray-100
        lighter: '#6f6f6f', // gray-100
        soft: '#8d8d8d', // gray-50
        white: '#ffffff', // opacity-white-100
        'white-light': '#ffffffe5', // opacity-white-90
        'white-lighter': '#ffffffcc', // opacity-white-80
        disabled: '#525252', // gray-70
        placeholder: '#8d8d8d', // gray-50
        link: '#0043CE', // blue-70
        'link-hover': '#002D9C', // blue-80
        primary: '#129ded', // primary
        'primary-hover': '#0081cc', // primary-dark-10
        error: '#fa4d56',
        success: '#42be65',
        'secondary-dark': '#4c5bca', // secondary-dark
        'tertiary-dark': '#8563e9', // tertiary-dark
        'accent-dark': '#ee2d94', // accent-dark
        'cg-dark': '#21272a', // coolgray-90
        'cg-default': '#4D5358', // coolgray-70
        'cg-light': '#878D96', // coolgray-50
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide'),
    function ({ addVariant }) {
      addVariant('mobile', '.mobile &');
    },
  ],
  corePlugins: {
    preflight: false, // MUI CssBaseline 사용
  },
};
