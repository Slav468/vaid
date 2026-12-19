(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) return;
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) processPreload(link);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") continue;
      for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep) return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
let filesStore = [];
function initUploadComponent() {
  const block = document.querySelector("[data-fls-upload]");
  if (!block) return;
  const input = block.querySelector("#upload-input");
  const previewContainer = block.querySelector("#upload-preview");
  if (!input || !previewContainer) return;
  bindUploadHandler(
    input,
    (files) => handleFilesUpload(files, previewContainer, block, input)
  );
}
function bindUploadHandler(input, callback) {
  input.addEventListener("change", () => {
    const files = Array.from(input.files || []);
    if (files.length) callback(files);
  });
}
function handleFilesUpload(files, previewContainer, block, input) {
  files.forEach((file) => {
    filesStore.push(file);
    const url = createPreviewURL(file);
    const item = createPreviewItem(url, file, input);
    previewContainer.appendChild(item);
  });
  updateInputFiles(input);
  markAsFilled(block);
}
function createPreviewURL(file) {
  return URL.createObjectURL(file);
}
function createPreviewItem(url, file, input) {
  const wrapper = document.createElement("div");
  wrapper.className = "upload-preview__item";
  const img = document.createElement("img");
  img.src = url;
  const removeBtn = document.createElement("button");
  removeBtn.className = "upload-preview__remove";
  removeBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.87587 2.876C3.31549 2.43637 4.02826 2.43637 4.46788 2.876L17.204 15.6122C17.6437 16.0518 17.6437 16.7645 17.204 17.2042C16.7644 17.6438 16.0516 17.6438 15.612 17.2042L2.87586 4.46801C2.43624 4.02839 2.43624 3.31562 2.87587 2.876Z" fill="currentColor"/><path d="M2.79601 17.124C2.35639 16.6844 2.35639 15.9716 2.79601 15.532L15.5322 2.79587C15.9718 2.35625 16.6846 2.35625 17.1242 2.79587C17.5638 3.23549 17.5638 3.94826 17.1242 4.38789L4.38803 17.124C3.9484 17.5637 3.23563 17.5637 2.79601 17.124Z" fill="currentColor"/></svg>`;
  removeBtn.addEventListener("click", () => {
    wrapper.remove();
    filesStore = filesStore.filter((f2) => f2 !== file);
    updateInputFiles(input);
  });
  wrapper.appendChild(removeBtn);
  wrapper.appendChild(img);
  return wrapper;
}
function updateInputFiles(input) {
  const dt = new DataTransfer();
  filesStore.forEach((file) => dt.items.add(file));
  input.files = dt.files;
}
function markAsFilled(container) {
  container.classList.add("has-image");
}
window.addEventListener("load", initUploadComponent);
function isObject$1(obj) {
  return obj !== null && typeof obj === "object" && "constructor" in obj && obj.constructor === Object;
}
function extend$1(target = {}, src = {}) {
  const noExtend = ["__proto__", "constructor", "prototype"];
  Object.keys(src).filter((key) => noExtend.indexOf(key) < 0).forEach((key) => {
    if (typeof target[key] === "undefined") target[key] = src[key];
    else if (isObject$1(src[key]) && isObject$1(target[key]) && Object.keys(src[key]).length > 0) {
      extend$1(target[key], src[key]);
    }
  });
}
const ssrDocument = {
  body: {},
  addEventListener() {
  },
  removeEventListener() {
  },
  activeElement: {
    blur() {
    },
    nodeName: ""
  },
  querySelector() {
    return null;
  },
  querySelectorAll() {
    return [];
  },
  getElementById() {
    return null;
  },
  createEvent() {
    return {
      initEvent() {
      }
    };
  },
  createElement() {
    return {
      children: [],
      childNodes: [],
      style: {},
      setAttribute() {
      },
      getElementsByTagName() {
        return [];
      }
    };
  },
  createElementNS() {
    return {};
  },
  importNode() {
    return null;
  },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: ""
  }
};
function getDocument() {
  const doc = typeof document !== "undefined" ? document : {};
  extend$1(doc, ssrDocument);
  return doc;
}
const ssrWindow = {
  document: ssrDocument,
  navigator: {
    userAgent: ""
  },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: ""
  },
  history: {
    replaceState() {
    },
    pushState() {
    },
    go() {
    },
    back() {
    }
  },
  CustomEvent: function CustomEvent2() {
    return this;
  },
  addEventListener() {
  },
  removeEventListener() {
  },
  getComputedStyle() {
    return {
      getPropertyValue() {
        return "";
      }
    };
  },
  Image() {
  },
  Date() {
  },
  screen: {},
  setTimeout() {
  },
  clearTimeout() {
  },
  matchMedia() {
    return {};
  },
  requestAnimationFrame(callback) {
    if (typeof setTimeout === "undefined") {
      callback();
      return null;
    }
    return setTimeout(callback, 0);
  },
  cancelAnimationFrame(id) {
    if (typeof setTimeout === "undefined") {
      return;
    }
    clearTimeout(id);
  }
};
function getWindow() {
  const win = typeof window !== "undefined" ? window : {};
  extend$1(win, ssrWindow);
  return win;
}
function classesToTokens(classes2 = "") {
  return classes2.trim().split(" ").filter((c2) => !!c2.trim());
}
function deleteProps(obj) {
  const object = obj;
  Object.keys(object).forEach((key) => {
    try {
      object[key] = null;
    } catch (e2) {
    }
    try {
      delete object[key];
    } catch (e2) {
    }
  });
}
function nextTick(callback, delay = 0) {
  return setTimeout(callback, delay);
}
function now() {
  return Date.now();
}
function getComputedStyle$1(el) {
  const window2 = getWindow();
  let style;
  if (window2.getComputedStyle) {
    style = window2.getComputedStyle(el, null);
  }
  if (!style && el.currentStyle) {
    style = el.currentStyle;
  }
  if (!style) {
    style = el.style;
  }
  return style;
}
function getTranslate(el, axis = "x") {
  const window2 = getWindow();
  let matrix;
  let curTransform;
  let transformMatrix;
  const curStyle = getComputedStyle$1(el);
  if (window2.WebKitCSSMatrix) {
    curTransform = curStyle.transform || curStyle.webkitTransform;
    if (curTransform.split(",").length > 6) {
      curTransform = curTransform.split(", ").map((a2) => a2.replace(",", ".")).join(", ");
    }
    transformMatrix = new window2.WebKitCSSMatrix(curTransform === "none" ? "" : curTransform);
  } else {
    transformMatrix = curStyle.MozTransform || curStyle.OTransform || curStyle.MsTransform || curStyle.msTransform || curStyle.transform || curStyle.getPropertyValue("transform").replace("translate(", "matrix(1, 0, 0, 1,");
    matrix = transformMatrix.toString().split(",");
  }
  if (axis === "x") {
    if (window2.WebKitCSSMatrix) curTransform = transformMatrix.m41;
    else if (matrix.length === 16) curTransform = parseFloat(matrix[12]);
    else curTransform = parseFloat(matrix[4]);
  }
  if (axis === "y") {
    if (window2.WebKitCSSMatrix) curTransform = transformMatrix.m42;
    else if (matrix.length === 16) curTransform = parseFloat(matrix[13]);
    else curTransform = parseFloat(matrix[5]);
  }
  return curTransform || 0;
}
function isObject(o2) {
  return typeof o2 === "object" && o2 !== null && o2.constructor && Object.prototype.toString.call(o2).slice(8, -1) === "Object";
}
function isNode(node) {
  if (typeof window !== "undefined" && typeof window.HTMLElement !== "undefined") {
    return node instanceof HTMLElement;
  }
  return node && (node.nodeType === 1 || node.nodeType === 11);
}
function extend(...args) {
  const to = Object(args[0]);
  const noExtend = ["__proto__", "constructor", "prototype"];
  for (let i2 = 1; i2 < args.length; i2 += 1) {
    const nextSource = args[i2];
    if (nextSource !== void 0 && nextSource !== null && !isNode(nextSource)) {
      const keysArray = Object.keys(Object(nextSource)).filter((key) => noExtend.indexOf(key) < 0);
      for (let nextIndex = 0, len = keysArray.length; nextIndex < len; nextIndex += 1) {
        const nextKey = keysArray[nextIndex];
        const desc = Object.getOwnPropertyDescriptor(nextSource, nextKey);
        if (desc !== void 0 && desc.enumerable) {
          if (isObject(to[nextKey]) && isObject(nextSource[nextKey])) {
            if (nextSource[nextKey].__swiper__) {
              to[nextKey] = nextSource[nextKey];
            } else {
              extend(to[nextKey], nextSource[nextKey]);
            }
          } else if (!isObject(to[nextKey]) && isObject(nextSource[nextKey])) {
            to[nextKey] = {};
            if (nextSource[nextKey].__swiper__) {
              to[nextKey] = nextSource[nextKey];
            } else {
              extend(to[nextKey], nextSource[nextKey]);
            }
          } else {
            to[nextKey] = nextSource[nextKey];
          }
        }
      }
    }
  }
  return to;
}
function setCSSProperty(el, varName, varValue) {
  el.style.setProperty(varName, varValue);
}
function animateCSSModeScroll({
  swiper,
  targetPosition,
  side
}) {
  const window2 = getWindow();
  const startPosition = -swiper.translate;
  let startTime = null;
  let time;
  const duration = swiper.params.speed;
  swiper.wrapperEl.style.scrollSnapType = "none";
  window2.cancelAnimationFrame(swiper.cssModeFrameID);
  const dir = targetPosition > startPosition ? "next" : "prev";
  const isOutOfBound = (current, target) => {
    return dir === "next" && current >= target || dir === "prev" && current <= target;
  };
  const animate = () => {
    time = (/* @__PURE__ */ new Date()).getTime();
    if (startTime === null) {
      startTime = time;
    }
    const progress = Math.max(Math.min((time - startTime) / duration, 1), 0);
    const easeProgress = 0.5 - Math.cos(progress * Math.PI) / 2;
    let currentPosition = startPosition + easeProgress * (targetPosition - startPosition);
    if (isOutOfBound(currentPosition, targetPosition)) {
      currentPosition = targetPosition;
    }
    swiper.wrapperEl.scrollTo({
      [side]: currentPosition
    });
    if (isOutOfBound(currentPosition, targetPosition)) {
      swiper.wrapperEl.style.overflow = "hidden";
      swiper.wrapperEl.style.scrollSnapType = "";
      setTimeout(() => {
        swiper.wrapperEl.style.overflow = "";
        swiper.wrapperEl.scrollTo({
          [side]: currentPosition
        });
      });
      window2.cancelAnimationFrame(swiper.cssModeFrameID);
      return;
    }
    swiper.cssModeFrameID = window2.requestAnimationFrame(animate);
  };
  animate();
}
function elementChildren(element, selector = "") {
  const window2 = getWindow();
  const children = [...element.children];
  if (window2.HTMLSlotElement && element instanceof HTMLSlotElement) {
    children.push(...element.assignedElements());
  }
  if (!selector) {
    return children;
  }
  return children.filter((el) => el.matches(selector));
}
function elementIsChildOfSlot(el, slot) {
  const elementsQueue = [slot];
  while (elementsQueue.length > 0) {
    const elementToCheck = elementsQueue.shift();
    if (el === elementToCheck) {
      return true;
    }
    elementsQueue.push(...elementToCheck.children, ...elementToCheck.shadowRoot ? elementToCheck.shadowRoot.children : [], ...elementToCheck.assignedElements ? elementToCheck.assignedElements() : []);
  }
}
function elementIsChildOf(el, parent) {
  const window2 = getWindow();
  let isChild = parent.contains(el);
  if (!isChild && window2.HTMLSlotElement && parent instanceof HTMLSlotElement) {
    const children = [...parent.assignedElements()];
    isChild = children.includes(el);
    if (!isChild) {
      isChild = elementIsChildOfSlot(el, parent);
    }
  }
  return isChild;
}
function showWarning(text) {
  try {
    console.warn(text);
    return;
  } catch (err) {
  }
}
function createElement(tag, classes2 = []) {
  const el = document.createElement(tag);
  el.classList.add(...Array.isArray(classes2) ? classes2 : classesToTokens(classes2));
  return el;
}
function elementPrevAll(el, selector) {
  const prevEls = [];
  while (el.previousElementSibling) {
    const prev = el.previousElementSibling;
    if (selector) {
      if (prev.matches(selector)) prevEls.push(prev);
    } else prevEls.push(prev);
    el = prev;
  }
  return prevEls;
}
function elementNextAll(el, selector) {
  const nextEls = [];
  while (el.nextElementSibling) {
    const next = el.nextElementSibling;
    if (selector) {
      if (next.matches(selector)) nextEls.push(next);
    } else nextEls.push(next);
    el = next;
  }
  return nextEls;
}
function elementStyle(el, prop) {
  const window2 = getWindow();
  return window2.getComputedStyle(el, null).getPropertyValue(prop);
}
function elementIndex(el) {
  let child = el;
  let i2;
  if (child) {
    i2 = 0;
    while ((child = child.previousSibling) !== null) {
      if (child.nodeType === 1) i2 += 1;
    }
    return i2;
  }
  return void 0;
}
function elementParents(el, selector) {
  const parents = [];
  let parent = el.parentElement;
  while (parent) {
    if (selector) {
      if (parent.matches(selector)) parents.push(parent);
    } else {
      parents.push(parent);
    }
    parent = parent.parentElement;
  }
  return parents;
}
function elementOuterSize(el, size, includeMargins) {
  const window2 = getWindow();
  {
    return el[size === "width" ? "offsetWidth" : "offsetHeight"] + parseFloat(window2.getComputedStyle(el, null).getPropertyValue(size === "width" ? "margin-right" : "margin-top")) + parseFloat(window2.getComputedStyle(el, null).getPropertyValue(size === "width" ? "margin-left" : "margin-bottom"));
  }
}
function makeElementsArray(el) {
  return (Array.isArray(el) ? el : [el]).filter((e2) => !!e2);
}
function setInnerHTML(el, html = "") {
  if (typeof trustedTypes !== "undefined") {
    el.innerHTML = trustedTypes.createPolicy("html", {
      createHTML: (s2) => s2
    }).createHTML(html);
  } else {
    el.innerHTML = html;
  }
}
let support;
function calcSupport() {
  const window2 = getWindow();
  const document2 = getDocument();
  return {
    smoothScroll: document2.documentElement && document2.documentElement.style && "scrollBehavior" in document2.documentElement.style,
    touch: !!("ontouchstart" in window2 || window2.DocumentTouch && document2 instanceof window2.DocumentTouch)
  };
}
function getSupport() {
  if (!support) {
    support = calcSupport();
  }
  return support;
}
let deviceCached;
function calcDevice({
  userAgent
} = {}) {
  const support2 = getSupport();
  const window2 = getWindow();
  const platform = window2.navigator.platform;
  const ua = userAgent || window2.navigator.userAgent;
  const device = {
    ios: false,
    android: false
  };
  const screenWidth = window2.screen.width;
  const screenHeight = window2.screen.height;
  const android = ua.match(/(Android);?[\s\/]+([\d.]+)?/);
  let ipad = ua.match(/(iPad)(?!\1).*OS\s([\d_]+)/);
  const ipod = ua.match(/(iPod)(.*OS\s([\d_]+))?/);
  const iphone = !ipad && ua.match(/(iPhone\sOS|iOS)\s([\d_]+)/);
  const windows = platform === "Win32";
  let macos = platform === "MacIntel";
  const iPadScreens = ["1024x1366", "1366x1024", "834x1194", "1194x834", "834x1112", "1112x834", "768x1024", "1024x768", "820x1180", "1180x820", "810x1080", "1080x810"];
  if (!ipad && macos && support2.touch && iPadScreens.indexOf(`${screenWidth}x${screenHeight}`) >= 0) {
    ipad = ua.match(/(Version)\/([\d.]+)/);
    if (!ipad) ipad = [0, 1, "13_0_0"];
    macos = false;
  }
  if (android && !windows) {
    device.os = "android";
    device.android = true;
  }
  if (ipad || iphone || ipod) {
    device.os = "ios";
    device.ios = true;
  }
  return device;
}
function getDevice(overrides = {}) {
  if (!deviceCached) {
    deviceCached = calcDevice(overrides);
  }
  return deviceCached;
}
let browser;
function calcBrowser() {
  const window2 = getWindow();
  const device = getDevice();
  let needPerspectiveFix = false;
  function isSafari() {
    const ua = window2.navigator.userAgent.toLowerCase();
    return ua.indexOf("safari") >= 0 && ua.indexOf("chrome") < 0 && ua.indexOf("android") < 0;
  }
  if (isSafari()) {
    const ua = String(window2.navigator.userAgent);
    if (ua.includes("Version/")) {
      const [major, minor] = ua.split("Version/")[1].split(" ")[0].split(".").map((num) => Number(num));
      needPerspectiveFix = major < 16 || major === 16 && minor < 2;
    }
  }
  const isWebView = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(window2.navigator.userAgent);
  const isSafariBrowser = isSafari();
  const need3dFix = isSafariBrowser || isWebView && device.ios;
  return {
    isSafari: needPerspectiveFix || isSafariBrowser,
    needPerspectiveFix,
    need3dFix,
    isWebView
  };
}
function getBrowser() {
  if (!browser) {
    browser = calcBrowser();
  }
  return browser;
}
function Resize({
  swiper,
  on,
  emit
}) {
  const window2 = getWindow();
  let observer2 = null;
  let animationFrame = null;
  const resizeHandler = () => {
    if (!swiper || swiper.destroyed || !swiper.initialized) return;
    emit("beforeResize");
    emit("resize");
  };
  const createObserver = () => {
    if (!swiper || swiper.destroyed || !swiper.initialized) return;
    observer2 = new ResizeObserver((entries) => {
      animationFrame = window2.requestAnimationFrame(() => {
        const {
          width,
          height
        } = swiper;
        let newWidth = width;
        let newHeight = height;
        entries.forEach(({
          contentBoxSize,
          contentRect,
          target
        }) => {
          if (target && target !== swiper.el) return;
          newWidth = contentRect ? contentRect.width : (contentBoxSize[0] || contentBoxSize).inlineSize;
          newHeight = contentRect ? contentRect.height : (contentBoxSize[0] || contentBoxSize).blockSize;
        });
        if (newWidth !== width || newHeight !== height) {
          resizeHandler();
        }
      });
    });
    observer2.observe(swiper.el);
  };
  const removeObserver = () => {
    if (animationFrame) {
      window2.cancelAnimationFrame(animationFrame);
    }
    if (observer2 && observer2.unobserve && swiper.el) {
      observer2.unobserve(swiper.el);
      observer2 = null;
    }
  };
  const orientationChangeHandler = () => {
    if (!swiper || swiper.destroyed || !swiper.initialized) return;
    emit("orientationchange");
  };
  on("init", () => {
    if (swiper.params.resizeObserver && typeof window2.ResizeObserver !== "undefined") {
      createObserver();
      return;
    }
    window2.addEventListener("resize", resizeHandler);
    window2.addEventListener("orientationchange", orientationChangeHandler);
  });
  on("destroy", () => {
    removeObserver();
    window2.removeEventListener("resize", resizeHandler);
    window2.removeEventListener("orientationchange", orientationChangeHandler);
  });
}
function Observer({
  swiper,
  extendParams,
  on,
  emit
}) {
  const observers = [];
  const window2 = getWindow();
  const attach = (target, options = {}) => {
    const ObserverFunc = window2.MutationObserver || window2.WebkitMutationObserver;
    const observer2 = new ObserverFunc((mutations) => {
      if (swiper.__preventObserver__) return;
      if (mutations.length === 1) {
        emit("observerUpdate", mutations[0]);
        return;
      }
      const observerUpdate = function observerUpdate2() {
        emit("observerUpdate", mutations[0]);
      };
      if (window2.requestAnimationFrame) {
        window2.requestAnimationFrame(observerUpdate);
      } else {
        window2.setTimeout(observerUpdate, 0);
      }
    });
    observer2.observe(target, {
      attributes: typeof options.attributes === "undefined" ? true : options.attributes,
      childList: swiper.isElement || (typeof options.childList === "undefined" ? true : options).childList,
      characterData: typeof options.characterData === "undefined" ? true : options.characterData
    });
    observers.push(observer2);
  };
  const init = () => {
    if (!swiper.params.observer) return;
    if (swiper.params.observeParents) {
      const containerParents = elementParents(swiper.hostEl);
      for (let i2 = 0; i2 < containerParents.length; i2 += 1) {
        attach(containerParents[i2]);
      }
    }
    attach(swiper.hostEl, {
      childList: swiper.params.observeSlideChildren
    });
    attach(swiper.wrapperEl, {
      attributes: false
    });
  };
  const destroy = () => {
    observers.forEach((observer2) => {
      observer2.disconnect();
    });
    observers.splice(0, observers.length);
  };
  extendParams({
    observer: false,
    observeParents: false,
    observeSlideChildren: false
  });
  on("init", init);
  on("destroy", destroy);
}
var eventsEmitter = {
  on(events2, handler, priority) {
    const self2 = this;
    if (!self2.eventsListeners || self2.destroyed) return self2;
    if (typeof handler !== "function") return self2;
    const method = priority ? "unshift" : "push";
    events2.split(" ").forEach((event) => {
      if (!self2.eventsListeners[event]) self2.eventsListeners[event] = [];
      self2.eventsListeners[event][method](handler);
    });
    return self2;
  },
  once(events2, handler, priority) {
    const self2 = this;
    if (!self2.eventsListeners || self2.destroyed) return self2;
    if (typeof handler !== "function") return self2;
    function onceHandler(...args) {
      self2.off(events2, onceHandler);
      if (onceHandler.__emitterProxy) {
        delete onceHandler.__emitterProxy;
      }
      handler.apply(self2, args);
    }
    onceHandler.__emitterProxy = handler;
    return self2.on(events2, onceHandler, priority);
  },
  onAny(handler, priority) {
    const self2 = this;
    if (!self2.eventsListeners || self2.destroyed) return self2;
    if (typeof handler !== "function") return self2;
    const method = priority ? "unshift" : "push";
    if (self2.eventsAnyListeners.indexOf(handler) < 0) {
      self2.eventsAnyListeners[method](handler);
    }
    return self2;
  },
  offAny(handler) {
    const self2 = this;
    if (!self2.eventsListeners || self2.destroyed) return self2;
    if (!self2.eventsAnyListeners) return self2;
    const index2 = self2.eventsAnyListeners.indexOf(handler);
    if (index2 >= 0) {
      self2.eventsAnyListeners.splice(index2, 1);
    }
    return self2;
  },
  off(events2, handler) {
    const self2 = this;
    if (!self2.eventsListeners || self2.destroyed) return self2;
    if (!self2.eventsListeners) return self2;
    events2.split(" ").forEach((event) => {
      if (typeof handler === "undefined") {
        self2.eventsListeners[event] = [];
      } else if (self2.eventsListeners[event]) {
        self2.eventsListeners[event].forEach((eventHandler, index2) => {
          if (eventHandler === handler || eventHandler.__emitterProxy && eventHandler.__emitterProxy === handler) {
            self2.eventsListeners[event].splice(index2, 1);
          }
        });
      }
    });
    return self2;
  },
  emit(...args) {
    const self2 = this;
    if (!self2.eventsListeners || self2.destroyed) return self2;
    if (!self2.eventsListeners) return self2;
    let events2;
    let data;
    let context;
    if (typeof args[0] === "string" || Array.isArray(args[0])) {
      events2 = args[0];
      data = args.slice(1, args.length);
      context = self2;
    } else {
      events2 = args[0].events;
      data = args[0].data;
      context = args[0].context || self2;
    }
    data.unshift(context);
    const eventsArray = Array.isArray(events2) ? events2 : events2.split(" ");
    eventsArray.forEach((event) => {
      if (self2.eventsAnyListeners && self2.eventsAnyListeners.length) {
        self2.eventsAnyListeners.forEach((eventHandler) => {
          eventHandler.apply(context, [event, ...data]);
        });
      }
      if (self2.eventsListeners && self2.eventsListeners[event]) {
        self2.eventsListeners[event].forEach((eventHandler) => {
          eventHandler.apply(context, data);
        });
      }
    });
    return self2;
  }
};
function updateSize() {
  const swiper = this;
  let width;
  let height;
  const el = swiper.el;
  if (typeof swiper.params.width !== "undefined" && swiper.params.width !== null) {
    width = swiper.params.width;
  } else {
    width = el.clientWidth;
  }
  if (typeof swiper.params.height !== "undefined" && swiper.params.height !== null) {
    height = swiper.params.height;
  } else {
    height = el.clientHeight;
  }
  if (width === 0 && swiper.isHorizontal() || height === 0 && swiper.isVertical()) {
    return;
  }
  width = width - parseInt(elementStyle(el, "padding-left") || 0, 10) - parseInt(elementStyle(el, "padding-right") || 0, 10);
  height = height - parseInt(elementStyle(el, "padding-top") || 0, 10) - parseInt(elementStyle(el, "padding-bottom") || 0, 10);
  if (Number.isNaN(width)) width = 0;
  if (Number.isNaN(height)) height = 0;
  Object.assign(swiper, {
    width,
    height,
    size: swiper.isHorizontal() ? width : height
  });
}
function updateSlides() {
  const swiper = this;
  function getDirectionPropertyValue(node, label) {
    return parseFloat(node.getPropertyValue(swiper.getDirectionLabel(label)) || 0);
  }
  const params = swiper.params;
  const {
    wrapperEl,
    slidesEl,
    rtlTranslate: rtl,
    wrongRTL
  } = swiper;
  const isVirtual = swiper.virtual && params.virtual.enabled;
  const previousSlidesLength = isVirtual ? swiper.virtual.slides.length : swiper.slides.length;
  const slides = elementChildren(slidesEl, `.${swiper.params.slideClass}, swiper-slide`);
  const slidesLength = isVirtual ? swiper.virtual.slides.length : slides.length;
  let snapGrid = [];
  const slidesGrid = [];
  const slidesSizesGrid = [];
  let offsetBefore = params.slidesOffsetBefore;
  if (typeof offsetBefore === "function") {
    offsetBefore = params.slidesOffsetBefore.call(swiper);
  }
  let offsetAfter = params.slidesOffsetAfter;
  if (typeof offsetAfter === "function") {
    offsetAfter = params.slidesOffsetAfter.call(swiper);
  }
  const previousSnapGridLength = swiper.snapGrid.length;
  const previousSlidesGridLength = swiper.slidesGrid.length;
  const swiperSize = swiper.size - offsetBefore - offsetAfter;
  let spaceBetween = params.spaceBetween;
  let slidePosition = -offsetBefore;
  let prevSlideSize = 0;
  let index2 = 0;
  if (typeof swiperSize === "undefined") {
    return;
  }
  if (typeof spaceBetween === "string" && spaceBetween.indexOf("%") >= 0) {
    spaceBetween = parseFloat(spaceBetween.replace("%", "")) / 100 * swiperSize;
  } else if (typeof spaceBetween === "string") {
    spaceBetween = parseFloat(spaceBetween);
  }
  swiper.virtualSize = -spaceBetween - offsetBefore - offsetAfter;
  slides.forEach((slideEl) => {
    if (rtl) {
      slideEl.style.marginLeft = "";
    } else {
      slideEl.style.marginRight = "";
    }
    slideEl.style.marginBottom = "";
    slideEl.style.marginTop = "";
  });
  if (params.centeredSlides && params.cssMode) {
    setCSSProperty(wrapperEl, "--swiper-centered-offset-before", "");
    setCSSProperty(wrapperEl, "--swiper-centered-offset-after", "");
  }
  if (params.cssMode) {
    setCSSProperty(wrapperEl, "--swiper-slides-offset-before", `${offsetBefore}px`);
    setCSSProperty(wrapperEl, "--swiper-slides-offset-after", `${offsetAfter}px`);
  }
  const gridEnabled = params.grid && params.grid.rows > 1 && swiper.grid;
  if (gridEnabled) {
    swiper.grid.initSlides(slides);
  } else if (swiper.grid) {
    swiper.grid.unsetSlides();
  }
  let slideSize;
  const shouldResetSlideSize = params.slidesPerView === "auto" && params.breakpoints && Object.keys(params.breakpoints).filter((key) => {
    return typeof params.breakpoints[key].slidesPerView !== "undefined";
  }).length > 0;
  for (let i2 = 0; i2 < slidesLength; i2 += 1) {
    slideSize = 0;
    const slide2 = slides[i2];
    if (slide2) {
      if (gridEnabled) {
        swiper.grid.updateSlide(i2, slide2, slides);
      }
      if (elementStyle(slide2, "display") === "none") continue;
    }
    if (isVirtual && params.slidesPerView === "auto") {
      if (params.virtual.slidesPerViewAutoSlideSize) {
        slideSize = params.virtual.slidesPerViewAutoSlideSize;
      }
      if (slideSize && slide2) {
        if (params.roundLengths) slideSize = Math.floor(slideSize);
        slide2.style[swiper.getDirectionLabel("width")] = `${slideSize}px`;
      }
    } else if (params.slidesPerView === "auto") {
      if (shouldResetSlideSize) {
        slide2.style[swiper.getDirectionLabel("width")] = ``;
      }
      const slideStyles = getComputedStyle(slide2);
      const currentTransform = slide2.style.transform;
      const currentWebKitTransform = slide2.style.webkitTransform;
      if (currentTransform) {
        slide2.style.transform = "none";
      }
      if (currentWebKitTransform) {
        slide2.style.webkitTransform = "none";
      }
      if (params.roundLengths) {
        slideSize = swiper.isHorizontal() ? elementOuterSize(slide2, "width") : elementOuterSize(slide2, "height");
      } else {
        const width = getDirectionPropertyValue(slideStyles, "width");
        const paddingLeft = getDirectionPropertyValue(slideStyles, "padding-left");
        const paddingRight = getDirectionPropertyValue(slideStyles, "padding-right");
        const marginLeft = getDirectionPropertyValue(slideStyles, "margin-left");
        const marginRight = getDirectionPropertyValue(slideStyles, "margin-right");
        const boxSizing = slideStyles.getPropertyValue("box-sizing");
        if (boxSizing && boxSizing === "border-box") {
          slideSize = width + marginLeft + marginRight;
        } else {
          const {
            clientWidth,
            offsetWidth
          } = slide2;
          slideSize = width + paddingLeft + paddingRight + marginLeft + marginRight + (offsetWidth - clientWidth);
        }
      }
      if (currentTransform) {
        slide2.style.transform = currentTransform;
      }
      if (currentWebKitTransform) {
        slide2.style.webkitTransform = currentWebKitTransform;
      }
      if (params.roundLengths) slideSize = Math.floor(slideSize);
    } else {
      slideSize = (swiperSize - (params.slidesPerView - 1) * spaceBetween) / params.slidesPerView;
      if (params.roundLengths) slideSize = Math.floor(slideSize);
      if (slide2) {
        slide2.style[swiper.getDirectionLabel("width")] = `${slideSize}px`;
      }
    }
    if (slide2) {
      slide2.swiperSlideSize = slideSize;
    }
    slidesSizesGrid.push(slideSize);
    if (params.centeredSlides) {
      slidePosition = slidePosition + slideSize / 2 + prevSlideSize / 2 + spaceBetween;
      if (prevSlideSize === 0 && i2 !== 0) slidePosition = slidePosition - swiperSize / 2 - spaceBetween;
      if (i2 === 0) slidePosition = slidePosition - swiperSize / 2 - spaceBetween;
      if (Math.abs(slidePosition) < 1 / 1e3) slidePosition = 0;
      if (params.roundLengths) slidePosition = Math.floor(slidePosition);
      if (index2 % params.slidesPerGroup === 0) snapGrid.push(slidePosition);
      slidesGrid.push(slidePosition);
    } else {
      if (params.roundLengths) slidePosition = Math.floor(slidePosition);
      if ((index2 - Math.min(swiper.params.slidesPerGroupSkip, index2)) % swiper.params.slidesPerGroup === 0) snapGrid.push(slidePosition);
      slidesGrid.push(slidePosition);
      slidePosition = slidePosition + slideSize + spaceBetween;
    }
    swiper.virtualSize += slideSize + spaceBetween;
    prevSlideSize = slideSize;
    index2 += 1;
  }
  swiper.virtualSize = Math.max(swiper.virtualSize, swiperSize) + offsetAfter;
  if (rtl && wrongRTL && (params.effect === "slide" || params.effect === "coverflow")) {
    wrapperEl.style.width = `${swiper.virtualSize + spaceBetween}px`;
  }
  if (params.setWrapperSize) {
    wrapperEl.style[swiper.getDirectionLabel("width")] = `${swiper.virtualSize + spaceBetween}px`;
  }
  if (gridEnabled) {
    swiper.grid.updateWrapperSize(slideSize, snapGrid);
  }
  if (!params.centeredSlides) {
    const isFractionalSlidesPerView = params.slidesPerView !== "auto" && params.slidesPerView % 1 !== 0;
    const shouldSnapToSlideEdge = params.snapToSlideEdge && !params.loop && (params.slidesPerView === "auto" || isFractionalSlidesPerView);
    let lastAllowedSnapIndex = snapGrid.length;
    if (shouldSnapToSlideEdge) {
      let minVisibleSlides;
      if (params.slidesPerView === "auto") {
        minVisibleSlides = 1;
        let accumulatedSize = 0;
        for (let i2 = slidesSizesGrid.length - 1; i2 >= 0; i2 -= 1) {
          accumulatedSize += slidesSizesGrid[i2] + (i2 < slidesSizesGrid.length - 1 ? spaceBetween : 0);
          if (accumulatedSize <= swiperSize) {
            minVisibleSlides = slidesSizesGrid.length - i2;
          } else {
            break;
          }
        }
      } else {
        minVisibleSlides = Math.floor(params.slidesPerView);
      }
      lastAllowedSnapIndex = Math.max(slidesLength - minVisibleSlides, 0);
    }
    const newSlidesGrid = [];
    for (let i2 = 0; i2 < snapGrid.length; i2 += 1) {
      let slidesGridItem = snapGrid[i2];
      if (params.roundLengths) slidesGridItem = Math.floor(slidesGridItem);
      if (shouldSnapToSlideEdge) {
        if (i2 <= lastAllowedSnapIndex) {
          newSlidesGrid.push(slidesGridItem);
        }
      } else if (snapGrid[i2] <= swiper.virtualSize - swiperSize) {
        newSlidesGrid.push(slidesGridItem);
      }
    }
    snapGrid = newSlidesGrid;
    if (Math.floor(swiper.virtualSize - swiperSize) - Math.floor(snapGrid[snapGrid.length - 1]) > 1) {
      if (!shouldSnapToSlideEdge) {
        snapGrid.push(swiper.virtualSize - swiperSize);
      }
    }
  }
  if (isVirtual && params.loop) {
    const size = slidesSizesGrid[0] + spaceBetween;
    if (params.slidesPerGroup > 1) {
      const groups = Math.ceil((swiper.virtual.slidesBefore + swiper.virtual.slidesAfter) / params.slidesPerGroup);
      const groupSize = size * params.slidesPerGroup;
      for (let i2 = 0; i2 < groups; i2 += 1) {
        snapGrid.push(snapGrid[snapGrid.length - 1] + groupSize);
      }
    }
    for (let i2 = 0; i2 < swiper.virtual.slidesBefore + swiper.virtual.slidesAfter; i2 += 1) {
      if (params.slidesPerGroup === 1) {
        snapGrid.push(snapGrid[snapGrid.length - 1] + size);
      }
      slidesGrid.push(slidesGrid[slidesGrid.length - 1] + size);
      swiper.virtualSize += size;
    }
  }
  if (snapGrid.length === 0) snapGrid = [0];
  if (spaceBetween !== 0) {
    const key = swiper.isHorizontal() && rtl ? "marginLeft" : swiper.getDirectionLabel("marginRight");
    slides.filter((_2, slideIndex) => {
      if (!params.cssMode || params.loop) return true;
      if (slideIndex === slides.length - 1) {
        return false;
      }
      return true;
    }).forEach((slideEl) => {
      slideEl.style[key] = `${spaceBetween}px`;
    });
  }
  if (params.centeredSlides && params.centeredSlidesBounds) {
    let allSlidesSize = 0;
    slidesSizesGrid.forEach((slideSizeValue) => {
      allSlidesSize += slideSizeValue + (spaceBetween || 0);
    });
    allSlidesSize -= spaceBetween;
    const maxSnap = allSlidesSize > swiperSize ? allSlidesSize - swiperSize : 0;
    snapGrid = snapGrid.map((snap) => {
      if (snap <= 0) return -offsetBefore;
      if (snap > maxSnap) return maxSnap + offsetAfter;
      return snap;
    });
  }
  if (params.centerInsufficientSlides) {
    let allSlidesSize = 0;
    slidesSizesGrid.forEach((slideSizeValue) => {
      allSlidesSize += slideSizeValue + (spaceBetween || 0);
    });
    allSlidesSize -= spaceBetween;
    const offsetSize = (offsetBefore || 0) + (offsetAfter || 0);
    if (allSlidesSize + offsetSize < swiperSize) {
      const allSlidesOffset = (swiperSize - allSlidesSize - offsetSize) / 2;
      snapGrid.forEach((snap, snapIndex) => {
        snapGrid[snapIndex] = snap - allSlidesOffset;
      });
      slidesGrid.forEach((snap, snapIndex) => {
        slidesGrid[snapIndex] = snap + allSlidesOffset;
      });
    }
  }
  Object.assign(swiper, {
    slides,
    snapGrid,
    slidesGrid,
    slidesSizesGrid
  });
  if (params.centeredSlides && params.cssMode && !params.centeredSlidesBounds) {
    setCSSProperty(wrapperEl, "--swiper-centered-offset-before", `${-snapGrid[0]}px`);
    setCSSProperty(wrapperEl, "--swiper-centered-offset-after", `${swiper.size / 2 - slidesSizesGrid[slidesSizesGrid.length - 1] / 2}px`);
    const addToSnapGrid = -swiper.snapGrid[0];
    const addToSlidesGrid = -swiper.slidesGrid[0];
    swiper.snapGrid = swiper.snapGrid.map((v2) => v2 + addToSnapGrid);
    swiper.slidesGrid = swiper.slidesGrid.map((v2) => v2 + addToSlidesGrid);
  }
  if (slidesLength !== previousSlidesLength) {
    swiper.emit("slidesLengthChange");
  }
  if (snapGrid.length !== previousSnapGridLength) {
    if (swiper.params.watchOverflow) swiper.checkOverflow();
    swiper.emit("snapGridLengthChange");
  }
  if (slidesGrid.length !== previousSlidesGridLength) {
    swiper.emit("slidesGridLengthChange");
  }
  if (params.watchSlidesProgress) {
    swiper.updateSlidesOffset();
  }
  swiper.emit("slidesUpdated");
  if (!isVirtual && !params.cssMode && (params.effect === "slide" || params.effect === "fade")) {
    const backFaceHiddenClass = `${params.containerModifierClass}backface-hidden`;
    const hasClassBackfaceClassAdded = swiper.el.classList.contains(backFaceHiddenClass);
    if (slidesLength <= params.maxBackfaceHiddenSlides) {
      if (!hasClassBackfaceClassAdded) swiper.el.classList.add(backFaceHiddenClass);
    } else if (hasClassBackfaceClassAdded) {
      swiper.el.classList.remove(backFaceHiddenClass);
    }
  }
}
function updateAutoHeight(speed) {
  const swiper = this;
  const activeSlides = [];
  const isVirtual = swiper.virtual && swiper.params.virtual.enabled;
  let newHeight = 0;
  let i2;
  if (typeof speed === "number") {
    swiper.setTransition(speed);
  } else if (speed === true) {
    swiper.setTransition(swiper.params.speed);
  }
  const getSlideByIndex = (index2) => {
    if (isVirtual) {
      return swiper.slides[swiper.getSlideIndexByData(index2)];
    }
    return swiper.slides[index2];
  };
  if (swiper.params.slidesPerView !== "auto" && swiper.params.slidesPerView > 1) {
    if (swiper.params.centeredSlides) {
      (swiper.visibleSlides || []).forEach((slide2) => {
        activeSlides.push(slide2);
      });
    } else {
      for (i2 = 0; i2 < Math.ceil(swiper.params.slidesPerView); i2 += 1) {
        const index2 = swiper.activeIndex + i2;
        if (index2 > swiper.slides.length && !isVirtual) break;
        activeSlides.push(getSlideByIndex(index2));
      }
    }
  } else {
    activeSlides.push(getSlideByIndex(swiper.activeIndex));
  }
  for (i2 = 0; i2 < activeSlides.length; i2 += 1) {
    if (typeof activeSlides[i2] !== "undefined") {
      const height = activeSlides[i2].offsetHeight;
      newHeight = height > newHeight ? height : newHeight;
    }
  }
  if (newHeight || newHeight === 0) swiper.wrapperEl.style.height = `${newHeight}px`;
}
function updateSlidesOffset() {
  const swiper = this;
  const slides = swiper.slides;
  const minusOffset = swiper.isElement ? swiper.isHorizontal() ? swiper.wrapperEl.offsetLeft : swiper.wrapperEl.offsetTop : 0;
  for (let i2 = 0; i2 < slides.length; i2 += 1) {
    slides[i2].swiperSlideOffset = (swiper.isHorizontal() ? slides[i2].offsetLeft : slides[i2].offsetTop) - minusOffset - swiper.cssOverflowAdjustment();
  }
}
const toggleSlideClasses$1 = (slideEl, condition, className) => {
  if (condition && !slideEl.classList.contains(className)) {
    slideEl.classList.add(className);
  } else if (!condition && slideEl.classList.contains(className)) {
    slideEl.classList.remove(className);
  }
};
function updateSlidesProgress(translate2 = this && this.translate || 0) {
  const swiper = this;
  const params = swiper.params;
  const {
    slides,
    rtlTranslate: rtl,
    snapGrid
  } = swiper;
  if (slides.length === 0) return;
  if (typeof slides[0].swiperSlideOffset === "undefined") swiper.updateSlidesOffset();
  let offsetCenter = -translate2;
  if (rtl) offsetCenter = translate2;
  swiper.visibleSlidesIndexes = [];
  swiper.visibleSlides = [];
  let spaceBetween = params.spaceBetween;
  if (typeof spaceBetween === "string" && spaceBetween.indexOf("%") >= 0) {
    spaceBetween = parseFloat(spaceBetween.replace("%", "")) / 100 * swiper.size;
  } else if (typeof spaceBetween === "string") {
    spaceBetween = parseFloat(spaceBetween);
  }
  for (let i2 = 0; i2 < slides.length; i2 += 1) {
    const slide2 = slides[i2];
    let slideOffset = slide2.swiperSlideOffset;
    if (params.cssMode && params.centeredSlides) {
      slideOffset -= slides[0].swiperSlideOffset;
    }
    const slideProgress = (offsetCenter + (params.centeredSlides ? swiper.minTranslate() : 0) - slideOffset) / (slide2.swiperSlideSize + spaceBetween);
    const originalSlideProgress = (offsetCenter - snapGrid[0] + (params.centeredSlides ? swiper.minTranslate() : 0) - slideOffset) / (slide2.swiperSlideSize + spaceBetween);
    const slideBefore = -(offsetCenter - slideOffset);
    const slideAfter = slideBefore + swiper.slidesSizesGrid[i2];
    const isFullyVisible = slideBefore >= 0 && slideBefore <= swiper.size - swiper.slidesSizesGrid[i2];
    const isVisible = slideBefore >= 0 && slideBefore < swiper.size - 1 || slideAfter > 1 && slideAfter <= swiper.size || slideBefore <= 0 && slideAfter >= swiper.size;
    if (isVisible) {
      swiper.visibleSlides.push(slide2);
      swiper.visibleSlidesIndexes.push(i2);
    }
    toggleSlideClasses$1(slide2, isVisible, params.slideVisibleClass);
    toggleSlideClasses$1(slide2, isFullyVisible, params.slideFullyVisibleClass);
    slide2.progress = rtl ? -slideProgress : slideProgress;
    slide2.originalProgress = rtl ? -originalSlideProgress : originalSlideProgress;
  }
}
function updateProgress(translate2) {
  const swiper = this;
  if (typeof translate2 === "undefined") {
    const multiplier = swiper.rtlTranslate ? -1 : 1;
    translate2 = swiper && swiper.translate && swiper.translate * multiplier || 0;
  }
  const params = swiper.params;
  const translatesDiff = swiper.maxTranslate() - swiper.minTranslate();
  let {
    progress,
    isBeginning,
    isEnd,
    progressLoop
  } = swiper;
  const wasBeginning = isBeginning;
  const wasEnd = isEnd;
  if (translatesDiff === 0) {
    progress = 0;
    isBeginning = true;
    isEnd = true;
  } else {
    progress = (translate2 - swiper.minTranslate()) / translatesDiff;
    const isBeginningRounded = Math.abs(translate2 - swiper.minTranslate()) < 1;
    const isEndRounded = Math.abs(translate2 - swiper.maxTranslate()) < 1;
    isBeginning = isBeginningRounded || progress <= 0;
    isEnd = isEndRounded || progress >= 1;
    if (isBeginningRounded) progress = 0;
    if (isEndRounded) progress = 1;
  }
  if (params.loop) {
    const firstSlideIndex = swiper.getSlideIndexByData(0);
    const lastSlideIndex = swiper.getSlideIndexByData(swiper.slides.length - 1);
    const firstSlideTranslate = swiper.slidesGrid[firstSlideIndex];
    const lastSlideTranslate = swiper.slidesGrid[lastSlideIndex];
    const translateMax = swiper.slidesGrid[swiper.slidesGrid.length - 1];
    const translateAbs = Math.abs(translate2);
    if (translateAbs >= firstSlideTranslate) {
      progressLoop = (translateAbs - firstSlideTranslate) / translateMax;
    } else {
      progressLoop = (translateAbs + translateMax - lastSlideTranslate) / translateMax;
    }
    if (progressLoop > 1) progressLoop -= 1;
  }
  Object.assign(swiper, {
    progress,
    progressLoop,
    isBeginning,
    isEnd
  });
  if (params.watchSlidesProgress || params.centeredSlides && params.autoHeight) swiper.updateSlidesProgress(translate2);
  if (isBeginning && !wasBeginning) {
    swiper.emit("reachBeginning toEdge");
  }
  if (isEnd && !wasEnd) {
    swiper.emit("reachEnd toEdge");
  }
  if (wasBeginning && !isBeginning || wasEnd && !isEnd) {
    swiper.emit("fromEdge");
  }
  swiper.emit("progress", progress);
}
const toggleSlideClasses = (slideEl, condition, className) => {
  if (condition && !slideEl.classList.contains(className)) {
    slideEl.classList.add(className);
  } else if (!condition && slideEl.classList.contains(className)) {
    slideEl.classList.remove(className);
  }
};
function updateSlidesClasses() {
  const swiper = this;
  const {
    slides,
    params,
    slidesEl,
    activeIndex
  } = swiper;
  const isVirtual = swiper.virtual && params.virtual.enabled;
  const gridEnabled = swiper.grid && params.grid && params.grid.rows > 1;
  const getFilteredSlide = (selector) => {
    return elementChildren(slidesEl, `.${params.slideClass}${selector}, swiper-slide${selector}`)[0];
  };
  let activeSlide;
  let prevSlide;
  let nextSlide;
  if (isVirtual) {
    if (params.loop) {
      let slideIndex = activeIndex - swiper.virtual.slidesBefore;
      if (slideIndex < 0) slideIndex = swiper.virtual.slides.length + slideIndex;
      if (slideIndex >= swiper.virtual.slides.length) slideIndex -= swiper.virtual.slides.length;
      activeSlide = getFilteredSlide(`[data-swiper-slide-index="${slideIndex}"]`);
    } else {
      activeSlide = getFilteredSlide(`[data-swiper-slide-index="${activeIndex}"]`);
    }
  } else {
    if (gridEnabled) {
      activeSlide = slides.find((slideEl) => slideEl.column === activeIndex);
      nextSlide = slides.find((slideEl) => slideEl.column === activeIndex + 1);
      prevSlide = slides.find((slideEl) => slideEl.column === activeIndex - 1);
    } else {
      activeSlide = slides[activeIndex];
    }
  }
  if (activeSlide) {
    if (!gridEnabled) {
      nextSlide = elementNextAll(activeSlide, `.${params.slideClass}, swiper-slide`)[0];
      if (params.loop && !nextSlide) {
        nextSlide = slides[0];
      }
      prevSlide = elementPrevAll(activeSlide, `.${params.slideClass}, swiper-slide`)[0];
      if (params.loop && !prevSlide === 0) {
        prevSlide = slides[slides.length - 1];
      }
    }
  }
  slides.forEach((slideEl) => {
    toggleSlideClasses(slideEl, slideEl === activeSlide, params.slideActiveClass);
    toggleSlideClasses(slideEl, slideEl === nextSlide, params.slideNextClass);
    toggleSlideClasses(slideEl, slideEl === prevSlide, params.slidePrevClass);
  });
  swiper.emitSlidesClasses();
}
const processLazyPreloader = (swiper, imageEl) => {
  if (!swiper || swiper.destroyed || !swiper.params) return;
  const slideSelector = () => swiper.isElement ? `swiper-slide` : `.${swiper.params.slideClass}`;
  const slideEl = imageEl.closest(slideSelector());
  if (slideEl) {
    let lazyEl = slideEl.querySelector(`.${swiper.params.lazyPreloaderClass}`);
    if (!lazyEl && swiper.isElement) {
      if (slideEl.shadowRoot) {
        lazyEl = slideEl.shadowRoot.querySelector(`.${swiper.params.lazyPreloaderClass}`);
      } else {
        requestAnimationFrame(() => {
          if (slideEl.shadowRoot) {
            lazyEl = slideEl.shadowRoot.querySelector(`.${swiper.params.lazyPreloaderClass}`);
            if (lazyEl && !lazyEl.lazyPreloaderManaged) lazyEl.remove();
          }
        });
      }
    }
    if (lazyEl && !lazyEl.lazyPreloaderManaged) lazyEl.remove();
  }
};
const unlazy = (swiper, index2) => {
  if (!swiper.slides[index2]) return;
  const imageEl = swiper.slides[index2].querySelector('[loading="lazy"]');
  if (imageEl) imageEl.removeAttribute("loading");
};
const preload = (swiper) => {
  if (!swiper || swiper.destroyed || !swiper.params) return;
  let amount = swiper.params.lazyPreloadPrevNext;
  const len = swiper.slides.length;
  if (!len || !amount || amount < 0) return;
  amount = Math.min(amount, len);
  const slidesPerView = swiper.params.slidesPerView === "auto" ? swiper.slidesPerViewDynamic() : Math.ceil(swiper.params.slidesPerView);
  const activeIndex = swiper.activeIndex;
  if (swiper.params.grid && swiper.params.grid.rows > 1) {
    const activeColumn = activeIndex;
    const preloadColumns = [activeColumn - amount];
    preloadColumns.push(...Array.from({
      length: amount
    }).map((_2, i2) => {
      return activeColumn + slidesPerView + i2;
    }));
    swiper.slides.forEach((slideEl, i2) => {
      if (preloadColumns.includes(slideEl.column)) unlazy(swiper, i2);
    });
    return;
  }
  const slideIndexLastInView = activeIndex + slidesPerView - 1;
  if (swiper.params.rewind || swiper.params.loop) {
    for (let i2 = activeIndex - amount; i2 <= slideIndexLastInView + amount; i2 += 1) {
      const realIndex = (i2 % len + len) % len;
      if (realIndex < activeIndex || realIndex > slideIndexLastInView) unlazy(swiper, realIndex);
    }
  } else {
    for (let i2 = Math.max(activeIndex - amount, 0); i2 <= Math.min(slideIndexLastInView + amount, len - 1); i2 += 1) {
      if (i2 !== activeIndex && (i2 > slideIndexLastInView || i2 < activeIndex)) {
        unlazy(swiper, i2);
      }
    }
  }
};
function getActiveIndexByTranslate(swiper) {
  const {
    slidesGrid,
    params
  } = swiper;
  const translate2 = swiper.rtlTranslate ? swiper.translate : -swiper.translate;
  let activeIndex;
  for (let i2 = 0; i2 < slidesGrid.length; i2 += 1) {
    if (typeof slidesGrid[i2 + 1] !== "undefined") {
      if (translate2 >= slidesGrid[i2] && translate2 < slidesGrid[i2 + 1] - (slidesGrid[i2 + 1] - slidesGrid[i2]) / 2) {
        activeIndex = i2;
      } else if (translate2 >= slidesGrid[i2] && translate2 < slidesGrid[i2 + 1]) {
        activeIndex = i2 + 1;
      }
    } else if (translate2 >= slidesGrid[i2]) {
      activeIndex = i2;
    }
  }
  if (params.normalizeSlideIndex) {
    if (activeIndex < 0 || typeof activeIndex === "undefined") activeIndex = 0;
  }
  return activeIndex;
}
function updateActiveIndex(newActiveIndex) {
  const swiper = this;
  const translate2 = swiper.rtlTranslate ? swiper.translate : -swiper.translate;
  const {
    snapGrid,
    params,
    activeIndex: previousIndex,
    realIndex: previousRealIndex,
    snapIndex: previousSnapIndex
  } = swiper;
  let activeIndex = newActiveIndex;
  let snapIndex;
  const getVirtualRealIndex = (aIndex) => {
    let realIndex2 = aIndex - swiper.virtual.slidesBefore;
    if (realIndex2 < 0) {
      realIndex2 = swiper.virtual.slides.length + realIndex2;
    }
    if (realIndex2 >= swiper.virtual.slides.length) {
      realIndex2 -= swiper.virtual.slides.length;
    }
    return realIndex2;
  };
  if (typeof activeIndex === "undefined") {
    activeIndex = getActiveIndexByTranslate(swiper);
  }
  if (snapGrid.indexOf(translate2) >= 0) {
    snapIndex = snapGrid.indexOf(translate2);
  } else {
    const skip = Math.min(params.slidesPerGroupSkip, activeIndex);
    snapIndex = skip + Math.floor((activeIndex - skip) / params.slidesPerGroup);
  }
  if (snapIndex >= snapGrid.length) snapIndex = snapGrid.length - 1;
  if (activeIndex === previousIndex && !swiper.params.loop) {
    if (snapIndex !== previousSnapIndex) {
      swiper.snapIndex = snapIndex;
      swiper.emit("snapIndexChange");
    }
    return;
  }
  if (activeIndex === previousIndex && swiper.params.loop && swiper.virtual && swiper.params.virtual.enabled) {
    swiper.realIndex = getVirtualRealIndex(activeIndex);
    return;
  }
  const gridEnabled = swiper.grid && params.grid && params.grid.rows > 1;
  let realIndex;
  if (swiper.virtual && params.virtual.enabled) {
    if (params.loop) {
      realIndex = getVirtualRealIndex(activeIndex);
    } else {
      realIndex = activeIndex;
    }
  } else if (gridEnabled) {
    const firstSlideInColumn = swiper.slides.find((slideEl) => slideEl.column === activeIndex);
    let activeSlideIndex = parseInt(firstSlideInColumn.getAttribute("data-swiper-slide-index"), 10);
    if (Number.isNaN(activeSlideIndex)) {
      activeSlideIndex = Math.max(swiper.slides.indexOf(firstSlideInColumn), 0);
    }
    realIndex = Math.floor(activeSlideIndex / params.grid.rows);
  } else if (swiper.slides[activeIndex]) {
    const slideIndex = swiper.slides[activeIndex].getAttribute("data-swiper-slide-index");
    if (slideIndex) {
      realIndex = parseInt(slideIndex, 10);
    } else {
      realIndex = activeIndex;
    }
  } else {
    realIndex = activeIndex;
  }
  Object.assign(swiper, {
    previousSnapIndex,
    snapIndex,
    previousRealIndex,
    realIndex,
    previousIndex,
    activeIndex
  });
  if (swiper.initialized) {
    preload(swiper);
  }
  swiper.emit("activeIndexChange");
  swiper.emit("snapIndexChange");
  if (swiper.initialized || swiper.params.runCallbacksOnInit) {
    if (previousRealIndex !== realIndex) {
      swiper.emit("realIndexChange");
    }
    swiper.emit("slideChange");
  }
}
function updateClickedSlide(el, path) {
  const swiper = this;
  const params = swiper.params;
  let slide2 = el.closest(`.${params.slideClass}, swiper-slide`);
  if (!slide2 && swiper.isElement && path && path.length > 1 && path.includes(el)) {
    [...path.slice(path.indexOf(el) + 1, path.length)].forEach((pathEl) => {
      if (!slide2 && pathEl.matches && pathEl.matches(`.${params.slideClass}, swiper-slide`)) {
        slide2 = pathEl;
      }
    });
  }
  let slideFound = false;
  let slideIndex;
  if (slide2) {
    for (let i2 = 0; i2 < swiper.slides.length; i2 += 1) {
      if (swiper.slides[i2] === slide2) {
        slideFound = true;
        slideIndex = i2;
        break;
      }
    }
  }
  if (slide2 && slideFound) {
    swiper.clickedSlide = slide2;
    if (swiper.virtual && swiper.params.virtual.enabled) {
      swiper.clickedIndex = parseInt(slide2.getAttribute("data-swiper-slide-index"), 10);
    } else {
      swiper.clickedIndex = slideIndex;
    }
  } else {
    swiper.clickedSlide = void 0;
    swiper.clickedIndex = void 0;
    return;
  }
  if (params.slideToClickedSlide && swiper.clickedIndex !== void 0 && swiper.clickedIndex !== swiper.activeIndex) {
    swiper.slideToClickedSlide();
  }
}
var update = {
  updateSize,
  updateSlides,
  updateAutoHeight,
  updateSlidesOffset,
  updateSlidesProgress,
  updateProgress,
  updateSlidesClasses,
  updateActiveIndex,
  updateClickedSlide
};
function getSwiperTranslate(axis = this.isHorizontal() ? "x" : "y") {
  const swiper = this;
  const {
    params,
    rtlTranslate: rtl,
    translate: translate2,
    wrapperEl
  } = swiper;
  if (params.virtualTranslate) {
    return rtl ? -translate2 : translate2;
  }
  if (params.cssMode) {
    return translate2;
  }
  let currentTranslate = getTranslate(wrapperEl, axis);
  currentTranslate += swiper.cssOverflowAdjustment();
  if (rtl) currentTranslate = -currentTranslate;
  return currentTranslate || 0;
}
function setTranslate(translate2, byController) {
  const swiper = this;
  const {
    rtlTranslate: rtl,
    params,
    wrapperEl,
    progress
  } = swiper;
  let x2 = 0;
  let y2 = 0;
  const z2 = 0;
  if (swiper.isHorizontal()) {
    x2 = rtl ? -translate2 : translate2;
  } else {
    y2 = translate2;
  }
  if (params.roundLengths) {
    x2 = Math.floor(x2);
    y2 = Math.floor(y2);
  }
  swiper.previousTranslate = swiper.translate;
  swiper.translate = swiper.isHorizontal() ? x2 : y2;
  if (params.cssMode) {
    wrapperEl[swiper.isHorizontal() ? "scrollLeft" : "scrollTop"] = swiper.isHorizontal() ? -x2 : -y2;
  } else if (!params.virtualTranslate) {
    if (swiper.isHorizontal()) {
      x2 -= swiper.cssOverflowAdjustment();
    } else {
      y2 -= swiper.cssOverflowAdjustment();
    }
    wrapperEl.style.transform = `translate3d(${x2}px, ${y2}px, ${z2}px)`;
  }
  let newProgress;
  const translatesDiff = swiper.maxTranslate() - swiper.minTranslate();
  if (translatesDiff === 0) {
    newProgress = 0;
  } else {
    newProgress = (translate2 - swiper.minTranslate()) / translatesDiff;
  }
  if (newProgress !== progress) {
    swiper.updateProgress(translate2);
  }
  swiper.emit("setTranslate", swiper.translate, byController);
}
function minTranslate() {
  return -this.snapGrid[0];
}
function maxTranslate() {
  return -this.snapGrid[this.snapGrid.length - 1];
}
function translateTo(translate2 = 0, speed = this.params.speed, runCallbacks = true, translateBounds = true, internal) {
  const swiper = this;
  const {
    params,
    wrapperEl
  } = swiper;
  if (swiper.animating && params.preventInteractionOnTransition) {
    return false;
  }
  const minTranslate2 = swiper.minTranslate();
  const maxTranslate2 = swiper.maxTranslate();
  let newTranslate;
  if (translateBounds && translate2 > minTranslate2) newTranslate = minTranslate2;
  else if (translateBounds && translate2 < maxTranslate2) newTranslate = maxTranslate2;
  else newTranslate = translate2;
  swiper.updateProgress(newTranslate);
  if (params.cssMode) {
    const isH = swiper.isHorizontal();
    if (speed === 0) {
      wrapperEl[isH ? "scrollLeft" : "scrollTop"] = -newTranslate;
    } else {
      if (!swiper.support.smoothScroll) {
        animateCSSModeScroll({
          swiper,
          targetPosition: -newTranslate,
          side: isH ? "left" : "top"
        });
        return true;
      }
      wrapperEl.scrollTo({
        [isH ? "left" : "top"]: -newTranslate,
        behavior: "smooth"
      });
    }
    return true;
  }
  if (speed === 0) {
    swiper.setTransition(0);
    swiper.setTranslate(newTranslate);
    if (runCallbacks) {
      swiper.emit("beforeTransitionStart", speed, internal);
      swiper.emit("transitionEnd");
    }
  } else {
    swiper.setTransition(speed);
    swiper.setTranslate(newTranslate);
    if (runCallbacks) {
      swiper.emit("beforeTransitionStart", speed, internal);
      swiper.emit("transitionStart");
    }
    if (!swiper.animating) {
      swiper.animating = true;
      if (!swiper.onTranslateToWrapperTransitionEnd) {
        swiper.onTranslateToWrapperTransitionEnd = function transitionEnd2(e2) {
          if (!swiper || swiper.destroyed) return;
          if (e2.target !== this) return;
          swiper.wrapperEl.removeEventListener("transitionend", swiper.onTranslateToWrapperTransitionEnd);
          swiper.onTranslateToWrapperTransitionEnd = null;
          delete swiper.onTranslateToWrapperTransitionEnd;
          swiper.animating = false;
          if (runCallbacks) {
            swiper.emit("transitionEnd");
          }
        };
      }
      swiper.wrapperEl.addEventListener("transitionend", swiper.onTranslateToWrapperTransitionEnd);
    }
  }
  return true;
}
var translate = {
  getTranslate: getSwiperTranslate,
  setTranslate,
  minTranslate,
  maxTranslate,
  translateTo
};
function setTransition(duration, byController) {
  const swiper = this;
  if (!swiper.params.cssMode) {
    swiper.wrapperEl.style.transitionDuration = `${duration}ms`;
    swiper.wrapperEl.style.transitionDelay = duration === 0 ? `0ms` : "";
  }
  swiper.emit("setTransition", duration, byController);
}
function transitionEmit({
  swiper,
  runCallbacks,
  direction,
  step
}) {
  const {
    activeIndex,
    previousIndex
  } = swiper;
  let dir = direction;
  if (!dir) {
    if (activeIndex > previousIndex) dir = "next";
    else if (activeIndex < previousIndex) dir = "prev";
    else dir = "reset";
  }
  swiper.emit(`transition${step}`);
  if (runCallbacks && dir === "reset") {
    swiper.emit(`slideResetTransition${step}`);
  } else if (runCallbacks && activeIndex !== previousIndex) {
    swiper.emit(`slideChangeTransition${step}`);
    if (dir === "next") {
      swiper.emit(`slideNextTransition${step}`);
    } else {
      swiper.emit(`slidePrevTransition${step}`);
    }
  }
}
function transitionStart(runCallbacks = true, direction) {
  const swiper = this;
  const {
    params
  } = swiper;
  if (params.cssMode) return;
  if (params.autoHeight) {
    swiper.updateAutoHeight();
  }
  transitionEmit({
    swiper,
    runCallbacks,
    direction,
    step: "Start"
  });
}
function transitionEnd(runCallbacks = true, direction) {
  const swiper = this;
  const {
    params
  } = swiper;
  swiper.animating = false;
  if (params.cssMode) return;
  swiper.setTransition(0);
  transitionEmit({
    swiper,
    runCallbacks,
    direction,
    step: "End"
  });
}
var transition = {
  setTransition,
  transitionStart,
  transitionEnd
};
function slideTo(index2 = 0, speed, runCallbacks = true, internal, initial) {
  if (typeof index2 === "string") {
    index2 = parseInt(index2, 10);
  }
  const swiper = this;
  let slideIndex = index2;
  if (slideIndex < 0) slideIndex = 0;
  const {
    params,
    snapGrid,
    slidesGrid,
    previousIndex,
    activeIndex,
    rtlTranslate: rtl,
    wrapperEl,
    enabled
  } = swiper;
  if (!enabled && !internal && !initial || swiper.destroyed || swiper.animating && params.preventInteractionOnTransition) {
    return false;
  }
  if (typeof speed === "undefined") {
    speed = swiper.params.speed;
  }
  const skip = Math.min(swiper.params.slidesPerGroupSkip, slideIndex);
  let snapIndex = skip + Math.floor((slideIndex - skip) / swiper.params.slidesPerGroup);
  if (snapIndex >= snapGrid.length) snapIndex = snapGrid.length - 1;
  const translate2 = -snapGrid[snapIndex];
  if (params.normalizeSlideIndex) {
    for (let i2 = 0; i2 < slidesGrid.length; i2 += 1) {
      const normalizedTranslate = -Math.floor(translate2 * 100);
      const normalizedGrid = Math.floor(slidesGrid[i2] * 100);
      const normalizedGridNext = Math.floor(slidesGrid[i2 + 1] * 100);
      if (typeof slidesGrid[i2 + 1] !== "undefined") {
        if (normalizedTranslate >= normalizedGrid && normalizedTranslate < normalizedGridNext - (normalizedGridNext - normalizedGrid) / 2) {
          slideIndex = i2;
        } else if (normalizedTranslate >= normalizedGrid && normalizedTranslate < normalizedGridNext) {
          slideIndex = i2 + 1;
        }
      } else if (normalizedTranslate >= normalizedGrid) {
        slideIndex = i2;
      }
    }
  }
  if (swiper.initialized && slideIndex !== activeIndex) {
    if (!swiper.allowSlideNext && (rtl ? translate2 > swiper.translate && translate2 > swiper.minTranslate() : translate2 < swiper.translate && translate2 < swiper.minTranslate())) {
      return false;
    }
    if (!swiper.allowSlidePrev && translate2 > swiper.translate && translate2 > swiper.maxTranslate()) {
      if ((activeIndex || 0) !== slideIndex) {
        return false;
      }
    }
  }
  if (slideIndex !== (previousIndex || 0) && runCallbacks) {
    swiper.emit("beforeSlideChangeStart");
  }
  swiper.updateProgress(translate2);
  let direction;
  if (slideIndex > activeIndex) direction = "next";
  else if (slideIndex < activeIndex) direction = "prev";
  else direction = "reset";
  const isVirtual = swiper.virtual && swiper.params.virtual.enabled;
  const isInitialVirtual = isVirtual && initial;
  if (!isInitialVirtual && (rtl && -translate2 === swiper.translate || !rtl && translate2 === swiper.translate)) {
    swiper.updateActiveIndex(slideIndex);
    if (params.autoHeight) {
      swiper.updateAutoHeight();
    }
    swiper.updateSlidesClasses();
    if (params.effect !== "slide") {
      swiper.setTranslate(translate2);
    }
    if (direction !== "reset") {
      swiper.transitionStart(runCallbacks, direction);
      swiper.transitionEnd(runCallbacks, direction);
    }
    return false;
  }
  if (params.cssMode) {
    const isH = swiper.isHorizontal();
    const t2 = rtl ? translate2 : -translate2;
    if (speed === 0) {
      if (isVirtual) {
        swiper.wrapperEl.style.scrollSnapType = "none";
        swiper._immediateVirtual = true;
      }
      if (isVirtual && !swiper._cssModeVirtualInitialSet && swiper.params.initialSlide > 0) {
        swiper._cssModeVirtualInitialSet = true;
        requestAnimationFrame(() => {
          wrapperEl[isH ? "scrollLeft" : "scrollTop"] = t2;
        });
      } else {
        wrapperEl[isH ? "scrollLeft" : "scrollTop"] = t2;
      }
      if (isVirtual) {
        requestAnimationFrame(() => {
          swiper.wrapperEl.style.scrollSnapType = "";
          swiper._immediateVirtual = false;
        });
      }
    } else {
      if (!swiper.support.smoothScroll) {
        animateCSSModeScroll({
          swiper,
          targetPosition: t2,
          side: isH ? "left" : "top"
        });
        return true;
      }
      wrapperEl.scrollTo({
        [isH ? "left" : "top"]: t2,
        behavior: "smooth"
      });
    }
    return true;
  }
  const browser2 = getBrowser();
  const isSafari = browser2.isSafari;
  if (isVirtual && !initial && isSafari && swiper.isElement) {
    swiper.virtual.update(false, false, slideIndex);
  }
  swiper.setTransition(speed);
  swiper.setTranslate(translate2);
  swiper.updateActiveIndex(slideIndex);
  swiper.updateSlidesClasses();
  swiper.emit("beforeTransitionStart", speed, internal);
  swiper.transitionStart(runCallbacks, direction);
  if (speed === 0) {
    swiper.transitionEnd(runCallbacks, direction);
  } else if (!swiper.animating) {
    swiper.animating = true;
    if (!swiper.onSlideToWrapperTransitionEnd) {
      swiper.onSlideToWrapperTransitionEnd = function transitionEnd2(e2) {
        if (!swiper || swiper.destroyed) return;
        if (e2.target !== this) return;
        swiper.wrapperEl.removeEventListener("transitionend", swiper.onSlideToWrapperTransitionEnd);
        swiper.onSlideToWrapperTransitionEnd = null;
        delete swiper.onSlideToWrapperTransitionEnd;
        swiper.transitionEnd(runCallbacks, direction);
      };
    }
    swiper.wrapperEl.addEventListener("transitionend", swiper.onSlideToWrapperTransitionEnd);
  }
  return true;
}
function slideToLoop(index2 = 0, speed, runCallbacks = true, internal) {
  if (typeof index2 === "string") {
    const indexAsNumber = parseInt(index2, 10);
    index2 = indexAsNumber;
  }
  const swiper = this;
  if (swiper.destroyed) return;
  if (typeof speed === "undefined") {
    speed = swiper.params.speed;
  }
  const gridEnabled = swiper.grid && swiper.params.grid && swiper.params.grid.rows > 1;
  let newIndex = index2;
  if (swiper.params.loop) {
    if (swiper.virtual && swiper.params.virtual.enabled) {
      newIndex = newIndex + swiper.virtual.slidesBefore;
    } else {
      let targetSlideIndex;
      if (gridEnabled) {
        const slideIndex = newIndex * swiper.params.grid.rows;
        targetSlideIndex = swiper.slides.find((slideEl) => slideEl.getAttribute("data-swiper-slide-index") * 1 === slideIndex).column;
      } else {
        targetSlideIndex = swiper.getSlideIndexByData(newIndex);
      }
      const cols = gridEnabled ? Math.ceil(swiper.slides.length / swiper.params.grid.rows) : swiper.slides.length;
      const {
        centeredSlides,
        slidesOffsetBefore,
        slidesOffsetAfter
      } = swiper.params;
      const bothDirections = centeredSlides || !!slidesOffsetBefore || !!slidesOffsetAfter;
      let slidesPerView = swiper.params.slidesPerView;
      if (slidesPerView === "auto") {
        slidesPerView = swiper.slidesPerViewDynamic();
      } else {
        slidesPerView = Math.ceil(parseFloat(swiper.params.slidesPerView, 10));
        if (bothDirections && slidesPerView % 2 === 0) {
          slidesPerView = slidesPerView + 1;
        }
      }
      let needLoopFix = cols - targetSlideIndex < slidesPerView;
      if (bothDirections) {
        needLoopFix = needLoopFix || targetSlideIndex < Math.ceil(slidesPerView / 2);
      }
      if (internal && bothDirections && swiper.params.slidesPerView !== "auto" && !gridEnabled) {
        needLoopFix = false;
      }
      if (needLoopFix) {
        const direction = bothDirections ? targetSlideIndex < swiper.activeIndex ? "prev" : "next" : targetSlideIndex - swiper.activeIndex - 1 < swiper.params.slidesPerView ? "next" : "prev";
        swiper.loopFix({
          direction,
          slideTo: true,
          activeSlideIndex: direction === "next" ? targetSlideIndex + 1 : targetSlideIndex - cols + 1,
          slideRealIndex: direction === "next" ? swiper.realIndex : void 0
        });
      }
      if (gridEnabled) {
        const slideIndex = newIndex * swiper.params.grid.rows;
        newIndex = swiper.slides.find((slideEl) => slideEl.getAttribute("data-swiper-slide-index") * 1 === slideIndex).column;
      } else {
        newIndex = swiper.getSlideIndexByData(newIndex);
      }
    }
  }
  requestAnimationFrame(() => {
    swiper.slideTo(newIndex, speed, runCallbacks, internal);
  });
  return swiper;
}
function slideNext(speed, runCallbacks = true, internal) {
  const swiper = this;
  const {
    enabled,
    params,
    animating
  } = swiper;
  if (!enabled || swiper.destroyed) return swiper;
  if (typeof speed === "undefined") {
    speed = swiper.params.speed;
  }
  let perGroup = params.slidesPerGroup;
  if (params.slidesPerView === "auto" && params.slidesPerGroup === 1 && params.slidesPerGroupAuto) {
    perGroup = Math.max(swiper.slidesPerViewDynamic("current", true), 1);
  }
  const increment = swiper.activeIndex < params.slidesPerGroupSkip ? 1 : perGroup;
  const isVirtual = swiper.virtual && params.virtual.enabled;
  if (params.loop) {
    if (animating && !isVirtual && params.loopPreventsSliding) return false;
    swiper.loopFix({
      direction: "next"
    });
    swiper._clientLeft = swiper.wrapperEl.clientLeft;
    if (swiper.activeIndex === swiper.slides.length - 1 && params.cssMode) {
      requestAnimationFrame(() => {
        swiper.slideTo(swiper.activeIndex + increment, speed, runCallbacks, internal);
      });
      return true;
    }
  }
  if (params.rewind && swiper.isEnd) {
    return swiper.slideTo(0, speed, runCallbacks, internal);
  }
  return swiper.slideTo(swiper.activeIndex + increment, speed, runCallbacks, internal);
}
function slidePrev(speed, runCallbacks = true, internal) {
  const swiper = this;
  const {
    params,
    snapGrid,
    slidesGrid,
    rtlTranslate,
    enabled,
    animating
  } = swiper;
  if (!enabled || swiper.destroyed) return swiper;
  if (typeof speed === "undefined") {
    speed = swiper.params.speed;
  }
  const isVirtual = swiper.virtual && params.virtual.enabled;
  if (params.loop) {
    if (animating && !isVirtual && params.loopPreventsSliding) return false;
    swiper.loopFix({
      direction: "prev"
    });
    swiper._clientLeft = swiper.wrapperEl.clientLeft;
  }
  const translate2 = rtlTranslate ? swiper.translate : -swiper.translate;
  function normalize(val) {
    if (val < 0) return -Math.floor(Math.abs(val));
    return Math.floor(val);
  }
  const normalizedTranslate = normalize(translate2);
  const normalizedSnapGrid = snapGrid.map((val) => normalize(val));
  const isFreeMode = params.freeMode && params.freeMode.enabled;
  let prevSnap = snapGrid[normalizedSnapGrid.indexOf(normalizedTranslate) - 1];
  if (typeof prevSnap === "undefined" && (params.cssMode || isFreeMode)) {
    let prevSnapIndex;
    snapGrid.forEach((snap, snapIndex) => {
      if (normalizedTranslate >= snap) {
        prevSnapIndex = snapIndex;
      }
    });
    if (typeof prevSnapIndex !== "undefined") {
      prevSnap = isFreeMode ? snapGrid[prevSnapIndex] : snapGrid[prevSnapIndex > 0 ? prevSnapIndex - 1 : prevSnapIndex];
    }
  }
  let prevIndex = 0;
  if (typeof prevSnap !== "undefined") {
    prevIndex = slidesGrid.indexOf(prevSnap);
    if (prevIndex < 0) prevIndex = swiper.activeIndex - 1;
    if (params.slidesPerView === "auto" && params.slidesPerGroup === 1 && params.slidesPerGroupAuto) {
      prevIndex = prevIndex - swiper.slidesPerViewDynamic("previous", true) + 1;
      prevIndex = Math.max(prevIndex, 0);
    }
  }
  if (params.rewind && swiper.isBeginning) {
    const lastIndex = swiper.params.virtual && swiper.params.virtual.enabled && swiper.virtual ? swiper.virtual.slides.length - 1 : swiper.slides.length - 1;
    return swiper.slideTo(lastIndex, speed, runCallbacks, internal);
  } else if (params.loop && swiper.activeIndex === 0 && params.cssMode) {
    requestAnimationFrame(() => {
      swiper.slideTo(prevIndex, speed, runCallbacks, internal);
    });
    return true;
  }
  return swiper.slideTo(prevIndex, speed, runCallbacks, internal);
}
function slideReset(speed, runCallbacks = true, internal) {
  const swiper = this;
  if (swiper.destroyed) return;
  if (typeof speed === "undefined") {
    speed = swiper.params.speed;
  }
  return swiper.slideTo(swiper.activeIndex, speed, runCallbacks, internal);
}
function slideToClosest(speed, runCallbacks = true, internal, threshold = 0.5) {
  const swiper = this;
  if (swiper.destroyed) return;
  if (typeof speed === "undefined") {
    speed = swiper.params.speed;
  }
  let index2 = swiper.activeIndex;
  const skip = Math.min(swiper.params.slidesPerGroupSkip, index2);
  const snapIndex = skip + Math.floor((index2 - skip) / swiper.params.slidesPerGroup);
  const translate2 = swiper.rtlTranslate ? swiper.translate : -swiper.translate;
  if (translate2 >= swiper.snapGrid[snapIndex]) {
    const currentSnap = swiper.snapGrid[snapIndex];
    const nextSnap = swiper.snapGrid[snapIndex + 1];
    if (translate2 - currentSnap > (nextSnap - currentSnap) * threshold) {
      index2 += swiper.params.slidesPerGroup;
    }
  } else {
    const prevSnap = swiper.snapGrid[snapIndex - 1];
    const currentSnap = swiper.snapGrid[snapIndex];
    if (translate2 - prevSnap <= (currentSnap - prevSnap) * threshold) {
      index2 -= swiper.params.slidesPerGroup;
    }
  }
  index2 = Math.max(index2, 0);
  index2 = Math.min(index2, swiper.slidesGrid.length - 1);
  return swiper.slideTo(index2, speed, runCallbacks, internal);
}
function slideToClickedSlide() {
  const swiper = this;
  if (swiper.destroyed) return;
  const {
    params,
    slidesEl
  } = swiper;
  const slidesPerView = params.slidesPerView === "auto" ? swiper.slidesPerViewDynamic() : params.slidesPerView;
  let slideToIndex = swiper.getSlideIndexWhenGrid(swiper.clickedIndex);
  let realIndex;
  const slideSelector = swiper.isElement ? `swiper-slide` : `.${params.slideClass}`;
  const isGrid = swiper.grid && swiper.params.grid && swiper.params.grid.rows > 1;
  if (params.loop) {
    if (swiper.animating) return;
    realIndex = parseInt(swiper.clickedSlide.getAttribute("data-swiper-slide-index"), 10);
    if (params.centeredSlides) {
      swiper.slideToLoop(realIndex);
    } else if (slideToIndex > (isGrid ? (swiper.slides.length - slidesPerView) / 2 - (swiper.params.grid.rows - 1) : swiper.slides.length - slidesPerView)) {
      swiper.loopFix();
      slideToIndex = swiper.getSlideIndex(elementChildren(slidesEl, `${slideSelector}[data-swiper-slide-index="${realIndex}"]`)[0]);
      nextTick(() => {
        swiper.slideTo(slideToIndex);
      });
    } else {
      swiper.slideTo(slideToIndex);
    }
  } else {
    swiper.slideTo(slideToIndex);
  }
}
var slide = {
  slideTo,
  slideToLoop,
  slideNext,
  slidePrev,
  slideReset,
  slideToClosest,
  slideToClickedSlide
};
function loopCreate(slideRealIndex, initial) {
  const swiper = this;
  const {
    params,
    slidesEl
  } = swiper;
  if (!params.loop || swiper.virtual && swiper.params.virtual.enabled) return;
  const initSlides = () => {
    const slides = elementChildren(slidesEl, `.${params.slideClass}, swiper-slide`);
    slides.forEach((el, index2) => {
      el.setAttribute("data-swiper-slide-index", index2);
    });
  };
  const clearBlankSlides = () => {
    const slides = elementChildren(slidesEl, `.${params.slideBlankClass}`);
    slides.forEach((el) => {
      el.remove();
    });
    if (slides.length > 0) {
      swiper.recalcSlides();
      swiper.updateSlides();
    }
  };
  const gridEnabled = swiper.grid && params.grid && params.grid.rows > 1;
  if (params.loopAddBlankSlides && (params.slidesPerGroup > 1 || gridEnabled)) {
    clearBlankSlides();
  }
  const slidesPerGroup = params.slidesPerGroup * (gridEnabled ? params.grid.rows : 1);
  const shouldFillGroup = swiper.slides.length % slidesPerGroup !== 0;
  const shouldFillGrid = gridEnabled && swiper.slides.length % params.grid.rows !== 0;
  const addBlankSlides = (amountOfSlides) => {
    for (let i2 = 0; i2 < amountOfSlides; i2 += 1) {
      const slideEl = swiper.isElement ? createElement("swiper-slide", [params.slideBlankClass]) : createElement("div", [params.slideClass, params.slideBlankClass]);
      swiper.slidesEl.append(slideEl);
    }
  };
  if (shouldFillGroup) {
    if (params.loopAddBlankSlides) {
      const slidesToAdd = slidesPerGroup - swiper.slides.length % slidesPerGroup;
      addBlankSlides(slidesToAdd);
      swiper.recalcSlides();
      swiper.updateSlides();
    } else {
      showWarning("Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
    }
    initSlides();
  } else if (shouldFillGrid) {
    if (params.loopAddBlankSlides) {
      const slidesToAdd = params.grid.rows - swiper.slides.length % params.grid.rows;
      addBlankSlides(slidesToAdd);
      swiper.recalcSlides();
      swiper.updateSlides();
    } else {
      showWarning("Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
    }
    initSlides();
  } else {
    initSlides();
  }
  const bothDirections = params.centeredSlides || !!params.slidesOffsetBefore || !!params.slidesOffsetAfter;
  swiper.loopFix({
    slideRealIndex,
    direction: bothDirections ? void 0 : "next",
    initial
  });
}
function loopFix({
  slideRealIndex,
  slideTo: slideTo2 = true,
  direction,
  setTranslate: setTranslate2,
  activeSlideIndex,
  initial,
  byController,
  byMousewheel
} = {}) {
  const swiper = this;
  if (!swiper.params.loop) return;
  swiper.emit("beforeLoopFix");
  const {
    slides,
    allowSlidePrev,
    allowSlideNext,
    slidesEl,
    params
  } = swiper;
  const {
    centeredSlides,
    slidesOffsetBefore,
    slidesOffsetAfter,
    initialSlide
  } = params;
  const bothDirections = centeredSlides || !!slidesOffsetBefore || !!slidesOffsetAfter;
  swiper.allowSlidePrev = true;
  swiper.allowSlideNext = true;
  if (swiper.virtual && params.virtual.enabled) {
    if (slideTo2) {
      if (!bothDirections && swiper.snapIndex === 0) {
        swiper.slideTo(swiper.virtual.slides.length, 0, false, true);
      } else if (bothDirections && swiper.snapIndex < params.slidesPerView) {
        swiper.slideTo(swiper.virtual.slides.length + swiper.snapIndex, 0, false, true);
      } else if (swiper.snapIndex === swiper.snapGrid.length - 1) {
        swiper.slideTo(swiper.virtual.slidesBefore, 0, false, true);
      }
    }
    swiper.allowSlidePrev = allowSlidePrev;
    swiper.allowSlideNext = allowSlideNext;
    swiper.emit("loopFix");
    return;
  }
  let slidesPerView = params.slidesPerView;
  if (slidesPerView === "auto") {
    slidesPerView = swiper.slidesPerViewDynamic();
  } else {
    slidesPerView = Math.ceil(parseFloat(params.slidesPerView, 10));
    if (bothDirections && slidesPerView % 2 === 0) {
      slidesPerView = slidesPerView + 1;
    }
  }
  const slidesPerGroup = params.slidesPerGroupAuto ? slidesPerView : params.slidesPerGroup;
  let loopedSlides = bothDirections ? Math.max(slidesPerGroup, Math.ceil(slidesPerView / 2)) : slidesPerGroup;
  if (loopedSlides % slidesPerGroup !== 0) {
    loopedSlides += slidesPerGroup - loopedSlides % slidesPerGroup;
  }
  loopedSlides += params.loopAdditionalSlides;
  swiper.loopedSlides = loopedSlides;
  const gridEnabled = swiper.grid && params.grid && params.grid.rows > 1;
  if (slides.length < slidesPerView + loopedSlides || swiper.params.effect === "cards" && slides.length < slidesPerView + loopedSlides * 2) {
    showWarning("Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters");
  } else if (gridEnabled && params.grid.fill === "row") {
    showWarning("Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`");
  }
  const prependSlidesIndexes = [];
  const appendSlidesIndexes = [];
  const cols = gridEnabled ? Math.ceil(slides.length / params.grid.rows) : slides.length;
  const isInitialOverflow = initial && cols - initialSlide < slidesPerView && !bothDirections;
  let activeIndex = isInitialOverflow ? initialSlide : swiper.activeIndex;
  if (typeof activeSlideIndex === "undefined") {
    activeSlideIndex = swiper.getSlideIndex(slides.find((el) => el.classList.contains(params.slideActiveClass)));
  } else {
    activeIndex = activeSlideIndex;
  }
  const isNext = direction === "next" || !direction;
  const isPrev = direction === "prev" || !direction;
  let slidesPrepended = 0;
  let slidesAppended = 0;
  const activeColIndex = gridEnabled ? slides[activeSlideIndex].column : activeSlideIndex;
  const activeColIndexWithShift = activeColIndex + (bothDirections && typeof setTranslate2 === "undefined" ? -slidesPerView / 2 + 0.5 : 0);
  if (activeColIndexWithShift < loopedSlides) {
    slidesPrepended = Math.max(loopedSlides - activeColIndexWithShift, slidesPerGroup);
    for (let i2 = 0; i2 < loopedSlides - activeColIndexWithShift; i2 += 1) {
      const index2 = i2 - Math.floor(i2 / cols) * cols;
      if (gridEnabled) {
        const colIndexToPrepend = cols - index2 - 1;
        for (let i3 = slides.length - 1; i3 >= 0; i3 -= 1) {
          if (slides[i3].column === colIndexToPrepend) prependSlidesIndexes.push(i3);
        }
      } else {
        prependSlidesIndexes.push(cols - index2 - 1);
      }
    }
  } else if (activeColIndexWithShift + slidesPerView > cols - loopedSlides) {
    slidesAppended = Math.max(activeColIndexWithShift - (cols - loopedSlides * 2), slidesPerGroup);
    if (isInitialOverflow) {
      slidesAppended = Math.max(slidesAppended, slidesPerView - cols + initialSlide + 1);
    }
    for (let i2 = 0; i2 < slidesAppended; i2 += 1) {
      const index2 = i2 - Math.floor(i2 / cols) * cols;
      if (gridEnabled) {
        slides.forEach((slide2, slideIndex) => {
          if (slide2.column === index2) appendSlidesIndexes.push(slideIndex);
        });
      } else {
        appendSlidesIndexes.push(index2);
      }
    }
  }
  swiper.__preventObserver__ = true;
  requestAnimationFrame(() => {
    swiper.__preventObserver__ = false;
  });
  if (swiper.params.effect === "cards" && slides.length < slidesPerView + loopedSlides * 2) {
    if (appendSlidesIndexes.includes(activeSlideIndex)) {
      appendSlidesIndexes.splice(appendSlidesIndexes.indexOf(activeSlideIndex), 1);
    }
    if (prependSlidesIndexes.includes(activeSlideIndex)) {
      prependSlidesIndexes.splice(prependSlidesIndexes.indexOf(activeSlideIndex), 1);
    }
  }
  if (isPrev) {
    prependSlidesIndexes.forEach((index2) => {
      slides[index2].swiperLoopMoveDOM = true;
      slidesEl.prepend(slides[index2]);
      slides[index2].swiperLoopMoveDOM = false;
    });
  }
  if (isNext) {
    appendSlidesIndexes.forEach((index2) => {
      slides[index2].swiperLoopMoveDOM = true;
      slidesEl.append(slides[index2]);
      slides[index2].swiperLoopMoveDOM = false;
    });
  }
  swiper.recalcSlides();
  if (params.slidesPerView === "auto") {
    swiper.updateSlides();
  } else if (gridEnabled && (prependSlidesIndexes.length > 0 && isPrev || appendSlidesIndexes.length > 0 && isNext)) {
    swiper.slides.forEach((slide2, slideIndex) => {
      swiper.grid.updateSlide(slideIndex, slide2, swiper.slides);
    });
  }
  if (params.watchSlidesProgress) {
    swiper.updateSlidesOffset();
  }
  if (slideTo2) {
    if (prependSlidesIndexes.length > 0 && isPrev) {
      if (typeof slideRealIndex === "undefined") {
        const currentSlideTranslate = swiper.slidesGrid[activeIndex];
        const newSlideTranslate = swiper.slidesGrid[activeIndex + slidesPrepended];
        const diff = newSlideTranslate - currentSlideTranslate;
        if (byMousewheel) {
          swiper.setTranslate(swiper.translate - diff);
        } else {
          swiper.slideTo(activeIndex + Math.ceil(slidesPrepended), 0, false, true);
          if (setTranslate2) {
            swiper.touchEventsData.startTranslate = swiper.touchEventsData.startTranslate - diff;
            swiper.touchEventsData.currentTranslate = swiper.touchEventsData.currentTranslate - diff;
          }
        }
      } else {
        if (setTranslate2) {
          const shift = gridEnabled ? prependSlidesIndexes.length / params.grid.rows : prependSlidesIndexes.length;
          swiper.slideTo(swiper.activeIndex + shift, 0, false, true);
          swiper.touchEventsData.currentTranslate = swiper.translate;
        }
      }
    } else if (appendSlidesIndexes.length > 0 && isNext) {
      if (typeof slideRealIndex === "undefined") {
        const currentSlideTranslate = swiper.slidesGrid[activeIndex];
        const newSlideTranslate = swiper.slidesGrid[activeIndex - slidesAppended];
        const diff = newSlideTranslate - currentSlideTranslate;
        if (byMousewheel) {
          swiper.setTranslate(swiper.translate - diff);
        } else {
          swiper.slideTo(activeIndex - slidesAppended, 0, false, true);
          if (setTranslate2) {
            swiper.touchEventsData.startTranslate = swiper.touchEventsData.startTranslate - diff;
            swiper.touchEventsData.currentTranslate = swiper.touchEventsData.currentTranslate - diff;
          }
        }
      } else {
        const shift = gridEnabled ? appendSlidesIndexes.length / params.grid.rows : appendSlidesIndexes.length;
        swiper.slideTo(swiper.activeIndex - shift, 0, false, true);
      }
    }
  }
  swiper.allowSlidePrev = allowSlidePrev;
  swiper.allowSlideNext = allowSlideNext;
  if (swiper.controller && swiper.controller.control && !byController) {
    const loopParams = {
      slideRealIndex,
      direction,
      setTranslate: setTranslate2,
      activeSlideIndex,
      byController: true
    };
    if (Array.isArray(swiper.controller.control)) {
      swiper.controller.control.forEach((c2) => {
        if (!c2.destroyed && c2.params.loop) c2.loopFix({
          ...loopParams,
          slideTo: c2.params.slidesPerView === params.slidesPerView ? slideTo2 : false
        });
      });
    } else if (swiper.controller.control instanceof swiper.constructor && swiper.controller.control.params.loop) {
      swiper.controller.control.loopFix({
        ...loopParams,
        slideTo: swiper.controller.control.params.slidesPerView === params.slidesPerView ? slideTo2 : false
      });
    }
  }
  swiper.emit("loopFix");
}
function loopDestroy() {
  const swiper = this;
  const {
    params,
    slidesEl
  } = swiper;
  if (!params.loop || !slidesEl || swiper.virtual && swiper.params.virtual.enabled) return;
  swiper.recalcSlides();
  const newSlidesOrder = [];
  swiper.slides.forEach((slideEl) => {
    const index2 = typeof slideEl.swiperSlideIndex === "undefined" ? slideEl.getAttribute("data-swiper-slide-index") * 1 : slideEl.swiperSlideIndex;
    newSlidesOrder[index2] = slideEl;
  });
  swiper.slides.forEach((slideEl) => {
    slideEl.removeAttribute("data-swiper-slide-index");
  });
  newSlidesOrder.forEach((slideEl) => {
    slidesEl.append(slideEl);
  });
  swiper.recalcSlides();
  swiper.slideTo(swiper.realIndex, 0);
}
var loop = {
  loopCreate,
  loopFix,
  loopDestroy
};
function setGrabCursor(moving) {
  const swiper = this;
  if (!swiper.params.simulateTouch || swiper.params.watchOverflow && swiper.isLocked || swiper.params.cssMode) return;
  const el = swiper.params.touchEventsTarget === "container" ? swiper.el : swiper.wrapperEl;
  if (swiper.isElement) {
    swiper.__preventObserver__ = true;
  }
  el.style.cursor = "move";
  el.style.cursor = moving ? "grabbing" : "grab";
  if (swiper.isElement) {
    requestAnimationFrame(() => {
      swiper.__preventObserver__ = false;
    });
  }
}
function unsetGrabCursor() {
  const swiper = this;
  if (swiper.params.watchOverflow && swiper.isLocked || swiper.params.cssMode) {
    return;
  }
  if (swiper.isElement) {
    swiper.__preventObserver__ = true;
  }
  swiper[swiper.params.touchEventsTarget === "container" ? "el" : "wrapperEl"].style.cursor = "";
  if (swiper.isElement) {
    requestAnimationFrame(() => {
      swiper.__preventObserver__ = false;
    });
  }
}
var grabCursor = {
  setGrabCursor,
  unsetGrabCursor
};
function closestElement(selector, base = this) {
  function __closestFrom(el) {
    if (!el || el === getDocument() || el === getWindow()) return null;
    if (el.assignedSlot) el = el.assignedSlot;
    const found = el.closest(selector);
    if (!found && !el.getRootNode) {
      return null;
    }
    return found || __closestFrom(el.getRootNode().host);
  }
  return __closestFrom(base);
}
function preventEdgeSwipe(swiper, event, startX) {
  const window2 = getWindow();
  const {
    params
  } = swiper;
  const edgeSwipeDetection = params.edgeSwipeDetection;
  const edgeSwipeThreshold = params.edgeSwipeThreshold;
  if (edgeSwipeDetection && (startX <= edgeSwipeThreshold || startX >= window2.innerWidth - edgeSwipeThreshold)) {
    if (edgeSwipeDetection === "prevent") {
      event.preventDefault();
      return true;
    }
    return false;
  }
  return true;
}
function onTouchStart(event) {
  const swiper = this;
  const document2 = getDocument();
  let e2 = event;
  if (e2.originalEvent) e2 = e2.originalEvent;
  const data = swiper.touchEventsData;
  if (e2.type === "pointerdown") {
    if (data.pointerId !== null && data.pointerId !== e2.pointerId) {
      return;
    }
    data.pointerId = e2.pointerId;
  } else if (e2.type === "touchstart" && e2.targetTouches.length === 1) {
    data.touchId = e2.targetTouches[0].identifier;
  }
  if (e2.type === "touchstart") {
    preventEdgeSwipe(swiper, e2, e2.targetTouches[0].pageX);
    return;
  }
  const {
    params,
    touches,
    enabled
  } = swiper;
  if (!enabled) return;
  if (!params.simulateTouch && e2.pointerType === "mouse") return;
  if (swiper.animating && params.preventInteractionOnTransition) {
    return;
  }
  if (!swiper.animating && params.cssMode && params.loop) {
    swiper.loopFix();
  }
  let targetEl = e2.target;
  if (params.touchEventsTarget === "wrapper") {
    if (!elementIsChildOf(targetEl, swiper.wrapperEl)) return;
  }
  if ("which" in e2 && e2.which === 3) return;
  if ("button" in e2 && e2.button > 0) return;
  if (data.isTouched && data.isMoved) return;
  const swipingClassHasValue = !!params.noSwipingClass && params.noSwipingClass !== "";
  const eventPath = e2.composedPath ? e2.composedPath() : e2.path;
  if (swipingClassHasValue && e2.target && e2.target.shadowRoot && eventPath) {
    targetEl = eventPath[0];
  }
  const noSwipingSelector = params.noSwipingSelector ? params.noSwipingSelector : `.${params.noSwipingClass}`;
  const isTargetShadow = !!(e2.target && e2.target.shadowRoot);
  if (params.noSwiping && (isTargetShadow ? closestElement(noSwipingSelector, targetEl) : targetEl.closest(noSwipingSelector))) {
    swiper.allowClick = true;
    return;
  }
  if (params.swipeHandler) {
    if (!targetEl.closest(params.swipeHandler)) return;
  }
  touches.currentX = e2.pageX;
  touches.currentY = e2.pageY;
  const startX = touches.currentX;
  const startY = touches.currentY;
  if (!preventEdgeSwipe(swiper, e2, startX)) {
    return;
  }
  Object.assign(data, {
    isTouched: true,
    isMoved: false,
    allowTouchCallbacks: true,
    isScrolling: void 0,
    startMoving: void 0
  });
  touches.startX = startX;
  touches.startY = startY;
  data.touchStartTime = now();
  swiper.allowClick = true;
  swiper.updateSize();
  swiper.swipeDirection = void 0;
  if (params.threshold > 0) data.allowThresholdMove = false;
  let preventDefault2 = true;
  if (targetEl.matches(data.focusableElements)) {
    preventDefault2 = false;
    if (targetEl.nodeName === "SELECT") {
      data.isTouched = false;
    }
  }
  if (document2.activeElement && document2.activeElement.matches(data.focusableElements) && document2.activeElement !== targetEl && (e2.pointerType === "mouse" || e2.pointerType !== "mouse" && !targetEl.matches(data.focusableElements))) {
    document2.activeElement.blur();
  }
  const shouldPreventDefault = preventDefault2 && swiper.allowTouchMove && params.touchStartPreventDefault;
  if ((params.touchStartForcePreventDefault || shouldPreventDefault) && !targetEl.isContentEditable) {
    e2.preventDefault();
  }
  if (params.freeMode && params.freeMode.enabled && swiper.freeMode && swiper.animating && !params.cssMode) {
    swiper.freeMode.onTouchStart();
  }
  swiper.emit("touchStart", e2);
}
function onTouchMove(event) {
  const document2 = getDocument();
  const swiper = this;
  const data = swiper.touchEventsData;
  const {
    params,
    touches,
    rtlTranslate: rtl,
    enabled
  } = swiper;
  if (!enabled) return;
  if (!params.simulateTouch && event.pointerType === "mouse") return;
  let e2 = event;
  if (e2.originalEvent) e2 = e2.originalEvent;
  if (e2.type === "pointermove") {
    if (data.touchId !== null) return;
    const id = e2.pointerId;
    if (id !== data.pointerId) return;
  }
  let targetTouch;
  if (e2.type === "touchmove") {
    targetTouch = [...e2.changedTouches].find((t2) => t2.identifier === data.touchId);
    if (!targetTouch || targetTouch.identifier !== data.touchId) return;
  } else {
    targetTouch = e2;
  }
  if (!data.isTouched) {
    if (data.startMoving && data.isScrolling) {
      swiper.emit("touchMoveOpposite", e2);
    }
    return;
  }
  const pageX = targetTouch.pageX;
  const pageY = targetTouch.pageY;
  if (e2.preventedByNestedSwiper) {
    touches.startX = pageX;
    touches.startY = pageY;
    return;
  }
  if (!swiper.allowTouchMove) {
    if (!e2.target.matches(data.focusableElements)) {
      swiper.allowClick = false;
    }
    if (data.isTouched) {
      Object.assign(touches, {
        startX: pageX,
        startY: pageY,
        currentX: pageX,
        currentY: pageY
      });
      data.touchStartTime = now();
    }
    return;
  }
  if (params.touchReleaseOnEdges && !params.loop) {
    if (swiper.isVertical()) {
      if (pageY < touches.startY && swiper.translate <= swiper.maxTranslate() || pageY > touches.startY && swiper.translate >= swiper.minTranslate()) {
        data.isTouched = false;
        data.isMoved = false;
        return;
      }
    } else if (rtl && (pageX > touches.startX && -swiper.translate <= swiper.maxTranslate() || pageX < touches.startX && -swiper.translate >= swiper.minTranslate())) {
      return;
    } else if (!rtl && (pageX < touches.startX && swiper.translate <= swiper.maxTranslate() || pageX > touches.startX && swiper.translate >= swiper.minTranslate())) {
      return;
    }
  }
  if (document2.activeElement && document2.activeElement.matches(data.focusableElements) && document2.activeElement !== e2.target && e2.pointerType !== "mouse") {
    document2.activeElement.blur();
  }
  if (document2.activeElement) {
    if (e2.target === document2.activeElement && e2.target.matches(data.focusableElements)) {
      data.isMoved = true;
      swiper.allowClick = false;
      return;
    }
  }
  if (data.allowTouchCallbacks) {
    swiper.emit("touchMove", e2);
  }
  touches.previousX = touches.currentX;
  touches.previousY = touches.currentY;
  touches.currentX = pageX;
  touches.currentY = pageY;
  const diffX = touches.currentX - touches.startX;
  const diffY = touches.currentY - touches.startY;
  if (swiper.params.threshold && Math.sqrt(diffX ** 2 + diffY ** 2) < swiper.params.threshold) return;
  if (typeof data.isScrolling === "undefined") {
    let touchAngle;
    if (swiper.isHorizontal() && touches.currentY === touches.startY || swiper.isVertical() && touches.currentX === touches.startX) {
      data.isScrolling = false;
    } else {
      if (diffX * diffX + diffY * diffY >= 25) {
        touchAngle = Math.atan2(Math.abs(diffY), Math.abs(diffX)) * 180 / Math.PI;
        data.isScrolling = swiper.isHorizontal() ? touchAngle > params.touchAngle : 90 - touchAngle > params.touchAngle;
      }
    }
  }
  if (data.isScrolling) {
    swiper.emit("touchMoveOpposite", e2);
  }
  if (typeof data.startMoving === "undefined") {
    if (touches.currentX !== touches.startX || touches.currentY !== touches.startY) {
      data.startMoving = true;
    }
  }
  if (data.isScrolling || e2.type === "touchmove" && data.preventTouchMoveFromPointerMove) {
    data.isTouched = false;
    return;
  }
  if (!data.startMoving) {
    return;
  }
  swiper.allowClick = false;
  if (!params.cssMode && e2.cancelable) {
    e2.preventDefault();
  }
  if (params.touchMoveStopPropagation && !params.nested) {
    e2.stopPropagation();
  }
  let diff = swiper.isHorizontal() ? diffX : diffY;
  let touchesDiff = swiper.isHorizontal() ? touches.currentX - touches.previousX : touches.currentY - touches.previousY;
  if (params.oneWayMovement) {
    diff = Math.abs(diff) * (rtl ? 1 : -1);
    touchesDiff = Math.abs(touchesDiff) * (rtl ? 1 : -1);
  }
  touches.diff = diff;
  diff *= params.touchRatio;
  if (rtl) {
    diff = -diff;
    touchesDiff = -touchesDiff;
  }
  const prevTouchesDirection = swiper.touchesDirection;
  swiper.swipeDirection = diff > 0 ? "prev" : "next";
  swiper.touchesDirection = touchesDiff > 0 ? "prev" : "next";
  const isLoop = swiper.params.loop && !params.cssMode;
  const allowLoopFix = swiper.touchesDirection === "next" && swiper.allowSlideNext || swiper.touchesDirection === "prev" && swiper.allowSlidePrev;
  if (!data.isMoved) {
    if (isLoop && allowLoopFix) {
      swiper.loopFix({
        direction: swiper.swipeDirection
      });
    }
    data.startTranslate = swiper.getTranslate();
    swiper.setTransition(0);
    if (swiper.animating) {
      const evt = new window.CustomEvent("transitionend", {
        bubbles: true,
        cancelable: true,
        detail: {
          bySwiperTouchMove: true
        }
      });
      swiper.wrapperEl.dispatchEvent(evt);
    }
    data.allowMomentumBounce = false;
    if (params.grabCursor && (swiper.allowSlideNext === true || swiper.allowSlidePrev === true)) {
      swiper.setGrabCursor(true);
    }
    swiper.emit("sliderFirstMove", e2);
  }
  (/* @__PURE__ */ new Date()).getTime();
  if (params._loopSwapReset !== false && data.isMoved && data.allowThresholdMove && prevTouchesDirection !== swiper.touchesDirection && isLoop && allowLoopFix && Math.abs(diff) >= 1) {
    Object.assign(touches, {
      startX: pageX,
      startY: pageY,
      currentX: pageX,
      currentY: pageY,
      startTranslate: data.currentTranslate
    });
    data.loopSwapReset = true;
    data.startTranslate = data.currentTranslate;
    return;
  }
  swiper.emit("sliderMove", e2);
  data.isMoved = true;
  data.currentTranslate = diff + data.startTranslate;
  let disableParentSwiper = true;
  let resistanceRatio = params.resistanceRatio;
  if (params.touchReleaseOnEdges) {
    resistanceRatio = 0;
  }
  if (diff > 0) {
    if (isLoop && allowLoopFix && true && data.allowThresholdMove && data.currentTranslate > (params.centeredSlides ? swiper.minTranslate() - swiper.slidesSizesGrid[swiper.activeIndex + 1] - (params.slidesPerView !== "auto" && swiper.slides.length - params.slidesPerView >= 2 ? swiper.slidesSizesGrid[swiper.activeIndex + 1] + swiper.params.spaceBetween : 0) - swiper.params.spaceBetween : swiper.minTranslate())) {
      swiper.loopFix({
        direction: "prev",
        setTranslate: true,
        activeSlideIndex: 0
      });
    }
    if (data.currentTranslate > swiper.minTranslate()) {
      disableParentSwiper = false;
      if (params.resistance) {
        data.currentTranslate = swiper.minTranslate() - 1 + (-swiper.minTranslate() + data.startTranslate + diff) ** resistanceRatio;
      }
    }
  } else if (diff < 0) {
    if (isLoop && allowLoopFix && true && data.allowThresholdMove && data.currentTranslate < (params.centeredSlides ? swiper.maxTranslate() + swiper.slidesSizesGrid[swiper.slidesSizesGrid.length - 1] + swiper.params.spaceBetween + (params.slidesPerView !== "auto" && swiper.slides.length - params.slidesPerView >= 2 ? swiper.slidesSizesGrid[swiper.slidesSizesGrid.length - 1] + swiper.params.spaceBetween : 0) : swiper.maxTranslate())) {
      swiper.loopFix({
        direction: "next",
        setTranslate: true,
        activeSlideIndex: swiper.slides.length - (params.slidesPerView === "auto" ? swiper.slidesPerViewDynamic() : Math.ceil(parseFloat(params.slidesPerView, 10)))
      });
    }
    if (data.currentTranslate < swiper.maxTranslate()) {
      disableParentSwiper = false;
      if (params.resistance) {
        data.currentTranslate = swiper.maxTranslate() + 1 - (swiper.maxTranslate() - data.startTranslate - diff) ** resistanceRatio;
      }
    }
  }
  if (disableParentSwiper) {
    e2.preventedByNestedSwiper = true;
  }
  if (!swiper.allowSlideNext && swiper.swipeDirection === "next" && data.currentTranslate < data.startTranslate) {
    data.currentTranslate = data.startTranslate;
  }
  if (!swiper.allowSlidePrev && swiper.swipeDirection === "prev" && data.currentTranslate > data.startTranslate) {
    data.currentTranslate = data.startTranslate;
  }
  if (!swiper.allowSlidePrev && !swiper.allowSlideNext) {
    data.currentTranslate = data.startTranslate;
  }
  if (params.threshold > 0) {
    if (Math.abs(diff) > params.threshold || data.allowThresholdMove) {
      if (!data.allowThresholdMove) {
        data.allowThresholdMove = true;
        touches.startX = touches.currentX;
        touches.startY = touches.currentY;
        data.currentTranslate = data.startTranslate;
        touches.diff = swiper.isHorizontal() ? touches.currentX - touches.startX : touches.currentY - touches.startY;
        return;
      }
    } else {
      data.currentTranslate = data.startTranslate;
      return;
    }
  }
  if (!params.followFinger || params.cssMode) return;
  if (params.freeMode && params.freeMode.enabled && swiper.freeMode || params.watchSlidesProgress) {
    swiper.updateActiveIndex();
    swiper.updateSlidesClasses();
  }
  if (params.freeMode && params.freeMode.enabled && swiper.freeMode) {
    swiper.freeMode.onTouchMove();
  }
  swiper.updateProgress(data.currentTranslate);
  swiper.setTranslate(data.currentTranslate);
}
function onTouchEnd(event) {
  const swiper = this;
  const data = swiper.touchEventsData;
  let e2 = event;
  if (e2.originalEvent) e2 = e2.originalEvent;
  let targetTouch;
  const isTouchEvent = e2.type === "touchend" || e2.type === "touchcancel";
  if (!isTouchEvent) {
    if (data.touchId !== null) return;
    if (e2.pointerId !== data.pointerId) return;
    targetTouch = e2;
  } else {
    targetTouch = [...e2.changedTouches].find((t2) => t2.identifier === data.touchId);
    if (!targetTouch || targetTouch.identifier !== data.touchId) return;
  }
  if (["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(e2.type)) {
    const proceed = ["pointercancel", "contextmenu"].includes(e2.type) && (swiper.browser.isSafari || swiper.browser.isWebView);
    if (!proceed) {
      return;
    }
  }
  data.pointerId = null;
  data.touchId = null;
  const {
    params,
    touches,
    rtlTranslate: rtl,
    slidesGrid,
    enabled
  } = swiper;
  if (!enabled) return;
  if (!params.simulateTouch && e2.pointerType === "mouse") return;
  if (data.allowTouchCallbacks) {
    swiper.emit("touchEnd", e2);
  }
  data.allowTouchCallbacks = false;
  if (!data.isTouched) {
    if (data.isMoved && params.grabCursor) {
      swiper.setGrabCursor(false);
    }
    data.isMoved = false;
    data.startMoving = false;
    return;
  }
  if (params.grabCursor && data.isMoved && data.isTouched && (swiper.allowSlideNext === true || swiper.allowSlidePrev === true)) {
    swiper.setGrabCursor(false);
  }
  const touchEndTime = now();
  const timeDiff = touchEndTime - data.touchStartTime;
  if (swiper.allowClick) {
    const pathTree = e2.path || e2.composedPath && e2.composedPath();
    swiper.updateClickedSlide(pathTree && pathTree[0] || e2.target, pathTree);
    swiper.emit("tap click", e2);
    if (timeDiff < 300 && touchEndTime - data.lastClickTime < 300) {
      swiper.emit("doubleTap doubleClick", e2);
    }
  }
  data.lastClickTime = now();
  nextTick(() => {
    if (!swiper.destroyed) swiper.allowClick = true;
  });
  if (!data.isTouched || !data.isMoved || !swiper.swipeDirection || touches.diff === 0 && !data.loopSwapReset || data.currentTranslate === data.startTranslate && !data.loopSwapReset) {
    data.isTouched = false;
    data.isMoved = false;
    data.startMoving = false;
    return;
  }
  data.isTouched = false;
  data.isMoved = false;
  data.startMoving = false;
  let currentPos;
  if (params.followFinger) {
    currentPos = rtl ? swiper.translate : -swiper.translate;
  } else {
    currentPos = -data.currentTranslate;
  }
  if (params.cssMode) {
    return;
  }
  if (params.freeMode && params.freeMode.enabled) {
    swiper.freeMode.onTouchEnd({
      currentPos
    });
    return;
  }
  const swipeToLast = currentPos >= -swiper.maxTranslate() && !swiper.params.loop;
  let stopIndex = 0;
  let groupSize = swiper.slidesSizesGrid[0];
  for (let i2 = 0; i2 < slidesGrid.length; i2 += i2 < params.slidesPerGroupSkip ? 1 : params.slidesPerGroup) {
    const increment2 = i2 < params.slidesPerGroupSkip - 1 ? 1 : params.slidesPerGroup;
    if (typeof slidesGrid[i2 + increment2] !== "undefined") {
      if (swipeToLast || currentPos >= slidesGrid[i2] && currentPos < slidesGrid[i2 + increment2]) {
        stopIndex = i2;
        groupSize = slidesGrid[i2 + increment2] - slidesGrid[i2];
      }
    } else if (swipeToLast || currentPos >= slidesGrid[i2]) {
      stopIndex = i2;
      groupSize = slidesGrid[slidesGrid.length - 1] - slidesGrid[slidesGrid.length - 2];
    }
  }
  let rewindFirstIndex = null;
  let rewindLastIndex = null;
  if (params.rewind) {
    if (swiper.isBeginning) {
      rewindLastIndex = params.virtual && params.virtual.enabled && swiper.virtual ? swiper.virtual.slides.length - 1 : swiper.slides.length - 1;
    } else if (swiper.isEnd) {
      rewindFirstIndex = 0;
    }
  }
  const ratio = (currentPos - slidesGrid[stopIndex]) / groupSize;
  const increment = stopIndex < params.slidesPerGroupSkip - 1 ? 1 : params.slidesPerGroup;
  if (timeDiff > params.longSwipesMs) {
    if (!params.longSwipes) {
      swiper.slideTo(swiper.activeIndex);
      return;
    }
    if (swiper.swipeDirection === "next") {
      if (ratio >= params.longSwipesRatio) swiper.slideTo(params.rewind && swiper.isEnd ? rewindFirstIndex : stopIndex + increment);
      else swiper.slideTo(stopIndex);
    }
    if (swiper.swipeDirection === "prev") {
      if (ratio > 1 - params.longSwipesRatio) {
        swiper.slideTo(stopIndex + increment);
      } else if (rewindLastIndex !== null && ratio < 0 && Math.abs(ratio) > params.longSwipesRatio) {
        swiper.slideTo(rewindLastIndex);
      } else {
        swiper.slideTo(stopIndex);
      }
    }
  } else {
    if (!params.shortSwipes) {
      swiper.slideTo(swiper.activeIndex);
      return;
    }
    const isNavButtonTarget = swiper.navigation && (e2.target === swiper.navigation.nextEl || e2.target === swiper.navigation.prevEl);
    if (!isNavButtonTarget) {
      if (swiper.swipeDirection === "next") {
        swiper.slideTo(rewindFirstIndex !== null ? rewindFirstIndex : stopIndex + increment);
      }
      if (swiper.swipeDirection === "prev") {
        swiper.slideTo(rewindLastIndex !== null ? rewindLastIndex : stopIndex);
      }
    } else if (e2.target === swiper.navigation.nextEl) {
      swiper.slideTo(stopIndex + increment);
    } else {
      swiper.slideTo(stopIndex);
    }
  }
}
function onResize() {
  const swiper = this;
  const {
    params,
    el
  } = swiper;
  if (el && el.offsetWidth === 0) return;
  if (params.breakpoints) {
    swiper.setBreakpoint();
  }
  const {
    allowSlideNext,
    allowSlidePrev,
    snapGrid
  } = swiper;
  const isVirtual = swiper.virtual && swiper.params.virtual.enabled;
  swiper.allowSlideNext = true;
  swiper.allowSlidePrev = true;
  swiper.updateSize();
  swiper.updateSlides();
  swiper.updateSlidesClasses();
  const isVirtualLoop = isVirtual && params.loop;
  if ((params.slidesPerView === "auto" || params.slidesPerView > 1) && swiper.isEnd && !swiper.isBeginning && !swiper.params.centeredSlides && !isVirtualLoop) {
    swiper.slideTo(swiper.slides.length - 1, 0, false, true);
  } else {
    if (swiper.params.loop && !isVirtual) {
      swiper.slideToLoop(swiper.realIndex, 0, false, true);
    } else {
      swiper.slideTo(swiper.activeIndex, 0, false, true);
    }
  }
  if (swiper.autoplay && swiper.autoplay.running && swiper.autoplay.paused) {
    clearTimeout(swiper.autoplay.resizeTimeout);
    swiper.autoplay.resizeTimeout = setTimeout(() => {
      if (swiper.autoplay && swiper.autoplay.running && swiper.autoplay.paused) {
        swiper.autoplay.resume();
      }
    }, 500);
  }
  swiper.allowSlidePrev = allowSlidePrev;
  swiper.allowSlideNext = allowSlideNext;
  if (swiper.params.watchOverflow && snapGrid !== swiper.snapGrid) {
    swiper.checkOverflow();
  }
}
function onClick(e2) {
  const swiper = this;
  if (!swiper.enabled) return;
  if (!swiper.allowClick) {
    if (swiper.params.preventClicks) e2.preventDefault();
    if (swiper.params.preventClicksPropagation && swiper.animating) {
      e2.stopPropagation();
      e2.stopImmediatePropagation();
    }
  }
}
function onScroll() {
  const swiper = this;
  const {
    wrapperEl,
    rtlTranslate,
    enabled
  } = swiper;
  if (!enabled) return;
  swiper.previousTranslate = swiper.translate;
  if (swiper.isHorizontal()) {
    swiper.translate = -wrapperEl.scrollLeft;
  } else {
    swiper.translate = -wrapperEl.scrollTop;
  }
  if (swiper.translate === 0) swiper.translate = 0;
  swiper.updateActiveIndex();
  swiper.updateSlidesClasses();
  let newProgress;
  const translatesDiff = swiper.maxTranslate() - swiper.minTranslate();
  if (translatesDiff === 0) {
    newProgress = 0;
  } else {
    newProgress = (swiper.translate - swiper.minTranslate()) / translatesDiff;
  }
  if (newProgress !== swiper.progress) {
    swiper.updateProgress(rtlTranslate ? -swiper.translate : swiper.translate);
  }
  swiper.emit("setTranslate", swiper.translate, false);
}
function onLoad(e2) {
  const swiper = this;
  processLazyPreloader(swiper, e2.target);
  if (swiper.params.cssMode || swiper.params.slidesPerView !== "auto" && !swiper.params.autoHeight) {
    return;
  }
  swiper.update();
}
function onDocumentTouchStart() {
  const swiper = this;
  if (swiper.documentTouchHandlerProceeded) return;
  swiper.documentTouchHandlerProceeded = true;
  if (swiper.params.touchReleaseOnEdges) {
    swiper.el.style.touchAction = "auto";
  }
}
const events = (swiper, method) => {
  const document2 = getDocument();
  const {
    params,
    el,
    wrapperEl,
    device
  } = swiper;
  const capture = !!params.nested;
  const domMethod = method === "on" ? "addEventListener" : "removeEventListener";
  const swiperMethod = method;
  if (!el || typeof el === "string") return;
  document2[domMethod]("touchstart", swiper.onDocumentTouchStart, {
    passive: false,
    capture
  });
  el[domMethod]("touchstart", swiper.onTouchStart, {
    passive: false
  });
  el[domMethod]("pointerdown", swiper.onTouchStart, {
    passive: false
  });
  document2[domMethod]("touchmove", swiper.onTouchMove, {
    passive: false,
    capture
  });
  document2[domMethod]("pointermove", swiper.onTouchMove, {
    passive: false,
    capture
  });
  document2[domMethod]("touchend", swiper.onTouchEnd, {
    passive: true
  });
  document2[domMethod]("pointerup", swiper.onTouchEnd, {
    passive: true
  });
  document2[domMethod]("pointercancel", swiper.onTouchEnd, {
    passive: true
  });
  document2[domMethod]("touchcancel", swiper.onTouchEnd, {
    passive: true
  });
  document2[domMethod]("pointerout", swiper.onTouchEnd, {
    passive: true
  });
  document2[domMethod]("pointerleave", swiper.onTouchEnd, {
    passive: true
  });
  document2[domMethod]("contextmenu", swiper.onTouchEnd, {
    passive: true
  });
  if (params.preventClicks || params.preventClicksPropagation) {
    el[domMethod]("click", swiper.onClick, true);
  }
  if (params.cssMode) {
    wrapperEl[domMethod]("scroll", swiper.onScroll);
  }
  if (params.updateOnWindowResize) {
    swiper[swiperMethod](device.ios || device.android ? "resize orientationchange observerUpdate" : "resize observerUpdate", onResize, true);
  } else {
    swiper[swiperMethod]("observerUpdate", onResize, true);
  }
  el[domMethod]("load", swiper.onLoad, {
    capture: true
  });
};
function attachEvents() {
  const swiper = this;
  const {
    params
  } = swiper;
  swiper.onTouchStart = onTouchStart.bind(swiper);
  swiper.onTouchMove = onTouchMove.bind(swiper);
  swiper.onTouchEnd = onTouchEnd.bind(swiper);
  swiper.onDocumentTouchStart = onDocumentTouchStart.bind(swiper);
  if (params.cssMode) {
    swiper.onScroll = onScroll.bind(swiper);
  }
  swiper.onClick = onClick.bind(swiper);
  swiper.onLoad = onLoad.bind(swiper);
  events(swiper, "on");
}
function detachEvents() {
  const swiper = this;
  events(swiper, "off");
}
var events$1 = {
  attachEvents,
  detachEvents
};
const isGridEnabled = (swiper, params) => {
  return swiper.grid && params.grid && params.grid.rows > 1;
};
function setBreakpoint() {
  const swiper = this;
  const {
    realIndex,
    initialized,
    params,
    el
  } = swiper;
  const breakpoints2 = params.breakpoints;
  if (!breakpoints2 || breakpoints2 && Object.keys(breakpoints2).length === 0) return;
  const document2 = getDocument();
  const breakpointsBase = params.breakpointsBase === "window" || !params.breakpointsBase ? params.breakpointsBase : "container";
  const breakpointContainer = ["window", "container"].includes(params.breakpointsBase) || !params.breakpointsBase ? swiper.el : document2.querySelector(params.breakpointsBase);
  const breakpoint = swiper.getBreakpoint(breakpoints2, breakpointsBase, breakpointContainer);
  if (!breakpoint || swiper.currentBreakpoint === breakpoint) return;
  const breakpointOnlyParams = breakpoint in breakpoints2 ? breakpoints2[breakpoint] : void 0;
  const breakpointParams = breakpointOnlyParams || swiper.originalParams;
  const wasMultiRow = isGridEnabled(swiper, params);
  const isMultiRow = isGridEnabled(swiper, breakpointParams);
  const wasGrabCursor = swiper.params.grabCursor;
  const isGrabCursor = breakpointParams.grabCursor;
  const wasEnabled = params.enabled;
  if (wasMultiRow && !isMultiRow) {
    el.classList.remove(`${params.containerModifierClass}grid`, `${params.containerModifierClass}grid-column`);
    swiper.emitContainerClasses();
  } else if (!wasMultiRow && isMultiRow) {
    el.classList.add(`${params.containerModifierClass}grid`);
    if (breakpointParams.grid.fill && breakpointParams.grid.fill === "column" || !breakpointParams.grid.fill && params.grid.fill === "column") {
      el.classList.add(`${params.containerModifierClass}grid-column`);
    }
    swiper.emitContainerClasses();
  }
  if (wasGrabCursor && !isGrabCursor) {
    swiper.unsetGrabCursor();
  } else if (!wasGrabCursor && isGrabCursor) {
    swiper.setGrabCursor();
  }
  ["navigation", "pagination", "scrollbar"].forEach((prop) => {
    if (typeof breakpointParams[prop] === "undefined") return;
    const wasModuleEnabled = params[prop] && params[prop].enabled;
    const isModuleEnabled = breakpointParams[prop] && breakpointParams[prop].enabled;
    if (wasModuleEnabled && !isModuleEnabled) {
      swiper[prop].disable();
    }
    if (!wasModuleEnabled && isModuleEnabled) {
      swiper[prop].enable();
    }
  });
  const directionChanged = breakpointParams.direction && breakpointParams.direction !== params.direction;
  const needsReLoop = params.loop && (breakpointParams.slidesPerView !== params.slidesPerView || directionChanged);
  const wasLoop = params.loop;
  if (directionChanged && initialized) {
    swiper.changeDirection();
  }
  extend(swiper.params, breakpointParams);
  const isEnabled = swiper.params.enabled;
  const hasLoop = swiper.params.loop;
  Object.assign(swiper, {
    allowTouchMove: swiper.params.allowTouchMove,
    allowSlideNext: swiper.params.allowSlideNext,
    allowSlidePrev: swiper.params.allowSlidePrev
  });
  if (wasEnabled && !isEnabled) {
    swiper.disable();
  } else if (!wasEnabled && isEnabled) {
    swiper.enable();
  }
  swiper.currentBreakpoint = breakpoint;
  swiper.emit("_beforeBreakpoint", breakpointParams);
  if (initialized) {
    if (needsReLoop) {
      swiper.loopDestroy();
      swiper.loopCreate(realIndex);
      swiper.updateSlides();
    } else if (!wasLoop && hasLoop) {
      swiper.loopCreate(realIndex);
      swiper.updateSlides();
    } else if (wasLoop && !hasLoop) {
      swiper.loopDestroy();
    }
  }
  swiper.emit("breakpoint", breakpointParams);
}
function getBreakpoint(breakpoints2, base = "window", containerEl) {
  if (!breakpoints2 || base === "container" && !containerEl) return void 0;
  let breakpoint = false;
  const window2 = getWindow();
  const currentHeight = base === "window" ? window2.innerHeight : containerEl.clientHeight;
  const points = Object.keys(breakpoints2).map((point) => {
    if (typeof point === "string" && point.indexOf("@") === 0) {
      const minRatio = parseFloat(point.substr(1));
      const value = currentHeight * minRatio;
      return {
        value,
        point
      };
    }
    return {
      value: point,
      point
    };
  });
  points.sort((a2, b2) => parseInt(a2.value, 10) - parseInt(b2.value, 10));
  for (let i2 = 0; i2 < points.length; i2 += 1) {
    const {
      point,
      value
    } = points[i2];
    if (base === "window") {
      if (window2.matchMedia(`(min-width: ${value}px)`).matches) {
        breakpoint = point;
      }
    } else if (value <= containerEl.clientWidth) {
      breakpoint = point;
    }
  }
  return breakpoint || "max";
}
var breakpoints = {
  setBreakpoint,
  getBreakpoint
};
function prepareClasses(entries, prefix) {
  const resultClasses = [];
  entries.forEach((item) => {
    if (typeof item === "object") {
      Object.keys(item).forEach((classNames) => {
        if (item[classNames]) {
          resultClasses.push(prefix + classNames);
        }
      });
    } else if (typeof item === "string") {
      resultClasses.push(prefix + item);
    }
  });
  return resultClasses;
}
function addClasses() {
  const swiper = this;
  const {
    classNames,
    params,
    rtl,
    el,
    device
  } = swiper;
  const suffixes = prepareClasses(["initialized", params.direction, {
    "free-mode": swiper.params.freeMode && params.freeMode.enabled
  }, {
    "autoheight": params.autoHeight
  }, {
    "rtl": rtl
  }, {
    "grid": params.grid && params.grid.rows > 1
  }, {
    "grid-column": params.grid && params.grid.rows > 1 && params.grid.fill === "column"
  }, {
    "android": device.android
  }, {
    "ios": device.ios
  }, {
    "css-mode": params.cssMode
  }, {
    "centered": params.cssMode && params.centeredSlides
  }, {
    "watch-progress": params.watchSlidesProgress
  }], params.containerModifierClass);
  classNames.push(...suffixes);
  el.classList.add(...classNames);
  swiper.emitContainerClasses();
}
function removeClasses() {
  const swiper = this;
  const {
    el,
    classNames
  } = swiper;
  if (!el || typeof el === "string") return;
  el.classList.remove(...classNames);
  swiper.emitContainerClasses();
}
var classes = {
  addClasses,
  removeClasses
};
function checkOverflow() {
  const swiper = this;
  const {
    isLocked: wasLocked,
    params
  } = swiper;
  const {
    slidesOffsetBefore
  } = params;
  if (slidesOffsetBefore) {
    const lastSlideIndex = swiper.slides.length - 1;
    const lastSlideRightEdge = swiper.slidesGrid[lastSlideIndex] + swiper.slidesSizesGrid[lastSlideIndex] + slidesOffsetBefore * 2;
    swiper.isLocked = swiper.size > lastSlideRightEdge;
  } else {
    swiper.isLocked = swiper.snapGrid.length === 1;
  }
  if (params.allowSlideNext === true) {
    swiper.allowSlideNext = !swiper.isLocked;
  }
  if (params.allowSlidePrev === true) {
    swiper.allowSlidePrev = !swiper.isLocked;
  }
  if (wasLocked && wasLocked !== swiper.isLocked) {
    swiper.isEnd = false;
  }
  if (wasLocked !== swiper.isLocked) {
    swiper.emit(swiper.isLocked ? "lock" : "unlock");
  }
}
var checkOverflow$1 = {
  checkOverflow
};
var defaults = {
  init: true,
  direction: "horizontal",
  oneWayMovement: false,
  swiperElementNodeName: "SWIPER-CONTAINER",
  touchEventsTarget: "wrapper",
  initialSlide: 0,
  speed: 300,
  cssMode: false,
  updateOnWindowResize: true,
  resizeObserver: true,
  nested: false,
  createElements: false,
  eventsPrefix: "swiper",
  enabled: true,
  focusableElements: "input, select, option, textarea, button, video, label",
  // Overrides
  width: null,
  height: null,
  //
  preventInteractionOnTransition: false,
  // ssr
  userAgent: null,
  url: null,
  // To support iOS's swipe-to-go-back gesture (when being used in-app).
  edgeSwipeDetection: false,
  edgeSwipeThreshold: 20,
  // Autoheight
  autoHeight: false,
  // Set wrapper width
  setWrapperSize: false,
  // Virtual Translate
  virtualTranslate: false,
  // Effects
  effect: "slide",
  // 'slide' or 'fade' or 'cube' or 'coverflow' or 'flip'
  // Breakpoints
  breakpoints: void 0,
  breakpointsBase: "window",
  // Slides grid
  spaceBetween: 0,
  slidesPerView: 1,
  slidesPerGroup: 1,
  slidesPerGroupSkip: 0,
  slidesPerGroupAuto: false,
  centeredSlides: false,
  centeredSlidesBounds: false,
  slidesOffsetBefore: 0,
  // in px
  slidesOffsetAfter: 0,
  // in px
  normalizeSlideIndex: true,
  centerInsufficientSlides: false,
  snapToSlideEdge: false,
  // Disable swiper and hide navigation when container not overflow
  watchOverflow: true,
  // Round length
  roundLengths: false,
  // Touches
  touchRatio: 1,
  touchAngle: 45,
  simulateTouch: true,
  shortSwipes: true,
  longSwipes: true,
  longSwipesRatio: 0.5,
  longSwipesMs: 300,
  followFinger: true,
  allowTouchMove: true,
  threshold: 5,
  touchMoveStopPropagation: false,
  touchStartPreventDefault: true,
  touchStartForcePreventDefault: false,
  touchReleaseOnEdges: false,
  // Unique Navigation Elements
  uniqueNavElements: true,
  // Resistance
  resistance: true,
  resistanceRatio: 0.85,
  // Progress
  watchSlidesProgress: false,
  // Cursor
  grabCursor: false,
  // Clicks
  preventClicks: true,
  preventClicksPropagation: true,
  slideToClickedSlide: false,
  // loop
  loop: false,
  loopAddBlankSlides: true,
  loopAdditionalSlides: 0,
  loopPreventsSliding: true,
  // rewind
  rewind: false,
  // Swiping/no swiping
  allowSlidePrev: true,
  allowSlideNext: true,
  swipeHandler: null,
  // '.swipe-handler',
  noSwiping: true,
  noSwipingClass: "swiper-no-swiping",
  noSwipingSelector: null,
  // Passive Listeners
  passiveListeners: true,
  maxBackfaceHiddenSlides: 10,
  // NS
  containerModifierClass: "swiper-",
  // NEW
  slideClass: "swiper-slide",
  slideBlankClass: "swiper-slide-blank",
  slideActiveClass: "swiper-slide-active",
  slideVisibleClass: "swiper-slide-visible",
  slideFullyVisibleClass: "swiper-slide-fully-visible",
  slideNextClass: "swiper-slide-next",
  slidePrevClass: "swiper-slide-prev",
  wrapperClass: "swiper-wrapper",
  lazyPreloaderClass: "swiper-lazy-preloader",
  lazyPreloadPrevNext: 0,
  // Callbacks
  runCallbacksOnInit: true,
  // Internals
  _emitClasses: false
};
function moduleExtendParams(params, allModulesParams) {
  return function extendParams(obj = {}) {
    const moduleParamName = Object.keys(obj)[0];
    const moduleParams = obj[moduleParamName];
    if (typeof moduleParams !== "object" || moduleParams === null) {
      extend(allModulesParams, obj);
      return;
    }
    if (params[moduleParamName] === true) {
      params[moduleParamName] = {
        enabled: true
      };
    }
    if (moduleParamName === "navigation" && params[moduleParamName] && params[moduleParamName].enabled && !params[moduleParamName].prevEl && !params[moduleParamName].nextEl) {
      params[moduleParamName].auto = true;
    }
    if (["pagination", "scrollbar"].indexOf(moduleParamName) >= 0 && params[moduleParamName] && params[moduleParamName].enabled && !params[moduleParamName].el) {
      params[moduleParamName].auto = true;
    }
    if (!(moduleParamName in params && "enabled" in moduleParams)) {
      extend(allModulesParams, obj);
      return;
    }
    if (typeof params[moduleParamName] === "object" && !("enabled" in params[moduleParamName])) {
      params[moduleParamName].enabled = true;
    }
    if (!params[moduleParamName]) params[moduleParamName] = {
      enabled: false
    };
    extend(allModulesParams, obj);
  };
}
const prototypes = {
  eventsEmitter,
  update,
  translate,
  transition,
  slide,
  loop,
  grabCursor,
  events: events$1,
  breakpoints,
  checkOverflow: checkOverflow$1,
  classes
};
const extendedDefaults = {};
class Swiper {
  constructor(...args) {
    let el;
    let params;
    if (args.length === 1 && args[0].constructor && Object.prototype.toString.call(args[0]).slice(8, -1) === "Object") {
      params = args[0];
    } else {
      [el, params] = args;
    }
    if (!params) params = {};
    params = extend({}, params);
    if (el && !params.el) params.el = el;
    const document2 = getDocument();
    if (params.el && typeof params.el === "string" && document2.querySelectorAll(params.el).length > 1) {
      const swipers = [];
      document2.querySelectorAll(params.el).forEach((containerEl) => {
        const newParams = extend({}, params, {
          el: containerEl
        });
        swipers.push(new Swiper(newParams));
      });
      return swipers;
    }
    const swiper = this;
    swiper.__swiper__ = true;
    swiper.support = getSupport();
    swiper.device = getDevice({
      userAgent: params.userAgent
    });
    swiper.browser = getBrowser();
    swiper.eventsListeners = {};
    swiper.eventsAnyListeners = [];
    swiper.modules = [...swiper.__modules__];
    if (params.modules && Array.isArray(params.modules)) {
      swiper.modules.push(...params.modules);
    }
    const allModulesParams = {};
    swiper.modules.forEach((mod) => {
      mod({
        params,
        swiper,
        extendParams: moduleExtendParams(params, allModulesParams),
        on: swiper.on.bind(swiper),
        once: swiper.once.bind(swiper),
        off: swiper.off.bind(swiper),
        emit: swiper.emit.bind(swiper)
      });
    });
    const swiperParams = extend({}, defaults, allModulesParams);
    swiper.params = extend({}, swiperParams, extendedDefaults, params);
    swiper.originalParams = extend({}, swiper.params);
    swiper.passedParams = extend({}, params);
    if (swiper.params && swiper.params.on) {
      Object.keys(swiper.params.on).forEach((eventName) => {
        swiper.on(eventName, swiper.params.on[eventName]);
      });
    }
    if (swiper.params && swiper.params.onAny) {
      swiper.onAny(swiper.params.onAny);
    }
    Object.assign(swiper, {
      enabled: swiper.params.enabled,
      el,
      // Classes
      classNames: [],
      // Slides
      slides: [],
      slidesGrid: [],
      snapGrid: [],
      slidesSizesGrid: [],
      // isDirection
      isHorizontal() {
        return swiper.params.direction === "horizontal";
      },
      isVertical() {
        return swiper.params.direction === "vertical";
      },
      // Indexes
      activeIndex: 0,
      realIndex: 0,
      //
      isBeginning: true,
      isEnd: false,
      // Props
      translate: 0,
      previousTranslate: 0,
      progress: 0,
      velocity: 0,
      animating: false,
      cssOverflowAdjustment() {
        return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
      },
      // Locks
      allowSlideNext: swiper.params.allowSlideNext,
      allowSlidePrev: swiper.params.allowSlidePrev,
      // Touch Events
      touchEventsData: {
        isTouched: void 0,
        isMoved: void 0,
        allowTouchCallbacks: void 0,
        touchStartTime: void 0,
        isScrolling: void 0,
        currentTranslate: void 0,
        startTranslate: void 0,
        allowThresholdMove: void 0,
        // Form elements to match
        focusableElements: swiper.params.focusableElements,
        // Last click time
        lastClickTime: 0,
        clickTimeout: void 0,
        // Velocities
        velocities: [],
        allowMomentumBounce: void 0,
        startMoving: void 0,
        pointerId: null,
        touchId: null
      },
      // Clicks
      allowClick: true,
      // Touches
      allowTouchMove: swiper.params.allowTouchMove,
      touches: {
        startX: 0,
        startY: 0,
        currentX: 0,
        currentY: 0,
        diff: 0
      },
      // Images
      imagesToLoad: [],
      imagesLoaded: 0
    });
    swiper.emit("_swiper");
    if (swiper.params.init) {
      swiper.init();
    }
    return swiper;
  }
  getDirectionLabel(property) {
    if (this.isHorizontal()) {
      return property;
    }
    return {
      "width": "height",
      "margin-top": "margin-left",
      "margin-bottom ": "margin-right",
      "margin-left": "margin-top",
      "margin-right": "margin-bottom",
      "padding-left": "padding-top",
      "padding-right": "padding-bottom",
      "marginRight": "marginBottom"
    }[property];
  }
  getSlideIndex(slideEl) {
    const {
      slidesEl,
      params
    } = this;
    const slides = elementChildren(slidesEl, `.${params.slideClass}, swiper-slide`);
    const firstSlideIndex = elementIndex(slides[0]);
    return elementIndex(slideEl) - firstSlideIndex;
  }
  getSlideIndexByData(index2) {
    return this.getSlideIndex(this.slides.find((slideEl) => slideEl.getAttribute("data-swiper-slide-index") * 1 === index2));
  }
  getSlideIndexWhenGrid(index2) {
    if (this.grid && this.params.grid && this.params.grid.rows > 1) {
      if (this.params.grid.fill === "column") {
        index2 = Math.floor(index2 / this.params.grid.rows);
      } else if (this.params.grid.fill === "row") {
        index2 = index2 % Math.ceil(this.slides.length / this.params.grid.rows);
      }
    }
    return index2;
  }
  recalcSlides() {
    const swiper = this;
    const {
      slidesEl,
      params
    } = swiper;
    swiper.slides = elementChildren(slidesEl, `.${params.slideClass}, swiper-slide`);
  }
  enable() {
    const swiper = this;
    if (swiper.enabled) return;
    swiper.enabled = true;
    if (swiper.params.grabCursor) {
      swiper.setGrabCursor();
    }
    swiper.emit("enable");
  }
  disable() {
    const swiper = this;
    if (!swiper.enabled) return;
    swiper.enabled = false;
    if (swiper.params.grabCursor) {
      swiper.unsetGrabCursor();
    }
    swiper.emit("disable");
  }
  setProgress(progress, speed) {
    const swiper = this;
    progress = Math.min(Math.max(progress, 0), 1);
    const min = swiper.minTranslate();
    const max = swiper.maxTranslate();
    const current = (max - min) * progress + min;
    swiper.translateTo(current, typeof speed === "undefined" ? 0 : speed);
    swiper.updateActiveIndex();
    swiper.updateSlidesClasses();
  }
  emitContainerClasses() {
    const swiper = this;
    if (!swiper.params._emitClasses || !swiper.el) return;
    const cls = swiper.el.className.split(" ").filter((className) => {
      return className.indexOf("swiper") === 0 || className.indexOf(swiper.params.containerModifierClass) === 0;
    });
    swiper.emit("_containerClasses", cls.join(" "));
  }
  getSlideClasses(slideEl) {
    const swiper = this;
    if (swiper.destroyed) return "";
    return slideEl.className.split(" ").filter((className) => {
      return className.indexOf("swiper-slide") === 0 || className.indexOf(swiper.params.slideClass) === 0;
    }).join(" ");
  }
  emitSlidesClasses() {
    const swiper = this;
    if (!swiper.params._emitClasses || !swiper.el) return;
    const updates = [];
    swiper.slides.forEach((slideEl) => {
      const classNames = swiper.getSlideClasses(slideEl);
      updates.push({
        slideEl,
        classNames
      });
      swiper.emit("_slideClass", slideEl, classNames);
    });
    swiper.emit("_slideClasses", updates);
  }
  slidesPerViewDynamic(view = "current", exact = false) {
    const swiper = this;
    const {
      params,
      slides,
      slidesGrid,
      slidesSizesGrid,
      size: swiperSize,
      activeIndex
    } = swiper;
    let spv = 1;
    if (typeof params.slidesPerView === "number") return params.slidesPerView;
    if (params.centeredSlides) {
      let slideSize = slides[activeIndex] ? Math.ceil(slides[activeIndex].swiperSlideSize) : 0;
      let breakLoop;
      for (let i2 = activeIndex + 1; i2 < slides.length; i2 += 1) {
        if (slides[i2] && !breakLoop) {
          slideSize += Math.ceil(slides[i2].swiperSlideSize);
          spv += 1;
          if (slideSize > swiperSize) breakLoop = true;
        }
      }
      for (let i2 = activeIndex - 1; i2 >= 0; i2 -= 1) {
        if (slides[i2] && !breakLoop) {
          slideSize += slides[i2].swiperSlideSize;
          spv += 1;
          if (slideSize > swiperSize) breakLoop = true;
        }
      }
    } else {
      if (view === "current") {
        for (let i2 = activeIndex + 1; i2 < slides.length; i2 += 1) {
          const slideInView = exact ? slidesGrid[i2] + slidesSizesGrid[i2] - slidesGrid[activeIndex] < swiperSize : slidesGrid[i2] - slidesGrid[activeIndex] < swiperSize;
          if (slideInView) {
            spv += 1;
          }
        }
      } else {
        for (let i2 = activeIndex - 1; i2 >= 0; i2 -= 1) {
          const slideInView = slidesGrid[activeIndex] - slidesGrid[i2] < swiperSize;
          if (slideInView) {
            spv += 1;
          }
        }
      }
    }
    return spv;
  }
  update() {
    const swiper = this;
    if (!swiper || swiper.destroyed) return;
    const {
      snapGrid,
      params
    } = swiper;
    if (params.breakpoints) {
      swiper.setBreakpoint();
    }
    [...swiper.el.querySelectorAll('[loading="lazy"]')].forEach((imageEl) => {
      if (imageEl.complete) {
        processLazyPreloader(swiper, imageEl);
      }
    });
    swiper.updateSize();
    swiper.updateSlides();
    swiper.updateProgress();
    swiper.updateSlidesClasses();
    function setTranslate2() {
      const translateValue = swiper.rtlTranslate ? swiper.translate * -1 : swiper.translate;
      const newTranslate = Math.min(Math.max(translateValue, swiper.maxTranslate()), swiper.minTranslate());
      swiper.setTranslate(newTranslate);
      swiper.updateActiveIndex();
      swiper.updateSlidesClasses();
    }
    let translated;
    if (params.freeMode && params.freeMode.enabled && !params.cssMode) {
      setTranslate2();
      if (params.autoHeight) {
        swiper.updateAutoHeight();
      }
    } else {
      if ((params.slidesPerView === "auto" || params.slidesPerView > 1) && swiper.isEnd && !params.centeredSlides) {
        const slides = swiper.virtual && params.virtual.enabled ? swiper.virtual.slides : swiper.slides;
        translated = swiper.slideTo(slides.length - 1, 0, false, true);
      } else {
        translated = swiper.slideTo(swiper.activeIndex, 0, false, true);
      }
      if (!translated) {
        setTranslate2();
      }
    }
    if (params.watchOverflow && snapGrid !== swiper.snapGrid) {
      swiper.checkOverflow();
    }
    swiper.emit("update");
  }
  changeDirection(newDirection, needUpdate = true) {
    const swiper = this;
    const currentDirection = swiper.params.direction;
    if (!newDirection) {
      newDirection = currentDirection === "horizontal" ? "vertical" : "horizontal";
    }
    if (newDirection === currentDirection || newDirection !== "horizontal" && newDirection !== "vertical") {
      return swiper;
    }
    swiper.el.classList.remove(`${swiper.params.containerModifierClass}${currentDirection}`);
    swiper.el.classList.add(`${swiper.params.containerModifierClass}${newDirection}`);
    swiper.emitContainerClasses();
    swiper.params.direction = newDirection;
    swiper.slides.forEach((slideEl) => {
      if (newDirection === "vertical") {
        slideEl.style.width = "";
      } else {
        slideEl.style.height = "";
      }
    });
    swiper.emit("changeDirection");
    if (needUpdate) swiper.update();
    return swiper;
  }
  changeLanguageDirection(direction) {
    const swiper = this;
    if (swiper.rtl && direction === "rtl" || !swiper.rtl && direction === "ltr") return;
    swiper.rtl = direction === "rtl";
    swiper.rtlTranslate = swiper.params.direction === "horizontal" && swiper.rtl;
    if (swiper.rtl) {
      swiper.el.classList.add(`${swiper.params.containerModifierClass}rtl`);
      swiper.el.dir = "rtl";
    } else {
      swiper.el.classList.remove(`${swiper.params.containerModifierClass}rtl`);
      swiper.el.dir = "ltr";
    }
    swiper.update();
  }
  mount(element) {
    const swiper = this;
    if (swiper.mounted) return true;
    let el = element || swiper.params.el;
    if (typeof el === "string") {
      el = document.querySelector(el);
    }
    if (!el) {
      return false;
    }
    el.swiper = swiper;
    if (el.parentNode && el.parentNode.host && el.parentNode.host.nodeName === swiper.params.swiperElementNodeName.toUpperCase()) {
      swiper.isElement = true;
    }
    const getWrapperSelector = () => {
      return `.${(swiper.params.wrapperClass || "").trim().split(" ").join(".")}`;
    };
    const getWrapper = () => {
      if (el && el.shadowRoot && el.shadowRoot.querySelector) {
        const res = el.shadowRoot.querySelector(getWrapperSelector());
        return res;
      }
      return elementChildren(el, getWrapperSelector())[0];
    };
    let wrapperEl = getWrapper();
    if (!wrapperEl && swiper.params.createElements) {
      wrapperEl = createElement("div", swiper.params.wrapperClass);
      el.append(wrapperEl);
      elementChildren(el, `.${swiper.params.slideClass}`).forEach((slideEl) => {
        wrapperEl.append(slideEl);
      });
    }
    Object.assign(swiper, {
      el,
      wrapperEl,
      slidesEl: swiper.isElement && !el.parentNode.host.slideSlots ? el.parentNode.host : wrapperEl,
      hostEl: swiper.isElement ? el.parentNode.host : el,
      mounted: true,
      // RTL
      rtl: el.dir.toLowerCase() === "rtl" || elementStyle(el, "direction") === "rtl",
      rtlTranslate: swiper.params.direction === "horizontal" && (el.dir.toLowerCase() === "rtl" || elementStyle(el, "direction") === "rtl"),
      wrongRTL: elementStyle(wrapperEl, "display") === "-webkit-box"
    });
    return true;
  }
  init(el) {
    const swiper = this;
    if (swiper.initialized) return swiper;
    const mounted = swiper.mount(el);
    if (mounted === false) return swiper;
    swiper.emit("beforeInit");
    if (swiper.params.breakpoints) {
      swiper.setBreakpoint();
    }
    swiper.addClasses();
    swiper.updateSize();
    swiper.updateSlides();
    if (swiper.params.watchOverflow) {
      swiper.checkOverflow();
    }
    if (swiper.params.grabCursor && swiper.enabled) {
      swiper.setGrabCursor();
    }
    if (swiper.params.loop && swiper.virtual && swiper.params.virtual.enabled) {
      swiper.slideTo(swiper.params.initialSlide + swiper.virtual.slidesBefore, 0, swiper.params.runCallbacksOnInit, false, true);
    } else {
      swiper.slideTo(swiper.params.initialSlide, 0, swiper.params.runCallbacksOnInit, false, true);
    }
    if (swiper.params.loop) {
      swiper.loopCreate(void 0, true);
    }
    swiper.attachEvents();
    const lazyElements = [...swiper.el.querySelectorAll('[loading="lazy"]')];
    if (swiper.isElement) {
      lazyElements.push(...swiper.hostEl.querySelectorAll('[loading="lazy"]'));
    }
    lazyElements.forEach((imageEl) => {
      if (imageEl.complete) {
        processLazyPreloader(swiper, imageEl);
      } else {
        imageEl.addEventListener("load", (e2) => {
          processLazyPreloader(swiper, e2.target);
        });
      }
    });
    preload(swiper);
    swiper.initialized = true;
    preload(swiper);
    swiper.emit("init");
    swiper.emit("afterInit");
    return swiper;
  }
  destroy(deleteInstance = true, cleanStyles = true) {
    const swiper = this;
    const {
      params,
      el,
      wrapperEl,
      slides
    } = swiper;
    if (typeof swiper.params === "undefined" || swiper.destroyed) {
      return null;
    }
    swiper.emit("beforeDestroy");
    swiper.initialized = false;
    swiper.detachEvents();
    if (params.loop) {
      swiper.loopDestroy();
    }
    if (cleanStyles) {
      swiper.removeClasses();
      if (el && typeof el !== "string") {
        el.removeAttribute("style");
      }
      if (wrapperEl) {
        wrapperEl.removeAttribute("style");
      }
      if (slides && slides.length) {
        slides.forEach((slideEl) => {
          slideEl.classList.remove(params.slideVisibleClass, params.slideFullyVisibleClass, params.slideActiveClass, params.slideNextClass, params.slidePrevClass);
          slideEl.removeAttribute("style");
          slideEl.removeAttribute("data-swiper-slide-index");
        });
      }
    }
    swiper.emit("destroy");
    Object.keys(swiper.eventsListeners).forEach((eventName) => {
      swiper.off(eventName);
    });
    if (deleteInstance !== false) {
      if (swiper.el && typeof swiper.el !== "string") {
        swiper.el.swiper = null;
      }
      deleteProps(swiper);
    }
    swiper.destroyed = true;
    return null;
  }
  static extendDefaults(newDefaults) {
    extend(extendedDefaults, newDefaults);
  }
  static get extendedDefaults() {
    return extendedDefaults;
  }
  static get defaults() {
    return defaults;
  }
  static installModule(mod) {
    if (!Swiper.prototype.__modules__) Swiper.prototype.__modules__ = [];
    const modules = Swiper.prototype.__modules__;
    if (typeof mod === "function" && modules.indexOf(mod) < 0) {
      modules.push(mod);
    }
  }
  static use(module) {
    if (Array.isArray(module)) {
      module.forEach((m2) => Swiper.installModule(m2));
      return Swiper;
    }
    Swiper.installModule(module);
    return Swiper;
  }
}
Object.keys(prototypes).forEach((prototypeGroup) => {
  Object.keys(prototypes[prototypeGroup]).forEach((protoMethod) => {
    Swiper.prototype[protoMethod] = prototypes[prototypeGroup][protoMethod];
  });
});
Swiper.use([Resize, Observer]);
function createElementIfNotDefined(swiper, originalParams, params, checkProps) {
  if (swiper.params.createElements) {
    Object.keys(checkProps).forEach((key) => {
      if (!params[key] && params.auto === true) {
        let element = elementChildren(swiper.el, `.${checkProps[key]}`)[0];
        if (!element) {
          element = createElement("div", checkProps[key]);
          element.className = checkProps[key];
          swiper.el.append(element);
        }
        params[key] = element;
        originalParams[key] = element;
      }
    });
  }
  return params;
}
const arrowSvg = `<svg class="swiper-navigation-icon" width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z" fill="currentColor"/></svg>`;
function Navigation({
  swiper,
  extendParams,
  on,
  emit
}) {
  extendParams({
    navigation: {
      nextEl: null,
      prevEl: null,
      addIcons: true,
      hideOnClick: false,
      disabledClass: "swiper-button-disabled",
      hiddenClass: "swiper-button-hidden",
      lockClass: "swiper-button-lock",
      navigationDisabledClass: "swiper-navigation-disabled"
    }
  });
  swiper.navigation = {
    nextEl: null,
    prevEl: null,
    arrowSvg
  };
  function getEl(el) {
    let res;
    if (el && typeof el === "string" && swiper.isElement) {
      res = swiper.el.querySelector(el) || swiper.hostEl.querySelector(el);
      if (res) return res;
    }
    if (el) {
      if (typeof el === "string") res = [...document.querySelectorAll(el)];
      if (swiper.params.uniqueNavElements && typeof el === "string" && res && res.length > 1 && swiper.el.querySelectorAll(el).length === 1) {
        res = swiper.el.querySelector(el);
      } else if (res && res.length === 1) {
        res = res[0];
      }
    }
    if (el && !res) return el;
    return res;
  }
  function toggleEl(el, disabled) {
    const params = swiper.params.navigation;
    el = makeElementsArray(el);
    el.forEach((subEl) => {
      if (subEl) {
        subEl.classList[disabled ? "add" : "remove"](...params.disabledClass.split(" "));
        if (subEl.tagName === "BUTTON") subEl.disabled = disabled;
        if (swiper.params.watchOverflow && swiper.enabled) {
          subEl.classList[swiper.isLocked ? "add" : "remove"](params.lockClass);
        }
      }
    });
  }
  function update2() {
    const {
      nextEl,
      prevEl
    } = swiper.navigation;
    if (swiper.params.loop) {
      toggleEl(prevEl, false);
      toggleEl(nextEl, false);
      return;
    }
    toggleEl(prevEl, swiper.isBeginning && !swiper.params.rewind);
    toggleEl(nextEl, swiper.isEnd && !swiper.params.rewind);
  }
  function onPrevClick(e2) {
    e2.preventDefault();
    if (swiper.isBeginning && !swiper.params.loop && !swiper.params.rewind) return;
    swiper.slidePrev();
    emit("navigationPrev");
  }
  function onNextClick(e2) {
    e2.preventDefault();
    if (swiper.isEnd && !swiper.params.loop && !swiper.params.rewind) return;
    swiper.slideNext();
    emit("navigationNext");
  }
  function init() {
    const params = swiper.params.navigation;
    swiper.params.navigation = createElementIfNotDefined(swiper, swiper.originalParams.navigation, swiper.params.navigation, {
      nextEl: "swiper-button-next",
      prevEl: "swiper-button-prev"
    });
    if (!(params.nextEl || params.prevEl)) return;
    let nextEl = getEl(params.nextEl);
    let prevEl = getEl(params.prevEl);
    Object.assign(swiper.navigation, {
      nextEl,
      prevEl
    });
    nextEl = makeElementsArray(nextEl);
    prevEl = makeElementsArray(prevEl);
    const initButton = (el, dir) => {
      if (el) {
        if (params.addIcons && el.matches(".swiper-button-next,.swiper-button-prev") && !el.querySelector("svg")) {
          const tempEl = document.createElement("div");
          setInnerHTML(tempEl, arrowSvg);
          el.appendChild(tempEl.querySelector("svg"));
          tempEl.remove();
        }
        el.addEventListener("click", dir === "next" ? onNextClick : onPrevClick);
      }
      if (!swiper.enabled && el) {
        el.classList.add(...params.lockClass.split(" "));
      }
    };
    nextEl.forEach((el) => initButton(el, "next"));
    prevEl.forEach((el) => initButton(el, "prev"));
  }
  function destroy() {
    let {
      nextEl,
      prevEl
    } = swiper.navigation;
    nextEl = makeElementsArray(nextEl);
    prevEl = makeElementsArray(prevEl);
    const destroyButton = (el, dir) => {
      el.removeEventListener("click", dir === "next" ? onNextClick : onPrevClick);
      el.classList.remove(...swiper.params.navigation.disabledClass.split(" "));
    };
    nextEl.forEach((el) => destroyButton(el, "next"));
    prevEl.forEach((el) => destroyButton(el, "prev"));
  }
  on("init", () => {
    if (swiper.params.navigation.enabled === false) {
      disable();
    } else {
      init();
      update2();
    }
  });
  on("toEdge fromEdge lock unlock", () => {
    update2();
  });
  on("destroy", () => {
    destroy();
  });
  on("enable disable", () => {
    let {
      nextEl,
      prevEl
    } = swiper.navigation;
    nextEl = makeElementsArray(nextEl);
    prevEl = makeElementsArray(prevEl);
    if (swiper.enabled) {
      update2();
      return;
    }
    [...nextEl, ...prevEl].filter((el) => !!el).forEach((el) => el.classList.add(swiper.params.navigation.lockClass));
  });
  on("click", (_s, e2) => {
    let {
      nextEl,
      prevEl
    } = swiper.navigation;
    nextEl = makeElementsArray(nextEl);
    prevEl = makeElementsArray(prevEl);
    const targetEl = e2.target;
    let targetIsButton = prevEl.includes(targetEl) || nextEl.includes(targetEl);
    if (swiper.isElement && !targetIsButton) {
      const path = e2.path || e2.composedPath && e2.composedPath();
      if (path) {
        targetIsButton = path.find((pathEl) => nextEl.includes(pathEl) || prevEl.includes(pathEl));
      }
    }
    if (swiper.params.navigation.hideOnClick && !targetIsButton) {
      if (swiper.pagination && swiper.params.pagination && swiper.params.pagination.clickable && (swiper.pagination.el === targetEl || swiper.pagination.el.contains(targetEl))) return;
      let isHidden;
      if (nextEl.length) {
        isHidden = nextEl[0].classList.contains(swiper.params.navigation.hiddenClass);
      } else if (prevEl.length) {
        isHidden = prevEl[0].classList.contains(swiper.params.navigation.hiddenClass);
      }
      if (isHidden === true) {
        emit("navigationShow");
      } else {
        emit("navigationHide");
      }
      [...nextEl, ...prevEl].filter((el) => !!el).forEach((el) => el.classList.toggle(swiper.params.navigation.hiddenClass));
    }
  });
  const enable = () => {
    swiper.el.classList.remove(...swiper.params.navigation.navigationDisabledClass.split(" "));
    init();
    update2();
  };
  const disable = () => {
    swiper.el.classList.add(...swiper.params.navigation.navigationDisabledClass.split(" "));
    destroy();
  };
  Object.assign(swiper.navigation, {
    enable,
    disable,
    update: update2,
    init,
    destroy
  });
}
function classesToSelector(classes2 = "") {
  return `.${classes2.trim().replace(/([\.:!+\/()[\]#>~*^$|=,'"@{}\\])/g, "\\$1").replace(/ /g, ".")}`;
}
function Pagination({
  swiper,
  extendParams,
  on,
  emit
}) {
  const pfx = "swiper-pagination";
  extendParams({
    pagination: {
      el: null,
      bulletElement: "span",
      clickable: false,
      hideOnClick: false,
      renderBullet: null,
      renderProgressbar: null,
      renderFraction: null,
      renderCustom: null,
      progressbarOpposite: false,
      type: "bullets",
      // 'bullets' or 'progressbar' or 'fraction' or 'custom'
      dynamicBullets: false,
      dynamicMainBullets: 1,
      formatFractionCurrent: (number) => number,
      formatFractionTotal: (number) => number,
      bulletClass: `${pfx}-bullet`,
      bulletActiveClass: `${pfx}-bullet-active`,
      modifierClass: `${pfx}-`,
      currentClass: `${pfx}-current`,
      totalClass: `${pfx}-total`,
      hiddenClass: `${pfx}-hidden`,
      progressbarFillClass: `${pfx}-progressbar-fill`,
      progressbarOppositeClass: `${pfx}-progressbar-opposite`,
      clickableClass: `${pfx}-clickable`,
      lockClass: `${pfx}-lock`,
      horizontalClass: `${pfx}-horizontal`,
      verticalClass: `${pfx}-vertical`,
      paginationDisabledClass: `${pfx}-disabled`
    }
  });
  swiper.pagination = {
    el: null,
    bullets: []
  };
  let bulletSize;
  let dynamicBulletIndex = 0;
  function isPaginationDisabled() {
    return !swiper.params.pagination.el || !swiper.pagination.el || Array.isArray(swiper.pagination.el) && swiper.pagination.el.length === 0;
  }
  function setSideBullets(bulletEl, position) {
    const {
      bulletActiveClass
    } = swiper.params.pagination;
    if (!bulletEl) return;
    bulletEl = bulletEl[`${position === "prev" ? "previous" : "next"}ElementSibling`];
    if (bulletEl) {
      bulletEl.classList.add(`${bulletActiveClass}-${position}`);
      bulletEl = bulletEl[`${position === "prev" ? "previous" : "next"}ElementSibling`];
      if (bulletEl) {
        bulletEl.classList.add(`${bulletActiveClass}-${position}-${position}`);
      }
    }
  }
  function getMoveDirection(prevIndex, nextIndex, length) {
    prevIndex = prevIndex % length;
    nextIndex = nextIndex % length;
    if (nextIndex === prevIndex + 1) {
      return "next";
    } else if (nextIndex === prevIndex - 1) {
      return "previous";
    }
    return;
  }
  function onBulletClick(e2) {
    const bulletEl = e2.target.closest(classesToSelector(swiper.params.pagination.bulletClass));
    if (!bulletEl) {
      return;
    }
    e2.preventDefault();
    const index2 = elementIndex(bulletEl) * swiper.params.slidesPerGroup;
    if (swiper.params.loop) {
      if (swiper.realIndex === index2) return;
      const moveDirection = getMoveDirection(swiper.realIndex, index2, swiper.slides.length);
      if (moveDirection === "next") {
        swiper.slideNext();
      } else if (moveDirection === "previous") {
        swiper.slidePrev();
      } else {
        swiper.slideToLoop(index2);
      }
    } else {
      swiper.slideTo(index2);
    }
  }
  function update2() {
    const rtl = swiper.rtl;
    const params = swiper.params.pagination;
    if (isPaginationDisabled()) return;
    let el = swiper.pagination.el;
    el = makeElementsArray(el);
    let current;
    let previousIndex;
    const slidesLength = swiper.virtual && swiper.params.virtual.enabled ? swiper.virtual.slides.length : swiper.slides.length;
    const total = swiper.params.loop ? Math.ceil(slidesLength / swiper.params.slidesPerGroup) : swiper.snapGrid.length;
    if (swiper.params.loop) {
      previousIndex = swiper.previousRealIndex || 0;
      current = swiper.params.slidesPerGroup > 1 ? Math.floor(swiper.realIndex / swiper.params.slidesPerGroup) : swiper.realIndex;
    } else if (typeof swiper.snapIndex !== "undefined") {
      current = swiper.snapIndex;
      previousIndex = swiper.previousSnapIndex;
    } else {
      previousIndex = swiper.previousIndex || 0;
      current = swiper.activeIndex || 0;
    }
    if (params.type === "bullets" && swiper.pagination.bullets && swiper.pagination.bullets.length > 0) {
      const bullets = swiper.pagination.bullets;
      let firstIndex;
      let lastIndex;
      let midIndex;
      if (params.dynamicBullets) {
        bulletSize = elementOuterSize(bullets[0], swiper.isHorizontal() ? "width" : "height");
        el.forEach((subEl) => {
          subEl.style[swiper.isHorizontal() ? "width" : "height"] = `${bulletSize * (params.dynamicMainBullets + 4)}px`;
        });
        if (params.dynamicMainBullets > 1 && previousIndex !== void 0) {
          dynamicBulletIndex += current - (previousIndex || 0);
          if (dynamicBulletIndex > params.dynamicMainBullets - 1) {
            dynamicBulletIndex = params.dynamicMainBullets - 1;
          } else if (dynamicBulletIndex < 0) {
            dynamicBulletIndex = 0;
          }
        }
        firstIndex = Math.max(current - dynamicBulletIndex, 0);
        lastIndex = firstIndex + (Math.min(bullets.length, params.dynamicMainBullets) - 1);
        midIndex = (lastIndex + firstIndex) / 2;
      }
      bullets.forEach((bulletEl) => {
        const classesToRemove = [...["", "-next", "-next-next", "-prev", "-prev-prev", "-main"].map((suffix) => `${params.bulletActiveClass}${suffix}`)].map((s2) => typeof s2 === "string" && s2.includes(" ") ? s2.split(" ") : s2).flat();
        bulletEl.classList.remove(...classesToRemove);
      });
      if (el.length > 1) {
        bullets.forEach((bullet) => {
          const bulletIndex = elementIndex(bullet);
          if (bulletIndex === current) {
            bullet.classList.add(...params.bulletActiveClass.split(" "));
          } else if (swiper.isElement) {
            bullet.setAttribute("part", "bullet");
          }
          if (params.dynamicBullets) {
            if (bulletIndex >= firstIndex && bulletIndex <= lastIndex) {
              bullet.classList.add(...`${params.bulletActiveClass}-main`.split(" "));
            }
            if (bulletIndex === firstIndex) {
              setSideBullets(bullet, "prev");
            }
            if (bulletIndex === lastIndex) {
              setSideBullets(bullet, "next");
            }
          }
        });
      } else {
        const bullet = bullets[current];
        if (bullet) {
          bullet.classList.add(...params.bulletActiveClass.split(" "));
        }
        if (swiper.isElement) {
          bullets.forEach((bulletEl, bulletIndex) => {
            bulletEl.setAttribute("part", bulletIndex === current ? "bullet-active" : "bullet");
          });
        }
        if (params.dynamicBullets) {
          const firstDisplayedBullet = bullets[firstIndex];
          const lastDisplayedBullet = bullets[lastIndex];
          for (let i2 = firstIndex; i2 <= lastIndex; i2 += 1) {
            if (bullets[i2]) {
              bullets[i2].classList.add(...`${params.bulletActiveClass}-main`.split(" "));
            }
          }
          setSideBullets(firstDisplayedBullet, "prev");
          setSideBullets(lastDisplayedBullet, "next");
        }
      }
      if (params.dynamicBullets) {
        const dynamicBulletsLength = Math.min(bullets.length, params.dynamicMainBullets + 4);
        const bulletsOffset = (bulletSize * dynamicBulletsLength - bulletSize) / 2 - midIndex * bulletSize;
        const offsetProp = rtl ? "right" : "left";
        bullets.forEach((bullet) => {
          bullet.style[swiper.isHorizontal() ? offsetProp : "top"] = `${bulletsOffset}px`;
        });
      }
    }
    el.forEach((subEl, subElIndex) => {
      if (params.type === "fraction") {
        subEl.querySelectorAll(classesToSelector(params.currentClass)).forEach((fractionEl) => {
          fractionEl.textContent = params.formatFractionCurrent(current + 1);
        });
        subEl.querySelectorAll(classesToSelector(params.totalClass)).forEach((totalEl) => {
          totalEl.textContent = params.formatFractionTotal(total);
        });
      }
      if (params.type === "progressbar") {
        let progressbarDirection;
        if (params.progressbarOpposite) {
          progressbarDirection = swiper.isHorizontal() ? "vertical" : "horizontal";
        } else {
          progressbarDirection = swiper.isHorizontal() ? "horizontal" : "vertical";
        }
        const scale = (current + 1) / total;
        let scaleX = 1;
        let scaleY = 1;
        if (progressbarDirection === "horizontal") {
          scaleX = scale;
        } else {
          scaleY = scale;
        }
        subEl.querySelectorAll(classesToSelector(params.progressbarFillClass)).forEach((progressEl) => {
          progressEl.style.transform = `translate3d(0,0,0) scaleX(${scaleX}) scaleY(${scaleY})`;
          progressEl.style.transitionDuration = `${swiper.params.speed}ms`;
        });
      }
      if (params.type === "custom" && params.renderCustom) {
        setInnerHTML(subEl, params.renderCustom(swiper, current + 1, total));
        if (subElIndex === 0) emit("paginationRender", subEl);
      } else {
        if (subElIndex === 0) emit("paginationRender", subEl);
        emit("paginationUpdate", subEl);
      }
      if (swiper.params.watchOverflow && swiper.enabled) {
        subEl.classList[swiper.isLocked ? "add" : "remove"](params.lockClass);
      }
    });
  }
  function render() {
    const params = swiper.params.pagination;
    if (isPaginationDisabled()) return;
    const slidesLength = swiper.virtual && swiper.params.virtual.enabled ? swiper.virtual.slides.length : swiper.grid && swiper.params.grid.rows > 1 ? swiper.slides.length / Math.ceil(swiper.params.grid.rows) : swiper.slides.length;
    let el = swiper.pagination.el;
    el = makeElementsArray(el);
    let paginationHTML = "";
    if (params.type === "bullets") {
      let numberOfBullets = swiper.params.loop ? Math.ceil(slidesLength / swiper.params.slidesPerGroup) : swiper.snapGrid.length;
      if (swiper.params.freeMode && swiper.params.freeMode.enabled && numberOfBullets > slidesLength) {
        numberOfBullets = slidesLength;
      }
      for (let i2 = 0; i2 < numberOfBullets; i2 += 1) {
        if (params.renderBullet) {
          paginationHTML += params.renderBullet.call(swiper, i2, params.bulletClass);
        } else {
          paginationHTML += `<${params.bulletElement} ${swiper.isElement ? 'part="bullet"' : ""} class="${params.bulletClass}"></${params.bulletElement}>`;
        }
      }
    }
    if (params.type === "fraction") {
      if (params.renderFraction) {
        paginationHTML = params.renderFraction.call(swiper, params.currentClass, params.totalClass);
      } else {
        paginationHTML = `<span class="${params.currentClass}"></span> / <span class="${params.totalClass}"></span>`;
      }
    }
    if (params.type === "progressbar") {
      if (params.renderProgressbar) {
        paginationHTML = params.renderProgressbar.call(swiper, params.progressbarFillClass);
      } else {
        paginationHTML = `<span class="${params.progressbarFillClass}"></span>`;
      }
    }
    swiper.pagination.bullets = [];
    el.forEach((subEl) => {
      if (params.type !== "custom") {
        setInnerHTML(subEl, paginationHTML || "");
      }
      if (params.type === "bullets") {
        swiper.pagination.bullets.push(...subEl.querySelectorAll(classesToSelector(params.bulletClass)));
      }
    });
    if (params.type !== "custom") {
      emit("paginationRender", el[0]);
    }
  }
  function init() {
    swiper.params.pagination = createElementIfNotDefined(swiper, swiper.originalParams.pagination, swiper.params.pagination, {
      el: "swiper-pagination"
    });
    const params = swiper.params.pagination;
    if (!params.el) return;
    let el;
    if (typeof params.el === "string" && swiper.isElement) {
      el = swiper.el.querySelector(params.el);
    }
    if (!el && typeof params.el === "string") {
      el = [...document.querySelectorAll(params.el)];
    }
    if (!el) {
      el = params.el;
    }
    if (!el || el.length === 0) return;
    if (swiper.params.uniqueNavElements && typeof params.el === "string" && Array.isArray(el) && el.length > 1) {
      el = [...swiper.el.querySelectorAll(params.el)];
      if (el.length > 1) {
        el = el.find((subEl) => {
          if (elementParents(subEl, ".swiper")[0] !== swiper.el) return false;
          return true;
        });
      }
    }
    if (Array.isArray(el) && el.length === 1) el = el[0];
    Object.assign(swiper.pagination, {
      el
    });
    el = makeElementsArray(el);
    el.forEach((subEl) => {
      if (params.type === "bullets" && params.clickable) {
        subEl.classList.add(...(params.clickableClass || "").split(" "));
      }
      subEl.classList.add(params.modifierClass + params.type);
      subEl.classList.add(swiper.isHorizontal() ? params.horizontalClass : params.verticalClass);
      if (params.type === "bullets" && params.dynamicBullets) {
        subEl.classList.add(`${params.modifierClass}${params.type}-dynamic`);
        dynamicBulletIndex = 0;
        if (params.dynamicMainBullets < 1) {
          params.dynamicMainBullets = 1;
        }
      }
      if (params.type === "progressbar" && params.progressbarOpposite) {
        subEl.classList.add(params.progressbarOppositeClass);
      }
      if (params.clickable) {
        subEl.addEventListener("click", onBulletClick);
      }
      if (!swiper.enabled) {
        subEl.classList.add(params.lockClass);
      }
    });
  }
  function destroy() {
    const params = swiper.params.pagination;
    if (isPaginationDisabled()) return;
    let el = swiper.pagination.el;
    if (el) {
      el = makeElementsArray(el);
      el.forEach((subEl) => {
        subEl.classList.remove(params.hiddenClass);
        subEl.classList.remove(params.modifierClass + params.type);
        subEl.classList.remove(swiper.isHorizontal() ? params.horizontalClass : params.verticalClass);
        if (params.clickable) {
          subEl.classList.remove(...(params.clickableClass || "").split(" "));
          subEl.removeEventListener("click", onBulletClick);
        }
      });
    }
    if (swiper.pagination.bullets) swiper.pagination.bullets.forEach((subEl) => subEl.classList.remove(...params.bulletActiveClass.split(" ")));
  }
  on("changeDirection", () => {
    if (!swiper.pagination || !swiper.pagination.el) return;
    const params = swiper.params.pagination;
    let {
      el
    } = swiper.pagination;
    el = makeElementsArray(el);
    el.forEach((subEl) => {
      subEl.classList.remove(params.horizontalClass, params.verticalClass);
      subEl.classList.add(swiper.isHorizontal() ? params.horizontalClass : params.verticalClass);
    });
  });
  on("init", () => {
    if (swiper.params.pagination.enabled === false) {
      disable();
    } else {
      init();
      render();
      update2();
    }
  });
  on("activeIndexChange", () => {
    if (typeof swiper.snapIndex === "undefined") {
      update2();
    }
  });
  on("snapIndexChange", () => {
    update2();
  });
  on("snapGridLengthChange", () => {
    render();
    update2();
  });
  on("destroy", () => {
    destroy();
  });
  on("enable disable", () => {
    let {
      el
    } = swiper.pagination;
    if (el) {
      el = makeElementsArray(el);
      el.forEach((subEl) => subEl.classList[swiper.enabled ? "remove" : "add"](swiper.params.pagination.lockClass));
    }
  });
  on("lock unlock", () => {
    update2();
  });
  on("click", (_s, e2) => {
    const targetEl = e2.target;
    const el = makeElementsArray(swiper.pagination.el);
    if (swiper.params.pagination.el && swiper.params.pagination.hideOnClick && el && el.length > 0 && !targetEl.classList.contains(swiper.params.pagination.bulletClass)) {
      if (swiper.navigation && (swiper.navigation.nextEl && targetEl === swiper.navigation.nextEl || swiper.navigation.prevEl && targetEl === swiper.navigation.prevEl)) return;
      const isHidden = el[0].classList.contains(swiper.params.pagination.hiddenClass);
      if (isHidden === true) {
        emit("paginationShow");
      } else {
        emit("paginationHide");
      }
      el.forEach((subEl) => subEl.classList.toggle(swiper.params.pagination.hiddenClass));
    }
  });
  const enable = () => {
    swiper.el.classList.remove(swiper.params.pagination.paginationDisabledClass);
    let {
      el
    } = swiper.pagination;
    if (el) {
      el = makeElementsArray(el);
      el.forEach((subEl) => subEl.classList.remove(swiper.params.pagination.paginationDisabledClass));
    }
    init();
    render();
    update2();
  };
  const disable = () => {
    swiper.el.classList.add(swiper.params.pagination.paginationDisabledClass);
    let {
      el
    } = swiper.pagination;
    if (el) {
      el = makeElementsArray(el);
      el.forEach((subEl) => subEl.classList.add(swiper.params.pagination.paginationDisabledClass));
    }
    destroy();
  };
  Object.assign(swiper.pagination, {
    enable,
    disable,
    render,
    update: update2,
    init,
    destroy
  });
}
function Autoplay({
  swiper,
  extendParams,
  on,
  emit,
  params
}) {
  swiper.autoplay = {
    running: false,
    paused: false,
    timeLeft: 0
  };
  extendParams({
    autoplay: {
      enabled: false,
      delay: 3e3,
      waitForTransition: true,
      disableOnInteraction: false,
      stopOnLastSlide: false,
      reverseDirection: false,
      pauseOnMouseEnter: false
    }
  });
  let timeout;
  let raf;
  let autoplayDelayTotal = params && params.autoplay ? params.autoplay.delay : 3e3;
  let autoplayDelayCurrent = params && params.autoplay ? params.autoplay.delay : 3e3;
  let autoplayTimeLeft;
  let autoplayStartTime = (/* @__PURE__ */ new Date()).getTime();
  let wasPaused;
  let isTouched;
  let pausedByTouch;
  let touchStartTimeout;
  let pausedByInteraction;
  let pausedByPointerEnter;
  function onTransitionEnd(e2) {
    if (!swiper || swiper.destroyed || !swiper.wrapperEl) return;
    if (e2.target !== swiper.wrapperEl) return;
    swiper.wrapperEl.removeEventListener("transitionend", onTransitionEnd);
    if (pausedByPointerEnter || e2.detail && e2.detail.bySwiperTouchMove) {
      return;
    }
    resume();
  }
  const calcTimeLeft = () => {
    if (swiper.destroyed || !swiper.autoplay.running) return;
    if (swiper.autoplay.paused) {
      wasPaused = true;
    } else if (wasPaused) {
      autoplayDelayCurrent = autoplayTimeLeft;
      wasPaused = false;
    }
    const timeLeft = swiper.autoplay.paused ? autoplayTimeLeft : autoplayStartTime + autoplayDelayCurrent - (/* @__PURE__ */ new Date()).getTime();
    swiper.autoplay.timeLeft = timeLeft;
    emit("autoplayTimeLeft", timeLeft, timeLeft / autoplayDelayTotal);
    raf = requestAnimationFrame(() => {
      calcTimeLeft();
    });
  };
  const getSlideDelay = () => {
    let activeSlideEl;
    if (swiper.virtual && swiper.params.virtual.enabled) {
      activeSlideEl = swiper.slides.find((slideEl) => slideEl.classList.contains("swiper-slide-active"));
    } else {
      activeSlideEl = swiper.slides[swiper.activeIndex];
    }
    if (!activeSlideEl) return void 0;
    const currentSlideDelay = parseInt(activeSlideEl.getAttribute("data-swiper-autoplay"), 10);
    return currentSlideDelay;
  };
  const getTotalDelay = () => {
    let totalDelay = swiper.params.autoplay.delay;
    const currentSlideDelay = getSlideDelay();
    if (!Number.isNaN(currentSlideDelay) && currentSlideDelay > 0) {
      totalDelay = currentSlideDelay;
    }
    return totalDelay;
  };
  const run = (delayForce) => {
    if (swiper.destroyed || !swiper.autoplay.running) return;
    cancelAnimationFrame(raf);
    calcTimeLeft();
    let delay = delayForce;
    if (typeof delay === "undefined") {
      delay = getTotalDelay();
      autoplayDelayTotal = delay;
      autoplayDelayCurrent = delay;
    }
    autoplayTimeLeft = delay;
    const speed = swiper.params.speed;
    const proceed = () => {
      if (!swiper || swiper.destroyed) return;
      if (swiper.params.autoplay.reverseDirection) {
        if (!swiper.isBeginning || swiper.params.loop || swiper.params.rewind) {
          swiper.slidePrev(speed, true, true);
          emit("autoplay");
        } else if (!swiper.params.autoplay.stopOnLastSlide) {
          swiper.slideTo(swiper.slides.length - 1, speed, true, true);
          emit("autoplay");
        }
      } else {
        if (!swiper.isEnd || swiper.params.loop || swiper.params.rewind) {
          swiper.slideNext(speed, true, true);
          emit("autoplay");
        } else if (!swiper.params.autoplay.stopOnLastSlide) {
          swiper.slideTo(0, speed, true, true);
          emit("autoplay");
        }
      }
      if (swiper.params.cssMode) {
        autoplayStartTime = (/* @__PURE__ */ new Date()).getTime();
        requestAnimationFrame(() => {
          run();
        });
      }
    };
    if (delay > 0) {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        proceed();
      }, delay);
    } else {
      requestAnimationFrame(() => {
        proceed();
      });
    }
    return delay;
  };
  const start = () => {
    autoplayStartTime = (/* @__PURE__ */ new Date()).getTime();
    swiper.autoplay.running = true;
    run();
    emit("autoplayStart");
  };
  const stop = () => {
    swiper.autoplay.running = false;
    clearTimeout(timeout);
    cancelAnimationFrame(raf);
    emit("autoplayStop");
  };
  const pause = (internal, reset) => {
    if (swiper.destroyed || !swiper.autoplay.running) return;
    clearTimeout(timeout);
    if (!internal) {
      pausedByInteraction = true;
    }
    const proceed = () => {
      emit("autoplayPause");
      if (swiper.params.autoplay.waitForTransition) {
        swiper.wrapperEl.addEventListener("transitionend", onTransitionEnd);
      } else {
        resume();
      }
    };
    swiper.autoplay.paused = true;
    if (reset) {
      proceed();
      return;
    }
    const delay = autoplayTimeLeft || swiper.params.autoplay.delay;
    autoplayTimeLeft = delay - ((/* @__PURE__ */ new Date()).getTime() - autoplayStartTime);
    if (swiper.isEnd && autoplayTimeLeft < 0 && !swiper.params.loop) return;
    if (autoplayTimeLeft < 0) autoplayTimeLeft = 0;
    proceed();
  };
  const resume = () => {
    if (swiper.isEnd && autoplayTimeLeft < 0 && !swiper.params.loop || swiper.destroyed || !swiper.autoplay.running) return;
    autoplayStartTime = (/* @__PURE__ */ new Date()).getTime();
    if (pausedByInteraction) {
      pausedByInteraction = false;
      run(autoplayTimeLeft);
    } else {
      run();
    }
    swiper.autoplay.paused = false;
    emit("autoplayResume");
  };
  const onVisibilityChange = () => {
    if (swiper.destroyed || !swiper.autoplay.running) return;
    const document2 = getDocument();
    if (document2.visibilityState === "hidden") {
      pausedByInteraction = true;
      pause(true);
    }
    if (document2.visibilityState === "visible") {
      resume();
    }
  };
  const onPointerEnter = (e2) => {
    if (e2.pointerType !== "mouse") return;
    pausedByInteraction = true;
    pausedByPointerEnter = true;
    if (swiper.animating || swiper.autoplay.paused) return;
    pause(true);
  };
  const onPointerLeave = (e2) => {
    if (e2.pointerType !== "mouse") return;
    pausedByPointerEnter = false;
    if (swiper.autoplay.paused) {
      resume();
    }
  };
  const attachMouseEvents = () => {
    if (swiper.params.autoplay.pauseOnMouseEnter) {
      swiper.el.addEventListener("pointerenter", onPointerEnter);
      swiper.el.addEventListener("pointerleave", onPointerLeave);
    }
  };
  const detachMouseEvents = () => {
    if (swiper.el && typeof swiper.el !== "string") {
      swiper.el.removeEventListener("pointerenter", onPointerEnter);
      swiper.el.removeEventListener("pointerleave", onPointerLeave);
    }
  };
  const attachDocumentEvents = () => {
    const document2 = getDocument();
    document2.addEventListener("visibilitychange", onVisibilityChange);
  };
  const detachDocumentEvents = () => {
    const document2 = getDocument();
    document2.removeEventListener("visibilitychange", onVisibilityChange);
  };
  on("init", () => {
    if (swiper.params.autoplay.enabled) {
      attachMouseEvents();
      attachDocumentEvents();
      start();
    }
  });
  on("destroy", () => {
    detachMouseEvents();
    detachDocumentEvents();
    if (swiper.autoplay.running) {
      stop();
    }
  });
  on("_freeModeStaticRelease", () => {
    if (pausedByTouch || pausedByInteraction) {
      resume();
    }
  });
  on("_freeModeNoMomentumRelease", () => {
    if (!swiper.params.autoplay.disableOnInteraction) {
      pause(true, true);
    } else {
      stop();
    }
  });
  on("beforeTransitionStart", (_s, speed, internal) => {
    if (swiper.destroyed || !swiper.autoplay.running) return;
    if (internal || !swiper.params.autoplay.disableOnInteraction) {
      pause(true, true);
    } else {
      stop();
    }
  });
  on("sliderFirstMove", () => {
    if (swiper.destroyed || !swiper.autoplay.running) return;
    if (swiper.params.autoplay.disableOnInteraction) {
      stop();
      return;
    }
    isTouched = true;
    pausedByTouch = false;
    pausedByInteraction = false;
    touchStartTimeout = setTimeout(() => {
      pausedByInteraction = true;
      pausedByTouch = true;
      pause(true);
    }, 200);
  });
  on("touchEnd", () => {
    if (swiper.destroyed || !swiper.autoplay.running || !isTouched) return;
    clearTimeout(touchStartTimeout);
    clearTimeout(timeout);
    if (swiper.params.autoplay.disableOnInteraction) {
      pausedByTouch = false;
      isTouched = false;
      return;
    }
    if (pausedByTouch && swiper.params.cssMode) resume();
    pausedByTouch = false;
    isTouched = false;
  });
  on("slideChange", () => {
    if (swiper.destroyed || !swiper.autoplay.running) return;
    if (swiper.autoplay.paused) {
      autoplayTimeLeft = getTotalDelay();
      autoplayDelayTotal = getTotalDelay();
    }
  });
  Object.assign(swiper.autoplay, {
    start,
    stop,
    pause,
    resume
  });
}
function Thumb({
  swiper,
  extendParams,
  on
}) {
  extendParams({
    thumbs: {
      swiper: null,
      multipleActiveThumbs: true,
      autoScrollOffset: 0,
      slideThumbActiveClass: "swiper-slide-thumb-active",
      thumbsContainerClass: "swiper-thumbs"
    }
  });
  let initialized = false;
  let swiperCreated = false;
  swiper.thumbs = {
    swiper: null
  };
  function isVirtualEnabled() {
    const thumbsSwiper = swiper.thumbs.swiper;
    if (!thumbsSwiper || thumbsSwiper.destroyed) return false;
    return thumbsSwiper.params.virtual && thumbsSwiper.params.virtual.enabled;
  }
  function onThumbClick() {
    const thumbsSwiper = swiper.thumbs.swiper;
    if (!thumbsSwiper || thumbsSwiper.destroyed) return;
    const clickedIndex = thumbsSwiper.clickedIndex;
    const clickedSlide = thumbsSwiper.clickedSlide;
    if (clickedSlide && clickedSlide.classList.contains(swiper.params.thumbs.slideThumbActiveClass)) return;
    if (typeof clickedIndex === "undefined" || clickedIndex === null) return;
    let slideToIndex;
    if (thumbsSwiper.params.loop) {
      slideToIndex = parseInt(thumbsSwiper.clickedSlide.getAttribute("data-swiper-slide-index"), 10);
    } else {
      slideToIndex = clickedIndex;
    }
    if (swiper.params.loop) {
      swiper.slideToLoop(slideToIndex);
    } else {
      swiper.slideTo(slideToIndex);
    }
  }
  function init() {
    const {
      thumbs: thumbsParams
    } = swiper.params;
    if (initialized) return false;
    initialized = true;
    const SwiperClass = swiper.constructor;
    if (thumbsParams.swiper instanceof SwiperClass) {
      if (thumbsParams.swiper.destroyed) {
        initialized = false;
        return false;
      }
      swiper.thumbs.swiper = thumbsParams.swiper;
      Object.assign(swiper.thumbs.swiper.originalParams, {
        watchSlidesProgress: true,
        slideToClickedSlide: false
      });
      Object.assign(swiper.thumbs.swiper.params, {
        watchSlidesProgress: true,
        slideToClickedSlide: false
      });
      swiper.thumbs.swiper.update();
    } else if (isObject(thumbsParams.swiper)) {
      const thumbsSwiperParams = Object.assign({}, thumbsParams.swiper);
      Object.assign(thumbsSwiperParams, {
        watchSlidesProgress: true,
        slideToClickedSlide: false
      });
      swiper.thumbs.swiper = new SwiperClass(thumbsSwiperParams);
      swiperCreated = true;
    }
    swiper.thumbs.swiper.el.classList.add(swiper.params.thumbs.thumbsContainerClass);
    swiper.thumbs.swiper.on("tap", onThumbClick);
    if (isVirtualEnabled()) {
      swiper.thumbs.swiper.on("virtualUpdate", () => {
        update2(false, {
          autoScroll: false
        });
      });
    }
    return true;
  }
  function update2(initial, p2) {
    const thumbsSwiper = swiper.thumbs.swiper;
    if (!thumbsSwiper || thumbsSwiper.destroyed) return;
    let thumbsToActivate = 1;
    const thumbActiveClass = swiper.params.thumbs.slideThumbActiveClass;
    if (swiper.params.slidesPerView > 1 && !swiper.params.centeredSlides) {
      thumbsToActivate = swiper.params.slidesPerView;
    }
    if (!swiper.params.thumbs.multipleActiveThumbs) {
      thumbsToActivate = 1;
    }
    thumbsToActivate = Math.floor(thumbsToActivate);
    thumbsSwiper.slides.forEach((slideEl) => slideEl.classList.remove(thumbActiveClass));
    if (thumbsSwiper.params.loop || isVirtualEnabled()) {
      for (let i2 = 0; i2 < thumbsToActivate; i2 += 1) {
        elementChildren(thumbsSwiper.slidesEl, `[data-swiper-slide-index="${swiper.realIndex + i2}"]`).forEach((slideEl) => {
          slideEl.classList.add(thumbActiveClass);
        });
      }
    } else {
      for (let i2 = 0; i2 < thumbsToActivate; i2 += 1) {
        if (thumbsSwiper.slides[swiper.realIndex + i2]) {
          thumbsSwiper.slides[swiper.realIndex + i2].classList.add(thumbActiveClass);
        }
      }
    }
    if (p2?.autoScroll ?? true) {
      autoScroll(initial ? 0 : void 0);
    }
  }
  function autoScroll(slideSpeed) {
    const thumbsSwiper = swiper.thumbs.swiper;
    if (!thumbsSwiper || thumbsSwiper.destroyed) return;
    const slidesPerView = thumbsSwiper.params.slidesPerView === "auto" ? thumbsSwiper.slidesPerViewDynamic() : thumbsSwiper.params.slidesPerView;
    const autoScrollOffset = swiper.params.thumbs.autoScrollOffset;
    const useOffset = autoScrollOffset && !thumbsSwiper.params.loop;
    if (swiper.realIndex !== thumbsSwiper.realIndex || useOffset) {
      const currentThumbsIndex = thumbsSwiper.activeIndex;
      let newThumbsIndex;
      let direction;
      if (thumbsSwiper.params.loop) {
        const newThumbsSlide = thumbsSwiper.slides.find((slideEl) => slideEl.getAttribute("data-swiper-slide-index") === `${swiper.realIndex}`);
        newThumbsIndex = thumbsSwiper.slides.indexOf(newThumbsSlide);
        direction = swiper.activeIndex > swiper.previousIndex ? "next" : "prev";
      } else {
        newThumbsIndex = swiper.realIndex;
        direction = newThumbsIndex > swiper.previousIndex ? "next" : "prev";
      }
      if (useOffset) {
        newThumbsIndex += direction === "next" ? autoScrollOffset : -1 * autoScrollOffset;
      }
      if (thumbsSwiper.visibleSlidesIndexes && thumbsSwiper.visibleSlidesIndexes.indexOf(newThumbsIndex) < 0) {
        if (thumbsSwiper.params.centeredSlides) {
          if (newThumbsIndex > currentThumbsIndex) {
            newThumbsIndex = newThumbsIndex - Math.floor(slidesPerView / 2) + 1;
          } else {
            newThumbsIndex = newThumbsIndex + Math.floor(slidesPerView / 2) - 1;
          }
        } else if (newThumbsIndex > currentThumbsIndex && thumbsSwiper.params.slidesPerGroup === 1) ;
        thumbsSwiper.slideTo(newThumbsIndex, slideSpeed);
      }
    }
  }
  on("beforeInit", () => {
    const {
      thumbs
    } = swiper.params;
    if (!thumbs || !thumbs.swiper) return;
    if (typeof thumbs.swiper === "string" || thumbs.swiper instanceof HTMLElement) {
      const document2 = getDocument();
      const getThumbsElementAndInit = () => {
        const thumbsElement = typeof thumbs.swiper === "string" ? document2.querySelector(thumbs.swiper) : thumbs.swiper;
        if (thumbsElement && thumbsElement.swiper) {
          thumbs.swiper = thumbsElement.swiper;
          init();
          update2(true);
        } else if (thumbsElement) {
          const eventName = `${swiper.params.eventsPrefix}init`;
          const onThumbsSwiper = (e2) => {
            thumbs.swiper = e2.detail[0];
            thumbsElement.removeEventListener(eventName, onThumbsSwiper);
            init();
            update2(true);
            thumbs.swiper.update();
            swiper.update();
          };
          thumbsElement.addEventListener(eventName, onThumbsSwiper);
        }
        return thumbsElement;
      };
      const watchForThumbsToAppear = () => {
        if (swiper.destroyed) return;
        const thumbsElement = getThumbsElementAndInit();
        if (!thumbsElement) {
          requestAnimationFrame(watchForThumbsToAppear);
        }
      };
      requestAnimationFrame(watchForThumbsToAppear);
    } else {
      init();
      update2(true);
    }
  });
  on("slideChange update resize observerUpdate", () => {
    update2();
  });
  on("setTransition", (_s, duration) => {
    const thumbsSwiper = swiper.thumbs.swiper;
    if (!thumbsSwiper || thumbsSwiper.destroyed) return;
    thumbsSwiper.setTransition(duration);
  });
  on("beforeDestroy", () => {
    const thumbsSwiper = swiper.thumbs.swiper;
    if (!thumbsSwiper || thumbsSwiper.destroyed) return;
    if (swiperCreated) {
      thumbsSwiper.destroy();
    }
  });
  Object.assign(swiper.thumbs, {
    init,
    update: update2
  });
}
const isMobile = {
  Android: function() {
    return navigator.userAgent.match(/Android/i);
  },
  BlackBerry: function() {
    return navigator.userAgent.match(/BlackBerry/i);
  },
  iOS: function() {
    return navigator.userAgent.match(/iPhone|iPad|iPod/i);
  },
  Opera: function() {
    return navigator.userAgent.match(/Opera Mini/i);
  },
  Windows: function() {
    return navigator.userAgent.match(/IEMobile/i);
  },
  any: function() {
    return isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows();
  }
};
function addTouchAttr() {
  if (isMobile.any())
    document.documentElement.setAttribute("data-fls-touch", "");
}
function addLoadedAttr() {
  if (!document.documentElement.hasAttribute("data-fls-preloader-loading")) {
    window.addEventListener("load", function() {
      setTimeout(function() {
        document.documentElement.setAttribute("data-fls-loaded", "");
      }, 0);
    });
  }
}
function getHash() {
  if (location.hash) {
    return location.hash.replace("#", "");
  }
}
function setHash(hash) {
  hash = hash ? `#${hash}` : window.location.href.split("#")[0];
  history.pushState("", "", hash);
}
let slideUp = (target, duration = 500, showmore = 0) => {
  if (!target.classList.contains("--slide")) {
    target.classList.add("--slide");
    target.style.transitionProperty = "height, margin, padding";
    target.style.transitionDuration = duration + "ms";
    target.style.height = `${target.offsetHeight}px`;
    target.offsetHeight;
    target.style.overflow = "hidden";
    target.style.height = showmore ? `${showmore}px` : `0px`;
    target.style.paddingTop = 0;
    target.style.paddingBottom = 0;
    target.style.marginTop = 0;
    target.style.marginBottom = 0;
    window.setTimeout(() => {
      target.hidden = !showmore ? true : false;
      !showmore ? target.style.removeProperty("height") : null;
      target.style.removeProperty("padding-top");
      target.style.removeProperty("padding-bottom");
      target.style.removeProperty("margin-top");
      target.style.removeProperty("margin-bottom");
      !showmore ? target.style.removeProperty("overflow") : null;
      target.style.removeProperty("transition-duration");
      target.style.removeProperty("transition-property");
      target.classList.remove("--slide");
      document.dispatchEvent(
        new CustomEvent("slideUpDone", {
          detail: {
            target
          }
        })
      );
    }, duration);
  }
};
let slideDown = (target, duration = 500, showmore = 0) => {
  if (!target.classList.contains("--slide")) {
    target.classList.add("--slide");
    target.hidden = target.hidden ? false : null;
    showmore ? target.style.removeProperty("height") : null;
    let height = target.offsetHeight;
    target.style.overflow = "hidden";
    target.style.height = showmore ? `${showmore}px` : `0px`;
    target.style.paddingTop = 0;
    target.style.paddingBottom = 0;
    target.style.marginTop = 0;
    target.style.marginBottom = 0;
    target.offsetHeight;
    target.style.transitionProperty = "height, margin, padding";
    target.style.transitionDuration = duration + "ms";
    target.style.height = height + "px";
    target.style.removeProperty("padding-top");
    target.style.removeProperty("padding-bottom");
    target.style.removeProperty("margin-top");
    target.style.removeProperty("margin-bottom");
    window.setTimeout(() => {
      target.style.removeProperty("height");
      target.style.removeProperty("overflow");
      target.style.removeProperty("transition-duration");
      target.style.removeProperty("transition-property");
      target.classList.remove("--slide");
      document.dispatchEvent(
        new CustomEvent("slideDownDone", {
          detail: {
            target
          }
        })
      );
    }, duration);
  }
};
let bodyLockStatus = true;
let bodyLockToggle = (delay = 500) => {
  if (document.documentElement.hasAttribute("data-fls-scrolllock")) {
    bodyUnlock(delay);
  } else {
    bodyLock(delay);
  }
};
let bodyUnlock = (delay = 500) => {
  if (bodyLockStatus) {
    const lockPaddingElements = document.querySelectorAll("[data-fls-lp]");
    setTimeout(() => {
      lockPaddingElements.forEach((lockPaddingElement) => {
        lockPaddingElement.style.paddingRight = "";
      });
      document.body.style.paddingRight = "";
      document.documentElement.removeAttribute("data-fls-scrolllock");
    }, delay);
    bodyLockStatus = false;
    setTimeout(function() {
      bodyLockStatus = true;
    }, delay);
  }
};
let bodyLock = (delay = 500) => {
  if (bodyLockStatus) {
    const lockPaddingElements = document.querySelectorAll("[data-fls-lp]");
    const lockPaddingValue = +(window.innerWidth - document.body.offsetWidth) / 10 + "rem";
    lockPaddingElements.forEach((lockPaddingElement) => {
      lockPaddingElement.style.paddingRight = lockPaddingValue;
    });
    document.body.style.paddingRight = lockPaddingValue;
    document.documentElement.setAttribute("data-fls-scrolllock", "");
    bodyLockStatus = false;
    setTimeout(function() {
      bodyLockStatus = true;
    }, delay);
  }
};
function dataMediaQueries(array, dataSetValue) {
  const media = Array.from(array).filter((item) => item.dataset[dataSetValue]).map((item) => {
    const [value, type = "max"] = item.dataset[dataSetValue].split(",");
    return { value, type, item };
  });
  if (media.length === 0) return [];
  const breakpointsArray = media.map(
    ({ value, type }) => `(${type}-width: ${value}px),${value},${type}`
  );
  const uniqueQueries = [...new Set(breakpointsArray)];
  return uniqueQueries.map((query) => {
    const [mediaQuery, mediaBreakpoint, mediaType] = query.split(",");
    const matchMedia2 = window.matchMedia(mediaQuery);
    const itemsArray = media.filter(
      (item) => item.value === mediaBreakpoint && item.type === mediaType
    );
    return { itemsArray, matchMedia: matchMedia2 };
  });
}
const gotoBlock = (targetBlock, noHeader = false, speed = 500, offsetTop = 0) => {
  const targetBlockElement = document.querySelector(targetBlock);
  if (targetBlockElement) {
    let headerItem = "";
    let headerItemHeight = 0;
    if (noHeader) {
      headerItem = "header.header";
      const headerElement = document.querySelector(headerItem);
      if (!headerElement.classList.contains("--header-scroll")) {
        headerElement.style.cssText = `transition-duration: 0s;`;
        headerElement.classList.add("--header-scroll");
        headerItemHeight = headerElement.offsetHeight;
        headerElement.classList.remove("--header-scroll");
        setTimeout(() => {
          headerElement.style.cssText = ``;
        }, 0);
      } else {
        headerItemHeight = headerElement.offsetHeight;
      }
    }
    if (document.documentElement.hasAttribute("data-fls-menu-open")) {
      bodyUnlock();
      document.documentElement.removeAttribute("data-fls-menu-open");
    }
    let targetBlockElementPosition = targetBlockElement.getBoundingClientRect().top + scrollY;
    targetBlockElementPosition = headerItemHeight ? targetBlockElementPosition - headerItemHeight : targetBlockElementPosition;
    targetBlockElementPosition = offsetTop ? targetBlockElementPosition - offsetTop : targetBlockElementPosition;
    window.scrollTo({
      top: targetBlockElementPosition,
      behavior: "smooth"
    });
  }
};
const sliderChapter = [];
const sliderControl = [];
function initBannerSlider() {
  if (document.querySelector(".swiper-banner")) {
    const sliders = document.querySelectorAll(".swiper-banner");
    sliders.forEach((slider) => {
      const sliderParent = slider.closest("[data-slider-parent]");
      const sliderTimer = slider.closest("[data-slider-timer]");
      let navigation = {};
      if (sliderParent) {
        navigation = {
          prevEl: sliderParent.querySelector(".swiper-button-prev"),
          nextEl: sliderParent.querySelector(".swiper-button-next")
        };
      } else {
        navigation = {
          prevEl: slider.querySelector(".swiper-button-prev"),
          nextEl: slider.querySelector(".swiper-button-next")
        };
      }
      new Swiper(slider, {
        modules: [Navigation, Pagination, Autoplay],
        speed: 500,
        slidesPerView: 1,
        spaceBetween: 20,
        navigation: {
          ...navigation
        },
        pagination: {
          el: slider.querySelector(".swiper-pagination"),
          clickable: true
        },
        on: {
          autoplayTimeLeft(swiper, timeLeft, percentage) {
            let widthPrc = `${(percentage * 100).toFixed()}%`;
            sliderTimer.style.setProperty("--progress", widthPrc);
          }
        }
      });
    });
  }
}
function initProductSlider() {
  if (document.querySelector(".swiper-product")) {
    const sliders = document.querySelectorAll(".swiper-product");
    sliders.forEach((slider) => {
      const sliderTimer = slider.closest("[data-slider-timer]");
      const cardSlider = slider.closest(".card-slider");
      const navContainer = cardSlider?.querySelector("[data-card-slider-nav]");
      const hasTouch = document.documentElement.hasAttribute("data-fls-touch");
      const swiper = new Swiper(slider, {
        modules: [Navigation, Pagination, Autoplay],
        speed: 500,
        slidesPerView: 1,
        spaceBetween: 16,
        threshold: 5,
        navigation: {
          prevEl: slider.querySelector(".swiper-button-prev"),
          nextEl: slider.querySelector(".swiper-button-next")
        },
        pagination: {
          el: slider.querySelector(".swiper-pagination"),
          clickable: true
        },
        on: {
          autoplayTimeLeft(swiper2, timeLeft, percentage) {
            let widthPrc = `${(percentage * 100).toFixed()}%`;
            sliderTimer.style.setProperty("--progress", widthPrc);
          }
        }
      });
      if (navContainer && !hasTouch) {
        const slidesCount = slider.querySelectorAll(".swiper-slide").length;
        navContainer.innerHTML = "";
        for (let i2 = 0; i2 < slidesCount; i2++) {
          const sector = document.createElement("div");
          sector.className = "card-slider__sector";
          sector.dataset.cardSector = i2;
          navContainer.appendChild(sector);
        }
        const sectors = navContainer.querySelectorAll("[data-card-sector]");
        sectors.forEach((sector) => {
          sector.addEventListener("mouseenter", () => {
            const slideIndex = parseInt(sector.dataset.cardSector, 10);
            swiper.slideTo(slideIndex, 500);
          });
        });
      }
    });
  }
}
function initPopularSlider() {
  if (document.querySelector(".swiper-popular")) {
    const sliders = document.querySelectorAll(".swiper-popular");
    sliders.forEach((slider) => {
      const sliderParent = slider.closest("[data-slider-parent]");
      const sliderTimer = slider.closest("[data-slider-timer]");
      let navigation = {};
      if (sliderParent) {
        navigation = {
          prevEl: sliderParent.querySelector(".swiper-button-prev"),
          nextEl: sliderParent.querySelector(".swiper-button-next")
        };
      } else {
        navigation = {
          prevEl: slider.querySelector(".swiper-button-prev"),
          nextEl: slider.querySelector(".swiper-button-next")
        };
      }
      new Swiper(slider, {
        modules: [Navigation, Autoplay],
        speed: 500,
        threshold: 20,
        slidesPerView: "auto",
        spaceBetween: 16,
        freeMode: true,
        navigation: {
          ...navigation
        },
        on: {
          autoplayTimeLeft(swiper, timeLeft, percentage) {
            let widthPrc = `${(percentage * 100).toFixed()}%`;
            sliderTimer.style.setProperty("--progress", widthPrc);
          }
        }
      });
    });
  }
}
function initFancySlider() {
  if (document.querySelector(".swiper-fancy")) {
    const sliders = document.querySelectorAll(".swiper-fancy");
    sliders.forEach((slider) => {
      const sliderTimer = slider.closest("[data-slider-timer]");
      new Swiper(slider, {
        modules: [],
        speed: 500,
        slidesPerView: "auto",
        spaceBetween: 16,
        threshold: 5,
        freeMode: true,
        on: {
          autoplayTimeLeft(swiper, timeLeft, percentage) {
            let widthPrc = `${(percentage * 100).toFixed()}%`;
            sliderTimer.style.setProperty("--progress", widthPrc);
          }
        }
      });
    });
  }
}
function initCartSliders() {
  const sliderSwiperCarts = document.querySelectorAll(".swiper-cart");
  const sliderSwiperCartThumbnails = document.querySelectorAll(
    ".swiper-cart-thumbnail"
  );
  if (sliderSwiperCarts.length === 0 || sliderSwiperCartThumbnails.length === 0) {
    return;
  }
  sliderSwiperCarts.forEach((sliderSwiperCart, index2) => {
    const swiperCart = new Swiper(sliderSwiperCart, {
      modules: [Thumb, Navigation, Pagination],
      spaceBetween: 10,
      slidesPerView: "auto",
      watchSlidesProgress: true,
      direction: "vertical"
    });
    if (sliderSwiperCartThumbnails[index2]) {
      new Swiper(sliderSwiperCartThumbnails[index2], {
        modules: [Thumb, Navigation, Pagination],
        speed: 500,
        slidesPerView: "auto",
        spaceBetween: 16,
        pagination: {
          el: sliderSwiperCartThumbnails[index2].querySelector(
            ".swiper-pagination"
          ),
          clickable: true,
          type: "bullets"
        },
        thumbs: {
          swiper: swiperCart
        }
      });
    }
  });
}
function initReviewsSlider() {
  if (document.querySelector(".swiper-review")) {
    const sliders = document.querySelectorAll(".swiper-review");
    sliders.forEach((slider) => {
      const sliderTimer = slider.closest("[data-slider-timer]");
      new Swiper(slider, {
        modules: [Navigation],
        speed: 500,
        slidesPerView: "auto",
        spaceBetween: 24,
        navigation: {
          prevEl: slider.querySelector(".swiper-button-prev"),
          nextEl: slider.querySelector(".swiper-button-next")
        },
        on: {
          autoplayTimeLeft(swiper, timeLeft, percentage) {
            let widthPrc = `${(percentage * 100).toFixed()}%`;
            sliderTimer.style.setProperty("--progress", widthPrc);
          }
        }
      });
    });
  }
}
function initControlSlider() {
  if (document.querySelector(".swiper-control")) {
    const sliders = document.querySelectorAll(".swiper-control");
    sliders.forEach((slider) => {
      const sliderTimer = slider.closest("[data-slider-timer]");
      const swiper = new Swiper(slider, {
        modules: [],
        speed: 500,
        slidesPerView: "auto",
        spaceBetween: 8,
        on: {
          autoplayTimeLeft(swiper2, timeLeft, percentage) {
            let widthPrc = `${(percentage * 100).toFixed()}%`;
            sliderTimer.style.setProperty("--progress", widthPrc);
          }
        }
      });
      sliderControl.push(swiper);
    });
  }
}
function initChaptersSlider() {
  if (document.querySelector(".chapter-swiper")) {
    const sliders = document.querySelectorAll(".chapter-swiper");
    sliders.forEach((slider) => {
      const sliderParent = slider.closest("[data-slider-parent]");
      const sliderTimer = slider.closest("[data-slider-timer]");
      const expandLink = sliderParent?.querySelector(
        "[data-chapter-expand-toggle]"
      );
      let navigation = {};
      if (sliderParent) {
        navigation = {
          prevEl: sliderParent.querySelector(".swiper-button-prev"),
          nextEl: sliderParent.querySelector(".swiper-button-next")
        };
      } else {
        navigation = {
          prevEl: slider.querySelector(".swiper-button-prev"),
          nextEl: slider.querySelector(".swiper-button-next")
        };
      }
      const swiper = new Swiper(slider, {
        modules: [Navigation],
        speed: 500,
        slidesPerView: "auto",
        spaceBetween: 24,
        navigation: {
          ...navigation
        },
        on: {
          autoplayTimeLeft(swiper2, timeLeft, percentage) {
            let widthPrc = `${(percentage * 100).toFixed()}%`;
            sliderTimer.style.setProperty("--progress", widthPrc);
          }
        }
      });
      if (expandLink && slider.hasAttribute("data-chapter-expand")) {
        let isExpanded = false;
        const chapterSlider = slider.closest(".chapter-slider");
        const chapterBody = slider.closest(".chapter-body");
        expandLink.addEventListener("click", (e2) => {
          e2.preventDefault();
          isExpanded = !isExpanded;
          if (isExpanded) {
            swiper.destroy(true, true);
            slider.classList.remove(
              "swiper-initialized",
              "swiper-backface-hidden",
              "swiper-horizontal"
            );
            slider.classList.add("chapter-swiper--expanded");
            chapterSlider?.classList.add("chapter-slider--expanded");
            chapterBody?.classList.add("chapter-body--expanded");
            expandLink.textContent = "Свернуть";
          } else {
            slider.classList.remove("chapter-swiper--expanded");
            chapterSlider?.classList.remove("chapter-slider--expanded");
            chapterBody?.classList.remove("chapter-body--expanded");
            const newSwiper = new Swiper(slider, {
              modules: [Navigation],
              speed: 500,
              slidesPerView: "auto",
              spaceBetween: 24,
              navigation: {
                prevEl: sliderParent.querySelector(".swiper-button-prev"),
                nextEl: sliderParent.querySelector(".swiper-button-next")
              }
            });
            const index2 = sliderChapter.indexOf(swiper);
            if (index2 !== -1) {
              sliderChapter[index2] = newSwiper;
            }
            expandLink.textContent = "Все подборки";
          }
        });
      }
      sliderChapter.push(swiper);
    });
  }
}
if (document.querySelector("[data-fls-slider]")) {
  window.addEventListener("load", (e2) => {
    initBannerSlider();
    initProductSlider();
    initPopularSlider();
    initFancySlider();
    initCartSliders();
    initReviewsSlider();
    initChaptersSlider();
    initControlSlider();
  });
  window.initPopupSlider = function() {
    initCartSliders();
  };
}
function setShowItemNumber() {
  const catalog = document.querySelector(".catalog-menu");
  if (catalog) {
    const catalogShowContent = catalog.querySelectorAll("[data-fls-showmore]");
    catalogShowContent.forEach((item) => {
      try {
        const showContent = item.querySelector("[data-fls-showmore-content]");
        const showButton = item.querySelector(
          "[data-fls-showmore-button] [data-show-item]"
        );
        const showItemNumber = showContent.dataset.flsShowmoreContent;
        const showItemChildren = showContent.children.length;
        const hiddenItems = showItemChildren - showItemNumber;
        showButton.dataset.showItem = hiddenItems < 0 ? "" : hiddenItems;
      } catch (error) {
        console.log(error);
      }
    });
  }
}
document.addEventListener("DOMContentLoaded", setShowItemNumber);
function showMore() {
  const showMoreBlocks = document.querySelectorAll("[data-fls-showmore]");
  let showMoreBlocksRegular;
  let mdQueriesArray;
  if (showMoreBlocks.length) {
    showMoreBlocksRegular = Array.from(showMoreBlocks).filter(
      function(item, index2, self2) {
        return !item.dataset.flsShowmoreMedia;
      }
    );
    showMoreBlocksRegular.length ? initItems(showMoreBlocksRegular) : null;
    document.addEventListener("click", showMoreActions);
    window.addEventListener("resize", showMoreActions);
    mdQueriesArray = dataMediaQueries(showMoreBlocks, "flsShowmoreMedia");
    if (mdQueriesArray && mdQueriesArray.length) {
      mdQueriesArray.forEach((mdQueriesItem) => {
        mdQueriesItem.matchMedia.addEventListener("change", function() {
          initItems(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
        });
      });
      initItemsMedia(mdQueriesArray);
    }
  }
  function initItemsMedia(mdQueriesArray2) {
    mdQueriesArray2.forEach((mdQueriesItem) => {
      initItems(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
    });
  }
  function initItems(showMoreBlocks2, matchMedia2) {
    showMoreBlocks2.forEach((showMoreBlock) => {
      initItem(showMoreBlock, matchMedia2);
    });
  }
  function initItem(showMoreBlock, matchMedia2 = false) {
    showMoreBlock = matchMedia2 ? showMoreBlock.item : showMoreBlock;
    let showMoreContent = showMoreBlock.querySelectorAll(
      "[data-fls-showmore-content]"
    );
    let showMoreButton = showMoreBlock.querySelectorAll(
      "[data-fls-showmore-button]"
    );
    showMoreContent = Array.from(showMoreContent).filter(
      (item) => item.closest("[data-fls-showmore]") === showMoreBlock
    )[0];
    showMoreButton = Array.from(showMoreButton).filter(
      (item) => item.closest("[data-fls-showmore]") === showMoreBlock
    )[0];
    const hiddenHeight = getHeight(showMoreBlock, showMoreContent);
    if (matchMedia2.matches || !matchMedia2) {
      if (hiddenHeight < getOriginalHeight(showMoreContent)) {
        slideUp(
          showMoreContent,
          0,
          showMoreBlock.classList.contains("--showmore-active") ? getOriginalHeight(showMoreContent) : hiddenHeight
        );
        showMoreButton.hidden = false;
      } else {
        slideDown(showMoreContent, 0, hiddenHeight);
        showMoreButton.hidden = true;
      }
    } else {
      slideDown(showMoreContent, 0, hiddenHeight);
      showMoreButton.hidden = true;
    }
  }
  function getHeight(showMoreBlock, showMoreContent) {
    let hiddenHeight = 0;
    const showMoreType = showMoreBlock.dataset.flsShowmore ? showMoreBlock.dataset.flsShowmore : "size";
    const rowGap = parseFloat(getComputedStyle(showMoreContent).rowGap) ? parseFloat(getComputedStyle(showMoreContent).rowGap) : 0;
    if (showMoreType === "items") {
      const showMoreTypeValue = showMoreContent.dataset.flsShowmoreContent ? showMoreContent.dataset.flsShowmoreContent : 3;
      const showMoreItems = showMoreContent.children;
      for (let index2 = 1; index2 < showMoreItems.length; index2++) {
        const showMoreItem = showMoreItems[index2 - 1];
        const marginTop = parseFloat(getComputedStyle(showMoreItem).marginTop) ? parseFloat(getComputedStyle(showMoreItem).marginTop) : 0;
        const marginBottom = parseFloat(
          getComputedStyle(showMoreItem).marginBottom
        ) ? parseFloat(getComputedStyle(showMoreItem).marginBottom) : 0;
        hiddenHeight += showMoreItem.offsetHeight + marginTop;
        if (index2 == showMoreTypeValue) break;
        hiddenHeight += marginBottom;
      }
      rowGap ? hiddenHeight += (showMoreTypeValue - 1) * rowGap : null;
    } else {
      const showMoreTypeValue = showMoreContent.dataset.flsShowmoreContent ? showMoreContent.dataset.flsShowmoreContent : 150;
      hiddenHeight = showMoreTypeValue;
    }
    return hiddenHeight;
  }
  function getOriginalHeight(showMoreContent) {
    let parentHidden;
    let hiddenHeight = showMoreContent.offsetHeight;
    showMoreContent.style.removeProperty("height");
    if (showMoreContent.closest(`[hidden]`)) {
      parentHidden = showMoreContent.closest(`[hidden]`);
      parentHidden.hidden = false;
    }
    let originalHeight = showMoreContent.offsetHeight;
    parentHidden ? parentHidden.hidden = true : null;
    showMoreContent.style.height = `${hiddenHeight}px`;
    return originalHeight;
  }
  function showMoreActions(e2) {
    const targetEvent = e2.target;
    const targetType = e2.type;
    if (targetType === "click") {
      if (targetEvent.closest("[data-fls-showmore-button]")) {
        const showMoreButton = targetEvent.closest(
          "[data-fls-showmore-button]"
        );
        const showMoreBlock = showMoreButton.closest("[data-fls-showmore]");
        const showMoreContent = showMoreBlock.querySelector(
          "[data-fls-showmore-content]"
        );
        const showMoreSpeed = showMoreBlock.dataset.flsShowmoreButton ? showMoreBlock.dataset.flsShowmoreButton : "500";
        const hiddenHeight = getHeight(showMoreBlock, showMoreContent);
        if (!showMoreContent.classList.contains("--slide")) {
          showMoreBlock.classList.contains("--showmore-active") ? slideUp(showMoreContent, showMoreSpeed, hiddenHeight) : slideDown(showMoreContent, showMoreSpeed, hiddenHeight);
          showMoreBlock.classList.toggle("--showmore-active");
        }
      }
    } else if (targetType === "resize") {
      showMoreBlocksRegular && showMoreBlocksRegular.length ? initItems(showMoreBlocksRegular) : null;
      mdQueriesArray && mdQueriesArray.length ? initItemsMedia(mdQueriesArray) : null;
    }
  }
}
document.addEventListener("DOMContentLoaded", showMore);
const scrollTop = document.querySelector("[data-fls-scroll]");
if (scrollTop) {
  let updateProgressPage = function() {
    const scrollY2 = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = scrollY2 / docHeight;
    const offset2 = circumference - scrollPercent * circumference;
    circleProgress.style.strokeDashoffset = offset2;
    if (scrollY2 > showOffset) {
      scrollTop.classList.remove("hidden");
      scrollTop.classList.add("visible");
    } else {
      scrollTop.classList.remove("visible");
      scrollTop.classList.add("hidden");
    }
  }, scrollToTop = function() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  var updateProgressPage2 = updateProgressPage, scrollToTop2 = scrollToTop;
  const circleProgress = scrollTop.querySelector(
    ".scroll-top__circle_progress"
  );
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  circleProgress.style.strokeDasharray = `${circumference}`;
  circleProgress.style.strokeDashoffset = circumference;
  const showOffset = scrollTop.dataset.flsScroll;
  window.addEventListener("scroll", updateProgressPage, { passive: true });
  scrollTop.addEventListener("click", scrollToTop);
  updateProgressPage();
}
class Popup {
  constructor(options) {
    let config = {
      logging: true,
      init: true,
      attributeOpenButton: "data-fls-popup-link",
      attributeCloseButton: "data-fls-popup-close",
      fixElementSelector: "[data-fls-lp]",
      attributeMain: "data-fls-popup",
      youtubeAttribute: "data-fls-popup-youtube",
      youtubePlaceAttribute: "data-fls-popup-youtube-place",
      setAutoplayYoutube: true,
      classes: {
        popup: "popup",
        popupContent: "data-fls-popup-body",
        popupActive: "data-fls-popup-active",
        bodyActive: "data-fls-popup-open"
      },
      focusCatch: true,
      closeEsc: true,
      bodyLock: true,
      hashSettings: {
        location: false,
        goHash: false
      },
      on: {
        beforeOpen: function() {
        },
        afterOpen: function() {
        },
        beforeClose: function() {
        },
        afterClose: function() {
        }
      }
    };
    this.youTubeCode;
    this.isOpen = false;
    this.targetOpen = { selector: false, element: false };
    this.previousOpen = { selector: false, element: false };
    this.lastClosed = { selector: false, element: false };
    this._dataValue = false;
    this.hash = false;
    this._reopen = false;
    this._selectorOpen = false;
    this.lastFocusEl = false;
    this._focusEl = [
      "a[href]",
      'input:not([disabled]):not([type="hidden"]):not([aria-hidden])',
      "button:not([disabled]):not([aria-hidden])",
      "select:not([disabled]):not([aria-hidden])",
      "textarea:not([disabled]):not([aria-hidden])",
      "area[href]",
      "iframe",
      "object",
      "embed",
      "[contenteditable]",
      '[tabindex]:not([tabindex^="-"])'
    ];
    this.options = {
      ...config,
      ...options,
      classes: { ...config.classes, ...options?.classes },
      hashSettings: { ...config.hashSettings, ...options?.hashSettings },
      on: { ...config.on, ...options?.on }
    };
    this.bodyLock = false;
    this.isTouch = isMobile.any();
    this.options.init ? this.initPopups() : null;
  }
  initPopups() {
    this.buildPopup();
    this.eventsPopup();
  }
  buildPopup() {
  }
  eventsPopup() {
    document.addEventListener(
      "click",
      (function(e2) {
        const buttonOpen = e2.target.closest(
          `[${this.options.attributeOpenButton}]`
        );
        if (buttonOpen) {
          e2.preventDefault();
          this._dataValue = buttonOpen.getAttribute(this.options.attributeOpenButton) || "error";
          this.youTubeCode = buttonOpen.getAttribute(this.options.youtubeAttribute) || null;
          if (this._dataValue !== "error") {
            if (!this.isOpen) this.lastFocusEl = buttonOpen;
            this.targetOpen.selector = `${this._dataValue}`;
            this._selectorOpen = true;
            this.open();
            return;
          }
          return;
        }
        const buttonClose = e2.target.closest(
          `[${this.options.attributeCloseButton}]`
        );
        if (buttonClose || !e2.target.closest(`[${this.options.classes.popupContent}]`) && this.isOpen) {
          if (e2.target.closest("a[href]")) return;
          if (e2.target.closest("input")) return;
          e2.preventDefault();
          this.close();
          return;
        }
      }).bind(this)
    );
    document.addEventListener(
      "keydown",
      (function(e2) {
        if (this.options.closeEsc && e2.which == 27 && e2.code === "Escape" && this.isOpen) {
          e2.preventDefault();
          this.close();
          return;
        }
        if (this.options.focusCatch && e2.which == 9 && this.isOpen) {
          this._focusCatch(e2);
          return;
        }
      }).bind(this)
    );
    if (this.options.hashSettings.goHash) {
      window.addEventListener(
        "hashchange",
        (function() {
          if (window.location.hash) {
            this._openToHash();
          } else {
            this.close(this.targetOpen.selector);
          }
        }).bind(this)
      );
      if (window.location.hash) {
        this._openToHash();
      }
    }
  }
  open(selectorValue) {
    if (!bodyLockStatus) return;
    this.bodyLock = document.documentElement.hasAttribute("data-fls-scrolllock") && !this.isOpen;
    if (selectorValue && typeof selectorValue === "string") {
      this.targetOpen.selector = selectorValue;
      this._selectorOpen = true;
    }
    if (this.isOpen) {
      this._reopen = true;
      this.close();
    }
    if (!this._selectorOpen)
      this.targetOpen.selector = this.lastClosed.selector;
    if (!this._reopen) this.previousActiveElement = document.activeElement;
    this.targetOpen.element = document.querySelector(
      `[${this.options.attributeMain}=${this.targetOpen.selector}]`
    );
    if (!this.targetOpen.element) {
      return;
    }
    const codeVideo = this.youTubeCode || this.targetOpen.element.getAttribute(this.options.youtubeAttribute);
    if (codeVideo) {
      const urlVideo = `https://www.youtube.com/embed/${codeVideo}?rel=0&showinfo=0&autoplay=1`;
      const iframe = document.createElement("iframe");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("allow", "autoplay; encrypted-media");
      iframe.setAttribute("src", urlVideo);
      if (!this.targetOpen.element.querySelector(
        `[${this.options.youtubePlaceAttribute}]`
      )) {
        this.targetOpen.element.querySelector("[data-fls-popup-content]").setAttribute(`${this.options.youtubePlaceAttribute}`, "");
      }
      this.targetOpen.element.querySelector(`[${this.options.youtubePlaceAttribute}]`).appendChild(iframe);
    }
    if (this.options.hashSettings.location) {
      this._getHash();
      this._setHash();
    }
    this.options.on.beforeOpen(this);
    document.dispatchEvent(
      new CustomEvent("beforePopupOpen", { detail: { popup: this } })
    );
    this.targetOpen.element.setAttribute(this.options.classes.popupActive, "");
    document.documentElement.setAttribute(this.options.classes.bodyActive, "");
    if (!this._reopen) {
      !this.bodyLock ? bodyLock() : null;
    } else this._reopen = false;
    this.targetOpen.element.setAttribute("aria-hidden", "false");
    this.previousOpen.selector = this.targetOpen.selector;
    this.previousOpen.element = this.targetOpen.element;
    this._selectorOpen = false;
    this.isOpen = true;
    if (this.isTouch) {
      this._enableSheetMode(this.targetOpen.element);
    }
    setTimeout(() => this._focusTrap(), 50);
    this.options.on.afterOpen(this);
    document.dispatchEvent(
      new CustomEvent("afterPopupOpen", { detail: { popup: this } })
    );
  }
  close(selectorValue) {
    if (selectorValue && typeof selectorValue === "string") {
      this.previousOpen.selector = selectorValue;
    }
    if (!this.isOpen || !bodyLockStatus) return;
    this.options.on.beforeClose(this);
    document.dispatchEvent(
      new CustomEvent("beforePopupClose", { detail: { popup: this } })
    );
    if (this.targetOpen.element.querySelector(
      `[${this.options.youtubePlaceAttribute}]`
    )) {
      setTimeout(() => {
        this.targetOpen.element.querySelector(
          `[${this.options.youtubePlaceAttribute}]`
        ).innerHTML = "";
      }, 500);
    }
    this.previousOpen.element.removeAttribute(this.options.classes.popupActive);
    if (this.isTouch) {
      this._disableSheetMode(this.previousOpen.element);
    }
    this.previousOpen.element.setAttribute("aria-hidden", "true");
    if (!this._reopen) {
      document.documentElement.removeAttribute(this.options.classes.bodyActive);
      !this.bodyLock ? bodyUnlock() : null;
      this.isOpen = false;
    }
    this._removeHash();
    if (this._selectorOpen) {
      this.lastClosed.selector = this.previousOpen.selector;
      this.lastClosed.element = this.previousOpen.element;
    }
    this.options.on.afterClose(this);
    document.dispatchEvent(
      new CustomEvent("afterPopupClose", { detail: { popup: this } })
    );
    setTimeout(() => this._focusTrap(), 50);
  }
  _getHash() {
    if (this.options.hashSettings.location) {
      this.hash = `#${this.targetOpen.selector}`;
    }
  }
  _openToHash() {
    let classInHash = window.location.hash.replace("#", "");
    const openButton = document.querySelector(
      `[${this.options.attributeOpenButton}="${classInHash}"]`
    );
    if (openButton) {
      this.youTubeCode = openButton.getAttribute(this.options.youtubeAttribute) || null;
    }
    if (classInHash) this.open(classInHash);
  }
  _setHash() {
    history.pushState("", "", this.hash);
  }
  _removeHash() {
    history.pushState("", "", window.location.href.split("#")[0]);
  }
  _focusCatch(e2) {
    const focusable = this.targetOpen.element.querySelectorAll(this._focusEl);
    const focusArray = Array.prototype.slice.call(focusable);
    const focusedIndex = focusArray.indexOf(document.activeElement);
    if (e2.shiftKey && focusedIndex === 0) {
      focusArray[focusArray.length - 1].focus();
      e2.preventDefault();
    }
    if (!e2.shiftKey && focusedIndex === focusArray.length - 1) {
      focusArray[0].focus();
      e2.preventDefault();
    }
  }
  _focusTrap() {
    const focusable = this.previousOpen.element.querySelectorAll(this._focusEl);
    if (!this.isOpen && this.lastFocusEl) {
      this.lastFocusEl.focus();
    } else {
      focusable[0]?.focus();
    }
  }
  // ---------------------- SHEET MODE -----------------------
  _enableSheetMode(popupEl) {
    popupEl.classList.add("popup--sheet");
    const body = popupEl.querySelector("[data-fls-popup-body]");
    if (!popupEl.querySelector(".popup__drag")) {
      const drag = document.createElement("div");
      const dragBody = document.createElement("div");
      drag.className = "popup__drag";
      dragBody.className = "popup__drag-body";
      drag.append(dragBody);
      body.prepend(drag);
    }
    const dragZone = popupEl.querySelector(".popup__drag");
    let startY = 0;
    let currentY = 0;
    let isDragging = false;
    const startDrag = (e2) => {
      isDragging = true;
      startY = e2.touches[0].clientY;
      body.style.transition = "none";
    };
    const moveDrag = (e2) => {
      if (!isDragging) return;
      currentY = e2.touches[0].clientY - startY;
      if (currentY > 0) {
        body.style.transform = `translateY(${currentY}px)`;
      }
    };
    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      body.style.transition = "";
      if (currentY > 40) {
        this.close();
      } else {
        body.style.transform = "";
      }
      currentY = 0;
    };
    dragZone.addEventListener("touchstart", startDrag);
    dragZone.addEventListener("touchmove", moveDrag);
    dragZone.addEventListener("touchend", endDrag);
    popupEl._sheetListeners = { startDrag, moveDrag, endDrag };
  }
  _disableSheetMode(popupEl) {
    popupEl.classList.remove("popup--sheet");
    const body = popupEl.querySelector("[data-fls-popup-body]");
    const drag = popupEl.querySelector(".popup__drag");
    if (drag) drag.remove();
    const L = popupEl._sheetListeners;
    if (!L) return;
    body.removeEventListener("touchstart", L.startDrag);
    body.removeEventListener("touchmove", L.moveDrag);
    body.removeEventListener("touchend", L.endDrag);
    body.style.transform = "";
  }
}
document.querySelector("[data-fls-popup]") ? window.addEventListener("load", () => window.flsPopup = new Popup({})) : null;
const COOKIE_ACCEPTED = "cookie-accepted";
function isCookieAccepted() {
  return localStorage.getItem(COOKIE_ACCEPTED) === "true";
}
function acceptCookie() {
  localStorage.setItem(COOKIE_ACCEPTED, "true");
  window.flsPopup.close("cookies");
}
function initCookiePopup() {
  if (isCookieAccepted()) return;
  setTimeout(() => {
    window.flsPopup.open("cookies");
  }, 3e3);
  const acceptBtn = document.querySelector(
    '[data-fls-popup="cookies"] .popup__button'
  );
  if (acceptBtn) {
    acceptBtn.addEventListener("click", acceptCookie);
  }
}
document.addEventListener("DOMContentLoaded", () => {
  initCookiePopup();
});
function menuInit() {
  const menuListArrow = document.querySelector(".menu-list__arrow");
  const catalogMenu = document.querySelector("[data-catalog-menu]");
  const menuCloseButtons = document.querySelectorAll("[data-fls-menu]");
  if (menuListArrow) {
    menuListArrow.addEventListener("click", function(e2) {
      e2.preventDefault();
      e2.stopPropagation();
      if (window.innerWidth <= 768) {
        const catalogMenu2 = document.querySelector("[data-catalog-menu]");
        if (catalogMenu2 && !catalogMenu2.classList.contains("active")) {
          bodyLockToggle();
          catalogMenu2.classList.add("active");
          menuListArrow.classList.add("active");
          const catalogLink = document.querySelector(".menu-list__link");
          const catalogText = catalogLink ? catalogLink.textContent.trim() : "Каталог";
          const mainMenuBackButton = catalogMenu2.querySelector(
            ".catalog-menu__menu_main [data-catalog-menu-back] [data-back-text]"
          );
          if (mainMenuBackButton) {
            mainMenuBackButton.textContent = catalogText;
          }
        }
      }
    });
  }
  menuCloseButtons.forEach((button) => {
    button.addEventListener("click", function(e2) {
      if (!document.documentElement.hasAttribute("data-fls-menu-open")) {
        return;
      }
      e2.preventDefault();
      e2.stopPropagation();
      if (catalogMenu && catalogMenu.classList.contains("active")) {
        const activeMenus = catalogMenu.querySelectorAll(
          ".catalog-menu__menu.active"
        );
        activeMenus.forEach((menu) => {
          menu.classList.remove("active");
        });
        catalogMenu.classList.remove("active");
      }
      if (document.documentElement.hasAttribute("data-fls-menu-open")) {
        document.documentElement.removeAttribute("data-fls-menu-open");
        bodyUnlock();
      }
    });
  });
  document.addEventListener("click", function(e2) {
    const target = e2.target.closest("[data-fls-menu]");
    if (target && !document.documentElement.hasAttribute("data-fls-menu-open")) {
      if (bodyLockStatus) {
        bodyLockToggle();
        document.documentElement.setAttribute("data-fls-menu-open", "");
      }
    }
  });
}
document.querySelector("[data-fls-menu]") ? window.addEventListener("load", menuInit) : null;
function createDrop(menuList) {
  const li = document.createElement("li");
  li.className = "navigation__item navigation__drop";
  li.setAttribute("data-navigation-group", "");
  li.innerHTML = `
        <a href="#" class="navigation__link navigation__drop-toggle">
            <span class='navigation__text'>Ещё</span>
            <span class='navigation__icon'>
            	<svg width="9" height="5" viewBox="0 0 9 5" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M4.16667 4.16667L0 0H8.33333L4.16667 4.16667Z" fill="currentColor"/>
							</svg>
            </span>
        </a>
        <ul class="navigation__drop-list"></ul>
    `;
  return li;
}
function hideMenuItem() {
  const menus = document.querySelectorAll(".navigation-catalog");
  for (let menu of menus) {
    const list = menu.querySelector(".navigation__list");
    if (!list) continue;
    let drop = list.querySelector("[data-navigation-group]");
    if (!drop) {
      drop = createDrop();
      list.appendChild(drop);
    }
    const dropList = drop.querySelector(".navigation__drop-list");
    while (dropList.firstChild) {
      list.insertBefore(dropList.firstChild, drop);
    }
    drop.style.display = "none";
    const containerWidth = list.getBoundingClientRect().width;
    const getTotalWidth = () => Array.from(list.children).filter((el) => el.getBoundingClientRect().width > 0).reduce((sum, el) => sum + el.getBoundingClientRect().width, 0);
    if (getTotalWidth() <= containerWidth) {
      drop.style.display = "none";
      return;
    }
    drop.style.display = "flex";
    let safety = 200;
    while (getTotalWidth() > containerWidth && safety-- > 0) {
      const items = Array.from(list.children).filter(
        (el) => el.getBoundingClientRect().width > 0
      );
      const lastVisible = items[items.length - 2];
      if (!lastVisible) break;
      dropList.prepend(lastVisible);
    }
    const dropListRect = dropList.getBoundingClientRect();
    const viewportPadding = 16;
    const viewportRight = window.innerWidth - viewportPadding;
    if (dropListRect.right > viewportRight) {
      const overflow = dropListRect.right - viewportRight;
      dropList.style.right = `-${overflow}px`;
      dropList.style.left = "auto";
    }
  }
}
function initDropToggle() {
  document.addEventListener("click", (e2) => {
    const drop = document.querySelector(".navigation__drop");
    if (!drop) return;
    const toggle = e2.target.closest(".navigation__drop-toggle");
    if (toggle) {
      e2.preventDefault();
      drop.classList.toggle("is-open");
      return;
    }
    if (!drop.contains(e2.target)) {
      drop.classList.remove("is-open");
    }
  });
  document.addEventListener("keydown", (e2) => {
    if (e2.key === "Escape") {
      const drop = document.querySelector(".navigation__drop");
      if (drop) drop.classList.remove("is-open");
    }
  });
}
function throttle(func, delay) {
  let last = 0;
  return (...args) => {
    const now2 = Date.now();
    if (now2 - last >= delay) {
      last = now2;
      func(...args);
    }
  };
}
window.addEventListener("load", () => {
  hideMenuItem();
  initDropToggle();
  window.addEventListener("resize", throttle(hideMenuItem, 200));
});
class DynamicAdapt {
  constructor() {
    this.type = "max";
    this.init();
  }
  init() {
    this.objects = [];
    this.daClassname = "--dynamic";
    this.nodes = [...document.querySelectorAll("[data-fls-dynamic]")];
    this.nodes.forEach((node) => {
      const data = node.dataset.flsDynamic.trim();
      const dataArray = data.split(`,`);
      const object = {};
      object.element = node;
      object.parent = node.parentNode;
      object.destinationParent = dataArray[3] ? node.closest(dataArray[3].trim()) || document : document;
      dataArray[3] ? dataArray[3].trim() : null;
      const objectSelector = dataArray[0] ? dataArray[0].trim() : null;
      if (objectSelector) {
        const foundDestination = object.destinationParent.querySelector(objectSelector);
        if (foundDestination) {
          object.destination = foundDestination;
        }
      }
      object.breakpoint = dataArray[1] ? dataArray[1].trim() : `767.98`;
      object.place = dataArray[2] ? dataArray[2].trim() : `last`;
      object.index = this.indexInParent(object.parent, object.element);
      this.objects.push(object);
    });
    this.arraySort(this.objects);
    this.mediaQueries = this.objects.map(({ breakpoint }) => `(${this.type}-width: ${breakpoint / 16}em),${breakpoint}`).filter((item, index2, self2) => self2.indexOf(item) === index2);
    this.mediaQueries.forEach((media) => {
      const mediaSplit = media.split(",");
      const matchMedia2 = window.matchMedia(mediaSplit[0]);
      const mediaBreakpoint = mediaSplit[1];
      const objectsFilter = this.objects.filter(({ breakpoint }) => breakpoint === mediaBreakpoint);
      matchMedia2.addEventListener("change", () => {
        this.mediaHandler(matchMedia2, objectsFilter);
      });
      this.mediaHandler(matchMedia2, objectsFilter);
    });
  }
  mediaHandler(matchMedia2, objects) {
    if (matchMedia2.matches) {
      objects.forEach((object) => {
        if (object.destination) {
          this.moveTo(object.place, object.element, object.destination);
        }
      });
    } else {
      objects.forEach(({ parent, element, index: index2 }) => {
        if (element.classList.contains(this.daClassname)) {
          this.moveBack(parent, element, index2);
        }
      });
    }
  }
  moveTo(place, element, destination) {
    element.classList.add(this.daClassname);
    const index2 = place === "last" || place === "first" ? place : parseInt(place, 10);
    if (index2 === "last" || index2 >= destination.children.length) {
      destination.append(element);
    } else if (index2 === "first") {
      destination.prepend(element);
    } else {
      destination.children[index2].before(element);
    }
  }
  moveBack(parent, element, index2) {
    element.classList.remove(this.daClassname);
    if (parent.children[index2] !== void 0) {
      parent.children[index2].before(element);
    } else {
      parent.append(element);
    }
  }
  indexInParent(parent, element) {
    return [...parent.children].indexOf(element);
  }
  arraySort(arr) {
    if (this.type === "min") {
      arr.sort((a2, b2) => {
        if (a2.breakpoint === b2.breakpoint) {
          if (a2.place === b2.place) {
            return 0;
          }
          if (a2.place === "first" || b2.place === "last") {
            return -1;
          }
          if (a2.place === "last" || b2.place === "first") {
            return 1;
          }
          return 0;
        }
        return a2.breakpoint - b2.breakpoint;
      });
    } else {
      arr.sort((a2, b2) => {
        if (a2.breakpoint === b2.breakpoint) {
          if (a2.place === b2.place) {
            return 0;
          }
          if (a2.place === "first" || b2.place === "last") {
            return 1;
          }
          if (a2.place === "last" || b2.place === "first") {
            return -1;
          }
          return 0;
        }
        return b2.breakpoint - a2.breakpoint;
      });
      return;
    }
  }
}
if (document.querySelector("[data-fls-dynamic]")) {
  window.addEventListener("load", () => window.flsDynamic = new DynamicAdapt());
}
function formRating() {
  const ratings = document.querySelectorAll("[data-fls-rating]");
  if (ratings) {
    ratings.forEach((rating) => {
      const ratingValue = +rating.dataset.flsRatingValue;
      const ratingSize = +rating.dataset.flsRatingSize ? +rating.dataset.flsRatingSize : 5;
      formRatingInit(rating, ratingSize);
      ratingValue ? formRatingSet(rating, ratingValue) : null;
      document.addEventListener("click", formRatingAction);
    });
  }
  function formRatingAction(e2) {
    const targetElement = e2.target;
    if (targetElement.closest(".rating__input")) {
      const currentElement = targetElement.closest(".rating__input");
      const ratingValue = +currentElement.value;
      const rating = currentElement.closest(".rating");
      const ratingSet = rating.dataset.flsRating === "set";
      ratingSet ? formRatingGet(rating, ratingValue) : null;
    }
  }
  function formRatingInit(rating, ratingSize) {
    let ratingItems = ``;
    for (let index2 = 0; index2 < ratingSize; index2++) {
      index2 === 0 ? ratingItems += `<div class="rating__items">` : null;
      ratingItems += `
				<label class="rating__item">
					<input class="rating__input" type="radio" name="rating" value="${index2 + 1}">
				</label>`;
      index2 === ratingSize ? ratingItems += `</div">` : null;
    }
    rating.insertAdjacentHTML("beforeend", ratingItems);
  }
  function formRatingGet(rating, ratingValue) {
    const resultRating = ratingValue;
    formRatingSet(rating, resultRating);
  }
  function formRatingSet(rating, value) {
    const ratingItems = rating.querySelectorAll(".rating__item");
    const resultFullItems = parseInt(value);
    const resultPartItem = value - resultFullItems;
    rating.hasAttribute("data-rating-title") ? rating.title = value : null;
    ratingItems.forEach((ratingItem, index2) => {
      ratingItem.classList.remove("rating__item--active");
      ratingItem.querySelector("span") ? ratingItems[index2].querySelector("span").remove() : null;
      if (index2 <= resultFullItems - 1) {
        ratingItem.classList.add("rating__item--active");
      }
      if (index2 === resultFullItems && resultPartItem) {
        ratingItem.insertAdjacentHTML(
          "beforeend",
          `<span style="width:${resultPartItem * 100}%"></span>`
        );
      }
    });
  }
}
document.querySelector("[data-fls-rating]") ? window.addEventListener("load", formRating) : null;
var PipsMode;
(function(PipsMode2) {
  PipsMode2["Range"] = "range";
  PipsMode2["Steps"] = "steps";
  PipsMode2["Positions"] = "positions";
  PipsMode2["Count"] = "count";
  PipsMode2["Values"] = "values";
})(PipsMode || (PipsMode = {}));
var PipsType;
(function(PipsType2) {
  PipsType2[PipsType2["None"] = -1] = "None";
  PipsType2[PipsType2["NoValue"] = 0] = "NoValue";
  PipsType2[PipsType2["LargeValue"] = 1] = "LargeValue";
  PipsType2[PipsType2["SmallValue"] = 2] = "SmallValue";
})(PipsType || (PipsType = {}));
function isValidFormatter(entry) {
  return isValidPartialFormatter(entry) && typeof entry.from === "function";
}
function isValidPartialFormatter(entry) {
  return typeof entry === "object" && typeof entry.to === "function";
}
function removeElement(el) {
  el.parentElement.removeChild(el);
}
function isSet(value) {
  return value !== null && value !== void 0;
}
function preventDefault(e2) {
  e2.preventDefault();
}
function unique(array) {
  return array.filter(function(a2) {
    return !this[a2] ? this[a2] = true : false;
  }, {});
}
function closest(value, to) {
  return Math.round(value / to) * to;
}
function offset(elem, orientation) {
  var rect = elem.getBoundingClientRect();
  var doc = elem.ownerDocument;
  var docElem = doc.documentElement;
  var pageOffset = getPageOffset(doc);
  if (/webkit.*Chrome.*Mobile/i.test(navigator.userAgent)) {
    pageOffset.x = 0;
  }
  return orientation ? rect.top + pageOffset.y - docElem.clientTop : rect.left + pageOffset.x - docElem.clientLeft;
}
function isNumeric(a2) {
  return typeof a2 === "number" && !isNaN(a2) && isFinite(a2);
}
function addClassFor(element, className, duration) {
  if (duration > 0) {
    addClass(element, className);
    setTimeout(function() {
      removeClass(element, className);
    }, duration);
  }
}
function limit(a2) {
  return Math.max(Math.min(a2, 100), 0);
}
function asArray(a2) {
  return Array.isArray(a2) ? a2 : [a2];
}
function countDecimals(numStr) {
  numStr = String(numStr);
  var pieces = numStr.split(".");
  return pieces.length > 1 ? pieces[1].length : 0;
}
function addClass(el, className) {
  if (el.classList && !/\s/.test(className)) {
    el.classList.add(className);
  } else {
    el.className += " " + className;
  }
}
function removeClass(el, className) {
  if (el.classList && !/\s/.test(className)) {
    el.classList.remove(className);
  } else {
    el.className = el.className.replace(new RegExp("(^|\\b)" + className.split(" ").join("|") + "(\\b|$)", "gi"), " ");
  }
}
function hasClass(el, className) {
  return el.classList ? el.classList.contains(className) : new RegExp("\\b" + className + "\\b").test(el.className);
}
function getPageOffset(doc) {
  var supportPageOffset = window.pageXOffset !== void 0;
  var isCSS1Compat = (doc.compatMode || "") === "CSS1Compat";
  var x2 = supportPageOffset ? window.pageXOffset : isCSS1Compat ? doc.documentElement.scrollLeft : doc.body.scrollLeft;
  var y2 = supportPageOffset ? window.pageYOffset : isCSS1Compat ? doc.documentElement.scrollTop : doc.body.scrollTop;
  return {
    x: x2,
    y: y2
  };
}
function getActions() {
  return window.navigator.pointerEnabled ? {
    start: "pointerdown",
    move: "pointermove",
    end: "pointerup"
  } : window.navigator.msPointerEnabled ? {
    start: "MSPointerDown",
    move: "MSPointerMove",
    end: "MSPointerUp"
  } : {
    start: "mousedown touchstart",
    move: "mousemove touchmove",
    end: "mouseup touchend"
  };
}
function getSupportsPassive() {
  var supportsPassive = false;
  try {
    var opts = Object.defineProperty({}, "passive", {
      get: function() {
        supportsPassive = true;
      }
    });
    window.addEventListener("test", null, opts);
  } catch (e2) {
  }
  return supportsPassive;
}
function getSupportsTouchActionNone() {
  return window.CSS && CSS.supports && CSS.supports("touch-action", "none");
}
function subRangeRatio(pa, pb) {
  return 100 / (pb - pa);
}
function fromPercentage(range, value, startRange) {
  return value * 100 / (range[startRange + 1] - range[startRange]);
}
function toPercentage(range, value) {
  return fromPercentage(range, range[0] < 0 ? value + Math.abs(range[0]) : value - range[0], 0);
}
function isPercentage(range, value) {
  return value * (range[1] - range[0]) / 100 + range[0];
}
function getJ(value, arr) {
  var j2 = 1;
  while (value >= arr[j2]) {
    j2 += 1;
  }
  return j2;
}
function toStepping(xVal, xPct, value) {
  if (value >= xVal.slice(-1)[0]) {
    return 100;
  }
  var j2 = getJ(value, xVal);
  var va = xVal[j2 - 1];
  var vb = xVal[j2];
  var pa = xPct[j2 - 1];
  var pb = xPct[j2];
  return pa + toPercentage([va, vb], value) / subRangeRatio(pa, pb);
}
function fromStepping(xVal, xPct, value) {
  if (value >= 100) {
    return xVal.slice(-1)[0];
  }
  var j2 = getJ(value, xPct);
  var va = xVal[j2 - 1];
  var vb = xVal[j2];
  var pa = xPct[j2 - 1];
  var pb = xPct[j2];
  return isPercentage([va, vb], (value - pa) * subRangeRatio(pa, pb));
}
function getStep(xPct, xSteps, snap, value) {
  if (value === 100) {
    return value;
  }
  var j2 = getJ(value, xPct);
  var a2 = xPct[j2 - 1];
  var b2 = xPct[j2];
  if (snap) {
    if (value - a2 > (b2 - a2) / 2) {
      return b2;
    }
    return a2;
  }
  if (!xSteps[j2 - 1]) {
    return value;
  }
  return xPct[j2 - 1] + closest(value - xPct[j2 - 1], xSteps[j2 - 1]);
}
var Spectrum = (
  /** @class */
  (function() {
    function Spectrum2(entry, snap, singleStep) {
      this.xPct = [];
      this.xVal = [];
      this.xSteps = [];
      this.xNumSteps = [];
      this.xHighestCompleteStep = [];
      this.xSteps = [singleStep || false];
      this.xNumSteps = [false];
      this.snap = snap;
      var index2;
      var ordered = [];
      Object.keys(entry).forEach(function(index3) {
        ordered.push([asArray(entry[index3]), index3]);
      });
      ordered.sort(function(a2, b2) {
        return a2[0][0] - b2[0][0];
      });
      for (index2 = 0; index2 < ordered.length; index2++) {
        this.handleEntryPoint(ordered[index2][1], ordered[index2][0]);
      }
      this.xNumSteps = this.xSteps.slice(0);
      for (index2 = 0; index2 < this.xNumSteps.length; index2++) {
        this.handleStepPoint(index2, this.xNumSteps[index2]);
      }
    }
    Spectrum2.prototype.getDistance = function(value) {
      var distances = [];
      for (var index2 = 0; index2 < this.xNumSteps.length - 1; index2++) {
        distances[index2] = fromPercentage(this.xVal, value, index2);
      }
      return distances;
    };
    Spectrum2.prototype.getAbsoluteDistance = function(value, distances, direction) {
      var xPct_index = 0;
      if (value < this.xPct[this.xPct.length - 1]) {
        while (value > this.xPct[xPct_index + 1]) {
          xPct_index++;
        }
      } else if (value === this.xPct[this.xPct.length - 1]) {
        xPct_index = this.xPct.length - 2;
      }
      if (!direction && value === this.xPct[xPct_index + 1]) {
        xPct_index++;
      }
      if (distances === null) {
        distances = [];
      }
      var start_factor;
      var rest_factor = 1;
      var rest_rel_distance = distances[xPct_index];
      var range_pct = 0;
      var rel_range_distance = 0;
      var abs_distance_counter = 0;
      var range_counter = 0;
      if (direction) {
        start_factor = (value - this.xPct[xPct_index]) / (this.xPct[xPct_index + 1] - this.xPct[xPct_index]);
      } else {
        start_factor = (this.xPct[xPct_index + 1] - value) / (this.xPct[xPct_index + 1] - this.xPct[xPct_index]);
      }
      while (rest_rel_distance > 0) {
        range_pct = this.xPct[xPct_index + 1 + range_counter] - this.xPct[xPct_index + range_counter];
        if (distances[xPct_index + range_counter] * rest_factor + 100 - start_factor * 100 > 100) {
          rel_range_distance = range_pct * start_factor;
          rest_factor = (rest_rel_distance - 100 * start_factor) / distances[xPct_index + range_counter];
          start_factor = 1;
        } else {
          rel_range_distance = distances[xPct_index + range_counter] * range_pct / 100 * rest_factor;
          rest_factor = 0;
        }
        if (direction) {
          abs_distance_counter = abs_distance_counter - rel_range_distance;
          if (this.xPct.length + range_counter >= 1) {
            range_counter--;
          }
        } else {
          abs_distance_counter = abs_distance_counter + rel_range_distance;
          if (this.xPct.length - range_counter >= 1) {
            range_counter++;
          }
        }
        rest_rel_distance = distances[xPct_index + range_counter] * rest_factor;
      }
      return value + abs_distance_counter;
    };
    Spectrum2.prototype.toStepping = function(value) {
      value = toStepping(this.xVal, this.xPct, value);
      return value;
    };
    Spectrum2.prototype.fromStepping = function(value) {
      return fromStepping(this.xVal, this.xPct, value);
    };
    Spectrum2.prototype.getStep = function(value) {
      value = getStep(this.xPct, this.xSteps, this.snap, value);
      return value;
    };
    Spectrum2.prototype.getDefaultStep = function(value, isDown, size) {
      var j2 = getJ(value, this.xPct);
      if (value === 100 || isDown && value === this.xPct[j2 - 1]) {
        j2 = Math.max(j2 - 1, 1);
      }
      return (this.xVal[j2] - this.xVal[j2 - 1]) / size;
    };
    Spectrum2.prototype.getNearbySteps = function(value) {
      var j2 = getJ(value, this.xPct);
      return {
        stepBefore: {
          startValue: this.xVal[j2 - 2],
          step: this.xNumSteps[j2 - 2],
          highestStep: this.xHighestCompleteStep[j2 - 2]
        },
        thisStep: {
          startValue: this.xVal[j2 - 1],
          step: this.xNumSteps[j2 - 1],
          highestStep: this.xHighestCompleteStep[j2 - 1]
        },
        stepAfter: {
          startValue: this.xVal[j2],
          step: this.xNumSteps[j2],
          highestStep: this.xHighestCompleteStep[j2]
        }
      };
    };
    Spectrum2.prototype.countStepDecimals = function() {
      var stepDecimals = this.xNumSteps.map(countDecimals);
      return Math.max.apply(null, stepDecimals);
    };
    Spectrum2.prototype.hasNoSize = function() {
      return this.xVal[0] === this.xVal[this.xVal.length - 1];
    };
    Spectrum2.prototype.convert = function(value) {
      return this.getStep(this.toStepping(value));
    };
    Spectrum2.prototype.handleEntryPoint = function(index2, value) {
      var percentage;
      if (index2 === "min") {
        percentage = 0;
      } else if (index2 === "max") {
        percentage = 100;
      } else {
        percentage = parseFloat(index2);
      }
      if (!isNumeric(percentage) || !isNumeric(value[0])) {
        throw new Error("noUiSlider: 'range' value isn't numeric.");
      }
      this.xPct.push(percentage);
      this.xVal.push(value[0]);
      var value1 = Number(value[1]);
      if (!percentage) {
        if (!isNaN(value1)) {
          this.xSteps[0] = value1;
        }
      } else {
        this.xSteps.push(isNaN(value1) ? false : value1);
      }
      this.xHighestCompleteStep.push(0);
    };
    Spectrum2.prototype.handleStepPoint = function(i2, n2) {
      if (!n2) {
        return;
      }
      if (this.xVal[i2] === this.xVal[i2 + 1]) {
        this.xSteps[i2] = this.xHighestCompleteStep[i2] = this.xVal[i2];
        return;
      }
      this.xSteps[i2] = fromPercentage([this.xVal[i2], this.xVal[i2 + 1]], n2, 0) / subRangeRatio(this.xPct[i2], this.xPct[i2 + 1]);
      var totalSteps = (this.xVal[i2 + 1] - this.xVal[i2]) / this.xNumSteps[i2];
      var highestStep = Math.ceil(Number(totalSteps.toFixed(3)) - 1);
      var step = this.xVal[i2] + this.xNumSteps[i2] * highestStep;
      this.xHighestCompleteStep[i2] = step;
    };
    return Spectrum2;
  })()
);
var defaultFormatter = {
  to: function(value) {
    return value === void 0 ? "" : value.toFixed(2);
  },
  from: Number
};
var cssClasses = {
  target: "target",
  base: "base",
  origin: "origin",
  handle: "handle",
  handleLower: "handle-lower",
  handleUpper: "handle-upper",
  touchArea: "touch-area",
  horizontal: "horizontal",
  vertical: "vertical",
  background: "background",
  connect: "connect",
  connects: "connects",
  ltr: "ltr",
  rtl: "rtl",
  textDirectionLtr: "txt-dir-ltr",
  textDirectionRtl: "txt-dir-rtl",
  draggable: "draggable",
  drag: "state-drag",
  tap: "state-tap",
  active: "active",
  tooltip: "tooltip",
  pips: "pips",
  pipsHorizontal: "pips-horizontal",
  pipsVertical: "pips-vertical",
  marker: "marker",
  markerHorizontal: "marker-horizontal",
  markerVertical: "marker-vertical",
  markerNormal: "marker-normal",
  markerLarge: "marker-large",
  markerSub: "marker-sub",
  value: "value",
  valueHorizontal: "value-horizontal",
  valueVertical: "value-vertical",
  valueNormal: "value-normal",
  valueLarge: "value-large",
  valueSub: "value-sub"
};
var INTERNAL_EVENT_NS = {
  tooltips: ".__tooltips",
  aria: ".__aria"
};
function testStep(parsed, entry) {
  if (!isNumeric(entry)) {
    throw new Error("noUiSlider: 'step' is not numeric.");
  }
  parsed.singleStep = entry;
}
function testKeyboardPageMultiplier(parsed, entry) {
  if (!isNumeric(entry)) {
    throw new Error("noUiSlider: 'keyboardPageMultiplier' is not numeric.");
  }
  parsed.keyboardPageMultiplier = entry;
}
function testKeyboardMultiplier(parsed, entry) {
  if (!isNumeric(entry)) {
    throw new Error("noUiSlider: 'keyboardMultiplier' is not numeric.");
  }
  parsed.keyboardMultiplier = entry;
}
function testKeyboardDefaultStep(parsed, entry) {
  if (!isNumeric(entry)) {
    throw new Error("noUiSlider: 'keyboardDefaultStep' is not numeric.");
  }
  parsed.keyboardDefaultStep = entry;
}
function testRange(parsed, entry) {
  if (typeof entry !== "object" || Array.isArray(entry)) {
    throw new Error("noUiSlider: 'range' is not an object.");
  }
  if (entry.min === void 0 || entry.max === void 0) {
    throw new Error("noUiSlider: Missing 'min' or 'max' in 'range'.");
  }
  parsed.spectrum = new Spectrum(entry, parsed.snap || false, parsed.singleStep);
}
function testStart(parsed, entry) {
  entry = asArray(entry);
  if (!Array.isArray(entry) || !entry.length) {
    throw new Error("noUiSlider: 'start' option is incorrect.");
  }
  parsed.handles = entry.length;
  parsed.start = entry;
}
function testSnap(parsed, entry) {
  if (typeof entry !== "boolean") {
    throw new Error("noUiSlider: 'snap' option must be a boolean.");
  }
  parsed.snap = entry;
}
function testAnimate(parsed, entry) {
  if (typeof entry !== "boolean") {
    throw new Error("noUiSlider: 'animate' option must be a boolean.");
  }
  parsed.animate = entry;
}
function testAnimationDuration(parsed, entry) {
  if (typeof entry !== "number") {
    throw new Error("noUiSlider: 'animationDuration' option must be a number.");
  }
  parsed.animationDuration = entry;
}
function testConnect(parsed, entry) {
  var connect = [false];
  var i2;
  if (entry === "lower") {
    entry = [true, false];
  } else if (entry === "upper") {
    entry = [false, true];
  }
  if (entry === true || entry === false) {
    for (i2 = 1; i2 < parsed.handles; i2++) {
      connect.push(entry);
    }
    connect.push(false);
  } else if (!Array.isArray(entry) || !entry.length || entry.length !== parsed.handles + 1) {
    throw new Error("noUiSlider: 'connect' option doesn't match handle count.");
  } else {
    connect = entry;
  }
  parsed.connect = connect;
}
function testOrientation(parsed, entry) {
  switch (entry) {
    case "horizontal":
      parsed.ort = 0;
      break;
    case "vertical":
      parsed.ort = 1;
      break;
    default:
      throw new Error("noUiSlider: 'orientation' option is invalid.");
  }
}
function testMargin(parsed, entry) {
  if (!isNumeric(entry)) {
    throw new Error("noUiSlider: 'margin' option must be numeric.");
  }
  if (entry === 0) {
    return;
  }
  parsed.margin = parsed.spectrum.getDistance(entry);
}
function testLimit(parsed, entry) {
  if (!isNumeric(entry)) {
    throw new Error("noUiSlider: 'limit' option must be numeric.");
  }
  parsed.limit = parsed.spectrum.getDistance(entry);
  if (!parsed.limit || parsed.handles < 2) {
    throw new Error("noUiSlider: 'limit' option is only supported on linear sliders with 2 or more handles.");
  }
}
function testPadding(parsed, entry) {
  var index2;
  if (!isNumeric(entry) && !Array.isArray(entry)) {
    throw new Error("noUiSlider: 'padding' option must be numeric or array of exactly 2 numbers.");
  }
  if (Array.isArray(entry) && !(entry.length === 2 || isNumeric(entry[0]) || isNumeric(entry[1]))) {
    throw new Error("noUiSlider: 'padding' option must be numeric or array of exactly 2 numbers.");
  }
  if (entry === 0) {
    return;
  }
  if (!Array.isArray(entry)) {
    entry = [entry, entry];
  }
  parsed.padding = [parsed.spectrum.getDistance(entry[0]), parsed.spectrum.getDistance(entry[1])];
  for (index2 = 0; index2 < parsed.spectrum.xNumSteps.length - 1; index2++) {
    if (parsed.padding[0][index2] < 0 || parsed.padding[1][index2] < 0) {
      throw new Error("noUiSlider: 'padding' option must be a positive number(s).");
    }
  }
  var totalPadding = entry[0] + entry[1];
  var firstValue = parsed.spectrum.xVal[0];
  var lastValue = parsed.spectrum.xVal[parsed.spectrum.xVal.length - 1];
  if (totalPadding / (lastValue - firstValue) > 1) {
    throw new Error("noUiSlider: 'padding' option must not exceed 100% of the range.");
  }
}
function testDirection(parsed, entry) {
  switch (entry) {
    case "ltr":
      parsed.dir = 0;
      break;
    case "rtl":
      parsed.dir = 1;
      break;
    default:
      throw new Error("noUiSlider: 'direction' option was not recognized.");
  }
}
function testBehaviour(parsed, entry) {
  if (typeof entry !== "string") {
    throw new Error("noUiSlider: 'behaviour' must be a string containing options.");
  }
  var tap = entry.indexOf("tap") >= 0;
  var drag = entry.indexOf("drag") >= 0;
  var fixed = entry.indexOf("fixed") >= 0;
  var snap = entry.indexOf("snap") >= 0;
  var hover = entry.indexOf("hover") >= 0;
  var unconstrained = entry.indexOf("unconstrained") >= 0;
  var invertConnects = entry.indexOf("invert-connects") >= 0;
  var dragAll = entry.indexOf("drag-all") >= 0;
  var smoothSteps = entry.indexOf("smooth-steps") >= 0;
  if (fixed) {
    if (parsed.handles !== 2) {
      throw new Error("noUiSlider: 'fixed' behaviour must be used with 2 handles");
    }
    testMargin(parsed, parsed.start[1] - parsed.start[0]);
  }
  if (invertConnects && parsed.handles !== 2) {
    throw new Error("noUiSlider: 'invert-connects' behaviour must be used with 2 handles");
  }
  if (unconstrained && (parsed.margin || parsed.limit)) {
    throw new Error("noUiSlider: 'unconstrained' behaviour cannot be used with margin or limit");
  }
  parsed.events = {
    tap: tap || snap,
    drag,
    dragAll,
    smoothSteps,
    fixed,
    snap,
    hover,
    unconstrained,
    invertConnects
  };
}
function testTooltips(parsed, entry) {
  if (entry === false) {
    return;
  }
  if (entry === true || isValidPartialFormatter(entry)) {
    parsed.tooltips = [];
    for (var i2 = 0; i2 < parsed.handles; i2++) {
      parsed.tooltips.push(entry);
    }
  } else {
    entry = asArray(entry);
    if (entry.length !== parsed.handles) {
      throw new Error("noUiSlider: must pass a formatter for all handles.");
    }
    entry.forEach(function(formatter) {
      if (typeof formatter !== "boolean" && !isValidPartialFormatter(formatter)) {
        throw new Error("noUiSlider: 'tooltips' must be passed a formatter or 'false'.");
      }
    });
    parsed.tooltips = entry;
  }
}
function testHandleAttributes(parsed, entry) {
  if (entry.length !== parsed.handles) {
    throw new Error("noUiSlider: must pass a attributes for all handles.");
  }
  parsed.handleAttributes = entry;
}
function testAriaFormat(parsed, entry) {
  if (!isValidPartialFormatter(entry)) {
    throw new Error("noUiSlider: 'ariaFormat' requires 'to' method.");
  }
  parsed.ariaFormat = entry;
}
function testFormat(parsed, entry) {
  if (!isValidFormatter(entry)) {
    throw new Error("noUiSlider: 'format' requires 'to' and 'from' methods.");
  }
  parsed.format = entry;
}
function testKeyboardSupport(parsed, entry) {
  if (typeof entry !== "boolean") {
    throw new Error("noUiSlider: 'keyboardSupport' option must be a boolean.");
  }
  parsed.keyboardSupport = entry;
}
function testDocumentElement(parsed, entry) {
  parsed.documentElement = entry;
}
function testCssPrefix(parsed, entry) {
  if (typeof entry !== "string" && entry !== false) {
    throw new Error("noUiSlider: 'cssPrefix' must be a string or `false`.");
  }
  parsed.cssPrefix = entry;
}
function testCssClasses(parsed, entry) {
  if (typeof entry !== "object") {
    throw new Error("noUiSlider: 'cssClasses' must be an object.");
  }
  if (typeof parsed.cssPrefix === "string") {
    parsed.cssClasses = {};
    Object.keys(entry).forEach(function(key) {
      parsed.cssClasses[key] = parsed.cssPrefix + entry[key];
    });
  } else {
    parsed.cssClasses = entry;
  }
}
function testOptions(options) {
  var parsed = {
    margin: null,
    limit: null,
    padding: null,
    animate: true,
    animationDuration: 300,
    ariaFormat: defaultFormatter,
    format: defaultFormatter
  };
  var tests = {
    step: { r: false, t: testStep },
    keyboardPageMultiplier: { r: false, t: testKeyboardPageMultiplier },
    keyboardMultiplier: { r: false, t: testKeyboardMultiplier },
    keyboardDefaultStep: { r: false, t: testKeyboardDefaultStep },
    start: { r: true, t: testStart },
    connect: { r: true, t: testConnect },
    direction: { r: true, t: testDirection },
    snap: { r: false, t: testSnap },
    animate: { r: false, t: testAnimate },
    animationDuration: { r: false, t: testAnimationDuration },
    range: { r: true, t: testRange },
    orientation: { r: false, t: testOrientation },
    margin: { r: false, t: testMargin },
    limit: { r: false, t: testLimit },
    padding: { r: false, t: testPadding },
    behaviour: { r: true, t: testBehaviour },
    ariaFormat: { r: false, t: testAriaFormat },
    format: { r: false, t: testFormat },
    tooltips: { r: false, t: testTooltips },
    keyboardSupport: { r: true, t: testKeyboardSupport },
    documentElement: { r: false, t: testDocumentElement },
    cssPrefix: { r: true, t: testCssPrefix },
    cssClasses: { r: true, t: testCssClasses },
    handleAttributes: { r: false, t: testHandleAttributes }
  };
  var defaults2 = {
    connect: false,
    direction: "ltr",
    behaviour: "tap",
    orientation: "horizontal",
    keyboardSupport: true,
    cssPrefix: "noUi-",
    cssClasses,
    keyboardPageMultiplier: 5,
    keyboardMultiplier: 1,
    keyboardDefaultStep: 10
  };
  if (options.format && !options.ariaFormat) {
    options.ariaFormat = options.format;
  }
  Object.keys(tests).forEach(function(name) {
    if (!isSet(options[name]) && defaults2[name] === void 0) {
      if (tests[name].r) {
        throw new Error("noUiSlider: '" + name + "' is required.");
      }
      return;
    }
    tests[name].t(parsed, !isSet(options[name]) ? defaults2[name] : options[name]);
  });
  parsed.pips = options.pips;
  var d2 = document.createElement("div");
  var msPrefix = d2.style.msTransform !== void 0;
  var noPrefix = d2.style.transform !== void 0;
  parsed.transformRule = noPrefix ? "transform" : msPrefix ? "msTransform" : "webkitTransform";
  var styles = [
    ["left", "top"],
    ["right", "bottom"]
  ];
  parsed.style = styles[parsed.dir][parsed.ort];
  return parsed;
}
function scope(target, options, originalOptions) {
  var actions = getActions();
  var supportsTouchActionNone = getSupportsTouchActionNone();
  var supportsPassive = supportsTouchActionNone && getSupportsPassive();
  var scope_Target = target;
  var scope_Base;
  var scope_ConnectBase;
  var scope_Handles;
  var scope_Connects;
  var scope_Pips;
  var scope_Tooltips;
  var scope_Spectrum = options.spectrum;
  var scope_Values = [];
  var scope_Locations = [];
  var scope_HandleNumbers = [];
  var scope_ActiveHandlesCount = 0;
  var scope_Events = {};
  var scope_ConnectsInverted = false;
  var scope_Document = target.ownerDocument;
  var scope_DocumentElement = options.documentElement || scope_Document.documentElement;
  var scope_Body = scope_Document.body;
  var scope_DirOffset = scope_Document.dir === "rtl" || options.ort === 1 ? 0 : 100;
  function addNodeTo(addTarget, className) {
    var div = scope_Document.createElement("div");
    if (className) {
      addClass(div, className);
    }
    addTarget.appendChild(div);
    return div;
  }
  function addOrigin(base, handleNumber) {
    var origin = addNodeTo(base, options.cssClasses.origin);
    var handle = addNodeTo(origin, options.cssClasses.handle);
    addNodeTo(handle, options.cssClasses.touchArea);
    handle.setAttribute("data-handle", String(handleNumber));
    if (options.keyboardSupport) {
      handle.setAttribute("tabindex", "0");
      handle.addEventListener("keydown", function(event) {
        return eventKeydown(event, handleNumber);
      });
    }
    if (options.handleAttributes !== void 0) {
      var attributes_1 = options.handleAttributes[handleNumber];
      Object.keys(attributes_1).forEach(function(attribute) {
        handle.setAttribute(attribute, attributes_1[attribute]);
      });
    }
    handle.setAttribute("role", "slider");
    handle.setAttribute("aria-orientation", options.ort ? "vertical" : "horizontal");
    if (handleNumber === 0) {
      addClass(handle, options.cssClasses.handleLower);
    } else if (handleNumber === options.handles - 1) {
      addClass(handle, options.cssClasses.handleUpper);
    }
    origin.handle = handle;
    return origin;
  }
  function addConnect(base, add) {
    if (!add) {
      return false;
    }
    return addNodeTo(base, options.cssClasses.connect);
  }
  function addElements(connectOptions, base) {
    scope_ConnectBase = addNodeTo(base, options.cssClasses.connects);
    scope_Handles = [];
    scope_Connects = [];
    scope_Connects.push(addConnect(scope_ConnectBase, connectOptions[0]));
    for (var i2 = 0; i2 < options.handles; i2++) {
      scope_Handles.push(addOrigin(base, i2));
      scope_HandleNumbers[i2] = i2;
      scope_Connects.push(addConnect(scope_ConnectBase, connectOptions[i2 + 1]));
    }
  }
  function addSlider(addTarget) {
    addClass(addTarget, options.cssClasses.target);
    if (options.dir === 0) {
      addClass(addTarget, options.cssClasses.ltr);
    } else {
      addClass(addTarget, options.cssClasses.rtl);
    }
    if (options.ort === 0) {
      addClass(addTarget, options.cssClasses.horizontal);
    } else {
      addClass(addTarget, options.cssClasses.vertical);
    }
    var textDirection = getComputedStyle(addTarget).direction;
    if (textDirection === "rtl") {
      addClass(addTarget, options.cssClasses.textDirectionRtl);
    } else {
      addClass(addTarget, options.cssClasses.textDirectionLtr);
    }
    return addNodeTo(addTarget, options.cssClasses.base);
  }
  function addTooltip(handle, handleNumber) {
    if (!options.tooltips || !options.tooltips[handleNumber]) {
      return false;
    }
    return addNodeTo(handle.firstChild, options.cssClasses.tooltip);
  }
  function isSliderDisabled() {
    return scope_Target.hasAttribute("disabled");
  }
  function isHandleDisabled(handleNumber) {
    var handleOrigin = scope_Handles[handleNumber];
    return handleOrigin.hasAttribute("disabled");
  }
  function disable(handleNumber) {
    if (handleNumber !== null && handleNumber !== void 0) {
      scope_Handles[handleNumber].setAttribute("disabled", "");
      scope_Handles[handleNumber].handle.removeAttribute("tabindex");
    } else {
      scope_Target.setAttribute("disabled", "");
      scope_Handles.forEach(function(handle) {
        handle.handle.removeAttribute("tabindex");
      });
    }
  }
  function enable(handleNumber) {
    if (handleNumber !== null && handleNumber !== void 0) {
      scope_Handles[handleNumber].removeAttribute("disabled");
      scope_Handles[handleNumber].handle.setAttribute("tabindex", "0");
    } else {
      scope_Target.removeAttribute("disabled");
      scope_Handles.forEach(function(handle) {
        handle.removeAttribute("disabled");
        handle.handle.setAttribute("tabindex", "0");
      });
    }
  }
  function removeTooltips() {
    if (scope_Tooltips) {
      removeEvent("update" + INTERNAL_EVENT_NS.tooltips);
      scope_Tooltips.forEach(function(tooltip) {
        if (tooltip) {
          removeElement(tooltip);
        }
      });
      scope_Tooltips = null;
    }
  }
  function tooltips() {
    removeTooltips();
    scope_Tooltips = scope_Handles.map(addTooltip);
    bindEvent("update" + INTERNAL_EVENT_NS.tooltips, function(values, handleNumber, unencoded) {
      if (!scope_Tooltips || !options.tooltips) {
        return;
      }
      if (scope_Tooltips[handleNumber] === false) {
        return;
      }
      var formattedValue = values[handleNumber];
      if (options.tooltips[handleNumber] !== true) {
        formattedValue = options.tooltips[handleNumber].to(unencoded[handleNumber]);
      }
      scope_Tooltips[handleNumber].innerHTML = formattedValue;
    });
  }
  function aria() {
    removeEvent("update" + INTERNAL_EVENT_NS.aria);
    bindEvent("update" + INTERNAL_EVENT_NS.aria, function(values, handleNumber, unencoded, tap, positions) {
      scope_HandleNumbers.forEach(function(index2) {
        var handle = scope_Handles[index2];
        var min = checkHandlePosition(scope_Locations, index2, 0, true, true, true);
        var max = checkHandlePosition(scope_Locations, index2, 100, true, true, true);
        var now2 = positions[index2];
        var text = String(options.ariaFormat.to(unencoded[index2]));
        min = scope_Spectrum.fromStepping(min).toFixed(1);
        max = scope_Spectrum.fromStepping(max).toFixed(1);
        now2 = scope_Spectrum.fromStepping(now2).toFixed(1);
        handle.children[0].setAttribute("aria-valuemin", min);
        handle.children[0].setAttribute("aria-valuemax", max);
        handle.children[0].setAttribute("aria-valuenow", now2);
        handle.children[0].setAttribute("aria-valuetext", text);
      });
    });
  }
  function getGroup(pips2) {
    if (pips2.mode === PipsMode.Range || pips2.mode === PipsMode.Steps) {
      return scope_Spectrum.xVal;
    }
    if (pips2.mode === PipsMode.Count) {
      if (pips2.values < 2) {
        throw new Error("noUiSlider: 'values' (>= 2) required for mode 'count'.");
      }
      var interval = pips2.values - 1;
      var spread = 100 / interval;
      var values = [];
      while (interval--) {
        values[interval] = interval * spread;
      }
      values.push(100);
      return mapToRange(values, pips2.stepped);
    }
    if (pips2.mode === PipsMode.Positions) {
      return mapToRange(pips2.values, pips2.stepped);
    }
    if (pips2.mode === PipsMode.Values) {
      if (pips2.stepped) {
        return pips2.values.map(function(value) {
          return scope_Spectrum.fromStepping(scope_Spectrum.getStep(scope_Spectrum.toStepping(value)));
        });
      }
      return pips2.values;
    }
    return [];
  }
  function mapToRange(values, stepped) {
    return values.map(function(value) {
      return scope_Spectrum.fromStepping(stepped ? scope_Spectrum.getStep(value) : value);
    });
  }
  function generateSpread(pips2) {
    function safeIncrement(value, increment) {
      return Number((value + increment).toFixed(7));
    }
    var group = getGroup(pips2);
    var indexes = {};
    var firstInRange = scope_Spectrum.xVal[0];
    var lastInRange = scope_Spectrum.xVal[scope_Spectrum.xVal.length - 1];
    var ignoreFirst = false;
    var ignoreLast = false;
    var prevPct = 0;
    group = unique(group.slice().sort(function(a2, b2) {
      return a2 - b2;
    }));
    if (group[0] !== firstInRange) {
      group.unshift(firstInRange);
      ignoreFirst = true;
    }
    if (group[group.length - 1] !== lastInRange) {
      group.push(lastInRange);
      ignoreLast = true;
    }
    group.forEach(function(current, index2) {
      var step;
      var i2;
      var q2;
      var low = current;
      var high = group[index2 + 1];
      var newPct;
      var pctDifference;
      var pctPos;
      var type;
      var steps;
      var realSteps;
      var stepSize;
      var isSteps = pips2.mode === PipsMode.Steps;
      if (isSteps) {
        step = scope_Spectrum.xNumSteps[index2];
      }
      if (!step) {
        step = high - low;
      }
      if (high === void 0) {
        high = low;
      }
      step = Math.max(step, 1e-7);
      for (i2 = low; i2 <= high; i2 = safeIncrement(i2, step)) {
        newPct = scope_Spectrum.toStepping(i2);
        pctDifference = newPct - prevPct;
        steps = pctDifference / (pips2.density || 1);
        realSteps = Math.round(steps);
        stepSize = pctDifference / realSteps;
        for (q2 = 1; q2 <= realSteps; q2 += 1) {
          pctPos = prevPct + q2 * stepSize;
          indexes[pctPos.toFixed(5)] = [scope_Spectrum.fromStepping(pctPos), 0];
        }
        type = group.indexOf(i2) > -1 ? PipsType.LargeValue : isSteps ? PipsType.SmallValue : PipsType.NoValue;
        if (!index2 && ignoreFirst && i2 !== high) {
          type = 0;
        }
        if (!(i2 === high && ignoreLast)) {
          indexes[newPct.toFixed(5)] = [i2, type];
        }
        prevPct = newPct;
      }
    });
    return indexes;
  }
  function addMarking(spread, filterFunc, formatter) {
    var _a, _b;
    var element = scope_Document.createElement("div");
    var valueSizeClasses = (_a = {}, _a[PipsType.None] = "", _a[PipsType.NoValue] = options.cssClasses.valueNormal, _a[PipsType.LargeValue] = options.cssClasses.valueLarge, _a[PipsType.SmallValue] = options.cssClasses.valueSub, _a);
    var markerSizeClasses = (_b = {}, _b[PipsType.None] = "", _b[PipsType.NoValue] = options.cssClasses.markerNormal, _b[PipsType.LargeValue] = options.cssClasses.markerLarge, _b[PipsType.SmallValue] = options.cssClasses.markerSub, _b);
    var valueOrientationClasses = [options.cssClasses.valueHorizontal, options.cssClasses.valueVertical];
    var markerOrientationClasses = [options.cssClasses.markerHorizontal, options.cssClasses.markerVertical];
    addClass(element, options.cssClasses.pips);
    addClass(element, options.ort === 0 ? options.cssClasses.pipsHorizontal : options.cssClasses.pipsVertical);
    function getClasses(type, source) {
      var a2 = source === options.cssClasses.value;
      var orientationClasses = a2 ? valueOrientationClasses : markerOrientationClasses;
      var sizeClasses = a2 ? valueSizeClasses : markerSizeClasses;
      return source + " " + orientationClasses[options.ort] + " " + sizeClasses[type];
    }
    function addSpread(offset2, value, type) {
      type = filterFunc ? filterFunc(value, type) : type;
      if (type === PipsType.None) {
        return;
      }
      var node = addNodeTo(element, false);
      node.className = getClasses(type, options.cssClasses.marker);
      node.style[options.style] = offset2 + "%";
      if (type > PipsType.NoValue) {
        node = addNodeTo(element, false);
        node.className = getClasses(type, options.cssClasses.value);
        node.setAttribute("data-value", String(value));
        node.style[options.style] = offset2 + "%";
        node.innerHTML = String(formatter.to(value));
      }
    }
    Object.keys(spread).forEach(function(offset2) {
      addSpread(offset2, spread[offset2][0], spread[offset2][1]);
    });
    return element;
  }
  function removePips() {
    if (scope_Pips) {
      removeElement(scope_Pips);
      scope_Pips = null;
    }
  }
  function pips(pips2) {
    removePips();
    var spread = generateSpread(pips2);
    var filter = pips2.filter;
    var format = pips2.format || {
      to: function(value) {
        return String(Math.round(value));
      }
    };
    scope_Pips = scope_Target.appendChild(addMarking(spread, filter, format));
    return scope_Pips;
  }
  function baseSize() {
    var rect = scope_Base.getBoundingClientRect();
    var alt = "offset" + ["Width", "Height"][options.ort];
    return options.ort === 0 ? rect.width || scope_Base[alt] : rect.height || scope_Base[alt];
  }
  function attachEvent(events2, element, callback, data) {
    var method = function(event) {
      var e2 = fixEvent(event, data.pageOffset, data.target || element);
      if (!e2) {
        return false;
      }
      if (isSliderDisabled() && !data.doNotReject) {
        return false;
      }
      if (hasClass(scope_Target, options.cssClasses.tap) && !data.doNotReject) {
        return false;
      }
      if (events2 === actions.start && e2.buttons !== void 0 && e2.buttons > 1) {
        return false;
      }
      if (data.hover && e2.buttons) {
        return false;
      }
      if (!supportsPassive) {
        e2.preventDefault();
      }
      e2.calcPoint = e2.points[options.ort];
      callback(e2, data);
      return;
    };
    var methods = [];
    events2.split(" ").forEach(function(eventName) {
      element.addEventListener(eventName, method, supportsPassive ? { passive: true } : false);
      methods.push([eventName, method]);
    });
    return methods;
  }
  function fixEvent(e2, pageOffset, eventTarget) {
    var touch = e2.type.indexOf("touch") === 0;
    var mouse = e2.type.indexOf("mouse") === 0;
    var pointer = e2.type.indexOf("pointer") === 0;
    var x2 = 0;
    var y2 = 0;
    if (e2.type.indexOf("MSPointer") === 0) {
      pointer = true;
    }
    if (e2.type === "mousedown" && !e2.buttons && !e2.touches) {
      return false;
    }
    if (touch) {
      var isTouchOnTarget = function(checkTouch) {
        var target2 = checkTouch.target;
        return target2 === eventTarget || eventTarget.contains(target2) || e2.composed && e2.composedPath().shift() === eventTarget;
      };
      if (e2.type === "touchstart") {
        var targetTouches = Array.prototype.filter.call(e2.touches, isTouchOnTarget);
        if (targetTouches.length > 1) {
          return false;
        }
        x2 = targetTouches[0].pageX;
        y2 = targetTouches[0].pageY;
      } else {
        var targetTouch = Array.prototype.find.call(e2.changedTouches, isTouchOnTarget);
        if (!targetTouch) {
          return false;
        }
        x2 = targetTouch.pageX;
        y2 = targetTouch.pageY;
      }
    }
    pageOffset = pageOffset || getPageOffset(scope_Document);
    if (mouse || pointer) {
      x2 = e2.clientX + pageOffset.x;
      y2 = e2.clientY + pageOffset.y;
    }
    e2.pageOffset = pageOffset;
    e2.points = [x2, y2];
    e2.cursor = mouse || pointer;
    return e2;
  }
  function calcPointToPercentage(calcPoint) {
    var location2 = calcPoint - offset(scope_Base, options.ort);
    var proposal = location2 * 100 / baseSize();
    proposal = limit(proposal);
    return options.dir ? 100 - proposal : proposal;
  }
  function getClosestHandle(clickedPosition) {
    var smallestDifference = 100;
    var handleNumber = false;
    scope_Handles.forEach(function(handle, index2) {
      if (isHandleDisabled(index2)) {
        return;
      }
      var handlePosition = scope_Locations[index2];
      var differenceWithThisHandle = Math.abs(handlePosition - clickedPosition);
      var clickAtEdge = differenceWithThisHandle === 100 && smallestDifference === 100;
      var isCloser = differenceWithThisHandle < smallestDifference;
      var isCloserAfter = differenceWithThisHandle <= smallestDifference && clickedPosition > handlePosition;
      if (isCloser || isCloserAfter || clickAtEdge) {
        handleNumber = index2;
        smallestDifference = differenceWithThisHandle;
      }
    });
    return handleNumber;
  }
  function documentLeave(event, data) {
    if (event.type === "mouseout" && event.target.nodeName === "HTML" && event.relatedTarget === null) {
      eventEnd(event, data);
    }
  }
  function eventMove(event, data) {
    if (navigator.appVersion.indexOf("MSIE 9") === -1 && event.buttons === 0 && data.buttonsProperty !== 0) {
      return eventEnd(event, data);
    }
    var movement = (options.dir ? -1 : 1) * (event.calcPoint - data.startCalcPoint);
    var proposal = movement * 100 / data.baseSize;
    moveHandles(movement > 0, proposal, data.locations, data.handleNumbers, data.connect);
  }
  function eventEnd(event, data) {
    if (data.handle) {
      removeClass(data.handle, options.cssClasses.active);
      scope_ActiveHandlesCount -= 1;
    }
    data.listeners.forEach(function(c2) {
      scope_DocumentElement.removeEventListener(c2[0], c2[1]);
    });
    if (scope_ActiveHandlesCount === 0) {
      removeClass(scope_Target, options.cssClasses.drag);
      setZindex();
      if (event.cursor) {
        scope_Body.style.cursor = "";
        scope_Body.removeEventListener("selectstart", preventDefault);
      }
    }
    if (options.events.smoothSteps) {
      data.handleNumbers.forEach(function(handleNumber) {
        setHandle(handleNumber, scope_Locations[handleNumber], true, true, false, false);
      });
      data.handleNumbers.forEach(function(handleNumber) {
        fireEvent("update", handleNumber);
      });
    }
    data.handleNumbers.forEach(function(handleNumber) {
      fireEvent("change", handleNumber);
      fireEvent("set", handleNumber);
      fireEvent("end", handleNumber);
    });
  }
  function eventStart(event, data) {
    if (data.handleNumbers.some(isHandleDisabled)) {
      return;
    }
    var handle;
    if (data.handleNumbers.length === 1) {
      var handleOrigin = scope_Handles[data.handleNumbers[0]];
      handle = handleOrigin.children[0];
      scope_ActiveHandlesCount += 1;
      addClass(handle, options.cssClasses.active);
    }
    event.stopPropagation();
    var listeners = [];
    var moveEvent = attachEvent(actions.move, scope_DocumentElement, eventMove, {
      // The event target has changed so we need to propagate the original one so that we keep
      // relying on it to extract target touches.
      target: event.target,
      handle,
      connect: data.connect,
      listeners,
      startCalcPoint: event.calcPoint,
      baseSize: baseSize(),
      pageOffset: event.pageOffset,
      handleNumbers: data.handleNumbers,
      buttonsProperty: event.buttons,
      locations: scope_Locations.slice()
    });
    var endEvent = attachEvent(actions.end, scope_DocumentElement, eventEnd, {
      target: event.target,
      handle,
      listeners,
      doNotReject: true,
      handleNumbers: data.handleNumbers
    });
    var outEvent = attachEvent("mouseout", scope_DocumentElement, documentLeave, {
      target: event.target,
      handle,
      listeners,
      doNotReject: true,
      handleNumbers: data.handleNumbers
    });
    listeners.push.apply(listeners, moveEvent.concat(endEvent, outEvent));
    if (event.cursor) {
      scope_Body.style.cursor = getComputedStyle(event.target).cursor;
      if (scope_Handles.length > 1) {
        addClass(scope_Target, options.cssClasses.drag);
      }
      scope_Body.addEventListener("selectstart", preventDefault, false);
    }
    data.handleNumbers.forEach(function(handleNumber) {
      fireEvent("start", handleNumber);
    });
  }
  function eventTap(event) {
    event.stopPropagation();
    var proposal = calcPointToPercentage(event.calcPoint);
    var handleNumber = getClosestHandle(proposal);
    if (handleNumber === false) {
      return;
    }
    if (!options.events.snap) {
      addClassFor(scope_Target, options.cssClasses.tap, options.animationDuration);
    }
    setHandle(handleNumber, proposal, true, true);
    setZindex();
    fireEvent("slide", handleNumber, true);
    fireEvent("update", handleNumber, true);
    if (!options.events.snap) {
      fireEvent("change", handleNumber, true);
      fireEvent("set", handleNumber, true);
    } else {
      eventStart(event, { handleNumbers: [handleNumber] });
    }
  }
  function eventHover(event) {
    var proposal = calcPointToPercentage(event.calcPoint);
    var to = scope_Spectrum.getStep(proposal);
    var value = scope_Spectrum.fromStepping(to);
    Object.keys(scope_Events).forEach(function(targetEvent) {
      if ("hover" === targetEvent.split(".")[0]) {
        scope_Events[targetEvent].forEach(function(callback) {
          callback.call(scope_Self, value);
        });
      }
    });
  }
  function eventKeydown(event, handleNumber) {
    if (isSliderDisabled() || isHandleDisabled(handleNumber)) {
      return false;
    }
    var horizontalKeys = ["Left", "Right"];
    var verticalKeys = ["Down", "Up"];
    var largeStepKeys = ["PageDown", "PageUp"];
    var edgeKeys = ["Home", "End"];
    if (options.dir && !options.ort) {
      horizontalKeys.reverse();
    } else if (options.ort && !options.dir) {
      verticalKeys.reverse();
      largeStepKeys.reverse();
    }
    var key = event.key.replace("Arrow", "");
    var isLargeDown = key === largeStepKeys[0];
    var isLargeUp = key === largeStepKeys[1];
    var isDown = key === verticalKeys[0] || key === horizontalKeys[0] || isLargeDown;
    var isUp = key === verticalKeys[1] || key === horizontalKeys[1] || isLargeUp;
    var isMin = key === edgeKeys[0];
    var isMax = key === edgeKeys[1];
    if (!isDown && !isUp && !isMin && !isMax) {
      return true;
    }
    event.preventDefault();
    var to;
    if (isUp || isDown) {
      var direction = isDown ? 0 : 1;
      var steps = getNextStepsForHandle(handleNumber);
      var step = steps[direction];
      if (step === null) {
        return false;
      }
      if (step === false) {
        step = scope_Spectrum.getDefaultStep(scope_Locations[handleNumber], isDown, options.keyboardDefaultStep);
      }
      if (isLargeUp || isLargeDown) {
        step *= options.keyboardPageMultiplier;
      } else {
        step *= options.keyboardMultiplier;
      }
      step = Math.max(step, 1e-7);
      step = (isDown ? -1 : 1) * step;
      to = scope_Values[handleNumber] + step;
    } else if (isMax) {
      to = options.spectrum.xVal[options.spectrum.xVal.length - 1];
    } else {
      to = options.spectrum.xVal[0];
    }
    setHandle(handleNumber, scope_Spectrum.toStepping(to), true, true);
    fireEvent("slide", handleNumber);
    fireEvent("update", handleNumber);
    fireEvent("change", handleNumber);
    fireEvent("set", handleNumber);
    return false;
  }
  function bindSliderEvents(behaviour) {
    if (!behaviour.fixed) {
      scope_Handles.forEach(function(handle, index2) {
        attachEvent(actions.start, handle.children[0], eventStart, {
          handleNumbers: [index2]
        });
      });
    }
    if (behaviour.tap) {
      attachEvent(actions.start, scope_Base, eventTap, {});
    }
    if (behaviour.hover) {
      attachEvent(actions.move, scope_Base, eventHover, {
        hover: true
      });
    }
    if (behaviour.drag) {
      scope_Connects.forEach(function(connect, index2) {
        if (connect === false || index2 === 0 || index2 === scope_Connects.length - 1) {
          return;
        }
        var handleBefore = scope_Handles[index2 - 1];
        var handleAfter = scope_Handles[index2];
        var eventHolders = [connect];
        var handlesToDrag = [handleBefore, handleAfter];
        var handleNumbersToDrag = [index2 - 1, index2];
        addClass(connect, options.cssClasses.draggable);
        if (behaviour.fixed) {
          eventHolders.push(handleBefore.children[0]);
          eventHolders.push(handleAfter.children[0]);
        }
        if (behaviour.dragAll) {
          handlesToDrag = scope_Handles;
          handleNumbersToDrag = scope_HandleNumbers;
        }
        eventHolders.forEach(function(eventHolder) {
          attachEvent(actions.start, eventHolder, eventStart, {
            handles: handlesToDrag,
            handleNumbers: handleNumbersToDrag,
            connect
          });
        });
      });
    }
  }
  function bindEvent(namespacedEvent, callback) {
    scope_Events[namespacedEvent] = scope_Events[namespacedEvent] || [];
    scope_Events[namespacedEvent].push(callback);
    if (namespacedEvent.split(".")[0] === "update") {
      scope_Handles.forEach(function(a2, index2) {
        fireEvent("update", index2);
      });
    }
  }
  function isInternalNamespace(namespace) {
    return namespace === INTERNAL_EVENT_NS.aria || namespace === INTERNAL_EVENT_NS.tooltips;
  }
  function removeEvent(namespacedEvent) {
    var event = namespacedEvent && namespacedEvent.split(".")[0];
    var namespace = event ? namespacedEvent.substring(event.length) : namespacedEvent;
    Object.keys(scope_Events).forEach(function(bind) {
      var tEvent = bind.split(".")[0];
      var tNamespace = bind.substring(tEvent.length);
      if ((!event || event === tEvent) && (!namespace || namespace === tNamespace)) {
        if (!isInternalNamespace(tNamespace) || namespace === tNamespace) {
          delete scope_Events[bind];
        }
      }
    });
  }
  function fireEvent(eventName, handleNumber, tap) {
    Object.keys(scope_Events).forEach(function(targetEvent) {
      var eventType = targetEvent.split(".")[0];
      if (eventName === eventType) {
        scope_Events[targetEvent].forEach(function(callback) {
          callback.call(
            // Use the slider public API as the scope ('this')
            scope_Self,
            // Return values as array, so arg_1[arg_2] is always valid.
            scope_Values.map(options.format.to),
            // Handle index, 0 or 1
            handleNumber,
            // Un-formatted slider values
            scope_Values.slice(),
            // Event is fired by tap, true or false
            tap || false,
            // Left offset of the handle, in relation to the slider
            scope_Locations.slice(),
            // add the slider public API to an accessible parameter when this is unavailable
            scope_Self
          );
        });
      }
    });
  }
  function checkHandlePosition(reference, handleNumber, to, lookBackward, lookForward, getValue, smoothSteps) {
    var distance;
    if (scope_Handles.length > 1 && !options.events.unconstrained) {
      if (lookBackward && handleNumber > 0) {
        distance = scope_Spectrum.getAbsoluteDistance(reference[handleNumber - 1], options.margin, false);
        to = Math.max(to, distance);
      }
      if (lookForward && handleNumber < scope_Handles.length - 1) {
        distance = scope_Spectrum.getAbsoluteDistance(reference[handleNumber + 1], options.margin, true);
        to = Math.min(to, distance);
      }
    }
    if (scope_Handles.length > 1 && options.limit) {
      if (lookBackward && handleNumber > 0) {
        distance = scope_Spectrum.getAbsoluteDistance(reference[handleNumber - 1], options.limit, false);
        to = Math.min(to, distance);
      }
      if (lookForward && handleNumber < scope_Handles.length - 1) {
        distance = scope_Spectrum.getAbsoluteDistance(reference[handleNumber + 1], options.limit, true);
        to = Math.max(to, distance);
      }
    }
    if (options.padding) {
      if (handleNumber === 0) {
        distance = scope_Spectrum.getAbsoluteDistance(0, options.padding[0], false);
        to = Math.max(to, distance);
      }
      if (handleNumber === scope_Handles.length - 1) {
        distance = scope_Spectrum.getAbsoluteDistance(100, options.padding[1], true);
        to = Math.min(to, distance);
      }
    }
    if (!smoothSteps) {
      to = scope_Spectrum.getStep(to);
    }
    to = limit(to);
    if (to === reference[handleNumber] && !getValue) {
      return false;
    }
    return to;
  }
  function inRuleOrder(v2, a2) {
    var o2 = options.ort;
    return (o2 ? a2 : v2) + ", " + (o2 ? v2 : a2);
  }
  function moveHandles(upward, proposal, locations, handleNumbers, connect) {
    var proposals = locations.slice();
    var firstHandle = handleNumbers[0];
    var smoothSteps = options.events.smoothSteps;
    var b2 = [!upward, upward];
    var f2 = [upward, !upward];
    handleNumbers = handleNumbers.slice();
    if (upward) {
      handleNumbers.reverse();
    }
    if (handleNumbers.length > 1) {
      handleNumbers.forEach(function(handleNumber, o2) {
        var to = checkHandlePosition(proposals, handleNumber, proposals[handleNumber] + proposal, b2[o2], f2[o2], false, smoothSteps);
        if (to === false) {
          proposal = 0;
        } else {
          proposal = to - proposals[handleNumber];
          proposals[handleNumber] = to;
        }
      });
    } else {
      b2 = f2 = [true];
    }
    var state = false;
    handleNumbers.forEach(function(handleNumber, o2) {
      state = setHandle(handleNumber, locations[handleNumber] + proposal, b2[o2], f2[o2], false, smoothSteps) || state;
    });
    if (state) {
      handleNumbers.forEach(function(handleNumber) {
        fireEvent("update", handleNumber);
        fireEvent("slide", handleNumber);
      });
      if (connect != void 0) {
        fireEvent("drag", firstHandle);
      }
    }
  }
  function transformDirection(a2, b2) {
    return options.dir ? 100 - a2 - b2 : a2;
  }
  function updateHandlePosition(handleNumber, to) {
    scope_Locations[handleNumber] = to;
    scope_Values[handleNumber] = scope_Spectrum.fromStepping(to);
    var translation = transformDirection(to, 0) - scope_DirOffset;
    var translateRule = "translate(" + inRuleOrder(translation + "%", "0") + ")";
    scope_Handles[handleNumber].style[options.transformRule] = translateRule;
    if (options.events.invertConnects && scope_Locations.length > 1) {
      var handlesAreInOrder = scope_Locations.every(function(position, index2, locations) {
        return index2 === 0 || position >= locations[index2 - 1];
      });
      if (scope_ConnectsInverted !== !handlesAreInOrder) {
        invertConnects();
        return;
      }
    }
    updateConnect(handleNumber);
    updateConnect(handleNumber + 1);
    if (scope_ConnectsInverted) {
      updateConnect(handleNumber - 1);
      updateConnect(handleNumber + 2);
    }
  }
  function setZindex() {
    scope_HandleNumbers.forEach(function(handleNumber) {
      var dir = scope_Locations[handleNumber] > 50 ? -1 : 1;
      var zIndex = 3 + (scope_Handles.length + dir * handleNumber);
      scope_Handles[handleNumber].style.zIndex = String(zIndex);
    });
  }
  function setHandle(handleNumber, to, lookBackward, lookForward, exactInput, smoothSteps) {
    if (!exactInput) {
      to = checkHandlePosition(scope_Locations, handleNumber, to, lookBackward, lookForward, false, smoothSteps);
    }
    if (to === false) {
      return false;
    }
    updateHandlePosition(handleNumber, to);
    return true;
  }
  function updateConnect(index2) {
    if (!scope_Connects[index2]) {
      return;
    }
    var locations = scope_Locations.slice();
    if (scope_ConnectsInverted) {
      locations.sort(function(a2, b2) {
        return a2 - b2;
      });
    }
    var l2 = 0;
    var h2 = 100;
    if (index2 !== 0) {
      l2 = locations[index2 - 1];
    }
    if (index2 !== scope_Connects.length - 1) {
      h2 = locations[index2];
    }
    var connectWidth = h2 - l2;
    var translateRule = "translate(" + inRuleOrder(transformDirection(l2, connectWidth) + "%", "0") + ")";
    var scaleRule = "scale(" + inRuleOrder(connectWidth / 100, "1") + ")";
    scope_Connects[index2].style[options.transformRule] = translateRule + " " + scaleRule;
  }
  function resolveToValue(to, handleNumber) {
    if (to === null || to === false || to === void 0) {
      return scope_Locations[handleNumber];
    }
    if (typeof to === "number") {
      to = String(to);
    }
    to = options.format.from(to);
    if (to !== false) {
      to = scope_Spectrum.toStepping(to);
    }
    if (to === false || isNaN(to)) {
      return scope_Locations[handleNumber];
    }
    return to;
  }
  function valueSet(input, fireSetEvent, exactInput) {
    var values = asArray(input);
    var isInit = scope_Locations[0] === void 0;
    fireSetEvent = fireSetEvent === void 0 ? true : fireSetEvent;
    if (options.animate && !isInit) {
      addClassFor(scope_Target, options.cssClasses.tap, options.animationDuration);
    }
    scope_HandleNumbers.forEach(function(handleNumber) {
      setHandle(handleNumber, resolveToValue(values[handleNumber], handleNumber), true, false, exactInput);
    });
    var i2 = scope_HandleNumbers.length === 1 ? 0 : 1;
    if (isInit && scope_Spectrum.hasNoSize()) {
      exactInput = true;
      scope_Locations[0] = 0;
      if (scope_HandleNumbers.length > 1) {
        var space_1 = 100 / (scope_HandleNumbers.length - 1);
        scope_HandleNumbers.forEach(function(handleNumber) {
          scope_Locations[handleNumber] = handleNumber * space_1;
        });
      }
    }
    for (; i2 < scope_HandleNumbers.length; ++i2) {
      scope_HandleNumbers.forEach(function(handleNumber) {
        setHandle(handleNumber, scope_Locations[handleNumber], true, true, exactInput);
      });
    }
    setZindex();
    scope_HandleNumbers.forEach(function(handleNumber) {
      fireEvent("update", handleNumber);
      if (values[handleNumber] !== null && fireSetEvent) {
        fireEvent("set", handleNumber);
      }
    });
  }
  function valueReset(fireSetEvent) {
    valueSet(options.start, fireSetEvent);
  }
  function valueSetHandle(handleNumber, value, fireSetEvent, exactInput) {
    handleNumber = Number(handleNumber);
    if (!(handleNumber >= 0 && handleNumber < scope_HandleNumbers.length)) {
      throw new Error("noUiSlider: invalid handle number, got: " + handleNumber);
    }
    setHandle(handleNumber, resolveToValue(value, handleNumber), true, true, exactInput);
    fireEvent("update", handleNumber);
    if (fireSetEvent) {
      fireEvent("set", handleNumber);
    }
  }
  function valueGet(unencoded) {
    if (unencoded === void 0) {
      unencoded = false;
    }
    if (unencoded) {
      return scope_Values.length === 1 ? scope_Values[0] : scope_Values.slice(0);
    }
    var values = scope_Values.map(options.format.to);
    if (values.length === 1) {
      return values[0];
    }
    return values;
  }
  function destroy() {
    removeEvent(INTERNAL_EVENT_NS.aria);
    removeEvent(INTERNAL_EVENT_NS.tooltips);
    Object.keys(options.cssClasses).forEach(function(key) {
      removeClass(scope_Target, options.cssClasses[key]);
    });
    while (scope_Target.firstChild) {
      scope_Target.removeChild(scope_Target.firstChild);
    }
    delete scope_Target.noUiSlider;
  }
  function getNextStepsForHandle(handleNumber) {
    var location2 = scope_Locations[handleNumber];
    var nearbySteps = scope_Spectrum.getNearbySteps(location2);
    var value = scope_Values[handleNumber];
    var increment = nearbySteps.thisStep.step;
    var decrement = null;
    if (options.snap) {
      return [
        value - nearbySteps.stepBefore.startValue || null,
        nearbySteps.stepAfter.startValue - value || null
      ];
    }
    if (increment !== false) {
      if (value + increment > nearbySteps.stepAfter.startValue) {
        increment = nearbySteps.stepAfter.startValue - value;
      }
    }
    if (value > nearbySteps.thisStep.startValue) {
      decrement = nearbySteps.thisStep.step;
    } else if (nearbySteps.stepBefore.step === false) {
      decrement = false;
    } else {
      decrement = value - nearbySteps.stepBefore.highestStep;
    }
    if (location2 === 100) {
      increment = null;
    } else if (location2 === 0) {
      decrement = null;
    }
    var stepDecimals = scope_Spectrum.countStepDecimals();
    if (increment !== null && increment !== false) {
      increment = Number(increment.toFixed(stepDecimals));
    }
    if (decrement !== null && decrement !== false) {
      decrement = Number(decrement.toFixed(stepDecimals));
    }
    return [decrement, increment];
  }
  function getNextSteps() {
    return scope_HandleNumbers.map(getNextStepsForHandle);
  }
  function updateOptions(optionsToUpdate, fireSetEvent) {
    var v2 = valueGet();
    var updateAble = [
      "margin",
      "limit",
      "padding",
      "range",
      "animate",
      "snap",
      "step",
      "format",
      "pips",
      "tooltips",
      "connect"
    ];
    updateAble.forEach(function(name) {
      if (optionsToUpdate[name] !== void 0) {
        originalOptions[name] = optionsToUpdate[name];
      }
    });
    var newOptions = testOptions(originalOptions);
    updateAble.forEach(function(name) {
      if (optionsToUpdate[name] !== void 0) {
        options[name] = newOptions[name];
      }
    });
    scope_Spectrum = newOptions.spectrum;
    options.margin = newOptions.margin;
    options.limit = newOptions.limit;
    options.padding = newOptions.padding;
    if (options.pips) {
      pips(options.pips);
    } else {
      removePips();
    }
    if (options.tooltips) {
      tooltips();
    } else {
      removeTooltips();
    }
    scope_Locations = [];
    valueSet(isSet(optionsToUpdate.start) ? optionsToUpdate.start : v2, fireSetEvent);
    if (optionsToUpdate.connect) {
      updateConnectOption();
    }
  }
  function updateConnectOption() {
    while (scope_ConnectBase.firstChild) {
      scope_ConnectBase.removeChild(scope_ConnectBase.firstChild);
    }
    for (var i2 = 0; i2 <= options.handles; i2++) {
      scope_Connects[i2] = addConnect(scope_ConnectBase, options.connect[i2]);
      updateConnect(i2);
    }
    bindSliderEvents({ drag: options.events.drag, fixed: true });
  }
  function invertConnects() {
    scope_ConnectsInverted = !scope_ConnectsInverted;
    testConnect(
      options,
      // inverse the connect boolean array
      options.connect.map(function(b2) {
        return !b2;
      })
    );
    updateConnectOption();
  }
  function setupSlider() {
    scope_Base = addSlider(scope_Target);
    addElements(options.connect, scope_Base);
    bindSliderEvents(options.events);
    valueSet(options.start);
    if (options.pips) {
      pips(options.pips);
    }
    if (options.tooltips) {
      tooltips();
    }
    aria();
  }
  setupSlider();
  var scope_Self = {
    destroy,
    steps: getNextSteps,
    on: bindEvent,
    off: removeEvent,
    get: valueGet,
    set: valueSet,
    setHandle: valueSetHandle,
    reset: valueReset,
    disable,
    enable,
    // Exposed for unit testing, don't use this in your application.
    __moveHandles: function(upward, proposal, handleNumbers) {
      moveHandles(upward, proposal, scope_Locations, handleNumbers);
    },
    options: originalOptions,
    updateOptions,
    target: scope_Target,
    removePips,
    removeTooltips,
    getPositions: function() {
      return scope_Locations.slice();
    },
    getTooltips: function() {
      return scope_Tooltips;
    },
    getOrigins: function() {
      return scope_Handles;
    },
    pips
    // Issue #594
  };
  return scope_Self;
}
function initialize(target, originalOptions) {
  if (!target || !target.nodeName) {
    throw new Error("noUiSlider: create requires a single element, got: " + target);
  }
  if (target.noUiSlider) {
    throw new Error("noUiSlider: Slider was already initialized.");
  }
  var options = testOptions(originalOptions);
  var api = scope(target, options, originalOptions);
  target.noUiSlider = api;
  return api;
}
const noUiSlider = {
  // Exposed for unit testing, don't use this in your application.
  __spectrum: Spectrum,
  // A reference to the default classes, allows global changes.
  // Use the cssClasses option for changes to one slider.
  cssClasses,
  create: initialize
};
function getDefaultExportFromCjs(x2) {
  return x2 && x2.__esModule && Object.prototype.hasOwnProperty.call(x2, "default") ? x2["default"] : x2;
}
var wNumb$1 = { exports: {} };
var hasRequiredWNumb;
function requireWNumb() {
  if (hasRequiredWNumb) return wNumb$1.exports;
  hasRequiredWNumb = 1;
  (function(module, exports$1) {
    (function(factory) {
      {
        module.exports = factory();
      }
    })(function() {
      var FormatOptions = [
        "decimals",
        "thousand",
        "mark",
        "prefix",
        "suffix",
        "encoder",
        "decoder",
        "negativeBefore",
        "negative",
        "edit",
        "undo"
      ];
      function strReverse(a2) {
        return a2.split("").reverse().join("");
      }
      function strStartsWith(input, match) {
        return input.substring(0, match.length) === match;
      }
      function strEndsWith(input, match) {
        return input.slice(-1 * match.length) === match;
      }
      function throwEqualError(F2, a2, b2) {
        if ((F2[a2] || F2[b2]) && F2[a2] === F2[b2]) {
          throw new Error(a2);
        }
      }
      function isValidNumber(input) {
        return typeof input === "number" && isFinite(input);
      }
      function toFixed(value, exp) {
        value = value.toString().split("e");
        value = Math.round(+(value[0] + "e" + (value[1] ? +value[1] + exp : exp)));
        value = value.toString().split("e");
        return (+(value[0] + "e" + (value[1] ? +value[1] - exp : -exp))).toFixed(exp);
      }
      function formatTo(decimals, thousand, mark, prefix, suffix, encoder, decoder, negativeBefore, negative, edit, undo, input) {
        var originalInput = input, inputIsNegative, inputPieces, inputBase, inputDecimals = "", output = "";
        if (encoder) {
          input = encoder(input);
        }
        if (!isValidNumber(input)) {
          return false;
        }
        if (decimals !== false && parseFloat(input.toFixed(decimals)) === 0) {
          input = 0;
        }
        if (input < 0) {
          inputIsNegative = true;
          input = Math.abs(input);
        }
        if (decimals !== false) {
          input = toFixed(input, decimals);
        }
        input = input.toString();
        if (input.indexOf(".") !== -1) {
          inputPieces = input.split(".");
          inputBase = inputPieces[0];
          if (mark) {
            inputDecimals = mark + inputPieces[1];
          }
        } else {
          inputBase = input;
        }
        if (thousand) {
          inputBase = strReverse(inputBase).match(/.{1,3}/g);
          inputBase = strReverse(inputBase.join(strReverse(thousand)));
        }
        if (inputIsNegative && negativeBefore) {
          output += negativeBefore;
        }
        if (prefix) {
          output += prefix;
        }
        if (inputIsNegative && negative) {
          output += negative;
        }
        output += inputBase;
        output += inputDecimals;
        if (suffix) {
          output += suffix;
        }
        if (edit) {
          output = edit(output, originalInput);
        }
        return output;
      }
      function formatFrom(decimals, thousand, mark, prefix, suffix, encoder, decoder, negativeBefore, negative, edit, undo, input) {
        var inputIsNegative, output = "";
        if (undo) {
          input = undo(input);
        }
        if (!input || typeof input !== "string") {
          return false;
        }
        if (negativeBefore && strStartsWith(input, negativeBefore)) {
          input = input.replace(negativeBefore, "");
          inputIsNegative = true;
        }
        if (prefix && strStartsWith(input, prefix)) {
          input = input.replace(prefix, "");
        }
        if (negative && strStartsWith(input, negative)) {
          input = input.replace(negative, "");
          inputIsNegative = true;
        }
        if (suffix && strEndsWith(input, suffix)) {
          input = input.slice(0, -1 * suffix.length);
        }
        if (thousand) {
          input = input.split(thousand).join("");
        }
        if (mark) {
          input = input.replace(mark, ".");
        }
        if (inputIsNegative) {
          output += "-";
        }
        output += input;
        output = output.replace(/[^0-9\.\-.]/g, "");
        if (output === "") {
          return false;
        }
        output = Number(output);
        if (decoder) {
          output = decoder(output);
        }
        if (!isValidNumber(output)) {
          return false;
        }
        return output;
      }
      function validate(inputOptions) {
        var i2, optionName, optionValue, filteredOptions = {};
        if (inputOptions["suffix"] === void 0) {
          inputOptions["suffix"] = inputOptions["postfix"];
        }
        for (i2 = 0; i2 < FormatOptions.length; i2 += 1) {
          optionName = FormatOptions[i2];
          optionValue = inputOptions[optionName];
          if (optionValue === void 0) {
            if (optionName === "negative" && !filteredOptions.negativeBefore) {
              filteredOptions[optionName] = "-";
            } else if (optionName === "mark" && filteredOptions.thousand !== ".") {
              filteredOptions[optionName] = ".";
            } else {
              filteredOptions[optionName] = false;
            }
          } else if (optionName === "decimals") {
            if (optionValue >= 0 && optionValue < 8) {
              filteredOptions[optionName] = optionValue;
            } else {
              throw new Error(optionName);
            }
          } else if (optionName === "encoder" || optionName === "decoder" || optionName === "edit" || optionName === "undo") {
            if (typeof optionValue === "function") {
              filteredOptions[optionName] = optionValue;
            } else {
              throw new Error(optionName);
            }
          } else {
            if (typeof optionValue === "string") {
              filteredOptions[optionName] = optionValue;
            } else {
              throw new Error(optionName);
            }
          }
        }
        throwEqualError(filteredOptions, "mark", "thousand");
        throwEqualError(filteredOptions, "prefix", "negative");
        throwEqualError(filteredOptions, "prefix", "negativeBefore");
        return filteredOptions;
      }
      function passAll(options, method, input) {
        var i2, args = [];
        for (i2 = 0; i2 < FormatOptions.length; i2 += 1) {
          args.push(options[FormatOptions[i2]]);
        }
        args.push(input);
        return method.apply("", args);
      }
      function wNumb2(options) {
        if (!(this instanceof wNumb2)) {
          return new wNumb2(options);
        }
        if (typeof options !== "object") {
          return;
        }
        options = validate(options);
        this.to = function(input) {
          return passAll(options, formatTo, input);
        };
        this.from = function(input) {
          return passAll(options, formatFrom, input);
        };
      }
      return wNumb2;
    });
  })(wNumb$1);
  return wNumb$1.exports;
}
var wNumbExports = requireWNumb();
const wNumb = /* @__PURE__ */ getDefaultExportFromCjs(wNumbExports);
function createSlider(element) {
  const slider = element.querySelector("[data-range-slider]");
  if (slider.noUiSlider) return;
  const minValueInput = element.querySelector("[data-fls-mincost]");
  const maxValueInput = element.querySelector("[data-fls-maxcost]");
  const minValue = Number(
    minValueInput.value || minValueInput.getAttribute("min")
  );
  const maxValue = Number(
    maxValueInput.value || maxValueInput.getAttribute("max")
  );
  const pageMaxValue = Number(maxValueInput.getAttribute("data-max-value"));
  minValueInput.value = minValue;
  maxValueInput.value = maxValue;
  noUiSlider.create(slider, {
    start: [minValue, maxValue],
    behaviour: "tap",
    connect: true,
    tooltips: false,
    format: wNumb({ decimals: 0 }),
    range: { min: minValue, max: pageMaxValue }
  });
  const inputs = element.querySelectorAll(
    "[data-fls-mincost], [data-fls-maxcost]"
  );
  let isSyncing = false;
  inputs.forEach((input) => {
    input.addEventListener("change", () => {
      if (isSyncing) return;
      const handle = inputs.indexOf(input);
      slider.noUiSlider.setHandle(handle, input.value);
    });
  });
  slider.noUiSlider.on("change", (values, handle) => {
    isSyncing = true;
    const value = values[handle];
    inputs[handle].value = value;
    if (inputs[handle].dataset.sync) {
      document.querySelectorAll(`[data-sync="${inputs[handle].dataset.sync}"]`).forEach((el) => el.value !== value && (el.value = value));
    }
    inputs[handle].dispatchEvent(new Event("input", { bubbles: true }));
    inputs[handle].dispatchEvent(new Event("change", { bubbles: true }));
    isSyncing = false;
  });
}
function initAllRanges() {
  const ranges = document.querySelectorAll("[data-fls-range]");
  ranges.forEach((range) => {
    createSlider(range);
  });
}
window.addEventListener("load", initAllRanges);
const observer = new MutationObserver(initAllRanges);
observer.observe(document.body, { childList: true, subtree: true });
var inputmask_min$1 = { exports: {} };
var inputmask_min = inputmask_min$1.exports;
var hasRequiredInputmask_min;
function requireInputmask_min() {
  if (hasRequiredInputmask_min) return inputmask_min$1.exports;
  hasRequiredInputmask_min = 1;
  (function(module, exports$1) {
    !(function(e2, t2) {
      module.exports = t2();
    })("undefined" != typeof self ? self : inputmask_min, (function() {
      return (function() {
        var e2 = { 3976: function(e22, t22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.default = void 0;
          t22.default = { _maxTestPos: 500, placeholder: "_", optionalmarker: ["[", "]"], quantifiermarker: ["{", "}"], groupmarker: ["(", ")"], alternatormarker: "|", escapeChar: "\\", mask: null, regex: null, oncomplete: function() {
          }, onincomplete: function() {
          }, oncleared: function() {
          }, repeat: 0, greedy: false, autoUnmask: false, removeMaskOnSubmit: false, clearMaskOnLostFocus: true, insertMode: true, insertModeVisual: true, clearIncomplete: false, alias: null, onKeyDown: function() {
          }, onBeforeMask: null, onBeforePaste: function(e3, t3) {
            return "function" == typeof t3.onBeforeMask ? t3.onBeforeMask.call(this, e3, t3) : e3;
          }, onBeforeWrite: null, onUnMask: null, showMaskOnFocus: true, showMaskOnHover: true, onKeyValidation: function() {
          }, skipOptionalPartCharacter: " ", numericInput: false, rightAlign: false, undoOnEscape: true, radixPoint: "", _radixDance: false, groupSeparator: "", keepStatic: null, positionCaretOnTab: true, tabThrough: false, supportsInputType: ["text", "tel", "url", "password", "search"], isComplete: null, preValidation: null, postValidation: null, staticDefinitionSymbol: void 0, jitMasking: false, nullable: true, inputEventOnly: false, noValuePatching: false, positionCaretOnClick: "lvp", casing: null, inputmode: "text", importDataAttributes: true, shiftPositions: true, usePrototypeDefinitions: true, validationEventTimeOut: 3e3, substitutes: {} };
        }, 7392: function(e22, t22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.default = void 0;
          t22.default = { 9: { validator: "[0-9０-９]", definitionSymbol: "*" }, a: { validator: "[A-Za-zА-яЁёÀ-ÿµ]", definitionSymbol: "*" }, "*": { validator: "[0-9０-９A-Za-zА-яЁёÀ-ÿµ]" } };
        }, 253: function(e22, t22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.default = function(e3, t3, n22) {
            if (void 0 === n22) return e3.__data ? e3.__data[t3] : null;
            e3.__data = e3.__data || {}, e3.__data[t3] = n22;
          };
        }, 3776: function(e22, t22, n22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.Event = void 0, t22.off = function(e3, t3) {
            var n3, i3;
            u2(this[0]) && e3 && (n3 = this[0].eventRegistry, i3 = this[0], e3.split(" ").forEach((function(e4) {
              var a22 = o2(e4.split("."), 2);
              (function(e5, i4) {
                var a3, r22, o22 = [];
                if (e5.length > 0) if (void 0 === t3) for (a3 = 0, r22 = n3[e5][i4].length; a3 < r22; a3++) o22.push({ ev: e5, namespace: i4 && i4.length > 0 ? i4 : "global", handler: n3[e5][i4][a3] });
                else o22.push({ ev: e5, namespace: i4 && i4.length > 0 ? i4 : "global", handler: t3 });
                else if (i4.length > 0) {
                  for (var l22 in n3) for (var s22 in n3[l22]) if (s22 === i4) if (void 0 === t3) for (a3 = 0, r22 = n3[l22][s22].length; a3 < r22; a3++) o22.push({ ev: l22, namespace: s22, handler: n3[l22][s22][a3] });
                  else o22.push({ ev: l22, namespace: s22, handler: t3 });
                }
                return o22;
              })(a22[0], a22[1]).forEach((function(e5) {
                var t4 = e5.ev, a3 = e5.handler;
                !(function(e6, t5, a4) {
                  if (e6 in n3 == 1) if (i3.removeEventListener ? i3.removeEventListener(e6, a4, false) : i3.detachEvent && i3.detachEvent("on".concat(e6), a4), "global" === t5) for (var r22 in n3[e6]) n3[e6][r22].splice(n3[e6][r22].indexOf(a4), 1);
                  else n3[e6][t5].splice(n3[e6][t5].indexOf(a4), 1);
                })(t4, e5.namespace, a3);
              }));
            })));
            return this;
          }, t22.on = function(e3, t3) {
            if (u2(this[0])) {
              var n3 = this[0].eventRegistry, i3 = this[0];
              e3.split(" ").forEach((function(e4) {
                var a22 = o2(e4.split("."), 2), r22 = a22[0], l22 = a22[1];
                !(function(e5, a3) {
                  i3.addEventListener ? i3.addEventListener(e5, t3, false) : i3.attachEvent && i3.attachEvent("on".concat(e5), t3), n3[e5] = n3[e5] || {}, n3[e5][a3] = n3[e5][a3] || [], n3[e5][a3].push(t3);
                })(r22, void 0 === l22 ? "global" : l22);
              }));
            }
            return this;
          }, t22.trigger = function(e3) {
            var t3 = arguments;
            if (u2(this[0])) for (var n3 = this[0].eventRegistry, i3 = this[0], o22 = "string" == typeof e3 ? e3.split(" ") : [e3.type], l22 = 0; l22 < o22.length; l22++) {
              var s22 = o22[l22].split("."), f22 = s22[0], p2 = s22[1] || "global";
              if (void 0 !== c2 && "global" === p2) {
                var d2, h2 = { bubbles: true, cancelable: true, composed: true, detail: arguments[1] };
                if (c2.createEvent) {
                  try {
                    if ("input" === f22) h2.inputType = "insertText", d2 = new InputEvent(f22, h2);
                    else d2 = new CustomEvent(f22, h2);
                  } catch (e4) {
                    (d2 = c2.createEvent("CustomEvent")).initCustomEvent(f22, h2.bubbles, h2.cancelable, h2.detail);
                  }
                  e3.type && (0, a2.default)(d2, e3), i3.dispatchEvent(d2);
                } else (d2 = c2.createEventObject()).eventType = f22, d2.detail = arguments[1], e3.type && (0, a2.default)(d2, e3), i3.fireEvent("on" + d2.eventType, d2);
              } else if (void 0 !== n3[f22]) {
                arguments[0] = arguments[0].type ? arguments[0] : r2.default.Event(arguments[0]), arguments[0].detail = arguments.slice(1);
                var v2 = n3[f22];
                ("global" === p2 ? Object.values(v2).flat() : v2[p2]).forEach((function(e4) {
                  return e4.apply(i3, t3);
                }));
              }
            }
            return this;
          };
          var i22 = s2(n22(9380)), a2 = s2(n22(600)), r2 = s2(n22(4963));
          function o2(e3, t3) {
            return (function(e4) {
              if (Array.isArray(e4)) return e4;
            })(e3) || (function(e4, t4) {
              var n3 = null == e4 ? null : "undefined" != typeof Symbol && e4[Symbol.iterator] || e4["@@iterator"];
              if (null != n3) {
                var i3, a22, r22, o22, l22 = [], s22 = true, c22 = false;
                try {
                  if (r22 = (n3 = n3.call(e4)).next, 0 === t4) ;
                  else for (; !(s22 = (i3 = r22.call(n3)).done) && (l22.push(i3.value), l22.length !== t4); s22 = true) ;
                } catch (e5) {
                  c22 = true, a22 = e5;
                } finally {
                  try {
                    if (!s22 && null != n3.return && (o22 = n3.return(), Object(o22) !== o22)) return;
                  } finally {
                    if (c22) throw a22;
                  }
                }
                return l22;
              }
            })(e3, t3) || (function(e4, t4) {
              if (!e4) return;
              if ("string" == typeof e4) return l2(e4, t4);
              var n3 = Object.prototype.toString.call(e4).slice(8, -1);
              "Object" === n3 && e4.constructor && (n3 = e4.constructor.name);
              if ("Map" === n3 || "Set" === n3) return Array.from(e4);
              if ("Arguments" === n3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n3)) return l2(e4, t4);
            })(e3, t3) || (function() {
              throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            })();
          }
          function l2(e3, t3) {
            (null == t3 || t3 > e3.length) && (t3 = e3.length);
            for (var n3 = 0, i3 = new Array(t3); n3 < t3; n3++) i3[n3] = e3[n3];
            return i3;
          }
          function s2(e3) {
            return e3 && e3.__esModule ? e3 : { default: e3 };
          }
          var c2 = i22.default.document;
          function u2(e3) {
            return e3 instanceof Element;
          }
          var f2 = t22.Event = void 0;
          "function" == typeof i22.default.CustomEvent ? t22.Event = f2 = i22.default.CustomEvent : i22.default.Event && c2 && c2.createEvent ? (t22.Event = f2 = function(e3, t3) {
            t3 = t3 || { bubbles: false, cancelable: false, composed: true, detail: void 0 };
            var n3 = c2.createEvent("CustomEvent");
            return n3.initCustomEvent(e3, t3.bubbles, t3.cancelable, t3.detail), n3;
          }, f2.prototype = i22.default.Event.prototype) : "undefined" != typeof Event && (t22.Event = f2 = Event);
        }, 600: function(e22, t22) {
          function n22(e3) {
            return n22 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
              return typeof e4;
            } : function(e4) {
              return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
            }, n22(e3);
          }
          Object.defineProperty(t22, "__esModule", { value: true }), t22.default = function e3() {
            var t3, i22, a2, r2, o2, l2, s2 = arguments[0] || {}, c2 = 1, u2 = arguments.length, f2 = false;
            "boolean" == typeof s2 && (f2 = s2, s2 = arguments[c2] || {}, c2++);
            "object" !== n22(s2) && "function" != typeof s2 && (s2 = {});
            for (; c2 < u2; c2++) if (null != (t3 = arguments[c2])) for (i22 in t3) a2 = s2[i22], s2 !== (r2 = t3[i22]) && (f2 && r2 && ("[object Object]" === Object.prototype.toString.call(r2) || (o2 = Array.isArray(r2))) ? (o2 ? (o2 = false, l2 = a2 && Array.isArray(a2) ? a2 : []) : l2 = a2 && "[object Object]" === Object.prototype.toString.call(a2) ? a2 : {}, s2[i22] = e3(f2, l2, r2)) : void 0 !== r2 && (s2[i22] = r2));
            return s2;
          };
        }, 4963: function(e22, t22, n22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.default = void 0;
          var i22 = l2(n22(9380)), a2 = l2(n22(253)), r2 = n22(3776), o2 = l2(n22(600));
          function l2(e3) {
            return e3 && e3.__esModule ? e3 : { default: e3 };
          }
          var s2 = i22.default.document;
          function c2(e3) {
            return e3 instanceof c2 ? e3 : this instanceof c2 ? void (null != e3 && e3 !== i22.default && (this[0] = e3.nodeName ? e3 : void 0 !== e3[0] && e3[0].nodeName ? e3[0] : s2.querySelector(e3), void 0 !== this[0] && null !== this[0] && (this[0].eventRegistry = this[0].eventRegistry || {}))) : new c2(e3);
          }
          c2.prototype = { on: r2.on, off: r2.off, trigger: r2.trigger }, c2.extend = o2.default, c2.data = a2.default, c2.Event = r2.Event;
          t22.default = c2;
        }, 9845: function(e22, t22, n22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.mobile = t22.iphone = t22.ie = void 0;
          var i22, a2 = (i22 = n22(9380)) && i22.__esModule ? i22 : { default: i22 };
          var r2 = a2.default.navigator && a2.default.navigator.userAgent || "";
          t22.ie = r2.indexOf("MSIE ") > 0 || r2.indexOf("Trident/") > 0, t22.mobile = a2.default.navigator && a2.default.navigator.userAgentData && a2.default.navigator.userAgentData.mobile || a2.default.navigator && a2.default.navigator.maxTouchPoints || "ontouchstart" in a2.default, t22.iphone = /iphone/i.test(r2);
        }, 7184: function(e22, t22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.default = function(e3) {
            return e3.replace(n22, "\\$1");
          };
          var n22 = new RegExp("(\\" + ["/", ".", "*", "+", "?", "|", "(", ")", "[", "]", "{", "}", "\\", "$", "^"].join("|\\") + ")", "gim");
        }, 6030: function(e22, t22, n22) {
          function i22(e3) {
            return i22 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
              return typeof e4;
            } : function(e4) {
              return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
            }, i22(e3);
          }
          Object.defineProperty(t22, "__esModule", { value: true }), t22.EventHandlers = void 0;
          var a2, r2 = n22(9845), o2 = (a2 = n22(9380)) && a2.__esModule ? a2 : { default: a2 }, l2 = n22(7760), s2 = n22(2839), c2 = n22(8711), u2 = n22(7215), f2 = n22(4713);
          function p2() {
            p2 = function() {
              return t3;
            };
            var e3, t3 = {}, n3 = Object.prototype, a22 = n3.hasOwnProperty, r22 = Object.defineProperty || function(e4, t4, n4) {
              e4[t4] = n4.value;
            }, o22 = "function" == typeof Symbol ? Symbol : {}, l22 = o22.iterator || "@@iterator", s22 = o22.asyncIterator || "@@asyncIterator", c22 = o22.toStringTag || "@@toStringTag";
            function u22(e4, t4, n4) {
              return Object.defineProperty(e4, t4, { value: n4, enumerable: true, configurable: true, writable: true }), e4[t4];
            }
            try {
              u22({}, "");
            } catch (e4) {
              u22 = function(e5, t4, n4) {
                return e5[t4] = n4;
              };
            }
            function f22(e4, t4, n4, i3) {
              var a3 = t4 && t4.prototype instanceof k2 ? t4 : k2, o3 = Object.create(a3.prototype), l3 = new D2(i3 || []);
              return r22(o3, "_invoke", { value: E2(e4, n4, l3) }), o3;
            }
            function d22(e4, t4, n4) {
              try {
                return { type: "normal", arg: e4.call(t4, n4) };
              } catch (e5) {
                return { type: "throw", arg: e5 };
              }
            }
            t3.wrap = f22;
            var h22 = "suspendedStart", v22 = "suspendedYield", m22 = "executing", g22 = "completed", y22 = {};
            function k2() {
            }
            function b2() {
            }
            function x2() {
            }
            var w2 = {};
            u22(w2, l22, (function() {
              return this;
            }));
            var P = Object.getPrototypeOf, S2 = P && P(P(L([])));
            S2 && S2 !== n3 && a22.call(S2, l22) && (w2 = S2);
            var O2 = x2.prototype = k2.prototype = Object.create(w2);
            function _2(e4) {
              ["next", "throw", "return"].forEach((function(t4) {
                u22(e4, t4, (function(e5) {
                  return this._invoke(t4, e5);
                }));
              }));
            }
            function M2(e4, t4) {
              function n4(r3, o4, l3, s3) {
                var c3 = d22(e4[r3], e4, o4);
                if ("throw" !== c3.type) {
                  var u3 = c3.arg, f3 = u3.value;
                  return f3 && "object" == i22(f3) && a22.call(f3, "__await") ? t4.resolve(f3.__await).then((function(e5) {
                    n4("next", e5, l3, s3);
                  }), (function(e5) {
                    n4("throw", e5, l3, s3);
                  })) : t4.resolve(f3).then((function(e5) {
                    u3.value = e5, l3(u3);
                  }), (function(e5) {
                    return n4("throw", e5, l3, s3);
                  }));
                }
                s3(c3.arg);
              }
              var o3;
              r22(this, "_invoke", { value: function(e5, i3) {
                function a3() {
                  return new t4((function(t5, a4) {
                    n4(e5, i3, t5, a4);
                  }));
                }
                return o3 = o3 ? o3.then(a3, a3) : a3();
              } });
            }
            function E2(t4, n4, i3) {
              var a3 = h22;
              return function(r3, o3) {
                if (a3 === m22) throw new Error("Generator is already running");
                if (a3 === g22) {
                  if ("throw" === r3) throw o3;
                  return { value: e3, done: true };
                }
                for (i3.method = r3, i3.arg = o3; ; ) {
                  var l3 = i3.delegate;
                  if (l3) {
                    var s3 = j2(l3, i3);
                    if (s3) {
                      if (s3 === y22) continue;
                      return s3;
                    }
                  }
                  if ("next" === i3.method) i3.sent = i3._sent = i3.arg;
                  else if ("throw" === i3.method) {
                    if (a3 === h22) throw a3 = g22, i3.arg;
                    i3.dispatchException(i3.arg);
                  } else "return" === i3.method && i3.abrupt("return", i3.arg);
                  a3 = m22;
                  var c3 = d22(t4, n4, i3);
                  if ("normal" === c3.type) {
                    if (a3 = i3.done ? g22 : v22, c3.arg === y22) continue;
                    return { value: c3.arg, done: i3.done };
                  }
                  "throw" === c3.type && (a3 = g22, i3.method = "throw", i3.arg = c3.arg);
                }
              };
            }
            function j2(t4, n4) {
              var i3 = n4.method, a3 = t4.iterator[i3];
              if (a3 === e3) return n4.delegate = null, "throw" === i3 && t4.iterator.return && (n4.method = "return", n4.arg = e3, j2(t4, n4), "throw" === n4.method) || "return" !== i3 && (n4.method = "throw", n4.arg = new TypeError("The iterator does not provide a '" + i3 + "' method")), y22;
              var r3 = d22(a3, t4.iterator, n4.arg);
              if ("throw" === r3.type) return n4.method = "throw", n4.arg = r3.arg, n4.delegate = null, y22;
              var o3 = r3.arg;
              return o3 ? o3.done ? (n4[t4.resultName] = o3.value, n4.next = t4.nextLoc, "return" !== n4.method && (n4.method = "next", n4.arg = e3), n4.delegate = null, y22) : o3 : (n4.method = "throw", n4.arg = new TypeError("iterator result is not an object"), n4.delegate = null, y22);
            }
            function T(e4) {
              var t4 = { tryLoc: e4[0] };
              1 in e4 && (t4.catchLoc = e4[1]), 2 in e4 && (t4.finallyLoc = e4[2], t4.afterLoc = e4[3]), this.tryEntries.push(t4);
            }
            function A2(e4) {
              var t4 = e4.completion || {};
              t4.type = "normal", delete t4.arg, e4.completion = t4;
            }
            function D2(e4) {
              this.tryEntries = [{ tryLoc: "root" }], e4.forEach(T, this), this.reset(true);
            }
            function L(t4) {
              if (t4 || "" === t4) {
                var n4 = t4[l22];
                if (n4) return n4.call(t4);
                if ("function" == typeof t4.next) return t4;
                if (!isNaN(t4.length)) {
                  var r3 = -1, o3 = function n5() {
                    for (; ++r3 < t4.length; ) if (a22.call(t4, r3)) return n5.value = t4[r3], n5.done = false, n5;
                    return n5.value = e3, n5.done = true, n5;
                  };
                  return o3.next = o3;
                }
              }
              throw new TypeError(i22(t4) + " is not iterable");
            }
            return b2.prototype = x2, r22(O2, "constructor", { value: x2, configurable: true }), r22(x2, "constructor", { value: b2, configurable: true }), b2.displayName = u22(x2, c22, "GeneratorFunction"), t3.isGeneratorFunction = function(e4) {
              var t4 = "function" == typeof e4 && e4.constructor;
              return !!t4 && (t4 === b2 || "GeneratorFunction" === (t4.displayName || t4.name));
            }, t3.mark = function(e4) {
              return Object.setPrototypeOf ? Object.setPrototypeOf(e4, x2) : (e4.__proto__ = x2, u22(e4, c22, "GeneratorFunction")), e4.prototype = Object.create(O2), e4;
            }, t3.awrap = function(e4) {
              return { __await: e4 };
            }, _2(M2.prototype), u22(M2.prototype, s22, (function() {
              return this;
            })), t3.AsyncIterator = M2, t3.async = function(e4, n4, i3, a3, r3) {
              void 0 === r3 && (r3 = Promise);
              var o3 = new M2(f22(e4, n4, i3, a3), r3);
              return t3.isGeneratorFunction(n4) ? o3 : o3.next().then((function(e5) {
                return e5.done ? e5.value : o3.next();
              }));
            }, _2(O2), u22(O2, c22, "Generator"), u22(O2, l22, (function() {
              return this;
            })), u22(O2, "toString", (function() {
              return "[object Generator]";
            })), t3.keys = function(e4) {
              var t4 = Object(e4), n4 = [];
              for (var i3 in t4) n4.push(i3);
              return n4.reverse(), function e5() {
                for (; n4.length; ) {
                  var i4 = n4.pop();
                  if (i4 in t4) return e5.value = i4, e5.done = false, e5;
                }
                return e5.done = true, e5;
              };
            }, t3.values = L, D2.prototype = { constructor: D2, reset: function(t4) {
              if (this.prev = 0, this.next = 0, this.sent = this._sent = e3, this.done = false, this.delegate = null, this.method = "next", this.arg = e3, this.tryEntries.forEach(A2), !t4) for (var n4 in this) "t" === n4.charAt(0) && a22.call(this, n4) && !isNaN(+n4.slice(1)) && (this[n4] = e3);
            }, stop: function() {
              this.done = true;
              var e4 = this.tryEntries[0].completion;
              if ("throw" === e4.type) throw e4.arg;
              return this.rval;
            }, dispatchException: function(t4) {
              if (this.done) throw t4;
              var n4 = this;
              function i3(i4, a3) {
                return l3.type = "throw", l3.arg = t4, n4.next = i4, a3 && (n4.method = "next", n4.arg = e3), !!a3;
              }
              for (var r3 = this.tryEntries.length - 1; r3 >= 0; --r3) {
                var o3 = this.tryEntries[r3], l3 = o3.completion;
                if ("root" === o3.tryLoc) return i3("end");
                if (o3.tryLoc <= this.prev) {
                  var s3 = a22.call(o3, "catchLoc"), c3 = a22.call(o3, "finallyLoc");
                  if (s3 && c3) {
                    if (this.prev < o3.catchLoc) return i3(o3.catchLoc, true);
                    if (this.prev < o3.finallyLoc) return i3(o3.finallyLoc);
                  } else if (s3) {
                    if (this.prev < o3.catchLoc) return i3(o3.catchLoc, true);
                  } else {
                    if (!c3) throw new Error("try statement without catch or finally");
                    if (this.prev < o3.finallyLoc) return i3(o3.finallyLoc);
                  }
                }
              }
            }, abrupt: function(e4, t4) {
              for (var n4 = this.tryEntries.length - 1; n4 >= 0; --n4) {
                var i3 = this.tryEntries[n4];
                if (i3.tryLoc <= this.prev && a22.call(i3, "finallyLoc") && this.prev < i3.finallyLoc) {
                  var r3 = i3;
                  break;
                }
              }
              r3 && ("break" === e4 || "continue" === e4) && r3.tryLoc <= t4 && t4 <= r3.finallyLoc && (r3 = null);
              var o3 = r3 ? r3.completion : {};
              return o3.type = e4, o3.arg = t4, r3 ? (this.method = "next", this.next = r3.finallyLoc, y22) : this.complete(o3);
            }, complete: function(e4, t4) {
              if ("throw" === e4.type) throw e4.arg;
              return "break" === e4.type || "continue" === e4.type ? this.next = e4.arg : "return" === e4.type ? (this.rval = this.arg = e4.arg, this.method = "return", this.next = "end") : "normal" === e4.type && t4 && (this.next = t4), y22;
            }, finish: function(e4) {
              for (var t4 = this.tryEntries.length - 1; t4 >= 0; --t4) {
                var n4 = this.tryEntries[t4];
                if (n4.finallyLoc === e4) return this.complete(n4.completion, n4.afterLoc), A2(n4), y22;
              }
            }, catch: function(e4) {
              for (var t4 = this.tryEntries.length - 1; t4 >= 0; --t4) {
                var n4 = this.tryEntries[t4];
                if (n4.tryLoc === e4) {
                  var i3 = n4.completion;
                  if ("throw" === i3.type) {
                    var a3 = i3.arg;
                    A2(n4);
                  }
                  return a3;
                }
              }
              throw new Error("illegal catch attempt");
            }, delegateYield: function(t4, n4, i3) {
              return this.delegate = { iterator: L(t4), resultName: n4, nextLoc: i3 }, "next" === this.method && (this.arg = e3), y22;
            } }, t3;
          }
          function d2(e3, t3) {
            var n3 = "undefined" != typeof Symbol && e3[Symbol.iterator] || e3["@@iterator"];
            if (!n3) {
              if (Array.isArray(e3) || (n3 = (function(e4, t4) {
                if (!e4) return;
                if ("string" == typeof e4) return h2(e4, t4);
                var n4 = Object.prototype.toString.call(e4).slice(8, -1);
                "Object" === n4 && e4.constructor && (n4 = e4.constructor.name);
                if ("Map" === n4 || "Set" === n4) return Array.from(e4);
                if ("Arguments" === n4 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n4)) return h2(e4, t4);
              })(e3)) || t3) {
                n3 && (e3 = n3);
                var i3 = 0, a22 = function() {
                };
                return { s: a22, n: function() {
                  return i3 >= e3.length ? { done: true } : { done: false, value: e3[i3++] };
                }, e: function(e4) {
                  throw e4;
                }, f: a22 };
              }
              throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            }
            var r22, o22 = true, l22 = false;
            return { s: function() {
              n3 = n3.call(e3);
            }, n: function() {
              var e4 = n3.next();
              return o22 = e4.done, e4;
            }, e: function(e4) {
              l22 = true, r22 = e4;
            }, f: function() {
              try {
                o22 || null == n3.return || n3.return();
              } finally {
                if (l22) throw r22;
              }
            } };
          }
          function h2(e3, t3) {
            (null == t3 || t3 > e3.length) && (t3 = e3.length);
            for (var n3 = 0, i3 = new Array(t3); n3 < t3; n3++) i3[n3] = e3[n3];
            return i3;
          }
          function v2(e3, t3, n3, i3, a22, r22, o22) {
            try {
              var l22 = e3[r22](o22), s22 = l22.value;
            } catch (e4) {
              return void n3(e4);
            }
            l22.done ? t3(s22) : Promise.resolve(s22).then(i3, a22);
          }
          var m2, g2, y2 = t22.EventHandlers = { keyEvent: function(e3, t3, n3, i3, a22) {
            var o22 = this.inputmask, p22 = o22.opts, d22 = o22.dependencyLib, h22 = o22.maskset, v22 = this, m22 = d22(v22), g22 = e3.key, k2 = c2.caret.call(o22, v22), b2 = p22.onKeyDown.call(this, e3, c2.getBuffer.call(o22), k2, p22);
            if (void 0 !== b2) return b2;
            if (g22 === s2.keys.Backspace || g22 === s2.keys.Delete || r2.iphone && g22 === s2.keys.BACKSPACE_SAFARI || e3.ctrlKey && g22 === s2.keys.x && !("oncut" in v22)) e3.preventDefault(), u2.handleRemove.call(o22, v22, g22, k2), (0, l2.writeBuffer)(v22, c2.getBuffer.call(o22, true), h22.p, e3, v22.inputmask._valueGet() !== c2.getBuffer.call(o22).join(""));
            else if (g22 === s2.keys.End || g22 === s2.keys.PageDown) {
              e3.preventDefault();
              var x2 = c2.seekNext.call(o22, c2.getLastValidPosition.call(o22));
              c2.caret.call(o22, v22, e3.shiftKey ? k2.begin : x2, x2, true);
            } else g22 === s2.keys.Home && !e3.shiftKey || g22 === s2.keys.PageUp ? (e3.preventDefault(), c2.caret.call(o22, v22, 0, e3.shiftKey ? k2.begin : 0, true)) : p22.undoOnEscape && g22 === s2.keys.Escape && true !== e3.altKey ? ((0, l2.checkVal)(v22, true, false, o22.undoValue.split("")), m22.trigger("click")) : g22 !== s2.keys.Insert || e3.shiftKey || e3.ctrlKey || void 0 !== o22.userOptions.insertMode ? true === p22.tabThrough && g22 === s2.keys.Tab ? true === e3.shiftKey ? (k2.end = c2.seekPrevious.call(o22, k2.end, true), true === f2.getTest.call(o22, k2.end - 1).match.static && k2.end--, k2.begin = c2.seekPrevious.call(o22, k2.end, true), k2.begin >= 0 && k2.end > 0 && (e3.preventDefault(), c2.caret.call(o22, v22, k2.begin, k2.end))) : (k2.begin = c2.seekNext.call(o22, k2.begin, true), k2.end = c2.seekNext.call(o22, k2.begin, true), k2.end < h22.maskLength && k2.end--, k2.begin <= h22.maskLength && (e3.preventDefault(), c2.caret.call(o22, v22, k2.begin, k2.end))) : e3.shiftKey || (p22.insertModeVisual && false === p22.insertMode ? g22 === s2.keys.ArrowRight ? setTimeout((function() {
              var e4 = c2.caret.call(o22, v22);
              c2.caret.call(o22, v22, e4.begin);
            }), 0) : g22 === s2.keys.ArrowLeft && setTimeout((function() {
              var e4 = c2.translatePosition.call(o22, v22.inputmask.caretPos.begin);
              c2.translatePosition.call(o22, v22.inputmask.caretPos.end);
              o22.isRTL ? c2.caret.call(o22, v22, e4 + (e4 === h22.maskLength ? 0 : 1)) : c2.caret.call(o22, v22, e4 - (0 === e4 ? 0 : 1));
            }), 0) : void 0 === o22.keyEventHook || o22.keyEventHook(e3)) : u2.isSelection.call(o22, k2) ? p22.insertMode = !p22.insertMode : (p22.insertMode = !p22.insertMode, c2.caret.call(o22, v22, k2.begin, k2.begin));
            return o22.isComposing = g22 == s2.keys.Process || g22 == s2.keys.Unidentified, o22.ignorable = g22.length > 1 && !("textarea" === v22.tagName.toLowerCase() && g22 == s2.keys.Enter), y2.keypressEvent.call(this, e3, t3, n3, i3, a22);
          }, keypressEvent: function(e3, t3, n3, i3, a22) {
            var r22 = this.inputmask || this, o22 = r22.opts, f22 = r22.dependencyLib, p22 = r22.maskset, d22 = r22.el, h22 = f22(d22), v22 = e3.key;
            if (true === t3 || e3.ctrlKey && e3.altKey && !r22.ignorable || !(e3.ctrlKey || e3.metaKey || r22.ignorable)) {
              if (v22) {
                var m22, g22 = t3 ? { begin: a22, end: a22 } : c2.caret.call(r22, d22);
                t3 || (v22 = o22.substitutes[v22] || v22), p22.writeOutBuffer = true;
                var y22 = u2.isValid.call(r22, g22, v22, i3, void 0, void 0, void 0, t3);
                if (false !== y22 && (c2.resetMaskSet.call(r22, true), m22 = void 0 !== y22.caret ? y22.caret : c2.seekNext.call(r22, y22.pos.begin ? y22.pos.begin : y22.pos), p22.p = m22), m22 = o22.numericInput && void 0 === y22.caret ? c2.seekPrevious.call(r22, m22) : m22, false !== n3 && (setTimeout((function() {
                  o22.onKeyValidation.call(d22, v22, y22);
                }), 0), p22.writeOutBuffer && false !== y22)) {
                  var k2 = c2.getBuffer.call(r22);
                  (0, l2.writeBuffer)(d22, k2, m22, e3, true !== t3);
                }
                if (e3.preventDefault(), t3) return false !== y22 && (y22.forwardPosition = m22), y22;
              }
            } else v22 === s2.keys.Enter && r22.undoValue !== r22._valueGet(true) && (r22.undoValue = r22._valueGet(true), setTimeout((function() {
              h22.trigger("change");
            }), 0));
          }, pasteEvent: (m2 = p2().mark((function e3(t3) {
            var n3, i3, a22, r22, s22, u22;
            return p2().wrap((function(e4) {
              for (; ; ) switch (e4.prev = e4.next) {
                case 0:
                  n3 = function(e5, n4, i4, a3, o22) {
                    var s3 = c2.caret.call(e5, n4, void 0, void 0, true), u3 = i4.substr(0, s3.begin), f22 = i4.substr(s3.end, i4.length);
                    if (u3 == (e5.isRTL ? c2.getBufferTemplate.call(e5).slice().reverse() : c2.getBufferTemplate.call(e5)).slice(0, s3.begin).join("") && (u3 = ""), f22 == (e5.isRTL ? c2.getBufferTemplate.call(e5).slice().reverse() : c2.getBufferTemplate.call(e5)).slice(s3.end).join("") && (f22 = ""), a3 = u3 + a3 + f22, e5.isRTL && true !== r22.numericInput) {
                      a3 = a3.split("");
                      var p22, h22 = d2(c2.getBufferTemplate.call(e5));
                      try {
                        for (h22.s(); !(p22 = h22.n()).done; ) {
                          var v22 = p22.value;
                          a3[0] === v22 && a3.shift();
                        }
                      } catch (e6) {
                        h22.e(e6);
                      } finally {
                        h22.f();
                      }
                      a3 = a3.reverse().join("");
                    }
                    var m22 = a3;
                    if ("function" == typeof o22) {
                      if (false === (m22 = o22.call(e5, m22, r22))) return false;
                      m22 || (m22 = i4);
                    }
                    (0, l2.checkVal)(n4, true, false, m22.toString().split(""), t3);
                  }, i3 = this, a22 = this.inputmask, r22 = a22.opts, s22 = a22._valueGet(true), a22.skipInputEvent = true, t3.clipboardData && t3.clipboardData.getData ? u22 = t3.clipboardData.getData("text/plain") : o2.default.clipboardData && o2.default.clipboardData.getData && (u22 = o2.default.clipboardData.getData("Text")), n3(a22, i3, s22, u22, r22.onBeforePaste), t3.preventDefault();
                case 7:
                case "end":
                  return e4.stop();
              }
            }), e3, this);
          })), g2 = function() {
            var e3 = this, t3 = arguments;
            return new Promise((function(n3, i3) {
              var a22 = m2.apply(e3, t3);
              function r22(e4) {
                v2(a22, n3, i3, r22, o22, "next", e4);
              }
              function o22(e4) {
                v2(a22, n3, i3, r22, o22, "throw", e4);
              }
              r22(void 0);
            }));
          }, function(e3) {
            return g2.apply(this, arguments);
          }), inputFallBackEvent: function(e3) {
            var t3 = this.inputmask, n3 = t3.opts, i3 = t3.dependencyLib;
            var a22, o22 = this, u22 = o22.inputmask._valueGet(true), p22 = (t3.isRTL ? c2.getBuffer.call(t3).slice().reverse() : c2.getBuffer.call(t3)).join(""), d22 = c2.caret.call(t3, o22, void 0, void 0, true);
            if (p22 !== u22) {
              if (a22 = (function(e4, i4, a3) {
                for (var r22, o3, l22, s22 = e4.substr(0, a3.begin).split(""), u3 = e4.substr(a3.begin).split(""), p3 = i4.substr(0, a3.begin).split(""), d3 = i4.substr(a3.begin).split(""), h3 = s22.length >= p3.length ? s22.length : p3.length, v22 = u3.length >= d3.length ? u3.length : d3.length, m22 = "", g22 = [], y22 = "~"; s22.length < h3; ) s22.push(y22);
                for (; p3.length < h3; ) p3.push(y22);
                for (; u3.length < v22; ) u3.unshift(y22);
                for (; d3.length < v22; ) d3.unshift(y22);
                var k2 = s22.concat(u3), b2 = p3.concat(d3);
                for (o3 = 0, r22 = k2.length; o3 < r22; o3++) switch (l22 = f2.getPlaceholder.call(t3, c2.translatePosition.call(t3, o3)), m22) {
                  case "insertText":
                    b2[o3 - 1] === k2[o3] && a3.begin == k2.length - 1 && g22.push(k2[o3]), o3 = r22;
                    break;
                  case "insertReplacementText":
                  case "deleteContentBackward":
                    k2[o3] === y22 ? a3.end++ : o3 = r22;
                    break;
                  default:
                    k2[o3] !== b2[o3] && (k2[o3 + 1] !== y22 && k2[o3 + 1] !== l22 && void 0 !== k2[o3 + 1] || (b2[o3] !== l22 || b2[o3 + 1] !== y22) && b2[o3] !== y22 ? b2[o3 + 1] === y22 && b2[o3] === k2[o3 + 1] ? (m22 = "insertText", g22.push(k2[o3]), a3.begin--, a3.end--) : k2[o3] !== l22 && k2[o3] !== y22 && (k2[o3 + 1] === y22 || b2[o3] !== k2[o3] && b2[o3 + 1] === k2[o3 + 1]) ? (m22 = "insertReplacementText", g22.push(k2[o3]), a3.begin--) : k2[o3] === y22 ? (m22 = "deleteContentBackward", (c2.isMask.call(t3, c2.translatePosition.call(t3, o3), true) || b2[o3] === n3.radixPoint) && a3.end++) : o3 = r22 : (m22 = "insertText", g22.push(k2[o3]), a3.begin--, a3.end--));
                }
                return { action: m22, data: g22, caret: a3 };
              })(u22, p22, d22), (o22.inputmask.shadowRoot || o22.ownerDocument).activeElement !== o22 && o22.focus(), (0, l2.writeBuffer)(o22, c2.getBuffer.call(t3)), c2.caret.call(t3, o22, d22.begin, d22.end, true), !r2.mobile && t3.skipNextInsert && "insertText" === e3.inputType && "insertText" === a22.action && t3.isComposing) return false;
              switch ("insertCompositionText" === e3.inputType && "insertText" === a22.action && t3.isComposing ? t3.skipNextInsert = true : t3.skipNextInsert = false, a22.action) {
                case "insertText":
                case "insertReplacementText":
                  a22.data.forEach((function(e4, n4) {
                    var a3 = new i3.Event("keypress");
                    a3.key = e4, t3.ignorable = false, y2.keypressEvent.call(o22, a3);
                  })), setTimeout((function() {
                    t3.$el.trigger("keyup");
                  }), 0);
                  break;
                case "deleteContentBackward":
                  var h22 = new i3.Event("keydown");
                  h22.key = s2.keys.Backspace, y2.keyEvent.call(o22, h22);
                  break;
                default:
                  (0, l2.applyInputValue)(o22, u22), c2.caret.call(t3, o22, d22.begin, d22.end, true);
              }
              e3.preventDefault();
            }
          }, setValueEvent: function(e3) {
            var t3 = this.inputmask, n3 = t3.dependencyLib, i3 = this, a22 = e3 && e3.detail ? e3.detail[0] : arguments[1];
            void 0 === a22 && (a22 = i3.inputmask._valueGet(true)), (0, l2.applyInputValue)(i3, a22, new n3.Event("input")), (e3.detail && void 0 !== e3.detail[1] || void 0 !== arguments[2]) && c2.caret.call(t3, i3, e3.detail ? e3.detail[1] : arguments[2]);
          }, focusEvent: function(e3) {
            var t3 = this.inputmask, n3 = t3.opts, i3 = t3 && t3._valueGet();
            n3.showMaskOnFocus && i3 !== c2.getBuffer.call(t3).join("") && (0, l2.writeBuffer)(this, c2.getBuffer.call(t3), c2.seekNext.call(t3, c2.getLastValidPosition.call(t3))), true !== n3.positionCaretOnTab || false !== t3.mouseEnter || u2.isComplete.call(t3, c2.getBuffer.call(t3)) && -1 !== c2.getLastValidPosition.call(t3) || y2.clickEvent.apply(this, [e3, true]), t3.undoValue = t3 && t3._valueGet(true);
          }, invalidEvent: function(e3) {
            this.inputmask.validationEvent = true;
          }, mouseleaveEvent: function() {
            var e3 = this.inputmask, t3 = e3.opts, n3 = this;
            e3.mouseEnter = false, t3.clearMaskOnLostFocus && (n3.inputmask.shadowRoot || n3.ownerDocument).activeElement !== n3 && (0, l2.HandleNativePlaceholder)(n3, e3.originalPlaceholder);
          }, clickEvent: function(e3, t3) {
            var n3 = this.inputmask;
            n3.clicked++;
            var i3 = this;
            if ((i3.inputmask.shadowRoot || i3.ownerDocument).activeElement === i3) {
              var a22 = c2.determineNewCaretPosition.call(n3, c2.caret.call(n3, i3), t3);
              void 0 !== a22 && c2.caret.call(n3, i3, a22);
            }
          }, cutEvent: function(e3) {
            var t3 = this.inputmask, n3 = t3.maskset, i3 = this, a22 = c2.caret.call(t3, i3), r22 = t3.isRTL ? c2.getBuffer.call(t3).slice(a22.end, a22.begin) : c2.getBuffer.call(t3).slice(a22.begin, a22.end), f22 = t3.isRTL ? r22.reverse().join("") : r22.join("");
            o2.default.navigator && o2.default.navigator.clipboard ? o2.default.navigator.clipboard.writeText(f22) : o2.default.clipboardData && o2.default.clipboardData.getData && o2.default.clipboardData.setData("Text", f22), u2.handleRemove.call(t3, i3, s2.keys.Delete, a22), (0, l2.writeBuffer)(i3, c2.getBuffer.call(t3), n3.p, e3, t3.undoValue !== t3._valueGet(true));
          }, blurEvent: function(e3) {
            var t3 = this.inputmask, n3 = t3.opts, i3 = t3.dependencyLib;
            t3.clicked = 0;
            var a22 = i3(this), r22 = this;
            if (r22.inputmask) {
              (0, l2.HandleNativePlaceholder)(r22, t3.originalPlaceholder);
              var o22 = r22.inputmask._valueGet(), s22 = c2.getBuffer.call(t3).slice();
              "" !== o22 && (n3.clearMaskOnLostFocus && (-1 === c2.getLastValidPosition.call(t3) && o22 === c2.getBufferTemplate.call(t3).join("") ? s22 = [] : l2.clearOptionalTail.call(t3, s22)), false === u2.isComplete.call(t3, s22) && (setTimeout((function() {
                a22.trigger("incomplete");
              }), 0), n3.clearIncomplete && (c2.resetMaskSet.call(t3, false), s22 = n3.clearMaskOnLostFocus ? [] : c2.getBufferTemplate.call(t3).slice())), (0, l2.writeBuffer)(r22, s22, void 0, e3)), o22 = t3._valueGet(true), t3.undoValue !== o22 && ("" != o22 || t3.undoValue != c2.getBufferTemplate.call(t3).join("") || t3.undoValue == c2.getBufferTemplate.call(t3).join("") && t3.maskset.validPositions.length > 0) && (t3.undoValue = o22, a22.trigger("change"));
            }
          }, mouseenterEvent: function() {
            var e3 = this.inputmask, t3 = e3.opts.showMaskOnHover, n3 = this;
            if (e3.mouseEnter = true, (n3.inputmask.shadowRoot || n3.ownerDocument).activeElement !== n3) {
              var i3 = (e3.isRTL ? c2.getBufferTemplate.call(e3).slice().reverse() : c2.getBufferTemplate.call(e3)).join("");
              t3 && (0, l2.HandleNativePlaceholder)(n3, i3);
            }
          }, submitEvent: function() {
            var e3 = this.inputmask, t3 = e3.opts;
            e3.undoValue !== e3._valueGet(true) && e3.$el.trigger("change"), -1 === c2.getLastValidPosition.call(e3) && e3._valueGet && e3._valueGet() === c2.getBufferTemplate.call(e3).join("") && e3._valueSet(""), t3.clearIncomplete && false === u2.isComplete.call(e3, c2.getBuffer.call(e3)) && e3._valueSet(""), t3.removeMaskOnSubmit && (e3._valueSet(e3.unmaskedvalue(), true), setTimeout((function() {
              (0, l2.writeBuffer)(e3.el, c2.getBuffer.call(e3));
            }), 0));
          }, resetEvent: function() {
            var e3 = this.inputmask;
            e3.refreshValue = true, setTimeout((function() {
              (0, l2.applyInputValue)(e3.el, e3._valueGet(true));
            }), 0);
          } };
        }, 9716: function(e22, t22, n22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.EventRuler = void 0;
          var i22, a2 = n22(7760), r2 = (i22 = n22(2394)) && i22.__esModule ? i22 : { default: i22 }, o2 = n22(2839), l2 = n22(8711);
          t22.EventRuler = { on: function(e3, t3, n3) {
            var i3 = e3.inputmask.dependencyLib, s2 = function(t4) {
              t4.originalEvent && (t4 = t4.originalEvent || t4, arguments[0] = t4);
              var s22, c2 = this, u2 = c2.inputmask, f2 = u2 ? u2.opts : void 0;
              if (void 0 === u2 && "FORM" !== this.nodeName) {
                var p2 = i3.data(c2, "_inputmask_opts");
                i3(c2).off(), p2 && new r2.default(p2).mask(c2);
              } else {
                if (["submit", "reset", "setvalue"].includes(t4.type) || "FORM" === this.nodeName || !(c2.disabled || c2.readOnly && !("keydown" === t4.type && t4.ctrlKey && t4.key === o2.keys.c || false === f2.tabThrough && t4.key === o2.keys.Tab))) {
                  switch (t4.type) {
                    case "input":
                      if (true === u2.skipInputEvent) return u2.skipInputEvent = false, t4.preventDefault();
                      break;
                    case "click":
                    case "focus":
                      return u2.validationEvent ? (u2.validationEvent = false, e3.blur(), (0, a2.HandleNativePlaceholder)(e3, (u2.isRTL ? l2.getBufferTemplate.call(u2).slice().reverse() : l2.getBufferTemplate.call(u2)).join("")), setTimeout((function() {
                        e3.focus();
                      }), f2.validationEventTimeOut), false) : (s22 = arguments, void setTimeout((function() {
                        e3.inputmask && n3.apply(c2, s22);
                      }), 0));
                  }
                  var d2 = n3.apply(c2, arguments);
                  return false === d2 && (t4.preventDefault(), t4.stopPropagation()), d2;
                }
                t4.preventDefault();
              }
            };
            ["submit", "reset"].includes(t3) ? (s2 = s2.bind(e3), null !== e3.form && i3(e3.form).on(t3, s2)) : i3(e3).on(t3, s2), e3.inputmask.events[t3] = e3.inputmask.events[t3] || [], e3.inputmask.events[t3].push(s2);
          }, off: function(e3, t3) {
            if (e3.inputmask && e3.inputmask.events) {
              var n3 = e3.inputmask.dependencyLib, i3 = e3.inputmask.events;
              for (var a22 in t3 && ((i3 = [])[t3] = e3.inputmask.events[t3]), i3) {
                for (var r22 = i3[a22]; r22.length > 0; ) {
                  var o22 = r22.pop();
                  ["submit", "reset"].includes(a22) ? null !== e3.form && n3(e3.form).off(a22, o22) : n3(e3).off(a22, o22);
                }
                delete e3.inputmask.events[a22];
              }
            }
          } };
        }, 219: function(e22, t22, n22) {
          var i22 = p2(n22(7184)), a2 = p2(n22(2394)), r2 = n22(2839), o2 = n22(8711), l2 = n22(4713);
          function s2(e3, t3) {
            return (function(e4) {
              if (Array.isArray(e4)) return e4;
            })(e3) || (function(e4, t4) {
              var n3 = null == e4 ? null : "undefined" != typeof Symbol && e4[Symbol.iterator] || e4["@@iterator"];
              if (null != n3) {
                var i3, a22, r22, o22, l22 = [], s22 = true, c22 = false;
                try {
                  if (r22 = (n3 = n3.call(e4)).next, 0 === t4) ;
                  else for (; !(s22 = (i3 = r22.call(n3)).done) && (l22.push(i3.value), l22.length !== t4); s22 = true) ;
                } catch (e5) {
                  c22 = true, a22 = e5;
                } finally {
                  try {
                    if (!s22 && null != n3.return && (o22 = n3.return(), Object(o22) !== o22)) return;
                  } finally {
                    if (c22) throw a22;
                  }
                }
                return l22;
              }
            })(e3, t3) || (function(e4, t4) {
              if (!e4) return;
              if ("string" == typeof e4) return c2(e4, t4);
              var n3 = Object.prototype.toString.call(e4).slice(8, -1);
              "Object" === n3 && e4.constructor && (n3 = e4.constructor.name);
              if ("Map" === n3 || "Set" === n3) return Array.from(e4);
              if ("Arguments" === n3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n3)) return c2(e4, t4);
            })(e3, t3) || (function() {
              throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            })();
          }
          function c2(e3, t3) {
            (null == t3 || t3 > e3.length) && (t3 = e3.length);
            for (var n3 = 0, i3 = new Array(t3); n3 < t3; n3++) i3[n3] = e3[n3];
            return i3;
          }
          function u2(e3) {
            return u2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
              return typeof e4;
            } : function(e4) {
              return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
            }, u2(e3);
          }
          function f2(e3, t3) {
            for (var n3 = 0; n3 < t3.length; n3++) {
              var i3 = t3[n3];
              i3.enumerable = i3.enumerable || false, i3.configurable = true, "value" in i3 && (i3.writable = true), Object.defineProperty(e3, (a22 = i3.key, r22 = void 0, r22 = (function(e4, t4) {
                if ("object" !== u2(e4) || null === e4) return e4;
                var n4 = e4[Symbol.toPrimitive];
                if (void 0 !== n4) {
                  var i4 = n4.call(e4, t4);
                  if ("object" !== u2(i4)) return i4;
                  throw new TypeError("@@toPrimitive must return a primitive value.");
                }
                return ("string" === t4 ? String : Number)(e4);
              })(a22, "string"), "symbol" === u2(r22) ? r22 : String(r22)), i3);
            }
            var a22, r22;
          }
          function p2(e3) {
            return e3 && e3.__esModule ? e3 : { default: e3 };
          }
          n22(1313);
          var d2 = a2.default.dependencyLib, h2 = (function() {
            function e3(t4, n4, i4, a22) {
              !(function(e4, t5) {
                if (!(e4 instanceof t5)) throw new TypeError("Cannot call a class as a function");
              })(this, e3), this.mask = t4, this.format = n4, this.opts = i4, this.inputmask = a22, this._date = new Date(1, 0, 1), this.initDateObject(t4, this.opts, this.inputmask);
            }
            var t3, n3;
            return t3 = e3, (n3 = [{ key: "date", get: function() {
              return void 0 === this._date && (this._date = new Date(1, 0, 1), this.initDateObject(void 0, this.opts, this.inputmask)), this._date;
            } }, { key: "initDateObject", value: function(e4, t4, n4) {
              var i4;
              for (P(t4).lastIndex = 0; i4 = P(t4).exec(this.format); ) {
                var a22 = /\d+$/.exec(i4[0]), r22 = a22 ? i4[0][0] + "x" : i4[0], o22 = void 0;
                if (void 0 !== e4) {
                  if (a22) {
                    var s22 = P(t4).lastIndex, c22 = j2.call(n4, i4.index, t4, n4 && n4.maskset);
                    P(t4).lastIndex = s22, o22 = e4.slice(0, e4.indexOf(c22.nextMatch[0]));
                  } else {
                    for (var u22 = i4[0][0], f22 = i4.index; n4 && (t4.placeholder[l2.getTest.call(n4, f22).match.placeholder] || l2.getTest.call(n4, f22).match.placeholder) === u22; ) f22++;
                    var p22 = f22 - i4.index;
                    o22 = e4.slice(0, p22 || y2[r22] && y2[r22][4] || r22.length);
                  }
                  e4 = e4.slice(o22.length);
                }
                Object.prototype.hasOwnProperty.call(y2, r22) && this.setValue(this, o22, r22, y2[r22][2], y2[r22][1]);
              }
            } }, { key: "setValue", value: function(e4, t4, n4, i4, a22) {
              if (void 0 !== t4) switch (i4) {
                case "ampm":
                  e4[i4] = t4, e4["raw" + i4] = t4.replace(/\s/g, "_");
                  break;
                case "month":
                  if ("mmm" === n4 || "mmmm" === n4) {
                    e4[i4] = _2("mmm" === n4 ? m2.monthNames.slice(0, 12).findIndex((function(e5) {
                      return t4.toLowerCase() === e5.toLowerCase();
                    })) + 1 : m2.monthNames.slice(12, 24).findIndex((function(e5) {
                      return t4.toLowerCase() === e5.toLowerCase();
                    })) + 1, 2), e4[i4] = "00" === e4[i4] ? "" : e4[i4].toString(), e4["raw" + i4] = e4[i4];
                    break;
                  }
                default:
                  e4[i4] = t4.replace(/[^0-9]/g, "0"), e4["raw" + i4] = t4.replace(/\s/g, "_");
              }
              if (void 0 !== a22) {
                var r22 = e4[i4];
                ("day" === i4 && 29 === parseInt(r22) || "month" === i4 && 2 === parseInt(r22)) && (29 !== parseInt(e4.day) || 2 !== parseInt(e4.month) || "" !== e4.year && void 0 !== e4.year || e4._date.setFullYear(2012, 1, 29)), "day" === i4 && (g2 = true, 0 === parseInt(r22) && (r22 = 1)), "month" === i4 && (g2 = true), "year" === i4 && (g2 = true, r22.length < y2[n4][4] && (r22 = _2(r22, y2[n4][4], true))), ("" !== r22 && !isNaN(r22) || "ampm" === i4) && a22.call(e4._date, r22);
              }
            } }, { key: "reset", value: function() {
              this._date = new Date(1, 0, 1);
            } }, { key: "reInit", value: function() {
              this._date = void 0, this.date;
            } }]) && f2(t3.prototype, n3), Object.defineProperty(t3, "prototype", { writable: false }), e3;
          })(), v2 = (/* @__PURE__ */ new Date()).getFullYear(), m2 = a2.default.prototype.i18n, g2 = false, y2 = { d: ["[1-9]|[12][0-9]|3[01]", Date.prototype.setDate, "day", Date.prototype.getDate], dd: ["0[1-9]|[12][0-9]|3[01]", Date.prototype.setDate, "day", function() {
            return _2(Date.prototype.getDate.call(this), 2);
          }], ddd: [""], dddd: [""], m: ["[1-9]|1[012]", function(e3) {
            var t3 = e3 ? parseInt(e3) : 0;
            return t3 > 0 && t3--, Date.prototype.setMonth.call(this, t3);
          }, "month", function() {
            return Date.prototype.getMonth.call(this) + 1;
          }], mm: ["0[1-9]|1[012]", function(e3) {
            var t3 = e3 ? parseInt(e3) : 0;
            return t3 > 0 && t3--, Date.prototype.setMonth.call(this, t3);
          }, "month", function() {
            return _2(Date.prototype.getMonth.call(this) + 1, 2);
          }], mmm: [m2.monthNames.slice(0, 12).join("|"), function(e3) {
            var t3 = m2.monthNames.slice(0, 12).findIndex((function(t4) {
              return e3.toLowerCase() === t4.toLowerCase();
            }));
            return -1 !== t3 && Date.prototype.setMonth.call(this, t3);
          }, "month", function() {
            return m2.monthNames.slice(0, 12)[Date.prototype.getMonth.call(this)];
          }], mmmm: [m2.monthNames.slice(12, 24).join("|"), function(e3) {
            var t3 = m2.monthNames.slice(12, 24).findIndex((function(t4) {
              return e3.toLowerCase() === t4.toLowerCase();
            }));
            return -1 !== t3 && Date.prototype.setMonth.call(this, t3);
          }, "month", function() {
            return m2.monthNames.slice(12, 24)[Date.prototype.getMonth.call(this)];
          }], yy: ["[0-9]{2}", function(e3) {
            var t3 = (/* @__PURE__ */ new Date()).getFullYear().toString().slice(0, 2);
            Date.prototype.setFullYear.call(this, "".concat(t3).concat(e3));
          }, "year", function() {
            return _2(Date.prototype.getFullYear.call(this), 2);
          }, 2], yyyy: ["[0-9]{4}", Date.prototype.setFullYear, "year", function() {
            return _2(Date.prototype.getFullYear.call(this), 4);
          }, 4], h: ["[1-9]|1[0-2]", Date.prototype.setHours, "hours", Date.prototype.getHours], hh: ["0[1-9]|1[0-2]", Date.prototype.setHours, "hours", function() {
            return _2(Date.prototype.getHours.call(this), 2);
          }], hx: [function(e3) {
            return "[0-9]{".concat(e3, "}");
          }, Date.prototype.setHours, "hours", function(e3) {
            return Date.prototype.getHours;
          }], H: ["1?[0-9]|2[0-3]", Date.prototype.setHours, "hours", Date.prototype.getHours], HH: ["0[0-9]|1[0-9]|2[0-3]", Date.prototype.setHours, "hours", function() {
            return _2(Date.prototype.getHours.call(this), 2);
          }], Hx: [function(e3) {
            return "[0-9]{".concat(e3, "}");
          }, Date.prototype.setHours, "hours", function(e3) {
            return function() {
              return _2(Date.prototype.getHours.call(this), e3);
            };
          }], M: ["[1-5]?[0-9]", Date.prototype.setMinutes, "minutes", Date.prototype.getMinutes], MM: ["0[0-9]|1[0-9]|2[0-9]|3[0-9]|4[0-9]|5[0-9]", Date.prototype.setMinutes, "minutes", function() {
            return _2(Date.prototype.getMinutes.call(this), 2);
          }], s: ["[1-5]?[0-9]", Date.prototype.setSeconds, "seconds", Date.prototype.getSeconds], ss: ["0[0-9]|1[0-9]|2[0-9]|3[0-9]|4[0-9]|5[0-9]", Date.prototype.setSeconds, "seconds", function() {
            return _2(Date.prototype.getSeconds.call(this), 2);
          }], l: ["[0-9]{3}", Date.prototype.setMilliseconds, "milliseconds", function() {
            return _2(Date.prototype.getMilliseconds.call(this), 3);
          }, 3], L: ["[0-9]{2}", Date.prototype.setMilliseconds, "milliseconds", function() {
            return _2(Date.prototype.getMilliseconds.call(this), 2);
          }, 2], t: ["[ap]", b2, "ampm", x2, 1], tt: ["[ap]m", b2, "ampm", x2, 2], T: ["[AP]", b2, "ampm", x2, 1], TT: ["[AP]M", b2, "ampm", x2, 2], Z: [".*", void 0, "Z", function() {
            var e3 = this.toString().match(/\((.+)\)/)[1];
            e3.includes(" ") && (e3 = (e3 = e3.replace("-", " ").toUpperCase()).split(" ").map((function(e4) {
              return s2(e4, 1)[0];
            })).join(""));
            return e3;
          }], o: [""], S: [""] }, k2 = { isoDate: "yyyy-mm-dd", isoTime: "HH:MM:ss", isoDateTime: "yyyy-mm-dd'T'HH:MM:ss", isoUtcDateTime: "UTC:yyyy-mm-dd'T'HH:MM:ss'Z'" };
          function b2(e3) {
            var t3 = this.getHours();
            e3.toLowerCase().includes("p") ? this.setHours(t3 + 12) : e3.toLowerCase().includes("a") && t3 >= 12 && this.setHours(t3 - 12);
          }
          function x2() {
            var e3 = this.getHours();
            return (e3 = e3 || 12) >= 12 ? "PM" : "AM";
          }
          function w2(e3) {
            var t3 = /\d+$/.exec(e3[0]);
            if (t3 && void 0 !== t3[0]) {
              var n3 = y2[e3[0][0] + "x"].slice("");
              return n3[0] = n3[0](t3[0]), n3[3] = n3[3](t3[0]), n3;
            }
            if (y2[e3[0]]) return y2[e3[0]];
          }
          function P(e3) {
            if (!e3.tokenizer) {
              var t3 = [], n3 = [];
              for (var i3 in y2) if (/\.*x$/.test(i3)) {
                var a22 = i3[0] + "\\d+";
                -1 === n3.indexOf(a22) && n3.push(a22);
              } else -1 === t3.indexOf(i3[0]) && t3.push(i3[0]);
              e3.tokenizer = "(" + (n3.length > 0 ? n3.join("|") + "|" : "") + t3.join("+|") + ")+?|.", e3.tokenizer = new RegExp(e3.tokenizer, "g");
            }
            return e3.tokenizer;
          }
          function S2(e3, t3, n3) {
            if (!g2) return true;
            if (void 0 === e3.rawday || !isFinite(e3.rawday) && new Date(e3.date.getFullYear(), isFinite(e3.rawmonth) ? e3.month : e3.date.getMonth() + 1, 0).getDate() >= e3.day || "29" == e3.day && (!isFinite(e3.rawyear) || void 0 === e3.rawyear || "" === e3.rawyear) || new Date(e3.date.getFullYear(), isFinite(e3.rawmonth) ? e3.month : e3.date.getMonth() + 1, 0).getDate() >= e3.day) return t3;
            if ("29" == e3.day) {
              var i3 = j2.call(this, t3.pos, n3, this.maskset);
              if (i3.targetMatch && "yyyy" === i3.targetMatch[0] && t3.pos - i3.targetMatchIndex == 2) return t3.remove = t3.pos + 1, t3;
            } else if (2 == e3.date.getMonth() && "30" == e3.day && void 0 !== t3.c) return e3.day = "03", e3.date.setDate(3), e3.date.setMonth(1), t3.insert = [{ pos: t3.pos, c: "0" }, { pos: t3.pos + 1, c: t3.c }], t3.caret = o2.seekNext.call(this, t3.pos + 1), t3;
            return false;
          }
          function O2(e3, t3, n3, a22) {
            var r22, o22, l22 = "", s22 = 0, c22 = {};
            for (P(n3).lastIndex = 0; r22 = P(n3).exec(e3); ) {
              if (void 0 === t3) if (o22 = w2(r22)) l22 += "(" + o22[0] + ")", n3.placeholder && "" !== n3.placeholder ? (c22[s22] = n3.placeholder[r22.index % n3.placeholder.length], c22[n3.placeholder[r22.index % n3.placeholder.length]] = r22[0].charAt(0)) : c22[s22] = r22[0].charAt(0);
              else switch (r22[0]) {
                case "[":
                  l22 += "(";
                  break;
                case "]":
                  l22 += ")?";
                  break;
                default:
                  l22 += (0, i22.default)(r22[0]), c22[s22] = r22[0].charAt(0);
              }
              else if (o22 = w2(r22)) if (true !== a22 && o22[3]) l22 += o22[3].call(t3.date);
              else o22[2] ? l22 += t3["raw" + o22[2]] : l22 += r22[0];
              else l22 += r22[0];
              s22++;
            }
            return void 0 === t3 && (n3.placeholder = c22), l22;
          }
          function _2(e3, t3, n3) {
            for (e3 = String(e3), t3 = t3 || 2; e3.length < t3; ) e3 = n3 ? e3 + "0" : "0" + e3;
            return e3;
          }
          function M2(e3, t3, n3) {
            return "string" == typeof e3 ? new h2(e3, t3, n3, this) : e3 && "object" === u2(e3) && Object.prototype.hasOwnProperty.call(e3, "date") ? e3 : void 0;
          }
          function E2(e3, t3) {
            return O2(t3.inputFormat, { date: e3 }, t3);
          }
          function j2(e3, t3, n3) {
            var i3, a22, r22 = this, o22 = n3 && n3.tests[e3] ? t3.placeholder[n3.tests[e3][0].match.placeholder] || n3.tests[e3][0].match.placeholder : "", s22 = 0, c22 = 0;
            for (P(t3).lastIndex = 0; a22 = P(t3).exec(t3.inputFormat); ) {
              var u22 = /\d+$/.exec(a22[0]);
              if (u22) c22 = parseInt(u22[0]);
              else {
                for (var f22 = a22[0][0], p22 = s22; r22 && (t3.placeholder[l2.getTest.call(r22, p22).match.placeholder] || l2.getTest.call(r22, p22).match.placeholder) === f22; ) p22++;
                0 === (c22 = p22 - s22) && (c22 = a22[0].length);
              }
              if (s22 += c22, -1 != a22[0].indexOf(o22) || s22 >= e3 + 1) {
                i3 = a22, a22 = P(t3).exec(t3.inputFormat);
                break;
              }
            }
            return { targetMatchIndex: s22 - c22, nextMatch: a22, targetMatch: i3 };
          }
          a2.default.extendAliases({ datetime: { mask: function(e3) {
            return e3.numericInput = false, y2.S = m2.ordinalSuffix.join("|"), e3.inputFormat = k2[e3.inputFormat] || e3.inputFormat, e3.displayFormat = k2[e3.displayFormat] || e3.displayFormat || e3.inputFormat, e3.outputFormat = k2[e3.outputFormat] || e3.outputFormat || e3.inputFormat, e3.regex = O2(e3.inputFormat, void 0, e3), e3.min = M2(e3.min, e3.inputFormat, e3), e3.max = M2(e3.max, e3.inputFormat, e3), null;
          }, placeholder: "", inputFormat: "isoDateTime", displayFormat: null, outputFormat: null, min: null, max: null, skipOptionalPartCharacter: "", preValidation: function(e3, t3, n3, i3, a22, r22, o22, l22) {
            if (l22) return true;
            if (isNaN(n3) && e3[t3] !== n3) {
              var s22 = j2.call(this, t3, a22, r22);
              if (s22.nextMatch && s22.nextMatch[0] === n3 && s22.targetMatch[0].length > 1) {
                var c22 = w2(s22.targetMatch)[0];
                if (new RegExp(c22).test("0" + e3[t3 - 1])) return e3[t3] = e3[t3 - 1], e3[t3 - 1] = "0", { fuzzy: true, buffer: e3, refreshFromBuffer: { start: t3 - 1, end: t3 + 1 }, pos: t3 + 1 };
              }
            }
            return true;
          }, postValidation: function(e3, t3, n3, i3, a22, r22, o22, s22) {
            var c22, u22, f22 = this;
            if (o22) return true;
            if (false === i3 && (((c22 = j2.call(f22, t3 + 1, a22, r22)).targetMatch && c22.targetMatchIndex === t3 && c22.targetMatch[0].length > 1 && void 0 !== y2[c22.targetMatch[0]] || (c22 = j2.call(f22, t3 + 2, a22, r22)).targetMatch && c22.targetMatchIndex === t3 + 1 && c22.targetMatch[0].length > 1 && void 0 !== y2[c22.targetMatch[0]]) && (u22 = w2(c22.targetMatch)[0]), void 0 !== u22 && (void 0 !== r22.validPositions[t3 + 1] && new RegExp(u22).test(n3 + "0") ? (e3[t3] = n3, e3[t3 + 1] = "0", i3 = { pos: t3 + 2, caret: t3 }) : new RegExp(u22).test("0" + n3) && (e3[t3] = "0", e3[t3 + 1] = n3, i3 = { pos: t3 + 2 })), false === i3)) return i3;
            if (i3.fuzzy && (e3 = i3.buffer, t3 = i3.pos), (c22 = j2.call(f22, t3, a22, r22)).targetMatch && c22.targetMatch[0] && void 0 !== y2[c22.targetMatch[0]]) {
              var p22 = w2(c22.targetMatch);
              u22 = p22[0];
              var d22 = e3.slice(c22.targetMatchIndex, c22.targetMatchIndex + c22.targetMatch[0].length);
              if (false === new RegExp(u22).test(d22.join("")) && 2 === c22.targetMatch[0].length && r22.validPositions[c22.targetMatchIndex] && r22.validPositions[c22.targetMatchIndex + 1] && (r22.validPositions[c22.targetMatchIndex + 1].input = "0"), "year" == p22[2]) for (var h22 = l2.getMaskTemplate.call(f22, false, 1, void 0, true), m22 = t3 + 1; m22 < e3.length; m22++) e3[m22] = h22[m22], r22.validPositions.splice(t3 + 1, 1);
            }
            var g22 = i3, k22 = M2.call(f22, e3.join(""), a22.inputFormat, a22);
            return g22 && !isNaN(k22.date.getTime()) && (a22.prefillYear && (g22 = (function(e4, t4, n4) {
              if (e4.year !== e4.rawyear) {
                var i4 = v2.toString(), a3 = e4.rawyear.replace(/[^0-9]/g, ""), r3 = i4.slice(0, a3.length), o3 = i4.slice(a3.length);
                if (2 === a3.length && a3 === r3) {
                  var l22 = new Date(v2, e4.month - 1, e4.day);
                  e4.day == l22.getDate() && (!n4.max || n4.max.date.getTime() >= l22.getTime()) && (e4.date.setFullYear(v2), e4.year = i4, t4.insert = [{ pos: t4.pos + 1, c: o3[0] }, { pos: t4.pos + 2, c: o3[1] }]);
                }
              }
              return t4;
            })(k22, g22, a22)), g22 = (function(e4, t4, n4, i4, a3) {
              if (!t4) return t4;
              if (t4 && n4.min && !isNaN(n4.min.date.getTime())) {
                var r3;
                for (e4.reset(), P(n4).lastIndex = 0; r3 = P(n4).exec(n4.inputFormat); ) {
                  var o3;
                  if ((o3 = w2(r3)) && o3[3]) {
                    for (var l22 = o3[1], s3 = e4[o3[2]], c3 = n4.min[o3[2]], u3 = n4.max ? n4.max[o3[2]] : c3 + 1, f3 = [], p3 = false, d3 = 0; d3 < c3.length; d3++) void 0 !== i4.validPositions[d3 + r3.index] || p3 ? (f3[d3] = s3[d3], p3 = p3 || s3[d3] > c3[d3]) : (d3 + r3.index == 0 && s3[d3] < c3[d3] ? (f3[d3] = s3[d3], p3 = true) : f3[d3] = c3[d3], "year" === o3[2] && s3.length - 1 == d3 && c3 != u3 && (f3 = (parseInt(f3.join("")) + 1).toString().split("")), "ampm" === o3[2] && c3 != u3 && n4.min.date.getTime() > e4.date.getTime() && (f3[d3] = u3[d3]));
                    l22.call(e4._date, f3.join(""));
                  }
                }
                t4 = n4.min.date.getTime() <= e4.date.getTime(), e4.reInit();
              }
              return t4 && n4.max && (isNaN(n4.max.date.getTime()) || (t4 = n4.max.date.getTime() >= e4.date.getTime())), t4;
            })(k22, g22 = S2.call(f22, k22, g22, a22), a22, r22)), void 0 !== t3 && g22 && i3.pos !== t3 ? { buffer: O2(a22.inputFormat, k22, a22).split(""), refreshFromBuffer: { start: t3, end: i3.pos }, pos: i3.caret || i3.pos } : g22;
          }, onKeyDown: function(e3, t3, n3, i3) {
            e3.ctrlKey && e3.key === r2.keys.ArrowRight && (this.inputmask._valueSet(E2(/* @__PURE__ */ new Date(), i3)), d2(this).trigger("setvalue"));
          }, onUnMask: function(e3, t3, n3) {
            return t3 ? O2(n3.outputFormat, M2.call(this, e3, n3.inputFormat, n3), n3, true) : t3;
          }, casing: function(e3, t3, n3, i3) {
            if (0 == t3.nativeDef.indexOf("[ap]")) return e3.toLowerCase();
            if (0 == t3.nativeDef.indexOf("[AP]")) return e3.toUpperCase();
            var a22 = l2.getTest.call(this, [n3 - 1]);
            return 0 == a22.match.def.indexOf("[AP]") || 0 === n3 || a22 && a22.input === String.fromCharCode(r2.keyCode.Space) || a22 && a22.match.def === String.fromCharCode(r2.keyCode.Space) ? e3.toUpperCase() : e3.toLowerCase();
          }, onBeforeMask: function(e3, t3) {
            return "[object Date]" === Object.prototype.toString.call(e3) && (e3 = E2(e3, t3)), e3;
          }, insertMode: false, insertModeVisual: false, shiftPositions: false, keepStatic: false, inputmode: "numeric", prefillYear: true } });
        }, 1313: function(e22, t22, n22) {
          var i22, a2 = (i22 = n22(2394)) && i22.__esModule ? i22 : { default: i22 };
          a2.default.dependencyLib.extend(true, a2.default.prototype.i18n, { dayNames: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], monthNames: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], ordinalSuffix: ["st", "nd", "rd", "th"] });
        }, 3851: function(e22, t22, n22) {
          var i22, a2 = (i22 = n22(2394)) && i22.__esModule ? i22 : { default: i22 }, r2 = n22(8711), o2 = n22(4713);
          function l2(e3) {
            return (function(e4) {
              if (Array.isArray(e4)) return s2(e4);
            })(e3) || (function(e4) {
              if ("undefined" != typeof Symbol && null != e4[Symbol.iterator] || null != e4["@@iterator"]) return Array.from(e4);
            })(e3) || (function(e4, t3) {
              if (!e4) return;
              if ("string" == typeof e4) return s2(e4, t3);
              var n3 = Object.prototype.toString.call(e4).slice(8, -1);
              "Object" === n3 && e4.constructor && (n3 = e4.constructor.name);
              if ("Map" === n3 || "Set" === n3) return Array.from(e4);
              if ("Arguments" === n3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n3)) return s2(e4, t3);
            })(e3) || (function() {
              throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            })();
          }
          function s2(e3, t3) {
            (null == t3 || t3 > e3.length) && (t3 = e3.length);
            for (var n3 = 0, i3 = new Array(t3); n3 < t3; n3++) i3[n3] = e3[n3];
            return i3;
          }
          a2.default.extendDefinitions({ A: { validator: "[A-Za-zА-яЁёÀ-ÿµ]", casing: "upper" }, "&": { validator: "[0-9A-Za-zА-яЁёÀ-ÿµ]", casing: "upper" }, "#": { validator: "[0-9A-Fa-f]", casing: "upper" } });
          var c2 = /25[0-5]|2[0-4][0-9]|[01][0-9][0-9]/;
          function u2(e3, t3, n3, i3, a22) {
            if (n3 - 1 > -1 && "." !== t3.buffer[n3 - 1] ? (e3 = t3.buffer[n3 - 1] + e3, e3 = n3 - 2 > -1 && "." !== t3.buffer[n3 - 2] ? t3.buffer[n3 - 2] + e3 : "0" + e3) : e3 = "00" + e3, a22.greedy && parseInt(e3) > 255 && c2.test("00" + e3.charAt(2))) {
              var r22 = [].concat(l2(t3.buffer.slice(0, n3)), [".", e3.charAt(2)]);
              if (r22.join("").match(/\./g).length < 4) return { refreshFromBuffer: true, buffer: r22, caret: n3 + 2 };
            }
            return c2.test(e3);
          }
          a2.default.extendAliases({ cssunit: { regex: "[+-]?[0-9]+\\.?([0-9]+)?(px|em|rem|ex|%|in|cm|mm|pt|pc)" }, url: { regex: "(https?|ftp)://.*", autoUnmask: false, keepStatic: false, tabThrough: true }, ip: { mask: "i{1,3}.j{1,3}.k{1,3}.l{1,3}", definitions: { i: { validator: u2 }, j: { validator: u2 }, k: { validator: u2 }, l: { validator: u2 } }, onUnMask: function(e3, t3, n3) {
            return e3;
          }, inputmode: "decimal", substitutes: { ",": "." } }, email: { mask: function(e3) {
            var t3 = e3.separator, n3 = e3.quantifier, i3 = "*{1,64}[.*{1,64}][.*{1,64}][.*{1,63}]@-{1,63}.-{1,63}[.-{1,63}][.-{1,63}]", a22 = i3;
            if (t3) for (var r22 = 0; r22 < n3; r22++) a22 += "[".concat(t3).concat(i3, "]");
            return a22;
          }, greedy: false, casing: "lower", separator: null, quantifier: 5, skipOptionalPartCharacter: "", onBeforePaste: function(e3, t3) {
            return (e3 = e3.toLowerCase()).replace("mailto:", "");
          }, definitions: { "*": { validator: "[0-9１-９A-Za-zА-яЁёÀ-ÿµ!#$%&'*+/=?^_`{|}~-]" }, "-": { validator: "[0-9A-Za-z-]" } }, onUnMask: function(e3, t3, n3) {
            return e3;
          }, inputmode: "email" }, mac: { mask: "##:##:##:##:##:##" }, vin: { mask: "V{13}9{4}", definitions: { V: { validator: "[A-HJ-NPR-Za-hj-npr-z\\d]", casing: "upper" } }, clearIncomplete: true, autoUnmask: true }, ssn: { mask: "999-99-9999", postValidation: function(e3, t3, n3, i3, a22, l22, s22) {
            var c22 = o2.getMaskTemplate.call(this, true, r2.getLastValidPosition.call(this), true, true);
            return /^(?!219-09-9999|078-05-1120)(?!666|000|9.{2}).{3}-(?!00).{2}-(?!0{4}).{4}$/.test(c22.join(""));
          } } });
        }, 207: function(e22, t22, n22) {
          var i22 = l2(n22(7184)), a2 = l2(n22(2394)), r2 = n22(2839), o2 = n22(8711);
          function l2(e3) {
            return e3 && e3.__esModule ? e3 : { default: e3 };
          }
          var s2 = a2.default.dependencyLib;
          function c2(e3, t3) {
            for (var n3 = "", i3 = 0; i3 < e3.length; i3++) a2.default.prototype.definitions[e3.charAt(i3)] || t3.definitions[e3.charAt(i3)] || t3.optionalmarker[0] === e3.charAt(i3) || t3.optionalmarker[1] === e3.charAt(i3) || t3.quantifiermarker[0] === e3.charAt(i3) || t3.quantifiermarker[1] === e3.charAt(i3) || t3.groupmarker[0] === e3.charAt(i3) || t3.groupmarker[1] === e3.charAt(i3) || t3.alternatormarker === e3.charAt(i3) ? n3 += "\\" + e3.charAt(i3) : n3 += e3.charAt(i3);
            return n3;
          }
          function u2(e3, t3, n3, i3) {
            if (e3.length > 0 && t3 > 0 && (!n3.digitsOptional || i3)) {
              var a22 = e3.indexOf(n3.radixPoint), r22 = false;
              n3.negationSymbol.back === e3[e3.length - 1] && (r22 = true, e3.length--), -1 === a22 && (e3.push(n3.radixPoint), a22 = e3.length - 1);
              for (var o22 = 1; o22 <= t3; o22++) isFinite(e3[a22 + o22]) || (e3[a22 + o22] = "0");
            }
            return r22 && e3.push(n3.negationSymbol.back), e3;
          }
          function f2(e3, t3) {
            var n3 = 0;
            for (var i3 in "+" === e3 && (n3 = o2.seekNext.call(this, t3.validPositions.length - 1)), t3.tests) if ((i3 = parseInt(i3)) >= n3) {
              for (var a22 = 0, r22 = t3.tests[i3].length; a22 < r22; a22++) if ((void 0 === t3.validPositions[i3] || "-" === e3) && t3.tests[i3][a22].match.def === e3) return i3 + (void 0 !== t3.validPositions[i3] && "-" !== e3 ? 1 : 0);
            }
            return n3;
          }
          function p2(e3, t3) {
            for (var n3 = -1, i3 = 0, a22 = t3.validPositions.length; i3 < a22; i3++) {
              var r22 = t3.validPositions[i3];
              if (r22 && r22.match.def === e3) {
                n3 = i3;
                break;
              }
            }
            return n3;
          }
          function d2(e3, t3, n3, i3, a22) {
            var r22 = t3.buffer ? t3.buffer.indexOf(a22.radixPoint) : -1, o22 = (-1 !== r22 || i3 && a22.jitMasking) && new RegExp(a22.definitions[9].validator).test(e3);
            return !i3 && a22._radixDance && -1 !== r22 && o22 && null == t3.validPositions[r22] ? { insert: { pos: r22 === n3 ? r22 + 1 : r22, c: a22.radixPoint }, pos: n3 } : o22;
          }
          a2.default.extendAliases({ numeric: { mask: function(e3) {
            e3.repeat = 0, e3.groupSeparator === e3.radixPoint && e3.digits && "0" !== e3.digits && ("." === e3.radixPoint ? e3.groupSeparator = "," : "," === e3.radixPoint ? e3.groupSeparator = "." : e3.groupSeparator = ""), " " === e3.groupSeparator && (e3.skipOptionalPartCharacter = void 0), e3.placeholder.length > 1 && (e3.placeholder = e3.placeholder.charAt(0)), "radixFocus" === e3.positionCaretOnClick && "" === e3.placeholder && (e3.positionCaretOnClick = "lvp");
            var t3 = "0", n3 = e3.radixPoint;
            true === e3.numericInput && void 0 === e3.__financeInput ? (t3 = "1", e3.positionCaretOnClick = "radixFocus" === e3.positionCaretOnClick ? "lvp" : e3.positionCaretOnClick, e3.digitsOptional = false, isNaN(e3.digits) && (e3.digits = 2), e3._radixDance = false, n3 = "," === e3.radixPoint ? "?" : "!", "" !== e3.radixPoint && void 0 === e3.definitions[n3] && (e3.definitions[n3] = {}, e3.definitions[n3].validator = "[" + e3.radixPoint + "]", e3.definitions[n3].placeholder = e3.radixPoint, e3.definitions[n3].static = true, e3.definitions[n3].generated = true)) : (e3.__financeInput = false, e3.numericInput = true);
            var a22, r22 = "[+]";
            if (r22 += c2(e3.prefix, e3), "" !== e3.groupSeparator ? (void 0 === e3.definitions[e3.groupSeparator] && (e3.definitions[e3.groupSeparator] = {}, e3.definitions[e3.groupSeparator].validator = "[" + e3.groupSeparator + "]", e3.definitions[e3.groupSeparator].placeholder = e3.groupSeparator, e3.definitions[e3.groupSeparator].static = true, e3.definitions[e3.groupSeparator].generated = true), r22 += e3._mask(e3)) : r22 += "9{+}", void 0 !== e3.digits && 0 !== e3.digits) {
              var o22 = e3.digits.toString().split(",");
              isFinite(o22[0]) && o22[1] && isFinite(o22[1]) ? r22 += n3 + t3 + "{" + e3.digits + "}" : (isNaN(e3.digits) || parseInt(e3.digits) > 0) && (e3.digitsOptional || e3.jitMasking ? (a22 = r22 + n3 + t3 + "{0," + e3.digits + "}", e3.keepStatic = true) : r22 += n3 + t3 + "{" + e3.digits + "}");
            } else e3.inputmode = "numeric";
            return r22 += c2(e3.suffix, e3), r22 += "[-]", a22 && (r22 = [a22 + c2(e3.suffix, e3) + "[-]", r22]), e3.greedy = false, (function(e4) {
              void 0 === e4.parseMinMaxOptions && (null !== e4.min && (e4.min = e4.min.toString().replace(new RegExp((0, i22.default)(e4.groupSeparator), "g"), ""), "," === e4.radixPoint && (e4.min = e4.min.replace(e4.radixPoint, ".")), e4.min = isFinite(e4.min) ? parseFloat(e4.min) : NaN, isNaN(e4.min) && (e4.min = Number.MIN_VALUE)), null !== e4.max && (e4.max = e4.max.toString().replace(new RegExp((0, i22.default)(e4.groupSeparator), "g"), ""), "," === e4.radixPoint && (e4.max = e4.max.replace(e4.radixPoint, ".")), e4.max = isFinite(e4.max) ? parseFloat(e4.max) : NaN, isNaN(e4.max) && (e4.max = Number.MAX_VALUE)), e4.parseMinMaxOptions = "done");
            })(e3), "" !== e3.radixPoint && e3.substituteRadixPoint && (e3.substitutes["." == e3.radixPoint ? "," : "."] = e3.radixPoint), r22;
          }, _mask: function(e3) {
            return "(" + e3.groupSeparator + "999){+|1}";
          }, digits: "*", digitsOptional: true, enforceDigitsOnBlur: false, radixPoint: ".", positionCaretOnClick: "radixFocus", _radixDance: true, groupSeparator: "", allowMinus: true, negationSymbol: { front: "-", back: "" }, prefix: "", suffix: "", min: null, max: null, SetMaxOnOverflow: false, step: 1, inputType: "text", unmaskAsNumber: false, roundingFN: Math.round, inputmode: "decimal", shortcuts: { k: "1000", m: "1000000" }, placeholder: "0", greedy: false, rightAlign: true, insertMode: true, autoUnmask: false, skipOptionalPartCharacter: "", usePrototypeDefinitions: false, stripLeadingZeroes: true, substituteRadixPoint: true, definitions: { 0: { validator: d2 }, 1: { validator: d2, definitionSymbol: "9" }, 9: { validator: "[0-9０-９٠-٩۰-۹]", definitionSymbol: "*" }, "+": { validator: function(e3, t3, n3, i3, a22) {
            return a22.allowMinus && ("-" === e3 || e3 === a22.negationSymbol.front);
          } }, "-": { validator: function(e3, t3, n3, i3, a22) {
            return a22.allowMinus && e3 === a22.negationSymbol.back;
          } } }, preValidation: function(e3, t3, n3, i3, a22, r22, o22, l22) {
            var s22 = this;
            if (false !== a22.__financeInput && n3 === a22.radixPoint) return false;
            var c22 = e3.indexOf(a22.radixPoint), u22 = t3;
            if (t3 = (function(e4, t4, n4, i4, a3) {
              return a3._radixDance && a3.numericInput && t4 !== a3.negationSymbol.back && e4 <= n4 && (n4 > 0 || t4 == a3.radixPoint) && (void 0 === i4.validPositions[e4 - 1] || i4.validPositions[e4 - 1].input !== a3.negationSymbol.back) && (e4 -= 1), e4;
            })(t3, n3, c22, r22, a22), "-" === n3 || n3 === a22.negationSymbol.front) {
              if (true !== a22.allowMinus) return false;
              var d22 = false, h2 = p2("+", r22), v2 = p2("-", r22);
              return -1 !== h2 && (d22 = [h2], -1 !== v2 && d22.push(v2)), false !== d22 ? { remove: d22, caret: u22 - a22.negationSymbol.back.length } : { insert: [{ pos: f2.call(s22, "+", r22), c: a22.negationSymbol.front, fromIsValid: true }, { pos: f2.call(s22, "-", r22), c: a22.negationSymbol.back, fromIsValid: void 0 }], caret: u22 + a22.negationSymbol.back.length };
            }
            if (n3 === a22.groupSeparator) return { caret: u22 };
            if (l22) return true;
            if (-1 !== c22 && true === a22._radixDance && false === i3 && n3 === a22.radixPoint && void 0 !== a22.digits && (isNaN(a22.digits) || parseInt(a22.digits) > 0) && c22 !== t3) {
              var m2 = f2.call(s22, a22.radixPoint, r22);
              return r22.validPositions[m2] && (r22.validPositions[m2].generatedInput = r22.validPositions[m2].generated || false), { caret: a22._radixDance && t3 === c22 - 1 ? c22 + 1 : c22 };
            }
            if (false === a22.__financeInput) {
              if (i3) {
                if (a22.digitsOptional) return { rewritePosition: o22.end };
                if (!a22.digitsOptional) {
                  if (o22.begin > c22 && o22.end <= c22) return n3 === a22.radixPoint ? { insert: { pos: c22 + 1, c: "0", fromIsValid: true }, rewritePosition: c22 } : { rewritePosition: c22 + 1 };
                  if (o22.begin < c22) return { rewritePosition: o22.begin - 1 };
                }
              } else if (!a22.showMaskOnHover && !a22.showMaskOnFocus && !a22.digitsOptional && a22.digits > 0 && "" === this.__valueGet.call(this.el)) return { rewritePosition: c22 };
            }
            return { rewritePosition: t3 };
          }, postValidation: function(e3, t3, n3, i3, a22, r22, o22) {
            if (false === i3) return i3;
            if (o22) return true;
            if (null !== a22.min || null !== a22.max) {
              var l22 = a22.onUnMask(e3.slice().reverse().join(""), void 0, s2.extend({}, a22, { unmaskAsNumber: true }));
              if (null !== a22.min && l22 < a22.min && (l22.toString().length > a22.min.toString().length || l22 < 0)) return false;
              if (null !== a22.max && l22 > a22.max) return !!a22.SetMaxOnOverflow && { refreshFromBuffer: true, buffer: u2(a22.max.toString().replace(".", a22.radixPoint).split(""), a22.digits, a22).reverse() };
            }
            return i3;
          }, onUnMask: function(e3, t3, n3) {
            if ("" === t3 && true === n3.nullable) return t3;
            var a22 = e3.replace(n3.prefix, "");
            return a22 = (a22 = a22.replace(n3.suffix, "")).replace(new RegExp((0, i22.default)(n3.groupSeparator), "g"), ""), "" !== n3.placeholder.charAt(0) && (a22 = a22.replace(new RegExp(n3.placeholder.charAt(0), "g"), "0")), n3.unmaskAsNumber ? ("" !== n3.radixPoint && -1 !== a22.indexOf(n3.radixPoint) && (a22 = a22.replace(i22.default.call(this, n3.radixPoint), ".")), a22 = (a22 = a22.replace(new RegExp("^" + (0, i22.default)(n3.negationSymbol.front)), "-")).replace(new RegExp((0, i22.default)(n3.negationSymbol.back) + "$"), ""), Number(a22)) : a22;
          }, isComplete: function(e3, t3) {
            var n3 = (t3.numericInput ? e3.slice().reverse() : e3).join("");
            return n3 = (n3 = (n3 = (n3 = (n3 = n3.replace(new RegExp("^" + (0, i22.default)(t3.negationSymbol.front)), "-")).replace(new RegExp((0, i22.default)(t3.negationSymbol.back) + "$"), "")).replace(t3.prefix, "")).replace(t3.suffix, "")).replace(new RegExp((0, i22.default)(t3.groupSeparator) + "([0-9]{3})", "g"), "$1"), "," === t3.radixPoint && (n3 = n3.replace((0, i22.default)(t3.radixPoint), ".")), isFinite(n3);
          }, onBeforeMask: function(e3, t3) {
            var n3;
            e3 = null !== (n3 = e3) && void 0 !== n3 ? n3 : "";
            var a22 = t3.radixPoint || ",";
            isFinite(t3.digits) && (t3.digits = parseInt(t3.digits)), "number" != typeof e3 && "number" !== t3.inputType || "" === a22 || (e3 = e3.toString().replace(".", a22));
            var r22 = "-" === e3.charAt(0) || e3.charAt(0) === t3.negationSymbol.front, o22 = e3.split(a22), l22 = o22[0].replace(/[^\-0-9]/g, ""), s22 = o22.length > 1 ? o22[1].replace(/[^0-9]/g, "") : "", c22 = o22.length > 1;
            e3 = l22 + ("" !== s22 ? a22 + s22 : s22);
            var f22 = 0;
            if ("" !== a22 && (f22 = t3.digitsOptional ? t3.digits < s22.length ? t3.digits : s22.length : t3.digits, "" !== s22 || !t3.digitsOptional)) {
              var p22 = Math.pow(10, f22 || 1);
              e3 = e3.replace((0, i22.default)(a22), "."), isNaN(parseFloat(e3)) || (e3 = (t3.roundingFN(parseFloat(e3) * p22) / p22).toFixed(f22)), e3 = e3.toString().replace(".", a22);
            }
            if (0 === t3.digits && -1 !== e3.indexOf(a22) && (e3 = e3.substring(0, e3.indexOf(a22))), null !== t3.min || null !== t3.max) {
              var d22 = e3.toString().replace(a22, ".");
              null !== t3.min && d22 < t3.min ? e3 = t3.min.toString().replace(".", a22) : null !== t3.max && d22 > t3.max && (e3 = t3.max.toString().replace(".", a22));
            }
            return r22 && "-" !== e3.charAt(0) && (e3 = "-" + e3), u2(e3.toString().split(""), f22, t3, c22).join("");
          }, onBeforeWrite: function(e3, t3, n3, a22) {
            function r22(e4, t4) {
              if (false !== a22.__financeInput || t4) {
                var n4 = e4.indexOf(a22.radixPoint);
                -1 !== n4 && e4.splice(n4, 1);
              }
              if ("" !== a22.groupSeparator) for (; -1 !== (n4 = e4.indexOf(a22.groupSeparator)); ) e4.splice(n4, 1);
              return e4;
            }
            var o22, l22;
            if (a22.stripLeadingZeroes && (l22 = (function(e4, t4) {
              var n4 = new RegExp("(^" + ("" !== t4.negationSymbol.front ? (0, i22.default)(t4.negationSymbol.front) + "?" : "") + (0, i22.default)(t4.prefix) + ")(.*)(" + (0, i22.default)(t4.suffix) + ("" != t4.negationSymbol.back ? (0, i22.default)(t4.negationSymbol.back) + "?" : "") + "$)").exec(e4.slice().reverse().join("")), a3 = n4 ? n4[2] : "", r3 = false;
              return a3 && (a3 = a3.split(t4.radixPoint.charAt(0))[0], r3 = new RegExp("^[0" + t4.groupSeparator + "]*").exec(a3)), !(!r3 || !(r3[0].length > 1 || r3[0].length > 0 && r3[0].length < a3.length)) && r3;
            })(t3, a22))) for (var c22 = t3.join("").lastIndexOf(l22[0].split("").reverse().join("")) - (l22[0] == l22.input ? 0 : 1), f22 = l22[0] == l22.input ? 1 : 0, p22 = l22[0].length - f22; p22 > 0; p22--) this.maskset.validPositions.splice(c22 + p22, 1), delete t3[c22 + p22];
            if (e3) switch (e3.type) {
              case "blur":
              case "checkval":
                if (null !== a22.min) {
                  var d22 = a22.onUnMask(t3.slice().reverse().join(""), void 0, s2.extend({}, a22, { unmaskAsNumber: true }));
                  if (null !== a22.min && d22 < a22.min) return { refreshFromBuffer: true, buffer: u2(a22.min.toString().replace(".", a22.radixPoint).split(""), a22.digits, a22).reverse() };
                }
                if (t3[t3.length - 1] === a22.negationSymbol.front) {
                  var h2 = new RegExp("(^" + ("" != a22.negationSymbol.front ? (0, i22.default)(a22.negationSymbol.front) + "?" : "") + (0, i22.default)(a22.prefix) + ")(.*)(" + (0, i22.default)(a22.suffix) + ("" != a22.negationSymbol.back ? (0, i22.default)(a22.negationSymbol.back) + "?" : "") + "$)").exec(r22(t3.slice(), true).reverse().join(""));
                  0 == (h2 ? h2[2] : "") && (o22 = { refreshFromBuffer: true, buffer: [0] });
                } else if ("" !== a22.radixPoint) {
                  t3.indexOf(a22.radixPoint) === a22.suffix.length && (o22 && o22.buffer ? o22.buffer.splice(0, 1 + a22.suffix.length) : (t3.splice(0, 1 + a22.suffix.length), o22 = { refreshFromBuffer: true, buffer: r22(t3) }));
                }
                if (a22.enforceDigitsOnBlur) {
                  var v2 = (o22 = o22 || {}) && o22.buffer || t3.slice().reverse();
                  o22.refreshFromBuffer = true, o22.buffer = u2(v2, a22.digits, a22, true).reverse();
                }
            }
            return o22;
          }, onKeyDown: function(e3, t3, n3, i3) {
            var a22, o22 = s2(this);
            if (3 != e3.location) {
              var l22, c22 = e3.key;
              if ((l22 = i3.shortcuts && i3.shortcuts[c22]) && l22.length > 1) return this.inputmask.__valueSet.call(this, parseFloat(this.inputmask.unmaskedvalue()) * parseInt(l22)), o22.trigger("setvalue"), false;
            }
            if (e3.ctrlKey) switch (e3.key) {
              case r2.keys.ArrowUp:
                return this.inputmask.__valueSet.call(this, parseFloat(this.inputmask.unmaskedvalue()) + parseInt(i3.step)), o22.trigger("setvalue"), false;
              case r2.keys.ArrowDown:
                return this.inputmask.__valueSet.call(this, parseFloat(this.inputmask.unmaskedvalue()) - parseInt(i3.step)), o22.trigger("setvalue"), false;
            }
            if (!e3.shiftKey && (e3.key === r2.keys.Delete || e3.key === r2.keys.Backspace || e3.key === r2.keys.BACKSPACE_SAFARI) && n3.begin !== t3.length) {
              if (t3[e3.key === r2.keys.Delete ? n3.begin - 1 : n3.end] === i3.negationSymbol.front) return a22 = t3.slice().reverse(), "" !== i3.negationSymbol.front && a22.shift(), "" !== i3.negationSymbol.back && a22.pop(), o22.trigger("setvalue", [a22.join(""), n3.begin]), false;
              if (true === i3._radixDance) {
                var f22, p22 = t3.indexOf(i3.radixPoint);
                if (i3.digitsOptional) {
                  if (0 === p22) return (a22 = t3.slice().reverse()).pop(), o22.trigger("setvalue", [a22.join(""), n3.begin >= a22.length ? a22.length : n3.begin]), false;
                } else if (-1 !== p22 && (n3.begin < p22 || n3.end < p22 || e3.key === r2.keys.Delete && (n3.begin === p22 || n3.begin - 1 === p22))) return n3.begin === n3.end && (e3.key === r2.keys.Backspace || e3.key === r2.keys.BACKSPACE_SAFARI ? n3.begin++ : e3.key === r2.keys.Delete && n3.begin - 1 === p22 && (f22 = s2.extend({}, n3), n3.begin--, n3.end--)), (a22 = t3.slice().reverse()).splice(a22.length - n3.begin, n3.begin - n3.end + 1), a22 = u2(a22, i3.digits, i3).join(""), f22 && (n3 = f22), o22.trigger("setvalue", [a22, n3.begin >= a22.length ? p22 + 1 : n3.begin]), false;
              }
            }
          } }, currency: { prefix: "", groupSeparator: ",", alias: "numeric", digits: 2, digitsOptional: false }, decimal: { alias: "numeric" }, integer: { alias: "numeric", inputmode: "numeric", digits: 0 }, percentage: { alias: "numeric", min: 0, max: 100, suffix: " %", digits: 0, allowMinus: false }, indianns: { alias: "numeric", _mask: function(e3) {
            return "(" + e3.groupSeparator + "99){*|1}(" + e3.groupSeparator + "999){1|1}";
          }, groupSeparator: ",", radixPoint: ".", placeholder: "0", digits: 2, digitsOptional: false } });
        }, 9380: function(e22, t22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.default = void 0;
          var n22 = !("undefined" == typeof window || !window.document || !window.document.createElement);
          t22.default = n22 ? window : {};
        }, 7760: function(e22, t22, n22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.HandleNativePlaceholder = function(e3, t3) {
            var n3 = e3 ? e3.inputmask : this;
            if (i22.ie) {
              if (e3.inputmask._valueGet() !== t3 && (e3.placeholder !== t3 || "" === e3.placeholder)) {
                var a22 = o2.getBuffer.call(n3).slice(), r22 = e3.inputmask._valueGet();
                if (r22 !== t3) {
                  var l22 = o2.getLastValidPosition.call(n3);
                  -1 === l22 && r22 === o2.getBufferTemplate.call(n3).join("") ? a22 = [] : -1 !== l22 && u2.call(n3, a22), p2(e3, a22);
                }
              }
            } else e3.placeholder !== t3 && (e3.placeholder = t3, "" === e3.placeholder && e3.removeAttribute("placeholder"));
          }, t22.applyInputValue = c2, t22.checkVal = f2, t22.clearOptionalTail = u2, t22.unmaskedvalue = function(e3) {
            var t3 = e3 ? e3.inputmask : this, n3 = t3.opts, i3 = t3.maskset;
            if (e3) {
              if (void 0 === e3.inputmask) return e3.value;
              e3.inputmask && e3.inputmask.refreshValue && c2(e3, e3.inputmask._valueGet(true));
            }
            for (var a22 = [], r22 = i3.validPositions, l22 = 0, s22 = r22.length; l22 < s22; l22++) r22[l22] && r22[l22].match && (1 != r22[l22].match.static || Array.isArray(i3.metadata) && true !== r22[l22].generatedInput) && a22.push(r22[l22].input);
            var u22 = 0 === a22.length ? "" : (t3.isRTL ? a22.reverse() : a22).join("");
            if ("function" == typeof n3.onUnMask) {
              var f22 = (t3.isRTL ? o2.getBuffer.call(t3).slice().reverse() : o2.getBuffer.call(t3)).join("");
              u22 = n3.onUnMask.call(t3, f22, u22, n3);
            }
            return u22;
          }, t22.writeBuffer = p2;
          var i22 = n22(9845), a2 = n22(6030), r2 = n22(2839), o2 = n22(8711), l2 = n22(7215), s2 = n22(4713);
          function c2(e3, t3, n3) {
            var i3 = e3 ? e3.inputmask : this, a22 = i3.opts;
            e3.inputmask.refreshValue = false, "function" == typeof a22.onBeforeMask && (t3 = a22.onBeforeMask.call(i3, t3, a22) || t3), f2(e3, true, false, t3 = (t3 || "").toString().split(""), n3), i3.undoValue = i3._valueGet(true), (a22.clearMaskOnLostFocus || a22.clearIncomplete) && e3.inputmask._valueGet() === o2.getBufferTemplate.call(i3).join("") && -1 === o2.getLastValidPosition.call(i3) && e3.inputmask._valueSet("");
          }
          function u2(e3) {
            e3.length = 0;
            for (var t3, n3 = s2.getMaskTemplate.call(this, true, 0, true, void 0, true); void 0 !== (t3 = n3.shift()); ) e3.push(t3);
            return e3;
          }
          function f2(e3, t3, n3, i3, r22) {
            var c22, u22 = e3 ? e3.inputmask : this, f22 = u22.maskset, d2 = u22.opts, h2 = u22.dependencyLib, v2 = i3.slice(), m2 = "", g2 = -1, y2 = d2.skipOptionalPartCharacter;
            d2.skipOptionalPartCharacter = "", o2.resetMaskSet.call(u22, false), u22.clicked = 0, g2 = d2.radixPoint ? o2.determineNewCaretPosition.call(u22, { begin: 0, end: 0 }, false, false === d2.__financeInput ? "radixFocus" : void 0).begin : 0, f22.p = g2, u22.caretPos = { begin: g2 };
            var k2 = [], b2 = u22.caretPos;
            if (v2.forEach((function(e4, t4) {
              if (void 0 !== e4) {
                var i4 = new h2.Event("_checkval");
                i4.key = e4, m2 += e4;
                var r3 = o2.getLastValidPosition.call(u22, void 0, true);
                !(function(e5, t5) {
                  for (var n4 = s2.getMaskTemplate.call(u22, true, 0).slice(e5, o2.seekNext.call(u22, e5, false, false)).join("").replace(/'/g, ""), i5 = n4.indexOf(t5); i5 > 0 && " " === n4[i5 - 1]; ) i5--;
                  var a22 = 0 === i5 && !o2.isMask.call(u22, e5) && (s2.getTest.call(u22, e5).match.nativeDef === t5.charAt(0) || true === s2.getTest.call(u22, e5).match.static && s2.getTest.call(u22, e5).match.nativeDef === "'" + t5.charAt(0) || " " === s2.getTest.call(u22, e5).match.nativeDef && (s2.getTest.call(u22, e5 + 1).match.nativeDef === t5.charAt(0) || true === s2.getTest.call(u22, e5 + 1).match.static && s2.getTest.call(u22, e5 + 1).match.nativeDef === "'" + t5.charAt(0)));
                  if (!a22 && i5 > 0 && !o2.isMask.call(u22, e5, false, true)) {
                    var r4 = o2.seekNext.call(u22, e5);
                    u22.caretPos.begin < r4 && (u22.caretPos = { begin: r4 });
                  }
                  return a22;
                })(g2, m2) ? (c22 = a2.EventHandlers.keypressEvent.call(u22, i4, true, false, n3, u22.caretPos.begin)) && (g2 = u22.caretPos.begin + 1, m2 = "") : c22 = a2.EventHandlers.keypressEvent.call(u22, i4, true, false, n3, r3 + 1), c22 ? (void 0 !== c22.pos && f22.validPositions[c22.pos] && true === f22.validPositions[c22.pos].match.static && void 0 === f22.validPositions[c22.pos].alternation && (k2.push(c22.pos), u22.isRTL || (c22.forwardPosition = c22.pos + 1)), p2.call(u22, void 0, o2.getBuffer.call(u22), c22.forwardPosition, i4, false), u22.caretPos = { begin: c22.forwardPosition, end: c22.forwardPosition }, b2 = u22.caretPos) : void 0 === f22.validPositions[t4] && v2[t4] === s2.getPlaceholder.call(u22, t4) && o2.isMask.call(u22, t4, true) ? u22.caretPos.begin++ : u22.caretPos = b2;
              }
            })), k2.length > 0) {
              var x2, w2, P = o2.seekNext.call(u22, -1, void 0, false);
              if (!l2.isComplete.call(u22, o2.getBuffer.call(u22)) && k2.length <= P || l2.isComplete.call(u22, o2.getBuffer.call(u22)) && k2.length > 0 && k2.length !== P && 0 === k2[0]) {
                for (var S2 = P; void 0 !== (x2 = k2.shift()); ) if (x2 < S2) {
                  var O2 = new h2.Event("_checkval");
                  if ((w2 = f22.validPositions[x2]).generatedInput = true, O2.key = w2.input, (c22 = a2.EventHandlers.keypressEvent.call(u22, O2, true, false, n3, S2)) && void 0 !== c22.pos && c22.pos !== x2 && f22.validPositions[c22.pos] && true === f22.validPositions[c22.pos].match.static) k2.push(c22.pos);
                  else if (!c22) break;
                  S2++;
                }
              }
            }
            t3 && p2.call(u22, e3, o2.getBuffer.call(u22), c22 ? c22.forwardPosition : u22.caretPos.begin, r22 || new h2.Event("checkval"), r22 && ("input" === r22.type && u22.undoValue !== o2.getBuffer.call(u22).join("") || "paste" === r22.type)), d2.skipOptionalPartCharacter = y2;
          }
          function p2(e3, t3, n3, i3, a22) {
            var s22 = e3 ? e3.inputmask : this, c22 = s22.opts, u22 = s22.dependencyLib;
            if (i3 && "function" == typeof c22.onBeforeWrite) {
              var f22 = c22.onBeforeWrite.call(s22, i3, t3, n3, c22);
              if (f22) {
                if (f22.refreshFromBuffer) {
                  var p22 = f22.refreshFromBuffer;
                  l2.refreshFromBuffer.call(s22, true === p22 ? p22 : p22.start, p22.end, f22.buffer || t3), t3 = o2.getBuffer.call(s22, true);
                }
                void 0 !== n3 && (n3 = void 0 !== f22.caret ? f22.caret : n3);
              }
            }
            if (void 0 !== e3 && (e3.inputmask._valueSet(t3.join("")), void 0 === n3 || void 0 !== i3 && "blur" === i3.type || o2.caret.call(s22, e3, n3, void 0, void 0, void 0 !== i3 && "keydown" === i3.type && (i3.key === r2.keys.Delete || i3.key === r2.keys.Backspace)), void 0 === e3.inputmask.writeBufferHook || e3.inputmask.writeBufferHook(n3), true === a22)) {
              var d2 = u22(e3), h2 = e3.inputmask._valueGet();
              e3.inputmask.skipInputEvent = true, d2.trigger("input"), setTimeout((function() {
                h2 === o2.getBufferTemplate.call(s22).join("") ? d2.trigger("cleared") : true === l2.isComplete.call(s22, t3) && d2.trigger("complete");
              }), 0);
            }
          }
        }, 2394: function(e22, t22, n22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.default = void 0;
          var i22 = v2(n22(3976)), a2 = v2(n22(7392)), r2 = v2(n22(4963)), o2 = n22(9716), l2 = v2(n22(9380)), s2 = n22(7760), c2 = n22(157), u2 = n22(2391), f2 = n22(8711), p2 = n22(7215), d2 = n22(4713);
          function h2(e3) {
            return h2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
              return typeof e4;
            } : function(e4) {
              return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
            }, h2(e3);
          }
          function v2(e3) {
            return e3 && e3.__esModule ? e3 : { default: e3 };
          }
          var m2 = l2.default.document, g2 = "_inputmask_opts";
          function y2(e3, t3, n3) {
            if (!(this instanceof y2)) return new y2(e3, t3, n3);
            this.dependencyLib = r2.default, this.el = void 0, this.events = {}, this.maskset = void 0, true !== n3 && ("[object Object]" === Object.prototype.toString.call(e3) ? t3 = e3 : (t3 = t3 || {}, e3 && (t3.alias = e3)), this.opts = r2.default.extend(true, {}, this.defaults, t3), this.noMasksCache = t3 && void 0 !== t3.definitions, this.userOptions = t3 || {}, k2(this.opts.alias, t3, this.opts)), this.refreshValue = false, this.undoValue = void 0, this.$el = void 0, this.skipInputEvent = false, this.validationEvent = false, this.ignorable = false, this.maxLength, this.mouseEnter = false, this.clicked = 0, this.originalPlaceholder = void 0, this.isComposing = false, this.hasAlternator = false;
          }
          function k2(e3, t3, n3) {
            var i3 = y2.prototype.aliases[e3];
            return i3 ? (i3.alias && k2(i3.alias, void 0, n3), r2.default.extend(true, n3, i3), r2.default.extend(true, n3, t3), true) : (null === n3.mask && (n3.mask = e3), false);
          }
          y2.prototype = { dataAttribute: "data-inputmask", defaults: i22.default, definitions: a2.default, aliases: {}, masksCache: {}, i18n: {}, get isRTL() {
            return this.opts.isRTL || this.opts.numericInput;
          }, mask: function(e3) {
            var t3 = this;
            return "string" == typeof e3 && (e3 = m2.getElementById(e3) || m2.querySelectorAll(e3)), (e3 = e3.nodeName ? [e3] : Array.isArray(e3) ? e3 : [].slice.call(e3)).forEach((function(e4, n3) {
              var i3 = r2.default.extend(true, {}, t3.opts);
              if ((function(e5, t4, n4, i4) {
                function a3(t5, a4) {
                  var r22 = "" === i4 ? t5 : i4 + "-" + t5;
                  null !== (a4 = void 0 !== a4 ? a4 : e5.getAttribute(r22)) && ("string" == typeof a4 && (0 === t5.indexOf("on") ? a4 = l2.default[a4] : "false" === a4 ? a4 = false : "true" === a4 && (a4 = true)), n4[t5] = a4);
                }
                if (true === t4.importDataAttributes) {
                  var o22, s22, c22, u22, f22 = e5.getAttribute(i4);
                  if (f22 && "" !== f22 && (f22 = f22.replace(/'/g, '"'), s22 = JSON.parse("{" + f22 + "}")), s22) {
                    for (u22 in c22 = void 0, s22) if ("alias" === u22.toLowerCase()) {
                      c22 = s22[u22];
                      break;
                    }
                  }
                  for (o22 in a3("alias", c22), n4.alias && k2(n4.alias, n4, t4), t4) {
                    if (s22) {
                      for (u22 in c22 = void 0, s22) if (u22.toLowerCase() === o22.toLowerCase()) {
                        c22 = s22[u22];
                        break;
                      }
                    }
                    a3(o22, c22);
                  }
                }
                r2.default.extend(true, t4, n4), ("rtl" === e5.dir || t4.rightAlign) && (e5.style.textAlign = "right");
                ("rtl" === e5.dir || t4.numericInput) && (e5.dir = "ltr", e5.removeAttribute("dir"), t4.isRTL = true);
                return Object.keys(n4).length;
              })(e4, i3, r2.default.extend(true, {}, t3.userOptions), t3.dataAttribute)) {
                var a22 = (0, u2.generateMaskSet)(i3, t3.noMasksCache);
                void 0 !== a22 && (void 0 !== e4.inputmask && (e4.inputmask.opts.autoUnmask = true, e4.inputmask.remove()), e4.inputmask = new y2(void 0, void 0, true), e4.inputmask.opts = i3, e4.inputmask.noMasksCache = t3.noMasksCache, e4.inputmask.userOptions = r2.default.extend(true, {}, t3.userOptions), e4.inputmask.el = e4, e4.inputmask.$el = (0, r2.default)(e4), e4.inputmask.maskset = a22, r2.default.data(e4, g2, t3.userOptions), c2.mask.call(e4.inputmask));
              }
            })), e3 && e3[0] && e3[0].inputmask || this;
          }, option: function(e3, t3) {
            return "string" == typeof e3 ? this.opts[e3] : "object" === h2(e3) ? (r2.default.extend(this.userOptions, e3), this.el && true !== t3 && this.mask(this.el), this) : void 0;
          }, unmaskedvalue: function(e3) {
            if (this.maskset = this.maskset || (0, u2.generateMaskSet)(this.opts, this.noMasksCache), void 0 === this.el || void 0 !== e3) {
              var t3 = ("function" == typeof this.opts.onBeforeMask && this.opts.onBeforeMask.call(this, e3, this.opts) || e3).split("");
              s2.checkVal.call(this, void 0, false, false, t3), "function" == typeof this.opts.onBeforeWrite && this.opts.onBeforeWrite.call(this, void 0, f2.getBuffer.call(this), 0, this.opts);
            }
            return s2.unmaskedvalue.call(this, this.el);
          }, remove: function() {
            if (this.el) {
              r2.default.data(this.el, g2, null);
              var e3 = this.opts.autoUnmask ? (0, s2.unmaskedvalue)(this.el) : this._valueGet(this.opts.autoUnmask);
              e3 !== f2.getBufferTemplate.call(this).join("") ? this._valueSet(e3, this.opts.autoUnmask) : this._valueSet(""), o2.EventRuler.off(this.el), Object.getOwnPropertyDescriptor && Object.getPrototypeOf ? Object.getOwnPropertyDescriptor(Object.getPrototypeOf(this.el), "value") && this.__valueGet && Object.defineProperty(this.el, "value", { get: this.__valueGet, set: this.__valueSet, configurable: true }) : m2.__lookupGetter__ && this.el.__lookupGetter__("value") && this.__valueGet && (this.el.__defineGetter__("value", this.__valueGet), this.el.__defineSetter__("value", this.__valueSet)), this.el.inputmask = void 0;
            }
            return this.el;
          }, getemptymask: function() {
            return this.maskset = this.maskset || (0, u2.generateMaskSet)(this.opts, this.noMasksCache), (this.isRTL ? f2.getBufferTemplate.call(this).reverse() : f2.getBufferTemplate.call(this)).join("");
          }, hasMaskedValue: function() {
            return !this.opts.autoUnmask;
          }, isComplete: function() {
            return this.maskset = this.maskset || (0, u2.generateMaskSet)(this.opts, this.noMasksCache), p2.isComplete.call(this, f2.getBuffer.call(this));
          }, getmetadata: function() {
            if (this.maskset = this.maskset || (0, u2.generateMaskSet)(this.opts, this.noMasksCache), Array.isArray(this.maskset.metadata)) {
              var e3 = d2.getMaskTemplate.call(this, true, 0, false).join("");
              return this.maskset.metadata.forEach((function(t3) {
                return t3.mask !== e3 || (e3 = t3, false);
              })), e3;
            }
            return this.maskset.metadata;
          }, isValid: function(e3) {
            if (this.maskset = this.maskset || (0, u2.generateMaskSet)(this.opts, this.noMasksCache), e3) {
              var t3 = ("function" == typeof this.opts.onBeforeMask && this.opts.onBeforeMask.call(this, e3, this.opts) || e3).split("");
              s2.checkVal.call(this, void 0, true, false, t3);
            } else e3 = this.isRTL ? f2.getBuffer.call(this).slice().reverse().join("") : f2.getBuffer.call(this).join("");
            for (var n3 = f2.getBuffer.call(this), i3 = f2.determineLastRequiredPosition.call(this), a22 = n3.length - 1; a22 > i3 && !f2.isMask.call(this, a22); a22--) ;
            return n3.splice(i3, a22 + 1 - i3), p2.isComplete.call(this, n3) && e3 === (this.isRTL ? f2.getBuffer.call(this).slice().reverse().join("") : f2.getBuffer.call(this).join(""));
          }, format: function(e3, t3) {
            this.maskset = this.maskset || (0, u2.generateMaskSet)(this.opts, this.noMasksCache);
            var n3 = ("function" == typeof this.opts.onBeforeMask && this.opts.onBeforeMask.call(this, e3, this.opts) || e3).split("");
            s2.checkVal.call(this, void 0, true, false, n3);
            var i3 = this.isRTL ? f2.getBuffer.call(this).slice().reverse().join("") : f2.getBuffer.call(this).join("");
            return t3 ? { value: i3, metadata: this.getmetadata() } : i3;
          }, setValue: function(e3) {
            this.el && (0, r2.default)(this.el).trigger("setvalue", [e3]);
          }, analyseMask: u2.analyseMask }, y2.extendDefaults = function(e3) {
            r2.default.extend(true, y2.prototype.defaults, e3);
          }, y2.extendDefinitions = function(e3) {
            r2.default.extend(true, y2.prototype.definitions, e3);
          }, y2.extendAliases = function(e3) {
            r2.default.extend(true, y2.prototype.aliases, e3);
          }, y2.format = function(e3, t3, n3) {
            return y2(t3).format(e3, n3);
          }, y2.unmask = function(e3, t3) {
            return y2(t3).unmaskedvalue(e3);
          }, y2.isValid = function(e3, t3) {
            return y2(t3).isValid(e3);
          }, y2.remove = function(e3) {
            "string" == typeof e3 && (e3 = m2.getElementById(e3) || m2.querySelectorAll(e3)), (e3 = e3.nodeName ? [e3] : e3).forEach((function(e4) {
              e4.inputmask && e4.inputmask.remove();
            }));
          }, y2.setValue = function(e3, t3) {
            "string" == typeof e3 && (e3 = m2.getElementById(e3) || m2.querySelectorAll(e3)), (e3 = e3.nodeName ? [e3] : e3).forEach((function(e4) {
              e4.inputmask ? e4.inputmask.setValue(t3) : (0, r2.default)(e4).trigger("setvalue", [t3]);
            }));
          }, y2.dependencyLib = r2.default, l2.default.Inputmask = y2;
          t22.default = y2;
        }, 5296: function(e22, t22, n22) {
          function i22(e3) {
            return i22 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
              return typeof e4;
            } : function(e4) {
              return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
            }, i22(e3);
          }
          var a2 = d2(n22(9380)), r2 = d2(n22(2394));
          function o2(e3, t3) {
            for (var n3 = 0; n3 < t3.length; n3++) {
              var a22 = t3[n3];
              a22.enumerable = a22.enumerable || false, a22.configurable = true, "value" in a22 && (a22.writable = true), Object.defineProperty(e3, (r22 = a22.key, o22 = void 0, o22 = (function(e4, t4) {
                if ("object" !== i22(e4) || null === e4) return e4;
                var n4 = e4[Symbol.toPrimitive];
                if (void 0 !== n4) {
                  var a3 = n4.call(e4, t4);
                  if ("object" !== i22(a3)) return a3;
                  throw new TypeError("@@toPrimitive must return a primitive value.");
                }
                return ("string" === t4 ? String : Number)(e4);
              })(r22, "string"), "symbol" === i22(o22) ? o22 : String(o22)), a22);
            }
            var r22, o22;
          }
          function l2(e3) {
            var t3 = u2();
            return function() {
              var n3, a22 = p2(e3);
              if (t3) {
                var r22 = p2(this).constructor;
                n3 = Reflect.construct(a22, arguments, r22);
              } else n3 = a22.apply(this, arguments);
              return (function(e4, t4) {
                if (t4 && ("object" === i22(t4) || "function" == typeof t4)) return t4;
                if (void 0 !== t4) throw new TypeError("Derived constructors may only return object or undefined");
                return (function(e5) {
                  if (void 0 === e5) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                  return e5;
                })(e4);
              })(this, n3);
            };
          }
          function s2(e3) {
            var t3 = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
            return s2 = function(e4) {
              if (null === e4 || !(function(e5) {
                try {
                  return -1 !== Function.toString.call(e5).indexOf("[native code]");
                } catch (t4) {
                  return "function" == typeof e5;
                }
              })(e4)) return e4;
              if ("function" != typeof e4) throw new TypeError("Super expression must either be null or a function");
              if (void 0 !== t3) {
                if (t3.has(e4)) return t3.get(e4);
                t3.set(e4, n3);
              }
              function n3() {
                return c2(e4, arguments, p2(this).constructor);
              }
              return n3.prototype = Object.create(e4.prototype, { constructor: { value: n3, enumerable: false, writable: true, configurable: true } }), f2(n3, e4);
            }, s2(e3);
          }
          function c2(e3, t3, n3) {
            return c2 = u2() ? Reflect.construct.bind() : function(e4, t4, n4) {
              var i3 = [null];
              i3.push.apply(i3, t4);
              var a22 = new (Function.bind.apply(e4, i3))();
              return n4 && f2(a22, n4.prototype), a22;
            }, c2.apply(null, arguments);
          }
          function u2() {
            if ("undefined" == typeof Reflect || !Reflect.construct) return false;
            if (Reflect.construct.sham) return false;
            if ("function" == typeof Proxy) return true;
            try {
              return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
              }))), true;
            } catch (e3) {
              return false;
            }
          }
          function f2(e3, t3) {
            return f2 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e4, t4) {
              return e4.__proto__ = t4, e4;
            }, f2(e3, t3);
          }
          function p2(e3) {
            return p2 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e4) {
              return e4.__proto__ || Object.getPrototypeOf(e4);
            }, p2(e3);
          }
          function d2(e3) {
            return e3 && e3.__esModule ? e3 : { default: e3 };
          }
          var h2 = a2.default.document;
          if (h2 && h2.head && h2.head.attachShadow && a2.default.customElements && void 0 === a2.default.customElements.get("input-mask")) {
            var v2 = (function(e3) {
              !(function(e4, t4) {
                if ("function" != typeof t4 && null !== t4) throw new TypeError("Super expression must either be null or a function");
                e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, writable: true, configurable: true } }), Object.defineProperty(e4, "prototype", { writable: false }), t4 && f2(e4, t4);
              })(s22, e3);
              var t3, n3, a22 = l2(s22);
              function s22() {
                var e4;
                !(function(e5, t5) {
                  if (!(e5 instanceof t5)) throw new TypeError("Cannot call a class as a function");
                })(this, s22);
                var t4 = (e4 = a22.call(this)).getAttributeNames(), n4 = e4.attachShadow({ mode: "closed" });
                for (var i4 in e4.input = h2.createElement("input"), e4.input.type = "text", n4.appendChild(e4.input), t4) Object.prototype.hasOwnProperty.call(t4, i4) && e4.input.setAttribute(t4[i4], e4.getAttribute(t4[i4]));
                var o22 = new r2.default();
                return o22.dataAttribute = "", o22.mask(e4.input), e4.input.inputmask.shadowRoot = n4, e4;
              }
              return t3 = s22, (n3 = [{ key: "attributeChangedCallback", value: function(e4, t4, n4) {
                this.input.setAttribute(e4, n4);
              } }, { key: "value", get: function() {
                return this.input.value;
              }, set: function(e4) {
                this.input.value = e4;
              } }]) && o2(t3.prototype, n3), Object.defineProperty(t3, "prototype", { writable: false }), s22;
            })(s2(HTMLElement));
            a2.default.customElements.define("input-mask", v2);
          }
        }, 2839: function(e22, t22) {
          function n22(e3) {
            return n22 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
              return typeof e4;
            } : function(e4) {
              return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
            }, n22(e3);
          }
          function i22(e3, t3) {
            return (function(e4) {
              if (Array.isArray(e4)) return e4;
            })(e3) || (function(e4, t4) {
              var n3 = null == e4 ? null : "undefined" != typeof Symbol && e4[Symbol.iterator] || e4["@@iterator"];
              if (null != n3) {
                var i3, a22, r22, o22, l22 = [], s22 = true, c2 = false;
                try {
                  if (r22 = (n3 = n3.call(e4)).next, 0 === t4) ;
                  else for (; !(s22 = (i3 = r22.call(n3)).done) && (l22.push(i3.value), l22.length !== t4); s22 = true) ;
                } catch (e5) {
                  c2 = true, a22 = e5;
                } finally {
                  try {
                    if (!s22 && null != n3.return && (o22 = n3.return(), Object(o22) !== o22)) return;
                  } finally {
                    if (c2) throw a22;
                  }
                }
                return l22;
              }
            })(e3, t3) || (function(e4, t4) {
              if (!e4) return;
              if ("string" == typeof e4) return a2(e4, t4);
              var n3 = Object.prototype.toString.call(e4).slice(8, -1);
              "Object" === n3 && e4.constructor && (n3 = e4.constructor.name);
              if ("Map" === n3 || "Set" === n3) return Array.from(e4);
              if ("Arguments" === n3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n3)) return a2(e4, t4);
            })(e3, t3) || (function() {
              throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            })();
          }
          function a2(e3, t3) {
            (null == t3 || t3 > e3.length) && (t3 = e3.length);
            for (var n3 = 0, i3 = new Array(t3); n3 < t3; n3++) i3[n3] = e3[n3];
            return i3;
          }
          function r2(e3, t3) {
            var n3 = Object.keys(e3);
            if (Object.getOwnPropertySymbols) {
              var i3 = Object.getOwnPropertySymbols(e3);
              t3 && (i3 = i3.filter((function(t4) {
                return Object.getOwnPropertyDescriptor(e3, t4).enumerable;
              }))), n3.push.apply(n3, i3);
            }
            return n3;
          }
          function o2(e3, t3, i3) {
            return (t3 = (function(e4) {
              var t4 = (function(e5, t5) {
                if ("object" !== n22(e5) || null === e5) return e5;
                var i4 = e5[Symbol.toPrimitive];
                if (void 0 !== i4) {
                  var a22 = i4.call(e5, t5);
                  if ("object" !== n22(a22)) return a22;
                  throw new TypeError("@@toPrimitive must return a primitive value.");
                }
                return ("string" === t5 ? String : Number)(e5);
              })(e4, "string");
              return "symbol" === n22(t4) ? t4 : String(t4);
            })(t3)) in e3 ? Object.defineProperty(e3, t3, { value: i3, enumerable: true, configurable: true, writable: true }) : e3[t3] = i3, e3;
          }
          Object.defineProperty(t22, "__esModule", { value: true }), t22.keys = t22.keyCode = void 0, t22.toKey = function(e3, t3) {
            return s2[e3] || (t3 ? String.fromCharCode(e3) : String.fromCharCode(e3).toLowerCase());
          }, t22.toKeyCode = function(e3) {
            return l2[e3];
          };
          var l2 = t22.keyCode = (function(e3) {
            for (var t3 = 1; t3 < arguments.length; t3++) {
              var n3 = null != arguments[t3] ? arguments[t3] : {};
              t3 % 2 ? r2(Object(n3), true).forEach((function(t4) {
                o2(e3, t4, n3[t4]);
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e3, Object.getOwnPropertyDescriptors(n3)) : r2(Object(n3)).forEach((function(t4) {
                Object.defineProperty(e3, t4, Object.getOwnPropertyDescriptor(n3, t4));
              }));
            }
            return e3;
          })({ c: 67, x: 88, z: 90, BACKSPACE_SAFARI: 127, Enter: 13, Meta_LEFT: 91, Meta_RIGHT: 92, Space: 32 }, { Alt: 18, AltGraph: 18, ArrowDown: 40, ArrowLeft: 37, ArrowRight: 39, ArrowUp: 38, Backspace: 8, CapsLock: 20, Control: 17, ContextMenu: 93, Dead: 221, Delete: 46, End: 35, Escape: 27, F1: 112, F2: 113, F3: 114, F4: 115, F5: 116, F6: 117, F7: 118, F8: 119, F9: 120, F10: 121, F11: 122, F12: 123, Home: 36, Insert: 45, NumLock: 144, PageDown: 34, PageUp: 33, Pause: 19, PrintScreen: 44, Process: 229, Shift: 16, ScrollLock: 145, Tab: 9, Unidentified: 229 }), s2 = Object.entries(l2).reduce((function(e3, t3) {
            var n3 = i22(t3, 2), a22 = n3[0], r22 = n3[1];
            return e3[r22] = void 0 === e3[r22] ? a22 : e3[r22], e3;
          }), {});
          t22.keys = Object.entries(l2).reduce((function(e3, t3) {
            var n3 = i22(t3, 2), a22 = n3[0];
            n3[1];
            return e3[a22] = "Space" === a22 ? " " : a22, e3;
          }), {});
        }, 2391: function(e22, t22, n22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.analyseMask = function(e3, t3, n3) {
            var i3, a22, s22, c22, u2, f2, p2 = /(?:[?*+]|\{[0-9+*]+(?:,[0-9+*]*)?(?:\|[0-9+*]*)?\})|[^.?*+^${[]()|\\]+|./g, d2 = /\[\^?]?(?:[^\\\]]+|\\[\S\s]?)*]?|\\(?:0(?:[0-3][0-7]{0,2}|[4-7][0-7]?)?|[1-9][0-9]*|x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4}|c[A-Za-z]|[\S\s]?)|\((?:\?[:=!]?)?|(?:[?*+]|\{[0-9]+(?:,[0-9]*)?\})\??|[^.?*+^${[()|\\]+|./g, h2 = false, v2 = new o2.default(), m2 = [], g2 = [], y2 = false;
            function k2(e4, i4, a3) {
              a3 = void 0 !== a3 ? a3 : e4.matches.length;
              var o22 = e4.matches[a3 - 1];
              if (t3) {
                if (0 === i4.indexOf("[") || h2 && /\\d|\\s|\\w|\\p/i.test(i4) || "." === i4) {
                  var s3 = n3.casing ? "i" : "";
                  /\\p\{.*}/i.test(i4) && (s3 += "u"), e4.matches.splice(a3++, 0, { fn: new RegExp(i4, s3), static: false, optionality: false, newBlockMarker: void 0 === o22 ? "master" : o22.def !== i4, casing: null, def: i4, placeholder: "object" === l2(n3.placeholder) ? n3.placeholder[v2.matches.length] : void 0, nativeDef: i4 });
                } else h2 && (i4 = i4[i4.length - 1]), i4.split("").forEach((function(t4, i5) {
                  o22 = e4.matches[a3 - 1], e4.matches.splice(a3++, 0, { fn: /[a-z]/i.test(n3.staticDefinitionSymbol || t4) ? new RegExp("[" + (n3.staticDefinitionSymbol || t4) + "]", n3.casing ? "i" : "") : null, static: true, optionality: false, newBlockMarker: void 0 === o22 ? "master" : o22.def !== t4 && true !== o22.static, casing: null, def: n3.staticDefinitionSymbol || t4, placeholder: void 0 !== n3.staticDefinitionSymbol ? t4 : "object" === l2(n3.placeholder) ? n3.placeholder[v2.matches.length] : void 0, nativeDef: (h2 ? "'" : "") + t4 });
                }));
                h2 = false;
              } else {
                var c3 = n3.definitions && n3.definitions[i4] || n3.usePrototypeDefinitions && r2.default.prototype.definitions[i4];
                c3 && !h2 ? e4.matches.splice(a3++, 0, { fn: c3.validator ? "string" == typeof c3.validator ? new RegExp(c3.validator, n3.casing ? "i" : "") : new function() {
                  this.test = c3.validator;
                }() : /./, static: c3.static || false, optionality: c3.optional || false, defOptionality: c3.optional || false, newBlockMarker: void 0 === o22 || c3.optional ? "master" : o22.def !== (c3.definitionSymbol || i4), casing: c3.casing, def: c3.definitionSymbol || i4, placeholder: c3.placeholder, nativeDef: i4, generated: c3.generated }) : (e4.matches.splice(a3++, 0, { fn: /[a-z]/i.test(n3.staticDefinitionSymbol || i4) ? new RegExp("[" + (n3.staticDefinitionSymbol || i4) + "]", n3.casing ? "i" : "") : null, static: true, optionality: false, newBlockMarker: void 0 === o22 ? "master" : o22.def !== i4 && true !== o22.static, casing: null, def: n3.staticDefinitionSymbol || i4, placeholder: void 0 !== n3.staticDefinitionSymbol ? i4 : void 0, nativeDef: (h2 ? "'" : "") + i4 }), h2 = false);
              }
            }
            function b2() {
              if (m2.length > 0) {
                if (k2(c22 = m2[m2.length - 1], a22), c22.isAlternator) {
                  u2 = m2.pop();
                  for (var e4 = 0; e4 < u2.matches.length; e4++) u2.matches[e4].isGroup && (u2.matches[e4].isGroup = false);
                  m2.length > 0 ? (c22 = m2[m2.length - 1]).matches.push(u2) : v2.matches.push(u2);
                }
              } else k2(v2, a22);
            }
            function x2(e4) {
              var t4 = new o2.default(true);
              return t4.openGroup = false, t4.matches = e4, t4;
            }
            function w2() {
              if ((s22 = m2.pop()).openGroup = false, void 0 !== s22) if (m2.length > 0) {
                if ((c22 = m2[m2.length - 1]).matches.push(s22), c22.isAlternator) {
                  u2 = m2.pop();
                  for (var e4 = 0; e4 < u2.matches.length; e4++) u2.matches[e4].isGroup = false, u2.matches[e4].alternatorGroup = false;
                  m2.length > 0 ? (c22 = m2[m2.length - 1]).matches.push(u2) : v2.matches.push(u2);
                }
              } else v2.matches.push(s22);
              else b2();
            }
            function P(e4) {
              var t4 = e4.pop();
              return t4.isQuantifier && (t4 = x2([e4.pop(), t4])), t4;
            }
            t3 && (n3.optionalmarker[0] = void 0, n3.optionalmarker[1] = void 0);
            for (; i3 = t3 ? d2.exec(e3) : p2.exec(e3); ) {
              if (a22 = i3[0], t3) {
                switch (a22.charAt(0)) {
                  case "?":
                    a22 = "{0,1}";
                    break;
                  case "+":
                  case "*":
                    a22 = "{" + a22 + "}";
                    break;
                  case "|":
                    if (0 === m2.length) {
                      var S2 = x2(v2.matches);
                      S2.openGroup = true, m2.push(S2), v2.matches = [], y2 = true;
                    }
                }
                switch (a22) {
                  case "\\d":
                    a22 = "[0-9]";
                    break;
                  case "\\p":
                    a22 += d2.exec(e3)[0], a22 += d2.exec(e3)[0];
                }
              }
              if (h2) b2();
              else switch (a22.charAt(0)) {
                case "$":
                case "^":
                  t3 || b2();
                  break;
                case n3.escapeChar:
                  h2 = true, t3 && b2();
                  break;
                case n3.optionalmarker[1]:
                case n3.groupmarker[1]:
                  w2();
                  break;
                case n3.optionalmarker[0]:
                  m2.push(new o2.default(false, true));
                  break;
                case n3.groupmarker[0]:
                  m2.push(new o2.default(true));
                  break;
                case n3.quantifiermarker[0]:
                  var O2 = new o2.default(false, false, true), _2 = (a22 = a22.replace(/[{}?]/g, "")).split("|"), M2 = _2[0].split(","), E2 = isNaN(M2[0]) ? M2[0] : parseInt(M2[0]), j2 = 1 === M2.length ? E2 : isNaN(M2[1]) ? M2[1] : parseInt(M2[1]), T = isNaN(_2[1]) ? _2[1] : parseInt(_2[1]);
                  "*" !== E2 && "+" !== E2 || (E2 = "*" === j2 ? 0 : 1), O2.quantifier = { min: E2, max: j2, jit: T };
                  var A2 = m2.length > 0 ? m2[m2.length - 1].matches : v2.matches;
                  (i3 = A2.pop()).isGroup || (i3 = x2([i3])), A2.push(i3), A2.push(O2);
                  break;
                case n3.alternatormarker:
                  if (m2.length > 0) {
                    var D2 = (c22 = m2[m2.length - 1]).matches[c22.matches.length - 1];
                    f2 = c22.openGroup && (void 0 === D2.matches || false === D2.isGroup && false === D2.isAlternator) ? m2.pop() : P(c22.matches);
                  } else f2 = P(v2.matches);
                  if (f2.isAlternator) m2.push(f2);
                  else if (f2.alternatorGroup ? (u2 = m2.pop(), f2.alternatorGroup = false) : u2 = new o2.default(false, false, false, true), u2.matches.push(f2), m2.push(u2), f2.openGroup) {
                    f2.openGroup = false;
                    var L = new o2.default(true);
                    L.alternatorGroup = true, m2.push(L);
                  }
                  break;
                default:
                  b2();
              }
            }
            y2 && w2();
            for (; m2.length > 0; ) s22 = m2.pop(), v2.matches.push(s22);
            v2.matches.length > 0 && (!(function e4(i4) {
              i4 && i4.matches && i4.matches.forEach((function(a3, r22) {
                var o22 = i4.matches[r22 + 1];
                (void 0 === o22 || void 0 === o22.matches || false === o22.isQuantifier) && a3 && a3.isGroup && (a3.isGroup = false, t3 || (k2(a3, n3.groupmarker[0], 0), true !== a3.openGroup && k2(a3, n3.groupmarker[1]))), e4(a3);
              }));
            })(v2), g2.push(v2));
            (n3.numericInput || n3.isRTL) && (function e4(t4) {
              for (var i4 in t4.matches = t4.matches.reverse(), t4.matches) if (Object.prototype.hasOwnProperty.call(t4.matches, i4)) {
                var a3 = parseInt(i4);
                if (t4.matches[i4].isQuantifier && t4.matches[a3 + 1] && t4.matches[a3 + 1].isGroup) {
                  var r22 = t4.matches[i4];
                  t4.matches.splice(i4, 1), t4.matches.splice(a3 + 1, 0, r22);
                }
                void 0 !== t4.matches[i4].matches ? t4.matches[i4] = e4(t4.matches[i4]) : t4.matches[i4] = ((o22 = t4.matches[i4]) === n3.optionalmarker[0] ? o22 = n3.optionalmarker[1] : o22 === n3.optionalmarker[1] ? o22 = n3.optionalmarker[0] : o22 === n3.groupmarker[0] ? o22 = n3.groupmarker[1] : o22 === n3.groupmarker[1] && (o22 = n3.groupmarker[0]), o22);
              }
              var o22;
              return t4;
            })(g2[0]);
            return g2;
          }, t22.generateMaskSet = function(e3, t3) {
            var n3;
            function o22(e4, t4) {
              var n4 = t4.repeat, i3 = t4.groupmarker, r22 = t4.quantifiermarker, o3 = t4.keepStatic;
              if (n4 > 0 || "*" === n4 || "+" === n4) {
                var l22 = "*" === n4 ? 0 : "+" === n4 ? 1 : n4;
                if (l22 != n4) e4 = i3[0] + e4 + i3[1] + r22[0] + l22 + "," + n4 + r22[1];
                else for (var c3 = e4, u22 = 1; u22 < l22; u22++) e4 += c3;
              }
              if (true === o3) {
                var f2 = e4.match(new RegExp("(.)\\[([^\\]]*)\\]", "g"));
                f2 && f2.forEach((function(t5, n5) {
                  var i4 = (function(e5, t6) {
                    return (function(e6) {
                      if (Array.isArray(e6)) return e6;
                    })(e5) || (function(e6, t7) {
                      var n6 = null == e6 ? null : "undefined" != typeof Symbol && e6[Symbol.iterator] || e6["@@iterator"];
                      if (null != n6) {
                        var i5, a22, r4, o5, l3 = [], s22 = true, c4 = false;
                        try {
                          if (r4 = (n6 = n6.call(e6)).next, 0 === t7) ;
                          else for (; !(s22 = (i5 = r4.call(n6)).done) && (l3.push(i5.value), l3.length !== t7); s22 = true) ;
                        } catch (e7) {
                          c4 = true, a22 = e7;
                        } finally {
                          try {
                            if (!s22 && null != n6.return && (o5 = n6.return(), Object(o5) !== o5)) return;
                          } finally {
                            if (c4) throw a22;
                          }
                        }
                        return l3;
                      }
                    })(e5, t6) || (function(e6, t7) {
                      if (!e6) return;
                      if ("string" == typeof e6) return s2(e6, t7);
                      var n6 = Object.prototype.toString.call(e6).slice(8, -1);
                      "Object" === n6 && e6.constructor && (n6 = e6.constructor.name);
                      if ("Map" === n6 || "Set" === n6) return Array.from(e6);
                      if ("Arguments" === n6 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n6)) return s2(e6, t7);
                    })(e5, t6) || (function() {
                      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                    })();
                  })(t5.split("["), 2), r3 = i4[0], o4 = i4[1];
                  o4 = o4.replace("]", ""), e4 = e4.replace(new RegExp("".concat((0, a2.default)(r3), "\\[").concat((0, a2.default)(o4), "\\]")), r3.charAt(0) === o4.charAt(0) ? "(".concat(r3, "|").concat(r3).concat(o4, ")") : "".concat(r3, "[").concat(o4, "]"));
                }));
              }
              return e4;
            }
            function c22(e4, n4, a22) {
              var s22, c3, u22 = false;
              return null !== e4 && "" !== e4 || ((u22 = null !== a22.regex) ? e4 = (e4 = a22.regex).replace(/^(\^)(.*)(\$)$/, "$2") : (u22 = true, e4 = ".*")), 1 === e4.length && false === a22.greedy && 0 !== a22.repeat && (a22.placeholder = ""), e4 = o22(e4, a22), c3 = u22 ? "regex_" + a22.regex : a22.numericInput ? e4.split("").reverse().join("") : e4, null !== a22.keepStatic && (c3 = "ks_" + a22.keepStatic + c3), "object" === l2(a22.placeholder) && (c3 = "ph_" + JSON.stringify(a22.placeholder) + c3), void 0 === r2.default.prototype.masksCache[c3] || true === t3 ? (s22 = { mask: e4, maskToken: r2.default.prototype.analyseMask(e4, u22, a22), validPositions: [], _buffer: void 0, buffer: void 0, tests: {}, excludes: {}, metadata: n4, maskLength: void 0, jitOffset: {} }, true !== t3 && (r2.default.prototype.masksCache[c3] = s22, s22 = i22.default.extend(true, {}, r2.default.prototype.masksCache[c3]))) : s22 = i22.default.extend(true, {}, r2.default.prototype.masksCache[c3]), s22;
            }
            "function" == typeof e3.mask && (e3.mask = e3.mask(e3));
            if (Array.isArray(e3.mask)) {
              if (e3.mask.length > 1) {
                null === e3.keepStatic && (e3.keepStatic = true);
                var u2 = e3.groupmarker[0];
                return (e3.isRTL ? e3.mask.reverse() : e3.mask).forEach((function(t4) {
                  u2.length > 1 && (u2 += e3.alternatormarker), void 0 !== t4.mask && "function" != typeof t4.mask ? u2 += t4.mask : u2 += t4;
                })), c22(u2 += e3.groupmarker[1], e3.mask, e3);
              }
              e3.mask = e3.mask.pop();
            }
            n3 = e3.mask && void 0 !== e3.mask.mask && "function" != typeof e3.mask.mask ? c22(e3.mask.mask, e3.mask, e3) : c22(e3.mask, e3.mask, e3);
            null === e3.keepStatic && (e3.keepStatic = false);
            return n3;
          };
          var i22 = c2(n22(4963)), a2 = c2(n22(7184)), r2 = c2(n22(2394)), o2 = c2(n22(9695));
          function l2(e3) {
            return l2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
              return typeof e4;
            } : function(e4) {
              return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
            }, l2(e3);
          }
          function s2(e3, t3) {
            (null == t3 || t3 > e3.length) && (t3 = e3.length);
            for (var n3 = 0, i3 = new Array(t3); n3 < t3; n3++) i3[n3] = e3[n3];
            return i3;
          }
          function c2(e3) {
            return e3 && e3.__esModule ? e3 : { default: e3 };
          }
        }, 157: function(e22, t22, n22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.mask = function() {
            var e3 = this, t3 = this.opts, n3 = this.el, c2 = this.dependencyLib;
            r2.EventRuler.off(n3);
            var u2 = (function(t4, n4) {
              var i3 = t4.getAttribute("type"), a22 = "input" === t4.tagName.toLowerCase() && n4.supportsInputType.includes(i3) || t4.isContentEditable || "textarea" === t4.tagName.toLowerCase();
              if (!a22) if ("input" === t4.tagName.toLowerCase()) {
                var s22 = document.createElement("input");
                s22.setAttribute("type", i3), a22 = "text" === s22.type, s22 = null;
              } else a22 = "partial";
              return false !== a22 ? (function(t5) {
                var i4, a3;
                function s3() {
                  return this.inputmask ? this.inputmask.opts.autoUnmask ? this.inputmask.unmaskedvalue() : -1 !== l2.getLastValidPosition.call(e3) || true !== n4.nullable ? (this.inputmask.shadowRoot || this.ownerDocument).activeElement === this && n4.clearMaskOnLostFocus ? (e3.isRTL ? o2.clearOptionalTail.call(e3, l2.getBuffer.call(e3).slice()).reverse() : o2.clearOptionalTail.call(e3, l2.getBuffer.call(e3).slice())).join("") : i4.call(this) : "" : i4.call(this);
                }
                function u22(e4) {
                  a3.call(this, e4), this.inputmask && (0, o2.applyInputValue)(this, e4);
                }
                if (!t5.inputmask.__valueGet) {
                  if (true !== n4.noValuePatching) {
                    if (Object.getOwnPropertyDescriptor) {
                      var f22 = Object.getPrototypeOf ? Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t5), "value") : void 0;
                      f22 && f22.get && f22.set ? (i4 = f22.get, a3 = f22.set, Object.defineProperty(t5, "value", { get: s3, set: u22, configurable: true })) : "input" !== t5.tagName.toLowerCase() && (i4 = function() {
                        return this.textContent;
                      }, a3 = function(e4) {
                        this.textContent = e4;
                      }, Object.defineProperty(t5, "value", { get: s3, set: u22, configurable: true }));
                    } else document.__lookupGetter__ && t5.__lookupGetter__("value") && (i4 = t5.__lookupGetter__("value"), a3 = t5.__lookupSetter__("value"), t5.__defineGetter__("value", s3), t5.__defineSetter__("value", u22));
                    t5.inputmask.__valueGet = i4, t5.inputmask.__valueSet = a3;
                  }
                  t5.inputmask._valueGet = function(t6) {
                    return e3.isRTL && true !== t6 ? i4.call(this.el).split("").reverse().join("") : i4.call(this.el);
                  }, t5.inputmask._valueSet = function(t6, n5) {
                    a3.call(this.el, null == t6 ? "" : true !== n5 && e3.isRTL ? t6.split("").reverse().join("") : t6);
                  }, void 0 === i4 && (i4 = function() {
                    return this.value;
                  }, a3 = function(e4) {
                    this.value = e4;
                  }, (function(t6) {
                    if (c2.valHooks && (void 0 === c2.valHooks[t6] || true !== c2.valHooks[t6].inputmaskpatch)) {
                      var i5 = c2.valHooks[t6] && c2.valHooks[t6].get ? c2.valHooks[t6].get : function(e4) {
                        return e4.value;
                      }, a4 = c2.valHooks[t6] && c2.valHooks[t6].set ? c2.valHooks[t6].set : function(e4, t7) {
                        return e4.value = t7, e4;
                      };
                      c2.valHooks[t6] = { get: function(t7) {
                        if (t7.inputmask) {
                          if (t7.inputmask.opts.autoUnmask) return t7.inputmask.unmaskedvalue();
                          var a5 = i5(t7);
                          return -1 !== l2.getLastValidPosition.call(e3, void 0, void 0, t7.inputmask.maskset.validPositions) || true !== n4.nullable ? a5 : "";
                        }
                        return i5(t7);
                      }, set: function(e4, t7) {
                        var n5 = a4(e4, t7);
                        return e4.inputmask && (0, o2.applyInputValue)(e4, t7), n5;
                      }, inputmaskpatch: true };
                    }
                  })(t5.type), (function(e4) {
                    r2.EventRuler.on(e4, "mouseenter", (function() {
                      var e5 = this, t6 = e5.inputmask._valueGet(true);
                      t6 != (e5.inputmask.isRTL ? l2.getBuffer.call(e5.inputmask).slice().reverse() : l2.getBuffer.call(e5.inputmask)).join("") && (0, o2.applyInputValue)(e5, t6);
                    }));
                  })(t5));
                }
              })(t4) : t4.inputmask = void 0, a22;
            })(n3, t3);
            if (false !== u2) {
              e3.originalPlaceholder = n3.placeholder, e3.maxLength = void 0 !== n3 ? n3.maxLength : void 0, -1 === e3.maxLength && (e3.maxLength = void 0), "inputMode" in n3 && null === n3.getAttribute("inputmode") && (n3.inputMode = t3.inputmode, n3.setAttribute("inputmode", t3.inputmode)), true === u2 && (t3.showMaskOnFocus = t3.showMaskOnFocus && -1 === ["cc-number", "cc-exp"].indexOf(n3.autocomplete), i22.iphone && (t3.insertModeVisual = false, n3.setAttribute("autocorrect", "off")), r2.EventRuler.on(n3, "submit", a2.EventHandlers.submitEvent), r2.EventRuler.on(n3, "reset", a2.EventHandlers.resetEvent), r2.EventRuler.on(n3, "blur", a2.EventHandlers.blurEvent), r2.EventRuler.on(n3, "focus", a2.EventHandlers.focusEvent), r2.EventRuler.on(n3, "invalid", a2.EventHandlers.invalidEvent), r2.EventRuler.on(n3, "click", a2.EventHandlers.clickEvent), r2.EventRuler.on(n3, "mouseleave", a2.EventHandlers.mouseleaveEvent), r2.EventRuler.on(n3, "mouseenter", a2.EventHandlers.mouseenterEvent), r2.EventRuler.on(n3, "paste", a2.EventHandlers.pasteEvent), r2.EventRuler.on(n3, "cut", a2.EventHandlers.cutEvent), r2.EventRuler.on(n3, "complete", t3.oncomplete), r2.EventRuler.on(n3, "incomplete", t3.onincomplete), r2.EventRuler.on(n3, "cleared", t3.oncleared), true !== t3.inputEventOnly && r2.EventRuler.on(n3, "keydown", a2.EventHandlers.keyEvent), (i22.mobile || t3.inputEventOnly) && n3.removeAttribute("maxLength"), r2.EventRuler.on(n3, "input", a2.EventHandlers.inputFallBackEvent)), r2.EventRuler.on(n3, "setvalue", a2.EventHandlers.setValueEvent), void 0 === e3.applyMaskHook || e3.applyMaskHook(), l2.getBufferTemplate.call(e3).join(""), e3.undoValue = e3._valueGet(true);
              var f2 = (n3.inputmask.shadowRoot || n3.ownerDocument).activeElement;
              if ("" !== n3.inputmask._valueGet(true) || false === t3.clearMaskOnLostFocus || f2 === n3) {
                (0, o2.applyInputValue)(n3, n3.inputmask._valueGet(true), t3);
                var p2 = l2.getBuffer.call(e3).slice();
                false === s2.isComplete.call(e3, p2) && t3.clearIncomplete && l2.resetMaskSet.call(e3, false), t3.clearMaskOnLostFocus && f2 !== n3 && (-1 === l2.getLastValidPosition.call(e3) ? p2 = [] : o2.clearOptionalTail.call(e3, p2)), (false === t3.clearMaskOnLostFocus || t3.showMaskOnFocus && f2 === n3 || "" !== n3.inputmask._valueGet(true)) && (0, o2.writeBuffer)(n3, p2), f2 === n3 && l2.caret.call(e3, n3, l2.seekNext.call(e3, l2.getLastValidPosition.call(e3)));
              }
            }
          };
          var i22 = n22(9845), a2 = n22(6030), r2 = n22(9716), o2 = n22(7760), l2 = n22(8711), s2 = n22(7215);
        }, 9695: function(e22, t22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.default = function(e3, t3, n22, i22) {
            this.matches = [], this.openGroup = e3 || false, this.alternatorGroup = false, this.isGroup = e3 || false, this.isOptional = t3 || false, this.isQuantifier = n22 || false, this.isAlternator = i22 || false, this.quantifier = { min: 1, max: 1 };
          };
        }, 3194: function() {
          Array.prototype.includes || Object.defineProperty(Array.prototype, "includes", { value: function(e22, t22) {
            if (null == this) throw new TypeError('"this" is null or not defined');
            var n22 = Object(this), i22 = n22.length >>> 0;
            if (0 === i22) return false;
            for (var a2 = 0 | t22, r2 = Math.max(a2 >= 0 ? a2 : i22 - Math.abs(a2), 0); r2 < i22; ) {
              if (n22[r2] === e22) return true;
              r2++;
            }
            return false;
          } });
        }, 9302: function() {
          var e22 = Function.bind.call(Function.call, Array.prototype.reduce), t22 = Function.bind.call(Function.call, Object.prototype.propertyIsEnumerable), n22 = Function.bind.call(Function.call, Array.prototype.concat), i22 = Object.keys;
          Object.entries || (Object.entries = function(a2) {
            return e22(i22(a2), (function(e3, i3) {
              return n22(e3, "string" == typeof i3 && t22(a2, i3) ? [[i3, a2[i3]]] : []);
            }), []);
          });
        }, 7149: function() {
          function e22(t22) {
            return e22 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e3) {
              return typeof e3;
            } : function(e3) {
              return e3 && "function" == typeof Symbol && e3.constructor === Symbol && e3 !== Symbol.prototype ? "symbol" : typeof e3;
            }, e22(t22);
          }
          "function" != typeof Object.getPrototypeOf && (Object.getPrototypeOf = "object" === e22("test".__proto__) ? function(e3) {
            return e3.__proto__;
          } : function(e3) {
            return e3.constructor.prototype;
          });
        }, 4013: function() {
          String.prototype.includes || (String.prototype.includes = function(e22, t22) {
            return "number" != typeof t22 && (t22 = 0), !(t22 + e22.length > this.length) && -1 !== this.indexOf(e22, t22);
          });
        }, 8711: function(e22, t22, n22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.caret = function(e3, t3, n3, i3, r22) {
            var o22, l22 = this, s22 = this.opts;
            if (void 0 === t3) return "selectionStart" in e3 && "selectionEnd" in e3 ? (t3 = e3.selectionStart, n3 = e3.selectionEnd) : a2.default.getSelection ? (o22 = a2.default.getSelection().getRangeAt(0)).commonAncestorContainer.parentNode !== e3 && o22.commonAncestorContainer !== e3 || (t3 = o22.startOffset, n3 = o22.endOffset) : document.selection && document.selection.createRange && (n3 = (t3 = 0 - (o22 = document.selection.createRange()).duplicate().moveStart("character", -e3.inputmask._valueGet().length)) + o22.text.length), { begin: i3 ? t3 : f2.call(l22, t3), end: i3 ? n3 : f2.call(l22, n3) };
            if (Array.isArray(t3) && (n3 = l22.isRTL ? t3[0] : t3[1], t3 = l22.isRTL ? t3[1] : t3[0]), void 0 !== t3.begin && (n3 = l22.isRTL ? t3.begin : t3.end, t3 = l22.isRTL ? t3.end : t3.begin), "number" == typeof t3) {
              t3 = i3 ? t3 : f2.call(l22, t3), n3 = "number" == typeof (n3 = i3 ? n3 : f2.call(l22, n3)) ? n3 : t3;
              var c22 = parseInt(((e3.ownerDocument.defaultView || a2.default).getComputedStyle ? (e3.ownerDocument.defaultView || a2.default).getComputedStyle(e3, null) : e3.currentStyle).fontSize) * n3;
              if (e3.scrollLeft = c22 > e3.scrollWidth ? c22 : 0, e3.inputmask.caretPos = { begin: t3, end: n3 }, s22.insertModeVisual && false === s22.insertMode && t3 === n3 && (r22 || n3++), e3 === (e3.inputmask.shadowRoot || e3.ownerDocument).activeElement) {
                if ("setSelectionRange" in e3) e3.setSelectionRange(t3, n3);
                else if (a2.default.getSelection) {
                  if (o22 = document.createRange(), void 0 === e3.firstChild || null === e3.firstChild) {
                    var u22 = document.createTextNode("");
                    e3.appendChild(u22);
                  }
                  o22.setStart(e3.firstChild, t3 < e3.inputmask._valueGet().length ? t3 : e3.inputmask._valueGet().length), o22.setEnd(e3.firstChild, n3 < e3.inputmask._valueGet().length ? n3 : e3.inputmask._valueGet().length), o22.collapse(true);
                  var p2 = a2.default.getSelection();
                  p2.removeAllRanges(), p2.addRange(o22);
                } else e3.createTextRange && ((o22 = e3.createTextRange()).collapse(true), o22.moveEnd("character", n3), o22.moveStart("character", t3), o22.select());
                void 0 === e3.inputmask.caretHook || e3.inputmask.caretHook.call(l22, { begin: t3, end: n3 });
              }
            }
          }, t22.determineLastRequiredPosition = function(e3) {
            var t3, n3, i3 = this, a22 = i3.maskset, l22 = i3.dependencyLib, c22 = s2.call(i3), u22 = {}, f22 = a22.validPositions[c22], p2 = o2.getMaskTemplate.call(i3, true, s2.call(i3), true, true), d2 = p2.length, h2 = void 0 !== f22 ? f22.locator.slice() : void 0;
            for (t3 = c22 + 1; t3 < p2.length; t3++) h2 = (n3 = o2.getTestTemplate.call(i3, t3, h2, t3 - 1)).locator.slice(), u22[t3] = l22.extend(true, {}, n3);
            var v2 = f22 && void 0 !== f22.alternation ? f22.locator[f22.alternation] : void 0;
            for (t3 = d2 - 1; t3 > c22 && (((n3 = u22[t3]).match.optionality || n3.match.optionalQuantifier && n3.match.newBlockMarker || v2 && (v2 !== u22[t3].locator[f22.alternation] && true !== n3.match.static || true === n3.match.static && n3.locator[f22.alternation] && r2.checkAlternationMatch.call(i3, n3.locator[f22.alternation].toString().split(","), v2.toString().split(",")) && "" !== o2.getTests.call(i3, t3)[0].def)) && p2[t3] === o2.getPlaceholder.call(i3, t3, n3.match)); t3--) d2--;
            return e3 ? { l: d2, def: u22[d2] ? u22[d2].match : void 0 } : d2;
          }, t22.determineNewCaretPosition = function(e3, t3, n3) {
            var i3, a22, r22, f22 = this, p2 = f22.maskset, d2 = f22.opts;
            t3 && (f22.isRTL ? e3.end = e3.begin : e3.begin = e3.end);
            if (e3.begin === e3.end) {
              switch (n3 = n3 || d2.positionCaretOnClick) {
                case "none":
                  break;
                case "select":
                  e3 = { begin: 0, end: l2.call(f22).length };
                  break;
                case "ignore":
                  e3.end = e3.begin = u2.call(f22, s2.call(f22));
                  break;
                case "radixFocus":
                  if (f22.clicked > 1 && 0 === p2.validPositions.length) break;
                  if ((function(e4) {
                    if ("" !== d2.radixPoint && 0 !== d2.digits) {
                      var t4 = p2.validPositions;
                      if (void 0 === t4[e4] || void 0 === t4[e4].input) {
                        if (e4 < u2.call(f22, -1)) return true;
                        var n4 = l2.call(f22).indexOf(d2.radixPoint);
                        if (-1 !== n4) {
                          for (var i4 = 0, a3 = t4.length; i4 < a3; i4++) if (t4[i4] && n4 < i4 && t4[i4].input !== o2.getPlaceholder.call(f22, i4)) return false;
                          return true;
                        }
                      }
                    }
                    return false;
                  })(e3.begin)) {
                    var h2 = l2.call(f22).join("").indexOf(d2.radixPoint);
                    e3.end = e3.begin = d2.numericInput ? u2.call(f22, h2) : h2;
                    break;
                  }
                default:
                  if (i3 = e3.begin, a22 = s2.call(f22, i3, true), i3 <= (r22 = u2.call(f22, -1 !== a22 || c2.call(f22, 0) ? a22 : -1))) e3.end = e3.begin = c2.call(f22, i3, false, true) ? i3 : u2.call(f22, i3);
                  else {
                    var v2 = p2.validPositions[a22], m2 = o2.getTestTemplate.call(f22, r22, v2 ? v2.match.locator : void 0, v2), g2 = o2.getPlaceholder.call(f22, r22, m2.match);
                    if ("" !== g2 && l2.call(f22)[r22] !== g2 && true !== m2.match.optionalQuantifier && true !== m2.match.newBlockMarker || !c2.call(f22, r22, d2.keepStatic, true) && m2.match.def === g2) {
                      var y2 = u2.call(f22, r22);
                      (i3 >= y2 || i3 === r22) && (r22 = y2);
                    }
                    e3.end = e3.begin = r22;
                  }
              }
              return e3;
            }
          }, t22.getBuffer = l2, t22.getBufferTemplate = function() {
            var e3 = this.maskset;
            void 0 === e3._buffer && (e3._buffer = o2.getMaskTemplate.call(this, false, 1), void 0 === e3.buffer && (e3.buffer = e3._buffer.slice()));
            return e3._buffer;
          }, t22.getLastValidPosition = s2, t22.isMask = c2, t22.resetMaskSet = function(e3) {
            var t3 = this.maskset;
            t3.buffer = void 0, true !== e3 && (t3.validPositions = [], t3.p = 0);
            false === e3 && (t3.tests = {}, t3.jitOffset = {});
          }, t22.seekNext = u2, t22.seekPrevious = function(e3, t3) {
            var n3 = this, i3 = e3 - 1;
            if (e3 <= 0) return 0;
            for (; i3 > 0 && (true === t3 && (true !== o2.getTest.call(n3, i3).match.newBlockMarker || !c2.call(n3, i3, void 0, true)) || true !== t3 && !c2.call(n3, i3, void 0, true)); ) i3--;
            return i3;
          }, t22.translatePosition = f2;
          var i22, a2 = (i22 = n22(9380)) && i22.__esModule ? i22 : { default: i22 }, r2 = n22(7215), o2 = n22(4713);
          function l2(e3) {
            var t3 = this, n3 = t3.maskset;
            return void 0 !== n3.buffer && true !== e3 || (n3.buffer = o2.getMaskTemplate.call(t3, true, s2.call(t3), true), void 0 === n3._buffer && (n3._buffer = n3.buffer.slice())), n3.buffer;
          }
          function s2(e3, t3, n3) {
            var i3 = this.maskset, a22 = -1, r22 = -1, o22 = n3 || i3.validPositions;
            void 0 === e3 && (e3 = -1);
            for (var l22 = 0, s22 = o22.length; l22 < s22; l22++) o22[l22] && (t3 || true !== o22[l22].generatedInput) && (l22 <= e3 && (a22 = l22), l22 >= e3 && (r22 = l22));
            return -1 === a22 || a22 === e3 ? r22 : -1 === r22 || e3 - a22 < r22 - e3 ? a22 : r22;
          }
          function c2(e3, t3, n3) {
            var i3 = this, a22 = this.maskset, r22 = o2.getTestTemplate.call(i3, e3).match;
            if ("" === r22.def && (r22 = o2.getTest.call(i3, e3).match), true !== r22.static) return r22.fn;
            if (true === n3 && void 0 !== a22.validPositions[e3] && true !== a22.validPositions[e3].generatedInput) return true;
            if (true !== t3 && e3 > -1) {
              if (n3) {
                var l22 = o2.getTests.call(i3, e3);
                return l22.length > 1 + ("" === l22[l22.length - 1].match.def ? 1 : 0);
              }
              var s22 = o2.determineTestTemplate.call(i3, e3, o2.getTests.call(i3, e3)), c22 = o2.getPlaceholder.call(i3, e3, s22.match);
              return s22.match.def !== c22;
            }
            return false;
          }
          function u2(e3, t3, n3) {
            var i3 = this;
            void 0 === n3 && (n3 = true);
            for (var a22 = e3 + 1; "" !== o2.getTest.call(i3, a22).match.def && (true === t3 && (true !== o2.getTest.call(i3, a22).match.newBlockMarker || !c2.call(i3, a22, void 0, true)) || true !== t3 && !c2.call(i3, a22, void 0, n3)); ) a22++;
            return a22;
          }
          function f2(e3) {
            var t3 = this.opts, n3 = this.el;
            return !this.isRTL || "number" != typeof e3 || t3.greedy && "" === t3.placeholder || !n3 || (e3 = this._valueGet().length - e3) < 0 && (e3 = 0), e3;
          }
        }, 4713: function(e22, t22, n22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.determineTestTemplate = f2, t22.getDecisionTaker = s2, t22.getMaskTemplate = function(e3, t3, n3, i3, a22) {
            var r22 = this, o22 = this.opts, l22 = this.maskset, s22 = o22.greedy;
            a22 && o22.greedy && (o22.greedy = false, r22.maskset.tests = {});
            t3 = t3 || 0;
            var p22, d22, v2, m2, g2 = [], y2 = 0;
            do {
              if (true === e3 && l22.validPositions[y2]) d22 = (v2 = a22 && l22.validPositions[y2].match.optionality && void 0 === l22.validPositions[y2 + 1] && (true === l22.validPositions[y2].generatedInput || l22.validPositions[y2].input == o22.skipOptionalPartCharacter && y2 > 0) ? f2.call(r22, y2, h2.call(r22, y2, p22, y2 - 1)) : l22.validPositions[y2]).match, p22 = v2.locator.slice(), g2.push(true === n3 ? v2.input : false === n3 ? d22.nativeDef : c2.call(r22, y2, d22));
              else {
                d22 = (v2 = u2.call(r22, y2, p22, y2 - 1)).match, p22 = v2.locator.slice();
                var k2 = true !== i3 && (false !== o22.jitMasking ? o22.jitMasking : d22.jit);
                (m2 = (m2 || l22.validPositions[y2 - 1]) && d22.static && d22.def !== o22.groupSeparator && null === d22.fn) || false === k2 || void 0 === k2 || "number" == typeof k2 && isFinite(k2) && k2 > y2 ? g2.push(false === n3 ? d22.nativeDef : c2.call(r22, g2.length, d22)) : m2 = false;
              }
              y2++;
            } while (true !== d22.static || "" !== d22.def || t3 > y2);
            "" === g2[g2.length - 1] && g2.pop();
            false === n3 && void 0 !== l22.maskLength || (l22.maskLength = y2 - 1);
            return o22.greedy = s22, g2;
          }, t22.getPlaceholder = c2, t22.getTest = p2, t22.getTestTemplate = u2, t22.getTests = h2, t22.isSubsetOf = d2;
          var i22, a2 = (i22 = n22(2394)) && i22.__esModule ? i22 : { default: i22 }, r2 = n22(8711);
          function o2(e3) {
            return o2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e4) {
              return typeof e4;
            } : function(e4) {
              return e4 && "function" == typeof Symbol && e4.constructor === Symbol && e4 !== Symbol.prototype ? "symbol" : typeof e4;
            }, o2(e3);
          }
          function l2(e3, t3) {
            var n3 = (null != e3.alternation ? e3.mloc[s2(e3)] : e3.locator).join("");
            if ("" !== n3) for (n3 = n3.split(":")[0]; n3.length < t3; ) n3 += "0";
            return n3;
          }
          function s2(e3) {
            var t3 = e3.locator[e3.alternation];
            return "string" == typeof t3 && t3.length > 0 && (t3 = t3.split(",")[0]), void 0 !== t3 ? t3.toString() : "";
          }
          function c2(e3, t3, n3) {
            var i3 = this, a22 = this.opts, l22 = this.maskset;
            if (void 0 !== (t3 = t3 || p2.call(i3, e3).match).placeholder || true === n3) {
              if ("" !== t3.placeholder && true === t3.static && true !== t3.generated) {
                var s22 = r2.getLastValidPosition.call(i3, e3), c22 = r2.seekNext.call(i3, s22);
                return (n3 ? e3 <= c22 : e3 < c22) ? a22.staticDefinitionSymbol && t3.static ? t3.nativeDef : t3.def : "function" == typeof t3.placeholder ? t3.placeholder(a22) : t3.placeholder;
              }
              return "function" == typeof t3.placeholder ? t3.placeholder(a22) : t3.placeholder;
            }
            if (true === t3.static) {
              if (e3 > -1 && void 0 === l22.validPositions[e3]) {
                var u22, f22 = h2.call(i3, e3), d22 = [];
                if ("string" == typeof a22.placeholder && f22.length > 1 + ("" === f22[f22.length - 1].match.def ? 1 : 0)) {
                  for (var v2 = 0; v2 < f22.length; v2++) if ("" !== f22[v2].match.def && true !== f22[v2].match.optionality && true !== f22[v2].match.optionalQuantifier && (true === f22[v2].match.static || void 0 === u22 || false !== f22[v2].match.fn.test(u22.match.def, l22, e3, true, a22)) && (d22.push(f22[v2]), true === f22[v2].match.static && (u22 = f22[v2]), d22.length > 1 && /[0-9a-bA-Z]/.test(d22[0].match.def))) return a22.placeholder.charAt(e3 % a22.placeholder.length);
                }
              }
              return t3.def;
            }
            return "object" === o2(a22.placeholder) ? t3.def : a22.placeholder.charAt(e3 % a22.placeholder.length);
          }
          function u2(e3, t3, n3) {
            return this.maskset.validPositions[e3] || f2.call(this, e3, h2.call(this, e3, t3 ? t3.slice() : t3, n3));
          }
          function f2(e3, t3) {
            var n3 = this.opts, i3 = 0, a22 = (function(e4, t4) {
              var n4 = 0, i4 = false;
              t4.forEach((function(e5) {
                e5.match.optionality && (0 !== n4 && n4 !== e5.match.optionality && (i4 = true), (0 === n4 || n4 > e5.match.optionality) && (n4 = e5.match.optionality));
              })), n4 && (0 == e4 || 1 == t4.length ? n4 = 0 : i4 || (n4 = 0));
              return n4;
            })(e3, t3);
            e3 = e3 > 0 ? e3 - 1 : 0;
            var r22, o22, s22, c22 = l2(p2.call(this, e3));
            n3.greedy && t3.length > 1 && "" === t3[t3.length - 1].match.def && (i3 = 1);
            for (var u22 = 0; u22 < t3.length - i3; u22++) {
              var f22 = t3[u22];
              r22 = l2(f22, c22.length);
              var d22 = Math.abs(r22 - c22);
              (true !== f22.unMatchedAlternationStopped || t3.filter((function(e4) {
                return true !== e4.unMatchedAlternationStopped;
              })).length <= 1) && (void 0 === o22 || "" !== r22 && d22 < o22 || s22 && !n3.greedy && s22.match.optionality && s22.match.optionality - a22 > 0 && "master" === s22.match.newBlockMarker && (!f22.match.optionality || f22.match.optionality - a22 < 1 || !f22.match.newBlockMarker) || s22 && !n3.greedy && s22.match.optionalQuantifier && !f22.match.optionalQuantifier) && (o22 = d22, s22 = f22);
            }
            return s22;
          }
          function p2(e3, t3) {
            var n3 = this.maskset;
            return n3.validPositions[e3] ? n3.validPositions[e3] : (t3 || h2.call(this, e3))[0];
          }
          function d2(e3, t3, n3) {
            function i3(e4) {
              for (var t4, n4 = [], i4 = -1, a22 = 0, r22 = e4.length; a22 < r22; a22++) if ("-" === e4.charAt(a22)) for (t4 = e4.charCodeAt(a22 + 1); ++i4 < t4; ) n4.push(String.fromCharCode(i4));
              else i4 = e4.charCodeAt(a22), n4.push(e4.charAt(a22));
              return n4.join("");
            }
            return e3.match.def === t3.match.nativeDef || !(!(n3.regex || e3.match.fn instanceof RegExp && t3.match.fn instanceof RegExp) || true === e3.match.static || true === t3.match.static) && ("." === t3.match.fn.source || -1 !== i3(t3.match.fn.source.replace(/[[\]/]/g, "")).indexOf(i3(e3.match.fn.source.replace(/[[\]/]/g, ""))));
          }
          function h2(e3, t3, n3) {
            var i3, r22, o22 = this, l22 = this.dependencyLib, s22 = this.maskset, c22 = this.opts, u22 = this.el, p22 = s22.maskToken, h22 = t3 ? n3 : 0, v2 = t3 ? t3.slice() : [0], m2 = [], g2 = false, y2 = t3 ? t3.join("") : "", k2 = false;
            function b2(t4, n4, r3, l3) {
              function f22(r4, l4, p4) {
                function v3(e4, t5) {
                  var n5 = 0 === t5.matches.indexOf(e4);
                  return n5 || t5.matches.every((function(i4, a22) {
                    return true === i4.isQuantifier ? n5 = v3(e4, t5.matches[a22 - 1]) : Object.prototype.hasOwnProperty.call(i4, "matches") && (n5 = v3(e4, i4)), !n5;
                  })), n5;
                }
                function w22(e4, t5, n5) {
                  var i4, a22;
                  if ((s22.tests[e4] || s22.validPositions[e4]) && (s22.validPositions[e4] ? [s22.validPositions[e4]] : s22.tests[e4]).every((function(e5, r6) {
                    if (e5.mloc[t5]) return i4 = e5, false;
                    var o4 = void 0 !== n5 ? n5 : e5.alternation, l5 = void 0 !== e5.locator[o4] ? e5.locator[o4].toString().indexOf(t5) : -1;
                    return (void 0 === a22 || l5 < a22) && -1 !== l5 && (i4 = e5, a22 = l5), true;
                  })), i4) {
                    var r5 = i4.locator[i4.alternation], o3 = i4.mloc[t5] || i4.mloc[r5] || i4.locator;
                    if (-1 !== o3[o3.length - 1].toString().indexOf(":")) o3.pop();
                    return o3.slice((void 0 !== n5 ? n5 : i4.alternation) + 1);
                  }
                  return void 0 !== n5 ? w22(e4, t5) : void 0;
                }
                function P2(t5, n5) {
                  return true === t5.match.static && true !== n5.match.static && n5.match.fn.test(t5.match.def, s22, e3, false, c22, false);
                }
                function S22(e4, t5) {
                  var n5 = e4.alternation, i4 = void 0 === t5 || n5 <= t5.alternation && -1 === e4.locator[n5].toString().indexOf(t5.locator[n5]);
                  if (!i4 && n5 > t5.alternation) {
                    for (var a22 = 0; a22 < n5; a22++) if (e4.locator[a22] !== t5.locator[a22]) {
                      n5 = a22, i4 = true;
                      break;
                    }
                  }
                  return !!i4 && (function(n6) {
                    e4.mloc = e4.mloc || {};
                    var i5 = e4.locator[n6];
                    if (void 0 !== i5) {
                      if ("string" == typeof i5 && (i5 = i5.split(",")[0]), void 0 === e4.mloc[i5] && (e4.mloc[i5] = e4.locator.slice(), e4.mloc[i5].push(":".concat(e4.alternation))), void 0 !== t5) {
                        for (var a3 in t5.mloc) "string" == typeof a3 && (a3 = parseInt(a3.split(",")[0])), e4.mloc[a3 + 0] = t5.mloc[a3];
                        e4.locator[n6] = Object.keys(e4.mloc).join(",");
                      }
                      return e4.alternation > n6 && (e4.alternation = n6), true;
                    }
                    return e4.alternation = void 0, false;
                  })(n5);
                }
                function O2(e4, t5) {
                  if (e4.locator.length !== t5.locator.length) return false;
                  for (var n5 = e4.alternation + 1; n5 < e4.locator.length; n5++) if (e4.locator[n5] !== t5.locator[n5]) return false;
                  return true;
                }
                if (h22 > e3 + c22._maxTestPos) throw new Error("Inputmask: There is probably an error in your mask definition or in the code. Create an issue on github with an example of the mask you are using. ".concat(s22.mask));
                if (h22 === e3 && void 0 === r4.matches) {
                  if (m2.push({ match: r4, locator: l4.reverse(), cd: y2, mloc: {} }), !r4.optionality || void 0 !== p4 || !(c22.definitions && c22.definitions[r4.nativeDef] && c22.definitions[r4.nativeDef].optional || a2.default.prototype.definitions[r4.nativeDef] && a2.default.prototype.definitions[r4.nativeDef].optional)) return true;
                  g2 = true, h22 = e3;
                } else if (void 0 !== r4.matches) {
                  if (r4.isGroup && p4 !== r4) return (function() {
                    if (r4 = f22(t4.matches[t4.matches.indexOf(r4) + 1], l4, p4)) return true;
                  })();
                  if (r4.isOptional) return (function() {
                    var t5 = r4, a22 = m2.length;
                    if (r4 = b2(r4, n4, l4, p4), m2.length > 0) {
                      if (m2.forEach((function(e4, t6) {
                        t6 >= a22 && (e4.match.optionality = e4.match.optionality ? e4.match.optionality + 1 : 1);
                      })), i3 = m2[m2.length - 1].match, void 0 !== p4 || !v3(i3, t5)) return r4;
                      g2 = true, h22 = e3;
                    }
                  })();
                  if (r4.isAlternator) return (function() {
                    function i4(e4) {
                      for (var t5, n5 = e4.matches[0].matches ? e4.matches[0].matches.length : 1, i5 = 0; i5 < e4.matches.length && n5 === (t5 = e4.matches[i5].matches ? e4.matches[i5].matches.length : 1); i5++) ;
                      return n5 !== t5;
                    }
                    o22.hasAlternator = true;
                    var a22, v4 = r4, y22 = [], b22 = m2.slice(), x22 = l4.length, _2 = n4.length > 0 ? n4.shift() : -1;
                    if (-1 === _2 || "string" == typeof _2) {
                      var M2, E2 = h22, j2 = n4.slice(), T = [];
                      if ("string" == typeof _2) T = _2.split(",");
                      else for (M2 = 0; M2 < v4.matches.length; M2++) T.push(M2.toString());
                      if (void 0 !== s22.excludes[e3]) {
                        for (var A2 = T.slice(), D2 = 0, L = s22.excludes[e3].length; D2 < L; D2++) {
                          var C = s22.excludes[e3][D2].toString().split(":");
                          l4.length == C[1] && T.splice(T.indexOf(C[0]), 1);
                        }
                        0 === T.length && (delete s22.excludes[e3], T = A2);
                      }
                      (true === c22.keepStatic || isFinite(parseInt(c22.keepStatic)) && E2 >= c22.keepStatic) && (T = T.slice(0, 1));
                      for (var B2 = 0; B2 < T.length; B2++) {
                        M2 = parseInt(T[B2]), m2 = [], n4 = "string" == typeof _2 && w22(h22, M2, x22) || j2.slice();
                        var I2 = v4.matches[M2];
                        if (I2 && f22(I2, [M2].concat(l4), p4)) r4 = true;
                        else if (0 === B2 && (k2 = i4(v4)), I2 && I2.matches && I2.matches.length > v4.matches[0].matches.length) break;
                        a22 = m2.slice(), h22 = E2, m2 = [];
                        for (var R2 = 0; R2 < a22.length; R2++) {
                          var F2 = a22[R2], N2 = false;
                          F2.alternation = F2.alternation || x22, S22(F2);
                          for (var V = 0; V < y22.length; V++) {
                            var G = y22[V];
                            if ("string" != typeof _2 || void 0 !== F2.alternation && T.includes(F2.locator[F2.alternation].toString())) {
                              if (F2.match.nativeDef === G.match.nativeDef) {
                                N2 = true, S22(G, F2);
                                break;
                              }
                              if (d2(F2, G, c22)) {
                                S22(F2, G) && (N2 = true, y22.splice(y22.indexOf(G), 0, F2));
                                break;
                              }
                              if (d2(G, F2, c22)) {
                                S22(G, F2);
                                break;
                              }
                              if (P2(F2, G)) {
                                O2(F2, G) || void 0 !== u22.inputmask.userOptions.keepStatic ? S22(F2, G) && (N2 = true, y22.splice(y22.indexOf(G), 0, F2)) : c22.keepStatic = true;
                                break;
                              }
                              if (P2(G, F2)) {
                                S22(G, F2);
                                break;
                              }
                            }
                          }
                          N2 || y22.push(F2);
                        }
                      }
                      m2 = b22.concat(y22), h22 = e3, g2 = m2.length > 0 && k2, r4 = y22.length > 0 && !k2, k2 && g2 && !r4 && m2.forEach((function(e4, t5) {
                        e4.unMatchedAlternationStopped = true;
                      })), n4 = j2.slice();
                    } else r4 = f22(v4.matches[_2] || t4.matches[_2], [_2].concat(l4), p4);
                    if (r4) return true;
                  })();
                  if (r4.isQuantifier && p4 !== t4.matches[t4.matches.indexOf(r4) - 1]) return (function() {
                    for (var a22 = r4, o3 = false, u3 = n4.length > 0 ? n4.shift() : 0; u3 < (isNaN(a22.quantifier.max) ? u3 + 1 : a22.quantifier.max) && h22 <= e3; u3++) {
                      var p5 = t4.matches[t4.matches.indexOf(a22) - 1];
                      if (r4 = f22(p5, [u3].concat(l4), p5)) {
                        if (m2.forEach((function(t5, n5) {
                          (i3 = x2(p5, t5.match) ? t5.match : m2[m2.length - 1].match).optionalQuantifier = u3 >= a22.quantifier.min, i3.jit = (u3 + 1) * (p5.matches.indexOf(i3) + 1) > a22.quantifier.jit, i3.optionalQuantifier && v3(i3, p5) && (g2 = true, h22 = e3, c22.greedy && null == s22.validPositions[e3 - 1] && u3 > a22.quantifier.min && -1 != ["*", "+"].indexOf(a22.quantifier.max) && (m2.pop(), y2 = void 0), o3 = true, r4 = false), !o3 && i3.jit && (s22.jitOffset[e3] = p5.matches.length - p5.matches.indexOf(i3));
                        })), o3) break;
                        return true;
                      }
                    }
                  })();
                  if (r4 = b2(r4, n4, l4, p4)) return true;
                } else h22++;
              }
              for (var p3 = n4.length > 0 ? n4.shift() : 0; p3 < t4.matches.length; p3++) if (true !== t4.matches[p3].isQuantifier) {
                var v22 = f22(t4.matches[p3], [p3].concat(r3), l3);
                if (v22 && h22 === e3) return v22;
                if (h22 > e3) break;
              }
            }
            function x2(e4, t4) {
              var n4 = -1 != e4.matches.indexOf(t4);
              return n4 || e4.matches.forEach((function(e5, i4) {
                void 0 === e5.matches || n4 || (n4 = x2(e5, t4));
              })), n4;
            }
            if (e3 > -1) {
              if (void 0 === t3) {
                for (var w2, P = e3 - 1; void 0 === (w2 = s22.validPositions[P] || s22.tests[P]) && P > -1; ) P--;
                void 0 !== w2 && P > -1 && (v2 = (function(e4, t4) {
                  var n4, i4 = [];
                  return Array.isArray(t4) || (t4 = [t4]), t4.length > 0 && (void 0 === t4[0].alternation || true === c22.keepStatic ? 0 === (i4 = f2.call(o22, e4, t4.slice()).locator.slice()).length && (i4 = t4[0].locator.slice()) : t4.forEach((function(e5) {
                    "" !== e5.def && (0 === i4.length ? (n4 = e5.alternation, i4 = e5.locator.slice()) : e5.locator[n4] && -1 === i4[n4].toString().indexOf(e5.locator[n4]) && (i4[n4] += "," + e5.locator[n4]));
                  }))), i4;
                })(P, w2), y2 = v2.join(""), h22 = P);
              }
              if (s22.tests[e3] && s22.tests[e3][0].cd === y2) return s22.tests[e3];
              for (var S2 = v2.shift(); S2 < p22.length; S2++) {
                if (b2(p22[S2], v2, [S2]) && h22 === e3 || h22 > e3) break;
              }
            }
            return (0 === m2.length || g2) && m2.push({ match: { fn: null, static: true, optionality: false, casing: null, def: "", placeholder: "" }, locator: k2 && 0 === m2.filter((function(e4) {
              return true !== e4.unMatchedAlternationStopped;
            })).length ? [0] : [], mloc: {}, cd: y2 }), void 0 !== t3 && s22.tests[e3] ? r22 = l22.extend(true, [], m2) : (s22.tests[e3] = l22.extend(true, [], m2), r22 = s22.tests[e3]), m2.forEach((function(e4) {
              e4.match.optionality = e4.match.defOptionality || false;
            })), r22;
          }
        }, 7215: function(e22, t22, n22) {
          Object.defineProperty(t22, "__esModule", { value: true }), t22.alternate = l2, t22.checkAlternationMatch = function(e3, t3, n3) {
            for (var i3, a22 = this.opts.greedy ? t3 : t3.slice(0, 1), r22 = false, o22 = void 0 !== n3 ? n3.split(",") : [], l22 = 0; l22 < o22.length; l22++) -1 !== (i3 = e3.indexOf(o22[l22])) && e3.splice(i3, 1);
            for (var s22 = 0; s22 < e3.length; s22++) if (a22.includes(e3[s22])) {
              r22 = true;
              break;
            }
            return r22;
          }, t22.handleRemove = function(e3, t3, n3, i3, s22) {
            var c22 = this, u22 = this.maskset, f22 = this.opts;
            if ((f22.numericInput || c22.isRTL) && (t3 === a2.keys.Backspace ? t3 = a2.keys.Delete : t3 === a2.keys.Delete && (t3 = a2.keys.Backspace), c22.isRTL)) {
              var p22 = n3.end;
              n3.end = n3.begin, n3.begin = p22;
            }
            var d22, h22 = r2.getLastValidPosition.call(c22, void 0, true);
            n3.end >= r2.getBuffer.call(c22).length && h22 >= n3.end && (n3.end = h22 + 1);
            t3 === a2.keys.Backspace ? n3.end - n3.begin < 1 && (n3.begin = r2.seekPrevious.call(c22, n3.begin)) : t3 === a2.keys.Delete && n3.begin === n3.end && (n3.end = r2.isMask.call(c22, n3.end, true, true) ? n3.end + 1 : r2.seekNext.call(c22, n3.end) + 1);
            false !== (d22 = v2.call(c22, n3)) && ((true !== i3 && false !== f22.keepStatic || null !== f22.regex && -1 !== o2.getTest.call(c22, n3.begin).match.def.indexOf("|")) && l2.call(c22, true), true !== i3 && (u22.p = t3 === a2.keys.Delete ? n3.begin + d22 : n3.begin, u22.p = r2.determineNewCaretPosition.call(c22, { begin: u22.p, end: u22.p }, false, false === f22.insertMode && t3 === a2.keys.Backspace ? "none" : void 0).begin));
          }, t22.isComplete = c2, t22.isSelection = u2, t22.isValid = f2, t22.refreshFromBuffer = d2, t22.revalidateMask = v2;
          var i22 = n22(6030), a2 = n22(2839), r2 = n22(8711), o2 = n22(4713);
          function l2(e3, t3, n3, i3, a22, s22) {
            var c22 = this, u22 = this.dependencyLib, p22 = this.opts, d22 = c22.maskset;
            if (!c22.hasAlternator) return false;
            var h22, v22, m2, g2, y2, k2, b2, x2, w2, P, S2, O2 = u22.extend(true, [], d22.validPositions), _2 = u22.extend(true, {}, d22.tests), M2 = false, E2 = false, j2 = void 0 !== a22 ? a22 : r2.getLastValidPosition.call(c22);
            if (s22 && (P = s22.begin, S2 = s22.end, s22.begin > s22.end && (P = s22.end, S2 = s22.begin)), -1 === j2 && void 0 === a22) h22 = 0, v22 = (g2 = o2.getTest.call(c22, h22)).alternation;
            else for (; j2 >= 0; j2--) if ((m2 = d22.validPositions[j2]) && void 0 !== m2.alternation) {
              if (j2 <= (e3 || 0) && g2 && g2.locator[m2.alternation] !== m2.locator[m2.alternation]) break;
              h22 = j2, v22 = d22.validPositions[h22].alternation, g2 = m2;
            }
            if (void 0 !== v22) {
              b2 = parseInt(h22), d22.excludes[b2] = d22.excludes[b2] || [], true !== e3 && d22.excludes[b2].push((0, o2.getDecisionTaker)(g2) + ":" + g2.alternation);
              var T = [], A2 = -1;
              for (y2 = b2; b2 < r2.getLastValidPosition.call(c22, void 0, true) + 1; y2++) -1 === A2 && e3 <= y2 && void 0 !== t3 && (T.push(t3), A2 = T.length - 1), (k2 = d22.validPositions[b2]) && true !== k2.generatedInput && (void 0 === s22 || y2 < P || y2 >= S2) && T.push(k2.input), d22.validPositions.splice(b2, 1);
              for (-1 === A2 && void 0 !== t3 && (T.push(t3), A2 = T.length - 1); void 0 !== d22.excludes[b2] && d22.excludes[b2].length < 10; ) {
                for (d22.tests = {}, r2.resetMaskSet.call(c22, true), M2 = true, y2 = 0; y2 < T.length && (x2 = M2.caret || 0 == p22.insertMode && null != x2 ? r2.seekNext.call(c22, x2) : r2.getLastValidPosition.call(c22, void 0, true) + 1, w2 = T[y2], M2 = f2.call(c22, x2, w2, false, i3, true)); y2++) y2 === A2 && (E2 = M2), 1 == e3 && M2 && (E2 = { caretPos: y2 });
                if (M2) break;
                if (r2.resetMaskSet.call(c22), g2 = o2.getTest.call(c22, b2), d22.validPositions = u22.extend(true, [], O2), d22.tests = u22.extend(true, {}, _2), !d22.excludes[b2]) {
                  E2 = l2.call(c22, e3, t3, n3, i3, b2 - 1, s22);
                  break;
                }
                if (null != g2.alternation) {
                  var D2 = (0, o2.getDecisionTaker)(g2);
                  if (-1 !== d22.excludes[b2].indexOf(D2 + ":" + g2.alternation)) {
                    E2 = l2.call(c22, e3, t3, n3, i3, b2 - 1, s22);
                    break;
                  }
                  for (d22.excludes[b2].push(D2 + ":" + g2.alternation), y2 = b2; y2 < r2.getLastValidPosition.call(c22, void 0, true) + 1; y2++) d22.validPositions.splice(b2);
                } else delete d22.excludes[b2];
              }
            }
            return E2 && false === p22.keepStatic || delete d22.excludes[b2], E2;
          }
          function s2(e3, t3, n3) {
            var i3 = this.opts, r22 = this.maskset;
            switch (i3.casing || t3.casing) {
              case "upper":
                e3 = e3.toUpperCase();
                break;
              case "lower":
                e3 = e3.toLowerCase();
                break;
              case "title":
                var o22 = r22.validPositions[n3 - 1];
                e3 = 0 === n3 || o22 && o22.input === String.fromCharCode(a2.keyCode.Space) ? e3.toUpperCase() : e3.toLowerCase();
                break;
              default:
                if ("function" == typeof i3.casing) {
                  var l22 = Array.prototype.slice.call(arguments);
                  l22.push(r22.validPositions), e3 = i3.casing.apply(this, l22);
                }
            }
            return e3;
          }
          function c2(e3) {
            var t3 = this, n3 = this.opts, i3 = this.maskset;
            if ("function" == typeof n3.isComplete) return n3.isComplete(e3, n3);
            if ("*" !== n3.repeat) {
              var a22 = false, l22 = r2.determineLastRequiredPosition.call(t3, true), s22 = l22.l;
              if (void 0 === l22.def || l22.def.newBlockMarker || l22.def.optionality || l22.def.optionalQuantifier) {
                a22 = true;
                for (var c22 = 0; c22 <= s22; c22++) {
                  var u22 = o2.getTestTemplate.call(t3, c22).match;
                  if (true !== u22.static && void 0 === i3.validPositions[c22] && (false === u22.optionality || void 0 === u22.optionality || u22.optionality && 0 == u22.newBlockMarker) && (false === u22.optionalQuantifier || void 0 === u22.optionalQuantifier) || true === u22.static && "" != u22.def && e3[c22] !== o2.getPlaceholder.call(t3, c22, u22)) {
                    a22 = false;
                    break;
                  }
                }
              }
              return a22;
            }
          }
          function u2(e3) {
            var t3 = this.opts.insertMode ? 0 : 1;
            return this.isRTL ? e3.begin - e3.end > t3 : e3.end - e3.begin > t3;
          }
          function f2(e3, t3, n3, i3, a22, p22, m2) {
            var g2 = this, y2 = this.dependencyLib, k2 = this.opts, b2 = g2.maskset;
            n3 = true === n3;
            var x2 = e3;
            function w2(e4) {
              if (void 0 !== e4) {
                if (void 0 !== e4.remove && (Array.isArray(e4.remove) || (e4.remove = [e4.remove]), e4.remove.sort((function(e5, t5) {
                  return g2.isRTL ? e5.pos - t5.pos : t5.pos - e5.pos;
                })).forEach((function(e5) {
                  v2.call(g2, { begin: e5, end: e5 + 1 });
                })), e4.remove = void 0), void 0 !== e4.insert && (Array.isArray(e4.insert) || (e4.insert = [e4.insert]), e4.insert.sort((function(e5, t5) {
                  return g2.isRTL ? t5.pos - e5.pos : e5.pos - t5.pos;
                })).forEach((function(e5) {
                  "" !== e5.c && f2.call(g2, e5.pos, e5.c, void 0 === e5.strict || e5.strict, void 0 !== e5.fromIsValid ? e5.fromIsValid : i3);
                })), e4.insert = void 0), e4.refreshFromBuffer && e4.buffer) {
                  var t4 = e4.refreshFromBuffer;
                  d2.call(g2, true === t4 ? t4 : t4.start, t4.end, e4.buffer), e4.refreshFromBuffer = void 0;
                }
                void 0 !== e4.rewritePosition && (x2 = e4.rewritePosition, e4 = true);
              }
              return e4;
            }
            function P(t4, n4, a3) {
              var l22 = false;
              return o2.getTests.call(g2, t4).every((function(c22, f22) {
                var p3 = c22.match;
                if (r2.getBuffer.call(g2, true), false !== (l22 = (!p3.jit || void 0 !== b2.validPositions[r2.seekPrevious.call(g2, t4)]) && (null != p3.fn ? p3.fn.test(n4, b2, t4, a3, k2, u2.call(g2, e3)) : (n4 === p3.def || n4 === k2.skipOptionalPartCharacter) && "" !== p3.def && { c: o2.getPlaceholder.call(g2, t4, p3, true) || p3.def, pos: t4 }))) {
                  var d22 = void 0 !== l22.c ? l22.c : n4, h22 = t4;
                  return d22 = d22 === k2.skipOptionalPartCharacter && true === p3.static ? o2.getPlaceholder.call(g2, t4, p3, true) || p3.def : d22, true !== (l22 = w2(l22)) && void 0 !== l22.pos && l22.pos !== t4 && (h22 = l22.pos), true !== l22 && void 0 === l22.pos && void 0 === l22.c ? false : (false === v2.call(g2, e3, y2.extend({}, c22, { input: s2.call(g2, d22, p3, h22) }), i3, h22) && (l22 = false), false);
                }
                return true;
              })), l22;
            }
            void 0 !== e3.begin && (x2 = g2.isRTL ? e3.end : e3.begin);
            var S2 = true, O2 = y2.extend(true, [], b2.validPositions);
            if (false === k2.keepStatic && void 0 !== b2.excludes[x2] && true !== a22 && true !== i3) for (var _2 = x2; _2 < (g2.isRTL ? e3.begin : e3.end); _2++) void 0 !== b2.excludes[_2] && (b2.excludes[_2] = void 0, delete b2.tests[_2]);
            if ("function" == typeof k2.preValidation && true !== i3 && true !== p22 && (S2 = w2(S2 = k2.preValidation.call(g2, r2.getBuffer.call(g2), x2, t3, u2.call(g2, e3), k2, b2, e3, n3 || a22))), true === S2) {
              if (S2 = P(x2, t3, n3), (!n3 || true === i3) && false === S2 && true !== p22) {
                var M2 = b2.validPositions[x2];
                if (!M2 || true !== M2.match.static || M2.match.def !== t3 && t3 !== k2.skipOptionalPartCharacter) {
                  if (k2.insertMode || void 0 === b2.validPositions[r2.seekNext.call(g2, x2)] || e3.end > x2) {
                    var E2 = false;
                    if (b2.jitOffset[x2] && void 0 === b2.validPositions[r2.seekNext.call(g2, x2)] && false !== (S2 = f2.call(g2, x2 + b2.jitOffset[x2], t3, true, true)) && (true !== a22 && (S2.caret = x2), E2 = true), e3.end > x2 && (b2.validPositions[x2] = void 0), !E2 && !r2.isMask.call(g2, x2, k2.keepStatic && 0 === x2)) {
                      for (var j2 = x2 + 1, T = r2.seekNext.call(g2, x2, false, 0 !== x2); j2 <= T; j2++) if (false !== (S2 = P(j2, t3, n3))) {
                        S2 = h2.call(g2, x2, void 0 !== S2.pos ? S2.pos : j2) || S2, x2 = j2;
                        break;
                      }
                    }
                  }
                } else S2 = { caret: r2.seekNext.call(g2, x2) };
              }
              g2.hasAlternator && true !== a22 && !n3 && (a22 = true, false === S2 && k2.keepStatic && (c2.call(g2, r2.getBuffer.call(g2)) || 0 === x2) ? S2 = l2.call(g2, x2, t3, n3, i3, void 0, e3) : (u2.call(g2, e3) && b2.tests[x2] && b2.tests[x2].length > 1 && k2.keepStatic || 1 == S2 && true !== k2.numericInput && b2.tests[x2] && b2.tests[x2].length > 1 && r2.getLastValidPosition.call(g2, void 0, true) > x2) && (S2 = l2.call(g2, true))), true === S2 && (S2 = { pos: x2 });
            }
            if ("function" == typeof k2.postValidation && true !== i3 && true !== p22) {
              var A2 = k2.postValidation.call(g2, r2.getBuffer.call(g2, true), void 0 !== e3.begin ? g2.isRTL ? e3.end : e3.begin : e3, t3, S2, k2, b2, n3, m2);
              void 0 !== A2 && (S2 = true === A2 ? S2 : A2);
            }
            S2 && void 0 === S2.pos && (S2.pos = x2), false === S2 || true === p22 ? (r2.resetMaskSet.call(g2, true), b2.validPositions = y2.extend(true, [], O2)) : h2.call(g2, void 0, x2, true);
            var D2 = w2(S2);
            void 0 !== g2.maxLength && (r2.getBuffer.call(g2).length > g2.maxLength && !i3 && (r2.resetMaskSet.call(g2, true), b2.validPositions = y2.extend(true, [], O2), D2 = false));
            return D2;
          }
          function p2(e3, t3, n3) {
            for (var i3 = this.maskset, a22 = false, r22 = o2.getTests.call(this, e3), l22 = 0; l22 < r22.length; l22++) {
              if (r22[l22].match && (r22[l22].match.nativeDef === t3.match[n3.shiftPositions ? "def" : "nativeDef"] && (!n3.shiftPositions || !t3.match.static) || r22[l22].match.nativeDef === t3.match.nativeDef || n3.regex && !r22[l22].match.static && r22[l22].match.fn.test(t3.input, i3, e3, false, n3))) {
                a22 = true;
                break;
              }
              if (r22[l22].match && r22[l22].match.def === t3.match.nativeDef) {
                a22 = void 0;
                break;
              }
            }
            return false === a22 && void 0 !== i3.jitOffset[e3] && (a22 = p2.call(this, e3 + i3.jitOffset[e3], t3, n3)), a22;
          }
          function d2(e3, t3, n3) {
            var a22, o22, l22 = this, s22 = this.maskset, c22 = this.opts, u22 = this.dependencyLib, f22 = c22.skipOptionalPartCharacter, p22 = l22.isRTL ? n3.slice().reverse() : n3;
            if (c22.skipOptionalPartCharacter = "", true === e3) r2.resetMaskSet.call(l22, false), e3 = 0, t3 = n3.length, o22 = r2.determineNewCaretPosition.call(l22, { begin: 0, end: 0 }, false).begin;
            else {
              for (a22 = e3; a22 < t3; a22++) s22.validPositions.splice(e3, 0);
              o22 = e3;
            }
            var d22 = new u22.Event("keypress");
            for (a22 = e3; a22 < t3; a22++) {
              d22.key = p22[a22].toString(), l22.ignorable = false;
              var h22 = i22.EventHandlers.keypressEvent.call(l22, d22, true, false, false, o22);
              false !== h22 && void 0 !== h22 && (o22 = h22.forwardPosition);
            }
            c22.skipOptionalPartCharacter = f22;
          }
          function h2(e3, t3, n3) {
            var i3 = this, a22 = this.maskset, l22 = this.dependencyLib;
            if (void 0 === e3) for (e3 = t3 - 1; e3 > 0 && !a22.validPositions[e3]; e3--) ;
            for (var s22 = e3; s22 < t3; s22++) {
              if (void 0 === a22.validPositions[s22] && !r2.isMask.call(i3, s22, false)) {
                if (0 == s22 ? o2.getTest.call(i3, s22) : a22.validPositions[s22 - 1]) {
                  var c22 = o2.getTests.call(i3, s22).slice();
                  "" === c22[c22.length - 1].match.def && c22.pop();
                  var u22, p22 = o2.determineTestTemplate.call(i3, s22, c22);
                  if (p22 && (true !== p22.match.jit || "master" === p22.match.newBlockMarker && (u22 = a22.validPositions[s22 + 1]) && true === u22.match.optionalQuantifier) && ((p22 = l22.extend({}, p22, { input: o2.getPlaceholder.call(i3, s22, p22.match, true) || p22.match.def })).generatedInput = true, v2.call(i3, s22, p22, true), true !== n3)) {
                    var d22 = a22.validPositions[t3].input;
                    return a22.validPositions[t3] = void 0, f2.call(i3, t3, d22, true, true);
                  }
                }
              }
            }
          }
          function v2(e3, t3, n3, i3) {
            var a22 = this, l22 = this.maskset, s22 = this.opts, c22 = this.dependencyLib;
            function d22(e4, t4, n4) {
              var i4 = t4[e4];
              if (void 0 !== i4 && true === i4.match.static && true !== i4.match.optionality && (void 0 === t4[0] || void 0 === t4[0].alternation)) {
                var a3 = n4.begin <= e4 - 1 ? t4[e4 - 1] && true === t4[e4 - 1].match.static && t4[e4 - 1] : t4[e4 - 1], r22 = n4.end > e4 + 1 ? t4[e4 + 1] && true === t4[e4 + 1].match.static && t4[e4 + 1] : t4[e4 + 1];
                return a3 && r22;
              }
              return false;
            }
            var h22 = 0, v22 = void 0 !== e3.begin ? e3.begin : e3, m2 = void 0 !== e3.end ? e3.end : e3, g2 = true;
            if (e3.begin > e3.end && (v22 = e3.end, m2 = e3.begin), i3 = void 0 !== i3 ? i3 : v22, void 0 === n3 && (v22 !== m2 || s22.insertMode && void 0 !== l22.validPositions[i3] || void 0 === t3 || t3.match.optionalQuantifier || t3.match.optionality)) {
              var y2, k2 = c22.extend(true, [], l22.validPositions), b2 = r2.getLastValidPosition.call(a22, void 0, true);
              l22.p = v22;
              var x2 = u2.call(a22, e3) ? v22 : i3;
              for (y2 = b2; y2 >= x2; y2--) l22.validPositions.splice(y2, 1), void 0 === t3 && delete l22.tests[y2 + 1];
              var w2, P, S2 = i3, O2 = S2;
              for (t3 && (l22.validPositions[i3] = c22.extend(true, {}, t3), O2++, S2++), null == k2[m2] && l22.jitOffset[m2] && (m2 += l22.jitOffset[m2] + 1), y2 = t3 ? m2 : m2 - 1; y2 <= b2; y2++) {
                if (void 0 !== (w2 = k2[y2]) && true !== w2.generatedInput && (y2 >= m2 || y2 >= v22 && d22(y2, k2, { begin: v22, end: m2 }))) {
                  for (; "" !== o2.getTest.call(a22, O2).match.def; ) {
                    if (false !== (P = p2.call(a22, O2, w2, s22)) || "+" === w2.match.def) {
                      "+" === w2.match.def && r2.getBuffer.call(a22, true);
                      var _2 = f2.call(a22, O2, w2.input, "+" !== w2.match.def, true);
                      if (g2 = false !== _2, S2 = (_2.pos || O2) + 1, !g2 && P) break;
                    } else g2 = false;
                    if (g2) {
                      void 0 === t3 && w2.match.static && y2 === e3.begin && h22++;
                      break;
                    }
                    if (!g2 && r2.getBuffer.call(a22), O2 > l22.maskLength) break;
                    O2++;
                  }
                  "" == o2.getTest.call(a22, O2).match.def && (g2 = false), O2 = S2;
                }
                if (!g2) break;
              }
              if (!g2) return l22.validPositions = c22.extend(true, [], k2), r2.resetMaskSet.call(a22, true), false;
            } else t3 && o2.getTest.call(a22, i3).match.cd === t3.match.cd && (l22.validPositions[i3] = c22.extend(true, {}, t3));
            return r2.resetMaskSet.call(a22, true), h22;
          }
        } }, t2 = {};
        function n2(i22) {
          var a2 = t2[i22];
          if (void 0 !== a2) return a2.exports;
          var r2 = t2[i22] = { exports: {} };
          return e2[i22](r2, r2.exports, n2), r2.exports;
        }
        var i2 = {};
        return (function() {
          var e22 = i2;
          Object.defineProperty(e22, "__esModule", { value: true }), e22.default = void 0, n2(7149), n2(3194), n2(9302), n2(4013), n2(3851), n2(219), n2(207), n2(5296);
          var t22, a2 = (t22 = n2(2394)) && t22.__esModule ? t22 : { default: t22 };
          e22.default = a2.default;
        })(), i2;
      })();
    }));
  })(inputmask_min$1);
  return inputmask_min$1.exports;
}
requireInputmask_min();
function inputMask() {
  const inputMasks = document.querySelectorAll("input[data-fls-input-mask]");
  inputMasks.forEach((inputMask2) => {
    Inputmask({ "mask": `${inputMask2.dataset.flsInputMask}` }).mask(inputMask2);
  });
}
document.querySelector("input[data-fls-input-mask]") ? window.addEventListener("load", inputMask) : null;
const autoHeight = () => {
  const textareas = document.querySelectorAll("textarea[data-fls-input-autoheight]");
  if (textareas.length) {
    let setHeight2 = function(textarea, height) {
      textarea.style.height = `${height}px`;
    };
    var setHeight = setHeight2;
    textareas.forEach((textarea) => {
      const startHeight = textarea.hasAttribute("data-fls-input-autoheight-min") ? Number(textarea.dataset.flsInputAutoheightMin) : Number(textarea.offsetHeight);
      const maxHeight = textarea.hasAttribute("data-fls-input-autoheight-max") ? Number(textarea.dataset.flsInputAutoheightMax) : Infinity;
      setHeight2(textarea, Math.min(startHeight, maxHeight));
      textarea.addEventListener("input", () => {
        if (textarea.scrollHeight > startHeight) {
          textarea.style.height = `auto`;
          setHeight2(textarea, Math.min(Math.max(textarea.scrollHeight, startHeight), maxHeight));
        }
      });
    });
  }
};
document.querySelector("textarea[data-fls-input-autoheight]") ? window.addEventListener("load", autoHeight) : null;
let formValidate = {
  getErrors(form) {
    let error = 0;
    let formRequiredItems = form.querySelectorAll("[required]");
    if (formRequiredItems.length) {
      formRequiredItems.forEach((formRequiredItem) => {
        if ((formRequiredItem.offsetParent !== null || formRequiredItem.tagName === "SELECT") && !formRequiredItem.disabled) {
          error += this.validateInput(formRequiredItem);
        }
      });
    }
    return error;
  },
  validateInput(formRequiredItem) {
    let error = 0;
    if (formRequiredItem.type === "email") {
      formRequiredItem.value = formRequiredItem.value.replace(" ", "");
      if (this.emailTest(formRequiredItem)) {
        this.addError(formRequiredItem);
        this.removeSuccess(formRequiredItem);
        error++;
      } else {
        this.removeError(formRequiredItem);
        this.addSuccess(formRequiredItem);
      }
    } else if (formRequiredItem.type === "checkbox" && !formRequiredItem.checked) {
      this.addError(formRequiredItem);
      this.removeSuccess(formRequiredItem);
      error++;
    } else {
      if (!formRequiredItem.value.trim()) {
        this.addError(formRequiredItem);
        this.removeSuccess(formRequiredItem);
        error++;
      } else {
        this.removeError(formRequiredItem);
        this.addSuccess(formRequiredItem);
      }
    }
    return error;
  },
  addError(formRequiredItem) {
    formRequiredItem.classList.add("--form-error");
    formRequiredItem.parentElement.classList.add("--form-error");
    let inputError = formRequiredItem.parentElement.querySelector("[data-fls-form-error]");
    if (inputError) formRequiredItem.parentElement.removeChild(inputError);
    if (formRequiredItem.dataset.flsFormErrtext) {
      formRequiredItem.parentElement.insertAdjacentHTML("beforeend", `<div data-fls-form-error>${formRequiredItem.dataset.flsFormErrtext}</div>`);
    }
  },
  removeError(formRequiredItem) {
    formRequiredItem.classList.remove("--form-error");
    formRequiredItem.parentElement.classList.remove("--form-error");
    if (formRequiredItem.parentElement.querySelector("[data-fls-form-error]")) {
      formRequiredItem.parentElement.removeChild(formRequiredItem.parentElement.querySelector("[data-fls-form-error]"));
    }
  },
  addSuccess(formRequiredItem) {
    formRequiredItem.classList.add("--form-success");
    formRequiredItem.parentElement.classList.add("--form-success");
  },
  removeSuccess(formRequiredItem) {
    formRequiredItem.classList.remove("--form-success");
    formRequiredItem.parentElement.classList.remove("--form-success");
  },
  removeFocus(formRequiredItem) {
    formRequiredItem.classList.remove("--form-focus");
    formRequiredItem.parentElement.classList.remove("--form-focus");
  },
  formClean(form) {
    form.reset();
    setTimeout(() => {
      let inputs = form.querySelectorAll("input,textarea");
      for (let index2 = 0; index2 < inputs.length; index2++) {
        const el = inputs[index2];
        formValidate.removeFocus(el);
        formValidate.removeSuccess(el);
        formValidate.removeError(el);
      }
      let checkboxes = form.querySelectorAll('input[type="checkbox"]');
      if (checkboxes.length) {
        checkboxes.forEach((checkbox) => {
          checkbox.checked = false;
        });
      }
      if (window["flsSelect"]) {
        let selects = form.querySelectorAll("select[data-fls-select]");
        if (selects.length) {
          selects.forEach((select) => {
            window["flsSelect"].selectBuild(select);
          });
        }
      }
    }, 0);
  },
  emailTest(formRequiredItem) {
    return !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,8})+$/.test(formRequiredItem.value);
  }
};
function formInit() {
  function formSubmit() {
    const forms = document.forms;
    if (forms.length) {
      for (const form of forms) {
        !form.hasAttribute("data-fls-form-novalidate") ? form.setAttribute("novalidate", true) : null;
        form.addEventListener("submit", function(e2) {
          const form2 = e2.target;
          formSubmitAction(form2, e2);
        });
        form.addEventListener("reset", function(e2) {
          const form2 = e2.target;
          formValidate.formClean(form2);
        });
      }
    }
    async function formSubmitAction(form, e2) {
      const error = formValidate.getErrors(form);
      if (error === 0) {
        if (form.dataset.flsForm === "ajax") {
          e2.preventDefault();
          const formAction = form.getAttribute("action") ? form.getAttribute("action").trim() : "#";
          const formMethod = form.getAttribute("method") ? form.getAttribute("method").trim() : "GET";
          const formData = new FormData(form);
          form.classList.add("--sending");
          const response = await fetch(formAction, {
            method: formMethod,
            body: formData
          });
          if (response.ok) {
            let responseResult = await response.json();
            form.classList.remove("--sending");
            formSent(form, responseResult);
          } else {
            form.classList.remove("--sending");
          }
        } else if (form.dataset.flsForm === "dev") {
          e2.preventDefault();
          formSent(form);
        }
      } else {
        e2.preventDefault();
        if (form.querySelector(".--form-error") && form.hasAttribute("data-fls-form-gotoerr")) {
          const formGoToErrorClass = form.dataset.flsFormGotoerr ? form.dataset.flsFormGotoerr : ".--form-error";
          gotoBlock(formGoToErrorClass);
        }
      }
    }
    function formSent(form, responseResult = ``) {
      document.dispatchEvent(new CustomEvent("formSent", {
        detail: {
          form
        }
      }));
      setTimeout(() => {
        if (window.flsPopup) {
          const popup = form.dataset.flsFormPopup;
          popup ? window.flsPopup.open(popup) : null;
        }
      }, 0);
      formValidate.formClean(form);
    }
  }
  function formFieldsInit() {
    document.body.addEventListener("focusin", function(e2) {
      const targetElement = e2.target;
      if (targetElement.tagName === "INPUT" || targetElement.tagName === "TEXTAREA") {
        if (!targetElement.hasAttribute("data-fls-form-nofocus")) {
          targetElement.classList.add("--form-focus");
          targetElement.parentElement.classList.add("--form-focus");
        }
        targetElement.hasAttribute("data-fls-form-validatenow") ? formValidate.removeError(targetElement) : null;
      }
    });
    document.body.addEventListener("focusout", function(e2) {
      const targetElement = e2.target;
      if (targetElement.tagName === "INPUT" || targetElement.tagName === "TEXTAREA") {
        if (!targetElement.hasAttribute("data-fls-form-nofocus")) {
          targetElement.classList.remove("--form-focus");
          targetElement.parentElement.classList.remove("--form-focus");
        }
        targetElement.hasAttribute("data-fls-form-validatenow") ? formValidate.validateInput(targetElement) : null;
      }
    });
  }
  formSubmit();
  formFieldsInit();
}
document.querySelector("[data-fls-form]") ? window.addEventListener("load", formInit) : null;
const disabledCheckboxes = document.querySelectorAll(
  "[data-fls-checkbox-disabled]"
);
disabledCheckboxes.forEach((checkbox) => {
  const form = checkbox.closest("form");
  const submitButton = form?.querySelector('button[type="submit"]');
  if (!form || !submitButton) {
    console.warn("Checkbox: форма или кнопка отправки не найдена");
    return;
  }
  submitButton.disabled = !checkbox.checked;
  checkbox.addEventListener("change", (e2) => {
    e2.preventDefault();
    submitButton.disabled = !checkbox.checked;
  });
});
function pageNavigation() {
  document.addEventListener("click", pageNavigationAction);
  document.addEventListener("watcherCallback", pageNavigationAction);
  function pageNavigationAction(e2) {
    if (e2.type === "click") {
      const targetElement = e2.target;
      if (targetElement.closest("[data-fls-scrollto]")) {
        const gotoLink = targetElement.closest("[data-fls-scrollto]");
        const gotoLinkSelector = gotoLink.dataset.flsScrollto ? gotoLink.dataset.flsScrollto : "";
        const noHeader = gotoLink.hasAttribute("data-fls-scrollto-header") ? true : false;
        const gotoSpeed = gotoLink.dataset.flsScrolltoSpeed ? gotoLink.dataset.flsScrolltoSpeed : 500;
        const offsetTop = gotoLink.dataset.flsScrolltoTop ? parseInt(gotoLink.dataset.flsScrolltoTop) : 0;
        if (window.fullpage) {
          const fullpageSection = document.querySelector(`${gotoLinkSelector}`).closest("[data-fls-fullpage-section]");
          const fullpageSectionId = fullpageSection ? +fullpageSection.dataset.flsFullpageId : null;
          if (fullpageSectionId !== null) {
            window.fullpage.switchingSection(fullpageSectionId);
            if (document.documentElement.hasAttribute("data-fls-menu-open")) {
              bodyUnlock();
              document.documentElement.removeAttribute("data-fls-menu-open");
            }
          }
        } else {
          gotoBlock(gotoLinkSelector, noHeader, gotoSpeed, offsetTop);
        }
        e2.preventDefault();
      }
      if (targetElement.closest("[data-fls-scrollto-tab]")) {
        const gotoLink = targetElement.closest("[data-fls-scrollto-tab]");
        const gotoLinkSelector = gotoLink.dataset.flsScrolltoTab ? gotoLink.dataset.flsScrolltoTab : "";
        const noHeader = gotoLink.hasAttribute("data-fls-scrollto-header") ? true : false;
        const gotoSpeed = gotoLink.dataset.flsScrolltoSpeed ? gotoLink.dataset.flsScrolltoSpeed : 500;
        const offsetTop = gotoLink.dataset.flsScrolltoTop ? parseInt(gotoLink.dataset.flsScrolltoTop) : 0;
        if (window.fullpage) {
          const fullpageSection = document.querySelector(`${gotoLinkSelector}`).closest("[data-fls-fullpage-section]");
          const fullpageSectionId = fullpageSection ? +fullpageSection.dataset.flsFullpageId : null;
          if (fullpageSectionId !== null) {
            window.fullpage.switchingSection(fullpageSectionId);
            if (document.documentElement.hasAttribute("data-fls-menu-open")) {
              bodyUnlock();
              document.documentElement.removeAttribute("data-fls-menu-open");
            }
          }
        } else {
          gotoBlock(gotoLinkSelector, noHeader, gotoSpeed, offsetTop);
          document.querySelector(gotoLinkSelector).click();
        }
        e2.preventDefault();
      }
    } else if (e2.type === "watcherCallback" && e2.detail) {
      const entry = e2.detail.entry;
      const targetElement = entry.target;
      if (targetElement.dataset.flsWatcher === "navigator") {
        document.querySelector(
          `[data-fls-scrollto].--navigator-active`
        );
        let navigatorCurrentItem;
        if (targetElement.id && document.querySelector(`[data-fls-scrollto="#${targetElement.id}"]`)) {
          navigatorCurrentItem = document.querySelector(
            `[data-fls-scrollto="#${targetElement.id}"]`
          );
        } else if (targetElement.classList.length) {
          for (let index2 = 0; index2 < targetElement.classList.length; index2++) {
            const element = targetElement.classList[index2];
            if (document.querySelector(`[data-fls-scrollto=".${element}"]`)) {
              navigatorCurrentItem = document.querySelector(
                `[data-fls-scrollto=".${element}"]`
              );
              break;
            }
          }
        }
        if (entry.isIntersecting) {
          navigatorCurrentItem ? navigatorCurrentItem.classList.add("--navigator-active") : null;
        } else {
          navigatorCurrentItem ? navigatorCurrentItem.classList.remove("--navigator-active") : null;
        }
      }
    }
  }
  if (getHash()) {
    let goToHash;
    if (document.querySelector(`#${getHash()}`)) {
      goToHash = `#${getHash()}`;
    } else if (document.querySelector(`.${getHash()}`)) {
      goToHash = `.${getHash()}`;
    }
    goToHash ? gotoBlock(goToHash) : null;
  }
}
document.querySelector("[data-fls-scrollto]") ? window.addEventListener("load", pageNavigation) : null;
document.addEventListener("click", (e2) => {
  const target = e2.target;
  const productGeneral = target.closest(".product");
  const buyButton = target.closest(".button_buy");
  if (!productGeneral || !buyButton) return;
  const thumbSlider = productGeneral.querySelector("[thumbsslider]");
  const activeSlideSrc = thumbSlider.querySelector(
    ".swiper-slide-active img"
  ).src;
  const orderPopup = document.querySelector('[data-fls-popup="order"]');
  if (!orderPopup) throw new Error("Попап для заказа не нашелся");
  const popupImg = orderPopup.querySelector(".product-slider img");
  popupImg.src = activeSlideSrc;
});
function initMegaMenu() {
  const megaMenu = document.querySelector("[data-catalog-menu]");
  const menus = document.querySelectorAll("[data-catalog-categories]");
  const menuItems = document.querySelectorAll(".catalog-menu__item");
  const isTouchDevice = document.documentElement.hasAttribute("data-fls-touch");
  const supportsHover = window.matchMedia(
    "(any-hover: hover) and (pointer: fine)"
  ).matches;
  if (!isTouchDevice && supportsHover) {
    menuItems.forEach((item) => {
      const menu = item.querySelector(":scope > .catalog-menu__menu");
      if (!menu) return;
      let hideTimeout;
      item.addEventListener("mouseenter", () => {
        clearTimeout(hideTimeout);
        menu.classList.add("active");
      });
      item.addEventListener("mouseleave", () => {
        hideTimeout = setTimeout(() => {
          menu.classList.remove("active");
        }, 150);
      });
      const parentMenu = item.closest(
        "[data-catalog-menu-main], [data-catalog-menu-details], [data-catalog-menu-subcategory]"
      );
      if (parentMenu) {
        parentMenu.addEventListener("mouseleave", () => {
          menu.classList.remove("active");
        });
      }
    });
  }
  for (let menu of menus) {
    menu.addEventListener("click", (e2) => {
      const target = e2.target;
      const button = target.closest(".catalog-menu__arrow");
      if (!button) return;
      e2.preventDefault();
      e2.stopPropagation();
      const parent = button.closest(".catalog-menu__item");
      const subMenu = parent.querySelector(".catalog-menu__menu");
      const categoryTitle = parent.querySelector(".catalog-menu__main-title");
      const categoryName = categoryTitle ? categoryTitle.textContent.trim() : "";
      const backButton = subMenu.querySelector(
        "[data-catalog-menu-back] [data-back-text]"
      );
      if (backButton && categoryName) {
        backButton.textContent = categoryName;
      }
      const currentMenu = button.closest("[data-catalog-categories]");
      currentMenu.querySelectorAll(".catalog-menu__item.active").forEach((item) => {
        item.classList.remove("active");
      });
      currentMenu.querySelectorAll(".catalog-menu__menu.active").forEach((menu2) => {
        menu2.classList.remove("active");
      });
      parent.classList.add("active");
      subMenu.classList.add("active");
    });
  }
  if (!megaMenu) return;
  const catalogButtons = document.querySelectorAll(
    "[data-catalog-menu-button]"
  );
  const backButtons = document.querySelectorAll("[data-catalog-menu-back]");
  const closeButtons = document.querySelectorAll("[data-catalog-menu-close]");
  function resetAllSubmenus() {
    const activeMenus = megaMenu.querySelectorAll(".catalog-menu__menu.active");
    activeMenus.forEach((menu) => {
      menu.classList.remove("active");
    });
    const backButtonsText = megaMenu.querySelectorAll("[data-back-text]");
    backButtonsText.forEach((button) => {
      button.textContent = "Назад";
    });
  }
  function toggleCategoryMenu() {
    if (megaMenu.classList.contains("active")) {
      resetAllSubmenus();
      bodyLockToggle();
      megaMenu.classList.remove("active");
    } else {
      bodyLock();
      megaMenu.classList.add("active");
    }
  }
  catalogButtons.forEach((button) => {
    button.addEventListener("click", (e2) => {
      toggleCategoryMenu();
    });
  });
  closeButtons.forEach((button) => {
    button.addEventListener("click", (e2) => {
      e2.preventDefault();
      e2.stopPropagation();
      resetAllSubmenus();
      megaMenu.classList.remove("active");
      bodyLockToggle();
    });
  });
  backButtons.forEach((button) => {
    button.addEventListener("click", (e2) => {
      e2.preventDefault();
      e2.stopPropagation();
      const currentMenu = button.closest(".catalog-menu__menu");
      if (!currentMenu) return;
      currentMenu.classList.remove("active");
      if (currentMenu.classList.contains("catalog-menu__menu_main")) {
        resetAllSubmenus();
        megaMenu.classList.remove("active");
        bodyLockToggle();
      }
    });
  });
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMegaMenu);
} else {
  initMegaMenu();
}
addTouchAttr();
addLoadedAttr();
function tabs() {
  const tabs2 = document.querySelectorAll("[data-fls-tabs]");
  let tabsActiveHash = [];
  if (tabs2.length > 0) {
    const hash = getHash();
    if (hash && hash.startsWith("tab-")) {
      tabsActiveHash = hash.replace("tab-", "").split("-");
    }
    tabs2.forEach((tabsBlock, index2) => {
      tabsBlock.classList.add("--tab-init");
      tabsBlock.setAttribute("data-fls-tabs-index", index2);
      tabsBlock.addEventListener("click", setTabsAction);
      initTabs(tabsBlock);
    });
    let mdQueriesArray = dataMediaQueries(tabs2, "flsTabs");
    if (mdQueriesArray && mdQueriesArray.length) {
      mdQueriesArray.forEach((mdQueriesItem) => {
        mdQueriesItem.matchMedia.addEventListener("change", function() {
          setTitlePosition(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
        });
        setTitlePosition(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
      });
    }
  }
  function setTitlePosition(tabsMediaArray, matchMedia2) {
    tabsMediaArray.forEach((tabsMediaItem) => {
      tabsMediaItem = tabsMediaItem.item;
      let tabsTitles = tabsMediaItem.querySelector("[data-fls-tabs-titles]");
      let tabsTitleItems = tabsMediaItem.querySelectorAll(
        "[data-fls-tabs-title]"
      );
      let tabsContent = tabsMediaItem.querySelector("[data-fls-tabs-body]");
      let tabsContentItems = tabsMediaItem.querySelectorAll(
        "[data-fls-tabs-item]"
      );
      tabsTitleItems = Array.from(tabsTitleItems).filter(
        (item) => item.closest("[data-fls-tabs]") === tabsMediaItem
      );
      tabsContentItems = Array.from(tabsContentItems).filter(
        (item) => item.closest("[data-fls-tabs]") === tabsMediaItem
      );
      tabsContentItems.forEach((tabsContentItem, index2) => {
        if (matchMedia2.matches) {
          tabsContent.append(tabsTitleItems[index2]);
          tabsContent.append(tabsContentItem);
          tabsMediaItem.classList.add("--tab-spoller");
        } else {
          tabsTitles.append(tabsTitleItems[index2]);
          tabsMediaItem.classList.remove("--tab-spoller");
        }
      });
    });
  }
  function initTabs(tabsBlock) {
    let tabsTitles = tabsBlock.querySelectorAll("[data-fls-tabs-titles]>*");
    let tabsContent = tabsBlock.querySelectorAll("[data-fls-tabs-body]>*");
    const tabsBlockIndex = tabsBlock.dataset.flsTabsIndex;
    const tabsActiveHashBlock = tabsActiveHash[0] == tabsBlockIndex;
    if (tabsActiveHashBlock) {
      const tabsActiveTitle = tabsBlock.querySelector(
        "[data-fls-tabs-titles]>.--tab-active"
      );
      tabsActiveTitle ? tabsActiveTitle.classList.remove("--tab-active") : null;
    }
    if (tabsContent.length) {
      tabsContent.forEach((tabsContentItem, index2) => {
        tabsTitles[index2].setAttribute("data-fls-tabs-title", "");
        tabsContentItem.setAttribute("data-fls-tabs-item", "");
        if (tabsActiveHashBlock && index2 == tabsActiveHash[1]) {
          tabsTitles[index2].classList.add("--tab-active");
        }
        tabsContentItem.hidden = !tabsTitles[index2].classList.contains("--tab-active");
      });
    }
  }
  function setTabsStatus(tabsBlock) {
    let tabsTitles = tabsBlock.querySelectorAll("[data-fls-tabs-title]");
    let tabsContent = tabsBlock.querySelectorAll("[data-fls-tabs-item]");
    const tabsBlockIndex = tabsBlock.dataset.flsTabsIndex;
    function isTabsAnamate(tabsBlock2) {
      if (tabsBlock2.hasAttribute("data-fls-tabs-animate")) {
        return tabsBlock2.dataset.flsTabsAnimate > 0 ? Number(tabsBlock2.dataset.flsTabsAnimate) : 500;
      }
    }
    const tabsBlockAnimate = isTabsAnamate(tabsBlock);
    if (tabsContent.length > 0) {
      const isHash = tabsBlock.hasAttribute("data-fls-tabs-hash");
      tabsContent = Array.from(tabsContent).filter(
        (item) => item.closest("[data-fls-tabs]") === tabsBlock
      );
      tabsTitles = Array.from(tabsTitles).filter(
        (item) => item.closest("[data-fls-tabs]") === tabsBlock
      );
      tabsContent.forEach((tabsContentItem, index2) => {
        if (tabsTitles[index2].classList.contains("--tab-active")) {
          if (tabsBlockAnimate) {
            slideDown(tabsContentItem, tabsBlockAnimate);
          } else {
            tabsContentItem.hidden = false;
          }
          if (isHash && !tabsContentItem.closest(".popup")) {
            setHash(`tab-${tabsBlockIndex}-${index2}`);
          }
        } else {
          if (tabsBlockAnimate) {
            slideUp(tabsContentItem, tabsBlockAnimate);
          } else {
            tabsContentItem.hidden = true;
          }
        }
      });
    }
  }
  function setTabsAction(e2) {
    const el = e2.target;
    if (el.closest("[data-fls-tabs-title]")) {
      const tabTitle = el.closest("[data-fls-tabs-title]");
      const tabsBlock = tabTitle.closest("[data-fls-tabs]");
      if (!tabTitle.classList.contains("--tab-active") && !tabsBlock.querySelector(".--slide")) {
        let tabActiveTitle = tabsBlock.querySelectorAll(
          "[data-fls-tabs-title].--tab-active"
        );
        tabActiveTitle.length ? tabActiveTitle = Array.from(tabActiveTitle).filter(
          (item) => item.closest("[data-fls-tabs]") === tabsBlock
        ) : null;
        tabActiveTitle.length ? tabActiveTitle[0].classList.remove("--tab-active") : null;
        tabTitle.classList.add("--tab-active");
        setTabsStatus(tabsBlock);
      }
      e2.preventDefault();
    }
  }
}
window.addEventListener("load", tabs);
document.addEventListener("click", (e2) => {
  const target = e2.target;
  const card = target.closest(".card");
  const preview = target.closest(".card-hover__button_eye");
  if (!card || !preview) return;
  const cardPopup = document.querySelector('[data-fls-popup="product"]');
  if (!cardPopup) throw new Error("Попап для товара не нашелся");
  const popupContent = cardPopup.querySelector("[data-fls-popup-content]");
  const id = preview.dataset.id;
  if (!id) {
    popupContent.innerHTML = `
            <div class="popup-error">
                Ошибка загрузки данных
            </div>
        `;
    return;
  }
  sendRequest(id, popupContent);
});
const fetchUrl = "/assets/tpl/ajax.php";
async function sendRequest(id, popupContent) {
  popupContent.innerHTML = "";
  popupContent.innerHTML = `
        <div class="popup-loader">
            <div class="spinner"></div>
        </div>
    `;
  try {
    const response = await fetch(fetchUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: `act=quick_view&id=${encodeURIComponent(id)}`
    });
    const text = await response.text();
    popupContent.innerHTML = text || "";
    window.initPopupSlider?.(popupContent);
  } catch {
    popupContent.innerHTML = `
            <div class="popup-error">
                Ошибка загрузки данных
            </div>
        `;
  }
}
function observeCategoryList() {
  const categoryList = document.querySelector(".category__list");
  if (categoryList) {
    const observer2 = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === "childList") {
          console.log("init slider mutation");
          initProductSlider();
        }
      });
    });
    observer2.observe(categoryList, { childList: true });
  }
}
observeCategoryList();
class Sheet {
  constructor(options) {
    let config = {
      logging: true,
      init: true,
      // Атрибуты
      attributeOpenButton: "data-fls-sheet-link",
      attributeMain: "data-fls-sheet",
      // Классы
      classes: {
        sheet: "sheet",
        sheetActive: "active",
        bodyOpen: "sheet-open"
      },
      // Настройки
      closeOnOverlay: true,
      closeOnEsc: true,
      closeOnSwipe: true,
      swipeThreshold: 60,
      bodyLock: true,
      overlayOpacity: 0.4,
      // События
      on: {
        beforeOpen: function(sheet) {
        },
        afterOpen: function(sheet) {
        },
        beforeClose: function(sheet) {
        },
        afterClose: function(sheet) {
        }
      }
    };
    this.options = {
      ...config,
      ...options,
      classes: {
        ...config.classes,
        ...options?.classes
      },
      on: {
        ...config.on,
        ...options?.on
      }
    };
    this.isOpen = false;
    this.currentSheet = null;
    this.previousSheet = null;
    this.sheets = [];
    this.options.init ? this.initSheets() : null;
  }
  initSheets() {
    this.sheets = Array.from(document.querySelectorAll(`[${this.options.attributeMain}]`));
    this.eventsSheet();
  }
  // Получить все sheet
  getSheets() {
    return this.sheets;
  }
  // Найти sheet по селектору
  getSheet(selector) {
    if (typeof selector === "string") {
      return document.querySelector(`[${this.options.attributeMain}="${selector}"]`);
    }
    if (typeof selector === "number") {
      return this.sheets[selector];
    }
    return selector;
  }
  // Найти sheet по индексу
  getSheetByIndex(index2) {
    return this.sheets[index2];
  }
  // Получить количество sheet
  getSheetsCount() {
    return this.sheets.length;
  }
  eventsSheet() {
    document.addEventListener("click", (e2) => {
      const btn = e2.target.closest(`[${this.options.attributeOpenButton}]`);
      if (!btn) return;
      e2.preventDefault();
      e2.stopPropagation();
      const sheetSelector = btn.getAttribute(this.options.attributeOpenButton);
      const sheet = document.querySelector(
        `[${this.options.attributeMain}="${sheetSelector}"]`
      );
      if (!sheet) {
        return;
      }
      this.open(sheet);
    });
    document.addEventListener("click", (e2) => {
      if (!this.options.closeOnOverlay) return;
      if (e2.target.closest(`[${this.options.attributeOpenButton}]`) || e2.target.closest(`.${this.options.classes.sheet}`))
        return;
      if (!document.body.classList.contains(this.options.classes.bodyOpen)) return;
      const sheet = document.querySelector(
        `[${this.options.attributeMain}].${this.options.classes.sheet}.${this.options.classes.sheetActive}`
      );
      if (!sheet) return;
      this.close(sheet);
    });
    document.addEventListener("keydown", (e2) => {
      if (!this.options.closeOnEsc) return;
      if (e2.code === "Escape" && document.body.classList.contains(this.options.classes.bodyOpen)) {
        const sheet = document.querySelector(
          `[${this.options.attributeMain}].${this.options.classes.sheet}.${this.options.classes.sheetActive}`
        );
        if (sheet) {
          this.close(sheet);
        }
      }
    });
    let touchStartY = 0;
    let touchCurrentY = 0;
    document.addEventListener(
      "touchstart",
      (e2) => {
        if (!this.options.closeOnSwipe) return;
        const drag = e2.target.closest(".sheet__drag");
        if (!drag) return;
        const sheet = drag.closest(
          `.${this.options.classes.sheet}.${this.options.classes.sheetActive}`
        );
        if (!sheet) return;
        const container = sheet.querySelector(".sheet__container");
        const content = sheet.querySelector(".sheet__content");
        if (content.scrollTop !== 0) return;
        touchStartY = e2.touches[0].clientY;
        container.dataset.dragging = "1";
        container.style.transition = "none";
      },
      { passive: true }
    );
    document.addEventListener(
      "touchmove",
      (e2) => {
        if (!this.options.closeOnSwipe) return;
        const drag = e2.target.closest(".sheet__drag");
        if (!drag) return;
        const sheet = drag.closest(
          `.${this.options.classes.sheet}.${this.options.classes.sheetActive}`
        );
        if (!sheet) return;
        const container = sheet.querySelector(".sheet__container");
        if (container.dataset.dragging !== "1") return;
        touchCurrentY = e2.touches[0].clientY;
        const diff = touchCurrentY - touchStartY;
        if (diff > 0) {
          container.style.transform = `translateY(${diff}px)`;
          const opacity = Math.max(0, this.options.overlayOpacity - diff / 600);
          document.body.style.setProperty("--sheet-overlay-opacity", opacity);
        }
      },
      { passive: true }
    );
    document.addEventListener("touchend", (e2) => {
      if (!this.options.closeOnSwipe) return;
      const drag = e2.target.closest(".sheet__drag");
      if (!drag) return;
      const sheet = drag.closest(
        `.${this.options.classes.sheet}.${this.options.classes.sheetActive}`
      );
      if (!sheet) return;
      const container = sheet.querySelector(".sheet__container");
      if (container.dataset.dragging !== "1") return;
      container.dataset.dragging = "0";
      container.style.transition = "transform .25s ease";
      const diff = touchCurrentY - touchStartY;
      if (diff > this.options.swipeThreshold) {
        this.close(sheet);
      } else {
        container.style.transform = "translateY(0)";
        document.body.style.setProperty(
          "--sheet-overlay-opacity",
          this.options.overlayOpacity
        );
      }
      touchStartY = 0;
      touchCurrentY = 0;
    });
  }
  open(sheetSelector) {
    if (bodyLockStatus) {
      let selector = sheetSelector;
      if (typeof sheetSelector === "string") {
        selector = document.querySelector(
          `[${this.options.attributeMain}="${sheetSelector}"]`
        );
      }
      if (selector) {
        const sheet = selector;
        this.options.on.beforeOpen(sheet);
        if (this.isOpen) {
          this.close(this.currentSheet);
        }
        document.body.style.setProperty(
          "--sheet-overlay-opacity",
          this.options.overlayOpacity
        );
        document.body.classList.add(this.options.classes.bodyOpen);
        sheet.classList.add(this.options.classes.sheetActive);
        if (this.options.bodyLock) bodyLock();
        this.previousSheet = this.currentSheet;
        this.currentSheet = sheet;
        this.isOpen = true;
        this.options.on.afterOpen(sheet);
      }
    }
  }
  close(sheetSelector) {
    if (!this.isOpen || !bodyLockStatus) return;
    let selector = sheetSelector;
    if (typeof sheetSelector === "string") {
      selector = document.querySelector(
        `[${this.options.attributeMain}="${sheetSelector}"]`
      );
    }
    if (selector) {
      const sheet = selector;
      this.options.on.beforeClose(sheet);
      const container = sheet.querySelector(".sheet__container");
      if (container) {
        container.style.transform = "";
        container.style.transition = "";
      }
      document.body.style.removeProperty("--sheet-overlay-opacity");
      document.body.classList.remove(this.options.classes.bodyOpen);
      sheet.classList.remove(this.options.classes.sheetActive);
      if (this.options.bodyLock) bodyUnlock();
      this.currentSheet = null;
      this.isOpen = false;
      this.options.on.afterClose(sheet);
    }
  }
}
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector("[data-fls-sheet]")) {
    window.flsSheet = new Sheet({});
  }
});
const t$7 = (t2) => "string" == typeof t2;
const n$8 = (n2) => n2 && null !== n2 && n2 instanceof Element && "nodeType" in n2;
const e$8 = function(e2) {
  if (!(e2 && e2 instanceof Element && e2.offsetParent)) return false;
  let n2 = false, i2 = false;
  if (e2.scrollWidth > e2.clientWidth) {
    const i3 = window.getComputedStyle(e2).overflowX, t2 = -1 !== i3.indexOf("hidden"), o2 = -1 !== i3.indexOf("clip"), d2 = -1 !== i3.indexOf("visible");
    n2 = !t2 && !o2 && !d2;
  }
  if (e2.scrollHeight > e2.clientHeight) {
    const n3 = window.getComputedStyle(e2).overflowY, t2 = -1 !== n3.indexOf("hidden"), o2 = -1 !== n3.indexOf("clip"), d2 = -1 !== n3.indexOf("visible");
    i2 = !t2 && !o2 && !d2;
  }
  return n2 || i2;
}, n$7 = function(i2, t2 = void 0) {
  return !i2 || i2 === document.body || t2 && i2 === t2 ? null : e$8(i2) ? i2 : n$7(i2.parentElement, t2);
};
const e$7 = function(e2) {
  var t2 = new DOMParser().parseFromString(e2, "text/html").body;
  if (t2.childElementCount > 1) {
    for (var n2 = document.createElement("div"); t2.firstChild; ) n2.appendChild(t2.firstChild);
    return n2;
  }
  let r2 = t2.firstChild;
  return !r2 || r2 instanceof HTMLElement ? r2 : ((n2 = document.createElement("div")).appendChild(r2), n2);
};
const t$6 = function(t2 = 0, n2 = 0, a2 = 0) {
  return Math.max(Math.min(n2, a2), t2);
};
const t$5 = (t2) => "object" == typeof t2 && null !== t2 && t2.constructor === Object && "[object Object]" === Object.prototype.toString.call(t2);
function e$6(e2) {
  return t$5(e2) || Array.isArray(e2);
}
function n$6(t2, r2) {
  const o2 = Object.keys(t2), c2 = Object.keys(r2);
  return o2.length === c2.length && o2.every((o3) => {
    const c3 = t2[o3], i2 = r2[o3];
    return "function" == typeof c3 ? `${c3}` == `${i2}` : e$6(c3) && e$6(i2) ? n$6(c3, i2) : c3 === i2;
  });
}
const e$5 = function(n2) {
  for (const t2 of s$9) t2.getState() === i$6.Running && t2.tick(a$5 ? n2 - a$5 : 0);
  a$5 = n2, u$4 = window.requestAnimationFrame(e$5);
};
var i$6, o$8, r$5;
!(function(n2) {
  n2[n2.Initializing = 0] = "Initializing", n2[n2.Running = 1] = "Running", n2[n2.Paused = 2] = "Paused", n2[n2.Completed = 3] = "Completed", n2[n2.Destroyed = 4] = "Destroyed";
})(i$6 || (i$6 = {})), (function(n2) {
  n2[n2.Spring = 0] = "Spring", n2[n2.Ease = 1] = "Ease";
})(o$8 || (o$8 = {})), (function(n2) {
  n2[n2.Loop = 0] = "Loop", n2[n2.Reverse = 1] = "Reverse";
})(r$5 || (r$5 = {}));
const s$9 = /* @__PURE__ */ new Set();
let u$4 = null, a$5 = 0;
function c$4() {
  let a2 = i$6.Initializing, f2 = o$8.Ease, l2 = 0, g2 = 0, p2 = c$4.Easings.Linear, m2 = 500, d2 = 0, b2 = 0, S2 = 0, h2 = 0, y2 = 1 / 0, E2 = 0.01, R2 = 0.01, M2 = false, j2 = {}, w2 = null, v2 = {}, O2 = {}, C = {}, L = 0, I2 = 0, D2 = r$5.Loop, z2 = c$4.Easings.Linear;
  const N2 = /* @__PURE__ */ new Map();
  function V(n2, ...t2) {
    for (const e2 of N2.get(n2) || []) e2(...t2);
  }
  function q2(n2) {
    return g2 = 0, n2 ? w2 = setTimeout(() => {
      x2();
    }, n2) : x2(), F2;
  }
  function x2() {
    a2 = i$6.Running, V("start", v2, O2);
  }
  function A2() {
    if (a2 = i$6.Completed, C = {}, V("end", v2), a2 === i$6.Completed) if (l2 < L) {
      if (l2++, D2 === r$5.Reverse) {
        const n2 = Object.assign({}, j2);
        j2 = Object.assign({}, O2), O2 = n2;
      }
      q2(I2);
    } else l2 = 0;
    return F2;
  }
  const F2 = { getState: function() {
    return a2;
  }, easing: function(n2) {
    return p2 = n2, f2 = o$8.Ease, C = {}, F2;
  }, duration: function(n2) {
    return m2 = n2, F2;
  }, spring: function(n2 = {}) {
    f2 = o$8.Spring;
    const t2 = { velocity: 0, mass: 1, tension: 170, friction: 26, restDelta: 0.1, restSpeed: 0.1, maxSpeed: 1 / 0, clamp: true }, { velocity: e2, mass: i2, tension: r2, friction: s2, restDelta: u2, restSpeed: a3, maxSpeed: c2, clamp: l3 } = Object.assign(Object.assign({}, t2), n2);
    return d2 = e2, b2 = i2, S2 = r2, h2 = s2, R2 = u2, E2 = a3, y2 = c2, M2 = l3, C = {}, F2;
  }, isRunning: function() {
    return a2 === i$6.Running;
  }, isSpring: function() {
    return f2 === o$8.Spring;
  }, from: function(n2) {
    return v2 = Object.assign({}, n2), F2;
  }, to: function(n2) {
    return O2 = n2, F2;
  }, repeat: function(n2, t2 = 0, e2 = r$5.Loop, i2) {
    return L = n2, I2 = t2, D2 = e2, z2 = i2 || p2, F2;
  }, on: function(n2, t2) {
    var e2, i2;
    return e2 = n2, i2 = t2, N2.set(e2, [...N2.get(e2) || [], i2]), F2;
  }, off: function(n2, t2) {
    var e2, i2;
    return e2 = n2, i2 = t2, N2.has(e2) && N2.set(e2, N2.get(e2).filter((n3) => n3 !== i2)), F2;
  }, start: function(n2) {
    return n$6(v2, O2) || (a2 = i$6.Initializing, j2 = Object.assign({}, v2), s$9.add(this), u$4 || (u$4 = window.requestAnimationFrame(e$5)), q2(n2)), F2;
  }, pause: function() {
    return w2 && (clearTimeout(w2), w2 = null), a2 === i$6.Running && (a2 = i$6.Paused, V("pause", v2)), F2;
  }, end: A2, tick: function(e2) {
    e2 > 50 && (e2 = 50), g2 += e2;
    let s2 = 0, u2 = false;
    if (a2 !== i$6.Running) return F2;
    if (f2 === o$8.Ease) {
      s2 = t$6(0, g2 / m2, 1), u2 = 1 === s2;
      const t2 = D2 === r$5.Reverse ? z2 : p2;
      for (const n2 in v2) v2[n2] = j2[n2] + (O2[n2] - j2[n2]) * t2(s2);
    }
    if (f2 === o$8.Spring) {
      const t2 = 1e-3 * e2;
      let i2 = 0;
      for (const e3 in v2) {
        const o2 = O2[e3];
        let r2 = v2[e3];
        if ("number" != typeof o2 || isNaN(o2) || "number" != typeof r2 || isNaN(r2)) continue;
        if (Math.abs(o2 - r2) <= R2) {
          v2[e3] = o2, C[e3] = 0;
          continue;
        }
        C[e3] || ("object" == typeof d2 && "number" == typeof d2[e3] ? C[e3] = d2[e3] : C[e3] = "number" == typeof d2 ? d2 : 0);
        let s3 = C[e3];
        s3 = t$6(-1 * Math.abs(y2), s3, Math.abs(y2));
        const u3 = s3 * b2 * h2;
        s3 += ((r2 > o2 ? -1 : 1) * (Math.abs(o2 - r2) * S2) - u3) / b2 * t2, r2 += s3 * t2;
        const a3 = v2[e3] > o2 ? r2 < o2 : r2 > o2;
        let c3 = Math.abs(s3) < E2 && Math.abs(o2 - r2) <= R2;
        M2 && a3 && (c3 = true), c3 ? (r2 = o2, s3 = 0) : i2++, v2[e3] = r2, C[e3] = s3;
      }
      u2 = !i2;
    }
    const c2 = Object.assign({}, O2);
    return V("step", v2, j2, O2, s2), u2 && a2 === i$6.Running && n$6(O2, c2) && (a2 = i$6.Completed, A2()), F2;
  }, getStartValues: function() {
    return j2;
  }, getCurrentValues: function() {
    return v2;
  }, getCurrentVelocities: function() {
    return C;
  }, getEndValues: function() {
    return O2;
  }, destroy: function() {
    a2 = i$6.Destroyed, w2 && (clearTimeout(w2), w2 = null), j2 = v2 = O2 = {}, s$9.delete(this);
  } };
  return F2;
}
c$4.destroy = () => {
  for (const n2 of s$9) n2.destroy();
  u$4 && (cancelAnimationFrame(u$4), u$4 = null);
}, c$4.Easings = { Linear: function(n2) {
  return n2;
}, EaseIn: function(n2) {
  return 0 === n2 ? 0 : Math.pow(2, 10 * n2 - 10);
}, EaseOut: function(n2) {
  return 1 === n2 ? 1 : 1 - Math.pow(2, -10 * n2);
}, EaseInOut: function(n2) {
  return 0 === n2 ? 0 : 1 === n2 ? 1 : n2 < 0.5 ? Math.pow(2, 20 * n2 - 10) / 2 : (2 - Math.pow(2, -20 * n2 + 10)) / 2;
} };
function e$4(e2) {
  return "undefined" != typeof TouchEvent && e2 instanceof TouchEvent;
}
function t$4(t2, n2) {
  const o2 = [], s2 = e$4(t2) ? t2[n2] : t2 instanceof MouseEvent && ("changedTouches" === n2 || "mouseup" !== t2.type) ? [t2] : [];
  for (const e2 of s2) o2.push({ x: e2.clientX, y: e2.clientY, ts: Date.now() });
  return o2;
}
function n$5(e2) {
  return t$4(e2, "touches");
}
function o$7(e2) {
  return t$4(e2, "targetTouches");
}
function s$8(e2) {
  return t$4(e2, "changedTouches");
}
function i$5(e2) {
  const t2 = e2[0], n2 = e2[1] || t2;
  return { x: (t2.x + n2.x) / 2, y: (t2.y + n2.y) / 2, ts: n2.ts };
}
function r$4(e2) {
  const t2 = e2[0], n2 = e2[1] || e2[0];
  return t2 && n2 ? -1 * Math.sqrt((n2.x - t2.x) * (n2.x - t2.x) + (n2.y - t2.y) * (n2.y - t2.y)) : 0;
}
const c$3 = (e2) => {
  e2.cancelable && e2.preventDefault();
}, a$4 = { passive: false }, u$3 = { panThreshold: 5, swipeThreshold: 3, ignore: ["textarea", "input", "select", "[contenteditable]", "[data-selectable]", "[data-draggable]"] };
let d$1 = false, l$6 = true;
const f$1 = (e2, t2) => {
  let f2, h2, v2, g2, p2, m2 = Object.assign(Object.assign({}, u$3), t2), E2 = [], w2 = [], y2 = [], T = false, b2 = false, M2 = false, L = false, x2 = 0, P = 0, D2 = 0, X = 0, Y = 0, j2 = 0, k2 = 0, R2 = 0, z2 = 0, A2 = [];
  const O2 = /* @__PURE__ */ new Map();
  function S2(e3) {
    const t3 = r$4(w2), n2 = r$4(y2), o2 = t3 && n2 ? t3 / n2 : 0, s2 = Math.abs(k2) > Math.abs(R2) ? k2 : R2, i2 = { srcEvent: f2, isPanRecognized: T, isSwipeRecognized: b2, firstTouch: E2, previousTouch: y2, currentTouch: w2, deltaX: D2, deltaY: X, offsetX: Y, offsetY: j2, velocityX: k2, velocityY: R2, velocity: s2, angle: z2, axis: v2, scale: o2, center: h2 };
    for (const t4 of O2.get(e3) || []) t4(i2);
  }
  function q2(e3) {
    const t3 = e3.target, n2 = e3.composedPath()[0], o2 = m2.ignore.join(","), s2 = (e4) => e4 && e4 instanceof HTMLElement && (e4.matches(o2) || e4.closest(o2));
    if (s2(t3) || s2(n2)) return false;
  }
  function C(e3) {
    const t3 = Date.now();
    if (A2 = A2.filter((e4) => !e4.ts || e4.ts > t3 - 100), e3 && A2.push(e3), k2 = 0, R2 = 0, A2.length > 3) {
      const e4 = A2[0], t4 = A2[A2.length - 1];
      if (e4 && t4) {
        const n2 = t4.x - e4.x, o2 = t4.y - e4.y, s2 = e4.ts && t4.ts ? t4.ts - e4.ts : 0;
        s2 > 0 && (k2 = Math.abs(n2) > 3 ? n2 / (s2 / 30) : 0, R2 = Math.abs(o2) > 3 ? o2 / (s2 / 30) : 0);
      }
    }
  }
  function H2(e3) {
    if (false === q2(e3)) return;
    if ("undefined" != typeof MouseEvent && e3 instanceof MouseEvent) {
      if (d$1) return;
    } else d$1 = true;
    if ("undefined" != typeof MouseEvent && e3 instanceof MouseEvent) {
      if (!e3.buttons || 0 !== e3.button) return;
      c$3(e3);
    }
    e3 instanceof MouseEvent && (window.addEventListener("mousemove", I2), window.addEventListener("mouseup", B2)), window.addEventListener("blur", F2), f2 = e3, w2 = o$7(e3), E2 = [...w2], y2 = [], P = w2.length, h2 = i$5(w2), 1 === P && (T = false, b2 = false, M2 = false), P && C(i$5(w2));
    const t3 = Date.now(), n2 = t3 - (x2 || t3);
    L = n2 > 0 && n2 <= 250 && 1 === P, x2 = t3, clearTimeout(g2), S2("start");
  }
  function I2(e3) {
    var t3;
    if (!E2.length) return;
    if (e3.defaultPrevented) return;
    if (false === q2(e3)) return;
    f2 = e3, y2 = [...w2], w2 = n$5(e3);
    const o2 = i$5(y2), s2 = i$5(n$5(e3));
    if (C(s2), P = w2.length, h2 = s2, y2.length === w2.length ? (D2 = s2.x - o2.x, X = s2.y - o2.y) : (D2 = 0, X = 0), E2.length) {
      const e4 = i$5(E2);
      Y = s2.x - e4.x, j2 = s2.y - e4.y;
    }
    if (w2.length > 1) {
      const e4 = r$4(w2), t4 = r$4(y2);
      Math.abs(e4 - t4) >= 0.1 && (M2 = true, S2("pinch"));
    }
    T || (T = Math.abs(Y) >= m2.panThreshold || Math.abs(j2) >= m2.panThreshold, T && (l$6 = false, clearTimeout(p2), p2 = void 0, z2 = Math.abs(180 * Math.atan2(j2, Y) / Math.PI), v2 = z2 > 45 && z2 < 135 ? "y" : "x", E2 = [...w2], y2 = [...w2], Y = 0, j2 = 0, D2 = 0, X = 0, null === (t3 = window.getSelection()) || void 0 === t3 || t3.removeAllRanges(), S2("panstart"))), T && (D2 || X) && S2("pan"), S2("move");
  }
  function B2(e3) {
    if (f2 = e3, !E2.length) return;
    const t3 = o$7(e3), n2 = s$8(e3);
    if (P = t3.length, h2 = i$5(n2), n2.length && C(i$5(n2)), y2 = [...w2], w2 = [...t3], E2 = [...t3], P > 0) S2("end"), T = false, b2 = false, A2 = [];
    else {
      const e4 = m2.swipeThreshold;
      (Math.abs(k2) > e4 || Math.abs(R2) > e4) && (b2 = true), T && S2("panend"), b2 && S2("swipe"), T || b2 || M2 || (S2("tap"), L ? S2("doubleTap") : g2 = setTimeout(function() {
        S2("singleTap");
      }, 250)), S2("end"), G();
    }
  }
  function F2() {
    clearTimeout(g2), G(), T && S2("panend"), S2("end");
  }
  function G() {
    d$1 = false, T = false, b2 = false, L = false, P = 0, A2 = [], w2 = [], y2 = [], E2 = [], D2 = 0, X = 0, Y = 0, j2 = 0, k2 = 0, R2 = 0, z2 = 0, v2 = void 0, window.removeEventListener("mousemove", I2), window.removeEventListener("mouseup", B2), window.removeEventListener("blur", F2), l$6 || p2 || (p2 = setTimeout(() => {
      l$6 = true, p2 = void 0;
    }, 100));
  }
  function J(e3) {
    const t3 = e3.target;
    d$1 = false, t3 && !e3.defaultPrevented && (l$6 || (c$3(e3), e3.stopPropagation()));
  }
  const K = { init: function() {
    return e2 && (e2.addEventListener("click", J, a$4), e2.addEventListener("mousedown", H2, a$4), e2.addEventListener("touchstart", H2, a$4), e2.addEventListener("touchmove", I2, a$4), e2.addEventListener("touchend", B2), e2.addEventListener("touchcancel", B2)), K;
  }, on: function(e3, t3) {
    return (function(e4, t4) {
      O2.set(e4, [...O2.get(e4) || [], t4]);
    })(e3, t3), K;
  }, off: function(e3, t3) {
    return O2.has(e3) && O2.set(e3, O2.get(e3).filter((e4) => e4 !== t3)), K;
  }, isPointerDown: () => P > 0, destroy: function() {
    clearTimeout(g2), clearTimeout(p2), p2 = void 0, e2 && (e2.removeEventListener("click", J, a$4), e2.removeEventListener("mousedown", H2, a$4), e2.removeEventListener("touchstart", H2, a$4), e2.removeEventListener("touchmove", I2, a$4), e2.removeEventListener("touchend", B2), e2.removeEventListener("touchcancel", B2)), e2 = null, G();
  } };
  return K;
};
f$1.isClickAllowed = () => l$6;
const e$3 = { IMAGE_ERROR: "This image couldn't be loaded. <br /> Please try again later.", MOVE_UP: "Move up", MOVE_DOWN: "Move down", MOVE_LEFT: "Move left", MOVE_RIGHT: "Move right", ZOOM_IN: "Zoom in", ZOOM_OUT: "Zoom out", TOGGLE_FULL: "Toggle zoom level", TOGGLE_1TO1: "Toggle zoom level", ITERATE_ZOOM: "Toggle zoom level", ROTATE_CCW: "Rotate counterclockwise", ROTATE_CW: "Rotate clockwise", FLIP_X: "Flip horizontally", FLIP_Y: "Flip vertically", RESET: "Reset", TOGGLE_FS: "Toggle fullscreen" };
const s$7 = (s2, t2 = "") => {
  s2 && s2.classList && t2.split(" ").forEach((t3) => {
    t3 && s2.classList.add(t3);
  });
};
const s$6 = (s2, t2 = "") => {
  s2 && s2.classList && t2.split(" ").forEach((t3) => {
    t3 && s2.classList.remove(t3);
  });
};
const s$5 = (s2, t2 = "", c2) => {
  s2 && s2.classList && t2.split(" ").forEach((t3) => {
    t3 && s2.classList.toggle(t3, c2 || false);
  });
};
const h$2 = (e2) => {
  e2.cancelable && e2.preventDefault();
}, m$2 = (e2, t2 = 1e4) => (e2 = parseFloat(e2 + "") || 0, Math.round((e2 + Number.EPSILON) * t2) / t2), p = (e2) => e2 instanceof HTMLImageElement;
var v$2, b$1;
!(function(e2) {
  e2.Reset = "reset", e2.Zoom = "zoom", e2.ZoomIn = "zoomIn", e2.ZoomOut = "zoomOut", e2.ZoomTo = "zoomTo", e2.ToggleCover = "toggleCover", e2.ToggleFull = "toggleFull", e2.ToggleMax = "toggleMax", e2.IterateZoom = "iterateZoom", e2.Pan = "pan", e2.Swipe = "swipe", e2.Move = "move", e2.MoveLeft = "moveLeft", e2.MoveRight = "moveRight", e2.MoveUp = "moveUp", e2.MoveDown = "moveDown", e2.RotateCCW = "rotateCCW", e2.RotateCW = "rotateCW", e2.FlipX = "flipX", e2.FlipY = "flipY", e2.ToggleFS = "toggleFS";
})(v$2 || (v$2 = {})), (function(e2) {
  e2.Cover = "cover", e2.Full = "full", e2.Max = "max";
})(b$1 || (b$1 = {}));
const y$1 = { x: 0, y: 0, scale: 1, angle: 0, flipX: 1, flipY: 1 }, x = { bounds: true, classes: { container: "f-panzoom", wrapper: "f-panzoom__wrapper", content: "f-panzoom__content", viewport: "f-panzoom__viewport" }, clickAction: v$2.ToggleFull, dblClickAction: false, gestures: {}, height: "auto", l10n: e$3, maxScale: 4, minScale: 1, mouseMoveFactor: 1, panMode: "drag", protected: false, singleClickAction: false, spinnerTpl: '<div class="f-spinner"></div>', wheelAction: v$2.Zoom, width: "auto" };
let w$1, M$1 = 0, j = 0, E$1 = 0;
const S = (c2, b2 = {}, S2 = {}) => {
  let k2, O2, T, A2, C, F2, Z, L, P = 0, X = Object.assign(Object.assign({}, x), b2), Y = {}, R2 = Object.assign({}, y$1), z2 = Object.assign({}, y$1);
  const D2 = [];
  function I2(e2) {
    let t2 = X[e2];
    return t2 && "function" == typeof t2 ? t2(je) : t2;
  }
  function W() {
    return c2 && c2.parentElement && k2 && 3 === P;
  }
  const $ = /* @__PURE__ */ new Map();
  function q2(e2, ...t2) {
    const n2 = [...$.get(e2) || []];
    X.on && n2.push(X.on[e2]);
    for (const e3 of n2) e3 && e3 instanceof Function && e3(je, ...t2);
    "*" !== e2 && q2("*", e2, ...t2);
  }
  function H2(e2) {
    if (!W()) return;
    const t2 = e2.target;
    if (n$7(t2)) return;
    const o2 = Date.now(), s2 = [-e2.deltaX || 0, -e2.deltaY || 0, -e2.detail || 0].reduce(function(e3, t3) {
      return Math.abs(t3) > Math.abs(e3) ? t3 : e3;
    }), a2 = t$6(-1, s2, 1);
    q2("wheel", e2, a2);
    const r2 = I2("wheelAction");
    if (!r2) return;
    if (e2.defaultPrevented) return;
    const l2 = z2.scale;
    let c3 = l2 * (a2 > 0 ? 1.5 : 0.5);
    if (r2 === v$2.Zoom) {
      const t3 = Math.abs(e2.deltaY) < 100 && Math.abs(e2.deltaX) < 100;
      if (o2 - j < (t3 ? 200 : 45)) return void h$2(e2);
      j = o2;
      const n2 = ne(), s3 = se();
      if (m$2(c3) < m$2(n2) && m$2(l2) <= m$2(n2) ? (E$1 += Math.abs(a2), c3 = n2) : m$2(c3) > m$2(s3) && m$2(l2) >= m$2(s3) ? (E$1 += Math.abs(a2), c3 = s3) : (E$1 = 0, c3 = t$6(n2, c3, s3)), E$1 > 7) return;
    }
    switch (h$2(e2), r2) {
      case v$2.Pan:
        ce(r2, { srcEvent: e2, deltaX: 2 * -e2.deltaX, deltaY: 2 * -e2.deltaY });
        break;
      case v$2.Zoom:
        ce(v$2.ZoomTo, { srcEvent: e2, scale: c3, center: { x: e2.clientX, y: e2.clientY } });
        break;
      default:
        ce(r2, { srcEvent: e2 });
    }
  }
  function _2(e2) {
    var n2, o2;
    const i2 = e2.composedPath()[0];
    if (!f$1.isClickAllowed()) return;
    if (!n$8(i2) || e2.defaultPrevented) return;
    if (!(null == c2 ? void 0 : c2.contains(i2))) return;
    if (i2.hasAttribute("disabled") || i2.hasAttribute("aria-disabled") || i2.hasAttribute("data-carousel-go-prev") || i2.hasAttribute("data-carousel-go-next")) return;
    const s2 = i2.closest("[data-panzoom-action]"), a2 = null === (n2 = null == s2 ? void 0 : s2.dataset) || void 0 === n2 ? void 0 : n2.panzoomAction, r2 = (null === (o2 = null == s2 ? void 0 : s2.dataset) || void 0 === o2 ? void 0 : o2.panzoomValue) || "";
    if (a2) {
      switch (h$2(e2), a2) {
        case v$2.ZoomTo:
        case v$2.ZoomIn:
        case v$2.ZoomOut:
          ce(a2, { scale: parseFloat(r2 || "") || void 0 });
          break;
        case v$2.MoveLeft:
        case v$2.MoveRight:
          ce(a2, { deltaX: parseFloat(r2 || "") || void 0 });
          break;
        case v$2.MoveUp:
        case v$2.MoveDown:
          ce(a2, { deltaY: parseFloat(r2 || "") || void 0 });
          break;
        case v$2.ToggleFS:
          we();
          break;
        default:
          ce(a2);
      }
      return;
    }
    if (!(null == k2 ? void 0 : k2.contains(i2))) return;
    const u2 = { srcEvent: e2 };
    if (ce(I2("clickAction"), u2), I2("dblClickAction")) {
      const e3 = Date.now(), t2 = e3 - (M$1 || e3);
      M$1 = e3, t2 > 0 && t2 <= 250 ? (w$1 && (clearTimeout(w$1), w$1 = void 0), ce(I2("dblClickAction"), u2)) : w$1 = setTimeout(() => {
        ce(I2("singleClickAction"), u2);
      }, 250);
    }
  }
  function B2(e2) {
    if (L = e2, !W() || !Q()) return;
    if (R2.scale <= 1 || z2.scale <= 1) return;
    if (((null == k2 ? void 0 : k2.dataset.animationName) || "").indexOf("zoom") > -1) return;
    const t2 = ee(z2.scale);
    if (!t2) return;
    const { x: n2, y: o2 } = t2;
    ce(v$2.Pan, { deltaX: n2 - z2.x, deltaY: o2 - z2.y });
  }
  function N2() {
    var e2;
    c2 && (s$6(c2, "is-loading"), null === (e2 = c2.querySelector(".f-spinner")) || void 0 === e2 || e2.remove());
  }
  function V() {
    if (!c2 || !O2) return;
    if (N2(), p(O2) && (!O2.complete || !O2.naturalWidth)) return P = 2, null == k2 || k2.classList.add("has-error"), void q2("error");
    q2("loaded");
    const { width: e2, height: t2 } = J();
    p(O2) && (O2.setAttribute("width", e2 + ""), O2.setAttribute("height", t2 + "")), k2 && (s$6(k2, "has-error"), p(O2) && (k2.setAttribute("width", e2 + ""), k2.setAttribute("height", t2 + ""), k2.style.aspectRatio = `${e2 / t2 || ""}`)), F2 = c$4().on("start", (e3, t3) => {
      void 0 !== t3.angle && (t3.angle = 90 * Math.round(t3.angle / 90)), void 0 !== t3.flipX && (t3.flipX = t3.flipX > 0 ? 1 : -1), void 0 !== t3.flipY && (t3.flipY = t3.flipY > 0 ? 1 : -1), z2 = Object.assign(Object.assign({}, y$1), t3), le(), q2("animationStart");
    }).on("pause", (e3) => {
      z2 = Object.assign(Object.assign({}, y$1), e3);
    }).on("step", (e3) => {
      if (!W()) return void (null == F2 || F2.end());
      if (R2 = Object.assign(Object.assign({}, y$1), e3), Q() || !I2("bounds") || be() || z2.scale > R2.scale || z2.scale < oe()) return void ue();
      const t3 = ae(z2.scale);
      let n3 = false, o2 = false, s2 = false, a2 = false;
      R2.x < t3.x[0] && (n3 = true), R2.x > t3.x[1] && (o2 = true), R2.y < t3.y[0] && (a2 = true), R2.y > t3.y[1] && (s2 = true);
      let r2 = false, l2 = false, c3 = false, u2 = false;
      z2.x < t3.x[0] && (r2 = true), z2.x > t3.x[1] && (l2 = true), z2.y < t3.y[0] && (u2 = true), z2.y > t3.y[1] && (c3 = true);
      let d2 = false;
      (o2 && l2 || n3 && r2) && (z2.x = t$6(t3.x[0], z2.x, t3.x[1]), d2 = true), (s2 && c3 || a2 && u2) && (z2.y = t$6(t3.y[0], z2.y, t3.y[1]), d2 = true), d2 && F2 && F2.spring({ tension: 94, friction: 17, maxSpeed: 555 * z2.scale, restDelta: 0.1, restSpeed: 0.1, velocity: F2.getCurrentVelocities() }).from(R2).to(z2).start(), ue();
    }).on("end", () => {
      (null == C ? void 0 : C.isPointerDown()) || re(), (null == F2 ? void 0 : F2.isRunning()) || (le(), q2("animationEnd"));
    }), (function() {
      const e3 = I2("gestures");
      if (!e3) return;
      if (!A2 || !O2) return;
      let t3 = false;
      C = f$1(A2, e3).on("start", (e4) => {
        if (!I2("gestures")) return;
        if (!F2) return;
        if (!W() || Q()) return;
        const n3 = e4.srcEvent;
        (R2.scale > 1 || e4.currentTouch.length > 1) && (null == n3 || n3.stopPropagation(), F2.pause(), t3 = true), 1 === e4.currentTouch.length && q2("touchStart");
      }).on("move", (e4) => {
        var n3;
        t3 && (1 !== z2.scale || e4.currentTouch.length > 1) && (h$2(e4.srcEvent), null === (n3 = e4.srcEvent) || void 0 === n3 || n3.stopPropagation());
      }).on("pan", (e4) => {
        if (!t3) return;
        const n3 = e4.srcEvent;
        (1 !== z2.scale || e4.currentTouch.length > 1) && (h$2(n3), ce(v$2.Pan, e4));
      }).on("swipe", (e4) => {
        t3 && z2.scale > 1 && ce(v$2.Swipe, e4);
      }).on("tap", (e4) => {
        q2("click", e4);
      }).on("singleTap", (e4) => {
        q2("singleClick", e4);
      }).on("doubleTap", (e4) => {
        q2("dblClick", e4);
      }).on("pinch", (e4) => {
        t3 && (e4.scale > oe() ? ce(v$2.ZoomIn, e4) : e4.scale < oe() ? ce(v$2.ZoomOut, e4) : ce(v$2.Pan, e4));
      }).on("end", (e4) => {
        t3 && (e4.currentTouch.length ? (e4.srcEvent.stopPropagation(), h$2(e4.srcEvent), null == F2 || F2.end()) : (t3 = false, le(), re(), q2("touchEnd")));
      }).init();
    })(), A2 && (A2.addEventListener("wheel", H2, { passive: false }), D2.push(() => {
      null == A2 || A2.removeEventListener("wheel", H2, { passive: false });
    })), null == c2 || c2.addEventListener("click", _2), null === document || void 0 === document || document.addEventListener("mousemove", B2), D2.push(() => {
      null == c2 || c2.removeEventListener("click", _2), null === document || void 0 === document || document.removeEventListener("mousemove", B2);
    });
    const n2 = U();
    R2 = Object.assign({}, n2), z2 = Object.assign({}, n2), P = 3, ue(), le(), q2("ready"), requestAnimationFrame(() => {
      3 === P && (N2(), A2 && (A2.style.visibility = ""));
    });
  }
  function U() {
    const e2 = Object.assign({}, I2("startPos") || {});
    let t2 = e2.scale, n2 = 1;
    n2 = "string" == typeof t2 ? te(t2) : "number" == typeof t2 ? t2 : oe();
    const o2 = Object.assign(Object.assign(Object.assign({}, y$1), e2), { scale: n2 }), i2 = Q() ? ee(n2) : void 0;
    if (i2) {
      const { x: e3, y: t3 } = i2;
      o2.x = e3, o2.y = t3;
    }
    return o2;
  }
  function G() {
    const e2 = { top: 0, left: 0, width: 0, height: 0 };
    if (k2) {
      const t2 = k2.getBoundingClientRect();
      z2.angle % 180 == 90 ? (e2.top = t2.top + 0.5 * t2.height - 0.5 * t2.width, e2.left = t2.left + 0.5 * t2.width - 0.5 * t2.height, e2.width = t2.height, e2.height = t2.width) : (e2.top = t2.top, e2.left = t2.left, e2.width = t2.width, e2.height = t2.height);
    }
    return e2;
  }
  function J() {
    let t2 = I2("width"), n2 = I2("height");
    if (O2 && "auto" === t2) {
      const e2 = O2.getAttribute("width");
      t2 = e2 ? parseFloat(e2 + "") : void 0 !== O2.dataset.width ? parseFloat(O2.dataset.width + "") : p(A2) ? A2.naturalWidth : p(O2) ? O2.naturalWidth : (null == k2 ? void 0 : k2.getBoundingClientRect().width) || 0;
    } else t2 = t$7(t2) ? parseFloat(t2) : t2;
    if (O2 && "auto" === n2) {
      const e2 = O2.getAttribute("height");
      n2 = e2 ? parseFloat(e2 + "") : void 0 !== O2.dataset.height ? parseFloat(O2.dataset.height + "") : p(A2) ? A2.naturalHeight : p(O2) ? O2.naturalHeight : (null == k2 ? void 0 : k2.getBoundingClientRect().height) || 0;
    } else n2 = t$7(n2) ? parseFloat(n2) : n2;
    return { width: t2, height: n2 };
  }
  function K() {
    const e2 = G();
    return { width: e2.width, height: e2.height };
  }
  function Q() {
    return "mousemove" === I2("panMode") && matchMedia("(hover: hover)").matches;
  }
  function ee(e2) {
    const t2 = L || I2("event"), n2 = null == k2 ? void 0 : k2.getBoundingClientRect();
    if (!t2 || !n2 || e2 <= 1) return { x: 0, y: 0 };
    const o2 = (t2.clientX || 0) - n2.left, s2 = (t2.clientY || 0) - n2.top, { width: a2, height: r2 } = K(), l2 = ae(e2);
    if (e2 > 1) {
      const t3 = I2("mouseMoveFactor");
      t3 > 1 && (e2 *= t3);
    }
    let c3 = a2 * e2, u2 = r2 * e2, d2 = 0.5 * (c3 - a2) - o2 / a2 * 100 / 100 * (c3 - a2), f2 = 0.5 * (u2 - r2) - s2 / r2 * 100 / 100 * (u2 - r2);
    return d2 = t$6(l2.x[0], d2, l2.x[1]), f2 = t$6(l2.y[0], f2, l2.y[1]), { x: d2, y: f2 };
  }
  function te(e2) {
    if (!e2) return z2.scale;
    if (!c2) return 1;
    const t2 = c2.getBoundingClientRect(), n2 = G(), { width: o2, height: s2 } = J(), a2 = (e3) => {
      if ("number" == typeof e3) return e3;
      switch (e3) {
        case "min":
        case "base":
          return 1;
        case "cover":
          return Math.max(t2.height / n2.height, t2.width / n2.width) || 1;
        case "full":
        case "max": {
          const e4 = z2.angle % 180 == 90 ? s2 : o2;
          return e4 && n2.width ? e4 / n2.width : 1;
        }
      }
    }, r2 = I2("minScale"), l2 = I2("maxScale"), u2 = Math.min(a2("full"), a2(r2)), d2 = "number" == typeof l2 ? a2("full") * l2 : Math.min(a2("full"), a2(l2));
    switch (e2) {
      case "min":
        return u2;
      case "base":
        return t$6(u2, 1, d2);
      case "cover":
        return a2("cover");
      case "full":
        return Math.min(d2, a2("full"));
      case "max":
        return d2;
    }
  }
  function ne() {
    return te("min");
  }
  function oe() {
    return te("base");
  }
  function ie() {
    return te("full");
  }
  function se() {
    return te("max");
  }
  function ae(e2) {
    const t2 = { x: [0, 0], y: [0, 0] }, n2 = null == c2 ? void 0 : c2.getBoundingClientRect();
    if (!n2) return t2;
    const o2 = G(), i2 = n2.width, s2 = n2.height;
    let a2 = o2.width, r2 = o2.height, l2 = e2 = void 0 === e2 ? z2.scale : e2, u2 = e2;
    if (Q() && e2 > 1) {
      const t3 = I2("mouseMoveFactor");
      t3 > 1 && (a2 * e2 > i2 + 0.01 && (l2 *= t3), r2 * e2 > s2 + 0.01 && (u2 *= t3));
    }
    return a2 *= l2, r2 *= u2, e2 > 1 && (a2 > i2 && (t2.x[0] = 0.5 * (i2 - a2), t2.x[1] = 0.5 * (a2 - i2)), t2.x[0] -= 0.5 * (o2.left - n2.left), t2.x[1] -= 0.5 * (o2.left - n2.left), t2.x[0] -= 0.5 * (o2.left + o2.width - n2.right), t2.x[1] -= 0.5 * (o2.left + o2.width - n2.right), r2 > s2 && (t2.y[0] = 0.5 * (s2 - r2), t2.y[1] = 0.5 * (r2 - s2)), t2.y[0] -= 0.5 * (o2.top - n2.top), t2.y[1] -= 0.5 * (o2.top - n2.top), t2.y[0] -= 0.5 * (o2.top + o2.height - n2.bottom), t2.y[1] -= 0.5 * (o2.top + o2.height - n2.bottom)), t2;
  }
  function re() {
    if (!W()) return;
    if (!I2("bounds")) return;
    if (!F2) return;
    const e2 = ne(), t2 = se(), n2 = t$6(e2, z2.scale, t2);
    if (z2.scale < e2 - 0.01 || z2.scale > t2 + 0.01) return void ce(v$2.ZoomTo, { scale: n2 });
    if (F2.isRunning()) return;
    if (be()) return;
    const o2 = ae(n2);
    z2.x < o2.x[0] || z2.x > o2.x[1] || z2.y < o2.y[0] || z2.y > o2.y[1] ? (z2.x = t$6(o2.x[0], z2.x, o2.x[1]), z2.y = t$6(o2.y[0], z2.y, o2.y[1]), F2.spring({ tension: 170, friction: 17, restDelta: 1e-3, restSpeed: 1e-3, maxSpeed: 1 / 0, velocity: F2.getCurrentVelocities() }), F2.from(R2).to(z2).start()) : ue();
  }
  function le(e2) {
    var t2;
    if (!W()) return;
    const n2 = ve(), o2 = be(), i2 = ye(), s2 = xe(), a2 = fe(), r2 = ge();
    s$5(k2, "is-fullsize", s2), s$5(k2, "is-expanded", i2), s$5(k2, "is-dragging", o2), s$5(k2, "can-drag", n2), s$5(k2, "will-zoom-in", a2), s$5(k2, "will-zoom-out", r2);
    const l2 = me(), u2 = pe(), d2 = he(), g2 = !W();
    for (const n3 of (null === (t2 = e2 || c2) || void 0 === t2 ? void 0 : t2.querySelectorAll("[data-panzoom-action]")) || []) {
      const e3 = n3.dataset.panzoomAction;
      let t3 = false;
      if (g2) t3 = true;
      else switch (e3) {
        case v$2.ZoomIn:
          l2 || (t3 = true);
          break;
        case v$2.ZoomOut:
          d2 || (t3 = true);
          break;
        case v$2.ToggleFull: {
          u2 || d2 || (t3 = true);
          const e4 = n3.querySelector("g");
          e4 && (e4.style.display = s2 && !t3 ? "none" : "");
          break;
        }
        case v$2.IterateZoom: {
          l2 || d2 || (t3 = true);
          const e4 = n3.querySelector("g");
          e4 && (e4.style.display = l2 || t3 ? "" : "none");
          break;
        }
        case v$2.ToggleCover:
        case v$2.ToggleMax:
          l2 || d2 || (t3 = true);
      }
      t3 ? (n3.setAttribute("aria-disabled", ""), n3.setAttribute("tabindex", "-1")) : (n3.removeAttribute("aria-disabled"), n3.removeAttribute("tabindex"));
    }
  }
  function ce(e2, t2) {
    var n2;
    if (!(e2 && c2 && O2 && F2 && W())) return;
    if (e2 === v$2.Swipe && Math.abs(F2.getCurrentVelocities().scale) > 0.01) return;
    const o2 = Object.assign({}, z2);
    let s2 = Object.assign({}, z2), l2 = ae(Q() ? o2.scale : R2.scale);
    const u2 = F2.getCurrentVelocities(), d2 = G(), f2 = ((null === (n2 = (t2 = t2 || {}).currentTouch) || void 0 === n2 ? void 0 : n2.length) || 0) > 1, h2 = t2.velocityX || 0, m2 = t2.velocityY || 0;
    let p2 = t2.center;
    t2.srcEvent && (p2 = i$5(s$8(t2.srcEvent)));
    let b3 = t2.deltaX || 0, x2 = t2.deltaY || 0;
    switch (e2) {
      case v$2.MoveRight:
        b3 = t2.deltaX || 100;
        break;
      case v$2.MoveLeft:
        b3 = t2.deltaX || -100;
        break;
      case v$2.MoveUp:
        x2 = t2.deltaY || -100;
        break;
      case v$2.MoveDown:
        x2 = t2.deltaY || 100;
    }
    let w2 = [];
    if ("number" == typeof e2) s2.scale = e2;
    else switch (e2) {
      case v$2.Reset:
        s2 = Object.assign({}, y$1), s2.scale = oe();
        break;
      case v$2.ZoomTo:
      case v$2.ZoomIn:
      case v$2.ZoomOut:
      case v$2.ToggleCover:
      case v$2.ToggleFull:
      case v$2.ToggleMax:
      case v$2.IterateZoom:
      case v$2.Zoom:
        s2.scale = de(e2, t2);
        break;
      case v$2.Pan:
      case v$2.Move:
      case v$2.MoveLeft:
      case v$2.MoveRight:
      case v$2.MoveUp:
      case v$2.MoveDown:
        if (be()) {
          let e3 = 1, t3 = 1;
          s2.x <= l2.x[0] && h2 <= 0 && (e3 = Math.max(0.01, 1 - Math.abs(1 / d2.width * Math.abs(s2.x - l2.x[0]))), e3 *= 0.2), s2.x >= l2.x[1] && h2 >= 0 && (e3 = Math.max(0.01, 1 - Math.abs(1 / d2.width * Math.abs(s2.x - l2.x[1]))), e3 *= 0.2), s2.y <= l2.y[0] && m2 <= 0 && (t3 = Math.max(0.01, 1 - Math.abs(1 / d2.height * Math.abs(s2.y - l2.y[0]))), t3 *= 0.2), s2.y >= l2.y[1] && m2 >= 0 && (t3 = Math.max(0.01, 1 - Math.abs(1 / d2.height * Math.abs(s2.y - l2.y[1]))), t3 *= 0.2), s2.x += b3 * e3, s2.y += x2 * t3;
        } else s2.x = t$6(l2.x[0], s2.x + b3, l2.x[1]), s2.y = t$6(l2.y[0], s2.y + x2, l2.y[1]);
        break;
      case v$2.Swipe:
        const n3 = (e3 = 0) => Math.sign(e3) * Math.pow(Math.abs(e3), 1.5);
        s2.x += t$6(-1e3, n3(h2), 1e3), s2.y += t$6(-1e3, n3(m2), 1e3), m2 && !h2 && (s2.x = t$6(l2.x[0], s2.x, l2.x[1])), !m2 && h2 && (s2.y = t$6(l2.y[0], s2.y, l2.y[1])), u2.x = h2, u2.y = m2;
        break;
      case v$2.RotateCW:
        s2.angle += 90;
        break;
      case v$2.RotateCCW:
        s2.angle -= 90;
        break;
      case v$2.FlipX:
        s2.flipX *= -1;
        break;
      case v$2.FlipY:
        s2.flipY *= -1;
    }
    if (void 0 !== R2.angle && Math.abs(R2.angle) >= 360 && (s2.angle -= 360 * Math.floor(R2.angle / 360), R2.angle -= 360 * Math.floor(R2.angle / 360)), w2.length) {
      const e3 = w2.findIndex((e4) => e4 > s2.scale + 1e-4);
      s2.scale = w2[e3] || w2[0];
    }
    if (f2 && (s2.scale = t$6(ne() * (f2 ? 0.8 : 1), s2.scale, se() * (f2 ? 1.6 : 1))), Q()) {
      const e3 = ee(s2.scale);
      if (e3) {
        const { x: t3, y: n3 } = e3;
        s2.x = t3, s2.y = n3;
      }
    } else if (Math.abs(s2.scale - o2.scale) > 1e-4) {
      let e3 = 0, t3 = 0;
      if (p2) e3 = p2.x, t3 = p2.y;
      else {
        const n4 = c2.getBoundingClientRect();
        e3 = n4.x + 0.5 * n4.width, t3 = n4.y + 0.5 * n4.height;
      }
      let n3 = e3 - d2.left, a2 = t3 - d2.top;
      n3 -= 0.5 * d2.width, a2 -= 0.5 * d2.height;
      const r2 = (n3 - o2.x) / o2.scale, u3 = (a2 - o2.y) / o2.scale;
      s2.x = n3 - r2 * s2.scale, s2.y = a2 - u3 * s2.scale, !f2 && I2("bounds") && (l2 = ae(s2.scale), s2.x = t$6(l2.x[0], s2.x, l2.x[1]), s2.y = t$6(l2.y[0], s2.y, l2.y[1]));
    }
    if (e2 === v$2.Swipe) {
      let e3 = 94, t3 = 17, n3 = 500 * s2.scale, o3 = u2;
      F2.spring({ tension: e3, friction: t3, maxSpeed: n3, restDelta: 0.1, restSpeed: 0.1, velocity: o3 });
    } else e2 === v$2.Pan || f2 ? F2.spring({ tension: 900, friction: 17, restDelta: 0.01, restSpeed: 0.01, maxSpeed: 1 }) : F2.spring({ tension: 170, friction: 17, restDelta: 1e-3, restSpeed: 1e-3, maxSpeed: 1 / 0, velocity: u2 });
    if (0 === t2.velocity || n$6(R2, s2)) R2 = Object.assign({}, s2), z2 = Object.assign({}, s2), F2.end(), ue(), le();
    else {
      if (n$6(z2, s2)) return;
      F2.from(R2).to(s2).start();
    }
    q2("action", e2);
  }
  function ue() {
    if (!O2 || !k2 || !A2) return;
    const { width: e2, height: t2 } = J();
    Object.assign(k2.style, { maxWidth: `min(${e2}px, 100%)`, maxHeight: `min(${t2}px, 100%)` });
    const n2 = (function() {
      const { width: e3, height: t3 } = J(), { width: n3, height: o3 } = K();
      if (!c2) return { x: 0, y: 0, width: 0, height: 0, scale: 0, flipX: 0, flipY: 0, angle: 0, fitWidth: n3, fitHeight: o3, fullWidth: e3, fullHeight: t3 };
      let { x: i3, y: s3, scale: a3, angle: r3, flipX: l3, flipY: u3 } = R2, d3 = 1 / ie(), f3 = e3, g2 = t3, h2 = R2.scale * d3, m2 = z2.scale * d3;
      const p2 = Math.max(n3, o3), v2 = Math.min(n3, o3);
      e3 > t3 ? (f3 = p2, g2 = v2) : (f3 = v2, g2 = p2);
      h2 = e3 > t3 ? p2 * a3 / e3 || 1 : p2 * a3 / t3 || 1;
      let b3 = f3 ? e3 * m2 : 0, y2 = g2 ? t3 * m2 : 0, x2 = f3 && g2 ? e3 * h2 / b3 : 0;
      return i3 = i3 + 0.5 * f3 - 0.5 * b3, s3 = s3 + 0.5 * g2 - 0.5 * y2, { x: i3, y: s3, width: b3, height: y2, scale: x2, flipX: l3, flipY: u3, angle: r3, fitWidth: n3, fitHeight: o3, fullWidth: e3, fullHeight: t3 };
    })(), { x: o2, y: i2, width: s2, height: a2, scale: r2, angle: l2, flipX: u2, flipY: d2 } = n2;
    let f2 = `translate(${m$2(o2)}px, ${m$2(i2)}px)`;
    f2 += 1 !== u2 || 1 !== d2 ? ` scaleX(${m$2(r2 * u2)}) scaleY(${m$2(r2 * d2)})` : ` scale(${m$2(r2)})`, 0 !== l2 && (f2 += ` rotate(${l2}deg)`), A2.style.width = `${m$2(s2)}px`, A2.style.height = `${m$2(a2)}px`, A2.style.transform = `${f2}`, q2("render");
  }
  function de(e2 = I2("clickAction"), t2 = {}) {
    let n2 = z2.scale, o2 = oe(), s2 = [];
    if ("number" == typeof e2) o2 = e2;
    else if (e2) {
      switch (e2) {
        case v$2.ZoomTo:
          o2 = t2.scale || 1;
          break;
        case v$2.ZoomIn:
          o2 = n2 * (t2.scale || 2);
          break;
        case v$2.ZoomOut:
          o2 = n2 * (t2.scale || 0.5);
          break;
        case v$2.ToggleCover:
          s2 = [oe(), te("cover")];
          break;
        case v$2.ToggleFull:
          s2 = [oe(), ie()];
          break;
        case v$2.ToggleMax:
          s2 = [oe(), se()];
          break;
        case v$2.IterateZoom:
          s2 = [oe(), ie(), se()];
          break;
        case v$2.Zoom:
          const e3 = ie();
          o2 = n2 >= e3 - 0.05 ? oe() : Math.min(e3, n2 * (t2.scale || 2));
      }
      if (s2.length) {
        const e3 = s2.findIndex((e4) => e4 > n2 + 1e-4);
        o2 = s2[e3] || oe();
      }
    }
    return e2 !== v$2.ZoomTo && (o2 = t$6(ne(), o2, se())), o2;
  }
  function fe() {
    return !!(W() && de() > z2.scale);
  }
  function ge() {
    return !!(W() && de() < z2.scale);
  }
  function he() {
    return !!(W() && z2.scale > ne());
  }
  function me() {
    return !!(W() && z2.scale < se());
  }
  function pe() {
    return !!(W() && z2.scale < ie());
  }
  function ve() {
    return !(!(W() && ye() && C) || Q());
  }
  function be() {
    return !(!W() || !(null == C ? void 0 : C.isPointerDown()) || Q());
  }
  function ye() {
    return !!(W() && z2.scale > oe());
  }
  function xe() {
    return !!(W() && z2.scale >= ie());
  }
  function we() {
    const e2 = "in-fullscreen", t2 = "with-panzoom-in-fullscreen";
    null == c2 || c2.classList.toggle(e2);
    const n2 = null == c2 ? void 0 : c2.classList.contains(e2);
    n2 ? (document.documentElement.classList.add(t2), document.addEventListener("keydown", Me, true)) : (document.documentElement.classList.remove(t2), document.removeEventListener("keydown", Me, true)), ue(), q2(n2 ? "enterFS" : "exitFS");
  }
  function Me(e2) {
    "Escape" !== e2.key || e2.defaultPrevented || we();
  }
  const je = { canDrag: ve, canZoomIn: me, canZoomOut: he, canZoomToFull: pe, destroy: function() {
    q2("destroy");
    for (const e2 of Object.values(Y)) null == e2 || e2.destroy(je);
    for (const e2 of D2) e2();
    return k2 && (k2.style.aspectRatio = "", k2.style.maxWidth = "", k2.style.maxHeight = ""), A2 && (A2.style.width = "", A2.style.height = "", A2.style.transform = ""), k2 = void 0, O2 = void 0, A2 = void 0, R2 = Object.assign({}, y$1), z2 = Object.assign({}, y$1), null == F2 || F2.destroy(), F2 = void 0, null == C || C.destroy(), C = void 0, P = 4, je;
  }, emit: q2, execute: ce, getBoundaries: ae, getContainer: function() {
    return c2;
  }, getContent: function() {
    return O2;
  }, getFullDim: J, getGestures: function() {
    return C;
  }, getMousemovePos: ee, getOptions: function() {
    return X;
  }, getPlugins: function() {
    return Y;
  }, getScale: te, getStartPosition: U, getState: function() {
    return P;
  }, getTransform: function(e2) {
    return true === e2 ? z2 : R2;
  }, getTween: function() {
    return F2;
  }, getViewport: function() {
    return A2;
  }, getWrapper: function() {
    return k2;
  }, init: function() {
    return P = 0, q2("init"), (function() {
      for (const [e2, t2] of Object.entries(Object.assign(Object.assign({}, S2), X.plugins || {}))) if (e2 && !Y[e2] && t2 instanceof Function) {
        const n2 = t2();
        n2.init(je), Y[e2] = n2;
      }
      q2("initPlugins");
    })(), (function() {
      var e2, t2, n2;
      const o2 = Object.assign(Object.assign({}, x.classes), I2("classes")), i2 = null === (e2 = o2.content) || void 0 === e2 ? void 0 : e2.split(" ").shift(), s2 = null === (t2 = o2.wrapper) || void 0 === t2 ? void 0 : t2.split(" ").shift(), a2 = null === (n2 = o2.viewport) || void 0 === n2 ? void 0 : n2.split(" ").shift();
      if (!i2 || !s2 || !a2) return;
      if (!c2) return;
      if (s$7(c2, o2.container), O2 = c2.querySelector(`.${i2}:not(.is-clone)`), !O2) return;
      O2.setAttribute("draggable", "false"), k2 = c2.querySelector(`.${s2}`), k2 || (k2 = document.createElement("div"), s$7(k2, o2.wrapper), O2.insertAdjacentElement("beforebegin", k2), k2.insertAdjacentElement("afterbegin", O2));
      A2 = c2.querySelector(`.${a2}`), A2 || (A2 = document.createElement("div"), s$7(A2, o2.viewport), k2.insertAdjacentElement("beforeend", A2));
      A2.contains(O2) || A2.insertAdjacentElement("afterbegin", O2);
      T = c2.querySelector(`.${i2}.is-clone`), T || (T = O2.cloneNode(true), T.removeAttribute("id"), s$7(T, "is-clone"), k2.insertAdjacentElement("afterbegin", T));
      O2 instanceof HTMLPictureElement && (O2 = O2.querySelector("img"));
      T instanceof HTMLPictureElement && (T = T.querySelector("img"));
      A2 instanceof HTMLPictureElement && (A2 = A2.querySelector("img"));
      if (A2 && (A2.style.visibility = "hidden", I2("protected"))) {
        A2.addEventListener("contextmenu", (e4) => {
          h$2(e4);
        });
        const e3 = document.createElement("div");
        s$7(e3, "f-panzoom__protected"), A2.appendChild(e3);
      }
      q2("initLayout");
    })(), (function() {
      if (c2 && k2 && !Z) {
        let e2 = null;
        Z = new ResizeObserver(() => {
          W() && (e2 = e2 || requestAnimationFrame(() => {
            W() && (le(), re(), q2("refresh")), e2 = null;
          }));
        }), Z.observe(k2), D2.push(() => {
          null == Z || Z.disconnect(), Z = void 0, e2 && (cancelAnimationFrame(e2), e2 = null);
        });
      }
    })(), (function() {
      if (!c2 || !O2) return;
      if (!p(O2) || !p(T)) return void V();
      const e2 = () => {
        O2 && p(O2) && O2.decode().then(() => {
          V();
        }).catch(() => {
          V();
        });
      };
      if (P = 1, c2.classList.add("is-loading"), q2("loading"), T.src && T.complete) return void e2();
      (function() {
        if (!c2) return;
        if (null == c2 ? void 0 : c2.querySelector(".f-spinner")) return;
        const e3 = I2("spinnerTpl"), t2 = e$7(e3);
        t2 && (t2.classList.add("f-spinner"), c2.classList.add("is-loading"), null == k2 || k2.insertAdjacentElement("afterbegin", t2));
      })(), T.addEventListener("load", e2, false), T.addEventListener("error", e2, false), D2.push(() => {
        null == T || T.removeEventListener("load", e2, false), null == T || T.removeEventListener("error", e2, false);
      });
    })(), je;
  }, isDragging: be, isExpanded: ye, isFullsize: xe, isMousemoveMode: Q, localize: function(e2, t2 = []) {
    const n2 = I2("l10n") || {};
    e2 = String(e2).replace(/\{\{(\w+)\}\}/g, (e3, t3) => n2[t3] || e3);
    for (let n3 = 0; n3 < t2.length; n3++) e2 = e2.split(t2[n3][0]).join(t2[n3][1]);
    return e2 = e2.replace(/\{\{(.*?)\}\}/g, (e3, t3) => t3);
  }, off: function(e2, t2) {
    for (const n2 of e2 instanceof Array ? e2 : [e2]) $.has(n2) && $.set(n2, $.get(n2).filter((e3) => e3 !== t2));
    return je;
  }, on: function(e2, t2) {
    for (const n2 of e2 instanceof Array ? e2 : [e2]) $.set(n2, [...$.get(n2) || [], t2]);
    return je;
  }, toggleFS: we, updateControls: le, version: "6.1.13", willZoomIn: fe, willZoomOut: ge };
  return je;
};
S.l10n = { en_EN: e$3 }, S.getDefaults = () => x;
const e$2 = (e2, o2) => {
  let t2 = [];
  return e2.childNodes.forEach((e3) => {
    e3.nodeType !== Node.ELEMENT_NODE || o2 && !e3.matches(o2) || t2.push(e3);
  }), t2;
};
const r$3 = (t2, ...e2) => {
  const n2 = e2.length;
  for (let c2 = 0; c2 < n2; c2++) {
    const n3 = e2[c2] || {};
    Object.entries(n3).forEach(([e3, n4]) => {
      const c3 = Array.isArray(n4) ? [] : {};
      t2[e3] || Object.assign(t2, { [e3]: c3 }), t$5(n4) ? Object.assign(t2[e3], r$3(t2[e3], n4)) : Array.isArray(n4) ? Object.assign(t2, { [e3]: [...n4] }) : Object.assign(t2, { [e3]: n4 });
    });
  }
  return t2;
};
const t$3 = function(t2 = 0, n2 = 0, r2 = 0, c2 = 0, m2 = 0, p2 = false) {
  const s2 = (t2 - n2) / (r2 - n2) * (m2 - c2) + c2;
  return p2 ? c2 < m2 ? t$6(c2, s2, m2) : t$6(m2, s2, c2) : s2;
};
const o$6 = Object.assign(Object.assign({}, e$3), { ERROR: "Something went wrong. <br /> Please try again later.", NEXT: "Next page", PREV: "Previous page", GOTO: "Go to page #%d", DOWNLOAD: "Download", TOGGLE_FULLSCREEN: "Toggle full-screen mode", TOGGLE_EXPAND: "Toggle full-size mode", TOGGLE_THUMBS: "Toggle thumbnails", TOGGLE_AUTOPLAY: "Toggle slideshow" });
const m$1 = (t2) => {
  t2.cancelable && t2.preventDefault();
}, h$1 = { adaptiveHeight: false, center: true, classes: { container: "f-carousel", isEnabled: "is-enabled", isLTR: "is-ltr", isRTL: "is-rtl", isHorizontal: "is-horizontal", isVertical: "is-vertical", hasAdaptiveHeight: "has-adaptive-height", viewport: "f-carousel__viewport", slide: "f-carousel__slide", isSelected: "is-selected" }, dragFree: false, enabled: true, errorTpl: '<div class="f-html">{{ERROR}}</div>', fill: false, infinite: true, initialPage: 0, l10n: o$6, rtl: false, slides: [], slidesPerPage: "auto", spinnerTpl: '<div class="f-spinner"></div>', transition: "fade", tween: { clamp: true, mass: 1, tension: 160, friction: 25, restDelta: 1, restSpeed: 1, velocity: 0 }, vertical: false };
let b, y = 0;
const E = (g2, x2 = {}, M2 = {}) => {
  y++;
  let w2, S2, j2, A2, L, P = 0, T = Object.assign({}, h$1), O2 = Object.assign({}, h$1), R2 = {}, H2 = null, V = null, C = 0, D2 = 0, $ = 0, q2 = false, I2 = false, F2 = false, z2 = "height", k2 = 0, N2 = true, B2 = 0, _2 = 0, G = 0, X = 0, Y = "*", W = [], J = [];
  const K = /* @__PURE__ */ new Set();
  let Q = [], U = [], Z = 0, tt = 0, et = 0;
  function nt(t2, ...e2) {
    let n2 = O2[t2];
    return n2 && n2 instanceof Function ? n2(It, ...e2) : n2;
  }
  function it(t2, e2 = []) {
    const n2 = nt("l10n") || {};
    t2 = String(t2).replace(/\{\{(\w+)\}\}/g, (t3, e3) => n2[e3] || t3);
    for (let n3 = 0; n3 < e2.length; n3++) t2 = t2.split(e2[n3][0]).join(e2[n3][1]);
    return t2 = t2.replace(/\{\{(.*?)\}\}/g, (t3, e3) => e3);
  }
  const ot = /* @__PURE__ */ new Map();
  function st(t2, ...e2) {
    const n2 = [...ot.get(t2) || []];
    O2.on && n2.push(O2.on[t2]);
    for (const t3 of n2) t3 && t3 instanceof Function && t3(It, ...e2);
    "*" !== t2 && st("*", t2, ...e2);
  }
  function rt() {
    var e2, n2;
    const i2 = r$3({}, h$1, T);
    r$3(i2, h$1, T);
    let r2 = "";
    const l2 = T.breakpoints || {};
    if (l2) for (const [t2, e3] of Object.entries(l2)) window.matchMedia(t2).matches && (r2 += t2, r$3(i2, e3));
    if (void 0 === L || r2 !== L) {
      if (L = r2, 0 !== P) {
        let t2 = null === (n2 = null === (e2 = U[B2]) || void 0 === e2 ? void 0 : e2.slides[0]) || void 0 === n2 ? void 0 : n2.index;
        void 0 === t2 && (t2 = O2.initialSlide), i2.initialSlide = t2, i2.slides = [];
        for (const t3 of W) t3.isVirtual && i2.slides.push(t3);
      }
      Dt(), O2 = i2, false !== nt("enabled") && (P = 0, st("init"), (function() {
        for (const [t2, e3] of Object.entries(Object.assign(Object.assign({}, M2), O2.plugins || {}))) if (t2 && !R2[t2] && e3 instanceof Function) {
          const n3 = e3();
          n3.init(It, E), R2[t2] = n3;
        }
        st("initPlugins");
      })(), (function() {
        if (!H2) return;
        const e3 = nt("classes") || {};
        s$7(H2, e3.container);
        const n3 = nt("style");
        if (n3 && t$5(n3)) for (const [t2, e4] of Object.entries(n3)) H2.style.setProperty(t2, e4);
        V = H2.querySelector(`.${e3.viewport}`), V || (V = document.createElement("div"), s$7(V, e3.viewport), V.append(...e$2(H2, `.${e3.slide}`)), H2.insertAdjacentElement("afterbegin", V)), H2.carousel = It, st("initLayout");
      })(), (function() {
        if (!V) return;
        const t2 = nt("classes") || {};
        W = [], [...e$2(V, `.${t2.slide}`)].forEach((t3) => {
          if (t3.parentElement) {
            const e3 = yt(Object.assign({ el: t3, isVirtual: false }, t3.dataset || {}));
            st("createSlide", e3), W.push(e3);
          }
        }), wt();
        for (const t3 of W) st("addSlide", t3);
        bt(nt("slides"));
        for (const t3 of W) {
          const e3 = t3.el;
          (null == e3 ? void 0 : e3.parentElement) === V && (s$7(e3, O2.classes.slide), s$7(e3, t3.class), Rt(t3), st("attachSlideEl", t3));
        }
        st("initSlides");
      })(), St(), P = 1, s$7(H2, (nt("classes") || {}).isEnabled || ""), Ct(), ut(), S2 = c$4().on("start", () => {
        w2 && w2.isPointerDown() || (dt(), Ct());
      }).on("step", (t2) => {
        const e3 = k2;
        k2 = t2.pos, k2 !== e3 && (N2 = false, Ct());
      }).on("end", (t2) => {
        (null == w2 ? void 0 : w2.isPointerDown()) || (k2 = t2.pos, S2 && !q2 && (k2 < G || k2 > X) ? S2.spring({ clamp: true, mass: 1, tension: 200, friction: 25, velocity: 0, restDelta: 1, restSpeed: 1 }).from({ pos: k2 }).to({ pos: t$6(G, k2, X) }).start() : N2 || (N2 = true, st("settle")));
      }), at(), (function() {
        if (!H2 || !V) return;
        H2.addEventListener("click", Pt), document.addEventListener("mousemove", lt);
        const t2 = V.getBoundingClientRect();
        if (Z = t2.height, tt = t2.width, !j2) {
          let t3 = null;
          j2 = new ResizeObserver(() => {
            t3 || (t3 = requestAnimationFrame(() => {
              !(function() {
                if (1 !== P || !V) return;
                const t4 = U.length, e3 = V.getBoundingClientRect(), n3 = e3.height, i3 = e3.width;
                t4 > 1 && (F2 && Math.abs(n3 - Z) < 0.5 || !F2 && Math.abs(i3 - tt) < 0.5) || (St(), at(), Z = n3, tt = i3, F2 && !Z || !F2 && !tt || H2 && V && (t4 === U.length && (null == w2 ? void 0 : w2.isPointerDown()) || (nt("dragFree") && (q2 || k2 > G && k2 < X) ? (dt(), Ct()) : Ht(B2, { transition: false }))));
              })(), t3 = null;
            }));
          }), j2.observe(V);
        }
      })(), st("ready"));
    }
  }
  function lt(t2) {
    b = t2;
  }
  function at() {
    false === nt("gestures") ? w2 && (w2.destroy(), w2 = void 0) : w2 || (function() {
      const t2 = nt("gestures");
      !w2 && false !== t2 && V && (w2 = f$1(V, t2).on("start", (t3) => {
        var e2, n2;
        if (!S2) return;
        if (false === nt("gestures", t3)) return;
        const { srcEvent: o2 } = t3;
        F2 && e$4(o2) && !n$7(o2.target) && m$1(o2), S2.pause(), S2.getCurrentVelocities().pos = 0;
        const s2 = null === (e2 = U[B2]) || void 0 === e2 ? void 0 : e2.slides[0], r2 = null == s2 ? void 0 : s2.el;
        s2 && K.has(s2.index) && r2 && (k2 = s2.offset || 0, k2 += ((function(t4) {
          const e3 = window.getComputedStyle(t4), n3 = new DOMMatrixReadOnly(e3.transform);
          return { width: n3.m41 || 0, height: n3.m42 || 0 };
        })(r2)[z2] || 0) * (I2 && !F2 ? 1 : -1)), At(), q2 || (k2 < G || k2 > X) && S2.spring({ clamp: true, mass: 1, tension: 500, friction: 25, velocity: (null === (n2 = S2.getCurrentVelocities()) || void 0 === n2 ? void 0 : n2.pos) || 0, restDelta: 1, restSpeed: 1 }).from({ pos: k2 }).to({ pos: t$6(G, k2, X) }).start();
      }).on("move", (t3) => {
        var e2, n2;
        if (false === nt("gestures", t3)) return;
        const { srcEvent: o2, axis: s2, deltaX: r2, deltaY: l2 } = t3;
        if (e$4(o2) && (null === (e2 = o2.touches) || void 0 === e2 ? void 0 : e2.length) > 1) return;
        const a2 = o2.target, c2 = n$7(a2), d2 = c2 ? c2.scrollHeight > c2.clientHeight ? "y" : "x" : void 0;
        if (c2 && c2 !== V && (!s2 || s2 === d2)) return;
        if (!s2) return m$1(o2), o2.stopPropagation(), void o2.stopImmediatePropagation();
        if ("y" === s2 && !F2 || "x" === s2 && F2) return;
        if (m$1(o2), o2.stopPropagation(), !S2) return;
        const u2 = I2 && !F2 ? 1 : -1, f2 = F2 ? l2 : r2;
        let v2 = (null == S2 ? void 0 : S2.isRunning()) ? S2.getEndValues().pos : k2, g3 = 1;
        q2 || (v2 <= G && f2 * u2 < 0 ? (g3 = Math.max(0.01, 1 - (Math.abs(1 / gt() * Math.abs(v2 - G)) || 0)), g3 *= 0.2) : v2 >= X && f2 * u2 > 0 && (g3 = Math.max(0.01, 1 - (Math.abs(1 / gt() * Math.abs(v2 - X)) || 0)), g3 *= 0.2)), v2 += f2 * g3 * u2, S2.spring({ clamp: true, mass: 1, tension: 700, friction: 25, velocity: (null === (n2 = S2.getCurrentVelocities()) || void 0 === n2 ? void 0 : n2.pos) || 0, restDelta: 1, restSpeed: 1 }).from({ pos: k2 }).to({ pos: v2 }).start();
      }).on("panstart", (t3) => {
        false !== nt("gestures", t3) && (null == t3 ? void 0 : t3.axis) === (F2 ? "y" : "x") && s$7(V, "is-dragging");
      }).on("panend", (t3) => {
        false !== nt("gestures", t3) && s$6(V, "is-dragging");
      }).on("end", (t3) => {
        var e2, n2;
        if (false === nt("gestures", t3)) return;
        const { srcEvent: o2, axis: s2, velocityX: r2, velocityY: l2, currentTouch: c2 } = t3;
        if (c2.length > 0 || !S2) return;
        const d2 = o2.target, u2 = n$7(d2), f2 = u2 ? u2.scrollHeight > u2.clientHeight ? "y" : "x" : void 0, v2 = u2 && (!s2 || s2 === f2);
        F2 && e$4(o2) && !s2 && Pt(o2);
        const g3 = U.length, m2 = nt("dragFree");
        if (!g3) return;
        let h2 = v2 ? 0 : nt("vertical") ? l2 : r2;
        s2 !== (F2 ? "y" : "x") && (h2 = 0);
        let b2 = (null == S2 ? void 0 : S2.isRunning()) ? S2.getEndValues().pos : k2;
        const y2 = I2 && !F2 ? 1 : -1;
        if (v2 || (b2 += h2 * (m2 ? 5 : 1) * y2), !q2 && (h2 * y2 <= 0 && b2 < G || h2 * y2 >= 0 && b2 > X)) {
          let t4 = 0;
          return Math.abs(h2) > 0 && (t4 = 2 * Math.abs(h2), t4 = Math.min(0.3 * gt(), t4)), b2 = t$6(G + -1 * t4, b2, X + t4), void S2.spring({ clamp: true, mass: 1, tension: 380, friction: 25, velocity: -1 * h2, restDelta: 1, restSpeed: 1 }).from({ pos: k2 }).to({ pos: b2 }).start();
        }
        if (m2 || (null === (e2 = R2.Autoscroll) || void 0 === e2 ? void 0 : e2.isEnabled())) return void (Math.abs(h2) > 10 ? S2.spring({ clamp: true, mass: 1, tension: 150, friction: 25, velocity: -1 * h2, restDelta: 1, restSpeed: 1 }).from({ pos: k2 }).to({ pos: b2 }).start() : S2.isRunning() || N2 || (N2 = true, st("settle")));
        if (!m2 && !(null === (n2 = R2.Autoscroll) || void 0 === n2 ? void 0 : n2.isEnabled()) && (!t3.offsetX && !t3.offsetY || "y" === s2 && !F2 || "x" === s2 && F2)) return void Ht(B2, { transition: "tween" });
        let E2 = vt(b2);
        Math.abs(h2) > 10 && E2 === B2 && (E2 += h2 > 0 ? I2 && !F2 ? 1 : -1 : I2 && !F2 ? -1 : 1), Ht(E2, { transition: "tween", tween: { velocity: -1 * h2 } });
      }).init());
    })(), s$5(V, "is-draggable", !!w2 && U.length > 0);
  }
  function ct(t2 = "*") {
    var e2;
    const n2 = [];
    for (const i2 of W) ("*" === t2 || i2.class && i2.class.includes(t2) || i2.el && (null === (e2 = i2.el) || void 0 === e2 ? void 0 : e2.classList.contains(t2))) && n2.push(i2);
    A2 = void 0, Y = t2, J = [...n2];
  }
  function dt() {
    if (!S2) return;
    const t2 = vt((null == S2 ? void 0 : S2.isRunning()) ? S2.getEndValues().pos : k2);
    t2 !== B2 && (A2 = B2, B2 = t2, Rt(), ut(), ft(), st("change", B2, A2));
  }
  function ut() {
    var t2, e2;
    if (!H2) return;
    for (const t3 of H2.querySelectorAll("[data-carousel-index]")) t3.innerHTML = B2 + "";
    for (const t3 of H2.querySelectorAll("[data-carousel-page]")) t3.innerHTML = B2 + 1 + "";
    for (const t3 of H2.querySelectorAll("[data-carousel-pages]")) t3.innerHTML = U.length + "";
    for (const e3 of H2.querySelectorAll("[data-carousel-go-to]")) {
      parseInt((null === (t2 = e3.dataset) || void 0 === t2 ? void 0 : t2.carouselGoTo) || "-1", 10) === B2 ? e3.setAttribute("aria-current", "true") : e3.removeAttribute("aria-current");
    }
    for (const t3 of H2.querySelectorAll("[data-carousel-go-prev]")) t3.toggleAttribute("aria-disabled", !$t()), $t() ? t3.removeAttribute("tabindex") : t3.setAttribute("tabindex", "-1");
    for (const t3 of H2.querySelectorAll("[data-carousel-go-next]")) t3.toggleAttribute("aria-disabled", !qt()), qt() ? t3.removeAttribute("tabindex") : t3.setAttribute("tabindex", "-1");
    let n2 = false;
    const i2 = null === (e2 = U[B2]) || void 0 === e2 ? void 0 : e2.slides[0];
    i2 && (i2.downloadSrc || "image" === i2.type && i2.src) && (n2 = true);
    for (const t3 of H2.querySelectorAll("[data-carousel-download]")) t3.toggleAttribute("aria-disabled", !n2);
  }
  function ft(t2) {
    var e2;
    t2 || (t2 = null === (e2 = U[B2]) || void 0 === e2 ? void 0 : e2.slides[0]);
    const n2 = null == t2 ? void 0 : t2.el;
    if (n2) for (const e3 of n2.querySelectorAll("[data-slide-index]")) e3.innerHTML = t2.index + 1 + "";
  }
  function vt(t2) {
    var e2, n2, i2;
    if (!U.length) return 0;
    const o2 = mt();
    let s2 = t2;
    q2 ? s2 -= Math.floor((t2 - (null === (e2 = U[0]) || void 0 === e2 ? void 0 : e2.pos)) / o2) * o2 || 0 : s2 = t$6(null === (n2 = U[0]) || void 0 === n2 ? void 0 : n2.pos, t2, null === (i2 = U[U.length - 1]) || void 0 === i2 ? void 0 : i2.pos);
    const r2 = /* @__PURE__ */ new Map();
    let l2 = 0;
    for (const t3 of U) {
      const e3 = Math.abs(t3.pos - s2), n3 = Math.abs(t3.pos - s2 - o2), i3 = Math.abs(t3.pos - s2 + o2), a2 = Math.min(e3, n3, i3);
      r2.set(l2, a2), l2++;
    }
    const c2 = r2.size > 0 ? [...r2.entries()].reduce((t3, e3) => e3[1] < t3[1] ? e3 : t3) : [B2, 0];
    return parseInt(c2[0]);
  }
  function pt() {
    return et;
  }
  function gt() {
    return C;
  }
  function mt(t2 = true) {
    return J.length ? J.reduce((t3, e2) => t3 + e2.dim, 0) + (J.length - (q2 && t2 ? 0 : 1)) * et : 0;
  }
  function ht(t2) {
    const e2 = mt(), n2 = gt();
    if (!e2 || !V || !n2) return [];
    const i2 = [];
    t2 = void 0 === t2 ? k2 : t2, q2 && (t2 -= Math.floor(t2 / e2) * e2 || 0);
    let o2 = 0;
    for (let s2 of J) {
      const r2 = (e3 = 0) => {
        i2.indexOf(s2) > -1 || (s2.pos = o2 - t2 + e3 || 0, s2.offset + e3 > t2 - s2.dim - D2 + 0.51 && s2.offset + e3 < t2 + n2 + $ - 0.51 && i2.push(s2));
      };
      s2.offset = o2, q2 && (r2(e2), r2(-1 * e2)), r2(), o2 += s2.dim + et;
    }
    return i2;
  }
  function bt(t2, e2) {
    const n2 = [];
    for (const e3 of Array.isArray(t2) ? t2 : [t2]) {
      const t3 = yt(Object.assign(Object.assign({}, e3), { isVirtual: true }));
      t3.el || (t3.el = document.createElement("div")), st("createSlide", t3), n2.push(t3);
    }
    W.splice(void 0 === e2 ? W.length : e2, 0, ...n2), wt();
    for (const t3 of n2) st("addSlide", t3), Et(t3);
    return ct(Y), n2;
  }
  function yt(t2) {
    return (t$7(t2) || t2 instanceof HTMLElement) && (t2 = { html: t2 }), Object.assign({ index: -1, el: void 0, class: "", isVirtual: true, dim: 0, pos: 0, offset: 0, html: "", src: "" }, t2);
  }
  function Et(t2) {
    let e2 = t2.el;
    if (!t2 || !e2) return;
    const n2 = t2.html ? t2.html instanceof HTMLElement ? t2.html : e$7(t2.html) : void 0;
    n2 && (s$7(n2, "f-html"), t2.htmlEl = n2, s$7(e2, "has-html"), e2.append(n2), st("contentReady", t2));
  }
  function xt(t2) {
    if (!V || !t2) return;
    let e2 = t2.el;
    if (e2) {
      if (e2.setAttribute("index", t2.index + ""), e2.parentElement !== V) {
        let n2;
        s$7(e2, O2.classes.slide), s$7(e2, t2.class), Rt(t2);
        for (const e3 of W) if (e3.index > t2.index) {
          n2 = e3.el;
          break;
        }
        V.insertBefore(e2, n2 && V.contains(n2) ? n2 : null), st("attachSlideEl", t2);
      }
      return ft(t2), e2;
    }
  }
  function Mt(t2) {
    const e2 = null == t2 ? void 0 : t2.el;
    e2 && (e2.remove(), jt(e2), st("detachSlideEl", t2));
  }
  function wt() {
    for (let t2 = 0; t2 < W.length; t2++) {
      const e2 = W[t2], n2 = e2.el;
      n2 && (e2.index !== t2 && jt(n2), n2.setAttribute("index", `${t2}`)), e2.index = t2;
    }
  }
  function St() {
    var t2, n2, i2, o2, s2;
    if (!H2 || !V) return;
    I2 = nt("rtl"), F2 = nt("vertical"), z2 = F2 ? "height" : "width";
    const r2 = nt("classes");
    if (s$5(H2, r2.isLTR, !I2), s$5(H2, r2.isRTL, I2), s$5(H2, r2.isHorizontal, !F2), s$5(H2, r2.isVertical, F2), s$5(H2, r2.hasAdaptiveHeight, nt("adaptiveHeight")), C = 0, D2 = 0, $ = 0, et = 0, V) {
      V.childElementCount || (V.style.display = "grid");
      const t3 = V.getBoundingClientRect();
      C = V.getBoundingClientRect()[z2] || 0;
      const e2 = window.getComputedStyle(V);
      et = parseFloat(e2.getPropertyValue("--f-carousel-gap")) || 0;
      "visible" === e2.getPropertyValue("overflow-" + (F2 ? "y" : "x")) && (D2 = Math.abs(t3[F2 ? "top" : "left"]), $ = Math.abs(window[F2 ? "innerHeight" : "innerWidth"] - t3[F2 ? "bottom" : "right"])), V.style.display = "";
    }
    if (!C) return;
    const l2 = (function() {
      let t3 = 0;
      if (V) {
        let e2 = document.createElement("div");
        e2.style.display = "block", s$7(e2, O2.classes.slide), V.appendChild(e2), t3 = e2.getBoundingClientRect()[z2], e2.remove(), e2 = void 0;
      }
      return t3;
    })();
    for (const n3 of J) {
      const i3 = n3.el;
      let o3 = 0;
      if (!n3.isVirtual && i3 && n$8(i3)) {
        let e2 = false;
        i3.parentElement && i3.parentElement === V || (V.appendChild(i3), e2 = true), o3 = i3.getBoundingClientRect()[z2], e2 && (null === (t2 = i3.parentElement) || void 0 === t2 || t2.removeChild(i3));
      } else o3 = l2;
      n3.dim = o3;
    }
    if (q2 = false, nt("infinite")) {
      q2 = true;
      const t3 = mt();
      let e2 = C + D2 + $;
      for (let i3 = 0; i3 < J.length; i3++) {
        const o3 = (null === (n2 = J[i3]) || void 0 === n2 ? void 0 : n2.dim) + et;
        if (t3 - o3 < e2 && t3 - o3 - e2 < o3) {
          q2 = false;
          break;
        }
      }
    }
    !(function() {
      var t3;
      if (!H2) return;
      const e2 = gt(), n3 = mt(false);
      let i3 = nt("slidesPerPage");
      i3 = "auto" === i3 ? 1 / 0 : parseFloat(i3 + ""), U = [];
      let o3 = 0, s3 = 0;
      for (const n4 of J) (!U.length || o3 + n4.dim - e2 > 0.05 || s3 >= i3) && (U.push({ index: U.length, slides: [], dim: 0, offset: 0, pos: 0 }), o3 = 0, s3 = 0), null === (t3 = U[U.length - 1]) || void 0 === t3 || t3.slides.push(n4), o3 += n4.dim + et, s3++;
      const r3 = nt("center"), l3 = nt("fill");
      let c2 = 0;
      for (const t4 of U) {
        t4.dim = (t4.slides.length - 1) * et;
        for (const e3 of t4.slides) t4.dim += e3.dim;
        t4.offset = c2, t4.pos = c2, false !== r3 && (t4.pos -= 0.5 * (e2 - t4.dim)), l3 && !q2 && n3 > e2 && (t4.pos = t$6(0, t4.pos, n3 - e2)), c2 += t4.dim + et;
      }
      const d2 = [];
      let u2;
      for (const t4 of U) {
        const e3 = Object.assign({}, t4);
        u2 && Math.abs(e3.pos - u2.pos) < 0.1 ? (u2.dim += e3.dim, u2.slides = [...u2.slides, ...e3.slides]) : (u2 = e3, e3.index = d2.length, d2.push(e3));
      }
      U = d2, B2 = t$6(0, B2, U.length - 1);
    })(), G = (null === (i2 = U[0]) || void 0 === i2 ? void 0 : i2.pos) || 0, X = (null === (o2 = U[U.length - 1]) || void 0 === o2 ? void 0 : o2.pos) || 0, 0 === P ? (function() {
      var t3;
      A2 = void 0, B2 = nt("initialPage");
      const e2 = nt("initialSlide") || void 0;
      void 0 !== e2 && (B2 = It.getPageIndex(e2) || 0), B2 = t$6(0, B2, U.length - 1), k2 = (null === (t3 = U[B2]) || void 0 === t3 ? void 0 : t3.pos) || 0, _2 = k2;
    })() : _2 = (null === (s2 = U[B2 || 0]) || void 0 === s2 ? void 0 : s2.pos) || 0, st("refresh"), ut();
  }
  function jt(t2) {
    if (!t2 || !n$8(t2)) return;
    const n2 = parseInt(t2.getAttribute("index") || "-1");
    let i2 = "";
    for (const e2 of Array.from(t2.classList)) {
      const t3 = e2.match(/^f-(\w+)(Out|In)$/);
      t3 && t3[1] && (i2 = t3[1] + "");
    }
    if (!t2 || !i2) return;
    const o2 = [`f-${i2}Out`, `f-${i2}In`, "to-prev", "to-next", "from-prev", "from-next"];
    t2.removeEventListener("animationend", Lt), s$6(t2, o2.join(" ")), K.delete(n2);
  }
  function At() {
    if (!V) return;
    const t2 = K.size > 0;
    for (const t3 of J) jt(t3.el);
    K.clear(), t2 && Ct();
  }
  function Lt(t2) {
    var e2;
    "f-" === (null === (e2 = t2.animationName) || void 0 === e2 ? void 0 : e2.substring(0, 2)) && (jt(t2.target), K.size || (s$6(H2, "in-transition"), !N2 && Math.abs(It.getPosition(true) - _2) < 0.5 && (N2 = true, st("settle"))), Ct());
  }
  function Pt(t2) {
    var e2;
    if (t2.defaultPrevented) return;
    const n2 = t2.composedPath()[0];
    if (n2.closest("[data-carousel-go-prev]")) return m$1(t2), void It.prev();
    if (n2.closest("[data-carousel-go-next]")) return m$1(t2), void It.next();
    const i2 = n2.closest("[data-carousel-go-to]");
    if (i2) return m$1(t2), void It.goTo(parseFloat(i2.dataset.carouselGoTo || "") || 0);
    if (n2.closest("[data-carousel-download]")) {
      m$1(t2);
      const n3 = null === (e2 = U[B2]) || void 0 === e2 ? void 0 : e2.slides[0];
      if (n3 && (n3.downloadSrc || "image" === n3.type && n3.src)) {
        const t3 = n3.downloadFilename, e3 = document.createElement("a"), i3 = n3.downloadSrc || n3.src || "";
        e3.href = i3, e3.target = "_blank", e3.download = t3 || i3, e3.click();
      }
      return;
    }
    st("click", t2);
  }
  function Tt(t2) {
    var e2;
    const n2 = t2.el;
    n2 && (null === (e2 = n2.querySelector(".f-spinner")) || void 0 === e2 || e2.remove());
  }
  function Ot(t2) {
    var e2;
    const n2 = t2.el;
    n2 && (null === (e2 = n2.querySelector(".f-html.is-error")) || void 0 === e2 || e2.remove(), s$6(n2, "has-error"));
  }
  function Rt(t2) {
    var e2;
    t2 || (t2 = null === (e2 = U[B2]) || void 0 === e2 ? void 0 : e2.slides[0]);
    const i2 = null == t2 ? void 0 : t2.el;
    if (!i2) return;
    let o2 = nt("formatCaption", t2);
    void 0 === o2 && (o2 = t2.caption), o2 = o2 || "";
    const s2 = nt("captionEl");
    if (s2 && s2 instanceof HTMLElement) {
      if (t2.index !== B2) return;
      if (t$7(o2) && (s2.innerHTML = it(o2 + "")), o2 instanceof HTMLElement) {
        if (o2.parentElement === s2) return;
        s2.innerHTML = "", o2.parentElement && (o2 = o2.cloneNode(true)), s2.append(o2);
      }
      return;
    }
    if (!o2) return;
    let r2 = t2.captionEl || i2.querySelector(".f-caption");
    !r2 && o2 instanceof HTMLElement && o2.classList.contains("f-caption") && (r2 = o2), r2 || (r2 = document.createElement("div"), s$7(r2, "f-caption"), t$7(o2) ? r2.innerHTML = it(o2 + "") : o2 instanceof HTMLElement && (o2.parentElement && (o2 = o2.cloneNode(true)), r2.append(o2)));
    const l2 = `f-caption-${y}_${t2.index}`;
    r2.setAttribute("id", l2), r2.dataset.selectable = "true", s$7(i2, "has-caption"), i2.setAttribute("aria-labelledby", l2), t2.captionEl = r2, i2.insertAdjacentElement("beforeend", r2);
  }
  function Ht(e2, i2 = {}) {
    var o2, r2;
    let { transition: l2, tween: u2 } = Object.assign({ transition: O2.transition, tween: O2.tween }, i2 || {});
    if (!H2 || !S2) return;
    const f2 = U.length;
    if (!f2) return;
    if ((function(t2, e3) {
      var i3, o3, s2;
      if (!(H2 && C && S2 && e3 && t$7(e3) && "tween" !== e3)) return false;
      for (const t3 of Q) if (C - t3.dim > 0.5) return false;
      if (D2 > 0.5 || $ > 0.5) return;
      const r3 = U.length;
      let l3 = t2 > B2 ? 1 : -1;
      t2 = q2 ? (t2 % r3 + r3) % r3 : t$6(0, t2, r3 - 1), I2 && (l3 *= -1);
      const u3 = null === (i3 = U[B2]) || void 0 === i3 ? void 0 : i3.slides[0], f3 = null == u3 ? void 0 : u3.index, v3 = null === (o3 = U[t2]) || void 0 === o3 ? void 0 : o3.slides[0], p3 = null == v3 ? void 0 : v3.index, g3 = null === (s2 = U[t2]) || void 0 === s2 ? void 0 : s2.pos;
      if (void 0 === p3 || void 0 === f3 || f3 === p3 || k2 === g3 || Math.abs(C - ((null == v3 ? void 0 : v3.dim) || 0)) > 1) return false;
      N2 = false, S2.pause(), At(), s$7(H2, "in-transition"), k2 = _2 = g3;
      const m2 = xt(u3), h2 = xt(v3);
      return dt(), m2 && (K.add(f3), m2.style.transform = "", m2.addEventListener("animationend", Lt), s$6(m2, O2.classes.isSelected), m2.inert = false, s$7(m2, `f-${e3}Out to-${l3 > 0 ? "next" : "prev"}`)), h2 && (K.add(p3), h2.style.transform = "", h2.addEventListener("animationend", Lt), s$7(h2, O2.classes.isSelected), h2.inert = false, s$7(h2, `f-${e3}In from-${l3 > 0 ? "prev" : "next"}`)), Ct(), true;
    })(e2, l2)) return;
    e2 = q2 ? (e2 % f2 + f2) % f2 : t$6(0, e2, f2 - 1);
    const v2 = (null === (o2 = U[e2 || 0]) || void 0 === o2 ? void 0 : o2.pos) || 0;
    _2 = v2;
    const p2 = S2.isRunning() ? S2.getEndValues().pos : k2;
    if (Math.abs(_2 - p2) < 1) return k2 = _2, B2 !== e2 && (Rt(), A2 = B2, B2 = e2, ut(), ft(), st("change", B2, A2)), Ct(), void (N2 || (N2 = true, st("settle")));
    if (S2.pause(), At(), q2) {
      const t2 = mt(), e3 = Math.floor((p2 - (null === (r2 = U[0]) || void 0 === r2 ? void 0 : r2.pos)) / t2) || 0, n2 = _2 + e3 * t2;
      _2 = [n2 + t2, n2, n2 - t2].reduce(function(t3, e4) {
        return Math.abs(e4 - p2) < Math.abs(t3 - p2) ? e4 : t3;
      });
    }
    false !== l2 && t$5(u2) ? S2.spring(r$3({}, O2.tween, u2)).from({ pos: k2 }).to({ pos: _2 }).start() : (k2 = _2, dt(), Ct(), N2 || (N2 = true, st("settle")));
  }
  function Vt(t2) {
    var e2;
    let n2 = k2;
    if (q2 && true !== t2) {
      const t3 = mt();
      n2 -= (Math.floor((k2 - (null === (e2 = U[0]) || void 0 === e2 ? void 0 : e2.pos) || 0) / t3) || 0) * t3;
    }
    return n2;
  }
  function Ct() {
    var t2;
    if (!H2 || !V) return;
    Q = ht();
    const e2 = /* @__PURE__ */ new Set(), n2 = [], i2 = U[B2], s2 = O2.setTransform;
    let l2;
    for (const o2 of J) {
      const s3 = K.has(o2.index), r2 = Q.indexOf(o2) > -1, a2 = (null === (t2 = null == i2 ? void 0 : i2.slides) || void 0 === t2 ? void 0 : t2.indexOf(o2)) > -1;
      if (o2.isVirtual && !s3 && !r2) continue;
      let c2 = xt(o2);
      if (c2 && (n2.push(o2), a2 && e2.add(c2), nt("adaptiveHeight") && a2)) {
        const t3 = (c2.lastElementChild || c2).getBoundingClientRect().height;
        l2 = null == l2 ? t3 : Math.max(l2, t3);
      }
    }
    V && l2 && (V.style.height = `${l2}px`), [...e$2(V, `.${O2.classes.slide}`)].forEach((t3) => {
      s$5(t3, O2.classes.isSelected, e2.has(t3));
      const n3 = W[parseInt(t3.getAttribute("index") || "-1")];
      if (!n3) return t3.remove(), void jt(t3);
      const i3 = K.has(n3.index), o2 = Q.indexOf(n3) > -1;
      if (n3.isVirtual && !i3 && !o2) return void Mt(n3);
      if (t3.inert = !o2, false === s2) return;
      let l3 = n3.pos ? Math.round(1e4 * n3.pos) / 1e4 : 0, a2 = 0, c2 = 0, d2 = 0, f2 = 0;
      i3 || (a2 = F2 ? 0 : I2 ? -1 * l3 : l3, c2 = F2 ? l3 : 0, d2 = t$3(a2, 0, n3.dim, 0, 100), f2 = t$3(c2, 0, n3.dim, 0, 100)), s2 instanceof Function && !i3 ? s2(It, n3, { x: a2, y: c2, xPercent: d2, yPercent: f2 }) : t3.style.transform = a2 || c2 ? `translate3d(${d2}%, ${f2}%,0)` : "";
    }), st("render", n2);
  }
  function Dt() {
    null == H2 || H2.removeEventListener("click", Pt), document.removeEventListener("mousemove", lt), K.clear(), null == j2 || j2.disconnect(), j2 = void 0;
    for (const t2 of W) {
      let n2 = t2.el;
      n2 && n$8(n2) && (t2.state = void 0, Tt(t2), Ot(t2), t2.isVirtual ? (Mt(t2), t2.el = void 0) : (jt(n2), n2.style.transform = "", V && !V.contains(n2) && V.appendChild(n2)));
    }
    for (const t2 of Object.values(R2)) null == t2 || t2.destroy();
    R2 = {}, null == w2 || w2.destroy(), w2 = void 0, null == S2 || S2.destroy(), S2 = void 0;
    for (const [t2, e2] of Object.entries(O2.classes || {})) "container" !== t2 && s$6(H2, e2);
    s$6(V, "is-draggable");
  }
  function $t() {
    return q2 || B2 > 0;
  }
  function qt() {
    return q2 || B2 < U.length - 1;
  }
  const It = { add: function(t2, e2) {
    var n2;
    let i2 = k2;
    const o2 = B2, s2 = mt(), r2 = (null == S2 ? void 0 : S2.isRunning()) ? S2.getEndValues().pos : k2, l2 = s2 && Math.floor((r2 - ((null === (n2 = U[0]) || void 0 === n2 ? void 0 : n2.pos) || 0)) / s2) || 0;
    return bt(t2, e2), ct(Y), St(), S2 && s2 && (o2 === B2 && (i2 -= l2 * s2), i2 === _2 ? k2 = _2 : S2.spring({ clamp: true, mass: 1, tension: 300, friction: 25, restDelta: 1, restSpeed: 1 }).from({ pos: i2 }).to({ pos: _2 }).start()), Ct(), It;
  }, canGoPrev: $t, canGoNext: qt, destroy: function() {
    return st("destroy"), window.removeEventListener("resize", rt), Dt(), ot.clear(), H2 = null, U = [], W = [], O2 = Object.assign({}, h$1), R2 = {}, J = [], L = void 0, Y = "*", P = 2, It;
  }, emit: st, filter: function(t2 = "*") {
    return ct(t2), St(), k2 = t$6(G, k2, X), Ct(), st("filter", t2), It;
  }, getContainer: function() {
    return H2;
  }, getGapDim: pt, getGestures: function() {
    return w2;
  }, getLastMouseMove: function() {
    return b;
  }, getOption: function(t2) {
    return nt(t2);
  }, getOptions: function() {
    return O2;
  }, getPage: function() {
    return U[B2];
  }, getPageIndex: function(t2) {
    if (void 0 !== t2) {
      for (const e2 of U || []) for (const n2 of e2.slides) if (n2.index === t2) return e2.index;
      return -1;
    }
    return B2;
  }, getPageIndexFromPosition: vt, getPageProgress: function(t2, e2) {
    var n2;
    void 0 === t2 && (t2 = B2);
    const i2 = U[t2];
    if (!i2) return t2 > B2 ? -1 : 1;
    const o2 = mt(), s2 = pt();
    let r2 = i2.pos, l2 = Vt();
    if (q2 && true !== e2) {
      const t3 = Math.floor((l2 - (null === (n2 = U[0]) || void 0 === n2 ? void 0 : n2.pos)) / o2) || 0;
      l2 -= t3 * o2, r2 = [r2 + o2, r2, r2 - o2].reduce(function(t4, e3) {
        return Math.abs(e3 - l2) < Math.abs(t4 - l2) ? e3 : t4;
      });
    }
    return (l2 - r2) / (i2.dim + s2) || 0;
  }, getPageVisibility: function(t2) {
    var e2;
    void 0 === t2 && (t2 = B2);
    const n2 = U[t2];
    if (!n2) return t2 > B2 ? -1 : 1;
    const i2 = Vt(), o2 = gt();
    let s2 = n2.pos;
    if (q2) {
      const t3 = mt(), n3 = s2 + (Math.floor((i2 - (null === (e2 = U[0]) || void 0 === e2 ? void 0 : e2.pos)) / t3) || 0) * t3;
      s2 = [n3 + t3, n3, n3 - t3].reduce(function(t4, e3) {
        return Math.abs(e3 - i2) < Math.abs(t4 - i2) ? e3 : t4;
      });
    }
    return s2 > i2 && s2 + n2.dim < i2 + o2 ? 1 : s2 < i2 ? (s2 + n2.dim - i2) / n2.dim || 0 : s2 + n2.dim > i2 + o2 && (i2 + o2 - s2) / n2.dim || 0;
  }, getPages: function() {
    return U;
  }, getPlugins: function() {
    return R2;
  }, getPosition: Vt, getSlides: function() {
    return W;
  }, getState: function() {
    return P;
  }, getTotalSlideDim: mt, getTween: function() {
    return S2;
  }, getViewport: function() {
    return V;
  }, getViewportDim: gt, getVisibleSlides: function(t2) {
    return void 0 === t2 ? Q : ht(t2);
  }, goTo: Ht, hasNavigated: function() {
    return void 0 !== A2;
  }, hideError: Ot, hideLoading: Tt, init: function() {
    if (!g2 || !n$8(g2)) throw new Error("No Element found");
    return 0 !== P && (Dt(), P = 0), H2 = g2, T = x2, window.removeEventListener("resize", rt), T.breakpoints && window.addEventListener("resize", rt), rt(), It;
  }, isInfinite: function() {
    return q2;
  }, isInTransition: function() {
    return K.size > 0;
  }, isRTL: function() {
    return I2;
  }, isSettled: function() {
    return N2;
  }, isVertical: function() {
    return F2;
  }, localize: it, next: function(t2 = {}) {
    return Ht(B2 + 1, t2), It;
  }, off: function(t2, e2) {
    for (const n2 of t2 instanceof Array ? t2 : [t2]) ot.has(n2) && ot.set(n2, ot.get(n2).filter((t3) => t3 !== e2));
    return It;
  }, on: function(t2, e2) {
    for (const n2 of t2 instanceof Array ? t2 : [t2]) ot.set(n2, [...ot.get(n2) || [], e2]);
    return It;
  }, prev: function(t2 = {}) {
    return Ht(B2 - 1, t2), It;
  }, reInit: function(e2 = {}, n2) {
    return Dt(), P = 0, L = void 0, Y = "*", x2 = e2, T = e2, t$5(n2) && (M2 = n2), rt(), It;
  }, remove: function(t2) {
    void 0 === t2 && (t2 = W.length - 1);
    const e2 = W[t2];
    return e2 && (st("removeSlide", e2), e2.el && (jt(e2.el), e2.el.remove(), e2.el = void 0), W.splice(t2, 1), ct(Y), St(), k2 = t$6(G, k2, X), Ct()), It;
  }, setPosition: function(t2) {
    k2 = t2, dt(), Ct();
  }, showError: function(t2, e2) {
    if (1 === P) {
      Tt(t2), Ot(t2);
      const n2 = t2.el;
      if (n2) {
        const i2 = document.createElement("div");
        s$7(i2, "f-html"), s$7(i2, "is-error"), i2.innerHTML = it(e2 || "<p>{{ERROR}}</p>"), t2.htmlEl = i2, s$7(n2, "has-html has-error"), n2.insertAdjacentElement("afterbegin", i2), st("contentReady", t2);
      }
    }
    return It;
  }, showLoading: function(t2) {
    const e2 = t2.el, n2 = null == e2 ? void 0 : e2.querySelector(".f-spinner");
    if (!e2 || n2) return It;
    const i2 = nt("spinnerTpl"), o2 = e$7(i2);
    return o2 && (s$7(o2, "f-spinner"), e2.insertAdjacentElement("beforeend", o2)), It;
  }, version: "6.1.13" };
  return It;
};
E.l10n = { en_EN: o$6 }, E.getDefaults = () => h$1;
const t$2 = (t2 = true, e2 = "--f-scrollbar-compensate", s2 = "--f-body-margin", o2 = "hide-scrollbar") => {
  const n2 = document, r2 = n2.body, l2 = n2.documentElement;
  if (t2) {
    if (r2.classList.contains(o2)) return;
    let t3 = window.innerWidth - l2.getBoundingClientRect().width;
    t3 < 0 && (t3 = 0), l2.style.setProperty(e2, `${t3}px`);
    const n3 = parseFloat(window.getComputedStyle(r2).marginRight);
    n3 && r2.style.setProperty(s2, `${n3}px`), r2.classList.add(o2);
  } else r2.classList.remove(o2), r2.style.setProperty(s2, ""), n2.documentElement.style.setProperty(e2, "");
};
function e$1() {
  return !("undefined" == typeof window || !window.document || !window.document.createElement);
}
const n$4 = function(n2 = "", t2 = "", o2 = "") {
  return n2.split(t2).join(o2);
};
const a$3 = { tpl: (t2) => `<img class="f-panzoom__content" 
    ${t2.srcset ? 'data-lazy-srcset="{{srcset}}"' : ""} 
    ${t2.sizes ? 'data-lazy-sizes="{{sizes}}"' : ""} 
    data-lazy-src="{{src}}" alt="{{alt}}" />` }, s$4 = () => {
  let s2;
  function l2(e2, o2) {
    const n2 = null == s2 ? void 0 : s2.getOptions().Zoomable;
    let i2 = (t$5(n2) ? Object.assign(Object.assign({}, a$3), n2) : a$3)[e2];
    return i2 && "function" == typeof i2 && o2 ? i2(o2) : i2;
  }
  function c2() {
    s2 && false !== s2.getOptions().Zoomable && (s2.on("addSlide", f2), s2.on("removeSlide", u2), s2.on("attachSlideEl", g2), s2.on("click", d2), s2.on("change", r2), s2.on("ready", r2));
  }
  function r2() {
    m2();
    const t2 = (null == s2 ? void 0 : s2.getVisibleSlides()) || [];
    if (t2.length > 1 || "slide" === (null == s2 ? void 0 : s2.getOption("transition"))) for (const e2 of t2) {
      const t3 = e2.panzoomRef;
      t3 && ((null == s2 ? void 0 : s2.getPage().slides) || []).indexOf(e2) < 0 && t3.execute(v$2.ZoomTo, Object.assign({}, t3.getStartPosition()));
    }
  }
  function d2(t2, e2) {
    const o2 = e2.target;
    o2 && !e2.defaultPrevented && o2.dataset.panzoomAction && p2(o2.dataset.panzoomAction);
  }
  function f2(t2, i2) {
    const a2 = i2.el;
    if (!s2 || !a2 || i2.panzoomRef) return;
    const c3 = i2.src || i2.lazySrc || "", r3 = i2.alt || i2.caption || `Image #${i2.index}`, d3 = i2.srcset || i2.lazySrcset || "", f3 = i2.sizes || i2.lazySizes || "";
    if (c3 && t$7(c3) && !i2.html && (!i2.type || "image" === i2.type)) {
      i2.type = "image", i2.thumbSrc = i2.thumbSrc || c3;
      let t3 = l2("tpl", i2);
      t3 = n$4(t3, "{{src}}", c3 + ""), t3 = n$4(t3, "{{srcset}}", d3 + ""), t3 = n$4(t3, "{{sizes}}", f3 + ""), a2.insertAdjacentHTML("afterbegin", t3);
    }
    const u3 = a2.querySelector(".f-panzoom__content");
    if (!u3) return;
    u3.setAttribute("alt", r3 + "");
    const g3 = i2.width && "auto" !== i2.width ? parseFloat(i2.width + "") : "auto", p3 = i2.height && "auto" !== i2.height ? parseFloat(i2.height + "") : "auto", z2 = S(a2, Object.assign({ width: g3, height: p3, classes: { container: "f-zoomable" }, event: () => null == s2 ? void 0 : s2.getLastMouseMove(), spinnerTpl: () => (null == s2 ? void 0 : s2.getOption("spinnerTpl")) || "" }, l2("Panzoom")));
    z2.on("*", (t3, e2, ...o2) => {
      s2 && ("loading" === e2 && (i2.state = 0), "loaded" === e2 && (i2.state = 1), "error" === e2 && (i2.state = 2, null == s2 || s2.showError(i2, "{{IMAGE_ERROR}}")), s2.emit(`panzoom:${e2}`, i2, ...o2), "loading" === e2 && s2.emit("contentLoading", i2), "ready" === e2 && s2.emit("contentReady", i2), i2.index === (null == s2 ? void 0 : s2.getPageIndex()) && m2());
    }), i2.panzoomRef = z2;
  }
  function u2(t2, e2) {
    e2.panzoomRef && (e2.panzoomRef.destroy(), e2.panzoomRef = void 0);
  }
  function g2(t2, e2) {
    const o2 = e2.panzoomRef;
    if (o2) switch (o2.getState()) {
      case 0:
        o2.init();
        break;
      case 3:
        o2.execute(v$2.ZoomTo, Object.assign(Object.assign({}, o2.getStartPosition()), { velocity: 0 }));
    }
  }
  function m2() {
    var t2, e2;
    const o2 = (null == s2 ? void 0 : s2.getContainer()) || void 0, n2 = null === (e2 = null === (t2 = null == s2 ? void 0 : s2.getPage()) || void 0 === t2 ? void 0 : t2.slides[0]) || void 0 === e2 ? void 0 : e2.panzoomRef;
    if (o2) if (n2) n2.updateControls(o2);
    else for (const t3 of o2.querySelectorAll("[data-panzoom-action]") || []) t3.setAttribute("aria-disabled", ""), t3.setAttribute("tabindex", "-1");
  }
  function p2(t2, ...e2) {
    var o2;
    null === (o2 = null == s2 ? void 0 : s2.getPage().slides[0].panzoomRef) || void 0 === o2 || o2.execute(t2, ...e2);
  }
  return { init: function(t2) {
    s2 = t2, s2.on("initPlugins", c2);
  }, destroy: function() {
    if (s2) {
      s2.off("initPlugins", c2), s2.off("addSlide", f2), s2.off("removeSlide", u2), s2.off("attachSlideEl", g2), s2.off("click", d2), s2.off("change", r2), s2.off("ready", r2);
      for (const t2 of s2.getSlides()) u2(0, t2);
    }
    s2 = void 0;
  }, execute: p2 };
};
const e = { syncOnChange: false, syncOnClick: true, syncOnHover: false }, i$4 = () => {
  let i2, t2;
  function o2() {
    const t3 = null == i2 ? void 0 : i2.getOptions().Sync;
    return t$5(t3) ? Object.assign(Object.assign({}, e), t3) : e;
  }
  function s2(n2) {
    var e2, s3, l3;
    i2 && n2 && (t2 = n2, i2.getOptions().classes = Object.assign(Object.assign({}, i2.getOptions().classes), { isSelected: "" }), i2.getOptions().initialSlide = (null === (s3 = null === (e2 = t2.getPage()) || void 0 === e2 ? void 0 : e2.slides[0]) || void 0 === s3 ? void 0 : s3.index) || 0, o2().syncOnChange && i2.on("change", c2), o2().syncOnClick && i2.on("click", g2), o2().syncOnHover && (null === (l3 = i2.getViewport()) || void 0 === l3 || l3.addEventListener("mouseover", u2)), (function() {
      if (!i2 || !t2) return;
      i2.on("ready", d2), i2.on("refresh", a2), t2.on("change", r2), t2.on("filter", f2);
    })());
  }
  function l2() {
    const n2 = o2().target;
    i2 && n2 && s2(n2);
  }
  function d2() {
    v2();
  }
  function c2() {
    var n2;
    if (i2 && t2) {
      const e2 = (null === (n2 = i2.getPage()) || void 0 === n2 ? void 0 : n2.slides) || [], o3 = t2.getPageIndex(e2[0].index || 0);
      o3 > -1 && t2.goTo(o3, i2.hasNavigated() ? void 0 : { tween: false, transition: false }), v2();
    }
  }
  function r2() {
    var n2;
    if (i2 && t2) {
      const e2 = i2.getPageIndex((null === (n2 = t2.getPage()) || void 0 === n2 ? void 0 : n2.slides[0].index) || 0);
      e2 > -1 && i2.goTo(e2, t2.hasNavigated() ? void 0 : { tween: false, transition: false }), v2();
    }
  }
  function g2(n2, e2) {
    var o3;
    if (!i2 || !t2) return;
    if (null === (o3 = i2.getTween()) || void 0 === o3 ? void 0 : o3.isRunning()) return;
    const s3 = null == i2 ? void 0 : i2.getOptions().classes.slide;
    if (!s3) return;
    const l3 = s3 ? e2.target.closest(`.${s3}`) : null;
    if (l3) {
      const n3 = parseInt(l3.getAttribute("index") || "") || 0, e3 = t2.getPageIndex(n3);
      t2.goTo(e3);
    }
  }
  function u2(n2) {
    i2 && g2(0, n2);
  }
  function a2() {
    var n2;
    if (i2 && t2) {
      const e2 = i2.getPageIndex((null === (n2 = t2.getPage()) || void 0 === n2 ? void 0 : n2.slides[0].index) || 0);
      e2 > -1 && i2.goTo(e2, { tween: false, transition: false }), v2();
    }
  }
  function f2(n2, e2) {
    i2 && t2 && (i2.filter(e2), r2());
  }
  function v2() {
    var n2, e2, o3;
    if (!t2) return;
    const s3 = (null === (e2 = null === (n2 = t2.getPage()) || void 0 === n2 ? void 0 : n2.slides[0]) || void 0 === e2 ? void 0 : e2.index) || 0;
    for (const n3 of (null == i2 ? void 0 : i2.getSlides()) || []) null === (o3 = n3.el) || void 0 === o3 || o3.classList.toggle("is-selected", n3.index === s3);
  }
  return { init: function(n2) {
    i2 = n2, i2.on("initSlides", l2);
  }, destroy: function() {
    var n2;
    null == i2 || i2.off("ready", d2), null == i2 || i2.off("refresh", a2), null == i2 || i2.off("change", c2), null == i2 || i2.off("click", g2), null === (n2 = null == i2 ? void 0 : i2.getViewport()) || void 0 === n2 || n2.removeEventListener("mouseover", u2), null == t2 || t2.off("change", r2), null == t2 || t2.off("filter", f2), t2 = void 0, null == i2 || i2.off("initSlides", l2), i2 = void 0;
  }, getTarget: function() {
    return t2;
  } };
};
const s$3 = { showLoading: true, preload: 1 }, n$3 = "is-lazyloading", o$5 = "is-lazyloaded", l$5 = "has-lazyerror", i$3 = () => {
  let i2;
  function d2() {
    const e2 = null == i2 ? void 0 : i2.getOptions().Lazyload;
    return t$5(e2) ? Object.assign(Object.assign({}, s$3), e2) : s$3;
  }
  function r2(t2) {
    var s2;
    const r3 = t2.el;
    if (!r3) return;
    const c3 = "[data-lazy-src],[data-lazy-srcset],[data-lazy-bg]", u2 = Array.from(r3.querySelectorAll(c3));
    r3.matches(c3) && u2.push(r3);
    for (const r4 of u2) {
      const c4 = r4.dataset.lazySrc, u3 = r4.dataset.lazySrcset, f2 = r4.dataset.lazySizes, m2 = r4.dataset.lazyBg, y2 = (r4 instanceof HTMLImageElement || r4 instanceof HTMLSourceElement) && (c4 || u3), z2 = r4 instanceof HTMLElement && m2;
      if (!y2 && !z2) continue;
      const g2 = c4 || u3 || m2;
      if (g2) {
        if (y2 && g2) {
          const m3 = null === (s2 = r4.parentElement) || void 0 === s2 ? void 0 : s2.classList.contains("f-panzoom__wrapper");
          d2().showLoading && (null == i2 || i2.showLoading(t2)), r4.addEventListener("load", () => {
            null == i2 || i2.hideLoading(t2), s$6(r4, l$5), r4 instanceof HTMLImageElement ? r4.decode().then(() => {
              s$6(r4, n$3), s$7(r4, o$5);
            }).catch(() => {
              s$6(r4, n$3), s$7(r4, o$5);
            }) : (s$6(r4, n$3), s$7(r4, o$5)), m3 || null == i2 || i2.emit("lazyLoad:loaded", t2, r4, g2);
          }), r4.addEventListener("error", () => {
            null == i2 || i2.hideLoading(t2), s$6(r4, n$3), s$7(r4, l$5), m3 || null == i2 || i2.emit("lazyLoad:error", t2, r4, g2);
          }), r4.classList.add("f-lazyload"), r4.classList.add(n$3), m3 || null == i2 || i2.emit("lazyLoad:load", t2, r4, g2), c4 && (r4.src = c4), u3 && (r4.srcset = u3), f2 && (r4.sizes = f2);
        } else if (z2) {
          if (!document.body.contains(r4)) {
            document.createElement("img").src = m2;
          }
          r4.style.backgroundImage = `url('${m2}')`;
        }
        delete r4.dataset.lazySrc, delete r4.dataset.lazySrcset, delete r4.dataset.lazySizes, delete r4.dataset.lazyBg;
      }
    }
  }
  function c2() {
    if (!i2) return;
    const e2 = [...i2.getVisibleSlides()], t2 = d2().preload;
    if (t2 > 0) {
      const a2 = i2.getPosition(), s2 = i2.getViewportDim();
      e2.push(...i2.getVisibleSlides(a2 + s2 * t2), ...i2.getVisibleSlides(a2 - s2 * t2));
    }
    for (const t3 of e2) r2(t3);
  }
  return { init: function(e2) {
    i2 = e2, i2.on("render", c2);
  }, destroy: function() {
    null == i2 || i2.off("render", c2), i2 = void 0;
  } };
};
const r$2 = '<svg width="24" height="24" viewBox="0 0 24 24" tabindex="-1">', i$2 = "</svg>", s$2 = { prevTpl: r$2 + '<path d="M15 3l-9 9 9 9"></path>' + i$2, nextTpl: r$2 + '<path d="M9 3l9 9-9 9"></path>' + i$2 }, l$4 = () => {
  let r2, i2, l2;
  function a2() {
    const t2 = null == r2 ? void 0 : r2.getOptions().Arrows;
    return t$5(t2) ? Object.assign(Object.assign({}, s$2), t2) : s$2;
  }
  function u2(e2) {
    if (!r2) return;
    const o2 = `<button data-carousel-go-${e2} tabindex="0" class="f-button is-arrow is-${e2}" title="{{${e2.toUpperCase()}}}">` + a2()[`${e2}Tpl`] + "</button", i3 = e$7(r2.localize(o2)) || void 0;
    return i3 && s$7(i3, a2()[`${e2}Class`]), i3;
  }
  function c2() {
    var t2;
    null == i2 || i2.remove(), i2 = void 0, null == l2 || l2.remove(), l2 = void 0, null === (t2 = null == r2 ? void 0 : r2.getContainer()) || void 0 === t2 || t2.classList.remove("has-arrows");
  }
  function d2() {
    r2 && false !== r2.getOptions().Arrows && r2.getPages().length > 1 ? (!(function() {
      if (!r2) return;
      const t2 = r2.getViewport();
      t2 && (i2 || (i2 = u2("prev"), i2 && t2.insertAdjacentElement("beforebegin", i2)), l2 || (l2 = u2("next"), l2 && t2.insertAdjacentElement("afterend", l2)), s$5(r2.getContainer(), "has-arrows", !(!i2 && !l2)));
    })(), r2 && (null == i2 || i2.toggleAttribute("aria-disabled", !r2.canGoPrev()), null == l2 || l2.toggleAttribute("aria-disabled", !r2.canGoNext()))) : c2();
  }
  return { init: function(t2) {
    r2 = t2.on(["change", "refresh"], d2);
  }, destroy: function() {
    c2(), null == r2 || r2.off(["change", "refresh"], d2), r2 = void 0;
  } };
};
const t$1 = '<circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.35-4.35M8 11h6"/>', M = '<g><line x1="11" y1="8" x2="11" y2="14"></line></g>' + t$1, o$4 = { moveLeft: ["moveLeft", "MOVE_LEFT", '<path d="M5 12h14M5 12l6 6M5 12l6-6"/>'], moveRight: ["moveRight", "MOVE_RIGHT", '<path d="M5 12h14M13 18l6-6M13 6l6 6"/>'], moveUp: ["moveUp", "MOVE_UP", '<path d="M12 5v14M18 11l-6-6M6 11l6-6"/>'], moveDown: ["moveDown", "MOVE_DOWN", '<path d="M12 5v14M18 13l-6 6M6 13l6 6"/>'], zoomOut: ["zoomOut", "ZOOM_OUT", t$1], zoomIn: ["zoomIn", "ZOOM_IN", M], toggleFull: ["toggleFull", "TOGGLE_FULL", M], iterateZoom: ["iterateZoom", "ITERATE_ZOOM", M], toggle1to1: ["toggleFull", "TOGGLE_FULL", '<path d="M3.51 3.07c5.74.02 11.48-.02 17.22.02 1.37.1 2.34 1.64 2.18 3.13 0 4.08.02 8.16 0 12.23-.1 1.54-1.47 2.64-2.79 2.46-5.61-.01-11.24.02-16.86-.01-1.36-.12-2.33-1.65-2.17-3.14 0-4.07-.02-8.16 0-12.23.1-1.36 1.22-2.48 2.42-2.46Z"/><path d="M5.65 8.54h1.49v6.92m8.94-6.92h1.49v6.92M11.5 9.4v.02m0 5.18v0"/>'], rotateCCW: ["rotateCCW", "ROTATE_CCW", '<path d="M15 4.55a8 8 0 0 0-6 14.9M9 15v5H4M18.37 7.16v.01M13 19.94v.01M16.84 18.37v.01M19.37 15.1v.01M19.94 11v.01"/>'], rotateCW: ["rotateCW", "ROTATE_CW", '<path d="M9 4.55a8 8 0 0 1 6 14.9M15 15v5h5M5.63 7.16v.01M4.06 11v.01M4.63 15.1v.01M7.16 18.37v.01M11 19.94v.01"/>'], flipX: ["flipX", "FLIP_X", '<path d="M12 3v18M16 7v10h5L16 7M8 7v10H3L8 7"/>'], flipY: ["flipY", "FLIP_Y", '<path d="M3 12h18M7 16h10L7 21v-5M7 8h10L7 3v5"/>'], reset: ["reset", "RESET", '<path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/>'], toggleFS: ["toggleFS", "TOGGLE_FS", '<g><path d="M14.5 9.5 21 3m0 0h-6m6 0v6M3 21l6.5-6.5M3 21v-6m0 6h6"/></g><g><path d="m14 10 7-7m-7 7h6m-6 0V4M3 21l7-7m0 0v6m0-6H4"/></g>'] }, v$1 = {};
for (const [t2, M2] of Object.entries(o$4)) v$1[t2] = { tpl: `<button data-panzoom-action="${M2[0]}" class="f-button" title="{{${M2[1]}}}"><svg>${M2[2]}</svg></button>` };
var a$2;
!(function(t2) {
  t2.Left = "left", t2.middle = "middle", t2.right = "right";
})(a$2 || (a$2 = {}));
const r$1 = Object.assign({ counter: { tpl: '<div class="f-counter"><span data-carousel-page></span>/<span data-carousel-pages></span></div>' }, download: { tpl: '<button data-carousel-download class="f-button" title="{{DOWNLOAD}}"><svg><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5 5-5M12 4v12"/></svg></button>' }, autoplay: { tpl: '<button data-autoplay-action="toggle" class="f-button" title="{{TOGGLE_AUTOPLAY}}"><svg><g><path d="M5 3.5 19 12 5 20.5Z"/></g><g><path d="M8 4v15M17 4v15"/></g></svg></button>' }, thumbs: { tpl: '<button data-thumbs-action="toggle" class="f-button" title="{{TOGGLE_THUMBS}}"><svg><rect width="18" height="14" x="3" y="3" rx="2"/><path d="M4 21h1M9 21h1M14 21h1M19 21h1"/></svg></button>' } }, v$1), u$2 = { absolute: false, display: { left: [], middle: ["zoomIn", "zoomOut", "toggle1to1", "rotateCCW", "rotateCW", "flipX", "flipY", "reset"], right: [] }, enabled: "auto", items: {} }, c$2 = () => {
  let a2, c2;
  function d2(e2) {
    const o2 = null == a2 ? void 0 : a2.getOptions().Toolbar;
    let n2 = (t$5(o2) ? Object.assign(Object.assign({}, u$2), o2) : u$2)[e2];
    return n2 && "function" == typeof n2 && a2 ? n2(a2) : n2;
  }
  function f2() {
    var s2;
    if (!(null == a2 ? void 0 : a2.getOptions().Toolbar)) return;
    if (!a2 || c2) return;
    const u2 = a2.getContainer();
    if (!u2) return;
    let f3 = d2("enabled");
    if (!f3) return;
    const p2 = d2("absolute"), g2 = a2.getSlides().length > 1;
    let b2 = false, m2 = false;
    for (const t2 of a2.getSlides()) t2.panzoomRef && (b2 = true), (t2.downloadSrc || "image" === t2.type && t2.src) && (m2 = true);
    const v2 = (null === (s2 = a2.getPlugins().Thumbs) || void 0 === s2 ? void 0 : s2.isEnabled()) || false, h2 = g2 && a2.getPlugins().Autoplay || false, j2 = a2.getPlugins().Fullscreen && (document.fullscreenEnabled || document.webkitFullscreenEnabled);
    if ("auto" === f3 && (f3 = b2), !f3) return;
    c2 = u2.querySelector(".f-carousel__toolbar") || void 0, c2 || (c2 = document.createElement("div"), s$7(c2, "f-carousel__toolbar"));
    const E2 = d2("display"), y2 = r$3({}, r$1, d2("items"));
    for (const l2 of ["left", "middle", "right"]) {
      const s3 = E2[l2] || [], r2 = document.createElement("div");
      s$7(r2, `f-carousel__toolbar__column is-${l2}`);
      for (const l3 of s3) {
        let i2;
        if (t$7(l3)) {
          if ("counter" === l3 && !g2) continue;
          if ("autoplay" === l3 && !h2) continue;
          if (v$1[l3] && !b2) continue;
          if ("fullscreen" === l3 && !j2) continue;
          if ("thumbs" === l3 && !v2) continue;
          if ("download" === l3 && !m2) continue;
          i2 = y2[l3];
        }
        if (t$5(l3) && (i2 = l3), i2 && i2.tpl) {
          let t2 = a2.localize(i2.tpl);
          t2 = t2.split("<svg>").join('<svg tabindex="-1" width="24" height="24" viewBox="0 0 24 24">');
          const e2 = e$7(t2);
          e2 && ("function" == typeof i2.click && a2 && e2.addEventListener("click", (t3) => {
            t3.preventDefault(), t3.stopPropagation(), "function" == typeof i2.click && a2 && i2.click(a2, t3);
          }), r2.append(e2));
        }
      }
      c2.append(r2);
    }
    if (c2.childElementCount) {
      if (p2 && s$7(c2, "is-absolute"), !c2.parentElement) {
        const t2 = d2("parentEl");
        t2 ? t2.insertAdjacentElement("afterbegin", c2) : u2.insertAdjacentElement("afterbegin", c2);
      }
      u2.contains(c2) && (s$7(u2, "has-toolbar"), p2 && s$7(u2, "has-absolute-toolbar"));
    }
  }
  return { init: function(t2) {
    a2 = t2, null == a2 || a2.on("initSlides", f2);
  }, destroy: function() {
    null == a2 || a2.off("initSlides", f2), s$6(null == a2 ? void 0 : a2.getContainer(), "has-toolbar has-absolute-toolbar"), null == c2 || c2.remove(), c2 = void 0;
  }, add: function(t2, e2) {
    r$1[t2] = e2;
  }, isEnabled: function() {
    return !!c2;
  } };
};
const n$2 = { autoStart: true, pauseOnHover: true, showProgressbar: true, timeout: 2e3 }, o$3 = () => {
  let o2, i2, a2 = false, s2 = false, l2 = false, r2 = null;
  function u2(e2) {
    const i3 = null == o2 ? void 0 : o2.getOptions().Autoplay;
    let a3 = (t$5(i3) ? Object.assign(Object.assign({}, n$2), i3) : n$2)[e2];
    return a3 && "function" == typeof a3 && o2 ? a3(o2) : a3;
  }
  function f2() {
    clearTimeout(i2), i2 = void 0;
  }
  function g2() {
    if (!o2 || !a2 || l2 || s2 || i2 || !o2.isSettled() || (function() {
      var t3;
      const e2 = (null === (t3 = null == o2 ? void 0 : o2.getPage()) || void 0 === t3 ? void 0 : t3.slides) || [];
      for (const t4 of e2) if (0 === t4.state) return true;
      return false;
    })()) return;
    !(function() {
      var t3, n2, i3, a3;
      if (!o2) return;
      if (v2(), !u2("showProgressbar")) return;
      let s3 = u2("progressbarParentEl");
      !s3 && (null === (t3 = o2.getPlugins().Toolbar) || void 0 === t3 ? void 0 : t3.isEnabled()) && (s3 = o2.getContainer());
      if (!s3 && true !== (null === (n2 = o2.getPlugins().Toolbar) || void 0 === n2 ? void 0 : n2.isEnabled())) {
        const t4 = (null === (i3 = o2.getPages()[0]) || void 0 === i3 ? void 0 : i3.slides) || [], e2 = (null === (a3 = o2.getPage()) || void 0 === a3 ? void 0 : a3.slides) || [];
        1 === t4.length && 1 === e2.length && (s3 = e2[0].el);
      }
      s3 || (s3 = o2.getViewport());
      if (!s3) return;
      r2 = document.createElement("div"), s$7(r2, "f-progressbar"), s3.prepend(r2);
      const l3 = u2("timeout") || 1e3;
      r2.style.animationDuration = `${l3}ms`;
    })();
    const t2 = u2("timeout");
    i2 = setTimeout(() => {
      o2 && a2 && !s2 && (o2.isInfinite() || o2.getPageIndex() !== o2.getPages().length - 1 ? o2.next() : o2.goTo(0));
    }, t2);
  }
  function c2() {
    var t2;
    if (!o2 || o2.getPages().length < 2 || false === o2.getOptions().Autoplay) return;
    if (a2) return;
    a2 = true, o2.emit("autoplay:start", u2("timeout")), s$7(o2.getContainer(), "has-autoplay"), null === (t2 = o2.getTween()) || void 0 === t2 || t2.on("start", b2);
    const n2 = null == o2 ? void 0 : o2.getContainer();
    n2 && u2("pauseOnHover") && matchMedia("(hover: hover)").matches && (n2.addEventListener("mouseenter", E2, false), n2.addEventListener("mouseleave", w2, false)), o2.on("change", P), o2.on("settle", y2), o2.on("contentReady", p2), o2.on("panzoom:touchStart", d2), o2.on("panzoom:wheel", d2), o2.isSettled() && g2();
  }
  function d2() {
    var t2;
    if (f2(), v2(), o2) {
      if (a2) {
        o2.emit("autoplay:end"), null === (t2 = o2.getTween()) || void 0 === t2 || t2.off("start", b2);
        const e2 = o2.getContainer();
        e2 && (e2.classList.remove("has-autoplay"), e2.removeEventListener("mouseenter", E2, false), e2.removeEventListener("mouseleave", w2, false));
      }
      o2.off("change", P), o2.off("settle", y2), o2.off("contentReady", p2), o2.off("panzoom:touchStart", d2), o2.off("panzoom:wheel", d2);
    }
    a2 = false, s2 = false;
  }
  function v2() {
    r2 && (r2.remove(), r2 = null);
  }
  function m2() {
    o2 && o2.getPages().length > 1 && u2("autoStart") && c2();
  }
  function p2() {
    g2();
  }
  function h2(t2, e2) {
    const n2 = e2.target;
    n2 && !e2.defaultPrevented && "toggle" === n2.dataset.autoplayAction && O2.toggle();
  }
  function P() {
    !o2 || !(null == o2 ? void 0 : o2.isInfinite()) && o2.getPageIndex() === o2.getPages().length - 1 ? d2() : (v2(), f2());
  }
  function y2() {
    g2();
  }
  function b2() {
    f2(), v2();
  }
  function E2() {
    l2 = true, a2 && (v2(), f2());
  }
  function w2() {
    l2 = false, a2 && !s2 && (null == o2 ? void 0 : o2.isSettled()) && g2();
  }
  const O2 = { init: function(t2) {
    o2 = t2, o2.on("ready", m2), o2.on("click", h2);
  }, destroy: function() {
    d2(), null == o2 || o2.off("ready", m2), null == o2 || o2.off("click", h2), o2 = void 0;
  }, isEnabled: () => a2, pause: function() {
    s2 = true, f2();
  }, resume: function() {
    s2 = false, a2 && !l2 && g2();
  }, start() {
    c2();
  }, stop() {
    d2();
  }, toggle() {
    a2 ? d2() : c2();
  } };
  return O2;
};
const u$1 = { Carousel: { Lazyload: { showLoading: false } }, minCount: 2, showOnStart: true, thumbTpl: '<button aria-label="Slide to #{{page}}"><img draggable="false" alt="{{alt}}" data-lazy-src="{{src}}" /></button>', type: "modern" };
let a$1;
const c$1 = () => {
  let c2, d2, f2, m2, g2, h2 = 0, v2 = 0, p2 = true;
  function b2(e2) {
    const n2 = null == c2 ? void 0 : c2.getOptions().Thumbs;
    let o2 = (t$5(n2) ? Object.assign(Object.assign({}, u$1), n2) : u$1)[e2];
    return o2 && "function" == typeof o2 && c2 ? o2(c2) : o2;
  }
  function y2() {
    if (!c2) return false;
    if (false === (null == c2 ? void 0 : c2.getOptions().Thumbs)) return false;
    let t2 = 0;
    for (const e2 of c2.getSlides()) e2.thumbSrc && t2++;
    return t2 >= b2("minCount");
  }
  function x2() {
    return "modern" === b2("type");
  }
  function S2() {
    return "scrollable" === b2("type");
  }
  function C() {
    const t2 = [], e2 = (null == c2 ? void 0 : c2.getSlides()) || [];
    for (const n2 of e2) t2.push({ index: n2.index, class: n2.thumbClass, html: T(n2) });
    return t2;
  }
  function T(t2) {
    const e2 = t2.thumb ? t2.thumb instanceof HTMLImageElement ? t2.thumb.src : t2.thumb : t2.thumbSrc || void 0, o2 = void 0 === t2.thumbAlt ? `Thumbnail #${(t2.index || 0) + 1}` : t2.thumbAlt + "";
    let i2 = b2("thumbTpl");
    return i2 = n$4(i2, "{{alt}}", o2), i2 = n$4(i2, "{{src}}", e2 + ""), i2 = n$4(i2, "{{index}}", `${t2.index || 0}`), i2 = n$4(i2, "{{page}}", `${(t2.index || 0) + 1}`), i2;
  }
  function L(t2) {
    return `<div index="${t2.index || 0}" class="f-thumbs__slide ${t2.class || ""}">${t2.html || ""}</div>`;
  }
  function E2(t2 = false) {
    var e2;
    const n2 = null == c2 ? void 0 : c2.getContainer();
    if (!c2 || !n2 || f2 || !y2()) return;
    const o2 = (null === (e2 = b2("Carousel")) || void 0 === e2 ? void 0 : e2.classes) || {};
    if (o2.container = o2.container || "f-thumbs", !f2) {
      const t3 = n2.nextElementSibling;
      (null == t3 ? void 0 : t3.classList.contains(o2.container)) && (f2 = t3);
    }
    if (!f2) {
      f2 = document.createElement("div");
      const t3 = b2("parentEl");
      t3 ? t3.insertAdjacentElement("beforeend", f2) : n2.insertAdjacentElement("afterend", f2);
    }
    s$7(f2, o2.container), s$7(f2, "f-thumbs"), s$7(f2, `is-${b2("type")}`), t2 && s$7(f2, "is-hidden");
  }
  function P() {
    if (!f2 || !S2()) return;
    m2 = document.createElement("div"), s$7(m2, "f-thumbs__viewport");
    let t2 = "";
    for (const e2 of C()) {
      "string" == typeof (e2.html || "") && (t2 += L(e2));
    }
    m2.innerHTML = t2, f2.append(m2), f2.addEventListener("click", (t3) => {
      t3.preventDefault();
      const e2 = t3.target.closest("[index]"), n2 = parseInt((null == e2 ? void 0 : e2.getAttribute("index")) || "-1");
      c2 && n2 > -1 && c2.goTo(n2);
    }), g2 = new IntersectionObserver((t3) => {
      t3.forEach((t4) => {
        t4.isIntersecting && t4.target instanceof HTMLImageElement && (t4.target.src = t4.target.getAttribute("data-lazy-src") + "", t4.target.removeAttribute("data-lazy-src"), null == g2 || g2.unobserve(t4.target));
      });
    }, { root: m2, rootMargin: "100px" }), f2.querySelectorAll("[data-lazy-src]").forEach((t3) => {
      null == g2 || g2.observe(t3);
    }), null == c2 || c2.emit("thumbs:ready");
  }
  function w2() {
    var t2;
    if (!a$1 || !c2 || !f2 || S2() || d2) return;
    const n2 = C();
    if (!n2.length) return;
    const o2 = r$3({}, { Sync: { target: c2 }, Lazyload: { preload: 1 }, slides: n2, classes: { container: "f-thumbs", viewport: "f-thumbs__viewport", slide: "f-thumbs__slide" }, center: true, fill: !x2(), infinite: false, dragFree: true, rtl: c2.getOptions().rtl || false, slidesPerPage: (t3) => {
      let e2 = 0;
      return x2() && (!(function() {
        if (!x2()) return;
        if (!f2) return;
        const t4 = (t5) => f2 && parseFloat(getComputedStyle(f2).getPropertyValue("--f-thumb-" + t5)) || 0;
        h2 = t4("width"), v2 = t4("clip-width");
      })(), e2 = 4 * (h2 - v2)), t3 && t3.getTotalSlideDim() <= t3.getViewportDim() - e2 ? 1 / 0 : 1;
    } }, u$1.Carousel || {}, b2("Carousel") || {});
    d2 = a$1(f2, o2, { Sync: i$4, Lazyload: i$3 }), d2.on("ready", () => {
      s$7(f2, "is-syncing"), null == c2 || c2.emit("thumbs:ready"), x2() && (null == c2 || c2.on("render", $));
    }), d2.on("destroy", () => {
      null == c2 || c2.emit("thumbs:destroy");
    }), d2.init(), null === (t2 = d2.getGestures()) || void 0 === t2 || t2.on("start", () => {
      p2 = false;
    }), d2.on("click", (t3, e2) => {
      const n3 = e2.target;
      if (n3) {
        const t4 = n3.matches("button") ? n3 : n3.firstElementChild;
        t4 && t4.matches("button") && (e2.preventDefault(), t4.focus({ preventScroll: true }));
      }
    }), s$7(c2.getContainer(), "has-thumbs"), R2();
  }
  function j2() {
    y2() && b2("showOnStart") && (E2(), P());
  }
  function A2() {
    var t2;
    y2() && (w2(), null == c2 || c2.on("addSlide", z2), null == c2 || c2.on("removeSlide", _2), null == c2 || c2.on("click", I2), null == c2 || c2.on("refresh", q2), null === (t2 = null == c2 ? void 0 : c2.getGestures()) || void 0 === t2 || t2.on("start", M2), D2(true));
  }
  function M2() {
    var t2, e2;
    p2 = true;
    (null === (t2 = document.activeElement) || void 0 === t2 ? void 0 : t2.closest(".f-thumbs")) && (null === (e2 = document.activeElement) || void 0 === e2 || e2.blur());
  }
  function $() {
    var t2, e2;
    null == f2 || f2.classList.toggle("is-syncing", false === (null == c2 ? void 0 : c2.hasNavigated()) || (null === (t2 = null == c2 ? void 0 : c2.getTween()) || void 0 === t2 ? void 0 : t2.isRunning())), R2(), (null === (e2 = null == c2 ? void 0 : c2.getGestures()) || void 0 === e2 ? void 0 : e2.isPointerDown()) && (function() {
      if (!x2()) return;
      if (!c2 || !d2) return;
      if (!p2) return;
      const t3 = d2.getTween(), e3 = d2.getPages(), n2 = c2.getPageIndex() || 0, i2 = c2.getPageProgress() || 0;
      if (!(c2 && e3 && e3[n2] && t3)) return;
      const l2 = t3.isRunning() ? t3.getCurrentValues().pos : d2.getPosition();
      if (void 0 === l2) return;
      let r2 = e3[n2].pos + i2 * (h2 - v2);
      r2 = t$6(e3[0].pos, r2, e3[e3.length - 1].pos), t3.from({ pos: l2 }).to({ pos: r2 }).start();
    })();
  }
  function O2() {
    p2 = true, D2();
  }
  function z2(t2, e2) {
    const n2 = { html: T(e2) };
    if (d2) d2.add(n2, e2.index);
    else if (m2) {
      const t3 = e$7(L(n2));
      if (t3) {
        m2.append(t3);
        const e3 = t3.querySelector("img");
        e3 && (null == g2 || g2.observe(e3));
      }
    }
  }
  function _2(t2, e2) {
    var n2;
    d2 ? d2.remove(e2.index) : m2 && (null === (n2 = m2.querySelector(`[index="${e2.index}"]`)) || void 0 === n2 || n2.remove());
  }
  function I2(t2, e2) {
    var n2;
    const o2 = e2.target;
    e2.defaultPrevented || "toggle" !== (null === (n2 = null == o2 ? void 0 : o2.dataset) || void 0 === n2 ? void 0 : n2.thumbsAction) || (f2 || (E2(true), P(), w2()), f2 && f2.classList.toggle("is-hidden"));
  }
  function q2() {
    D2();
  }
  function D2(t2 = false) {
    if (!c2 || !m2 || !S2()) return;
    const e2 = c2.getPageIndex();
    m2.querySelectorAll(".is-selected").forEach((t3) => {
      t3.classList.remove("is-selected");
    });
    const n2 = m2.querySelector(`[index="${e2}"]`);
    if (n2) {
      n2.classList.add("is-selected");
      const e3 = m2.getBoundingClientRect(), o2 = n2.getBoundingClientRect(), i2 = n2.offsetTop - m2.offsetTop - 0.5 * e3.height + 0.5 * o2.height, l2 = n2.scrollLeft - m2.scrollLeft - 0.5 * e3.width + 0.5 * o2.width;
      m2.scrollTo({ top: i2, left: l2, behavior: t2 ? "instant" : "smooth" });
    }
  }
  function R2() {
    if (!x2()) return;
    if (!c2 || !d2) return;
    const t2 = (null == d2 ? void 0 : d2.getSlides()) || [];
    let e2 = -0.5 * h2;
    for (const n2 of t2) {
      const t3 = n2.el;
      if (!t3) continue;
      let o2 = c2.getPageProgress(n2.index) || 0;
      o2 = Math.max(-1, Math.min(1, o2)), o2 > -1 && o2 < 1 && (e2 += 0.5 * h2 * (1 - Math.abs(o2))), o2 = Math.round(1e4 * o2) / 1e4, e2 = Math.round(1e4 * e2) / 1e4, t3.style.setProperty("--progress", `${Math.abs(o2)}`), t3.style.setProperty("--shift", `${(null == c2 ? void 0 : c2.isRTL()) ? -1 * e2 : e2}px`), o2 > -1 && o2 < 1 && (e2 += 0.5 * h2 * (1 - Math.abs(o2)));
    }
  }
  return { init: function(t2, e2) {
    a$1 = e2, c2 = t2, c2.on("ready", A2), c2.on("initSlides", j2), c2.on("change", O2);
  }, destroy: function() {
    var t2, e2;
    S2() && (null == c2 || c2.emit("thumbs:destroy")), null == c2 || c2.off("ready", A2), null == c2 || c2.off("initSlides", j2), null == c2 || c2.off("change", O2), null == c2 || c2.off("render", $), null == c2 || c2.off("addSlide", z2), null == c2 || c2.off("click", I2), null == c2 || c2.off("refresh", q2), null === (t2 = null == c2 ? void 0 : c2.getGestures()) || void 0 === t2 || t2.off("start", M2), null === (e2 = null == c2 ? void 0 : c2.getContainer()) || void 0 === e2 || e2.classList.remove("has-thumbs"), c2 = void 0, null == d2 || d2.destroy(), d2 = void 0, null == f2 || f2.remove(), f2 = void 0;
  }, getCarousel: function() {
    return d2;
  }, getContainer: function() {
    return f2;
  }, getType: function() {
    return b2("type");
  }, isEnabled: y2 };
};
const o$2 = { autosize: false, iframeAttr: { allow: "autoplay; fullscreen", scrolling: "auto" }, preload: false }, l$3 = () => {
  let l2;
  function n2() {
    const e2 = null == l2 ? void 0 : l2.getOptions().Html;
    return t$5(e2) ? Object.assign(Object.assign({}, o$2), e2) : o$2;
  }
  function s2(t2, e2) {
    let i2 = t2[e2];
    return void 0 === i2 && (i2 = n2()[e2]), "true" === i2 || "false" !== i2 && i2;
  }
  function r2(t2, i2) {
    let a2 = i2.type, o2 = i2.src;
    if (!a2 && t$7(o2)) {
      if ("#" === o2.charAt(0) ? a2 = "inline" : o2.match(/(^data:image\/[a-z0-9+\/=]*,)|(\.((a)?png|avif|gif|jp(g|eg)|pjp(eg)?|jfif|svg|webp|bmp|ico|tif(f)?)((\?|#).*)?$)/i) ? a2 = "image" : o2.match(/\.(pdf)((\?|#).*)?$/i) ? a2 = "pdf" : o2.match(/\.(html|php)((\?|#).*)?$/i) && (a2 = "iframe"), !a2) {
        const t3 = o2.match(/(?:maps\.)?google\.([a-z]{2,3}(?:\.[a-z]{2})?)\/(?:(?:(?:maps\/(?:place\/(?:.*)\/)?\@(.*),(\d+.?\d+?)z))|(?:\?ll=))(.*)?/i);
        t3 && (o2 = `https://maps.google.${t3[1]}/?ll=${(t3[2] ? t3[2] + "&z=" + Math.floor(parseFloat(t3[3])) + (t3[4] ? t3[4].replace(/^\//, "&") : "") : t3[4] + "").replace(/\?/, "&")}&output=${t3[4] && t3[4].indexOf("layer=c") > 0 ? "svembed" : "embed"}`, a2 = "gmap");
      }
      if (!a2) {
        const t3 = o2.match(/(?:maps\.)?google\.([a-z]{2,3}(?:\.[a-z]{2})?)\/(?:maps\/search\/)(.*)/i);
        t3 && (o2 = `https://maps.google.${t3[1]}/maps?q=${t3[2].replace("query=", "q=").replace("api=1", "")}&output=embed`, a2 = "gmap");
      }
      a2 && (i2.src = o2, i2.type = a2);
    }
  }
  function d2(t2, e2) {
    "iframe" !== e2.type && "pdf" !== e2.type && "gmap" !== e2.type || (function(t3) {
      const e3 = t3.el, o2 = t3.src;
      if (!l2 || !e3 || !o2) return;
      const r3 = document.createElement("iframe");
      s$7(r3, "f-iframe");
      for (const [t4, e4] of Object.entries(n2().iframeAttr || {})) r3.setAttribute(t4, e4);
      r3.onerror = () => {
        t3.state = 2, null == l2 || l2.showError(t3, "{{IFRAME_ERROR}}");
      };
      const d3 = document.createElement("div");
      if (s$7(d3, "f-html"), d3.append(r3), t3.width) {
        let e4 = `${t3.width}`;
        e4.match(/^\d+$/) && (e4 += "px"), d3.style.maxWidth = `${e4}`;
      }
      if (t3.height) {
        let e4 = `${t3.height}`;
        e4.match(/^\d+$/) && (e4 += "px"), d3.style.maxHeight = `${e4}`;
      }
      if (t3.aspectRatio) {
        const i2 = e3.getBoundingClientRect();
        d3.style.aspectRatio = `${t3.aspectRatio}`, d3.style[i2.width > i2.height ? "width" : "height"] = "auto", d3.style[i2.width > i2.height ? "maxWidth" : "maxHeight"] = "none";
      }
      t3.htmlEl = d3, t3.contentEl = r3, s$7(e3, `has-html has-iframe has-${t3.type}`), e3.prepend(d3);
      const c3 = s2(t3, "preload"), p2 = s2(t3, "autosize");
      "iframe" === t3.type && (c3 || p2) ? (t3.state = 0, l2.showLoading(t3), s$7(e3, "is-loading"), r3.onload = () => {
        if (!l2 || 1 !== l2.getState() || !r3.src.length) return;
        t3.state = 1;
        const i2 = "true" !== r3.dataset.ready;
        r3.dataset.ready = "true", (function(t4) {
          const e4 = t4.contentEl, i3 = null == e4 ? void 0 : e4.parentElement, a2 = null == i3 ? void 0 : i3.style;
          let o3 = s2(t4, "autosize"), l3 = t4.width || 0, n3 = t4.height || 0;
          l3 && n3 && (o3 = false);
          if (!(e4 && i3 && a2 && o3)) return;
          try {
            const t5 = window.getComputedStyle(i3), o4 = parseFloat(t5.paddingLeft) + parseFloat(t5.paddingRight), s3 = parseFloat(t5.paddingTop) + parseFloat(t5.paddingBottom), r4 = e4.contentWindow;
            if (r4) {
              const t6 = r4.document, e5 = t6.getElementsByTagName("html")[0], i4 = t6.body;
              a2.width = "";
              const d4 = window.getComputedStyle(i4), c4 = parseFloat(d4.marginLeft) + parseFloat(d4.marginRight), p3 = i4.style.overflow || "";
              i4.style.overflow = "hidden", l3 = l3 || i4.scrollWidth + c4 + o4, a2.flex = "0 0 auto", a2.width = `${l3}px`, a2.height = `${i4.scrollHeight}px`, i4.style.overflow = p3;
              n3 = Math.max(e5.scrollHeight, Math.ceil(e5.getBoundingClientRect().height)) + s3;
            }
          } catch (t5) {
          }
          if (l3 || n3) {
            const t5 = { flex: "0 1 auto", width: "", height: "" };
            l3 && "auto" !== l3 && (t5.width = `${l3}px`), n3 && "auto" !== n3 && (t5.height = `${n3}px`), Object.assign(a2, t5);
          }
        })(t3), l2.hideLoading(t3), i2 && l2.emit("contentReady", t3), s$6(e3, "is-loading");
      }, r3.src = `${o2}`) : (r3.src = `${o2}`, l2.emit("contentReady", t3));
    })(e2);
  }
  function c2(t2, e2) {
    var i2, a2;
    "iframe" !== e2.type && "pdf" !== e2.type && "gmap" !== e2.type || (null == l2 || l2.hideError(e2), null === (i2 = e2.contentEl) || void 0 === i2 || i2.remove(), e2.contentEl = void 0, null === (a2 = e2.htmlEl) || void 0 === a2 || a2.remove(), e2.htmlEl = void 0);
  }
  return { init: function(t2) {
    l2 = t2, l2.on("addSlide", r2), l2.on("attachSlideEl", d2), l2.on("detachSlideEl", c2);
  }, destroy: function() {
    null == l2 || l2.off("addSlide", r2), null == l2 || l2.off("attachSlideEl", d2), null == l2 || l2.off("detachSlideEl", c2), l2 = void 0;
  } };
};
const i$1 = (t2, e2 = {}) => {
  const o2 = new URL(t2), n2 = new URLSearchParams(o2.search), i2 = new URLSearchParams();
  for (const [t3, o3] of [...n2, ...Object.entries(e2)]) {
    let e3 = o3 + "";
    if ("t" === t3) {
      let t4 = e3.match(/((\d*)m)?(\d*)s?/);
      t4 && i2.set("start", 60 * parseInt(t4[2] || "0") + parseInt(t4[3] || "0") + "");
    } else i2.set(t3, e3);
  }
  let l2 = i2 + "", s2 = t2.match(/#t=((.*)?\d+s)/);
  return s2 && (l2 += `#t=${s2[1]}`), l2;
}, l$2 = { autoplay: false, html5videoTpl: `<video class="f-html5video" playsinline controls controlsList="nodownload" poster="{{poster}}">
    <source src="{{src}}" type="{{format}}" />Sorry, your browser doesn't support embedded videos.</video>`, iframeAttr: { allow: "autoplay; fullscreen", scrolling: "no", referrerPolicy: "strict-origin-when-cross-origin", credentialless: "" }, vimeo: { byline: 1, color: "00adef", controls: 1, dnt: 1, muted: 0 }, youtube: { controls: 1, enablejsapi: 1, nocookie: 1, rel: 0, fs: 1 } }, s$1 = () => {
  let s2, r2 = false;
  function c2() {
    const t2 = null == s2 ? void 0 : s2.getOptions().Video;
    return t$5(t2) ? Object.assign(Object.assign({}, l$2), t2) : l$2;
  }
  function a2() {
    var t2;
    return null === (t2 = null == s2 ? void 0 : s2.getPage()) || void 0 === t2 ? void 0 : t2.slides[0];
  }
  const d2 = (t2) => {
    var e2;
    try {
      let o2 = JSON.parse(t2.data);
      if ("https://player.vimeo.com" === t2.origin) {
        if ("ready" === o2.event) for (let o3 of Array.from((null === (e2 = null == s2 ? void 0 : s2.getContainer()) || void 0 === e2 ? void 0 : e2.getElementsByClassName("f-iframe")) || [])) o3 instanceof HTMLIFrameElement && o3.contentWindow === t2.source && (o3.dataset.ready = "true");
      } else if (t2.origin.match(/^https:\/\/(www.)?youtube(-nocookie)?.com$/) && "onReady" === o2.event) {
        const t3 = document.getElementById(o2.id);
        t3 && (t3.dataset.ready = "true");
      }
    } catch (t3) {
    }
  };
  function m2(t2, e2) {
    const n2 = e2.src;
    if (!t$7(n2)) return;
    let l2 = e2.type;
    if (!l2 || "html5video" === l2) {
      const t3 = n2.match(/\.(mp4|mov|ogv|webm)((\?|#).*)?$/i);
      t3 && (l2 = "html5video", e2.html5videoFormat = e2.html5videoFormat || "video/" + ("ogv" === t3[1] ? "ogg" : t3[1]));
    }
    if (!l2 || "youtube" === l2) {
      const t3 = n2.match(/(youtube\.com|youtu\.be|youtube\-nocookie\.com)\/(?:watch\?(?:.*&)?v=|v\/|u\/|shorts\/|embed\/?)?(videoseries\?list=(?:.*)|[\w-]{11}|\?listType=(?:.*)&list=(?:.*))(?:.*)/i);
      if (t3) {
        const o2 = Object.assign(Object.assign({}, c2().youtube), e2.youtube || {}), s3 = `www.youtube${o2.nocookie ? "-nocookie" : ""}.com`, r3 = i$1(n2, o2), a3 = encodeURIComponent(t3[2]);
        e2.videoId = a3, e2.src = `https://${s3}/embed/${a3}?${r3}`, e2.thumb = e2.thumb || `https://i.ytimg.com/vi/${a3}/mqdefault.jpg`, l2 = "youtube";
      }
    }
    if (!l2 || "vimeo" === l2) {
      const t3 = n2.match(/^.+vimeo.com\/(?:\/)?(video\/)?([\d]+)((\/|\?h=)([a-z0-9]+))?(.*)?/);
      if (t3) {
        const o2 = Object.assign(Object.assign({}, c2().vimeo), e2.vimeo || {}), s3 = i$1(n2, o2), r3 = encodeURIComponent(t3[2]), a3 = t3[5] || "";
        e2.videoId = r3, e2.src = `https://player.vimeo.com/video/${r3}?${a3 ? `h=${a3}${s3 ? "&" : ""}` : ""}${s3}`, l2 = "vimeo";
      }
    }
    e2.type = l2;
  }
  function u2(e2, i2) {
    "html5video" === i2.type && (function(e3) {
      const i3 = e3.el, l2 = e3.src;
      if (!s2 || !i3 || !l2) return;
      const r3 = e3.html5videoTpl || c2().html5videoTpl, a3 = e3.html5videoFormat || c2().html5videoFormat;
      if (!r3) return;
      const d3 = e3.poster || (e3.thumb && t$7(e3.thumb) ? e3.thumb : ""), m3 = e$7(r3.replace(/\{\{src\}\}/gi, l2 + "").replace(/\{\{format\}\}/gi, a3 || "").replace(/\{\{poster\}\}/gi, d3 + ""));
      if (!m3) return;
      const u3 = document.createElement("div");
      s$7(u3, "f-html"), u3.append(m3), e3.contentEl = m3, e3.htmlEl = u3, s$7(i3, `has-${e3.type}`), i3.prepend(u3), v2(e3), s2.emit("contentReady", e3);
    })(i2), "youtube" !== i2.type && "vimeo" !== i2.type || (function(e3) {
      const o2 = e3.el, n2 = e3.src;
      if (!s2 || !o2 || !n2) return;
      const i3 = document.createElement("iframe");
      s$7(i3, "f-iframe"), i3.setAttribute("id", `f-iframe_${e3.videoId}`);
      for (const [t2, e4] of Object.entries(c2().iframeAttr || {})) i3.setAttribute(t2, e4);
      "youtube" === e3.type && (i3.onload = () => {
        var t2;
        1 === (null == s2 ? void 0 : s2.getState()) && (null === (t2 = i3.contentWindow) || void 0 === t2 || t2.postMessage(JSON.stringify({ event: "listening", id: i3.getAttribute("id") }), "*"));
      }), i3.onerror = () => {
        null == s2 || s2.showError(e3, "{{IFRAME_ERROR}}");
      };
      const l2 = document.createElement("div");
      s$7(l2, "f-html"), l2.append(i3), e3.contentEl = i3, e3.htmlEl = l2, s$7(o2, `has-html has-iframe has-${e3.type}`), i3.src = `${e3.src}`, o2.prepend(l2), v2(e3), s2.emit("contentReady", e3);
    })(i2);
  }
  function f2(t2, e2) {
    var o2, n2;
    "html5video" !== e2.type && "youtube" !== e2.type && "vimeo" !== e2.type || (null === (o2 = e2.contentEl) || void 0 === o2 || o2.remove(), e2.contentEl = void 0, null === (n2 = e2.htmlEl) || void 0 === n2 || n2.remove(), e2.htmlEl = void 0), e2.poller && clearTimeout(e2.poller);
  }
  function p2() {
    r2 = false;
  }
  function h2() {
    if (r2) return;
    r2 = true;
    const t2 = a2();
    (t2 && void 0 !== t2.autoplay ? t2.autoplay : c2().autoplay) && ((function() {
      var t3;
      const e2 = a2(), o2 = null == e2 ? void 0 : e2.el;
      if (o2 && "html5video" === (null == e2 ? void 0 : e2.type)) try {
        const t4 = o2.querySelector("video");
        if (t4) {
          const e3 = t4.play();
          void 0 !== e3 && e3.then(() => {
          }).catch((e4) => {
            t4.muted = true, t4.play();
          });
        }
      } catch (t4) {
      }
      const n2 = null == e2 ? void 0 : e2.htmlEl;
      n2 instanceof HTMLIFrameElement && (null === (t3 = n2.contentWindow) || void 0 === t3 || t3.postMessage('{"event":"command","func":"stopVideo","args":""}', "*"));
    })(), (function() {
      const t3 = a2(), e2 = null == t3 ? void 0 : t3.type;
      if (!(null == t3 ? void 0 : t3.el) || "youtube" !== e2 && "vimeo" !== e2) return;
      const o2 = () => {
        if (t3.contentEl && t3.contentEl instanceof HTMLIFrameElement && t3.contentEl.contentWindow) {
          let e3;
          if ("true" === t3.contentEl.dataset.ready) return e3 = "youtube" === t3.type ? { event: "command", func: "playVideo" } : { method: "play", value: "true" }, e3 && t3.contentEl.contentWindow.postMessage(JSON.stringify(e3), "*"), void (t3.poller = void 0);
          "youtube" === t3.type && (e3 = { event: "listening", id: t3.contentEl.getAttribute("id") }, t3.contentEl.contentWindow.postMessage(JSON.stringify(e3), "*"));
        }
        t3.poller = setTimeout(o2, 250);
      };
      o2();
    })());
  }
  function v2(t2) {
    const e2 = null == t2 ? void 0 : t2.htmlEl;
    if (t2 && e2 && ("html5video" === t2.type || "youtube" === t2.type || "vimeo" === t2.type)) {
      if (e2.style.aspectRatio = "", e2.style.width = "", e2.style.height = "", e2.style.maxWidth = "", e2.style.maxHeight = "", t2.width) {
        let o2 = `${t2.width}`;
        o2.match(/^\d+$/) && (o2 += "px"), e2.style.maxWidth = `${o2}`;
      }
      if (t2.height) {
        let o2 = `${t2.height}`;
        o2.match(/^\d+$/) && (o2 += "px"), e2.style.maxHeight = `${o2}`;
      }
      if (t2.aspectRatio) {
        const o2 = t2.aspectRatio.split("/"), n2 = parseFloat(o2[0].trim()), i2 = o2[1] ? parseFloat(o2[1].trim()) : 0, l2 = n2 && i2 ? n2 / i2 : n2;
        e2.offsetHeight;
        const s3 = e2.getBoundingClientRect(), r3 = l2 < (s3.width || 1) / (s3.height || 1);
        e2.style.aspectRatio = `${t2.aspectRatio}`, e2.style.width = r3 ? "auto" : "", e2.style.height = r3 ? "" : "auto";
      }
    }
  }
  function y2() {
    v2(a2());
  }
  return { init: function(t2) {
    s2 = t2, s2.on("addSlide", m2), s2.on("attachSlideEl", u2), s2.on("detachSlideEl", f2), s2.on("ready", h2), s2.on("change", p2), s2.on("settle", h2), s2.on("refresh", y2), window.addEventListener("message", d2);
  }, destroy: function() {
    null == s2 || s2.off("addSlide", m2), null == s2 || s2.off("attachSlideEl", u2), null == s2 || s2.off("detachSlideEl", f2), null == s2 || s2.off("ready", h2), null == s2 || s2.off("change", p2), null == s2 || s2.off("settle", h2), null == s2 || s2.off("refresh", y2), window.removeEventListener("message", d2), s2 = void 0;
  } };
};
const n$1 = { autoStart: false, btnTpl: '<button data-fullscreen-action="toggle" class="f-button" title="{{TOGGLE_FULLSCREEN}}"><svg><g><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></g><g><path d="M15 19v-2a2 2 0 0 1 2-2h2M15 5v2a2 2 0 0 0 2 2h2M5 15h2a2 2 0 0 1 2 2v2M5 9h2a2 2 0 0 0 2-2V5"/></g></svg></button>' }, t = "in-fullscreen-mode", l$1 = () => {
  let l2;
  function u2(t2) {
    const u3 = null == l2 ? void 0 : l2.getOptions().Fullscreen;
    let o3 = (t$5(u3) ? Object.assign(Object.assign({}, n$1), u3) : n$1)[t2];
    return o3 && "function" == typeof o3 && l2 ? o3(l2) : o3;
  }
  function o2() {
    var e2;
    null === (e2 = null == l2 ? void 0 : l2.getPlugins().Toolbar) || void 0 === e2 || e2.add("fullscreen", { tpl: u2("btnTpl") });
  }
  function c2() {
    if (u2("autoStart")) {
      const e2 = s2();
      e2 && a2(e2);
    }
  }
  function i2(e2, n2) {
    const t2 = n2.target;
    t2 && !n2.defaultPrevented && "toggle" === t2.dataset.fullscreenAction && d2();
  }
  function s2() {
    return u2("el") || (null == l2 ? void 0 : l2.getContainer()) || void 0;
  }
  function r2() {
    const e2 = document;
    return e2.fullscreenEnabled ? !!e2.fullscreenElement : !!e2.webkitFullscreenEnabled && !!e2.webkitFullscreenElement;
  }
  function a2(e2) {
    const n2 = document;
    let l3;
    return e2 || (e2 = n2.documentElement), n2.fullscreenEnabled ? l3 = e2.requestFullscreen() : n2.webkitFullscreenEnabled && (l3 = e2.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT)), l3 && l3.then(() => {
      e2.classList.add(t);
    }), l3;
  }
  function f2() {
    const e2 = document;
    let n2;
    return e2.fullscreenEnabled ? n2 = e2.fullscreenElement && e2.exitFullscreen() : e2.webkitFullscreenEnabled && (n2 = e2.webkitFullscreenElement && e2.webkitExitFullscreen()), n2 && n2.then(() => {
      var e3;
      null === (e3 = s2()) || void 0 === e3 || e3.classList.remove(t);
    }), n2;
  }
  function d2() {
    if (r2()) f2();
    else {
      const e2 = s2();
      e2 && a2(e2);
    }
  }
  return { init: function(e2) {
    l2 = e2, l2.on("initPlugins", o2), l2.on("ready", c2), l2.on("click", i2);
  }, destroy: function() {
    null == l2 || l2.off("initPlugins", o2), null == l2 || l2.off("ready", c2), null == l2 || l2.off("click", i2);
  }, exit: f2, inFullscreen: r2, request: a2, toggle: d2 };
};
let n, o$1, r = false, i = false, l = false, s = false;
const a = () => {
  const t2 = new URL(document.URL).hash, e2 = t2.slice(1).split("-"), n2 = e2[e2.length - 1], o2 = n2 && /^\+?\d+$/.test(n2) && parseInt(e2.pop() || "1", 10) || 1;
  return { urlHash: t2, urlSlug: e2.join("-"), urlIndex: o2 };
}, u = () => {
  const t2 = null == n ? void 0 : n.getInstance(), e2 = null == t2 ? void 0 : t2.getState();
  return !(!t2 || 0 !== e2 && 1 !== e2);
}, c = () => {
  if (!n) return;
  if (u()) return;
  const { urlSlug: t2, urlIndex: e2 } = a();
  if (!t2) return;
  let o2 = document.querySelector(`[data-slug="${t2}"]`);
  o2 && n.fromTriggerEl(o2), u() || (o2 = document.querySelectorAll(`[data-fancybox="${t2}"]`)[e2 - 1], o2 && n.fromTriggerEl(o2, { startIndex: e2 - 1 })), u() && o2 && !o2.closest("[inert]") && o2.scrollIntoView({ behavior: "instant", block: "center", inline: "center" });
}, d = (t2) => {
  const n2 = t2.getOptions().Hash, o2 = t2.getSlide();
  return o2 && (o2.slug || o2.fancybox || (t$5(n2) ? n2.slug : "")) || "";
}, g = (t2) => {
  var e2, n2;
  const o2 = d(t2), r2 = t2.getSlide();
  if (!r2 || !o2) return "";
  let i2 = parseInt(r2.index + "", 10) + 1, l2 = r2.slug ? `#${r2.slug}` : `#${o2}-${i2}`;
  return ((null === (n2 = null === (e2 = t2.getCarousel()) || void 0 === e2 ? void 0 : e2.getPages()) || void 0 === n2 ? void 0 : n2.length) || 0) < 2 && (l2 = `#${o2}`), l2;
}, f = () => {
  if (!n) return;
  if (l) return;
  const t2 = null == n ? void 0 : n.getInstance(), o2 = null == t2 ? void 0 : t2.getCarousel(), { urlSlug: r2, urlIndex: u2 } = a(), d2 = null == t2 ? void 0 : t2.getOptions().Hash;
  if (false !== d2) {
    if (t2 && 1 === t2.getState() && o2) {
      const n2 = o2.getSlides();
      for (const t3 of n2 || []) if (t3.slug === r2 || (t3.fancybox === r2 || t$5(d2) && d2.slug === r2) && t3.index === u2 - 1) return i = false, void o2.goTo(t3.index);
      s = true, t2.close(), s = false;
    }
    c();
  }
}, h = () => {
  n && (o$1 = setTimeout(() => {
    r = true, c(), r = false;
  }, 300), window.addEventListener("hashchange", f, false));
};
let w;
function v() {
  history.scrollRestoration && w && (history.scrollRestoration = w, w = void 0);
}
const m = () => {
  let t2, e2 = "";
  function u2() {
    var n2;
    if (!t2 || !t2.isTopMost() || false === t2.getOptions().Hash) return;
    if (r) {
      const e3 = t2.getOptions().sync;
      e3 && e3.goTo((null === (n2 = null == t2 ? void 0 : t2.getCarousel()) || void 0 === n2 ? void 0 : n2.getPageIndex()) || 0, { transition: false, tween: false });
    }
    const o2 = t2.getCarousel();
    if (!o2) return;
    if (!t2.getSlide()) return;
    const l2 = d(t2);
    if (!l2) return;
    const { urlHash: s2, urlSlug: u3 } = a(), f3 = g(t2);
    s2 !== f3 && (e2 = s2), history.scrollRestoration && !w && (w = history.scrollRestoration, history.scrollRestoration = "manual", window.addEventListener("beforeunload", v)), o2.on("change", c2);
    const h2 = l2 !== u3;
    try {
      window.history[h2 ? "pushState" : "replaceState"]({}, document.title, window.location.pathname + window.location.search + f3), h2 && (i = true);
    } catch (t3) {
    }
  }
  function c2() {
    if (!t2 || !t2.isTopMost() || false === t2.getOptions().Hash) return;
    if (!t2.getSlide()) return;
    if (!d(t2)) return;
    const e3 = g(t2);
    l = true;
    try {
      window.history.replaceState({}, document.title, window.location.pathname + window.location.search + e3);
    } catch (t3) {
    }
    l = false;
  }
  function f2() {
    var n2;
    if (!t2 || !t2.isTopMost() || false === t2.getOptions().Hash || s) return;
    if (d(t2)) {
      l = true;
      try {
        i && !(function() {
          if (window.parent === window) return false;
          try {
            var t3 = window.frameElement;
          } catch (e3) {
            t3 = null;
          }
          return null === t3 ? "data:" === location.protocol : t3.hasAttribute("sandbox");
        })() && "IFRAME" !== (null === (n2 = document.activeElement) || void 0 === n2 ? void 0 : n2.nodeName) ? window.history.back() : window.history.replaceState({}, document.title, window.location.pathname + window.location.search + e2);
      } catch (t3) {
      }
      l = false;
    }
  }
  return { init: function(e3) {
    clearTimeout(o$1), t2 = e3, t2.on("ready", u2), t2.on("close", f2);
  }, destroy: function() {
    null == t2 || t2.off("ready", u2), null == t2 || t2.off("close", f2);
    const e3 = null == t2 ? void 0 : t2.getCarousel();
    e3 && e3.off("change", c2), t2 = void 0, (null == n ? void 0 : n.getInstance()) || (v(), window.removeEventListener("beforeunload", v));
  } };
};
m.getInfoFromURL = a, m.startFromUrl = c, m.setup = function(e2) {
  n || (n = e2, e$1() && (/complete|interactive|loaded/.test(document.readyState) ? h() : document.addEventListener("DOMContentLoaded", h)));
};
const o = Object.assign(Object.assign({}, o$6), { CLOSE: "Close", NEXT: "Next", PREV: "Previous", MODAL: "You can close this modal content with the ESC key", ELEMENT_NOT_FOUND: "HTML Element Not Found", IFRAME_ERROR: "Error Loading Page", NO_CAPTION: "No Caption", TOGGLE_SIDEBAR: "Toggle sidebar" });
const A = '<button class="f-button" title="{{CLOSE}}" data-fancybox-close><svg tabindex="-1" width="24" height="24" viewBox="0 0 24 24"><path d="M19.286 4.714 4.714 19.286M4.714 4.714l14.572 14.572" /></svg></button>';
c$2().add("close", { tpl: A });
const k = (e2) => {
  e2.cancelable && e2.preventDefault();
};
const R = (e2 = null, t2 = "", n2) => {
  if (!e2 || !e2.parentElement || !t2) return void (n2 && n2());
  O(e2);
  const o2 = (i2) => {
    i2.target === e2 && e2.dataset.animationName && (e2.removeEventListener("animationend", o2), delete e2.dataset.animationName, n2 && n2(), e2.classList.remove(t2));
  };
  e2.dataset.animationName = t2, e2.addEventListener("animationend", o2), s$7(e2, t2);
}, O = (e2) => {
  e2 && e2.dispatchEvent(new CustomEvent("animationend", { bubbles: false, cancelable: true, currentTarget: e2 }));
};
var _;
!(function(e2) {
  e2[e2.Init = 0] = "Init", e2[e2.Ready = 1] = "Ready", e2[e2.Closing = 2] = "Closing", e2[e2.Destroyed = 3] = "Destroyed";
})(_ || (_ = {}));
const I = { ajax: null, backdropClick: "close", Carousel: {}, closeButton: "auto", closeButtonTpl: A, closeExisting: false, delegateEl: void 0, dragToClose: true, fadeEffect: true, groupAll: false, groupAttr: "data-fancybox", hideClass: "f-fadeOut", hideScrollbar: true, id: void 0, idle: false, keyboard: { Escape: "close", Delete: "close", Backspace: "close", PageUp: "next", PageDown: "prev", ArrowUp: "prev", ArrowDown: "next", ArrowRight: "next", ArrowLeft: "prev" }, l10n: o, mainClass: "", mainStyle: {}, mainTpl: '<dialog class="fancybox__dialog">\n    <div class="fancybox__container" tabindex="0" aria-label="{{MODAL}}">\n      <div class="fancybox__backdrop"></div>\n      <div class="fancybox__carousel"></div>\n    </div>\n  </dialog>', modal: true, on: {}, parentEl: void 0, placeFocusBack: true, showClass: "f-zoomInUp", startIndex: 0, sync: void 0, theme: "dark", triggerEl: void 0, triggerEvent: void 0, zoomEffect: true }, z = /* @__PURE__ */ new Map();
let H = 0;
const B = "with-fancybox", D = () => {
  let r2, C, M2, A2, D2, q2, N2, V = _.Init, W = Object.assign({}, I), $ = -1, K = {}, U = [], X = false, G = true, Y = 0;
  function Z(e2, ...t2) {
    let n2 = W[e2];
    return n2 && "function" == typeof n2 ? n2(Re, ...t2) : n2;
  }
  function J(e2, t2 = []) {
    const n2 = Z("l10n") || {};
    e2 = String(e2).replace(/\{\{(\w+)\}\}/g, (e3, t3) => n2[t3] || e3);
    for (let n3 = 0; n3 < t2.length; n3++) e2 = e2.split(t2[n3][0]).join(t2[n3][1]);
    return e2 = e2.replace(/\{\{(.*?)\}\}/g, (e3, t3) => t3);
  }
  const Q = /* @__PURE__ */ new Map();
  function ee(e2, ...t2) {
    const n2 = [...Q.get(e2) || []];
    for (const [t3, o2] of Object.entries(W.on || {})) (t3 === e2 || t3.split(" ").indexOf(e2) > -1) && n2.push(o2);
    for (const e3 of n2) e3 && "function" == typeof e3 && e3(Re, ...t2);
    "*" !== e2 && ee("*", e2, ...t2);
  }
  function te() {
    s$6(C, "is-revealing");
    try {
      if (document.activeElement === r2) {
        ((null == C ? void 0 : C.querySelector("[autofocus]")) || C).focus();
      }
    } catch (e2) {
    }
  }
  function ne(e2, n2) {
    var o2;
    ve(n2), de(), null === (o2 = n2.el) || void 0 === o2 || o2.addEventListener("click", ie), "inline" !== n2.type && "clone" !== n2.type || (function(e3) {
      if (!A2 || !e3 || !e3.el) return;
      let n3 = null;
      if (t$7(e3.src)) {
        const t2 = e3.src.split("#", 2).pop();
        n3 = t2 ? document.getElementById(t2) : null;
      }
      if (n3) {
        if (s$7(n3, "f-html"), "clone" === e3.type || n3.closest(".fancybox__carousel")) {
          n3 = n3.cloneNode(true);
          const t2 = n3.dataset.animationName;
          t2 && (n3.classList.remove(t2), delete n3.dataset.animationName);
          let o3 = n3.getAttribute("id");
          o3 = o3 ? `${o3}--clone` : `clone-${$}-${e3.index}`, n3.setAttribute("id", o3);
        } else if (n3.parentNode) {
          const t2 = document.createElement("div");
          t2.inert = true, n3.parentNode.insertBefore(t2, n3), e3.placeholderEl = t2;
        }
        e3.htmlEl = n3, s$7(e3.el, "has-html"), e3.el.prepend(n3), n3.classList.remove("hidden"), "none" === n3.style.display && (n3.style.display = ""), "none" === getComputedStyle(n3).getPropertyValue("display") && (n3.style.display = n3.dataset.display || "flex"), null == A2 || A2.emit("contentReady", e3);
      } else null == A2 || A2.showError(e3, "{{ELEMENT_NOT_FOUND}}");
    })(n2), "ajax" === n2.type && (function(e3) {
      const t2 = e3.el;
      if (!t2) return;
      if (e3.htmlEl || e3.xhr) return;
      null == A2 || A2.showLoading(e3), e3.state = 0;
      const n3 = new XMLHttpRequest();
      n3.onreadystatechange = function() {
        if (n3.readyState === XMLHttpRequest.DONE && V === _.Ready) if (null == A2 || A2.hideLoading(e3), e3.state = 1, 200 === n3.status) {
          let o4 = n3.responseText + "", i2 = null, s2 = null;
          if (e3.filter) {
            const t3 = document.createElement("div");
            t3.innerHTML = o4, s2 = t3.querySelector(e3.filter + "");
          }
          s2 && s2 instanceof HTMLElement ? i2 = s2 : (i2 = document.createElement("div"), i2.innerHTML = o4), i2.classList.add("f-html"), e3.htmlEl = i2, t2.classList.add("has-html"), t2.classList.add("has-ajax"), t2.prepend(i2), null == A2 || A2.emit("contentReady", e3);
        } else null == A2 || A2.showError(e3);
      };
      const o3 = Z("ajax") || null;
      n3.open(o3 ? "POST" : "GET", e3.src + ""), n3.setRequestHeader("Content-Type", "application/x-www-form-urlencoded"), n3.setRequestHeader("X-Requested-With", "XMLHttpRequest"), n3.send(o3), e3.xhr = n3;
    })(n2);
  }
  function oe(e2, t2) {
    var n2;
    ye(t2), null === (n2 = t2.el) || void 0 === n2 || n2.removeEventListener("click", ie), "inline" !== t2.type && "clone" !== t2.type || (function(e3) {
      const t3 = e3.htmlEl, n3 = e3.placeholderEl;
      t3 && ("none" !== getComputedStyle(t3).getPropertyValue("display") && (t3.style.display = "none"), t3.offsetHeight);
      n3 && (t3 && n3.parentNode && n3.parentNode.insertBefore(t3, n3), n3.remove());
      e3.htmlEl = void 0, e3.placeholderEl = void 0;
    })(t2), t2.xhr && (t2.xhr.abort(), t2.xhr = void 0);
  }
  function ie(e2) {
    if (!be()) return;
    if (V !== _.Ready) return k(e2), void e2.stopPropagation();
    if (e2.defaultPrevented) return;
    if (!f$1.isClickAllowed()) return;
    const t2 = e2.composedPath()[0];
    t2.closest(".fancybox__carousel") && t2.classList.contains("fancybox__slide") && fe(e2);
  }
  function se() {
    G = false, C && A2 && C.classList.remove("is-revealing"), de();
    const e2 = Z("sync");
    if (A2 && e2) {
      const t2 = e2.getPageIndex(A2.getPageIndex()) || 0;
      e2.goTo(t2, { transition: false, tween: false });
    }
  }
  function le() {
    var e2;
    !(function() {
      const e3 = null == A2 ? void 0 : A2.getViewport();
      if (!Z("dragToClose") || !A2 || !e3) return;
      if (D2 = f$1(e3).init(), !D2) return;
      let t3 = false, n2 = 0, o2 = 0, s2 = {}, l2 = 1;
      function r3() {
        var e4, t4;
        null == q2 || q2.spring({ clamp: true, mass: 1, tension: 0 === o2 ? 140 : 960, friction: 17, restDelta: 0.1, restSpeed: 0.1, maxSpeed: 1 / 0 }).from({ y: n2 }).to({ y: o2 }).start();
        const i2 = (null === (e4 = null == A2 ? void 0 : A2.getViewport()) || void 0 === e4 ? void 0 : e4.getBoundingClientRect().height) || 0, s3 = null === (t4 = Ee()) || void 0 === t4 ? void 0 : t4.panzoomRef;
        if (i2 && s3) if (0 === o2) s3.execute(v$2.Reset);
        else {
          const e5 = t$3(Math.abs(n2), 0, 0.33 * i2, l2, 0.77 * l2, false);
          s3.execute(v$2.ZoomTo, { scale: e5 });
        }
      }
      const c2 = (e4) => {
        var t4;
        const n3 = e4.srcEvent, o3 = n3.target;
        return A2 && !(e$4(n3) && (null === (t4 = n3.touches) || void 0 === t4 ? void 0 : t4.length) > 1) && o3 && !n$7(o3);
      };
      q2 = c$4().on("step", (t4) => {
        if (C && e3 && V === _.Ready) {
          const o3 = e3.getBoundingClientRect().height;
          n2 = Math.min(o3, Math.max(-1 * o3, t4.y));
          const i2 = t$3(Math.abs(n2), 0, 0.65 * o3, 1, 0.2, true);
          C.style.setProperty("--f-drag-opacity", i2 + ""), C.style.setProperty("--f-drag-offset", n2 + "px");
        }
      }), D2.on("start", function() {
        t3 || (null == q2 || q2.pause(), o2 = n2);
      }).on("panstart", (e4) => {
        var n3, o3;
        if (!t3 && c2(e4) && "y" === e4.axis) {
          k(e4.srcEvent), t3 = true, Ce(), null === (n3 = null == A2 ? void 0 : A2.getViewport()) || void 0 === n3 || n3.classList.add("is-dragging");
          const i2 = null === (o3 = Ee()) || void 0 === o3 ? void 0 : o3.panzoomRef;
          if (i2) {
            l2 = i2.getTransform().scale || 1;
            const e5 = i2.getOptions();
            s2 = Object.assign({}, e5), e5.bounds = false, e5.gestures = false;
          }
        } else t3 = false;
      }).on("pan", function(e4) {
        t3 && c2(e4) && (k(e4.srcEvent), e4.srcEvent.stopPropagation(), "y" === e4.axis && (o2 += e4.deltaY, r3()));
      }).on("end", (e4) => {
        var i2, l3, a2;
        if (null === (i2 = null == A2 ? void 0 : A2.getViewport()) || void 0 === i2 || i2.classList.remove("is-dragging"), t3) {
          const t4 = null === (l3 = Ee()) || void 0 === l3 ? void 0 : l3.panzoomRef;
          if (t4) {
            null === (a2 = t4.getTween()) || void 0 === a2 || a2.end();
            const e5 = t4.getOptions();
            e5.bounds = s2.bounds || false, e5.gestures = s2.gestures || false;
          }
          c2(e4) && "y" === e4.axis && (Math.abs(e4.velocityY) > 5 || Math.abs(n2) > 50) && Me(e4.srcEvent, "f-throwOut" + (e4.velocityY > 0 ? "Down" : "Up"));
        }
        t3 = false, V === _.Ready && 0 !== n2 && (o2 = 0, r3());
      });
    })(), document.body.addEventListener("click", pe), document.body.addEventListener("keydown", ge, { passive: false, capture: true }), de(), je();
    const t2 = Z("sync");
    A2 && t2 && (null === (e2 = t2.getTween()) || void 0 === e2 || e2.start()), he(Ee());
  }
  function re() {
    (null == A2 ? void 0 : A2.canGoNext()) ? je() : Te();
  }
  function ae(e2, t2) {
    ve(t2);
  }
  function ce(e2, t2) {
    ve(t2), he(t2);
  }
  function ue() {
    var e2;
    const t2 = null == A2 ? void 0 : A2.getPlugins().Thumbs;
    s$5(C, "has-thumbs", (null == t2 ? void 0 : t2.isEnabled()) || false), s$5(C, "has-vertical-thumbs", !!t2 && ("scrollable" === t2.getType() || true === (null === (e2 = t2.getCarousel()) || void 0 === e2 ? void 0 : e2.isVertical())));
  }
  function de() {
    if (C) {
      const e2 = (null == A2 ? void 0 : A2.getPages()) || [], t2 = (null == A2 ? void 0 : A2.getPageIndex()) || 0;
      for (const e3 of C.querySelectorAll("[data-fancybox-index]")) e3.innerHTML = t2 + "";
      for (const e3 of C.querySelectorAll("[data-fancybox-page]")) e3.innerHTML = t2 + 1 + "";
      for (const t3 of C.querySelectorAll("[data-fancybox-pages]")) t3.innerHTML = e2.length + "";
    }
  }
  function fe(e2) {
    if (!!e2.composedPath()[0].closest("[data-fancybox-close]")) return void Me(e2);
    if (ee("backdropClick", e2), e2.defaultPrevented) return;
    Z("backdropClick") && Me(e2);
  }
  function me() {
    Pe();
  }
  function ge(e2) {
    if (!be()) return;
    if (V !== _.Ready) return;
    const t2 = e2.key, o2 = Z("keyboard");
    if (!o2) return;
    if (e2.ctrlKey || e2.altKey || e2.shiftKey) return;
    const i2 = e2.composedPath()[0];
    if (!n$8(i2)) return;
    if ("Escape" !== t2 && ((e3) => {
      const t3 = ["input", "textarea", "select", "option", "video", "iframe", "[contenteditable]", "[data-selectable]", "[data-draggable]"].join(",");
      return e3.matches(t3) || e3.closest(t3);
    })(i2)) return;
    if (ee("keydown", e2), e2.defaultPrevented) return;
    const s2 = o2[t2];
    if (s2) switch (s2) {
      case "close":
        Me(e2);
        break;
      case "next":
        k(e2), null == A2 || A2.next();
        break;
      case "prev":
        k(e2), null == A2 || A2.prev();
    }
  }
  function pe(e2) {
    if (!be()) return;
    if (V !== _.Ready) return;
    if (Pe(), e2.defaultPrevented) return;
    const t2 = e2.composedPath()[0], n2 = !!t2.closest("[data-fancybox-close]"), o2 = t2.classList.contains("fancybox__backdrop");
    (n2 || o2) && fe(e2);
  }
  function ve(e2) {
    var t2;
    const { el: n2, htmlEl: i2, panzoomRef: s2, closeButtonEl: l2 } = e2, r3 = s2 ? s2.getWrapper() : i2;
    if (!n2 || !n2.parentElement || !r3) return;
    let a2 = Z("closeButton");
    if ("auto" === a2 && (a2 = true !== (null === (t2 = null == A2 ? void 0 : A2.getPlugins().Toolbar) || void 0 === t2 ? void 0 : t2.isEnabled())), a2) {
      if (!l2) {
        const t3 = e$7(J(Z("closeButtonTpl")));
        t3 && (s$7(t3, "is-close-button"), e2.closeButtonEl = r3.insertAdjacentElement("afterbegin", t3), s$7(n2, "has-close-btn"));
      }
    } else ye(e2);
  }
  function ye(e2) {
    e2.closeButtonEl && (e2.closeButtonEl.remove(), e2.closeButtonEl = void 0), s$6(e2.el, "has-close-btn");
  }
  function he(e2) {
    if (!(G && A2 && 1 === A2.getState() && e2 && e2.index === A2.getOptions().initialPage && e2.el && e2.el.parentElement)) return;
    if (void 0 !== e2.state && 1 !== e2.state) return;
    G = false;
    const t2 = e2.panzoomRef, n2 = null == t2 ? void 0 : t2.getTween(), o2 = Z("zoomEffect") && n2 ? we(e2) : void 0;
    if (t2 && n2 && o2) {
      const { x: e3, y: i3, scale: s2 } = t2.getStartPosition();
      return void n2.spring({ tension: 215, friction: 25, restDelta: 1e-3, restSpeed: 1e-3, maxSpeed: 1 / 0 }).from(o2).to({ x: e3, y: i3, scale: s2 }).start();
    }
    const i2 = (null == t2 ? void 0 : t2.getContent()) || e2.htmlEl;
    i2 && R(i2, Z("showClass", e2));
  }
  function be() {
    var e2;
    return (null === (e2 = F.getInstance()) || void 0 === e2 ? void 0 : e2.getId()) === $;
  }
  function Ee() {
    var e2;
    return null === (e2 = null == A2 ? void 0 : A2.getPage()) || void 0 === e2 ? void 0 : e2.slides[0];
  }
  function xe() {
    const e2 = Ee();
    return e2 ? e2.triggerEl || Z("triggerEl") : void 0;
  }
  function we(e2) {
    var t2, n2;
    const o2 = e2.thumbEl;
    if (!o2 || !((e3) => {
      const t3 = e3.getBoundingClientRect(), n3 = e3.closest("[style]"), o3 = null == n3 ? void 0 : n3.parentElement;
      if (n3 && n3.style.transform && o3) {
        const e4 = o3.getBoundingClientRect();
        if (t3.left < e4.left || t3.left > e4.left + e4.width - t3.width) return false;
        if (t3.top < e4.top || t3.top > e4.top + e4.height - t3.height) return false;
      }
      const i3 = Math.max(document.documentElement.clientHeight, window.innerHeight), s3 = Math.max(document.documentElement.clientWidth, window.innerWidth);
      return !(t3.bottom < 0 || t3.top - i3 >= 0 || t3.right < 0 || t3.left - s3 >= 0);
    })(o2)) return;
    const i2 = null === (n2 = null === (t2 = e2.panzoomRef) || void 0 === t2 ? void 0 : t2.getWrapper()) || void 0 === n2 ? void 0 : n2.getBoundingClientRect(), s2 = null == i2 ? void 0 : i2.width, l2 = null == i2 ? void 0 : i2.height;
    if (!s2 || !l2) return;
    const r3 = o2.getBoundingClientRect();
    let a2 = r3.width, c2 = r3.height, u2 = r3.left, d2 = r3.top;
    if (!r3 || !a2 || !c2) return;
    if (o2 instanceof HTMLImageElement) {
      const e3 = window.getComputedStyle(o2).getPropertyValue("object-fit");
      if ("contain" === e3 || "scale-down" === e3) {
        const { width: t3, height: n3 } = ((e4, t4, n4, o3, i3 = "contain") => {
          if ("contain" === i3 || e4 > n4 || t4 > o3) {
            const i4 = n4 / e4, s3 = o3 / t4, l3 = Math.min(i4, s3);
            e4 *= l3, t4 *= l3;
          }
          return { width: e4, height: t4 };
        })(o2.naturalWidth, o2.naturalHeight, a2, c2, e3);
        u2 += 0.5 * (a2 - t3), d2 += 0.5 * (c2 - n3), a2 = t3, c2 = n3;
      }
    }
    if (Math.abs(s2 / l2 - a2 / c2) > 0.1) return;
    return { x: u2 + 0.5 * a2 - (i2.left + 0.5 * s2), y: d2 + 0.5 * c2 - (i2.top + 0.5 * l2), scale: a2 / s2 };
  }
  function Le() {
    N2 && clearTimeout(N2), N2 = void 0, document.removeEventListener("mousemove", me);
  }
  function je() {
    if (X) return;
    if (N2) return;
    const e2 = Z("idle");
    e2 && (N2 = setTimeout(Se, e2));
  }
  function Se() {
    C && (Le(), s$7(C, "is-idle"), document.addEventListener("mousemove", me), X = true);
  }
  function Pe() {
    X && (Te(), je());
  }
  function Te() {
    Le(), null == C || C.classList.remove("is-idle"), X = false;
  }
  function Ce() {
    const e2 = xe();
    var t2;
    !e2 || (t2 = e2.getBoundingClientRect()).bottom > 0 && t2.right > 0 && t2.left < (window.innerWidth || document.documentElement.clientWidth) && t2.top < (window.innerHeight || document.documentElement.clientHeight) || e2.closest("[inert]") || e2.scrollIntoView({ behavior: "instant", block: "center", inline: "center" });
  }
  function Me(e2, t2) {
    var n2, o2, i2, s2, r3;
    if (V === _.Closing || V === _.Destroyed) return;
    const a2 = new Event("shouldClose", { bubbles: true, cancelable: true });
    if (ee("shouldClose", a2, e2), a2.defaultPrevented) return;
    if (Le(), e2) {
      if (e2.defaultPrevented) return;
      k(e2), e2.stopPropagation(), e2.stopImmediatePropagation();
    }
    if (V = _.Closing, null == q2 || q2.pause(), null == D2 || D2.destroy(), A2) {
      null === (n2 = A2.getGestures()) || void 0 === n2 || n2.destroy(), null === (o2 = A2.getTween()) || void 0 === o2 || o2.pause();
      for (const e3 of A2.getSlides()) {
        const t3 = e3.panzoomRef;
        t3 && (r$3(t3.getOptions(), { clickAction: false, dblClickAction: false, wheelAction: false, bounds: false, minScale: 0, maxScale: 1 / 0 }), null === (i2 = t3.getGestures()) || void 0 === i2 || i2.destroy(), null === (s2 = t3.getTween()) || void 0 === s2 || s2.pause());
      }
    }
    const c2 = null == A2 ? void 0 : A2.getPlugins();
    null === (r3 = null == c2 ? void 0 : c2.Autoplay) || void 0 === r3 || r3.stop();
    const u2 = null == c2 ? void 0 : c2.Fullscreen;
    u2 && u2.inFullscreen() ? Promise.resolve(u2.exit()).then(() => {
      setTimeout(() => {
        Ae(e2, t2);
      }, 150);
    }) : Ae(e2, t2);
  }
  function Ae(e2, t2) {
    var n2, o2;
    if (V !== _.Closing) return;
    ee("close", e2), G = false, document.body.removeEventListener("click", pe), document.body.removeEventListener("keydown", ge, { passive: false, capture: true }), Z("placeFocusBack") && Ce();
    const i2 = document.activeElement;
    i2 && (null == r2 ? void 0 : r2.contains(i2)) && i2.blur(), Z("fadeEffect") && (null == C || C.classList.remove("is-ready"), null == C || C.classList.add("is-hiding")), null == C || C.classList.add("is-closing");
    const s2 = Ee(), l2 = null == s2 ? void 0 : s2.el, a2 = null == s2 ? void 0 : s2.panzoomRef, c2 = null === (n2 = null == s2 ? void 0 : s2.panzoomRef) || void 0 === n2 ? void 0 : n2.getTween(), u2 = t2 || Z("hideClass");
    let d2 = false, m2 = false;
    if (A2 && s2 && l2 && a2 && c2) {
      let e3;
      if (Z("zoomEffect") && 1 === s2.state && (e3 = we(s2)), e3) {
        d2 = true;
        const t3 = () => {
          e3 = we(s2), e3 ? c2.to(Object.assign(Object.assign({}, y$1), e3)) : ke();
        };
        a2.on("refresh", () => {
          t3();
        }), c2.easing(c$4.Easings.EaseOut).duration(350).from(Object.assign({}, a2.getTransform())).to(Object.assign(Object.assign({}, y$1), e3)).start(), (null == l2 ? void 0 : l2.getAnimations()) && (l2.style.animationPlayState = "paused", requestAnimationFrame(() => {
          t3();
        }));
      }
    }
    const g2 = (null == s2 ? void 0 : s2.htmlEl) || (null === (o2 = null == s2 ? void 0 : s2.panzoomRef) || void 0 === o2 ? void 0 : o2.getWrapper());
    g2 && O(g2), !d2 && u2 && g2 && (m2 = true, R(g2, u2, () => {
      ke();
    })), d2 || m2 ? setTimeout(() => {
      ke();
    }, 350) : ke();
  }
  function ke() {
    var e2, t2, n2, o2, i2;
    if (V === _.Destroyed) return;
    V = _.Destroyed;
    const l2 = xe();
    ee("destroy"), null === (t2 = null === (e2 = Z("sync")) || void 0 === e2 ? void 0 : e2.getPlugins().Autoplay) || void 0 === t2 || t2.resume(), null === (o2 = null === (n2 = Z("sync")) || void 0 === n2 ? void 0 : n2.getPlugins().Autoscroll) || void 0 === o2 || o2.resume(), r2 instanceof HTMLDialogElement && r2.close(), null === (i2 = null == A2 ? void 0 : A2.getContainer()) || void 0 === i2 || i2.classList.remove("is-idle"), null == A2 || A2.destroy();
    for (const e3 of Object.values(K)) null == e3 || e3.destroy();
    if (K = {}, null == r2 || r2.remove(), r2 = void 0, C = void 0, A2 = void 0, z.delete($), !z.size && (t$2(false), document.documentElement.classList.remove(B), Z("placeFocusBack") && l2 && !l2.closest("[inert]"))) try {
      null == l2 || l2.focus({ preventScroll: true });
    } catch (e3) {
    }
  }
  const Re = { close: Me, destroy: ke, getCarousel: function() {
    return A2;
  }, getContainer: function() {
    return C;
  }, getId: function() {
    return $;
  }, getOptions: function() {
    return W;
  }, getPlugins: function() {
    return K;
  }, getSlide: function() {
    return Ee();
  }, getState: function() {
    return V;
  }, init: function(t2 = [], n2 = {}) {
    V !== _.Init && (Re.destroy(), V = _.Init), W = r$3({}, I, n2), $ = Z("id") || "fancybox-" + ++H;
    const a2 = z.get($);
    if (a2 && a2.destroy(), z.set($, Re), ee("init"), (function() {
      for (const [e2, t3] of Object.entries(Object.assign(Object.assign({}, F.Plugins), W.plugins || {}))) if (e2 && !K[e2] && t3 instanceof Function) {
        const n3 = t3();
        n3.init(Re), K[e2] = n3;
      }
      ee("initPlugins");
    })(), (function(e2 = []) {
      ee("initSlides", e2), U = [...e2];
    })(t2), (function() {
      const t3 = Z("parentEl") || document.body;
      if (!(t3 && t3 instanceof HTMLElement)) return;
      const n3 = J(Z("mainTpl") || "");
      if (r2 = e$7(n3) || void 0, !r2) return;
      if (C = r2.querySelector(".fancybox__container"), !(C && C instanceof HTMLElement)) return;
      const l2 = Z("mainClass");
      l2 && s$7(C, l2);
      const a3 = Z("mainStyle");
      if (a3 && t$5(a3)) for (const [e2, t4] of Object.entries(a3)) C.style.setProperty(e2, t4);
      const u2 = Z("theme"), d2 = "auto" === u2 ? window.matchMedia("(prefers-color-scheme:light)").matches : "light" === u2;
      C.setAttribute("theme", d2 ? "light" : "dark"), r2.setAttribute("id", `${$}`), r2.addEventListener("keydown", (e2) => {
        "Escape" === e2.key && k(e2);
      }), r2.addEventListener("wheel", (e2) => {
        const t4 = e2.target;
        let n4 = Z("wheel", e2);
        t4.closest(".f-thumbs") && (n4 = "slide");
        const o2 = "slide" === n4, s2 = [-e2.deltaX || 0, -e2.deltaY || 0, -e2.detail || 0].reduce(function(e3, t5) {
          return Math.abs(t5) > Math.abs(e3) ? t5 : e3;
        }), l3 = Math.max(-1, Math.min(1, s2)), r3 = Date.now();
        Y && r3 - Y < 300 ? o2 && k(e2) : (Y = r3, ee("wheel", e2, l3), e2.defaultPrevented || ("close" === n4 ? Me(e2) : "slide" === n4 && A2 && !n$7(t4) && (k(e2), A2[l3 > 0 ? "prev" : "next"]())));
      }, { capture: true, passive: false }), r2.addEventListener("cancel", (e2) => {
        Me(e2);
      }), t3.append(r2), 1 === z.size && (Z("hideScrollbar") && t$2(true), document.documentElement.classList.add(B));
      ee("initLayout"), r2 instanceof HTMLDialogElement && (Z("modal") ? r2.showModal() : r2.show());
    })(), (function() {
      if (M2 = (null == r2 ? void 0 : r2.querySelector(".fancybox__carousel")) || void 0, !M2) return;
      M2.fancybox = Re;
      const e2 = r$3({}, { Autoplay: { autoStart: false, pauseOnHover: false, progressbarParentEl: (e3) => {
        const t3 = e3.getContainer();
        return (null == t3 ? void 0 : t3.querySelector(".f-carousel__toolbar [data-autoplay-action]")) || t3;
      } }, Fullscreen: { el: C }, Toolbar: { absolute: true, items: { counter: { tpl: '<div class="f-counter"><span data-fancybox-page></span>/<span data-fancybox-pages></span></div>' } }, display: { left: ["counter"], right: ["toggleFull", "autoplay", "fullscreen", "thumbs", "close"] } }, Video: { autoplay: true }, Thumbs: { minCount: 2, Carousel: { classes: { container: "fancybox__thumbs" } } }, classes: { container: "fancybox__carousel", viewport: "fancybox__viewport", slide: "fancybox__slide" }, spinnerTpl: '<div class="f-spinner" data-fancybox-close></div>', dragFree: false, slidesPerPage: 1, plugins: { Sync: i$4, Arrows: l$4, Lazyload: i$3, Zoomable: s$4, Html: l$3, Video: s$1, Autoplay: o$3, Fullscreen: l$1, Thumbs: c$1, Toolbar: c$2 } }, Z("Carousel") || {}, { slides: U, enabled: true, initialPage: Z("startIndex") || 0, l10n: Z("l10n") });
      A2 = E(M2, e2), ee("initCarousel", A2), A2.on("*", (e3, t3, ...n3) => {
        ee(`Carousel.${t3}`, e3, ...n3);
      }), A2.on("attachSlideEl", ne), A2.on("detachSlideEl", oe), A2.on("contentLoading", ae), A2.on("contentReady", ce), A2.on("ready", le), A2.on("change", se), A2.on("settle", re), A2.on("thumbs:ready", ue), A2.on("thumbs:destroy", ue), A2.init();
    })(), r2 && C) {
      if (Z("closeExisting")) for (const [e2, t3] of z.entries()) e2 !== $ && t3.close();
      Z("fadeEffect") ? (setTimeout(() => {
        te();
      }, 500), s$7(C, "is-revealing")) : te(), C.classList.add("is-ready"), V = _.Ready, ee("ready");
    }
  }, isCurrentSlide: function(e2) {
    const t2 = Ee();
    return !(!e2 || !t2) && t2.index === e2.index;
  }, isTopMost: function() {
    return be();
  }, localize: J, off: function(e2, t2) {
    return Q.has(e2) && Q.set(e2, Q.get(e2).filter((e3) => e3 !== t2)), Re;
  }, on: function(e2, t2) {
    return Q.set(e2, [...Q.get(e2) || [], t2]), Re;
  }, toggleIdle(e2) {
    (X || true === e2) && Se(), X && false !== e2 || Te();
  } };
  return Re;
};
function q() {
  for (const e2 of Object.values(F.Plugins)) {
    const t2 = e2.setup;
    "function" == typeof t2 && t2(F);
  }
}
function N(e2, t2 = {}) {
  var n2, o2, i2;
  if (!(e2 && e2 instanceof Element)) return;
  let s2, r2, a2, c2, u2 = {};
  for (const [t3, n3] of F.openers) if (t3.contains(e2)) for (const [o3, i3] of n3) {
    let n4;
    if (o3) {
      for (const i4 of t3.querySelectorAll(o3)) if (i4.contains(e2)) {
        n4 = i4;
        break;
      }
      if (!n4) continue;
    }
    for (const [o4, d3] of i3) {
      let i4 = null;
      try {
        i4 = e2.closest(o4);
      } catch (e3) {
      }
      i4 && (r2 = t3, a2 = n4, s2 = i4, c2 = o4, r$3(u2, d3 || {}));
    }
  }
  if (!r2 || !c2 || !s2) return;
  const d2 = r$3({}, I, t2, u2, { triggerEl: s2 });
  let f2 = [].slice.call((a2 || r2).querySelectorAll(c2));
  const m2 = s2.closest(".f-carousel"), g2 = null == m2 ? void 0 : m2.carousel;
  if (g2 && (!a2 || !m2.contains(a2))) {
    const e3 = [];
    for (const t3 of null == g2 ? void 0 : g2.getSlides()) {
      const n3 = t3.el;
      n3 && (n3.matches(c2) ? e3.push(n3) : e3.push(...[].slice.call(n3.querySelectorAll(c2))));
    }
    e3.length && (f2 = [...e3], null === (n2 = g2.getPlugins().Autoplay) || void 0 === n2 || n2.pause(), null === (o2 = g2.getPlugins().Autoscroll) || void 0 === o2 || o2.pause(), d2.sync = g2);
  }
  if (false === d2.groupAll) {
    const e3 = d2.groupAttr, t3 = e3 && s2 ? s2.getAttribute(`${e3}`) : "";
    f2 = e3 && t3 ? f2.filter((n3) => n3.getAttribute(`${e3}`) === t3) : [s2];
  }
  if (!f2.length) return;
  null === (i2 = d2.triggerEvent) || void 0 === i2 || i2.preventDefault();
  const p2 = F.getInstance(), v2 = null == p2 ? void 0 : p2.getState();
  if (p2 && (v2 === _.Init || v2 === _.Ready)) {
    const e3 = p2.getOptions().triggerEl;
    if (e3 && f2.indexOf(e3) > -1) return;
  }
  return Object.assign({}, d2.Carousel || {}).rtl && (f2 = f2.reverse()), s2 && void 0 === t2.startIndex && (d2.startIndex = f2.indexOf(s2)), F.fromNodes(f2, d2);
}
const F = { Plugins: { Hash: m }, version: "6.1.13", openers: /* @__PURE__ */ new Map(), bind: function(e2, n2, o2, i2) {
  if (!e$1()) return;
  let s2 = document.body, l2 = null, a2 = "[data-fancybox]", c2 = {};
  e2 instanceof Element && (s2 = e2), t$7(e2) && t$7(n2) ? (l2 = e2, a2 = n2) : t$7(n2) && t$7(o2) ? (l2 = n2, a2 = o2) : t$7(n2) ? a2 = n2 : t$7(e2) && (a2 = e2), "object" == typeof n2 && (c2 = n2 || {}), "object" == typeof o2 && (c2 = o2 || {}), "object" == typeof i2 && (c2 = i2 || {}), (function(e3, t2, n3, o3 = {}) {
    if (!(e3 && e3 instanceof Element && n3)) return;
    const i3 = F.openers.get(e3) || /* @__PURE__ */ new Map(), s3 = i3.get(t2) || /* @__PURE__ */ new Map();
    s3.set(n3, o3), i3.set(t2, s3), F.openers.set(e3, i3), 1 === i3.size && e3.addEventListener("click", F.fromEvent), q();
  })(s2, l2, a2, c2);
}, close: function(e2 = true, ...t2) {
  if (e2) for (const e3 of z.values()) e3.close(...t2);
  else {
    const e3 = F.getInstance();
    e3 && e3.close(...t2);
  }
}, destroy: function() {
  let e2;
  for (; e2 = F.getInstance(); ) e2.destroy();
  for (const e3 of F.openers.keys()) e3.removeEventListener("click", F.fromEvent);
  F.openers.clear();
}, fromEvent: function(e2) {
  if (e2.defaultPrevented) return;
  if (e2.button && 0 !== e2.button) return;
  if (e2.ctrlKey || e2.metaKey || e2.shiftKey) return;
  let t2 = e2.composedPath()[0];
  const n2 = { triggerEvent: e2 };
  if (t2.closest(".fancybox__container.is-hiding")) return k(e2), void e2.stopPropagation();
  const o2 = t2.closest("[data-fancybox-delegate]") || void 0;
  if (o2) {
    const e3 = o2.dataset.fancyboxDelegate || "", i2 = document.querySelectorAll(`[data-fancybox="${e3}"]`), s2 = parseInt(o2.dataset.fancyboxIndex || "", 10) || 0;
    t2 = i2[s2] || i2[0], r$3(n2, { delegateEl: o2, startIndex: s2 });
  }
  return N(t2, n2);
}, fromNodes: function(e2, t2) {
  t2 = r$3({}, I, t2 || {});
  const n2 = [], o2 = (e3) => e3 instanceof HTMLImageElement ? e3 : e3 instanceof HTMLElement ? e3.querySelector("img:not([aria-hidden])") : void 0;
  for (const i2 of e2) {
    const s2 = i2.dataset || {}, l2 = t2.delegateEl && e2.indexOf(i2) === t2.startIndex ? t2.delegateEl : void 0, r2 = o2(l2) || o2(i2) || void 0, a2 = s2.src || i2.getAttribute("href") || i2.getAttribute("currentSrc") || i2.getAttribute("src") || void 0, c2 = s2.thumb || s2.thumbSrc || (null == r2 ? void 0 : r2.getAttribute("currentSrc")) || (null == r2 ? void 0 : r2.getAttribute("src")) || (null == r2 ? void 0 : r2.dataset.lazySrc) || void 0, u2 = { src: a2, alt: s2.alt || (null == r2 ? void 0 : r2.getAttribute("alt")) || void 0, thumbSrc: c2, thumbEl: r2, triggerEl: i2, delegateEl: l2 };
    for (const e3 in s2) {
      let t3 = s2[e3] + "";
      t3 = "false" !== t3 && ("true" === t3 || t3), u2[e3] = t3;
    }
    n2.push(u2);
  }
  return F.show(n2, t2);
}, fromSelector: function(e2, n2, o2, i2) {
  if (!e$1()) return;
  let s2 = document.body, l2 = null, a2 = "[data-fancybox]", c2 = {};
  e2 instanceof Element && (s2 = e2), t$7(e2) && t$7(n2) ? (l2 = e2, a2 = n2) : t$7(n2) && t$7(o2) ? (l2 = n2, a2 = o2) : t$7(n2) ? a2 = n2 : t$7(e2) && (a2 = e2), "object" == typeof n2 && (c2 = n2 || {}), "object" == typeof o2 && (c2 = o2 || {}), "object" == typeof i2 && (c2 = i2 || {});
  for (const [e3, t2] of F.openers) for (const [n3, o3] of t2) for (const [t3, i3] of o3) if (e3 === s2 && n3 === l2) {
    const e4 = s2.querySelector((n3 ? `${n3} ` : "") + a2);
    if (e4 && e4.matches(t3)) return F.fromTriggerEl(e4, c2);
  }
}, fromTriggerEl: N, getCarousel: function() {
  var e2;
  return (null === (e2 = F.getInstance()) || void 0 === e2 ? void 0 : e2.getCarousel()) || void 0;
}, getDefaults: function() {
  return I;
}, getInstance: function(e2) {
  if (e2) {
    const t2 = z.get(e2);
    return t2 && t2.getState() !== _.Destroyed ? t2 : void 0;
  }
  return Array.from(z.values()).reverse().find((e3) => {
    if (e3.getState() !== _.Destroyed) return e3;
  }) || void 0;
}, getSlide: function() {
  var e2;
  return (null === (e2 = F.getInstance()) || void 0 === e2 ? void 0 : e2.getSlide()) || void 0;
}, show: function(e2 = [], t2 = {}) {
  return q(), D().init(e2, t2);
}, unbind: function(e2, n2, o2) {
  if (!e$1()) return;
  let i2 = document.body, s2 = null, l2 = "[data-fancybox]";
  e2 instanceof Element && (i2 = e2), t$7(e2) && t$7(n2) ? (s2 = e2, l2 = n2) : t$7(n2) && t$7(o2) ? (s2 = n2, l2 = o2) : t$7(n2) ? l2 = n2 : t$7(e2) && (l2 = e2), (function(e3, t2, n3) {
    if (!(e3 && e3 instanceof Element && n3)) return;
    const o3 = F.openers.get(e3) || /* @__PURE__ */ new Map(), i3 = o3.get(t2) || /* @__PURE__ */ new Map();
    i3 && n3 && i3.delete(n3), i3.size && n3 || o3.delete(t2), o3.size || (F.openers.delete(e3), e3.removeEventListener("click", F.fromEvent));
  })(i2, s2, l2);
} };
if (document.querySelector('[data-fancybox="gallery"]')) {
  F.bind('[data-fancybox="gallery"]', {
    // Your custom options for a specific gallery
  });
}
function initDropdowns() {
  const dropdowns = document.querySelectorAll("[data-fls-dropdown]");
  dropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector("[data-fls-dropdown-toggle]");
    const toggleText = toggle.querySelector(".dropdown__text");
    const menu = dropdown.querySelector("[data-fls-dropdown-menu]");
    const items = dropdown.querySelectorAll("[data-fls-dropdown-item]");
    let appliedDefault = false;
    const defaultValue = toggle.dataset.flsDropdownValue;
    if (defaultValue) {
      const match = [...items].find(
        (item) => item.dataset.flsDropdownValue === defaultValue
      );
      if (match) {
        const itemText = match.querySelector(".dropdown__item-text")?.textContent.trim() || match.textContent.trim();
        toggleText.textContent = itemText;
        toggle.dataset.flsDropdownSelected = defaultValue;
        appliedDefault = true;
      }
    }
    if (!appliedDefault) {
      const defaultItem = dropdown.querySelector("[data-fls-dropdown-default]");
      if (defaultItem) {
        const itemText = defaultItem.querySelector(".dropdown__item-text")?.textContent.trim() || defaultItem.textContent.trim();
        toggleText.textContent = itemText;
        if (defaultItem.dataset.flsDropdownValue) {
          toggle.dataset.flsDropdownSelected = defaultItem.dataset.flsDropdownValue;
        }
        appliedDefault = true;
      }
    }
    if (!appliedDefault && items.length > 0) {
      const first = items[0];
      const itemText = first.querySelector(".dropdown__item-text")?.textContent.trim() || first.textContent.trim();
      toggleText.textContent = itemText;
      if (first.dataset.flsDropdownValue) {
        toggle.dataset.flsDropdownSelected = first.dataset.flsDropdownValue;
      }
    }
    toggle.addEventListener("click", (e2) => {
      e2.stopPropagation();
      const isOpen = menu.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
    });
    items.forEach((item) => {
      item.addEventListener("click", () => {
        const itemText = item.querySelector(".dropdown__item-text")?.textContent.trim() || item.textContent.trim();
        toggleText.textContent = itemText;
        if (item.dataset.flsDropdownValue) {
          toggle.dataset.flsDropdownSelected = item.dataset.flsDropdownValue;
        }
        menu.classList.remove("open");
        toggle.classList.remove("open");
      });
    });
    document.addEventListener("click", (e2) => {
      if (!dropdown.contains(e2.target)) {
        menu.classList.remove("open");
        toggle.classList.remove("open");
      }
    });
  });
}
if (document.querySelector("[data-fls-dropdown]")) {
  initDropdowns();
}
let isResetting = false;
function setSliderSlide() {
  const filter = document.querySelector("[data-fls-filter] .filter__list");
  if (!filter) return;
  const filterChildren = filter.children;
  for (let child of filterChildren) {
    if (child.className === "popup") continue;
    const childTitle = child.children[0].textContent;
    const childLink = child.dataset.parram;
    if (!childTitle || !childLink) return;
    const controlItem = `
        <div class="swiper-slide">
            <div class="control-item">
                <button type="button" class="control-button" data-fls-popup-link="filter-${childLink}">
                    <span class="control-button__text">${childTitle.split(",")[0]}</span>
                    <span class="control-button__icon control-button__icon_chevron">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </span>
                </button>

                <button type="button" class="control-button control-button_close">
                    <span class="control-button__icon control-button__icon_close">
                        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2.87587 2.876C3.31549 2.43637 4.02826 2.43637 4.46788 2.876L17.204 15.6122C17.6437 16.0518 17.6437 16.7645 17.204 17.2042C16.7644 17.6438 16.0516 17.6438 15.612 17.2042L2.87586 4.46801C2.43624 4.02839 2.43624 3.31562 2.87587 2.876Z" fill="currentColor"/>
                            <path d="M2.79601 17.124C2.35639 16.6844 2.35639 15.9716 2.79601 15.532L15.5322 2.79587C15.9718 2.35625 16.6846 2.35625 17.1242 2.79587C17.5638 3.23549 17.5638 3.94826 17.1242 4.38789L4.38803 17.124C3.9484 17.5637 3.23563 17.5637 2.79601 17.124Z" fill="currentColor"/>
                        </svg>
                    </span>
                </button>
            </div>
        </div>`;
    const controls = document.querySelector(
      "[data-fls-control] .swiper-wrapper"
    );
    controls.insertAdjacentHTML("beforeend", controlItem);
  }
}
document.addEventListener("DOMContentLoaded", () => {
  setSliderSlide();
  setTimeout(() => {
    sliderControl.forEach((slider) => {
      try {
        slider.update();
      } catch (e2) {
      }
    });
  }, 0);
});
function resetFilterState(root) {
  isResetting = true;
  const inputs = root.querySelectorAll("input");
  const radioGroups = /* @__PURE__ */ new Map();
  inputs.forEach((input) => {
    if (input.type === "radio") {
      const name = input.name;
      if (!radioGroups.has(name)) radioGroups.set(name, []);
      radioGroups.get(name).push(input);
    }
  });
  radioGroups.forEach((group) => {
    const first = group.find((radio) => !radio.disabled);
    group.forEach((radio) => radio.checked = radio === first);
  });
  inputs.forEach((input) => {
    if (input.type === "checkbox") input.checked = false;
    else if (input.type !== "radio") input.value = "";
  });
  const slider = root.querySelector("[data-range-slider]");
  if (slider?.noUiSlider) {
    const min = slider.noUiSlider.options.range.min;
    const max = slider.noUiSlider.options.range.max;
    slider.noUiSlider.set([min, max]);
  }
  inputs.forEach((input) => {
    if (input.type === "radio" || input.type === "checkbox") {
      input.defaultChecked = input.checked;
    } else {
      if (input.hasAttribute("data-fls-mincost")) {
        input.defaultValue = input.getAttribute("min");
      } else if (input.hasAttribute("data-fls-maxcost")) {
        input.defaultValue = input.getAttribute("max");
      } else {
        input.defaultValue = input.value;
      }
    }
  });
  isResetting = false;
  sliderControl.forEach((slider2) => {
    try {
      slider2.update();
    } catch (e2) {
    }
  });
}
function activateControlItemBySource(source) {
  if (isResetting) return;
  const popup = source.closest("[data-fls-popup]");
  if (popup) {
    const popupName = popup.dataset.flsPopup;
    const control = document.querySelector(
      `[data-fls-popup-link="${popupName}"]`
    );
    const controlItem = control?.closest(".control-item");
    const activeSlide = controlItem?.closest(".swiper-slide");
    const currentSlider = activeSlide?.closest(".swiper-control");
    const slidesOfSlider = currentSlider?.querySelectorAll(".swiper-slide");
    let index2 = Array.from(slidesOfSlider).indexOf(activeSlide);
    if (controlItem) {
      controlItem.classList.add("active");
      controlItem.querySelector(".control-button")?.classList.add("active");
      controlItem.querySelector(".control-button_close")?.classList.add("active");
      sliderControl.forEach((slider) => {
        try {
          slider.update();
          slider.slideTo(index2);
        } catch (e2) {
        }
      });
    }
    return;
  }
  const asideField = source.closest("[data-parram]");
  if (asideField) {
    const parram = asideField.dataset.parram;
    const controlItem = document.querySelector(`[data-fls-popup-link="filter-${parram}"]`)?.closest(".control-item");
    if (controlItem) {
      controlItem.classList.add("active");
      controlItem.querySelector(".control-button")?.classList.add("active");
      controlItem.querySelector(".control-button_close")?.classList.add("active");
      sliderControl.forEach((slider) => {
        try {
          slider.update();
          slider.slideTo(index);
        } catch (e2) {
        }
      });
    }
  }
}
function checkDefaultState(source) {
  const popup = source.closest("[data-fls-popup]");
  const aside = source.closest("[data-parram]");
  let fieldRoot = popup || aside;
  if (!fieldRoot) return;
  let controlItem = null;
  if (popup) {
    const popupName = popup.dataset.flsPopup;
    const control = document.querySelector(
      `[data-fls-popup-link="${popupName}"]`
    );
    controlItem = control?.closest(".control-item") || control;
  } else {
    const parram = aside.dataset.parram;
    controlItem = document.querySelector(`[data-fls-popup-link="filter-${parram}"]`)?.closest(".control-item");
  }
  if (!controlItem) return;
  let isDefault = true;
  fieldRoot.querySelectorAll("input").forEach((input) => {
    if (input.hasAttribute("data-fls-mincost") || input.hasAttribute("data-fls-maxcost")) {
      if (input.value !== input.defaultValue) isDefault = false;
      return;
    }
    if (input.type === "radio" || input.type === "checkbox") {
      if (input.checked !== input.defaultChecked) isDefault = false;
      return;
    }
    if (input.value !== input.defaultValue) isDefault = false;
  });
  if (isDefault) {
    controlItem.classList.remove("active");
    controlItem.querySelector(".control-button")?.classList.remove("active");
    controlItem.querySelector(".control-button_close")?.classList.remove("active");
    sliderControl.forEach((slider) => {
      try {
        slider.update();
      } catch (e2) {
      }
    });
  }
}
function initFilterControlSync() {
  const controls = document.querySelector("[data-fls-control]");
  if (!controls) return;
  controls.addEventListener("click", (e2) => {
    const controlItem = e2.target.closest(".control-item");
    if (!controlItem) return;
    const controlPopup = controlItem.querySelector("[data-fls-popup-link]");
    if (!controlPopup) return;
    const popupName = controlPopup.dataset.flsPopupLink;
    if (!popupName) return;
    const closeBtn = controlItem.querySelector(".control-button_close");
    if (!closeBtn) return;
    const popup = document.querySelector(`[data-fls-popup="${popupName}"]`);
    if (!popup) return;
    closeBtn.addEventListener("click", (e3) => {
      controlItem.classList.remove("active");
      controlPopup.classList.remove("active");
      closeBtn.classList.remove("active");
      const mainBtn = controlItem.querySelector(".control-button");
      if (mainBtn) mainBtn.classList.remove("active");
      resetFilterState(popup);
      const parram = popupName.replace("filter-", "");
      const asideField = document.querySelector(`[data-parram="${parram}"]`);
      if (asideField) resetFilterState(asideField);
      sliderControl.forEach((slider) => slider.update());
    });
  });
}
document.addEventListener("DOMContentLoaded", initFilterControlSync);
function initFilterSync() {
  const lock = /* @__PURE__ */ new Set();
  function syncGroup(key) {
    const inputs = [...document.querySelectorAll(`[data-sync="${key}"]`)];
    inputs.forEach((input) => {
      input.addEventListener("input", () => update2(input, inputs, key));
      input.addEventListener("change", () => update2(input, inputs, key));
    });
  }
  function update2(source, group, key) {
    if (lock.has(key)) return;
    lock.add(key);
    group.forEach((target) => {
      if (target === source) return;
      switch (source.type) {
        case "checkbox":
          target.checked = source.checked;
          break;
        case "radio":
          target.checked = target.value === source.value;
          break;
        default:
          target.value = source.value;
      }
      target.dispatchEvent(new Event("input", { bubbles: true }));
      target.dispatchEvent(new Event("change", { bubbles: true }));
    });
    activateControlItemBySource(source);
    checkDefaultState(source);
    lock.delete(key);
  }
  function initAll() {
    const keys = new Set(
      [...document.querySelectorAll("[data-sync]")].map(
        (el) => el.dataset.sync
      )
    );
    keys.forEach(syncGroup);
  }
  initAll();
  const observer2 = new MutationObserver(() => initAll());
  observer2.observe(document.body, { childList: true, subtree: true });
}
document.addEventListener("DOMContentLoaded", initFilterSync);
function formQuantity() {
  document.addEventListener("click", quantityActions);
  document.addEventListener("input", quantityActions);
  function quantityActions(e2) {
    const type = e2.type;
    const targetElement = e2.target;
    if (type === "click") {
      const isPlus = targetElement.closest("[data-fls-quantity-plus]");
      const isMinus = targetElement.closest("[data-fls-quantity-minus]");
      if (isPlus || isMinus) {
        const wrapper = targetElement.closest("[data-fls-quantity]");
        const valueElement = wrapper.querySelector("[data-fls-quantity-value]");
        let value = parseInt(valueElement.value);
        if (isPlus) {
          value++;
          if (+valueElement.dataset.flsQuantityMax && value > +valueElement.dataset.flsQuantityMax) {
            value = +valueElement.dataset.flsQuantityMax;
          }
        }
        if (isMinus) {
          value--;
          if (+valueElement.dataset.flsQuantityMin) {
            if (value < +valueElement.dataset.flsQuantityMin) {
              value = +valueElement.dataset.flsQuantityMin;
            }
          } else if (value < 1) {
            value = 1;
          }
        }
        valueElement.value = value;
        updateMinusState(wrapper, value);
      }
    }
    if (type === "input") {
      if (targetElement.closest("[data-fls-quantity-value]")) {
        const valueElement = targetElement.closest("[data-fls-quantity-value]");
        let value = parseInt(valueElement.value);
        if (isNaN(value) || value < 1) value = 1;
        valueElement.value = value;
        const wrapper = valueElement.closest("[data-fls-quantity]");
        updateMinusState(wrapper, value);
      }
    }
  }
  function updateMinusState(wrapper, value) {
    const minusBtn = wrapper.querySelector("[data-fls-quantity-minus]");
    const min = wrapper.querySelector("[data-fls-quantity-value]").dataset.flsQuantityMin ? +wrapper.querySelector("[data-fls-quantity-value]").dataset.flsQuantityMin : 1;
    if (value <= min) {
      minusBtn.classList.add("disabled");
    } else {
      minusBtn.classList.remove("disabled");
    }
  }
  document.querySelectorAll("[data-fls-quantity]").forEach((wrapper) => {
    const input = wrapper.querySelector("[data-fls-quantity-value]");
    updateMinusState(wrapper, parseInt(input.value));
  });
}
document.querySelector("[data-fls-quantity]") && window.addEventListener("load", formQuantity);
