// const postIos = {
//   send: function (key: string, requestValue: any, listener: any) {
//     if (typeof window._postIosListener == 'undefined') window._postIosListener = {};

//     window._postIosListener[key] = listener;

//     window.webkit.messageHandlers.planetHandler.postMessage({ key: key, value: requestValue });
//     return true;
//   },
//   callback: function (key: string, returnValue: any) {
//     try {
//       window._postIosListener[key](returnValue);
//     } catch (e) {
//       console.log(e);
//       console.log(key + ' :: ' + returnValue);
//     }
//   },
// };
// const ua = navigator.userAgent.toLocaleLowerCase();
// const isIPhoneApp = /app_planet_ios/i.test(ua);

// var postIos = {
// 	send: function(key :any, requestValue:any, listener:any) {
// 		if (isIPhoneApp) {
// 			if (typeof window._postIosListener == 'undefined')
// 				window._postIosListener = {};

// 			window._postIosListener[key] = listener;

// 			window.webkit.messageHandlers.planetHandler.postMessage({key: key, value: requestValue});
// 			return true;
// 		} else {
// 			return false;
// 		}
// 	},
// 	callback: function(key:any, returnValue:any) {
// 		try {
// 			window._postIosListener[key](returnValue);
// 		} catch(e) {
// 			console.log(e);
// 			console.log(key + ' :: ' + returnValue);
// 		}
// 	}
// };

// // ios-bridge.ts
// declare global {
//   interface Window {
//     _postIosListener: Record<string, (returnValue: any) => void>;
//     webkit?: {
//       messageHandlers: {
//         planetHandler: {
//           postMessage: (message: { key: string; value: any }) => void;
//         };
//       };
//     };
//   }
// }

// const isIPhoneApp = typeof navigator !== 'undefined' && /app_planet_ios/i.test(navigator.userAgent.toLocaleLowerCase());

// export interface PostIos {
//   send: (key: string, requestValue: any, listener: (returnValue: any) => void) => boolean;
//   callback: (key: string, returnValue: any) => void;
// }

// const ua = navigator.userAgent.toLocaleLowerCase();
// const isIPhoneApp = /app_planet_ios/i.test(ua);

// export const postIos: PostIos = {
//   send: function (key: string, requestValue: any, listener: (returnValue: any) => void) {
//     if (typeof window === 'undefined') return false;

//     if (isIPhoneApp) {
//       if (!window._postIosListener) {
//         window._postIosListener = {};
//       }

//       window._postIosListener[key] = listener;

//       if (window.webkit?.messageHandlers?.planetHandler) {
//         window.webkit.messageHandlers.planetHandler.postMessage({
//           key: key,
//           value: requestValue,
//         });
//         return true;
//       }
//       return false;
//     }
//     return false;
//   },

//   callback: function (key: string, returnValue: any) {
//     if (typeof window === 'undefined') return;

//     try {
//       if (window._postIosListener && window._postIosListener[key]) {
//         window._postIosListener[key](returnValue);
//       }
//     } catch (e) {
//       console.error('iOS callback error:', e);
//       console.error('Key:', key, 'ReturnValue:', returnValue);
//     }
//   },
// };
const ua = navigator.userAgent.toLocaleLowerCase();
const isIPhoneApp = /app_planet_ios/i.test(ua);
export var postIos = {
	
	send: function(key, requestValue, listener) {
		if (isIPhoneApp) {
			if (typeof window._postIosListener == 'undefined')
				window._postIosListener = {};

			window._postIosListener[key] = listener;

			webkit.messageHandlers.planetHandler.postMessage({key: key, value: requestValue});
			return true;
		} else {
			return false;
		}
	},
	callback: function(key, returnValue) {
		try {
			window._postIosListener[key](returnValue);
		} catch(e) {
			console.log(e);
			console.log(key + ' :: ' + returnValue);
		}
	}
};



export const _openLink = (url) => {
  const ua = navigator.userAgent.toLocaleLowerCase();
  const isIPhoneApp = /app_planet_ios/i.test(ua);
  const isAndroidApp = window.Android?.isApp();

  if (isAndroidApp) {
    window.Android.openLink(url);
  } else if (isIPhoneApp) {
    postIos.send('openLink', { url }, function (res) {});
  } else {
    window.open(url);
  }
};
