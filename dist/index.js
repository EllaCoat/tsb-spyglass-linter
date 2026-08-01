"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __glob = (map2) => (path) => {
  var fn = map2[path];
  if (fn) return fn();
  throw new Error("Module not found in bundle: " + path);
};
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// vendor/Spyglass/node_modules/.pnpm/binary-search@1.3.6/node_modules/binary-search/index.js
var require_binary_search = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/binary-search@1.3.6/node_modules/binary-search/index.js"(exports2, module2) {
    module2.exports = function(haystack, needle, comparator, low, high) {
      var mid, cmp;
      if (low === void 0)
        low = 0;
      else {
        low = low | 0;
        if (low < 0 || low >= haystack.length)
          throw new RangeError("invalid lower bound");
      }
      if (high === void 0)
        high = haystack.length - 1;
      else {
        high = high | 0;
        if (high < low || high >= haystack.length)
          throw new RangeError("invalid upper bound");
      }
      while (low <= high) {
        mid = low + (high - low >>> 1);
        cmp = +comparator(haystack[mid], needle, mid, haystack);
        if (cmp < 0)
          low = mid + 1;
        else if (cmp > 0)
          high = mid - 1;
        else
          return mid;
      }
      return ~low;
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/rfdc@1.4.1/node_modules/rfdc/index.js
var require_rfdc = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/rfdc@1.4.1/node_modules/rfdc/index.js"(exports2, module2) {
    "use strict";
    module2.exports = rfdc4;
    function copyBuffer(cur) {
      if (cur instanceof Buffer) {
        return Buffer.from(cur);
      }
      return new cur.constructor(cur.buffer.slice(), cur.byteOffset, cur.length);
    }
    function rfdc4(opts) {
      opts = opts || {};
      if (opts.circles) return rfdcCircles(opts);
      const constructorHandlers = /* @__PURE__ */ new Map();
      constructorHandlers.set(Date, (o) => new Date(o));
      constructorHandlers.set(Map, (o, fn) => new Map(cloneArray(Array.from(o), fn)));
      constructorHandlers.set(Set, (o, fn) => new Set(cloneArray(Array.from(o), fn)));
      if (opts.constructorHandlers) {
        for (const handler2 of opts.constructorHandlers) {
          constructorHandlers.set(handler2[0], handler2[1]);
        }
      }
      let handler = null;
      return opts.proto ? cloneProto : clone;
      function cloneArray(a, fn) {
        const keys = Object.keys(a);
        const a2 = new Array(keys.length);
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i];
          const cur = a[k];
          if (typeof cur !== "object" || cur === null) {
            a2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            a2[k] = handler(cur, fn);
          } else if (ArrayBuffer.isView(cur)) {
            a2[k] = copyBuffer(cur);
          } else {
            a2[k] = fn(cur);
          }
        }
        return a2;
      }
      function clone(o) {
        if (typeof o !== "object" || o === null) return o;
        if (Array.isArray(o)) return cloneArray(o, clone);
        if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) {
          return handler(o, clone);
        }
        const o2 = {};
        for (const k in o) {
          if (Object.hasOwnProperty.call(o, k) === false) continue;
          const cur = o[k];
          if (typeof cur !== "object" || cur === null) {
            o2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            o2[k] = handler(cur, clone);
          } else if (ArrayBuffer.isView(cur)) {
            o2[k] = copyBuffer(cur);
          } else {
            o2[k] = clone(cur);
          }
        }
        return o2;
      }
      function cloneProto(o) {
        if (typeof o !== "object" || o === null) return o;
        if (Array.isArray(o)) return cloneArray(o, cloneProto);
        if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) {
          return handler(o, cloneProto);
        }
        const o2 = {};
        for (const k in o) {
          const cur = o[k];
          if (typeof cur !== "object" || cur === null) {
            o2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            o2[k] = handler(cur, cloneProto);
          } else if (ArrayBuffer.isView(cur)) {
            o2[k] = copyBuffer(cur);
          } else {
            o2[k] = cloneProto(cur);
          }
        }
        return o2;
      }
    }
    function rfdcCircles(opts) {
      const refs = [];
      const refsNew = [];
      const constructorHandlers = /* @__PURE__ */ new Map();
      constructorHandlers.set(Date, (o) => new Date(o));
      constructorHandlers.set(Map, (o, fn) => new Map(cloneArray(Array.from(o), fn)));
      constructorHandlers.set(Set, (o, fn) => new Set(cloneArray(Array.from(o), fn)));
      if (opts.constructorHandlers) {
        for (const handler2 of opts.constructorHandlers) {
          constructorHandlers.set(handler2[0], handler2[1]);
        }
      }
      let handler = null;
      return opts.proto ? cloneProto : clone;
      function cloneArray(a, fn) {
        const keys = Object.keys(a);
        const a2 = new Array(keys.length);
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i];
          const cur = a[k];
          if (typeof cur !== "object" || cur === null) {
            a2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            a2[k] = handler(cur, fn);
          } else if (ArrayBuffer.isView(cur)) {
            a2[k] = copyBuffer(cur);
          } else {
            const index = refs.indexOf(cur);
            if (index !== -1) {
              a2[k] = refsNew[index];
            } else {
              a2[k] = fn(cur);
            }
          }
        }
        return a2;
      }
      function clone(o) {
        if (typeof o !== "object" || o === null) return o;
        if (Array.isArray(o)) return cloneArray(o, clone);
        if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) {
          return handler(o, clone);
        }
        const o2 = {};
        refs.push(o);
        refsNew.push(o2);
        for (const k in o) {
          if (Object.hasOwnProperty.call(o, k) === false) continue;
          const cur = o[k];
          if (typeof cur !== "object" || cur === null) {
            o2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            o2[k] = handler(cur, clone);
          } else if (ArrayBuffer.isView(cur)) {
            o2[k] = copyBuffer(cur);
          } else {
            const i = refs.indexOf(cur);
            if (i !== -1) {
              o2[k] = refsNew[i];
            } else {
              o2[k] = clone(cur);
            }
          }
        }
        refs.pop();
        refsNew.pop();
        return o2;
      }
      function cloneProto(o) {
        if (typeof o !== "object" || o === null) return o;
        if (Array.isArray(o)) return cloneArray(o, cloneProto);
        if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) {
          return handler(o, cloneProto);
        }
        const o2 = {};
        refs.push(o);
        refsNew.push(o2);
        for (const k in o) {
          const cur = o[k];
          if (typeof cur !== "object" || cur === null) {
            o2[k] = cur;
          } else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) {
            o2[k] = handler(cur, cloneProto);
          } else if (ArrayBuffer.isView(cur)) {
            o2[k] = copyBuffer(cur);
          } else {
            const i = refs.indexOf(cur);
            if (i !== -1) {
              o2[k] = refsNew[i];
            } else {
              o2[k] = cloneProto(cur);
            }
          }
        }
        refs.pop();
        refsNew.pop();
        return o2;
      }
    }
  }
});

// vendor/Spyglass/node_modules/.pnpm/webidl-conversions@7.0.0/node_modules/webidl-conversions/lib/index.js
var require_lib = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/webidl-conversions@7.0.0/node_modules/webidl-conversions/lib/index.js"(exports2) {
    "use strict";
    function makeException(ErrorType, message, options) {
      if (options.globals) {
        ErrorType = options.globals[ErrorType.name];
      }
      return new ErrorType(`${options.context ? options.context : "Value"} ${message}.`);
    }
    function toNumber(value, options) {
      if (typeof value === "bigint") {
        throw makeException(TypeError, "is a BigInt which cannot be converted to a number", options);
      }
      if (!options.globals) {
        return Number(value);
      }
      return options.globals.Number(value);
    }
    function evenRound(x) {
      if (x > 0 && x % 1 === 0.5 && (x & 1) === 0 || x < 0 && x % 1 === -0.5 && (x & 1) === 1) {
        return censorNegativeZero(Math.floor(x));
      }
      return censorNegativeZero(Math.round(x));
    }
    function integerPart(n) {
      return censorNegativeZero(Math.trunc(n));
    }
    function sign(x) {
      return x < 0 ? -1 : 1;
    }
    function modulo(x, y) {
      const signMightNotMatch = x % y;
      if (sign(y) !== sign(signMightNotMatch)) {
        return signMightNotMatch + y;
      }
      return signMightNotMatch;
    }
    function censorNegativeZero(x) {
      return x === 0 ? 0 : x;
    }
    function createIntegerConversion(bitLength, { unsigned }) {
      let lowerBound, upperBound;
      if (unsigned) {
        lowerBound = 0;
        upperBound = 2 ** bitLength - 1;
      } else {
        lowerBound = -(2 ** (bitLength - 1));
        upperBound = 2 ** (bitLength - 1) - 1;
      }
      const twoToTheBitLength = 2 ** bitLength;
      const twoToOneLessThanTheBitLength = 2 ** (bitLength - 1);
      return (value, options = {}) => {
        let x = toNumber(value, options);
        x = censorNegativeZero(x);
        if (options.enforceRange) {
          if (!Number.isFinite(x)) {
            throw makeException(TypeError, "is not a finite number", options);
          }
          x = integerPart(x);
          if (x < lowerBound || x > upperBound) {
            throw makeException(
              TypeError,
              `is outside the accepted range of ${lowerBound} to ${upperBound}, inclusive`,
              options
            );
          }
          return x;
        }
        if (!Number.isNaN(x) && options.clamp) {
          x = Math.min(Math.max(x, lowerBound), upperBound);
          x = evenRound(x);
          return x;
        }
        if (!Number.isFinite(x) || x === 0) {
          return 0;
        }
        x = integerPart(x);
        if (x >= lowerBound && x <= upperBound) {
          return x;
        }
        x = modulo(x, twoToTheBitLength);
        if (!unsigned && x >= twoToOneLessThanTheBitLength) {
          return x - twoToTheBitLength;
        }
        return x;
      };
    }
    function createLongLongConversion(bitLength, { unsigned }) {
      const upperBound = Number.MAX_SAFE_INTEGER;
      const lowerBound = unsigned ? 0 : Number.MIN_SAFE_INTEGER;
      const asBigIntN = unsigned ? BigInt.asUintN : BigInt.asIntN;
      return (value, options = {}) => {
        let x = toNumber(value, options);
        x = censorNegativeZero(x);
        if (options.enforceRange) {
          if (!Number.isFinite(x)) {
            throw makeException(TypeError, "is not a finite number", options);
          }
          x = integerPart(x);
          if (x < lowerBound || x > upperBound) {
            throw makeException(
              TypeError,
              `is outside the accepted range of ${lowerBound} to ${upperBound}, inclusive`,
              options
            );
          }
          return x;
        }
        if (!Number.isNaN(x) && options.clamp) {
          x = Math.min(Math.max(x, lowerBound), upperBound);
          x = evenRound(x);
          return x;
        }
        if (!Number.isFinite(x) || x === 0) {
          return 0;
        }
        let xBigInt = BigInt(integerPart(x));
        xBigInt = asBigIntN(bitLength, xBigInt);
        return Number(xBigInt);
      };
    }
    exports2.any = (value) => {
      return value;
    };
    exports2.undefined = () => {
      return void 0;
    };
    exports2.boolean = (value) => {
      return Boolean(value);
    };
    exports2.byte = createIntegerConversion(8, { unsigned: false });
    exports2.octet = createIntegerConversion(8, { unsigned: true });
    exports2.short = createIntegerConversion(16, { unsigned: false });
    exports2["unsigned short"] = createIntegerConversion(16, { unsigned: true });
    exports2.long = createIntegerConversion(32, { unsigned: false });
    exports2["unsigned long"] = createIntegerConversion(32, { unsigned: true });
    exports2["long long"] = createLongLongConversion(64, { unsigned: false });
    exports2["unsigned long long"] = createLongLongConversion(64, { unsigned: true });
    exports2.double = (value, options = {}) => {
      const x = toNumber(value, options);
      if (!Number.isFinite(x)) {
        throw makeException(TypeError, "is not a finite floating-point value", options);
      }
      return x;
    };
    exports2["unrestricted double"] = (value, options = {}) => {
      const x = toNumber(value, options);
      return x;
    };
    exports2.float = (value, options = {}) => {
      const x = toNumber(value, options);
      if (!Number.isFinite(x)) {
        throw makeException(TypeError, "is not a finite floating-point value", options);
      }
      if (Object.is(x, -0)) {
        return x;
      }
      const y = Math.fround(x);
      if (!Number.isFinite(y)) {
        throw makeException(TypeError, "is outside the range of a single-precision floating-point value", options);
      }
      return y;
    };
    exports2["unrestricted float"] = (value, options = {}) => {
      const x = toNumber(value, options);
      if (isNaN(x)) {
        return x;
      }
      if (Object.is(x, -0)) {
        return x;
      }
      return Math.fround(x);
    };
    exports2.DOMString = (value, options = {}) => {
      if (options.treatNullAsEmptyString && value === null) {
        return "";
      }
      if (typeof value === "symbol") {
        throw makeException(TypeError, "is a symbol, which cannot be converted to a string", options);
      }
      const StringCtor = options.globals ? options.globals.String : String;
      return StringCtor(value);
    };
    exports2.ByteString = (value, options = {}) => {
      const x = exports2.DOMString(value, options);
      let c;
      for (let i = 0; (c = x.codePointAt(i)) !== void 0; ++i) {
        if (c > 255) {
          throw makeException(TypeError, "is not a valid ByteString", options);
        }
      }
      return x;
    };
    exports2.USVString = (value, options = {}) => {
      const S = exports2.DOMString(value, options);
      const n = S.length;
      const U = [];
      for (let i = 0; i < n; ++i) {
        const c = S.charCodeAt(i);
        if (c < 55296 || c > 57343) {
          U.push(String.fromCodePoint(c));
        } else if (56320 <= c && c <= 57343) {
          U.push(String.fromCodePoint(65533));
        } else if (i === n - 1) {
          U.push(String.fromCodePoint(65533));
        } else {
          const d = S.charCodeAt(i + 1);
          if (56320 <= d && d <= 57343) {
            const a = c & 1023;
            const b = d & 1023;
            U.push(String.fromCodePoint((2 << 15) + (2 << 9) * a + b));
            ++i;
          } else {
            U.push(String.fromCodePoint(65533));
          }
        }
      }
      return U.join("");
    };
    exports2.object = (value, options = {}) => {
      if (value === null || typeof value !== "object" && typeof value !== "function") {
        throw makeException(TypeError, "is not an object", options);
      }
      return value;
    };
    var abByteLengthGetter = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get;
    var sabByteLengthGetter = typeof SharedArrayBuffer === "function" ? Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, "byteLength").get : null;
    function isNonSharedArrayBuffer(value) {
      try {
        abByteLengthGetter.call(value);
        return true;
      } catch {
        return false;
      }
    }
    function isSharedArrayBuffer(value) {
      try {
        sabByteLengthGetter.call(value);
        return true;
      } catch {
        return false;
      }
    }
    function isArrayBufferDetached(value) {
      try {
        new Uint8Array(value);
        return false;
      } catch {
        return true;
      }
    }
    exports2.ArrayBuffer = (value, options = {}) => {
      if (!isNonSharedArrayBuffer(value)) {
        if (options.allowShared && !isSharedArrayBuffer(value)) {
          throw makeException(TypeError, "is not an ArrayBuffer or SharedArrayBuffer", options);
        }
        throw makeException(TypeError, "is not an ArrayBuffer", options);
      }
      if (isArrayBufferDetached(value)) {
        throw makeException(TypeError, "is a detached ArrayBuffer", options);
      }
      return value;
    };
    var dvByteLengthGetter = Object.getOwnPropertyDescriptor(DataView.prototype, "byteLength").get;
    exports2.DataView = (value, options = {}) => {
      try {
        dvByteLengthGetter.call(value);
      } catch (e) {
        throw makeException(TypeError, "is not a DataView", options);
      }
      if (!options.allowShared && isSharedArrayBuffer(value.buffer)) {
        throw makeException(TypeError, "is backed by a SharedArrayBuffer, which is not allowed", options);
      }
      if (isArrayBufferDetached(value.buffer)) {
        throw makeException(TypeError, "is backed by a detached ArrayBuffer", options);
      }
      return value;
    };
    var typedArrayNameGetter = Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(Uint8Array).prototype,
      Symbol.toStringTag
    ).get;
    [
      Int8Array,
      Int16Array,
      Int32Array,
      Uint8Array,
      Uint16Array,
      Uint32Array,
      Uint8ClampedArray,
      Float32Array,
      Float64Array
    ].forEach((func) => {
      const { name } = func;
      const article = /^[AEIOU]/u.test(name) ? "an" : "a";
      exports2[name] = (value, options = {}) => {
        if (!ArrayBuffer.isView(value) || typedArrayNameGetter.call(value) !== name) {
          throw makeException(TypeError, `is not ${article} ${name} object`, options);
        }
        if (!options.allowShared && isSharedArrayBuffer(value.buffer)) {
          throw makeException(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", options);
        }
        if (isArrayBufferDetached(value.buffer)) {
          throw makeException(TypeError, "is a view on a detached ArrayBuffer", options);
        }
        return value;
      };
    });
    exports2.ArrayBufferView = (value, options = {}) => {
      if (!ArrayBuffer.isView(value)) {
        throw makeException(TypeError, "is not a view on an ArrayBuffer or SharedArrayBuffer", options);
      }
      if (!options.allowShared && isSharedArrayBuffer(value.buffer)) {
        throw makeException(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", options);
      }
      if (isArrayBufferDetached(value.buffer)) {
        throw makeException(TypeError, "is a view on a detached ArrayBuffer", options);
      }
      return value;
    };
    exports2.BufferSource = (value, options = {}) => {
      if (ArrayBuffer.isView(value)) {
        if (!options.allowShared && isSharedArrayBuffer(value.buffer)) {
          throw makeException(TypeError, "is a view on a SharedArrayBuffer, which is not allowed", options);
        }
        if (isArrayBufferDetached(value.buffer)) {
          throw makeException(TypeError, "is a view on a detached ArrayBuffer", options);
        }
        return value;
      }
      if (!options.allowShared && !isNonSharedArrayBuffer(value)) {
        throw makeException(TypeError, "is not an ArrayBuffer or a view on one", options);
      }
      if (options.allowShared && !isSharedArrayBuffer(value) && !isNonSharedArrayBuffer(value)) {
        throw makeException(TypeError, "is not an ArrayBuffer, SharedArrayBuffer, or a view on one", options);
      }
      if (isArrayBufferDetached(value)) {
        throw makeException(TypeError, "is a detached ArrayBuffer", options);
      }
      return value;
    };
    exports2.DOMTimeStamp = exports2["unsigned long long"];
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/utils.js
var require_utils = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/utils.js"(exports2, module2) {
    "use strict";
    function isObject2(value) {
      return typeof value === "object" && value !== null || typeof value === "function";
    }
    var hasOwn = Function.prototype.call.bind(Object.prototype.hasOwnProperty);
    function define(target, source) {
      for (const key of Reflect.ownKeys(source)) {
        const descriptor = Reflect.getOwnPropertyDescriptor(source, key);
        if (descriptor && !Reflect.defineProperty(target, key, descriptor)) {
          throw new TypeError(`Cannot redefine property: ${String(key)}`);
        }
      }
    }
    function newObjectInRealm(globalObject, object) {
      const ctorRegistry = initCtorRegistry(globalObject);
      return Object.defineProperties(
        Object.create(ctorRegistry["%Object.prototype%"]),
        Object.getOwnPropertyDescriptors(object)
      );
    }
    var wrapperSymbol = /* @__PURE__ */ Symbol("wrapper");
    var implSymbol = /* @__PURE__ */ Symbol("impl");
    var sameObjectCaches = /* @__PURE__ */ Symbol("SameObject caches");
    var ctorRegistrySymbol = /* @__PURE__ */ Symbol.for("[webidl2js] constructor registry");
    var AsyncIteratorPrototype = Object.getPrototypeOf(Object.getPrototypeOf(async function* () {
    }).prototype);
    function initCtorRegistry(globalObject) {
      if (hasOwn(globalObject, ctorRegistrySymbol)) {
        return globalObject[ctorRegistrySymbol];
      }
      const ctorRegistry = /* @__PURE__ */ Object.create(null);
      ctorRegistry["%Object.prototype%"] = globalObject.Object.prototype;
      ctorRegistry["%IteratorPrototype%"] = Object.getPrototypeOf(
        Object.getPrototypeOf(new globalObject.Array()[Symbol.iterator]())
      );
      try {
        ctorRegistry["%AsyncIteratorPrototype%"] = Object.getPrototypeOf(
          Object.getPrototypeOf(
            globalObject.eval("(async function* () {})").prototype
          )
        );
      } catch {
        ctorRegistry["%AsyncIteratorPrototype%"] = AsyncIteratorPrototype;
      }
      globalObject[ctorRegistrySymbol] = ctorRegistry;
      return ctorRegistry;
    }
    function getSameObject(wrapper, prop, creator) {
      if (!wrapper[sameObjectCaches]) {
        wrapper[sameObjectCaches] = /* @__PURE__ */ Object.create(null);
      }
      if (prop in wrapper[sameObjectCaches]) {
        return wrapper[sameObjectCaches][prop];
      }
      wrapper[sameObjectCaches][prop] = creator();
      return wrapper[sameObjectCaches][prop];
    }
    function wrapperForImpl(impl) {
      return impl ? impl[wrapperSymbol] : null;
    }
    function implForWrapper(wrapper) {
      return wrapper ? wrapper[implSymbol] : null;
    }
    function tryWrapperForImpl(impl) {
      const wrapper = wrapperForImpl(impl);
      return wrapper ? wrapper : impl;
    }
    function tryImplForWrapper(wrapper) {
      const impl = implForWrapper(wrapper);
      return impl ? impl : wrapper;
    }
    var iterInternalSymbol = /* @__PURE__ */ Symbol("internal");
    function isArrayIndexPropName(P) {
      if (typeof P !== "string") {
        return false;
      }
      const i = P >>> 0;
      if (i === 2 ** 32 - 1) {
        return false;
      }
      const s = `${i}`;
      if (P !== s) {
        return false;
      }
      return true;
    }
    var byteLengthGetter = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get;
    function isArrayBuffer(value) {
      try {
        byteLengthGetter.call(value);
        return true;
      } catch (e) {
        return false;
      }
    }
    function iteratorResult([key, value], kind) {
      let result;
      switch (kind) {
        case "key":
          result = key;
          break;
        case "value":
          result = value;
          break;
        case "key+value":
          result = [key, value];
          break;
      }
      return { value: result, done: false };
    }
    var supportsPropertyIndex = /* @__PURE__ */ Symbol("supports property index");
    var supportedPropertyIndices = /* @__PURE__ */ Symbol("supported property indices");
    var supportsPropertyName = /* @__PURE__ */ Symbol("supports property name");
    var supportedPropertyNames = /* @__PURE__ */ Symbol("supported property names");
    var indexedGet = /* @__PURE__ */ Symbol("indexed property get");
    var indexedSetNew = /* @__PURE__ */ Symbol("indexed property set new");
    var indexedSetExisting = /* @__PURE__ */ Symbol("indexed property set existing");
    var namedGet = /* @__PURE__ */ Symbol("named property get");
    var namedSetNew = /* @__PURE__ */ Symbol("named property set new");
    var namedSetExisting = /* @__PURE__ */ Symbol("named property set existing");
    var namedDelete = /* @__PURE__ */ Symbol("named property delete");
    var asyncIteratorNext = /* @__PURE__ */ Symbol("async iterator get the next iteration result");
    var asyncIteratorReturn = /* @__PURE__ */ Symbol("async iterator return steps");
    var asyncIteratorInit = /* @__PURE__ */ Symbol("async iterator initialization steps");
    var asyncIteratorEOI = /* @__PURE__ */ Symbol("async iterator end of iteration");
    module2.exports = exports2 = {
      isObject: isObject2,
      hasOwn,
      define,
      newObjectInRealm,
      wrapperSymbol,
      implSymbol,
      getSameObject,
      ctorRegistrySymbol,
      initCtorRegistry,
      wrapperForImpl,
      implForWrapper,
      tryWrapperForImpl,
      tryImplForWrapper,
      iterInternalSymbol,
      isArrayBuffer,
      isArrayIndexPropName,
      supportsPropertyIndex,
      supportedPropertyIndices,
      supportsPropertyName,
      supportedPropertyNames,
      indexedGet,
      indexedSetNew,
      indexedSetExisting,
      namedGet,
      namedSetNew,
      namedSetExisting,
      namedDelete,
      asyncIteratorNext,
      asyncIteratorReturn,
      asyncIteratorInit,
      asyncIteratorEOI,
      iteratorResult
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/punycode@2.3.1/node_modules/punycode/punycode.js
var require_punycode = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/punycode@2.3.1/node_modules/punycode/punycode.js"(exports2, module2) {
    "use strict";
    var maxInt = 2147483647;
    var base = 36;
    var tMin = 1;
    var tMax = 26;
    var skew = 38;
    var damp = 700;
    var initialBias = 72;
    var initialN = 128;
    var delimiter = "-";
    var regexPunycode = /^xn--/;
    var regexNonASCII = /[^\0-\x7F]/;
    var regexSeparators = /[\x2E\u3002\uFF0E\uFF61]/g;
    var errors = {
      "overflow": "Overflow: input needs wider integers to process",
      "not-basic": "Illegal input >= 0x80 (not a basic code point)",
      "invalid-input": "Invalid input"
    };
    var baseMinusTMin = base - tMin;
    var floor = Math.floor;
    var stringFromCharCode = String.fromCharCode;
    function error4(type) {
      throw new RangeError(errors[type]);
    }
    function map2(array, callback) {
      const result = [];
      let length = array.length;
      while (length--) {
        result[length] = callback(array[length]);
      }
      return result;
    }
    function mapDomain(domain, callback) {
      const parts = domain.split("@");
      let result = "";
      if (parts.length > 1) {
        result = parts[0] + "@";
        domain = parts[1];
      }
      domain = domain.replace(regexSeparators, ".");
      const labels = domain.split(".");
      const encoded = map2(labels, callback).join(".");
      return result + encoded;
    }
    function ucs2decode(string5) {
      const output = [];
      let counter = 0;
      const length = string5.length;
      while (counter < length) {
        const value = string5.charCodeAt(counter++);
        if (value >= 55296 && value <= 56319 && counter < length) {
          const extra = string5.charCodeAt(counter++);
          if ((extra & 64512) == 56320) {
            output.push(((value & 1023) << 10) + (extra & 1023) + 65536);
          } else {
            output.push(value);
            counter--;
          }
        } else {
          output.push(value);
        }
      }
      return output;
    }
    var ucs2encode = (codePoints) => String.fromCodePoint(...codePoints);
    var basicToDigit = function(codePoint) {
      if (codePoint >= 48 && codePoint < 58) {
        return 26 + (codePoint - 48);
      }
      if (codePoint >= 65 && codePoint < 91) {
        return codePoint - 65;
      }
      if (codePoint >= 97 && codePoint < 123) {
        return codePoint - 97;
      }
      return base;
    };
    var digitToBasic = function(digit, flag) {
      return digit + 22 + 75 * (digit < 26) - ((flag != 0) << 5);
    };
    var adapt = function(delta, numPoints, firstTime) {
      let k = 0;
      delta = firstTime ? floor(delta / damp) : delta >> 1;
      delta += floor(delta / numPoints);
      for (; delta > baseMinusTMin * tMax >> 1; k += base) {
        delta = floor(delta / baseMinusTMin);
      }
      return floor(k + (baseMinusTMin + 1) * delta / (delta + skew));
    };
    var decode = function(input) {
      const output = [];
      const inputLength = input.length;
      let i = 0;
      let n = initialN;
      let bias = initialBias;
      let basic = input.lastIndexOf(delimiter);
      if (basic < 0) {
        basic = 0;
      }
      for (let j = 0; j < basic; ++j) {
        if (input.charCodeAt(j) >= 128) {
          error4("not-basic");
        }
        output.push(input.charCodeAt(j));
      }
      for (let index = basic > 0 ? basic + 1 : 0; index < inputLength; ) {
        const oldi = i;
        for (let w = 1, k = base; ; k += base) {
          if (index >= inputLength) {
            error4("invalid-input");
          }
          const digit = basicToDigit(input.charCodeAt(index++));
          if (digit >= base) {
            error4("invalid-input");
          }
          if (digit > floor((maxInt - i) / w)) {
            error4("overflow");
          }
          i += digit * w;
          const t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
          if (digit < t) {
            break;
          }
          const baseMinusT = base - t;
          if (w > floor(maxInt / baseMinusT)) {
            error4("overflow");
          }
          w *= baseMinusT;
        }
        const out = output.length + 1;
        bias = adapt(i - oldi, out, oldi == 0);
        if (floor(i / out) > maxInt - n) {
          error4("overflow");
        }
        n += floor(i / out);
        i %= out;
        output.splice(i++, 0, n);
      }
      return String.fromCodePoint(...output);
    };
    var encode = function(input) {
      const output = [];
      input = ucs2decode(input);
      const inputLength = input.length;
      let n = initialN;
      let delta = 0;
      let bias = initialBias;
      for (const currentValue of input) {
        if (currentValue < 128) {
          output.push(stringFromCharCode(currentValue));
        }
      }
      const basicLength = output.length;
      let handledCPCount = basicLength;
      if (basicLength) {
        output.push(delimiter);
      }
      while (handledCPCount < inputLength) {
        let m = maxInt;
        for (const currentValue of input) {
          if (currentValue >= n && currentValue < m) {
            m = currentValue;
          }
        }
        const handledCPCountPlusOne = handledCPCount + 1;
        if (m - n > floor((maxInt - delta) / handledCPCountPlusOne)) {
          error4("overflow");
        }
        delta += (m - n) * handledCPCountPlusOne;
        n = m;
        for (const currentValue of input) {
          if (currentValue < n && ++delta > maxInt) {
            error4("overflow");
          }
          if (currentValue === n) {
            let q = delta;
            for (let k = base; ; k += base) {
              const t = k <= bias ? tMin : k >= bias + tMax ? tMax : k - bias;
              if (q < t) {
                break;
              }
              const qMinusT = q - t;
              const baseMinusT = base - t;
              output.push(
                stringFromCharCode(digitToBasic(t + qMinusT % baseMinusT, 0))
              );
              q = floor(qMinusT / baseMinusT);
            }
            output.push(stringFromCharCode(digitToBasic(q, 0)));
            bias = adapt(delta, handledCPCountPlusOne, handledCPCount === basicLength);
            delta = 0;
            ++handledCPCount;
          }
        }
        ++delta;
        ++n;
      }
      return output.join("");
    };
    var toUnicode = function(input) {
      return mapDomain(input, function(string5) {
        return regexPunycode.test(string5) ? decode(string5.slice(4).toLowerCase()) : string5;
      });
    };
    var toASCII = function(input) {
      return mapDomain(input, function(string5) {
        return regexNonASCII.test(string5) ? "xn--" + encode(string5) : string5;
      });
    };
    var punycode = {
      /**
       * A string representing the current Punycode.js version number.
       * @memberOf punycode
       * @type String
       */
      "version": "2.3.1",
      /**
       * An object of methods to convert from JavaScript's internal character
       * representation (UCS-2) to Unicode code points, and back.
       * @see <https://mathiasbynens.be/notes/javascript-encoding>
       * @memberOf punycode
       * @type Object
       */
      "ucs2": {
        "decode": ucs2decode,
        "encode": ucs2encode
      },
      "decode": decode,
      "encode": encode,
      "toASCII": toASCII,
      "toUnicode": toUnicode
    };
    module2.exports = punycode;
  }
});

// vendor/Spyglass/node_modules/.pnpm/tr46@5.1.1/node_modules/tr46/lib/regexes.js
var require_regexes = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/tr46@5.1.1/node_modules/tr46/lib/regexes.js"(exports2, module2) {
    "use strict";
    var combiningMarks = /[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ACE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\u{101FD}\u{102E0}\u{10376}-\u{1037A}\u{10A01}-\u{10A03}\u{10A05}\u{10A06}\u{10A0C}-\u{10A0F}\u{10A38}-\u{10A3A}\u{10A3F}\u{10AE5}\u{10AE6}\u{10D24}-\u{10D27}\u{10D69}-\u{10D6D}\u{10EAB}\u{10EAC}\u{10EFC}-\u{10EFF}\u{10F46}-\u{10F50}\u{10F82}-\u{10F85}\u{11000}-\u{11002}\u{11038}-\u{11046}\u{11070}\u{11073}\u{11074}\u{1107F}-\u{11082}\u{110B0}-\u{110BA}\u{110C2}\u{11100}-\u{11102}\u{11127}-\u{11134}\u{11145}\u{11146}\u{11173}\u{11180}-\u{11182}\u{111B3}-\u{111C0}\u{111C9}-\u{111CC}\u{111CE}\u{111CF}\u{1122C}-\u{11237}\u{1123E}\u{11241}\u{112DF}-\u{112EA}\u{11300}-\u{11303}\u{1133B}\u{1133C}\u{1133E}-\u{11344}\u{11347}\u{11348}\u{1134B}-\u{1134D}\u{11357}\u{11362}\u{11363}\u{11366}-\u{1136C}\u{11370}-\u{11374}\u{113B8}-\u{113C0}\u{113C2}\u{113C5}\u{113C7}-\u{113CA}\u{113CC}-\u{113D0}\u{113D2}\u{113E1}\u{113E2}\u{11435}-\u{11446}\u{1145E}\u{114B0}-\u{114C3}\u{115AF}-\u{115B5}\u{115B8}-\u{115C0}\u{115DC}\u{115DD}\u{11630}-\u{11640}\u{116AB}-\u{116B7}\u{1171D}-\u{1172B}\u{1182C}-\u{1183A}\u{11930}-\u{11935}\u{11937}\u{11938}\u{1193B}-\u{1193E}\u{11940}\u{11942}\u{11943}\u{119D1}-\u{119D7}\u{119DA}-\u{119E0}\u{119E4}\u{11A01}-\u{11A0A}\u{11A33}-\u{11A39}\u{11A3B}-\u{11A3E}\u{11A47}\u{11A51}-\u{11A5B}\u{11A8A}-\u{11A99}\u{11C2F}-\u{11C36}\u{11C38}-\u{11C3F}\u{11C92}-\u{11CA7}\u{11CA9}-\u{11CB6}\u{11D31}-\u{11D36}\u{11D3A}\u{11D3C}\u{11D3D}\u{11D3F}-\u{11D45}\u{11D47}\u{11D8A}-\u{11D8E}\u{11D90}\u{11D91}\u{11D93}-\u{11D97}\u{11EF3}-\u{11EF6}\u{11F00}\u{11F01}\u{11F03}\u{11F34}-\u{11F3A}\u{11F3E}-\u{11F42}\u{11F5A}\u{13440}\u{13447}-\u{13455}\u{1611E}-\u{1612F}\u{16AF0}-\u{16AF4}\u{16B30}-\u{16B36}\u{16F4F}\u{16F51}-\u{16F87}\u{16F8F}-\u{16F92}\u{16FE4}\u{16FF0}\u{16FF1}\u{1BC9D}\u{1BC9E}\u{1CF00}-\u{1CF2D}\u{1CF30}-\u{1CF46}\u{1D165}-\u{1D169}\u{1D16D}-\u{1D172}\u{1D17B}-\u{1D182}\u{1D185}-\u{1D18B}\u{1D1AA}-\u{1D1AD}\u{1D242}-\u{1D244}\u{1DA00}-\u{1DA36}\u{1DA3B}-\u{1DA6C}\u{1DA75}\u{1DA84}\u{1DA9B}-\u{1DA9F}\u{1DAA1}-\u{1DAAF}\u{1E000}-\u{1E006}\u{1E008}-\u{1E018}\u{1E01B}-\u{1E021}\u{1E023}\u{1E024}\u{1E026}-\u{1E02A}\u{1E08F}\u{1E130}-\u{1E136}\u{1E2AE}\u{1E2EC}-\u{1E2EF}\u{1E4EC}-\u{1E4EF}\u{1E5EE}\u{1E5EF}\u{1E8D0}-\u{1E8D6}\u{1E944}-\u{1E94A}\u{E0100}-\u{E01EF}]/u;
    var combiningClassVirama = /[\u094D\u09CD\u0A4D\u0ACD\u0B4D\u0BCD\u0C4D\u0CCD\u0D3B\u0D3C\u0D4D\u0DCA\u0E3A\u0EBA\u0F84\u1039\u103A\u1714\u1715\u1734\u17D2\u1A60\u1B44\u1BAA\u1BAB\u1BF2\u1BF3\u2D7F\uA806\uA82C\uA8C4\uA953\uA9C0\uAAF6\uABED\u{10A3F}\u{11046}\u{11070}\u{1107F}\u{110B9}\u{11133}\u{11134}\u{111C0}\u{11235}\u{112EA}\u{1134D}\u{113CE}-\u{113D0}\u{11442}\u{114C2}\u{115BF}\u{1163F}\u{116B6}\u{1172B}\u{11839}\u{1193D}\u{1193E}\u{119E0}\u{11A34}\u{11A47}\u{11A99}\u{11C3F}\u{11D44}\u{11D45}\u{11D97}\u{11F41}\u{11F42}\u{1612F}]/u;
    var validZWNJ = /[\u0620\u0626\u0628\u062A-\u062E\u0633-\u063F\u0641-\u0647\u0649\u064A\u066E\u066F\u0678-\u0687\u069A-\u06BF\u06C1\u06C2\u06CC\u06CE\u06D0\u06D1\u06FA-\u06FC\u06FF\u0712-\u0714\u071A-\u071D\u071F-\u0727\u0729\u072B\u072D\u072E\u074E-\u0758\u075C-\u076A\u076D-\u0770\u0772\u0775-\u0777\u077A-\u077F\u07CA-\u07EA\u0841-\u0845\u0848\u084A-\u0853\u0855\u0860\u0862-\u0865\u0868\u0886\u0889-\u088D\u08A0-\u08A9\u08AF\u08B0\u08B3-\u08B8\u08BA-\u08C8\u1807\u1820-\u1878\u1887-\u18A8\u18AA\uA840-\uA872\u{10AC0}-\u{10AC4}\u{10ACD}\u{10AD3}-\u{10ADC}\u{10ADE}-\u{10AE0}\u{10AEB}-\u{10AEE}\u{10B80}\u{10B82}\u{10B86}-\u{10B88}\u{10B8A}\u{10B8B}\u{10B8D}\u{10B90}\u{10BAD}\u{10BAE}\u{10D00}-\u{10D21}\u{10D23}\u{10EC3}\u{10EC4}\u{10F30}-\u{10F32}\u{10F34}-\u{10F44}\u{10F51}-\u{10F53}\u{10F70}-\u{10F73}\u{10F76}-\u{10F81}\u{10FB0}\u{10FB2}\u{10FB3}\u{10FB8}\u{10FBB}\u{10FBC}\u{10FBE}\u{10FBF}\u{10FC1}\u{10FC4}\u{10FCA}\u{10FCB}\u{1E900}-\u{1E943}][\xAD\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u061C\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u070F\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963\u0981\u09BC\u09C1-\u09C4\u09CD\u09E2\u09E3\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01\u0B3C\u0B3F\u0B41-\u0B44\u0B4D\u0B55\u0B56\u0B62\u0B63\u0B82\u0BC0\u0BCD\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81\u0CBC\u0CBF\u0CC6\u0CCC\u0CCD\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D41-\u0D44\u0D4D\u0D62\u0D63\u0D81\u0DCA\u0DD2-\u0DD4\u0DD6\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1712-\u1714\u1732\u1733\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1ACE\u1B00-\u1B03\u1B34\u1B36-\u1B3A\u1B3C\u1B42\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8\u1BA9\u1BAB-\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF1\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u200B\u200E\u200F\u202A-\u202E\u2060-\u2064\u206A-\u206F\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302D\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA825\uA826\uA82C\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uAAF6\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFEFF\uFFF9-\uFFFB\u{101FD}\u{102E0}\u{10376}-\u{1037A}\u{10A01}-\u{10A03}\u{10A05}\u{10A06}\u{10A0C}-\u{10A0F}\u{10A38}-\u{10A3A}\u{10A3F}\u{10AE5}\u{10AE6}\u{10D24}-\u{10D27}\u{10D69}-\u{10D6D}\u{10EAB}\u{10EAC}\u{10EFC}-\u{10EFF}\u{10F46}-\u{10F50}\u{10F82}-\u{10F85}\u{11001}\u{11038}-\u{11046}\u{11070}\u{11073}\u{11074}\u{1107F}-\u{11081}\u{110B3}-\u{110B6}\u{110B9}\u{110BA}\u{110C2}\u{11100}-\u{11102}\u{11127}-\u{1112B}\u{1112D}-\u{11134}\u{11173}\u{11180}\u{11181}\u{111B6}-\u{111BE}\u{111C9}-\u{111CC}\u{111CF}\u{1122F}-\u{11231}\u{11234}\u{11236}\u{11237}\u{1123E}\u{11241}\u{112DF}\u{112E3}-\u{112EA}\u{11300}\u{11301}\u{1133B}\u{1133C}\u{11340}\u{11366}-\u{1136C}\u{11370}-\u{11374}\u{113BB}-\u{113C0}\u{113CE}\u{113D0}\u{113D2}\u{113E1}\u{113E2}\u{11438}-\u{1143F}\u{11442}-\u{11444}\u{11446}\u{1145E}\u{114B3}-\u{114B8}\u{114BA}\u{114BF}\u{114C0}\u{114C2}\u{114C3}\u{115B2}-\u{115B5}\u{115BC}\u{115BD}\u{115BF}\u{115C0}\u{115DC}\u{115DD}\u{11633}-\u{1163A}\u{1163D}\u{1163F}\u{11640}\u{116AB}\u{116AD}\u{116B0}-\u{116B5}\u{116B7}\u{1171D}\u{1171F}\u{11722}-\u{11725}\u{11727}-\u{1172B}\u{1182F}-\u{11837}\u{11839}\u{1183A}\u{1193B}\u{1193C}\u{1193E}\u{11943}\u{119D4}-\u{119D7}\u{119DA}\u{119DB}\u{119E0}\u{11A01}-\u{11A0A}\u{11A33}-\u{11A38}\u{11A3B}-\u{11A3E}\u{11A47}\u{11A51}-\u{11A56}\u{11A59}-\u{11A5B}\u{11A8A}-\u{11A96}\u{11A98}\u{11A99}\u{11C30}-\u{11C36}\u{11C38}-\u{11C3D}\u{11C3F}\u{11C92}-\u{11CA7}\u{11CAA}-\u{11CB0}\u{11CB2}\u{11CB3}\u{11CB5}\u{11CB6}\u{11D31}-\u{11D36}\u{11D3A}\u{11D3C}\u{11D3D}\u{11D3F}-\u{11D45}\u{11D47}\u{11D90}\u{11D91}\u{11D95}\u{11D97}\u{11EF3}\u{11EF4}\u{11F00}\u{11F01}\u{11F36}-\u{11F3A}\u{11F40}\u{11F42}\u{11F5A}\u{13430}-\u{13440}\u{13447}-\u{13455}\u{1611E}-\u{16129}\u{1612D}-\u{1612F}\u{16AF0}-\u{16AF4}\u{16B30}-\u{16B36}\u{16F4F}\u{16F8F}-\u{16F92}\u{16FE4}\u{1BC9D}\u{1BC9E}\u{1BCA0}-\u{1BCA3}\u{1CF00}-\u{1CF2D}\u{1CF30}-\u{1CF46}\u{1D167}-\u{1D169}\u{1D173}-\u{1D182}\u{1D185}-\u{1D18B}\u{1D1AA}-\u{1D1AD}\u{1D242}-\u{1D244}\u{1DA00}-\u{1DA36}\u{1DA3B}-\u{1DA6C}\u{1DA75}\u{1DA84}\u{1DA9B}-\u{1DA9F}\u{1DAA1}-\u{1DAAF}\u{1E000}-\u{1E006}\u{1E008}-\u{1E018}\u{1E01B}-\u{1E021}\u{1E023}\u{1E024}\u{1E026}-\u{1E02A}\u{1E08F}\u{1E130}-\u{1E136}\u{1E2AE}\u{1E2EC}-\u{1E2EF}\u{1E4EC}-\u{1E4EF}\u{1E5EE}\u{1E5EF}\u{1E8D0}-\u{1E8D6}\u{1E944}-\u{1E94B}\u{E0001}\u{E0020}-\u{E007F}\u{E0100}-\u{E01EF}]*\u200C[\xAD\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u061C\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u070F\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963\u0981\u09BC\u09C1-\u09C4\u09CD\u09E2\u09E3\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01\u0B3C\u0B3F\u0B41-\u0B44\u0B4D\u0B55\u0B56\u0B62\u0B63\u0B82\u0BC0\u0BCD\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81\u0CBC\u0CBF\u0CC6\u0CCC\u0CCD\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D41-\u0D44\u0D4D\u0D62\u0D63\u0D81\u0DCA\u0DD2-\u0DD4\u0DD6\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1712-\u1714\u1732\u1733\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1ACE\u1B00-\u1B03\u1B34\u1B36-\u1B3A\u1B3C\u1B42\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8\u1BA9\u1BAB-\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF1\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u200B\u200E\u200F\u202A-\u202E\u2060-\u2064\u206A-\u206F\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302D\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA825\uA826\uA82C\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uAAF6\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFEFF\uFFF9-\uFFFB\u{101FD}\u{102E0}\u{10376}-\u{1037A}\u{10A01}-\u{10A03}\u{10A05}\u{10A06}\u{10A0C}-\u{10A0F}\u{10A38}-\u{10A3A}\u{10A3F}\u{10AE5}\u{10AE6}\u{10D24}-\u{10D27}\u{10D69}-\u{10D6D}\u{10EAB}\u{10EAC}\u{10EFC}-\u{10EFF}\u{10F46}-\u{10F50}\u{10F82}-\u{10F85}\u{11001}\u{11038}-\u{11046}\u{11070}\u{11073}\u{11074}\u{1107F}-\u{11081}\u{110B3}-\u{110B6}\u{110B9}\u{110BA}\u{110C2}\u{11100}-\u{11102}\u{11127}-\u{1112B}\u{1112D}-\u{11134}\u{11173}\u{11180}\u{11181}\u{111B6}-\u{111BE}\u{111C9}-\u{111CC}\u{111CF}\u{1122F}-\u{11231}\u{11234}\u{11236}\u{11237}\u{1123E}\u{11241}\u{112DF}\u{112E3}-\u{112EA}\u{11300}\u{11301}\u{1133B}\u{1133C}\u{11340}\u{11366}-\u{1136C}\u{11370}-\u{11374}\u{113BB}-\u{113C0}\u{113CE}\u{113D0}\u{113D2}\u{113E1}\u{113E2}\u{11438}-\u{1143F}\u{11442}-\u{11444}\u{11446}\u{1145E}\u{114B3}-\u{114B8}\u{114BA}\u{114BF}\u{114C0}\u{114C2}\u{114C3}\u{115B2}-\u{115B5}\u{115BC}\u{115BD}\u{115BF}\u{115C0}\u{115DC}\u{115DD}\u{11633}-\u{1163A}\u{1163D}\u{1163F}\u{11640}\u{116AB}\u{116AD}\u{116B0}-\u{116B5}\u{116B7}\u{1171D}\u{1171F}\u{11722}-\u{11725}\u{11727}-\u{1172B}\u{1182F}-\u{11837}\u{11839}\u{1183A}\u{1193B}\u{1193C}\u{1193E}\u{11943}\u{119D4}-\u{119D7}\u{119DA}\u{119DB}\u{119E0}\u{11A01}-\u{11A0A}\u{11A33}-\u{11A38}\u{11A3B}-\u{11A3E}\u{11A47}\u{11A51}-\u{11A56}\u{11A59}-\u{11A5B}\u{11A8A}-\u{11A96}\u{11A98}\u{11A99}\u{11C30}-\u{11C36}\u{11C38}-\u{11C3D}\u{11C3F}\u{11C92}-\u{11CA7}\u{11CAA}-\u{11CB0}\u{11CB2}\u{11CB3}\u{11CB5}\u{11CB6}\u{11D31}-\u{11D36}\u{11D3A}\u{11D3C}\u{11D3D}\u{11D3F}-\u{11D45}\u{11D47}\u{11D90}\u{11D91}\u{11D95}\u{11D97}\u{11EF3}\u{11EF4}\u{11F00}\u{11F01}\u{11F36}-\u{11F3A}\u{11F40}\u{11F42}\u{11F5A}\u{13430}-\u{13440}\u{13447}-\u{13455}\u{1611E}-\u{16129}\u{1612D}-\u{1612F}\u{16AF0}-\u{16AF4}\u{16B30}-\u{16B36}\u{16F4F}\u{16F8F}-\u{16F92}\u{16FE4}\u{1BC9D}\u{1BC9E}\u{1BCA0}-\u{1BCA3}\u{1CF00}-\u{1CF2D}\u{1CF30}-\u{1CF46}\u{1D167}-\u{1D169}\u{1D173}-\u{1D182}\u{1D185}-\u{1D18B}\u{1D1AA}-\u{1D1AD}\u{1D242}-\u{1D244}\u{1DA00}-\u{1DA36}\u{1DA3B}-\u{1DA6C}\u{1DA75}\u{1DA84}\u{1DA9B}-\u{1DA9F}\u{1DAA1}-\u{1DAAF}\u{1E000}-\u{1E006}\u{1E008}-\u{1E018}\u{1E01B}-\u{1E021}\u{1E023}\u{1E024}\u{1E026}-\u{1E02A}\u{1E08F}\u{1E130}-\u{1E136}\u{1E2AE}\u{1E2EC}-\u{1E2EF}\u{1E4EC}-\u{1E4EF}\u{1E5EE}\u{1E5EF}\u{1E8D0}-\u{1E8D6}\u{1E944}-\u{1E94B}\u{E0001}\u{E0020}-\u{E007F}\u{E0100}-\u{E01EF}]*[\u0620\u0622-\u063F\u0641-\u064A\u066E\u066F\u0671-\u0673\u0675-\u06D3\u06D5\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u077F\u07CA-\u07EA\u0840-\u0858\u0860\u0862-\u0865\u0867-\u086A\u0870-\u0882\u0886\u0889-\u088E\u08A0-\u08AC\u08AE-\u08C8\u1807\u1820-\u1878\u1887-\u18A8\u18AA\uA840-\uA871\u{10AC0}-\u{10AC5}\u{10AC7}\u{10AC9}\u{10ACA}\u{10ACE}-\u{10AD6}\u{10AD8}-\u{10AE1}\u{10AE4}\u{10AEB}-\u{10AEF}\u{10B80}-\u{10B91}\u{10BA9}-\u{10BAE}\u{10D01}-\u{10D23}\u{10EC2}-\u{10EC4}\u{10F30}-\u{10F44}\u{10F51}-\u{10F54}\u{10F70}-\u{10F81}\u{10FB0}\u{10FB2}-\u{10FB6}\u{10FB8}-\u{10FBF}\u{10FC1}-\u{10FC4}\u{10FC9}\u{10FCA}\u{1E900}-\u{1E943}]/u;
    var bidiDomain = /[\u05BE\u05C0\u05C3\u05C6\u05D0-\u05EA\u05EF-\u05F4\u0600-\u0605\u0608\u060B\u060D\u061B-\u064A\u0660-\u0669\u066B-\u066F\u0671-\u06D5\u06DD\u06E5\u06E6\u06EE\u06EF\u06FA-\u070D\u070F\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u07FE-\u0815\u081A\u0824\u0828\u0830-\u083E\u0840-\u0858\u085E\u0860-\u086A\u0870-\u088E\u0890\u0891\u08A0-\u08C9\u08E2\u200F\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBC2\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFC\uFE70-\uFE74\uFE76-\uFEFC\u{10800}-\u{10805}\u{10808}\u{1080A}-\u{10835}\u{10837}\u{10838}\u{1083C}\u{1083F}-\u{10855}\u{10857}-\u{1089E}\u{108A7}-\u{108AF}\u{108E0}-\u{108F2}\u{108F4}\u{108F5}\u{108FB}-\u{1091B}\u{10920}-\u{10939}\u{1093F}\u{10980}-\u{109B7}\u{109BC}-\u{109CF}\u{109D2}-\u{10A00}\u{10A10}-\u{10A13}\u{10A15}-\u{10A17}\u{10A19}-\u{10A35}\u{10A40}-\u{10A48}\u{10A50}-\u{10A58}\u{10A60}-\u{10A9F}\u{10AC0}-\u{10AE4}\u{10AEB}-\u{10AF6}\u{10B00}-\u{10B35}\u{10B40}-\u{10B55}\u{10B58}-\u{10B72}\u{10B78}-\u{10B91}\u{10B99}-\u{10B9C}\u{10BA9}-\u{10BAF}\u{10C00}-\u{10C48}\u{10C80}-\u{10CB2}\u{10CC0}-\u{10CF2}\u{10CFA}-\u{10D23}\u{10D30}-\u{10D39}\u{10D40}-\u{10D65}\u{10D6F}-\u{10D85}\u{10D8E}\u{10D8F}\u{10E60}-\u{10E7E}\u{10E80}-\u{10EA9}\u{10EAD}\u{10EB0}\u{10EB1}\u{10EC2}-\u{10EC4}\u{10F00}-\u{10F27}\u{10F30}-\u{10F45}\u{10F51}-\u{10F59}\u{10F70}-\u{10F81}\u{10F86}-\u{10F89}\u{10FB0}-\u{10FCB}\u{10FE0}-\u{10FF6}\u{1E800}-\u{1E8C4}\u{1E8C7}-\u{1E8CF}\u{1E900}-\u{1E943}\u{1E94B}\u{1E950}-\u{1E959}\u{1E95E}\u{1E95F}\u{1EC71}-\u{1ECB4}\u{1ED01}-\u{1ED3D}\u{1EE00}-\u{1EE03}\u{1EE05}-\u{1EE1F}\u{1EE21}\u{1EE22}\u{1EE24}\u{1EE27}\u{1EE29}-\u{1EE32}\u{1EE34}-\u{1EE37}\u{1EE39}\u{1EE3B}\u{1EE42}\u{1EE47}\u{1EE49}\u{1EE4B}\u{1EE4D}-\u{1EE4F}\u{1EE51}\u{1EE52}\u{1EE54}\u{1EE57}\u{1EE59}\u{1EE5B}\u{1EE5D}\u{1EE5F}\u{1EE61}\u{1EE62}\u{1EE64}\u{1EE67}-\u{1EE6A}\u{1EE6C}-\u{1EE72}\u{1EE74}-\u{1EE77}\u{1EE79}-\u{1EE7C}\u{1EE7E}\u{1EE80}-\u{1EE89}\u{1EE8B}-\u{1EE9B}\u{1EEA1}-\u{1EEA3}\u{1EEA5}-\u{1EEA9}\u{1EEAB}-\u{1EEBB}]/u;
    var bidiS1LTR = /[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02B8\u02BB-\u02C1\u02D0\u02D1\u02E0-\u02E4\u02EE\u0370-\u0373\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0482\u048A-\u052F\u0531-\u0556\u0559-\u0589\u0903-\u0939\u093B\u093D-\u0940\u0949-\u094C\u094E-\u0950\u0958-\u0961\u0964-\u0980\u0982\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD-\u09C0\u09C7\u09C8\u09CB\u09CC\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09FA\u09FC\u09FD\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3E-\u0A40\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A76\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD-\u0AC0\u0AC9\u0ACB\u0ACC\u0AD0\u0AE0\u0AE1\u0AE6-\u0AF0\u0AF9\u0B02\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B3E\u0B40\u0B47\u0B48\u0B4B\u0B4C\u0B57\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE\u0BBF\u0BC1\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCC\u0BD0\u0BD7\u0BE6-\u0BF2\u0C01-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C41-\u0C44\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C77\u0C7F\u0C80\u0C82-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD-\u0CC4\u0CC6-\u0CC8\u0CCA\u0CCB\u0CD5\u0CD6\u0CDD\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D02-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D-\u0D40\u0D46-\u0D48\u0D4A-\u0D4C\u0D4E\u0D4F\u0D54-\u0D61\u0D66-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCF-\u0DD1\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2-\u0DF4\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E4F-\u0E5B\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00-\u0F17\u0F1A-\u0F34\u0F36\u0F38\u0F3E-\u0F47\u0F49-\u0F6C\u0F7F\u0F85\u0F88-\u0F8C\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE-\u0FDA\u1000-\u102C\u1031\u1038\u103B\u103C\u103F-\u1057\u105A-\u105D\u1061-\u1070\u1075-\u1081\u1083\u1084\u1087-\u108C\u108E-\u109C\u109E-\u10C5\u10C7\u10CD\u10D0-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1360-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u167F\u1681-\u169A\u16A0-\u16F8\u1700-\u1711\u1715\u171F-\u1731\u1734-\u1736\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17B6\u17BE-\u17C5\u17C7\u17C8\u17D4-\u17DA\u17DC\u17E0-\u17E9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1923-\u1926\u1929-\u192B\u1930\u1931\u1933-\u1938\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A19\u1A1A\u1A1E-\u1A55\u1A57\u1A61\u1A63\u1A64\u1A6D-\u1A72\u1A80-\u1A89\u1A90-\u1A99\u1AA0-\u1AAD\u1B04-\u1B33\u1B35\u1B3B\u1B3D-\u1B41\u1B43-\u1B4C\u1B4E-\u1B6A\u1B74-\u1B7F\u1B82-\u1BA1\u1BA6\u1BA7\u1BAA\u1BAE-\u1BE5\u1BE7\u1BEA-\u1BEC\u1BEE\u1BF2\u1BF3\u1BFC-\u1C2B\u1C34\u1C35\u1C3B-\u1C49\u1C4D-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CC7\u1CD3\u1CE1\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5-\u1CF7\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200E\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u214F\u2160-\u2188\u2336-\u237A\u2395\u249C-\u24E9\u26AC\u2800-\u28FF\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D70\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u302E\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3190-\u31BF\u31F0-\u321C\u3220-\u324F\u3260-\u327B\u327F-\u32B0\u32C0-\u32CB\u32D0-\u3376\u337B-\u33DD\u33E0-\u33FE\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA60C\uA610-\uA62B\uA640-\uA66E\uA680-\uA69D\uA6A0-\uA6EF\uA6F2-\uA6F7\uA722-\uA787\uA789-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA824\uA827\uA830-\uA837\uA840-\uA873\uA880-\uA8C3\uA8CE-\uA8D9\uA8F2-\uA8FE\uA900-\uA925\uA92E-\uA946\uA952\uA953\uA95F-\uA97C\uA983-\uA9B2\uA9B4\uA9B5\uA9BA\uA9BB\uA9BE-\uA9CD\uA9CF-\uA9D9\uA9DE-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA2F\uAA30\uAA33\uAA34\uAA40-\uAA42\uAA44-\uAA4B\uAA4D\uAA50-\uAA59\uAA5C-\uAA7B\uAA7D-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAAEB\uAAEE-\uAAF5\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB69\uAB70-\uABE4\uABE6\uABE7\uABE9-\uABEC\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uD800-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC\u{10000}-\u{1000B}\u{1000D}-\u{10026}\u{10028}-\u{1003A}\u{1003C}\u{1003D}\u{1003F}-\u{1004D}\u{10050}-\u{1005D}\u{10080}-\u{100FA}\u{10100}\u{10102}\u{10107}-\u{10133}\u{10137}-\u{1013F}\u{1018D}\u{1018E}\u{101D0}-\u{101FC}\u{10280}-\u{1029C}\u{102A0}-\u{102D0}\u{10300}-\u{10323}\u{1032D}-\u{1034A}\u{10350}-\u{10375}\u{10380}-\u{1039D}\u{1039F}-\u{103C3}\u{103C8}-\u{103D5}\u{10400}-\u{1049D}\u{104A0}-\u{104A9}\u{104B0}-\u{104D3}\u{104D8}-\u{104FB}\u{10500}-\u{10527}\u{10530}-\u{10563}\u{1056F}-\u{1057A}\u{1057C}-\u{1058A}\u{1058C}-\u{10592}\u{10594}\u{10595}\u{10597}-\u{105A1}\u{105A3}-\u{105B1}\u{105B3}-\u{105B9}\u{105BB}\u{105BC}\u{105C0}-\u{105F3}\u{10600}-\u{10736}\u{10740}-\u{10755}\u{10760}-\u{10767}\u{10780}-\u{10785}\u{10787}-\u{107B0}\u{107B2}-\u{107BA}\u{11000}\u{11002}-\u{11037}\u{11047}-\u{1104D}\u{11066}-\u{1106F}\u{11071}\u{11072}\u{11075}\u{11082}-\u{110B2}\u{110B7}\u{110B8}\u{110BB}-\u{110C1}\u{110CD}\u{110D0}-\u{110E8}\u{110F0}-\u{110F9}\u{11103}-\u{11126}\u{1112C}\u{11136}-\u{11147}\u{11150}-\u{11172}\u{11174}-\u{11176}\u{11182}-\u{111B5}\u{111BF}-\u{111C8}\u{111CD}\u{111CE}\u{111D0}-\u{111DF}\u{111E1}-\u{111F4}\u{11200}-\u{11211}\u{11213}-\u{1122E}\u{11232}\u{11233}\u{11235}\u{11238}-\u{1123D}\u{1123F}\u{11240}\u{11280}-\u{11286}\u{11288}\u{1128A}-\u{1128D}\u{1128F}-\u{1129D}\u{1129F}-\u{112A9}\u{112B0}-\u{112DE}\u{112E0}-\u{112E2}\u{112F0}-\u{112F9}\u{11302}\u{11303}\u{11305}-\u{1130C}\u{1130F}\u{11310}\u{11313}-\u{11328}\u{1132A}-\u{11330}\u{11332}\u{11333}\u{11335}-\u{11339}\u{1133D}-\u{1133F}\u{11341}-\u{11344}\u{11347}\u{11348}\u{1134B}-\u{1134D}\u{11350}\u{11357}\u{1135D}-\u{11363}\u{11380}-\u{11389}\u{1138B}\u{1138E}\u{11390}-\u{113B5}\u{113B7}-\u{113BA}\u{113C2}\u{113C5}\u{113C7}-\u{113CA}\u{113CC}\u{113CD}\u{113CF}\u{113D1}\u{113D3}-\u{113D5}\u{113D7}\u{113D8}\u{11400}-\u{11437}\u{11440}\u{11441}\u{11445}\u{11447}-\u{1145B}\u{1145D}\u{1145F}-\u{11461}\u{11480}-\u{114B2}\u{114B9}\u{114BB}-\u{114BE}\u{114C1}\u{114C4}-\u{114C7}\u{114D0}-\u{114D9}\u{11580}-\u{115B1}\u{115B8}-\u{115BB}\u{115BE}\u{115C1}-\u{115DB}\u{11600}-\u{11632}\u{1163B}\u{1163C}\u{1163E}\u{11641}-\u{11644}\u{11650}-\u{11659}\u{11680}-\u{116AA}\u{116AC}\u{116AE}\u{116AF}\u{116B6}\u{116B8}\u{116B9}\u{116C0}-\u{116C9}\u{116D0}-\u{116E3}\u{11700}-\u{1171A}\u{1171E}\u{11720}\u{11721}\u{11726}\u{11730}-\u{11746}\u{11800}-\u{1182E}\u{11838}\u{1183B}\u{118A0}-\u{118F2}\u{118FF}-\u{11906}\u{11909}\u{1190C}-\u{11913}\u{11915}\u{11916}\u{11918}-\u{11935}\u{11937}\u{11938}\u{1193D}\u{1193F}-\u{11942}\u{11944}-\u{11946}\u{11950}-\u{11959}\u{119A0}-\u{119A7}\u{119AA}-\u{119D3}\u{119DC}-\u{119DF}\u{119E1}-\u{119E4}\u{11A00}\u{11A07}\u{11A08}\u{11A0B}-\u{11A32}\u{11A39}\u{11A3A}\u{11A3F}-\u{11A46}\u{11A50}\u{11A57}\u{11A58}\u{11A5C}-\u{11A89}\u{11A97}\u{11A9A}-\u{11AA2}\u{11AB0}-\u{11AF8}\u{11B00}-\u{11B09}\u{11BC0}-\u{11BE1}\u{11BF0}-\u{11BF9}\u{11C00}-\u{11C08}\u{11C0A}-\u{11C2F}\u{11C3E}-\u{11C45}\u{11C50}-\u{11C6C}\u{11C70}-\u{11C8F}\u{11CA9}\u{11CB1}\u{11CB4}\u{11D00}-\u{11D06}\u{11D08}\u{11D09}\u{11D0B}-\u{11D30}\u{11D46}\u{11D50}-\u{11D59}\u{11D60}-\u{11D65}\u{11D67}\u{11D68}\u{11D6A}-\u{11D8E}\u{11D93}\u{11D94}\u{11D96}\u{11D98}\u{11DA0}-\u{11DA9}\u{11EE0}-\u{11EF2}\u{11EF5}-\u{11EF8}\u{11F02}-\u{11F10}\u{11F12}-\u{11F35}\u{11F3E}\u{11F3F}\u{11F41}\u{11F43}-\u{11F59}\u{11FB0}\u{11FC0}-\u{11FD4}\u{11FFF}-\u{12399}\u{12400}-\u{1246E}\u{12470}-\u{12474}\u{12480}-\u{12543}\u{12F90}-\u{12FF2}\u{13000}-\u{1343F}\u{13441}-\u{13446}\u{13460}-\u{143FA}\u{14400}-\u{14646}\u{16100}-\u{1611D}\u{1612A}-\u{1612C}\u{16130}-\u{16139}\u{16800}-\u{16A38}\u{16A40}-\u{16A5E}\u{16A60}-\u{16A69}\u{16A6E}-\u{16ABE}\u{16AC0}-\u{16AC9}\u{16AD0}-\u{16AED}\u{16AF5}\u{16B00}-\u{16B2F}\u{16B37}-\u{16B45}\u{16B50}-\u{16B59}\u{16B5B}-\u{16B61}\u{16B63}-\u{16B77}\u{16B7D}-\u{16B8F}\u{16D40}-\u{16D79}\u{16E40}-\u{16E9A}\u{16F00}-\u{16F4A}\u{16F50}-\u{16F87}\u{16F93}-\u{16F9F}\u{16FE0}\u{16FE1}\u{16FE3}\u{16FF0}\u{16FF1}\u{17000}-\u{187F7}\u{18800}-\u{18CD5}\u{18CFF}-\u{18D08}\u{1AFF0}-\u{1AFF3}\u{1AFF5}-\u{1AFFB}\u{1AFFD}\u{1AFFE}\u{1B000}-\u{1B122}\u{1B132}\u{1B150}-\u{1B152}\u{1B155}\u{1B164}-\u{1B167}\u{1B170}-\u{1B2FB}\u{1BC00}-\u{1BC6A}\u{1BC70}-\u{1BC7C}\u{1BC80}-\u{1BC88}\u{1BC90}-\u{1BC99}\u{1BC9C}\u{1BC9F}\u{1CCD6}-\u{1CCEF}\u{1CF50}-\u{1CFC3}\u{1D000}-\u{1D0F5}\u{1D100}-\u{1D126}\u{1D129}-\u{1D166}\u{1D16A}-\u{1D172}\u{1D183}\u{1D184}\u{1D18C}-\u{1D1A9}\u{1D1AE}-\u{1D1E8}\u{1D2C0}-\u{1D2D3}\u{1D2E0}-\u{1D2F3}\u{1D360}-\u{1D378}\u{1D400}-\u{1D454}\u{1D456}-\u{1D49C}\u{1D49E}\u{1D49F}\u{1D4A2}\u{1D4A5}\u{1D4A6}\u{1D4A9}-\u{1D4AC}\u{1D4AE}-\u{1D4B9}\u{1D4BB}\u{1D4BD}-\u{1D4C3}\u{1D4C5}-\u{1D505}\u{1D507}-\u{1D50A}\u{1D50D}-\u{1D514}\u{1D516}-\u{1D51C}\u{1D51E}-\u{1D539}\u{1D53B}-\u{1D53E}\u{1D540}-\u{1D544}\u{1D546}\u{1D54A}-\u{1D550}\u{1D552}-\u{1D6A5}\u{1D6A8}-\u{1D6C0}\u{1D6C2}-\u{1D6DA}\u{1D6DC}-\u{1D6FA}\u{1D6FC}-\u{1D714}\u{1D716}-\u{1D734}\u{1D736}-\u{1D74E}\u{1D750}-\u{1D76E}\u{1D770}-\u{1D788}\u{1D78A}-\u{1D7A8}\u{1D7AA}-\u{1D7C2}\u{1D7C4}-\u{1D7CB}\u{1D800}-\u{1D9FF}\u{1DA37}-\u{1DA3A}\u{1DA6D}-\u{1DA74}\u{1DA76}-\u{1DA83}\u{1DA85}-\u{1DA8B}\u{1DF00}-\u{1DF1E}\u{1DF25}-\u{1DF2A}\u{1E030}-\u{1E06D}\u{1E100}-\u{1E12C}\u{1E137}-\u{1E13D}\u{1E140}-\u{1E149}\u{1E14E}\u{1E14F}\u{1E290}-\u{1E2AD}\u{1E2C0}-\u{1E2EB}\u{1E2F0}-\u{1E2F9}\u{1E4D0}-\u{1E4EB}\u{1E4F0}-\u{1E4F9}\u{1E5D0}-\u{1E5ED}\u{1E5F0}-\u{1E5FA}\u{1E5FF}\u{1E7E0}-\u{1E7E6}\u{1E7E8}-\u{1E7EB}\u{1E7ED}\u{1E7EE}\u{1E7F0}-\u{1E7FE}\u{1F110}-\u{1F12E}\u{1F130}-\u{1F169}\u{1F170}-\u{1F1AC}\u{1F1E6}-\u{1F202}\u{1F210}-\u{1F23B}\u{1F240}-\u{1F248}\u{1F250}\u{1F251}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B739}\u{2B740}-\u{2B81D}\u{2B820}-\u{2CEA1}\u{2CEB0}-\u{2EBE0}\u{2EBF0}-\u{2EE5D}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}\u{31350}-\u{323AF}\u{F0000}-\u{FFFFD}\u{100000}-\u{10FFFD}]/u;
    var bidiS1RTL = /[\u05BE\u05C0\u05C3\u05C6\u05D0-\u05EA\u05EF-\u05F4\u0608\u060B\u060D\u061B-\u064A\u066D-\u066F\u0671-\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u070D\u070F\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u07FE-\u0815\u081A\u0824\u0828\u0830-\u083E\u0840-\u0858\u085E\u0860-\u086A\u0870-\u088E\u08A0-\u08C9\u200F\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBC2\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFC\uFE70-\uFE74\uFE76-\uFEFC\u{10800}-\u{10805}\u{10808}\u{1080A}-\u{10835}\u{10837}\u{10838}\u{1083C}\u{1083F}-\u{10855}\u{10857}-\u{1089E}\u{108A7}-\u{108AF}\u{108E0}-\u{108F2}\u{108F4}\u{108F5}\u{108FB}-\u{1091B}\u{10920}-\u{10939}\u{1093F}\u{10980}-\u{109B7}\u{109BC}-\u{109CF}\u{109D2}-\u{10A00}\u{10A10}-\u{10A13}\u{10A15}-\u{10A17}\u{10A19}-\u{10A35}\u{10A40}-\u{10A48}\u{10A50}-\u{10A58}\u{10A60}-\u{10A9F}\u{10AC0}-\u{10AE4}\u{10AEB}-\u{10AF6}\u{10B00}-\u{10B35}\u{10B40}-\u{10B55}\u{10B58}-\u{10B72}\u{10B78}-\u{10B91}\u{10B99}-\u{10B9C}\u{10BA9}-\u{10BAF}\u{10C00}-\u{10C48}\u{10C80}-\u{10CB2}\u{10CC0}-\u{10CF2}\u{10CFA}-\u{10D23}\u{10D4A}-\u{10D65}\u{10D6F}-\u{10D85}\u{10D8E}\u{10D8F}\u{10E80}-\u{10EA9}\u{10EAD}\u{10EB0}\u{10EB1}\u{10EC2}-\u{10EC4}\u{10F00}-\u{10F27}\u{10F30}-\u{10F45}\u{10F51}-\u{10F59}\u{10F70}-\u{10F81}\u{10F86}-\u{10F89}\u{10FB0}-\u{10FCB}\u{10FE0}-\u{10FF6}\u{1E800}-\u{1E8C4}\u{1E8C7}-\u{1E8CF}\u{1E900}-\u{1E943}\u{1E94B}\u{1E950}-\u{1E959}\u{1E95E}\u{1E95F}\u{1EC71}-\u{1ECB4}\u{1ED01}-\u{1ED3D}\u{1EE00}-\u{1EE03}\u{1EE05}-\u{1EE1F}\u{1EE21}\u{1EE22}\u{1EE24}\u{1EE27}\u{1EE29}-\u{1EE32}\u{1EE34}-\u{1EE37}\u{1EE39}\u{1EE3B}\u{1EE42}\u{1EE47}\u{1EE49}\u{1EE4B}\u{1EE4D}-\u{1EE4F}\u{1EE51}\u{1EE52}\u{1EE54}\u{1EE57}\u{1EE59}\u{1EE5B}\u{1EE5D}\u{1EE5F}\u{1EE61}\u{1EE62}\u{1EE64}\u{1EE67}-\u{1EE6A}\u{1EE6C}-\u{1EE72}\u{1EE74}-\u{1EE77}\u{1EE79}-\u{1EE7C}\u{1EE7E}\u{1EE80}-\u{1EE89}\u{1EE8B}-\u{1EE9B}\u{1EEA1}-\u{1EEA3}\u{1EEA5}-\u{1EEA9}\u{1EEAB}-\u{1EEBB}]/u;
    var bidiS2 = /^[\0-\x08\x0E-\x1B!-@\[-`\{-\x84\x86-\xA9\xAB-\xB4\xB6-\xB9\xBB-\xBF\xD7\xF7\u02B9\u02BA\u02C2-\u02CF\u02D2-\u02DF\u02E5-\u02ED\u02EF-\u036F\u0374\u0375\u037E\u0384\u0385\u0387\u03F6\u0483-\u0489\u058A\u058D-\u058F\u0591-\u05C7\u05D0-\u05EA\u05EF-\u05F4\u0600-\u070D\u070F-\u074A\u074D-\u07B1\u07C0-\u07FA\u07FD-\u082D\u0830-\u083E\u0840-\u085B\u085E\u0860-\u086A\u0870-\u088E\u0890\u0891\u0897-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963\u0981\u09BC\u09C1-\u09C4\u09CD\u09E2\u09E3\u09F2\u09F3\u09FB\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0ACD\u0AE2\u0AE3\u0AF1\u0AFA-\u0AFF\u0B01\u0B3C\u0B3F\u0B41-\u0B44\u0B4D\u0B55\u0B56\u0B62\u0B63\u0B82\u0BC0\u0BCD\u0BF3-\u0BFA\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C78-\u0C7E\u0C81\u0CBC\u0CCC\u0CCD\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D41-\u0D44\u0D4D\u0D62\u0D63\u0D81\u0DCA\u0DD2-\u0DD4\u0DD6\u0E31\u0E34-\u0E3A\u0E3F\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39-\u0F3D\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1390-\u1399\u1400\u169B\u169C\u1712-\u1714\u1732\u1733\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DB\u17DD\u17F0-\u17F9\u1800-\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1940\u1944\u1945\u19DE-\u19FF\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1ACE\u1B00-\u1B03\u1B34\u1B36-\u1B3A\u1B3C\u1B42\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8\u1BA9\u1BAB-\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF1\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u200B-\u200D\u200F-\u2027\u202F-\u205E\u2060-\u2064\u206A-\u2070\u2074-\u207E\u2080-\u208E\u20A0-\u20C0\u20D0-\u20F0\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u2150-\u215F\u2189-\u218B\u2190-\u2335\u237B-\u2394\u2396-\u2429\u2440-\u244A\u2460-\u249B\u24EA-\u26AB\u26AD-\u27FF\u2900-\u2B73\u2B76-\u2B95\u2B97-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF9-\u2CFF\u2D7F\u2DE0-\u2E5D\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3001-\u3004\u3008-\u3020\u302A-\u302D\u3030\u3036\u3037\u303D-\u303F\u3099-\u309C\u30A0\u30FB\u31C0-\u31E5\u31EF\u321D\u321E\u3250-\u325F\u327C-\u327E\u32B1-\u32BF\u32CC-\u32CF\u3377-\u337A\u33DE\u33DF\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA60D-\uA60F\uA66F-\uA67F\uA69E\uA69F\uA6F0\uA6F1\uA700-\uA721\uA788\uA802\uA806\uA80B\uA825\uA826\uA828-\uA82C\uA838\uA839\uA874-\uA877\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uAAF6\uAB6A\uAB6B\uABE5\uABE8\uABED\uFB1D-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBC2\uFBD3-\uFD8F\uFD92-\uFDC7\uFDCF\uFDF0-\uFE19\uFE20-\uFE52\uFE54-\uFE66\uFE68-\uFE6B\uFE70-\uFE74\uFE76-\uFEFC\uFEFF\uFF01-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFF9-\uFFFD\u{10101}\u{10140}-\u{1018C}\u{10190}-\u{1019C}\u{101A0}\u{101FD}\u{102E0}-\u{102FB}\u{10376}-\u{1037A}\u{10800}-\u{10805}\u{10808}\u{1080A}-\u{10835}\u{10837}\u{10838}\u{1083C}\u{1083F}-\u{10855}\u{10857}-\u{1089E}\u{108A7}-\u{108AF}\u{108E0}-\u{108F2}\u{108F4}\u{108F5}\u{108FB}-\u{1091B}\u{1091F}-\u{10939}\u{1093F}\u{10980}-\u{109B7}\u{109BC}-\u{109CF}\u{109D2}-\u{10A03}\u{10A05}\u{10A06}\u{10A0C}-\u{10A13}\u{10A15}-\u{10A17}\u{10A19}-\u{10A35}\u{10A38}-\u{10A3A}\u{10A3F}-\u{10A48}\u{10A50}-\u{10A58}\u{10A60}-\u{10A9F}\u{10AC0}-\u{10AE6}\u{10AEB}-\u{10AF6}\u{10B00}-\u{10B35}\u{10B39}-\u{10B55}\u{10B58}-\u{10B72}\u{10B78}-\u{10B91}\u{10B99}-\u{10B9C}\u{10BA9}-\u{10BAF}\u{10C00}-\u{10C48}\u{10C80}-\u{10CB2}\u{10CC0}-\u{10CF2}\u{10CFA}-\u{10D27}\u{10D30}-\u{10D39}\u{10D40}-\u{10D65}\u{10D69}-\u{10D85}\u{10D8E}\u{10D8F}\u{10E60}-\u{10E7E}\u{10E80}-\u{10EA9}\u{10EAB}-\u{10EAD}\u{10EB0}\u{10EB1}\u{10EC2}-\u{10EC4}\u{10EFC}-\u{10F27}\u{10F30}-\u{10F59}\u{10F70}-\u{10F89}\u{10FB0}-\u{10FCB}\u{10FE0}-\u{10FF6}\u{11001}\u{11038}-\u{11046}\u{11052}-\u{11065}\u{11070}\u{11073}\u{11074}\u{1107F}-\u{11081}\u{110B3}-\u{110B6}\u{110B9}\u{110BA}\u{110C2}\u{11100}-\u{11102}\u{11127}-\u{1112B}\u{1112D}-\u{11134}\u{11173}\u{11180}\u{11181}\u{111B6}-\u{111BE}\u{111C9}-\u{111CC}\u{111CF}\u{1122F}-\u{11231}\u{11234}\u{11236}\u{11237}\u{1123E}\u{11241}\u{112DF}\u{112E3}-\u{112EA}\u{11300}\u{11301}\u{1133B}\u{1133C}\u{11340}\u{11366}-\u{1136C}\u{11370}-\u{11374}\u{113BB}-\u{113C0}\u{113CE}\u{113D0}\u{113D2}\u{113E1}\u{113E2}\u{11438}-\u{1143F}\u{11442}-\u{11444}\u{11446}\u{1145E}\u{114B3}-\u{114B8}\u{114BA}\u{114BF}\u{114C0}\u{114C2}\u{114C3}\u{115B2}-\u{115B5}\u{115BC}\u{115BD}\u{115BF}\u{115C0}\u{115DC}\u{115DD}\u{11633}-\u{1163A}\u{1163D}\u{1163F}\u{11640}\u{11660}-\u{1166C}\u{116AB}\u{116AD}\u{116B0}-\u{116B5}\u{116B7}\u{1171D}\u{1171F}\u{11722}-\u{11725}\u{11727}-\u{1172B}\u{1182F}-\u{11837}\u{11839}\u{1183A}\u{1193B}\u{1193C}\u{1193E}\u{11943}\u{119D4}-\u{119D7}\u{119DA}\u{119DB}\u{119E0}\u{11A01}-\u{11A06}\u{11A09}\u{11A0A}\u{11A33}-\u{11A38}\u{11A3B}-\u{11A3E}\u{11A47}\u{11A51}-\u{11A56}\u{11A59}-\u{11A5B}\u{11A8A}-\u{11A96}\u{11A98}\u{11A99}\u{11C30}-\u{11C36}\u{11C38}-\u{11C3D}\u{11C92}-\u{11CA7}\u{11CAA}-\u{11CB0}\u{11CB2}\u{11CB3}\u{11CB5}\u{11CB6}\u{11D31}-\u{11D36}\u{11D3A}\u{11D3C}\u{11D3D}\u{11D3F}-\u{11D45}\u{11D47}\u{11D90}\u{11D91}\u{11D95}\u{11D97}\u{11EF3}\u{11EF4}\u{11F00}\u{11F01}\u{11F36}-\u{11F3A}\u{11F40}\u{11F42}\u{11F5A}\u{11FD5}-\u{11FF1}\u{13440}\u{13447}-\u{13455}\u{1611E}-\u{16129}\u{1612D}-\u{1612F}\u{16AF0}-\u{16AF4}\u{16B30}-\u{16B36}\u{16F4F}\u{16F8F}-\u{16F92}\u{16FE2}\u{16FE4}\u{1BC9D}\u{1BC9E}\u{1BCA0}-\u{1BCA3}\u{1CC00}-\u{1CCD5}\u{1CCF0}-\u{1CCF9}\u{1CD00}-\u{1CEB3}\u{1CF00}-\u{1CF2D}\u{1CF30}-\u{1CF46}\u{1D167}-\u{1D169}\u{1D173}-\u{1D182}\u{1D185}-\u{1D18B}\u{1D1AA}-\u{1D1AD}\u{1D1E9}\u{1D1EA}\u{1D200}-\u{1D245}\u{1D300}-\u{1D356}\u{1D6C1}\u{1D6DB}\u{1D6FB}\u{1D715}\u{1D735}\u{1D74F}\u{1D76F}\u{1D789}\u{1D7A9}\u{1D7C3}\u{1D7CE}-\u{1D7FF}\u{1DA00}-\u{1DA36}\u{1DA3B}-\u{1DA6C}\u{1DA75}\u{1DA84}\u{1DA9B}-\u{1DA9F}\u{1DAA1}-\u{1DAAF}\u{1E000}-\u{1E006}\u{1E008}-\u{1E018}\u{1E01B}-\u{1E021}\u{1E023}\u{1E024}\u{1E026}-\u{1E02A}\u{1E08F}\u{1E130}-\u{1E136}\u{1E2AE}\u{1E2EC}-\u{1E2EF}\u{1E2FF}\u{1E4EC}-\u{1E4EF}\u{1E5EE}\u{1E5EF}\u{1E800}-\u{1E8C4}\u{1E8C7}-\u{1E8D6}\u{1E900}-\u{1E94B}\u{1E950}-\u{1E959}\u{1E95E}\u{1E95F}\u{1EC71}-\u{1ECB4}\u{1ED01}-\u{1ED3D}\u{1EE00}-\u{1EE03}\u{1EE05}-\u{1EE1F}\u{1EE21}\u{1EE22}\u{1EE24}\u{1EE27}\u{1EE29}-\u{1EE32}\u{1EE34}-\u{1EE37}\u{1EE39}\u{1EE3B}\u{1EE42}\u{1EE47}\u{1EE49}\u{1EE4B}\u{1EE4D}-\u{1EE4F}\u{1EE51}\u{1EE52}\u{1EE54}\u{1EE57}\u{1EE59}\u{1EE5B}\u{1EE5D}\u{1EE5F}\u{1EE61}\u{1EE62}\u{1EE64}\u{1EE67}-\u{1EE6A}\u{1EE6C}-\u{1EE72}\u{1EE74}-\u{1EE77}\u{1EE79}-\u{1EE7C}\u{1EE7E}\u{1EE80}-\u{1EE89}\u{1EE8B}-\u{1EE9B}\u{1EEA1}-\u{1EEA3}\u{1EEA5}-\u{1EEA9}\u{1EEAB}-\u{1EEBB}\u{1EEF0}\u{1EEF1}\u{1F000}-\u{1F02B}\u{1F030}-\u{1F093}\u{1F0A0}-\u{1F0AE}\u{1F0B1}-\u{1F0BF}\u{1F0C1}-\u{1F0CF}\u{1F0D1}-\u{1F0F5}\u{1F100}-\u{1F10F}\u{1F12F}\u{1F16A}-\u{1F16F}\u{1F1AD}\u{1F260}-\u{1F265}\u{1F300}-\u{1F6D7}\u{1F6DC}-\u{1F6EC}\u{1F6F0}-\u{1F6FC}\u{1F700}-\u{1F776}\u{1F77B}-\u{1F7D9}\u{1F7E0}-\u{1F7EB}\u{1F7F0}\u{1F800}-\u{1F80B}\u{1F810}-\u{1F847}\u{1F850}-\u{1F859}\u{1F860}-\u{1F887}\u{1F890}-\u{1F8AD}\u{1F8B0}-\u{1F8BB}\u{1F8C0}\u{1F8C1}\u{1F900}-\u{1FA53}\u{1FA60}-\u{1FA6D}\u{1FA70}-\u{1FA7C}\u{1FA80}-\u{1FA89}\u{1FA8F}-\u{1FAC6}\u{1FACE}-\u{1FADC}\u{1FADF}-\u{1FAE9}\u{1FAF0}-\u{1FAF8}\u{1FB00}-\u{1FB92}\u{1FB94}-\u{1FBF9}\u{E0001}\u{E0020}-\u{E007F}\u{E0100}-\u{E01EF}]*$/u;
    var bidiS3 = /[0-9\xB2\xB3\xB9\u05BE\u05C0\u05C3\u05C6\u05D0-\u05EA\u05EF-\u05F4\u0600-\u0605\u0608\u060B\u060D\u061B-\u064A\u0660-\u0669\u066B-\u066F\u0671-\u06D5\u06DD\u06E5\u06E6\u06EE-\u070D\u070F\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u07FE-\u0815\u081A\u0824\u0828\u0830-\u083E\u0840-\u0858\u085E\u0860-\u086A\u0870-\u088E\u0890\u0891\u08A0-\u08C9\u08E2\u200F\u2070\u2074-\u2079\u2080-\u2089\u2488-\u249B\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBC2\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFC\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\u{102E1}-\u{102FB}\u{10800}-\u{10805}\u{10808}\u{1080A}-\u{10835}\u{10837}\u{10838}\u{1083C}\u{1083F}-\u{10855}\u{10857}-\u{1089E}\u{108A7}-\u{108AF}\u{108E0}-\u{108F2}\u{108F4}\u{108F5}\u{108FB}-\u{1091B}\u{10920}-\u{10939}\u{1093F}\u{10980}-\u{109B7}\u{109BC}-\u{109CF}\u{109D2}-\u{10A00}\u{10A10}-\u{10A13}\u{10A15}-\u{10A17}\u{10A19}-\u{10A35}\u{10A40}-\u{10A48}\u{10A50}-\u{10A58}\u{10A60}-\u{10A9F}\u{10AC0}-\u{10AE4}\u{10AEB}-\u{10AF6}\u{10B00}-\u{10B35}\u{10B40}-\u{10B55}\u{10B58}-\u{10B72}\u{10B78}-\u{10B91}\u{10B99}-\u{10B9C}\u{10BA9}-\u{10BAF}\u{10C00}-\u{10C48}\u{10C80}-\u{10CB2}\u{10CC0}-\u{10CF2}\u{10CFA}-\u{10D23}\u{10D30}-\u{10D39}\u{10D40}-\u{10D65}\u{10D6F}-\u{10D85}\u{10D8E}\u{10D8F}\u{10E60}-\u{10E7E}\u{10E80}-\u{10EA9}\u{10EAD}\u{10EB0}\u{10EB1}\u{10EC2}-\u{10EC4}\u{10F00}-\u{10F27}\u{10F30}-\u{10F45}\u{10F51}-\u{10F59}\u{10F70}-\u{10F81}\u{10F86}-\u{10F89}\u{10FB0}-\u{10FCB}\u{10FE0}-\u{10FF6}\u{1CCF0}-\u{1CCF9}\u{1D7CE}-\u{1D7FF}\u{1E800}-\u{1E8C4}\u{1E8C7}-\u{1E8CF}\u{1E900}-\u{1E943}\u{1E94B}\u{1E950}-\u{1E959}\u{1E95E}\u{1E95F}\u{1EC71}-\u{1ECB4}\u{1ED01}-\u{1ED3D}\u{1EE00}-\u{1EE03}\u{1EE05}-\u{1EE1F}\u{1EE21}\u{1EE22}\u{1EE24}\u{1EE27}\u{1EE29}-\u{1EE32}\u{1EE34}-\u{1EE37}\u{1EE39}\u{1EE3B}\u{1EE42}\u{1EE47}\u{1EE49}\u{1EE4B}\u{1EE4D}-\u{1EE4F}\u{1EE51}\u{1EE52}\u{1EE54}\u{1EE57}\u{1EE59}\u{1EE5B}\u{1EE5D}\u{1EE5F}\u{1EE61}\u{1EE62}\u{1EE64}\u{1EE67}-\u{1EE6A}\u{1EE6C}-\u{1EE72}\u{1EE74}-\u{1EE77}\u{1EE79}-\u{1EE7C}\u{1EE7E}\u{1EE80}-\u{1EE89}\u{1EE8B}-\u{1EE9B}\u{1EEA1}-\u{1EEA3}\u{1EEA5}-\u{1EEA9}\u{1EEAB}-\u{1EEBB}\u{1F100}-\u{1F10A}\u{1FBF0}-\u{1FBF9}][\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963\u0981\u09BC\u09C1-\u09C4\u09CD\u09E2\u09E3\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01\u0B3C\u0B3F\u0B41-\u0B44\u0B4D\u0B55\u0B56\u0B62\u0B63\u0B82\u0BC0\u0BCD\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81\u0CBC\u0CCC\u0CCD\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D41-\u0D44\u0D4D\u0D62\u0D63\u0D81\u0DCA\u0DD2-\u0DD4\u0DD6\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1712-\u1714\u1732\u1733\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1ACE\u1B00-\u1B03\u1B34\u1B36-\u1B3A\u1B3C\u1B42\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8\u1BA9\u1BAB-\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF1\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302D\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA825\uA826\uA82C\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uAAF6\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\u{101FD}\u{102E0}\u{10376}-\u{1037A}\u{10A01}-\u{10A03}\u{10A05}\u{10A06}\u{10A0C}-\u{10A0F}\u{10A38}-\u{10A3A}\u{10A3F}\u{10AE5}\u{10AE6}\u{10D24}-\u{10D27}\u{10D69}-\u{10D6D}\u{10EAB}\u{10EAC}\u{10EFC}-\u{10EFF}\u{10F46}-\u{10F50}\u{10F82}-\u{10F85}\u{11001}\u{11038}-\u{11046}\u{11070}\u{11073}\u{11074}\u{1107F}-\u{11081}\u{110B3}-\u{110B6}\u{110B9}\u{110BA}\u{110C2}\u{11100}-\u{11102}\u{11127}-\u{1112B}\u{1112D}-\u{11134}\u{11173}\u{11180}\u{11181}\u{111B6}-\u{111BE}\u{111C9}-\u{111CC}\u{111CF}\u{1122F}-\u{11231}\u{11234}\u{11236}\u{11237}\u{1123E}\u{11241}\u{112DF}\u{112E3}-\u{112EA}\u{11300}\u{11301}\u{1133B}\u{1133C}\u{11340}\u{11366}-\u{1136C}\u{11370}-\u{11374}\u{113BB}-\u{113C0}\u{113CE}\u{113D0}\u{113D2}\u{113E1}\u{113E2}\u{11438}-\u{1143F}\u{11442}-\u{11444}\u{11446}\u{1145E}\u{114B3}-\u{114B8}\u{114BA}\u{114BF}\u{114C0}\u{114C2}\u{114C3}\u{115B2}-\u{115B5}\u{115BC}\u{115BD}\u{115BF}\u{115C0}\u{115DC}\u{115DD}\u{11633}-\u{1163A}\u{1163D}\u{1163F}\u{11640}\u{116AB}\u{116AD}\u{116B0}-\u{116B5}\u{116B7}\u{1171D}\u{1171F}\u{11722}-\u{11725}\u{11727}-\u{1172B}\u{1182F}-\u{11837}\u{11839}\u{1183A}\u{1193B}\u{1193C}\u{1193E}\u{11943}\u{119D4}-\u{119D7}\u{119DA}\u{119DB}\u{119E0}\u{11A01}-\u{11A06}\u{11A09}\u{11A0A}\u{11A33}-\u{11A38}\u{11A3B}-\u{11A3E}\u{11A47}\u{11A51}-\u{11A56}\u{11A59}-\u{11A5B}\u{11A8A}-\u{11A96}\u{11A98}\u{11A99}\u{11C30}-\u{11C36}\u{11C38}-\u{11C3D}\u{11C92}-\u{11CA7}\u{11CAA}-\u{11CB0}\u{11CB2}\u{11CB3}\u{11CB5}\u{11CB6}\u{11D31}-\u{11D36}\u{11D3A}\u{11D3C}\u{11D3D}\u{11D3F}-\u{11D45}\u{11D47}\u{11D90}\u{11D91}\u{11D95}\u{11D97}\u{11EF3}\u{11EF4}\u{11F00}\u{11F01}\u{11F36}-\u{11F3A}\u{11F40}\u{11F42}\u{11F5A}\u{13440}\u{13447}-\u{13455}\u{1611E}-\u{16129}\u{1612D}-\u{1612F}\u{16AF0}-\u{16AF4}\u{16B30}-\u{16B36}\u{16F4F}\u{16F8F}-\u{16F92}\u{16FE4}\u{1BC9D}\u{1BC9E}\u{1CF00}-\u{1CF2D}\u{1CF30}-\u{1CF46}\u{1D167}-\u{1D169}\u{1D17B}-\u{1D182}\u{1D185}-\u{1D18B}\u{1D1AA}-\u{1D1AD}\u{1D242}-\u{1D244}\u{1DA00}-\u{1DA36}\u{1DA3B}-\u{1DA6C}\u{1DA75}\u{1DA84}\u{1DA9B}-\u{1DA9F}\u{1DAA1}-\u{1DAAF}\u{1E000}-\u{1E006}\u{1E008}-\u{1E018}\u{1E01B}-\u{1E021}\u{1E023}\u{1E024}\u{1E026}-\u{1E02A}\u{1E08F}\u{1E130}-\u{1E136}\u{1E2AE}\u{1E2EC}-\u{1E2EF}\u{1E4EC}-\u{1E4EF}\u{1E5EE}\u{1E5EF}\u{1E8D0}-\u{1E8D6}\u{1E944}-\u{1E94A}\u{E0100}-\u{E01EF}]*$/u;
    var bidiS4EN = /[0-9\xB2\xB3\xB9\u06F0-\u06F9\u2070\u2074-\u2079\u2080-\u2089\u2488-\u249B\uFF10-\uFF19\u{102E1}-\u{102FB}\u{1CCF0}-\u{1CCF9}\u{1D7CE}-\u{1D7FF}\u{1F100}-\u{1F10A}\u{1FBF0}-\u{1FBF9}]/u;
    var bidiS4AN = /[\u0600-\u0605\u0660-\u0669\u066B\u066C\u06DD\u0890\u0891\u08E2\u{10D30}-\u{10D39}\u{10D40}-\u{10D49}\u{10E60}-\u{10E7E}]/u;
    var bidiS5 = /^[\0-\x08\x0E-\x1B!-\x84\x86-\u0377\u037A-\u037F\u0384-\u038A\u038C\u038E-\u03A1\u03A3-\u052F\u0531-\u0556\u0559-\u058A\u058D-\u058F\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0606\u0607\u0609\u060A\u060C\u060E-\u061A\u064B-\u065F\u066A\u0670\u06D6-\u06DC\u06DE-\u06E4\u06E7-\u06ED\u06F0-\u06F9\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07F6-\u07F9\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A76\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AF1\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B77\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BFA\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C77-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDD\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4F\u0D54-\u0D63\u0D66-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2-\u0DF4\u0E01-\u0E3A\u0E3F-\u0E5B\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00-\u0F47\u0F49-\u0F6C\u0F71-\u0F97\u0F99-\u0FBC\u0FBE-\u0FCC\u0FCE-\u0FDA\u1000-\u10C5\u10C7\u10CD\u10D0-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u137C\u1380-\u1399\u13A0-\u13F5\u13F8-\u13FD\u1400-\u167F\u1681-\u169C\u16A0-\u16F8\u1700-\u1715\u171F-\u1736\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17DD\u17E0-\u17E9\u17F0-\u17F9\u1800-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1940\u1944-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u19DE-\u1A1B\u1A1E-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA0-\u1AAD\u1AB0-\u1ACE\u1B00-\u1B4C\u1B4E-\u1BF3\u1BFC-\u1C37\u1C3B-\u1C49\u1C4D-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CC7\u1CD0-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FC4\u1FC6-\u1FD3\u1FD6-\u1FDB\u1FDD-\u1FEF\u1FF2-\u1FF4\u1FF6-\u1FFE\u200B-\u200E\u2010-\u2027\u202F-\u205E\u2060-\u2064\u206A-\u2071\u2074-\u208E\u2090-\u209C\u20A0-\u20C0\u20D0-\u20F0\u2100-\u218B\u2190-\u2429\u2440-\u244A\u2460-\u2B73\u2B76-\u2B95\u2B97-\u2CF3\u2CF9-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D70\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2E5D\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3001-\u303F\u3041-\u3096\u3099-\u30FF\u3105-\u312F\u3131-\u318E\u3190-\u31E5\u31EF-\u321E\u3220-\uA48C\uA490-\uA4C6\uA4D0-\uA62B\uA640-\uA6F7\uA700-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA82C\uA830-\uA839\uA840-\uA877\uA880-\uA8C5\uA8CE-\uA8D9\uA8E0-\uA953\uA95F-\uA97C\uA980-\uA9CD\uA9CF-\uA9D9\uA9DE-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA5C-\uAAC2\uAADB-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB6B\uAB70-\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uD800-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1E\uFB29\uFD3E-\uFD4F\uFDCF\uFDFD-\uFE19\uFE20-\uFE52\uFE54-\uFE66\uFE68-\uFE6B\uFEFF\uFF01-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFF9-\uFFFD\u{10000}-\u{1000B}\u{1000D}-\u{10026}\u{10028}-\u{1003A}\u{1003C}\u{1003D}\u{1003F}-\u{1004D}\u{10050}-\u{1005D}\u{10080}-\u{100FA}\u{10100}-\u{10102}\u{10107}-\u{10133}\u{10137}-\u{1018E}\u{10190}-\u{1019C}\u{101A0}\u{101D0}-\u{101FD}\u{10280}-\u{1029C}\u{102A0}-\u{102D0}\u{102E0}-\u{102FB}\u{10300}-\u{10323}\u{1032D}-\u{1034A}\u{10350}-\u{1037A}\u{10380}-\u{1039D}\u{1039F}-\u{103C3}\u{103C8}-\u{103D5}\u{10400}-\u{1049D}\u{104A0}-\u{104A9}\u{104B0}-\u{104D3}\u{104D8}-\u{104FB}\u{10500}-\u{10527}\u{10530}-\u{10563}\u{1056F}-\u{1057A}\u{1057C}-\u{1058A}\u{1058C}-\u{10592}\u{10594}\u{10595}\u{10597}-\u{105A1}\u{105A3}-\u{105B1}\u{105B3}-\u{105B9}\u{105BB}\u{105BC}\u{105C0}-\u{105F3}\u{10600}-\u{10736}\u{10740}-\u{10755}\u{10760}-\u{10767}\u{10780}-\u{10785}\u{10787}-\u{107B0}\u{107B2}-\u{107BA}\u{1091F}\u{10A01}-\u{10A03}\u{10A05}\u{10A06}\u{10A0C}-\u{10A0F}\u{10A38}-\u{10A3A}\u{10A3F}\u{10AE5}\u{10AE6}\u{10B39}-\u{10B3F}\u{10D24}-\u{10D27}\u{10D69}-\u{10D6E}\u{10EAB}\u{10EAC}\u{10EFC}-\u{10EFF}\u{10F46}-\u{10F50}\u{10F82}-\u{10F85}\u{11000}-\u{1104D}\u{11052}-\u{11075}\u{1107F}-\u{110C2}\u{110CD}\u{110D0}-\u{110E8}\u{110F0}-\u{110F9}\u{11100}-\u{11134}\u{11136}-\u{11147}\u{11150}-\u{11176}\u{11180}-\u{111DF}\u{111E1}-\u{111F4}\u{11200}-\u{11211}\u{11213}-\u{11241}\u{11280}-\u{11286}\u{11288}\u{1128A}-\u{1128D}\u{1128F}-\u{1129D}\u{1129F}-\u{112A9}\u{112B0}-\u{112EA}\u{112F0}-\u{112F9}\u{11300}-\u{11303}\u{11305}-\u{1130C}\u{1130F}\u{11310}\u{11313}-\u{11328}\u{1132A}-\u{11330}\u{11332}\u{11333}\u{11335}-\u{11339}\u{1133B}-\u{11344}\u{11347}\u{11348}\u{1134B}-\u{1134D}\u{11350}\u{11357}\u{1135D}-\u{11363}\u{11366}-\u{1136C}\u{11370}-\u{11374}\u{11380}-\u{11389}\u{1138B}\u{1138E}\u{11390}-\u{113B5}\u{113B7}-\u{113C0}\u{113C2}\u{113C5}\u{113C7}-\u{113CA}\u{113CC}-\u{113D5}\u{113D7}\u{113D8}\u{113E1}\u{113E2}\u{11400}-\u{1145B}\u{1145D}-\u{11461}\u{11480}-\u{114C7}\u{114D0}-\u{114D9}\u{11580}-\u{115B5}\u{115B8}-\u{115DD}\u{11600}-\u{11644}\u{11650}-\u{11659}\u{11660}-\u{1166C}\u{11680}-\u{116B9}\u{116C0}-\u{116C9}\u{116D0}-\u{116E3}\u{11700}-\u{1171A}\u{1171D}-\u{1172B}\u{11730}-\u{11746}\u{11800}-\u{1183B}\u{118A0}-\u{118F2}\u{118FF}-\u{11906}\u{11909}\u{1190C}-\u{11913}\u{11915}\u{11916}\u{11918}-\u{11935}\u{11937}\u{11938}\u{1193B}-\u{11946}\u{11950}-\u{11959}\u{119A0}-\u{119A7}\u{119AA}-\u{119D7}\u{119DA}-\u{119E4}\u{11A00}-\u{11A47}\u{11A50}-\u{11AA2}\u{11AB0}-\u{11AF8}\u{11B00}-\u{11B09}\u{11BC0}-\u{11BE1}\u{11BF0}-\u{11BF9}\u{11C00}-\u{11C08}\u{11C0A}-\u{11C36}\u{11C38}-\u{11C45}\u{11C50}-\u{11C6C}\u{11C70}-\u{11C8F}\u{11C92}-\u{11CA7}\u{11CA9}-\u{11CB6}\u{11D00}-\u{11D06}\u{11D08}\u{11D09}\u{11D0B}-\u{11D36}\u{11D3A}\u{11D3C}\u{11D3D}\u{11D3F}-\u{11D47}\u{11D50}-\u{11D59}\u{11D60}-\u{11D65}\u{11D67}\u{11D68}\u{11D6A}-\u{11D8E}\u{11D90}\u{11D91}\u{11D93}-\u{11D98}\u{11DA0}-\u{11DA9}\u{11EE0}-\u{11EF8}\u{11F00}-\u{11F10}\u{11F12}-\u{11F3A}\u{11F3E}-\u{11F5A}\u{11FB0}\u{11FC0}-\u{11FF1}\u{11FFF}-\u{12399}\u{12400}-\u{1246E}\u{12470}-\u{12474}\u{12480}-\u{12543}\u{12F90}-\u{12FF2}\u{13000}-\u{13455}\u{13460}-\u{143FA}\u{14400}-\u{14646}\u{16100}-\u{16139}\u{16800}-\u{16A38}\u{16A40}-\u{16A5E}\u{16A60}-\u{16A69}\u{16A6E}-\u{16ABE}\u{16AC0}-\u{16AC9}\u{16AD0}-\u{16AED}\u{16AF0}-\u{16AF5}\u{16B00}-\u{16B45}\u{16B50}-\u{16B59}\u{16B5B}-\u{16B61}\u{16B63}-\u{16B77}\u{16B7D}-\u{16B8F}\u{16D40}-\u{16D79}\u{16E40}-\u{16E9A}\u{16F00}-\u{16F4A}\u{16F4F}-\u{16F87}\u{16F8F}-\u{16F9F}\u{16FE0}-\u{16FE4}\u{16FF0}\u{16FF1}\u{17000}-\u{187F7}\u{18800}-\u{18CD5}\u{18CFF}-\u{18D08}\u{1AFF0}-\u{1AFF3}\u{1AFF5}-\u{1AFFB}\u{1AFFD}\u{1AFFE}\u{1B000}-\u{1B122}\u{1B132}\u{1B150}-\u{1B152}\u{1B155}\u{1B164}-\u{1B167}\u{1B170}-\u{1B2FB}\u{1BC00}-\u{1BC6A}\u{1BC70}-\u{1BC7C}\u{1BC80}-\u{1BC88}\u{1BC90}-\u{1BC99}\u{1BC9C}-\u{1BCA3}\u{1CC00}-\u{1CCF9}\u{1CD00}-\u{1CEB3}\u{1CF00}-\u{1CF2D}\u{1CF30}-\u{1CF46}\u{1CF50}-\u{1CFC3}\u{1D000}-\u{1D0F5}\u{1D100}-\u{1D126}\u{1D129}-\u{1D1EA}\u{1D200}-\u{1D245}\u{1D2C0}-\u{1D2D3}\u{1D2E0}-\u{1D2F3}\u{1D300}-\u{1D356}\u{1D360}-\u{1D378}\u{1D400}-\u{1D454}\u{1D456}-\u{1D49C}\u{1D49E}\u{1D49F}\u{1D4A2}\u{1D4A5}\u{1D4A6}\u{1D4A9}-\u{1D4AC}\u{1D4AE}-\u{1D4B9}\u{1D4BB}\u{1D4BD}-\u{1D4C3}\u{1D4C5}-\u{1D505}\u{1D507}-\u{1D50A}\u{1D50D}-\u{1D514}\u{1D516}-\u{1D51C}\u{1D51E}-\u{1D539}\u{1D53B}-\u{1D53E}\u{1D540}-\u{1D544}\u{1D546}\u{1D54A}-\u{1D550}\u{1D552}-\u{1D6A5}\u{1D6A8}-\u{1D7CB}\u{1D7CE}-\u{1DA8B}\u{1DA9B}-\u{1DA9F}\u{1DAA1}-\u{1DAAF}\u{1DF00}-\u{1DF1E}\u{1DF25}-\u{1DF2A}\u{1E000}-\u{1E006}\u{1E008}-\u{1E018}\u{1E01B}-\u{1E021}\u{1E023}\u{1E024}\u{1E026}-\u{1E02A}\u{1E030}-\u{1E06D}\u{1E08F}\u{1E100}-\u{1E12C}\u{1E130}-\u{1E13D}\u{1E140}-\u{1E149}\u{1E14E}\u{1E14F}\u{1E290}-\u{1E2AE}\u{1E2C0}-\u{1E2F9}\u{1E2FF}\u{1E4D0}-\u{1E4F9}\u{1E5D0}-\u{1E5FA}\u{1E5FF}\u{1E7E0}-\u{1E7E6}\u{1E7E8}-\u{1E7EB}\u{1E7ED}\u{1E7EE}\u{1E7F0}-\u{1E7FE}\u{1E8D0}-\u{1E8D6}\u{1E944}-\u{1E94A}\u{1EEF0}\u{1EEF1}\u{1F000}-\u{1F02B}\u{1F030}-\u{1F093}\u{1F0A0}-\u{1F0AE}\u{1F0B1}-\u{1F0BF}\u{1F0C1}-\u{1F0CF}\u{1F0D1}-\u{1F0F5}\u{1F100}-\u{1F1AD}\u{1F1E6}-\u{1F202}\u{1F210}-\u{1F23B}\u{1F240}-\u{1F248}\u{1F250}\u{1F251}\u{1F260}-\u{1F265}\u{1F300}-\u{1F6D7}\u{1F6DC}-\u{1F6EC}\u{1F6F0}-\u{1F6FC}\u{1F700}-\u{1F776}\u{1F77B}-\u{1F7D9}\u{1F7E0}-\u{1F7EB}\u{1F7F0}\u{1F800}-\u{1F80B}\u{1F810}-\u{1F847}\u{1F850}-\u{1F859}\u{1F860}-\u{1F887}\u{1F890}-\u{1F8AD}\u{1F8B0}-\u{1F8BB}\u{1F8C0}\u{1F8C1}\u{1F900}-\u{1FA53}\u{1FA60}-\u{1FA6D}\u{1FA70}-\u{1FA7C}\u{1FA80}-\u{1FA89}\u{1FA8F}-\u{1FAC6}\u{1FACE}-\u{1FADC}\u{1FADF}-\u{1FAE9}\u{1FAF0}-\u{1FAF8}\u{1FB00}-\u{1FB92}\u{1FB94}-\u{1FBF9}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B739}\u{2B740}-\u{2B81D}\u{2B820}-\u{2CEA1}\u{2CEB0}-\u{2EBE0}\u{2EBF0}-\u{2EE5D}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}\u{31350}-\u{323AF}\u{E0001}\u{E0020}-\u{E007F}\u{E0100}-\u{E01EF}\u{F0000}-\u{FFFFD}\u{100000}-\u{10FFFD}]*$/u;
    var bidiS6 = /[0-9A-Za-z\xAA\xB2\xB3\xB5\xB9\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02B8\u02BB-\u02C1\u02D0\u02D1\u02E0-\u02E4\u02EE\u0370-\u0373\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0482\u048A-\u052F\u0531-\u0556\u0559-\u0589\u06F0-\u06F9\u0903-\u0939\u093B\u093D-\u0940\u0949-\u094C\u094E-\u0950\u0958-\u0961\u0964-\u0980\u0982\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD-\u09C0\u09C7\u09C8\u09CB\u09CC\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09FA\u09FC\u09FD\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3E-\u0A40\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A76\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD-\u0AC0\u0AC9\u0ACB\u0ACC\u0AD0\u0AE0\u0AE1\u0AE6-\u0AF0\u0AF9\u0B02\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B3E\u0B40\u0B47\u0B48\u0B4B\u0B4C\u0B57\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE\u0BBF\u0BC1\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCC\u0BD0\u0BD7\u0BE6-\u0BF2\u0C01-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C41-\u0C44\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C77\u0C7F\u0C80\u0C82-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD-\u0CC4\u0CC6-\u0CC8\u0CCA\u0CCB\u0CD5\u0CD6\u0CDD\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D02-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D-\u0D40\u0D46-\u0D48\u0D4A-\u0D4C\u0D4E\u0D4F\u0D54-\u0D61\u0D66-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCF-\u0DD1\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2-\u0DF4\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E4F-\u0E5B\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00-\u0F17\u0F1A-\u0F34\u0F36\u0F38\u0F3E-\u0F47\u0F49-\u0F6C\u0F7F\u0F85\u0F88-\u0F8C\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE-\u0FDA\u1000-\u102C\u1031\u1038\u103B\u103C\u103F-\u1057\u105A-\u105D\u1061-\u1070\u1075-\u1081\u1083\u1084\u1087-\u108C\u108E-\u109C\u109E-\u10C5\u10C7\u10CD\u10D0-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1360-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u167F\u1681-\u169A\u16A0-\u16F8\u1700-\u1711\u1715\u171F-\u1731\u1734-\u1736\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17B6\u17BE-\u17C5\u17C7\u17C8\u17D4-\u17DA\u17DC\u17E0-\u17E9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1923-\u1926\u1929-\u192B\u1930\u1931\u1933-\u1938\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A19\u1A1A\u1A1E-\u1A55\u1A57\u1A61\u1A63\u1A64\u1A6D-\u1A72\u1A80-\u1A89\u1A90-\u1A99\u1AA0-\u1AAD\u1B04-\u1B33\u1B35\u1B3B\u1B3D-\u1B41\u1B43-\u1B4C\u1B4E-\u1B6A\u1B74-\u1B7F\u1B82-\u1BA1\u1BA6\u1BA7\u1BAA\u1BAE-\u1BE5\u1BE7\u1BEA-\u1BEC\u1BEE\u1BF2\u1BF3\u1BFC-\u1C2B\u1C34\u1C35\u1C3B-\u1C49\u1C4D-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CC7\u1CD3\u1CE1\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5-\u1CF7\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200E\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u214F\u2160-\u2188\u2336-\u237A\u2395\u2488-\u24E9\u26AC\u2800-\u28FF\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D70\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u302E\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3190-\u31BF\u31F0-\u321C\u3220-\u324F\u3260-\u327B\u327F-\u32B0\u32C0-\u32CB\u32D0-\u3376\u337B-\u33DD\u33E0-\u33FE\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA60C\uA610-\uA62B\uA640-\uA66E\uA680-\uA69D\uA6A0-\uA6EF\uA6F2-\uA6F7\uA722-\uA787\uA789-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA824\uA827\uA830-\uA837\uA840-\uA873\uA880-\uA8C3\uA8CE-\uA8D9\uA8F2-\uA8FE\uA900-\uA925\uA92E-\uA946\uA952\uA953\uA95F-\uA97C\uA983-\uA9B2\uA9B4\uA9B5\uA9BA\uA9BB\uA9BE-\uA9CD\uA9CF-\uA9D9\uA9DE-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA2F\uAA30\uAA33\uAA34\uAA40-\uAA42\uAA44-\uAA4B\uAA4D\uAA50-\uAA59\uAA5C-\uAA7B\uAA7D-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAAEB\uAAEE-\uAAF5\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB69\uAB70-\uABE4\uABE6\uABE7\uABE9-\uABEC\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uD800-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC\u{10000}-\u{1000B}\u{1000D}-\u{10026}\u{10028}-\u{1003A}\u{1003C}\u{1003D}\u{1003F}-\u{1004D}\u{10050}-\u{1005D}\u{10080}-\u{100FA}\u{10100}\u{10102}\u{10107}-\u{10133}\u{10137}-\u{1013F}\u{1018D}\u{1018E}\u{101D0}-\u{101FC}\u{10280}-\u{1029C}\u{102A0}-\u{102D0}\u{102E1}-\u{102FB}\u{10300}-\u{10323}\u{1032D}-\u{1034A}\u{10350}-\u{10375}\u{10380}-\u{1039D}\u{1039F}-\u{103C3}\u{103C8}-\u{103D5}\u{10400}-\u{1049D}\u{104A0}-\u{104A9}\u{104B0}-\u{104D3}\u{104D8}-\u{104FB}\u{10500}-\u{10527}\u{10530}-\u{10563}\u{1056F}-\u{1057A}\u{1057C}-\u{1058A}\u{1058C}-\u{10592}\u{10594}\u{10595}\u{10597}-\u{105A1}\u{105A3}-\u{105B1}\u{105B3}-\u{105B9}\u{105BB}\u{105BC}\u{105C0}-\u{105F3}\u{10600}-\u{10736}\u{10740}-\u{10755}\u{10760}-\u{10767}\u{10780}-\u{10785}\u{10787}-\u{107B0}\u{107B2}-\u{107BA}\u{11000}\u{11002}-\u{11037}\u{11047}-\u{1104D}\u{11066}-\u{1106F}\u{11071}\u{11072}\u{11075}\u{11082}-\u{110B2}\u{110B7}\u{110B8}\u{110BB}-\u{110C1}\u{110CD}\u{110D0}-\u{110E8}\u{110F0}-\u{110F9}\u{11103}-\u{11126}\u{1112C}\u{11136}-\u{11147}\u{11150}-\u{11172}\u{11174}-\u{11176}\u{11182}-\u{111B5}\u{111BF}-\u{111C8}\u{111CD}\u{111CE}\u{111D0}-\u{111DF}\u{111E1}-\u{111F4}\u{11200}-\u{11211}\u{11213}-\u{1122E}\u{11232}\u{11233}\u{11235}\u{11238}-\u{1123D}\u{1123F}\u{11240}\u{11280}-\u{11286}\u{11288}\u{1128A}-\u{1128D}\u{1128F}-\u{1129D}\u{1129F}-\u{112A9}\u{112B0}-\u{112DE}\u{112E0}-\u{112E2}\u{112F0}-\u{112F9}\u{11302}\u{11303}\u{11305}-\u{1130C}\u{1130F}\u{11310}\u{11313}-\u{11328}\u{1132A}-\u{11330}\u{11332}\u{11333}\u{11335}-\u{11339}\u{1133D}-\u{1133F}\u{11341}-\u{11344}\u{11347}\u{11348}\u{1134B}-\u{1134D}\u{11350}\u{11357}\u{1135D}-\u{11363}\u{11380}-\u{11389}\u{1138B}\u{1138E}\u{11390}-\u{113B5}\u{113B7}-\u{113BA}\u{113C2}\u{113C5}\u{113C7}-\u{113CA}\u{113CC}\u{113CD}\u{113CF}\u{113D1}\u{113D3}-\u{113D5}\u{113D7}\u{113D8}\u{11400}-\u{11437}\u{11440}\u{11441}\u{11445}\u{11447}-\u{1145B}\u{1145D}\u{1145F}-\u{11461}\u{11480}-\u{114B2}\u{114B9}\u{114BB}-\u{114BE}\u{114C1}\u{114C4}-\u{114C7}\u{114D0}-\u{114D9}\u{11580}-\u{115B1}\u{115B8}-\u{115BB}\u{115BE}\u{115C1}-\u{115DB}\u{11600}-\u{11632}\u{1163B}\u{1163C}\u{1163E}\u{11641}-\u{11644}\u{11650}-\u{11659}\u{11680}-\u{116AA}\u{116AC}\u{116AE}\u{116AF}\u{116B6}\u{116B8}\u{116B9}\u{116C0}-\u{116C9}\u{116D0}-\u{116E3}\u{11700}-\u{1171A}\u{1171E}\u{11720}\u{11721}\u{11726}\u{11730}-\u{11746}\u{11800}-\u{1182E}\u{11838}\u{1183B}\u{118A0}-\u{118F2}\u{118FF}-\u{11906}\u{11909}\u{1190C}-\u{11913}\u{11915}\u{11916}\u{11918}-\u{11935}\u{11937}\u{11938}\u{1193D}\u{1193F}-\u{11942}\u{11944}-\u{11946}\u{11950}-\u{11959}\u{119A0}-\u{119A7}\u{119AA}-\u{119D3}\u{119DC}-\u{119DF}\u{119E1}-\u{119E4}\u{11A00}\u{11A07}\u{11A08}\u{11A0B}-\u{11A32}\u{11A39}\u{11A3A}\u{11A3F}-\u{11A46}\u{11A50}\u{11A57}\u{11A58}\u{11A5C}-\u{11A89}\u{11A97}\u{11A9A}-\u{11AA2}\u{11AB0}-\u{11AF8}\u{11B00}-\u{11B09}\u{11BC0}-\u{11BE1}\u{11BF0}-\u{11BF9}\u{11C00}-\u{11C08}\u{11C0A}-\u{11C2F}\u{11C3E}-\u{11C45}\u{11C50}-\u{11C6C}\u{11C70}-\u{11C8F}\u{11CA9}\u{11CB1}\u{11CB4}\u{11D00}-\u{11D06}\u{11D08}\u{11D09}\u{11D0B}-\u{11D30}\u{11D46}\u{11D50}-\u{11D59}\u{11D60}-\u{11D65}\u{11D67}\u{11D68}\u{11D6A}-\u{11D8E}\u{11D93}\u{11D94}\u{11D96}\u{11D98}\u{11DA0}-\u{11DA9}\u{11EE0}-\u{11EF2}\u{11EF5}-\u{11EF8}\u{11F02}-\u{11F10}\u{11F12}-\u{11F35}\u{11F3E}\u{11F3F}\u{11F41}\u{11F43}-\u{11F59}\u{11FB0}\u{11FC0}-\u{11FD4}\u{11FFF}-\u{12399}\u{12400}-\u{1246E}\u{12470}-\u{12474}\u{12480}-\u{12543}\u{12F90}-\u{12FF2}\u{13000}-\u{1343F}\u{13441}-\u{13446}\u{13460}-\u{143FA}\u{14400}-\u{14646}\u{16100}-\u{1611D}\u{1612A}-\u{1612C}\u{16130}-\u{16139}\u{16800}-\u{16A38}\u{16A40}-\u{16A5E}\u{16A60}-\u{16A69}\u{16A6E}-\u{16ABE}\u{16AC0}-\u{16AC9}\u{16AD0}-\u{16AED}\u{16AF5}\u{16B00}-\u{16B2F}\u{16B37}-\u{16B45}\u{16B50}-\u{16B59}\u{16B5B}-\u{16B61}\u{16B63}-\u{16B77}\u{16B7D}-\u{16B8F}\u{16D40}-\u{16D79}\u{16E40}-\u{16E9A}\u{16F00}-\u{16F4A}\u{16F50}-\u{16F87}\u{16F93}-\u{16F9F}\u{16FE0}\u{16FE1}\u{16FE3}\u{16FF0}\u{16FF1}\u{17000}-\u{187F7}\u{18800}-\u{18CD5}\u{18CFF}-\u{18D08}\u{1AFF0}-\u{1AFF3}\u{1AFF5}-\u{1AFFB}\u{1AFFD}\u{1AFFE}\u{1B000}-\u{1B122}\u{1B132}\u{1B150}-\u{1B152}\u{1B155}\u{1B164}-\u{1B167}\u{1B170}-\u{1B2FB}\u{1BC00}-\u{1BC6A}\u{1BC70}-\u{1BC7C}\u{1BC80}-\u{1BC88}\u{1BC90}-\u{1BC99}\u{1BC9C}\u{1BC9F}\u{1CCD6}-\u{1CCF9}\u{1CF50}-\u{1CFC3}\u{1D000}-\u{1D0F5}\u{1D100}-\u{1D126}\u{1D129}-\u{1D166}\u{1D16A}-\u{1D172}\u{1D183}\u{1D184}\u{1D18C}-\u{1D1A9}\u{1D1AE}-\u{1D1E8}\u{1D2C0}-\u{1D2D3}\u{1D2E0}-\u{1D2F3}\u{1D360}-\u{1D378}\u{1D400}-\u{1D454}\u{1D456}-\u{1D49C}\u{1D49E}\u{1D49F}\u{1D4A2}\u{1D4A5}\u{1D4A6}\u{1D4A9}-\u{1D4AC}\u{1D4AE}-\u{1D4B9}\u{1D4BB}\u{1D4BD}-\u{1D4C3}\u{1D4C5}-\u{1D505}\u{1D507}-\u{1D50A}\u{1D50D}-\u{1D514}\u{1D516}-\u{1D51C}\u{1D51E}-\u{1D539}\u{1D53B}-\u{1D53E}\u{1D540}-\u{1D544}\u{1D546}\u{1D54A}-\u{1D550}\u{1D552}-\u{1D6A5}\u{1D6A8}-\u{1D6C0}\u{1D6C2}-\u{1D6DA}\u{1D6DC}-\u{1D6FA}\u{1D6FC}-\u{1D714}\u{1D716}-\u{1D734}\u{1D736}-\u{1D74E}\u{1D750}-\u{1D76E}\u{1D770}-\u{1D788}\u{1D78A}-\u{1D7A8}\u{1D7AA}-\u{1D7C2}\u{1D7C4}-\u{1D7CB}\u{1D7CE}-\u{1D9FF}\u{1DA37}-\u{1DA3A}\u{1DA6D}-\u{1DA74}\u{1DA76}-\u{1DA83}\u{1DA85}-\u{1DA8B}\u{1DF00}-\u{1DF1E}\u{1DF25}-\u{1DF2A}\u{1E030}-\u{1E06D}\u{1E100}-\u{1E12C}\u{1E137}-\u{1E13D}\u{1E140}-\u{1E149}\u{1E14E}\u{1E14F}\u{1E290}-\u{1E2AD}\u{1E2C0}-\u{1E2EB}\u{1E2F0}-\u{1E2F9}\u{1E4D0}-\u{1E4EB}\u{1E4F0}-\u{1E4F9}\u{1E5D0}-\u{1E5ED}\u{1E5F0}-\u{1E5FA}\u{1E5FF}\u{1E7E0}-\u{1E7E6}\u{1E7E8}-\u{1E7EB}\u{1E7ED}\u{1E7EE}\u{1E7F0}-\u{1E7FE}\u{1F100}-\u{1F10A}\u{1F110}-\u{1F12E}\u{1F130}-\u{1F169}\u{1F170}-\u{1F1AC}\u{1F1E6}-\u{1F202}\u{1F210}-\u{1F23B}\u{1F240}-\u{1F248}\u{1F250}\u{1F251}\u{1FBF0}-\u{1FBF9}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B739}\u{2B740}-\u{2B81D}\u{2B820}-\u{2CEA1}\u{2CEB0}-\u{2EBE0}\u{2EBF0}-\u{2EE5D}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}\u{31350}-\u{323AF}\u{F0000}-\u{FFFFD}\u{100000}-\u{10FFFD}][\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0902\u093A\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963\u0981\u09BC\u09C1-\u09C4\u09CD\u09E2\u09E3\u09FE\u0A01\u0A02\u0A3C\u0A41\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81\u0A82\u0ABC\u0AC1-\u0AC5\u0AC7\u0AC8\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01\u0B3C\u0B3F\u0B41-\u0B44\u0B4D\u0B55\u0B56\u0B62\u0B63\u0B82\u0BC0\u0BCD\u0C00\u0C04\u0C3C\u0C3E-\u0C40\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81\u0CBC\u0CCC\u0CCD\u0CE2\u0CE3\u0D00\u0D01\u0D3B\u0D3C\u0D41-\u0D44\u0D4D\u0D62\u0D63\u0D81\u0DCA\u0DD2-\u0DD4\u0DD6\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F71-\u0F7E\u0F80-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1030\u1032-\u1037\u1039\u103A\u103D\u103E\u1058\u1059\u105E-\u1060\u1071-\u1074\u1082\u1085\u1086\u108D\u109D\u135D-\u135F\u1712-\u1714\u1732\u1733\u1752\u1753\u1772\u1773\u17B4\u17B5\u17B7-\u17BD\u17C6\u17C9-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193B\u1A17\u1A18\u1A1B\u1A56\u1A58-\u1A5E\u1A60\u1A62\u1A65-\u1A6C\u1A73-\u1A7C\u1A7F\u1AB0-\u1ACE\u1B00-\u1B03\u1B34\u1B36-\u1B3A\u1B3C\u1B42\u1B6B-\u1B73\u1B80\u1B81\u1BA2-\u1BA5\u1BA8\u1BA9\u1BAB-\u1BAD\u1BE6\u1BE8\u1BE9\u1BED\u1BEF-\u1BF1\u1C2C-\u1C33\u1C36\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE0\u1CE2-\u1CE8\u1CED\u1CF4\u1CF8\u1CF9\u1DC0-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302D\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA825\uA826\uA82C\uA8C4\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA951\uA980-\uA982\uA9B3\uA9B6-\uA9B9\uA9BC\uA9BD\uA9E5\uAA29-\uAA2E\uAA31\uAA32\uAA35\uAA36\uAA43\uAA4C\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEC\uAAED\uAAF6\uABE5\uABE8\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\u{101FD}\u{102E0}\u{10376}-\u{1037A}\u{10A01}-\u{10A03}\u{10A05}\u{10A06}\u{10A0C}-\u{10A0F}\u{10A38}-\u{10A3A}\u{10A3F}\u{10AE5}\u{10AE6}\u{10D24}-\u{10D27}\u{10D69}-\u{10D6D}\u{10EAB}\u{10EAC}\u{10EFC}-\u{10EFF}\u{10F46}-\u{10F50}\u{10F82}-\u{10F85}\u{11001}\u{11038}-\u{11046}\u{11070}\u{11073}\u{11074}\u{1107F}-\u{11081}\u{110B3}-\u{110B6}\u{110B9}\u{110BA}\u{110C2}\u{11100}-\u{11102}\u{11127}-\u{1112B}\u{1112D}-\u{11134}\u{11173}\u{11180}\u{11181}\u{111B6}-\u{111BE}\u{111C9}-\u{111CC}\u{111CF}\u{1122F}-\u{11231}\u{11234}\u{11236}\u{11237}\u{1123E}\u{11241}\u{112DF}\u{112E3}-\u{112EA}\u{11300}\u{11301}\u{1133B}\u{1133C}\u{11340}\u{11366}-\u{1136C}\u{11370}-\u{11374}\u{113BB}-\u{113C0}\u{113CE}\u{113D0}\u{113D2}\u{113E1}\u{113E2}\u{11438}-\u{1143F}\u{11442}-\u{11444}\u{11446}\u{1145E}\u{114B3}-\u{114B8}\u{114BA}\u{114BF}\u{114C0}\u{114C2}\u{114C3}\u{115B2}-\u{115B5}\u{115BC}\u{115BD}\u{115BF}\u{115C0}\u{115DC}\u{115DD}\u{11633}-\u{1163A}\u{1163D}\u{1163F}\u{11640}\u{116AB}\u{116AD}\u{116B0}-\u{116B5}\u{116B7}\u{1171D}\u{1171F}\u{11722}-\u{11725}\u{11727}-\u{1172B}\u{1182F}-\u{11837}\u{11839}\u{1183A}\u{1193B}\u{1193C}\u{1193E}\u{11943}\u{119D4}-\u{119D7}\u{119DA}\u{119DB}\u{119E0}\u{11A01}-\u{11A06}\u{11A09}\u{11A0A}\u{11A33}-\u{11A38}\u{11A3B}-\u{11A3E}\u{11A47}\u{11A51}-\u{11A56}\u{11A59}-\u{11A5B}\u{11A8A}-\u{11A96}\u{11A98}\u{11A99}\u{11C30}-\u{11C36}\u{11C38}-\u{11C3D}\u{11C92}-\u{11CA7}\u{11CAA}-\u{11CB0}\u{11CB2}\u{11CB3}\u{11CB5}\u{11CB6}\u{11D31}-\u{11D36}\u{11D3A}\u{11D3C}\u{11D3D}\u{11D3F}-\u{11D45}\u{11D47}\u{11D90}\u{11D91}\u{11D95}\u{11D97}\u{11EF3}\u{11EF4}\u{11F00}\u{11F01}\u{11F36}-\u{11F3A}\u{11F40}\u{11F42}\u{11F5A}\u{13440}\u{13447}-\u{13455}\u{1611E}-\u{16129}\u{1612D}-\u{1612F}\u{16AF0}-\u{16AF4}\u{16B30}-\u{16B36}\u{16F4F}\u{16F8F}-\u{16F92}\u{16FE4}\u{1BC9D}\u{1BC9E}\u{1CF00}-\u{1CF2D}\u{1CF30}-\u{1CF46}\u{1D167}-\u{1D169}\u{1D17B}-\u{1D182}\u{1D185}-\u{1D18B}\u{1D1AA}-\u{1D1AD}\u{1D242}-\u{1D244}\u{1DA00}-\u{1DA36}\u{1DA3B}-\u{1DA6C}\u{1DA75}\u{1DA84}\u{1DA9B}-\u{1DA9F}\u{1DAA1}-\u{1DAAF}\u{1E000}-\u{1E006}\u{1E008}-\u{1E018}\u{1E01B}-\u{1E021}\u{1E023}\u{1E024}\u{1E026}-\u{1E02A}\u{1E08F}\u{1E130}-\u{1E136}\u{1E2AE}\u{1E2EC}-\u{1E2EF}\u{1E4EC}-\u{1E4EF}\u{1E5EE}\u{1E5EF}\u{1E8D0}-\u{1E8D6}\u{1E944}-\u{1E94A}\u{E0100}-\u{E01EF}]*$/u;
    module2.exports = {
      combiningMarks,
      combiningClassVirama,
      validZWNJ,
      bidiDomain,
      bidiS1LTR,
      bidiS1RTL,
      bidiS2,
      bidiS3,
      bidiS4EN,
      bidiS4AN,
      bidiS5,
      bidiS6
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/tr46@5.1.1/node_modules/tr46/lib/mappingTable.json
var require_mappingTable = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/tr46@5.1.1/node_modules/tr46/lib/mappingTable.json"(exports2, module2) {
    module2.exports = [[[0, 44], 2], [[45, 46], 2], [47, 2], [[48, 57], 2], [[58, 64], 2], [65, 1, "a"], [66, 1, "b"], [67, 1, "c"], [68, 1, "d"], [69, 1, "e"], [70, 1, "f"], [71, 1, "g"], [72, 1, "h"], [73, 1, "i"], [74, 1, "j"], [75, 1, "k"], [76, 1, "l"], [77, 1, "m"], [78, 1, "n"], [79, 1, "o"], [80, 1, "p"], [81, 1, "q"], [82, 1, "r"], [83, 1, "s"], [84, 1, "t"], [85, 1, "u"], [86, 1, "v"], [87, 1, "w"], [88, 1, "x"], [89, 1, "y"], [90, 1, "z"], [[91, 96], 2], [[97, 122], 2], [[123, 127], 2], [[128, 159], 3], [160, 1, " "], [[161, 167], 2], [168, 1, " \u0308"], [169, 2], [170, 1, "a"], [[171, 172], 2], [173, 7], [174, 2], [175, 1, " \u0304"], [[176, 177], 2], [178, 1, "2"], [179, 1, "3"], [180, 1, " \u0301"], [181, 1, "\u03BC"], [182, 2], [183, 2], [184, 1, " \u0327"], [185, 1, "1"], [186, 1, "o"], [187, 2], [188, 1, "1\u20444"], [189, 1, "1\u20442"], [190, 1, "3\u20444"], [191, 2], [192, 1, "\xE0"], [193, 1, "\xE1"], [194, 1, "\xE2"], [195, 1, "\xE3"], [196, 1, "\xE4"], [197, 1, "\xE5"], [198, 1, "\xE6"], [199, 1, "\xE7"], [200, 1, "\xE8"], [201, 1, "\xE9"], [202, 1, "\xEA"], [203, 1, "\xEB"], [204, 1, "\xEC"], [205, 1, "\xED"], [206, 1, "\xEE"], [207, 1, "\xEF"], [208, 1, "\xF0"], [209, 1, "\xF1"], [210, 1, "\xF2"], [211, 1, "\xF3"], [212, 1, "\xF4"], [213, 1, "\xF5"], [214, 1, "\xF6"], [215, 2], [216, 1, "\xF8"], [217, 1, "\xF9"], [218, 1, "\xFA"], [219, 1, "\xFB"], [220, 1, "\xFC"], [221, 1, "\xFD"], [222, 1, "\xFE"], [223, 6, "ss"], [[224, 246], 2], [247, 2], [[248, 255], 2], [256, 1, "\u0101"], [257, 2], [258, 1, "\u0103"], [259, 2], [260, 1, "\u0105"], [261, 2], [262, 1, "\u0107"], [263, 2], [264, 1, "\u0109"], [265, 2], [266, 1, "\u010B"], [267, 2], [268, 1, "\u010D"], [269, 2], [270, 1, "\u010F"], [271, 2], [272, 1, "\u0111"], [273, 2], [274, 1, "\u0113"], [275, 2], [276, 1, "\u0115"], [277, 2], [278, 1, "\u0117"], [279, 2], [280, 1, "\u0119"], [281, 2], [282, 1, "\u011B"], [283, 2], [284, 1, "\u011D"], [285, 2], [286, 1, "\u011F"], [287, 2], [288, 1, "\u0121"], [289, 2], [290, 1, "\u0123"], [291, 2], [292, 1, "\u0125"], [293, 2], [294, 1, "\u0127"], [295, 2], [296, 1, "\u0129"], [297, 2], [298, 1, "\u012B"], [299, 2], [300, 1, "\u012D"], [301, 2], [302, 1, "\u012F"], [303, 2], [304, 1, "i\u0307"], [305, 2], [[306, 307], 1, "ij"], [308, 1, "\u0135"], [309, 2], [310, 1, "\u0137"], [[311, 312], 2], [313, 1, "\u013A"], [314, 2], [315, 1, "\u013C"], [316, 2], [317, 1, "\u013E"], [318, 2], [[319, 320], 1, "l\xB7"], [321, 1, "\u0142"], [322, 2], [323, 1, "\u0144"], [324, 2], [325, 1, "\u0146"], [326, 2], [327, 1, "\u0148"], [328, 2], [329, 1, "\u02BCn"], [330, 1, "\u014B"], [331, 2], [332, 1, "\u014D"], [333, 2], [334, 1, "\u014F"], [335, 2], [336, 1, "\u0151"], [337, 2], [338, 1, "\u0153"], [339, 2], [340, 1, "\u0155"], [341, 2], [342, 1, "\u0157"], [343, 2], [344, 1, "\u0159"], [345, 2], [346, 1, "\u015B"], [347, 2], [348, 1, "\u015D"], [349, 2], [350, 1, "\u015F"], [351, 2], [352, 1, "\u0161"], [353, 2], [354, 1, "\u0163"], [355, 2], [356, 1, "\u0165"], [357, 2], [358, 1, "\u0167"], [359, 2], [360, 1, "\u0169"], [361, 2], [362, 1, "\u016B"], [363, 2], [364, 1, "\u016D"], [365, 2], [366, 1, "\u016F"], [367, 2], [368, 1, "\u0171"], [369, 2], [370, 1, "\u0173"], [371, 2], [372, 1, "\u0175"], [373, 2], [374, 1, "\u0177"], [375, 2], [376, 1, "\xFF"], [377, 1, "\u017A"], [378, 2], [379, 1, "\u017C"], [380, 2], [381, 1, "\u017E"], [382, 2], [383, 1, "s"], [384, 2], [385, 1, "\u0253"], [386, 1, "\u0183"], [387, 2], [388, 1, "\u0185"], [389, 2], [390, 1, "\u0254"], [391, 1, "\u0188"], [392, 2], [393, 1, "\u0256"], [394, 1, "\u0257"], [395, 1, "\u018C"], [[396, 397], 2], [398, 1, "\u01DD"], [399, 1, "\u0259"], [400, 1, "\u025B"], [401, 1, "\u0192"], [402, 2], [403, 1, "\u0260"], [404, 1, "\u0263"], [405, 2], [406, 1, "\u0269"], [407, 1, "\u0268"], [408, 1, "\u0199"], [[409, 411], 2], [412, 1, "\u026F"], [413, 1, "\u0272"], [414, 2], [415, 1, "\u0275"], [416, 1, "\u01A1"], [417, 2], [418, 1, "\u01A3"], [419, 2], [420, 1, "\u01A5"], [421, 2], [422, 1, "\u0280"], [423, 1, "\u01A8"], [424, 2], [425, 1, "\u0283"], [[426, 427], 2], [428, 1, "\u01AD"], [429, 2], [430, 1, "\u0288"], [431, 1, "\u01B0"], [432, 2], [433, 1, "\u028A"], [434, 1, "\u028B"], [435, 1, "\u01B4"], [436, 2], [437, 1, "\u01B6"], [438, 2], [439, 1, "\u0292"], [440, 1, "\u01B9"], [[441, 443], 2], [444, 1, "\u01BD"], [[445, 451], 2], [[452, 454], 1, "d\u017E"], [[455, 457], 1, "lj"], [[458, 460], 1, "nj"], [461, 1, "\u01CE"], [462, 2], [463, 1, "\u01D0"], [464, 2], [465, 1, "\u01D2"], [466, 2], [467, 1, "\u01D4"], [468, 2], [469, 1, "\u01D6"], [470, 2], [471, 1, "\u01D8"], [472, 2], [473, 1, "\u01DA"], [474, 2], [475, 1, "\u01DC"], [[476, 477], 2], [478, 1, "\u01DF"], [479, 2], [480, 1, "\u01E1"], [481, 2], [482, 1, "\u01E3"], [483, 2], [484, 1, "\u01E5"], [485, 2], [486, 1, "\u01E7"], [487, 2], [488, 1, "\u01E9"], [489, 2], [490, 1, "\u01EB"], [491, 2], [492, 1, "\u01ED"], [493, 2], [494, 1, "\u01EF"], [[495, 496], 2], [[497, 499], 1, "dz"], [500, 1, "\u01F5"], [501, 2], [502, 1, "\u0195"], [503, 1, "\u01BF"], [504, 1, "\u01F9"], [505, 2], [506, 1, "\u01FB"], [507, 2], [508, 1, "\u01FD"], [509, 2], [510, 1, "\u01FF"], [511, 2], [512, 1, "\u0201"], [513, 2], [514, 1, "\u0203"], [515, 2], [516, 1, "\u0205"], [517, 2], [518, 1, "\u0207"], [519, 2], [520, 1, "\u0209"], [521, 2], [522, 1, "\u020B"], [523, 2], [524, 1, "\u020D"], [525, 2], [526, 1, "\u020F"], [527, 2], [528, 1, "\u0211"], [529, 2], [530, 1, "\u0213"], [531, 2], [532, 1, "\u0215"], [533, 2], [534, 1, "\u0217"], [535, 2], [536, 1, "\u0219"], [537, 2], [538, 1, "\u021B"], [539, 2], [540, 1, "\u021D"], [541, 2], [542, 1, "\u021F"], [543, 2], [544, 1, "\u019E"], [545, 2], [546, 1, "\u0223"], [547, 2], [548, 1, "\u0225"], [549, 2], [550, 1, "\u0227"], [551, 2], [552, 1, "\u0229"], [553, 2], [554, 1, "\u022B"], [555, 2], [556, 1, "\u022D"], [557, 2], [558, 1, "\u022F"], [559, 2], [560, 1, "\u0231"], [561, 2], [562, 1, "\u0233"], [563, 2], [[564, 566], 2], [[567, 569], 2], [570, 1, "\u2C65"], [571, 1, "\u023C"], [572, 2], [573, 1, "\u019A"], [574, 1, "\u2C66"], [[575, 576], 2], [577, 1, "\u0242"], [578, 2], [579, 1, "\u0180"], [580, 1, "\u0289"], [581, 1, "\u028C"], [582, 1, "\u0247"], [583, 2], [584, 1, "\u0249"], [585, 2], [586, 1, "\u024B"], [587, 2], [588, 1, "\u024D"], [589, 2], [590, 1, "\u024F"], [591, 2], [[592, 680], 2], [[681, 685], 2], [[686, 687], 2], [688, 1, "h"], [689, 1, "\u0266"], [690, 1, "j"], [691, 1, "r"], [692, 1, "\u0279"], [693, 1, "\u027B"], [694, 1, "\u0281"], [695, 1, "w"], [696, 1, "y"], [[697, 705], 2], [[706, 709], 2], [[710, 721], 2], [[722, 727], 2], [728, 1, " \u0306"], [729, 1, " \u0307"], [730, 1, " \u030A"], [731, 1, " \u0328"], [732, 1, " \u0303"], [733, 1, " \u030B"], [734, 2], [735, 2], [736, 1, "\u0263"], [737, 1, "l"], [738, 1, "s"], [739, 1, "x"], [740, 1, "\u0295"], [[741, 745], 2], [[746, 747], 2], [748, 2], [749, 2], [750, 2], [[751, 767], 2], [[768, 831], 2], [832, 1, "\u0300"], [833, 1, "\u0301"], [834, 2], [835, 1, "\u0313"], [836, 1, "\u0308\u0301"], [837, 1, "\u03B9"], [[838, 846], 2], [847, 7], [[848, 855], 2], [[856, 860], 2], [[861, 863], 2], [[864, 865], 2], [866, 2], [[867, 879], 2], [880, 1, "\u0371"], [881, 2], [882, 1, "\u0373"], [883, 2], [884, 1, "\u02B9"], [885, 2], [886, 1, "\u0377"], [887, 2], [[888, 889], 3], [890, 1, " \u03B9"], [[891, 893], 2], [894, 1, ";"], [895, 1, "\u03F3"], [[896, 899], 3], [900, 1, " \u0301"], [901, 1, " \u0308\u0301"], [902, 1, "\u03AC"], [903, 1, "\xB7"], [904, 1, "\u03AD"], [905, 1, "\u03AE"], [906, 1, "\u03AF"], [907, 3], [908, 1, "\u03CC"], [909, 3], [910, 1, "\u03CD"], [911, 1, "\u03CE"], [912, 2], [913, 1, "\u03B1"], [914, 1, "\u03B2"], [915, 1, "\u03B3"], [916, 1, "\u03B4"], [917, 1, "\u03B5"], [918, 1, "\u03B6"], [919, 1, "\u03B7"], [920, 1, "\u03B8"], [921, 1, "\u03B9"], [922, 1, "\u03BA"], [923, 1, "\u03BB"], [924, 1, "\u03BC"], [925, 1, "\u03BD"], [926, 1, "\u03BE"], [927, 1, "\u03BF"], [928, 1, "\u03C0"], [929, 1, "\u03C1"], [930, 3], [931, 1, "\u03C3"], [932, 1, "\u03C4"], [933, 1, "\u03C5"], [934, 1, "\u03C6"], [935, 1, "\u03C7"], [936, 1, "\u03C8"], [937, 1, "\u03C9"], [938, 1, "\u03CA"], [939, 1, "\u03CB"], [[940, 961], 2], [962, 6, "\u03C3"], [[963, 974], 2], [975, 1, "\u03D7"], [976, 1, "\u03B2"], [977, 1, "\u03B8"], [978, 1, "\u03C5"], [979, 1, "\u03CD"], [980, 1, "\u03CB"], [981, 1, "\u03C6"], [982, 1, "\u03C0"], [983, 2], [984, 1, "\u03D9"], [985, 2], [986, 1, "\u03DB"], [987, 2], [988, 1, "\u03DD"], [989, 2], [990, 1, "\u03DF"], [991, 2], [992, 1, "\u03E1"], [993, 2], [994, 1, "\u03E3"], [995, 2], [996, 1, "\u03E5"], [997, 2], [998, 1, "\u03E7"], [999, 2], [1e3, 1, "\u03E9"], [1001, 2], [1002, 1, "\u03EB"], [1003, 2], [1004, 1, "\u03ED"], [1005, 2], [1006, 1, "\u03EF"], [1007, 2], [1008, 1, "\u03BA"], [1009, 1, "\u03C1"], [1010, 1, "\u03C3"], [1011, 2], [1012, 1, "\u03B8"], [1013, 1, "\u03B5"], [1014, 2], [1015, 1, "\u03F8"], [1016, 2], [1017, 1, "\u03C3"], [1018, 1, "\u03FB"], [1019, 2], [1020, 2], [1021, 1, "\u037B"], [1022, 1, "\u037C"], [1023, 1, "\u037D"], [1024, 1, "\u0450"], [1025, 1, "\u0451"], [1026, 1, "\u0452"], [1027, 1, "\u0453"], [1028, 1, "\u0454"], [1029, 1, "\u0455"], [1030, 1, "\u0456"], [1031, 1, "\u0457"], [1032, 1, "\u0458"], [1033, 1, "\u0459"], [1034, 1, "\u045A"], [1035, 1, "\u045B"], [1036, 1, "\u045C"], [1037, 1, "\u045D"], [1038, 1, "\u045E"], [1039, 1, "\u045F"], [1040, 1, "\u0430"], [1041, 1, "\u0431"], [1042, 1, "\u0432"], [1043, 1, "\u0433"], [1044, 1, "\u0434"], [1045, 1, "\u0435"], [1046, 1, "\u0436"], [1047, 1, "\u0437"], [1048, 1, "\u0438"], [1049, 1, "\u0439"], [1050, 1, "\u043A"], [1051, 1, "\u043B"], [1052, 1, "\u043C"], [1053, 1, "\u043D"], [1054, 1, "\u043E"], [1055, 1, "\u043F"], [1056, 1, "\u0440"], [1057, 1, "\u0441"], [1058, 1, "\u0442"], [1059, 1, "\u0443"], [1060, 1, "\u0444"], [1061, 1, "\u0445"], [1062, 1, "\u0446"], [1063, 1, "\u0447"], [1064, 1, "\u0448"], [1065, 1, "\u0449"], [1066, 1, "\u044A"], [1067, 1, "\u044B"], [1068, 1, "\u044C"], [1069, 1, "\u044D"], [1070, 1, "\u044E"], [1071, 1, "\u044F"], [[1072, 1103], 2], [1104, 2], [[1105, 1116], 2], [1117, 2], [[1118, 1119], 2], [1120, 1, "\u0461"], [1121, 2], [1122, 1, "\u0463"], [1123, 2], [1124, 1, "\u0465"], [1125, 2], [1126, 1, "\u0467"], [1127, 2], [1128, 1, "\u0469"], [1129, 2], [1130, 1, "\u046B"], [1131, 2], [1132, 1, "\u046D"], [1133, 2], [1134, 1, "\u046F"], [1135, 2], [1136, 1, "\u0471"], [1137, 2], [1138, 1, "\u0473"], [1139, 2], [1140, 1, "\u0475"], [1141, 2], [1142, 1, "\u0477"], [1143, 2], [1144, 1, "\u0479"], [1145, 2], [1146, 1, "\u047B"], [1147, 2], [1148, 1, "\u047D"], [1149, 2], [1150, 1, "\u047F"], [1151, 2], [1152, 1, "\u0481"], [1153, 2], [1154, 2], [[1155, 1158], 2], [1159, 2], [[1160, 1161], 2], [1162, 1, "\u048B"], [1163, 2], [1164, 1, "\u048D"], [1165, 2], [1166, 1, "\u048F"], [1167, 2], [1168, 1, "\u0491"], [1169, 2], [1170, 1, "\u0493"], [1171, 2], [1172, 1, "\u0495"], [1173, 2], [1174, 1, "\u0497"], [1175, 2], [1176, 1, "\u0499"], [1177, 2], [1178, 1, "\u049B"], [1179, 2], [1180, 1, "\u049D"], [1181, 2], [1182, 1, "\u049F"], [1183, 2], [1184, 1, "\u04A1"], [1185, 2], [1186, 1, "\u04A3"], [1187, 2], [1188, 1, "\u04A5"], [1189, 2], [1190, 1, "\u04A7"], [1191, 2], [1192, 1, "\u04A9"], [1193, 2], [1194, 1, "\u04AB"], [1195, 2], [1196, 1, "\u04AD"], [1197, 2], [1198, 1, "\u04AF"], [1199, 2], [1200, 1, "\u04B1"], [1201, 2], [1202, 1, "\u04B3"], [1203, 2], [1204, 1, "\u04B5"], [1205, 2], [1206, 1, "\u04B7"], [1207, 2], [1208, 1, "\u04B9"], [1209, 2], [1210, 1, "\u04BB"], [1211, 2], [1212, 1, "\u04BD"], [1213, 2], [1214, 1, "\u04BF"], [1215, 2], [1216, 1, "\u04CF"], [1217, 1, "\u04C2"], [1218, 2], [1219, 1, "\u04C4"], [1220, 2], [1221, 1, "\u04C6"], [1222, 2], [1223, 1, "\u04C8"], [1224, 2], [1225, 1, "\u04CA"], [1226, 2], [1227, 1, "\u04CC"], [1228, 2], [1229, 1, "\u04CE"], [1230, 2], [1231, 2], [1232, 1, "\u04D1"], [1233, 2], [1234, 1, "\u04D3"], [1235, 2], [1236, 1, "\u04D5"], [1237, 2], [1238, 1, "\u04D7"], [1239, 2], [1240, 1, "\u04D9"], [1241, 2], [1242, 1, "\u04DB"], [1243, 2], [1244, 1, "\u04DD"], [1245, 2], [1246, 1, "\u04DF"], [1247, 2], [1248, 1, "\u04E1"], [1249, 2], [1250, 1, "\u04E3"], [1251, 2], [1252, 1, "\u04E5"], [1253, 2], [1254, 1, "\u04E7"], [1255, 2], [1256, 1, "\u04E9"], [1257, 2], [1258, 1, "\u04EB"], [1259, 2], [1260, 1, "\u04ED"], [1261, 2], [1262, 1, "\u04EF"], [1263, 2], [1264, 1, "\u04F1"], [1265, 2], [1266, 1, "\u04F3"], [1267, 2], [1268, 1, "\u04F5"], [1269, 2], [1270, 1, "\u04F7"], [1271, 2], [1272, 1, "\u04F9"], [1273, 2], [1274, 1, "\u04FB"], [1275, 2], [1276, 1, "\u04FD"], [1277, 2], [1278, 1, "\u04FF"], [1279, 2], [1280, 1, "\u0501"], [1281, 2], [1282, 1, "\u0503"], [1283, 2], [1284, 1, "\u0505"], [1285, 2], [1286, 1, "\u0507"], [1287, 2], [1288, 1, "\u0509"], [1289, 2], [1290, 1, "\u050B"], [1291, 2], [1292, 1, "\u050D"], [1293, 2], [1294, 1, "\u050F"], [1295, 2], [1296, 1, "\u0511"], [1297, 2], [1298, 1, "\u0513"], [1299, 2], [1300, 1, "\u0515"], [1301, 2], [1302, 1, "\u0517"], [1303, 2], [1304, 1, "\u0519"], [1305, 2], [1306, 1, "\u051B"], [1307, 2], [1308, 1, "\u051D"], [1309, 2], [1310, 1, "\u051F"], [1311, 2], [1312, 1, "\u0521"], [1313, 2], [1314, 1, "\u0523"], [1315, 2], [1316, 1, "\u0525"], [1317, 2], [1318, 1, "\u0527"], [1319, 2], [1320, 1, "\u0529"], [1321, 2], [1322, 1, "\u052B"], [1323, 2], [1324, 1, "\u052D"], [1325, 2], [1326, 1, "\u052F"], [1327, 2], [1328, 3], [1329, 1, "\u0561"], [1330, 1, "\u0562"], [1331, 1, "\u0563"], [1332, 1, "\u0564"], [1333, 1, "\u0565"], [1334, 1, "\u0566"], [1335, 1, "\u0567"], [1336, 1, "\u0568"], [1337, 1, "\u0569"], [1338, 1, "\u056A"], [1339, 1, "\u056B"], [1340, 1, "\u056C"], [1341, 1, "\u056D"], [1342, 1, "\u056E"], [1343, 1, "\u056F"], [1344, 1, "\u0570"], [1345, 1, "\u0571"], [1346, 1, "\u0572"], [1347, 1, "\u0573"], [1348, 1, "\u0574"], [1349, 1, "\u0575"], [1350, 1, "\u0576"], [1351, 1, "\u0577"], [1352, 1, "\u0578"], [1353, 1, "\u0579"], [1354, 1, "\u057A"], [1355, 1, "\u057B"], [1356, 1, "\u057C"], [1357, 1, "\u057D"], [1358, 1, "\u057E"], [1359, 1, "\u057F"], [1360, 1, "\u0580"], [1361, 1, "\u0581"], [1362, 1, "\u0582"], [1363, 1, "\u0583"], [1364, 1, "\u0584"], [1365, 1, "\u0585"], [1366, 1, "\u0586"], [[1367, 1368], 3], [1369, 2], [[1370, 1375], 2], [1376, 2], [[1377, 1414], 2], [1415, 1, "\u0565\u0582"], [1416, 2], [1417, 2], [1418, 2], [[1419, 1420], 3], [[1421, 1422], 2], [1423, 2], [1424, 3], [[1425, 1441], 2], [1442, 2], [[1443, 1455], 2], [[1456, 1465], 2], [1466, 2], [[1467, 1469], 2], [1470, 2], [1471, 2], [1472, 2], [[1473, 1474], 2], [1475, 2], [1476, 2], [1477, 2], [1478, 2], [1479, 2], [[1480, 1487], 3], [[1488, 1514], 2], [[1515, 1518], 3], [1519, 2], [[1520, 1524], 2], [[1525, 1535], 3], [[1536, 1539], 3], [1540, 3], [1541, 3], [[1542, 1546], 2], [1547, 2], [1548, 2], [[1549, 1551], 2], [[1552, 1557], 2], [[1558, 1562], 2], [1563, 2], [1564, 3], [1565, 2], [1566, 2], [1567, 2], [1568, 2], [[1569, 1594], 2], [[1595, 1599], 2], [1600, 2], [[1601, 1618], 2], [[1619, 1621], 2], [[1622, 1624], 2], [[1625, 1630], 2], [1631, 2], [[1632, 1641], 2], [[1642, 1645], 2], [[1646, 1647], 2], [[1648, 1652], 2], [1653, 1, "\u0627\u0674"], [1654, 1, "\u0648\u0674"], [1655, 1, "\u06C7\u0674"], [1656, 1, "\u064A\u0674"], [[1657, 1719], 2], [[1720, 1721], 2], [[1722, 1726], 2], [1727, 2], [[1728, 1742], 2], [1743, 2], [[1744, 1747], 2], [1748, 2], [[1749, 1756], 2], [1757, 3], [1758, 2], [[1759, 1768], 2], [1769, 2], [[1770, 1773], 2], [[1774, 1775], 2], [[1776, 1785], 2], [[1786, 1790], 2], [1791, 2], [[1792, 1805], 2], [1806, 3], [1807, 3], [[1808, 1836], 2], [[1837, 1839], 2], [[1840, 1866], 2], [[1867, 1868], 3], [[1869, 1871], 2], [[1872, 1901], 2], [[1902, 1919], 2], [[1920, 1968], 2], [1969, 2], [[1970, 1983], 3], [[1984, 2037], 2], [[2038, 2042], 2], [[2043, 2044], 3], [2045, 2], [[2046, 2047], 2], [[2048, 2093], 2], [[2094, 2095], 3], [[2096, 2110], 2], [2111, 3], [[2112, 2139], 2], [[2140, 2141], 3], [2142, 2], [2143, 3], [[2144, 2154], 2], [[2155, 2159], 3], [[2160, 2183], 2], [2184, 2], [[2185, 2190], 2], [2191, 3], [[2192, 2193], 3], [[2194, 2198], 3], [2199, 2], [[2200, 2207], 2], [2208, 2], [2209, 2], [[2210, 2220], 2], [[2221, 2226], 2], [[2227, 2228], 2], [2229, 2], [[2230, 2237], 2], [[2238, 2247], 2], [[2248, 2258], 2], [2259, 2], [[2260, 2273], 2], [2274, 3], [2275, 2], [[2276, 2302], 2], [2303, 2], [2304, 2], [[2305, 2307], 2], [2308, 2], [[2309, 2361], 2], [[2362, 2363], 2], [[2364, 2381], 2], [2382, 2], [2383, 2], [[2384, 2388], 2], [2389, 2], [[2390, 2391], 2], [2392, 1, "\u0915\u093C"], [2393, 1, "\u0916\u093C"], [2394, 1, "\u0917\u093C"], [2395, 1, "\u091C\u093C"], [2396, 1, "\u0921\u093C"], [2397, 1, "\u0922\u093C"], [2398, 1, "\u092B\u093C"], [2399, 1, "\u092F\u093C"], [[2400, 2403], 2], [[2404, 2405], 2], [[2406, 2415], 2], [2416, 2], [[2417, 2418], 2], [[2419, 2423], 2], [2424, 2], [[2425, 2426], 2], [[2427, 2428], 2], [2429, 2], [[2430, 2431], 2], [2432, 2], [[2433, 2435], 2], [2436, 3], [[2437, 2444], 2], [[2445, 2446], 3], [[2447, 2448], 2], [[2449, 2450], 3], [[2451, 2472], 2], [2473, 3], [[2474, 2480], 2], [2481, 3], [2482, 2], [[2483, 2485], 3], [[2486, 2489], 2], [[2490, 2491], 3], [2492, 2], [2493, 2], [[2494, 2500], 2], [[2501, 2502], 3], [[2503, 2504], 2], [[2505, 2506], 3], [[2507, 2509], 2], [2510, 2], [[2511, 2518], 3], [2519, 2], [[2520, 2523], 3], [2524, 1, "\u09A1\u09BC"], [2525, 1, "\u09A2\u09BC"], [2526, 3], [2527, 1, "\u09AF\u09BC"], [[2528, 2531], 2], [[2532, 2533], 3], [[2534, 2545], 2], [[2546, 2554], 2], [2555, 2], [2556, 2], [2557, 2], [2558, 2], [[2559, 2560], 3], [2561, 2], [2562, 2], [2563, 2], [2564, 3], [[2565, 2570], 2], [[2571, 2574], 3], [[2575, 2576], 2], [[2577, 2578], 3], [[2579, 2600], 2], [2601, 3], [[2602, 2608], 2], [2609, 3], [2610, 2], [2611, 1, "\u0A32\u0A3C"], [2612, 3], [2613, 2], [2614, 1, "\u0A38\u0A3C"], [2615, 3], [[2616, 2617], 2], [[2618, 2619], 3], [2620, 2], [2621, 3], [[2622, 2626], 2], [[2627, 2630], 3], [[2631, 2632], 2], [[2633, 2634], 3], [[2635, 2637], 2], [[2638, 2640], 3], [2641, 2], [[2642, 2648], 3], [2649, 1, "\u0A16\u0A3C"], [2650, 1, "\u0A17\u0A3C"], [2651, 1, "\u0A1C\u0A3C"], [2652, 2], [2653, 3], [2654, 1, "\u0A2B\u0A3C"], [[2655, 2661], 3], [[2662, 2676], 2], [2677, 2], [2678, 2], [[2679, 2688], 3], [[2689, 2691], 2], [2692, 3], [[2693, 2699], 2], [2700, 2], [2701, 2], [2702, 3], [[2703, 2705], 2], [2706, 3], [[2707, 2728], 2], [2729, 3], [[2730, 2736], 2], [2737, 3], [[2738, 2739], 2], [2740, 3], [[2741, 2745], 2], [[2746, 2747], 3], [[2748, 2757], 2], [2758, 3], [[2759, 2761], 2], [2762, 3], [[2763, 2765], 2], [[2766, 2767], 3], [2768, 2], [[2769, 2783], 3], [2784, 2], [[2785, 2787], 2], [[2788, 2789], 3], [[2790, 2799], 2], [2800, 2], [2801, 2], [[2802, 2808], 3], [2809, 2], [[2810, 2815], 2], [2816, 3], [[2817, 2819], 2], [2820, 3], [[2821, 2828], 2], [[2829, 2830], 3], [[2831, 2832], 2], [[2833, 2834], 3], [[2835, 2856], 2], [2857, 3], [[2858, 2864], 2], [2865, 3], [[2866, 2867], 2], [2868, 3], [2869, 2], [[2870, 2873], 2], [[2874, 2875], 3], [[2876, 2883], 2], [2884, 2], [[2885, 2886], 3], [[2887, 2888], 2], [[2889, 2890], 3], [[2891, 2893], 2], [[2894, 2900], 3], [2901, 2], [[2902, 2903], 2], [[2904, 2907], 3], [2908, 1, "\u0B21\u0B3C"], [2909, 1, "\u0B22\u0B3C"], [2910, 3], [[2911, 2913], 2], [[2914, 2915], 2], [[2916, 2917], 3], [[2918, 2927], 2], [2928, 2], [2929, 2], [[2930, 2935], 2], [[2936, 2945], 3], [[2946, 2947], 2], [2948, 3], [[2949, 2954], 2], [[2955, 2957], 3], [[2958, 2960], 2], [2961, 3], [[2962, 2965], 2], [[2966, 2968], 3], [[2969, 2970], 2], [2971, 3], [2972, 2], [2973, 3], [[2974, 2975], 2], [[2976, 2978], 3], [[2979, 2980], 2], [[2981, 2983], 3], [[2984, 2986], 2], [[2987, 2989], 3], [[2990, 2997], 2], [2998, 2], [[2999, 3001], 2], [[3002, 3005], 3], [[3006, 3010], 2], [[3011, 3013], 3], [[3014, 3016], 2], [3017, 3], [[3018, 3021], 2], [[3022, 3023], 3], [3024, 2], [[3025, 3030], 3], [3031, 2], [[3032, 3045], 3], [3046, 2], [[3047, 3055], 2], [[3056, 3058], 2], [[3059, 3066], 2], [[3067, 3071], 3], [3072, 2], [[3073, 3075], 2], [3076, 2], [[3077, 3084], 2], [3085, 3], [[3086, 3088], 2], [3089, 3], [[3090, 3112], 2], [3113, 3], [[3114, 3123], 2], [3124, 2], [[3125, 3129], 2], [[3130, 3131], 3], [3132, 2], [3133, 2], [[3134, 3140], 2], [3141, 3], [[3142, 3144], 2], [3145, 3], [[3146, 3149], 2], [[3150, 3156], 3], [[3157, 3158], 2], [3159, 3], [[3160, 3161], 2], [3162, 2], [[3163, 3164], 3], [3165, 2], [[3166, 3167], 3], [[3168, 3169], 2], [[3170, 3171], 2], [[3172, 3173], 3], [[3174, 3183], 2], [[3184, 3190], 3], [3191, 2], [[3192, 3199], 2], [3200, 2], [3201, 2], [[3202, 3203], 2], [3204, 2], [[3205, 3212], 2], [3213, 3], [[3214, 3216], 2], [3217, 3], [[3218, 3240], 2], [3241, 3], [[3242, 3251], 2], [3252, 3], [[3253, 3257], 2], [[3258, 3259], 3], [[3260, 3261], 2], [[3262, 3268], 2], [3269, 3], [[3270, 3272], 2], [3273, 3], [[3274, 3277], 2], [[3278, 3284], 3], [[3285, 3286], 2], [[3287, 3292], 3], [3293, 2], [3294, 2], [3295, 3], [[3296, 3297], 2], [[3298, 3299], 2], [[3300, 3301], 3], [[3302, 3311], 2], [3312, 3], [[3313, 3314], 2], [3315, 2], [[3316, 3327], 3], [3328, 2], [3329, 2], [[3330, 3331], 2], [3332, 2], [[3333, 3340], 2], [3341, 3], [[3342, 3344], 2], [3345, 3], [[3346, 3368], 2], [3369, 2], [[3370, 3385], 2], [3386, 2], [[3387, 3388], 2], [3389, 2], [[3390, 3395], 2], [3396, 2], [3397, 3], [[3398, 3400], 2], [3401, 3], [[3402, 3405], 2], [3406, 2], [3407, 2], [[3408, 3411], 3], [[3412, 3414], 2], [3415, 2], [[3416, 3422], 2], [3423, 2], [[3424, 3425], 2], [[3426, 3427], 2], [[3428, 3429], 3], [[3430, 3439], 2], [[3440, 3445], 2], [[3446, 3448], 2], [3449, 2], [[3450, 3455], 2], [3456, 3], [3457, 2], [[3458, 3459], 2], [3460, 3], [[3461, 3478], 2], [[3479, 3481], 3], [[3482, 3505], 2], [3506, 3], [[3507, 3515], 2], [3516, 3], [3517, 2], [[3518, 3519], 3], [[3520, 3526], 2], [[3527, 3529], 3], [3530, 2], [[3531, 3534], 3], [[3535, 3540], 2], [3541, 3], [3542, 2], [3543, 3], [[3544, 3551], 2], [[3552, 3557], 3], [[3558, 3567], 2], [[3568, 3569], 3], [[3570, 3571], 2], [3572, 2], [[3573, 3584], 3], [[3585, 3634], 2], [3635, 1, "\u0E4D\u0E32"], [[3636, 3642], 2], [[3643, 3646], 3], [3647, 2], [[3648, 3662], 2], [3663, 2], [[3664, 3673], 2], [[3674, 3675], 2], [[3676, 3712], 3], [[3713, 3714], 2], [3715, 3], [3716, 2], [3717, 3], [3718, 2], [[3719, 3720], 2], [3721, 2], [3722, 2], [3723, 3], [3724, 2], [3725, 2], [[3726, 3731], 2], [[3732, 3735], 2], [3736, 2], [[3737, 3743], 2], [3744, 2], [[3745, 3747], 2], [3748, 3], [3749, 2], [3750, 3], [3751, 2], [[3752, 3753], 2], [[3754, 3755], 2], [3756, 2], [[3757, 3762], 2], [3763, 1, "\u0ECD\u0EB2"], [[3764, 3769], 2], [3770, 2], [[3771, 3773], 2], [[3774, 3775], 3], [[3776, 3780], 2], [3781, 3], [3782, 2], [3783, 3], [[3784, 3789], 2], [3790, 2], [3791, 3], [[3792, 3801], 2], [[3802, 3803], 3], [3804, 1, "\u0EAB\u0E99"], [3805, 1, "\u0EAB\u0EA1"], [[3806, 3807], 2], [[3808, 3839], 3], [3840, 2], [[3841, 3850], 2], [3851, 2], [3852, 1, "\u0F0B"], [[3853, 3863], 2], [[3864, 3865], 2], [[3866, 3871], 2], [[3872, 3881], 2], [[3882, 3892], 2], [3893, 2], [3894, 2], [3895, 2], [3896, 2], [3897, 2], [[3898, 3901], 2], [[3902, 3906], 2], [3907, 1, "\u0F42\u0FB7"], [[3908, 3911], 2], [3912, 3], [[3913, 3916], 2], [3917, 1, "\u0F4C\u0FB7"], [[3918, 3921], 2], [3922, 1, "\u0F51\u0FB7"], [[3923, 3926], 2], [3927, 1, "\u0F56\u0FB7"], [[3928, 3931], 2], [3932, 1, "\u0F5B\u0FB7"], [[3933, 3944], 2], [3945, 1, "\u0F40\u0FB5"], [3946, 2], [[3947, 3948], 2], [[3949, 3952], 3], [[3953, 3954], 2], [3955, 1, "\u0F71\u0F72"], [3956, 2], [3957, 1, "\u0F71\u0F74"], [3958, 1, "\u0FB2\u0F80"], [3959, 1, "\u0FB2\u0F71\u0F80"], [3960, 1, "\u0FB3\u0F80"], [3961, 1, "\u0FB3\u0F71\u0F80"], [[3962, 3968], 2], [3969, 1, "\u0F71\u0F80"], [[3970, 3972], 2], [3973, 2], [[3974, 3979], 2], [[3980, 3983], 2], [[3984, 3986], 2], [3987, 1, "\u0F92\u0FB7"], [[3988, 3989], 2], [3990, 2], [3991, 2], [3992, 3], [[3993, 3996], 2], [3997, 1, "\u0F9C\u0FB7"], [[3998, 4001], 2], [4002, 1, "\u0FA1\u0FB7"], [[4003, 4006], 2], [4007, 1, "\u0FA6\u0FB7"], [[4008, 4011], 2], [4012, 1, "\u0FAB\u0FB7"], [4013, 2], [[4014, 4016], 2], [[4017, 4023], 2], [4024, 2], [4025, 1, "\u0F90\u0FB5"], [[4026, 4028], 2], [4029, 3], [[4030, 4037], 2], [4038, 2], [[4039, 4044], 2], [4045, 3], [4046, 2], [4047, 2], [[4048, 4049], 2], [[4050, 4052], 2], [[4053, 4056], 2], [[4057, 4058], 2], [[4059, 4095], 3], [[4096, 4129], 2], [4130, 2], [[4131, 4135], 2], [4136, 2], [[4137, 4138], 2], [4139, 2], [[4140, 4146], 2], [[4147, 4149], 2], [[4150, 4153], 2], [[4154, 4159], 2], [[4160, 4169], 2], [[4170, 4175], 2], [[4176, 4185], 2], [[4186, 4249], 2], [[4250, 4253], 2], [[4254, 4255], 2], [4256, 1, "\u2D00"], [4257, 1, "\u2D01"], [4258, 1, "\u2D02"], [4259, 1, "\u2D03"], [4260, 1, "\u2D04"], [4261, 1, "\u2D05"], [4262, 1, "\u2D06"], [4263, 1, "\u2D07"], [4264, 1, "\u2D08"], [4265, 1, "\u2D09"], [4266, 1, "\u2D0A"], [4267, 1, "\u2D0B"], [4268, 1, "\u2D0C"], [4269, 1, "\u2D0D"], [4270, 1, "\u2D0E"], [4271, 1, "\u2D0F"], [4272, 1, "\u2D10"], [4273, 1, "\u2D11"], [4274, 1, "\u2D12"], [4275, 1, "\u2D13"], [4276, 1, "\u2D14"], [4277, 1, "\u2D15"], [4278, 1, "\u2D16"], [4279, 1, "\u2D17"], [4280, 1, "\u2D18"], [4281, 1, "\u2D19"], [4282, 1, "\u2D1A"], [4283, 1, "\u2D1B"], [4284, 1, "\u2D1C"], [4285, 1, "\u2D1D"], [4286, 1, "\u2D1E"], [4287, 1, "\u2D1F"], [4288, 1, "\u2D20"], [4289, 1, "\u2D21"], [4290, 1, "\u2D22"], [4291, 1, "\u2D23"], [4292, 1, "\u2D24"], [4293, 1, "\u2D25"], [4294, 3], [4295, 1, "\u2D27"], [[4296, 4300], 3], [4301, 1, "\u2D2D"], [[4302, 4303], 3], [[4304, 4342], 2], [[4343, 4344], 2], [[4345, 4346], 2], [4347, 2], [4348, 1, "\u10DC"], [[4349, 4351], 2], [[4352, 4441], 2], [[4442, 4446], 2], [[4447, 4448], 7], [[4449, 4514], 2], [[4515, 4519], 2], [[4520, 4601], 2], [[4602, 4607], 2], [[4608, 4614], 2], [4615, 2], [[4616, 4678], 2], [4679, 2], [4680, 2], [4681, 3], [[4682, 4685], 2], [[4686, 4687], 3], [[4688, 4694], 2], [4695, 3], [4696, 2], [4697, 3], [[4698, 4701], 2], [[4702, 4703], 3], [[4704, 4742], 2], [4743, 2], [4744, 2], [4745, 3], [[4746, 4749], 2], [[4750, 4751], 3], [[4752, 4782], 2], [4783, 2], [4784, 2], [4785, 3], [[4786, 4789], 2], [[4790, 4791], 3], [[4792, 4798], 2], [4799, 3], [4800, 2], [4801, 3], [[4802, 4805], 2], [[4806, 4807], 3], [[4808, 4814], 2], [4815, 2], [[4816, 4822], 2], [4823, 3], [[4824, 4846], 2], [4847, 2], [[4848, 4878], 2], [4879, 2], [4880, 2], [4881, 3], [[4882, 4885], 2], [[4886, 4887], 3], [[4888, 4894], 2], [4895, 2], [[4896, 4934], 2], [4935, 2], [[4936, 4954], 2], [[4955, 4956], 3], [[4957, 4958], 2], [4959, 2], [4960, 2], [[4961, 4988], 2], [[4989, 4991], 3], [[4992, 5007], 2], [[5008, 5017], 2], [[5018, 5023], 3], [[5024, 5108], 2], [5109, 2], [[5110, 5111], 3], [5112, 1, "\u13F0"], [5113, 1, "\u13F1"], [5114, 1, "\u13F2"], [5115, 1, "\u13F3"], [5116, 1, "\u13F4"], [5117, 1, "\u13F5"], [[5118, 5119], 3], [5120, 2], [[5121, 5740], 2], [[5741, 5742], 2], [[5743, 5750], 2], [[5751, 5759], 2], [5760, 3], [[5761, 5786], 2], [[5787, 5788], 2], [[5789, 5791], 3], [[5792, 5866], 2], [[5867, 5872], 2], [[5873, 5880], 2], [[5881, 5887], 3], [[5888, 5900], 2], [5901, 2], [[5902, 5908], 2], [5909, 2], [[5910, 5918], 3], [5919, 2], [[5920, 5940], 2], [[5941, 5942], 2], [[5943, 5951], 3], [[5952, 5971], 2], [[5972, 5983], 3], [[5984, 5996], 2], [5997, 3], [[5998, 6e3], 2], [6001, 3], [[6002, 6003], 2], [[6004, 6015], 3], [[6016, 6067], 2], [[6068, 6069], 7], [[6070, 6099], 2], [[6100, 6102], 2], [6103, 2], [[6104, 6107], 2], [6108, 2], [6109, 2], [[6110, 6111], 3], [[6112, 6121], 2], [[6122, 6127], 3], [[6128, 6137], 2], [[6138, 6143], 3], [[6144, 6154], 2], [[6155, 6158], 7], [6159, 7], [[6160, 6169], 2], [[6170, 6175], 3], [[6176, 6263], 2], [6264, 2], [[6265, 6271], 3], [[6272, 6313], 2], [6314, 2], [[6315, 6319], 3], [[6320, 6389], 2], [[6390, 6399], 3], [[6400, 6428], 2], [[6429, 6430], 2], [6431, 3], [[6432, 6443], 2], [[6444, 6447], 3], [[6448, 6459], 2], [[6460, 6463], 3], [6464, 2], [[6465, 6467], 3], [[6468, 6469], 2], [[6470, 6509], 2], [[6510, 6511], 3], [[6512, 6516], 2], [[6517, 6527], 3], [[6528, 6569], 2], [[6570, 6571], 2], [[6572, 6575], 3], [[6576, 6601], 2], [[6602, 6607], 3], [[6608, 6617], 2], [6618, 2], [[6619, 6621], 3], [[6622, 6623], 2], [[6624, 6655], 2], [[6656, 6683], 2], [[6684, 6685], 3], [[6686, 6687], 2], [[6688, 6750], 2], [6751, 3], [[6752, 6780], 2], [[6781, 6782], 3], [[6783, 6793], 2], [[6794, 6799], 3], [[6800, 6809], 2], [[6810, 6815], 3], [[6816, 6822], 2], [6823, 2], [[6824, 6829], 2], [[6830, 6831], 3], [[6832, 6845], 2], [6846, 2], [[6847, 6848], 2], [[6849, 6862], 2], [[6863, 6911], 3], [[6912, 6987], 2], [6988, 2], [6989, 3], [[6990, 6991], 2], [[6992, 7001], 2], [[7002, 7018], 2], [[7019, 7027], 2], [[7028, 7036], 2], [[7037, 7038], 2], [7039, 2], [[7040, 7082], 2], [[7083, 7085], 2], [[7086, 7097], 2], [[7098, 7103], 2], [[7104, 7155], 2], [[7156, 7163], 3], [[7164, 7167], 2], [[7168, 7223], 2], [[7224, 7226], 3], [[7227, 7231], 2], [[7232, 7241], 2], [[7242, 7244], 3], [[7245, 7293], 2], [[7294, 7295], 2], [7296, 1, "\u0432"], [7297, 1, "\u0434"], [7298, 1, "\u043E"], [7299, 1, "\u0441"], [[7300, 7301], 1, "\u0442"], [7302, 1, "\u044A"], [7303, 1, "\u0463"], [7304, 1, "\uA64B"], [7305, 1, "\u1C8A"], [7306, 2], [[7307, 7311], 3], [7312, 1, "\u10D0"], [7313, 1, "\u10D1"], [7314, 1, "\u10D2"], [7315, 1, "\u10D3"], [7316, 1, "\u10D4"], [7317, 1, "\u10D5"], [7318, 1, "\u10D6"], [7319, 1, "\u10D7"], [7320, 1, "\u10D8"], [7321, 1, "\u10D9"], [7322, 1, "\u10DA"], [7323, 1, "\u10DB"], [7324, 1, "\u10DC"], [7325, 1, "\u10DD"], [7326, 1, "\u10DE"], [7327, 1, "\u10DF"], [7328, 1, "\u10E0"], [7329, 1, "\u10E1"], [7330, 1, "\u10E2"], [7331, 1, "\u10E3"], [7332, 1, "\u10E4"], [7333, 1, "\u10E5"], [7334, 1, "\u10E6"], [7335, 1, "\u10E7"], [7336, 1, "\u10E8"], [7337, 1, "\u10E9"], [7338, 1, "\u10EA"], [7339, 1, "\u10EB"], [7340, 1, "\u10EC"], [7341, 1, "\u10ED"], [7342, 1, "\u10EE"], [7343, 1, "\u10EF"], [7344, 1, "\u10F0"], [7345, 1, "\u10F1"], [7346, 1, "\u10F2"], [7347, 1, "\u10F3"], [7348, 1, "\u10F4"], [7349, 1, "\u10F5"], [7350, 1, "\u10F6"], [7351, 1, "\u10F7"], [7352, 1, "\u10F8"], [7353, 1, "\u10F9"], [7354, 1, "\u10FA"], [[7355, 7356], 3], [7357, 1, "\u10FD"], [7358, 1, "\u10FE"], [7359, 1, "\u10FF"], [[7360, 7367], 2], [[7368, 7375], 3], [[7376, 7378], 2], [7379, 2], [[7380, 7410], 2], [[7411, 7414], 2], [7415, 2], [[7416, 7417], 2], [7418, 2], [[7419, 7423], 3], [[7424, 7467], 2], [7468, 1, "a"], [7469, 1, "\xE6"], [7470, 1, "b"], [7471, 2], [7472, 1, "d"], [7473, 1, "e"], [7474, 1, "\u01DD"], [7475, 1, "g"], [7476, 1, "h"], [7477, 1, "i"], [7478, 1, "j"], [7479, 1, "k"], [7480, 1, "l"], [7481, 1, "m"], [7482, 1, "n"], [7483, 2], [7484, 1, "o"], [7485, 1, "\u0223"], [7486, 1, "p"], [7487, 1, "r"], [7488, 1, "t"], [7489, 1, "u"], [7490, 1, "w"], [7491, 1, "a"], [7492, 1, "\u0250"], [7493, 1, "\u0251"], [7494, 1, "\u1D02"], [7495, 1, "b"], [7496, 1, "d"], [7497, 1, "e"], [7498, 1, "\u0259"], [7499, 1, "\u025B"], [7500, 1, "\u025C"], [7501, 1, "g"], [7502, 2], [7503, 1, "k"], [7504, 1, "m"], [7505, 1, "\u014B"], [7506, 1, "o"], [7507, 1, "\u0254"], [7508, 1, "\u1D16"], [7509, 1, "\u1D17"], [7510, 1, "p"], [7511, 1, "t"], [7512, 1, "u"], [7513, 1, "\u1D1D"], [7514, 1, "\u026F"], [7515, 1, "v"], [7516, 1, "\u1D25"], [7517, 1, "\u03B2"], [7518, 1, "\u03B3"], [7519, 1, "\u03B4"], [7520, 1, "\u03C6"], [7521, 1, "\u03C7"], [7522, 1, "i"], [7523, 1, "r"], [7524, 1, "u"], [7525, 1, "v"], [7526, 1, "\u03B2"], [7527, 1, "\u03B3"], [7528, 1, "\u03C1"], [7529, 1, "\u03C6"], [7530, 1, "\u03C7"], [7531, 2], [[7532, 7543], 2], [7544, 1, "\u043D"], [[7545, 7578], 2], [7579, 1, "\u0252"], [7580, 1, "c"], [7581, 1, "\u0255"], [7582, 1, "\xF0"], [7583, 1, "\u025C"], [7584, 1, "f"], [7585, 1, "\u025F"], [7586, 1, "\u0261"], [7587, 1, "\u0265"], [7588, 1, "\u0268"], [7589, 1, "\u0269"], [7590, 1, "\u026A"], [7591, 1, "\u1D7B"], [7592, 1, "\u029D"], [7593, 1, "\u026D"], [7594, 1, "\u1D85"], [7595, 1, "\u029F"], [7596, 1, "\u0271"], [7597, 1, "\u0270"], [7598, 1, "\u0272"], [7599, 1, "\u0273"], [7600, 1, "\u0274"], [7601, 1, "\u0275"], [7602, 1, "\u0278"], [7603, 1, "\u0282"], [7604, 1, "\u0283"], [7605, 1, "\u01AB"], [7606, 1, "\u0289"], [7607, 1, "\u028A"], [7608, 1, "\u1D1C"], [7609, 1, "\u028B"], [7610, 1, "\u028C"], [7611, 1, "z"], [7612, 1, "\u0290"], [7613, 1, "\u0291"], [7614, 1, "\u0292"], [7615, 1, "\u03B8"], [[7616, 7619], 2], [[7620, 7626], 2], [[7627, 7654], 2], [[7655, 7669], 2], [[7670, 7673], 2], [7674, 2], [7675, 2], [7676, 2], [7677, 2], [[7678, 7679], 2], [7680, 1, "\u1E01"], [7681, 2], [7682, 1, "\u1E03"], [7683, 2], [7684, 1, "\u1E05"], [7685, 2], [7686, 1, "\u1E07"], [7687, 2], [7688, 1, "\u1E09"], [7689, 2], [7690, 1, "\u1E0B"], [7691, 2], [7692, 1, "\u1E0D"], [7693, 2], [7694, 1, "\u1E0F"], [7695, 2], [7696, 1, "\u1E11"], [7697, 2], [7698, 1, "\u1E13"], [7699, 2], [7700, 1, "\u1E15"], [7701, 2], [7702, 1, "\u1E17"], [7703, 2], [7704, 1, "\u1E19"], [7705, 2], [7706, 1, "\u1E1B"], [7707, 2], [7708, 1, "\u1E1D"], [7709, 2], [7710, 1, "\u1E1F"], [7711, 2], [7712, 1, "\u1E21"], [7713, 2], [7714, 1, "\u1E23"], [7715, 2], [7716, 1, "\u1E25"], [7717, 2], [7718, 1, "\u1E27"], [7719, 2], [7720, 1, "\u1E29"], [7721, 2], [7722, 1, "\u1E2B"], [7723, 2], [7724, 1, "\u1E2D"], [7725, 2], [7726, 1, "\u1E2F"], [7727, 2], [7728, 1, "\u1E31"], [7729, 2], [7730, 1, "\u1E33"], [7731, 2], [7732, 1, "\u1E35"], [7733, 2], [7734, 1, "\u1E37"], [7735, 2], [7736, 1, "\u1E39"], [7737, 2], [7738, 1, "\u1E3B"], [7739, 2], [7740, 1, "\u1E3D"], [7741, 2], [7742, 1, "\u1E3F"], [7743, 2], [7744, 1, "\u1E41"], [7745, 2], [7746, 1, "\u1E43"], [7747, 2], [7748, 1, "\u1E45"], [7749, 2], [7750, 1, "\u1E47"], [7751, 2], [7752, 1, "\u1E49"], [7753, 2], [7754, 1, "\u1E4B"], [7755, 2], [7756, 1, "\u1E4D"], [7757, 2], [7758, 1, "\u1E4F"], [7759, 2], [7760, 1, "\u1E51"], [7761, 2], [7762, 1, "\u1E53"], [7763, 2], [7764, 1, "\u1E55"], [7765, 2], [7766, 1, "\u1E57"], [7767, 2], [7768, 1, "\u1E59"], [7769, 2], [7770, 1, "\u1E5B"], [7771, 2], [7772, 1, "\u1E5D"], [7773, 2], [7774, 1, "\u1E5F"], [7775, 2], [7776, 1, "\u1E61"], [7777, 2], [7778, 1, "\u1E63"], [7779, 2], [7780, 1, "\u1E65"], [7781, 2], [7782, 1, "\u1E67"], [7783, 2], [7784, 1, "\u1E69"], [7785, 2], [7786, 1, "\u1E6B"], [7787, 2], [7788, 1, "\u1E6D"], [7789, 2], [7790, 1, "\u1E6F"], [7791, 2], [7792, 1, "\u1E71"], [7793, 2], [7794, 1, "\u1E73"], [7795, 2], [7796, 1, "\u1E75"], [7797, 2], [7798, 1, "\u1E77"], [7799, 2], [7800, 1, "\u1E79"], [7801, 2], [7802, 1, "\u1E7B"], [7803, 2], [7804, 1, "\u1E7D"], [7805, 2], [7806, 1, "\u1E7F"], [7807, 2], [7808, 1, "\u1E81"], [7809, 2], [7810, 1, "\u1E83"], [7811, 2], [7812, 1, "\u1E85"], [7813, 2], [7814, 1, "\u1E87"], [7815, 2], [7816, 1, "\u1E89"], [7817, 2], [7818, 1, "\u1E8B"], [7819, 2], [7820, 1, "\u1E8D"], [7821, 2], [7822, 1, "\u1E8F"], [7823, 2], [7824, 1, "\u1E91"], [7825, 2], [7826, 1, "\u1E93"], [7827, 2], [7828, 1, "\u1E95"], [[7829, 7833], 2], [7834, 1, "a\u02BE"], [7835, 1, "\u1E61"], [[7836, 7837], 2], [7838, 1, "\xDF"], [7839, 2], [7840, 1, "\u1EA1"], [7841, 2], [7842, 1, "\u1EA3"], [7843, 2], [7844, 1, "\u1EA5"], [7845, 2], [7846, 1, "\u1EA7"], [7847, 2], [7848, 1, "\u1EA9"], [7849, 2], [7850, 1, "\u1EAB"], [7851, 2], [7852, 1, "\u1EAD"], [7853, 2], [7854, 1, "\u1EAF"], [7855, 2], [7856, 1, "\u1EB1"], [7857, 2], [7858, 1, "\u1EB3"], [7859, 2], [7860, 1, "\u1EB5"], [7861, 2], [7862, 1, "\u1EB7"], [7863, 2], [7864, 1, "\u1EB9"], [7865, 2], [7866, 1, "\u1EBB"], [7867, 2], [7868, 1, "\u1EBD"], [7869, 2], [7870, 1, "\u1EBF"], [7871, 2], [7872, 1, "\u1EC1"], [7873, 2], [7874, 1, "\u1EC3"], [7875, 2], [7876, 1, "\u1EC5"], [7877, 2], [7878, 1, "\u1EC7"], [7879, 2], [7880, 1, "\u1EC9"], [7881, 2], [7882, 1, "\u1ECB"], [7883, 2], [7884, 1, "\u1ECD"], [7885, 2], [7886, 1, "\u1ECF"], [7887, 2], [7888, 1, "\u1ED1"], [7889, 2], [7890, 1, "\u1ED3"], [7891, 2], [7892, 1, "\u1ED5"], [7893, 2], [7894, 1, "\u1ED7"], [7895, 2], [7896, 1, "\u1ED9"], [7897, 2], [7898, 1, "\u1EDB"], [7899, 2], [7900, 1, "\u1EDD"], [7901, 2], [7902, 1, "\u1EDF"], [7903, 2], [7904, 1, "\u1EE1"], [7905, 2], [7906, 1, "\u1EE3"], [7907, 2], [7908, 1, "\u1EE5"], [7909, 2], [7910, 1, "\u1EE7"], [7911, 2], [7912, 1, "\u1EE9"], [7913, 2], [7914, 1, "\u1EEB"], [7915, 2], [7916, 1, "\u1EED"], [7917, 2], [7918, 1, "\u1EEF"], [7919, 2], [7920, 1, "\u1EF1"], [7921, 2], [7922, 1, "\u1EF3"], [7923, 2], [7924, 1, "\u1EF5"], [7925, 2], [7926, 1, "\u1EF7"], [7927, 2], [7928, 1, "\u1EF9"], [7929, 2], [7930, 1, "\u1EFB"], [7931, 2], [7932, 1, "\u1EFD"], [7933, 2], [7934, 1, "\u1EFF"], [7935, 2], [[7936, 7943], 2], [7944, 1, "\u1F00"], [7945, 1, "\u1F01"], [7946, 1, "\u1F02"], [7947, 1, "\u1F03"], [7948, 1, "\u1F04"], [7949, 1, "\u1F05"], [7950, 1, "\u1F06"], [7951, 1, "\u1F07"], [[7952, 7957], 2], [[7958, 7959], 3], [7960, 1, "\u1F10"], [7961, 1, "\u1F11"], [7962, 1, "\u1F12"], [7963, 1, "\u1F13"], [7964, 1, "\u1F14"], [7965, 1, "\u1F15"], [[7966, 7967], 3], [[7968, 7975], 2], [7976, 1, "\u1F20"], [7977, 1, "\u1F21"], [7978, 1, "\u1F22"], [7979, 1, "\u1F23"], [7980, 1, "\u1F24"], [7981, 1, "\u1F25"], [7982, 1, "\u1F26"], [7983, 1, "\u1F27"], [[7984, 7991], 2], [7992, 1, "\u1F30"], [7993, 1, "\u1F31"], [7994, 1, "\u1F32"], [7995, 1, "\u1F33"], [7996, 1, "\u1F34"], [7997, 1, "\u1F35"], [7998, 1, "\u1F36"], [7999, 1, "\u1F37"], [[8e3, 8005], 2], [[8006, 8007], 3], [8008, 1, "\u1F40"], [8009, 1, "\u1F41"], [8010, 1, "\u1F42"], [8011, 1, "\u1F43"], [8012, 1, "\u1F44"], [8013, 1, "\u1F45"], [[8014, 8015], 3], [[8016, 8023], 2], [8024, 3], [8025, 1, "\u1F51"], [8026, 3], [8027, 1, "\u1F53"], [8028, 3], [8029, 1, "\u1F55"], [8030, 3], [8031, 1, "\u1F57"], [[8032, 8039], 2], [8040, 1, "\u1F60"], [8041, 1, "\u1F61"], [8042, 1, "\u1F62"], [8043, 1, "\u1F63"], [8044, 1, "\u1F64"], [8045, 1, "\u1F65"], [8046, 1, "\u1F66"], [8047, 1, "\u1F67"], [8048, 2], [8049, 1, "\u03AC"], [8050, 2], [8051, 1, "\u03AD"], [8052, 2], [8053, 1, "\u03AE"], [8054, 2], [8055, 1, "\u03AF"], [8056, 2], [8057, 1, "\u03CC"], [8058, 2], [8059, 1, "\u03CD"], [8060, 2], [8061, 1, "\u03CE"], [[8062, 8063], 3], [8064, 1, "\u1F00\u03B9"], [8065, 1, "\u1F01\u03B9"], [8066, 1, "\u1F02\u03B9"], [8067, 1, "\u1F03\u03B9"], [8068, 1, "\u1F04\u03B9"], [8069, 1, "\u1F05\u03B9"], [8070, 1, "\u1F06\u03B9"], [8071, 1, "\u1F07\u03B9"], [8072, 1, "\u1F00\u03B9"], [8073, 1, "\u1F01\u03B9"], [8074, 1, "\u1F02\u03B9"], [8075, 1, "\u1F03\u03B9"], [8076, 1, "\u1F04\u03B9"], [8077, 1, "\u1F05\u03B9"], [8078, 1, "\u1F06\u03B9"], [8079, 1, "\u1F07\u03B9"], [8080, 1, "\u1F20\u03B9"], [8081, 1, "\u1F21\u03B9"], [8082, 1, "\u1F22\u03B9"], [8083, 1, "\u1F23\u03B9"], [8084, 1, "\u1F24\u03B9"], [8085, 1, "\u1F25\u03B9"], [8086, 1, "\u1F26\u03B9"], [8087, 1, "\u1F27\u03B9"], [8088, 1, "\u1F20\u03B9"], [8089, 1, "\u1F21\u03B9"], [8090, 1, "\u1F22\u03B9"], [8091, 1, "\u1F23\u03B9"], [8092, 1, "\u1F24\u03B9"], [8093, 1, "\u1F25\u03B9"], [8094, 1, "\u1F26\u03B9"], [8095, 1, "\u1F27\u03B9"], [8096, 1, "\u1F60\u03B9"], [8097, 1, "\u1F61\u03B9"], [8098, 1, "\u1F62\u03B9"], [8099, 1, "\u1F63\u03B9"], [8100, 1, "\u1F64\u03B9"], [8101, 1, "\u1F65\u03B9"], [8102, 1, "\u1F66\u03B9"], [8103, 1, "\u1F67\u03B9"], [8104, 1, "\u1F60\u03B9"], [8105, 1, "\u1F61\u03B9"], [8106, 1, "\u1F62\u03B9"], [8107, 1, "\u1F63\u03B9"], [8108, 1, "\u1F64\u03B9"], [8109, 1, "\u1F65\u03B9"], [8110, 1, "\u1F66\u03B9"], [8111, 1, "\u1F67\u03B9"], [[8112, 8113], 2], [8114, 1, "\u1F70\u03B9"], [8115, 1, "\u03B1\u03B9"], [8116, 1, "\u03AC\u03B9"], [8117, 3], [8118, 2], [8119, 1, "\u1FB6\u03B9"], [8120, 1, "\u1FB0"], [8121, 1, "\u1FB1"], [8122, 1, "\u1F70"], [8123, 1, "\u03AC"], [8124, 1, "\u03B1\u03B9"], [8125, 1, " \u0313"], [8126, 1, "\u03B9"], [8127, 1, " \u0313"], [8128, 1, " \u0342"], [8129, 1, " \u0308\u0342"], [8130, 1, "\u1F74\u03B9"], [8131, 1, "\u03B7\u03B9"], [8132, 1, "\u03AE\u03B9"], [8133, 3], [8134, 2], [8135, 1, "\u1FC6\u03B9"], [8136, 1, "\u1F72"], [8137, 1, "\u03AD"], [8138, 1, "\u1F74"], [8139, 1, "\u03AE"], [8140, 1, "\u03B7\u03B9"], [8141, 1, " \u0313\u0300"], [8142, 1, " \u0313\u0301"], [8143, 1, " \u0313\u0342"], [[8144, 8146], 2], [8147, 1, "\u0390"], [[8148, 8149], 3], [[8150, 8151], 2], [8152, 1, "\u1FD0"], [8153, 1, "\u1FD1"], [8154, 1, "\u1F76"], [8155, 1, "\u03AF"], [8156, 3], [8157, 1, " \u0314\u0300"], [8158, 1, " \u0314\u0301"], [8159, 1, " \u0314\u0342"], [[8160, 8162], 2], [8163, 1, "\u03B0"], [[8164, 8167], 2], [8168, 1, "\u1FE0"], [8169, 1, "\u1FE1"], [8170, 1, "\u1F7A"], [8171, 1, "\u03CD"], [8172, 1, "\u1FE5"], [8173, 1, " \u0308\u0300"], [8174, 1, " \u0308\u0301"], [8175, 1, "`"], [[8176, 8177], 3], [8178, 1, "\u1F7C\u03B9"], [8179, 1, "\u03C9\u03B9"], [8180, 1, "\u03CE\u03B9"], [8181, 3], [8182, 2], [8183, 1, "\u1FF6\u03B9"], [8184, 1, "\u1F78"], [8185, 1, "\u03CC"], [8186, 1, "\u1F7C"], [8187, 1, "\u03CE"], [8188, 1, "\u03C9\u03B9"], [8189, 1, " \u0301"], [8190, 1, " \u0314"], [8191, 3], [[8192, 8202], 1, " "], [8203, 7], [[8204, 8205], 6, ""], [[8206, 8207], 3], [8208, 2], [8209, 1, "\u2010"], [[8210, 8214], 2], [8215, 1, " \u0333"], [[8216, 8227], 2], [[8228, 8230], 3], [8231, 2], [[8232, 8238], 3], [8239, 1, " "], [[8240, 8242], 2], [8243, 1, "\u2032\u2032"], [8244, 1, "\u2032\u2032\u2032"], [8245, 2], [8246, 1, "\u2035\u2035"], [8247, 1, "\u2035\u2035\u2035"], [[8248, 8251], 2], [8252, 1, "!!"], [8253, 2], [8254, 1, " \u0305"], [[8255, 8262], 2], [8263, 1, "??"], [8264, 1, "?!"], [8265, 1, "!?"], [[8266, 8269], 2], [[8270, 8274], 2], [[8275, 8276], 2], [[8277, 8278], 2], [8279, 1, "\u2032\u2032\u2032\u2032"], [[8280, 8286], 2], [8287, 1, " "], [[8288, 8291], 7], [8292, 7], [8293, 3], [[8294, 8297], 3], [[8298, 8303], 7], [8304, 1, "0"], [8305, 1, "i"], [[8306, 8307], 3], [8308, 1, "4"], [8309, 1, "5"], [8310, 1, "6"], [8311, 1, "7"], [8312, 1, "8"], [8313, 1, "9"], [8314, 1, "+"], [8315, 1, "\u2212"], [8316, 1, "="], [8317, 1, "("], [8318, 1, ")"], [8319, 1, "n"], [8320, 1, "0"], [8321, 1, "1"], [8322, 1, "2"], [8323, 1, "3"], [8324, 1, "4"], [8325, 1, "5"], [8326, 1, "6"], [8327, 1, "7"], [8328, 1, "8"], [8329, 1, "9"], [8330, 1, "+"], [8331, 1, "\u2212"], [8332, 1, "="], [8333, 1, "("], [8334, 1, ")"], [8335, 3], [8336, 1, "a"], [8337, 1, "e"], [8338, 1, "o"], [8339, 1, "x"], [8340, 1, "\u0259"], [8341, 1, "h"], [8342, 1, "k"], [8343, 1, "l"], [8344, 1, "m"], [8345, 1, "n"], [8346, 1, "p"], [8347, 1, "s"], [8348, 1, "t"], [[8349, 8351], 3], [[8352, 8359], 2], [8360, 1, "rs"], [[8361, 8362], 2], [8363, 2], [8364, 2], [[8365, 8367], 2], [[8368, 8369], 2], [[8370, 8373], 2], [[8374, 8376], 2], [8377, 2], [8378, 2], [[8379, 8381], 2], [8382, 2], [8383, 2], [8384, 2], [[8385, 8399], 3], [[8400, 8417], 2], [[8418, 8419], 2], [[8420, 8426], 2], [8427, 2], [[8428, 8431], 2], [8432, 2], [[8433, 8447], 3], [8448, 1, "a/c"], [8449, 1, "a/s"], [8450, 1, "c"], [8451, 1, "\xB0c"], [8452, 2], [8453, 1, "c/o"], [8454, 1, "c/u"], [8455, 1, "\u025B"], [8456, 2], [8457, 1, "\xB0f"], [8458, 1, "g"], [[8459, 8462], 1, "h"], [8463, 1, "\u0127"], [[8464, 8465], 1, "i"], [[8466, 8467], 1, "l"], [8468, 2], [8469, 1, "n"], [8470, 1, "no"], [[8471, 8472], 2], [8473, 1, "p"], [8474, 1, "q"], [[8475, 8477], 1, "r"], [[8478, 8479], 2], [8480, 1, "sm"], [8481, 1, "tel"], [8482, 1, "tm"], [8483, 2], [8484, 1, "z"], [8485, 2], [8486, 1, "\u03C9"], [8487, 2], [8488, 1, "z"], [8489, 2], [8490, 1, "k"], [8491, 1, "\xE5"], [8492, 1, "b"], [8493, 1, "c"], [8494, 2], [[8495, 8496], 1, "e"], [8497, 1, "f"], [8498, 1, "\u214E"], [8499, 1, "m"], [8500, 1, "o"], [8501, 1, "\u05D0"], [8502, 1, "\u05D1"], [8503, 1, "\u05D2"], [8504, 1, "\u05D3"], [8505, 1, "i"], [8506, 2], [8507, 1, "fax"], [8508, 1, "\u03C0"], [[8509, 8510], 1, "\u03B3"], [8511, 1, "\u03C0"], [8512, 1, "\u2211"], [[8513, 8516], 2], [[8517, 8518], 1, "d"], [8519, 1, "e"], [8520, 1, "i"], [8521, 1, "j"], [[8522, 8523], 2], [8524, 2], [8525, 2], [8526, 2], [8527, 2], [8528, 1, "1\u20447"], [8529, 1, "1\u20449"], [8530, 1, "1\u204410"], [8531, 1, "1\u20443"], [8532, 1, "2\u20443"], [8533, 1, "1\u20445"], [8534, 1, "2\u20445"], [8535, 1, "3\u20445"], [8536, 1, "4\u20445"], [8537, 1, "1\u20446"], [8538, 1, "5\u20446"], [8539, 1, "1\u20448"], [8540, 1, "3\u20448"], [8541, 1, "5\u20448"], [8542, 1, "7\u20448"], [8543, 1, "1\u2044"], [8544, 1, "i"], [8545, 1, "ii"], [8546, 1, "iii"], [8547, 1, "iv"], [8548, 1, "v"], [8549, 1, "vi"], [8550, 1, "vii"], [8551, 1, "viii"], [8552, 1, "ix"], [8553, 1, "x"], [8554, 1, "xi"], [8555, 1, "xii"], [8556, 1, "l"], [8557, 1, "c"], [8558, 1, "d"], [8559, 1, "m"], [8560, 1, "i"], [8561, 1, "ii"], [8562, 1, "iii"], [8563, 1, "iv"], [8564, 1, "v"], [8565, 1, "vi"], [8566, 1, "vii"], [8567, 1, "viii"], [8568, 1, "ix"], [8569, 1, "x"], [8570, 1, "xi"], [8571, 1, "xii"], [8572, 1, "l"], [8573, 1, "c"], [8574, 1, "d"], [8575, 1, "m"], [[8576, 8578], 2], [8579, 1, "\u2184"], [8580, 2], [[8581, 8584], 2], [8585, 1, "0\u20443"], [[8586, 8587], 2], [[8588, 8591], 3], [[8592, 8682], 2], [[8683, 8691], 2], [[8692, 8703], 2], [[8704, 8747], 2], [8748, 1, "\u222B\u222B"], [8749, 1, "\u222B\u222B\u222B"], [8750, 2], [8751, 1, "\u222E\u222E"], [8752, 1, "\u222E\u222E\u222E"], [[8753, 8945], 2], [[8946, 8959], 2], [8960, 2], [8961, 2], [[8962, 9e3], 2], [9001, 1, "\u3008"], [9002, 1, "\u3009"], [[9003, 9082], 2], [9083, 2], [9084, 2], [[9085, 9114], 2], [[9115, 9166], 2], [[9167, 9168], 2], [[9169, 9179], 2], [[9180, 9191], 2], [9192, 2], [[9193, 9203], 2], [[9204, 9210], 2], [[9211, 9214], 2], [9215, 2], [[9216, 9252], 2], [[9253, 9254], 2], [[9255, 9257], 2], [[9258, 9279], 3], [[9280, 9290], 2], [[9291, 9311], 3], [9312, 1, "1"], [9313, 1, "2"], [9314, 1, "3"], [9315, 1, "4"], [9316, 1, "5"], [9317, 1, "6"], [9318, 1, "7"], [9319, 1, "8"], [9320, 1, "9"], [9321, 1, "10"], [9322, 1, "11"], [9323, 1, "12"], [9324, 1, "13"], [9325, 1, "14"], [9326, 1, "15"], [9327, 1, "16"], [9328, 1, "17"], [9329, 1, "18"], [9330, 1, "19"], [9331, 1, "20"], [9332, 1, "(1)"], [9333, 1, "(2)"], [9334, 1, "(3)"], [9335, 1, "(4)"], [9336, 1, "(5)"], [9337, 1, "(6)"], [9338, 1, "(7)"], [9339, 1, "(8)"], [9340, 1, "(9)"], [9341, 1, "(10)"], [9342, 1, "(11)"], [9343, 1, "(12)"], [9344, 1, "(13)"], [9345, 1, "(14)"], [9346, 1, "(15)"], [9347, 1, "(16)"], [9348, 1, "(17)"], [9349, 1, "(18)"], [9350, 1, "(19)"], [9351, 1, "(20)"], [[9352, 9371], 3], [9372, 1, "(a)"], [9373, 1, "(b)"], [9374, 1, "(c)"], [9375, 1, "(d)"], [9376, 1, "(e)"], [9377, 1, "(f)"], [9378, 1, "(g)"], [9379, 1, "(h)"], [9380, 1, "(i)"], [9381, 1, "(j)"], [9382, 1, "(k)"], [9383, 1, "(l)"], [9384, 1, "(m)"], [9385, 1, "(n)"], [9386, 1, "(o)"], [9387, 1, "(p)"], [9388, 1, "(q)"], [9389, 1, "(r)"], [9390, 1, "(s)"], [9391, 1, "(t)"], [9392, 1, "(u)"], [9393, 1, "(v)"], [9394, 1, "(w)"], [9395, 1, "(x)"], [9396, 1, "(y)"], [9397, 1, "(z)"], [9398, 1, "a"], [9399, 1, "b"], [9400, 1, "c"], [9401, 1, "d"], [9402, 1, "e"], [9403, 1, "f"], [9404, 1, "g"], [9405, 1, "h"], [9406, 1, "i"], [9407, 1, "j"], [9408, 1, "k"], [9409, 1, "l"], [9410, 1, "m"], [9411, 1, "n"], [9412, 1, "o"], [9413, 1, "p"], [9414, 1, "q"], [9415, 1, "r"], [9416, 1, "s"], [9417, 1, "t"], [9418, 1, "u"], [9419, 1, "v"], [9420, 1, "w"], [9421, 1, "x"], [9422, 1, "y"], [9423, 1, "z"], [9424, 1, "a"], [9425, 1, "b"], [9426, 1, "c"], [9427, 1, "d"], [9428, 1, "e"], [9429, 1, "f"], [9430, 1, "g"], [9431, 1, "h"], [9432, 1, "i"], [9433, 1, "j"], [9434, 1, "k"], [9435, 1, "l"], [9436, 1, "m"], [9437, 1, "n"], [9438, 1, "o"], [9439, 1, "p"], [9440, 1, "q"], [9441, 1, "r"], [9442, 1, "s"], [9443, 1, "t"], [9444, 1, "u"], [9445, 1, "v"], [9446, 1, "w"], [9447, 1, "x"], [9448, 1, "y"], [9449, 1, "z"], [9450, 1, "0"], [[9451, 9470], 2], [9471, 2], [[9472, 9621], 2], [[9622, 9631], 2], [[9632, 9711], 2], [[9712, 9719], 2], [[9720, 9727], 2], [[9728, 9747], 2], [[9748, 9749], 2], [[9750, 9751], 2], [9752, 2], [9753, 2], [[9754, 9839], 2], [[9840, 9841], 2], [[9842, 9853], 2], [[9854, 9855], 2], [[9856, 9865], 2], [[9866, 9873], 2], [[9874, 9884], 2], [9885, 2], [[9886, 9887], 2], [[9888, 9889], 2], [[9890, 9905], 2], [9906, 2], [[9907, 9916], 2], [[9917, 9919], 2], [[9920, 9923], 2], [[9924, 9933], 2], [9934, 2], [[9935, 9953], 2], [9954, 2], [9955, 2], [[9956, 9959], 2], [[9960, 9983], 2], [9984, 2], [[9985, 9988], 2], [9989, 2], [[9990, 9993], 2], [[9994, 9995], 2], [[9996, 10023], 2], [10024, 2], [[10025, 10059], 2], [10060, 2], [10061, 2], [10062, 2], [[10063, 10066], 2], [[10067, 10069], 2], [10070, 2], [10071, 2], [[10072, 10078], 2], [[10079, 10080], 2], [[10081, 10087], 2], [[10088, 10101], 2], [[10102, 10132], 2], [[10133, 10135], 2], [[10136, 10159], 2], [10160, 2], [[10161, 10174], 2], [10175, 2], [[10176, 10182], 2], [[10183, 10186], 2], [10187, 2], [10188, 2], [10189, 2], [[10190, 10191], 2], [[10192, 10219], 2], [[10220, 10223], 2], [[10224, 10239], 2], [[10240, 10495], 2], [[10496, 10763], 2], [10764, 1, "\u222B\u222B\u222B\u222B"], [[10765, 10867], 2], [10868, 1, "::="], [10869, 1, "=="], [10870, 1, "==="], [[10871, 10971], 2], [10972, 1, "\u2ADD\u0338"], [[10973, 11007], 2], [[11008, 11021], 2], [[11022, 11027], 2], [[11028, 11034], 2], [[11035, 11039], 2], [[11040, 11043], 2], [[11044, 11084], 2], [[11085, 11087], 2], [[11088, 11092], 2], [[11093, 11097], 2], [[11098, 11123], 2], [[11124, 11125], 3], [[11126, 11157], 2], [11158, 3], [11159, 2], [[11160, 11193], 2], [[11194, 11196], 2], [[11197, 11208], 2], [11209, 2], [[11210, 11217], 2], [11218, 2], [[11219, 11243], 2], [[11244, 11247], 2], [[11248, 11262], 2], [11263, 2], [11264, 1, "\u2C30"], [11265, 1, "\u2C31"], [11266, 1, "\u2C32"], [11267, 1, "\u2C33"], [11268, 1, "\u2C34"], [11269, 1, "\u2C35"], [11270, 1, "\u2C36"], [11271, 1, "\u2C37"], [11272, 1, "\u2C38"], [11273, 1, "\u2C39"], [11274, 1, "\u2C3A"], [11275, 1, "\u2C3B"], [11276, 1, "\u2C3C"], [11277, 1, "\u2C3D"], [11278, 1, "\u2C3E"], [11279, 1, "\u2C3F"], [11280, 1, "\u2C40"], [11281, 1, "\u2C41"], [11282, 1, "\u2C42"], [11283, 1, "\u2C43"], [11284, 1, "\u2C44"], [11285, 1, "\u2C45"], [11286, 1, "\u2C46"], [11287, 1, "\u2C47"], [11288, 1, "\u2C48"], [11289, 1, "\u2C49"], [11290, 1, "\u2C4A"], [11291, 1, "\u2C4B"], [11292, 1, "\u2C4C"], [11293, 1, "\u2C4D"], [11294, 1, "\u2C4E"], [11295, 1, "\u2C4F"], [11296, 1, "\u2C50"], [11297, 1, "\u2C51"], [11298, 1, "\u2C52"], [11299, 1, "\u2C53"], [11300, 1, "\u2C54"], [11301, 1, "\u2C55"], [11302, 1, "\u2C56"], [11303, 1, "\u2C57"], [11304, 1, "\u2C58"], [11305, 1, "\u2C59"], [11306, 1, "\u2C5A"], [11307, 1, "\u2C5B"], [11308, 1, "\u2C5C"], [11309, 1, "\u2C5D"], [11310, 1, "\u2C5E"], [11311, 1, "\u2C5F"], [[11312, 11358], 2], [11359, 2], [11360, 1, "\u2C61"], [11361, 2], [11362, 1, "\u026B"], [11363, 1, "\u1D7D"], [11364, 1, "\u027D"], [[11365, 11366], 2], [11367, 1, "\u2C68"], [11368, 2], [11369, 1, "\u2C6A"], [11370, 2], [11371, 1, "\u2C6C"], [11372, 2], [11373, 1, "\u0251"], [11374, 1, "\u0271"], [11375, 1, "\u0250"], [11376, 1, "\u0252"], [11377, 2], [11378, 1, "\u2C73"], [11379, 2], [11380, 2], [11381, 1, "\u2C76"], [[11382, 11383], 2], [[11384, 11387], 2], [11388, 1, "j"], [11389, 1, "v"], [11390, 1, "\u023F"], [11391, 1, "\u0240"], [11392, 1, "\u2C81"], [11393, 2], [11394, 1, "\u2C83"], [11395, 2], [11396, 1, "\u2C85"], [11397, 2], [11398, 1, "\u2C87"], [11399, 2], [11400, 1, "\u2C89"], [11401, 2], [11402, 1, "\u2C8B"], [11403, 2], [11404, 1, "\u2C8D"], [11405, 2], [11406, 1, "\u2C8F"], [11407, 2], [11408, 1, "\u2C91"], [11409, 2], [11410, 1, "\u2C93"], [11411, 2], [11412, 1, "\u2C95"], [11413, 2], [11414, 1, "\u2C97"], [11415, 2], [11416, 1, "\u2C99"], [11417, 2], [11418, 1, "\u2C9B"], [11419, 2], [11420, 1, "\u2C9D"], [11421, 2], [11422, 1, "\u2C9F"], [11423, 2], [11424, 1, "\u2CA1"], [11425, 2], [11426, 1, "\u2CA3"], [11427, 2], [11428, 1, "\u2CA5"], [11429, 2], [11430, 1, "\u2CA7"], [11431, 2], [11432, 1, "\u2CA9"], [11433, 2], [11434, 1, "\u2CAB"], [11435, 2], [11436, 1, "\u2CAD"], [11437, 2], [11438, 1, "\u2CAF"], [11439, 2], [11440, 1, "\u2CB1"], [11441, 2], [11442, 1, "\u2CB3"], [11443, 2], [11444, 1, "\u2CB5"], [11445, 2], [11446, 1, "\u2CB7"], [11447, 2], [11448, 1, "\u2CB9"], [11449, 2], [11450, 1, "\u2CBB"], [11451, 2], [11452, 1, "\u2CBD"], [11453, 2], [11454, 1, "\u2CBF"], [11455, 2], [11456, 1, "\u2CC1"], [11457, 2], [11458, 1, "\u2CC3"], [11459, 2], [11460, 1, "\u2CC5"], [11461, 2], [11462, 1, "\u2CC7"], [11463, 2], [11464, 1, "\u2CC9"], [11465, 2], [11466, 1, "\u2CCB"], [11467, 2], [11468, 1, "\u2CCD"], [11469, 2], [11470, 1, "\u2CCF"], [11471, 2], [11472, 1, "\u2CD1"], [11473, 2], [11474, 1, "\u2CD3"], [11475, 2], [11476, 1, "\u2CD5"], [11477, 2], [11478, 1, "\u2CD7"], [11479, 2], [11480, 1, "\u2CD9"], [11481, 2], [11482, 1, "\u2CDB"], [11483, 2], [11484, 1, "\u2CDD"], [11485, 2], [11486, 1, "\u2CDF"], [11487, 2], [11488, 1, "\u2CE1"], [11489, 2], [11490, 1, "\u2CE3"], [[11491, 11492], 2], [[11493, 11498], 2], [11499, 1, "\u2CEC"], [11500, 2], [11501, 1, "\u2CEE"], [[11502, 11505], 2], [11506, 1, "\u2CF3"], [11507, 2], [[11508, 11512], 3], [[11513, 11519], 2], [[11520, 11557], 2], [11558, 3], [11559, 2], [[11560, 11564], 3], [11565, 2], [[11566, 11567], 3], [[11568, 11621], 2], [[11622, 11623], 2], [[11624, 11630], 3], [11631, 1, "\u2D61"], [11632, 2], [[11633, 11646], 3], [11647, 2], [[11648, 11670], 2], [[11671, 11679], 3], [[11680, 11686], 2], [11687, 3], [[11688, 11694], 2], [11695, 3], [[11696, 11702], 2], [11703, 3], [[11704, 11710], 2], [11711, 3], [[11712, 11718], 2], [11719, 3], [[11720, 11726], 2], [11727, 3], [[11728, 11734], 2], [11735, 3], [[11736, 11742], 2], [11743, 3], [[11744, 11775], 2], [[11776, 11799], 2], [[11800, 11803], 2], [[11804, 11805], 2], [[11806, 11822], 2], [11823, 2], [11824, 2], [11825, 2], [[11826, 11835], 2], [[11836, 11842], 2], [[11843, 11844], 2], [[11845, 11849], 2], [[11850, 11854], 2], [11855, 2], [[11856, 11858], 2], [[11859, 11869], 2], [[11870, 11903], 3], [[11904, 11929], 2], [11930, 3], [[11931, 11934], 2], [11935, 1, "\u6BCD"], [[11936, 12018], 2], [12019, 1, "\u9F9F"], [[12020, 12031], 3], [12032, 1, "\u4E00"], [12033, 1, "\u4E28"], [12034, 1, "\u4E36"], [12035, 1, "\u4E3F"], [12036, 1, "\u4E59"], [12037, 1, "\u4E85"], [12038, 1, "\u4E8C"], [12039, 1, "\u4EA0"], [12040, 1, "\u4EBA"], [12041, 1, "\u513F"], [12042, 1, "\u5165"], [12043, 1, "\u516B"], [12044, 1, "\u5182"], [12045, 1, "\u5196"], [12046, 1, "\u51AB"], [12047, 1, "\u51E0"], [12048, 1, "\u51F5"], [12049, 1, "\u5200"], [12050, 1, "\u529B"], [12051, 1, "\u52F9"], [12052, 1, "\u5315"], [12053, 1, "\u531A"], [12054, 1, "\u5338"], [12055, 1, "\u5341"], [12056, 1, "\u535C"], [12057, 1, "\u5369"], [12058, 1, "\u5382"], [12059, 1, "\u53B6"], [12060, 1, "\u53C8"], [12061, 1, "\u53E3"], [12062, 1, "\u56D7"], [12063, 1, "\u571F"], [12064, 1, "\u58EB"], [12065, 1, "\u5902"], [12066, 1, "\u590A"], [12067, 1, "\u5915"], [12068, 1, "\u5927"], [12069, 1, "\u5973"], [12070, 1, "\u5B50"], [12071, 1, "\u5B80"], [12072, 1, "\u5BF8"], [12073, 1, "\u5C0F"], [12074, 1, "\u5C22"], [12075, 1, "\u5C38"], [12076, 1, "\u5C6E"], [12077, 1, "\u5C71"], [12078, 1, "\u5DDB"], [12079, 1, "\u5DE5"], [12080, 1, "\u5DF1"], [12081, 1, "\u5DFE"], [12082, 1, "\u5E72"], [12083, 1, "\u5E7A"], [12084, 1, "\u5E7F"], [12085, 1, "\u5EF4"], [12086, 1, "\u5EFE"], [12087, 1, "\u5F0B"], [12088, 1, "\u5F13"], [12089, 1, "\u5F50"], [12090, 1, "\u5F61"], [12091, 1, "\u5F73"], [12092, 1, "\u5FC3"], [12093, 1, "\u6208"], [12094, 1, "\u6236"], [12095, 1, "\u624B"], [12096, 1, "\u652F"], [12097, 1, "\u6534"], [12098, 1, "\u6587"], [12099, 1, "\u6597"], [12100, 1, "\u65A4"], [12101, 1, "\u65B9"], [12102, 1, "\u65E0"], [12103, 1, "\u65E5"], [12104, 1, "\u66F0"], [12105, 1, "\u6708"], [12106, 1, "\u6728"], [12107, 1, "\u6B20"], [12108, 1, "\u6B62"], [12109, 1, "\u6B79"], [12110, 1, "\u6BB3"], [12111, 1, "\u6BCB"], [12112, 1, "\u6BD4"], [12113, 1, "\u6BDB"], [12114, 1, "\u6C0F"], [12115, 1, "\u6C14"], [12116, 1, "\u6C34"], [12117, 1, "\u706B"], [12118, 1, "\u722A"], [12119, 1, "\u7236"], [12120, 1, "\u723B"], [12121, 1, "\u723F"], [12122, 1, "\u7247"], [12123, 1, "\u7259"], [12124, 1, "\u725B"], [12125, 1, "\u72AC"], [12126, 1, "\u7384"], [12127, 1, "\u7389"], [12128, 1, "\u74DC"], [12129, 1, "\u74E6"], [12130, 1, "\u7518"], [12131, 1, "\u751F"], [12132, 1, "\u7528"], [12133, 1, "\u7530"], [12134, 1, "\u758B"], [12135, 1, "\u7592"], [12136, 1, "\u7676"], [12137, 1, "\u767D"], [12138, 1, "\u76AE"], [12139, 1, "\u76BF"], [12140, 1, "\u76EE"], [12141, 1, "\u77DB"], [12142, 1, "\u77E2"], [12143, 1, "\u77F3"], [12144, 1, "\u793A"], [12145, 1, "\u79B8"], [12146, 1, "\u79BE"], [12147, 1, "\u7A74"], [12148, 1, "\u7ACB"], [12149, 1, "\u7AF9"], [12150, 1, "\u7C73"], [12151, 1, "\u7CF8"], [12152, 1, "\u7F36"], [12153, 1, "\u7F51"], [12154, 1, "\u7F8A"], [12155, 1, "\u7FBD"], [12156, 1, "\u8001"], [12157, 1, "\u800C"], [12158, 1, "\u8012"], [12159, 1, "\u8033"], [12160, 1, "\u807F"], [12161, 1, "\u8089"], [12162, 1, "\u81E3"], [12163, 1, "\u81EA"], [12164, 1, "\u81F3"], [12165, 1, "\u81FC"], [12166, 1, "\u820C"], [12167, 1, "\u821B"], [12168, 1, "\u821F"], [12169, 1, "\u826E"], [12170, 1, "\u8272"], [12171, 1, "\u8278"], [12172, 1, "\u864D"], [12173, 1, "\u866B"], [12174, 1, "\u8840"], [12175, 1, "\u884C"], [12176, 1, "\u8863"], [12177, 1, "\u897E"], [12178, 1, "\u898B"], [12179, 1, "\u89D2"], [12180, 1, "\u8A00"], [12181, 1, "\u8C37"], [12182, 1, "\u8C46"], [12183, 1, "\u8C55"], [12184, 1, "\u8C78"], [12185, 1, "\u8C9D"], [12186, 1, "\u8D64"], [12187, 1, "\u8D70"], [12188, 1, "\u8DB3"], [12189, 1, "\u8EAB"], [12190, 1, "\u8ECA"], [12191, 1, "\u8F9B"], [12192, 1, "\u8FB0"], [12193, 1, "\u8FB5"], [12194, 1, "\u9091"], [12195, 1, "\u9149"], [12196, 1, "\u91C6"], [12197, 1, "\u91CC"], [12198, 1, "\u91D1"], [12199, 1, "\u9577"], [12200, 1, "\u9580"], [12201, 1, "\u961C"], [12202, 1, "\u96B6"], [12203, 1, "\u96B9"], [12204, 1, "\u96E8"], [12205, 1, "\u9751"], [12206, 1, "\u975E"], [12207, 1, "\u9762"], [12208, 1, "\u9769"], [12209, 1, "\u97CB"], [12210, 1, "\u97ED"], [12211, 1, "\u97F3"], [12212, 1, "\u9801"], [12213, 1, "\u98A8"], [12214, 1, "\u98DB"], [12215, 1, "\u98DF"], [12216, 1, "\u9996"], [12217, 1, "\u9999"], [12218, 1, "\u99AC"], [12219, 1, "\u9AA8"], [12220, 1, "\u9AD8"], [12221, 1, "\u9ADF"], [12222, 1, "\u9B25"], [12223, 1, "\u9B2F"], [12224, 1, "\u9B32"], [12225, 1, "\u9B3C"], [12226, 1, "\u9B5A"], [12227, 1, "\u9CE5"], [12228, 1, "\u9E75"], [12229, 1, "\u9E7F"], [12230, 1, "\u9EA5"], [12231, 1, "\u9EBB"], [12232, 1, "\u9EC3"], [12233, 1, "\u9ECD"], [12234, 1, "\u9ED1"], [12235, 1, "\u9EF9"], [12236, 1, "\u9EFD"], [12237, 1, "\u9F0E"], [12238, 1, "\u9F13"], [12239, 1, "\u9F20"], [12240, 1, "\u9F3B"], [12241, 1, "\u9F4A"], [12242, 1, "\u9F52"], [12243, 1, "\u9F8D"], [12244, 1, "\u9F9C"], [12245, 1, "\u9FA0"], [[12246, 12271], 3], [[12272, 12283], 3], [[12284, 12287], 3], [12288, 1, " "], [12289, 2], [12290, 1, "."], [[12291, 12292], 2], [[12293, 12295], 2], [[12296, 12329], 2], [[12330, 12333], 2], [[12334, 12341], 2], [12342, 1, "\u3012"], [12343, 2], [12344, 1, "\u5341"], [12345, 1, "\u5344"], [12346, 1, "\u5345"], [12347, 2], [12348, 2], [12349, 2], [12350, 2], [12351, 2], [12352, 3], [[12353, 12436], 2], [[12437, 12438], 2], [[12439, 12440], 3], [[12441, 12442], 2], [12443, 1, " \u3099"], [12444, 1, " \u309A"], [[12445, 12446], 2], [12447, 1, "\u3088\u308A"], [12448, 2], [[12449, 12542], 2], [12543, 1, "\u30B3\u30C8"], [[12544, 12548], 3], [[12549, 12588], 2], [12589, 2], [12590, 2], [12591, 2], [12592, 3], [12593, 1, "\u1100"], [12594, 1, "\u1101"], [12595, 1, "\u11AA"], [12596, 1, "\u1102"], [12597, 1, "\u11AC"], [12598, 1, "\u11AD"], [12599, 1, "\u1103"], [12600, 1, "\u1104"], [12601, 1, "\u1105"], [12602, 1, "\u11B0"], [12603, 1, "\u11B1"], [12604, 1, "\u11B2"], [12605, 1, "\u11B3"], [12606, 1, "\u11B4"], [12607, 1, "\u11B5"], [12608, 1, "\u111A"], [12609, 1, "\u1106"], [12610, 1, "\u1107"], [12611, 1, "\u1108"], [12612, 1, "\u1121"], [12613, 1, "\u1109"], [12614, 1, "\u110A"], [12615, 1, "\u110B"], [12616, 1, "\u110C"], [12617, 1, "\u110D"], [12618, 1, "\u110E"], [12619, 1, "\u110F"], [12620, 1, "\u1110"], [12621, 1, "\u1111"], [12622, 1, "\u1112"], [12623, 1, "\u1161"], [12624, 1, "\u1162"], [12625, 1, "\u1163"], [12626, 1, "\u1164"], [12627, 1, "\u1165"], [12628, 1, "\u1166"], [12629, 1, "\u1167"], [12630, 1, "\u1168"], [12631, 1, "\u1169"], [12632, 1, "\u116A"], [12633, 1, "\u116B"], [12634, 1, "\u116C"], [12635, 1, "\u116D"], [12636, 1, "\u116E"], [12637, 1, "\u116F"], [12638, 1, "\u1170"], [12639, 1, "\u1171"], [12640, 1, "\u1172"], [12641, 1, "\u1173"], [12642, 1, "\u1174"], [12643, 1, "\u1175"], [12644, 7], [12645, 1, "\u1114"], [12646, 1, "\u1115"], [12647, 1, "\u11C7"], [12648, 1, "\u11C8"], [12649, 1, "\u11CC"], [12650, 1, "\u11CE"], [12651, 1, "\u11D3"], [12652, 1, "\u11D7"], [12653, 1, "\u11D9"], [12654, 1, "\u111C"], [12655, 1, "\u11DD"], [12656, 1, "\u11DF"], [12657, 1, "\u111D"], [12658, 1, "\u111E"], [12659, 1, "\u1120"], [12660, 1, "\u1122"], [12661, 1, "\u1123"], [12662, 1, "\u1127"], [12663, 1, "\u1129"], [12664, 1, "\u112B"], [12665, 1, "\u112C"], [12666, 1, "\u112D"], [12667, 1, "\u112E"], [12668, 1, "\u112F"], [12669, 1, "\u1132"], [12670, 1, "\u1136"], [12671, 1, "\u1140"], [12672, 1, "\u1147"], [12673, 1, "\u114C"], [12674, 1, "\u11F1"], [12675, 1, "\u11F2"], [12676, 1, "\u1157"], [12677, 1, "\u1158"], [12678, 1, "\u1159"], [12679, 1, "\u1184"], [12680, 1, "\u1185"], [12681, 1, "\u1188"], [12682, 1, "\u1191"], [12683, 1, "\u1192"], [12684, 1, "\u1194"], [12685, 1, "\u119E"], [12686, 1, "\u11A1"], [12687, 3], [[12688, 12689], 2], [12690, 1, "\u4E00"], [12691, 1, "\u4E8C"], [12692, 1, "\u4E09"], [12693, 1, "\u56DB"], [12694, 1, "\u4E0A"], [12695, 1, "\u4E2D"], [12696, 1, "\u4E0B"], [12697, 1, "\u7532"], [12698, 1, "\u4E59"], [12699, 1, "\u4E19"], [12700, 1, "\u4E01"], [12701, 1, "\u5929"], [12702, 1, "\u5730"], [12703, 1, "\u4EBA"], [[12704, 12727], 2], [[12728, 12730], 2], [[12731, 12735], 2], [[12736, 12751], 2], [[12752, 12771], 2], [[12772, 12773], 2], [[12774, 12782], 3], [12783, 3], [[12784, 12799], 2], [12800, 1, "(\u1100)"], [12801, 1, "(\u1102)"], [12802, 1, "(\u1103)"], [12803, 1, "(\u1105)"], [12804, 1, "(\u1106)"], [12805, 1, "(\u1107)"], [12806, 1, "(\u1109)"], [12807, 1, "(\u110B)"], [12808, 1, "(\u110C)"], [12809, 1, "(\u110E)"], [12810, 1, "(\u110F)"], [12811, 1, "(\u1110)"], [12812, 1, "(\u1111)"], [12813, 1, "(\u1112)"], [12814, 1, "(\uAC00)"], [12815, 1, "(\uB098)"], [12816, 1, "(\uB2E4)"], [12817, 1, "(\uB77C)"], [12818, 1, "(\uB9C8)"], [12819, 1, "(\uBC14)"], [12820, 1, "(\uC0AC)"], [12821, 1, "(\uC544)"], [12822, 1, "(\uC790)"], [12823, 1, "(\uCC28)"], [12824, 1, "(\uCE74)"], [12825, 1, "(\uD0C0)"], [12826, 1, "(\uD30C)"], [12827, 1, "(\uD558)"], [12828, 1, "(\uC8FC)"], [12829, 1, "(\uC624\uC804)"], [12830, 1, "(\uC624\uD6C4)"], [12831, 3], [12832, 1, "(\u4E00)"], [12833, 1, "(\u4E8C)"], [12834, 1, "(\u4E09)"], [12835, 1, "(\u56DB)"], [12836, 1, "(\u4E94)"], [12837, 1, "(\u516D)"], [12838, 1, "(\u4E03)"], [12839, 1, "(\u516B)"], [12840, 1, "(\u4E5D)"], [12841, 1, "(\u5341)"], [12842, 1, "(\u6708)"], [12843, 1, "(\u706B)"], [12844, 1, "(\u6C34)"], [12845, 1, "(\u6728)"], [12846, 1, "(\u91D1)"], [12847, 1, "(\u571F)"], [12848, 1, "(\u65E5)"], [12849, 1, "(\u682A)"], [12850, 1, "(\u6709)"], [12851, 1, "(\u793E)"], [12852, 1, "(\u540D)"], [12853, 1, "(\u7279)"], [12854, 1, "(\u8CA1)"], [12855, 1, "(\u795D)"], [12856, 1, "(\u52B4)"], [12857, 1, "(\u4EE3)"], [12858, 1, "(\u547C)"], [12859, 1, "(\u5B66)"], [12860, 1, "(\u76E3)"], [12861, 1, "(\u4F01)"], [12862, 1, "(\u8CC7)"], [12863, 1, "(\u5354)"], [12864, 1, "(\u796D)"], [12865, 1, "(\u4F11)"], [12866, 1, "(\u81EA)"], [12867, 1, "(\u81F3)"], [12868, 1, "\u554F"], [12869, 1, "\u5E7C"], [12870, 1, "\u6587"], [12871, 1, "\u7B8F"], [[12872, 12879], 2], [12880, 1, "pte"], [12881, 1, "21"], [12882, 1, "22"], [12883, 1, "23"], [12884, 1, "24"], [12885, 1, "25"], [12886, 1, "26"], [12887, 1, "27"], [12888, 1, "28"], [12889, 1, "29"], [12890, 1, "30"], [12891, 1, "31"], [12892, 1, "32"], [12893, 1, "33"], [12894, 1, "34"], [12895, 1, "35"], [12896, 1, "\u1100"], [12897, 1, "\u1102"], [12898, 1, "\u1103"], [12899, 1, "\u1105"], [12900, 1, "\u1106"], [12901, 1, "\u1107"], [12902, 1, "\u1109"], [12903, 1, "\u110B"], [12904, 1, "\u110C"], [12905, 1, "\u110E"], [12906, 1, "\u110F"], [12907, 1, "\u1110"], [12908, 1, "\u1111"], [12909, 1, "\u1112"], [12910, 1, "\uAC00"], [12911, 1, "\uB098"], [12912, 1, "\uB2E4"], [12913, 1, "\uB77C"], [12914, 1, "\uB9C8"], [12915, 1, "\uBC14"], [12916, 1, "\uC0AC"], [12917, 1, "\uC544"], [12918, 1, "\uC790"], [12919, 1, "\uCC28"], [12920, 1, "\uCE74"], [12921, 1, "\uD0C0"], [12922, 1, "\uD30C"], [12923, 1, "\uD558"], [12924, 1, "\uCC38\uACE0"], [12925, 1, "\uC8FC\uC758"], [12926, 1, "\uC6B0"], [12927, 2], [12928, 1, "\u4E00"], [12929, 1, "\u4E8C"], [12930, 1, "\u4E09"], [12931, 1, "\u56DB"], [12932, 1, "\u4E94"], [12933, 1, "\u516D"], [12934, 1, "\u4E03"], [12935, 1, "\u516B"], [12936, 1, "\u4E5D"], [12937, 1, "\u5341"], [12938, 1, "\u6708"], [12939, 1, "\u706B"], [12940, 1, "\u6C34"], [12941, 1, "\u6728"], [12942, 1, "\u91D1"], [12943, 1, "\u571F"], [12944, 1, "\u65E5"], [12945, 1, "\u682A"], [12946, 1, "\u6709"], [12947, 1, "\u793E"], [12948, 1, "\u540D"], [12949, 1, "\u7279"], [12950, 1, "\u8CA1"], [12951, 1, "\u795D"], [12952, 1, "\u52B4"], [12953, 1, "\u79D8"], [12954, 1, "\u7537"], [12955, 1, "\u5973"], [12956, 1, "\u9069"], [12957, 1, "\u512A"], [12958, 1, "\u5370"], [12959, 1, "\u6CE8"], [12960, 1, "\u9805"], [12961, 1, "\u4F11"], [12962, 1, "\u5199"], [12963, 1, "\u6B63"], [12964, 1, "\u4E0A"], [12965, 1, "\u4E2D"], [12966, 1, "\u4E0B"], [12967, 1, "\u5DE6"], [12968, 1, "\u53F3"], [12969, 1, "\u533B"], [12970, 1, "\u5B97"], [12971, 1, "\u5B66"], [12972, 1, "\u76E3"], [12973, 1, "\u4F01"], [12974, 1, "\u8CC7"], [12975, 1, "\u5354"], [12976, 1, "\u591C"], [12977, 1, "36"], [12978, 1, "37"], [12979, 1, "38"], [12980, 1, "39"], [12981, 1, "40"], [12982, 1, "41"], [12983, 1, "42"], [12984, 1, "43"], [12985, 1, "44"], [12986, 1, "45"], [12987, 1, "46"], [12988, 1, "47"], [12989, 1, "48"], [12990, 1, "49"], [12991, 1, "50"], [12992, 1, "1\u6708"], [12993, 1, "2\u6708"], [12994, 1, "3\u6708"], [12995, 1, "4\u6708"], [12996, 1, "5\u6708"], [12997, 1, "6\u6708"], [12998, 1, "7\u6708"], [12999, 1, "8\u6708"], [13e3, 1, "9\u6708"], [13001, 1, "10\u6708"], [13002, 1, "11\u6708"], [13003, 1, "12\u6708"], [13004, 1, "hg"], [13005, 1, "erg"], [13006, 1, "ev"], [13007, 1, "ltd"], [13008, 1, "\u30A2"], [13009, 1, "\u30A4"], [13010, 1, "\u30A6"], [13011, 1, "\u30A8"], [13012, 1, "\u30AA"], [13013, 1, "\u30AB"], [13014, 1, "\u30AD"], [13015, 1, "\u30AF"], [13016, 1, "\u30B1"], [13017, 1, "\u30B3"], [13018, 1, "\u30B5"], [13019, 1, "\u30B7"], [13020, 1, "\u30B9"], [13021, 1, "\u30BB"], [13022, 1, "\u30BD"], [13023, 1, "\u30BF"], [13024, 1, "\u30C1"], [13025, 1, "\u30C4"], [13026, 1, "\u30C6"], [13027, 1, "\u30C8"], [13028, 1, "\u30CA"], [13029, 1, "\u30CB"], [13030, 1, "\u30CC"], [13031, 1, "\u30CD"], [13032, 1, "\u30CE"], [13033, 1, "\u30CF"], [13034, 1, "\u30D2"], [13035, 1, "\u30D5"], [13036, 1, "\u30D8"], [13037, 1, "\u30DB"], [13038, 1, "\u30DE"], [13039, 1, "\u30DF"], [13040, 1, "\u30E0"], [13041, 1, "\u30E1"], [13042, 1, "\u30E2"], [13043, 1, "\u30E4"], [13044, 1, "\u30E6"], [13045, 1, "\u30E8"], [13046, 1, "\u30E9"], [13047, 1, "\u30EA"], [13048, 1, "\u30EB"], [13049, 1, "\u30EC"], [13050, 1, "\u30ED"], [13051, 1, "\u30EF"], [13052, 1, "\u30F0"], [13053, 1, "\u30F1"], [13054, 1, "\u30F2"], [13055, 1, "\u4EE4\u548C"], [13056, 1, "\u30A2\u30D1\u30FC\u30C8"], [13057, 1, "\u30A2\u30EB\u30D5\u30A1"], [13058, 1, "\u30A2\u30F3\u30DA\u30A2"], [13059, 1, "\u30A2\u30FC\u30EB"], [13060, 1, "\u30A4\u30CB\u30F3\u30B0"], [13061, 1, "\u30A4\u30F3\u30C1"], [13062, 1, "\u30A6\u30A9\u30F3"], [13063, 1, "\u30A8\u30B9\u30AF\u30FC\u30C9"], [13064, 1, "\u30A8\u30FC\u30AB\u30FC"], [13065, 1, "\u30AA\u30F3\u30B9"], [13066, 1, "\u30AA\u30FC\u30E0"], [13067, 1, "\u30AB\u30A4\u30EA"], [13068, 1, "\u30AB\u30E9\u30C3\u30C8"], [13069, 1, "\u30AB\u30ED\u30EA\u30FC"], [13070, 1, "\u30AC\u30ED\u30F3"], [13071, 1, "\u30AC\u30F3\u30DE"], [13072, 1, "\u30AE\u30AC"], [13073, 1, "\u30AE\u30CB\u30FC"], [13074, 1, "\u30AD\u30E5\u30EA\u30FC"], [13075, 1, "\u30AE\u30EB\u30C0\u30FC"], [13076, 1, "\u30AD\u30ED"], [13077, 1, "\u30AD\u30ED\u30B0\u30E9\u30E0"], [13078, 1, "\u30AD\u30ED\u30E1\u30FC\u30C8\u30EB"], [13079, 1, "\u30AD\u30ED\u30EF\u30C3\u30C8"], [13080, 1, "\u30B0\u30E9\u30E0"], [13081, 1, "\u30B0\u30E9\u30E0\u30C8\u30F3"], [13082, 1, "\u30AF\u30EB\u30BC\u30A4\u30ED"], [13083, 1, "\u30AF\u30ED\u30FC\u30CD"], [13084, 1, "\u30B1\u30FC\u30B9"], [13085, 1, "\u30B3\u30EB\u30CA"], [13086, 1, "\u30B3\u30FC\u30DD"], [13087, 1, "\u30B5\u30A4\u30AF\u30EB"], [13088, 1, "\u30B5\u30F3\u30C1\u30FC\u30E0"], [13089, 1, "\u30B7\u30EA\u30F3\u30B0"], [13090, 1, "\u30BB\u30F3\u30C1"], [13091, 1, "\u30BB\u30F3\u30C8"], [13092, 1, "\u30C0\u30FC\u30B9"], [13093, 1, "\u30C7\u30B7"], [13094, 1, "\u30C9\u30EB"], [13095, 1, "\u30C8\u30F3"], [13096, 1, "\u30CA\u30CE"], [13097, 1, "\u30CE\u30C3\u30C8"], [13098, 1, "\u30CF\u30A4\u30C4"], [13099, 1, "\u30D1\u30FC\u30BB\u30F3\u30C8"], [13100, 1, "\u30D1\u30FC\u30C4"], [13101, 1, "\u30D0\u30FC\u30EC\u30EB"], [13102, 1, "\u30D4\u30A2\u30B9\u30C8\u30EB"], [13103, 1, "\u30D4\u30AF\u30EB"], [13104, 1, "\u30D4\u30B3"], [13105, 1, "\u30D3\u30EB"], [13106, 1, "\u30D5\u30A1\u30E9\u30C3\u30C9"], [13107, 1, "\u30D5\u30A3\u30FC\u30C8"], [13108, 1, "\u30D6\u30C3\u30B7\u30A7\u30EB"], [13109, 1, "\u30D5\u30E9\u30F3"], [13110, 1, "\u30D8\u30AF\u30BF\u30FC\u30EB"], [13111, 1, "\u30DA\u30BD"], [13112, 1, "\u30DA\u30CB\u30D2"], [13113, 1, "\u30D8\u30EB\u30C4"], [13114, 1, "\u30DA\u30F3\u30B9"], [13115, 1, "\u30DA\u30FC\u30B8"], [13116, 1, "\u30D9\u30FC\u30BF"], [13117, 1, "\u30DD\u30A4\u30F3\u30C8"], [13118, 1, "\u30DC\u30EB\u30C8"], [13119, 1, "\u30DB\u30F3"], [13120, 1, "\u30DD\u30F3\u30C9"], [13121, 1, "\u30DB\u30FC\u30EB"], [13122, 1, "\u30DB\u30FC\u30F3"], [13123, 1, "\u30DE\u30A4\u30AF\u30ED"], [13124, 1, "\u30DE\u30A4\u30EB"], [13125, 1, "\u30DE\u30C3\u30CF"], [13126, 1, "\u30DE\u30EB\u30AF"], [13127, 1, "\u30DE\u30F3\u30B7\u30E7\u30F3"], [13128, 1, "\u30DF\u30AF\u30ED\u30F3"], [13129, 1, "\u30DF\u30EA"], [13130, 1, "\u30DF\u30EA\u30D0\u30FC\u30EB"], [13131, 1, "\u30E1\u30AC"], [13132, 1, "\u30E1\u30AC\u30C8\u30F3"], [13133, 1, "\u30E1\u30FC\u30C8\u30EB"], [13134, 1, "\u30E4\u30FC\u30C9"], [13135, 1, "\u30E4\u30FC\u30EB"], [13136, 1, "\u30E6\u30A2\u30F3"], [13137, 1, "\u30EA\u30C3\u30C8\u30EB"], [13138, 1, "\u30EA\u30E9"], [13139, 1, "\u30EB\u30D4\u30FC"], [13140, 1, "\u30EB\u30FC\u30D6\u30EB"], [13141, 1, "\u30EC\u30E0"], [13142, 1, "\u30EC\u30F3\u30C8\u30B2\u30F3"], [13143, 1, "\u30EF\u30C3\u30C8"], [13144, 1, "0\u70B9"], [13145, 1, "1\u70B9"], [13146, 1, "2\u70B9"], [13147, 1, "3\u70B9"], [13148, 1, "4\u70B9"], [13149, 1, "5\u70B9"], [13150, 1, "6\u70B9"], [13151, 1, "7\u70B9"], [13152, 1, "8\u70B9"], [13153, 1, "9\u70B9"], [13154, 1, "10\u70B9"], [13155, 1, "11\u70B9"], [13156, 1, "12\u70B9"], [13157, 1, "13\u70B9"], [13158, 1, "14\u70B9"], [13159, 1, "15\u70B9"], [13160, 1, "16\u70B9"], [13161, 1, "17\u70B9"], [13162, 1, "18\u70B9"], [13163, 1, "19\u70B9"], [13164, 1, "20\u70B9"], [13165, 1, "21\u70B9"], [13166, 1, "22\u70B9"], [13167, 1, "23\u70B9"], [13168, 1, "24\u70B9"], [13169, 1, "hpa"], [13170, 1, "da"], [13171, 1, "au"], [13172, 1, "bar"], [13173, 1, "ov"], [13174, 1, "pc"], [13175, 1, "dm"], [13176, 1, "dm2"], [13177, 1, "dm3"], [13178, 1, "iu"], [13179, 1, "\u5E73\u6210"], [13180, 1, "\u662D\u548C"], [13181, 1, "\u5927\u6B63"], [13182, 1, "\u660E\u6CBB"], [13183, 1, "\u682A\u5F0F\u4F1A\u793E"], [13184, 1, "pa"], [13185, 1, "na"], [13186, 1, "\u03BCa"], [13187, 1, "ma"], [13188, 1, "ka"], [13189, 1, "kb"], [13190, 1, "mb"], [13191, 1, "gb"], [13192, 1, "cal"], [13193, 1, "kcal"], [13194, 1, "pf"], [13195, 1, "nf"], [13196, 1, "\u03BCf"], [13197, 1, "\u03BCg"], [13198, 1, "mg"], [13199, 1, "kg"], [13200, 1, "hz"], [13201, 1, "khz"], [13202, 1, "mhz"], [13203, 1, "ghz"], [13204, 1, "thz"], [13205, 1, "\u03BCl"], [13206, 1, "ml"], [13207, 1, "dl"], [13208, 1, "kl"], [13209, 1, "fm"], [13210, 1, "nm"], [13211, 1, "\u03BCm"], [13212, 1, "mm"], [13213, 1, "cm"], [13214, 1, "km"], [13215, 1, "mm2"], [13216, 1, "cm2"], [13217, 1, "m2"], [13218, 1, "km2"], [13219, 1, "mm3"], [13220, 1, "cm3"], [13221, 1, "m3"], [13222, 1, "km3"], [13223, 1, "m\u2215s"], [13224, 1, "m\u2215s2"], [13225, 1, "pa"], [13226, 1, "kpa"], [13227, 1, "mpa"], [13228, 1, "gpa"], [13229, 1, "rad"], [13230, 1, "rad\u2215s"], [13231, 1, "rad\u2215s2"], [13232, 1, "ps"], [13233, 1, "ns"], [13234, 1, "\u03BCs"], [13235, 1, "ms"], [13236, 1, "pv"], [13237, 1, "nv"], [13238, 1, "\u03BCv"], [13239, 1, "mv"], [13240, 1, "kv"], [13241, 1, "mv"], [13242, 1, "pw"], [13243, 1, "nw"], [13244, 1, "\u03BCw"], [13245, 1, "mw"], [13246, 1, "kw"], [13247, 1, "mw"], [13248, 1, "k\u03C9"], [13249, 1, "m\u03C9"], [13250, 3], [13251, 1, "bq"], [13252, 1, "cc"], [13253, 1, "cd"], [13254, 1, "c\u2215kg"], [13255, 3], [13256, 1, "db"], [13257, 1, "gy"], [13258, 1, "ha"], [13259, 1, "hp"], [13260, 1, "in"], [13261, 1, "kk"], [13262, 1, "km"], [13263, 1, "kt"], [13264, 1, "lm"], [13265, 1, "ln"], [13266, 1, "log"], [13267, 1, "lx"], [13268, 1, "mb"], [13269, 1, "mil"], [13270, 1, "mol"], [13271, 1, "ph"], [13272, 3], [13273, 1, "ppm"], [13274, 1, "pr"], [13275, 1, "sr"], [13276, 1, "sv"], [13277, 1, "wb"], [13278, 1, "v\u2215m"], [13279, 1, "a\u2215m"], [13280, 1, "1\u65E5"], [13281, 1, "2\u65E5"], [13282, 1, "3\u65E5"], [13283, 1, "4\u65E5"], [13284, 1, "5\u65E5"], [13285, 1, "6\u65E5"], [13286, 1, "7\u65E5"], [13287, 1, "8\u65E5"], [13288, 1, "9\u65E5"], [13289, 1, "10\u65E5"], [13290, 1, "11\u65E5"], [13291, 1, "12\u65E5"], [13292, 1, "13\u65E5"], [13293, 1, "14\u65E5"], [13294, 1, "15\u65E5"], [13295, 1, "16\u65E5"], [13296, 1, "17\u65E5"], [13297, 1, "18\u65E5"], [13298, 1, "19\u65E5"], [13299, 1, "20\u65E5"], [13300, 1, "21\u65E5"], [13301, 1, "22\u65E5"], [13302, 1, "23\u65E5"], [13303, 1, "24\u65E5"], [13304, 1, "25\u65E5"], [13305, 1, "26\u65E5"], [13306, 1, "27\u65E5"], [13307, 1, "28\u65E5"], [13308, 1, "29\u65E5"], [13309, 1, "30\u65E5"], [13310, 1, "31\u65E5"], [13311, 1, "gal"], [[13312, 19893], 2], [[19894, 19903], 2], [[19904, 19967], 2], [[19968, 40869], 2], [[40870, 40891], 2], [[40892, 40899], 2], [[40900, 40907], 2], [40908, 2], [[40909, 40917], 2], [[40918, 40938], 2], [[40939, 40943], 2], [[40944, 40956], 2], [[40957, 40959], 2], [[40960, 42124], 2], [[42125, 42127], 3], [[42128, 42145], 2], [[42146, 42147], 2], [[42148, 42163], 2], [42164, 2], [[42165, 42176], 2], [42177, 2], [[42178, 42180], 2], [42181, 2], [42182, 2], [[42183, 42191], 3], [[42192, 42237], 2], [[42238, 42239], 2], [[42240, 42508], 2], [[42509, 42511], 2], [[42512, 42539], 2], [[42540, 42559], 3], [42560, 1, "\uA641"], [42561, 2], [42562, 1, "\uA643"], [42563, 2], [42564, 1, "\uA645"], [42565, 2], [42566, 1, "\uA647"], [42567, 2], [42568, 1, "\uA649"], [42569, 2], [42570, 1, "\uA64B"], [42571, 2], [42572, 1, "\uA64D"], [42573, 2], [42574, 1, "\uA64F"], [42575, 2], [42576, 1, "\uA651"], [42577, 2], [42578, 1, "\uA653"], [42579, 2], [42580, 1, "\uA655"], [42581, 2], [42582, 1, "\uA657"], [42583, 2], [42584, 1, "\uA659"], [42585, 2], [42586, 1, "\uA65B"], [42587, 2], [42588, 1, "\uA65D"], [42589, 2], [42590, 1, "\uA65F"], [42591, 2], [42592, 1, "\uA661"], [42593, 2], [42594, 1, "\uA663"], [42595, 2], [42596, 1, "\uA665"], [42597, 2], [42598, 1, "\uA667"], [42599, 2], [42600, 1, "\uA669"], [42601, 2], [42602, 1, "\uA66B"], [42603, 2], [42604, 1, "\uA66D"], [[42605, 42607], 2], [[42608, 42611], 2], [[42612, 42619], 2], [[42620, 42621], 2], [42622, 2], [42623, 2], [42624, 1, "\uA681"], [42625, 2], [42626, 1, "\uA683"], [42627, 2], [42628, 1, "\uA685"], [42629, 2], [42630, 1, "\uA687"], [42631, 2], [42632, 1, "\uA689"], [42633, 2], [42634, 1, "\uA68B"], [42635, 2], [42636, 1, "\uA68D"], [42637, 2], [42638, 1, "\uA68F"], [42639, 2], [42640, 1, "\uA691"], [42641, 2], [42642, 1, "\uA693"], [42643, 2], [42644, 1, "\uA695"], [42645, 2], [42646, 1, "\uA697"], [42647, 2], [42648, 1, "\uA699"], [42649, 2], [42650, 1, "\uA69B"], [42651, 2], [42652, 1, "\u044A"], [42653, 1, "\u044C"], [42654, 2], [42655, 2], [[42656, 42725], 2], [[42726, 42735], 2], [[42736, 42737], 2], [[42738, 42743], 2], [[42744, 42751], 3], [[42752, 42774], 2], [[42775, 42778], 2], [[42779, 42783], 2], [[42784, 42785], 2], [42786, 1, "\uA723"], [42787, 2], [42788, 1, "\uA725"], [42789, 2], [42790, 1, "\uA727"], [42791, 2], [42792, 1, "\uA729"], [42793, 2], [42794, 1, "\uA72B"], [42795, 2], [42796, 1, "\uA72D"], [42797, 2], [42798, 1, "\uA72F"], [[42799, 42801], 2], [42802, 1, "\uA733"], [42803, 2], [42804, 1, "\uA735"], [42805, 2], [42806, 1, "\uA737"], [42807, 2], [42808, 1, "\uA739"], [42809, 2], [42810, 1, "\uA73B"], [42811, 2], [42812, 1, "\uA73D"], [42813, 2], [42814, 1, "\uA73F"], [42815, 2], [42816, 1, "\uA741"], [42817, 2], [42818, 1, "\uA743"], [42819, 2], [42820, 1, "\uA745"], [42821, 2], [42822, 1, "\uA747"], [42823, 2], [42824, 1, "\uA749"], [42825, 2], [42826, 1, "\uA74B"], [42827, 2], [42828, 1, "\uA74D"], [42829, 2], [42830, 1, "\uA74F"], [42831, 2], [42832, 1, "\uA751"], [42833, 2], [42834, 1, "\uA753"], [42835, 2], [42836, 1, "\uA755"], [42837, 2], [42838, 1, "\uA757"], [42839, 2], [42840, 1, "\uA759"], [42841, 2], [42842, 1, "\uA75B"], [42843, 2], [42844, 1, "\uA75D"], [42845, 2], [42846, 1, "\uA75F"], [42847, 2], [42848, 1, "\uA761"], [42849, 2], [42850, 1, "\uA763"], [42851, 2], [42852, 1, "\uA765"], [42853, 2], [42854, 1, "\uA767"], [42855, 2], [42856, 1, "\uA769"], [42857, 2], [42858, 1, "\uA76B"], [42859, 2], [42860, 1, "\uA76D"], [42861, 2], [42862, 1, "\uA76F"], [42863, 2], [42864, 1, "\uA76F"], [[42865, 42872], 2], [42873, 1, "\uA77A"], [42874, 2], [42875, 1, "\uA77C"], [42876, 2], [42877, 1, "\u1D79"], [42878, 1, "\uA77F"], [42879, 2], [42880, 1, "\uA781"], [42881, 2], [42882, 1, "\uA783"], [42883, 2], [42884, 1, "\uA785"], [42885, 2], [42886, 1, "\uA787"], [[42887, 42888], 2], [[42889, 42890], 2], [42891, 1, "\uA78C"], [42892, 2], [42893, 1, "\u0265"], [42894, 2], [42895, 2], [42896, 1, "\uA791"], [42897, 2], [42898, 1, "\uA793"], [42899, 2], [[42900, 42901], 2], [42902, 1, "\uA797"], [42903, 2], [42904, 1, "\uA799"], [42905, 2], [42906, 1, "\uA79B"], [42907, 2], [42908, 1, "\uA79D"], [42909, 2], [42910, 1, "\uA79F"], [42911, 2], [42912, 1, "\uA7A1"], [42913, 2], [42914, 1, "\uA7A3"], [42915, 2], [42916, 1, "\uA7A5"], [42917, 2], [42918, 1, "\uA7A7"], [42919, 2], [42920, 1, "\uA7A9"], [42921, 2], [42922, 1, "\u0266"], [42923, 1, "\u025C"], [42924, 1, "\u0261"], [42925, 1, "\u026C"], [42926, 1, "\u026A"], [42927, 2], [42928, 1, "\u029E"], [42929, 1, "\u0287"], [42930, 1, "\u029D"], [42931, 1, "\uAB53"], [42932, 1, "\uA7B5"], [42933, 2], [42934, 1, "\uA7B7"], [42935, 2], [42936, 1, "\uA7B9"], [42937, 2], [42938, 1, "\uA7BB"], [42939, 2], [42940, 1, "\uA7BD"], [42941, 2], [42942, 1, "\uA7BF"], [42943, 2], [42944, 1, "\uA7C1"], [42945, 2], [42946, 1, "\uA7C3"], [42947, 2], [42948, 1, "\uA794"], [42949, 1, "\u0282"], [42950, 1, "\u1D8E"], [42951, 1, "\uA7C8"], [42952, 2], [42953, 1, "\uA7CA"], [42954, 2], [42955, 1, "\u0264"], [42956, 1, "\uA7CD"], [42957, 2], [[42958, 42959], 3], [42960, 1, "\uA7D1"], [42961, 2], [42962, 3], [42963, 2], [42964, 3], [42965, 2], [42966, 1, "\uA7D7"], [42967, 2], [42968, 1, "\uA7D9"], [42969, 2], [42970, 1, "\uA7DB"], [42971, 2], [42972, 1, "\u019B"], [[42973, 42993], 3], [42994, 1, "c"], [42995, 1, "f"], [42996, 1, "q"], [42997, 1, "\uA7F6"], [42998, 2], [42999, 2], [43e3, 1, "\u0127"], [43001, 1, "\u0153"], [43002, 2], [[43003, 43007], 2], [[43008, 43047], 2], [[43048, 43051], 2], [43052, 2], [[43053, 43055], 3], [[43056, 43065], 2], [[43066, 43071], 3], [[43072, 43123], 2], [[43124, 43127], 2], [[43128, 43135], 3], [[43136, 43204], 2], [43205, 2], [[43206, 43213], 3], [[43214, 43215], 2], [[43216, 43225], 2], [[43226, 43231], 3], [[43232, 43255], 2], [[43256, 43258], 2], [43259, 2], [43260, 2], [43261, 2], [[43262, 43263], 2], [[43264, 43309], 2], [[43310, 43311], 2], [[43312, 43347], 2], [[43348, 43358], 3], [43359, 2], [[43360, 43388], 2], [[43389, 43391], 3], [[43392, 43456], 2], [[43457, 43469], 2], [43470, 3], [[43471, 43481], 2], [[43482, 43485], 3], [[43486, 43487], 2], [[43488, 43518], 2], [43519, 3], [[43520, 43574], 2], [[43575, 43583], 3], [[43584, 43597], 2], [[43598, 43599], 3], [[43600, 43609], 2], [[43610, 43611], 3], [[43612, 43615], 2], [[43616, 43638], 2], [[43639, 43641], 2], [[43642, 43643], 2], [[43644, 43647], 2], [[43648, 43714], 2], [[43715, 43738], 3], [[43739, 43741], 2], [[43742, 43743], 2], [[43744, 43759], 2], [[43760, 43761], 2], [[43762, 43766], 2], [[43767, 43776], 3], [[43777, 43782], 2], [[43783, 43784], 3], [[43785, 43790], 2], [[43791, 43792], 3], [[43793, 43798], 2], [[43799, 43807], 3], [[43808, 43814], 2], [43815, 3], [[43816, 43822], 2], [43823, 3], [[43824, 43866], 2], [43867, 2], [43868, 1, "\uA727"], [43869, 1, "\uAB37"], [43870, 1, "\u026B"], [43871, 1, "\uAB52"], [[43872, 43875], 2], [[43876, 43877], 2], [[43878, 43879], 2], [43880, 2], [43881, 1, "\u028D"], [[43882, 43883], 2], [[43884, 43887], 3], [43888, 1, "\u13A0"], [43889, 1, "\u13A1"], [43890, 1, "\u13A2"], [43891, 1, "\u13A3"], [43892, 1, "\u13A4"], [43893, 1, "\u13A5"], [43894, 1, "\u13A6"], [43895, 1, "\u13A7"], [43896, 1, "\u13A8"], [43897, 1, "\u13A9"], [43898, 1, "\u13AA"], [43899, 1, "\u13AB"], [43900, 1, "\u13AC"], [43901, 1, "\u13AD"], [43902, 1, "\u13AE"], [43903, 1, "\u13AF"], [43904, 1, "\u13B0"], [43905, 1, "\u13B1"], [43906, 1, "\u13B2"], [43907, 1, "\u13B3"], [43908, 1, "\u13B4"], [43909, 1, "\u13B5"], [43910, 1, "\u13B6"], [43911, 1, "\u13B7"], [43912, 1, "\u13B8"], [43913, 1, "\u13B9"], [43914, 1, "\u13BA"], [43915, 1, "\u13BB"], [43916, 1, "\u13BC"], [43917, 1, "\u13BD"], [43918, 1, "\u13BE"], [43919, 1, "\u13BF"], [43920, 1, "\u13C0"], [43921, 1, "\u13C1"], [43922, 1, "\u13C2"], [43923, 1, "\u13C3"], [43924, 1, "\u13C4"], [43925, 1, "\u13C5"], [43926, 1, "\u13C6"], [43927, 1, "\u13C7"], [43928, 1, "\u13C8"], [43929, 1, "\u13C9"], [43930, 1, "\u13CA"], [43931, 1, "\u13CB"], [43932, 1, "\u13CC"], [43933, 1, "\u13CD"], [43934, 1, "\u13CE"], [43935, 1, "\u13CF"], [43936, 1, "\u13D0"], [43937, 1, "\u13D1"], [43938, 1, "\u13D2"], [43939, 1, "\u13D3"], [43940, 1, "\u13D4"], [43941, 1, "\u13D5"], [43942, 1, "\u13D6"], [43943, 1, "\u13D7"], [43944, 1, "\u13D8"], [43945, 1, "\u13D9"], [43946, 1, "\u13DA"], [43947, 1, "\u13DB"], [43948, 1, "\u13DC"], [43949, 1, "\u13DD"], [43950, 1, "\u13DE"], [43951, 1, "\u13DF"], [43952, 1, "\u13E0"], [43953, 1, "\u13E1"], [43954, 1, "\u13E2"], [43955, 1, "\u13E3"], [43956, 1, "\u13E4"], [43957, 1, "\u13E5"], [43958, 1, "\u13E6"], [43959, 1, "\u13E7"], [43960, 1, "\u13E8"], [43961, 1, "\u13E9"], [43962, 1, "\u13EA"], [43963, 1, "\u13EB"], [43964, 1, "\u13EC"], [43965, 1, "\u13ED"], [43966, 1, "\u13EE"], [43967, 1, "\u13EF"], [[43968, 44010], 2], [44011, 2], [[44012, 44013], 2], [[44014, 44015], 3], [[44016, 44025], 2], [[44026, 44031], 3], [[44032, 55203], 2], [[55204, 55215], 3], [[55216, 55238], 2], [[55239, 55242], 3], [[55243, 55291], 2], [[55292, 55295], 3], [[55296, 57343], 3], [[57344, 63743], 3], [63744, 1, "\u8C48"], [63745, 1, "\u66F4"], [63746, 1, "\u8ECA"], [63747, 1, "\u8CC8"], [63748, 1, "\u6ED1"], [63749, 1, "\u4E32"], [63750, 1, "\u53E5"], [[63751, 63752], 1, "\u9F9C"], [63753, 1, "\u5951"], [63754, 1, "\u91D1"], [63755, 1, "\u5587"], [63756, 1, "\u5948"], [63757, 1, "\u61F6"], [63758, 1, "\u7669"], [63759, 1, "\u7F85"], [63760, 1, "\u863F"], [63761, 1, "\u87BA"], [63762, 1, "\u88F8"], [63763, 1, "\u908F"], [63764, 1, "\u6A02"], [63765, 1, "\u6D1B"], [63766, 1, "\u70D9"], [63767, 1, "\u73DE"], [63768, 1, "\u843D"], [63769, 1, "\u916A"], [63770, 1, "\u99F1"], [63771, 1, "\u4E82"], [63772, 1, "\u5375"], [63773, 1, "\u6B04"], [63774, 1, "\u721B"], [63775, 1, "\u862D"], [63776, 1, "\u9E1E"], [63777, 1, "\u5D50"], [63778, 1, "\u6FEB"], [63779, 1, "\u85CD"], [63780, 1, "\u8964"], [63781, 1, "\u62C9"], [63782, 1, "\u81D8"], [63783, 1, "\u881F"], [63784, 1, "\u5ECA"], [63785, 1, "\u6717"], [63786, 1, "\u6D6A"], [63787, 1, "\u72FC"], [63788, 1, "\u90CE"], [63789, 1, "\u4F86"], [63790, 1, "\u51B7"], [63791, 1, "\u52DE"], [63792, 1, "\u64C4"], [63793, 1, "\u6AD3"], [63794, 1, "\u7210"], [63795, 1, "\u76E7"], [63796, 1, "\u8001"], [63797, 1, "\u8606"], [63798, 1, "\u865C"], [63799, 1, "\u8DEF"], [63800, 1, "\u9732"], [63801, 1, "\u9B6F"], [63802, 1, "\u9DFA"], [63803, 1, "\u788C"], [63804, 1, "\u797F"], [63805, 1, "\u7DA0"], [63806, 1, "\u83C9"], [63807, 1, "\u9304"], [63808, 1, "\u9E7F"], [63809, 1, "\u8AD6"], [63810, 1, "\u58DF"], [63811, 1, "\u5F04"], [63812, 1, "\u7C60"], [63813, 1, "\u807E"], [63814, 1, "\u7262"], [63815, 1, "\u78CA"], [63816, 1, "\u8CC2"], [63817, 1, "\u96F7"], [63818, 1, "\u58D8"], [63819, 1, "\u5C62"], [63820, 1, "\u6A13"], [63821, 1, "\u6DDA"], [63822, 1, "\u6F0F"], [63823, 1, "\u7D2F"], [63824, 1, "\u7E37"], [63825, 1, "\u964B"], [63826, 1, "\u52D2"], [63827, 1, "\u808B"], [63828, 1, "\u51DC"], [63829, 1, "\u51CC"], [63830, 1, "\u7A1C"], [63831, 1, "\u7DBE"], [63832, 1, "\u83F1"], [63833, 1, "\u9675"], [63834, 1, "\u8B80"], [63835, 1, "\u62CF"], [63836, 1, "\u6A02"], [63837, 1, "\u8AFE"], [63838, 1, "\u4E39"], [63839, 1, "\u5BE7"], [63840, 1, "\u6012"], [63841, 1, "\u7387"], [63842, 1, "\u7570"], [63843, 1, "\u5317"], [63844, 1, "\u78FB"], [63845, 1, "\u4FBF"], [63846, 1, "\u5FA9"], [63847, 1, "\u4E0D"], [63848, 1, "\u6CCC"], [63849, 1, "\u6578"], [63850, 1, "\u7D22"], [63851, 1, "\u53C3"], [63852, 1, "\u585E"], [63853, 1, "\u7701"], [63854, 1, "\u8449"], [63855, 1, "\u8AAA"], [63856, 1, "\u6BBA"], [63857, 1, "\u8FB0"], [63858, 1, "\u6C88"], [63859, 1, "\u62FE"], [63860, 1, "\u82E5"], [63861, 1, "\u63A0"], [63862, 1, "\u7565"], [63863, 1, "\u4EAE"], [63864, 1, "\u5169"], [63865, 1, "\u51C9"], [63866, 1, "\u6881"], [63867, 1, "\u7CE7"], [63868, 1, "\u826F"], [63869, 1, "\u8AD2"], [63870, 1, "\u91CF"], [63871, 1, "\u52F5"], [63872, 1, "\u5442"], [63873, 1, "\u5973"], [63874, 1, "\u5EEC"], [63875, 1, "\u65C5"], [63876, 1, "\u6FFE"], [63877, 1, "\u792A"], [63878, 1, "\u95AD"], [63879, 1, "\u9A6A"], [63880, 1, "\u9E97"], [63881, 1, "\u9ECE"], [63882, 1, "\u529B"], [63883, 1, "\u66C6"], [63884, 1, "\u6B77"], [63885, 1, "\u8F62"], [63886, 1, "\u5E74"], [63887, 1, "\u6190"], [63888, 1, "\u6200"], [63889, 1, "\u649A"], [63890, 1, "\u6F23"], [63891, 1, "\u7149"], [63892, 1, "\u7489"], [63893, 1, "\u79CA"], [63894, 1, "\u7DF4"], [63895, 1, "\u806F"], [63896, 1, "\u8F26"], [63897, 1, "\u84EE"], [63898, 1, "\u9023"], [63899, 1, "\u934A"], [63900, 1, "\u5217"], [63901, 1, "\u52A3"], [63902, 1, "\u54BD"], [63903, 1, "\u70C8"], [63904, 1, "\u88C2"], [63905, 1, "\u8AAA"], [63906, 1, "\u5EC9"], [63907, 1, "\u5FF5"], [63908, 1, "\u637B"], [63909, 1, "\u6BAE"], [63910, 1, "\u7C3E"], [63911, 1, "\u7375"], [63912, 1, "\u4EE4"], [63913, 1, "\u56F9"], [63914, 1, "\u5BE7"], [63915, 1, "\u5DBA"], [63916, 1, "\u601C"], [63917, 1, "\u73B2"], [63918, 1, "\u7469"], [63919, 1, "\u7F9A"], [63920, 1, "\u8046"], [63921, 1, "\u9234"], [63922, 1, "\u96F6"], [63923, 1, "\u9748"], [63924, 1, "\u9818"], [63925, 1, "\u4F8B"], [63926, 1, "\u79AE"], [63927, 1, "\u91B4"], [63928, 1, "\u96B8"], [63929, 1, "\u60E1"], [63930, 1, "\u4E86"], [63931, 1, "\u50DA"], [63932, 1, "\u5BEE"], [63933, 1, "\u5C3F"], [63934, 1, "\u6599"], [63935, 1, "\u6A02"], [63936, 1, "\u71CE"], [63937, 1, "\u7642"], [63938, 1, "\u84FC"], [63939, 1, "\u907C"], [63940, 1, "\u9F8D"], [63941, 1, "\u6688"], [63942, 1, "\u962E"], [63943, 1, "\u5289"], [63944, 1, "\u677B"], [63945, 1, "\u67F3"], [63946, 1, "\u6D41"], [63947, 1, "\u6E9C"], [63948, 1, "\u7409"], [63949, 1, "\u7559"], [63950, 1, "\u786B"], [63951, 1, "\u7D10"], [63952, 1, "\u985E"], [63953, 1, "\u516D"], [63954, 1, "\u622E"], [63955, 1, "\u9678"], [63956, 1, "\u502B"], [63957, 1, "\u5D19"], [63958, 1, "\u6DEA"], [63959, 1, "\u8F2A"], [63960, 1, "\u5F8B"], [63961, 1, "\u6144"], [63962, 1, "\u6817"], [63963, 1, "\u7387"], [63964, 1, "\u9686"], [63965, 1, "\u5229"], [63966, 1, "\u540F"], [63967, 1, "\u5C65"], [63968, 1, "\u6613"], [63969, 1, "\u674E"], [63970, 1, "\u68A8"], [63971, 1, "\u6CE5"], [63972, 1, "\u7406"], [63973, 1, "\u75E2"], [63974, 1, "\u7F79"], [63975, 1, "\u88CF"], [63976, 1, "\u88E1"], [63977, 1, "\u91CC"], [63978, 1, "\u96E2"], [63979, 1, "\u533F"], [63980, 1, "\u6EBA"], [63981, 1, "\u541D"], [63982, 1, "\u71D0"], [63983, 1, "\u7498"], [63984, 1, "\u85FA"], [63985, 1, "\u96A3"], [63986, 1, "\u9C57"], [63987, 1, "\u9E9F"], [63988, 1, "\u6797"], [63989, 1, "\u6DCB"], [63990, 1, "\u81E8"], [63991, 1, "\u7ACB"], [63992, 1, "\u7B20"], [63993, 1, "\u7C92"], [63994, 1, "\u72C0"], [63995, 1, "\u7099"], [63996, 1, "\u8B58"], [63997, 1, "\u4EC0"], [63998, 1, "\u8336"], [63999, 1, "\u523A"], [64e3, 1, "\u5207"], [64001, 1, "\u5EA6"], [64002, 1, "\u62D3"], [64003, 1, "\u7CD6"], [64004, 1, "\u5B85"], [64005, 1, "\u6D1E"], [64006, 1, "\u66B4"], [64007, 1, "\u8F3B"], [64008, 1, "\u884C"], [64009, 1, "\u964D"], [64010, 1, "\u898B"], [64011, 1, "\u5ED3"], [64012, 1, "\u5140"], [64013, 1, "\u55C0"], [[64014, 64015], 2], [64016, 1, "\u585A"], [64017, 2], [64018, 1, "\u6674"], [[64019, 64020], 2], [64021, 1, "\u51DE"], [64022, 1, "\u732A"], [64023, 1, "\u76CA"], [64024, 1, "\u793C"], [64025, 1, "\u795E"], [64026, 1, "\u7965"], [64027, 1, "\u798F"], [64028, 1, "\u9756"], [64029, 1, "\u7CBE"], [64030, 1, "\u7FBD"], [64031, 2], [64032, 1, "\u8612"], [64033, 2], [64034, 1, "\u8AF8"], [[64035, 64036], 2], [64037, 1, "\u9038"], [64038, 1, "\u90FD"], [[64039, 64041], 2], [64042, 1, "\u98EF"], [64043, 1, "\u98FC"], [64044, 1, "\u9928"], [64045, 1, "\u9DB4"], [64046, 1, "\u90DE"], [64047, 1, "\u96B7"], [64048, 1, "\u4FAE"], [64049, 1, "\u50E7"], [64050, 1, "\u514D"], [64051, 1, "\u52C9"], [64052, 1, "\u52E4"], [64053, 1, "\u5351"], [64054, 1, "\u559D"], [64055, 1, "\u5606"], [64056, 1, "\u5668"], [64057, 1, "\u5840"], [64058, 1, "\u58A8"], [64059, 1, "\u5C64"], [64060, 1, "\u5C6E"], [64061, 1, "\u6094"], [64062, 1, "\u6168"], [64063, 1, "\u618E"], [64064, 1, "\u61F2"], [64065, 1, "\u654F"], [64066, 1, "\u65E2"], [64067, 1, "\u6691"], [64068, 1, "\u6885"], [64069, 1, "\u6D77"], [64070, 1, "\u6E1A"], [64071, 1, "\u6F22"], [64072, 1, "\u716E"], [64073, 1, "\u722B"], [64074, 1, "\u7422"], [64075, 1, "\u7891"], [64076, 1, "\u793E"], [64077, 1, "\u7949"], [64078, 1, "\u7948"], [64079, 1, "\u7950"], [64080, 1, "\u7956"], [64081, 1, "\u795D"], [64082, 1, "\u798D"], [64083, 1, "\u798E"], [64084, 1, "\u7A40"], [64085, 1, "\u7A81"], [64086, 1, "\u7BC0"], [64087, 1, "\u7DF4"], [64088, 1, "\u7E09"], [64089, 1, "\u7E41"], [64090, 1, "\u7F72"], [64091, 1, "\u8005"], [64092, 1, "\u81ED"], [[64093, 64094], 1, "\u8279"], [64095, 1, "\u8457"], [64096, 1, "\u8910"], [64097, 1, "\u8996"], [64098, 1, "\u8B01"], [64099, 1, "\u8B39"], [64100, 1, "\u8CD3"], [64101, 1, "\u8D08"], [64102, 1, "\u8FB6"], [64103, 1, "\u9038"], [64104, 1, "\u96E3"], [64105, 1, "\u97FF"], [64106, 1, "\u983B"], [64107, 1, "\u6075"], [64108, 1, "\u{242EE}"], [64109, 1, "\u8218"], [[64110, 64111], 3], [64112, 1, "\u4E26"], [64113, 1, "\u51B5"], [64114, 1, "\u5168"], [64115, 1, "\u4F80"], [64116, 1, "\u5145"], [64117, 1, "\u5180"], [64118, 1, "\u52C7"], [64119, 1, "\u52FA"], [64120, 1, "\u559D"], [64121, 1, "\u5555"], [64122, 1, "\u5599"], [64123, 1, "\u55E2"], [64124, 1, "\u585A"], [64125, 1, "\u58B3"], [64126, 1, "\u5944"], [64127, 1, "\u5954"], [64128, 1, "\u5A62"], [64129, 1, "\u5B28"], [64130, 1, "\u5ED2"], [64131, 1, "\u5ED9"], [64132, 1, "\u5F69"], [64133, 1, "\u5FAD"], [64134, 1, "\u60D8"], [64135, 1, "\u614E"], [64136, 1, "\u6108"], [64137, 1, "\u618E"], [64138, 1, "\u6160"], [64139, 1, "\u61F2"], [64140, 1, "\u6234"], [64141, 1, "\u63C4"], [64142, 1, "\u641C"], [64143, 1, "\u6452"], [64144, 1, "\u6556"], [64145, 1, "\u6674"], [64146, 1, "\u6717"], [64147, 1, "\u671B"], [64148, 1, "\u6756"], [64149, 1, "\u6B79"], [64150, 1, "\u6BBA"], [64151, 1, "\u6D41"], [64152, 1, "\u6EDB"], [64153, 1, "\u6ECB"], [64154, 1, "\u6F22"], [64155, 1, "\u701E"], [64156, 1, "\u716E"], [64157, 1, "\u77A7"], [64158, 1, "\u7235"], [64159, 1, "\u72AF"], [64160, 1, "\u732A"], [64161, 1, "\u7471"], [64162, 1, "\u7506"], [64163, 1, "\u753B"], [64164, 1, "\u761D"], [64165, 1, "\u761F"], [64166, 1, "\u76CA"], [64167, 1, "\u76DB"], [64168, 1, "\u76F4"], [64169, 1, "\u774A"], [64170, 1, "\u7740"], [64171, 1, "\u78CC"], [64172, 1, "\u7AB1"], [64173, 1, "\u7BC0"], [64174, 1, "\u7C7B"], [64175, 1, "\u7D5B"], [64176, 1, "\u7DF4"], [64177, 1, "\u7F3E"], [64178, 1, "\u8005"], [64179, 1, "\u8352"], [64180, 1, "\u83EF"], [64181, 1, "\u8779"], [64182, 1, "\u8941"], [64183, 1, "\u8986"], [64184, 1, "\u8996"], [64185, 1, "\u8ABF"], [64186, 1, "\u8AF8"], [64187, 1, "\u8ACB"], [64188, 1, "\u8B01"], [64189, 1, "\u8AFE"], [64190, 1, "\u8AED"], [64191, 1, "\u8B39"], [64192, 1, "\u8B8A"], [64193, 1, "\u8D08"], [64194, 1, "\u8F38"], [64195, 1, "\u9072"], [64196, 1, "\u9199"], [64197, 1, "\u9276"], [64198, 1, "\u967C"], [64199, 1, "\u96E3"], [64200, 1, "\u9756"], [64201, 1, "\u97DB"], [64202, 1, "\u97FF"], [64203, 1, "\u980B"], [64204, 1, "\u983B"], [64205, 1, "\u9B12"], [64206, 1, "\u9F9C"], [64207, 1, "\u{2284A}"], [64208, 1, "\u{22844}"], [64209, 1, "\u{233D5}"], [64210, 1, "\u3B9D"], [64211, 1, "\u4018"], [64212, 1, "\u4039"], [64213, 1, "\u{25249}"], [64214, 1, "\u{25CD0}"], [64215, 1, "\u{27ED3}"], [64216, 1, "\u9F43"], [64217, 1, "\u9F8E"], [[64218, 64255], 3], [64256, 1, "ff"], [64257, 1, "fi"], [64258, 1, "fl"], [64259, 1, "ffi"], [64260, 1, "ffl"], [[64261, 64262], 1, "st"], [[64263, 64274], 3], [64275, 1, "\u0574\u0576"], [64276, 1, "\u0574\u0565"], [64277, 1, "\u0574\u056B"], [64278, 1, "\u057E\u0576"], [64279, 1, "\u0574\u056D"], [[64280, 64284], 3], [64285, 1, "\u05D9\u05B4"], [64286, 2], [64287, 1, "\u05F2\u05B7"], [64288, 1, "\u05E2"], [64289, 1, "\u05D0"], [64290, 1, "\u05D3"], [64291, 1, "\u05D4"], [64292, 1, "\u05DB"], [64293, 1, "\u05DC"], [64294, 1, "\u05DD"], [64295, 1, "\u05E8"], [64296, 1, "\u05EA"], [64297, 1, "+"], [64298, 1, "\u05E9\u05C1"], [64299, 1, "\u05E9\u05C2"], [64300, 1, "\u05E9\u05BC\u05C1"], [64301, 1, "\u05E9\u05BC\u05C2"], [64302, 1, "\u05D0\u05B7"], [64303, 1, "\u05D0\u05B8"], [64304, 1, "\u05D0\u05BC"], [64305, 1, "\u05D1\u05BC"], [64306, 1, "\u05D2\u05BC"], [64307, 1, "\u05D3\u05BC"], [64308, 1, "\u05D4\u05BC"], [64309, 1, "\u05D5\u05BC"], [64310, 1, "\u05D6\u05BC"], [64311, 3], [64312, 1, "\u05D8\u05BC"], [64313, 1, "\u05D9\u05BC"], [64314, 1, "\u05DA\u05BC"], [64315, 1, "\u05DB\u05BC"], [64316, 1, "\u05DC\u05BC"], [64317, 3], [64318, 1, "\u05DE\u05BC"], [64319, 3], [64320, 1, "\u05E0\u05BC"], [64321, 1, "\u05E1\u05BC"], [64322, 3], [64323, 1, "\u05E3\u05BC"], [64324, 1, "\u05E4\u05BC"], [64325, 3], [64326, 1, "\u05E6\u05BC"], [64327, 1, "\u05E7\u05BC"], [64328, 1, "\u05E8\u05BC"], [64329, 1, "\u05E9\u05BC"], [64330, 1, "\u05EA\u05BC"], [64331, 1, "\u05D5\u05B9"], [64332, 1, "\u05D1\u05BF"], [64333, 1, "\u05DB\u05BF"], [64334, 1, "\u05E4\u05BF"], [64335, 1, "\u05D0\u05DC"], [[64336, 64337], 1, "\u0671"], [[64338, 64341], 1, "\u067B"], [[64342, 64345], 1, "\u067E"], [[64346, 64349], 1, "\u0680"], [[64350, 64353], 1, "\u067A"], [[64354, 64357], 1, "\u067F"], [[64358, 64361], 1, "\u0679"], [[64362, 64365], 1, "\u06A4"], [[64366, 64369], 1, "\u06A6"], [[64370, 64373], 1, "\u0684"], [[64374, 64377], 1, "\u0683"], [[64378, 64381], 1, "\u0686"], [[64382, 64385], 1, "\u0687"], [[64386, 64387], 1, "\u068D"], [[64388, 64389], 1, "\u068C"], [[64390, 64391], 1, "\u068E"], [[64392, 64393], 1, "\u0688"], [[64394, 64395], 1, "\u0698"], [[64396, 64397], 1, "\u0691"], [[64398, 64401], 1, "\u06A9"], [[64402, 64405], 1, "\u06AF"], [[64406, 64409], 1, "\u06B3"], [[64410, 64413], 1, "\u06B1"], [[64414, 64415], 1, "\u06BA"], [[64416, 64419], 1, "\u06BB"], [[64420, 64421], 1, "\u06C0"], [[64422, 64425], 1, "\u06C1"], [[64426, 64429], 1, "\u06BE"], [[64430, 64431], 1, "\u06D2"], [[64432, 64433], 1, "\u06D3"], [[64434, 64449], 2], [64450, 2], [[64451, 64466], 3], [[64467, 64470], 1, "\u06AD"], [[64471, 64472], 1, "\u06C7"], [[64473, 64474], 1, "\u06C6"], [[64475, 64476], 1, "\u06C8"], [64477, 1, "\u06C7\u0674"], [[64478, 64479], 1, "\u06CB"], [[64480, 64481], 1, "\u06C5"], [[64482, 64483], 1, "\u06C9"], [[64484, 64487], 1, "\u06D0"], [[64488, 64489], 1, "\u0649"], [[64490, 64491], 1, "\u0626\u0627"], [[64492, 64493], 1, "\u0626\u06D5"], [[64494, 64495], 1, "\u0626\u0648"], [[64496, 64497], 1, "\u0626\u06C7"], [[64498, 64499], 1, "\u0626\u06C6"], [[64500, 64501], 1, "\u0626\u06C8"], [[64502, 64504], 1, "\u0626\u06D0"], [[64505, 64507], 1, "\u0626\u0649"], [[64508, 64511], 1, "\u06CC"], [64512, 1, "\u0626\u062C"], [64513, 1, "\u0626\u062D"], [64514, 1, "\u0626\u0645"], [64515, 1, "\u0626\u0649"], [64516, 1, "\u0626\u064A"], [64517, 1, "\u0628\u062C"], [64518, 1, "\u0628\u062D"], [64519, 1, "\u0628\u062E"], [64520, 1, "\u0628\u0645"], [64521, 1, "\u0628\u0649"], [64522, 1, "\u0628\u064A"], [64523, 1, "\u062A\u062C"], [64524, 1, "\u062A\u062D"], [64525, 1, "\u062A\u062E"], [64526, 1, "\u062A\u0645"], [64527, 1, "\u062A\u0649"], [64528, 1, "\u062A\u064A"], [64529, 1, "\u062B\u062C"], [64530, 1, "\u062B\u0645"], [64531, 1, "\u062B\u0649"], [64532, 1, "\u062B\u064A"], [64533, 1, "\u062C\u062D"], [64534, 1, "\u062C\u0645"], [64535, 1, "\u062D\u062C"], [64536, 1, "\u062D\u0645"], [64537, 1, "\u062E\u062C"], [64538, 1, "\u062E\u062D"], [64539, 1, "\u062E\u0645"], [64540, 1, "\u0633\u062C"], [64541, 1, "\u0633\u062D"], [64542, 1, "\u0633\u062E"], [64543, 1, "\u0633\u0645"], [64544, 1, "\u0635\u062D"], [64545, 1, "\u0635\u0645"], [64546, 1, "\u0636\u062C"], [64547, 1, "\u0636\u062D"], [64548, 1, "\u0636\u062E"], [64549, 1, "\u0636\u0645"], [64550, 1, "\u0637\u062D"], [64551, 1, "\u0637\u0645"], [64552, 1, "\u0638\u0645"], [64553, 1, "\u0639\u062C"], [64554, 1, "\u0639\u0645"], [64555, 1, "\u063A\u062C"], [64556, 1, "\u063A\u0645"], [64557, 1, "\u0641\u062C"], [64558, 1, "\u0641\u062D"], [64559, 1, "\u0641\u062E"], [64560, 1, "\u0641\u0645"], [64561, 1, "\u0641\u0649"], [64562, 1, "\u0641\u064A"], [64563, 1, "\u0642\u062D"], [64564, 1, "\u0642\u0645"], [64565, 1, "\u0642\u0649"], [64566, 1, "\u0642\u064A"], [64567, 1, "\u0643\u0627"], [64568, 1, "\u0643\u062C"], [64569, 1, "\u0643\u062D"], [64570, 1, "\u0643\u062E"], [64571, 1, "\u0643\u0644"], [64572, 1, "\u0643\u0645"], [64573, 1, "\u0643\u0649"], [64574, 1, "\u0643\u064A"], [64575, 1, "\u0644\u062C"], [64576, 1, "\u0644\u062D"], [64577, 1, "\u0644\u062E"], [64578, 1, "\u0644\u0645"], [64579, 1, "\u0644\u0649"], [64580, 1, "\u0644\u064A"], [64581, 1, "\u0645\u062C"], [64582, 1, "\u0645\u062D"], [64583, 1, "\u0645\u062E"], [64584, 1, "\u0645\u0645"], [64585, 1, "\u0645\u0649"], [64586, 1, "\u0645\u064A"], [64587, 1, "\u0646\u062C"], [64588, 1, "\u0646\u062D"], [64589, 1, "\u0646\u062E"], [64590, 1, "\u0646\u0645"], [64591, 1, "\u0646\u0649"], [64592, 1, "\u0646\u064A"], [64593, 1, "\u0647\u062C"], [64594, 1, "\u0647\u0645"], [64595, 1, "\u0647\u0649"], [64596, 1, "\u0647\u064A"], [64597, 1, "\u064A\u062C"], [64598, 1, "\u064A\u062D"], [64599, 1, "\u064A\u062E"], [64600, 1, "\u064A\u0645"], [64601, 1, "\u064A\u0649"], [64602, 1, "\u064A\u064A"], [64603, 1, "\u0630\u0670"], [64604, 1, "\u0631\u0670"], [64605, 1, "\u0649\u0670"], [64606, 1, " \u064C\u0651"], [64607, 1, " \u064D\u0651"], [64608, 1, " \u064E\u0651"], [64609, 1, " \u064F\u0651"], [64610, 1, " \u0650\u0651"], [64611, 1, " \u0651\u0670"], [64612, 1, "\u0626\u0631"], [64613, 1, "\u0626\u0632"], [64614, 1, "\u0626\u0645"], [64615, 1, "\u0626\u0646"], [64616, 1, "\u0626\u0649"], [64617, 1, "\u0626\u064A"], [64618, 1, "\u0628\u0631"], [64619, 1, "\u0628\u0632"], [64620, 1, "\u0628\u0645"], [64621, 1, "\u0628\u0646"], [64622, 1, "\u0628\u0649"], [64623, 1, "\u0628\u064A"], [64624, 1, "\u062A\u0631"], [64625, 1, "\u062A\u0632"], [64626, 1, "\u062A\u0645"], [64627, 1, "\u062A\u0646"], [64628, 1, "\u062A\u0649"], [64629, 1, "\u062A\u064A"], [64630, 1, "\u062B\u0631"], [64631, 1, "\u062B\u0632"], [64632, 1, "\u062B\u0645"], [64633, 1, "\u062B\u0646"], [64634, 1, "\u062B\u0649"], [64635, 1, "\u062B\u064A"], [64636, 1, "\u0641\u0649"], [64637, 1, "\u0641\u064A"], [64638, 1, "\u0642\u0649"], [64639, 1, "\u0642\u064A"], [64640, 1, "\u0643\u0627"], [64641, 1, "\u0643\u0644"], [64642, 1, "\u0643\u0645"], [64643, 1, "\u0643\u0649"], [64644, 1, "\u0643\u064A"], [64645, 1, "\u0644\u0645"], [64646, 1, "\u0644\u0649"], [64647, 1, "\u0644\u064A"], [64648, 1, "\u0645\u0627"], [64649, 1, "\u0645\u0645"], [64650, 1, "\u0646\u0631"], [64651, 1, "\u0646\u0632"], [64652, 1, "\u0646\u0645"], [64653, 1, "\u0646\u0646"], [64654, 1, "\u0646\u0649"], [64655, 1, "\u0646\u064A"], [64656, 1, "\u0649\u0670"], [64657, 1, "\u064A\u0631"], [64658, 1, "\u064A\u0632"], [64659, 1, "\u064A\u0645"], [64660, 1, "\u064A\u0646"], [64661, 1, "\u064A\u0649"], [64662, 1, "\u064A\u064A"], [64663, 1, "\u0626\u062C"], [64664, 1, "\u0626\u062D"], [64665, 1, "\u0626\u062E"], [64666, 1, "\u0626\u0645"], [64667, 1, "\u0626\u0647"], [64668, 1, "\u0628\u062C"], [64669, 1, "\u0628\u062D"], [64670, 1, "\u0628\u062E"], [64671, 1, "\u0628\u0645"], [64672, 1, "\u0628\u0647"], [64673, 1, "\u062A\u062C"], [64674, 1, "\u062A\u062D"], [64675, 1, "\u062A\u062E"], [64676, 1, "\u062A\u0645"], [64677, 1, "\u062A\u0647"], [64678, 1, "\u062B\u0645"], [64679, 1, "\u062C\u062D"], [64680, 1, "\u062C\u0645"], [64681, 1, "\u062D\u062C"], [64682, 1, "\u062D\u0645"], [64683, 1, "\u062E\u062C"], [64684, 1, "\u062E\u0645"], [64685, 1, "\u0633\u062C"], [64686, 1, "\u0633\u062D"], [64687, 1, "\u0633\u062E"], [64688, 1, "\u0633\u0645"], [64689, 1, "\u0635\u062D"], [64690, 1, "\u0635\u062E"], [64691, 1, "\u0635\u0645"], [64692, 1, "\u0636\u062C"], [64693, 1, "\u0636\u062D"], [64694, 1, "\u0636\u062E"], [64695, 1, "\u0636\u0645"], [64696, 1, "\u0637\u062D"], [64697, 1, "\u0638\u0645"], [64698, 1, "\u0639\u062C"], [64699, 1, "\u0639\u0645"], [64700, 1, "\u063A\u062C"], [64701, 1, "\u063A\u0645"], [64702, 1, "\u0641\u062C"], [64703, 1, "\u0641\u062D"], [64704, 1, "\u0641\u062E"], [64705, 1, "\u0641\u0645"], [64706, 1, "\u0642\u062D"], [64707, 1, "\u0642\u0645"], [64708, 1, "\u0643\u062C"], [64709, 1, "\u0643\u062D"], [64710, 1, "\u0643\u062E"], [64711, 1, "\u0643\u0644"], [64712, 1, "\u0643\u0645"], [64713, 1, "\u0644\u062C"], [64714, 1, "\u0644\u062D"], [64715, 1, "\u0644\u062E"], [64716, 1, "\u0644\u0645"], [64717, 1, "\u0644\u0647"], [64718, 1, "\u0645\u062C"], [64719, 1, "\u0645\u062D"], [64720, 1, "\u0645\u062E"], [64721, 1, "\u0645\u0645"], [64722, 1, "\u0646\u062C"], [64723, 1, "\u0646\u062D"], [64724, 1, "\u0646\u062E"], [64725, 1, "\u0646\u0645"], [64726, 1, "\u0646\u0647"], [64727, 1, "\u0647\u062C"], [64728, 1, "\u0647\u0645"], [64729, 1, "\u0647\u0670"], [64730, 1, "\u064A\u062C"], [64731, 1, "\u064A\u062D"], [64732, 1, "\u064A\u062E"], [64733, 1, "\u064A\u0645"], [64734, 1, "\u064A\u0647"], [64735, 1, "\u0626\u0645"], [64736, 1, "\u0626\u0647"], [64737, 1, "\u0628\u0645"], [64738, 1, "\u0628\u0647"], [64739, 1, "\u062A\u0645"], [64740, 1, "\u062A\u0647"], [64741, 1, "\u062B\u0645"], [64742, 1, "\u062B\u0647"], [64743, 1, "\u0633\u0645"], [64744, 1, "\u0633\u0647"], [64745, 1, "\u0634\u0645"], [64746, 1, "\u0634\u0647"], [64747, 1, "\u0643\u0644"], [64748, 1, "\u0643\u0645"], [64749, 1, "\u0644\u0645"], [64750, 1, "\u0646\u0645"], [64751, 1, "\u0646\u0647"], [64752, 1, "\u064A\u0645"], [64753, 1, "\u064A\u0647"], [64754, 1, "\u0640\u064E\u0651"], [64755, 1, "\u0640\u064F\u0651"], [64756, 1, "\u0640\u0650\u0651"], [64757, 1, "\u0637\u0649"], [64758, 1, "\u0637\u064A"], [64759, 1, "\u0639\u0649"], [64760, 1, "\u0639\u064A"], [64761, 1, "\u063A\u0649"], [64762, 1, "\u063A\u064A"], [64763, 1, "\u0633\u0649"], [64764, 1, "\u0633\u064A"], [64765, 1, "\u0634\u0649"], [64766, 1, "\u0634\u064A"], [64767, 1, "\u062D\u0649"], [64768, 1, "\u062D\u064A"], [64769, 1, "\u062C\u0649"], [64770, 1, "\u062C\u064A"], [64771, 1, "\u062E\u0649"], [64772, 1, "\u062E\u064A"], [64773, 1, "\u0635\u0649"], [64774, 1, "\u0635\u064A"], [64775, 1, "\u0636\u0649"], [64776, 1, "\u0636\u064A"], [64777, 1, "\u0634\u062C"], [64778, 1, "\u0634\u062D"], [64779, 1, "\u0634\u062E"], [64780, 1, "\u0634\u0645"], [64781, 1, "\u0634\u0631"], [64782, 1, "\u0633\u0631"], [64783, 1, "\u0635\u0631"], [64784, 1, "\u0636\u0631"], [64785, 1, "\u0637\u0649"], [64786, 1, "\u0637\u064A"], [64787, 1, "\u0639\u0649"], [64788, 1, "\u0639\u064A"], [64789, 1, "\u063A\u0649"], [64790, 1, "\u063A\u064A"], [64791, 1, "\u0633\u0649"], [64792, 1, "\u0633\u064A"], [64793, 1, "\u0634\u0649"], [64794, 1, "\u0634\u064A"], [64795, 1, "\u062D\u0649"], [64796, 1, "\u062D\u064A"], [64797, 1, "\u062C\u0649"], [64798, 1, "\u062C\u064A"], [64799, 1, "\u062E\u0649"], [64800, 1, "\u062E\u064A"], [64801, 1, "\u0635\u0649"], [64802, 1, "\u0635\u064A"], [64803, 1, "\u0636\u0649"], [64804, 1, "\u0636\u064A"], [64805, 1, "\u0634\u062C"], [64806, 1, "\u0634\u062D"], [64807, 1, "\u0634\u062E"], [64808, 1, "\u0634\u0645"], [64809, 1, "\u0634\u0631"], [64810, 1, "\u0633\u0631"], [64811, 1, "\u0635\u0631"], [64812, 1, "\u0636\u0631"], [64813, 1, "\u0634\u062C"], [64814, 1, "\u0634\u062D"], [64815, 1, "\u0634\u062E"], [64816, 1, "\u0634\u0645"], [64817, 1, "\u0633\u0647"], [64818, 1, "\u0634\u0647"], [64819, 1, "\u0637\u0645"], [64820, 1, "\u0633\u062C"], [64821, 1, "\u0633\u062D"], [64822, 1, "\u0633\u062E"], [64823, 1, "\u0634\u062C"], [64824, 1, "\u0634\u062D"], [64825, 1, "\u0634\u062E"], [64826, 1, "\u0637\u0645"], [64827, 1, "\u0638\u0645"], [[64828, 64829], 1, "\u0627\u064B"], [[64830, 64831], 2], [[64832, 64847], 2], [64848, 1, "\u062A\u062C\u0645"], [[64849, 64850], 1, "\u062A\u062D\u062C"], [64851, 1, "\u062A\u062D\u0645"], [64852, 1, "\u062A\u062E\u0645"], [64853, 1, "\u062A\u0645\u062C"], [64854, 1, "\u062A\u0645\u062D"], [64855, 1, "\u062A\u0645\u062E"], [[64856, 64857], 1, "\u062C\u0645\u062D"], [64858, 1, "\u062D\u0645\u064A"], [64859, 1, "\u062D\u0645\u0649"], [64860, 1, "\u0633\u062D\u062C"], [64861, 1, "\u0633\u062C\u062D"], [64862, 1, "\u0633\u062C\u0649"], [[64863, 64864], 1, "\u0633\u0645\u062D"], [64865, 1, "\u0633\u0645\u062C"], [[64866, 64867], 1, "\u0633\u0645\u0645"], [[64868, 64869], 1, "\u0635\u062D\u062D"], [64870, 1, "\u0635\u0645\u0645"], [[64871, 64872], 1, "\u0634\u062D\u0645"], [64873, 1, "\u0634\u062C\u064A"], [[64874, 64875], 1, "\u0634\u0645\u062E"], [[64876, 64877], 1, "\u0634\u0645\u0645"], [64878, 1, "\u0636\u062D\u0649"], [[64879, 64880], 1, "\u0636\u062E\u0645"], [[64881, 64882], 1, "\u0637\u0645\u062D"], [64883, 1, "\u0637\u0645\u0645"], [64884, 1, "\u0637\u0645\u064A"], [64885, 1, "\u0639\u062C\u0645"], [[64886, 64887], 1, "\u0639\u0645\u0645"], [64888, 1, "\u0639\u0645\u0649"], [64889, 1, "\u063A\u0645\u0645"], [64890, 1, "\u063A\u0645\u064A"], [64891, 1, "\u063A\u0645\u0649"], [[64892, 64893], 1, "\u0641\u062E\u0645"], [64894, 1, "\u0642\u0645\u062D"], [64895, 1, "\u0642\u0645\u0645"], [64896, 1, "\u0644\u062D\u0645"], [64897, 1, "\u0644\u062D\u064A"], [64898, 1, "\u0644\u062D\u0649"], [[64899, 64900], 1, "\u0644\u062C\u062C"], [[64901, 64902], 1, "\u0644\u062E\u0645"], [[64903, 64904], 1, "\u0644\u0645\u062D"], [64905, 1, "\u0645\u062D\u062C"], [64906, 1, "\u0645\u062D\u0645"], [64907, 1, "\u0645\u062D\u064A"], [64908, 1, "\u0645\u062C\u062D"], [64909, 1, "\u0645\u062C\u0645"], [64910, 1, "\u0645\u062E\u062C"], [64911, 1, "\u0645\u062E\u0645"], [[64912, 64913], 3], [64914, 1, "\u0645\u062C\u062E"], [64915, 1, "\u0647\u0645\u062C"], [64916, 1, "\u0647\u0645\u0645"], [64917, 1, "\u0646\u062D\u0645"], [64918, 1, "\u0646\u062D\u0649"], [[64919, 64920], 1, "\u0646\u062C\u0645"], [64921, 1, "\u0646\u062C\u0649"], [64922, 1, "\u0646\u0645\u064A"], [64923, 1, "\u0646\u0645\u0649"], [[64924, 64925], 1, "\u064A\u0645\u0645"], [64926, 1, "\u0628\u062E\u064A"], [64927, 1, "\u062A\u062C\u064A"], [64928, 1, "\u062A\u062C\u0649"], [64929, 1, "\u062A\u062E\u064A"], [64930, 1, "\u062A\u062E\u0649"], [64931, 1, "\u062A\u0645\u064A"], [64932, 1, "\u062A\u0645\u0649"], [64933, 1, "\u062C\u0645\u064A"], [64934, 1, "\u062C\u062D\u0649"], [64935, 1, "\u062C\u0645\u0649"], [64936, 1, "\u0633\u062E\u0649"], [64937, 1, "\u0635\u062D\u064A"], [64938, 1, "\u0634\u062D\u064A"], [64939, 1, "\u0636\u062D\u064A"], [64940, 1, "\u0644\u062C\u064A"], [64941, 1, "\u0644\u0645\u064A"], [64942, 1, "\u064A\u062D\u064A"], [64943, 1, "\u064A\u062C\u064A"], [64944, 1, "\u064A\u0645\u064A"], [64945, 1, "\u0645\u0645\u064A"], [64946, 1, "\u0642\u0645\u064A"], [64947, 1, "\u0646\u062D\u064A"], [64948, 1, "\u0642\u0645\u062D"], [64949, 1, "\u0644\u062D\u0645"], [64950, 1, "\u0639\u0645\u064A"], [64951, 1, "\u0643\u0645\u064A"], [64952, 1, "\u0646\u062C\u062D"], [64953, 1, "\u0645\u062E\u064A"], [64954, 1, "\u0644\u062C\u0645"], [64955, 1, "\u0643\u0645\u0645"], [64956, 1, "\u0644\u062C\u0645"], [64957, 1, "\u0646\u062C\u062D"], [64958, 1, "\u062C\u062D\u064A"], [64959, 1, "\u062D\u062C\u064A"], [64960, 1, "\u0645\u062C\u064A"], [64961, 1, "\u0641\u0645\u064A"], [64962, 1, "\u0628\u062D\u064A"], [64963, 1, "\u0643\u0645\u0645"], [64964, 1, "\u0639\u062C\u0645"], [64965, 1, "\u0635\u0645\u0645"], [64966, 1, "\u0633\u062E\u064A"], [64967, 1, "\u0646\u062C\u064A"], [[64968, 64974], 3], [64975, 2], [[64976, 65007], 3], [65008, 1, "\u0635\u0644\u06D2"], [65009, 1, "\u0642\u0644\u06D2"], [65010, 1, "\u0627\u0644\u0644\u0647"], [65011, 1, "\u0627\u0643\u0628\u0631"], [65012, 1, "\u0645\u062D\u0645\u062F"], [65013, 1, "\u0635\u0644\u0639\u0645"], [65014, 1, "\u0631\u0633\u0648\u0644"], [65015, 1, "\u0639\u0644\u064A\u0647"], [65016, 1, "\u0648\u0633\u0644\u0645"], [65017, 1, "\u0635\u0644\u0649"], [65018, 1, "\u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645"], [65019, 1, "\u062C\u0644 \u062C\u0644\u0627\u0644\u0647"], [65020, 1, "\u0631\u06CC\u0627\u0644"], [65021, 2], [[65022, 65023], 2], [[65024, 65039], 7], [65040, 1, ","], [65041, 1, "\u3001"], [65042, 3], [65043, 1, ":"], [65044, 1, ";"], [65045, 1, "!"], [65046, 1, "?"], [65047, 1, "\u3016"], [65048, 1, "\u3017"], [65049, 3], [[65050, 65055], 3], [[65056, 65059], 2], [[65060, 65062], 2], [[65063, 65069], 2], [[65070, 65071], 2], [65072, 3], [65073, 1, "\u2014"], [65074, 1, "\u2013"], [[65075, 65076], 1, "_"], [65077, 1, "("], [65078, 1, ")"], [65079, 1, "{"], [65080, 1, "}"], [65081, 1, "\u3014"], [65082, 1, "\u3015"], [65083, 1, "\u3010"], [65084, 1, "\u3011"], [65085, 1, "\u300A"], [65086, 1, "\u300B"], [65087, 1, "\u3008"], [65088, 1, "\u3009"], [65089, 1, "\u300C"], [65090, 1, "\u300D"], [65091, 1, "\u300E"], [65092, 1, "\u300F"], [[65093, 65094], 2], [65095, 1, "["], [65096, 1, "]"], [[65097, 65100], 1, " \u0305"], [[65101, 65103], 1, "_"], [65104, 1, ","], [65105, 1, "\u3001"], [65106, 3], [65107, 3], [65108, 1, ";"], [65109, 1, ":"], [65110, 1, "?"], [65111, 1, "!"], [65112, 1, "\u2014"], [65113, 1, "("], [65114, 1, ")"], [65115, 1, "{"], [65116, 1, "}"], [65117, 1, "\u3014"], [65118, 1, "\u3015"], [65119, 1, "#"], [65120, 1, "&"], [65121, 1, "*"], [65122, 1, "+"], [65123, 1, "-"], [65124, 1, "<"], [65125, 1, ">"], [65126, 1, "="], [65127, 3], [65128, 1, "\\"], [65129, 1, "$"], [65130, 1, "%"], [65131, 1, "@"], [[65132, 65135], 3], [65136, 1, " \u064B"], [65137, 1, "\u0640\u064B"], [65138, 1, " \u064C"], [65139, 2], [65140, 1, " \u064D"], [65141, 3], [65142, 1, " \u064E"], [65143, 1, "\u0640\u064E"], [65144, 1, " \u064F"], [65145, 1, "\u0640\u064F"], [65146, 1, " \u0650"], [65147, 1, "\u0640\u0650"], [65148, 1, " \u0651"], [65149, 1, "\u0640\u0651"], [65150, 1, " \u0652"], [65151, 1, "\u0640\u0652"], [65152, 1, "\u0621"], [[65153, 65154], 1, "\u0622"], [[65155, 65156], 1, "\u0623"], [[65157, 65158], 1, "\u0624"], [[65159, 65160], 1, "\u0625"], [[65161, 65164], 1, "\u0626"], [[65165, 65166], 1, "\u0627"], [[65167, 65170], 1, "\u0628"], [[65171, 65172], 1, "\u0629"], [[65173, 65176], 1, "\u062A"], [[65177, 65180], 1, "\u062B"], [[65181, 65184], 1, "\u062C"], [[65185, 65188], 1, "\u062D"], [[65189, 65192], 1, "\u062E"], [[65193, 65194], 1, "\u062F"], [[65195, 65196], 1, "\u0630"], [[65197, 65198], 1, "\u0631"], [[65199, 65200], 1, "\u0632"], [[65201, 65204], 1, "\u0633"], [[65205, 65208], 1, "\u0634"], [[65209, 65212], 1, "\u0635"], [[65213, 65216], 1, "\u0636"], [[65217, 65220], 1, "\u0637"], [[65221, 65224], 1, "\u0638"], [[65225, 65228], 1, "\u0639"], [[65229, 65232], 1, "\u063A"], [[65233, 65236], 1, "\u0641"], [[65237, 65240], 1, "\u0642"], [[65241, 65244], 1, "\u0643"], [[65245, 65248], 1, "\u0644"], [[65249, 65252], 1, "\u0645"], [[65253, 65256], 1, "\u0646"], [[65257, 65260], 1, "\u0647"], [[65261, 65262], 1, "\u0648"], [[65263, 65264], 1, "\u0649"], [[65265, 65268], 1, "\u064A"], [[65269, 65270], 1, "\u0644\u0622"], [[65271, 65272], 1, "\u0644\u0623"], [[65273, 65274], 1, "\u0644\u0625"], [[65275, 65276], 1, "\u0644\u0627"], [[65277, 65278], 3], [65279, 7], [65280, 3], [65281, 1, "!"], [65282, 1, '"'], [65283, 1, "#"], [65284, 1, "$"], [65285, 1, "%"], [65286, 1, "&"], [65287, 1, "'"], [65288, 1, "("], [65289, 1, ")"], [65290, 1, "*"], [65291, 1, "+"], [65292, 1, ","], [65293, 1, "-"], [65294, 1, "."], [65295, 1, "/"], [65296, 1, "0"], [65297, 1, "1"], [65298, 1, "2"], [65299, 1, "3"], [65300, 1, "4"], [65301, 1, "5"], [65302, 1, "6"], [65303, 1, "7"], [65304, 1, "8"], [65305, 1, "9"], [65306, 1, ":"], [65307, 1, ";"], [65308, 1, "<"], [65309, 1, "="], [65310, 1, ">"], [65311, 1, "?"], [65312, 1, "@"], [65313, 1, "a"], [65314, 1, "b"], [65315, 1, "c"], [65316, 1, "d"], [65317, 1, "e"], [65318, 1, "f"], [65319, 1, "g"], [65320, 1, "h"], [65321, 1, "i"], [65322, 1, "j"], [65323, 1, "k"], [65324, 1, "l"], [65325, 1, "m"], [65326, 1, "n"], [65327, 1, "o"], [65328, 1, "p"], [65329, 1, "q"], [65330, 1, "r"], [65331, 1, "s"], [65332, 1, "t"], [65333, 1, "u"], [65334, 1, "v"], [65335, 1, "w"], [65336, 1, "x"], [65337, 1, "y"], [65338, 1, "z"], [65339, 1, "["], [65340, 1, "\\"], [65341, 1, "]"], [65342, 1, "^"], [65343, 1, "_"], [65344, 1, "`"], [65345, 1, "a"], [65346, 1, "b"], [65347, 1, "c"], [65348, 1, "d"], [65349, 1, "e"], [65350, 1, "f"], [65351, 1, "g"], [65352, 1, "h"], [65353, 1, "i"], [65354, 1, "j"], [65355, 1, "k"], [65356, 1, "l"], [65357, 1, "m"], [65358, 1, "n"], [65359, 1, "o"], [65360, 1, "p"], [65361, 1, "q"], [65362, 1, "r"], [65363, 1, "s"], [65364, 1, "t"], [65365, 1, "u"], [65366, 1, "v"], [65367, 1, "w"], [65368, 1, "x"], [65369, 1, "y"], [65370, 1, "z"], [65371, 1, "{"], [65372, 1, "|"], [65373, 1, "}"], [65374, 1, "~"], [65375, 1, "\u2985"], [65376, 1, "\u2986"], [65377, 1, "."], [65378, 1, "\u300C"], [65379, 1, "\u300D"], [65380, 1, "\u3001"], [65381, 1, "\u30FB"], [65382, 1, "\u30F2"], [65383, 1, "\u30A1"], [65384, 1, "\u30A3"], [65385, 1, "\u30A5"], [65386, 1, "\u30A7"], [65387, 1, "\u30A9"], [65388, 1, "\u30E3"], [65389, 1, "\u30E5"], [65390, 1, "\u30E7"], [65391, 1, "\u30C3"], [65392, 1, "\u30FC"], [65393, 1, "\u30A2"], [65394, 1, "\u30A4"], [65395, 1, "\u30A6"], [65396, 1, "\u30A8"], [65397, 1, "\u30AA"], [65398, 1, "\u30AB"], [65399, 1, "\u30AD"], [65400, 1, "\u30AF"], [65401, 1, "\u30B1"], [65402, 1, "\u30B3"], [65403, 1, "\u30B5"], [65404, 1, "\u30B7"], [65405, 1, "\u30B9"], [65406, 1, "\u30BB"], [65407, 1, "\u30BD"], [65408, 1, "\u30BF"], [65409, 1, "\u30C1"], [65410, 1, "\u30C4"], [65411, 1, "\u30C6"], [65412, 1, "\u30C8"], [65413, 1, "\u30CA"], [65414, 1, "\u30CB"], [65415, 1, "\u30CC"], [65416, 1, "\u30CD"], [65417, 1, "\u30CE"], [65418, 1, "\u30CF"], [65419, 1, "\u30D2"], [65420, 1, "\u30D5"], [65421, 1, "\u30D8"], [65422, 1, "\u30DB"], [65423, 1, "\u30DE"], [65424, 1, "\u30DF"], [65425, 1, "\u30E0"], [65426, 1, "\u30E1"], [65427, 1, "\u30E2"], [65428, 1, "\u30E4"], [65429, 1, "\u30E6"], [65430, 1, "\u30E8"], [65431, 1, "\u30E9"], [65432, 1, "\u30EA"], [65433, 1, "\u30EB"], [65434, 1, "\u30EC"], [65435, 1, "\u30ED"], [65436, 1, "\u30EF"], [65437, 1, "\u30F3"], [65438, 1, "\u3099"], [65439, 1, "\u309A"], [65440, 7], [65441, 1, "\u1100"], [65442, 1, "\u1101"], [65443, 1, "\u11AA"], [65444, 1, "\u1102"], [65445, 1, "\u11AC"], [65446, 1, "\u11AD"], [65447, 1, "\u1103"], [65448, 1, "\u1104"], [65449, 1, "\u1105"], [65450, 1, "\u11B0"], [65451, 1, "\u11B1"], [65452, 1, "\u11B2"], [65453, 1, "\u11B3"], [65454, 1, "\u11B4"], [65455, 1, "\u11B5"], [65456, 1, "\u111A"], [65457, 1, "\u1106"], [65458, 1, "\u1107"], [65459, 1, "\u1108"], [65460, 1, "\u1121"], [65461, 1, "\u1109"], [65462, 1, "\u110A"], [65463, 1, "\u110B"], [65464, 1, "\u110C"], [65465, 1, "\u110D"], [65466, 1, "\u110E"], [65467, 1, "\u110F"], [65468, 1, "\u1110"], [65469, 1, "\u1111"], [65470, 1, "\u1112"], [[65471, 65473], 3], [65474, 1, "\u1161"], [65475, 1, "\u1162"], [65476, 1, "\u1163"], [65477, 1, "\u1164"], [65478, 1, "\u1165"], [65479, 1, "\u1166"], [[65480, 65481], 3], [65482, 1, "\u1167"], [65483, 1, "\u1168"], [65484, 1, "\u1169"], [65485, 1, "\u116A"], [65486, 1, "\u116B"], [65487, 1, "\u116C"], [[65488, 65489], 3], [65490, 1, "\u116D"], [65491, 1, "\u116E"], [65492, 1, "\u116F"], [65493, 1, "\u1170"], [65494, 1, "\u1171"], [65495, 1, "\u1172"], [[65496, 65497], 3], [65498, 1, "\u1173"], [65499, 1, "\u1174"], [65500, 1, "\u1175"], [[65501, 65503], 3], [65504, 1, "\xA2"], [65505, 1, "\xA3"], [65506, 1, "\xAC"], [65507, 1, " \u0304"], [65508, 1, "\xA6"], [65509, 1, "\xA5"], [65510, 1, "\u20A9"], [65511, 3], [65512, 1, "\u2502"], [65513, 1, "\u2190"], [65514, 1, "\u2191"], [65515, 1, "\u2192"], [65516, 1, "\u2193"], [65517, 1, "\u25A0"], [65518, 1, "\u25CB"], [[65519, 65528], 3], [[65529, 65531], 3], [65532, 3], [65533, 3], [[65534, 65535], 3], [[65536, 65547], 2], [65548, 3], [[65549, 65574], 2], [65575, 3], [[65576, 65594], 2], [65595, 3], [[65596, 65597], 2], [65598, 3], [[65599, 65613], 2], [[65614, 65615], 3], [[65616, 65629], 2], [[65630, 65663], 3], [[65664, 65786], 2], [[65787, 65791], 3], [[65792, 65794], 2], [[65795, 65798], 3], [[65799, 65843], 2], [[65844, 65846], 3], [[65847, 65855], 2], [[65856, 65930], 2], [[65931, 65932], 2], [[65933, 65934], 2], [65935, 3], [[65936, 65947], 2], [65948, 2], [[65949, 65951], 3], [65952, 2], [[65953, 65999], 3], [[66e3, 66044], 2], [66045, 2], [[66046, 66175], 3], [[66176, 66204], 2], [[66205, 66207], 3], [[66208, 66256], 2], [[66257, 66271], 3], [66272, 2], [[66273, 66299], 2], [[66300, 66303], 3], [[66304, 66334], 2], [66335, 2], [[66336, 66339], 2], [[66340, 66348], 3], [[66349, 66351], 2], [[66352, 66368], 2], [66369, 2], [[66370, 66377], 2], [66378, 2], [[66379, 66383], 3], [[66384, 66426], 2], [[66427, 66431], 3], [[66432, 66461], 2], [66462, 3], [66463, 2], [[66464, 66499], 2], [[66500, 66503], 3], [[66504, 66511], 2], [[66512, 66517], 2], [[66518, 66559], 3], [66560, 1, "\u{10428}"], [66561, 1, "\u{10429}"], [66562, 1, "\u{1042A}"], [66563, 1, "\u{1042B}"], [66564, 1, "\u{1042C}"], [66565, 1, "\u{1042D}"], [66566, 1, "\u{1042E}"], [66567, 1, "\u{1042F}"], [66568, 1, "\u{10430}"], [66569, 1, "\u{10431}"], [66570, 1, "\u{10432}"], [66571, 1, "\u{10433}"], [66572, 1, "\u{10434}"], [66573, 1, "\u{10435}"], [66574, 1, "\u{10436}"], [66575, 1, "\u{10437}"], [66576, 1, "\u{10438}"], [66577, 1, "\u{10439}"], [66578, 1, "\u{1043A}"], [66579, 1, "\u{1043B}"], [66580, 1, "\u{1043C}"], [66581, 1, "\u{1043D}"], [66582, 1, "\u{1043E}"], [66583, 1, "\u{1043F}"], [66584, 1, "\u{10440}"], [66585, 1, "\u{10441}"], [66586, 1, "\u{10442}"], [66587, 1, "\u{10443}"], [66588, 1, "\u{10444}"], [66589, 1, "\u{10445}"], [66590, 1, "\u{10446}"], [66591, 1, "\u{10447}"], [66592, 1, "\u{10448}"], [66593, 1, "\u{10449}"], [66594, 1, "\u{1044A}"], [66595, 1, "\u{1044B}"], [66596, 1, "\u{1044C}"], [66597, 1, "\u{1044D}"], [66598, 1, "\u{1044E}"], [66599, 1, "\u{1044F}"], [[66600, 66637], 2], [[66638, 66717], 2], [[66718, 66719], 3], [[66720, 66729], 2], [[66730, 66735], 3], [66736, 1, "\u{104D8}"], [66737, 1, "\u{104D9}"], [66738, 1, "\u{104DA}"], [66739, 1, "\u{104DB}"], [66740, 1, "\u{104DC}"], [66741, 1, "\u{104DD}"], [66742, 1, "\u{104DE}"], [66743, 1, "\u{104DF}"], [66744, 1, "\u{104E0}"], [66745, 1, "\u{104E1}"], [66746, 1, "\u{104E2}"], [66747, 1, "\u{104E3}"], [66748, 1, "\u{104E4}"], [66749, 1, "\u{104E5}"], [66750, 1, "\u{104E6}"], [66751, 1, "\u{104E7}"], [66752, 1, "\u{104E8}"], [66753, 1, "\u{104E9}"], [66754, 1, "\u{104EA}"], [66755, 1, "\u{104EB}"], [66756, 1, "\u{104EC}"], [66757, 1, "\u{104ED}"], [66758, 1, "\u{104EE}"], [66759, 1, "\u{104EF}"], [66760, 1, "\u{104F0}"], [66761, 1, "\u{104F1}"], [66762, 1, "\u{104F2}"], [66763, 1, "\u{104F3}"], [66764, 1, "\u{104F4}"], [66765, 1, "\u{104F5}"], [66766, 1, "\u{104F6}"], [66767, 1, "\u{104F7}"], [66768, 1, "\u{104F8}"], [66769, 1, "\u{104F9}"], [66770, 1, "\u{104FA}"], [66771, 1, "\u{104FB}"], [[66772, 66775], 3], [[66776, 66811], 2], [[66812, 66815], 3], [[66816, 66855], 2], [[66856, 66863], 3], [[66864, 66915], 2], [[66916, 66926], 3], [66927, 2], [66928, 1, "\u{10597}"], [66929, 1, "\u{10598}"], [66930, 1, "\u{10599}"], [66931, 1, "\u{1059A}"], [66932, 1, "\u{1059B}"], [66933, 1, "\u{1059C}"], [66934, 1, "\u{1059D}"], [66935, 1, "\u{1059E}"], [66936, 1, "\u{1059F}"], [66937, 1, "\u{105A0}"], [66938, 1, "\u{105A1}"], [66939, 3], [66940, 1, "\u{105A3}"], [66941, 1, "\u{105A4}"], [66942, 1, "\u{105A5}"], [66943, 1, "\u{105A6}"], [66944, 1, "\u{105A7}"], [66945, 1, "\u{105A8}"], [66946, 1, "\u{105A9}"], [66947, 1, "\u{105AA}"], [66948, 1, "\u{105AB}"], [66949, 1, "\u{105AC}"], [66950, 1, "\u{105AD}"], [66951, 1, "\u{105AE}"], [66952, 1, "\u{105AF}"], [66953, 1, "\u{105B0}"], [66954, 1, "\u{105B1}"], [66955, 3], [66956, 1, "\u{105B3}"], [66957, 1, "\u{105B4}"], [66958, 1, "\u{105B5}"], [66959, 1, "\u{105B6}"], [66960, 1, "\u{105B7}"], [66961, 1, "\u{105B8}"], [66962, 1, "\u{105B9}"], [66963, 3], [66964, 1, "\u{105BB}"], [66965, 1, "\u{105BC}"], [66966, 3], [[66967, 66977], 2], [66978, 3], [[66979, 66993], 2], [66994, 3], [[66995, 67001], 2], [67002, 3], [[67003, 67004], 2], [[67005, 67007], 3], [[67008, 67059], 2], [[67060, 67071], 3], [[67072, 67382], 2], [[67383, 67391], 3], [[67392, 67413], 2], [[67414, 67423], 3], [[67424, 67431], 2], [[67432, 67455], 3], [67456, 2], [67457, 1, "\u02D0"], [67458, 1, "\u02D1"], [67459, 1, "\xE6"], [67460, 1, "\u0299"], [67461, 1, "\u0253"], [67462, 3], [67463, 1, "\u02A3"], [67464, 1, "\uAB66"], [67465, 1, "\u02A5"], [67466, 1, "\u02A4"], [67467, 1, "\u0256"], [67468, 1, "\u0257"], [67469, 1, "\u1D91"], [67470, 1, "\u0258"], [67471, 1, "\u025E"], [67472, 1, "\u02A9"], [67473, 1, "\u0264"], [67474, 1, "\u0262"], [67475, 1, "\u0260"], [67476, 1, "\u029B"], [67477, 1, "\u0127"], [67478, 1, "\u029C"], [67479, 1, "\u0267"], [67480, 1, "\u0284"], [67481, 1, "\u02AA"], [67482, 1, "\u02AB"], [67483, 1, "\u026C"], [67484, 1, "\u{1DF04}"], [67485, 1, "\uA78E"], [67486, 1, "\u026E"], [67487, 1, "\u{1DF05}"], [67488, 1, "\u028E"], [67489, 1, "\u{1DF06}"], [67490, 1, "\xF8"], [67491, 1, "\u0276"], [67492, 1, "\u0277"], [67493, 1, "q"], [67494, 1, "\u027A"], [67495, 1, "\u{1DF08}"], [67496, 1, "\u027D"], [67497, 1, "\u027E"], [67498, 1, "\u0280"], [67499, 1, "\u02A8"], [67500, 1, "\u02A6"], [67501, 1, "\uAB67"], [67502, 1, "\u02A7"], [67503, 1, "\u0288"], [67504, 1, "\u2C71"], [67505, 3], [67506, 1, "\u028F"], [67507, 1, "\u02A1"], [67508, 1, "\u02A2"], [67509, 1, "\u0298"], [67510, 1, "\u01C0"], [67511, 1, "\u01C1"], [67512, 1, "\u01C2"], [67513, 1, "\u{1DF0A}"], [67514, 1, "\u{1DF1E}"], [[67515, 67583], 3], [[67584, 67589], 2], [[67590, 67591], 3], [67592, 2], [67593, 3], [[67594, 67637], 2], [67638, 3], [[67639, 67640], 2], [[67641, 67643], 3], [67644, 2], [[67645, 67646], 3], [67647, 2], [[67648, 67669], 2], [67670, 3], [[67671, 67679], 2], [[67680, 67702], 2], [[67703, 67711], 2], [[67712, 67742], 2], [[67743, 67750], 3], [[67751, 67759], 2], [[67760, 67807], 3], [[67808, 67826], 2], [67827, 3], [[67828, 67829], 2], [[67830, 67834], 3], [[67835, 67839], 2], [[67840, 67861], 2], [[67862, 67865], 2], [[67866, 67867], 2], [[67868, 67870], 3], [67871, 2], [[67872, 67897], 2], [[67898, 67902], 3], [67903, 2], [[67904, 67967], 3], [[67968, 68023], 2], [[68024, 68027], 3], [[68028, 68029], 2], [[68030, 68031], 2], [[68032, 68047], 2], [[68048, 68049], 3], [[68050, 68095], 2], [[68096, 68099], 2], [68100, 3], [[68101, 68102], 2], [[68103, 68107], 3], [[68108, 68115], 2], [68116, 3], [[68117, 68119], 2], [68120, 3], [[68121, 68147], 2], [[68148, 68149], 2], [[68150, 68151], 3], [[68152, 68154], 2], [[68155, 68158], 3], [68159, 2], [[68160, 68167], 2], [68168, 2], [[68169, 68175], 3], [[68176, 68184], 2], [[68185, 68191], 3], [[68192, 68220], 2], [[68221, 68223], 2], [[68224, 68252], 2], [[68253, 68255], 2], [[68256, 68287], 3], [[68288, 68295], 2], [68296, 2], [[68297, 68326], 2], [[68327, 68330], 3], [[68331, 68342], 2], [[68343, 68351], 3], [[68352, 68405], 2], [[68406, 68408], 3], [[68409, 68415], 2], [[68416, 68437], 2], [[68438, 68439], 3], [[68440, 68447], 2], [[68448, 68466], 2], [[68467, 68471], 3], [[68472, 68479], 2], [[68480, 68497], 2], [[68498, 68504], 3], [[68505, 68508], 2], [[68509, 68520], 3], [[68521, 68527], 2], [[68528, 68607], 3], [[68608, 68680], 2], [[68681, 68735], 3], [68736, 1, "\u{10CC0}"], [68737, 1, "\u{10CC1}"], [68738, 1, "\u{10CC2}"], [68739, 1, "\u{10CC3}"], [68740, 1, "\u{10CC4}"], [68741, 1, "\u{10CC5}"], [68742, 1, "\u{10CC6}"], [68743, 1, "\u{10CC7}"], [68744, 1, "\u{10CC8}"], [68745, 1, "\u{10CC9}"], [68746, 1, "\u{10CCA}"], [68747, 1, "\u{10CCB}"], [68748, 1, "\u{10CCC}"], [68749, 1, "\u{10CCD}"], [68750, 1, "\u{10CCE}"], [68751, 1, "\u{10CCF}"], [68752, 1, "\u{10CD0}"], [68753, 1, "\u{10CD1}"], [68754, 1, "\u{10CD2}"], [68755, 1, "\u{10CD3}"], [68756, 1, "\u{10CD4}"], [68757, 1, "\u{10CD5}"], [68758, 1, "\u{10CD6}"], [68759, 1, "\u{10CD7}"], [68760, 1, "\u{10CD8}"], [68761, 1, "\u{10CD9}"], [68762, 1, "\u{10CDA}"], [68763, 1, "\u{10CDB}"], [68764, 1, "\u{10CDC}"], [68765, 1, "\u{10CDD}"], [68766, 1, "\u{10CDE}"], [68767, 1, "\u{10CDF}"], [68768, 1, "\u{10CE0}"], [68769, 1, "\u{10CE1}"], [68770, 1, "\u{10CE2}"], [68771, 1, "\u{10CE3}"], [68772, 1, "\u{10CE4}"], [68773, 1, "\u{10CE5}"], [68774, 1, "\u{10CE6}"], [68775, 1, "\u{10CE7}"], [68776, 1, "\u{10CE8}"], [68777, 1, "\u{10CE9}"], [68778, 1, "\u{10CEA}"], [68779, 1, "\u{10CEB}"], [68780, 1, "\u{10CEC}"], [68781, 1, "\u{10CED}"], [68782, 1, "\u{10CEE}"], [68783, 1, "\u{10CEF}"], [68784, 1, "\u{10CF0}"], [68785, 1, "\u{10CF1}"], [68786, 1, "\u{10CF2}"], [[68787, 68799], 3], [[68800, 68850], 2], [[68851, 68857], 3], [[68858, 68863], 2], [[68864, 68903], 2], [[68904, 68911], 3], [[68912, 68921], 2], [[68922, 68927], 3], [[68928, 68943], 2], [68944, 1, "\u{10D70}"], [68945, 1, "\u{10D71}"], [68946, 1, "\u{10D72}"], [68947, 1, "\u{10D73}"], [68948, 1, "\u{10D74}"], [68949, 1, "\u{10D75}"], [68950, 1, "\u{10D76}"], [68951, 1, "\u{10D77}"], [68952, 1, "\u{10D78}"], [68953, 1, "\u{10D79}"], [68954, 1, "\u{10D7A}"], [68955, 1, "\u{10D7B}"], [68956, 1, "\u{10D7C}"], [68957, 1, "\u{10D7D}"], [68958, 1, "\u{10D7E}"], [68959, 1, "\u{10D7F}"], [68960, 1, "\u{10D80}"], [68961, 1, "\u{10D81}"], [68962, 1, "\u{10D82}"], [68963, 1, "\u{10D83}"], [68964, 1, "\u{10D84}"], [68965, 1, "\u{10D85}"], [[68966, 68968], 3], [[68969, 68973], 2], [68974, 2], [[68975, 68997], 2], [[68998, 69005], 3], [[69006, 69007], 2], [[69008, 69215], 3], [[69216, 69246], 2], [69247, 3], [[69248, 69289], 2], [69290, 3], [[69291, 69292], 2], [69293, 2], [[69294, 69295], 3], [[69296, 69297], 2], [[69298, 69313], 3], [[69314, 69316], 2], [[69317, 69371], 3], [69372, 2], [[69373, 69375], 2], [[69376, 69404], 2], [[69405, 69414], 2], [69415, 2], [[69416, 69423], 3], [[69424, 69456], 2], [[69457, 69465], 2], [[69466, 69487], 3], [[69488, 69509], 2], [[69510, 69513], 2], [[69514, 69551], 3], [[69552, 69572], 2], [[69573, 69579], 2], [[69580, 69599], 3], [[69600, 69622], 2], [[69623, 69631], 3], [[69632, 69702], 2], [[69703, 69709], 2], [[69710, 69713], 3], [[69714, 69733], 2], [[69734, 69743], 2], [[69744, 69749], 2], [[69750, 69758], 3], [69759, 2], [[69760, 69818], 2], [[69819, 69820], 2], [69821, 3], [[69822, 69825], 2], [69826, 2], [[69827, 69836], 3], [69837, 3], [[69838, 69839], 3], [[69840, 69864], 2], [[69865, 69871], 3], [[69872, 69881], 2], [[69882, 69887], 3], [[69888, 69940], 2], [69941, 3], [[69942, 69951], 2], [[69952, 69955], 2], [[69956, 69958], 2], [69959, 2], [[69960, 69967], 3], [[69968, 70003], 2], [[70004, 70005], 2], [70006, 2], [[70007, 70015], 3], [[70016, 70084], 2], [[70085, 70088], 2], [[70089, 70092], 2], [70093, 2], [[70094, 70095], 2], [[70096, 70105], 2], [70106, 2], [70107, 2], [70108, 2], [[70109, 70111], 2], [70112, 3], [[70113, 70132], 2], [[70133, 70143], 3], [[70144, 70161], 2], [70162, 3], [[70163, 70199], 2], [[70200, 70205], 2], [70206, 2], [[70207, 70209], 2], [[70210, 70271], 3], [[70272, 70278], 2], [70279, 3], [70280, 2], [70281, 3], [[70282, 70285], 2], [70286, 3], [[70287, 70301], 2], [70302, 3], [[70303, 70312], 2], [70313, 2], [[70314, 70319], 3], [[70320, 70378], 2], [[70379, 70383], 3], [[70384, 70393], 2], [[70394, 70399], 3], [70400, 2], [[70401, 70403], 2], [70404, 3], [[70405, 70412], 2], [[70413, 70414], 3], [[70415, 70416], 2], [[70417, 70418], 3], [[70419, 70440], 2], [70441, 3], [[70442, 70448], 2], [70449, 3], [[70450, 70451], 2], [70452, 3], [[70453, 70457], 2], [70458, 3], [70459, 2], [[70460, 70468], 2], [[70469, 70470], 3], [[70471, 70472], 2], [[70473, 70474], 3], [[70475, 70477], 2], [[70478, 70479], 3], [70480, 2], [[70481, 70486], 3], [70487, 2], [[70488, 70492], 3], [[70493, 70499], 2], [[70500, 70501], 3], [[70502, 70508], 2], [[70509, 70511], 3], [[70512, 70516], 2], [[70517, 70527], 3], [[70528, 70537], 2], [70538, 3], [70539, 2], [[70540, 70541], 3], [70542, 2], [70543, 3], [[70544, 70581], 2], [70582, 3], [[70583, 70592], 2], [70593, 3], [70594, 2], [[70595, 70596], 3], [70597, 2], [70598, 3], [[70599, 70602], 2], [70603, 3], [[70604, 70611], 2], [[70612, 70613], 2], [70614, 3], [[70615, 70616], 2], [[70617, 70624], 3], [[70625, 70626], 2], [[70627, 70655], 3], [[70656, 70730], 2], [[70731, 70735], 2], [[70736, 70745], 2], [70746, 2], [70747, 2], [70748, 3], [70749, 2], [70750, 2], [70751, 2], [[70752, 70753], 2], [[70754, 70783], 3], [[70784, 70853], 2], [70854, 2], [70855, 2], [[70856, 70863], 3], [[70864, 70873], 2], [[70874, 71039], 3], [[71040, 71093], 2], [[71094, 71095], 3], [[71096, 71104], 2], [[71105, 71113], 2], [[71114, 71127], 2], [[71128, 71133], 2], [[71134, 71167], 3], [[71168, 71232], 2], [[71233, 71235], 2], [71236, 2], [[71237, 71247], 3], [[71248, 71257], 2], [[71258, 71263], 3], [[71264, 71276], 2], [[71277, 71295], 3], [[71296, 71351], 2], [71352, 2], [71353, 2], [[71354, 71359], 3], [[71360, 71369], 2], [[71370, 71375], 3], [[71376, 71395], 2], [[71396, 71423], 3], [[71424, 71449], 2], [71450, 2], [[71451, 71452], 3], [[71453, 71467], 2], [[71468, 71471], 3], [[71472, 71481], 2], [[71482, 71487], 2], [[71488, 71494], 2], [[71495, 71679], 3], [[71680, 71738], 2], [71739, 2], [[71740, 71839], 3], [71840, 1, "\u{118C0}"], [71841, 1, "\u{118C1}"], [71842, 1, "\u{118C2}"], [71843, 1, "\u{118C3}"], [71844, 1, "\u{118C4}"], [71845, 1, "\u{118C5}"], [71846, 1, "\u{118C6}"], [71847, 1, "\u{118C7}"], [71848, 1, "\u{118C8}"], [71849, 1, "\u{118C9}"], [71850, 1, "\u{118CA}"], [71851, 1, "\u{118CB}"], [71852, 1, "\u{118CC}"], [71853, 1, "\u{118CD}"], [71854, 1, "\u{118CE}"], [71855, 1, "\u{118CF}"], [71856, 1, "\u{118D0}"], [71857, 1, "\u{118D1}"], [71858, 1, "\u{118D2}"], [71859, 1, "\u{118D3}"], [71860, 1, "\u{118D4}"], [71861, 1, "\u{118D5}"], [71862, 1, "\u{118D6}"], [71863, 1, "\u{118D7}"], [71864, 1, "\u{118D8}"], [71865, 1, "\u{118D9}"], [71866, 1, "\u{118DA}"], [71867, 1, "\u{118DB}"], [71868, 1, "\u{118DC}"], [71869, 1, "\u{118DD}"], [71870, 1, "\u{118DE}"], [71871, 1, "\u{118DF}"], [[71872, 71913], 2], [[71914, 71922], 2], [[71923, 71934], 3], [71935, 2], [[71936, 71942], 2], [[71943, 71944], 3], [71945, 2], [[71946, 71947], 3], [[71948, 71955], 2], [71956, 3], [[71957, 71958], 2], [71959, 3], [[71960, 71989], 2], [71990, 3], [[71991, 71992], 2], [[71993, 71994], 3], [[71995, 72003], 2], [[72004, 72006], 2], [[72007, 72015], 3], [[72016, 72025], 2], [[72026, 72095], 3], [[72096, 72103], 2], [[72104, 72105], 3], [[72106, 72151], 2], [[72152, 72153], 3], [[72154, 72161], 2], [72162, 2], [[72163, 72164], 2], [[72165, 72191], 3], [[72192, 72254], 2], [[72255, 72262], 2], [72263, 2], [[72264, 72271], 3], [[72272, 72323], 2], [[72324, 72325], 2], [[72326, 72345], 2], [[72346, 72348], 2], [72349, 2], [[72350, 72354], 2], [[72355, 72367], 3], [[72368, 72383], 2], [[72384, 72440], 2], [[72441, 72447], 3], [[72448, 72457], 2], [[72458, 72639], 3], [[72640, 72672], 2], [72673, 2], [[72674, 72687], 3], [[72688, 72697], 2], [[72698, 72703], 3], [[72704, 72712], 2], [72713, 3], [[72714, 72758], 2], [72759, 3], [[72760, 72768], 2], [[72769, 72773], 2], [[72774, 72783], 3], [[72784, 72793], 2], [[72794, 72812], 2], [[72813, 72815], 3], [[72816, 72817], 2], [[72818, 72847], 2], [[72848, 72849], 3], [[72850, 72871], 2], [72872, 3], [[72873, 72886], 2], [[72887, 72959], 3], [[72960, 72966], 2], [72967, 3], [[72968, 72969], 2], [72970, 3], [[72971, 73014], 2], [[73015, 73017], 3], [73018, 2], [73019, 3], [[73020, 73021], 2], [73022, 3], [[73023, 73031], 2], [[73032, 73039], 3], [[73040, 73049], 2], [[73050, 73055], 3], [[73056, 73061], 2], [73062, 3], [[73063, 73064], 2], [73065, 3], [[73066, 73102], 2], [73103, 3], [[73104, 73105], 2], [73106, 3], [[73107, 73112], 2], [[73113, 73119], 3], [[73120, 73129], 2], [[73130, 73439], 3], [[73440, 73462], 2], [[73463, 73464], 2], [[73465, 73471], 3], [[73472, 73488], 2], [73489, 3], [[73490, 73530], 2], [[73531, 73533], 3], [[73534, 73538], 2], [[73539, 73551], 2], [[73552, 73561], 2], [73562, 2], [[73563, 73647], 3], [73648, 2], [[73649, 73663], 3], [[73664, 73713], 2], [[73714, 73726], 3], [73727, 2], [[73728, 74606], 2], [[74607, 74648], 2], [74649, 2], [[74650, 74751], 3], [[74752, 74850], 2], [[74851, 74862], 2], [74863, 3], [[74864, 74867], 2], [74868, 2], [[74869, 74879], 3], [[74880, 75075], 2], [[75076, 77711], 3], [[77712, 77808], 2], [[77809, 77810], 2], [[77811, 77823], 3], [[77824, 78894], 2], [78895, 2], [[78896, 78904], 3], [[78905, 78911], 3], [[78912, 78933], 2], [[78934, 78943], 3], [[78944, 82938], 2], [[82939, 82943], 3], [[82944, 83526], 2], [[83527, 90367], 3], [[90368, 90425], 2], [[90426, 92159], 3], [[92160, 92728], 2], [[92729, 92735], 3], [[92736, 92766], 2], [92767, 3], [[92768, 92777], 2], [[92778, 92781], 3], [[92782, 92783], 2], [[92784, 92862], 2], [92863, 3], [[92864, 92873], 2], [[92874, 92879], 3], [[92880, 92909], 2], [[92910, 92911], 3], [[92912, 92916], 2], [92917, 2], [[92918, 92927], 3], [[92928, 92982], 2], [[92983, 92991], 2], [[92992, 92995], 2], [[92996, 92997], 2], [[92998, 93007], 3], [[93008, 93017], 2], [93018, 3], [[93019, 93025], 2], [93026, 3], [[93027, 93047], 2], [[93048, 93052], 3], [[93053, 93071], 2], [[93072, 93503], 3], [[93504, 93548], 2], [[93549, 93551], 2], [[93552, 93561], 2], [[93562, 93759], 3], [93760, 1, "\u{16E60}"], [93761, 1, "\u{16E61}"], [93762, 1, "\u{16E62}"], [93763, 1, "\u{16E63}"], [93764, 1, "\u{16E64}"], [93765, 1, "\u{16E65}"], [93766, 1, "\u{16E66}"], [93767, 1, "\u{16E67}"], [93768, 1, "\u{16E68}"], [93769, 1, "\u{16E69}"], [93770, 1, "\u{16E6A}"], [93771, 1, "\u{16E6B}"], [93772, 1, "\u{16E6C}"], [93773, 1, "\u{16E6D}"], [93774, 1, "\u{16E6E}"], [93775, 1, "\u{16E6F}"], [93776, 1, "\u{16E70}"], [93777, 1, "\u{16E71}"], [93778, 1, "\u{16E72}"], [93779, 1, "\u{16E73}"], [93780, 1, "\u{16E74}"], [93781, 1, "\u{16E75}"], [93782, 1, "\u{16E76}"], [93783, 1, "\u{16E77}"], [93784, 1, "\u{16E78}"], [93785, 1, "\u{16E79}"], [93786, 1, "\u{16E7A}"], [93787, 1, "\u{16E7B}"], [93788, 1, "\u{16E7C}"], [93789, 1, "\u{16E7D}"], [93790, 1, "\u{16E7E}"], [93791, 1, "\u{16E7F}"], [[93792, 93823], 2], [[93824, 93850], 2], [[93851, 93951], 3], [[93952, 94020], 2], [[94021, 94026], 2], [[94027, 94030], 3], [94031, 2], [[94032, 94078], 2], [[94079, 94087], 2], [[94088, 94094], 3], [[94095, 94111], 2], [[94112, 94175], 3], [94176, 2], [94177, 2], [94178, 2], [94179, 2], [94180, 2], [[94181, 94191], 3], [[94192, 94193], 2], [[94194, 94207], 3], [[94208, 100332], 2], [[100333, 100337], 2], [[100338, 100343], 2], [[100344, 100351], 3], [[100352, 101106], 2], [[101107, 101589], 2], [[101590, 101630], 3], [101631, 2], [[101632, 101640], 2], [[101641, 110575], 3], [[110576, 110579], 2], [110580, 3], [[110581, 110587], 2], [110588, 3], [[110589, 110590], 2], [110591, 3], [[110592, 110593], 2], [[110594, 110878], 2], [[110879, 110882], 2], [[110883, 110897], 3], [110898, 2], [[110899, 110927], 3], [[110928, 110930], 2], [[110931, 110932], 3], [110933, 2], [[110934, 110947], 3], [[110948, 110951], 2], [[110952, 110959], 3], [[110960, 111355], 2], [[111356, 113663], 3], [[113664, 113770], 2], [[113771, 113775], 3], [[113776, 113788], 2], [[113789, 113791], 3], [[113792, 113800], 2], [[113801, 113807], 3], [[113808, 113817], 2], [[113818, 113819], 3], [113820, 2], [[113821, 113822], 2], [113823, 2], [[113824, 113827], 7], [[113828, 117759], 3], [[117760, 117973], 2], [117974, 1, "a"], [117975, 1, "b"], [117976, 1, "c"], [117977, 1, "d"], [117978, 1, "e"], [117979, 1, "f"], [117980, 1, "g"], [117981, 1, "h"], [117982, 1, "i"], [117983, 1, "j"], [117984, 1, "k"], [117985, 1, "l"], [117986, 1, "m"], [117987, 1, "n"], [117988, 1, "o"], [117989, 1, "p"], [117990, 1, "q"], [117991, 1, "r"], [117992, 1, "s"], [117993, 1, "t"], [117994, 1, "u"], [117995, 1, "v"], [117996, 1, "w"], [117997, 1, "x"], [117998, 1, "y"], [117999, 1, "z"], [118e3, 1, "0"], [118001, 1, "1"], [118002, 1, "2"], [118003, 1, "3"], [118004, 1, "4"], [118005, 1, "5"], [118006, 1, "6"], [118007, 1, "7"], [118008, 1, "8"], [118009, 1, "9"], [[118010, 118015], 3], [[118016, 118451], 2], [[118452, 118527], 3], [[118528, 118573], 2], [[118574, 118575], 3], [[118576, 118598], 2], [[118599, 118607], 3], [[118608, 118723], 2], [[118724, 118783], 3], [[118784, 119029], 2], [[119030, 119039], 3], [[119040, 119078], 2], [[119079, 119080], 3], [119081, 2], [[119082, 119133], 2], [119134, 1, "\u{1D157}\u{1D165}"], [119135, 1, "\u{1D158}\u{1D165}"], [119136, 1, "\u{1D158}\u{1D165}\u{1D16E}"], [119137, 1, "\u{1D158}\u{1D165}\u{1D16F}"], [119138, 1, "\u{1D158}\u{1D165}\u{1D170}"], [119139, 1, "\u{1D158}\u{1D165}\u{1D171}"], [119140, 1, "\u{1D158}\u{1D165}\u{1D172}"], [[119141, 119154], 2], [[119155, 119162], 7], [[119163, 119226], 2], [119227, 1, "\u{1D1B9}\u{1D165}"], [119228, 1, "\u{1D1BA}\u{1D165}"], [119229, 1, "\u{1D1B9}\u{1D165}\u{1D16E}"], [119230, 1, "\u{1D1BA}\u{1D165}\u{1D16E}"], [119231, 1, "\u{1D1B9}\u{1D165}\u{1D16F}"], [119232, 1, "\u{1D1BA}\u{1D165}\u{1D16F}"], [[119233, 119261], 2], [[119262, 119272], 2], [[119273, 119274], 2], [[119275, 119295], 3], [[119296, 119365], 2], [[119366, 119487], 3], [[119488, 119507], 2], [[119508, 119519], 3], [[119520, 119539], 2], [[119540, 119551], 3], [[119552, 119638], 2], [[119639, 119647], 3], [[119648, 119665], 2], [[119666, 119672], 2], [[119673, 119807], 3], [119808, 1, "a"], [119809, 1, "b"], [119810, 1, "c"], [119811, 1, "d"], [119812, 1, "e"], [119813, 1, "f"], [119814, 1, "g"], [119815, 1, "h"], [119816, 1, "i"], [119817, 1, "j"], [119818, 1, "k"], [119819, 1, "l"], [119820, 1, "m"], [119821, 1, "n"], [119822, 1, "o"], [119823, 1, "p"], [119824, 1, "q"], [119825, 1, "r"], [119826, 1, "s"], [119827, 1, "t"], [119828, 1, "u"], [119829, 1, "v"], [119830, 1, "w"], [119831, 1, "x"], [119832, 1, "y"], [119833, 1, "z"], [119834, 1, "a"], [119835, 1, "b"], [119836, 1, "c"], [119837, 1, "d"], [119838, 1, "e"], [119839, 1, "f"], [119840, 1, "g"], [119841, 1, "h"], [119842, 1, "i"], [119843, 1, "j"], [119844, 1, "k"], [119845, 1, "l"], [119846, 1, "m"], [119847, 1, "n"], [119848, 1, "o"], [119849, 1, "p"], [119850, 1, "q"], [119851, 1, "r"], [119852, 1, "s"], [119853, 1, "t"], [119854, 1, "u"], [119855, 1, "v"], [119856, 1, "w"], [119857, 1, "x"], [119858, 1, "y"], [119859, 1, "z"], [119860, 1, "a"], [119861, 1, "b"], [119862, 1, "c"], [119863, 1, "d"], [119864, 1, "e"], [119865, 1, "f"], [119866, 1, "g"], [119867, 1, "h"], [119868, 1, "i"], [119869, 1, "j"], [119870, 1, "k"], [119871, 1, "l"], [119872, 1, "m"], [119873, 1, "n"], [119874, 1, "o"], [119875, 1, "p"], [119876, 1, "q"], [119877, 1, "r"], [119878, 1, "s"], [119879, 1, "t"], [119880, 1, "u"], [119881, 1, "v"], [119882, 1, "w"], [119883, 1, "x"], [119884, 1, "y"], [119885, 1, "z"], [119886, 1, "a"], [119887, 1, "b"], [119888, 1, "c"], [119889, 1, "d"], [119890, 1, "e"], [119891, 1, "f"], [119892, 1, "g"], [119893, 3], [119894, 1, "i"], [119895, 1, "j"], [119896, 1, "k"], [119897, 1, "l"], [119898, 1, "m"], [119899, 1, "n"], [119900, 1, "o"], [119901, 1, "p"], [119902, 1, "q"], [119903, 1, "r"], [119904, 1, "s"], [119905, 1, "t"], [119906, 1, "u"], [119907, 1, "v"], [119908, 1, "w"], [119909, 1, "x"], [119910, 1, "y"], [119911, 1, "z"], [119912, 1, "a"], [119913, 1, "b"], [119914, 1, "c"], [119915, 1, "d"], [119916, 1, "e"], [119917, 1, "f"], [119918, 1, "g"], [119919, 1, "h"], [119920, 1, "i"], [119921, 1, "j"], [119922, 1, "k"], [119923, 1, "l"], [119924, 1, "m"], [119925, 1, "n"], [119926, 1, "o"], [119927, 1, "p"], [119928, 1, "q"], [119929, 1, "r"], [119930, 1, "s"], [119931, 1, "t"], [119932, 1, "u"], [119933, 1, "v"], [119934, 1, "w"], [119935, 1, "x"], [119936, 1, "y"], [119937, 1, "z"], [119938, 1, "a"], [119939, 1, "b"], [119940, 1, "c"], [119941, 1, "d"], [119942, 1, "e"], [119943, 1, "f"], [119944, 1, "g"], [119945, 1, "h"], [119946, 1, "i"], [119947, 1, "j"], [119948, 1, "k"], [119949, 1, "l"], [119950, 1, "m"], [119951, 1, "n"], [119952, 1, "o"], [119953, 1, "p"], [119954, 1, "q"], [119955, 1, "r"], [119956, 1, "s"], [119957, 1, "t"], [119958, 1, "u"], [119959, 1, "v"], [119960, 1, "w"], [119961, 1, "x"], [119962, 1, "y"], [119963, 1, "z"], [119964, 1, "a"], [119965, 3], [119966, 1, "c"], [119967, 1, "d"], [[119968, 119969], 3], [119970, 1, "g"], [[119971, 119972], 3], [119973, 1, "j"], [119974, 1, "k"], [[119975, 119976], 3], [119977, 1, "n"], [119978, 1, "o"], [119979, 1, "p"], [119980, 1, "q"], [119981, 3], [119982, 1, "s"], [119983, 1, "t"], [119984, 1, "u"], [119985, 1, "v"], [119986, 1, "w"], [119987, 1, "x"], [119988, 1, "y"], [119989, 1, "z"], [119990, 1, "a"], [119991, 1, "b"], [119992, 1, "c"], [119993, 1, "d"], [119994, 3], [119995, 1, "f"], [119996, 3], [119997, 1, "h"], [119998, 1, "i"], [119999, 1, "j"], [12e4, 1, "k"], [120001, 1, "l"], [120002, 1, "m"], [120003, 1, "n"], [120004, 3], [120005, 1, "p"], [120006, 1, "q"], [120007, 1, "r"], [120008, 1, "s"], [120009, 1, "t"], [120010, 1, "u"], [120011, 1, "v"], [120012, 1, "w"], [120013, 1, "x"], [120014, 1, "y"], [120015, 1, "z"], [120016, 1, "a"], [120017, 1, "b"], [120018, 1, "c"], [120019, 1, "d"], [120020, 1, "e"], [120021, 1, "f"], [120022, 1, "g"], [120023, 1, "h"], [120024, 1, "i"], [120025, 1, "j"], [120026, 1, "k"], [120027, 1, "l"], [120028, 1, "m"], [120029, 1, "n"], [120030, 1, "o"], [120031, 1, "p"], [120032, 1, "q"], [120033, 1, "r"], [120034, 1, "s"], [120035, 1, "t"], [120036, 1, "u"], [120037, 1, "v"], [120038, 1, "w"], [120039, 1, "x"], [120040, 1, "y"], [120041, 1, "z"], [120042, 1, "a"], [120043, 1, "b"], [120044, 1, "c"], [120045, 1, "d"], [120046, 1, "e"], [120047, 1, "f"], [120048, 1, "g"], [120049, 1, "h"], [120050, 1, "i"], [120051, 1, "j"], [120052, 1, "k"], [120053, 1, "l"], [120054, 1, "m"], [120055, 1, "n"], [120056, 1, "o"], [120057, 1, "p"], [120058, 1, "q"], [120059, 1, "r"], [120060, 1, "s"], [120061, 1, "t"], [120062, 1, "u"], [120063, 1, "v"], [120064, 1, "w"], [120065, 1, "x"], [120066, 1, "y"], [120067, 1, "z"], [120068, 1, "a"], [120069, 1, "b"], [120070, 3], [120071, 1, "d"], [120072, 1, "e"], [120073, 1, "f"], [120074, 1, "g"], [[120075, 120076], 3], [120077, 1, "j"], [120078, 1, "k"], [120079, 1, "l"], [120080, 1, "m"], [120081, 1, "n"], [120082, 1, "o"], [120083, 1, "p"], [120084, 1, "q"], [120085, 3], [120086, 1, "s"], [120087, 1, "t"], [120088, 1, "u"], [120089, 1, "v"], [120090, 1, "w"], [120091, 1, "x"], [120092, 1, "y"], [120093, 3], [120094, 1, "a"], [120095, 1, "b"], [120096, 1, "c"], [120097, 1, "d"], [120098, 1, "e"], [120099, 1, "f"], [120100, 1, "g"], [120101, 1, "h"], [120102, 1, "i"], [120103, 1, "j"], [120104, 1, "k"], [120105, 1, "l"], [120106, 1, "m"], [120107, 1, "n"], [120108, 1, "o"], [120109, 1, "p"], [120110, 1, "q"], [120111, 1, "r"], [120112, 1, "s"], [120113, 1, "t"], [120114, 1, "u"], [120115, 1, "v"], [120116, 1, "w"], [120117, 1, "x"], [120118, 1, "y"], [120119, 1, "z"], [120120, 1, "a"], [120121, 1, "b"], [120122, 3], [120123, 1, "d"], [120124, 1, "e"], [120125, 1, "f"], [120126, 1, "g"], [120127, 3], [120128, 1, "i"], [120129, 1, "j"], [120130, 1, "k"], [120131, 1, "l"], [120132, 1, "m"], [120133, 3], [120134, 1, "o"], [[120135, 120137], 3], [120138, 1, "s"], [120139, 1, "t"], [120140, 1, "u"], [120141, 1, "v"], [120142, 1, "w"], [120143, 1, "x"], [120144, 1, "y"], [120145, 3], [120146, 1, "a"], [120147, 1, "b"], [120148, 1, "c"], [120149, 1, "d"], [120150, 1, "e"], [120151, 1, "f"], [120152, 1, "g"], [120153, 1, "h"], [120154, 1, "i"], [120155, 1, "j"], [120156, 1, "k"], [120157, 1, "l"], [120158, 1, "m"], [120159, 1, "n"], [120160, 1, "o"], [120161, 1, "p"], [120162, 1, "q"], [120163, 1, "r"], [120164, 1, "s"], [120165, 1, "t"], [120166, 1, "u"], [120167, 1, "v"], [120168, 1, "w"], [120169, 1, "x"], [120170, 1, "y"], [120171, 1, "z"], [120172, 1, "a"], [120173, 1, "b"], [120174, 1, "c"], [120175, 1, "d"], [120176, 1, "e"], [120177, 1, "f"], [120178, 1, "g"], [120179, 1, "h"], [120180, 1, "i"], [120181, 1, "j"], [120182, 1, "k"], [120183, 1, "l"], [120184, 1, "m"], [120185, 1, "n"], [120186, 1, "o"], [120187, 1, "p"], [120188, 1, "q"], [120189, 1, "r"], [120190, 1, "s"], [120191, 1, "t"], [120192, 1, "u"], [120193, 1, "v"], [120194, 1, "w"], [120195, 1, "x"], [120196, 1, "y"], [120197, 1, "z"], [120198, 1, "a"], [120199, 1, "b"], [120200, 1, "c"], [120201, 1, "d"], [120202, 1, "e"], [120203, 1, "f"], [120204, 1, "g"], [120205, 1, "h"], [120206, 1, "i"], [120207, 1, "j"], [120208, 1, "k"], [120209, 1, "l"], [120210, 1, "m"], [120211, 1, "n"], [120212, 1, "o"], [120213, 1, "p"], [120214, 1, "q"], [120215, 1, "r"], [120216, 1, "s"], [120217, 1, "t"], [120218, 1, "u"], [120219, 1, "v"], [120220, 1, "w"], [120221, 1, "x"], [120222, 1, "y"], [120223, 1, "z"], [120224, 1, "a"], [120225, 1, "b"], [120226, 1, "c"], [120227, 1, "d"], [120228, 1, "e"], [120229, 1, "f"], [120230, 1, "g"], [120231, 1, "h"], [120232, 1, "i"], [120233, 1, "j"], [120234, 1, "k"], [120235, 1, "l"], [120236, 1, "m"], [120237, 1, "n"], [120238, 1, "o"], [120239, 1, "p"], [120240, 1, "q"], [120241, 1, "r"], [120242, 1, "s"], [120243, 1, "t"], [120244, 1, "u"], [120245, 1, "v"], [120246, 1, "w"], [120247, 1, "x"], [120248, 1, "y"], [120249, 1, "z"], [120250, 1, "a"], [120251, 1, "b"], [120252, 1, "c"], [120253, 1, "d"], [120254, 1, "e"], [120255, 1, "f"], [120256, 1, "g"], [120257, 1, "h"], [120258, 1, "i"], [120259, 1, "j"], [120260, 1, "k"], [120261, 1, "l"], [120262, 1, "m"], [120263, 1, "n"], [120264, 1, "o"], [120265, 1, "p"], [120266, 1, "q"], [120267, 1, "r"], [120268, 1, "s"], [120269, 1, "t"], [120270, 1, "u"], [120271, 1, "v"], [120272, 1, "w"], [120273, 1, "x"], [120274, 1, "y"], [120275, 1, "z"], [120276, 1, "a"], [120277, 1, "b"], [120278, 1, "c"], [120279, 1, "d"], [120280, 1, "e"], [120281, 1, "f"], [120282, 1, "g"], [120283, 1, "h"], [120284, 1, "i"], [120285, 1, "j"], [120286, 1, "k"], [120287, 1, "l"], [120288, 1, "m"], [120289, 1, "n"], [120290, 1, "o"], [120291, 1, "p"], [120292, 1, "q"], [120293, 1, "r"], [120294, 1, "s"], [120295, 1, "t"], [120296, 1, "u"], [120297, 1, "v"], [120298, 1, "w"], [120299, 1, "x"], [120300, 1, "y"], [120301, 1, "z"], [120302, 1, "a"], [120303, 1, "b"], [120304, 1, "c"], [120305, 1, "d"], [120306, 1, "e"], [120307, 1, "f"], [120308, 1, "g"], [120309, 1, "h"], [120310, 1, "i"], [120311, 1, "j"], [120312, 1, "k"], [120313, 1, "l"], [120314, 1, "m"], [120315, 1, "n"], [120316, 1, "o"], [120317, 1, "p"], [120318, 1, "q"], [120319, 1, "r"], [120320, 1, "s"], [120321, 1, "t"], [120322, 1, "u"], [120323, 1, "v"], [120324, 1, "w"], [120325, 1, "x"], [120326, 1, "y"], [120327, 1, "z"], [120328, 1, "a"], [120329, 1, "b"], [120330, 1, "c"], [120331, 1, "d"], [120332, 1, "e"], [120333, 1, "f"], [120334, 1, "g"], [120335, 1, "h"], [120336, 1, "i"], [120337, 1, "j"], [120338, 1, "k"], [120339, 1, "l"], [120340, 1, "m"], [120341, 1, "n"], [120342, 1, "o"], [120343, 1, "p"], [120344, 1, "q"], [120345, 1, "r"], [120346, 1, "s"], [120347, 1, "t"], [120348, 1, "u"], [120349, 1, "v"], [120350, 1, "w"], [120351, 1, "x"], [120352, 1, "y"], [120353, 1, "z"], [120354, 1, "a"], [120355, 1, "b"], [120356, 1, "c"], [120357, 1, "d"], [120358, 1, "e"], [120359, 1, "f"], [120360, 1, "g"], [120361, 1, "h"], [120362, 1, "i"], [120363, 1, "j"], [120364, 1, "k"], [120365, 1, "l"], [120366, 1, "m"], [120367, 1, "n"], [120368, 1, "o"], [120369, 1, "p"], [120370, 1, "q"], [120371, 1, "r"], [120372, 1, "s"], [120373, 1, "t"], [120374, 1, "u"], [120375, 1, "v"], [120376, 1, "w"], [120377, 1, "x"], [120378, 1, "y"], [120379, 1, "z"], [120380, 1, "a"], [120381, 1, "b"], [120382, 1, "c"], [120383, 1, "d"], [120384, 1, "e"], [120385, 1, "f"], [120386, 1, "g"], [120387, 1, "h"], [120388, 1, "i"], [120389, 1, "j"], [120390, 1, "k"], [120391, 1, "l"], [120392, 1, "m"], [120393, 1, "n"], [120394, 1, "o"], [120395, 1, "p"], [120396, 1, "q"], [120397, 1, "r"], [120398, 1, "s"], [120399, 1, "t"], [120400, 1, "u"], [120401, 1, "v"], [120402, 1, "w"], [120403, 1, "x"], [120404, 1, "y"], [120405, 1, "z"], [120406, 1, "a"], [120407, 1, "b"], [120408, 1, "c"], [120409, 1, "d"], [120410, 1, "e"], [120411, 1, "f"], [120412, 1, "g"], [120413, 1, "h"], [120414, 1, "i"], [120415, 1, "j"], [120416, 1, "k"], [120417, 1, "l"], [120418, 1, "m"], [120419, 1, "n"], [120420, 1, "o"], [120421, 1, "p"], [120422, 1, "q"], [120423, 1, "r"], [120424, 1, "s"], [120425, 1, "t"], [120426, 1, "u"], [120427, 1, "v"], [120428, 1, "w"], [120429, 1, "x"], [120430, 1, "y"], [120431, 1, "z"], [120432, 1, "a"], [120433, 1, "b"], [120434, 1, "c"], [120435, 1, "d"], [120436, 1, "e"], [120437, 1, "f"], [120438, 1, "g"], [120439, 1, "h"], [120440, 1, "i"], [120441, 1, "j"], [120442, 1, "k"], [120443, 1, "l"], [120444, 1, "m"], [120445, 1, "n"], [120446, 1, "o"], [120447, 1, "p"], [120448, 1, "q"], [120449, 1, "r"], [120450, 1, "s"], [120451, 1, "t"], [120452, 1, "u"], [120453, 1, "v"], [120454, 1, "w"], [120455, 1, "x"], [120456, 1, "y"], [120457, 1, "z"], [120458, 1, "a"], [120459, 1, "b"], [120460, 1, "c"], [120461, 1, "d"], [120462, 1, "e"], [120463, 1, "f"], [120464, 1, "g"], [120465, 1, "h"], [120466, 1, "i"], [120467, 1, "j"], [120468, 1, "k"], [120469, 1, "l"], [120470, 1, "m"], [120471, 1, "n"], [120472, 1, "o"], [120473, 1, "p"], [120474, 1, "q"], [120475, 1, "r"], [120476, 1, "s"], [120477, 1, "t"], [120478, 1, "u"], [120479, 1, "v"], [120480, 1, "w"], [120481, 1, "x"], [120482, 1, "y"], [120483, 1, "z"], [120484, 1, "\u0131"], [120485, 1, "\u0237"], [[120486, 120487], 3], [120488, 1, "\u03B1"], [120489, 1, "\u03B2"], [120490, 1, "\u03B3"], [120491, 1, "\u03B4"], [120492, 1, "\u03B5"], [120493, 1, "\u03B6"], [120494, 1, "\u03B7"], [120495, 1, "\u03B8"], [120496, 1, "\u03B9"], [120497, 1, "\u03BA"], [120498, 1, "\u03BB"], [120499, 1, "\u03BC"], [120500, 1, "\u03BD"], [120501, 1, "\u03BE"], [120502, 1, "\u03BF"], [120503, 1, "\u03C0"], [120504, 1, "\u03C1"], [120505, 1, "\u03B8"], [120506, 1, "\u03C3"], [120507, 1, "\u03C4"], [120508, 1, "\u03C5"], [120509, 1, "\u03C6"], [120510, 1, "\u03C7"], [120511, 1, "\u03C8"], [120512, 1, "\u03C9"], [120513, 1, "\u2207"], [120514, 1, "\u03B1"], [120515, 1, "\u03B2"], [120516, 1, "\u03B3"], [120517, 1, "\u03B4"], [120518, 1, "\u03B5"], [120519, 1, "\u03B6"], [120520, 1, "\u03B7"], [120521, 1, "\u03B8"], [120522, 1, "\u03B9"], [120523, 1, "\u03BA"], [120524, 1, "\u03BB"], [120525, 1, "\u03BC"], [120526, 1, "\u03BD"], [120527, 1, "\u03BE"], [120528, 1, "\u03BF"], [120529, 1, "\u03C0"], [120530, 1, "\u03C1"], [[120531, 120532], 1, "\u03C3"], [120533, 1, "\u03C4"], [120534, 1, "\u03C5"], [120535, 1, "\u03C6"], [120536, 1, "\u03C7"], [120537, 1, "\u03C8"], [120538, 1, "\u03C9"], [120539, 1, "\u2202"], [120540, 1, "\u03B5"], [120541, 1, "\u03B8"], [120542, 1, "\u03BA"], [120543, 1, "\u03C6"], [120544, 1, "\u03C1"], [120545, 1, "\u03C0"], [120546, 1, "\u03B1"], [120547, 1, "\u03B2"], [120548, 1, "\u03B3"], [120549, 1, "\u03B4"], [120550, 1, "\u03B5"], [120551, 1, "\u03B6"], [120552, 1, "\u03B7"], [120553, 1, "\u03B8"], [120554, 1, "\u03B9"], [120555, 1, "\u03BA"], [120556, 1, "\u03BB"], [120557, 1, "\u03BC"], [120558, 1, "\u03BD"], [120559, 1, "\u03BE"], [120560, 1, "\u03BF"], [120561, 1, "\u03C0"], [120562, 1, "\u03C1"], [120563, 1, "\u03B8"], [120564, 1, "\u03C3"], [120565, 1, "\u03C4"], [120566, 1, "\u03C5"], [120567, 1, "\u03C6"], [120568, 1, "\u03C7"], [120569, 1, "\u03C8"], [120570, 1, "\u03C9"], [120571, 1, "\u2207"], [120572, 1, "\u03B1"], [120573, 1, "\u03B2"], [120574, 1, "\u03B3"], [120575, 1, "\u03B4"], [120576, 1, "\u03B5"], [120577, 1, "\u03B6"], [120578, 1, "\u03B7"], [120579, 1, "\u03B8"], [120580, 1, "\u03B9"], [120581, 1, "\u03BA"], [120582, 1, "\u03BB"], [120583, 1, "\u03BC"], [120584, 1, "\u03BD"], [120585, 1, "\u03BE"], [120586, 1, "\u03BF"], [120587, 1, "\u03C0"], [120588, 1, "\u03C1"], [[120589, 120590], 1, "\u03C3"], [120591, 1, "\u03C4"], [120592, 1, "\u03C5"], [120593, 1, "\u03C6"], [120594, 1, "\u03C7"], [120595, 1, "\u03C8"], [120596, 1, "\u03C9"], [120597, 1, "\u2202"], [120598, 1, "\u03B5"], [120599, 1, "\u03B8"], [120600, 1, "\u03BA"], [120601, 1, "\u03C6"], [120602, 1, "\u03C1"], [120603, 1, "\u03C0"], [120604, 1, "\u03B1"], [120605, 1, "\u03B2"], [120606, 1, "\u03B3"], [120607, 1, "\u03B4"], [120608, 1, "\u03B5"], [120609, 1, "\u03B6"], [120610, 1, "\u03B7"], [120611, 1, "\u03B8"], [120612, 1, "\u03B9"], [120613, 1, "\u03BA"], [120614, 1, "\u03BB"], [120615, 1, "\u03BC"], [120616, 1, "\u03BD"], [120617, 1, "\u03BE"], [120618, 1, "\u03BF"], [120619, 1, "\u03C0"], [120620, 1, "\u03C1"], [120621, 1, "\u03B8"], [120622, 1, "\u03C3"], [120623, 1, "\u03C4"], [120624, 1, "\u03C5"], [120625, 1, "\u03C6"], [120626, 1, "\u03C7"], [120627, 1, "\u03C8"], [120628, 1, "\u03C9"], [120629, 1, "\u2207"], [120630, 1, "\u03B1"], [120631, 1, "\u03B2"], [120632, 1, "\u03B3"], [120633, 1, "\u03B4"], [120634, 1, "\u03B5"], [120635, 1, "\u03B6"], [120636, 1, "\u03B7"], [120637, 1, "\u03B8"], [120638, 1, "\u03B9"], [120639, 1, "\u03BA"], [120640, 1, "\u03BB"], [120641, 1, "\u03BC"], [120642, 1, "\u03BD"], [120643, 1, "\u03BE"], [120644, 1, "\u03BF"], [120645, 1, "\u03C0"], [120646, 1, "\u03C1"], [[120647, 120648], 1, "\u03C3"], [120649, 1, "\u03C4"], [120650, 1, "\u03C5"], [120651, 1, "\u03C6"], [120652, 1, "\u03C7"], [120653, 1, "\u03C8"], [120654, 1, "\u03C9"], [120655, 1, "\u2202"], [120656, 1, "\u03B5"], [120657, 1, "\u03B8"], [120658, 1, "\u03BA"], [120659, 1, "\u03C6"], [120660, 1, "\u03C1"], [120661, 1, "\u03C0"], [120662, 1, "\u03B1"], [120663, 1, "\u03B2"], [120664, 1, "\u03B3"], [120665, 1, "\u03B4"], [120666, 1, "\u03B5"], [120667, 1, "\u03B6"], [120668, 1, "\u03B7"], [120669, 1, "\u03B8"], [120670, 1, "\u03B9"], [120671, 1, "\u03BA"], [120672, 1, "\u03BB"], [120673, 1, "\u03BC"], [120674, 1, "\u03BD"], [120675, 1, "\u03BE"], [120676, 1, "\u03BF"], [120677, 1, "\u03C0"], [120678, 1, "\u03C1"], [120679, 1, "\u03B8"], [120680, 1, "\u03C3"], [120681, 1, "\u03C4"], [120682, 1, "\u03C5"], [120683, 1, "\u03C6"], [120684, 1, "\u03C7"], [120685, 1, "\u03C8"], [120686, 1, "\u03C9"], [120687, 1, "\u2207"], [120688, 1, "\u03B1"], [120689, 1, "\u03B2"], [120690, 1, "\u03B3"], [120691, 1, "\u03B4"], [120692, 1, "\u03B5"], [120693, 1, "\u03B6"], [120694, 1, "\u03B7"], [120695, 1, "\u03B8"], [120696, 1, "\u03B9"], [120697, 1, "\u03BA"], [120698, 1, "\u03BB"], [120699, 1, "\u03BC"], [120700, 1, "\u03BD"], [120701, 1, "\u03BE"], [120702, 1, "\u03BF"], [120703, 1, "\u03C0"], [120704, 1, "\u03C1"], [[120705, 120706], 1, "\u03C3"], [120707, 1, "\u03C4"], [120708, 1, "\u03C5"], [120709, 1, "\u03C6"], [120710, 1, "\u03C7"], [120711, 1, "\u03C8"], [120712, 1, "\u03C9"], [120713, 1, "\u2202"], [120714, 1, "\u03B5"], [120715, 1, "\u03B8"], [120716, 1, "\u03BA"], [120717, 1, "\u03C6"], [120718, 1, "\u03C1"], [120719, 1, "\u03C0"], [120720, 1, "\u03B1"], [120721, 1, "\u03B2"], [120722, 1, "\u03B3"], [120723, 1, "\u03B4"], [120724, 1, "\u03B5"], [120725, 1, "\u03B6"], [120726, 1, "\u03B7"], [120727, 1, "\u03B8"], [120728, 1, "\u03B9"], [120729, 1, "\u03BA"], [120730, 1, "\u03BB"], [120731, 1, "\u03BC"], [120732, 1, "\u03BD"], [120733, 1, "\u03BE"], [120734, 1, "\u03BF"], [120735, 1, "\u03C0"], [120736, 1, "\u03C1"], [120737, 1, "\u03B8"], [120738, 1, "\u03C3"], [120739, 1, "\u03C4"], [120740, 1, "\u03C5"], [120741, 1, "\u03C6"], [120742, 1, "\u03C7"], [120743, 1, "\u03C8"], [120744, 1, "\u03C9"], [120745, 1, "\u2207"], [120746, 1, "\u03B1"], [120747, 1, "\u03B2"], [120748, 1, "\u03B3"], [120749, 1, "\u03B4"], [120750, 1, "\u03B5"], [120751, 1, "\u03B6"], [120752, 1, "\u03B7"], [120753, 1, "\u03B8"], [120754, 1, "\u03B9"], [120755, 1, "\u03BA"], [120756, 1, "\u03BB"], [120757, 1, "\u03BC"], [120758, 1, "\u03BD"], [120759, 1, "\u03BE"], [120760, 1, "\u03BF"], [120761, 1, "\u03C0"], [120762, 1, "\u03C1"], [[120763, 120764], 1, "\u03C3"], [120765, 1, "\u03C4"], [120766, 1, "\u03C5"], [120767, 1, "\u03C6"], [120768, 1, "\u03C7"], [120769, 1, "\u03C8"], [120770, 1, "\u03C9"], [120771, 1, "\u2202"], [120772, 1, "\u03B5"], [120773, 1, "\u03B8"], [120774, 1, "\u03BA"], [120775, 1, "\u03C6"], [120776, 1, "\u03C1"], [120777, 1, "\u03C0"], [[120778, 120779], 1, "\u03DD"], [[120780, 120781], 3], [120782, 1, "0"], [120783, 1, "1"], [120784, 1, "2"], [120785, 1, "3"], [120786, 1, "4"], [120787, 1, "5"], [120788, 1, "6"], [120789, 1, "7"], [120790, 1, "8"], [120791, 1, "9"], [120792, 1, "0"], [120793, 1, "1"], [120794, 1, "2"], [120795, 1, "3"], [120796, 1, "4"], [120797, 1, "5"], [120798, 1, "6"], [120799, 1, "7"], [120800, 1, "8"], [120801, 1, "9"], [120802, 1, "0"], [120803, 1, "1"], [120804, 1, "2"], [120805, 1, "3"], [120806, 1, "4"], [120807, 1, "5"], [120808, 1, "6"], [120809, 1, "7"], [120810, 1, "8"], [120811, 1, "9"], [120812, 1, "0"], [120813, 1, "1"], [120814, 1, "2"], [120815, 1, "3"], [120816, 1, "4"], [120817, 1, "5"], [120818, 1, "6"], [120819, 1, "7"], [120820, 1, "8"], [120821, 1, "9"], [120822, 1, "0"], [120823, 1, "1"], [120824, 1, "2"], [120825, 1, "3"], [120826, 1, "4"], [120827, 1, "5"], [120828, 1, "6"], [120829, 1, "7"], [120830, 1, "8"], [120831, 1, "9"], [[120832, 121343], 2], [[121344, 121398], 2], [[121399, 121402], 2], [[121403, 121452], 2], [[121453, 121460], 2], [121461, 2], [[121462, 121475], 2], [121476, 2], [[121477, 121483], 2], [[121484, 121498], 3], [[121499, 121503], 2], [121504, 3], [[121505, 121519], 2], [[121520, 122623], 3], [[122624, 122654], 2], [[122655, 122660], 3], [[122661, 122666], 2], [[122667, 122879], 3], [[122880, 122886], 2], [122887, 3], [[122888, 122904], 2], [[122905, 122906], 3], [[122907, 122913], 2], [122914, 3], [[122915, 122916], 2], [122917, 3], [[122918, 122922], 2], [[122923, 122927], 3], [122928, 1, "\u0430"], [122929, 1, "\u0431"], [122930, 1, "\u0432"], [122931, 1, "\u0433"], [122932, 1, "\u0434"], [122933, 1, "\u0435"], [122934, 1, "\u0436"], [122935, 1, "\u0437"], [122936, 1, "\u0438"], [122937, 1, "\u043A"], [122938, 1, "\u043B"], [122939, 1, "\u043C"], [122940, 1, "\u043E"], [122941, 1, "\u043F"], [122942, 1, "\u0440"], [122943, 1, "\u0441"], [122944, 1, "\u0442"], [122945, 1, "\u0443"], [122946, 1, "\u0444"], [122947, 1, "\u0445"], [122948, 1, "\u0446"], [122949, 1, "\u0447"], [122950, 1, "\u0448"], [122951, 1, "\u044B"], [122952, 1, "\u044D"], [122953, 1, "\u044E"], [122954, 1, "\uA689"], [122955, 1, "\u04D9"], [122956, 1, "\u0456"], [122957, 1, "\u0458"], [122958, 1, "\u04E9"], [122959, 1, "\u04AF"], [122960, 1, "\u04CF"], [122961, 1, "\u0430"], [122962, 1, "\u0431"], [122963, 1, "\u0432"], [122964, 1, "\u0433"], [122965, 1, "\u0434"], [122966, 1, "\u0435"], [122967, 1, "\u0436"], [122968, 1, "\u0437"], [122969, 1, "\u0438"], [122970, 1, "\u043A"], [122971, 1, "\u043B"], [122972, 1, "\u043E"], [122973, 1, "\u043F"], [122974, 1, "\u0441"], [122975, 1, "\u0443"], [122976, 1, "\u0444"], [122977, 1, "\u0445"], [122978, 1, "\u0446"], [122979, 1, "\u0447"], [122980, 1, "\u0448"], [122981, 1, "\u044A"], [122982, 1, "\u044B"], [122983, 1, "\u0491"], [122984, 1, "\u0456"], [122985, 1, "\u0455"], [122986, 1, "\u045F"], [122987, 1, "\u04AB"], [122988, 1, "\uA651"], [122989, 1, "\u04B1"], [[122990, 123022], 3], [123023, 2], [[123024, 123135], 3], [[123136, 123180], 2], [[123181, 123183], 3], [[123184, 123197], 2], [[123198, 123199], 3], [[123200, 123209], 2], [[123210, 123213], 3], [123214, 2], [123215, 2], [[123216, 123535], 3], [[123536, 123566], 2], [[123567, 123583], 3], [[123584, 123641], 2], [[123642, 123646], 3], [123647, 2], [[123648, 124111], 3], [[124112, 124153], 2], [[124154, 124367], 3], [[124368, 124410], 2], [[124411, 124414], 3], [124415, 2], [[124416, 124895], 3], [[124896, 124902], 2], [124903, 3], [[124904, 124907], 2], [124908, 3], [[124909, 124910], 2], [124911, 3], [[124912, 124926], 2], [124927, 3], [[124928, 125124], 2], [[125125, 125126], 3], [[125127, 125135], 2], [[125136, 125142], 2], [[125143, 125183], 3], [125184, 1, "\u{1E922}"], [125185, 1, "\u{1E923}"], [125186, 1, "\u{1E924}"], [125187, 1, "\u{1E925}"], [125188, 1, "\u{1E926}"], [125189, 1, "\u{1E927}"], [125190, 1, "\u{1E928}"], [125191, 1, "\u{1E929}"], [125192, 1, "\u{1E92A}"], [125193, 1, "\u{1E92B}"], [125194, 1, "\u{1E92C}"], [125195, 1, "\u{1E92D}"], [125196, 1, "\u{1E92E}"], [125197, 1, "\u{1E92F}"], [125198, 1, "\u{1E930}"], [125199, 1, "\u{1E931}"], [125200, 1, "\u{1E932}"], [125201, 1, "\u{1E933}"], [125202, 1, "\u{1E934}"], [125203, 1, "\u{1E935}"], [125204, 1, "\u{1E936}"], [125205, 1, "\u{1E937}"], [125206, 1, "\u{1E938}"], [125207, 1, "\u{1E939}"], [125208, 1, "\u{1E93A}"], [125209, 1, "\u{1E93B}"], [125210, 1, "\u{1E93C}"], [125211, 1, "\u{1E93D}"], [125212, 1, "\u{1E93E}"], [125213, 1, "\u{1E93F}"], [125214, 1, "\u{1E940}"], [125215, 1, "\u{1E941}"], [125216, 1, "\u{1E942}"], [125217, 1, "\u{1E943}"], [[125218, 125258], 2], [125259, 2], [[125260, 125263], 3], [[125264, 125273], 2], [[125274, 125277], 3], [[125278, 125279], 2], [[125280, 126064], 3], [[126065, 126132], 2], [[126133, 126208], 3], [[126209, 126269], 2], [[126270, 126463], 3], [126464, 1, "\u0627"], [126465, 1, "\u0628"], [126466, 1, "\u062C"], [126467, 1, "\u062F"], [126468, 3], [126469, 1, "\u0648"], [126470, 1, "\u0632"], [126471, 1, "\u062D"], [126472, 1, "\u0637"], [126473, 1, "\u064A"], [126474, 1, "\u0643"], [126475, 1, "\u0644"], [126476, 1, "\u0645"], [126477, 1, "\u0646"], [126478, 1, "\u0633"], [126479, 1, "\u0639"], [126480, 1, "\u0641"], [126481, 1, "\u0635"], [126482, 1, "\u0642"], [126483, 1, "\u0631"], [126484, 1, "\u0634"], [126485, 1, "\u062A"], [126486, 1, "\u062B"], [126487, 1, "\u062E"], [126488, 1, "\u0630"], [126489, 1, "\u0636"], [126490, 1, "\u0638"], [126491, 1, "\u063A"], [126492, 1, "\u066E"], [126493, 1, "\u06BA"], [126494, 1, "\u06A1"], [126495, 1, "\u066F"], [126496, 3], [126497, 1, "\u0628"], [126498, 1, "\u062C"], [126499, 3], [126500, 1, "\u0647"], [[126501, 126502], 3], [126503, 1, "\u062D"], [126504, 3], [126505, 1, "\u064A"], [126506, 1, "\u0643"], [126507, 1, "\u0644"], [126508, 1, "\u0645"], [126509, 1, "\u0646"], [126510, 1, "\u0633"], [126511, 1, "\u0639"], [126512, 1, "\u0641"], [126513, 1, "\u0635"], [126514, 1, "\u0642"], [126515, 3], [126516, 1, "\u0634"], [126517, 1, "\u062A"], [126518, 1, "\u062B"], [126519, 1, "\u062E"], [126520, 3], [126521, 1, "\u0636"], [126522, 3], [126523, 1, "\u063A"], [[126524, 126529], 3], [126530, 1, "\u062C"], [[126531, 126534], 3], [126535, 1, "\u062D"], [126536, 3], [126537, 1, "\u064A"], [126538, 3], [126539, 1, "\u0644"], [126540, 3], [126541, 1, "\u0646"], [126542, 1, "\u0633"], [126543, 1, "\u0639"], [126544, 3], [126545, 1, "\u0635"], [126546, 1, "\u0642"], [126547, 3], [126548, 1, "\u0634"], [[126549, 126550], 3], [126551, 1, "\u062E"], [126552, 3], [126553, 1, "\u0636"], [126554, 3], [126555, 1, "\u063A"], [126556, 3], [126557, 1, "\u06BA"], [126558, 3], [126559, 1, "\u066F"], [126560, 3], [126561, 1, "\u0628"], [126562, 1, "\u062C"], [126563, 3], [126564, 1, "\u0647"], [[126565, 126566], 3], [126567, 1, "\u062D"], [126568, 1, "\u0637"], [126569, 1, "\u064A"], [126570, 1, "\u0643"], [126571, 3], [126572, 1, "\u0645"], [126573, 1, "\u0646"], [126574, 1, "\u0633"], [126575, 1, "\u0639"], [126576, 1, "\u0641"], [126577, 1, "\u0635"], [126578, 1, "\u0642"], [126579, 3], [126580, 1, "\u0634"], [126581, 1, "\u062A"], [126582, 1, "\u062B"], [126583, 1, "\u062E"], [126584, 3], [126585, 1, "\u0636"], [126586, 1, "\u0638"], [126587, 1, "\u063A"], [126588, 1, "\u066E"], [126589, 3], [126590, 1, "\u06A1"], [126591, 3], [126592, 1, "\u0627"], [126593, 1, "\u0628"], [126594, 1, "\u062C"], [126595, 1, "\u062F"], [126596, 1, "\u0647"], [126597, 1, "\u0648"], [126598, 1, "\u0632"], [126599, 1, "\u062D"], [126600, 1, "\u0637"], [126601, 1, "\u064A"], [126602, 3], [126603, 1, "\u0644"], [126604, 1, "\u0645"], [126605, 1, "\u0646"], [126606, 1, "\u0633"], [126607, 1, "\u0639"], [126608, 1, "\u0641"], [126609, 1, "\u0635"], [126610, 1, "\u0642"], [126611, 1, "\u0631"], [126612, 1, "\u0634"], [126613, 1, "\u062A"], [126614, 1, "\u062B"], [126615, 1, "\u062E"], [126616, 1, "\u0630"], [126617, 1, "\u0636"], [126618, 1, "\u0638"], [126619, 1, "\u063A"], [[126620, 126624], 3], [126625, 1, "\u0628"], [126626, 1, "\u062C"], [126627, 1, "\u062F"], [126628, 3], [126629, 1, "\u0648"], [126630, 1, "\u0632"], [126631, 1, "\u062D"], [126632, 1, "\u0637"], [126633, 1, "\u064A"], [126634, 3], [126635, 1, "\u0644"], [126636, 1, "\u0645"], [126637, 1, "\u0646"], [126638, 1, "\u0633"], [126639, 1, "\u0639"], [126640, 1, "\u0641"], [126641, 1, "\u0635"], [126642, 1, "\u0642"], [126643, 1, "\u0631"], [126644, 1, "\u0634"], [126645, 1, "\u062A"], [126646, 1, "\u062B"], [126647, 1, "\u062E"], [126648, 1, "\u0630"], [126649, 1, "\u0636"], [126650, 1, "\u0638"], [126651, 1, "\u063A"], [[126652, 126703], 3], [[126704, 126705], 2], [[126706, 126975], 3], [[126976, 127019], 2], [[127020, 127023], 3], [[127024, 127123], 2], [[127124, 127135], 3], [[127136, 127150], 2], [[127151, 127152], 3], [[127153, 127166], 2], [127167, 2], [127168, 3], [[127169, 127183], 2], [127184, 3], [[127185, 127199], 2], [[127200, 127221], 2], [[127222, 127231], 3], [127232, 3], [127233, 1, "0,"], [127234, 1, "1,"], [127235, 1, "2,"], [127236, 1, "3,"], [127237, 1, "4,"], [127238, 1, "5,"], [127239, 1, "6,"], [127240, 1, "7,"], [127241, 1, "8,"], [127242, 1, "9,"], [[127243, 127244], 2], [[127245, 127247], 2], [127248, 1, "(a)"], [127249, 1, "(b)"], [127250, 1, "(c)"], [127251, 1, "(d)"], [127252, 1, "(e)"], [127253, 1, "(f)"], [127254, 1, "(g)"], [127255, 1, "(h)"], [127256, 1, "(i)"], [127257, 1, "(j)"], [127258, 1, "(k)"], [127259, 1, "(l)"], [127260, 1, "(m)"], [127261, 1, "(n)"], [127262, 1, "(o)"], [127263, 1, "(p)"], [127264, 1, "(q)"], [127265, 1, "(r)"], [127266, 1, "(s)"], [127267, 1, "(t)"], [127268, 1, "(u)"], [127269, 1, "(v)"], [127270, 1, "(w)"], [127271, 1, "(x)"], [127272, 1, "(y)"], [127273, 1, "(z)"], [127274, 1, "\u3014s\u3015"], [127275, 1, "c"], [127276, 1, "r"], [127277, 1, "cd"], [127278, 1, "wz"], [127279, 2], [127280, 1, "a"], [127281, 1, "b"], [127282, 1, "c"], [127283, 1, "d"], [127284, 1, "e"], [127285, 1, "f"], [127286, 1, "g"], [127287, 1, "h"], [127288, 1, "i"], [127289, 1, "j"], [127290, 1, "k"], [127291, 1, "l"], [127292, 1, "m"], [127293, 1, "n"], [127294, 1, "o"], [127295, 1, "p"], [127296, 1, "q"], [127297, 1, "r"], [127298, 1, "s"], [127299, 1, "t"], [127300, 1, "u"], [127301, 1, "v"], [127302, 1, "w"], [127303, 1, "x"], [127304, 1, "y"], [127305, 1, "z"], [127306, 1, "hv"], [127307, 1, "mv"], [127308, 1, "sd"], [127309, 1, "ss"], [127310, 1, "ppv"], [127311, 1, "wc"], [[127312, 127318], 2], [127319, 2], [[127320, 127326], 2], [127327, 2], [[127328, 127337], 2], [127338, 1, "mc"], [127339, 1, "md"], [127340, 1, "mr"], [[127341, 127343], 2], [[127344, 127352], 2], [127353, 2], [127354, 2], [[127355, 127356], 2], [[127357, 127358], 2], [127359, 2], [[127360, 127369], 2], [[127370, 127373], 2], [[127374, 127375], 2], [127376, 1, "dj"], [[127377, 127386], 2], [[127387, 127404], 2], [127405, 2], [[127406, 127461], 3], [[127462, 127487], 2], [127488, 1, "\u307B\u304B"], [127489, 1, "\u30B3\u30B3"], [127490, 1, "\u30B5"], [[127491, 127503], 3], [127504, 1, "\u624B"], [127505, 1, "\u5B57"], [127506, 1, "\u53CC"], [127507, 1, "\u30C7"], [127508, 1, "\u4E8C"], [127509, 1, "\u591A"], [127510, 1, "\u89E3"], [127511, 1, "\u5929"], [127512, 1, "\u4EA4"], [127513, 1, "\u6620"], [127514, 1, "\u7121"], [127515, 1, "\u6599"], [127516, 1, "\u524D"], [127517, 1, "\u5F8C"], [127518, 1, "\u518D"], [127519, 1, "\u65B0"], [127520, 1, "\u521D"], [127521, 1, "\u7D42"], [127522, 1, "\u751F"], [127523, 1, "\u8CA9"], [127524, 1, "\u58F0"], [127525, 1, "\u5439"], [127526, 1, "\u6F14"], [127527, 1, "\u6295"], [127528, 1, "\u6355"], [127529, 1, "\u4E00"], [127530, 1, "\u4E09"], [127531, 1, "\u904A"], [127532, 1, "\u5DE6"], [127533, 1, "\u4E2D"], [127534, 1, "\u53F3"], [127535, 1, "\u6307"], [127536, 1, "\u8D70"], [127537, 1, "\u6253"], [127538, 1, "\u7981"], [127539, 1, "\u7A7A"], [127540, 1, "\u5408"], [127541, 1, "\u6E80"], [127542, 1, "\u6709"], [127543, 1, "\u6708"], [127544, 1, "\u7533"], [127545, 1, "\u5272"], [127546, 1, "\u55B6"], [127547, 1, "\u914D"], [[127548, 127551], 3], [127552, 1, "\u3014\u672C\u3015"], [127553, 1, "\u3014\u4E09\u3015"], [127554, 1, "\u3014\u4E8C\u3015"], [127555, 1, "\u3014\u5B89\u3015"], [127556, 1, "\u3014\u70B9\u3015"], [127557, 1, "\u3014\u6253\u3015"], [127558, 1, "\u3014\u76D7\u3015"], [127559, 1, "\u3014\u52DD\u3015"], [127560, 1, "\u3014\u6557\u3015"], [[127561, 127567], 3], [127568, 1, "\u5F97"], [127569, 1, "\u53EF"], [[127570, 127583], 3], [[127584, 127589], 2], [[127590, 127743], 3], [[127744, 127776], 2], [[127777, 127788], 2], [[127789, 127791], 2], [[127792, 127797], 2], [127798, 2], [[127799, 127868], 2], [127869, 2], [[127870, 127871], 2], [[127872, 127891], 2], [[127892, 127903], 2], [[127904, 127940], 2], [127941, 2], [[127942, 127946], 2], [[127947, 127950], 2], [[127951, 127955], 2], [[127956, 127967], 2], [[127968, 127984], 2], [[127985, 127991], 2], [[127992, 127999], 2], [[128e3, 128062], 2], [128063, 2], [128064, 2], [128065, 2], [[128066, 128247], 2], [128248, 2], [[128249, 128252], 2], [[128253, 128254], 2], [128255, 2], [[128256, 128317], 2], [[128318, 128319], 2], [[128320, 128323], 2], [[128324, 128330], 2], [[128331, 128335], 2], [[128336, 128359], 2], [[128360, 128377], 2], [128378, 2], [[128379, 128419], 2], [128420, 2], [[128421, 128506], 2], [[128507, 128511], 2], [128512, 2], [[128513, 128528], 2], [128529, 2], [[128530, 128532], 2], [128533, 2], [128534, 2], [128535, 2], [128536, 2], [128537, 2], [128538, 2], [128539, 2], [[128540, 128542], 2], [128543, 2], [[128544, 128549], 2], [[128550, 128551], 2], [[128552, 128555], 2], [128556, 2], [128557, 2], [[128558, 128559], 2], [[128560, 128563], 2], [128564, 2], [[128565, 128576], 2], [[128577, 128578], 2], [[128579, 128580], 2], [[128581, 128591], 2], [[128592, 128639], 2], [[128640, 128709], 2], [[128710, 128719], 2], [128720, 2], [[128721, 128722], 2], [[128723, 128724], 2], [128725, 2], [[128726, 128727], 2], [[128728, 128731], 3], [128732, 2], [[128733, 128735], 2], [[128736, 128748], 2], [[128749, 128751], 3], [[128752, 128755], 2], [[128756, 128758], 2], [[128759, 128760], 2], [128761, 2], [128762, 2], [[128763, 128764], 2], [[128765, 128767], 3], [[128768, 128883], 2], [[128884, 128886], 2], [[128887, 128890], 3], [[128891, 128895], 2], [[128896, 128980], 2], [[128981, 128984], 2], [128985, 2], [[128986, 128991], 3], [[128992, 129003], 2], [[129004, 129007], 3], [129008, 2], [[129009, 129023], 3], [[129024, 129035], 2], [[129036, 129039], 3], [[129040, 129095], 2], [[129096, 129103], 3], [[129104, 129113], 2], [[129114, 129119], 3], [[129120, 129159], 2], [[129160, 129167], 3], [[129168, 129197], 2], [[129198, 129199], 3], [[129200, 129201], 2], [[129202, 129211], 2], [[129212, 129215], 3], [[129216, 129217], 2], [[129218, 129279], 3], [[129280, 129291], 2], [129292, 2], [[129293, 129295], 2], [[129296, 129304], 2], [[129305, 129310], 2], [129311, 2], [[129312, 129319], 2], [[129320, 129327], 2], [129328, 2], [[129329, 129330], 2], [[129331, 129342], 2], [129343, 2], [[129344, 129355], 2], [129356, 2], [[129357, 129359], 2], [[129360, 129374], 2], [[129375, 129387], 2], [[129388, 129392], 2], [129393, 2], [129394, 2], [[129395, 129398], 2], [[129399, 129400], 2], [129401, 2], [129402, 2], [129403, 2], [[129404, 129407], 2], [[129408, 129412], 2], [[129413, 129425], 2], [[129426, 129431], 2], [[129432, 129442], 2], [[129443, 129444], 2], [[129445, 129450], 2], [[129451, 129453], 2], [[129454, 129455], 2], [[129456, 129465], 2], [[129466, 129471], 2], [129472, 2], [[129473, 129474], 2], [[129475, 129482], 2], [129483, 2], [129484, 2], [[129485, 129487], 2], [[129488, 129510], 2], [[129511, 129535], 2], [[129536, 129619], 2], [[129620, 129631], 3], [[129632, 129645], 2], [[129646, 129647], 3], [[129648, 129651], 2], [129652, 2], [[129653, 129655], 2], [[129656, 129658], 2], [[129659, 129660], 2], [[129661, 129663], 3], [[129664, 129666], 2], [[129667, 129670], 2], [[129671, 129672], 2], [129673, 2], [[129674, 129678], 3], [129679, 2], [[129680, 129685], 2], [[129686, 129704], 2], [[129705, 129708], 2], [[129709, 129711], 2], [[129712, 129718], 2], [[129719, 129722], 2], [[129723, 129725], 2], [129726, 2], [129727, 2], [[129728, 129730], 2], [[129731, 129733], 2], [129734, 2], [[129735, 129741], 3], [[129742, 129743], 2], [[129744, 129750], 2], [[129751, 129753], 2], [[129754, 129755], 2], [129756, 2], [[129757, 129758], 3], [129759, 2], [[129760, 129767], 2], [129768, 2], [129769, 2], [[129770, 129775], 3], [[129776, 129782], 2], [[129783, 129784], 2], [[129785, 129791], 3], [[129792, 129938], 2], [129939, 3], [[129940, 129994], 2], [[129995, 130031], 2], [130032, 1, "0"], [130033, 1, "1"], [130034, 1, "2"], [130035, 1, "3"], [130036, 1, "4"], [130037, 1, "5"], [130038, 1, "6"], [130039, 1, "7"], [130040, 1, "8"], [130041, 1, "9"], [[130042, 131069], 3], [[131070, 131071], 3], [[131072, 173782], 2], [[173783, 173789], 2], [[173790, 173791], 2], [[173792, 173823], 3], [[173824, 177972], 2], [[177973, 177976], 2], [177977, 2], [[177978, 177983], 3], [[177984, 178205], 2], [[178206, 178207], 3], [[178208, 183969], 2], [[183970, 183983], 3], [[183984, 191456], 2], [[191457, 191471], 3], [[191472, 192093], 2], [[192094, 194559], 3], [194560, 1, "\u4E3D"], [194561, 1, "\u4E38"], [194562, 1, "\u4E41"], [194563, 1, "\u{20122}"], [194564, 1, "\u4F60"], [194565, 1, "\u4FAE"], [194566, 1, "\u4FBB"], [194567, 1, "\u5002"], [194568, 1, "\u507A"], [194569, 1, "\u5099"], [194570, 1, "\u50E7"], [194571, 1, "\u50CF"], [194572, 1, "\u349E"], [194573, 1, "\u{2063A}"], [194574, 1, "\u514D"], [194575, 1, "\u5154"], [194576, 1, "\u5164"], [194577, 1, "\u5177"], [194578, 1, "\u{2051C}"], [194579, 1, "\u34B9"], [194580, 1, "\u5167"], [194581, 1, "\u518D"], [194582, 1, "\u{2054B}"], [194583, 1, "\u5197"], [194584, 1, "\u51A4"], [194585, 1, "\u4ECC"], [194586, 1, "\u51AC"], [194587, 1, "\u51B5"], [194588, 1, "\u{291DF}"], [194589, 1, "\u51F5"], [194590, 1, "\u5203"], [194591, 1, "\u34DF"], [194592, 1, "\u523B"], [194593, 1, "\u5246"], [194594, 1, "\u5272"], [194595, 1, "\u5277"], [194596, 1, "\u3515"], [194597, 1, "\u52C7"], [194598, 1, "\u52C9"], [194599, 1, "\u52E4"], [194600, 1, "\u52FA"], [194601, 1, "\u5305"], [194602, 1, "\u5306"], [194603, 1, "\u5317"], [194604, 1, "\u5349"], [194605, 1, "\u5351"], [194606, 1, "\u535A"], [194607, 1, "\u5373"], [194608, 1, "\u537D"], [[194609, 194611], 1, "\u537F"], [194612, 1, "\u{20A2C}"], [194613, 1, "\u7070"], [194614, 1, "\u53CA"], [194615, 1, "\u53DF"], [194616, 1, "\u{20B63}"], [194617, 1, "\u53EB"], [194618, 1, "\u53F1"], [194619, 1, "\u5406"], [194620, 1, "\u549E"], [194621, 1, "\u5438"], [194622, 1, "\u5448"], [194623, 1, "\u5468"], [194624, 1, "\u54A2"], [194625, 1, "\u54F6"], [194626, 1, "\u5510"], [194627, 1, "\u5553"], [194628, 1, "\u5563"], [[194629, 194630], 1, "\u5584"], [194631, 1, "\u5599"], [194632, 1, "\u55AB"], [194633, 1, "\u55B3"], [194634, 1, "\u55C2"], [194635, 1, "\u5716"], [194636, 1, "\u5606"], [194637, 1, "\u5717"], [194638, 1, "\u5651"], [194639, 1, "\u5674"], [194640, 1, "\u5207"], [194641, 1, "\u58EE"], [194642, 1, "\u57CE"], [194643, 1, "\u57F4"], [194644, 1, "\u580D"], [194645, 1, "\u578B"], [194646, 1, "\u5832"], [194647, 1, "\u5831"], [194648, 1, "\u58AC"], [194649, 1, "\u{214E4}"], [194650, 1, "\u58F2"], [194651, 1, "\u58F7"], [194652, 1, "\u5906"], [194653, 1, "\u591A"], [194654, 1, "\u5922"], [194655, 1, "\u5962"], [194656, 1, "\u{216A8}"], [194657, 1, "\u{216EA}"], [194658, 1, "\u59EC"], [194659, 1, "\u5A1B"], [194660, 1, "\u5A27"], [194661, 1, "\u59D8"], [194662, 1, "\u5A66"], [194663, 1, "\u36EE"], [194664, 1, "\u36FC"], [194665, 1, "\u5B08"], [[194666, 194667], 1, "\u5B3E"], [194668, 1, "\u{219C8}"], [194669, 1, "\u5BC3"], [194670, 1, "\u5BD8"], [194671, 1, "\u5BE7"], [194672, 1, "\u5BF3"], [194673, 1, "\u{21B18}"], [194674, 1, "\u5BFF"], [194675, 1, "\u5C06"], [194676, 1, "\u5F53"], [194677, 1, "\u5C22"], [194678, 1, "\u3781"], [194679, 1, "\u5C60"], [194680, 1, "\u5C6E"], [194681, 1, "\u5CC0"], [194682, 1, "\u5C8D"], [194683, 1, "\u{21DE4}"], [194684, 1, "\u5D43"], [194685, 1, "\u{21DE6}"], [194686, 1, "\u5D6E"], [194687, 1, "\u5D6B"], [194688, 1, "\u5D7C"], [194689, 1, "\u5DE1"], [194690, 1, "\u5DE2"], [194691, 1, "\u382F"], [194692, 1, "\u5DFD"], [194693, 1, "\u5E28"], [194694, 1, "\u5E3D"], [194695, 1, "\u5E69"], [194696, 1, "\u3862"], [194697, 1, "\u{22183}"], [194698, 1, "\u387C"], [194699, 1, "\u5EB0"], [194700, 1, "\u5EB3"], [194701, 1, "\u5EB6"], [194702, 1, "\u5ECA"], [194703, 1, "\u{2A392}"], [194704, 1, "\u5EFE"], [[194705, 194706], 1, "\u{22331}"], [194707, 1, "\u8201"], [[194708, 194709], 1, "\u5F22"], [194710, 1, "\u38C7"], [194711, 1, "\u{232B8}"], [194712, 1, "\u{261DA}"], [194713, 1, "\u5F62"], [194714, 1, "\u5F6B"], [194715, 1, "\u38E3"], [194716, 1, "\u5F9A"], [194717, 1, "\u5FCD"], [194718, 1, "\u5FD7"], [194719, 1, "\u5FF9"], [194720, 1, "\u6081"], [194721, 1, "\u393A"], [194722, 1, "\u391C"], [194723, 1, "\u6094"], [194724, 1, "\u{226D4}"], [194725, 1, "\u60C7"], [194726, 1, "\u6148"], [194727, 1, "\u614C"], [194728, 1, "\u614E"], [194729, 1, "\u614C"], [194730, 1, "\u617A"], [194731, 1, "\u618E"], [194732, 1, "\u61B2"], [194733, 1, "\u61A4"], [194734, 1, "\u61AF"], [194735, 1, "\u61DE"], [194736, 1, "\u61F2"], [194737, 1, "\u61F6"], [194738, 1, "\u6210"], [194739, 1, "\u621B"], [194740, 1, "\u625D"], [194741, 1, "\u62B1"], [194742, 1, "\u62D4"], [194743, 1, "\u6350"], [194744, 1, "\u{22B0C}"], [194745, 1, "\u633D"], [194746, 1, "\u62FC"], [194747, 1, "\u6368"], [194748, 1, "\u6383"], [194749, 1, "\u63E4"], [194750, 1, "\u{22BF1}"], [194751, 1, "\u6422"], [194752, 1, "\u63C5"], [194753, 1, "\u63A9"], [194754, 1, "\u3A2E"], [194755, 1, "\u6469"], [194756, 1, "\u647E"], [194757, 1, "\u649D"], [194758, 1, "\u6477"], [194759, 1, "\u3A6C"], [194760, 1, "\u654F"], [194761, 1, "\u656C"], [194762, 1, "\u{2300A}"], [194763, 1, "\u65E3"], [194764, 1, "\u66F8"], [194765, 1, "\u6649"], [194766, 1, "\u3B19"], [194767, 1, "\u6691"], [194768, 1, "\u3B08"], [194769, 1, "\u3AE4"], [194770, 1, "\u5192"], [194771, 1, "\u5195"], [194772, 1, "\u6700"], [194773, 1, "\u669C"], [194774, 1, "\u80AD"], [194775, 1, "\u43D9"], [194776, 1, "\u6717"], [194777, 1, "\u671B"], [194778, 1, "\u6721"], [194779, 1, "\u675E"], [194780, 1, "\u6753"], [194781, 1, "\u{233C3}"], [194782, 1, "\u3B49"], [194783, 1, "\u67FA"], [194784, 1, "\u6785"], [194785, 1, "\u6852"], [194786, 1, "\u6885"], [194787, 1, "\u{2346D}"], [194788, 1, "\u688E"], [194789, 1, "\u681F"], [194790, 1, "\u6914"], [194791, 1, "\u3B9D"], [194792, 1, "\u6942"], [194793, 1, "\u69A3"], [194794, 1, "\u69EA"], [194795, 1, "\u6AA8"], [194796, 1, "\u{236A3}"], [194797, 1, "\u6ADB"], [194798, 1, "\u3C18"], [194799, 1, "\u6B21"], [194800, 1, "\u{238A7}"], [194801, 1, "\u6B54"], [194802, 1, "\u3C4E"], [194803, 1, "\u6B72"], [194804, 1, "\u6B9F"], [194805, 1, "\u6BBA"], [194806, 1, "\u6BBB"], [194807, 1, "\u{23A8D}"], [194808, 1, "\u{21D0B}"], [194809, 1, "\u{23AFA}"], [194810, 1, "\u6C4E"], [194811, 1, "\u{23CBC}"], [194812, 1, "\u6CBF"], [194813, 1, "\u6CCD"], [194814, 1, "\u6C67"], [194815, 1, "\u6D16"], [194816, 1, "\u6D3E"], [194817, 1, "\u6D77"], [194818, 1, "\u6D41"], [194819, 1, "\u6D69"], [194820, 1, "\u6D78"], [194821, 1, "\u6D85"], [194822, 1, "\u{23D1E}"], [194823, 1, "\u6D34"], [194824, 1, "\u6E2F"], [194825, 1, "\u6E6E"], [194826, 1, "\u3D33"], [194827, 1, "\u6ECB"], [194828, 1, "\u6EC7"], [194829, 1, "\u{23ED1}"], [194830, 1, "\u6DF9"], [194831, 1, "\u6F6E"], [194832, 1, "\u{23F5E}"], [194833, 1, "\u{23F8E}"], [194834, 1, "\u6FC6"], [194835, 1, "\u7039"], [194836, 1, "\u701E"], [194837, 1, "\u701B"], [194838, 1, "\u3D96"], [194839, 1, "\u704A"], [194840, 1, "\u707D"], [194841, 1, "\u7077"], [194842, 1, "\u70AD"], [194843, 1, "\u{20525}"], [194844, 1, "\u7145"], [194845, 1, "\u{24263}"], [194846, 1, "\u719C"], [194847, 1, "\u{243AB}"], [194848, 1, "\u7228"], [194849, 1, "\u7235"], [194850, 1, "\u7250"], [194851, 1, "\u{24608}"], [194852, 1, "\u7280"], [194853, 1, "\u7295"], [194854, 1, "\u{24735}"], [194855, 1, "\u{24814}"], [194856, 1, "\u737A"], [194857, 1, "\u738B"], [194858, 1, "\u3EAC"], [194859, 1, "\u73A5"], [[194860, 194861], 1, "\u3EB8"], [194862, 1, "\u7447"], [194863, 1, "\u745C"], [194864, 1, "\u7471"], [194865, 1, "\u7485"], [194866, 1, "\u74CA"], [194867, 1, "\u3F1B"], [194868, 1, "\u7524"], [194869, 1, "\u{24C36}"], [194870, 1, "\u753E"], [194871, 1, "\u{24C92}"], [194872, 1, "\u7570"], [194873, 1, "\u{2219F}"], [194874, 1, "\u7610"], [194875, 1, "\u{24FA1}"], [194876, 1, "\u{24FB8}"], [194877, 1, "\u{25044}"], [194878, 1, "\u3FFC"], [194879, 1, "\u4008"], [194880, 1, "\u76F4"], [194881, 1, "\u{250F3}"], [194882, 1, "\u{250F2}"], [194883, 1, "\u{25119}"], [194884, 1, "\u{25133}"], [194885, 1, "\u771E"], [[194886, 194887], 1, "\u771F"], [194888, 1, "\u774A"], [194889, 1, "\u4039"], [194890, 1, "\u778B"], [194891, 1, "\u4046"], [194892, 1, "\u4096"], [194893, 1, "\u{2541D}"], [194894, 1, "\u784E"], [194895, 1, "\u788C"], [194896, 1, "\u78CC"], [194897, 1, "\u40E3"], [194898, 1, "\u{25626}"], [194899, 1, "\u7956"], [194900, 1, "\u{2569A}"], [194901, 1, "\u{256C5}"], [194902, 1, "\u798F"], [194903, 1, "\u79EB"], [194904, 1, "\u412F"], [194905, 1, "\u7A40"], [194906, 1, "\u7A4A"], [194907, 1, "\u7A4F"], [194908, 1, "\u{2597C}"], [[194909, 194910], 1, "\u{25AA7}"], [194911, 1, "\u7AEE"], [194912, 1, "\u4202"], [194913, 1, "\u{25BAB}"], [194914, 1, "\u7BC6"], [194915, 1, "\u7BC9"], [194916, 1, "\u4227"], [194917, 1, "\u{25C80}"], [194918, 1, "\u7CD2"], [194919, 1, "\u42A0"], [194920, 1, "\u7CE8"], [194921, 1, "\u7CE3"], [194922, 1, "\u7D00"], [194923, 1, "\u{25F86}"], [194924, 1, "\u7D63"], [194925, 1, "\u4301"], [194926, 1, "\u7DC7"], [194927, 1, "\u7E02"], [194928, 1, "\u7E45"], [194929, 1, "\u4334"], [194930, 1, "\u{26228}"], [194931, 1, "\u{26247}"], [194932, 1, "\u4359"], [194933, 1, "\u{262D9}"], [194934, 1, "\u7F7A"], [194935, 1, "\u{2633E}"], [194936, 1, "\u7F95"], [194937, 1, "\u7FFA"], [194938, 1, "\u8005"], [194939, 1, "\u{264DA}"], [194940, 1, "\u{26523}"], [194941, 1, "\u8060"], [194942, 1, "\u{265A8}"], [194943, 1, "\u8070"], [194944, 1, "\u{2335F}"], [194945, 1, "\u43D5"], [194946, 1, "\u80B2"], [194947, 1, "\u8103"], [194948, 1, "\u440B"], [194949, 1, "\u813E"], [194950, 1, "\u5AB5"], [194951, 1, "\u{267A7}"], [194952, 1, "\u{267B5}"], [194953, 1, "\u{23393}"], [194954, 1, "\u{2339C}"], [194955, 1, "\u8201"], [194956, 1, "\u8204"], [194957, 1, "\u8F9E"], [194958, 1, "\u446B"], [194959, 1, "\u8291"], [194960, 1, "\u828B"], [194961, 1, "\u829D"], [194962, 1, "\u52B3"], [194963, 1, "\u82B1"], [194964, 1, "\u82B3"], [194965, 1, "\u82BD"], [194966, 1, "\u82E6"], [194967, 1, "\u{26B3C}"], [194968, 1, "\u82E5"], [194969, 1, "\u831D"], [194970, 1, "\u8363"], [194971, 1, "\u83AD"], [194972, 1, "\u8323"], [194973, 1, "\u83BD"], [194974, 1, "\u83E7"], [194975, 1, "\u8457"], [194976, 1, "\u8353"], [194977, 1, "\u83CA"], [194978, 1, "\u83CC"], [194979, 1, "\u83DC"], [194980, 1, "\u{26C36}"], [194981, 1, "\u{26D6B}"], [194982, 1, "\u{26CD5}"], [194983, 1, "\u452B"], [194984, 1, "\u84F1"], [194985, 1, "\u84F3"], [194986, 1, "\u8516"], [194987, 1, "\u{273CA}"], [194988, 1, "\u8564"], [194989, 1, "\u{26F2C}"], [194990, 1, "\u455D"], [194991, 1, "\u4561"], [194992, 1, "\u{26FB1}"], [194993, 1, "\u{270D2}"], [194994, 1, "\u456B"], [194995, 1, "\u8650"], [194996, 1, "\u865C"], [194997, 1, "\u8667"], [194998, 1, "\u8669"], [194999, 1, "\u86A9"], [195e3, 1, "\u8688"], [195001, 1, "\u870E"], [195002, 1, "\u86E2"], [195003, 1, "\u8779"], [195004, 1, "\u8728"], [195005, 1, "\u876B"], [195006, 1, "\u8786"], [195007, 1, "\u45D7"], [195008, 1, "\u87E1"], [195009, 1, "\u8801"], [195010, 1, "\u45F9"], [195011, 1, "\u8860"], [195012, 1, "\u8863"], [195013, 1, "\u{27667}"], [195014, 1, "\u88D7"], [195015, 1, "\u88DE"], [195016, 1, "\u4635"], [195017, 1, "\u88FA"], [195018, 1, "\u34BB"], [195019, 1, "\u{278AE}"], [195020, 1, "\u{27966}"], [195021, 1, "\u46BE"], [195022, 1, "\u46C7"], [195023, 1, "\u8AA0"], [195024, 1, "\u8AED"], [195025, 1, "\u8B8A"], [195026, 1, "\u8C55"], [195027, 1, "\u{27CA8}"], [195028, 1, "\u8CAB"], [195029, 1, "\u8CC1"], [195030, 1, "\u8D1B"], [195031, 1, "\u8D77"], [195032, 1, "\u{27F2F}"], [195033, 1, "\u{20804}"], [195034, 1, "\u8DCB"], [195035, 1, "\u8DBC"], [195036, 1, "\u8DF0"], [195037, 1, "\u{208DE}"], [195038, 1, "\u8ED4"], [195039, 1, "\u8F38"], [195040, 1, "\u{285D2}"], [195041, 1, "\u{285ED}"], [195042, 1, "\u9094"], [195043, 1, "\u90F1"], [195044, 1, "\u9111"], [195045, 1, "\u{2872E}"], [195046, 1, "\u911B"], [195047, 1, "\u9238"], [195048, 1, "\u92D7"], [195049, 1, "\u92D8"], [195050, 1, "\u927C"], [195051, 1, "\u93F9"], [195052, 1, "\u9415"], [195053, 1, "\u{28BFA}"], [195054, 1, "\u958B"], [195055, 1, "\u4995"], [195056, 1, "\u95B7"], [195057, 1, "\u{28D77}"], [195058, 1, "\u49E6"], [195059, 1, "\u96C3"], [195060, 1, "\u5DB2"], [195061, 1, "\u9723"], [195062, 1, "\u{29145}"], [195063, 1, "\u{2921A}"], [195064, 1, "\u4A6E"], [195065, 1, "\u4A76"], [195066, 1, "\u97E0"], [195067, 1, "\u{2940A}"], [195068, 1, "\u4AB2"], [195069, 1, "\u{29496}"], [[195070, 195071], 1, "\u980B"], [195072, 1, "\u9829"], [195073, 1, "\u{295B6}"], [195074, 1, "\u98E2"], [195075, 1, "\u4B33"], [195076, 1, "\u9929"], [195077, 1, "\u99A7"], [195078, 1, "\u99C2"], [195079, 1, "\u99FE"], [195080, 1, "\u4BCE"], [195081, 1, "\u{29B30}"], [195082, 1, "\u9B12"], [195083, 1, "\u9C40"], [195084, 1, "\u9CFD"], [195085, 1, "\u4CCE"], [195086, 1, "\u4CED"], [195087, 1, "\u9D67"], [195088, 1, "\u{2A0CE}"], [195089, 1, "\u4CF8"], [195090, 1, "\u{2A105}"], [195091, 1, "\u{2A20E}"], [195092, 1, "\u{2A291}"], [195093, 1, "\u9EBB"], [195094, 1, "\u4D56"], [195095, 1, "\u9EF9"], [195096, 1, "\u9EFE"], [195097, 1, "\u9F05"], [195098, 1, "\u9F0F"], [195099, 1, "\u9F16"], [195100, 1, "\u9F3B"], [195101, 1, "\u{2A600}"], [[195102, 196605], 3], [[196606, 196607], 3], [[196608, 201546], 2], [[201547, 201551], 3], [[201552, 205743], 2], [[205744, 262141], 3], [[262142, 262143], 3], [[262144, 327677], 3], [[327678, 327679], 3], [[327680, 393213], 3], [[393214, 393215], 3], [[393216, 458749], 3], [[458750, 458751], 3], [[458752, 524285], 3], [[524286, 524287], 3], [[524288, 589821], 3], [[589822, 589823], 3], [[589824, 655357], 3], [[655358, 655359], 3], [[655360, 720893], 3], [[720894, 720895], 3], [[720896, 786429], 3], [[786430, 786431], 3], [[786432, 851965], 3], [[851966, 851967], 3], [[851968, 917501], 3], [[917502, 917503], 3], [917504, 3], [917505, 3], [[917506, 917535], 3], [[917536, 917631], 3], [[917632, 917759], 3], [[917760, 917999], 7], [[918e3, 983037], 3], [[983038, 983039], 3], [[983040, 1048573], 3], [[1048574, 1048575], 3], [[1048576, 1114109], 3], [[1114110, 1114111], 3]];
  }
});

// vendor/Spyglass/node_modules/.pnpm/tr46@5.1.1/node_modules/tr46/lib/statusMapping.js
var require_statusMapping = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/tr46@5.1.1/node_modules/tr46/lib/statusMapping.js"(exports2, module2) {
    "use strict";
    module2.exports.STATUS_MAPPING = {
      mapped: 1,
      valid: 2,
      disallowed: 3,
      deviation: 6,
      ignored: 7
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/tr46@5.1.1/node_modules/tr46/index.js
var require_tr46 = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/tr46@5.1.1/node_modules/tr46/index.js"(exports2, module2) {
    "use strict";
    var punycode = require_punycode();
    var regexes = require_regexes();
    var mappingTable = require_mappingTable();
    var { STATUS_MAPPING } = require_statusMapping();
    function containsNonASCII(str) {
      return /[^\x00-\x7F]/u.test(str);
    }
    function findStatus(val) {
      let start = 0;
      let end = mappingTable.length - 1;
      while (start <= end) {
        const mid = Math.floor((start + end) / 2);
        const target = mappingTable[mid];
        const min = Array.isArray(target[0]) ? target[0][0] : target[0];
        const max = Array.isArray(target[0]) ? target[0][1] : target[0];
        if (min <= val && max >= val) {
          return target.slice(1);
        } else if (min > val) {
          end = mid - 1;
        } else {
          start = mid + 1;
        }
      }
      return null;
    }
    function mapChars(domainName, { transitionalProcessing }) {
      let processed = "";
      for (const ch of domainName) {
        const [status, mapping] = findStatus(ch.codePointAt(0));
        switch (status) {
          case STATUS_MAPPING.disallowed:
            processed += ch;
            break;
          case STATUS_MAPPING.ignored:
            break;
          case STATUS_MAPPING.mapped:
            if (transitionalProcessing && ch === "\u1E9E") {
              processed += "ss";
            } else {
              processed += mapping;
            }
            break;
          case STATUS_MAPPING.deviation:
            if (transitionalProcessing) {
              processed += mapping;
            } else {
              processed += ch;
            }
            break;
          case STATUS_MAPPING.valid:
            processed += ch;
            break;
        }
      }
      return processed;
    }
    function validateLabel(label, {
      checkHyphens,
      checkBidi,
      checkJoiners,
      transitionalProcessing,
      useSTD3ASCIIRules,
      isBidi
    }) {
      if (label.length === 0) {
        return true;
      }
      if (label.normalize("NFC") !== label) {
        return false;
      }
      const codePoints = Array.from(label);
      if (checkHyphens) {
        if (codePoints[2] === "-" && codePoints[3] === "-" || (label.startsWith("-") || label.endsWith("-"))) {
          return false;
        }
      }
      if (!checkHyphens) {
        if (label.startsWith("xn--")) {
          return false;
        }
      }
      if (label.includes(".")) {
        return false;
      }
      if (regexes.combiningMarks.test(codePoints[0])) {
        return false;
      }
      for (const ch of codePoints) {
        const codePoint = ch.codePointAt(0);
        const [status] = findStatus(codePoint);
        if (transitionalProcessing) {
          if (status !== STATUS_MAPPING.valid) {
            return false;
          }
        } else if (status !== STATUS_MAPPING.valid && status !== STATUS_MAPPING.deviation) {
          return false;
        }
        if (useSTD3ASCIIRules && codePoint <= 127) {
          if (!/^(?:[a-z]|[0-9]|-)$/u.test(ch)) {
            return false;
          }
        }
      }
      if (checkJoiners) {
        let last = 0;
        for (const [i, ch] of codePoints.entries()) {
          if (ch === "\u200C" || ch === "\u200D") {
            if (i > 0) {
              if (regexes.combiningClassVirama.test(codePoints[i - 1])) {
                continue;
              }
              if (ch === "\u200C") {
                const next = codePoints.indexOf("\u200C", i + 1);
                const test = next < 0 ? codePoints.slice(last) : codePoints.slice(last, next);
                if (regexes.validZWNJ.test(test.join(""))) {
                  last = i + 1;
                  continue;
                }
              }
            }
            return false;
          }
        }
      }
      if (checkBidi && isBidi) {
        let rtl;
        if (regexes.bidiS1LTR.test(codePoints[0])) {
          rtl = false;
        } else if (regexes.bidiS1RTL.test(codePoints[0])) {
          rtl = true;
        } else {
          return false;
        }
        if (rtl) {
          if (!regexes.bidiS2.test(label) || !regexes.bidiS3.test(label) || regexes.bidiS4EN.test(label) && regexes.bidiS4AN.test(label)) {
            return false;
          }
        } else if (!regexes.bidiS5.test(label) || !regexes.bidiS6.test(label)) {
          return false;
        }
      }
      return true;
    }
    function isBidiDomain(labels) {
      const domain = labels.map((label) => {
        if (label.startsWith("xn--")) {
          try {
            return punycode.decode(label.substring(4));
          } catch {
            return "";
          }
        }
        return label;
      }).join(".");
      return regexes.bidiDomain.test(domain);
    }
    function processing(domainName, options) {
      let string5 = mapChars(domainName, options);
      string5 = string5.normalize("NFC");
      const labels = string5.split(".");
      const isBidi = isBidiDomain(labels);
      let error4 = false;
      for (const [i, origLabel] of labels.entries()) {
        let label = origLabel;
        let transitionalProcessingForThisLabel = options.transitionalProcessing;
        if (label.startsWith("xn--")) {
          if (containsNonASCII(label)) {
            error4 = true;
            continue;
          }
          try {
            label = punycode.decode(label.substring(4));
          } catch {
            if (!options.ignoreInvalidPunycode) {
              error4 = true;
              continue;
            }
          }
          labels[i] = label;
          if (label === "" || !containsNonASCII(label)) {
            error4 = true;
          }
          transitionalProcessingForThisLabel = false;
        }
        if (error4) {
          continue;
        }
        const validation = validateLabel(label, {
          ...options,
          transitionalProcessing: transitionalProcessingForThisLabel,
          isBidi
        });
        if (!validation) {
          error4 = true;
        }
      }
      return {
        string: labels.join("."),
        error: error4
      };
    }
    function toASCII(domainName, {
      checkHyphens = false,
      checkBidi = false,
      checkJoiners = false,
      useSTD3ASCIIRules = false,
      verifyDNSLength = false,
      transitionalProcessing = false,
      ignoreInvalidPunycode = false
    } = {}) {
      const result = processing(domainName, {
        checkHyphens,
        checkBidi,
        checkJoiners,
        useSTD3ASCIIRules,
        transitionalProcessing,
        ignoreInvalidPunycode
      });
      let labels = result.string.split(".");
      labels = labels.map((l) => {
        if (containsNonASCII(l)) {
          try {
            return `xn--${punycode.encode(l)}`;
          } catch {
            result.error = true;
          }
        }
        return l;
      });
      if (verifyDNSLength) {
        const total = labels.join(".").length;
        if (total > 253 || total === 0) {
          result.error = true;
        }
        for (let i = 0; i < labels.length; ++i) {
          if (labels[i].length > 63 || labels[i].length === 0) {
            result.error = true;
            break;
          }
        }
      }
      if (result.error) {
        return null;
      }
      return labels.join(".");
    }
    function toUnicode(domainName, {
      checkHyphens = false,
      checkBidi = false,
      checkJoiners = false,
      useSTD3ASCIIRules = false,
      transitionalProcessing = false,
      ignoreInvalidPunycode = false
    } = {}) {
      const result = processing(domainName, {
        checkHyphens,
        checkBidi,
        checkJoiners,
        useSTD3ASCIIRules,
        transitionalProcessing,
        ignoreInvalidPunycode
      });
      return {
        domain: result.string,
        error: result.error
      };
    }
    module2.exports = {
      toASCII,
      toUnicode
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/infra.js
var require_infra = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/infra.js"(exports2, module2) {
    "use strict";
    function isASCIIDigit(c) {
      return c >= 48 && c <= 57;
    }
    function isASCIIAlpha(c) {
      return c >= 65 && c <= 90 || c >= 97 && c <= 122;
    }
    function isASCIIAlphanumeric(c) {
      return isASCIIAlpha(c) || isASCIIDigit(c);
    }
    function isASCIIHex(c) {
      return isASCIIDigit(c) || c >= 65 && c <= 70 || c >= 97 && c <= 102;
    }
    module2.exports = {
      isASCIIDigit,
      isASCIIAlpha,
      isASCIIAlphanumeric,
      isASCIIHex
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/encoding.js
var require_encoding = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/encoding.js"(exports2, module2) {
    "use strict";
    var utf8Encoder = new TextEncoder();
    var utf8Decoder = new TextDecoder("utf-8", { ignoreBOM: true });
    function utf8Encode(string5) {
      return utf8Encoder.encode(string5);
    }
    function utf8DecodeWithoutBOM(bytes) {
      return utf8Decoder.decode(bytes);
    }
    module2.exports = {
      utf8Encode,
      utf8DecodeWithoutBOM
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/percent-encoding.js
var require_percent_encoding = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/percent-encoding.js"(exports2, module2) {
    "use strict";
    var { isASCIIHex } = require_infra();
    var { utf8Encode } = require_encoding();
    function p(char) {
      return char.codePointAt(0);
    }
    function percentEncode(c) {
      let hex = c.toString(16).toUpperCase();
      if (hex.length === 1) {
        hex = `0${hex}`;
      }
      return `%${hex}`;
    }
    function percentDecodeBytes(input) {
      const output = new Uint8Array(input.byteLength);
      let outputIndex = 0;
      for (let i = 0; i < input.byteLength; ++i) {
        const byte = input[i];
        if (byte !== 37) {
          output[outputIndex++] = byte;
        } else if (byte === 37 && (!isASCIIHex(input[i + 1]) || !isASCIIHex(input[i + 2]))) {
          output[outputIndex++] = byte;
        } else {
          const bytePoint = parseInt(String.fromCodePoint(input[i + 1], input[i + 2]), 16);
          output[outputIndex++] = bytePoint;
          i += 2;
        }
      }
      return output.slice(0, outputIndex);
    }
    function percentDecodeString(input) {
      const bytes = utf8Encode(input);
      return percentDecodeBytes(bytes);
    }
    function isC0ControlPercentEncode(c) {
      return c <= 31 || c > 126;
    }
    var extraFragmentPercentEncodeSet = /* @__PURE__ */ new Set([p(" "), p('"'), p("<"), p(">"), p("`")]);
    function isFragmentPercentEncode(c) {
      return isC0ControlPercentEncode(c) || extraFragmentPercentEncodeSet.has(c);
    }
    var extraQueryPercentEncodeSet = /* @__PURE__ */ new Set([p(" "), p('"'), p("#"), p("<"), p(">")]);
    function isQueryPercentEncode(c) {
      return isC0ControlPercentEncode(c) || extraQueryPercentEncodeSet.has(c);
    }
    function isSpecialQueryPercentEncode(c) {
      return isQueryPercentEncode(c) || c === p("'");
    }
    var extraPathPercentEncodeSet = /* @__PURE__ */ new Set([p("?"), p("`"), p("{"), p("}"), p("^")]);
    function isPathPercentEncode(c) {
      return isQueryPercentEncode(c) || extraPathPercentEncodeSet.has(c);
    }
    var extraUserinfoPercentEncodeSet = /* @__PURE__ */ new Set([p("/"), p(":"), p(";"), p("="), p("@"), p("["), p("\\"), p("]"), p("|")]);
    function isUserinfoPercentEncode(c) {
      return isPathPercentEncode(c) || extraUserinfoPercentEncodeSet.has(c);
    }
    var extraComponentPercentEncodeSet = /* @__PURE__ */ new Set([p("$"), p("%"), p("&"), p("+"), p(",")]);
    function isComponentPercentEncode(c) {
      return isUserinfoPercentEncode(c) || extraComponentPercentEncodeSet.has(c);
    }
    var extraURLEncodedPercentEncodeSet = /* @__PURE__ */ new Set([p("!"), p("'"), p("("), p(")"), p("~")]);
    function isURLEncodedPercentEncode(c) {
      return isComponentPercentEncode(c) || extraURLEncodedPercentEncodeSet.has(c);
    }
    function utf8PercentEncodeCodePointInternal(codePoint, percentEncodePredicate) {
      const bytes = utf8Encode(codePoint);
      let output = "";
      for (const byte of bytes) {
        if (!percentEncodePredicate(byte)) {
          output += String.fromCharCode(byte);
        } else {
          output += percentEncode(byte);
        }
      }
      return output;
    }
    function utf8PercentEncodeCodePoint(codePoint, percentEncodePredicate) {
      return utf8PercentEncodeCodePointInternal(String.fromCodePoint(codePoint), percentEncodePredicate);
    }
    function utf8PercentEncodeString(input, percentEncodePredicate, spaceAsPlus = false) {
      let output = "";
      for (const codePoint of input) {
        if (spaceAsPlus && codePoint === " ") {
          output += "+";
        } else {
          output += utf8PercentEncodeCodePointInternal(codePoint, percentEncodePredicate);
        }
      }
      return output;
    }
    module2.exports = {
      isC0ControlPercentEncode,
      isFragmentPercentEncode,
      isQueryPercentEncode,
      isSpecialQueryPercentEncode,
      isPathPercentEncode,
      isUserinfoPercentEncode,
      isURLEncodedPercentEncode,
      percentDecodeString,
      percentDecodeBytes,
      utf8PercentEncodeString,
      utf8PercentEncodeCodePoint
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/url-state-machine.js
var require_url_state_machine = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/url-state-machine.js"(exports2, module2) {
    "use strict";
    var tr46 = require_tr46();
    var infra = require_infra();
    var { utf8DecodeWithoutBOM } = require_encoding();
    var {
      percentDecodeString,
      utf8PercentEncodeCodePoint,
      utf8PercentEncodeString,
      isC0ControlPercentEncode,
      isFragmentPercentEncode,
      isQueryPercentEncode,
      isSpecialQueryPercentEncode,
      isPathPercentEncode,
      isUserinfoPercentEncode
    } = require_percent_encoding();
    function p(char) {
      return char.codePointAt(0);
    }
    var specialSchemes = {
      ftp: 21,
      file: null,
      http: 80,
      https: 443,
      ws: 80,
      wss: 443
    };
    var failure = /* @__PURE__ */ Symbol("failure");
    function countSymbols(str) {
      return [...str].length;
    }
    function at(input, idx) {
      const c = input[idx];
      return isNaN(c) ? void 0 : String.fromCodePoint(c);
    }
    function isSingleDot(buffer) {
      return buffer === "." || buffer.toLowerCase() === "%2e";
    }
    function isDoubleDot(buffer) {
      buffer = buffer.toLowerCase();
      return buffer === ".." || buffer === "%2e." || buffer === ".%2e" || buffer === "%2e%2e";
    }
    function isWindowsDriveLetterCodePoints(cp1, cp2) {
      return infra.isASCIIAlpha(cp1) && (cp2 === p(":") || cp2 === p("|"));
    }
    function isWindowsDriveLetterString(string5) {
      return string5.length === 2 && infra.isASCIIAlpha(string5.codePointAt(0)) && (string5[1] === ":" || string5[1] === "|");
    }
    function isNormalizedWindowsDriveLetterString(string5) {
      return string5.length === 2 && infra.isASCIIAlpha(string5.codePointAt(0)) && string5[1] === ":";
    }
    function containsForbiddenHostCodePoint(string5) {
      return string5.search(/\u0000|\u0009|\u000A|\u000D|\u0020|#|\/|:|<|>|\?|@|\[|\\|\]|\^|\|/u) !== -1;
    }
    function containsForbiddenDomainCodePoint(string5) {
      return containsForbiddenHostCodePoint(string5) || string5.search(/[\u0000-\u001F]|%|\u007F/u) !== -1;
    }
    function isSpecialScheme(scheme) {
      return specialSchemes[scheme] !== void 0;
    }
    function isSpecial(url) {
      return isSpecialScheme(url.scheme);
    }
    function isNotSpecial(url) {
      return !isSpecialScheme(url.scheme);
    }
    function defaultPort(scheme) {
      return specialSchemes[scheme];
    }
    function parseIPv4Number(input) {
      if (input === "") {
        return failure;
      }
      let R = 10;
      if (input.length >= 2 && input.charAt(0) === "0" && input.charAt(1).toLowerCase() === "x") {
        input = input.substring(2);
        R = 16;
      } else if (input.length >= 2 && input.charAt(0) === "0") {
        input = input.substring(1);
        R = 8;
      }
      if (input === "") {
        return 0;
      }
      let regex = /[^0-7]/u;
      if (R === 10) {
        regex = /[^0-9]/u;
      }
      if (R === 16) {
        regex = /[^0-9A-Fa-f]/u;
      }
      if (regex.test(input)) {
        return failure;
      }
      return parseInt(input, R);
    }
    function parseIPv4(input) {
      const parts = input.split(".");
      if (parts[parts.length - 1] === "") {
        if (parts.length > 1) {
          parts.pop();
        }
      }
      if (parts.length > 4) {
        return failure;
      }
      const numbers = [];
      for (const part of parts) {
        const n = parseIPv4Number(part);
        if (n === failure) {
          return failure;
        }
        numbers.push(n);
      }
      for (let i = 0; i < numbers.length - 1; ++i) {
        if (numbers[i] > 255) {
          return failure;
        }
      }
      if (numbers[numbers.length - 1] >= 256 ** (5 - numbers.length)) {
        return failure;
      }
      let ipv4 = numbers.pop();
      let counter = 0;
      for (const n of numbers) {
        ipv4 += n * 256 ** (3 - counter);
        ++counter;
      }
      return ipv4;
    }
    function serializeIPv4(address) {
      let output = "";
      let n = address;
      for (let i = 1; i <= 4; ++i) {
        output = String(n % 256) + output;
        if (i !== 4) {
          output = `.${output}`;
        }
        n = Math.floor(n / 256);
      }
      return output;
    }
    function parseIPv6(input) {
      const address = [0, 0, 0, 0, 0, 0, 0, 0];
      let pieceIndex = 0;
      let compress = null;
      let pointer = 0;
      input = Array.from(input, (c) => c.codePointAt(0));
      if (input[pointer] === p(":")) {
        if (input[pointer + 1] !== p(":")) {
          return failure;
        }
        pointer += 2;
        ++pieceIndex;
        compress = pieceIndex;
      }
      while (pointer < input.length) {
        if (pieceIndex === 8) {
          return failure;
        }
        if (input[pointer] === p(":")) {
          if (compress !== null) {
            return failure;
          }
          ++pointer;
          ++pieceIndex;
          compress = pieceIndex;
          continue;
        }
        let value = 0;
        let length = 0;
        while (length < 4 && infra.isASCIIHex(input[pointer])) {
          value = value * 16 + parseInt(at(input, pointer), 16);
          ++pointer;
          ++length;
        }
        if (input[pointer] === p(".")) {
          if (length === 0) {
            return failure;
          }
          pointer -= length;
          if (pieceIndex > 6) {
            return failure;
          }
          let numbersSeen = 0;
          while (input[pointer] !== void 0) {
            let ipv4Piece = null;
            if (numbersSeen > 0) {
              if (input[pointer] === p(".") && numbersSeen < 4) {
                ++pointer;
              } else {
                return failure;
              }
            }
            if (!infra.isASCIIDigit(input[pointer])) {
              return failure;
            }
            while (infra.isASCIIDigit(input[pointer])) {
              const number2 = parseInt(at(input, pointer));
              if (ipv4Piece === null) {
                ipv4Piece = number2;
              } else if (ipv4Piece === 0) {
                return failure;
              } else {
                ipv4Piece = ipv4Piece * 10 + number2;
              }
              if (ipv4Piece > 255) {
                return failure;
              }
              ++pointer;
            }
            address[pieceIndex] = address[pieceIndex] * 256 + ipv4Piece;
            ++numbersSeen;
            if (numbersSeen === 2 || numbersSeen === 4) {
              ++pieceIndex;
            }
          }
          if (numbersSeen !== 4) {
            return failure;
          }
          break;
        } else if (input[pointer] === p(":")) {
          ++pointer;
          if (input[pointer] === void 0) {
            return failure;
          }
        } else if (input[pointer] !== void 0) {
          return failure;
        }
        address[pieceIndex] = value;
        ++pieceIndex;
      }
      if (compress !== null) {
        let swaps = pieceIndex - compress;
        pieceIndex = 7;
        while (pieceIndex !== 0 && swaps > 0) {
          const temp = address[compress + swaps - 1];
          address[compress + swaps - 1] = address[pieceIndex];
          address[pieceIndex] = temp;
          --pieceIndex;
          --swaps;
        }
      } else if (compress === null && pieceIndex !== 8) {
        return failure;
      }
      return address;
    }
    function serializeIPv6(address) {
      let output = "";
      const compress = findTheIPv6AddressCompressedPieceIndex(address);
      let ignore0 = false;
      for (let pieceIndex = 0; pieceIndex <= 7; ++pieceIndex) {
        if (ignore0 && address[pieceIndex] === 0) {
          continue;
        } else if (ignore0) {
          ignore0 = false;
        }
        if (compress === pieceIndex) {
          const separator = pieceIndex === 0 ? "::" : ":";
          output += separator;
          ignore0 = true;
          continue;
        }
        output += address[pieceIndex].toString(16);
        if (pieceIndex !== 7) {
          output += ":";
        }
      }
      return output;
    }
    function parseHost(input, isOpaque = false) {
      if (input[0] === "[") {
        if (input[input.length - 1] !== "]") {
          return failure;
        }
        return parseIPv6(input.substring(1, input.length - 1));
      }
      if (isOpaque) {
        return parseOpaqueHost(input);
      }
      const domain = utf8DecodeWithoutBOM(percentDecodeString(input));
      const asciiDomain = domainToASCII(domain);
      if (asciiDomain === failure) {
        return failure;
      }
      if (endsInANumber(asciiDomain)) {
        return parseIPv4(asciiDomain);
      }
      return asciiDomain;
    }
    function endsInANumber(input) {
      const parts = input.split(".");
      if (parts[parts.length - 1] === "") {
        if (parts.length === 1) {
          return false;
        }
        parts.pop();
      }
      const last = parts[parts.length - 1];
      if (parseIPv4Number(last) !== failure) {
        return true;
      }
      if (/^[0-9]+$/u.test(last)) {
        return true;
      }
      return false;
    }
    function parseOpaqueHost(input) {
      if (containsForbiddenHostCodePoint(input)) {
        return failure;
      }
      return utf8PercentEncodeString(input, isC0ControlPercentEncode);
    }
    function findTheIPv6AddressCompressedPieceIndex(address) {
      let longestIndex = null;
      let longestSize = 1;
      let foundIndex = null;
      let foundSize = 0;
      for (let pieceIndex = 0; pieceIndex < address.length; ++pieceIndex) {
        if (address[pieceIndex] !== 0) {
          if (foundSize > longestSize) {
            longestIndex = foundIndex;
            longestSize = foundSize;
          }
          foundIndex = null;
          foundSize = 0;
        } else {
          if (foundIndex === null) {
            foundIndex = pieceIndex;
          }
          ++foundSize;
        }
      }
      if (foundSize > longestSize) {
        return foundIndex;
      }
      return longestIndex;
    }
    function serializeHost(host) {
      if (typeof host === "number") {
        return serializeIPv4(host);
      }
      if (host instanceof Array) {
        return `[${serializeIPv6(host)}]`;
      }
      return host;
    }
    function domainToASCII(domain, beStrict = false) {
      const result = tr46.toASCII(domain, {
        checkHyphens: beStrict,
        checkBidi: true,
        checkJoiners: true,
        useSTD3ASCIIRules: beStrict,
        transitionalProcessing: false,
        verifyDNSLength: beStrict,
        ignoreInvalidPunycode: false
      });
      if (result === null) {
        return failure;
      }
      if (!beStrict) {
        if (result === "") {
          return failure;
        }
        if (containsForbiddenDomainCodePoint(result)) {
          return failure;
        }
      }
      return result;
    }
    function trimControlChars(string5) {
      let start = 0;
      let end = string5.length;
      for (; start < end; ++start) {
        if (string5.charCodeAt(start) > 32) {
          break;
        }
      }
      for (; end > start; --end) {
        if (string5.charCodeAt(end - 1) > 32) {
          break;
        }
      }
      return string5.substring(start, end);
    }
    function trimTabAndNewline(url) {
      return url.replace(/\u0009|\u000A|\u000D/ug, "");
    }
    function shortenPath(url) {
      const { path } = url;
      if (path.length === 0) {
        return;
      }
      if (url.scheme === "file" && path.length === 1 && isNormalizedWindowsDriveLetter(path[0])) {
        return;
      }
      path.pop();
    }
    function includesCredentials(url) {
      return url.username !== "" || url.password !== "";
    }
    function cannotHaveAUsernamePasswordPort(url) {
      return url.host === null || url.host === "" || url.scheme === "file";
    }
    function hasAnOpaquePath(url) {
      return typeof url.path === "string";
    }
    function isNormalizedWindowsDriveLetter(string5) {
      return /^[A-Za-z]:$/u.test(string5);
    }
    function URLStateMachine(input, base, encodingOverride, url, stateOverride) {
      this.pointer = 0;
      this.input = input;
      this.base = base || null;
      this.encodingOverride = encodingOverride || "utf-8";
      this.stateOverride = stateOverride;
      this.url = url;
      this.failure = false;
      this.parseError = false;
      if (!this.url) {
        this.url = {
          scheme: "",
          username: "",
          password: "",
          host: null,
          port: null,
          path: [],
          query: null,
          fragment: null
        };
        const res2 = trimControlChars(this.input);
        if (res2 !== this.input) {
          this.parseError = true;
        }
        this.input = res2;
      }
      const res = trimTabAndNewline(this.input);
      if (res !== this.input) {
        this.parseError = true;
      }
      this.input = res;
      this.state = stateOverride || "scheme start";
      this.buffer = "";
      this.atFlag = false;
      this.arrFlag = false;
      this.passwordTokenSeenFlag = false;
      this.input = Array.from(this.input, (c) => c.codePointAt(0));
      for (; this.pointer <= this.input.length; ++this.pointer) {
        const c = this.input[this.pointer];
        const cStr = isNaN(c) ? void 0 : String.fromCodePoint(c);
        const ret = this[`parse ${this.state}`](c, cStr);
        if (!ret) {
          break;
        } else if (ret === failure) {
          this.failure = true;
          break;
        }
      }
    }
    URLStateMachine.prototype["parse scheme start"] = function parseSchemeStart(c, cStr) {
      if (infra.isASCIIAlpha(c)) {
        this.buffer += cStr.toLowerCase();
        this.state = "scheme";
      } else if (!this.stateOverride) {
        this.state = "no scheme";
        --this.pointer;
      } else {
        this.parseError = true;
        return failure;
      }
      return true;
    };
    URLStateMachine.prototype["parse scheme"] = function parseScheme(c, cStr) {
      if (infra.isASCIIAlphanumeric(c) || c === p("+") || c === p("-") || c === p(".")) {
        this.buffer += cStr.toLowerCase();
      } else if (c === p(":")) {
        if (this.stateOverride) {
          if (isSpecial(this.url) && !isSpecialScheme(this.buffer)) {
            return false;
          }
          if (!isSpecial(this.url) && isSpecialScheme(this.buffer)) {
            return false;
          }
          if ((includesCredentials(this.url) || this.url.port !== null) && this.buffer === "file") {
            return false;
          }
          if (this.url.scheme === "file" && this.url.host === "") {
            return false;
          }
        }
        this.url.scheme = this.buffer;
        if (this.stateOverride) {
          if (this.url.port === defaultPort(this.url.scheme)) {
            this.url.port = null;
          }
          return false;
        }
        this.buffer = "";
        if (this.url.scheme === "file") {
          if (this.input[this.pointer + 1] !== p("/") || this.input[this.pointer + 2] !== p("/")) {
            this.parseError = true;
          }
          this.state = "file";
        } else if (isSpecial(this.url) && this.base !== null && this.base.scheme === this.url.scheme) {
          this.state = "special relative or authority";
        } else if (isSpecial(this.url)) {
          this.state = "special authority slashes";
        } else if (this.input[this.pointer + 1] === p("/")) {
          this.state = "path or authority";
          ++this.pointer;
        } else {
          this.url.path = "";
          this.state = "opaque path";
        }
      } else if (!this.stateOverride) {
        this.buffer = "";
        this.state = "no scheme";
        this.pointer = -1;
      } else {
        this.parseError = true;
        return failure;
      }
      return true;
    };
    URLStateMachine.prototype["parse no scheme"] = function parseNoScheme(c) {
      if (this.base === null || hasAnOpaquePath(this.base) && c !== p("#")) {
        return failure;
      } else if (hasAnOpaquePath(this.base) && c === p("#")) {
        this.url.scheme = this.base.scheme;
        this.url.path = this.base.path;
        this.url.query = this.base.query;
        this.url.fragment = "";
        this.state = "fragment";
      } else if (this.base.scheme === "file") {
        this.state = "file";
        --this.pointer;
      } else {
        this.state = "relative";
        --this.pointer;
      }
      return true;
    };
    URLStateMachine.prototype["parse special relative or authority"] = function parseSpecialRelativeOrAuthority(c) {
      if (c === p("/") && this.input[this.pointer + 1] === p("/")) {
        this.state = "special authority ignore slashes";
        ++this.pointer;
      } else {
        this.parseError = true;
        this.state = "relative";
        --this.pointer;
      }
      return true;
    };
    URLStateMachine.prototype["parse path or authority"] = function parsePathOrAuthority(c) {
      if (c === p("/")) {
        this.state = "authority";
      } else {
        this.state = "path";
        --this.pointer;
      }
      return true;
    };
    URLStateMachine.prototype["parse relative"] = function parseRelative(c) {
      this.url.scheme = this.base.scheme;
      if (c === p("/")) {
        this.state = "relative slash";
      } else if (isSpecial(this.url) && c === p("\\")) {
        this.parseError = true;
        this.state = "relative slash";
      } else {
        this.url.username = this.base.username;
        this.url.password = this.base.password;
        this.url.host = this.base.host;
        this.url.port = this.base.port;
        this.url.path = this.base.path.slice();
        this.url.query = this.base.query;
        if (c === p("?")) {
          this.url.query = "";
          this.state = "query";
        } else if (c === p("#")) {
          this.url.fragment = "";
          this.state = "fragment";
        } else if (!isNaN(c)) {
          this.url.query = null;
          this.url.path.pop();
          this.state = "path";
          --this.pointer;
        }
      }
      return true;
    };
    URLStateMachine.prototype["parse relative slash"] = function parseRelativeSlash(c) {
      if (isSpecial(this.url) && (c === p("/") || c === p("\\"))) {
        if (c === p("\\")) {
          this.parseError = true;
        }
        this.state = "special authority ignore slashes";
      } else if (c === p("/")) {
        this.state = "authority";
      } else {
        this.url.username = this.base.username;
        this.url.password = this.base.password;
        this.url.host = this.base.host;
        this.url.port = this.base.port;
        this.state = "path";
        --this.pointer;
      }
      return true;
    };
    URLStateMachine.prototype["parse special authority slashes"] = function parseSpecialAuthoritySlashes(c) {
      if (c === p("/") && this.input[this.pointer + 1] === p("/")) {
        this.state = "special authority ignore slashes";
        ++this.pointer;
      } else {
        this.parseError = true;
        this.state = "special authority ignore slashes";
        --this.pointer;
      }
      return true;
    };
    URLStateMachine.prototype["parse special authority ignore slashes"] = function parseSpecialAuthorityIgnoreSlashes(c) {
      if (c !== p("/") && c !== p("\\")) {
        this.state = "authority";
        --this.pointer;
      } else {
        this.parseError = true;
      }
      return true;
    };
    URLStateMachine.prototype["parse authority"] = function parseAuthority(c, cStr) {
      if (c === p("@")) {
        this.parseError = true;
        if (this.atFlag) {
          this.buffer = `%40${this.buffer}`;
        }
        this.atFlag = true;
        const len = countSymbols(this.buffer);
        for (let pointer = 0; pointer < len; ++pointer) {
          const codePoint = this.buffer.codePointAt(pointer);
          if (codePoint === p(":") && !this.passwordTokenSeenFlag) {
            this.passwordTokenSeenFlag = true;
            continue;
          }
          const encodedCodePoints = utf8PercentEncodeCodePoint(codePoint, isUserinfoPercentEncode);
          if (this.passwordTokenSeenFlag) {
            this.url.password += encodedCodePoints;
          } else {
            this.url.username += encodedCodePoints;
          }
        }
        this.buffer = "";
      } else if (isNaN(c) || c === p("/") || c === p("?") || c === p("#") || isSpecial(this.url) && c === p("\\")) {
        if (this.atFlag && this.buffer === "") {
          this.parseError = true;
          return failure;
        }
        this.pointer -= countSymbols(this.buffer) + 1;
        this.buffer = "";
        this.state = "host";
      } else {
        this.buffer += cStr;
      }
      return true;
    };
    URLStateMachine.prototype["parse hostname"] = URLStateMachine.prototype["parse host"] = function parseHostName(c, cStr) {
      if (this.stateOverride && this.url.scheme === "file") {
        --this.pointer;
        this.state = "file host";
      } else if (c === p(":") && !this.arrFlag) {
        if (this.buffer === "") {
          this.parseError = true;
          return failure;
        }
        if (this.stateOverride === "hostname") {
          return false;
        }
        const host = parseHost(this.buffer, isNotSpecial(this.url));
        if (host === failure) {
          return failure;
        }
        this.url.host = host;
        this.buffer = "";
        this.state = "port";
      } else if (isNaN(c) || c === p("/") || c === p("?") || c === p("#") || isSpecial(this.url) && c === p("\\")) {
        --this.pointer;
        if (isSpecial(this.url) && this.buffer === "") {
          this.parseError = true;
          return failure;
        } else if (this.stateOverride && this.buffer === "" && (includesCredentials(this.url) || this.url.port !== null)) {
          this.parseError = true;
          return false;
        }
        const host = parseHost(this.buffer, isNotSpecial(this.url));
        if (host === failure) {
          return failure;
        }
        this.url.host = host;
        this.buffer = "";
        this.state = "path start";
        if (this.stateOverride) {
          return false;
        }
      } else {
        if (c === p("[")) {
          this.arrFlag = true;
        } else if (c === p("]")) {
          this.arrFlag = false;
        }
        this.buffer += cStr;
      }
      return true;
    };
    URLStateMachine.prototype["parse port"] = function parsePort(c, cStr) {
      if (infra.isASCIIDigit(c)) {
        this.buffer += cStr;
      } else if (isNaN(c) || c === p("/") || c === p("?") || c === p("#") || isSpecial(this.url) && c === p("\\") || this.stateOverride) {
        if (this.buffer !== "") {
          const port = parseInt(this.buffer);
          if (port > 2 ** 16 - 1) {
            this.parseError = true;
            return failure;
          }
          this.url.port = port === defaultPort(this.url.scheme) ? null : port;
          this.buffer = "";
        }
        if (this.stateOverride) {
          return false;
        }
        this.state = "path start";
        --this.pointer;
      } else {
        this.parseError = true;
        return failure;
      }
      return true;
    };
    var fileOtherwiseCodePoints = /* @__PURE__ */ new Set([p("/"), p("\\"), p("?"), p("#")]);
    function startsWithWindowsDriveLetter(input, pointer) {
      const length = input.length - pointer;
      return length >= 2 && isWindowsDriveLetterCodePoints(input[pointer], input[pointer + 1]) && (length === 2 || fileOtherwiseCodePoints.has(input[pointer + 2]));
    }
    URLStateMachine.prototype["parse file"] = function parseFile(c) {
      this.url.scheme = "file";
      this.url.host = "";
      if (c === p("/") || c === p("\\")) {
        if (c === p("\\")) {
          this.parseError = true;
        }
        this.state = "file slash";
      } else if (this.base !== null && this.base.scheme === "file") {
        this.url.host = this.base.host;
        this.url.path = this.base.path.slice();
        this.url.query = this.base.query;
        if (c === p("?")) {
          this.url.query = "";
          this.state = "query";
        } else if (c === p("#")) {
          this.url.fragment = "";
          this.state = "fragment";
        } else if (!isNaN(c)) {
          this.url.query = null;
          if (!startsWithWindowsDriveLetter(this.input, this.pointer)) {
            shortenPath(this.url);
          } else {
            this.parseError = true;
            this.url.path = [];
          }
          this.state = "path";
          --this.pointer;
        }
      } else {
        this.state = "path";
        --this.pointer;
      }
      return true;
    };
    URLStateMachine.prototype["parse file slash"] = function parseFileSlash(c) {
      if (c === p("/") || c === p("\\")) {
        if (c === p("\\")) {
          this.parseError = true;
        }
        this.state = "file host";
      } else {
        if (this.base !== null && this.base.scheme === "file") {
          if (!startsWithWindowsDriveLetter(this.input, this.pointer) && isNormalizedWindowsDriveLetterString(this.base.path[0])) {
            this.url.path.push(this.base.path[0]);
          }
          this.url.host = this.base.host;
        }
        this.state = "path";
        --this.pointer;
      }
      return true;
    };
    URLStateMachine.prototype["parse file host"] = function parseFileHost(c, cStr) {
      if (isNaN(c) || c === p("/") || c === p("\\") || c === p("?") || c === p("#")) {
        --this.pointer;
        if (!this.stateOverride && isWindowsDriveLetterString(this.buffer)) {
          this.parseError = true;
          this.state = "path";
        } else if (this.buffer === "") {
          this.url.host = "";
          if (this.stateOverride) {
            return false;
          }
          this.state = "path start";
        } else {
          let host = parseHost(this.buffer, isNotSpecial(this.url));
          if (host === failure) {
            return failure;
          }
          if (host === "localhost") {
            host = "";
          }
          this.url.host = host;
          if (this.stateOverride) {
            return false;
          }
          this.buffer = "";
          this.state = "path start";
        }
      } else {
        this.buffer += cStr;
      }
      return true;
    };
    URLStateMachine.prototype["parse path start"] = function parsePathStart(c) {
      if (isSpecial(this.url)) {
        if (c === p("\\")) {
          this.parseError = true;
        }
        this.state = "path";
        if (c !== p("/") && c !== p("\\")) {
          --this.pointer;
        }
      } else if (!this.stateOverride && c === p("?")) {
        this.url.query = "";
        this.state = "query";
      } else if (!this.stateOverride && c === p("#")) {
        this.url.fragment = "";
        this.state = "fragment";
      } else if (c !== void 0) {
        this.state = "path";
        if (c !== p("/")) {
          --this.pointer;
        }
      } else if (this.stateOverride && this.url.host === null) {
        this.url.path.push("");
      }
      return true;
    };
    URLStateMachine.prototype["parse path"] = function parsePath(c) {
      if (isNaN(c) || c === p("/") || isSpecial(this.url) && c === p("\\") || !this.stateOverride && (c === p("?") || c === p("#"))) {
        if (isSpecial(this.url) && c === p("\\")) {
          this.parseError = true;
        }
        if (isDoubleDot(this.buffer)) {
          shortenPath(this.url);
          if (c !== p("/") && !(isSpecial(this.url) && c === p("\\"))) {
            this.url.path.push("");
          }
        } else if (isSingleDot(this.buffer) && c !== p("/") && !(isSpecial(this.url) && c === p("\\"))) {
          this.url.path.push("");
        } else if (!isSingleDot(this.buffer)) {
          if (this.url.scheme === "file" && this.url.path.length === 0 && isWindowsDriveLetterString(this.buffer)) {
            this.buffer = `${this.buffer[0]}:`;
          }
          this.url.path.push(this.buffer);
        }
        this.buffer = "";
        if (c === p("?")) {
          this.url.query = "";
          this.state = "query";
        }
        if (c === p("#")) {
          this.url.fragment = "";
          this.state = "fragment";
        }
      } else {
        if (c === p("%") && (!infra.isASCIIHex(this.input[this.pointer + 1]) || !infra.isASCIIHex(this.input[this.pointer + 2]))) {
          this.parseError = true;
        }
        this.buffer += utf8PercentEncodeCodePoint(c, isPathPercentEncode);
      }
      return true;
    };
    URLStateMachine.prototype["parse opaque path"] = function parseOpaquePath(c) {
      if (c === p("?")) {
        this.url.query = "";
        this.state = "query";
      } else if (c === p("#")) {
        this.url.fragment = "";
        this.state = "fragment";
      } else if (c === p(" ")) {
        const remaining = this.input[this.pointer + 1];
        if (remaining === p("?") || remaining === p("#")) {
          this.url.path += "%20";
        } else {
          this.url.path += " ";
        }
      } else {
        if (!isNaN(c) && c !== p("%")) {
          this.parseError = true;
        }
        if (c === p("%") && (!infra.isASCIIHex(this.input[this.pointer + 1]) || !infra.isASCIIHex(this.input[this.pointer + 2]))) {
          this.parseError = true;
        }
        if (!isNaN(c)) {
          this.url.path += utf8PercentEncodeCodePoint(c, isC0ControlPercentEncode);
        }
      }
      return true;
    };
    URLStateMachine.prototype["parse query"] = function parseQuery(c, cStr) {
      if (!isSpecial(this.url) || this.url.scheme === "ws" || this.url.scheme === "wss") {
        this.encodingOverride = "utf-8";
      }
      if (!this.stateOverride && c === p("#") || isNaN(c)) {
        const queryPercentEncodePredicate = isSpecial(this.url) ? isSpecialQueryPercentEncode : isQueryPercentEncode;
        this.url.query += utf8PercentEncodeString(this.buffer, queryPercentEncodePredicate);
        this.buffer = "";
        if (c === p("#")) {
          this.url.fragment = "";
          this.state = "fragment";
        }
      } else if (!isNaN(c)) {
        if (c === p("%") && (!infra.isASCIIHex(this.input[this.pointer + 1]) || !infra.isASCIIHex(this.input[this.pointer + 2]))) {
          this.parseError = true;
        }
        this.buffer += cStr;
      }
      return true;
    };
    URLStateMachine.prototype["parse fragment"] = function parseFragment(c) {
      if (!isNaN(c)) {
        if (c === p("%") && (!infra.isASCIIHex(this.input[this.pointer + 1]) || !infra.isASCIIHex(this.input[this.pointer + 2]))) {
          this.parseError = true;
        }
        this.url.fragment += utf8PercentEncodeCodePoint(c, isFragmentPercentEncode);
      }
      return true;
    };
    function serializeURL(url, excludeFragment) {
      let output = `${url.scheme}:`;
      if (url.host !== null) {
        output += "//";
        if (url.username !== "" || url.password !== "") {
          output += url.username;
          if (url.password !== "") {
            output += `:${url.password}`;
          }
          output += "@";
        }
        output += serializeHost(url.host);
        if (url.port !== null) {
          output += `:${url.port}`;
        }
      }
      if (url.host === null && !hasAnOpaquePath(url) && url.path.length > 1 && url.path[0] === "") {
        output += "/.";
      }
      output += serializePath(url);
      if (url.query !== null) {
        output += `?${url.query}`;
      }
      if (!excludeFragment && url.fragment !== null) {
        output += `#${url.fragment}`;
      }
      return output;
    }
    function serializeOrigin(tuple) {
      let result = `${tuple.scheme}://`;
      result += serializeHost(tuple.host);
      if (tuple.port !== null) {
        result += `:${tuple.port}`;
      }
      return result;
    }
    function serializePath(url) {
      if (hasAnOpaquePath(url)) {
        return url.path;
      }
      let output = "";
      for (const segment of url.path) {
        output += `/${segment}`;
      }
      return output;
    }
    module2.exports.serializeURL = serializeURL;
    module2.exports.serializePath = serializePath;
    module2.exports.serializeURLOrigin = function(url) {
      switch (url.scheme) {
        case "blob": {
          const pathURL = module2.exports.parseURL(serializePath(url));
          if (pathURL === null) {
            return "null";
          }
          if (pathURL.scheme !== "http" && pathURL.scheme !== "https") {
            return "null";
          }
          return module2.exports.serializeURLOrigin(pathURL);
        }
        case "ftp":
        case "http":
        case "https":
        case "ws":
        case "wss":
          return serializeOrigin({
            scheme: url.scheme,
            host: url.host,
            port: url.port
          });
        case "file":
          return "null";
        default:
          return "null";
      }
    };
    module2.exports.basicURLParse = function(input, options) {
      if (options === void 0) {
        options = {};
      }
      const usm = new URLStateMachine(input, options.baseURL, options.encodingOverride, options.url, options.stateOverride);
      if (usm.failure) {
        return null;
      }
      return usm.url;
    };
    module2.exports.setTheUsername = function(url, username) {
      url.username = utf8PercentEncodeString(username, isUserinfoPercentEncode);
    };
    module2.exports.setThePassword = function(url, password) {
      url.password = utf8PercentEncodeString(password, isUserinfoPercentEncode);
    };
    module2.exports.serializeHost = serializeHost;
    module2.exports.cannotHaveAUsernamePasswordPort = cannotHaveAUsernamePasswordPort;
    module2.exports.hasAnOpaquePath = hasAnOpaquePath;
    module2.exports.serializeInteger = function(integer3) {
      return String(integer3);
    };
    module2.exports.parseURL = function(input, options) {
      if (options === void 0) {
        options = {};
      }
      return module2.exports.basicURLParse(input, { baseURL: options.baseURL, encodingOverride: options.encodingOverride });
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/urlencoded.js
var require_urlencoded = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/urlencoded.js"(exports2, module2) {
    "use strict";
    var { utf8Encode, utf8DecodeWithoutBOM } = require_encoding();
    var { percentDecodeBytes, utf8PercentEncodeString, isURLEncodedPercentEncode } = require_percent_encoding();
    function p(char) {
      return char.codePointAt(0);
    }
    function parseUrlencoded(input) {
      const sequences = strictlySplitByteSequence(input, p("&"));
      const output = [];
      for (const bytes of sequences) {
        if (bytes.length === 0) {
          continue;
        }
        let name, value;
        const indexOfEqual = bytes.indexOf(p("="));
        if (indexOfEqual >= 0) {
          name = bytes.slice(0, indexOfEqual);
          value = bytes.slice(indexOfEqual + 1);
        } else {
          name = bytes;
          value = new Uint8Array(0);
        }
        name = replaceByteInByteSequence(name, 43, 32);
        value = replaceByteInByteSequence(value, 43, 32);
        const nameString = utf8DecodeWithoutBOM(percentDecodeBytes(name));
        const valueString = utf8DecodeWithoutBOM(percentDecodeBytes(value));
        output.push([nameString, valueString]);
      }
      return output;
    }
    function parseUrlencodedString(input) {
      return parseUrlencoded(utf8Encode(input));
    }
    function serializeUrlencoded(tuples) {
      let output = "";
      for (const [i, tuple] of tuples.entries()) {
        const name = utf8PercentEncodeString(tuple[0], isURLEncodedPercentEncode, true);
        const value = utf8PercentEncodeString(tuple[1], isURLEncodedPercentEncode, true);
        if (i !== 0) {
          output += "&";
        }
        output += `${name}=${value}`;
      }
      return output;
    }
    function strictlySplitByteSequence(buf, cp) {
      const list2 = [];
      let last = 0;
      let i = buf.indexOf(cp);
      while (i >= 0) {
        list2.push(buf.slice(last, i));
        last = i + 1;
        i = buf.indexOf(cp, last);
      }
      if (last !== buf.length) {
        list2.push(buf.slice(last));
      }
      return list2;
    }
    function replaceByteInByteSequence(buf, from, to) {
      let i = buf.indexOf(from);
      while (i >= 0) {
        buf[i] = to;
        i = buf.indexOf(from, i + 1);
      }
      return buf;
    }
    module2.exports = {
      parseUrlencodedString,
      serializeUrlencoded
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/Function.js
var require_Function = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/Function.js"(exports2) {
    "use strict";
    var conversions = require_lib();
    var utils = require_utils();
    exports2.convert = (globalObject, value, { context = "The provided value" } = {}) => {
      if (typeof value !== "function") {
        throw new globalObject.TypeError(context + " is not a function");
      }
      function invokeTheCallbackFunction(...args) {
        const thisArg = utils.tryWrapperForImpl(this);
        let callResult;
        for (let i = 0; i < args.length; i++) {
          args[i] = utils.tryWrapperForImpl(args[i]);
        }
        callResult = Reflect.apply(value, thisArg, args);
        callResult = conversions["any"](callResult, { context, globals: globalObject });
        return callResult;
      }
      invokeTheCallbackFunction.construct = (...args) => {
        for (let i = 0; i < args.length; i++) {
          args[i] = utils.tryWrapperForImpl(args[i]);
        }
        let callResult = Reflect.construct(value, args);
        callResult = conversions["any"](callResult, { context, globals: globalObject });
        return callResult;
      };
      invokeTheCallbackFunction[utils.wrapperSymbol] = value;
      invokeTheCallbackFunction.objectReference = value;
      return invokeTheCallbackFunction;
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/URLSearchParams-impl.js
var require_URLSearchParams_impl = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/URLSearchParams-impl.js"(exports2) {
    "use strict";
    var urlencoded = require_urlencoded();
    exports2.implementation = class URLSearchParamsImpl {
      constructor(globalObject, constructorArgs, { doNotStripQMark = false }) {
        let init = constructorArgs[0];
        this._list = [];
        this._url = null;
        if (!doNotStripQMark && typeof init === "string" && init[0] === "?") {
          init = init.slice(1);
        }
        if (Array.isArray(init)) {
          for (const pair of init) {
            if (pair.length !== 2) {
              throw new TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence's element does not contain exactly two elements.");
            }
            this._list.push([pair[0], pair[1]]);
          }
        } else if (typeof init === "object" && Object.getPrototypeOf(init) === null) {
          for (const name of Object.keys(init)) {
            const value = init[name];
            this._list.push([name, value]);
          }
        } else {
          this._list = urlencoded.parseUrlencodedString(init);
        }
      }
      _updateSteps() {
        if (this._url !== null) {
          let serializedQuery = urlencoded.serializeUrlencoded(this._list);
          if (serializedQuery === "") {
            serializedQuery = null;
          }
          this._url._url.query = serializedQuery;
        }
      }
      get size() {
        return this._list.length;
      }
      append(name, value) {
        this._list.push([name, value]);
        this._updateSteps();
      }
      delete(name, value) {
        let i = 0;
        while (i < this._list.length) {
          if (this._list[i][0] === name && (value === void 0 || this._list[i][1] === value)) {
            this._list.splice(i, 1);
          } else {
            i++;
          }
        }
        this._updateSteps();
      }
      get(name) {
        for (const tuple of this._list) {
          if (tuple[0] === name) {
            return tuple[1];
          }
        }
        return null;
      }
      getAll(name) {
        const output = [];
        for (const tuple of this._list) {
          if (tuple[0] === name) {
            output.push(tuple[1]);
          }
        }
        return output;
      }
      has(name, value) {
        for (const tuple of this._list) {
          if (tuple[0] === name && (value === void 0 || tuple[1] === value)) {
            return true;
          }
        }
        return false;
      }
      set(name, value) {
        let found = false;
        let i = 0;
        while (i < this._list.length) {
          if (this._list[i][0] === name) {
            if (found) {
              this._list.splice(i, 1);
            } else {
              found = true;
              this._list[i][1] = value;
              i++;
            }
          } else {
            i++;
          }
        }
        if (!found) {
          this._list.push([name, value]);
        }
        this._updateSteps();
      }
      sort() {
        this._list.sort((a, b) => {
          if (a[0] < b[0]) {
            return -1;
          }
          if (a[0] > b[0]) {
            return 1;
          }
          return 0;
        });
        this._updateSteps();
      }
      [Symbol.iterator]() {
        return this._list[Symbol.iterator]();
      }
      toString() {
        return urlencoded.serializeUrlencoded(this._list);
      }
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/URLSearchParams.js
var require_URLSearchParams = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/URLSearchParams.js"(exports2) {
    "use strict";
    var conversions = require_lib();
    var utils = require_utils();
    var Function2 = require_Function();
    var newObjectInRealm = utils.newObjectInRealm;
    var implSymbol = utils.implSymbol;
    var ctorRegistrySymbol = utils.ctorRegistrySymbol;
    var interfaceName = "URLSearchParams";
    exports2.is = (value) => {
      return utils.isObject(value) && utils.hasOwn(value, implSymbol) && value[implSymbol] instanceof Impl.implementation;
    };
    exports2.isImpl = (value) => {
      return utils.isObject(value) && value instanceof Impl.implementation;
    };
    exports2.convert = (globalObject, value, { context = "The provided value" } = {}) => {
      if (exports2.is(value)) {
        return utils.implForWrapper(value);
      }
      throw new globalObject.TypeError(`${context} is not of type 'URLSearchParams'.`);
    };
    exports2.createDefaultIterator = (globalObject, target, kind) => {
      const ctorRegistry = globalObject[ctorRegistrySymbol];
      const iteratorPrototype = ctorRegistry["URLSearchParams Iterator"];
      const iterator = Object.create(iteratorPrototype);
      Object.defineProperty(iterator, utils.iterInternalSymbol, {
        value: { target, kind, index: 0 },
        configurable: true
      });
      return iterator;
    };
    function makeWrapper(globalObject, newTarget) {
      let proto;
      if (newTarget !== void 0) {
        proto = newTarget.prototype;
      }
      if (!utils.isObject(proto)) {
        proto = globalObject[ctorRegistrySymbol]["URLSearchParams"].prototype;
      }
      return Object.create(proto);
    }
    exports2.create = (globalObject, constructorArgs, privateData) => {
      const wrapper = makeWrapper(globalObject);
      return exports2.setup(wrapper, globalObject, constructorArgs, privateData);
    };
    exports2.createImpl = (globalObject, constructorArgs, privateData) => {
      const wrapper = exports2.create(globalObject, constructorArgs, privateData);
      return utils.implForWrapper(wrapper);
    };
    exports2._internalSetup = (wrapper, globalObject) => {
    };
    exports2.setup = (wrapper, globalObject, constructorArgs = [], privateData = {}) => {
      privateData.wrapper = wrapper;
      exports2._internalSetup(wrapper, globalObject);
      Object.defineProperty(wrapper, implSymbol, {
        value: new Impl.implementation(globalObject, constructorArgs, privateData),
        configurable: true
      });
      wrapper[implSymbol][utils.wrapperSymbol] = wrapper;
      if (Impl.init) {
        Impl.init(wrapper[implSymbol]);
      }
      return wrapper;
    };
    exports2.new = (globalObject, newTarget) => {
      const wrapper = makeWrapper(globalObject, newTarget);
      exports2._internalSetup(wrapper, globalObject);
      Object.defineProperty(wrapper, implSymbol, {
        value: Object.create(Impl.implementation.prototype),
        configurable: true
      });
      wrapper[implSymbol][utils.wrapperSymbol] = wrapper;
      if (Impl.init) {
        Impl.init(wrapper[implSymbol]);
      }
      return wrapper[implSymbol];
    };
    var exposed = /* @__PURE__ */ new Set(["Window", "Worker"]);
    exports2.install = (globalObject, globalNames) => {
      if (!globalNames.some((globalName) => exposed.has(globalName))) {
        return;
      }
      const ctorRegistry = utils.initCtorRegistry(globalObject);
      class URLSearchParams {
        constructor() {
          const args = [];
          {
            let curArg = arguments[0];
            if (curArg !== void 0) {
              if (utils.isObject(curArg)) {
                if (curArg[Symbol.iterator] !== void 0) {
                  if (!utils.isObject(curArg)) {
                    throw new globalObject.TypeError(
                      "Failed to construct 'URLSearchParams': parameter 1 sequence is not an iterable object."
                    );
                  } else {
                    const V = [];
                    const tmp = curArg;
                    for (let nextItem of tmp) {
                      if (!utils.isObject(nextItem)) {
                        throw new globalObject.TypeError(
                          "Failed to construct 'URLSearchParams': parameter 1 sequence's element is not an iterable object."
                        );
                      } else {
                        const V2 = [];
                        const tmp2 = nextItem;
                        for (let nextItem2 of tmp2) {
                          nextItem2 = conversions["USVString"](nextItem2, {
                            context: "Failed to construct 'URLSearchParams': parameter 1 sequence's element's element",
                            globals: globalObject
                          });
                          V2.push(nextItem2);
                        }
                        nextItem = V2;
                      }
                      V.push(nextItem);
                    }
                    curArg = V;
                  }
                } else {
                  if (!utils.isObject(curArg)) {
                    throw new globalObject.TypeError(
                      "Failed to construct 'URLSearchParams': parameter 1 record is not an object."
                    );
                  } else {
                    const result = /* @__PURE__ */ Object.create(null);
                    for (const key of Reflect.ownKeys(curArg)) {
                      const desc = Object.getOwnPropertyDescriptor(curArg, key);
                      if (desc && desc.enumerable) {
                        let typedKey = key;
                        typedKey = conversions["USVString"](typedKey, {
                          context: "Failed to construct 'URLSearchParams': parameter 1 record's key",
                          globals: globalObject
                        });
                        let typedValue = curArg[key];
                        typedValue = conversions["USVString"](typedValue, {
                          context: "Failed to construct 'URLSearchParams': parameter 1 record's value",
                          globals: globalObject
                        });
                        result[typedKey] = typedValue;
                      }
                    }
                    curArg = result;
                  }
                }
              } else {
                curArg = conversions["USVString"](curArg, {
                  context: "Failed to construct 'URLSearchParams': parameter 1",
                  globals: globalObject
                });
              }
            } else {
              curArg = "";
            }
            args.push(curArg);
          }
          return exports2.setup(Object.create(new.target.prototype), globalObject, args);
        }
        append(name, value) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError(
              "'append' called on an object that is not a valid instance of URLSearchParams."
            );
          }
          if (arguments.length < 2) {
            throw new globalObject.TypeError(
              `Failed to execute 'append' on 'URLSearchParams': 2 arguments required, but only ${arguments.length} present.`
            );
          }
          const args = [];
          {
            let curArg = arguments[0];
            curArg = conversions["USVString"](curArg, {
              context: "Failed to execute 'append' on 'URLSearchParams': parameter 1",
              globals: globalObject
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            curArg = conversions["USVString"](curArg, {
              context: "Failed to execute 'append' on 'URLSearchParams': parameter 2",
              globals: globalObject
            });
            args.push(curArg);
          }
          return utils.tryWrapperForImpl(esValue[implSymbol].append(...args));
        }
        delete(name) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError(
              "'delete' called on an object that is not a valid instance of URLSearchParams."
            );
          }
          if (arguments.length < 1) {
            throw new globalObject.TypeError(
              `Failed to execute 'delete' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`
            );
          }
          const args = [];
          {
            let curArg = arguments[0];
            curArg = conversions["USVString"](curArg, {
              context: "Failed to execute 'delete' on 'URLSearchParams': parameter 1",
              globals: globalObject
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            if (curArg !== void 0) {
              curArg = conversions["USVString"](curArg, {
                context: "Failed to execute 'delete' on 'URLSearchParams': parameter 2",
                globals: globalObject
              });
            }
            args.push(curArg);
          }
          return utils.tryWrapperForImpl(esValue[implSymbol].delete(...args));
        }
        get(name) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get' called on an object that is not a valid instance of URLSearchParams.");
          }
          if (arguments.length < 1) {
            throw new globalObject.TypeError(
              `Failed to execute 'get' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`
            );
          }
          const args = [];
          {
            let curArg = arguments[0];
            curArg = conversions["USVString"](curArg, {
              context: "Failed to execute 'get' on 'URLSearchParams': parameter 1",
              globals: globalObject
            });
            args.push(curArg);
          }
          return esValue[implSymbol].get(...args);
        }
        getAll(name) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError(
              "'getAll' called on an object that is not a valid instance of URLSearchParams."
            );
          }
          if (arguments.length < 1) {
            throw new globalObject.TypeError(
              `Failed to execute 'getAll' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`
            );
          }
          const args = [];
          {
            let curArg = arguments[0];
            curArg = conversions["USVString"](curArg, {
              context: "Failed to execute 'getAll' on 'URLSearchParams': parameter 1",
              globals: globalObject
            });
            args.push(curArg);
          }
          return utils.tryWrapperForImpl(esValue[implSymbol].getAll(...args));
        }
        has(name) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'has' called on an object that is not a valid instance of URLSearchParams.");
          }
          if (arguments.length < 1) {
            throw new globalObject.TypeError(
              `Failed to execute 'has' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`
            );
          }
          const args = [];
          {
            let curArg = arguments[0];
            curArg = conversions["USVString"](curArg, {
              context: "Failed to execute 'has' on 'URLSearchParams': parameter 1",
              globals: globalObject
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            if (curArg !== void 0) {
              curArg = conversions["USVString"](curArg, {
                context: "Failed to execute 'has' on 'URLSearchParams': parameter 2",
                globals: globalObject
              });
            }
            args.push(curArg);
          }
          return esValue[implSymbol].has(...args);
        }
        set(name, value) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'set' called on an object that is not a valid instance of URLSearchParams.");
          }
          if (arguments.length < 2) {
            throw new globalObject.TypeError(
              `Failed to execute 'set' on 'URLSearchParams': 2 arguments required, but only ${arguments.length} present.`
            );
          }
          const args = [];
          {
            let curArg = arguments[0];
            curArg = conversions["USVString"](curArg, {
              context: "Failed to execute 'set' on 'URLSearchParams': parameter 1",
              globals: globalObject
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            curArg = conversions["USVString"](curArg, {
              context: "Failed to execute 'set' on 'URLSearchParams': parameter 2",
              globals: globalObject
            });
            args.push(curArg);
          }
          return utils.tryWrapperForImpl(esValue[implSymbol].set(...args));
        }
        sort() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'sort' called on an object that is not a valid instance of URLSearchParams.");
          }
          return utils.tryWrapperForImpl(esValue[implSymbol].sort());
        }
        toString() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError(
              "'toString' called on an object that is not a valid instance of URLSearchParams."
            );
          }
          return esValue[implSymbol].toString();
        }
        keys() {
          if (!exports2.is(this)) {
            throw new globalObject.TypeError("'keys' called on an object that is not a valid instance of URLSearchParams.");
          }
          return exports2.createDefaultIterator(globalObject, this, "key");
        }
        values() {
          if (!exports2.is(this)) {
            throw new globalObject.TypeError(
              "'values' called on an object that is not a valid instance of URLSearchParams."
            );
          }
          return exports2.createDefaultIterator(globalObject, this, "value");
        }
        entries() {
          if (!exports2.is(this)) {
            throw new globalObject.TypeError(
              "'entries' called on an object that is not a valid instance of URLSearchParams."
            );
          }
          return exports2.createDefaultIterator(globalObject, this, "key+value");
        }
        forEach(callback) {
          if (!exports2.is(this)) {
            throw new globalObject.TypeError(
              "'forEach' called on an object that is not a valid instance of URLSearchParams."
            );
          }
          if (arguments.length < 1) {
            throw new globalObject.TypeError(
              "Failed to execute 'forEach' on 'iterable': 1 argument required, but only 0 present."
            );
          }
          callback = Function2.convert(globalObject, callback, {
            context: "Failed to execute 'forEach' on 'iterable': The callback provided as parameter 1"
          });
          const thisArg = arguments[1];
          let pairs = Array.from(this[implSymbol]);
          let i = 0;
          while (i < pairs.length) {
            const [key, value] = pairs[i].map(utils.tryWrapperForImpl);
            callback.call(thisArg, value, key, this);
            pairs = Array.from(this[implSymbol]);
            i++;
          }
        }
        get size() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError(
              "'get size' called on an object that is not a valid instance of URLSearchParams."
            );
          }
          return esValue[implSymbol]["size"];
        }
      }
      Object.defineProperties(URLSearchParams.prototype, {
        append: { enumerable: true },
        delete: { enumerable: true },
        get: { enumerable: true },
        getAll: { enumerable: true },
        has: { enumerable: true },
        set: { enumerable: true },
        sort: { enumerable: true },
        toString: { enumerable: true },
        keys: { enumerable: true },
        values: { enumerable: true },
        entries: { enumerable: true },
        forEach: { enumerable: true },
        size: { enumerable: true },
        [Symbol.toStringTag]: { value: "URLSearchParams", configurable: true },
        [Symbol.iterator]: { value: URLSearchParams.prototype.entries, configurable: true, writable: true }
      });
      ctorRegistry[interfaceName] = URLSearchParams;
      ctorRegistry["URLSearchParams Iterator"] = Object.create(ctorRegistry["%IteratorPrototype%"], {
        [Symbol.toStringTag]: {
          configurable: true,
          value: "URLSearchParams Iterator"
        }
      });
      utils.define(ctorRegistry["URLSearchParams Iterator"], {
        next() {
          const internal = this && this[utils.iterInternalSymbol];
          if (!internal) {
            throw new globalObject.TypeError("next() called on a value that is not a URLSearchParams iterator object");
          }
          const { target, kind, index } = internal;
          const values = Array.from(target[implSymbol]);
          const len = values.length;
          if (index >= len) {
            return newObjectInRealm(globalObject, { value: void 0, done: true });
          }
          const pair = values[index];
          internal.index = index + 1;
          return newObjectInRealm(globalObject, utils.iteratorResult(pair.map(utils.tryWrapperForImpl), kind));
        }
      });
      Object.defineProperty(globalObject, interfaceName, {
        configurable: true,
        writable: true,
        value: URLSearchParams
      });
    };
    var Impl = require_URLSearchParams_impl();
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/URL-impl.js
var require_URL_impl = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/URL-impl.js"(exports2) {
    "use strict";
    var usm = require_url_state_machine();
    var urlencoded = require_urlencoded();
    var URLSearchParams = require_URLSearchParams();
    exports2.implementation = class URLImpl {
      // Unlike the spec, we duplicate some code between the constructor and canParse, because we want to give useful error
      // messages in the constructor that distinguish between the different causes of failure.
      constructor(globalObject, [url, base]) {
        let parsedBase = null;
        if (base !== void 0) {
          parsedBase = usm.basicURLParse(base);
          if (parsedBase === null) {
            throw new TypeError(`Invalid base URL: ${base}`);
          }
        }
        const parsedURL = usm.basicURLParse(url, { baseURL: parsedBase });
        if (parsedURL === null) {
          throw new TypeError(`Invalid URL: ${url}`);
        }
        const query = parsedURL.query !== null ? parsedURL.query : "";
        this._url = parsedURL;
        this._query = URLSearchParams.createImpl(globalObject, [query], { doNotStripQMark: true });
        this._query._url = this;
      }
      static parse(globalObject, input, base) {
        try {
          return new URLImpl(globalObject, [input, base]);
        } catch {
          return null;
        }
      }
      static canParse(url, base) {
        let parsedBase = null;
        if (base !== void 0) {
          parsedBase = usm.basicURLParse(base);
          if (parsedBase === null) {
            return false;
          }
        }
        const parsedURL = usm.basicURLParse(url, { baseURL: parsedBase });
        if (parsedURL === null) {
          return false;
        }
        return true;
      }
      get href() {
        return usm.serializeURL(this._url);
      }
      set href(v) {
        const parsedURL = usm.basicURLParse(v);
        if (parsedURL === null) {
          throw new TypeError(`Invalid URL: ${v}`);
        }
        this._url = parsedURL;
        this._query._list.splice(0);
        const { query } = parsedURL;
        if (query !== null) {
          this._query._list = urlencoded.parseUrlencodedString(query);
        }
      }
      get origin() {
        return usm.serializeURLOrigin(this._url);
      }
      get protocol() {
        return `${this._url.scheme}:`;
      }
      set protocol(v) {
        usm.basicURLParse(`${v}:`, { url: this._url, stateOverride: "scheme start" });
      }
      get username() {
        return this._url.username;
      }
      set username(v) {
        if (usm.cannotHaveAUsernamePasswordPort(this._url)) {
          return;
        }
        usm.setTheUsername(this._url, v);
      }
      get password() {
        return this._url.password;
      }
      set password(v) {
        if (usm.cannotHaveAUsernamePasswordPort(this._url)) {
          return;
        }
        usm.setThePassword(this._url, v);
      }
      get host() {
        const url = this._url;
        if (url.host === null) {
          return "";
        }
        if (url.port === null) {
          return usm.serializeHost(url.host);
        }
        return `${usm.serializeHost(url.host)}:${usm.serializeInteger(url.port)}`;
      }
      set host(v) {
        if (usm.hasAnOpaquePath(this._url)) {
          return;
        }
        usm.basicURLParse(v, { url: this._url, stateOverride: "host" });
      }
      get hostname() {
        if (this._url.host === null) {
          return "";
        }
        return usm.serializeHost(this._url.host);
      }
      set hostname(v) {
        if (usm.hasAnOpaquePath(this._url)) {
          return;
        }
        usm.basicURLParse(v, { url: this._url, stateOverride: "hostname" });
      }
      get port() {
        if (this._url.port === null) {
          return "";
        }
        return usm.serializeInteger(this._url.port);
      }
      set port(v) {
        if (usm.cannotHaveAUsernamePasswordPort(this._url)) {
          return;
        }
        if (v === "") {
          this._url.port = null;
        } else {
          usm.basicURLParse(v, { url: this._url, stateOverride: "port" });
        }
      }
      get pathname() {
        return usm.serializePath(this._url);
      }
      set pathname(v) {
        if (usm.hasAnOpaquePath(this._url)) {
          return;
        }
        this._url.path = [];
        usm.basicURLParse(v, { url: this._url, stateOverride: "path start" });
      }
      get search() {
        if (this._url.query === null || this._url.query === "") {
          return "";
        }
        return `?${this._url.query}`;
      }
      set search(v) {
        const url = this._url;
        if (v === "") {
          url.query = null;
          this._query._list = [];
          return;
        }
        const input = v[0] === "?" ? v.substring(1) : v;
        url.query = "";
        usm.basicURLParse(input, { url, stateOverride: "query" });
        this._query._list = urlencoded.parseUrlencodedString(input);
      }
      get searchParams() {
        return this._query;
      }
      get hash() {
        if (this._url.fragment === null || this._url.fragment === "") {
          return "";
        }
        return `#${this._url.fragment}`;
      }
      set hash(v) {
        if (v === "") {
          this._url.fragment = null;
          return;
        }
        const input = v[0] === "#" ? v.substring(1) : v;
        this._url.fragment = "";
        usm.basicURLParse(input, { url: this._url, stateOverride: "fragment" });
      }
      toJSON() {
        return this.href;
      }
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/URL.js
var require_URL = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/lib/URL.js"(exports2) {
    "use strict";
    var conversions = require_lib();
    var utils = require_utils();
    var implSymbol = utils.implSymbol;
    var ctorRegistrySymbol = utils.ctorRegistrySymbol;
    var interfaceName = "URL";
    exports2.is = (value) => {
      return utils.isObject(value) && utils.hasOwn(value, implSymbol) && value[implSymbol] instanceof Impl.implementation;
    };
    exports2.isImpl = (value) => {
      return utils.isObject(value) && value instanceof Impl.implementation;
    };
    exports2.convert = (globalObject, value, { context = "The provided value" } = {}) => {
      if (exports2.is(value)) {
        return utils.implForWrapper(value);
      }
      throw new globalObject.TypeError(`${context} is not of type 'URL'.`);
    };
    function makeWrapper(globalObject, newTarget) {
      let proto;
      if (newTarget !== void 0) {
        proto = newTarget.prototype;
      }
      if (!utils.isObject(proto)) {
        proto = globalObject[ctorRegistrySymbol]["URL"].prototype;
      }
      return Object.create(proto);
    }
    exports2.create = (globalObject, constructorArgs, privateData) => {
      const wrapper = makeWrapper(globalObject);
      return exports2.setup(wrapper, globalObject, constructorArgs, privateData);
    };
    exports2.createImpl = (globalObject, constructorArgs, privateData) => {
      const wrapper = exports2.create(globalObject, constructorArgs, privateData);
      return utils.implForWrapper(wrapper);
    };
    exports2._internalSetup = (wrapper, globalObject) => {
    };
    exports2.setup = (wrapper, globalObject, constructorArgs = [], privateData = {}) => {
      privateData.wrapper = wrapper;
      exports2._internalSetup(wrapper, globalObject);
      Object.defineProperty(wrapper, implSymbol, {
        value: new Impl.implementation(globalObject, constructorArgs, privateData),
        configurable: true
      });
      wrapper[implSymbol][utils.wrapperSymbol] = wrapper;
      if (Impl.init) {
        Impl.init(wrapper[implSymbol]);
      }
      return wrapper;
    };
    exports2.new = (globalObject, newTarget) => {
      const wrapper = makeWrapper(globalObject, newTarget);
      exports2._internalSetup(wrapper, globalObject);
      Object.defineProperty(wrapper, implSymbol, {
        value: Object.create(Impl.implementation.prototype),
        configurable: true
      });
      wrapper[implSymbol][utils.wrapperSymbol] = wrapper;
      if (Impl.init) {
        Impl.init(wrapper[implSymbol]);
      }
      return wrapper[implSymbol];
    };
    var exposed = /* @__PURE__ */ new Set(["Window", "Worker"]);
    exports2.install = (globalObject, globalNames) => {
      if (!globalNames.some((globalName) => exposed.has(globalName))) {
        return;
      }
      const ctorRegistry = utils.initCtorRegistry(globalObject);
      class URL2 {
        constructor(url) {
          if (arguments.length < 1) {
            throw new globalObject.TypeError(
              `Failed to construct 'URL': 1 argument required, but only ${arguments.length} present.`
            );
          }
          const args = [];
          {
            let curArg = arguments[0];
            curArg = conversions["USVString"](curArg, {
              context: "Failed to construct 'URL': parameter 1",
              globals: globalObject
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            if (curArg !== void 0) {
              curArg = conversions["USVString"](curArg, {
                context: "Failed to construct 'URL': parameter 2",
                globals: globalObject
              });
            }
            args.push(curArg);
          }
          return exports2.setup(Object.create(new.target.prototype), globalObject, args);
        }
        toJSON() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'toJSON' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol].toJSON();
        }
        get href() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get href' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["href"];
        }
        set href(V) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'set href' called on an object that is not a valid instance of URL.");
          }
          V = conversions["USVString"](V, {
            context: "Failed to set the 'href' property on 'URL': The provided value",
            globals: globalObject
          });
          esValue[implSymbol]["href"] = V;
        }
        toString() {
          const esValue = this;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'toString' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["href"];
        }
        get origin() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get origin' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["origin"];
        }
        get protocol() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get protocol' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["protocol"];
        }
        set protocol(V) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'set protocol' called on an object that is not a valid instance of URL.");
          }
          V = conversions["USVString"](V, {
            context: "Failed to set the 'protocol' property on 'URL': The provided value",
            globals: globalObject
          });
          esValue[implSymbol]["protocol"] = V;
        }
        get username() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get username' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["username"];
        }
        set username(V) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'set username' called on an object that is not a valid instance of URL.");
          }
          V = conversions["USVString"](V, {
            context: "Failed to set the 'username' property on 'URL': The provided value",
            globals: globalObject
          });
          esValue[implSymbol]["username"] = V;
        }
        get password() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get password' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["password"];
        }
        set password(V) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'set password' called on an object that is not a valid instance of URL.");
          }
          V = conversions["USVString"](V, {
            context: "Failed to set the 'password' property on 'URL': The provided value",
            globals: globalObject
          });
          esValue[implSymbol]["password"] = V;
        }
        get host() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get host' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["host"];
        }
        set host(V) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'set host' called on an object that is not a valid instance of URL.");
          }
          V = conversions["USVString"](V, {
            context: "Failed to set the 'host' property on 'URL': The provided value",
            globals: globalObject
          });
          esValue[implSymbol]["host"] = V;
        }
        get hostname() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get hostname' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["hostname"];
        }
        set hostname(V) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'set hostname' called on an object that is not a valid instance of URL.");
          }
          V = conversions["USVString"](V, {
            context: "Failed to set the 'hostname' property on 'URL': The provided value",
            globals: globalObject
          });
          esValue[implSymbol]["hostname"] = V;
        }
        get port() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get port' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["port"];
        }
        set port(V) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'set port' called on an object that is not a valid instance of URL.");
          }
          V = conversions["USVString"](V, {
            context: "Failed to set the 'port' property on 'URL': The provided value",
            globals: globalObject
          });
          esValue[implSymbol]["port"] = V;
        }
        get pathname() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get pathname' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["pathname"];
        }
        set pathname(V) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'set pathname' called on an object that is not a valid instance of URL.");
          }
          V = conversions["USVString"](V, {
            context: "Failed to set the 'pathname' property on 'URL': The provided value",
            globals: globalObject
          });
          esValue[implSymbol]["pathname"] = V;
        }
        get search() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get search' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["search"];
        }
        set search(V) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'set search' called on an object that is not a valid instance of URL.");
          }
          V = conversions["USVString"](V, {
            context: "Failed to set the 'search' property on 'URL': The provided value",
            globals: globalObject
          });
          esValue[implSymbol]["search"] = V;
        }
        get searchParams() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get searchParams' called on an object that is not a valid instance of URL.");
          }
          return utils.getSameObject(this, "searchParams", () => {
            return utils.tryWrapperForImpl(esValue[implSymbol]["searchParams"]);
          });
        }
        get hash() {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'get hash' called on an object that is not a valid instance of URL.");
          }
          return esValue[implSymbol]["hash"];
        }
        set hash(V) {
          const esValue = this !== null && this !== void 0 ? this : globalObject;
          if (!exports2.is(esValue)) {
            throw new globalObject.TypeError("'set hash' called on an object that is not a valid instance of URL.");
          }
          V = conversions["USVString"](V, {
            context: "Failed to set the 'hash' property on 'URL': The provided value",
            globals: globalObject
          });
          esValue[implSymbol]["hash"] = V;
        }
        static parse(url) {
          if (arguments.length < 1) {
            throw new globalObject.TypeError(
              `Failed to execute 'parse' on 'URL': 1 argument required, but only ${arguments.length} present.`
            );
          }
          const args = [];
          {
            let curArg = arguments[0];
            curArg = conversions["USVString"](curArg, {
              context: "Failed to execute 'parse' on 'URL': parameter 1",
              globals: globalObject
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            if (curArg !== void 0) {
              curArg = conversions["USVString"](curArg, {
                context: "Failed to execute 'parse' on 'URL': parameter 2",
                globals: globalObject
              });
            }
            args.push(curArg);
          }
          return utils.tryWrapperForImpl(Impl.implementation.parse(globalObject, ...args));
        }
        static canParse(url) {
          if (arguments.length < 1) {
            throw new globalObject.TypeError(
              `Failed to execute 'canParse' on 'URL': 1 argument required, but only ${arguments.length} present.`
            );
          }
          const args = [];
          {
            let curArg = arguments[0];
            curArg = conversions["USVString"](curArg, {
              context: "Failed to execute 'canParse' on 'URL': parameter 1",
              globals: globalObject
            });
            args.push(curArg);
          }
          {
            let curArg = arguments[1];
            if (curArg !== void 0) {
              curArg = conversions["USVString"](curArg, {
                context: "Failed to execute 'canParse' on 'URL': parameter 2",
                globals: globalObject
              });
            }
            args.push(curArg);
          }
          return Impl.implementation.canParse(...args);
        }
      }
      Object.defineProperties(URL2.prototype, {
        toJSON: { enumerable: true },
        href: { enumerable: true },
        toString: { enumerable: true },
        origin: { enumerable: true },
        protocol: { enumerable: true },
        username: { enumerable: true },
        password: { enumerable: true },
        host: { enumerable: true },
        hostname: { enumerable: true },
        port: { enumerable: true },
        pathname: { enumerable: true },
        search: { enumerable: true },
        searchParams: { enumerable: true },
        hash: { enumerable: true },
        [Symbol.toStringTag]: { value: "URL", configurable: true }
      });
      Object.defineProperties(URL2, { parse: { enumerable: true }, canParse: { enumerable: true } });
      ctorRegistry[interfaceName] = URL2;
      Object.defineProperty(globalObject, interfaceName, {
        configurable: true,
        writable: true,
        value: URL2
      });
      if (globalNames.includes("Window")) {
        Object.defineProperty(globalObject, "webkitURL", {
          configurable: true,
          writable: true,
          value: URL2
        });
      }
    };
    var Impl = require_URL_impl();
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/webidl2js-wrapper.js
var require_webidl2js_wrapper = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/webidl2js-wrapper.js"(exports2) {
    "use strict";
    var URL2 = require_URL();
    var URLSearchParams = require_URLSearchParams();
    exports2.URL = URL2;
    exports2.URLSearchParams = URLSearchParams;
  }
});

// vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/index.js
var require_whatwg_url = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/whatwg-url@14.2.0/node_modules/whatwg-url/index.js"(exports2) {
    "use strict";
    var { URL: URL2, URLSearchParams } = require_webidl2js_wrapper();
    var urlStateMachine = require_url_state_machine();
    var percentEncoding = require_percent_encoding();
    var sharedGlobalObject = { Array, Object, Promise, String, TypeError };
    URL2.install(sharedGlobalObject, ["Window"]);
    URLSearchParams.install(sharedGlobalObject, ["Window"]);
    exports2.URL = sharedGlobalObject.URL;
    exports2.URLSearchParams = sharedGlobalObject.URLSearchParams;
    exports2.parseURL = urlStateMachine.parseURL;
    exports2.basicURLParse = urlStateMachine.basicURLParse;
    exports2.serializeURL = urlStateMachine.serializeURL;
    exports2.serializePath = urlStateMachine.serializePath;
    exports2.serializeHost = urlStateMachine.serializeHost;
    exports2.serializeInteger = urlStateMachine.serializeInteger;
    exports2.serializeURLOrigin = urlStateMachine.serializeURLOrigin;
    exports2.setTheUsername = urlStateMachine.setTheUsername;
    exports2.setThePassword = urlStateMachine.setThePassword;
    exports2.cannotHaveAUsernamePasswordPort = urlStateMachine.cannotHaveAUsernamePasswordPort;
    exports2.hasAnOpaquePath = urlStateMachine.hasAnOpaquePath;
    exports2.percentDecodeString = percentEncoding.percentDecodeString;
    exports2.percentDecodeBytes = percentEncoding.percentDecodeBytes;
  }
});

// vendor/Spyglass/packages/locales/lib/locales/en.json
var en_exports = {};
__export(en_exports, {
  default: () => en_default
});
var en_default;
var init_en = __esm({
  "vendor/Spyglass/packages/locales/lib/locales/en.json"() {
    en_default = {
      "analyze-project.cancelled": "Project analysis cancelled after analyzing %0% of %1% files.",
      "analyze-project.done": "Analyzed %0% files.",
      array: "an array",
      boolean: "a boolean",
      "bug-of-mc": "Due to a bug of Minecraft (%0%), %1%. Please Mojang, fix your game",
      "code-action.block-state-sort-keys": "Sort block state",
      "code-action.command-replaceitem": "Update this command to /item \u2026 replace",
      "code-action.fix-file": "Fix all auto-fixable problems in this file",
      "code-action.fix-workspace": "Fix all auto-fixable problems in the workspace",
      "code-action.id-attribute-datafix": "Update this attribute name to 1.16",
      "code-action.add-default-namespace": "Add default namespace",
      "code-action.add-leading-slash": "Add leading slash",
      "code-action.create-undeclared-file": "Create %0% %1% in the same pack",
      "code-action.id-omit-default-namespace": "Omit default namespace",
      "code-action.id-zombified-piglin-datafix": "Change this ID to Zombified Piglin's",
      "code-action.nbt-byte-to-literal": "Convert to a boolean literal",
      "code-action.nbt-compound-sort-keys": "Sort NBT compound tag",
      "code-action.nbt-type-to-byte": "Convert to an NBT byte tag",
      "code-action.nbt-type-to-double": "Convert to an NBT double tag",
      "code-action.nbt-type-to-float": "Convert to an NBT float tag",
      "code-action.nbt-type-to-int": "Convert to an NBT int tag",
      "code-action.nbt-type-to-long": "Convert to an NBT long tag",
      "code-action.nbt-type-to-short": "Convert to an NBT short tag",
      "code-action.nbt-uuid-datafix": "Update this UUID to 1.16",
      "code-action.remove-leading-slash": "Remove leading slash",
      "code-action.remove-trailing-separation": "Remove trailing separation",
      "code-action.selector-sort-keys": "Sort selector argument",
      "code-action.string-double-quote": "Quote this string with double quotation marks",
      "code-action.string-single-quote": "Quote this string with single quotation marks",
      "code-action.string-unquote": "Unquote this string",
      "code-action.vector-align-0.0": "Align this vector to block origin",
      "code-action.vector-align-0.5": "Align this vector to block center",
      comment: "a comment starting with %0%",
      "conjunction.and_2": " and ",
      "conjunction.and_3+_1": ", ",
      "conjunction.and_3+_2": ", and ",
      "conjunction.or_2": " or ",
      "conjunction.or_3+_1": ", ",
      "conjunction.or_3+_2": ", or ",
      "datafix.error.command-replaceitem": "/replaceitem was removed in 20w46a (the second snapshot of 1.17) in favour of /item",
      "duplicate-key": "Duplicate key %0%",
      "ending-quote": "an ending quote %0%",
      entity: "an entity",
      "error.unparseable-content": "Encountered unparseable content",
      expected: "Expected %0%",
      "expected-got": "Expected %0% but got %1%",
      float: "a float",
      "float.between": "a float between %0% and %1%",
      integer: "an integer",
      "integer.between": "an integer between %0% and %1%",
      "invalid-key-combination": "Invalid combination of keys %0%",
      "invalid-regex-pattern": "Invalid regex pattern: %0%",
      "mismatching-regex-pattern": "Value does not match regex: %0%",
      "java-edition.binder.wrong-folder": "Files in the %0% folder are not recognized in loaded version %1%, did you meant to use the %2% folder?",
      "java-edition.binder.wrong-version": "Files in the %0% folder are not recognized in loaded version %1%",
      "java-edition.translation-value.percent-escape-hint": "%0%. If you want to display a literal percent sign, use \u201C%%\u201D instead",
      "json.doc.advancement.display": "Advancement display settings. If present, the advancement will be visible in the advancement tabs.",
      "json.checker.array.length-between": "%0% with length between %1% and %2%",
      "json.checker.object.field.union-empty-members": "Disallowed property",
      "json.checker.item.duplicate": "Duplicate list item",
      "json.checker.property.deprecated": "Property %0% is deprecated",
      "json.checker.property.missing": "Missing property %0%",
      "json.checker.property.unknown": "Unknown property %0%",
      "json.checker.string.hex-color": "a 6-digit hexadecimal number",
      "json.checker.tag-entry.duplicate": "Duplicate tag entry",
      "json.checker.value": "a value",
      "json.node.array": "an array",
      "json.node.boolean": "a boolean",
      "json.node.null": "a null",
      "json.node.number": "a number",
      "json.node.object": "an object",
      "json.node.string": "a string",
      "key-not-following-convention": "Invalid key %0% which doesn't follow %1% convention",
      "linter.diagnostic-message-wrapper": "%0% (rule: %1%)",
      "linter.name-convention.illegal": "Name %0% doesn't match %1%",
      "linter.undeclared-symbol.message": "Cannot find %0% %1%",
      "linter-config-validator.name-convention.type": "Expects a string that contains a regular expression describing the name",
      "linter-config-validator.wrapper": "%0%. See [the documentation](%1) for more information",
      long: "a long",
      "long.between": "a long between %0% and %1%",
      "mcdoc.binder.dispatcher-statement.duplicated-key": "Duplicated dispatcher case %0%",
      "mcdoc.binder.dispatcher-statement.duplicated-key.related": "%0% has already been dispatched here",
      "mcdoc.binder.duplicated-declaration": "Duplicated declaration for %0%",
      "mcdoc.binder.duplicated-declaration.related": "%0% is already declared here",
      "mcdoc.binder.out-of-root": "File %0% is not under the root directory of any mcdoc project; semantic checking will be skipped",
      "mcdoc.binder.path.super-from-root": "Cannot access super of the project root",
      "mcdoc.binder.path.unknown-identifier": "Identifier %0% does not exist in module %1%",
      "mcdoc.binder.path.unknown-module": "Module %0% does not exist",
      "mcdoc.checker.entry.empty-mod-seg": "You cannot put \u201Cmod.mcdoc\u201D under a root directly",
      "mcdoc.checker.inject-clause.unmatched-injection": "Cannot inject %0% with %1%",
      "mcdoc.checker.type-not-assignable": "Type %0% is not assignable to type %1%",
      "mcdoc.checker.reference.unexpected-number-of-type-arguments": "Type %0% requires %1% type arguments, but received %2%",
      "mcdoc.node.compound-definition": "a compound definition",
      "mcdoc.node.enum-definition": "an enum definition",
      "mcdoc.node.identifier": "an identifier",
      "mcdoc.parser.compound-definition.field-type": "a field type",
      "mcdoc.parser.float.illegal": "Encountered illegal float number",
      "mcdoc.parser.identifier.reserved-word": "%0% is a reserved word and cannot be used as an identifier name",
      "mcdoc.parser.identifier.illegal": "%0% doesn't follow the format of %1%",
      "mcdoc.parser.index-body.dynamic-index-not-allowed": "Dynamic indexing is not allowed",
      "mcdoc.parser.inject-clause.definition-expected": "Expected either an enum inject or a compound inject",
      "mcdoc.parser.keyword.separation": "a separation",
      "mcdoc.parser.resource-location.colon-expected": "Expected the colon (%0%) of resource locations",
      "mcdoc.parser.syntax.doc-comment-unexpected": "Doc comments are not allowed here; you might want to replace the three slashes with two slashes",
      "mcdoc.runtime.checker.key-value-pair": "a key-value pair",
      "mcdoc.runtime.checker.range.collection": "collection length to be %0%",
      "mcdoc.runtime.checker.range.concat": "%0% and %1%",
      "mcdoc.runtime.checker.range.left-exclusive": "above %0%",
      "mcdoc.runtime.checker.range.left-inclusive": "at least %0%",
      "mcdoc.runtime.checker.range.right-exclusive": "below %0%",
      "mcdoc.runtime.checker.range.right-inclusive": "at most %0%",
      "mcdoc.runtime.checker.range.number": "numeric value to be %0%",
      "mcdoc.runtime.checker.range.string": "string length to be %0%",
      "mcdoc.runtime.checker.some-missing-keys": "Missing at least one of the keys %0%",
      "mcdoc.runtime.checker.trailing": "Trailing data encountered",
      "mcdoc.runtime.checker.value": "a value",
      "mcdoc.type.boolean": "a boolean",
      "mcdoc.type.byte": "a byte",
      "mcdoc.type.short": "a short",
      "mcdoc.type.int": "an int",
      "mcdoc.type.long": "a long",
      "mcdoc.type.float": "a float",
      "mcdoc.type.double": "a double",
      "mcdoc.type.list": "a list",
      "mcdoc.type.byte_array": "a byte array",
      "mcdoc.type.int_array": "an int array",
      "mcdoc.type.long_array": "a long array",
      "mcdoc.type.string": "a string",
      "mcdoc.type.struct": "a map-like",
      "mcfunction.checker.command.data-modify-unapplicable-operation": "Operation %0% can only be used on %1%; the target path has type %2% instead",
      "mcfunction.completer.block.states.default-value": "Default: %0%",
      "mcfunction.parser.command-too-long": "Command with length %0% is longer than maximum length %1%",
      "mcfunction.parser.duplicate-components": "Duplicate component",
      "mcfunction.parser.entity-selector.arguments.not-applicable": "%0% is not applicable here",
      "mcfunction.parser.entity-selector.arguments.unknown": "Unknown entity selector argument %0%",
      "mcfunction.parser.entity-selector.entities-disallowed": "The selector contains non-player entities",
      "mcfunction.parser.entity-selector.invalid": "Invalid entity selector: \u201C%0%\u201D",
      "mcfunction.parser.entity-selector.multiple-disallowed": "The selector contains multiple entities",
      "mcfunction.parser.entity-selector.player-name.too-long": "Player names cannot be longer than %0% characters",
      "mcfunction.parser.eoc-unexpected": "Expected more arguments",
      "mcfunction.parser.leading-slash": "a leading slash \u201C/\u201D",
      "mcfunction.parser.leading-slash.unexpected": "Unexpected leading slash \u201C/\u201D",
      "mcfunction.parser.macro.at-least-one": "at least one macro argument",
      "mcfunction.parser.macro.disallowed": "Macro lines are only supported since 1.20.2",
      "mcfunction.parser.macro.illegal-key": "Illegal key character: \u201C%0%\u201D",
      "mcfunction.parser.macro.key": "a macro key",
      "mcfunction.parser.no-permission": "Permission level %0% is required, which is higher than %1% defined in config",
      "mcfunction.parser.objective.too-long": "Objective names cannot be longer than %0% characters",
      "mcfunction.parser.range.min>max": "The minimum value %0% is larger than the maximum value %1%",
      "mcfunction.parser.range.span-too-large": "The range size %0% is larger than the maximum %1%",
      "mcfunction.parser.range.span-too-small": "The range size %0% is smaller than the minimum %1%",
      "mcfunction.parser.score_holder.fake-name.too-long": "Fake names cannot be longer than %0% characters",
      "mcfunction.parser.sep": "a space (%0%)",
      "mcfunction.parser.time.below-min": "The time cannot be less than %0% tick(s)",
      "mcfunction.parser.trailing": "Trailing data encountered: %0%",
      "mcfunction.parser.unknown-parser": "Parser %0% hasn't been supported yet",
      "mcfunction.parser.uuid.invalid": "Invalid UUID format",
      "mcfunction.parser.vector.local-disallowed": "Local coordinates disallowed",
      "mcfunction.parser.vector.mixed": "Cannot mix local coordinates and world coordinates together",
      "mcfunction.signature-help.command-documentation": "[Minecraft Wiki: `%0%` command](https://minecraft.fandom.com/wiki/Commands/%0%)",
      "mcfunction.signature-help.argument-parser-documentation": "[Minecraft Wiki: `%0%` argument parser](https://minecraft.fandom.com/wiki/Argument_types#%0%)",
      "missing-key": "Missing key %0%",
      "nbt.checker.block-states.fake-boolean": "Boolean block state values should be quoted",
      "nbt.checker.block-states.unexpected-value-type": "Block state values should be either a string or an int",
      "nbt.checker.block-states.unknown-state": "Unknown block state %0% for the following block(s): %1%",
      "nbt.checker.boolean.out-of-range": "A boolean value should be either %0% or %1%",
      "nbt.checker.collection.length-between": "%0% with length between %1% and %2%",
      "nbt.checker.compound.field.union-empty-members": "Disallowed property",
      "nbt.checker.path.index-out-of-bound": "The provided index %0% is out of bound, as the collection can only have at most %1% elements",
      "nbt.checker.path.unexpected-filter": "Compound filters can only be used on compound tags",
      "nbt.checker.path.unexpected-index": "Indices can only be used on array or list tags",
      "nbt.checker.path.unexpected-key": "String keys can only be specified for compound tags",
      "nbt.node": "a tag",
      "nbt.node.byte": "a byte tag",
      "nbt.node.byte_array": "a byte array tag",
      "nbt.node.compound": "a compound tag",
      "nbt.node.double": "a double tag",
      "nbt.node.float": "a float tag",
      "nbt.node.int": "an int tag",
      "nbt.node.int_array": "an int array tag",
      "nbt.node.list": "a list tag",
      "nbt.node.long": "a long tag",
      "nbt.node.long_array": "a long array tag",
      "nbt.node.path.end": "the end of path",
      "nbt.node.path.filter": "a compound filter",
      "nbt.node.path.index": "an index",
      "nbt.node.path.key": "a key",
      "nbt.node.short": "a short tag",
      "nbt.node.string": "a string tag",
      "nbt.path": "an NBT path",
      "nbt.parser.number.out-of-range": "This looks like %0%, but it is actually %1% due to the numeral value being out of [%2%, %3%]",
      "not-allowed-here": "Value %0% is not allowed here",
      "not-divisible-by": "Value %0% is not divisible by %1%",
      "not-matching-any-child": "Invalid argument type",
      nothing: "nothing",
      number: "a number",
      "number-range": "a number range",
      "number-range.missing-min-and-max": "Expected either a minimum value or a maximum value",
      "number.<=": "a number smaller than or equal to %0%",
      "number.>=": "a number greater than or equal to %0%",
      "number.between": "a number between %0% and %1%",
      object: "an object",
      objective: "an objective",
      "objective-not-following-convention": "Invalid objective %0% which doesn't follow %1% convention",
      "parser.float.illegal": "Illegal float numeral that doesn't follow %0%",
      "parser.integer.illegal": "Illegal integer that doesn't follow %0%",
      "parser.line-continuation-end-of-file": "A line continuation cannot be the end of the file",
      "parser.list.value": "a value",
      "parser.list.trailing-sep": "Trailing separation",
      "parser.long.illegal": "Illegal long numeral that doesn't follow %0%",
      "parser.record.key": "a key",
      "parser.record.trailing-end": "Trailing separation",
      "parser.record.unexpected-char": "Unexpected character %0%",
      "parser.record.value": "a value",
      "parser.resource-location.illegal": "Illegal character(s): %0%",
      "parser.resource-location.namespace-expected": "Namespaces cannot be omitted here",
      "parser.resource-location.tag-disallowed": "Tags are not allowed here",
      "parser.resource-location.tag-required": "Only tags are allowed here",
      "parser.string.illegal-brigadier": "Encountered non-[0-9A-Za-z_.+-] characters in %0%",
      "parser.string.illegal-escape": "Unexpected escape character %0%",
      "parser.string.illegal-quote": "Only %0% can be used to quote strings here",
      "parser.string.illegal-unicode-escape": "Hexadecimal digit expected",
      "progress.initializing.title": "Initializing Spyglass\u2026",
      "progress.reset-project-cache.title": "Resetting Project Cache\u2026",
      "punc.period": ".",
      "punc.quote": "\u201C%0%\u201D",
      quote: `a quote (\u201C'\u201D or \u201C"\u201D)`,
      quote_prefer_double: 'Double quote (\u201C"\u201D) is preferable here',
      quote_prefer_single: "Single quote (\u201C'\u201D) is preferable here",
      "reset-project-cache.analyze-project": "Analyze Project",
      "reset-project-cache.done": "Project cache reset. Only the files that are open in the editor were checked; run Analyze Project to see the problems of the whole project.",
      "resource-location": "a resource location",
      "score-holder": "a score holder",
      "scoreholder-not-following-convention": "Invalid score_holder %0% which doesn't follow %1% convention",
      selector: "a selector",
      "server.feature-unavailable.analyzing-project": "Spyglass is analyzing the project. Semantic information for this document is temporarily unavailable, and comes back on its own once the analysis finishes.",
      "server.new-version": "The Data-pack Language Server has been updated to a newer version: %0%",
      "server.progress.analyze-project.title": "Analyzing project\u2026",
      "server.progress.fixing-workspace.begin": "Fixing all auto-fixable problems in the workspace",
      "server.progress.fixing-workspace.report": "fixing %0%",
      "server.progress.preparing.title": "Preparing Spyglass language features",
      "server.remove-cache-file": "The cache file of DHP was moved to a storage location provided by VSCode. You can safely delete the ugly \u201C.datapack\u201D folder in your workspace root.",
      "server.show-release-notes": "Show Release Notes",
      string: "a string",
      tag: "a tag",
      "tag-not-following-convention": "Invalid tag %0% which doesn't follow %1% convention",
      team: "a team",
      "team-not-following-convention": "Invalid team %0% which doesn't follow %1% convention",
      "text-component": "a text component",
      "time-unit": "a time unit",
      "too-many-block-affected": "Too many blocks in the specified area (maximum %0%, specified %1%)",
      "too-many-chunk-affected": "Too many chunks in the specified area (maximum %0%, specified %1%)",
      "unexpected-character": "Found non [a-z0-9/._-] character(s)",
      "unexpected-datapack-tag": "Tags are not allowed here",
      "unexpected-default-namespace": "Default namespace should be omitted here",
      "unexpected-local-coordinate": "Local coordinate %0% is not allowed",
      "unexpected-nbt": "This tag doesn't exist here",
      "unexpected-nbt-array-type": "Invalid array type %0%. Should be one of \u201CB\u201D, \u201CI\u201D, and \u201CL\u201D",
      "unexpected-nbt-path-filter": "Compound filters are only used for compound tags",
      "unexpected-nbt-path-index": "Indices are only used for lists/arrays tags",
      "unexpected-nbt-path-key": "Keys are only used for compound tags",
      "unexpected-nbt-path-sub": "The current tag doesn't have extra items",
      "unexpected-omitted-default-namespace": "Default namespace shouldn't be omitted here",
      "unexpected-relative-coordinate": "Relative coordinate %0% is not allowed",
      "unexpected-scoreboard-sub-slot": "Only \u201Csidebar\u201D has sub slots",
      "unknown-command": "Unknown command %0%",
      "unknown-escape": "Unexpected escape character %0%",
      "unknown-key": "Unknown key %0%",
      "unquoted-string": "an unquoted string",
      "unsorted-keys": "Unsorted keys",
      uuid: "a UUID",
      vector: "a vector"
    };
  }
});

// vendor/Spyglass/packages/locales/lib/locales/de.json
var de_exports = {};
__export(de_exports, {
  default: () => de_default
});
var de_default;
var init_de = __esm({
  "vendor/Spyglass/packages/locales/lib/locales/de.json"() {
    de_default = {
      array: "ein Array",
      boolean: "einen Wahrheitswert",
      "bug-of-mc": "Aufgrund eines Fehlers in Minecraft (%0%), %1%. Bitte beheben, Mojang danke",
      "code-action.add-default-namespace": "Standardnamensraum hinzuf\xFCgen",
      "code-action.add-leading-slash": "F\xFChrenden Schr\xE4gstrich hinzuf\xFCgen",
      "code-action.block-state-sort-keys": "Blockzust\xE4nde sortieren",
      "code-action.command-replaceitem": "Aktualisiere diesen Befehl zu /item ... replace",
      "code-action.create-undeclared-file": "%0% %1% im selben Paket erstellen",
      "code-action.fix-file": "Alle automatisch behebbaren Probleme in dieser Datei beheben",
      "code-action.fix-workspace": "Alle automatisch behebbaren Probleme im Arbeitsbereich beheben",
      "code-action.id-attribute-datafix": "Den Namen dieses Attributs auf Version 1.16 aktualisieren",
      "code-action.id-complete-default-namespace": "Standardnamensraum vervollst\xE4ndigen",
      "code-action.id-create-file": "%0% im selben Datenpaket erstellen",
      "code-action.id-omit-default-namespace": "Standardnamensraum auslassen",
      "code-action.id-zombified-piglin-datafix": "ID zu zombified_piglin \xE4ndern",
      "code-action.nbt-compound-sort-keys": "NBT-Compound-Eigenschaften sortieren",
      "code-action.nbt-type-to-byte": "In ein NBT-Byte-Tag umwandeln",
      "code-action.nbt-type-to-double": "In ein NBT-Double-Tag umwandeln",
      "code-action.nbt-type-to-float": "In ein NBT-Float-Tag umwandeln",
      "code-action.nbt-type-to-int": "In ein NBT-Int-Tag umwandeln",
      "code-action.nbt-type-to-long": "In ein NBT-Long-Tag umwandeln",
      "code-action.nbt-type-to-short": "In ein NBT-Short-Tag umwandeln",
      "code-action.nbt-uuid-datafix": "Diese UUID auf Version 1.16 aktualisieren",
      "code-action.remove-leading-slash": "F\xFChrenden Schr\xE4gstrich entfernen",
      "code-action.remove-trailing-separation": "Nachlaufende Trennung entfernen",
      "code-action.selector-sort-keys": "Selektor-Argumente sortieren",
      "code-action.string-double-quote": "Diese Zeichenkette in doppelte Anf\xFChrungszeichen setzen",
      "code-action.string-single-quote": "Diese Zeichenkette in einfache Anf\xFChrungszeichen setzen",
      "code-action.string-unquote": "Anf\xFChrungszeichen von dieser Zeichenkette entfernen",
      "code-action.vector-align-0.0": "Diesen Vektor am Ursprung des Blocks ausrichten",
      "code-action.vector-align-0.5": "Diesen Vektor am Zentrum des Blocks ausrichten",
      comment: "ein Kommentar, der mit %0% beginnt",
      "conjunction.and_2": " und ",
      "conjunction.and_3+_1": ", ",
      "conjunction.and_3+_2": ", und ",
      "conjunction.or_2": " oder ",
      "conjunction.or_3+_1": ", ",
      "conjunction.or_3+_2": ", oder ",
      "datafix.error.command-replaceitem": "/replaceitem wurde in 20w46a (dem zweiten Snapshot von 1.17) zugunsten von /item entfernt",
      "duplicate-key": "Doppelter Schl\xFCssel %0%",
      "ending-quote": "ein schlie\xDFendes Anf\xFChrungszeichen %0%",
      entity: "eine Entit\xE4t",
      "error.unparseable-content": "Nicht analysierbarer Inhalt gefunden",
      expected: "%0% erwartet",
      "expected-got": "%0% erwartet, aber %1% erhalten",
      float: "eine Gleitkommazahl",
      "float.between": "eine Gleitkommazahl zwischen %0% und %1%",
      integer: "eine Ganzzahl",
      "integer.between": "eine Ganzzahl zwischen %0% und %1%",
      "invalid-key-combination": "Ung\xFCltige Schl\xFCsselkombination %0%",
      "invalid-regex-pattern": "Ung\xFCltiges Regex-Muster: %0%",
      "java-edition.binder.wrong-folder": "Dateien im Ordner %0% werden in der geladenen Version %1% nicht erkannt, wollten Sie den Ordner %2% verwenden?",
      "java-edition.binder.wrong-version": "Dateien im Ordner %0% werden in der geladenen Version %1% nicht erkannt",
      "java-edition.translation-value.percent-escape-hint": "%0%. Wenn Sie ein w\xF6rtliches Prozentzeichen anzeigen m\xF6chten, verwenden Sie stattdessen \u201E%%\u201C",
      "json.checker.array.length-between": "%0% mit einer L\xE4nge zwischen %1% und %2%",
      "json.checker.item.duplicate": "Gegenstand aus der Liste duplizieren",
      "json.checker.object.field.union-empty-members": "Unerlaubte Eigenschaft",
      "json.checker.property.deprecated": "Eigenschaft %0% ist veraltet",
      "json.checker.property.missing": "Fehlende Eigenschaft %0%",
      "json.checker.property.unknown": "Unbekannte Eigenschaft %0%",
      "json.checker.string.hex-color": "eine sechstellige Hexadezimalzahl",
      "json.checker.tag-entry.duplicate": "Tag-Eintrag duplizieren",
      "json.checker.value": "ein Wert",
      "json.doc.advancement.display": "Anzeigeeinstellungen f\xFCr Fortschritte. Falls vorhanden, wird der Fortschritt in den Fortschrittsregisterkarten angezeigt.",
      "json.node.array": "ein Array",
      "json.node.boolean": "ein Wahrheitswert",
      "json.node.null": "ein null",
      "json.node.number": "eine Zahl",
      "json.node.object": "ein Objekt",
      "json.node.string": "eine Zeichenkette",
      "key-not-following-convention": "Der Schl\xFCssel %0% entspricht nicht der Namenskonvention %1%",
      "linter-config-validator.name-convention.type": "Erwartet eine Zeichenkette, die einen Regex-Ausdruck enth\xE4lt, welcher den Bezeichner beschreibt",
      "linter-config-validator.wrapper": "%0%. Siehe [die Dokumentation](%1) f\xFCr mehr Informationen",
      "linter.diagnostic-message-wrapper": "%0% (Regel: %1%)",
      "linter.name-convention.illegal": "Bezeichner %0% passt nicht zu %1%",
      "linter.undeclared-symbol.message": "Kann %0% %1% nicht finden",
      long: "eine lange Ganzzahl",
      "long.between": "ein long zwischen %0% und %1%",
      "mcdoc.binder.dispatcher-statement.duplicated-key": "Duplizierter Dispatcher-Fall %0%",
      "mcdoc.binder.dispatcher-statement.duplicated-key.related": "%0% wurde bereits hierher versandt",
      "mcdoc.binder.duplicated-declaration": "Deklaration von %0% dupliziert",
      "mcdoc.binder.duplicated-declaration.related": "%0% ist bereits deklariert",
      "mcdoc.binder.out-of-root": "Datei %0% liegt nicht im root-Verzeichnis eines mcdoc-Projektes; Semantische \xDCberpr\xFCfung wird ausgelassen",
      "mcdoc.binder.path.super-from-root": "Zugriff auf Superverzeichnis des Projektstamms nicht m\xF6glich",
      "mcdoc.binder.path.unknown-identifier": "ID %0% existiert im Modul %1% nicht",
      "mcdoc.binder.path.unknown-module": "Modul %0% existiert nicht",
      "mcdoc.checker.entry.empty-mod-seg": "Sie k\xF6nnen \u201Emod.mcdoc\u201C nicht direkt unter einem Stammverzeichnis ablegen",
      "mcdoc.checker.inject-clause.unmatched-injection": "%0% kann nicht mit %1% injiziert werden",
      "mcdoc.checker.reference.unexpected-number-of-type-arguments": "Der Typ %0% erfordert Argumente vom Typ %1%, aber es wurden %2% empfangen",
      "mcdoc.checker.type-not-assignable": "Typ %0% kann nicht dem Typ %1% zugewiesen werden",
      "mcdoc.node.compound-definition": "eine zusammengesetzte Definition",
      "mcdoc.node.enum-definition": "eine Enumerations-Definition",
      "mcdoc.node.identifier": "ein Identifizierer",
      "mcdoc.parser.compound-definition.field-type": "ein Feldtyp",
      "mcdoc.parser.float.illegal": "Ung\xFCltige Flie\xDFkommazahl gefunden",
      "mcdoc.parser.identifier.illegal": "%0% entspricht nicht dem Format von %1%",
      "mcdoc.parser.identifier.reserved-word": "%0% ist ein reserviertes Wort und kann nicht als Identifizierungsname verwendet werden",
      "mcdoc.parser.index-body.dynamic-index-not-allowed": "Dynamische Indizierung ist nicht erlaubt",
      "mcdoc.parser.inject-clause.definition-expected": "Erwartet wurde entweder ein Enum-Inject oder ein Compound-Inject",
      "mcdoc.parser.keyword.separation": "eine Trennung",
      "mcdoc.parser.resource-location.colon-expected": "Erwarteter Doppelpunkt (%0%) der Ressourcenstandorte",
      "mcdoc.parser.syntax.doc-comment-unexpected": "Doc-Kommentare sind hier nicht erlaubt; Sie sollten die drei Schr\xE4gstriche durch zwei Schr\xE4gstriche ersetzen",
      "mcdoc.runtime.checker.key-value-pair": "ein Schl\xFCssel-Wert-Paar",
      "mcdoc.runtime.checker.range.collection": "Kollektionsl\xE4nge soll %0% betragen",
      "mcdoc.runtime.checker.range.concat": "%0% und %1%",
      "mcdoc.runtime.checker.range.left-exclusive": "\xFCber %0%",
      "mcdoc.runtime.checker.range.left-inclusive": "mindestens %0%",
      "mcdoc.runtime.checker.range.number": "numerischer Wert soll %0% sein",
      "mcdoc.runtime.checker.range.right-exclusive": "unter %0%",
      "mcdoc.runtime.checker.range.right-inclusive": "h\xF6chstens %0%",
      "mcdoc.runtime.checker.range.string": "Zeichenkettenl\xE4nge soll %0% sein",
      "mcdoc.runtime.checker.some-missing-keys": "Mindestens einer der Schl\xFCssel fehlt %0%",
      "mcdoc.runtime.checker.trailing": "Nachgestellte Daten gefunden",
      "mcdoc.runtime.checker.value": "ein Wert",
      "mcdoc.type.boolean": "ein Boolescher Wert",
      "mcdoc.type.byte": "ein Byte",
      "mcdoc.type.byte_array": "ein Byte-Array",
      "mcdoc.type.double": "ein Double",
      "mcdoc.type.float": "ein Float",
      "mcdoc.type.int": "ein Integer",
      "mcdoc.type.int_array": "ein Integer-Array",
      "mcdoc.type.list": "eine Liste",
      "mcdoc.type.long": "ein Long",
      "mcdoc.type.long_array": "ein Long-Array",
      "mcdoc.type.short": "ein Short",
      "mcdoc.type.string": "ein String",
      "mcdoc.type.struct": "eine karten\xE4hnliche",
      "mcfunction.checker.command.data-modify-unapplicable-operation": "Operation %0% kann nur auf %1% angewendet werden; Zielpfad hat stattdessen Type %2%",
      "mcfunction.completer.block.states.default-value": "Standard: %0%",
      "mcfunction.parser.command-too-long": "Befehl mit L\xE4nge %0% ist l\xE4nger als die maximale L\xE4nge %1%",
      "mcfunction.parser.duplicate-components": "Doppelte Komponente",
      "mcfunction.parser.entity-selector.arguments.not-applicable": "%0% kann hier nicht angewendet werden",
      "mcfunction.parser.entity-selector.arguments.unknown": "Unbekanntes Entit\xE4ts-Auswahl Argument %0%",
      "mcfunction.parser.entity-selector.entities-disallowed": "Der Selektor enth\xE4lt Nicht-Spieler-Entit\xE4ten",
      "mcfunction.parser.entity-selector.invalid": "Ung\xFCltiger Entit\xE4tsselektor: \u201E%0%\u201C",
      "mcfunction.parser.entity-selector.multiple-disallowed": "Der Selektor enth\xE4lt mehrere Entit\xE4ten",
      "mcfunction.parser.entity-selector.player-name.too-long": "Spielernamen k\xF6nnen nicht l\xE4nger als %0% Zeichen sein",
      "mcfunction.parser.eoc-unexpected": "Mehr Argumente erwartet",
      "mcfunction.parser.leading-slash": "einen f\xFChrenden Schr\xE4gstrich \u201E/\u201C",
      "mcfunction.parser.leading-slash.unexpected": "Unerwarteter f\xFChrender Schr\xE4gstrich \u201E/\u201C",
      "mcfunction.parser.macro.at-least-one": "mindestens ein Makro-Argument",
      "mcfunction.parser.macro.disallowed": "Makro-Zeilen werden erst seit Version 1.20.2 unterst\xFCtzt",
      "mcfunction.parser.macro.illegal-key": "Unzul\xE4ssiges Schl\xFCsselzeichen: \u201E%0%\u201C",
      "mcfunction.parser.macro.key": "eine Makro-Taste",
      "mcfunction.parser.no-permission": "Die Berechtigungsstufe %0% ist erforderlich, die h\xF6her ist als die in der Konfiguration definierte Stufe %1%",
      "mcfunction.parser.objective.too-long": "Objektivnamen d\xFCrfen nicht l\xE4nger als %0% Zeichen sein",
      "mcfunction.parser.range.min>max": "Der Mindestwert %0% ist gr\xF6\xDFer als Maximalwert %1%",
      "mcfunction.parser.range.span-too-large": "Der Bereichswert %0% ist gr\xF6\xDFer als der Maximalwert %1%",
      "mcfunction.parser.range.span-too-small": "Der Bereichswert %0% ist kleiner als der Mindestwert %1%",
      "mcfunction.parser.score_holder.fake-name.too-long": "Fake-Namen d\xFCrfen nicht l\xE4nger als %0% Zeichen sein",
      "mcfunction.parser.sep": "ein Leerzeichen (%0%)",
      "mcfunction.parser.trailing": "Nachgestellte Daten gefunden: %0%",
      "mcfunction.parser.unknown-parser": "Der Parser %0% wird noch nicht unterst\xFCtzt",
      "mcfunction.parser.uuid.invalid": "Ung\xFCltiges UUID Format",
      "mcfunction.parser.vector.local-disallowed": "Lokale Koordinaten nicht zul\xE4ssig",
      "mcfunction.parser.vector.mixed": "Lokale Koordinaten und Weltkoordinaten k\xF6nnen nicht miteinander kombiniert werden",
      "mcfunction.signature-help.argument-parser-documentation": "[Minecraft Wiki: Argument-Parser `%0%`](https://minecraft.fandom.com/wiki/Argument_types#%0%)",
      "mcfunction.signature-help.command-documentation": "[Minecraft Wiki: Befehl `%0%`](https://minecraft.fandom.com/wiki/Commands/%0%)",
      "mismatching-regex-pattern": "Wert stimmt nicht mit Regex \xFCberein: %0%",
      "missing-key": "Fehlender Schl\xFCssel %0%",
      "nbt.checker.block-states.fake-boolean": "Boolesche Blockzustandswerte sollten in Anf\xFChrungszeichen gesetzt werden",
      "nbt.checker.block-states.unexpected-value-type": "Blockzustandswerte sollten entweder eine Zeichenkette oder eine Ganzzahl sein",
      "nbt.checker.block-states.unknown-state": "Unbekannter Blockstatus %0% f\xFCr die folgenden Bl\xF6cke: %1%",
      "nbt.checker.boolean.out-of-range": "Ein boolescher Wert sollte entweder %0% oder %1% sein",
      "nbt.checker.collection.length-between": "%0% mit L\xE4nge zwischen %1% und %2%",
      "nbt.checker.compound.field.union-empty-members": "Unerlaubte Eigenschaft",
      "nbt.checker.path.index-out-of-bound": "Der angegebene Index %0% liegt au\xDFerhalb des Bereichs, da die Sammlung h\xF6chstens %1% Elemente enthalten kann",
      "nbt.checker.path.unexpected-filter": "Zusammengesetzte Filter k\xF6nnen nur f\xFCr zusammengesetzte Tags verwendet werden",
      "nbt.checker.path.unexpected-index": "Indizes k\xF6nnen nur f\xFCr Array- oder Listen-Tags verwendet werden",
      "nbt.checker.path.unexpected-key": "String-Schl\xFCssel k\xF6nnen nur f\xFCr zusammengesetzte Tags angegeben werden",
      "nbt.node": "ein Tag",
      "nbt.node.byte": "ein Byte-Tag",
      "nbt.node.byte_array": "ein Byte-Array-Tag",
      "nbt.node.compound": "ein zusammengesetztes Tag",
      "nbt.node.double": "ein Double-Tag",
      "nbt.node.float": "ein Float-Tag",
      "nbt.node.int": "ein Integer-Tag",
      "nbt.node.int_array": "ein Integer-Array-Tag",
      "nbt.node.list": "ein Listen-Tag",
      "nbt.node.long": "ein Long-Tag",
      "nbt.node.long_array": "ein Long-Array-Tag",
      "nbt.node.path.end": "das Ende des Pfades",
      "nbt.node.path.filter": "ein zusammengesetzter Filter",
      "nbt.node.path.index": "ein Index",
      "nbt.node.path.key": "ein Schl\xFCssel",
      "nbt.node.short": "ein Short-Tag",
      "nbt.node.string": "ein String-Tag",
      "nbt.parser.number.out-of-range": "Dies sieht aus wie %0%, ist aber tats\xE4chlich %1%, da der Zahlenwert au\xDFerhalb von [%2%, %3%] liegt",
      "nbt.path": "ein NBT-Pfad",
      "not-allowed-here": "Der Wert %0% ist hier nicht erlaubt",
      "not-divisible-by": "Der Wert %0% ist nicht durch %1% teilbar",
      "not-matching-any-child": "Ung\xFCltiger Argumenttyp",
      nothing: "nichts",
      number: "eine Zahl",
      "number-range": "einen Wertebereich",
      "number-range.missing-min-and-max": "Minimaler oder maximaler Wert erwartet",
      "number.<=": "eine Zahl kleiner oder gleich %0%",
      "number.>=": "eine Zahl gr\xF6\xDFer oder gleich %0%",
      "number.between": "eine Zahl zwischen %0% und %1%",
      object: "ein Objekt",
      objective: "ein Ziel",
      "objective-not-following-convention": "Ung\xFCltiges Ziel %0%, das nicht der Konvention %1% entspricht",
      "parser.float.illegal": "Unzul\xE4ssige Gleitkommazahl, die nicht %0% folgt",
      "parser.integer.illegal": "Unzul\xE4ssige Ganzzahl, die nicht %0% folgt",
      "parser.line-continuation-end-of-file": "Eine Zeilenfortsetzung darf nicht das Ende der Datei sein",
      "parser.list.trailing-sep": "Nachlaufende Trennung",
      "parser.list.value": "ein Wert",
      "parser.long.illegal": "Unzul\xE4ssige Long Zahl, die nicht %0% folgt",
      "parser.record.key": "ein Schl\xFCssel",
      "parser.record.trailing-end": "Nachlaufende Trennung",
      "parser.record.unexpected-char": "Unerwartetes Zeichen %0%",
      "parser.record.value": "ein Wert",
      "parser.resource-location.illegal": "Unzul\xE4ssige(s) Zeichen: %0%",
      "parser.resource-location.namespace-expected": "Namensr\xE4ume d\xFCrfen hier nicht weggelassen werden",
      "parser.resource-location.tag-disallowed": "Tags sind hier nicht erlaubt",
      "parser.resource-location.tag-required": "Nur Tags sind hier erlaubt",
      "parser.string.illegal-brigadier": "In %0% sind andere Zeichen als [0-9A-Za-z_.+-] aufgetreten",
      "parser.string.illegal-escape": "Unerwartetes Escape-Zeichen %0%",
      "parser.string.illegal-quote": "Nur %0% kann hier als Anf\xFChrungszeichen f\xFCr Zeichenketten verwendet werden",
      "parser.string.illegal-unicode-escape": "Hexadezimalziffer erwartet",
      "progress.initializing.title": "Spyglass wird initialisiert\u2026",
      "progress.reset-project-cache.title": "Projekt-Cache wird zur\xFCckgesetzt\u2026",
      "punc.period": ".",
      "punc.quote": "\u201E%0%\u201C",
      quote: "ein Anf\xFChrungszeichen (\u201E'\u201C oder \u201E'\u201C)",
      quote_prefer_double: 'Doppelte Anf\xFChrungszeichen (\u201E"\u201C) sind hier zu bevorzugen',
      quote_prefer_single: "Einfache Anf\xFChrungszeichen (\u201E'\u201C) sind hier zu bevorzugen",
      "resource-location": "einen Ressourcenstandort",
      "score-holder": "einen Punktehalter",
      "scoreholder-not-following-convention": "Ung\xFCltiger Punktehalter %0%, der nicht der Konvention %1% entspricht",
      selector: "einen Selektor",
      "server.new-version": "Der Datapack Language Server wurde aktualisiert: %0%",
      "server.progress.fixing-workspace.begin": "Behebe alle automatisch behebbaren Probleme im Arbeitsbereich",
      "server.progress.fixing-workspace.report": "behebe %0%",
      "server.progress.preparing.title": "Vorbereiten der Spyglass-Sprachfunktionen",
      "server.remove-cache-file": "Der Cache von DHP wurde in ein Verzeichnis von VSCode verschoben. Der \u201E.datapack\u201C-Ordner im Arbeitsbereich kann nun gel\xF6scht werden.",
      "server.show-release-notes": "Versionsinformationen anzeigen",
      string: "eine Zeichenkette",
      tag: "einen Tag",
      "tag-not-following-convention": "Ung\xFCltiger Tag %0%, der nicht der Konvention %1% entspricht",
      team: "ein Team",
      "team-not-following-convention": "Ung\xFCltiges Team %0%, das nicht der Konvention %1% entspricht",
      "text-component": "eine Textkomponente",
      "time-unit": "eine Zeiteinheit",
      "too-many-block-affected": "Zu viele Bl\xF6cke im angegebenen Bereich (maximal %0%, angegeben %1%)",
      "too-many-chunk-affected": "Zu viele Chunks im angegebenen Bereich (maximal %0%, angegeben %1%)",
      "unexpected-character": "Zeichen gefunden, die nicht [a-z0-9/._-] entsprechen",
      "unexpected-datapack-tag": "Aliasse sind hier nicht erlaubt",
      "unexpected-default-namespace": "Der Standardnamensraum sollte hier ausgelassen werden",
      "unexpected-local-coordinate": "Lokale Koordinate %0% ist nicht erlaubt",
      "unexpected-nbt": "Diese Eigenschaft existiert hier nicht",
      "unexpected-nbt-array-type": "Ung\xFCltiger Array-Typ %0%. Sollte entweder \u201EB\u201C, \u201EI\u201C oder \u201EL\u201C sein",
      "unexpected-nbt-path-filter": "Pfadfilter funktionieren nur mit Compound-Eigenschaften",
      "unexpected-nbt-path-index": "Indizes funktionieren nur mit Listen oder Array-Eigenschaften",
      "unexpected-nbt-path-key": "Schl\xFCssel funktionieren nur mit Compound-Eigenschaften",
      "unexpected-nbt-path-sub": "Die aktuelle Eigenschaft hat keine weiteren Elemente",
      "unexpected-omitted-default-namespace": "Der Standardnamensraum kann hier nicht ausgelassen werden",
      "unexpected-relative-coordinate": "Die relative Koordinate %0% ist nicht erlaubt",
      "unexpected-scoreboard-sub-slot": "Nur \u201Esidebar\u201C hat Unterkategorien",
      "unknown-command": "Unbekannter Befehl %0%",
      "unknown-escape": "Unerwartetes Escape-Zeichen %0%",
      "unknown-key": "Unbekannter Schl\xFCssel %0%",
      "unquoted-string": "eine Zeichenkette ohne Anf\xFChrungszeichen",
      "unsorted-keys": "Unsortierte Schl\xFCssel",
      uuid: "eine UUID",
      vector: "einen Vektor"
    };
  }
});

// vendor/Spyglass/packages/locales/lib/locales/es.json
var es_exports = {};
__export(es_exports, {
  default: () => es_default
});
var es_default;
var init_es = __esm({
  "vendor/Spyglass/packages/locales/lib/locales/es.json"() {
    es_default = {
      array: "un array",
      boolean: "un booleano",
      "bug-of-mc": "Debido a un error de Minecraft (%0%), %1%. Por favor Mojang, arreglen su juego",
      "code-action.block-state-sort-keys": "Discriminar estado de bloque (block state)",
      "code-action.command-replaceitem": "Actualizar este commando a /item ... replace",
      "code-action.fix-file": "Arreglar todos los problemas auto-arreglables en este archivo",
      "code-action.fix-workspace": "Arreglar todos los problemas auto-arreglables en este espacio de trabajo",
      "code-action.id-attribute-datafix": "Actualizar este nombre de atributo a la 1.16",
      "code-action.id-complete-default-namespace": "Completar el namespace por defecto",
      "code-action.id-create-file": "Crear %0% en el mismo paquete de datos",
      "code-action.id-omit-default-namespace": "Omitir namespace por defecto",
      "code-action.id-zombified-piglin-datafix": "Cambiar este identificador por el del Piglin Zombificado",
      "code-action.nbt-compound-sort-keys": "Discriminar etiqueta compuesta de NBT",
      "code-action.nbt-type-to-byte": "Convertir a una etiqueta NBT de octeto (byte)",
      "code-action.nbt-type-to-double": "Convertir a una etiqueta NBT de coma flotante doble (double)",
      "code-action.nbt-type-to-float": "Convertir a una etiqueta NBT de coma flotante (float)",
      "code-action.nbt-type-to-int": "Convertir a una etiqueta NBT de n\xFAmero entero (int)",
      "code-action.nbt-type-to-long": "Convertir a una etiqueta NBT de n\xFAmero largo (long)",
      "code-action.nbt-type-to-short": "Convertir a una etiqueta NBT de n\xFAmero corto (short)",
      "code-action.nbt-uuid-datafix": "Actualizar este Identificador \xDAnico a la 1.16",
      "code-action.selector-sort-keys": "Discriminar por argumentos de selector",
      "code-action.string-double-quote": 'A\xF1adir comillas dobles (") a esta cadena',
      "code-action.string-single-quote": 'A\xF1adir comillas singular (") a esta cadena',
      "code-action.string-unquote": "Remover comillas de esta cadena",
      "code-action.vector-align-0.0": "Alinear este vector al punto de origen del bloque",
      "code-action.vector-align-0.5": "Alinear este vector al centro del bloque",
      comment: "un comentario comenzando con %0%",
      "conjunction.and_2": " y ",
      "conjunction.and_3+_1": ", ",
      "conjunction.and_3+_2": ", y ",
      "conjunction.or_2": " o ",
      "conjunction.or_3+_1": ", ",
      "conjunction.or_3+_2": ", o ",
      "datafix.error.command-replaceitem": "/replaceitem fue removido en la 20w46a (segunda snapshot de la 1.17) en favor de /item",
      "duplicate-key": "Llave duplicada %0%",
      "ending-quote": "una comilla cerrando %0%",
      entity: "una entidad",
      "error.unparseable-content": "Contenido no analizable encontrado",
      expected: "Esperado %0%",
      "expected-got": "Esperado %0% pero se encontr\xF3 %0%",
      float: "un n\xFAmero de coma flotante (float)",
      "float.between": "un n\xFAmero de coma flotante (float) entre %0% y %1%",
      integer: "un n\xFAmero entero",
      "integer.between": "un n\xFAmero entero entre %0% y %1%",
      "json.checker.item.duplicate": "Lista de objetos duplicados",
      "json.checker.property.deprecated": "Propiedad %0% es obsoleta",
      "json.checker.property.missing": "Propiedad %0% faltante",
      "json.checker.property.unknown": "Propiedad %0% desconocida",
      "json.checker.string.hex-color": "un n\xFAmero hexademical de 6 d\xEDgitos",
      "json.checker.tag-entry.duplicate": "Entrada de etiqueta duplicada",
      "json.doc.advancement.display": "Configuraci\xF3n de visualizaci\xF3n del avance. Si est\xE1 presenta, el avance ser\xE1 visible en la pesta\xF1a de Progresos.",
      "key-not-following-convention": "Llave %0% invalida por no seguir la convenci\xF3n %1%",
      "linter-config-validator.name-convention.type": "Espera una cadena que contenga una expresi\xF3n regular describiendo el nombre",
      "linter-config-validator.wrapper": "%0%. Vea [la documentaci\xF3n](%1) para m\xE1s informaci\xF3n",
      "linter.diagnostic-message-wrapper": "%0% (regla: %1%)",
      "linter.name-convention.illegal": "El nombre %0% no coincide con %1%",
      "linter.undeclared-symbol.message": "No se pudo encontrar %0% %1%",
      long: "un n\xFAmero largo (long)",
      "mcdoc.binder.duplicated-declaration": "Declaraci\xF3n duplicada para %0%",
      "mcdoc.binder.duplicated-declaration.related": "%0% ya ha sido declarado aqu\xED",
      "mcdoc.binder.out-of-root": "El archivo %0% no esta bajo el directorio raiz de ning\xFAn proyecto de mcdoc; se omitir\xE1 el revisado de sem\xE1ntica",
      "mcdoc.binder.path.super-from-root": "No se puede acceder a la super de la ra\xEDz del proyecto",
      "mcdoc.binder.path.unknown-identifier": "El identificador %0% no existe en el m\xF3dulo %1%",
      "mcdoc.binder.path.unknown-module": "El m\xF3dulo %0% no existe",
      "mcdoc.checker.entry.empty-mod-seg": "No puedes colocar \u201Cmod.mcdoc\u201D bajo una ra\xEDz directamente",
      "mcdoc.checker.inject-clause.unmatched-injection": "No se puede injectar %0% con %1%",
      "mcdoc.checker.type-not-assignable": "Tipo %0% no es asignable a tipo %1%",
      "mcdoc.node.compound-definition": "una definici\xF3n compuesta",
      "mcdoc.node.identifier": "un identificador",
      "mcdoc.parser.float.illegal": "Se econtr\xF3 un n\xFAmero de coma flotante (float) ilegal",
      "mcdoc.parser.identifier.illegal": "%0% no sigue el formato de %1%",
      "mcdoc.parser.identifier.reserved-word": "%0% es una palabra reservada y no puede ser usado como nombre identificador",
      "mcdoc.parser.index-body.dynamic-index-not-allowed": "El \xEDndexado din\xE1mico no est\xE1 permitido",
      "mcdoc.parser.keyword.separation": "una separaci\xF3n",
      "mcfunction.checker.command.data-modify-unapplicable-operation": "Operaci\xF3n %0% s\xF3lo puede ser usada con %1%; el camino del objetivo tiene, en cambio, %2%",
      "mcfunction.completer.block.states.default-value": "For defecto: %0%",
      "mcfunction.parser.entity-selector.arguments.not-applicable": "%0% no es aplicable aqu\xED",
      "mcfunction.parser.entity-selector.arguments.unknown": "Argumento de selector de entidades desconocido %0%",
      "mcfunction.parser.entity-selector.entities-disallowed": "El selector contiene entidades que no son jugadores",
      "mcfunction.parser.entity-selector.multiple-disallowed": "El selector contiene multiples entidades",
      "mcfunction.parser.entity-selector.player-name.too-long": "Los nombres de jugadores no pueden tener m\xE1s de %0% caracteres",
      "mcfunction.parser.eoc-unexpected": "M\xE1s argumentos esperados",
      "mcfunction.parser.no-permission": "Se requiere permiso de nivel %0%, el cual es mayor que el definido en configuraci\xF3n: %1%",
      "mcfunction.parser.objective.too-long": "Los nombres de los objetivos no pueden tener m\xE1s de %0% caracteres",
      "mcfunction.parser.range.min>max": "El valor m\xEDnimo (%0%) es m\xE1s largo que el valor m\xE1ximo (%1%)",
      "mcfunction.parser.score_holder.fake-name.too-long": "Nombres falsos no pueden tener m\xE1s de %0% caracteres",
      "mcfunction.parser.sep": "un espacio (%0%)",
      "mcfunction.parser.unknown-parser": "El analizador %0% a\xFAn no es soportado",
      "mcfunction.parser.uuid.invalid": "Formato de Identificador \xDAnico inv\xE1lido",
      "mcfunction.parser.vector.local-disallowed": "No est\xE1n permitidas las coordenadas locales",
      "mcfunction.parser.vector.mixed": "No se pueden mezclar juntas las coordenadas locales y coordenadas del mundo",
      "mcfunction.signature-help.argument-parser-documentation": "[Minecraft Wiki: argumento `%0%` de Brigadier](https://minecraft.fandom.com/wiki/Argument_types#%0%)",
      "mcfunction.signature-help.command-documentation": "[Minecraft Wiki: comando `%0%`](https://minecraft.fandom.com/wiki/Commands/%0%)",
      "missing-key": "Llave faltante %0%",
      "nbt.checker.block-states.fake-boolean": "Valores de estado de bloque binarios deber\xEDan estar marcados con comillas",
      "nbt.checker.block-states.unexpected-value-type": "Los valores de estado de bloque deber\xEDan ser, ya sea, una cadena o un n\xFAmero entero (int)",
      "nbt.checker.block-states.unknown-state": "Estado de bloque %0% desconocido para el(los) siguiente(s) bloque(s): %1%",
      "nbt.checker.boolean.out-of-range": "Un valor booleano deber\xEDa ser, ya sea, %0% o %1%",
      "nbt.checker.collection.length-between": "%0% con una longitud de entre %1% y %2%",
      "nbt.checker.compound.field.union-empty-members": "Propiedad no permitida",
      "nbt.checker.path.index-out-of-bound": "El \xEDndice proporcionado (%0%) est\xE1 fuera de los l\xEDmites, ya que la colecci\xF3n s\xF3lo puede tener, al menos %1% elementos",
      "nbt.checker.path.unexpected-filter": "Los filtros de datos compuestos s\xF3lo pueden ser usados en etiquetas compuestas",
      "nbt.checker.path.unexpected-index": "\xCDndices s\xF3lo pueden ser usados en arrays o en listas con etiquetas",
      "nbt.checker.path.unexpected-key": "S\xF3lo pueden especificarse llaves de cadena para etiquetas compuestas",
      "nbt.node": "una etiqueta",
      "nbt.node.byte": "una etiqueta de tipo octeto (byte)",
      "nbt.node.byte_array": "una etiqueta de array de tipo octeto (byte)",
      "nbt.node.compound": "una etiqueta compuesta",
      "nbt.node.double": "una etiqueta de tipo coma flotante doble (double)",
      "nbt.node.float": "una etiqueta de coma flotante (float)",
      "nbt.node.int": "una etiqueta de n\xFAmero entero (int)",
      "nbt.node.int_array": "una etiqueta de array de n\xFAmero entero (int)",
      "nbt.node.list": "una etiqueta de lista",
      "nbt.node.long": "una etiqueta de n\xFAmero largo (long)",
      "nbt.node.long_array": "una etiqueta de array de n\xFAmero largo (long)",
      "nbt.node.path.end": "el final del camino",
      "nbt.node.path.filter": "un filtro compuesto",
      "nbt.node.path.index": "un \xEDndice",
      "nbt.node.path.key": "una llave",
      "nbt.node.short": "una etiqueta de n\xFAmero corto (short)",
      "nbt.node.string": "una etiqueta de cadena",
      "nbt.parser.number.out-of-range": "Esto luce similar a %0%, pero de hecho es %1% debido al valor num\xE9rico estando fuera de [%2%, %3%]",
      "not-matching-any-child": "Tipo de argumento inv\xE1lido",
      nothing: "nada",
      number: "un n\xFAmero",
      "number-range": "un rango num\xE9rico",
      "number-range.missing-min-and-max": "Se esperaba, ya sea, un valor m\xEDnimo o un valor m\xE1ximo",
      "number.<=": "un n\xFAmero igual o menor a %0%",
      "number.>=": "un n\xFAmero igual o mayor que %0%",
      "number.between": "un n\xFAmero entre %0% y %1%",
      object: "un objeto",
      objective: "un objetivo",
      "objective-not-following-convention": "Objetivo %0% inv\xE1lido que no sigue la convenci\xF3n %1%",
      "parser.float.illegal": "N\xFAmero de coma flotante (float) illegal por no segu\xEDr %0%",
      "parser.integer.illegal": "N\xFAmero entero (int) illegal por no segu\xEDr %0%",
      "parser.list.value": "un valor",
      "parser.record.key": "una llave",
      "parser.record.unexpected-char": "Caracter %0% inesperado",
      "parser.string.illegal-brigadier": "Se encontraron caracteres que no entran entre los caracteres permitidos [0-9A-Za-z_.+-] en %0%",
      "parser.string.illegal-escape": "Escape de caracter %0% inesperado",
      "parser.string.illegal-quote": "Solo %0% pueden ser usados para marcar cardenas aqu\xED",
      "parser.string.illegal-unicode-escape": "D\xEDgito hexadecimal esperado",
      "punc.period": ".",
      "punc.quote": "\u201C%0%\u201D",
      quote: `comillas (\u201C'\u201D o \u201C"\u201D)`,
      quote_prefer_double: 'Comillas dobles (\u201C"\u201D) son preferidas aqu\xED',
      quote_prefer_single: "Comillas singulares (\u201C'\u201D) son preferidas aqu\xED",
      "resource-location": "posici\xF3n de recurso",
      "score-holder": "una vacante de puntaje",
      "scoreholder-not-following-convention": "Vacante de puntaje %0% inv\xE1lida por no seguir la convenci\xF3n %1%",
      "server.new-version": "El Servidor del Lenguaje Data-pack ha sido actualizado a una nueva versi\xF3n: %0%",
      "server.progress.fixing-workspace.begin": "Reparando todos los errors auto-reparables en el espacio de trabajo",
      "server.progress.fixing-workspace.report": "arreglando %0%",
      "server.progress.preparing.title": "Preparando funciones del lenguaje Spyglass",
      "server.remove-cache-file": "El archivo cach\xE9 de DHP fue movido a una localizaci\xF3n provisionada por VSCode. Ahora puedes remover la fea carpeta \u201C.datapack\u201D en la ra\xEDz de tu espacio de trabajo.",
      "server.show-release-notes": "Mostrar Notas de Lanzamientos",
      string: "una cadena",
      tag: "una etiqueta",
      "tag-not-following-convention": "Etiqueta %0% inv\xE1lido"
    };
  }
});

// vendor/Spyglass/packages/locales/lib/locales/fr.json
var fr_exports = {};
__export(fr_exports, {
  default: () => fr_default
});
var fr_default;
var init_fr = __esm({
  "vendor/Spyglass/packages/locales/lib/locales/fr.json"() {
    fr_default = {
      array: "un tableau",
      boolean: "un bool\xE9en",
      "bug-of-mc": "\xC0 cause d'un bug de Minecraft (%0%), %1%. S'il vous pla\xEEt Mojang, corrigez votre jeu",
      "code-action.add-default-namespace": "Ajouter un espace de nommage par d\xE9faut",
      "code-action.block-state-sort-keys": "Trier les \xE9tats de bloc",
      "code-action.command-replaceitem": "Mettre \xE0 jour cette commande sous la forme /item ... replace",
      "code-action.create-undeclared-file": "Cr\xE9er %0% %1% dans le m\xEAme pack",
      "code-action.fix-file": "Corriger tous les probl\xE8mes auto-corrigibles dans ce fichier",
      "code-action.fix-workspace": "Corriger tous les probl\xE8mes auto-corrigibles dans l'espace de travail",
      "code-action.id-attribute-datafix": "Mettre \xE0 jour ce nom d'attribut pour la 1.16",
      "code-action.id-complete-default-namespace": "Compl\xE9ter l'espace de nommage par d\xE9faut",
      "code-action.id-create-file": "Cr\xE9er %0% dans le m\xEAme pack de donn\xE9es",
      "code-action.id-omit-default-namespace": "Omettre l'espace de nommage par d\xE9faut",
      "code-action.id-zombified-piglin-datafix": "Changer cet ID en celui du Piglin zombifi\xE9",
      "code-action.nbt-compound-sort-keys": "Trier les cl\xE9s du compound NBT",
      "code-action.nbt-type-to-byte": "Convertir en octet NBT",
      "code-action.nbt-type-to-double": "Convertir en double NBT",
      "code-action.nbt-type-to-float": "Convertir en un flottant NBT",
      "code-action.nbt-type-to-int": "Convertir en entier NBT",
      "code-action.nbt-type-to-long": "Convertir en long NBT",
      "code-action.nbt-type-to-short": "Convertir en short NBT",
      "code-action.nbt-uuid-datafix": "Mettre \xE0 jour cet UUID pour la 1.16",
      "code-action.selector-sort-keys": "Trier les arguments du s\xE9lecteur",
      "code-action.string-double-quote": "Encadrer cette cha\xEEne de caract\xE8res avec des guillemets",
      "code-action.string-single-quote": "Encadrer cette cha\xEEne de caract\xE8res avec des apostrophes",
      "code-action.string-unquote": "Enlever les d\xE9limiteurs autour de cette cha\xEEne de caract\xE8res",
      "code-action.vector-align-0.0": "Aligner ce vecteur \xE0 l'origine du bloc",
      "code-action.vector-align-0.5": "Aligner ce vecteur au centre du bloc",
      comment: "un commentaire commen\xE7ant par %0%",
      "conjunction.and_2": " et ",
      "conjunction.and_3+_1": ", ",
      "conjunction.and_3+_2": ", et ",
      "conjunction.or_2": " ou ",
      "conjunction.or_3+_1": ", ",
      "conjunction.or_3+_2": ", ou ",
      "datafix.error.command-replaceitem": "/replaceitem a \xE9t\xE9 enlev\xE9 en 20w46a (la deuxi\xE8me snapshot de la 1.17) en faveur de /item",
      "duplicate-key": "Cl\xE9 duplique %0%",
      "ending-quote": "un guillemet de fermeture %0%",
      entity: "une entit\xE9",
      "error.unparseable-content": "Rencontr\xE9 du contenu non interpr\xE9table",
      expected: "%0% attendu",
      "expected-got": "Attendu %0% mais obtenu %1%",
      float: "un flottant",
      "float.between": "un flottant entre %0% et %1%",
      integer: "un integer",
      "integer.between": "un integer entre %0% et %1%",
      "invalid-key-combination": "Combinaison de touches %0% invalide",
      "invalid-regex-pattern": "Motif de regex invalide: %0%",
      "java-edition.binder.wrong-folder": "Les fichiers dans le dossier %0% ne sont pas reconnus dans la version charg\xE9e %1%, ne vouliez vous pas plut\xF4t utiliser le dossier %2% ?",
      "java-edition.binder.wrong-version": "Les fichiers dans le dossier %0% ne sont pas reconnus dans la version charg\xE9e %1%",
      "java-edition.translation-value.percent-escape-hint": "%0%. Si vous voulez afficher un signe pourcent, utilisez \u201C%%\u201D \xE0 la place",
      "json.checker.array.length-between": "%0% avec une longueur entre %1% et %2%",
      "json.checker.item.duplicate": "Dupliquer la liste d'objets",
      "json.checker.object.field.union-empty-members": "Propri\xE9t\xE9 refus\xE9e",
      "json.checker.property.deprecated": "La propri\xE9t\xE9 %0% est obsol\xE8te",
      "json.checker.property.missing": "Propri\xE9t\xE9 %0% manquante",
      "json.checker.property.unknown": "Propri\xE9t\xE9 %0% inconnue",
      "json.checker.string.hex-color": "un nombre hexad\xE9cimal \xE0 six chiffres",
      "json.checker.tag-entry.duplicate": "Dupliquer la liste de tag",
      "json.checker.value": "une valeur",
      "json.doc.advancement.display": "Param\xE8tres d'affichages du progr\xE8s. Si pr\xE9sent, le progr\xE8s sera visible dans les onglets de progr\xE8s.",
      "json.node.array": "un tableau",
      "json.node.boolean": "un bool\xE9en",
      "json.node.null": "un null",
      "json.node.number": "un nombre",
      "json.node.object": "un objet",
      "json.node.string": "une cha\xEEne de caract\xE8res",
      "key-not-following-convention": "Cl\xE9 invalide %0% qui ne suit pas la convention %1%",
      "linter-config-validator.name-convention.type": "Attend un cha\xEEne de caract\xE8res contenant une expression r\xE9guli\xE8re qui d\xE9crit le nom",
      "linter-config-validator.wrapper": "%0%. Lisez [la documentation](%1) pour plus d'informations",
      "linter.diagnostic-message-wrapper": "%0% (r\xE8gle : %1%)",
      "linter.name-convention.illegal": "Le nom %0% ne correspond pas \xE0 %1%",
      "linter.undeclared-symbol.message": "N'arrive pas \xE0 trouver %0% %1%",
      long: "un long",
      "long.between": "un long entre %0% et %1%",
      "mcdoc.binder.dispatcher-statement.duplicated-key": "Cas de r\xE9partiteur dupliqu\xE9 %0%",
      "mcdoc.binder.dispatcher-statement.duplicated-key.related": "%0% a d\xE9j\xE0 \xE9t\xE9 envoy\xE9 ici",
      "mcdoc.binder.duplicated-declaration": "D\xE9claration dupliqu\xE9e pour %0%",
      "mcdoc.binder.duplicated-declaration.related": "%0% est d\xE9j\xE0 d\xE9clar\xE9 ici",
      "mcdoc.binder.out-of-root": "Le fichier %0% ne se trouve pas dans le r\xE9pertoire racine d'un projet mcdoc ; la v\xE9rification s\xE9mantique sera ignor\xE9e",
      "mcdoc.binder.path.super-from-root": "Impossible d'acc\xE9der au super de la racine du projet",
      "mcdoc.binder.path.unknown-identifier": "L'identificateur %0% n'existe pas dans le module %1%",
      "mcdoc.binder.path.unknown-module": "Le module %0% n'existe pas",
      "mcdoc.checker.entry.empty-mod-seg": 'Vous ne pouvez pas mettre "mod.mcdoc" \xE0 la racine',
      "mcdoc.checker.inject-clause.unmatched-injection": "Impossible d'injecter %0% avec %1%",
      "mcdoc.checker.type-not-assignable": "Le type %0% n'est pas assignable au type %1%",
      "mcdoc.node.compound-definition": "une d\xE9finition compos\xE9e",
      "mcdoc.node.enum-definition": "une d\xE9finition \xE9num\xE9r\xE9e",
      "mcdoc.node.identifier": "un identifiant",
      "mcdoc.parser.compound-definition.field-type": "un type de champ",
      "mcdoc.parser.float.illegal": "Nombre flottant ill\xE9gal rencontr\xE9",
      "mcdoc.parser.identifier.illegal": "%0% ne respecte pas le format de %1%",
      "mcdoc.parser.identifier.reserved-word": "%0% est un mot r\xE9serv\xE9 et ne peut \xEAtre utilis\xE9 comme nom d'identifiant",
      "mcdoc.parser.index-body.dynamic-index-not-allowed": "L'indexation dynamique n'est pas autoris\xE9e",
      "mcdoc.parser.inject-clause.definition-expected": "Attendu soit une injection \xE9num\xE9r\xE9e, soit une injection compos\xE9e",
      "mcdoc.parser.keyword.separation": "une s\xE9paration",
      "mcdoc.parser.resource-location.colon-expected": "Attendu les deux-points (%0 %) aux emplacements de ressources",
      "mcdoc.parser.syntax.doc-comment-unexpected": "Les commentaires de documentation ne sont pas autoris\xE9s ici\xA0; vous devrez peut-\xEAtre remplacer les trois barres obliques par deux barres obliques",
      "mcdoc.runtime.checker.key-value-pair": "une paire cl\xE9-valeur",
      "mcdoc.runtime.checker.range.concat": "%0% et %1%",
      "mcdoc.runtime.checker.range.left-exclusive": "au-dessus de %0%",
      "mcdoc.runtime.checker.range.left-inclusive": "au moins %0%",
      "mcdoc.runtime.checker.range.right-exclusive": "en-dessous de %0%",
      "mcdoc.runtime.checker.range.right-inclusive": "au plus %0%",
      "mcdoc.runtime.checker.some-missing-keys": "Il manque au moins une des cl\xE9s %0%",
      "mcdoc.runtime.checker.value": "une valeur",
      "mcdoc.type.boolean": "un bool\xE9en",
      "mcfunction.checker.command.data-modify-unapplicable-operation": "L'op\xE9ration %0% ne peut \xEAtre utilis\xE9 que sur %1%; le chemin cible a \xE0 la place un type %2%",
      "mcfunction.completer.block.states.default-value": "D\xE9faut : %0%",
      "mcfunction.parser.entity-selector.arguments.not-applicable": "%0% n'est pas applicable ici",
      "mcfunction.parser.entity-selector.arguments.unknown": "Argument de s\xE9lecteur d'entit\xE9 inconnu %0%",
      "mcfunction.parser.entity-selector.entities-disallowed": "Le s\xE9lecteur contient des entit\xE9s non joueur",
      "mcfunction.parser.entity-selector.multiple-disallowed": "Le s\xE9lecteur contient plusieurs entit\xE9s",
      "mcfunction.parser.entity-selector.player-name.too-long": "Les noms de joueurs ne peuvent pas avoir plus de %0% caract\xE8res",
      "mcfunction.parser.eoc-unexpected": "Plus d'arguments attendus",
      "mcfunction.parser.leading-slash": "une barre oblique \u201C/\u201D",
      "mcfunction.parser.leading-slash.unexpected": "Slash \u201C/\u201D inattendu",
      "mcfunction.parser.no-permission": "Le niveau de permission %0% est requis, mais le niveau de permission d\xE9fini en configuration est seulement %1%",
      "mcfunction.parser.objective.too-long": "Les noms d'objectifs ne peuvent pas avoir plus que %0% caract\xE8res",
      "mcfunction.parser.range.min>max": "La valeur minimale %0% est plus grande que la valeur maximale %1%",
      "mcfunction.parser.score_holder.fake-name.too-long": "Les faux noms ne peuvent pas avoir plus que %0% caract\xE8res",
      "mcfunction.parser.sep": "un espace (%0%)",
      "mcfunction.parser.trailing": "Trouv\xE9 des donn\xE9es suppl\xE9mentaires \xE0 la fin",
      "mcfunction.parser.unknown-parser": "L'analyseur %0% n'est pas support\xE9 pour le moment",
      "mcfunction.parser.uuid.invalid": "Format d'UUID invalide",
      "mcfunction.parser.vector.local-disallowed": "Coordonn\xE9es locales interdites",
      "mcfunction.parser.vector.mixed": "Les coordonn\xE9es locales et absolues/relatives ne peuvent pas \xEAtre m\xE9lang\xE9es",
      "mcfunction.signature-help.command-documentation": "[Wiki Minecraft : commande `%0%`](https://minecraft.fandom.com/wiki/Commands/%0%)",
      "mismatching-regex-pattern": "La valeur ne correspond pas \xE0 la regex: %0%",
      "missing-key": "Cl\xE9 %0% manquante",
      "nbt.checker.block-states.fake-boolean": "Les \xE9tats de blocs bool\xE9ens doivent \xEAtre mises entre guillemets",
      "nbt.checker.block-states.unexpected-value-type": "Les valeurs des \xE9tats de blocs doivent \xEAtre soit une cha\xEEne de caract\xE8res soit un nombre entier",
      "nbt.checker.block-states.unknown-state": "\xC9tat de bloc %0% inconnu pour le(s) bloc(s) suivant(s) : %1%",
      "nbt.checker.boolean.out-of-range": "Une valeur bool\xE9enne devrait \xEAtre soit %0% soit %1%",
      "nbt.checker.collection.length-between": "%0% de longueur comprise entre %1% et %2%",
      "nbt.checker.compound.field.union-empty-members": "Propri\xE9t\xE9 interdite",
      "nbt.checker.path.index-out-of-bound": "L'indice %0% fourni est hors limite, car la collection ne peut contenir que %1% d'\xE9l\xE9ments maximum",
      "nbt.checker.path.unexpected-filter": "Les filtres compos\xE9s ne peuvent \xEAtre utilis\xE9s que sur des \xE9tiquettes compos\xE9es",
      "nbt.checker.path.unexpected-index": "Les indices ne peuvent \xEAtre utilis\xE9s que dans des tableaux ou des listes",
      "nbt.checker.path.unexpected-key": "Les cl\xE9s de type cha\xEEne ne peuvent \xEAtre sp\xE9cifi\xE9es que pour les \xE9tiquettes compos\xE9es",
      "nbt.node": "un tag",
      "nbt.node.byte": "un octet",
      "nbt.node.byte_array": "un tableau d'octets",
      "nbt.node.compound": "un tag compos\xE9",
      "nbt.node.double": "un tag de nombre double",
      "nbt.node.float": "un tag de nombre flottant",
      "nbt.node.int": "un tag de nombre entier",
      "nbt.node.int_array": "un tag de liste d'entier",
      "nbt.node.list": "un tag de liste",
      "nbt.node.long": "un tag d'entier long",
      "nbt.node.long_array": "un tag de liste d'entier long",
      "nbt.node.path.end": "La fin du chemin",
      "nbt.node.path.filter": "un filtre compos\xE9",
      "nbt.node.path.index": "un indice",
      "nbt.node.path.key": "une cl\xE9",
      "nbt.node.short": "une \xE9tiquette courte",
      "nbt.node.string": "un tag \xE0 cha\xEEne de caract\xE8res",
      "nbt.parser.number.out-of-range": "Cela ressemble \xE0 %0%, mais c'est en fait %1% car la valeur du chiffre est hors de [%2%, %3%]",
      "not-matching-any-child": "Type d'argument invalide",
      nothing: "rien",
      number: "un nombre",
      "number-range": "un intervalle de valeur",
      "number-range.missing-min-and-max": "Attendu une valeure minimale ou une valeure maximale",
      "number.<=": "un nombre inf\xE9rieur ou \xE9gal \xE0 %0%",
      "number.>=": "un nombre sup\xE9rieur ou \xE9gal \xE0 %0%",
      "number.between": "un nombre entre %0% et %1%",
      object: "un objet",
      objective: "un objectif",
      "objective-not-following-convention": "L'objectif %0% est invalide car elle ne respecte pas la convention %1%",
      "parser.float.illegal": "Chiffre flottant ill\xE9gal qui ne suit pas %0%",
      "parser.integer.illegal": "Entier ill\xE9gal qui ne suit pas %0%",
      "parser.list.trailing-sep": "S\xE9paration \xE0 la fin",
      "parser.list.value": "une valeur",
      "parser.record.key": "une cl\xE9",
      "parser.record.trailing-end": "S\xE9paration \xE0 la fin",
      "parser.record.unexpected-char": "Caract\xE8re %0% inattendu",
      "parser.record.value": "une valeur",
      "parser.resource-location.illegal": "Caract\xE8re(s) inattendu(s) : %0%",
      "parser.resource-location.namespace-expected": "Les espaces de noms ne peuvent pas \xEAtre omis ici",
      "parser.resource-location.tag-disallowed": "Les tags ne sont pas autoris\xE9s ici",
      "parser.string.illegal-brigadier": "Des caract\xE8res autres que [0-9A-Za-z_.+-] ont \xE9t\xE9 rencontr\xE9s dans %0%",
      "parser.string.illegal-escape": "Caract\xE8re d'\xE9chappement inattendu %0%",
      "parser.string.illegal-quote": "Seuls %0% peuvent \xEAtre utilis\xE9s pour citer des cha\xEEnes de caract\xE8res",
      "parser.string.illegal-unicode-escape": "Chiffre hexad\xE9cimal attendu",
      "punc.period": ".",
      "punc.quote": "\u201C%0%\u201D",
      quote: `un guillemet (\u201C"\u201D) ou une apostrophe (\u201C'\u201D)`,
      quote_prefer_double: 'Des guillemets (\u201C"\u201D) sont pr\xE9f\xE9rables ici',
      quote_prefer_single: "Une apostrophe (\u201C'\u201D) est pr\xE9f\xE9rable ici",
      "resource-location": "un emplacement de ressource",
      "score-holder": "un score holder",
      "scoreholder-not-following-convention": "Le score_holder %0% est invalide car il ne respecte pas la convention %1%",
      "server.new-version": "Le Data-pack Language Server a \xE9t\xE9 mis \xE0 jour vers une version plus r\xE9cente : %0%",
      "server.progress.fixing-workspace.begin": "Correction de tous les probl\xE8mes auto-corrigibles dans l'espace de travail",
      "server.progress.fixing-workspace.report": "correction de %0%",
      "server.progress.preparing.title": "Pr\xE9paration des caract\xE9ristiques du langage Spyglass",
      "server.remove-cache-file": "Le fichier de cache a \xE9t\xE9 d\xE9plac\xE9 au chemin donn\xE9 par VSCode. Vous pouvez supprimer sans risque le dossier \u201C.datapack\u201D du dossier racine de votre espace de travail.",
      "server.show-release-notes": "Afficher les notes de version",
      string: "un string",
      tag: "un tag",
      "tag-not-following-convention": "Le tag %0% est invalide car il ne respecte pas la convention %1%",
      team: "une \xE9quipe",
      "team-not-following-convention": "L'\xE9quipe %0% est invalide car elle ne respecte pas la convention %1%",
      "time-unit": "une unit\xE9 de temps",
      "too-many-block-affected": "Trop de blocs dans la zone sp\xE9cifi\xE9e (%0% au maximum, %1% sp\xE9cifi\xE9s)",
      "too-many-chunk-affected": "Trop de tron\xE7ons dans la zone sp\xE9cifi\xE9e (maximum %0%, sp\xE9cifi\xE9 %1%)",
      "unexpected-character": "Trouv\xE9 un caract\xE8re(s) non-[a-z0-9/._-]",
      "unexpected-datapack-tag": "Les tags ne sont pas admis ici",
      "unexpected-default-namespace": "L'espace de nommage par d\xE9faut devrait \xEAtre omis ici",
      "unexpected-local-coordinate": "La coordonn\xE9e locale %0% n'est pas admise",
      "unexpected-nbt": "Ce tag n\u2019existe pas",
      "unexpected-nbt-array-type": "Type de tableau invalide %0%. Devrait \xEAtre \u201CB\u201D, \u201CI\u201D, ou \u201CL\u201D",
      "unexpected-nbt-path-filter": "Les filtres de champs sont seulement utilis\xE9s pour les tags de champs",
      "unexpected-nbt-path-index": "Les indices sont seulement utilis\xE9s pour les tags de listes/tableaux",
      "unexpected-nbt-path-key": "Les cl\xE9s sont seulement utilis\xE9es pour les tags de champs",
      "unexpected-nbt-path-sub": "Ce tag n'a pas d'items suppl\xE9mentaires",
      "unexpected-omitted-default-namespace": "L'espace de nom par d\xE9faut ne peut \xEAtre omis ici",
      "unexpected-relative-coordinate": "La coordonn\xE9e relative %0% n'est pas admise",
      "unexpected-scoreboard-sub-slot": "Seulement \u201Csidebar\u201D a des sous-emplacements",
      "unknown-command": "Commande inconnue %0%",
      "unknown-escape": "Caract\xE8re d'\xE9chappement %0% inattendu",
      "unknown-key": "Cl\xE9 inconnue %0%",
      "unquoted-string": "une cha\xEEne de caract\xE8res sans d\xE9limiteurs",
      "unsorted-keys": "Cl\xE9s non tri\xE9es",
      uuid: "un UUID",
      vector: "un vecteur"
    };
  }
});

// vendor/Spyglass/packages/locales/lib/locales/it.json
var it_exports = {};
__export(it_exports, {
  default: () => it_default
});
var it_default;
var init_it = __esm({
  "vendor/Spyglass/packages/locales/lib/locales/it.json"() {
    it_default = {
      array: "un array",
      boolean: "un booleano",
      "code-action.block-state-sort-keys": "Ordina stato blocco",
      "code-action.fix-file": "Aggiusta tutti i problemi auto-aggiustabili in questo file",
      "code-action.fix-workspace": "Aggiusta tutti i problemi auto-aggiustabili nel spazio di lavoro",
      "code-action.id-attribute-datafix": "Aggiorna il nome di questo attributo a 1.16",
      "code-action.id-complete-default-namespace": "Completa il namespace predefinito",
      "code-action.id-omit-default-namespace": "Ommetti il namespace predefinito",
      "code-action.id-zombified-piglin-datafix": "Cambia questo ID a quello di un Piglin Zombificato",
      "code-action.nbt-compound-sort-keys": "Ordina i tag NBT composti",
      "code-action.nbt-type-to-byte": "Converti in un tag NBT di byte",
      "code-action.nbt-type-to-double": "Converti in un tag NBT double",
      "code-action.nbt-type-to-float": "Converti in un tag NBT float",
      "code-action.nbt-type-to-int": "Converti in un tag NBT int",
      "code-action.nbt-type-to-long": "Converti in un tag NBT long",
      "code-action.nbt-type-to-short": "Converti in un tag NBT short",
      "code-action.nbt-uuid-datafix": "Aggiorna questo UUID a 1.16",
      "code-action.selector-sort-keys": "Ordina gli argomenti di selettore",
      "code-action.string-double-quote": "Quota questa stringa con doppie virgolette",
      "code-action.string-single-quote": "Quota questa stringa con singole virgolette",
      "code-action.string-unquote": "De-quota questa stringa",
      "code-action.vector-align-0.0": "Allinea questo vettore all'origine del blocco",
      "code-action.vector-align-0.5": "Allinea questo vettore al centro del blocco",
      "conjunction.and_2": " e ",
      "conjunction.and_3+_1": ", ",
      "conjunction.and_3+_2": ", e ",
      "conjunction.or_2": " o ",
      "conjunction.or_3+_1": ", ",
      "conjunction.or_3+_2": ", o ",
      "duplicate-key": "Chiave duplicate %0%",
      "ending-quote": "quotazione finale %0%",
      entity: "un'entit\xE0",
      expected: "Previsto %0%",
      "expected-got": "Aspettato %0% ma ricevuto %1%",
      integer: "un numero intero",
      "integer.between": "un numero intero da %0% a %1%",
      "key-not-following-convention": "Chiave invalida %0% che non segue il convegno %1%",
      long: "un long",
      "mcfunction.parser.leading-slash.unexpected": "Barra '/' inaspettata",
      "not-matching-any-child": "Fallito a combaciare con qualsiasi figli nell'albero del sintassi del commando",
      nothing: "niente",
      number: "un numero",
      "number-range": "un intervallo di numeri",
      "number-range.missing-min-and-max": "Aspettato un valore minimo o massimo",
      "number.<=": "un numero meno o uguale a %0%",
      "number.>=": "un numero maggiore o uguale a %0%",
      "number.between": "un numero da %0% a %1%",
      objective: "un oggettivo",
      "punc.period": ".",
      "punc.quote": "'%0%'",
      quote: `una quotazione ('"o"')`,
      "score-holder": "un contenitore di punteggio",
      "server.new-version": "Il Server di Linguaggio Datapack \xE9 stato aggiornato a una nuova versione: %0%",
      "server.remove-cache-file": "Il file del cache di DHP \xE8 stato spostato in un luogo in memoria da VSCose. Ora puoi tranquillamente cancellare il brutto file '.datapack' nel tuo spazio di lavoro.",
      "server.show-release-notes": "Mostra appunti di pubblicazione",
      string: "uno string",
      tag: "un tag",
      team: "una squadra",
      "time-unit": "un unit\xE0 di tempo",
      "too-many-block-affected": "Troppi blocchi nell'area (massimo: %0%, specificati: %1%)",
      "unexpected-character": "Trovati caratteri che non sono da a-z, da 0-9 o [/._-]",
      "unexpected-datapack-tag": "I tag non sono permessi qui",
      "unexpected-default-namespace": "Namespace predefinito dovrebbe essere ommesso qui",
      "unexpected-local-coordinate": "La coordinata locale %0% non \xE8 permessa",
      "unexpected-nbt": "Questo tag non esiste qui",
      "unexpected-nbt-array-type": "Tipo di array invalido %0%. Deve essere un tipo 'B', 'I' o 'L'",
      "unexpected-nbt-path-filter": "Filtri composti sono esclusivamente usati per i tag composti",
      "unexpected-nbt-path-index": "Gli indici sono solo usati per le liste, gli tag e gli array",
      "unexpected-nbt-path-key": "Le chiavi sono solo usati per i tag composti",
      "unexpected-nbt-path-sub": "Il tag corrente non ha elementi extra",
      "unexpected-omitted-default-namespace": "Il namespace predefinito non pu\xF2 essere omesso qui",
      "unexpected-relative-coordinate": "Coordinata %0% non \xE8 permessa",
      "unexpected-scoreboard-sub-slot": "Solo il 'sidebar' ha sub-posti",
      "unknown-command": "Commando sconosciuto",
      "unknown-key": "Chiave sconisciuta",
      "unquoted-string": "una stringa non quotata",
      "unsorted-keys": "Chiavi non ordinati",
      uuid: "un UUID",
      vector: "Un vettore"
    };
  }
});

// vendor/Spyglass/packages/locales/lib/locales/ja.json
var ja_exports = {};
__export(ja_exports, {
  default: () => ja_default
});
var ja_default;
var init_ja = __esm({
  "vendor/Spyglass/packages/locales/lib/locales/ja.json"() {
    ja_default = {
      array: "\u914D\u5217\u578B",
      boolean: "boolean\u578B",
      "bug-of-mc": "Minecraft\uFF08%0%\uFF09\u306E\u30D0\u30B0\u306E\u305B\u3044\u3067\u3001%1%\u3002\u3069\u3046\u304BMojang\u3055\u3093\u3001\u30B2\u30FC\u30E0\u3092\u4FEE\u6B63\u3057\u3066\u304F\u3060\u3055\u3044",
      "code-action.add-default-namespace": "\u30C7\u30D5\u30A9\u30EB\u30C8\u306E\u540D\u524D\u7A7A\u9593\u3092\u8FFD\u52A0",
      "code-action.add-leading-slash": "\u5148\u982D\u306B\u30B9\u30E9\u30C3\u30B7\u30E5\u3092\u8FFD\u52A0",
      "code-action.block-state-sort-keys": "block state\u3092\u30BD\u30FC\u30C8\u3059\u308B",
      "code-action.command-replaceitem": "\u3053\u306E\u30B3\u30DE\u30F3\u30C9\u3092/item ... replace\u306B\u66F4\u65B0\u3057\u307E\u3059",
      "code-action.create-undeclared-file": "\u540C\u3058\u30D1\u30C3\u30AF\u5185\u306B %0% \u306E %1% \u3092\u4F5C\u6210\u3059\u308B",
      "code-action.fix-file": "\u3053\u306E\u30D5\u30A1\u30A4\u30EB\u306E\u4FEE\u6B63\u53EF\u80FD\u306A\u554F\u984C\u3092\u4E00\u62EC\u4FEE\u6B63\u3059\u308B",
      "code-action.fix-workspace": "\u3053\u306E\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u5185\u306E\u3059\u3079\u3066\u306E\u4FEE\u6B63\u53EF\u80FD\u306A\u554F\u984C\u3092\u4E00\u62EC\u4FEE\u6B63\u3059\u308B",
      "code-action.id-attribute-datafix": "\u3053\u306Eattribute\u306Ename\u30921.16\u306B\u66F4\u65B0\u3059\u308B",
      "code-action.id-complete-default-namespace": "\u30C7\u30D5\u30A9\u30EB\u30C8\u306E\u540D\u524D\u7A7A\u9593\u3092\u88DC\u5B8C\u3059\u308B",
      "code-action.id-create-file": "\u540C\u3058\u30C7\u30FC\u30BF\u30D1\u30C3\u30AF\u5185\u306B%0%\u3092\u4F5C\u6210",
      "code-action.id-omit-default-namespace": "\u30C7\u30D5\u30A9\u30EB\u30C8\u306E\u540D\u524D\u7A7A\u9593\u3092\u7701\u7565\u3059\u308B",
      "code-action.id-zombified-piglin-datafix": "\u3053\u306EID\u3092zombified_piglin\u306B\u5909\u66F4\u3057\u307E\u3059",
      "code-action.nbt-compound-sort-keys": "NBT Compound\u30BF\u30B0\u3092\u30BD\u30FC\u30C8\u3059\u308B",
      "code-action.nbt-type-to-byte": "byte\u578B\u306ENBT\u30BF\u30B0\u306B\u5909\u63DB\u3059\u308B",
      "code-action.nbt-type-to-double": "double\u578B\u306ENBT\u30BF\u30B0\u306B\u5909\u63DB\u3059\u308B",
      "code-action.nbt-type-to-float": "float\u578B\u306ENBT\u30BF\u30B0\u306B\u5909\u63DB\u3059\u308B",
      "code-action.nbt-type-to-int": "int\u578B\u306ENBT\u30BF\u30B0\u306B\u5909\u63DB\u3059\u308B",
      "code-action.nbt-type-to-long": "long\u578B\u306ENBT\u30BF\u30B0\u306B\u5909\u63DB\u3059\u308B",
      "code-action.nbt-type-to-short": "short\u578B\u306ENBT\u30BF\u30B0\u306B\u5909\u63DB\u3059\u308B",
      "code-action.nbt-uuid-datafix": "\u3053\u306EUUID\u30921.16\u306B\u66F4\u65B0\u3059\u308B",
      "code-action.remove-leading-slash": "\u5148\u982D\u306E\u30B9\u30E9\u30C3\u30B7\u30E5\u3092\u524A\u9664",
      "code-action.remove-trailing-separation": "\u672B\u5C3E\u306E\u533A\u5207\u308A\u3092\u524A\u9664\u3059\u308B",
      "code-action.selector-sort-keys": "\u30BB\u30EC\u30AF\u30BF\u30FC\u306E\u5F15\u6570\u3092\u30BD\u30FC\u30C8\u3059\u308B",
      "code-action.string-double-quote": "\u3053\u306E\u6587\u5B57\u5217\u3092\u4E8C\u91CD\u5F15\u7528\u7B26\u3067\u56F2\u3080",
      "code-action.string-single-quote": "\u3053\u306E\u6587\u5B57\u5217\u3092\u4E00\u91CD\u5F15\u7528\u7B26\u3067\u56F2\u3080",
      "code-action.string-unquote": "\u3053\u306E\u6587\u5B57\u5217\u306E\u5F15\u7528\u7B26\u3092\u5916\u3059",
      "code-action.vector-align-0.0": "\u5EA7\u6A19\u306E\u5024\u3092\u30D6\u30ED\u30C3\u30AF\u306E\u539F\u70B9\u306B\u63C3\u3048\u308B",
      "code-action.vector-align-0.5": "\u5EA7\u6A19\u306E\u5024\u3092\u30D6\u30ED\u30C3\u30AF\u306E\u4E2D\u5FC3\u306B\u63C3\u3048\u308B",
      comment: "\u30B3\u30E1\u30F3\u30C8\u306F%0%\u3067\u59CB\u307E\u308A\u307E\u3059",
      "conjunction.and_2": " \u3068 ",
      "conjunction.and_3+_1": "\u3068 ",
      "conjunction.and_3+_2": "\u3068 ",
      "conjunction.or_2": " \u307E\u305F\u306F ",
      "conjunction.or_3+_1": "\u304B ",
      "conjunction.or_3+_2": "\u3082\u3057\u304F\u306F ",
      "datafix.error.command-replaceitem": "/replaceitem\u306F20w46a (1.17\u306E2\u56DE\u76EE\u306E\u30B9\u30CA\u30C3\u30D7\u30B7\u30E7\u30C3\u30C8)\u3067\u524A\u9664\u3055\u308C\u3001/item\u306B\u7F6E\u304D\u63DB\u308F\u308A\u307E\u3057\u305F",
      "duplicate-key": "\u30AD\u30FC %0% \u306F\u91CD\u8907\u3057\u3066\u307E\u3059",
      "ending-quote": "\u6587\u5B57\u5217\u3092\u9589\u3058\u308B\u5F15\u7528\u7B26 %0%",
      entity: "\u30A8\u30F3\u30C6\u30A3\u30C6\u30A3",
      "error.unparseable-content": "\u89E3\u91C8\u4E0D\u80FD\u306A\u5185\u5BB9\u304C\u898B\u3064\u304B\u308A\u307E\u3057\u305F",
      expected: "%0%\u304C\u5FC5\u8981\u3067\u3059",
      "expected-got": "%0%\u304C\u5FC5\u8981\u3067\u3059\u304C%1%\u304C\u78BA\u8A8D\u3055\u308C\u307E\u3057\u305F",
      float: "float\u578B",
      "float.between": "float\u578B\u306F%0% ~ %1%\u306E\u7BC4\u56F2\u3067\u3059",
      integer: "int\u578B",
      "integer.between": "int\u578B\u306F%0% ~ %1%\u306E\u7BC4\u56F2\u306E\u5024\u3067\u3059",
      "invalid-key-combination": "%0% \u3068\u3044\u3046\u30AD\u30FC\u306E\u7D44\u307F\u5408\u308F\u305B\u306F\u7121\u52B9\u3067\u3059",
      "invalid-regex-pattern": "\u7121\u52B9\u306A\u6B63\u898F\u8868\u73FE\u3067\u3059: %0%",
      "java-edition.binder.wrong-folder": "%0% \u30D5\u30A9\u30EB\u30C0\u5185\u306E\u30D5\u30A1\u30A4\u30EB\u306F\u3001\u8AAD\u307F\u8FBC\u307E\u308C\u305F\u30D0\u30FC\u30B8\u30E7\u30F3 %1% \u3067\u306F\u8A8D\u8B58\u3055\u308C\u307E\u305B\u3093\u3002%2% \u30D5\u30A9\u30EB\u30C0\u3092\u4F7F\u7528\u3059\u308B\u3064\u3082\u308A\u3067\u3057\u305F\u304B\uFF1F",
      "java-edition.binder.wrong-version": "%0% \u30D5\u30A9\u30EB\u30C0\u5185\u306E\u30D5\u30A1\u30A4\u30EB\u306F\u3001\u8AAD\u307F\u8FBC\u307E\u308C\u305F\u30D0\u30FC\u30B8\u30E7\u30F3 %1% \u3067\u306F\u8A8D\u8B58\u3055\u308C\u307E\u305B\u3093",
      "java-edition.translation-value.percent-escape-hint": '%0%\u3002\u30D1\u30FC\u30BB\u30F3\u30C8\u8A18\u53F7\u3092\u8868\u793A\u3057\u305F\u3044\u5834\u5408\u306F\u3001"%%"\u3092\u4F7F\u7528\u3059\u308B',
      "json.checker.array.length-between": "%0%\u306E\u8981\u7D20\u6570\u306F%1%\u304B\u3089%2%\u306E\u9593\u307E\u3067\u3067\u3059",
      "json.checker.item.duplicate": "\u91CD\u8907\u3057\u305F\u30EA\u30B9\u30C8\u9805\u76EE",
      "json.checker.object.field.union-empty-members": "\u8A31\u53EF\u3055\u308C\u3066\u3044\u306A\u3044\u30D7\u30ED\u30D1\u30C6\u30A3\u3067\u3059",
      "json.checker.property.deprecated": "\u30D7\u30ED\u30D1\u30C6\u30A3 %0% \u306F\u975E\u63A8\u5968\u3067\u3059",
      "json.checker.property.missing": "\u30D7\u30ED\u30D1\u30C6\u30A3 %0% \u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093",
      "json.checker.property.unknown": "\u4E0D\u660E\u306A\u30D7\u30ED\u30D1\u30C6\u30A3 %0%",
      "json.checker.string.hex-color": "6\u6841\u306E16\u9032\u6570",
      "json.checker.tag-entry.duplicate": "\u91CD\u8907\u3057\u305F\u30BF\u30B0\u9805\u76EE",
      "json.checker.value": "\u5024",
      "json.doc.advancement.display": "\u9032\u6357\u306E\u8868\u793A\u8A2D\u5B9A\u3002\u8A2D\u5B9A\u3057\u305F\u5834\u5408\u3001\u9032\u6357\u30BF\u30D6\u306B\u9032\u6357\u304C\u8868\u793A\u3055\u308C\u308B\u3088\u3046\u306B\u306A\u308B\u3002",
      "json.node.array": "\u914D\u5217\u578B",
      "json.node.boolean": "boolean\u578B",
      "json.node.null": "null\u578B",
      "json.node.number": "number\u578B",
      "json.node.object": "object\u578B",
      "json.node.string": "string\u578B",
      "key-not-following-convention": "\u30AD\u30FC%0%\u306F\u547D\u540D\u898F\u5247\u306B\u5F93\u3044%1%\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059",
      "linter-config-validator.name-convention.type": "\u540D\u524D\u3092\u8868\u3057\u3001\u6B63\u898F\u8868\u73FE\u3092\u542B\u3080\u6587\u5B57\u5217\u304C\u5FC5\u8981\u3067\u3059",
      "linter-config-validator.wrapper": "%0%\u3002\u8A73\u7D30\u306F\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8\uFF08%1\uFF09\u3092\u53C2\u7167\u3057\u3066\u304F\u3060\u3055\u3044",
      "linter.diagnostic-message-wrapper": "%0%\uFF08\u30EB\u30FC\u30EB: %1%\uFF09",
      "linter.name-convention.illegal": "\u540D\u524D %0% \u306F %1% \u3068\u4E00\u81F4\u3057\u307E\u305B\u3093",
      "linter.undeclared-symbol.message": "%0% %1% \u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093",
      long: "long\u578B",
      "long.between": "long\u578B\u306F%0% ~ %1%\u306E\u7BC4\u56F2\u3067\u3059",
      "mcdoc.binder.dispatcher-statement.duplicated-key": "%0% \u306E\u30C7\u30A3\u30B9\u30D1\u30C3\u30C1\u30E3\u30FC\u30B1\u30FC\u30B9\u304C\u91CD\u8907\u3057\u3066\u3044\u307E\u3059",
      "mcdoc.binder.dispatcher-statement.duplicated-key.related": "%0% \u306F\u3001\u3059\u3067\u306B\u30C7\u30A3\u30B9\u30D1\u30C3\u30C1\u3055\u308C\u3066\u3044\u307E\u3059",
      "mcdoc.binder.duplicated-declaration": "%0% \u306E\u5BA3\u8A00\u304C\u91CD\u8907\u3057\u3066\u3044\u307E\u3059",
      "mcdoc.binder.duplicated-declaration.related": "%0% \u306F\u3059\u3067\u306B\u5BA3\u8A00\u3055\u308C\u3066\u3044\u307E\u3059",
      "mcdoc.binder.out-of-root": "\u30D5\u30A1\u30A4\u30EB%0%\u306F\u3069\u306Emcdoc\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306E\u30EB\u30FC\u30C8\u30C7\u30A3\u30EC\u30AF\u30C8\u30EA\u306B\u3082\u3042\u308A\u307E\u305B\u3093\u3002\u30BB\u30DE\u30F3\u30C6\u30A3\u30C3\u30AF\u30C1\u30A7\u30C3\u30AF\u306F\u30B9\u30AD\u30C3\u30D7\u3055\u308C\u307E\u3059",
      "mcdoc.binder.path.super-from-root": "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306E\u30EB\u30FC\u30C8\u306E super \u306B\u30A2\u30AF\u30BB\u30B9\u3067\u304D\u307E\u305B\u3093",
      "mcdoc.binder.path.unknown-identifier": "\u8B58\u5225\u5B50 %0% \u306F\u30E2\u30B8\u30E5\u30FC\u30EB %1% \u306B\u5B58\u5728\u3057\u307E\u305B\u3093",
      "mcdoc.binder.path.unknown-module": "\u30E2\u30B8\u30E5\u30FC\u30EB %0% \u306F\u5B58\u5728\u3057\u307E\u305B\u3093",
      "mcdoc.checker.entry.empty-mod-seg": '"mod.mcdoc" \u30D5\u30A1\u30A4\u30EB\u3092\u30EB\u30FC\u30C8\u76F4\u4E0B\u306B\u7F6E\u304F\u3053\u3068\u306F\u3067\u304D\u307E\u305B\u3093',
      "mcdoc.checker.inject-clause.unmatched-injection": "%0% \u306B %1% \u3092\u5165\u308C\u308B\u3053\u3068\u306F\u3067\u304D\u307E\u305B\u3093",
      "mcdoc.checker.type-not-assignable": "\u578B %0% \u306F\u578B %1% \u306B\u5272\u308A\u5F53\u3066\u3067\u304D\u307E\u305B\u3093",
      "mcdoc.node.compound-definition": "\u8907\u5408\u7684\u306A\u5B9A\u7FA9",
      "mcdoc.node.enum-definition": "\u5217\u6319\u578B\u306E\u5B9A\u7FA9",
      "mcdoc.node.identifier": "\u8B58\u5225\u5B50",
      "mcdoc.parser.compound-definition.field-type": "\u30D5\u30A3\u30FC\u30EB\u30C9\u30BF\u30A4\u30D7",
      "mcdoc.parser.float.illegal": "\u4E0D\u6B63\u306A\u6D6E\u52D5\u5C0F\u6570\u70B9\u6570\u304C\u691C\u51FA\u3055\u308C\u307E\u3057\u305F",
      "mcdoc.parser.identifier.illegal": "%0% \u306F %1% \u306E\u5F62\u5F0F\u306B\u5F93\u3063\u3066\u3044\u307E\u305B\u3093",
      "mcdoc.parser.identifier.reserved-word": "%0% \u306F\u4E88\u7D04\u8A9E\u3067\u3042\u308A\u3001\u8B58\u5225\u5B50\u540D\u3068\u3057\u3066\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093",
      "mcdoc.parser.index-body.dynamic-index-not-allowed": "\u52D5\u7684\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u306E\u6307\u5B9A\u306F\u8A31\u53EF\u3055\u308C\u3066\u3044\u307E\u305B\u3093",
      "mcdoc.parser.inject-clause.definition-expected": "\u5217\u6319\u578B\u304B\u8907\u5408\u578B\u304C\u5FC5\u8981\u3067\u3059",
      "mcdoc.parser.keyword.separation": "\u533A\u5207\u308A",
      "mcdoc.parser.resource-location.colon-expected": "\u30EA\u30BD\u30FC\u30B9\u306E\u5834\u6240\u306B\u30B3\u30ED\u30F3\uFF08%0%\uFF09\u304C\u5FC5\u8981\u3067\u3059",
      "mcdoc.parser.syntax.doc-comment-unexpected": "\u3053\u3053\u3067\u306F\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8\u30B3\u30E1\u30F3\u30C8\u306F\u8A31\u53EF\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002\u4E09\u91CD\u30B9\u30E9\u30C3\u30B7\u30E5\uFF08///\uFF09\u3092\u4E8C\u91CD\u30B9\u30E9\u30C3\u30B7\u30E5\uFF08//\uFF09\u306B\u7F6E\u304D\u63DB\u3048\u308B\u3068\u3088\u3044\u3067\u3057\u3087\u3046",
      "mcdoc.runtime.checker.key-value-pair": "\u30AD\u30FC\u3068\u5024\u306E\u30DA\u30A2",
      "mcdoc.runtime.checker.range.collection": "\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3\u306E\u9577\u3055\u304C %0% \u3067\u3042\u308B\u3053\u3068",
      "mcdoc.runtime.checker.range.concat": "%0% \u3068 %1%",
      "mcdoc.runtime.checker.range.left-exclusive": "%0% \u3088\u308A\u4E0A",
      "mcdoc.runtime.checker.range.left-inclusive": "\u5C11\u306A\u304F\u3068\u3082 %0%",
      "mcdoc.runtime.checker.range.number": "\u6570\u5024\u304C %0% \u3067\u3042\u308B\u3053\u3068",
      "mcdoc.runtime.checker.range.right-exclusive": "%0% \u672A\u6E80",
      "mcdoc.runtime.checker.range.right-inclusive": "\u6700\u5927 %0%",
      "mcdoc.runtime.checker.range.string": "\u6587\u5B57\u5217\u306E\u9577\u3055\u304C %0% \u3067\u3042\u308B\u3053\u3068",
      "mcdoc.runtime.checker.some-missing-keys": "\u30AD\u30FC %0% \u306E\u3046\u3061\u5C11\u306A\u304F\u3068\u30821\u3064\u304C\u4E0D\u8DB3\u3057\u3066\u3044\u307E\u3059",
      "mcdoc.runtime.checker.trailing": "\u672B\u5C3E\u306B\u4F59\u5206\u306A\u30C7\u30FC\u30BF\u304C\u898B\u3064\u304B\u308A\u307E\u3057\u305F",
      "mcdoc.runtime.checker.value": "\u5024",
      "mcdoc.type.boolean": "boolean\u578B",
      "mcdoc.type.byte": "byte\u578B",
      "mcdoc.type.byte_array": "byte\u914D\u5217\u578B",
      "mcdoc.type.double": "double\u578B",
      "mcdoc.type.float": "float\u578B",
      "mcdoc.type.int": "int\u578B",
      "mcdoc.type.int_array": "int\u914D\u5217\u578B",
      "mcdoc.type.list": "list\u578B",
      "mcdoc.type.long": "long\u578B",
      "mcdoc.type.long_array": "long\u914D\u5217\u578B",
      "mcdoc.type.short": "short\u578B",
      "mcdoc.type.string": "string\u578B",
      "mcdoc.type.struct": "\u69CB\u9020\u578B",
      "mcfunction.parser.entity-selector.arguments.unknown": "%0% \u306F\u4E0D\u660E\u306A\u30BB\u30EC\u30AF\u30BF\u30FC\u5F15\u6570\u3067\u3059",
      "mcfunction.parser.entity-selector.entities-disallowed": "\u3053\u306E\u30BB\u30EC\u30AF\u30BF\u30FC\u306F\u30D7\u30EC\u30A4\u30E4\u30FC\u3067\u306A\u3044\u30A8\u30F3\u30C6\u30A3\u30C6\u30A3\u3092\u542B\u307F\u307E\u3059",
      "mcfunction.parser.leading-slash.unexpected": "\u201C/\u201D\u306F\u4E0D\u660E\u306A\u5148\u982D\u306E\u6587\u5B57\u3067\u3059",
      "mismatching-regex-pattern": "\u5024\u304C\u6B63\u898F\u8868\u73FE\u3068\u4E00\u81F4\u3057\u307E\u305B\u3093: %0%",
      "not-matching-any-child": "\u7121\u52B9\u306A\u5F15\u6570\u306E\u578B\u3067\u3059",
      nothing: "\u672A\u8A18\u5165\u306E\u72B6\u6CC1",
      number: "\u6570\u5024",
      "number-range": "\u6570\u5024\u306E\u7BC4\u56F2",
      "number-range.missing-min-and-max": "\u5C11\u306A\u304F\u3068\u3082\u6700\u5C0F\u5024\u307E\u305F\u306F\u6700\u5927\u5024\u306E\u3069\u3061\u3089\u304B\u3092\u8A18\u5165\u3059\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059",
      "number.<=": "%0%\u4EE5\u4E0B\u306E\u6570\u5024",
      "number.>=": "%0%\u4EE5\u4E0A\u306E\u6570\u5024",
      "number.between": "%0% ~ %1%\u306E\u7BC4\u56F2\u306E\u6570\u5024",
      objective: "\u30AA\u30D6\u30B8\u30A7\u30AF\u30C8\u540D",
      "objective-not-following-convention": "\u30AA\u30D6\u30B8\u30A7\u30AF\u30C8%0%\u306F\u547D\u540D\u898F\u5247\u306B\u5F93\u3044%1%\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059",
      "progress.initializing.title": "Spyglass\u3092\u521D\u671F\u5316\u3057\u3066\u3044\u307E\u3059\u2026",
      "progress.reset-project-cache.title": "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306E\u30AD\u30E3\u30C3\u30B7\u30E5\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u3066\u3044\u307E\u3059\u2026",
      "punc.period": "\u3002",
      "punc.quote": "\u300C%0%\u300D",
      quote: `\u5F15\u7528\u7B26 (\u2018'\u2019 \u304B \u2018"\u2019)`,
      quote_prefer_double: '\u3053\u3053\u306F\u4E8C\u91CD\u5F15\u7528\u7B26(\u201C"\u201D)\u304C\u6700\u9069\u3067\u3059',
      quote_prefer_single: "\u3053\u3053\u306F\u4E00\u91CD\u5F15\u7528\u7B26(\u201C'\u201D)\u304C\u6700\u9069\u3067\u3059",
      "score-holder": "\u30B9\u30B3\u30A2\u4FDD\u6301\u8005",
      "scoreholder-not-following-convention": "\u30B9\u30B3\u30A2\u4FDD\u6301\u8005%0%\u306F\u547D\u540D\u898F\u5247\u306B\u5F93\u3044%1%\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059",
      "server.feature-unavailable.analyzing-project": "Spyglass\u304C\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u3092\u89E3\u6790\u4E2D\u3067\u3059\u3002\u3053\u306E\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8\u306E\u610F\u5473\u60C5\u5831\u306F\u4E00\u6642\u7684\u306B\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u89E3\u6790\u304C\u5B8C\u4E86\u3059\u308B\u3068\u81EA\u52D5\u7684\u306B\u5229\u7528\u3067\u304D\u308B\u3088\u3046\u306B\u306A\u308A\u307E\u3059\u3002",
      "server.new-version": "Data-pack Language Server\u304C%0%\u306B\u66F4\u65B0\u3055\u308C\u307E\u3057\u305F",
      "server.progress.fixing-workspace.begin": "\u3053\u306E\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u5185\u306E\u3059\u3079\u3066\u306E\u4FEE\u6B63\u53EF\u80FD\u306A\u554F\u984C\u3092\u4E00\u62EC\u4FEE\u6B63\u3059\u308B",
      "server.progress.fixing-workspace.report": "\u6B21\u306E\u30D5\u30A1\u30A4\u30EB\u3092\u4FEE\u6B63\u4E2D: %0%",
      "server.remove-cache-file": "DHP\u306E\u30AD\u30E3\u30C3\u30B7\u30E5\u30D5\u30A1\u30A4\u30EB\u306FVSCode\u306E\u63D0\u4F9B\u3059\u308B\u30B9\u30C8\u30EC\u30FC\u30B8\u306B\u79FB\u52D5\u3055\u308C\u307E\u3057\u305F\u3002\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u30EB\u30FC\u30C8\u306E\u201C.datapack\u201D\u30D5\u30A9\u30EB\u30C0\u306F\u5B89\u5168\u306B\u6D88\u53BB\u3059\u308B\u3053\u3068\u304C\u53EF\u80FD\u3067\u3059\u3002",
      "server.show-release-notes": "\u30EA\u30EA\u30FC\u30B9\u30CE\u30FC\u30C8\u3092\u898B\u308B",
      string: "\u6587\u5B57\u5217",
      tag: "tag",
      "tag-not-following-convention": "tag%0%\u306F\u547D\u540D\u898F\u5247\u306B\u5F93\u3044%1%\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059",
      team: "\u30C1\u30FC\u30E0",
      "team-not-following-convention": "\u30C1\u30FC\u30E0%0%\u306F\u547D\u540D\u898F\u5247\u306B\u5F93\u3044%1%\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059",
      "time-unit": "\u6642\u9593\u306E\u5358\u4F4D",
      "too-many-block-affected": "\u6307\u5B9A\u3057\u305F\u9818\u57DF\u306B\u3042\u308B\u30D6\u30ED\u30C3\u30AF\u304C\u591A\u3059\u304E\u307E\u3059\uFF08\u6700\u5927 %0%\u3001\u6307\u5B9A %1%\uFF09",
      "too-many-chunk-affected": "\u6307\u5B9A\u3057\u305F\u9818\u57DF\u306B\u3042\u308B\u30C1\u30E3\u30F3\u30AF\u304C\u591A\u3059\u304E\u307E\u3059\uFF08\u6700\u5927 %0%\u3001\u6307\u5B9A %1%\uFF09",
      "unexpected-character": "[a-z0-9/._-] \u4EE5\u5916\u306E\u6587\u5B57\u304C\u5B58\u5728\u3057\u307E\u3059",
      "unexpected-datapack-tag": "\u3053\u3053\u306B\u30BF\u30B0\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093",
      "unexpected-default-namespace": "\u30C7\u30D5\u30A9\u30EB\u30C8\u306E\u540D\u524D\u7A7A\u9593\u306F\u7701\u7565\u3057\u3066\u304F\u3060\u3055\u3044",
      "unexpected-local-coordinate": "\u30ED\u30FC\u30AB\u30EB\u5EA7\u6A19 %0% \u306F\u8A31\u53EF\u3055\u308C\u3066\u3044\u307E\u305B\u3093",
      "unexpected-nbt": "\u3053\u306E\u30BF\u30B0\u306F\u5B58\u5728\u3057\u307E\u305B\u3093",
      "unexpected-nbt-array-type": "%0%\u306F\u7121\u52B9\u306A\u914D\u5217\u306E\u578B\u3067\u3059\u3002 \u201CB\u201D, \u201CI\u201D, \u201CL\u201D\u306E\u3069\u308C\u304B\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059",
      "unexpected-nbt-path-filter": "Compound\u30D5\u30A3\u30EB\u30BF\u30FC\u306FCompound\u30BF\u30B0\u306B\u306E\u307F\u9069\u7528\u3055\u308C\u307E\u3059",
      "unexpected-nbt-path-index": "\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u306Flist\u30BF\u30B0/\u914D\u5217\u306B\u306E\u307F\u9069\u7528\u3055\u308C\u307E\u3059",
      "unexpected-nbt-path-key": "\u30AD\u30FC\u306FCompound\u30BF\u30B0\u306B\u306E\u307F\u9069\u7528\u3055\u308C\u307E\u3059",
      "unexpected-nbt-path-sub": "\u3053\u306E\u30BF\u30B0\u306B\u30B5\u30D6\u30A2\u30A4\u30C6\u30E0\u306F\u5B58\u5728\u3057\u307E\u305B\u3093",
      "unexpected-omitted-default-namespace": "\u30C7\u30D5\u30A9\u30EB\u30C8\u540D\u524D\u7A7A\u9593\u306F\u3053\u3053\u3067\u306F\u7701\u7565\u3067\u304D\u307E\u305B\u3093",
      "unexpected-relative-coordinate": "\u76F8\u5BFE\u5EA7\u6A19 %0% \u306F\u3053\u3053\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093",
      "unexpected-scoreboard-sub-slot": "\u30B5\u30D6\u30B9\u30ED\u30C3\u30C8\u306F\u201Csidebar\u201D\u3067\u306E\u307F\u4F7F\u7528\u3067\u304D\u307E\u3059",
      "unknown-command": "%0%\u306F\u4E0D\u660E\u306A\u30B3\u30DE\u30F3\u30C9\u3067\u3059",
      "unknown-key": "%0%\u306F\u4E0D\u660E\u306A\u30AD\u30FC\u3067\u3059",
      "unquoted-string": "\u5F15\u7528\u7B26\u3067\u56F2\u307E\u308C\u3066\u3044\u306A\u3044\u6587\u5B57\u5217",
      "unsorted-keys": "\u30BD\u30FC\u30C8\u3055\u308C\u3066\u3044\u306A\u3044\u30AD\u30FC",
      uuid: "UUID",
      vector: "\u5EA7\u6A19\u306E\u5024"
    };
  }
});

// vendor/Spyglass/packages/locales/lib/locales/pt-br.json
var pt_br_exports = {};
__export(pt_br_exports, {
  default: () => pt_br_default
});
var pt_br_default;
var init_pt_br = __esm({
  "vendor/Spyglass/packages/locales/lib/locales/pt-br.json"() {
    pt_br_default = {
      array: "uma matriz",
      boolean: "um boolean",
      "bug-of-mc": "Devido a um bug do Minecraft (%0%), %1%. Por favor, Mojang, conserte o seu jogo",
      "code-action.block-state-sort-keys": "Classificar estado do bloco",
      "code-action.command-replaceitem": "Comando atualizado para /item \u2026 replace",
      "code-action.fix-file": "Corrija todos os problemas auto corrig\xEDveis neste arquivo",
      "code-action.fix-workspace": "Corrija todos os problemas auto corrig\xEDveis nesta \xE1rea de trabalho",
      "code-action.id-attribute-datafix": "Nome de atributo atualizado para a 1.16",
      "code-action.id-complete-default-namespace": "Espa\xE7o do nome completo por padr\xE3o",
      "code-action.id-create-file": "Criar %0% no mesmo data pack",
      "code-action.id-omit-default-namespace": "Omita o espa\xE7o de nome por padr\xE3o",
      "code-action.id-zombified-piglin-datafix": "Altere este ID para Piglin Zumbificado",
      "code-action.nbt-compound-sort-keys": "Classificar NBT da tag composta",
      "code-action.nbt-type-to-byte": "Converter para uma tag de NBT byte",
      "code-action.nbt-type-to-double": "Converter para uma tag de NBT double",
      "code-action.nbt-type-to-float": "Converter para uma tag de NBT float",
      "code-action.nbt-type-to-int": "Converter para uma tag de NBT int",
      "code-action.nbt-type-to-long": "Converter para uma tag de NBT long",
      "code-action.nbt-type-to-short": "Converter para uma tag de NBT short",
      "code-action.nbt-uuid-datafix": "Atualizar este UUID para 1.16",
      "code-action.selector-sort-keys": "Classificar argumento do seletor",
      "code-action.string-double-quote": "Cite esta string com aspas duplas",
      "code-action.string-single-quote": "Cite esta string com aspas simples",
      "code-action.string-unquote": "Retire as aspas desta string",
      "code-action.vector-align-0.0": "Alinhar este vetor para bloquear a origem",
      "code-action.vector-align-0.5": "Alinhar este vetor para bloquear o centro",
      comment: "um coment\xE1rio come\xE7ando com %0%",
      "conjunction.and_2": " e ",
      "conjunction.and_3+_1": ", ",
      "conjunction.and_3+_2": ", e ",
      "conjunction.or_2": " ou ",
      "conjunction.or_3+_1": ", ",
      "conjunction.or_3+_2": ", ou ",
      "datafix.error.command-replaceitem": "/replaceitem foi removida na 20w46a (a segunda snapshot da 1.17) a favor de /item",
      "duplicate-key": "Duplicar chave %0%",
      "ending-quote": "uma cita\xE7\xE3o final %0%",
      entity: "uma entidade",
      "error.unparseable-content": "Conte\xFAdo n\xE3o analis\xE1vel encontrado",
      expected: "Esperado %0%",
      "expected-got": "Esperado %0% mas obteve %1%",
      float: "um float",
      "float.between": "um float entre %0% e %1%",
      integer: "um inteiro",
      "integer.between": "um inteiro entre %0% e %1%",
      "json.checker.item.duplicate": "Duplicar lista de itens",
      "json.checker.property.deprecated": "A propriedade %0% est\xE1 descontinuada",
      "json.checker.property.missing": "Falta da propriedade %0%",
      "json.checker.property.unknown": "Propriedade desconhecida %0%",
      "json.checker.string.hex-color": "um n\xFAmero hexadecimal de 6-d\xEDgitos",
      "json.checker.tag-entry.duplicate": "Duplicar tag de entrada",
      "json.doc.advancement.display": "Configura\xE7\xF5es de exibi\xE7\xE3o de progressos. Se estiver presente, o progressos ser\xE1 vis\xEDvel nas guias de progressos.",
      "key-not-following-convention": "Chave inv\xE1lida %0% que n\xE3o segue a conven\xE7\xE3o %1%",
      "linter-config-validator.name-convention.type": "Espera uma string que cont\xE9m uma express\xE3o regular descrevendo o nome",
      "linter-config-validator.wrapper": "%0%. Veja [a documenta\xE7\xE3o](%1) para mais informa\xE7\xF5es",
      "linter.diagnostic-message-wrapper": "%0% (regras: %1%)",
      "linter.name-convention.illegal": "Nome %0% n\xE3o corresponde %1%",
      "linter.undeclared-symbol.message": "N\xE3o consigo encontrar %0% %1%",
      long: "uma long",
      "mcdoc.binder.dispatcher-statement.duplicated-key": "Caso de despachante duplicado %0%",
      "mcdoc.binder.dispatcher-statement.duplicated-key.related": "%0% j\xE1 foi despachado aqui",
      "mcdoc.binder.duplicated-declaration": "Declara\xE7\xE3o duplicada para %0%",
      "mcdoc.binder.duplicated-declaration.related": "%0% j\xE1 est\xE1 declarado aqui",
      "mcdoc.binder.out-of-root": "O arquivo %0% n\xE3o est\xE1 no diret\xF3rio raiz de nenhum projeto mcdoc; a verifica\xE7\xE3o sem\xE2ntica ser\xE1 ignorada",
      "mcdoc.binder.path.super-from-root": "N\xE3o \xE9 poss\xEDvel acessar super da raiz do projeto",
      "mcdoc.binder.path.unknown-identifier": "O identificador %0% n\xE3o existe no m\xF3dulo %1%",
      "mcdoc.binder.path.unknown-module": "M\xF3dulo %0% n\xE3o existe",
      "mcdoc.checker.entry.empty-mod-seg": "Voc\xEA n\xE3o pode colocar \u201Cmod.mcdoc\u201D em uma raiz diretamente",
      "mcdoc.checker.inject-clause.unmatched-injection": "N\xE3o \xE9 poss\xEDvel injetar %0% com %1%",
      "mcdoc.checker.type-not-assignable": "O tipo %0% n\xE3o pode ser atribu\xEDdo ao tipo %1%",
      "mcdoc.node.compound-definition": "uma defini\xE7\xE3o composta",
      "mcdoc.node.enum-definition": "uma defini\xE7\xE3o de enumera\xE7\xE3o",
      "mcdoc.node.identifier": "um identificador",
      "mcdoc.parser.compound-definition.field-type": "um tipo de campo",
      "mcdoc.parser.float.illegal": "N\xFAmero float ilegal encontrado",
      "mcdoc.parser.identifier.illegal": "%0% n\xE3o segue o formato de %1%",
      "mcdoc.parser.identifier.reserved-word": "%0% \xE9 uma palavra reservada e n\xE3o pode ser usada como um nome identificador",
      "mcdoc.parser.index-body.dynamic-index-not-allowed": "A indexa\xE7\xE3o din\xE2mica n\xE3o \xE9 permitida",
      "mcdoc.parser.inject-clause.definition-expected": "Esperado um enum inje\xE7\xE3o ou um compound inje\xE7\xE3o",
      "mcdoc.parser.keyword.separation": "uma separa\xE7\xE3o",
      "mcdoc.parser.resource-location.colon-expected": "Esperado os dois pontos (%0%) dos locais de recursos",
      "mcdoc.parser.syntax.doc-comment-unexpected": "Coment\xE1rios de documentos n\xE3o s\xE3o permitidos aqui; voc\xEA pode querer substituir as tr\xEAs barras por duas barras",
      "mcfunction.checker.command.data-modify-unapplicable-operation": "A opera\xE7\xE3o %0% s\xF3 pode ser usada em %1%; o caminho de destino tem o tipo %2% em vez disso",
      "mcfunction.completer.block.states.default-value": "Padr\xE3o: %0%",
      "mcfunction.parser.entity-selector.arguments.not-applicable": "%0% n\xE3o \xE9 aplic\xE1vel aqui",
      "mcfunction.parser.entity-selector.arguments.unknown": "Argumento do seletor de entidade desconhecido %0%",
      "mcfunction.parser.entity-selector.entities-disallowed": "O seletor cont\xE9m entidades n\xE3o-player",
      "mcfunction.parser.entity-selector.multiple-disallowed": "O seletor cont\xE9m v\xE1rias entidades",
      "mcfunction.parser.entity-selector.player-name.too-long": "Os nomes dos jogadores n\xE3o podem ter mais de %0% caracteres",
      "mcfunction.parser.eoc-unexpected": "Esperava-se mais argumentos",
      "mcfunction.parser.leading-slash": "uma barra inicial \u201C/\u201D",
      "mcfunction.parser.leading-slash.unexpected": "Barra inicial inesperada \u201C/\u201D",
      "mcfunction.parser.no-permission": "N\xEDvel de permiss\xE3o %0% \xE9 necess\xE1rio, que \xE9 superior a %1% definido na configura\xE7\xE3o",
      "mcfunction.parser.objective.too-long": "Os nomes dos objetivos n\xE3o podem ter mais de %0% caracteres",
      "mcfunction.parser.range.min>max": "O valor m\xEDnimo %0% \xE9 maior que o valor m\xE1ximo %1%",
      "mcfunction.parser.score_holder.fake-name.too-long": "Nomes falsos n\xE3o podem ter mais de %0% caracteres",
      "mcfunction.parser.sep": "um espa\xE7o (%0%)",
      "mcfunction.parser.trailing": "Dados finais encontrados",
      "mcfunction.parser.unknown-parser": "O analisador %0% ainda n\xE3o foi suportado",
      "mcfunction.parser.uuid.invalid": "Formato UUID inv\xE1lido",
      "mcfunction.parser.vector.local-disallowed": "Coordenadas locais n\xE3o permitidas",
      "mcfunction.parser.vector.mixed": "N\xE3o \xE9 poss\xEDvel misturar coordenadas locais e coordenadas mundiais juntas",
      "mcfunction.signature-help.argument-parser-documentation": "[Minecraft Wiki: analisador de argumentos `%0%`](https://minecraft.fandom.com/wiki/Argument_types#%0%)",
      "mcfunction.signature-help.command-documentation": "[Minecraft Wiki: comando `%0%`](https://minecraft.fandom.com/wiki/Commands/%0%)",
      "missing-key": "Falta a chave %0%",
      "nbt.checker.block-states.fake-boolean": "Os valores do estado do bloco boolean devem ser citados",
      "nbt.checker.block-states.unexpected-value-type": "Os valores do estado do bloco devem ser uma string ou um int",
      "nbt.checker.block-states.unknown-state": "Estado de bloco desconhecido %0% para o(s) seguinte(s) bloco(s): %1%",
      "nbt.checker.boolean.out-of-range": "Um valor boolean deve ser %0% ou %1%",
      "nbt.checker.collection.length-between": "%0% com comprimento entre %1% e %2%",
      "nbt.checker.compound.field.union-empty-members": "Propriedade proibida",
      "nbt.checker.path.index-out-of-bound": "O \xEDndice fornecido %0% est\xE1 fora do limite, pois a cole\xE7\xE3o s\xF3 pode ter no m\xE1ximo %1% elementos",
      "nbt.checker.path.unexpected-filter": "Filtros compostos s\xF3 podem ser usados em tags compostas",
      "nbt.checker.path.unexpected-index": "Os \xEDndices s\xF3 podem ser usados em array ou lista de tags",
      "nbt.checker.path.unexpected-key": "As chaves de string s\xF3 podem ser especificadas para tags compostas",
      "nbt.node": "uma tag",
      "nbt.node.byte": "uma byte tag",
      "nbt.node.byte_array": "uma byte array tag",
      "nbt.node.compound": "uma tag composta",
      "nbt.node.double": "uma double tag",
      "nbt.node.float": "uma float tag",
      "nbt.node.int": "uma int tag",
      "nbt.node.int_array": "uma int array tag",
      "nbt.node.list": "uma lista de tag",
      "nbt.node.long": "uma long tag",
      "nbt.node.long_array": "uma long array tag",
      "nbt.node.path.end": "fim do path",
      "nbt.node.path.filter": "um filtro composto",
      "nbt.node.path.index": "um \xEDndice",
      "nbt.node.path.key": "uma chave",
      "nbt.node.short": "uma short tag",
      "nbt.node.string": "uma string tag",
      "nbt.parser.number.out-of-range": "Parece que %0%, mas na verdade \xE9 %1% devido ao valor numeral estar fora de [%2%, %3%]",
      "not-matching-any-child": "Tipo de argumento inv\xE1lido",
      nothing: "nada",
      number: "um n\xFAmero",
      "number-range": "uma gama de n\xFAmeros",
      "number-range.missing-min-and-max": "Esperado um valor m\xEDnimo ou um valor m\xE1ximo",
      "number.<=": "um n\xFAmero menor ou igual a %0%",
      "number.>=": "um n\xFAmero maior ou igual a %0%",
      "number.between": "um n\xFAmero entre %0% e %1%",
      object: "um objeto",
      objective: "um objetivo",
      "objective-not-following-convention": "Objetivo inv\xE1lido %0% que n\xE3o segue a conven\xE7\xE3o %1%",
      "parser.float.illegal": "Numeral float ilegal que n\xE3o segue %0%",
      "parser.integer.illegal": "Inteiro ilegal que n\xE3o segue %0%",
      "parser.list.trailing-sep": "Separa\xE7\xE3o final",
      "parser.list.value": "um valor",
      "parser.record.key": "uma chave",
      "parser.record.trailing-end": "Separa\xE7\xE3o final",
      "parser.record.unexpected-char": "Caractere inesperado %0%",
      "parser.record.value": "um valor",
      "parser.resource-location.illegal": "Car\xE1ter(s) ilegal(is): %0%",
      "parser.resource-location.namespace-expected": "Espa\xE7oDeNome n\xE3o podem ser omitidos aqui",
      "parser.resource-location.tag-disallowed": "Tags n\xE3o s\xE3o permitidas aqui",
      "parser.string.illegal-brigadier": "Encontrou n\xE3o-[0-9A-Za-z_.+-] caracteres em %0%",
      "parser.string.illegal-escape": "Car\xE1ter de escape inesperado %0%",
      "parser.string.illegal-quote": "Apenas %0% pode ser usado para citar strings aqui",
      "parser.string.illegal-unicode-escape": "Espera-se um d\xEDgito hexadecimal",
      "punc.period": ".",
      "punc.quote": "\u201C%0%\u201D",
      quote: `uma cita\xE7\xE3o (\u201C'\u201D ou \u201C"\u201D)`,
      quote_prefer_double: 'Aspas duplas (\u201C"\u201D) s\xE3o prefer\xEDveis aqui',
      quote_prefer_single: "Aspas simples (\u201C'\u201D) s\xE3o prefer\xEDveis aqui",
      "resource-location": "um local de recurso",
      "score-holder": "um marcador de pontos",
      "scoreholder-not-following-convention": "Score_holder %0% inv\xE1lido que n\xE3o segue a conven\xE7\xE3o %1%",
      "server.new-version": "O idioma do servidor do Data-pack foi atualizado para uma vers\xE3o mais recente: %0%",
      "server.progress.fixing-workspace.begin": "Corrigindo todos os problemas auto corrig\xEDveis na mesa de trabalho",
      "server.progress.fixing-workspace.report": "corrigindo %0%",
      "server.progress.preparing.title": "Preparando recursos de linguagem do Spyglass",
      "server.remove-cache-file": "O arquivo de cache do DHP foi movido para um local de armazenamento fornecido pelo VSCode. Voc\xEA pode excluir com seguran\xE7a a pasta \u201C.datapack\u201D desagrad\xE1vel na raiz do seu espa\xE7o de trabalho.",
      "server.show-release-notes": "Mostrar Notas de Lan\xE7amento",
      string: "uma string",
      tag: "uma tag",
      "tag-not-following-convention": "Tag inv\xE1lida %0% que n\xE3o segue a conven\xE7\xE3o %1%",
      team: "um equipe",
      "team-not-following-convention": "Equipe invalida %0% que n\xE3o segue a conven\xE7\xE3o %1%",
      "time-unit": "uma unidade de tempo",
      "too-many-block-affected": "Muitos blocos na \xE1rea especificada (m\xE1ximo %0%, especificado %1%)",
      "too-many-chunk-affected": "Muitos peda\xE7os na \xE1rea especificada (m\xE1ximo %0%, especificado %1%)",
      "unexpected-character": "N\xE3o foram encontrados caracteres [a-z0-9/._-]",
      "unexpected-datapack-tag": "Tags n\xE3o s\xE3o permitidas aqui",
      "unexpected-default-namespace": "O espa\xE7o-de-nome padr\xE3o deve ser omitido aqui",
      "unexpected-local-coordinate": "Coordenada local %0% n\xE3o \xE9 permitida",
      "unexpected-nbt": "Esta tag n\xE3o existe aqui",
      "unexpected-nbt-array-type": "Tipo de array inv\xE1lida %0%. Deve ser um de \u201CB\u201D, \u201CI\u201D e \u201CL\u201D",
      "unexpected-nbt-path-filter": "Filtros compostos s\xE3o usados apenas para tags compostas",
      "unexpected-nbt-path-index": "Os \xEDndices s\xE3o usados apenas para listas de tags/arrays tags",
      "unexpected-nbt-path-key": "As chaves s\xE3o usadas apenas para tags compostas",
      "unexpected-nbt-path-sub": "A tag atual n\xE3o tem itens extras",
      "unexpected-omitted-default-namespace": "O espa\xE7o-de-nome padr\xE3o n\xE3o deve ser omitido aqui",
      "unexpected-relative-coordinate": "Coordenada relativa %0% n\xE3o \xE9 permitida",
      "unexpected-scoreboard-sub-slot": "Apenas a \u201Csidebar\u201D tem sub slots",
      "unknown-command": "Comando desconhecido %0%",
      "unknown-escape": "Car\xE1ter de escape inesperado %0%",
      "unknown-key": "Chave desconhecida %0%",
      "unquoted-string": "uma string n\xE3o citada",
      "unsorted-keys": "Chaves n\xE3o classificadas",
      uuid: "um UUID",
      vector: "um vetor"
    };
  }
});

// vendor/Spyglass/packages/locales/lib/locales/zh-cn.json
var zh_cn_exports = {};
__export(zh_cn_exports, {
  default: () => zh_cn_default
});
var zh_cn_default;
var init_zh_cn = __esm({
  "vendor/Spyglass/packages/locales/lib/locales/zh-cn.json"() {
    zh_cn_default = {
      array: "\u4E00\u4E2A\u6570\u7EC4",
      boolean: "\u4E00\u4E2A\u5E03\u5C14\u503C",
      "bug-of-mc": "\u7531\u4E8E\u4E00\u4E2AMinecraft\u7684\u6F0F\u6D1E\uFF08%0%\uFF09\uFF0C%1%\u3002\u8BF7\u62A5\u544AMojang\u4EE5\u4FEE\u590D",
      "code-action.add-default-namespace": "\u6DFB\u52A0\u9ED8\u8BA4\u547D\u540D\u7A7A\u95F4",
      "code-action.add-leading-slash": "\u6DFB\u52A0\u524D\u5BFC\u659C\u6760",
      "code-action.block-state-sort-keys": "\u5C06\u65B9\u5757\u72B6\u6001\u6309\u952E\u6392\u5E8F",
      "code-action.command-replaceitem": "\u5C06\u8BE5\u547D\u4EE4\u5347\u7EA7\u4E3A /item ... replace",
      "code-action.create-undeclared-file": "\u5728\u540C\u4E00\u4E2A\u5305\u4E2D\u521B\u5EFA %0% %1%",
      "code-action.fix-file": "\u4FEE\u590D\u5F53\u524D\u6587\u4EF6\u4E2D\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u7684\u95EE\u9898",
      "code-action.fix-workspace": "\u4FEE\u590D\u5F53\u524D\u5DE5\u4F5C\u7A7A\u95F4\u4E2D\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u7684\u95EE\u9898",
      "code-action.id-attribute-datafix": "\u5C06\u8BE5\u5C5E\u6027\u540D\u66F4\u65B0\u5230 1.16",
      "code-action.id-complete-default-namespace": "\u8865\u5168\u9ED8\u8BA4\u547D\u540D\u7A7A\u95F4",
      "code-action.id-create-file": "\u5728\u540C\u4E00\u4E2A\u6570\u636E\u5305\u4E2D\u521B\u5EFA%0%",
      "code-action.id-omit-default-namespace": "\u7701\u7565\u9ED8\u8BA4\u547D\u540D\u7A7A\u95F4",
      "code-action.id-zombified-piglin-datafix": "\u6539\u4E3A\u50F5\u5C38\u732A\u7075\u7684ID",
      "code-action.nbt-compound-sort-keys": "\u5C06 NBT \u590D\u5408\u6807\u7B7E\u6309\u952E\u6392\u5E8F",
      "code-action.nbt-type-to-byte": "\u8F6C\u6362\u4E3A NBT \u5B57\u8282\u578B\uFF08byte\uFF09\u6807\u7B7E",
      "code-action.nbt-type-to-double": "\u8F6C\u6362\u4E3A NBT \u53CC\u7CBE\u5EA6\u6D6E\u70B9\u6570\uFF08double\uFF09\u6807\u7B7E",
      "code-action.nbt-type-to-float": "\u8F6C\u6362\u4E3A NBT \u5355\u7CBE\u5EA6\u6D6E\u70B9\u6570\uFF08float\uFF09\u6807\u7B7E",
      "code-action.nbt-type-to-int": "\u8F6C\u6362\u4E3A NBT \u6574\u578B\uFF08int\uFF09\u6807\u7B7E",
      "code-action.nbt-type-to-long": "\u8F6C\u6362\u4E3A NBT \u957F\u6574\u578B\uFF08long\uFF09\u6807\u7B7E",
      "code-action.nbt-type-to-short": "\u8F6C\u6362\u4E3A NBT \u77ED\u6574\u578B\uFF08short\uFF09\u6807\u7B7E",
      "code-action.nbt-uuid-datafix": "\u5C06\u8BE5 UUID \u66F4\u65B0\u5230 1.16",
      "code-action.remove-leading-slash": "\u79FB\u9664\u524D\u5BFC\u659C\u6760",
      "code-action.remove-trailing-separation": "\u79FB\u9664\u53E5\u5C3E\u5206\u9694\u7B26",
      "code-action.selector-sort-keys": "\u5C06\u9009\u62E9\u5668\u53C2\u6570\u6309\u952E\u6392\u5E8F",
      "code-action.string-double-quote": "\u4F7F\u7528\u534A\u89D2\u53CC\u5F15\u53F7\u5305\u88F9\u8BE5\u5B57\u7B26\u4E32",
      "code-action.string-single-quote": "\u4F7F\u7528\u534A\u89D2\u5355\u5F15\u53F7\u5305\u88F9\u8BE5\u5B57\u7B26\u4E32",
      "code-action.string-unquote": "\u79FB\u9664\u8BE5\u5B57\u7B26\u4E32\u7684\u5F15\u53F7",
      "code-action.vector-align-0.0": "\u5C06\u8BE5\u5411\u91CF\u5BF9\u9F50\u81F3\u65B9\u5757\u539F\u70B9",
      "code-action.vector-align-0.5": "\u5C06\u8BE5\u5411\u91CF\u5BF9\u9F50\u81F3\u65B9\u5757\u4E2D\u5FC3",
      comment: "\u4EE5 %0% \u5F00\u59CB\u7684\u6CE8\u91CA",
      "conjunction.and_2": " \u548C ",
      "conjunction.and_3+_1": "\u3001 ",
      "conjunction.and_3+_2": "\u548C ",
      "conjunction.or_2": " \u6216 ",
      "conjunction.or_3+_1": "\u3001 ",
      "conjunction.or_3+_2": "\u6216 ",
      "datafix.error.command-replaceitem": "/replaceitem \u5728 20w46a\uFF081.17 \u7684\u7B2C\u4E8C\u4E2A\u5FEB\u7167\uFF09\u4E2D\u88AB /item \u53D6\u4EE3",
      "duplicate-key": "\u952E%0%\u91CD\u590D",
      "ending-quote": "\u4E00\u4E2A\u7ED3\u5C3E\u5F15\u53F7%0%",
      entity: "\u4E00\u4E2A\u5B9E\u4F53",
      "error.unparseable-content": "\u9047\u5230\u4E86\u65E0\u6CD5\u89E3\u6790\u7684\u6587\u4EF6\u5185\u5BB9",
      expected: "\u671F\u671B%0%",
      "expected-got": "\u671F\u671B%0%\uFF0C\u4F46\u5F97\u5230\u4E86%1%",
      float: "\u4E00\u4E2A\u6D6E\u70B9\u6570",
      "float.between": "\u4E00\u4E2A\u5904\u4E8E %0% \u4E0E %1% \u4E4B\u95F4\u7684\u6D6E\u70B9\u578B\u6570\u5B57",
      integer: "\u4E00\u4E2A\u6574\u578B\u6570\u5B57",
      "integer.between": "\u4E00\u4E2A\u5904\u4E8E %0% \u4E0E %1% \u4E4B\u95F4\u7684\u6574\u578B\u6570\u5B57",
      "invalid-key-combination": "\u952E\u7EC4\u5408 %0% \u65E0\u6548",
      "invalid-regex-pattern": "\u65E0\u6548\u7684\u6B63\u5219\u6A21\u5F0F\u4E32\uFF1A%0%",
      "java-edition.binder.wrong-folder": "\u5DF2\u52A0\u8F7D\u7684\u7248\u672C %1% \u65E0\u6CD5\u8BC6\u522B %0% \u6587\u4EF6\u5939\u4E2D\u7684\u6587\u4EF6\uFF0C\u4F60\u60F3\u4F7F\u7528\u7684\u662F %2% \u6587\u4EF6\u5939\u5417\uFF1F",
      "java-edition.binder.wrong-version": "\u5728\u5DF2\u52A0\u8F7D\u7684\u7248\u672C %1% \u4E2D\u65E0\u6CD5\u8BC6\u522B %0% \u6587\u4EF6\u5939\u4E2D\u7684\u6587\u4EF6",
      "java-edition.translation-value.percent-escape-hint": "%0%\u3002\u5982\u679C\u4F60\u60F3\u8981\u663E\u793A\u767E\u5206\u53F7\u7B26\u53F7\uFF0C\u8BF7\u6539\u7528\u201C%%\u201D",
      "json.checker.array.length-between": "\u957F\u5EA6\u5728 %1% \u4E0E %2% \u4E4B\u95F4\u7684%0%",
      "json.checker.item.duplicate": "\u91CD\u590D\u7684\u5217\u8868\u6761\u76EE",
      "json.checker.object.field.union-empty-members": "\u7981\u7528\u5C5E\u6027",
      "json.checker.property.deprecated": "\u5C5E\u6027 %0% \u5DF2\u88AB\u5F03\u7528",
      "json.checker.property.missing": "\u7F3A\u5931\u5C5E\u6027 %0%",
      "json.checker.property.unknown": "\u672A\u77E5\u5C5E\u6027 %0%",
      "json.checker.string.hex-color": "\u4E00\u4E2A6\u4F4D\u7684\u5341\u516D\u8FDB\u5236\u6570\u5B57",
      "json.checker.tag-entry.duplicate": "\u91CD\u590D\u7684\u6807\u7B7E\u6761\u76EE",
      "json.checker.value": "\u4E00\u4E2A\u503C",
      "json.doc.advancement.display": "\u8FDB\u5EA6\u7684\u663E\u793A\u8BBE\u7F6E\u3002\u5982\u679C\u5B58\u5728\uFF0C\u5219\u8BE5\u8FDB\u5EA6\u5C06\u5728\u8FDB\u5EA6\u9009\u9879\u5361\u4E2D\u53EF\u89C1\u3002",
      "json.node.array": "\u4E00\u4E2A\u6570\u7EC4",
      "json.node.boolean": "\u4E00\u4E2A\u5E03\u5C14\u503C",
      "json.node.null": "\u4E00\u4E2A\u7A7A\u503C",
      "json.node.number": "\u4E00\u4E2A\u6570\u5B57",
      "json.node.object": "\u4E00\u4E2A\u5BF9\u8C61",
      "json.node.string": "\u4E00\u4E2A\u5B57\u7B26\u4E32",
      "key-not-following-convention": "\u65E0\u6548\u7684\u952E%0%\uFF0C\u56E0\u4E3A\u6CA1\u6709\u9075\u5FAA%1%\u547D\u540D\u89C4\u8303",
      "linter-config-validator.name-convention.type": "\u671F\u671B\u4E00\u4E2A\u6B63\u5219\u8868\u8FBE\u5F0F\u5B57\u7B26\u4E32\u7528\u4E8E\u63CF\u8FF0\u547D\u540D\u89C4\u8303",
      "linter-config-validator.wrapper": "%0%\u3002\u8BF7\u53C2\u9605[\u6587\u6863](%1)\u83B7\u53D6\u66F4\u591A\u4FE1\u606F",
      "linter.diagnostic-message-wrapper": "%0%\uFF08\u89C4\u5219\uFF1A%1%\uFF09",
      "linter.name-convention.illegal": "\u540D\u79F0 %0% \u4E0D\u5339\u914D\u914D\u7F6E\u7684\u6B63\u5219\u8868\u8FBE\u5F0F %1%",
      "linter.undeclared-symbol.message": "\u627E\u4E0D\u5230%0%%1%",
      long: "\u4E00\u4E2A\u957F\u6574\u578B\u6570\u5B57",
      "long.between": "\u5728%0%\u548C%1%\u4E4B\u95F4\u7684\u957F\u6574\u578B",
      "mcdoc.binder.dispatcher-statement.duplicated-key": "\u91CD\u590D\u7684\u8C03\u5EA6\u5668 %0%",
      "mcdoc.binder.dispatcher-statement.duplicated-key.related": "%0% \u5DF2\u7ECF\u88AB\u8C03\u5EA6\u5230\u4E86\u8FD9\u91CC",
      "mcdoc.binder.duplicated-declaration": "\u91CD\u590D\u58F0\u660E %0%",
      "mcdoc.binder.duplicated-declaration.related": "%0% \u5DF2\u5728\u8FD9\u91CC\u88AB\u58F0\u660E\u8FC7\u4E86",
      "mcdoc.binder.out-of-root": "\u6587\u4EF6 %0% \u4E0D\u5728\u4EFB\u4F55 mcdoc \u9879\u76EE\u7684\u6839\u76EE\u5F55\u4E0B\uFF0C\u56E0\u6B64\u5C06\u8DF3\u8FC7\u8BED\u4E49\u68C0\u6D4B",
      "mcdoc.binder.path.super-from-root": "\u65E0\u6CD5\u8BBF\u95EE\u9879\u76EE\u6839\u76EE\u5F55\u7684\u4E0A\u4E00\u7EA7\u76EE\u5F55\uFF08`super`\uFF09",
      "mcdoc.binder.path.unknown-identifier": "\u6A21\u5757 %1% \u4E2D\u4E0D\u5B58\u5728\u6807\u8BC6\u7B26 %0%",
      "mcdoc.binder.path.unknown-module": "\u6A21\u5757 %0% \u4E0D\u5B58\u5728",
      "mcdoc.checker.entry.empty-mod-seg": "\u4F60\u4E0D\u80FD\u5C06\u201Cmod.mcdoc\u201D\u76F4\u63A5\u653E\u5728\u6839\u76EE\u5F55\u4E0B",
      "mcdoc.checker.inject-clause.unmatched-injection": "\u4E0D\u80FD\u6CE8\u5165 %0% \u4EE5 %1%",
      "mcdoc.checker.type-not-assignable": "\u7C7B\u578B %0% \u4E0D\u80FD\u5206\u914D\u7ED9\u7C7B\u578B %1%",
      "mcdoc.node.compound-definition": "\u4E00\u4E2A\u590D\u5408\u5B9A\u4E49",
      "mcdoc.node.enum-definition": "\u4E00\u4E2A\u679A\u4E3E\u5B9A\u4E49",
      "mcdoc.node.identifier": "\u4E00\u4E2A\u6807\u8BC6\u7B26",
      "mcdoc.parser.compound-definition.field-type": "\u4E00\u4E2A\u5B57\u6BB5\u7C7B\u578B",
      "mcdoc.parser.float.illegal": "\u9047\u5230\u4E86\u65E0\u6548\u7684\u6D6E\u70B9\u6570",
      "mcdoc.parser.identifier.illegal": "%0% \u4E0D\u9075\u5FAA\u683C\u5F0F %1%",
      "mcdoc.parser.identifier.reserved-word": "%0% \u662F\u4FDD\u7559\u5B57\uFF0C\u65E0\u6CD5\u88AB\u7528\u4F5C\u6807\u8BC6\u7B26",
      "mcdoc.parser.index-body.dynamic-index-not-allowed": "\u4E0D\u5141\u8BB8\u52A8\u6001\u7D22\u5F15",
      "mcdoc.parser.inject-clause.definition-expected": "\u671F\u671B\u4E00\u4E2A\u679A\u4E3E\u6CE8\u5165\u6216\u590D\u5408\u6CE8\u5165",
      "mcdoc.parser.keyword.separation": "\u4E00\u4E2A\u5206\u9694\u7B26",
      "mcdoc.parser.resource-location.colon-expected": "\u671F\u671B\u8D44\u6E90\u8DEF\u5F84\u4E2D\u7684\u5192\u53F7\uFF08%0%\uFF09",
      "mcdoc.parser.syntax.doc-comment-unexpected": "\u6B64\u5904\u4E0D\u5141\u8BB8\u6587\u6863\u6CE8\u91CA\uFF1B\u4F60\u53EF\u80FD\u60F3\u5C06\u4E09\u4E2A\u659C\u6760\u66FF\u6362\u4E3A\u4E24\u4E2A\u659C\u6760",
      "mcdoc.runtime.checker.key-value-pair": "\u4E00\u4E2A\u952E\u503C\u5BF9",
      "mcdoc.runtime.checker.range.collection": "\u96C6\u5408\u957F\u5EA6\u5E94\u4E3A%0%",
      "mcdoc.runtime.checker.range.concat": "%0%\u548C%1%",
      "mcdoc.runtime.checker.range.left-exclusive": "\u5728%0%\u4EE5\u4E0A",
      "mcdoc.runtime.checker.range.left-inclusive": "\u81F3\u5C11\u4E3A%0%",
      "mcdoc.runtime.checker.range.number": "\u5E94\u4E3A\u6570\u503C%0%",
      "mcdoc.runtime.checker.range.right-exclusive": "\u5728%0%\u4EE5\u4E0B",
      "mcdoc.runtime.checker.range.right-inclusive": "\u6700\u5927\u4E3A%0%",
      "mcdoc.runtime.checker.range.string": "\u5B57\u7B26\u4E32\u957F\u5EA6\u5E94\u4E3A%0%",
      "mcdoc.runtime.checker.some-missing-keys": "\u81F3\u5C11\u9700\u8981 %0% \u4E2D\u7684\u4E00\u4E2A\u952E",
      "mcdoc.runtime.checker.trailing": "\u7A81\u9047\u53E5\u5C3E\u6570\u636E",
      "mcfunction.checker.command.data-modify-unapplicable-operation": "\u4E0D\u80FD\u5728 %1% \u4E0A\u4F7F\u7528 %0% \u64CD\u4F5C\uFF1B\u76EE\u6807\u8DEF\u5F84\u7684\u7C7B\u578B\u4E3A %2%",
      "mcfunction.completer.block.states.default-value": "\u9ED8\u8BA4\u503C\uFF1A%0%",
      "mcfunction.parser.command-too-long": "\u547D\u4EE4\u957F\u5EA6\u4E3A %0% \uFF0C\u4E0D\u5141\u8BB8\u8D85\u8FC7\u5176\u957F\u5EA6\u4E0A\u9650 %1%",
      "mcfunction.parser.duplicate-components": "\u7EC4\u4EF6\u91CD\u590D",
      "mcfunction.parser.entity-selector.arguments.not-applicable": "%0% \u4E0D\u9002\u7528\u4E8E\u6B64\u5904",
      "mcfunction.parser.entity-selector.arguments.unknown": "\u672A\u77E5\u7684\u5B9E\u4F53\u9009\u62E9\u5668\u53C2\u6570 %0%",
      "mcfunction.parser.entity-selector.entities-disallowed": "\u8BE5\u9009\u62E9\u5668\u5305\u542B\u975E\u73A9\u5BB6\u5B9E\u4F53",
      "mcfunction.parser.entity-selector.invalid": "\u65E0\u6548\u7684\u9009\u62E9\u5668\uFF1A\u201C%0%\u201D",
      "mcfunction.parser.entity-selector.multiple-disallowed": "\u8BE5\u9009\u62E9\u5668\u5305\u542B\u591A\u4E2A\u5B9E\u4F53",
      "mcfunction.parser.entity-selector.player-name.too-long": "\u73A9\u5BB6\u540D\u79F0\u957F\u5EA6\u4E0D\u80FD\u591A\u4E8E %0% \u4E2A\u5B57\u7B26",
      "mcfunction.parser.eoc-unexpected": "\u671F\u671B\u66F4\u591A\u53C2\u6570",
      "mcfunction.parser.leading-slash": "\u4E00\u4E2A\u524D\u5BFC\u659C\u6760 \u201C/\u201D",
      "mcfunction.parser.leading-slash.unexpected": "\u4E0D\u80FD\u4EE5\u659C\u6760\u201C/\u201D\u5F00\u5934",
      "mcfunction.parser.macro.at-least-one": "\u5E94\u81F3\u5C11\u5305\u542B\u4E00\u4E2A\u5B8F\u53C2\u6570",
      "mcfunction.parser.macro.disallowed": "\u5B8F\u884C\u4EC5\u53D71.20.2\u4E4B\u540E\u7684\u7248\u672C\u652F\u6301",
      "mcfunction.parser.macro.illegal-key": "\u952E\u5B57\u7B26\u8BED\u6CD5\u9519\u8BEF\uFF1A\u201C%0%\u201D",
      "mcfunction.parser.macro.key": "\u4E00\u4E2A\u5B8F\u952E",
      "mcfunction.parser.no-permission": "\u9700\u8981\u6743\u9650\u7B49\u7EA7 %0%\uFF0C\u9AD8\u4E8E\u8BBE\u7F6E\u4E2D\u5B9A\u4E49\u7684 %1%",
      "mcfunction.parser.objective.too-long": "\u8BB0\u5206\u9879\u540D\u79F0\u957F\u5EA6\u4E0D\u80FD\u591A\u4E8E %0% \u4E2A\u5B57\u7B26",
      "mcfunction.parser.range.min>max": "\u6700\u5C0F\u503C %0% \u5927\u4E8E\u6700\u5927\u503C %1%",
      "mcfunction.parser.range.span-too-large": "\u8303\u56F4 %0% \u6BD4\u6700\u5927\u503C %1% \u8FD8\u5927",
      "mcfunction.parser.range.span-too-small": "\u8303\u56F4 %0% \u6BD4\u6700\u5C0F\u503C %1% \u8FD8\u5C0F",
      "mcfunction.parser.score_holder.fake-name.too-long": "\u5B9E\u4F53\u5047\u540D\u957F\u5EA6\u4E0D\u80FD\u591A\u4E8E %0% \u4E2A\u5B57\u7B26",
      "mcfunction.parser.sep": "\u4E00\u4E2A\u7A7A\u683C (%0%)",
      "mcfunction.parser.trailing": "\u9047\u5230\u5C3E\u968F\u7684\u6570\u636E\uFF1A%0%",
      "mcfunction.parser.unknown-parser": "\u5C1A\u672A\u652F\u6301\u89E3\u6790\u5668 %0%",
      "mcfunction.parser.uuid.invalid": "\u65E0\u6548\u7684UUID\u683C\u5F0F",
      "mcfunction.parser.vector.local-disallowed": "\u5C40\u90E8\u5750\u6807\u4E0D\u5141\u8BB8\u5728\u6B64\u5904\u4F7F\u7528",
      "mcfunction.parser.vector.mixed": "\u4E0D\u80FD\u5C06\u5C40\u90E8\u5750\u6807\u4E0E\u4E16\u754C\u5750\u6807\u6DF7\u5408\u4F7F\u7528",
      "mcfunction.signature-help.argument-parser-documentation": "[Minecraft Wiki\uFF1A`%0%` \u53C2\u6570\u89E3\u6790\u5668](https://minecraft.fandom.com/zh/wiki/\u53C2\u6570\u7C7B\u578B#%0%)",
      "mcfunction.signature-help.command-documentation": "[Minecraft Wiki\uFF1A`%0%` \u547D\u4EE4](https://minecraft.fandom.com/zh/wiki/Commands/%0%)",
      "mismatching-regex-pattern": "\u503C\u65E0\u6CD5\u5339\u914D\u6B63\u5219\u8868\u8FBE\u5F0F\uFF1A%0%",
      "missing-key": "\u7F3A\u5931\u952E %0%",
      "nbt.checker.block-states.fake-boolean": "\u5E94\u7528\u5F15\u53F7\u5305\u88F9\u5E03\u5C14\u578B\u65B9\u5757\u72B6\u6001\u503C",
      "nbt.checker.block-states.unexpected-value-type": "\u65B9\u5757\u72B6\u6001\u503C\u5E94\u4E3A\u5B57\u7B26\u4E32\u6216\u6574\u6570",
      "nbt.checker.block-states.unknown-state": "\u4EE5\u4E0B\u65B9\u5757\u5177\u6709\u672A\u77E5\u65B9\u5757\u72B6\u6001 %0% \uFF1A%1%",
      "nbt.checker.boolean.out-of-range": "\u5E03\u5C14\u503C\u5E94\u4E3A %0% \u6216 %1%",
      "nbt.checker.collection.length-between": "%0% \u7684\u957F\u5EA6\u5728 %1% \u548C %2% \u4E4B\u95F4",
      "nbt.checker.compound.field.union-empty-members": "\u4E0D\u5141\u8BB8\u7684\u5C5E\u6027",
      "nbt.checker.path.index-out-of-bound": "\u63D0\u4F9B\u7684\u7D22\u5F15 %0% \u8D8A\u754C\uFF0C\u56E0\u4E3A\u96C6\u5408\u6700\u591A\u53EA\u80FD\u62E5\u6709 %1% \u4E2A\u5143\u7D20",
      "nbt.checker.path.unexpected-filter": "\u590D\u5408\u6807\u7B7E\u8FC7\u6EE4\u5668\u53EA\u80FD\u7528\u4E8E\u590D\u5408\u6807\u7B7E",
      "nbt.checker.path.unexpected-index": "\u7D22\u5F15\u53EA\u80FD\u7528\u4E8E\u6570\u7EC4\u6216\u5217\u8868\u6807\u7B7E",
      "nbt.checker.path.unexpected-key": "\u5B57\u7B26\u4E32\u952E\u53EA\u80FD\u4E3A\u590D\u5408\u6807\u7B7E\u6307\u5B9A",
      "nbt.node": "\u4E00\u4E2A\u6807\u7B7E",
      "nbt.node.byte": "\u4E00\u4E2A\u5B57\u8282\u6807\u7B7E",
      "nbt.node.byte_array": "\u4E00\u4E2A\u5B57\u8282\u6570\u7EC4\u6807\u7B7E",
      "nbt.node.compound": "\u4E00\u4E2A\u590D\u5408\u6807\u7B7E",
      "nbt.node.double": "\u4E00\u4E2A\u53CC\u7CBE\u5EA6\u6D6E\u70B9\u578B\u6807\u7B7E",
      "nbt.node.float": "\u4E00\u4E2A\u6D6E\u70B9\u578B\u6807\u7B7E",
      "nbt.node.int": "\u4E00\u4E2A\u6574\u578B\u6807\u7B7E",
      "nbt.node.int_array": "\u4E00\u4E2A\u6574\u578B\u6570\u7EC4\u6807\u7B7E",
      "nbt.node.list": "\u4E00\u4E2A\u5217\u8868\u6807\u7B7E",
      "nbt.node.long": "\u4E00\u4E2A\u957F\u6574\u578B\u6807\u7B7E",
      "nbt.node.long_array": "\u4E00\u4E2A\u957F\u6574\u578B\u6570\u7EC4\u6807\u7B7E",
      "nbt.node.path.end": "\u8DEF\u5F84\u7ED3\u5C3E",
      "nbt.node.path.filter": "\u4E00\u4E2A\u590D\u5408\u6807\u7B7E\u8FC7\u6EE4\u5668",
      "nbt.node.path.index": "\u4E00\u4E2A\u7D22\u5F15",
      "nbt.node.path.key": "\u4E00\u4E2A\u952E",
      "nbt.node.short": "\u4E00\u4E2A\u77ED\u6574\u578B\u6807\u7B7E",
      "nbt.node.string": "\u4E00\u4E2A\u5B57\u7B26\u4E32\u6807\u7B7E",
      "nbt.parser.number.out-of-range": "\u8FD9\u770B\u8D77\u6765\u50CF %0%\uFF0C\u4F46\u5B9E\u9645\u4E0A\u662F %1%\uFF0C\u7531\u4E8E\u6570\u503C\u8D85\u51FA\u4E86 [%2%, %3%]",
      "nbt.path": "\u4E00\u4E2ANBT\u8DEF\u5F84",
      "not-allowed-here": "\u503C %0% \u4E0D\u5141\u8BB8\u5728\u8FD9\u91CC\u51FA\u73B0",
      "not-divisible-by": "\u503C %0% \u4E0D\u80FD\u88AB %1% \u6574\u9664",
      "not-matching-any-child": "\u65E0\u6548\u53C2\u6570",
      nothing: "\u65E0",
      number: "\u4E00\u4E2A\u6570\u5B57",
      "number-range": "\u4E00\u4E2A\u6570\u5B57\u8303\u56F4",
      "number-range.missing-min-and-max": "\u671F\u671B\u4E00\u4E2A\u6700\u5C0F\u503C\u6216\u4E00\u4E2A\u6700\u5927\u503C",
      "number.<=": "\u4E00\u4E2A\u5C0F\u4E8E\u7B49\u4E8E %0% \u7684\u6570\u5B57",
      "number.>=": "\u4E00\u4E2A\u5927\u4E8E\u7B49\u4E8E %0% \u7684\u6570\u5B57",
      "number.between": "\u4E00\u4E2A\u4F4D\u4E8E %0% \u548C %1% \u4E4B\u95F4\u7684\u6570\u5B57",
      object: "\u4E00\u4E2A\u5BF9\u8C61",
      objective: "\u4E00\u4E2A\u8BB0\u5206\u9879",
      "objective-not-following-convention": "\u8BE5\u8BB0\u5206\u9879%0%\u6CA1\u6709\u8DDF\u968F\u547D\u540D\u89C4\u5219%1%",
      "parser.float.illegal": "\u6D6E\u70B9\u6570\u7531\u4E8E\u672A\u8DDF\u968F %0% \u800C\u65E0\u6548",
      "parser.integer.illegal": "\u65E0\u6548\u7684\u6574\u6570\u4E0D\u9075\u5FAA %0%",
      "parser.line-continuation-end-of-file": "\u884C\u4E0D\u80FD\u4EE5\u6587\u4EF6\u7ED3\u675F\u7B26\u7EED\u63A5",
      "parser.list.trailing-sep": "\u5C3E\u968F\u5206\u9694\u7B26",
      "parser.list.value": "\u4E00\u4E2A\u503C",
      "parser.long.illegal": "\u957F\u6574\u578B\u6570\u5B57\u56E0\u672A\u8DDF\u968F %0% \u800C\u65E0\u6548",
      "parser.record.key": "\u4E00\u4E2A\u952E",
      "parser.record.trailing-end": "\u5C3E\u968F\u5206\u9694\u7B26",
      "parser.record.unexpected-char": "\u9884\u671F\u5916\u7684\u5B57\u7B26 %0%",
      "parser.record.value": "\u4E00\u4E2A\u503C",
      "parser.resource-location.illegal": "\u65E0\u6548\u5B57\u7B26\uFF1A%0%",
      "parser.resource-location.namespace-expected": "\u4E0D\u53EF\u5728\u6B64\u7701\u7565\u547D\u540D\u7A7A\u95F4",
      "parser.resource-location.tag-disallowed": "\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u6807\u7B7E",
      "parser.resource-location.tag-required": "\u8FD9\u91CC\u53EA\u80FD\u4E3A\u6807\u7B7E",
      "parser.string.illegal-brigadier": "\u5728 %0% \u4E2D\u9047\u5230\u4E86\u975E [0-9A-Za-z_.+-] \u5B57\u7B26",
      "parser.string.illegal-escape": "\u9884\u671F\u5916\u7684\u8F6C\u4E49\u5B57\u7B26 %0%",
      "parser.string.illegal-quote": "\u6B64\u5904\u53EA\u5141\u8BB8\u4F7F\u7528 %0% \u5305\u88F9\u5B57\u7B26\u4E32",
      "parser.string.illegal-unicode-escape": "\u671F\u671B\u5341\u516D\u8FDB\u5236\u6570\u5B57",
      "progress.initializing.title": "\u6B63\u5728\u521D\u59CB\u5316Spyglass\u2026\u2026",
      "progress.reset-project-cache.title": "\u6B63\u5728\u91CD\u7F6E\u9879\u76EE\u7F13\u5B58\u2026",
      "punc.period": "\u3002",
      "punc.quote": "\u201C%0%\u201D",
      quote: `\u4E00\u4E2A\u534A\u89D2\u5F15\u53F7\uFF08\u201C'\u201D\u6216\u201C"\u201D\uFF09`,
      quote_prefer_double: '\u6B64\u5904\u8BF7\u4F18\u5148\u4F7F\u7528\u534A\u89D2\u53CC\u5F15\u53F7\uFF08\u201C"\u201D\uFF09',
      quote_prefer_single: "\u6B64\u5904\u8BF7\u4F18\u5148\u4F7F\u7528\u534A\u89D2\u5355\u5F15\u53F7\uFF08\u201C'\u201D\uFF09",
      "resource-location": "\u4E00\u4E2A\u8D44\u6E90\u4F4D\u7F6E",
      "score-holder": "\u4E00\u4E2A\u5206\u6570\u6301\u6709\u8005",
      "scoreholder-not-following-convention": "\u65E0\u6548\u7684\u5206\u6570\u6301\u6709\u8005 %0% \u4E0D\u9075\u5FAA %1% \u547D\u540D\u89C4\u5219",
      selector: "\u4E00\u4E2A\u9009\u62E9\u5668",
      "server.new-version": "\u5DF2\u66F4\u65B0\u6570\u636E\u5305\u8BED\u8A00\u670D\u52A1\u5668\u5230\u65B0\u7248\u672C\uFF1A%0%",
      "server.progress.fixing-workspace.begin": "\u4FEE\u590D\u5F53\u524D\u5DE5\u4F5C\u7A7A\u95F4\u4E2D\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u7684\u95EE\u9898",
      "server.progress.fixing-workspace.report": "\u6B63\u5728\u4FEE\u590D%0%",
      "server.progress.preparing.title": "\u6B63\u5728\u51C6\u5907 Spyglass \u8BED\u8A00\u7279\u6027",
      "server.remove-cache-file": "DHP \u7684\u7F13\u5B58\u6587\u4EF6\u88AB\u79FB\u52A8\u5230\u4E86\u4E00\u4E2A\u7531 VS Code \u63D0\u4F9B\u7684\u7F13\u5B58\u4F4D\u7F6E\u3002\u60A8\u73B0\u5728\u53EF\u4EE5\u653E\u5FC3\u5730\u5220\u9664\u5DE5\u4F5C\u533A\u6839\u6587\u4EF6\u5939\u4E2D\u7684\u201C.datapack\u201D\u6587\u4EF6\u5939\u3002",
      "server.show-release-notes": "\u663E\u793A\u66F4\u65B0\u65E5\u5FD7",
      string: "\u4E00\u4E2A\u5B57\u7B26\u4E32",
      tag: "\u4E00\u4E2A\u6807\u7B7E",
      "tag-not-following-convention": "\u8BE5\u6807\u7B7E%0%\u6CA1\u6709\u8DDF\u968F\u547D\u540D\u89C4\u5219%1%",
      team: "\u4E00\u4E2A\u961F\u4F0D",
      "team-not-following-convention": "\u8BE5\u961F\u4F0D%0%\u6CA1\u6709\u8DDF\u968F\u547D\u540D\u89C4\u5219%1%",
      "text-component": "\u4E00\u4E2A\u6587\u672C\u7EC4\u4EF6",
      "time-unit": "\u4E00\u4E2A\u65F6\u95F4\u5355\u4F4D",
      "too-many-block-affected": "\u6307\u5B9A\u533A\u57DF\u5185\u7684\u65B9\u5757\u592A\u591A\uFF08\u6700\u5927\u503C\u4E3A %0%\uFF0C\u6307\u5B9A\u503C\u4E3A %1%\uFF09",
      "too-many-chunk-affected": "\u6307\u5B9A\u533A\u57DF\u5185\u7684\u533A\u5757\u592A\u591A\uFF08\u6700\u5927\u503C\u4E3A %0%\uFF0C\u6307\u5B9A\u503C\u4E3A %1%\uFF09",
      "unexpected-character": "\u9047\u5230\u4E86\u975E [a-z0-9/._-] \u5B57\u7B26",
      "unexpected-datapack-tag": "\u6B64\u5904\u4E0D\u5141\u8BB8\u4F7F\u7528\u6807\u7B7E",
      "unexpected-default-namespace": "\u5E94\u5F53\u7701\u7565\u6B64\u5904\u7684\u9ED8\u8BA4\u547D\u540D\u7A7A\u95F4",
      "unexpected-local-coordinate": "\u4E0D\u80FD\u4F7F\u7528\u5C40\u90E8\u5750\u6807%0%",
      "unexpected-nbt": "\u6B64\u5904\u4E0D\u5E94\u4F7F\u7528\u8BE5 NBT \u6807\u7B7E",
      "unexpected-nbt-array-type": "\u65E0\u6548\u7684\u6570\u7EC4\u7C7B\u578B%0%\u3002\u5E94\u5F53\u4E3A\u201CB\u201D\u201CI\u201D\u201CL\u201D\u4E2D\u7684\u4E00\u4E2A",
      "unexpected-nbt-path-filter": "\u590D\u5408\u6807\u7B7E\u7B5B\u9009\u5668\u53EA\u80FD\u5BF9\u590D\u5408\u6807\u7B7E\u4F7F\u7528",
      "unexpected-nbt-path-index": "\u7D22\u5F15\u53EA\u80FD\u5BF9\u5217\u8868\u6216\u6570\u7EC4\u6807\u7B7E\u4F7F\u7528",
      "unexpected-nbt-path-key": "\u952E\u53EA\u80FD\u5BF9\u590D\u5408\u6807\u7B7E\u4F7F\u7528",
      "unexpected-nbt-path-sub": "\u5F53\u524D\u7684\u6807\u7B7E\u5E76\u6CA1\u6709\u66F4\u591A\u7684\u5B50\u9879",
      "unexpected-omitted-default-namespace": "\u6B64\u5904\u4E0D\u80FD\u7701\u7565\u9ED8\u8BA4\u547D\u540D\u7A7A\u95F4",
      "unexpected-relative-coordinate": "\u4E0D\u80FD\u4F7F\u7528\u76F8\u5BF9\u5750\u6807%0%",
      "unexpected-scoreboard-sub-slot": "\u53EA\u6709\u201Csidebar\u201D\u6709\u5B50\u663E\u793A\u4F4D\u7F6E",
      "unknown-command": "\u672A\u77E5\u7684\u547D\u4EE4%0%",
      "unknown-escape": "\u9884\u671F\u5916\u7684\u8F6C\u4E49\u5B57\u7B26 %0%",
      "unknown-key": "\u672A\u77E5\u7684\u952E%0%",
      "unquoted-string": "\u4E00\u4E2A\u672A\u88AB\u5F15\u53F7\u5305\u88F9\u7684\u5B57\u7B26\u4E32",
      "unsorted-keys": "\u952E\u672A\u6392\u5E8F",
      uuid: "\u4E00\u4E2A UUID",
      vector: "\u4E00\u4E2A\u5411\u91CF"
    };
  }
});

// vendor/Spyglass/packages/locales/lib/locales/zh-tw.json
var zh_tw_exports = {};
__export(zh_tw_exports, {
  default: () => zh_tw_default
});
var zh_tw_default;
var init_zh_tw = __esm({
  "vendor/Spyglass/packages/locales/lib/locales/zh-tw.json"() {
    zh_tw_default = {
      array: "\u4E00\u500B\u9663\u5217",
      boolean: "\u4E00\u500B\u5E03\u6797\u503C",
      "bug-of-mc": "\u7531\u65BC\u4E00\u500BMinecraft\u7684\u932F\u8AA4\uFF08%0%\uFF09\uFF0C%1%\u3002Mojang\uFF0C\u62DC\u8A17\u4FEE\u597D\u4F60\u7684\u904A\u6232",
      "code-action.add-default-namespace": "\u589E\u52A0\u9810\u8A2D\u547D\u540D\u7A7A\u9593",
      "code-action.add-leading-slash": "\u589E\u52A0\u958B\u982D\u7684\u659C\u7DDA",
      "code-action.block-state-sort-keys": "\u5C07\u65B9\u584A\u72C0\u614B\u6309\u9375\u6392\u5E8F",
      "code-action.command-replaceitem": "\u5C07\u8A72\u6307\u4EE4\u5347\u7D1A\u5230 /item ... replace",
      "code-action.create-undeclared-file": "\u5EFA\u7ACB%0% %1%",
      "code-action.fix-file": "\u4FEE\u5FA9\u7576\u524D\u6A94\u6848\u4E2D\u6240\u6709\u53EF\u81EA\u52D5\u4FEE\u5FA9\u7684\u554F\u984C",
      "code-action.fix-workspace": "\u4FEE\u5FA9\u7576\u524D\u5DE5\u4F5C\u5340\u4E2D\u6240\u6709\u53EF\u81EA\u52D5\u4FEE\u5FA9\u7684\u554F\u984C",
      "code-action.id-attribute-datafix": "\u5C07\u8A72\u5C6C\u6027\u540D\u66F4\u65B0\u81F3 1.16",
      "code-action.id-complete-default-namespace": "\u88DC\u5B8C\u9810\u8A2D\u547D\u540D\u7A7A\u9593",
      "code-action.id-create-file": "\u5728\u540C\u4E00\u500B\u8CC7\u6599\u5305\u4E2D\u5EFA\u7ACB%0%",
      "code-action.id-omit-default-namespace": "\u7701\u7565\u9810\u8A2D\u547D\u540D\u7A7A\u9593",
      "code-action.id-zombified-piglin-datafix": "\u5C07\u8A72 ID \u5347\u7D1A\u70BA\u6BAD\u5C4D\u5316\u8C6C\u5E03\u6797",
      "code-action.nbt-compound-sort-keys": "\u5C07 NBT \u8907\u5408\u6A19\u7C64\u6309\u9375\u6392\u5E8F",
      "code-action.nbt-type-to-byte": "\u8F49\u63DB\u70BA NBT \u4F4D\u5143\u7D44\uFF08byte\uFF09\u6A19\u7C64",
      "code-action.nbt-type-to-double": "\u8F49\u63DB\u70BA NBT \u500D\u7CBE\u5EA6\u6D6E\u9EDE\u6578\uFF08double\uFF09\u6A19\u7C64",
      "code-action.nbt-type-to-float": "\u8F49\u63DB\u70BA NBT \u55AE\u7CBE\u5EA6\u6D6E\u9EDE\u6578\uFF08float\uFF09\u6A19\u7C64",
      "code-action.nbt-type-to-int": "\u8F49\u63DB\u70BA NBT \u6574\u6578\uFF08int\uFF09\u6A19\u7C64",
      "code-action.nbt-type-to-long": "\u8F49\u63DB\u70BA NBT \u9577\u6574\u6578\uFF08long\uFF09\u6A19\u7C64",
      "code-action.nbt-type-to-short": "\u8F49\u63DB\u70BA NBT \u77ED\u6574\u6578\uFF08short\uFF09\u6A19\u7C64",
      "code-action.nbt-uuid-datafix": "\u5C07\u8A72 UUID \u66F4\u65B0\u81F3 1.16",
      "code-action.remove-leading-slash": "\u79FB\u9664\u958B\u982D\u7684\u659C\u7DDA",
      "code-action.remove-trailing-separation": "\u79FB\u9664\u7D50\u5C3E\u7684\u5206\u9694\u7B26\u865F",
      "code-action.selector-sort-keys": "\u5C07\u9078\u64C7\u5668\u5F15\u6578\u6309\u9375\u6392\u5E8F",
      "code-action.string-double-quote": "\u4F7F\u7528\u82F1\u6587\u96D9\u5F15\u865F\u5305\u88F9\u8A72\u5B57\u4E32",
      "code-action.string-single-quote": "\u4F7F\u7528\u82F1\u6587\u55AE\u5F15\u865F\u5305\u88F9\u8A72\u5B57\u4E32",
      "code-action.string-unquote": "\u79FB\u9664\u8A72\u5B57\u4E32\u7684\u5F15\u865F",
      "code-action.vector-align-0.0": "\u5C07\u8A72\u5411\u91CF\u5C0D\u9F4A\u5230\u65B9\u584A\u539F\u9EDE",
      "code-action.vector-align-0.5": "\u5C07\u8A72\u5411\u91CF\u5C0D\u9F4A\u5230\u65B9\u584A\u4E2D\u5FC3",
      comment: "\u4EE5 %0% \u958B\u59CB\u7684\u8A3B\u89E3",
      "conjunction.and_2": " \u548C ",
      "conjunction.and_3+_1": "\u3001 ",
      "conjunction.and_3+_2": "\u548C ",
      "conjunction.or_2": " \u6216 ",
      "conjunction.or_3+_1": "\u3001 ",
      "conjunction.or_3+_2": "\u6216 ",
      "datafix.error.command-replaceitem": "/replaceitem \u5728 20w46a\uFF081.17 \u7684\u7B2C\u4E8C\u500B\u5FEB\u7167\uFF09\u4E2D\u88AB /item \u53D6\u4EE3",
      "duplicate-key": "\u9375%0%\u91CD\u8907",
      "ending-quote": "\u4E00\u500B\u7D50\u5C3E\u5F15\u865F%0%",
      entity: "\u4E00\u500B\u5BE6\u9AD4",
      "error.unparseable-content": "\u9047\u5230\u4E86\u7121\u6CD5\u89E3\u6790\u7684\u5167\u5BB9",
      expected: "\u671F\u671B%0%",
      "expected-got": "\u671F\u671B%0%\uFF0C\u4F46\u5F97\u5230\u4E86%1%",
      float: "\u4E00\u500B\u55AE\u7CBE\u5EA6\u6D6E\u9EDE\u6578",
      "float.between": "\u4E00\u500B\u8655\u65BC %0% \u8207 %1% \u4E4B\u9593\u7684\u6D6E\u9EDE\u578B\u6578\u5B57",
      integer: "\u4E00\u500B\u6574\u6578",
      "integer.between": "\u4E00\u500B\u8655\u65BC %0% \u8207 %1% \u4E4B\u9593\u7684\u6574\u6578",
      "invalid-key-combination": "\u7121\u6548\u7684\u7D44\u5408 %0%",
      "invalid-regex-pattern": "\u7121\u6548\u7684regex\uFF1A%0%",
      "java-edition.binder.wrong-folder": "\u5728%0%\u8CC7\u6599\u593E\u4E2D\u7684\u6A94\u6848\u4E0D\u5C6C\u65BC\u73FE\u5728\u8F09\u5165\u7684\u904A\u6232\u7248\u672C\uFF08%1%\uFF09\uFF0C\u4F60\u9700\u8981\u7684\u662F%2%\u8CC7\u6599\u593E\u55CE\uFF1F",
      "java-edition.binder.wrong-version": "\u5728%0%\u8CC7\u6599\u593E\u4E2D\u7684\u6A94\u6848\u4E0D\u5C6C\u65BC\u73FE\u5728\u8F09\u5165\u7684\u904A\u6232\u7248\u672C\uFF08%1%\uFF09",
      "java-edition.pack-format.not-loaded": "\u8CC7\u6599\u5305\u7248\u672C%0%\u4E0D\u5C6C\u65BC\u73FE\u5728\u8F09\u5165\u7684\u904A\u6232\u7248\u672C\uFF08%1%\uFF09\u3002\u4F60\u53EF\u80FD\u9700\u8981\u91CD\u65B0\u8F09\u5165Spyglass\u3002",
      "java-edition.pack-format.unsupported": "\u8CC7\u6599\u5305\u7248\u672C%0%\u4E0D\u5C6C\u65BC\u6B63\u5F0F\u7248\u672C\u3002\u5FEB\u7167\u7248\u672C\u4E0D\u53D7\u652F\u63F4\u3002",
      "java-edition.translation-value.percent-escape-hint": "%0%\u3002\u4F7F\u7528\u300C%%\u300D\u986F\u793A\u767E\u5206\u6BD4\u7B26\u865F",
      "json.checker.array.length-between": "\u9577\u5EA6\u5728%1%\u548C%2%\u4E4B\u9593\u7684%0%",
      "json.checker.item.duplicate": "\u91CD\u8907\u7684\u6E05\u55AE\u5167\u5BB9",
      "json.checker.object.field.union-empty-members": "\u4E0D\u5141\u8A31\u7684\u5C6C\u6027",
      "json.checker.property.deprecated": "\u5C6C\u6027 %0% \u5DF2\u88AB\u68C4\u7528",
      "json.checker.property.missing": "\u7F3A\u5931\u5C6C\u6027 %0%",
      "json.checker.property.unknown": "\u672A\u77E5\u5C6C\u6027 %0%",
      "json.checker.string.hex-color": "\u4E00\u500B 6 \u4F4D\u7684\u5341\u516D\u9032\u4F4D\u6578\u5B57",
      "json.checker.tag-entry.duplicate": "\u91CD\u8907\u7684\u503C",
      "json.checker.value": "\u4E00\u500B\u503C",
      "json.doc.advancement.display": "\u9032\u5EA6\u7684\u986F\u793A\u8A2D\u5B9A\u3002\u82E5\u5B58\u5728\uFF0C\u5247\u6B64\u9032\u5EA6\u6703\u5728\u9032\u5EA6\u756B\u9762\u4E2D\u53EF\u898B\u3002",
      "json.node.array": "\u4E00\u500B\u9663\u5217",
      "json.node.boolean": "\u4E00\u500B\u5E03\u6797\u503C",
      "json.node.null": "null",
      "json.node.number": "\u4E00\u500B\u6578\u5B57",
      "json.node.object": "\u4E00\u500B\u7269\u4EF6",
      "json.node.string": "\u4E00\u500B\u5B57\u4E32",
      "key-not-following-convention": "\u7121\u6548\u7684\u9375%0%\uFF0C\u56E0\u70BA\u6C92\u6709\u9075\u5FAA%1%\u547D\u540D\u898F\u7BC4",
      "linter-config-validator.name-convention.type": "\u671F\u671B\u4E00\u500B\u63CF\u8FF0\u540D\u5B57\u7684\u6B63\u898F\u8868\u793A\u5F0F\u5B57\u4E32",
      "linter-config-validator.wrapper": "%0%\u3002 \u95B1\u8B80[\u6587\u4EF6]\uFF08%1\uFF09\u4EE5\u7372\u53D6\u66F4\u591A\u8CC7\u8A0A",
      "linter.diagnostic-message-wrapper": "%0%\uFF08\u898F\u5247\uFF1A%1%\uFF09",
      "linter.name-convention.illegal": "\u540D\u7A31 %0% \u8207\u7D44\u614B\u7684\u6B63\u898F\u8868\u793A\u5F0F %1% \u4E0D\u76F8\u7B26",
      "linter.undeclared-symbol.message": "\u627E\u4E0D\u5230 %0% %1%",
      long: "\u4E00\u500B\u9577\u6574\u6578",
      "long.between": "\u4E00\u500B\u5728%0%\u548C%1%\u4E4B\u9593\u7684\u9577\u6574\u6578",
      "mcdoc.binder.dispatcher-statement.duplicated-key": "\u91CD\u8907\u7684dispatcher\uFF1A%0%",
      "mcdoc.binder.dispatcher-statement.duplicated-key.related": "%0%\u5DF2\u7D93\u5728\u9019\u88E1\u5B9A\u7FA9\u904E\u4E86",
      "mcdoc.binder.duplicated-declaration": "\u91CD\u8907\u7684\u5BA3\u544A %0%",
      "mcdoc.binder.duplicated-declaration.related": "%0% \u5DF2\u5728\u9019\u88E1\u5BA3\u544A\u904E\u4E86",
      "mcdoc.binder.out-of-root": "\u6A94\u6848 %0% \u4E0D\u5728\u4EFB\u4F55 mcdoc \u5C08\u6848\u4E2D\u7684\u6839\u76EE\u9304\uFF1B\u8A9E\u610F\u6AA2\u67E5\u5C07\u88AB\u8DF3\u904E",
      "mcdoc.binder.path.super-from-root": "\u4E0D\u53EF\u8A2A\u554F\u6839\u76EE\u9304\u7684\u7236\u7D1A\u76EE\u9304",
      "mcdoc.binder.path.unknown-identifier": "\u6A19\u8B58\u7B26 %0% \u4E0D\u5B58\u5728\u65BC\u6A21\u7D44 %1%",
      "mcdoc.binder.path.unknown-module": "\u6A21\u7D44 \uFF050% \u4E0D\u5B58\u5728",
      "mcdoc.checker.entry.empty-mod-seg": "\u60A8\u4E0D\u80FD\u5C07\u300Cmod.mcdoc\u300D\u76F4\u63A5\u653E\u5728\u6839\u76EE\u9304\u4E0B",
      "mcdoc.checker.inject-clause.unmatched-injection": "\u4E0D\u80FD\u7528 %1% \u6CE8\u78BC\u65BC %0%",
      "mcdoc.checker.type-not-assignable": "\u985E\u578B %0% \u4E0D\u80FD\u5206\u914D\u7D66\u985E\u578B %1%",
      "mcdoc.node.compound-definition": "\u4E00\u500B\u8907\u5408\u5B9A\u7FA9",
      "mcdoc.node.enum-definition": "\u4E00\u500B\u5217\u8209\u5B9A\u7FA9",
      "mcdoc.node.identifier": "\u4E00\u500B\u6A19\u8B58\u7B26",
      "mcdoc.parser.compound-definition.field-type": "\u4E00\u500B\u6B04\u4F4D\u985E\u578B",
      "mcdoc.parser.float.illegal": "\u9047\u5230\u4E86\u7121\u6548\u7684\u55AE\u7CBE\u5EA6\u6D6E\u9EDE\u6578",
      "mcdoc.parser.identifier.illegal": "%0% \u4E0D\u9075\u5FAA\u683C\u5F0F %1%",
      "mcdoc.parser.identifier.reserved-word": "%0% \u662F\u500B\u53CD\u8F49\u6587\u5B57\u4E14\u4E0D\u53EF\u88AB\u7528\u65BC\u6A19\u8B58\u7B26\u540D\u7A31",
      "mcdoc.parser.index-body.dynamic-index-not-allowed": "\u52D5\u614B\u7D22\u5F15\u662F\u4E0D\u5141\u8A31\u7684",
      "mcdoc.parser.inject-clause.definition-expected": "\u671F\u671B\u4E00\u500B\u5217\u8209\u6CE8\u78BC\u6216\u8907\u5408\u6CE8\u78BC",
      "mcdoc.parser.keyword.separation": "\u4E00\u500B\u5206\u9694\u7B26",
      "mcdoc.parser.resource-location.colon-expected": "\u8CC7\u6E90\u4F4D\u7F6E\u9810\u671F\u70BA\u5192\u865F (%0%)",
      "mcdoc.parser.syntax.doc-comment-unexpected": "\u6B64\u8655\u4E0D\u5141\u8A31\u6587\u6A94\u8A3B\u89E3\uFF1B\u60A8\u53EF\u80FD\u60F3\u7528\u5169\u500B\u659C\u7DDA\u53D6\u4EE3\u4E09\u500B\u659C\u7DDA",
      "mcdoc.runtime.checker.key-value-pair": "\u4E00\u500B\u9375\u503C\u5C0D",
      "mcdoc.runtime.checker.range.collection": "\u96C6\u5408\u9577\u5EA6\u70BA %0%",
      "mcdoc.runtime.checker.range.concat": "%0% \u548C %1%",
      "mcdoc.runtime.checker.range.left-exclusive": "\u5927\u65BC %0%",
      "mcdoc.runtime.checker.range.left-inclusive": "\u81F3\u5C11\u70BA %0%",
      "mcdoc.runtime.checker.range.number": "\u61C9\u70BA\u6578\u503C %0%",
      "mcdoc.runtime.checker.range.right-exclusive": "\u4F4E\u65BC %0%",
      "mcdoc.runtime.checker.range.right-inclusive": "\u6700\u591A %0%",
      "mcdoc.runtime.checker.range.string": "\u5B57\u4E32\u9577\u5EA6\u61C9\u70BA %0%",
      "mcdoc.runtime.checker.some-missing-keys": "\u7F3A\u5C11 %0% \u4E2D\u7684\u81F3\u5C11\u4E00\u500B\u9375",
      "mcdoc.runtime.checker.trailing": "\u767C\u73FE\u5C3E\u96A8\u8CC7\u6599",
      "mcdoc.runtime.checker.value": "\u4E00\u500B\u503C",
      "mcdoc.type.boolean": "\u4E00\u500B\u5E03\u6797\u503C",
      "mcdoc.type.byte": "\u4E00\u500B\u5B57\u7BC0\u503C",
      "mcdoc.type.byte_array": "\u4E00\u500B\u5B57\u7BC0\u9663\u5217",
      "mcdoc.type.double": "\u4E00\u500B\u500D\u7CBE\u5EA6\u6D6E\u9EDE\u6578\u503C",
      "mcdoc.type.float": "\u4E00\u500B\u55AE\u7CBE\u5EA6\u6D6E\u9EDE\u6578\u503C",
      "mcdoc.type.int": "\u4E00\u500B\u6574\u6578\u503C",
      "mcdoc.type.int_array": "\u4E00\u500B\u6574\u6578\u9663\u5217",
      "mcdoc.type.list": "\u4E00\u500B\u5217\u8868",
      "mcdoc.type.long": "\u4E00\u500B\u9577\u6574\u6578\u503C",
      "mcdoc.type.long_array": "\u4E00\u500B\u9577\u6574\u6578\u9663\u5217",
      "mcdoc.type.short": "\u4E00\u500B\u77ED\u6574\u6578\u503C",
      "mcdoc.type.string": "\u4E00\u500B\u5B57\u4E32\u503C",
      "mcfunction.checker.command.data-modify-unapplicable-operation": "%0% \u64CD\u4F5C\u53EA\u80FD\u88AB\u7528\u65BC %1%\uFF1B\u76EE\u6A19\u8DEF\u5F91\u985E\u578B\u5247\u70BA %2%",
      "mcfunction.completer.block.states.default-value": "\u9810\u8A2D\uFF1A %0%",
      "mcfunction.parser.command-too-long": "\u6307\u4EE4\u9577\u5EA6 %0% \u7B46\u6700\u5927\u9577\u5EA6 %1% \u9577",
      "mcfunction.parser.duplicate-components": "\u91CD\u8907\u7684\u7D44\u4EF6",
      "mcfunction.parser.entity-selector.arguments.not-applicable": "%0% \u4E0D\u9069\u7528\u65BC\u6B64\u8655",
      "mcfunction.parser.entity-selector.arguments.unknown": "\u672A\u77E5\u7684\u5BE6\u9AD4\u9078\u64C7\u5668\u5F15\u6578 %0%",
      "mcfunction.parser.entity-selector.entities-disallowed": "\u6B64\u9078\u64C7\u5668\u5305\u542B\u975E\u73A9\u5BB6\u5BE6\u9AD4",
      "mcfunction.parser.entity-selector.invalid": '\u7121\u6548\u7684\u76EE\u6A19\u9078\u64C7\u5668\uFF1A"%0%"',
      "mcfunction.parser.entity-selector.multiple-disallowed": "\u6B64\u9078\u64C7\u5668\u5305\u542B\u591A\u500B\u5BE6\u9AD4",
      "mcfunction.parser.entity-selector.player-name.too-long": "\u73A9\u5BB6\u540D\u7A31\u9577\u5EA6\u4E0D\u80FD\u591A\u65BC %0% \u500B\u5B57\u5143",
      "mcfunction.parser.eoc-unexpected": "\u671F\u671B\u66F4\u591A\u5F15\u6578",
      "mcfunction.parser.leading-slash": "\u4E00\u500B\u524D\u7F6E\u659C\u7DDA \u300C/\u300D",
      "mcfunction.parser.leading-slash.unexpected": "\u4E0D\u80FD\u4EE5\u659C\u69D3\u300C/\u300D\u958B\u59CB\u6307\u4EE4",
      "mcfunction.parser.macro.at-least-one": "\u81F3\u5C11\u4E00\u500B\u5DE8\u96C6\u53C3\u6578",
      "mcfunction.parser.macro.disallowed": "\u5DE8\u96C6\u884C\u53EA\u652F\u63F4\u65BC 1.20.2 \u4E4B\u5F8C",
      "mcfunction.parser.macro.illegal-key": '\u4E0D\u6B63\u78BA\u7684\u9375\u5B57\u7B26\uFF1A"%0%"',
      "mcfunction.parser.macro.key": "\u4E00\u500B\u5DE8\u96C6\u9375",
      "mcfunction.parser.no-permission": "\u9700\u8981\u6B0A\u9650\u7B49\u7D1A %0%\uFF0C\u9AD8\u65BC\u8A2D\u5B9A\u4E2D\u5B9A\u7FA9\u7684 %1%",
      "mcfunction.parser.objective.too-long": "\u8A08\u5206\u677F\u76EE\u6A19\u540D\u7A31\u9577\u5EA6\u4E0D\u80FD\u591A\u65BC %0% \u500B\u5B57\u5143",
      "mcfunction.parser.range.min>max": "\u6700\u5C0F\u503C %0% \u5927\u65BC\u6700\u5927\u503C %1%",
      "mcfunction.parser.range.span-too-large": "\u7BC4\u570D\u5927\u5C0F %0% \u5927\u65BC\u6700\u5927\u503C %1%",
      "mcfunction.parser.range.span-too-small": "\u7BC4\u570D\u5927\u5C0F %0% \u5C0F\u65BC\u6700\u5C0F\u503C %1%",
      "mcfunction.parser.score_holder.fake-name.too-long": "\u5BE6\u9AD4\u5047\u540D\u9577\u5EA6\u4E0D\u80FD\u591A\u65BC %0% \u500B\u5B57\u5143",
      "mcfunction.parser.sep": "\u4E00\u500B\u7A7A\u767D\u5B57\u5143\uFF08%0%\uFF09",
      "mcfunction.parser.trailing": "\u9047\u5230\u5C3E\u96A8\u8CC7\u6599\uFF1A%0%",
      "mcfunction.parser.unknown-parser": "\u5C1A\u672A\u652F\u63F4\u89E3\u6790\u5668 %0%",
      "mcfunction.parser.uuid.invalid": "\u7121\u6548\u7684 UUID \u683C\u5F0F",
      "mcfunction.parser.vector.local-disallowed": "\u5C40\u90E8\u5EA7\u6A19\u4E0D\u5141\u8A31\u5728\u6B64\u8655\u4F7F\u7528",
      "mcfunction.parser.vector.mixed": "\u4E0D\u80FD\u6DF7\u7528\u5C40\u90E8\u5EA7\u6A19\u8207\u4E16\u754C\u5EA7\u6A19",
      "mcfunction.signature-help.argument-parser-documentation": "[Minecraft Wiki\uFF1A `%0%` \u53C3\u6578\u985E\u578B](https://zh.minecraft.wiki/w/\u53C3\u6578\u985E\u578B#%0%)",
      "mcfunction.signature-help.command-documentation": "[Minecraft \u7DAD\u57FA\uFF1A `%0%` \u6307\u4EE4](https://minecraft.fandom.com/zh/wiki/\u547D\u4EE4/%0%)",
      "mismatching-regex-pattern": "\u503C\u4E0D\u7B26\u5408regex\uFF1A%0%",
      "missing-key": "\u7F3A\u5931\u9375 %0%",
      "nbt.checker.block-states.fake-boolean": "\u61C9\u7528\u5F15\u865F\u5305\u88F9\u5E03\u6797\u578B\u65B9\u584A\u72C0\u614B\u503C",
      "nbt.checker.block-states.unexpected-value-type": "\u65B9\u584A\u72C0\u614B\u503C\u61C9\u70BA\u5B57\u4E32\u6216\u6574\u6578",
      "nbt.checker.block-states.unknown-state": "\u4EE5\u4E0B\u65B9\u584A\u5177\u6709\u672A\u77E5\u7684\u65B9\u584A\u72C0\u614B %0%\uFF1A%1%",
      "nbt.checker.boolean.out-of-range": "\u5E03\u6797\u503C\u61C9\u70BA %0% \u6216 %1%",
      "nbt.checker.collection.length-between": "%0% \u7684\u9577\u5EA6\u5728 %1% \u548C %2% \u4E4B\u9593",
      "nbt.checker.compound.field.union-empty-members": "\u4E0D\u5141\u8A31\u7684\u5C6C\u6027",
      "nbt.checker.path.index-out-of-bound": "\u63D0\u4F9B\u7684\u7D22\u5F15 %0% \u8D8A\u754C\uFF0C\u56E0\u70BA\u96C6\u5408\u6700\u591A\u53EA\u80FD\u64C1\u6709 %1% \u500B\u5143\u7D20",
      "nbt.checker.path.unexpected-filter": "\u8907\u5408\u6A19\u7C64\u904E\u6FFE\u5668\u53EA\u80FD\u7528\u65BC\u8907\u5408\u6A19\u7C64",
      "nbt.checker.path.unexpected-index": "\u7D22\u5F15\u53EA\u80FD\u7528\u65BC\u9663\u5217\u6216\u4E32\u5217\u6A19\u7C64",
      "nbt.checker.path.unexpected-key": "\u5B57\u4E32\u9375\u53EA\u80FD\u70BA\u8907\u5408\u6A19\u7C64\u6307\u5B9A",
      "nbt.node": "\u4E00\u500B\u6A19\u7C64",
      "nbt.node.byte": "\u4E00\u500B\u5B57\u5143\u7D44\u6A19\u7C64",
      "nbt.node.byte_array": "\u4E00\u500B\u5B57\u5143\u7D44\u9663\u5217\u6A19\u7C64",
      "nbt.node.compound": "\u4E00\u500B\u8907\u5408\u6A19\u7C64",
      "nbt.node.double": "\u4E00\u500B\u500D\u7CBE\u5EA6\u6D6E\u9EDE\u578B\u6A19\u7C64",
      "nbt.node.float": "\u4E00\u500B\u55AE\u7CBE\u5EA6\u6D6E\u9EDE\u578B\u6A19\u7C64",
      "nbt.node.int": "\u4E00\u500B\u6574\u6578\u6A19\u7C64",
      "nbt.node.int_array": "\u4E00\u500B\u6574\u6578\u9663\u5217\u6A19\u7C64",
      "nbt.node.list": "\u4E00\u500B\u4E32\u5217\u6A19\u7C64",
      "nbt.node.long": "\u4E00\u500B\u9577\u6574\u6578\u6A19\u7C64",
      "nbt.node.long_array": "\u4E00\u500B\u9577\u6574\u6578\u9663\u5217\u6A19\u7C64",
      "nbt.node.path.end": "\u8DEF\u5F91\u7D50\u5C3E",
      "nbt.node.path.filter": "\u4E00\u500B\u8907\u5408\u6A19\u7C64\u904E\u6FFE\u5668",
      "nbt.node.path.index": "\u4E00\u500B\u7D22\u5F15",
      "nbt.node.path.key": "\u4E00\u500B\u9375",
      "nbt.node.short": "\u4E00\u500B\u77ED\u6574\u6578\u6A19\u7C64",
      "nbt.node.string": "\u4E00\u500B\u5B57\u4E32\u6A19\u7C64",
      "nbt.parser.number.out-of-range": "\u9019\u770B\u8D77\u4F86\u50CF %0%\uFF0C\u4F46\u5BE6\u969B\u4E0A\u662F %1%\uFF0C\u56E0\u70BA\u6578\u503C\u8D85\u51FA\u4E86 [%2%, %3%]",
      "not-matching-any-child": "\u7121\u6548\u5F15\u6578",
      nothing: "\u7121",
      number: "\u4E00\u500B\u6578\u5B57",
      "number-range": "\u4E00\u500B\u6578\u5B57\u7BC4\u570D",
      "number-range.missing-min-and-max": "\u671F\u671B\u4E00\u500B\u6700\u5C0F\u503C\u6216\u4E00\u500B\u6700\u5927\u503C",
      "number.<=": "\u4E00\u500B\u5C0F\u65BC\u7B49\u65BC %0% \u7684\u6578\u5B57",
      "number.>=": "\u4E00\u500B\u5927\u65BC\u7B49\u65BC %0% \u7684\u6578\u5B57",
      "number.between": "\u4E00\u500B\u4F4D\u65BC %0% \u548C %1% \u4E4B\u9593\u7684\u6578\u5B57",
      object: "\u4E00\u500B\u7269\u4EF6",
      objective: "\u4E00\u500B\u8A08\u5206\u677F\u76EE\u6A19",
      "objective-not-following-convention": "\u8A72\u8A08\u5206\u677F\u76EE\u6A19 %0% \u6C92\u6709\u8DDF\u96A8\u547D\u540D\u898F\u5247 %1%",
      "parser.float.illegal": "\u7121\u6548\u7684\u55AE\u7CBE\u5EA6\u6D6E\u9EDE\u6578\u4E0D\u9075\u5FAA %0%",
      "parser.integer.illegal": "\u7121\u6548\u7684\u6574\u6578\u4E0D\u9075\u5FAA %0%",
      "parser.list.trailing-sep": "\u5C3E\u96A8\u5206\u9694\u7B26",
      "parser.list.value": "\u4E00\u500B\u503C",
      "parser.record.key": "\u4E00\u500B\u9375",
      "parser.record.trailing-end": "\u5C3E\u96A8\u5206\u9694\u7B26",
      "parser.record.unexpected-char": "\u9810\u671F\u5916\u7684\u5B57\u5143 %0%",
      "parser.record.value": "\u4E00\u500B\u503C",
      "parser.resource-location.illegal": "\u7121\u6548\u5B57\u5143\uFF1A%0%",
      "parser.resource-location.namespace-expected": "\u4E0D\u53EF\u5728\u6B64\u7701\u7565\u547D\u540D\u7A7A\u9593",
      "parser.resource-location.tag-disallowed": "\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u6A19\u7C64",
      "parser.string.illegal-brigadier": "\u5728 %0% \u4E2D\u9047\u5230\u4E86\u975E [0-9A-Za-z_.+-] \u5B57\u5143",
      "parser.string.illegal-escape": "\u9810\u671F\u5916\u7684\u8DF3\u812B\u5B57\u5143 %0%",
      "parser.string.illegal-quote": "\u6B64\u8655\u53EA\u5141\u8A31\u4F7F\u7528 %0% \u5305\u88F9\u5B57\u4E32",
      "parser.string.illegal-unicode-escape": "\u671F\u671B\u5341\u516D\u9032\u4F4D\u6578\u5B57",
      "punc.period": "\u3002",
      "punc.quote": "\u300C%0%\u300D",
      quote: `\u4E00\u500B\u82F1\u6587\u5F15\u865F\uFF08\u300C'\u300D\u6216\u300C"\u300D\uFF09`,
      quote_prefer_double: '\u6B64\u8655\u8ACB\u512A\u5148\u4F7F\u7528\u82F1\u6587\u96D9\u5F15\u865F\uFF08\u300C"\u300D\uFF09',
      quote_prefer_single: "\u6B64\u8655\u8ACB\u512A\u5148\u4F7F\u7528\u82F1\u6587\u55AE\u5F15\u865F\uFF08\u300C'\u300D\uFF09",
      "resource-location": "\u4E00\u500B\u8CC7\u6E90\u4F4D\u7F6E",
      "score-holder": "\u4E00\u500B\u5206\u6578\u6301\u6709\u8005",
      "scoreholder-not-following-convention": "\u7121\u6548\u7684\u5206\u6578\u6301\u6709\u8005 %0% \u4E0D\u9075\u5FAA %1% \u547D\u540D\u898F\u5247",
      "server.new-version": "\u5DF2\u66F4\u65B0\u8CC7\u6599\u5305\u8A9E\u8A00\u4F3A\u670D\u5668\u5230\u65B0\u7248\u672C\uFF1A%0%",
      "server.progress.fixing-workspace.begin": "\u4FEE\u5FA9\u7576\u524D\u5DE5\u4F5C\u5340\u4E2D\u6240\u6709\u53EF\u81EA\u52D5\u4FEE\u5FA9\u7684\u554F\u984C",
      "server.progress.fixing-workspace.report": "\u6B63\u5728\u4FEE\u5FA9%0%",
      "server.remove-cache-file": "DHP \u7684\u5FEB\u53D6\u6A94\u6848\u88AB\u79FB\u52D5\u5230\u4E86\u4E00\u500B\u7531 VSCode \u63D0\u4F9B\u7684\u5FEB\u53D6\u76EE\u9304\u3002\u60A8\u73FE\u5728\u53EF\u4EE5\u653E\u5FC3\u5730\u522A\u9664\u5DE5\u4F5C\u5340\u6839\u76EE\u9304\u4E0B\u7684\u300C.datapack\u300D\u6A94\u6848\u593E\u3002",
      "server.show-release-notes": "\u986F\u793A\u66F4\u65B0\u65E5\u8A8C",
      string: "\u4E00\u500B\u5B57\u4E32",
      tag: "\u4E00\u500B\u6A19\u7C64",
      "tag-not-following-convention": "\u8A72\u6A19\u7C64 %0% \u6C92\u6709\u8DDF\u96A8\u547D\u540D\u898F\u5247 %1%",
      team: "\u4E00\u500B\u968A\u4F0D",
      "team-not-following-convention": "\u8A72\u968A\u4F0D %0% \u6C92\u6709\u8DDF\u96A8\u547D\u540D\u898F\u5247 %1%",
      "time-unit": "\u4E00\u500B\u6642\u9593\u55AE\u4F4D",
      "too-many-block-affected": "\u6307\u5B9A\u5340\u57DF\u5167\u7684\u65B9\u584A\u592A\u591A\uFF08\u6700\u5927\u503C\u70BA %0%\uFF0C\u6307\u5B9A\u70BA %1%\uFF09",
      "too-many-chunk-affected": "\u6307\u5B9A\u5340\u57DF\u5167\u7684\u5340\u584A\u592A\u591A\uFF08\u6700\u5927\u503C\u70BA %0%\uFF0C\u6307\u5B9A\u503C\u70BA %1%\uFF09",
      "unexpected-character": "\u9047\u5230\u4E86\u975E [a-z0-9/._-] \u5B57\u5143",
      "unexpected-datapack-tag": "\u6B64\u8655\u4E0D\u5141\u8A31\u4F7F\u7528\u6A19\u7C64",
      "unexpected-default-namespace": "\u61C9\u7576\u7701\u7565\u6B64\u8655\u7684\u9810\u8A2D\u547D\u540D\u7A7A\u9593",
      "unexpected-local-coordinate": "\u4E0D\u80FD\u4F7F\u7528\u5C40\u90E8\u5EA7\u6A19%0%",
      "unexpected-nbt": "\u6B64\u8655\u4E0D\u61C9\u4F7F\u7528 NBT \u6A19\u7C64",
      "unexpected-nbt-array-type": "\u7121\u6548\u7684\u9663\u5217\u985E\u578B%0%\u3002\u61C9\u70BA\u300CB\u300D\u3001\u300CI\u300D\u3001\u300CL\u300D\u4E2D\u7684\u4E00\u500B",
      "unexpected-nbt-path-filter": "\u8907\u5408\u6A19\u7C64\u7BE9\u9078\u5668\u53EA\u80FD\u5C0D\u8907\u5408\u6A19\u7C64\u4F7F\u7528",
      "unexpected-nbt-path-index": "\u7D22\u5F15\u53EA\u80FD\u5C0D\u4E32\u5217\u6216\u9663\u5217\u6A19\u7C64\u4F7F\u7528",
      "unexpected-nbt-path-key": "\u9375\u53EA\u80FD\u5C0D\u8907\u5408\u6A19\u7C64\u4F7F\u7528",
      "unexpected-nbt-path-sub": "\u7576\u524D\u7684\u6A19\u7C64\u4E26\u6C92\u6709\u66F4\u591A\u5B50\u9805\u76EE",
      "unexpected-omitted-default-namespace": "\u6B64\u8655\u4E0D\u80FD\u7701\u7565\u9810\u8A2D\u547D\u540D\u7A7A\u9593",
      "unexpected-relative-coordinate": "\u4E0D\u80FD\u4F7F\u7528\u76F8\u5C0D\u5EA7\u6A19%0%",
      "unexpected-scoreboard-sub-slot": "\u53EA\u6709\u300Csidebar\u300D\u6709\u5B50\u6B04\u76EE",
      "unknown-command": "\u672A\u77E5\u7684\u6307\u4EE4%0%",
      "unknown-escape": "\u9810\u671F\u5916\u7684\u8DF3\u812B\u5B57\u5143 %0%",
      "unknown-key": "\u672A\u77E5\u7684\u9375%0%",
      "unquoted-string": "\u4E00\u500B\u672A\u88AB\u5F15\u865F\u5305\u88F9\u7684\u5B57\u4E32",
      "unsorted-keys": "\u9375\u672A\u6392\u5E8F",
      uuid: "\u4E00\u500B UUID",
      vector: "\u4E00\u500B\u5411\u91CF"
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/lib/constants.js
var require_constants = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/lib/constants.js"(exports2, module2) {
    "use strict";
    var WIN_SLASH = "\\\\/";
    var WIN_NO_SLASH = `[^${WIN_SLASH}]`;
    var DEFAULT_MAX_EXTGLOB_RECURSION = 0;
    var DOT_LITERAL = "\\.";
    var PLUS_LITERAL = "\\+";
    var QMARK_LITERAL = "\\?";
    var SLASH_LITERAL = "\\/";
    var ONE_CHAR = "(?=.)";
    var QMARK = "[^/]";
    var END_ANCHOR = `(?:${SLASH_LITERAL}|$)`;
    var START_ANCHOR = `(?:^|${SLASH_LITERAL})`;
    var DOTS_SLASH = `${DOT_LITERAL}{1,2}${END_ANCHOR}`;
    var NO_DOT = `(?!${DOT_LITERAL})`;
    var NO_DOTS = `(?!${START_ANCHOR}${DOTS_SLASH})`;
    var NO_DOT_SLASH = `(?!${DOT_LITERAL}{0,1}${END_ANCHOR})`;
    var NO_DOTS_SLASH = `(?!${DOTS_SLASH})`;
    var QMARK_NO_DOT = `[^.${SLASH_LITERAL}]`;
    var STAR = `${QMARK}*?`;
    var SEP = "/";
    var POSIX_CHARS = {
      DOT_LITERAL,
      PLUS_LITERAL,
      QMARK_LITERAL,
      SLASH_LITERAL,
      ONE_CHAR,
      QMARK,
      END_ANCHOR,
      DOTS_SLASH,
      NO_DOT,
      NO_DOTS,
      NO_DOT_SLASH,
      NO_DOTS_SLASH,
      QMARK_NO_DOT,
      STAR,
      START_ANCHOR,
      SEP
    };
    var WINDOWS_CHARS = {
      ...POSIX_CHARS,
      SLASH_LITERAL: `[${WIN_SLASH}]`,
      QMARK: WIN_NO_SLASH,
      STAR: `${WIN_NO_SLASH}*?`,
      DOTS_SLASH: `${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$)`,
      NO_DOT: `(?!${DOT_LITERAL})`,
      NO_DOTS: `(?!(?:^|[${WIN_SLASH}])${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$))`,
      NO_DOT_SLASH: `(?!${DOT_LITERAL}{0,1}(?:[${WIN_SLASH}]|$))`,
      NO_DOTS_SLASH: `(?!${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$))`,
      QMARK_NO_DOT: `[^.${WIN_SLASH}]`,
      START_ANCHOR: `(?:^|[${WIN_SLASH}])`,
      END_ANCHOR: `(?:[${WIN_SLASH}]|$)`,
      SEP: "\\"
    };
    var POSIX_REGEX_SOURCE = {
      __proto__: null,
      alnum: "a-zA-Z0-9",
      alpha: "a-zA-Z",
      ascii: "\\x00-\\x7F",
      blank: " \\t",
      cntrl: "\\x00-\\x1F\\x7F",
      digit: "0-9",
      graph: "\\x21-\\x7E",
      lower: "a-z",
      print: "\\x20-\\x7E ",
      punct: "\\-!\"#$%&'()\\*+,./:;<=>?@[\\]^_`{|}~",
      space: " \\t\\r\\n\\v\\f",
      upper: "A-Z",
      word: "A-Za-z0-9_",
      xdigit: "A-Fa-f0-9"
    };
    module2.exports = {
      DEFAULT_MAX_EXTGLOB_RECURSION,
      MAX_LENGTH: 1024 * 64,
      POSIX_REGEX_SOURCE,
      // regular expressions
      REGEX_BACKSLASH: /\\(?![*+?^${}(|)[\]])/g,
      REGEX_NON_SPECIAL_CHARS: /^[^@![\].,$*+?^{}()|\\/]+/,
      REGEX_SPECIAL_CHARS: /[-*+?.^${}(|)[\]]/,
      REGEX_SPECIAL_CHARS_BACKREF: /(\\?)((\W)(\3*))/g,
      REGEX_SPECIAL_CHARS_GLOBAL: /([-*+?.^${}(|)[\]])/g,
      REGEX_REMOVE_BACKSLASH: /(?:\[.*?[^\\]\]|\\(?=.))/g,
      // Replace globs with equivalent patterns to reduce parsing time.
      REPLACEMENTS: {
        __proto__: null,
        "***": "*",
        "**/**": "**",
        "**/**/**": "**"
      },
      // Digits
      CHAR_0: 48,
      /* 0 */
      CHAR_9: 57,
      /* 9 */
      // Alphabet chars.
      CHAR_UPPERCASE_A: 65,
      /* A */
      CHAR_LOWERCASE_A: 97,
      /* a */
      CHAR_UPPERCASE_Z: 90,
      /* Z */
      CHAR_LOWERCASE_Z: 122,
      /* z */
      CHAR_LEFT_PARENTHESES: 40,
      /* ( */
      CHAR_RIGHT_PARENTHESES: 41,
      /* ) */
      CHAR_ASTERISK: 42,
      /* * */
      // Non-alphabetic chars.
      CHAR_AMPERSAND: 38,
      /* & */
      CHAR_AT: 64,
      /* @ */
      CHAR_BACKWARD_SLASH: 92,
      /* \ */
      CHAR_CARRIAGE_RETURN: 13,
      /* \r */
      CHAR_CIRCUMFLEX_ACCENT: 94,
      /* ^ */
      CHAR_COLON: 58,
      /* : */
      CHAR_COMMA: 44,
      /* , */
      CHAR_DOT: 46,
      /* . */
      CHAR_DOUBLE_QUOTE: 34,
      /* " */
      CHAR_EQUAL: 61,
      /* = */
      CHAR_EXCLAMATION_MARK: 33,
      /* ! */
      CHAR_FORM_FEED: 12,
      /* \f */
      CHAR_FORWARD_SLASH: 47,
      /* / */
      CHAR_GRAVE_ACCENT: 96,
      /* ` */
      CHAR_HASH: 35,
      /* # */
      CHAR_HYPHEN_MINUS: 45,
      /* - */
      CHAR_LEFT_ANGLE_BRACKET: 60,
      /* < */
      CHAR_LEFT_CURLY_BRACE: 123,
      /* { */
      CHAR_LEFT_SQUARE_BRACKET: 91,
      /* [ */
      CHAR_LINE_FEED: 10,
      /* \n */
      CHAR_NO_BREAK_SPACE: 160,
      /* \u00A0 */
      CHAR_PERCENT: 37,
      /* % */
      CHAR_PLUS: 43,
      /* + */
      CHAR_QUESTION_MARK: 63,
      /* ? */
      CHAR_RIGHT_ANGLE_BRACKET: 62,
      /* > */
      CHAR_RIGHT_CURLY_BRACE: 125,
      /* } */
      CHAR_RIGHT_SQUARE_BRACKET: 93,
      /* ] */
      CHAR_SEMICOLON: 59,
      /* ; */
      CHAR_SINGLE_QUOTE: 39,
      /* ' */
      CHAR_SPACE: 32,
      /*   */
      CHAR_TAB: 9,
      /* \t */
      CHAR_UNDERSCORE: 95,
      /* _ */
      CHAR_VERTICAL_LINE: 124,
      /* | */
      CHAR_ZERO_WIDTH_NOBREAK_SPACE: 65279,
      /* \uFEFF */
      /**
       * Create EXTGLOB_CHARS
       */
      extglobChars(chars) {
        return {
          "!": { type: "negate", open: "(?:(?!(?:", close: `))${chars.STAR})` },
          "?": { type: "qmark", open: "(?:", close: ")?" },
          "+": { type: "plus", open: "(?:", close: ")+" },
          "*": { type: "star", open: "(?:", close: ")*" },
          "@": { type: "at", open: "(?:", close: ")" }
        };
      },
      /**
       * Create GLOB_CHARS
       */
      globChars(win32) {
        return win32 === true ? WINDOWS_CHARS : POSIX_CHARS;
      }
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/lib/utils.js
var require_utils2 = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/lib/utils.js"(exports2) {
    "use strict";
    var {
      REGEX_BACKSLASH,
      REGEX_REMOVE_BACKSLASH,
      REGEX_SPECIAL_CHARS,
      REGEX_SPECIAL_CHARS_GLOBAL
    } = require_constants();
    exports2.isObject = (val) => val !== null && typeof val === "object" && !Array.isArray(val);
    exports2.hasRegexChars = (str) => REGEX_SPECIAL_CHARS.test(str);
    exports2.isRegexChar = (str) => str.length === 1 && exports2.hasRegexChars(str);
    exports2.escapeRegex = (str) => str.replace(REGEX_SPECIAL_CHARS_GLOBAL, "\\$1");
    exports2.toPosixSlashes = (str) => str.replace(REGEX_BACKSLASH, "/");
    exports2.isWindows = () => {
      if (typeof navigator !== "undefined" && navigator.platform) {
        const platform = navigator.platform.toLowerCase();
        return platform === "win32" || platform === "windows";
      }
      if (typeof process !== "undefined" && process.platform) {
        return process.platform === "win32";
      }
      return false;
    };
    exports2.removeBackslashes = (str) => {
      return str.replace(REGEX_REMOVE_BACKSLASH, (match) => {
        return match === "\\" ? "" : match;
      });
    };
    exports2.escapeLast = (input, char, lastIdx) => {
      const idx = input.lastIndexOf(char, lastIdx);
      if (idx === -1) return input;
      if (input[idx - 1] === "\\") return exports2.escapeLast(input, char, idx - 1);
      return `${input.slice(0, idx)}\\${input.slice(idx)}`;
    };
    exports2.removePrefix = (input, state = {}) => {
      let output = input;
      if (output.startsWith("./")) {
        output = output.slice(2);
        state.prefix = "./";
      }
      return output;
    };
    exports2.wrapOutput = (input, state = {}, options = {}) => {
      const prepend = options.contains ? "" : "^";
      const append = options.contains ? "" : "$";
      let output = `${prepend}(?:${input})${append}`;
      if (state.negated === true) {
        output = `(?:^(?!${output}).*$)`;
      }
      return output;
    };
    exports2.basename = (path, { windows } = {}) => {
      const segs = path.split(windows ? /[\\/]/ : "/");
      const last = segs[segs.length - 1];
      if (last === "") {
        return segs[segs.length - 2];
      }
      return last;
    };
  }
});

// vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/lib/scan.js
var require_scan = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/lib/scan.js"(exports2, module2) {
    "use strict";
    var utils = require_utils2();
    var {
      CHAR_ASTERISK,
      /* * */
      CHAR_AT,
      /* @ */
      CHAR_BACKWARD_SLASH,
      /* \ */
      CHAR_COMMA,
      /* , */
      CHAR_DOT,
      /* . */
      CHAR_EXCLAMATION_MARK,
      /* ! */
      CHAR_FORWARD_SLASH,
      /* / */
      CHAR_LEFT_CURLY_BRACE,
      /* { */
      CHAR_LEFT_PARENTHESES,
      /* ( */
      CHAR_LEFT_SQUARE_BRACKET,
      /* [ */
      CHAR_PLUS,
      /* + */
      CHAR_QUESTION_MARK,
      /* ? */
      CHAR_RIGHT_CURLY_BRACE,
      /* } */
      CHAR_RIGHT_PARENTHESES,
      /* ) */
      CHAR_RIGHT_SQUARE_BRACKET
      /* ] */
    } = require_constants();
    var isPathSeparator = (code) => {
      return code === CHAR_FORWARD_SLASH || code === CHAR_BACKWARD_SLASH;
    };
    var depth = (token) => {
      if (token.isPrefix !== true) {
        token.depth = token.isGlobstar ? Infinity : 1;
      }
    };
    var scan = (input, options) => {
      const opts = options || {};
      const length = input.length - 1;
      const scanToEnd = opts.parts === true || opts.scanToEnd === true;
      const slashes = [];
      const tokens = [];
      const parts = [];
      let str = input;
      let index = -1;
      let start = 0;
      let lastIndex = 0;
      let isBrace = false;
      let isBracket = false;
      let isGlob = false;
      let isExtglob = false;
      let isGlobstar = false;
      let braceEscaped = false;
      let backslashes = false;
      let negated = false;
      let negatedExtglob = false;
      let finished = false;
      let braces = 0;
      let prev;
      let code;
      let token = { value: "", depth: 0, isGlob: false };
      const eos = () => index >= length;
      const peek = () => str.charCodeAt(index + 1);
      const advance = () => {
        prev = code;
        return str.charCodeAt(++index);
      };
      while (index < length) {
        code = advance();
        let next;
        if (code === CHAR_BACKWARD_SLASH) {
          backslashes = token.backslashes = true;
          code = advance();
          if (code === CHAR_LEFT_CURLY_BRACE) {
            braceEscaped = true;
          }
          continue;
        }
        if (braceEscaped === true || code === CHAR_LEFT_CURLY_BRACE) {
          braces++;
          while (eos() !== true && (code = advance())) {
            if (code === CHAR_BACKWARD_SLASH) {
              backslashes = token.backslashes = true;
              advance();
              continue;
            }
            if (code === CHAR_LEFT_CURLY_BRACE) {
              braces++;
              continue;
            }
            if (braceEscaped !== true && code === CHAR_DOT && (code = advance()) === CHAR_DOT) {
              isBrace = token.isBrace = true;
              isGlob = token.isGlob = true;
              finished = true;
              if (scanToEnd === true) {
                continue;
              }
              break;
            }
            if (braceEscaped !== true && code === CHAR_COMMA) {
              isBrace = token.isBrace = true;
              isGlob = token.isGlob = true;
              finished = true;
              if (scanToEnd === true) {
                continue;
              }
              break;
            }
            if (code === CHAR_RIGHT_CURLY_BRACE) {
              braces--;
              if (braces === 0) {
                braceEscaped = false;
                isBrace = token.isBrace = true;
                finished = true;
                break;
              }
            }
          }
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
        if (code === CHAR_FORWARD_SLASH) {
          slashes.push(index);
          tokens.push(token);
          token = { value: "", depth: 0, isGlob: false };
          if (finished === true) continue;
          if (prev === CHAR_DOT && index === start + 1) {
            start += 2;
            continue;
          }
          lastIndex = index + 1;
          continue;
        }
        if (opts.noext !== true) {
          const isExtglobChar = code === CHAR_PLUS || code === CHAR_AT || code === CHAR_ASTERISK || code === CHAR_QUESTION_MARK || code === CHAR_EXCLAMATION_MARK;
          if (isExtglobChar === true && peek() === CHAR_LEFT_PARENTHESES) {
            isGlob = token.isGlob = true;
            isExtglob = token.isExtglob = true;
            finished = true;
            if (code === CHAR_EXCLAMATION_MARK && index === start) {
              negatedExtglob = true;
            }
            if (scanToEnd === true) {
              while (eos() !== true && (code = advance())) {
                if (code === CHAR_BACKWARD_SLASH) {
                  backslashes = token.backslashes = true;
                  code = advance();
                  continue;
                }
                if (code === CHAR_RIGHT_PARENTHESES) {
                  isGlob = token.isGlob = true;
                  finished = true;
                  break;
                }
              }
              continue;
            }
            break;
          }
        }
        if (code === CHAR_ASTERISK) {
          if (prev === CHAR_ASTERISK) isGlobstar = token.isGlobstar = true;
          isGlob = token.isGlob = true;
          finished = true;
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
        if (code === CHAR_QUESTION_MARK) {
          isGlob = token.isGlob = true;
          finished = true;
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
        if (code === CHAR_LEFT_SQUARE_BRACKET) {
          while (eos() !== true && (next = advance())) {
            if (next === CHAR_BACKWARD_SLASH) {
              backslashes = token.backslashes = true;
              advance();
              continue;
            }
            if (next === CHAR_RIGHT_SQUARE_BRACKET) {
              isBracket = token.isBracket = true;
              isGlob = token.isGlob = true;
              finished = true;
              break;
            }
          }
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
        if (opts.nonegate !== true && code === CHAR_EXCLAMATION_MARK && index === start) {
          negated = token.negated = true;
          start++;
          continue;
        }
        if (opts.noparen !== true && code === CHAR_LEFT_PARENTHESES) {
          isGlob = token.isGlob = true;
          if (scanToEnd === true) {
            while (eos() !== true && (code = advance())) {
              if (code === CHAR_LEFT_PARENTHESES) {
                backslashes = token.backslashes = true;
                code = advance();
                continue;
              }
              if (code === CHAR_RIGHT_PARENTHESES) {
                finished = true;
                break;
              }
            }
            continue;
          }
          break;
        }
        if (isGlob === true) {
          finished = true;
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
      }
      if (opts.noext === true) {
        isExtglob = false;
        isGlob = false;
      }
      let base = str;
      let prefix = "";
      let glob = "";
      if (start > 0) {
        prefix = str.slice(0, start);
        str = str.slice(start);
        lastIndex -= start;
      }
      if (base && isGlob === true && lastIndex > 0) {
        base = str.slice(0, lastIndex);
        glob = str.slice(lastIndex);
      } else if (isGlob === true) {
        base = "";
        glob = str;
      } else {
        base = str;
      }
      if (base && base !== "" && base !== "/" && base !== str) {
        if (isPathSeparator(base.charCodeAt(base.length - 1))) {
          base = base.slice(0, -1);
        }
      }
      if (opts.unescape === true) {
        if (glob) glob = utils.removeBackslashes(glob);
        if (base && backslashes === true) {
          base = utils.removeBackslashes(base);
        }
      }
      const state = {
        prefix,
        input,
        start,
        base,
        glob,
        isBrace,
        isBracket,
        isGlob,
        isExtglob,
        isGlobstar,
        negated,
        negatedExtglob
      };
      if (opts.tokens === true) {
        state.maxDepth = 0;
        if (!isPathSeparator(code)) {
          tokens.push(token);
        }
        state.tokens = tokens;
      }
      if (opts.parts === true || opts.tokens === true) {
        let prevIndex;
        for (let idx = 0; idx < slashes.length; idx++) {
          const n = prevIndex ? prevIndex + 1 : start;
          const i = slashes[idx];
          const value = input.slice(n, i);
          if (opts.tokens) {
            if (idx === 0 && start !== 0) {
              tokens[idx].isPrefix = true;
              tokens[idx].value = prefix;
            } else {
              tokens[idx].value = value;
            }
            depth(tokens[idx]);
            state.maxDepth += tokens[idx].depth;
          }
          if (idx !== 0 || value !== "") {
            parts.push(value);
          }
          prevIndex = i;
        }
        if (prevIndex && prevIndex + 1 < input.length) {
          const value = input.slice(prevIndex + 1);
          parts.push(value);
          if (opts.tokens) {
            tokens[tokens.length - 1].value = value;
            depth(tokens[tokens.length - 1]);
            state.maxDepth += tokens[tokens.length - 1].depth;
          }
        }
        state.slashes = slashes;
        state.parts = parts;
      }
      return state;
    };
    module2.exports = scan;
  }
});

// vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/lib/parse.js
var require_parse = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/lib/parse.js"(exports2, module2) {
    "use strict";
    var constants = require_constants();
    var utils = require_utils2();
    var {
      MAX_LENGTH,
      POSIX_REGEX_SOURCE,
      REGEX_NON_SPECIAL_CHARS,
      REGEX_SPECIAL_CHARS_BACKREF,
      REPLACEMENTS
    } = constants;
    var expandRange = (args, options) => {
      if (typeof options.expandRange === "function") {
        return options.expandRange(...args, options);
      }
      args.sort();
      const value = `[${args.join("-")}]`;
      try {
        new RegExp(value);
      } catch (ex) {
        return args.map((v) => utils.escapeRegex(v)).join("..");
      }
      return value;
    };
    var syntaxError = (type, char) => {
      return `Missing ${type}: "${char}" - use "\\\\${char}" to match literal characters`;
    };
    var splitTopLevel = (input) => {
      const parts = [];
      let bracket = 0;
      let paren = 0;
      let quote2 = 0;
      let value = "";
      let escaped = false;
      for (const ch of input) {
        if (escaped === true) {
          value += ch;
          escaped = false;
          continue;
        }
        if (ch === "\\") {
          value += ch;
          escaped = true;
          continue;
        }
        if (ch === '"') {
          quote2 = quote2 === 1 ? 0 : 1;
          value += ch;
          continue;
        }
        if (quote2 === 0) {
          if (ch === "[") {
            bracket++;
          } else if (ch === "]" && bracket > 0) {
            bracket--;
          } else if (bracket === 0) {
            if (ch === "(") {
              paren++;
            } else if (ch === ")" && paren > 0) {
              paren--;
            } else if (ch === "|" && paren === 0) {
              parts.push(value);
              value = "";
              continue;
            }
          }
        }
        value += ch;
      }
      parts.push(value);
      return parts;
    };
    var isPlainBranch = (branch) => {
      let escaped = false;
      for (const ch of branch) {
        if (escaped === true) {
          escaped = false;
          continue;
        }
        if (ch === "\\") {
          escaped = true;
          continue;
        }
        if (/[?*+@!()[\]{}]/.test(ch)) {
          return false;
        }
      }
      return true;
    };
    var normalizeSimpleBranch = (branch) => {
      let value = branch.trim();
      let changed = true;
      while (changed === true) {
        changed = false;
        if (/^@\([^\\()[\]{}|]+\)$/.test(value)) {
          value = value.slice(2, -1);
          changed = true;
        }
      }
      if (!isPlainBranch(value)) {
        return;
      }
      return value.replace(/\\(.)/g, "$1");
    };
    var hasRepeatedCharPrefixOverlap = (branches) => {
      const values = branches.map(normalizeSimpleBranch).filter(Boolean);
      for (let i = 0; i < values.length; i++) {
        for (let j = i + 1; j < values.length; j++) {
          const a = values[i];
          const b = values[j];
          const char = a[0];
          if (!char || a !== char.repeat(a.length) || b !== char.repeat(b.length)) {
            continue;
          }
          if (a === b || a.startsWith(b) || b.startsWith(a)) {
            return true;
          }
        }
      }
      return false;
    };
    var parseRepeatedExtglob = (pattern, requireEnd = true) => {
      if (pattern[0] !== "+" && pattern[0] !== "*" || pattern[1] !== "(") {
        return;
      }
      let bracket = 0;
      let paren = 0;
      let quote2 = 0;
      let escaped = false;
      for (let i = 1; i < pattern.length; i++) {
        const ch = pattern[i];
        if (escaped === true) {
          escaped = false;
          continue;
        }
        if (ch === "\\") {
          escaped = true;
          continue;
        }
        if (ch === '"') {
          quote2 = quote2 === 1 ? 0 : 1;
          continue;
        }
        if (quote2 === 1) {
          continue;
        }
        if (ch === "[") {
          bracket++;
          continue;
        }
        if (ch === "]" && bracket > 0) {
          bracket--;
          continue;
        }
        if (bracket > 0) {
          continue;
        }
        if (ch === "(") {
          paren++;
          continue;
        }
        if (ch === ")") {
          paren--;
          if (paren === 0) {
            if (requireEnd === true && i !== pattern.length - 1) {
              return;
            }
            return {
              type: pattern[0],
              body: pattern.slice(2, i),
              end: i
            };
          }
        }
      }
    };
    var buildCharClassStar = (chars) => {
      const source = chars.length === 1 ? utils.escapeRegex(chars[0]) : `[${chars.map((ch) => utils.escapeRegex(ch)).join("")}]`;
      return `${source}*`;
    };
    var getStarExtglobSequenceChars = (pattern) => {
      let index = 0;
      const chars = [];
      while (index < pattern.length) {
        const match = parseRepeatedExtglob(pattern.slice(index), false);
        if (!match || match.type !== "*") {
          return;
        }
        const branches = splitTopLevel(match.body).map((branch2) => branch2.trim());
        if (branches.length !== 1) {
          return;
        }
        const branch = normalizeSimpleBranch(branches[0]);
        if (!branch || branch.length !== 1) {
          return;
        }
        chars.push(branch);
        index += match.end + 1;
      }
      if (chars.length < 1) {
        return;
      }
      return chars;
    };
    var repeatedExtglobRecursion = (pattern) => {
      let depth = 0;
      let value = pattern.trim();
      let match = parseRepeatedExtglob(value);
      while (match) {
        depth++;
        value = match.body.trim();
        match = parseRepeatedExtglob(value);
      }
      return depth;
    };
    var analyzeRepeatedExtglob = (body, options) => {
      if (options.maxExtglobRecursion === false) {
        return { risky: false };
      }
      const max = typeof options.maxExtglobRecursion === "number" ? options.maxExtglobRecursion : constants.DEFAULT_MAX_EXTGLOB_RECURSION;
      const branches = splitTopLevel(body).map((branch) => branch.trim());
      if (branches.length > 1) {
        if (branches.some((branch) => branch === "") || branches.some((branch) => /^[*?]+$/.test(branch)) || hasRepeatedCharPrefixOverlap(branches)) {
          return { risky: true };
        }
      }
      const safeChars = [];
      let sawStarSequence = false;
      let combinable = true;
      for (const branch of branches) {
        const chars = getStarExtglobSequenceChars(branch);
        if (chars) {
          sawStarSequence = true;
          safeChars.push(...chars);
          continue;
        }
        const literal5 = normalizeSimpleBranch(branch);
        if (literal5 && literal5.length === 1) {
          safeChars.push(literal5);
          continue;
        }
        combinable = false;
        if (repeatedExtglobRecursion(branch) > max) {
          return { risky: true };
        }
      }
      if (sawStarSequence) {
        return combinable ? { risky: true, safeOutput: buildCharClassStar([...new Set(safeChars)]) } : { risky: true };
      }
      return { risky: false };
    };
    var parse = (input, options) => {
      if (typeof input !== "string") {
        throw new TypeError("Expected a string");
      }
      input = REPLACEMENTS[input] || input;
      const opts = { ...options };
      const max = typeof opts.maxLength === "number" ? Math.min(MAX_LENGTH, opts.maxLength) : MAX_LENGTH;
      let len = input.length;
      if (len > max) {
        throw new SyntaxError(`Input length: ${len}, exceeds maximum allowed length: ${max}`);
      }
      const bos = { type: "bos", value: "", output: opts.prepend || "" };
      const tokens = [bos];
      const capture = opts.capture ? "" : "?:";
      const PLATFORM_CHARS = constants.globChars(opts.windows);
      const EXTGLOB_CHARS = constants.extglobChars(PLATFORM_CHARS);
      const {
        DOT_LITERAL,
        PLUS_LITERAL,
        SLASH_LITERAL,
        ONE_CHAR,
        DOTS_SLASH,
        NO_DOT,
        NO_DOT_SLASH,
        NO_DOTS_SLASH,
        QMARK,
        QMARK_NO_DOT,
        STAR,
        START_ANCHOR
      } = PLATFORM_CHARS;
      const globstar = (opts2) => {
        return `(${capture}(?:(?!${START_ANCHOR}${opts2.dot ? DOTS_SLASH : DOT_LITERAL}).)*?)`;
      };
      const nodot = opts.dot ? "" : NO_DOT;
      const qmarkNoDot = opts.dot ? QMARK : QMARK_NO_DOT;
      let star = opts.bash === true ? globstar(opts) : STAR;
      if (opts.capture) {
        star = `(${star})`;
      }
      if (typeof opts.noext === "boolean") {
        opts.noextglob = opts.noext;
      }
      const state = {
        input,
        index: -1,
        start: 0,
        dot: opts.dot === true,
        consumed: "",
        output: "",
        prefix: "",
        backtrack: false,
        negated: false,
        brackets: 0,
        braces: 0,
        parens: 0,
        quotes: 0,
        globstar: false,
        tokens
      };
      input = utils.removePrefix(input, state);
      len = input.length;
      const extglobs = [];
      const braces = [];
      const stack = [];
      let prev = bos;
      let value;
      const eos = () => state.index === len - 1;
      const peek = state.peek = (n = 1) => input[state.index + n];
      const advance = state.advance = () => input[++state.index] || "";
      const remaining = () => input.slice(state.index + 1);
      const consume = (value2 = "", num = 0) => {
        state.consumed += value2;
        state.index += num;
      };
      const append = (token) => {
        state.output += token.output != null ? token.output : token.value;
        consume(token.value);
      };
      const negate = () => {
        let count = 1;
        while (peek() === "!" && (peek(2) !== "(" || peek(3) === "?")) {
          advance();
          state.start++;
          count++;
        }
        if (count % 2 === 0) {
          return false;
        }
        state.negated = true;
        state.start++;
        return true;
      };
      const increment = (type) => {
        state[type]++;
        stack.push(type);
      };
      const decrement = (type) => {
        state[type]--;
        stack.pop();
      };
      const push = (tok) => {
        if (prev.type === "globstar") {
          const isBrace = state.braces > 0 && (tok.type === "comma" || tok.type === "brace");
          const isExtglob = tok.extglob === true || extglobs.length && (tok.type === "pipe" || tok.type === "paren");
          if (tok.type !== "slash" && tok.type !== "paren" && !isBrace && !isExtglob) {
            state.output = state.output.slice(0, -prev.output.length);
            prev.type = "star";
            prev.value = "*";
            prev.output = star;
            state.output += prev.output;
          }
        }
        if (extglobs.length && tok.type !== "paren") {
          extglobs[extglobs.length - 1].inner += tok.value;
        }
        if (tok.value || tok.output) append(tok);
        if (prev && prev.type === "text" && tok.type === "text") {
          prev.output = (prev.output || prev.value) + tok.value;
          prev.value += tok.value;
          return;
        }
        tok.prev = prev;
        tokens.push(tok);
        prev = tok;
      };
      const extglobOpen = (type, value2) => {
        const token = { ...EXTGLOB_CHARS[value2], conditions: 1, inner: "" };
        token.prev = prev;
        token.parens = state.parens;
        token.output = state.output;
        token.startIndex = state.index;
        token.tokensIndex = tokens.length;
        const output = (opts.capture ? "(" : "") + token.open;
        increment("parens");
        push({ type, value: value2, output: state.output ? "" : ONE_CHAR });
        push({ type: "paren", extglob: true, value: advance(), output });
        extglobs.push(token);
      };
      const extglobClose = (token) => {
        const literal5 = input.slice(token.startIndex, state.index + 1);
        const body = input.slice(token.startIndex + 2, state.index);
        const analysis = analyzeRepeatedExtglob(body, opts);
        if ((token.type === "plus" || token.type === "star") && analysis.risky) {
          const safeOutput = analysis.safeOutput ? (token.output ? "" : ONE_CHAR) + (opts.capture ? `(${analysis.safeOutput})` : analysis.safeOutput) : void 0;
          const open = tokens[token.tokensIndex];
          open.type = "text";
          open.value = literal5;
          open.output = safeOutput || utils.escapeRegex(literal5);
          for (let i = token.tokensIndex + 1; i < tokens.length; i++) {
            tokens[i].value = "";
            tokens[i].output = "";
            delete tokens[i].suffix;
          }
          state.output = token.output + open.output;
          state.backtrack = true;
          push({ type: "paren", extglob: true, value, output: "" });
          decrement("parens");
          return;
        }
        let output = token.close + (opts.capture ? ")" : "");
        let rest;
        if (token.type === "negate") {
          let extglobStar = star;
          if (token.inner && token.inner.length > 1 && token.inner.includes("/")) {
            extglobStar = globstar(opts);
          }
          if (extglobStar !== star || eos() || /^\)+$/.test(remaining())) {
            output = token.close = `)$))${extglobStar}`;
          }
          if (token.inner.includes("*") && (rest = remaining()) && /^\.[^\\/.]+$/.test(rest)) {
            const expression = parse(rest, { ...options, fastpaths: false }).output;
            output = token.close = `)${expression})${extglobStar})`;
          }
          if (token.prev.type === "bos") {
            state.negatedExtglob = true;
          }
        }
        push({ type: "paren", extglob: true, value, output });
        decrement("parens");
      };
      if (opts.fastpaths !== false && !/(^[*!]|[/()[\]{}"])/.test(input)) {
        let backslashes = false;
        let output = input.replace(REGEX_SPECIAL_CHARS_BACKREF, (m, esc, chars, first, rest, index) => {
          if (first === "\\") {
            backslashes = true;
            return m;
          }
          if (first === "?") {
            if (esc) {
              return esc + first + (rest ? QMARK.repeat(rest.length) : "");
            }
            if (index === 0) {
              return qmarkNoDot + (rest ? QMARK.repeat(rest.length) : "");
            }
            return QMARK.repeat(chars.length);
          }
          if (first === ".") {
            return DOT_LITERAL.repeat(chars.length);
          }
          if (first === "*") {
            if (esc) {
              return esc + first + (rest ? star : "");
            }
            return star;
          }
          return esc ? m : `\\${m}`;
        });
        if (backslashes === true) {
          if (opts.unescape === true) {
            output = output.replace(/\\/g, "");
          } else {
            output = output.replace(/\\+/g, (m) => {
              return m.length % 2 === 0 ? "\\\\" : m ? "\\" : "";
            });
          }
        }
        if (output === input && opts.contains === true) {
          state.output = input;
          return state;
        }
        state.output = utils.wrapOutput(output, state, options);
        return state;
      }
      while (!eos()) {
        value = advance();
        if (value === "\0") {
          continue;
        }
        if (value === "\\") {
          const next = peek();
          if (next === "/" && opts.bash !== true) {
            continue;
          }
          if (next === "." || next === ";") {
            continue;
          }
          if (!next) {
            value += "\\";
            push({ type: "text", value });
            continue;
          }
          const match = /^\\+/.exec(remaining());
          let slashes = 0;
          if (match && match[0].length > 2) {
            slashes = match[0].length;
            state.index += slashes;
            if (slashes % 2 !== 0) {
              value += "\\";
            }
          }
          if (opts.unescape === true) {
            value = advance();
          } else {
            value += advance();
          }
          if (state.brackets === 0) {
            push({ type: "text", value });
            continue;
          }
        }
        if (state.brackets > 0 && (value !== "]" || prev.value === "[" || prev.value === "[^")) {
          if (opts.posix !== false && value === ":") {
            const inner = prev.value.slice(1);
            if (inner.includes("[")) {
              prev.posix = true;
              if (inner.includes(":")) {
                const idx = prev.value.lastIndexOf("[");
                const pre = prev.value.slice(0, idx);
                const rest2 = prev.value.slice(idx + 2);
                const posix = POSIX_REGEX_SOURCE[rest2];
                if (posix) {
                  prev.value = pre + posix;
                  state.backtrack = true;
                  advance();
                  if (!bos.output && tokens.indexOf(prev) === 1) {
                    bos.output = ONE_CHAR;
                  }
                  continue;
                }
              }
            }
          }
          if (value === "[" && peek() !== ":" || value === "-" && peek() === "]") {
            value = `\\${value}`;
          }
          if (value === "]" && (prev.value === "[" || prev.value === "[^")) {
            value = `\\${value}`;
          }
          if (opts.posix === true && value === "!" && prev.value === "[") {
            value = "^";
          }
          prev.value += value;
          append({ value });
          continue;
        }
        if (state.quotes === 1 && value !== '"') {
          value = utils.escapeRegex(value);
          prev.value += value;
          append({ value });
          continue;
        }
        if (value === '"') {
          state.quotes = state.quotes === 1 ? 0 : 1;
          if (opts.keepQuotes === true) {
            push({ type: "text", value });
          }
          continue;
        }
        if (value === "(") {
          increment("parens");
          push({ type: "paren", value });
          continue;
        }
        if (value === ")") {
          if (state.parens === 0 && opts.strictBrackets === true) {
            throw new SyntaxError(syntaxError("opening", "("));
          }
          const extglob = extglobs[extglobs.length - 1];
          if (extglob && state.parens === extglob.parens + 1) {
            extglobClose(extglobs.pop());
            continue;
          }
          push({ type: "paren", value, output: state.parens ? ")" : "\\)" });
          decrement("parens");
          continue;
        }
        if (value === "[") {
          if (opts.nobracket === true || !remaining().includes("]")) {
            if (opts.nobracket !== true && opts.strictBrackets === true) {
              throw new SyntaxError(syntaxError("closing", "]"));
            }
            value = `\\${value}`;
          } else {
            increment("brackets");
          }
          push({ type: "bracket", value });
          continue;
        }
        if (value === "]") {
          if (opts.nobracket === true || prev && prev.type === "bracket" && prev.value.length === 1) {
            push({ type: "text", value, output: `\\${value}` });
            continue;
          }
          if (state.brackets === 0) {
            if (opts.strictBrackets === true) {
              throw new SyntaxError(syntaxError("opening", "["));
            }
            push({ type: "text", value, output: `\\${value}` });
            continue;
          }
          decrement("brackets");
          const prevValue = prev.value.slice(1);
          if (prev.posix !== true && prevValue[0] === "^" && !prevValue.includes("/")) {
            value = `/${value}`;
          }
          prev.value += value;
          append({ value });
          if (opts.literalBrackets === false || utils.hasRegexChars(prevValue)) {
            continue;
          }
          const escaped = utils.escapeRegex(prev.value);
          state.output = state.output.slice(0, -prev.value.length);
          if (opts.literalBrackets === true) {
            state.output += escaped;
            prev.value = escaped;
            continue;
          }
          prev.value = `(${capture}${escaped}|${prev.value})`;
          state.output += prev.value;
          continue;
        }
        if (value === "{" && opts.nobrace !== true) {
          increment("braces");
          const open = {
            type: "brace",
            value,
            output: "(",
            outputIndex: state.output.length,
            tokensIndex: state.tokens.length
          };
          braces.push(open);
          push(open);
          continue;
        }
        if (value === "}") {
          const brace = braces[braces.length - 1];
          if (opts.nobrace === true || !brace) {
            push({ type: "text", value, output: value });
            continue;
          }
          let output = ")";
          if (brace.dots === true) {
            const arr = tokens.slice();
            const range = [];
            for (let i = arr.length - 1; i >= 0; i--) {
              tokens.pop();
              if (arr[i].type === "brace") {
                break;
              }
              if (arr[i].type !== "dots") {
                range.unshift(arr[i].value);
              }
            }
            output = expandRange(range, opts);
            state.backtrack = true;
          }
          if (brace.comma !== true && brace.dots !== true) {
            const out = state.output.slice(0, brace.outputIndex);
            const toks = state.tokens.slice(brace.tokensIndex);
            brace.value = brace.output = "\\{";
            value = output = "\\}";
            state.output = out;
            for (const t of toks) {
              state.output += t.output || t.value;
            }
          }
          push({ type: "brace", value, output });
          decrement("braces");
          braces.pop();
          continue;
        }
        if (value === "|") {
          if (extglobs.length > 0) {
            extglobs[extglobs.length - 1].conditions++;
          }
          push({ type: "text", value });
          continue;
        }
        if (value === ",") {
          let output = value;
          const brace = braces[braces.length - 1];
          if (brace && stack[stack.length - 1] === "braces") {
            brace.comma = true;
            output = "|";
          }
          push({ type: "comma", value, output });
          continue;
        }
        if (value === "/") {
          if (prev.type === "dot" && state.index === state.start + 1) {
            state.start = state.index + 1;
            state.consumed = "";
            state.output = "";
            tokens.pop();
            prev = bos;
            continue;
          }
          push({ type: "slash", value, output: SLASH_LITERAL });
          continue;
        }
        if (value === ".") {
          if (state.braces > 0 && prev.type === "dot") {
            if (prev.value === ".") prev.output = DOT_LITERAL;
            const brace = braces[braces.length - 1];
            prev.type = "dots";
            prev.output += value;
            prev.value += value;
            brace.dots = true;
            continue;
          }
          if (state.braces + state.parens === 0 && prev.type !== "bos" && prev.type !== "slash") {
            push({ type: "text", value, output: DOT_LITERAL });
            continue;
          }
          push({ type: "dot", value, output: DOT_LITERAL });
          continue;
        }
        if (value === "?") {
          const isGroup = prev && prev.value === "(";
          if (!isGroup && opts.noextglob !== true && peek() === "(" && peek(2) !== "?") {
            extglobOpen("qmark", value);
            continue;
          }
          if (prev && prev.type === "paren") {
            const next = peek();
            let output = value;
            if (prev.value === "(" && !/[!=<:]/.test(next) || next === "<" && !/<([!=]|\w+>)/.test(remaining())) {
              output = `\\${value}`;
            }
            push({ type: "text", value, output });
            continue;
          }
          if (opts.dot !== true && (prev.type === "slash" || prev.type === "bos")) {
            push({ type: "qmark", value, output: QMARK_NO_DOT });
            continue;
          }
          push({ type: "qmark", value, output: QMARK });
          continue;
        }
        if (value === "!") {
          if (opts.noextglob !== true && peek() === "(") {
            if (peek(2) !== "?" || !/[!=<:]/.test(peek(3))) {
              extglobOpen("negate", value);
              continue;
            }
          }
          if (opts.nonegate !== true && state.index === 0) {
            negate();
            continue;
          }
        }
        if (value === "+") {
          if (opts.noextglob !== true && peek() === "(" && peek(2) !== "?") {
            extglobOpen("plus", value);
            continue;
          }
          if (prev && prev.value === "(" || opts.regex === false) {
            push({ type: "plus", value, output: PLUS_LITERAL });
            continue;
          }
          if (prev && (prev.type === "bracket" || prev.type === "paren" || prev.type === "brace") || state.parens > 0) {
            push({ type: "plus", value });
            continue;
          }
          push({ type: "plus", value: PLUS_LITERAL });
          continue;
        }
        if (value === "@") {
          if (opts.noextglob !== true && peek() === "(" && peek(2) !== "?") {
            push({ type: "at", extglob: true, value, output: "" });
            continue;
          }
          push({ type: "text", value });
          continue;
        }
        if (value !== "*") {
          if (value === "$" || value === "^") {
            value = `\\${value}`;
          }
          const match = REGEX_NON_SPECIAL_CHARS.exec(remaining());
          if (match) {
            value += match[0];
            state.index += match[0].length;
          }
          push({ type: "text", value });
          continue;
        }
        if (prev && (prev.type === "globstar" || prev.star === true)) {
          prev.type = "star";
          prev.star = true;
          prev.value += value;
          prev.output = star;
          state.backtrack = true;
          state.globstar = true;
          consume(value);
          continue;
        }
        let rest = remaining();
        if (opts.noextglob !== true && /^\([^?]/.test(rest)) {
          extglobOpen("star", value);
          continue;
        }
        if (prev.type === "star") {
          if (opts.noglobstar === true) {
            consume(value);
            continue;
          }
          const prior = prev.prev;
          const before = prior.prev;
          const isStart = prior.type === "slash" || prior.type === "bos";
          const afterStar = before && (before.type === "star" || before.type === "globstar");
          if (opts.bash === true && (!isStart || rest[0] && rest[0] !== "/")) {
            push({ type: "star", value, output: "" });
            continue;
          }
          const isBrace = state.braces > 0 && (prior.type === "comma" || prior.type === "brace");
          const isExtglob = extglobs.length && (prior.type === "pipe" || prior.type === "paren");
          if (!isStart && prior.type !== "paren" && !isBrace && !isExtglob) {
            push({ type: "star", value, output: "" });
            continue;
          }
          while (rest.slice(0, 3) === "/**") {
            const after = input[state.index + 4];
            if (after && after !== "/") {
              break;
            }
            rest = rest.slice(3);
            consume("/**", 3);
          }
          if (prior.type === "bos" && eos()) {
            prev.type = "globstar";
            prev.value += value;
            prev.output = globstar(opts);
            state.output = prev.output;
            state.globstar = true;
            consume(value);
            continue;
          }
          if (prior.type === "slash" && prior.prev.type !== "bos" && !afterStar && eos()) {
            state.output = state.output.slice(0, -(prior.output + prev.output).length);
            prior.output = `(?:${prior.output}`;
            prev.type = "globstar";
            prev.output = globstar(opts) + (opts.strictSlashes ? ")" : "|$)");
            prev.value += value;
            state.globstar = true;
            state.output += prior.output + prev.output;
            consume(value);
            continue;
          }
          if (prior.type === "slash" && prior.prev.type !== "bos" && rest[0] === "/") {
            const end = rest[1] !== void 0 ? "|$" : "";
            state.output = state.output.slice(0, -(prior.output + prev.output).length);
            prior.output = `(?:${prior.output}`;
            prev.type = "globstar";
            prev.output = `${globstar(opts)}${SLASH_LITERAL}|${SLASH_LITERAL}${end})`;
            prev.value += value;
            state.output += prior.output + prev.output;
            state.globstar = true;
            consume(value + advance());
            push({ type: "slash", value: "/", output: "" });
            continue;
          }
          if (prior.type === "bos" && rest[0] === "/") {
            prev.type = "globstar";
            prev.value += value;
            prev.output = `(?:^|${SLASH_LITERAL}|${globstar(opts)}${SLASH_LITERAL})`;
            state.output = prev.output;
            state.globstar = true;
            consume(value + advance());
            push({ type: "slash", value: "/", output: "" });
            continue;
          }
          state.output = state.output.slice(0, -prev.output.length);
          prev.type = "globstar";
          prev.output = globstar(opts);
          prev.value += value;
          state.output += prev.output;
          state.globstar = true;
          consume(value);
          continue;
        }
        const token = { type: "star", value, output: star };
        if (opts.bash === true) {
          token.output = ".*?";
          if (prev.type === "bos" || prev.type === "slash") {
            token.output = nodot + token.output;
          }
          push(token);
          continue;
        }
        if (prev && (prev.type === "bracket" || prev.type === "paren") && opts.regex === true) {
          token.output = value;
          push(token);
          continue;
        }
        if (state.index === state.start || prev.type === "slash" || prev.type === "dot") {
          if (prev.type === "dot") {
            state.output += NO_DOT_SLASH;
            prev.output += NO_DOT_SLASH;
          } else if (opts.dot === true) {
            state.output += NO_DOTS_SLASH;
            prev.output += NO_DOTS_SLASH;
          } else {
            state.output += nodot;
            prev.output += nodot;
          }
          if (peek() !== "*") {
            state.output += ONE_CHAR;
            prev.output += ONE_CHAR;
          }
        }
        push(token);
      }
      while (state.brackets > 0) {
        if (opts.strictBrackets === true) throw new SyntaxError(syntaxError("closing", "]"));
        state.output = utils.escapeLast(state.output, "[");
        decrement("brackets");
      }
      while (state.parens > 0) {
        if (opts.strictBrackets === true) throw new SyntaxError(syntaxError("closing", ")"));
        state.output = utils.escapeLast(state.output, "(");
        decrement("parens");
      }
      while (state.braces > 0) {
        if (opts.strictBrackets === true) throw new SyntaxError(syntaxError("closing", "}"));
        state.output = utils.escapeLast(state.output, "{");
        decrement("braces");
      }
      if (opts.strictSlashes !== true && (prev.type === "star" || prev.type === "bracket")) {
        push({ type: "maybe_slash", value: "", output: `${SLASH_LITERAL}?` });
      }
      if (state.backtrack === true) {
        state.output = "";
        for (const token of state.tokens) {
          state.output += token.output != null ? token.output : token.value;
          if (token.suffix) {
            state.output += token.suffix;
          }
        }
      }
      return state;
    };
    parse.fastpaths = (input, options) => {
      const opts = { ...options };
      const max = typeof opts.maxLength === "number" ? Math.min(MAX_LENGTH, opts.maxLength) : MAX_LENGTH;
      const len = input.length;
      if (len > max) {
        throw new SyntaxError(`Input length: ${len}, exceeds maximum allowed length: ${max}`);
      }
      input = REPLACEMENTS[input] || input;
      const {
        DOT_LITERAL,
        SLASH_LITERAL,
        ONE_CHAR,
        DOTS_SLASH,
        NO_DOT,
        NO_DOTS,
        NO_DOTS_SLASH,
        STAR,
        START_ANCHOR
      } = constants.globChars(opts.windows);
      const nodot = opts.dot ? NO_DOTS : NO_DOT;
      const slashDot = opts.dot ? NO_DOTS_SLASH : NO_DOT;
      const capture = opts.capture ? "" : "?:";
      const state = { negated: false, prefix: "" };
      let star = opts.bash === true ? ".*?" : STAR;
      if (opts.capture) {
        star = `(${star})`;
      }
      const globstar = (opts2) => {
        if (opts2.noglobstar === true) return star;
        return `(${capture}(?:(?!${START_ANCHOR}${opts2.dot ? DOTS_SLASH : DOT_LITERAL}).)*?)`;
      };
      const create = (str) => {
        switch (str) {
          case "*":
            return `${nodot}${ONE_CHAR}${star}`;
          case ".*":
            return `${DOT_LITERAL}${ONE_CHAR}${star}`;
          case "*.*":
            return `${nodot}${star}${DOT_LITERAL}${ONE_CHAR}${star}`;
          case "*/*":
            return `${nodot}${star}${SLASH_LITERAL}${ONE_CHAR}${slashDot}${star}`;
          case "**":
            return nodot + globstar(opts);
          case "**/*":
            return `(?:${nodot}${globstar(opts)}${SLASH_LITERAL})?${slashDot}${ONE_CHAR}${star}`;
          case "**/*.*":
            return `(?:${nodot}${globstar(opts)}${SLASH_LITERAL})?${slashDot}${star}${DOT_LITERAL}${ONE_CHAR}${star}`;
          case "**/.*":
            return `(?:${nodot}${globstar(opts)}${SLASH_LITERAL})?${DOT_LITERAL}${ONE_CHAR}${star}`;
          default: {
            const match = /^(.*?)\.(\w+)$/.exec(str);
            if (!match) return;
            const source2 = create(match[1]);
            if (!source2) return;
            return source2 + DOT_LITERAL + match[2];
          }
        }
      };
      const output = utils.removePrefix(input, state);
      let source = create(output);
      if (source && opts.strictSlashes !== true) {
        source += `${SLASH_LITERAL}?`;
      }
      return source;
    };
    module2.exports = parse;
  }
});

// vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/lib/picomatch.js
var require_picomatch = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/lib/picomatch.js"(exports2, module2) {
    "use strict";
    var scan = require_scan();
    var parse = require_parse();
    var utils = require_utils2();
    var constants = require_constants();
    var isObject2 = (val) => val && typeof val === "object" && !Array.isArray(val);
    var picomatch2 = (glob, options, returnState = false) => {
      if (Array.isArray(glob)) {
        const fns = glob.map((input) => picomatch2(input, options, returnState));
        const arrayMatcher = (str) => {
          for (const isMatch of fns) {
            const state2 = isMatch(str);
            if (state2) return state2;
          }
          return false;
        };
        return arrayMatcher;
      }
      const isState = isObject2(glob) && glob.tokens && glob.input;
      if (glob === "" || typeof glob !== "string" && !isState) {
        throw new TypeError("Expected pattern to be a non-empty string");
      }
      const opts = options || {};
      const posix = opts.windows;
      const regex = isState ? picomatch2.compileRe(glob, options) : picomatch2.makeRe(glob, options, false, true);
      const state = regex.state;
      delete regex.state;
      let isIgnored = () => false;
      if (opts.ignore) {
        const ignoreOpts = { ...options, ignore: null, onMatch: null, onResult: null };
        isIgnored = picomatch2(opts.ignore, ignoreOpts, returnState);
      }
      const matcher = (input, returnObject = false) => {
        const { isMatch, match, output } = picomatch2.test(input, regex, options, { glob, posix });
        const result = { glob, state, regex, posix, input, output, match, isMatch };
        if (typeof opts.onResult === "function") {
          opts.onResult(result);
        }
        if (isMatch === false) {
          result.isMatch = false;
          return returnObject ? result : false;
        }
        if (isIgnored(input)) {
          if (typeof opts.onIgnore === "function") {
            opts.onIgnore(result);
          }
          result.isMatch = false;
          return returnObject ? result : false;
        }
        if (typeof opts.onMatch === "function") {
          opts.onMatch(result);
        }
        return returnObject ? result : true;
      };
      if (returnState) {
        matcher.state = state;
      }
      return matcher;
    };
    picomatch2.test = (input, regex, options, { glob, posix } = {}) => {
      if (typeof input !== "string") {
        throw new TypeError("Expected input to be a string");
      }
      if (input === "") {
        return { isMatch: false, output: "" };
      }
      const opts = options || {};
      const format = opts.format || (posix ? utils.toPosixSlashes : null);
      let match = input === glob;
      let output = match && format ? format(input) : input;
      if (match === false) {
        output = format ? format(input) : input;
        match = output === glob;
      }
      if (match === false || opts.capture === true) {
        if (opts.matchBase === true || opts.basename === true) {
          match = picomatch2.matchBase(input, regex, options, posix);
        } else {
          match = regex.exec(output);
        }
      }
      return { isMatch: Boolean(match), match, output };
    };
    picomatch2.matchBase = (input, glob, options, posix = options && options.windows) => {
      const regex = glob instanceof RegExp ? glob : picomatch2.makeRe(glob, options);
      return regex.test(utils.basename(input, { windows: posix }));
    };
    picomatch2.isMatch = (str, patterns, options) => picomatch2(patterns, options)(str);
    picomatch2.parse = (pattern, options) => {
      if (Array.isArray(pattern)) return pattern.map((p) => picomatch2.parse(p, options));
      return parse(pattern, { ...options, fastpaths: false });
    };
    picomatch2.scan = (input, options) => scan(input, options);
    picomatch2.compileRe = (state, options, returnOutput = false, returnState = false) => {
      if (returnOutput === true) {
        return state.output;
      }
      const opts = options || {};
      const prepend = opts.contains ? "" : "^";
      const append = opts.contains ? "" : "$";
      let source = `${prepend}(?:${state.output})${append}`;
      if (state && state.negated === true) {
        source = `^(?!${source}).*$`;
      }
      const regex = picomatch2.toRegex(source, options);
      if (returnState === true) {
        regex.state = state;
      }
      return regex;
    };
    picomatch2.makeRe = (input, options = {}, returnOutput = false, returnState = false) => {
      if (!input || typeof input !== "string") {
        throw new TypeError("Expected a non-empty string");
      }
      let parsed = { negated: false, fastpaths: true };
      if (options.fastpaths !== false && (input[0] === "." || input[0] === "*")) {
        parsed.output = parse.fastpaths(input, options);
      }
      if (!parsed.output) {
        parsed = parse(input, options);
      }
      return picomatch2.compileRe(parsed, options, returnOutput, returnState);
    };
    picomatch2.toRegex = (source, options) => {
      try {
        const opts = options || {};
        return new RegExp(source, opts.flags || (opts.nocase ? "i" : ""));
      } catch (err) {
        if (options && options.debug === true) throw err;
        return /$^/;
      }
    };
    picomatch2.constants = constants;
    module2.exports = picomatch2;
  }
});

// vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/index.js
var require_picomatch2 = __commonJS({
  "vendor/Spyglass/node_modules/.pnpm/picomatch@4.0.5/node_modules/picomatch/index.js"(exports2, module2) {
    "use strict";
    var pico = require_picomatch();
    var utils = require_utils2();
    function picomatch2(glob, options, returnState = false) {
      if (options && (options.windows === null || options.windows === void 0)) {
        options = { ...options, windows: utils.isWindows() };
      }
      return pico(glob, options, returnState);
    }
    Object.assign(picomatch2, pico);
    module2.exports = picomatch2;
  }
});

// src/index.ts
var index_exports = {};
__export(index_exports, {
  engineSeverityNames: () => engineSeverityNames
});
module.exports = __toCommonJS(index_exports);

// vendor/Spyglass/packages/core/lib/common/Dev.js
var Dev;
(function(Dev2) {
  function assertDefined(value) {
    if (value === void 0) {
      throw new Error(`'${Dev2.stringify(value)}' is 'undefined'`);
    }
  }
  Dev2.assertDefined = assertDefined;
  function assertNever(value) {
    throw new Error(`'${Dev2.stringify(value)}' is not of type 'never'`);
  }
  Dev2.assertNever = assertNever;
  function assertTrue(value, message) {
    if (!value) {
      throw new Error(`Assertion failed: ${message}. '${Dev2.stringify(value)}' should be true.`);
    }
  }
  Dev2.assertTrue = assertTrue;
  function estimateMemoryUsage(value) {
    const ByteToBits = 8;
    const PointerSize = 8;
    let ans = 0;
    const calculatedObjects = /* @__PURE__ */ new Set();
    const stack = [value];
    while (stack.length) {
      const current = stack.pop();
      switch (typeof current) {
        case "bigint": {
          const bits = Math.ceil(Math.log2(Number(current)));
          ans += (2 + Math.ceil(bits / (ByteToBits * PointerSize))) * PointerSize;
          break;
        }
        case "boolean":
          ans += PointerSize;
          break;
        case "number":
          ans += 8;
          break;
        case "object":
          ans += PointerSize;
          if (!current || calculatedObjects.has(current)) {
            break;
          }
          ans += PointerSize;
          for (const value2 of Object.values(current)) {
            stack.push(value2);
            ans += PointerSize;
          }
          calculatedObjects.add(current);
          break;
        case "string":
          ans += current.length * 2;
          break;
        case "symbol":
          ans += PointerSize;
          break;
        default:
          break;
      }
    }
    return ans;
  }
  Dev2.estimateMemoryUsage = estimateMemoryUsage;
  function stringify(value) {
    if (value && typeof value === "object") {
      try {
        const seen = /* @__PURE__ */ new Set();
        return JSON.stringify(value, (k, v) => {
          if (v && typeof v === "object") {
            return seen.has(v) ? "[Circular]" : (seen.add(v), v);
          } else {
            return bigintJsonNumberReplacer(k, v);
          }
        });
      } catch (ignored) {
        return `{ ${Object.entries(value).map(([k, v]) => `'${k}': '${String(v)}'`).join(", ")} }`;
      }
    } else if (typeof value === "symbol") {
      return String(value);
    } else {
      return `${value}`;
    }
  }
  Dev2.stringify = stringify;
})(Dev || (Dev = {}));

// vendor/Spyglass/packages/core/lib/common/EventDispatcher.js
var AwaitableCustomEvent = class extends CustomEvent {
  promises = [];
  waitUntil(result) {
    this.promises.push(Promise.resolve(result));
  }
};
var EventDispatcher = class {
  #target = new EventTarget();
  emit(name, data) {
    this.#target.dispatchEvent(new CustomEvent(name, { detail: data }));
  }
  async emitAsync(name, data) {
    const event = new AwaitableCustomEvent(name, { detail: data });
    this.#target.dispatchEvent(event);
    await Promise.all(event.promises);
  }
  on(name, listener, options) {
    this.#target.addEventListener(name, (event) => {
      Dev.assertTrue(event instanceof CustomEvent, "event must be an instance of CustomEvent");
      try {
        const result = listener(event.detail);
        if (event instanceof AwaitableCustomEvent) {
          event.waitUntil(result);
        }
      } catch (e) {
        if (event instanceof AwaitableCustomEvent) {
          event.waitUntil(Promise.reject(e));
          return;
        }
        throw e;
      }
    }, options);
    return this;
  }
};

// vendor/Spyglass/packages/core/lib/common/json.js
function bigintJsonLosslessReplacer(_key, value) {
  return typeof value === "bigint" ? `$$type:bigint;$$value:${value}` : value;
}
function bigintJsonLosslessReviver(_key, value) {
  return typeof value === "string" && value.startsWith("$$type:bigint;$$value:") ? BigInt(value.substring(22)) : value;
}
function bigintJsonNumberReplacer(_key, value) {
  return typeof value === "bigint" ? JSON.rawJSON(value.toString()) : value;
}
function bigintJsonNumberReviver(_key, value, data) {
  return typeof value === "number" && data?.source !== void 0 && !data.source.includes(".") && !data.source.includes("e") && !data.source.includes("E") && BigInt(value).toString() !== data.source ? BigInt(data.source) : value;
}

// vendor/Spyglass/packages/core/lib/common/Logger.js
var Logger;
(function(Logger2) {
  function create() {
    return console;
  }
  Logger2.create = create;
  function noop5() {
    return new NoopLogger();
  }
  Logger2.noop = noop5;
})(Logger || (Logger = {}));
var NoopLogger = class {
  error() {
  }
  info() {
  }
  log() {
  }
  warn() {
  }
};

// vendor/Spyglass/packages/core/lib/common/Operations.js
var Operations = class {
  parent;
  constructor(parent) {
    this.parent = parent;
  }
  undoOps = [];
  redoOps = [];
  addUndoOp(op) {
    this.undoOps.push(op);
    this.parent?.addUndoOp(op);
  }
  addRedoOp(op) {
    this.redoOps.push(op);
    this.parent?.addRedoOp(op);
  }
  set(obj, key, value, receiver = obj) {
    const oldValue = Reflect.get(obj, key, receiver);
    const op = () => {
      Reflect.set(obj, key, value, receiver);
    };
    const undoOp = () => {
      Reflect.set(obj, key, oldValue, receiver);
    };
    this.addRedoOp(op);
    this.addUndoOp(undoOp);
    op();
  }
  undo() {
    for (let i = this.undoOps.length - 1; i >= 0; i--) {
      this.undoOps[i]();
    }
  }
  redo() {
    this.redoOps.forEach((op) => op());
  }
};

// vendor/Spyglass/packages/core/lib/common/util.js
var import_binary_search = __toESM(require_binary_search(), 1);
var import_rfdc = __toESM(require_rfdc(), 1);
var import_whatwg_url = __toESM(require_whatwg_url(), 1);
var Uri = isBuiltInURLGood() ? URL : import_whatwg_url.URL;
function isBuiltInURLGood() {
  try {
    return new URL("archive://mcdoc.tar.gz/foo.mcdoc").host === "mcdoc.tar.gz";
  } catch {
    return false;
  }
}
function SingletonPromise(getKey = (args) => args[0]) {
  return (_target, _key, descripter) => {
    const promises = /* @__PURE__ */ new Map();
    const decoratedMethod = descripter.value;
    descripter.value = function(...args) {
      const key = getKey(args);
      if (promises.has(key)) {
        return promises.get(key);
      }
      const ans = decoratedMethod.apply(this, args).then((ans2) => (promises.delete(key), ans2), (e) => (promises.delete(key), Promise.reject(e)));
      promises.set(key, ans);
      return ans;
    };
    return descripter;
  };
}
var ResourceLocation;
(function(ResourceLocation2) {
  ResourceLocation2.TagPrefix = "#";
  ResourceLocation2.NamespacePathSep = ":";
  ResourceLocation2.PathSep = "/";
  ResourceLocation2.DefaultNamespace = "minecraft";
  function lengthen(value) {
    switch (value.indexOf(ResourceLocation2.NamespacePathSep)) {
      case -1:
        return `${ResourceLocation2.DefaultNamespace}${ResourceLocation2.NamespacePathSep}${value}`;
      case 0:
        return `${ResourceLocation2.DefaultNamespace}${value}`;
      default:
        return value;
    }
  }
  ResourceLocation2.lengthen = lengthen;
  function shorten(value) {
    return value.replace(/^(?:minecraft)?:/, "");
  }
  ResourceLocation2.shorten = shorten;
})(ResourceLocation || (ResourceLocation = {}));
function bufferToString(buffer) {
  const ans = new TextDecoder().decode(buffer);
  return ans;
}
var Arrayable;
(function(Arrayable2) {
  function is(value, isT) {
    return Array.isArray(value) ? value.every((e) => isT(e)) : isT(value);
  }
  Arrayable2.is = is;
  function toArray(value) {
    return Array.isArray(value) ? value : [value];
  }
  Arrayable2.toArray = toArray;
})(Arrayable || (Arrayable = {}));
var TypePredicates;
(function(TypePredicates2) {
  function isString(value) {
    return typeof value === "string";
  }
  TypePredicates2.isString = isString;
})(TypePredicates || (TypePredicates = {}));
function isPojo(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
function merge(a, b) {
  const ans = (0, import_rfdc.default)()(a);
  for (const [key, value] of Object.entries(b)) {
    if (isPojo(ans[key]) && isPojo(value)) {
      ans[key] = merge(ans[key], value);
    } else if (value === void 0) {
      delete ans[key];
    } else {
      ans[key] = value;
    }
  }
  return ans;
}
var Lazy;
(function(Lazy2) {
  const LazyDiscriminator = /* @__PURE__ */ Symbol("LazyDiscriminator");
  function create(getter) {
    return { discriminator: LazyDiscriminator, getter };
  }
  Lazy2.create = create;
  function isComplex(lazy) {
    return lazy?.discriminator === LazyDiscriminator;
  }
  Lazy2.isComplex = isComplex;
  function isUnresolved(lazy) {
    return isComplex(lazy) && !("value" in lazy);
  }
  Lazy2.isUnresolved = isUnresolved;
  function resolve(lazy) {
    return isUnresolved(lazy) ? lazy.value = lazy.getter() : lazy;
  }
  Lazy2.resolve = resolve;
})(Lazy || (Lazy = {}));
function isIterable(value) {
  return !!value[Symbol.iterator];
}
function getOrInsertComputed(map2, key, callbackFunction) {
  if (!map2.has(key)) {
    map2.set(key, callbackFunction(key));
  }
  return map2.get(key);
}
function bytesToHex(bytes) {
  if ("Buffer" in globalThis && bytes instanceof Buffer) {
    return bytes.toString("hex");
  } else if ("toHex" in Uint8Array.prototype && typeof Uint8Array.prototype.toHex === "function") {
    return Uint8Array.prototype.toHex.call(bytes);
  }
  let ans = "";
  for (const v of bytes) {
    ans += v.toString(16).padStart(2, "0");
  }
  return ans;
}
function isObject(val) {
  return typeof val === "function" || !!val && typeof val === "object";
}
function normalizeUriPathname(pathname) {
  return pathname.replace(/%3A/gi, ":").replace(/^\/[A-Z]:\//, (match) => match.toLowerCase());
}
function normalizeUri(uri) {
  const obj = new Uri(uri);
  obj.pathname = normalizeUriPathname(obj.pathname);
  return obj.toString();
}
async function getSha1(data) {
  if (typeof data === "string") {
    data = new TextEncoder().encode(data);
  }
  const hash = await crypto.subtle.digest("SHA-1", data.buffer);
  return bytesToHex(new Uint8Array(hash));
}
function compressBytes(bytes, algorithm) {
  return streamToBytes(compressStream(bytesToStream(bytes), algorithm));
}
function compressStream(stream, algorithm) {
  return stream.pipeThrough(new CompressionStream(algorithm));
}
function decompressBytes(bytes, algorithm) {
  return streamToBytes(decompressStream(bytesToStream(bytes), algorithm));
}
function decompressStream(stream, algorithm) {
  return stream.pipeThrough(new DecompressionStream(algorithm));
}
function bytesToStream(bytes) {
  return new Blob([bytes]).stream();
}
function streamToBytes(stream) {
  return new Response(stream).bytes();
}
async function mapLimit(values, limit, fn) {
  if (!Number.isSafeInteger(limit) || limit < 1) {
    throw new RangeError(`limit must be a positive integer, got ${limit}`);
  }
  const results = new Array(values.length);
  let nextIndex = 0;
  const workers = Array.from({ length: Math.min(limit, values.length) }, async () => {
    while (nextIndex < values.length) {
      const index = nextIndex++;
      results[index] = await fn(values[index], index);
    }
  });
  await Promise.all(workers);
  return results;
}

// vendor/Spyglass/packages/core/lib/common/ReadonlyProxy.js
var ReadonlyProxy;
(function(ReadonlyProxy2) {
  function create(obj) {
    return new Proxy(obj, new ReadonlyProxyHandler());
  }
  ReadonlyProxy2.create = create;
})(ReadonlyProxy || (ReadonlyProxy = {}));
var ReadonlyProxyHandler = class {
  map = /* @__PURE__ */ new Map();
  get(target, p, receiver) {
    const value = Reflect.get(target, p, receiver);
    if (p !== "prototype" && isObject(value)) {
      return getOrInsertComputed(this.map, p, () => ReadonlyProxy.create(value));
    }
    return value;
  }
  set(_target, p, _value, _receiver) {
    throw new TypeError(`Cannot set property '${String(p)}' on a readonly proxy`);
  }
  deleteProperty(_target, p) {
    throw new TypeError(`Cannot delete property '${String(p)}' on a readonly proxy`);
  }
};

// vendor/Spyglass/packages/core/lib/common/StateProxy.js
var BranchOff = /* @__PURE__ */ Symbol("StateBranchOff");
var Is = /* @__PURE__ */ Symbol("IsStateProxy");
var Origin = /* @__PURE__ */ Symbol("OriginState");
var Redo = /* @__PURE__ */ Symbol("RedoStateChanges");
var Undo = /* @__PURE__ */ Symbol("UndoStateChanges");
var StateProxy;
(function(StateProxy2) {
  function branchOff(proxy) {
    return proxy[BranchOff]();
  }
  StateProxy2.branchOff = branchOff;
  function create(obj) {
    if (StateProxy2.is(obj)) {
      throw new TypeError("Cannot create a proxy over a proxy. You might want to use branchOff instead.");
    }
    return _createStateProxy(obj, new Operations());
  }
  StateProxy2.create = create;
  function dereference(value) {
    return StateProxy2.is(value) ? value[Origin] : value;
  }
  StateProxy2.dereference = dereference;
  function is(obj) {
    return obj?.[Is];
  }
  StateProxy2.is = is;
  function redoChanges(proxy) {
    proxy[Redo]();
  }
  StateProxy2.redoChanges = redoChanges;
  function undoChanges(proxy) {
    proxy[Undo]();
  }
  StateProxy2.undoChanges = undoChanges;
})(StateProxy || (StateProxy = {}));
var StateProxyHandler = class {
  rootOps;
  map = /* @__PURE__ */ new Map();
  constructor(rootOps) {
    this.rootOps = rootOps;
  }
  #branchOff(target) {
    return _createStateProxy(target, new Operations(this.rootOps));
  }
  get(target, p, receiver) {
    switch (p) {
      case BranchOff:
        return () => this.#branchOff(target);
      case Is:
        return true;
      case Origin:
        return target;
      case Redo:
        return () => this.rootOps.redo();
      case Undo:
        return () => this.rootOps.undo();
    }
    const value = Reflect.get(target, p, receiver);
    if (p !== "prototype" && isObject(value)) {
      return getOrInsertComputed(this.map, p, () => _createStateProxy(value, this.rootOps));
    }
    return value;
  }
  set(target, p, value, receiver) {
    if (p === BranchOff || p === Is || p === Origin || p === Redo || p === Undo) {
      throw new TypeError(`Cannot set ${String(p)}`);
    }
    this.rootOps.set(target, p, StateProxy.dereference(value), receiver);
    return true;
  }
};
function _createStateProxy(target, operations) {
  return new Proxy(target, new StateProxyHandler(operations));
}

// vendor/Spyglass/packages/core/lib/common/TwoWayMap.js
var TwoWayMap = class {
  _map = /* @__PURE__ */ new Map();
  _reversedMap = /* @__PURE__ */ new Map();
  constructor(values = []) {
    for (const [k, v] of values) {
      this._map.set(k, v);
      this._reversedMap.set(v, k);
    }
  }
  get size() {
    return this._map.size;
  }
  clear() {
    this._map.clear();
    this._reversedMap.clear();
  }
  delete(key) {
    const value = this._map.get(key);
    const ans = this._map.delete(key);
    if (value !== void 0) {
      this._reversedMap.delete(value);
    }
    return ans;
  }
  deleteValue(value) {
    const key = this._reversedMap.get(value);
    const ans = this._reversedMap.delete(value);
    if (key !== void 0) {
      this._map.delete(key);
    }
    return ans;
  }
  get(key) {
    return this._map.get(key);
  }
  getKey(value) {
    return this._reversedMap.get(value);
  }
  has(key) {
    return this._map.has(key);
  }
  hasValue(value) {
    return this._reversedMap.has(value);
  }
  set(key, value) {
    this._map.set(key, value);
    this._reversedMap.set(value, key);
    return this;
  }
  forEach(callbackfn, thisArg) {
    for (const [key, value] of this._map) {
      callbackfn.apply(thisArg, [value, key, this]);
    }
  }
  entries() {
    return this._map.entries();
  }
  keys() {
    return this._map.keys();
  }
  values() {
    return this._map.values();
  }
  [Symbol.iterator]() {
    return this._map.entries();
  }
  [Symbol.toStringTag] = "TwoWayMap";
};

// vendor/Spyglass/packages/core/lib/common/UriStore.js
var UriStore = class _UriStore {
  #trie = /* @__PURE__ */ new Map();
  /**
   * Adds a file URI or a directory URI to the store.
   * Directory URIs must end with a slash (`/`), otherwise it will be treated as a file URI.
   */
  add(uri) {
    const [parts, isDir] = this.#dissectUri(uri);
    let node = this.#trie;
    for (const [i, part] of parts.entries()) {
      const isLast = i === parts.length - 1;
      const shouldAddDir = !isLast || isDir;
      if (!node.has(part)) {
        node.set(part, shouldAddDir ? /* @__PURE__ */ new Map() : {});
      }
      if (!isLast) {
        const next = node.get(part);
        if (next instanceof Map) {
          node = next;
        } else {
          throw new Error(`Cannot add '${uri}' because ${parts.slice(0, i + 1).join("/")} is a file`);
        }
      }
    }
  }
  /**
   * Returns true if the specified URI exists in the store and is of the expected type.
   * Directory URIs must end with a slash (`/`), otherwise it will be treated as a file URI.
   */
  has(uri) {
    const [parts, isDir] = this.#dissectUri(uri);
    let node = this.#trie;
    for (const part of parts) {
      if (!(node instanceof Map)) {
        return false;
      }
      node = node.get(part);
    }
    return isDir ? node instanceof Map : !!node && typeof node === "object" && !(node instanceof Map);
  }
  /**
   * Deletes a URI from the store if it exists.
   * For directories, all sub URIs under them will be recursively removed.
   */
  delete(uri) {
    const [parts, _isDir] = this.#dissectUri(uri);
    let node = this.#trie;
    for (const [i, part] of parts.entries()) {
      if (!(node instanceof Map)) {
        return;
      }
      if (i === parts.length - 1) {
        node.delete(part);
      } else {
        node = node.get(part);
      }
    }
  }
  /**
   * Returns names of all direct children of the URI.
   * An empty result is generated if the directory URI does not exist.
   */
  *getChildrenNames(uri) {
    const [parts, _isDir] = this.#dissectUri(uri);
    let node = this.#trie;
    for (const part of parts) {
      if (!(node instanceof Map)) {
        return;
      }
      node = node.get(part);
    }
    if (!(node instanceof Map)) {
      return;
    }
    yield* node.keys();
  }
  /**
   * Returns URIs of all files under a directory and its subdirectories.
   * An empty result is generated if the directory URI does not exist.
   */
  *getSubFiles(uri) {
    const [parts, _isDir] = this.#dissectUri(uri);
    let node = this.#trie;
    for (const part of parts) {
      if (!(node instanceof Map)) {
        return;
      }
      node = node.get(part);
    }
    if (!(node instanceof Map)) {
      return;
    }
    yield* this.#collect(node, parts);
  }
  /**
   * Removes all URIs from the store.
   */
  clear() {
    this.#trie.clear();
  }
  /**
   * Creates a deep copy of this store.
   */
  clone() {
    const clonedStore = new _UriStore();
    clonedStore.#trie = structuredClone(this.#trie);
    return clonedStore;
  }
  [Symbol.iterator]() {
    return this.#collect(this.#trie, []);
  }
  /**
   * Dissects a URI string into parts that can be used as edges in the trie.
   */
  #dissectUri(uriString) {
    const uri = new Uri(uriString);
    const isDir = uriString.endsWith("/");
    const parts = [
      uri.protocol,
      uri.host || "localhost",
      ...normalizeUriPathname(uri.pathname).split("/").filter((p) => p).map(decodeURIComponent)
    ];
    return [parts, isDir];
  }
  /**
   * Reconstructs a URI string from its parts.
   *
   * This is the inverse of `#dissectUri`.
   * It handles special cases like omitting the host when it's 'localhost' and adding a trailing
   * slash for directory URIs.
   */
  #buildUri(parts, isDir) {
    const [protocol, host, ...segments] = parts;
    const pathname = normalizeUriPathname(`/${segments.map(encodeURIComponent).join("/")}`);
    const trailingSlash = isDir && segments.length ? "/" : "";
    return `${protocol}//${host === "localhost" ? "" : host}${pathname}${trailingSlash}`;
  }
  /**
   * Returns a generator that yields all URIs under a DirectoryNode recursively.
   * @param currentParts Parts corresponding to the URI of the DirectoryNode.
   */
  *#collect(node, currentParts) {
    for (const [key, value] of node) {
      const nextParts = [...currentParts, key];
      if (value instanceof Map) {
        yield* this.#collect(value, nextParts);
      } else {
        yield this.#buildUri(nextParts, false);
      }
    }
  }
};

// vendor/Spyglass/packages/core/lib/node/AstNode.js
var import_binary_search2 = __toESM(require_binary_search(), 1);

// vendor/Spyglass/packages/core/lib/source/Source.js
var CRLF = "\r\n";
var CR = "\r";
var LF = "\n";
var Whitespaces = Object.freeze([" ", "\n", "\r", "	"]);
var ReadonlySource = class {
  string;
  indexMap;
  innerCursor = 0;
  constructor(string5, indexMap = []) {
    this.string = string5;
    this.indexMap = indexMap;
  }
  get cursor() {
    return IndexMap.toOuterOffset(this.indexMap, this.innerCursor);
  }
  /**
   * @param offset The index to offset from cursor. Defaults to 0.
   *
   * @returns The range of the specified character.
   *
   * @example
   * getCharRange(-1) // Returns the range of the character before cursor.
   * getCharRange()   // Returns the range of the character at cursor.
   * getCharRange(1)  // Returns the range of the character after cursor.
   */
  getCharRange(offset = 0) {
    return IndexMap.toOuterRange(this.indexMap, Range.create(this.innerCursor + offset, this.innerCursor + offset + 1));
  }
  /**
   * Returns a string that helps visualize this `Source`'s index map.
   * Primarily intended for debugging purposes.
   */
  visualizeIndexMap() {
    let res = this.string;
    const adjustments = [];
    for (const { inner, outer } of this.indexMap) {
      const innerLength = inner.end - inner.start;
      const outerLength = outer.end - outer.start;
      const { char, count } = outerLength > innerLength ? {
        count: outerLength - innerLength,
        char: "\u2190"
        // ←
      } : { count: outer.start - inner.start, char: "\u2017" };
      adjustments.push({ idx: inner.start, str: char.repeat(count) });
    }
    for (const { idx, str } of adjustments.reverse()) {
      res = `${res.slice(0, idx)}${str}${res.slice(idx)}`;
    }
    return res;
  }
  /**
   * Peeks a substring from the current cursor.
   * @param length The length of the substring. Defaults to 1
   * @param offset The index to offset from cursor. Defaults to 0
   */
  peek(length = 1, offset = 0) {
    return this.string.slice(this.innerCursor + offset, this.innerCursor + offset + length);
  }
  canRead(length = 1) {
    const needed = this.innerCursor + length;
    const available = this.string.length;
    return needed <= available;
  }
  canReadInLine() {
    return this.canRead() && this.peek() !== CR && this.peek() !== LF;
  }
  /**
   * If the `expectedValue` is right after the cursor, returns `true`. Otherwise returns `false`.
   *
   * @param offset Defaults to 0.
   *
   * @see {@link Source.trySkip}
   */
  tryPeek(expectedValue, offset = 0) {
    return this.peek(expectedValue.length, offset) === expectedValue;
  }
  tryPeekAfterWhitespace(expectedValue) {
    const maxOffset = this.string.length - this.innerCursor;
    let offset = 0;
    while (offset < maxOffset && Source.isWhitespace(this.peek(1, offset))) {
      offset++;
    }
    return this.tryPeek(expectedValue, offset);
  }
  peekUntil(...terminators) {
    let ans = "";
    for (let cursor = this.innerCursor; cursor < this.string.length; cursor++) {
      const c = this.string.charAt(cursor);
      if (terminators.includes(c)) {
        return ans;
      } else {
        ans += c;
      }
    }
    return ans;
  }
  peekLine() {
    return this.peekUntil(CR, LF);
  }
  peekRemaining(offset = 0) {
    return this.string.slice(this.innerCursor + offset);
  }
  matchPattern(regex, offset = 0) {
    return regex.test(this.peekRemaining(offset));
  }
  /**
   * If there is a non-space character between `cursor + offset` (inclusive) and the next newline, returns `true`. Otherwise returns `false`.
   *
   * @param offset Defaults to 0.
   */
  hasNonSpaceAheadInLine(offset = 0) {
    for (let cursor = this.innerCursor + offset; cursor < this.string.length; cursor++) {
      const c = this.string.charAt(cursor);
      if (Source.isNewline(c)) {
        break;
      }
      if (!Source.isSpace(c)) {
        return true;
      }
    }
    return false;
  }
  slice(param0, end) {
    if (typeof param0 === "number") {
      const innerStart = IndexMap.toInnerOffset(this.indexMap, param0);
      const innerEnd = end !== void 0 ? IndexMap.toInnerOffset(this.indexMap, end) : void 0;
      return this.string.slice(innerStart, innerEnd);
    }
    const range = IndexMap.toInnerRange(this.indexMap, Range.get(param0));
    return this.string.slice(range.start, range.end);
  }
  sliceToCursor(start) {
    const innerStart = IndexMap.toInnerOffset(this.indexMap, start);
    return this.string.slice(innerStart, this.innerCursor);
  }
};
var Source = class _Source extends ReadonlySource {
  string;
  indexMap;
  constructor(string5, indexMap = []) {
    super(string5, indexMap);
    this.string = string5;
    this.indexMap = indexMap;
  }
  get cursor() {
    return super.cursor;
  }
  set cursor(cursor) {
    this.innerCursor = IndexMap.toInnerOffset(this.indexMap, cursor);
  }
  clone() {
    const ans = new _Source(this.string, this.indexMap);
    ans.innerCursor = this.innerCursor;
    return ans;
  }
  read() {
    return this.string.charAt(this.innerCursor++);
  }
  /**
   * Skips the current character.
   * @param step The step to skip. Defaults to 1
   */
  skip(step = 1) {
    this.innerCursor += step;
    return this;
  }
  /**
   * If the `expectedValue` is right after the cursor, skips it and returns `true`. Otherwise returns `false`.
   *
   * This is a shortcut for the following piece of code:
   * ```typescript
   * declare const src: Source
   * if (src.peek(expectedValue.length) === expectedValue) {
   * 	src.skip(expectedValue.length)
   * 	// Do something here.
   * }
   * ```
   *
   * @see {@link Source.tryPeek}
   */
  trySkip(expectedValue) {
    if (this.peek(expectedValue.length) === expectedValue) {
      this.skip(expectedValue.length);
      return true;
    }
    return false;
  }
  /**
   * Reads until the end of this line.
   */
  readLine() {
    return this.readUntil(CR, LF);
  }
  /**
   * Skips until the end of this line.
   */
  skipLine() {
    this.readLine();
    return this;
  }
  /**
   * Jumps to the beginning of the next line.
   */
  nextLine() {
    this.skipLine();
    if (this.peek(2) === CRLF) {
      this.skip(2);
    } else if (this.peek() === CR || this.peek() === LF) {
      this.skip();
    }
    return this;
  }
  readSpace() {
    const start = this.innerCursor;
    this.skipSpace();
    return this.string.slice(start, this.innerCursor);
  }
  skipSpace() {
    while (this.canRead() && _Source.isSpace(this.peek())) {
      this.skip();
    }
    return this;
  }
  readWhitespace() {
    const start = this.innerCursor;
    this.skipWhitespace();
    return this.string.slice(start, this.innerCursor);
  }
  skipWhitespace() {
    while (this.canRead() && _Source.isWhitespace(this.peek())) {
      this.skip();
    }
    return this;
  }
  readIf(predicate) {
    let ans = "";
    while (this.canRead()) {
      const c = this.peek();
      if (predicate(c)) {
        this.skip();
        ans += c;
      } else {
        break;
      }
    }
    return ans;
  }
  skipIf(predicate) {
    this.readIf(predicate);
    return this;
  }
  /**
   * @param terminators Ending character. Will not be skipped or included in the result.
   */
  readUntil(...terminators) {
    let ans = "";
    while (this.canRead()) {
      const c = this.peek();
      if (terminators.includes(c)) {
        return ans;
      } else {
        ans += c;
      }
      this.skip();
    }
    return ans;
  }
  /**
   * @param terminators Ending character. Will not be skipped.
   */
  skipUntilOrEnd(...terminators) {
    this.readUntil(...terminators);
    return this;
  }
  readUntilLineEnd() {
    return this.readUntil(CR, LF);
  }
  skipUntilLineEnd() {
    return this.skipUntilOrEnd(CR, LF);
  }
  readRemaining() {
    const start = this.innerCursor;
    this.innerCursor = this.string.length;
    return this.string.slice(start);
  }
  skipRemaining() {
    this.readRemaining();
    return this;
  }
};
(function(Source2) {
  function isDigit(c) {
    return c >= "0" && c <= "9";
  }
  Source2.isDigit = isDigit;
  function isBrigadierQuote(c) {
    return c === '"' || c === "'";
  }
  Source2.isBrigadierQuote = isBrigadierQuote;
  function isNewline(c) {
    return c === "\r\n" || c === "\r" || c === "\n";
  }
  Source2.isNewline = isNewline;
  function isSpace(c) {
    return c === " " || c === "	";
  }
  Source2.isSpace = isSpace;
  function isWhitespace(c) {
    return Source2.isSpace(c) || Source2.isNewline(c);
  }
  Source2.isWhitespace = isWhitespace;
})(Source || (Source = {}));

// vendor/Spyglass/packages/core/lib/source/Offset.js
var Offset;
(function(Offset2) {
  function get(offset) {
    if (typeof offset === "function") {
      offset = offset();
    }
    if (offset instanceof ReadonlySource) {
      offset = offset.cursor;
    }
    return offset;
  }
  Offset2.get = get;
})(Offset || (Offset = {}));

// vendor/Spyglass/packages/core/lib/source/Range.js
var Range;
(function(Range2) {
  function get(range) {
    const evaluated = typeof range === "function" ? range() : range;
    if (Range2.is(evaluated)) {
      return Range2.create(evaluated.start, evaluated.end);
    }
    if (RangeContainer.is(evaluated)) {
      return Range2.create(evaluated.range.start, evaluated.range.end);
    }
    return Range2.create(evaluated);
  }
  Range2.get = get;
  function create(start, end) {
    start = Offset.get(start);
    return { start, end: end !== void 0 ? Offset.get(end) : start };
  }
  Range2.create = create;
  function span(from, to) {
    return { start: Range2.get(from).start, end: Range2.get(to).end };
  }
  Range2.span = span;
  function is(obj) {
    return !!obj && typeof obj === "object" && typeof obj.start === "number" && typeof obj.end === "number";
  }
  Range2.is = is;
  Range2.Beginning = Object.freeze(Range2.create(0, 1));
  Range2.Full = Object.freeze(Range2.create(0, Number.POSITIVE_INFINITY));
  function toString(range) {
    return `[${range.start}, ${range.end})`;
  }
  Range2.toString = toString;
  function contains(range, offset, endInclusive = false) {
    range = get(range);
    return range.start <= offset && (endInclusive ? offset <= range.end : offset < range.end);
  }
  Range2.contains = contains;
  function containsRange(a, b, endInclusive = false) {
    a = get(a);
    b = get(b);
    return contains(a, b.start, endInclusive) && contains(a, b.end, true);
  }
  Range2.containsRange = containsRange;
  function intersects(a, b) {
    return Range2.contains(a, b.start) || Range2.contains(b, a.start);
  }
  Range2.intersects = intersects;
  function equals(a, b) {
    return a.start === b.start && a.end === b.end;
  }
  Range2.equals = equals;
  function endsBefore(range, target, endInclusive = false) {
    return endInclusive ? range.end < Range2.get(target).start : range.end <= Range2.get(target).start;
  }
  Range2.endsBefore = endsBefore;
  function isEmpty(range) {
    range = get(range);
    return range.start === range.end;
  }
  Range2.isEmpty = isEmpty;
  function length(range) {
    return range.end - range.start;
  }
  Range2.length = length;
  function compare(a, b, endInclusive = false) {
    if (endInclusive ? a.end < b.start : a.end <= b.start) {
      return -1;
    } else if (endInclusive ? a.start > b.end : a.start >= b.end) {
      return 1;
    } else {
      return 0;
    }
  }
  Range2.compare = compare;
  function compareOffset(range, offset, endInclusive = false) {
    if (endInclusive ? range.end < offset : range.end <= offset) {
      return -1;
    } else if (range.start > offset) {
      return 1;
    } else {
      return 0;
    }
  }
  Range2.compareOffset = compareOffset;
  function translate(range, startOffset, endOffset = startOffset) {
    range = get(range);
    return { start: range.start + startOffset, end: range.end + endOffset };
  }
  Range2.translate = translate;
})(Range || (Range = {}));
var RangeContainer;
(function(RangeContainer2) {
  function is(obj) {
    return !!obj && typeof obj === "object" && Range.is(obj.range);
  }
  RangeContainer2.is = is;
})(RangeContainer || (RangeContainer = {}));

// vendor/Spyglass/packages/core/lib/source/IndexMap.js
var IndexMap;
(function(IndexMap2) {
  function convertOffset(map2, offset, from, to) {
    let ans = offset;
    for (const pair of map2) {
      if (Range.contains(pair[from], offset)) {
        return pair[to].start;
      } else if (Range.endsBefore(pair[from], offset)) {
        ans = offset - pair[from].end + pair[to].end;
      } else {
        break;
      }
    }
    return ans;
  }
  function toInnerOffset(map2, offset) {
    return convertOffset(map2, offset, "outer", "inner");
  }
  IndexMap2.toInnerOffset = toInnerOffset;
  function toInnerRange(map2, outer) {
    return Range.create(toInnerOffset(map2, outer.start), toInnerOffset(map2, outer.end));
  }
  IndexMap2.toInnerRange = toInnerRange;
  function toOuterOffset(map2, offset) {
    return convertOffset(map2, offset, "inner", "outer");
  }
  IndexMap2.toOuterOffset = toOuterOffset;
  function toOuterRange(map2, inner) {
    return Range.create(toOuterOffset(map2, inner.start), toOuterOffset(map2, inner.end));
  }
  IndexMap2.toOuterRange = toOuterRange;
})(IndexMap || (IndexMap = {}));

// vendor/Spyglass/packages/core/lib/source/Position.js
var Position;
(function(Position2) {
  function create(param1, param2) {
    if (typeof param1 === "object") {
      return _createFromPartial(param1);
    } else {
      return _createFromNumbers(param1, param2);
    }
  }
  Position2.create = create;
  function _createFromPartial(partial) {
    return { line: partial.line ?? 0, character: partial.character ?? 0 };
  }
  function _createFromNumbers(line, character) {
    return _createFromPartial({ line, character });
  }
  Position2.Beginning = Position2.create(0, 0);
  Position2.Infinity = Position2.create(Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY);
  function toString(pos) {
    return `<${pos.line}, ${pos.character}>`;
  }
  Position2.toString = toString;
  function isBefore(pos1, pos2) {
    return pos1.line < pos2.line || pos1.line === pos2.line && pos1.character < pos2.character;
  }
  Position2.isBefore = isBefore;
})(Position || (Position = {}));

// vendor/Spyglass/packages/core/lib/source/PositionRange.js
var PositionRange;
(function(PositionRange2) {
  function create(param1, param2, param3, param4) {
    if (typeof param1 === "number") {
      return {
        start: Position.create(param1, param2),
        end: Position.create(param3, param4)
      };
    } else if (param2 !== void 0) {
      return {
        start: Position.create(param1),
        end: Position.create(param2)
      };
    } else {
      const partial = param1;
      return {
        start: Position.create(partial.start ?? {}),
        end: Position.create(partial.end ?? {})
      };
    }
  }
  PositionRange2.create = create;
  function from(rangeLike, doc) {
    const range = Range.get(rangeLike);
    const ans = {
      start: doc.positionAt(range.start),
      end: doc.positionAt(range.end)
    };
    return ans;
  }
  PositionRange2.from = from;
  PositionRange2.Beginning = Object.freeze(PositionRange2.create(0, 0, 0, 1));
  PositionRange2.Full = Object.freeze(PositionRange2.create(Position.Beginning, Position.Infinity));
  function toString(range) {
    return `[${Position.toString(range.start)}, ${Position.toString(range.end)})`;
  }
  PositionRange2.toString = toString;
  function contains(range, pos) {
    const { start, end } = range;
    if (pos.line < start.line || pos.line > end.line) {
      return false;
    }
    if (start.line < pos.line && pos.line < end.line) {
      return true;
    }
    return (pos.line === start.line ? pos.character >= start.character : true) && (pos.line === end.line ? pos.character < end.character : true);
  }
  PositionRange2.contains = contains;
  function endsBefore(range, pos) {
    return Position.isBefore(Position.create(range.end.line, range.end.character - 1), pos);
  }
  PositionRange2.endsBefore = endsBefore;
})(PositionRange || (PositionRange = {}));

// vendor/Spyglass/packages/core/lib/source/LanguageError.js
var LanguageError;
(function(LanguageError2) {
  function create(message, range, severity = ErrorSeverity.Error, info, source) {
    const ans = { range, message, severity };
    if (info) {
      ans.info = info;
    }
    if (source) {
      ans.source = source;
    }
    return ans;
  }
  LanguageError2.create = create;
  function withPosRange(error4, doc) {
    return {
      posRange: PositionRange.from(error4.range, doc),
      message: error4.message,
      severity: error4.severity,
      ...error4.info && { info: error4.info },
      ...error4.source && { source: error4.source }
    };
  }
  LanguageError2.withPosRange = withPosRange;
})(LanguageError || (LanguageError = {}));
var ErrorSeverity;
(function(ErrorSeverity2) {
  ErrorSeverity2[ErrorSeverity2["Hint"] = 0] = "Hint";
  ErrorSeverity2[ErrorSeverity2["Information"] = 1] = "Information";
  ErrorSeverity2[ErrorSeverity2["Warning"] = 2] = "Warning";
  ErrorSeverity2[ErrorSeverity2["Error"] = 3] = "Error";
})(ErrorSeverity || (ErrorSeverity = {}));

// vendor/Spyglass/packages/core/lib/source/Location.js
var Location;
(function(Location2) {
  function get(partial) {
    return {
      uri: partial.uri ?? "",
      range: Range.get(partial.range ?? { start: 0, end: 0 }),
      posRange: partial.posRange ?? { start: { line: 0, character: 0 }, end: { line: 0, character: 0 } }
    };
  }
  Location2.get = get;
  function create(doc, range) {
    return Location2.get({ uri: doc.uri, range, posRange: PositionRange.from(range, doc) });
  }
  Location2.create = create;
})(Location || (Location = {}));

// vendor/Spyglass/packages/core/lib/node/AstNode.js
var AstNode;
(function(AstNode2) {
  function is(obj) {
    return !!obj && typeof obj === "object" && typeof obj.type === "string" && Range.is(obj.range);
  }
  AstNode2.is = is;
  function setParents(node) {
    for (const child of node.children ?? []) {
      child.parent = node;
      setParents(child);
    }
  }
  AstNode2.setParents = setParents;
  function findChildIndex(node, needle, endInclusive = false) {
    if (!node.children) {
      return -1;
    }
    const comparator = typeof needle === "number" ? Range.compareOffset : Range.compare;
    return (0, import_binary_search2.default)(node.children, needle, (a, b) => comparator(a.range, b, endInclusive));
  }
  AstNode2.findChildIndex = findChildIndex;
  function findChild(node, needle, endInclusive = false) {
    return node.children?.[findChildIndex(node, needle, endInclusive)];
  }
  AstNode2.findChild = findChild;
  function findLastChildIndex(node, needle, endInclusive = false) {
    if (!node.children) {
      return -1;
    }
    let ans = -1;
    for (const [i, childNode] of node.children.entries()) {
      if (Range.endsBefore(childNode.range, needle, endInclusive)) {
        ans = i;
      } else {
        break;
      }
    }
    return ans;
  }
  AstNode2.findLastChildIndex = findLastChildIndex;
  function findLastChild(node, needle, endInclusive = false) {
    return node.children?.[findLastChildIndex(node, needle, endInclusive)];
  }
  AstNode2.findLastChild = findLastChild;
  function findDeepestChild({ node, needle, endInclusive = false, predicate = () => true }) {
    let last;
    let head = Range.contains(node, needle, endInclusive) ? node : void 0;
    while (head && predicate(head)) {
      last = head;
      head = findChild(head, needle, endInclusive);
    }
    return last;
  }
  AstNode2.findDeepestChild = findDeepestChild;
  function findShallowestChild({ node, needle, endInclusive = false, predicate = () => true }) {
    let head = Range.contains(node, needle, endInclusive) ? node : void 0;
    while (head && !predicate(head)) {
      head = findChild(head, needle, endInclusive);
    }
    return head;
  }
  AstNode2.findShallowestChild = findShallowestChild;
  function* getLocalsToRoot(node) {
    let head = node;
    while (head) {
      if (head.locals) {
        yield head.locals;
      }
      head = node.parent;
    }
  }
  AstNode2.getLocalsToRoot = getLocalsToRoot;
  function* getLocalsToLeaves(node) {
    if (node.locals) {
      yield node.locals;
    }
    for (const child of node.children ?? []) {
      yield* getLocalsToLeaves(child);
    }
  }
  AstNode2.getLocalsToLeaves = getLocalsToLeaves;
})(AstNode || (AstNode = {}));

// vendor/Spyglass/packages/core/lib/node/BooleanNode.js
var BooleanNode;
(function(BooleanNode2) {
  function is(obj) {
    return obj.type === "boolean";
  }
  BooleanNode2.is = is;
  function mock(range) {
    return { type: "boolean", range: Range.get(range) };
  }
  BooleanNode2.mock = mock;
})(BooleanNode || (BooleanNode = {}));

// vendor/Spyglass/packages/core/lib/node/CommentNode.js
var CommentNode;
(function(CommentNode2) {
  function is(obj) {
    return obj?.type === "comment";
  }
  CommentNode2.is = is;
})(CommentNode || (CommentNode = {}));

// vendor/Spyglass/packages/core/lib/node/ErrorNode.js
var ErrorNode;
(function(ErrorNode2) {
  function is(obj) {
    return obj.type === "error";
  }
  ErrorNode2.is = is;
})(ErrorNode || (ErrorNode = {}));

// vendor/Spyglass/packages/core/lib/node/FileNode.js
var FileNode;
(function(FileNode2) {
  function getErrors(node) {
    return [
      ...node.parserErrors,
      ...node.binderErrors ?? [],
      ...node.checkerErrors ?? [],
      ...node.linterErrors ?? []
    ];
  }
  FileNode2.getErrors = getErrors;
})(FileNode || (FileNode = {}));

// vendor/Spyglass/packages/core/lib/node/FloatNode.js
var FloatNode;
(function(FloatNode2) {
  function is(obj) {
    return obj.type === "float";
  }
  FloatNode2.is = is;
  function mock(range) {
    return { type: "float", range: Range.get(range), value: 0 };
  }
  FloatNode2.mock = mock;
})(FloatNode || (FloatNode = {}));

// vendor/Spyglass/packages/core/lib/node/IntegerNode.js
var IntegerNode;
(function(IntegerNode2) {
  function is(obj) {
    return obj.type === "integer";
  }
  IntegerNode2.is = is;
  function mock(range) {
    return { type: "integer", range: Range.get(range), value: 0 };
  }
  IntegerNode2.mock = mock;
})(IntegerNode || (IntegerNode = {}));

// vendor/Spyglass/packages/core/lib/node/ListNode.js
var ItemNode;
(function(ItemNode2) {
  function is(node) {
    return node?.type === "item";
  }
  ItemNode2.is = is;
})(ItemNode || (ItemNode = {}));

// vendor/Spyglass/packages/core/lib/node/LiteralNode.js
var LiteralNode;
(function(LiteralNode2) {
  function is(obj) {
    return obj?.type === "literal";
  }
  LiteralNode2.is = is;
  function mock(range, options) {
    return { type: "literal", range: Range.get(range), options, value: "" };
  }
  LiteralNode2.mock = mock;
})(LiteralNode || (LiteralNode = {}));

// vendor/Spyglass/packages/core/lib/node/LongNode.js
var LongNode;
(function(LongNode2) {
  function is(obj) {
    return obj.type === "long";
  }
  LongNode2.is = is;
  function mock(range) {
    return { type: "long", range: Range.get(range), value: 0n };
  }
  LongNode2.mock = mock;
})(LongNode || (LongNode = {}));

// vendor/Spyglass/packages/core/lib/node/PrefixedNode.js
var PrefixedNode;
(function(PrefixedNode2) {
  function is(obj) {
    return obj.type === "prefixed";
  }
  PrefixedNode2.is = is;
  function mock(range, prefix, child) {
    return {
      type: "prefixed",
      range: Range.get(range),
      prefix,
      children: [
        LiteralNode.mock(range, { pool: [prefix] }),
        child
      ]
    };
  }
  PrefixedNode2.mock = mock;
})(PrefixedNode || (PrefixedNode = {}));

// vendor/Spyglass/packages/core/lib/node/RecordNode.js
var PairNode;
(function(PairNode2) {
  function is(node) {
    return node?.type === "pair";
  }
  PairNode2.is = is;
})(PairNode || (PairNode = {}));

// vendor/Spyglass/packages/core/lib/node/ResourceLocationNode.js
var ResourceLocationNode;
(function(ResourceLocationNode2) {
  const TagPrefix = ResourceLocation.TagPrefix;
  const NamespacePathSep = ResourceLocation.NamespacePathSep;
  const PathSep = ResourceLocation.PathSep;
  const DefaultNamespace = ResourceLocation.DefaultNamespace;
  function is(obj) {
    return obj?.type === "resource_location";
  }
  ResourceLocationNode2.is = is;
  function mock(range, options) {
    return { type: "resource_location", range: Range.get(range), options };
  }
  ResourceLocationNode2.mock = mock;
  function toString(node, type = "origin", includesTagPrefix = false) {
    const path = node.path ? node.path.join(PathSep) : "";
    let id;
    switch (type) {
      case "origin":
        id = node.namespace !== void 0 ? `${node.namespace}${NamespacePathSep}${path}` : path;
        break;
      case "full":
        id = `${node.namespace || DefaultNamespace}${NamespacePathSep}${path}`;
        break;
      case "short":
        id = node.namespace && node.namespace !== DefaultNamespace ? `${node.namespace}${NamespacePathSep}${path}` : path;
        break;
    }
    return includesTagPrefix && node.isTag ? `${TagPrefix}${id}` : id;
  }
  ResourceLocationNode2.toString = toString;
})(ResourceLocationNode || (ResourceLocationNode = {}));

// vendor/Spyglass/packages/core/lib/node/Sequence.js
var SequenceUtilDiscriminator = /* @__PURE__ */ Symbol("SequenceUtilDiscriminator");
var SequenceUtil;
(function(SequenceUtil2) {
  function is(obj) {
    return !!obj && obj[SequenceUtilDiscriminator];
  }
  SequenceUtil2.is = is;
})(SequenceUtil || (SequenceUtil = {}));

// vendor/Spyglass/packages/core/lib/node/StringNode.js
var EscapeChar;
(function(EscapeChar2) {
  function is(expected, c) {
    return expected ? expected.includes(c) : false;
  }
  EscapeChar2.is = is;
})(EscapeChar || (EscapeChar = {}));
var EscapeTable = /* @__PURE__ */ new Map([
  ['"', '"'],
  ["'", "'"],
  ["\\", "\\"],
  ["b", "\b"],
  ["f", "\f"],
  ["n", "\n"],
  ["r", "\r"],
  ["s", " "],
  ["t", "	"]
]);
var StringBaseNode;
(function(StringBaseNode2) {
  function is(obj) {
    return Array.isArray(obj?.valueMap) && typeof obj?.options === "object";
  }
  StringBaseNode2.is = is;
})(StringBaseNode || (StringBaseNode = {}));
var StringNode;
(function(StringNode2) {
  function is(obj) {
    return obj?.type === "string";
  }
  StringNode2.is = is;
  function mock(range, options) {
    range = Range.get(range);
    return {
      type: "string",
      range,
      options,
      value: "",
      valueMap: [{ inner: Range.create(0), outer: Range.create(range.start) }]
    };
  }
  StringNode2.mock = mock;
})(StringNode || (StringNode = {}));

// vendor/Spyglass/packages/core/lib/node/SymbolNode.js
var SymbolNode;
(function(SymbolNode2) {
  function is(obj) {
    return obj?.type === "symbol";
  }
  SymbolNode2.is = is;
  function mock(range, options) {
    return { type: "symbol", range: Range.get(range), options, value: "" };
  }
  SymbolNode2.mock = mock;
})(SymbolNode || (SymbolNode = {}));

// vendor/Spyglass/packages/locales/lib/index.js
init_en();

// import("./locales/**/*.json") in vendor/Spyglass/packages/locales/lib/index.js
var globImport_locales_json = __glob({
  "./locales/de.json": () => Promise.resolve().then(() => (init_de(), de_exports)),
  "./locales/en.json": () => Promise.resolve().then(() => (init_en(), en_exports)),
  "./locales/es.json": () => Promise.resolve().then(() => (init_es(), es_exports)),
  "./locales/fr.json": () => Promise.resolve().then(() => (init_fr(), fr_exports)),
  "./locales/it.json": () => Promise.resolve().then(() => (init_it(), it_exports)),
  "./locales/ja.json": () => Promise.resolve().then(() => (init_ja(), ja_exports)),
  "./locales/pt-br.json": () => Promise.resolve().then(() => (init_pt_br(), pt_br_exports)),
  "./locales/zh-cn.json": () => Promise.resolve().then(() => (init_zh_cn(), zh_cn_exports)),
  "./locales/zh-tw.json": () => Promise.resolve().then(() => (init_zh_tw(), zh_tw_exports))
});

// vendor/Spyglass/packages/locales/lib/index.js
var Locales = { en: en_default };
var language = "en";
function localize(key, ...params) {
  const value = Locales[language][key] ?? Locales["en"][key];
  return _resolveLocalePlaceholders(value, params) ?? key;
}
function localeQuote(content) {
  return localize("punc.quote", content);
}
function _resolveLocalePlaceholders(val, params) {
  return val?.replace(/%\d+%/g, (match) => {
    const index = parseInt(match.slice(1, -1));
    let param = params[index];
    if (typeof param !== "string" && param?.[Symbol.iterator]) {
      param = arrayToMessage(param);
    }
    return `${param ?? match}`;
  });
}
function arrayToMessage(param, quoted = true, conjunction = "or") {
  const getPart = (str) => quoted ? localeQuote(str) : str;
  const arr = (typeof param === "string" ? [param] : Array.from(param)).map(getPart);
  switch (arr.length) {
    case 0:
      return localize("nothing");
    case 1:
      return arr[0];
    case 2:
      return arr[0] + localize(`conjunction.${conjunction}_2`) + arr[1];
    default:
      return `${arr.slice(0, -1).join(localize(`conjunction.${conjunction}_3+_1`))}${localize(`conjunction.${conjunction}_3+_2`)}${arr[arr.length - 1]}`;
  }
}

// vendor/Spyglass/packages/core/lib/parser/literal.js
function literal(...param) {
  const options = getOptions(param);
  return (src, ctx) => {
    const ans = { type: "literal", range: Range.create(src), options, value: "" };
    for (const expected of options.pool) {
      if (src.trySkip(expected)) {
        ans.value = expected;
        ans.range.end = src.cursor;
        return ans;
      }
    }
    ctx.err.report(localize("expected", options.pool), ans);
    return ans;
  };
}
function getOptions(param) {
  let ans;
  if (typeof param[0] === "object") {
    ans = param[0];
  } else {
    ans = { pool: param };
  }
  ans.pool = ans.pool.sort((a, b) => b.length - a.length);
  return ans;
}

// vendor/Spyglass/packages/core/lib/symbol/Symbol.js
var import_rfdc2 = __toESM(require_rfdc(), 1);
var McdocCategories = Object.freeze(["mcdoc", "mcdoc/dispatcher"]);
var RegistryCategories = Object.freeze([
  "activity",
  "armor_material",
  // Removed
  "attribute",
  "attribute_type",
  "block",
  "block_entity_type",
  "block_predicate_type",
  "block_type",
  // Removed
  "chunk_status",
  "command_argument_type",
  "consume_effect_type",
  "creative_mode_tab",
  "custom_stat",
  "data_component_predicate_type",
  "data_component_type",
  "debug_subscription",
  "decorated_pot_pattern",
  // Removed as registry
  "decorated_pot_patterns",
  // Removed
  "dialog_action_type",
  "dialog_body_type",
  "dialog_type",
  "enchantment_effect_component_type",
  "enchantment_entity_effect_type",
  "enchantment_level_based_value_type",
  "enchantment_location_based_effect_type",
  "enchantment_provider_type",
  "enchantment_value_effect_type",
  "entity_sub_predicate_type",
  "entity_type",
  "environment_attribute",
  "float_provider_type",
  "fluid",
  "game_event",
  "game_rule",
  "height_provider_type",
  "incoming_rpc_methods",
  "input_control_type",
  "instrument",
  "int_provider_type",
  "item",
  "item_sub_predicate_type",
  // Removed
  "loot_condition_type",
  "loot_function_type",
  "loot_nbt_provider_type",
  "loot_number_provider_type",
  "loot_pool_entry_type",
  "loot_score_provider_type",
  "map_decoration_type",
  "memory_module_type",
  "menu",
  "mob_effect",
  "motive",
  // Removed
  "number_format_type",
  "outgoing_rpc_methods",
  "particle_type",
  "permission_check_type",
  "permission_type",
  "point_of_interest_type",
  "pos_rule_test",
  "position_source_type",
  "potion",
  "recipe_book_category",
  "recipe_display",
  "recipe_serializer",
  "recipe_type",
  "rule_block_entity_modifier",
  "rule_test",
  "schedule",
  // Removed
  "sensor_type",
  "slot_display",
  "slot_source_type",
  "sound_event",
  "spawn_condition_type",
  "stat_type",
  "test_environment_definition_type",
  "test_function",
  "test_instance_type",
  "trigger_type",
  "ticket_type",
  "villager_profession",
  "villager_type",
  "worldgen/biome_source",
  "worldgen/block_placer_type",
  // Removed
  "worldgen/block_state_provider_type",
  "worldgen/carver",
  // Removed as registry
  "worldgen/carver_type",
  "worldgen/chunk_generator",
  "worldgen/decorator",
  // Removed
  "worldgen/density_function_type",
  "worldgen/feature",
  // Removed as registry
  "worldgen/feature_size_type",
  "worldgen/feature_type",
  "worldgen/foliage_placer_type",
  "worldgen/material_condition",
  // Removed as registry
  "worldgen/material_condition_type",
  "worldgen/material_rule",
  // Removed as registry
  "worldgen/material_rule_type",
  "worldgen/placement_modifier_type",
  "worldgen/pool_alias_binding",
  "worldgen/root_placer_type",
  "worldgen/structure_feature",
  // Removed
  "worldgen/structure_piece",
  "worldgen/structure_placement",
  "worldgen/structure_pool_element",
  "worldgen/structure_processor",
  "worldgen/structure_type",
  "worldgen/surface_builder",
  // Removed
  "worldgen/tree_decorator_type",
  "worldgen/trunk_placer_type"
]);
var NormalFileCategories = Object.freeze([
  "advancement",
  "banner_pattern",
  "cat_sound_variant",
  "cat_variant",
  "chat_type",
  "chicken_sound_variant",
  "chicken_variant",
  "cow_sound_variant",
  "cow_variant",
  "damage_type",
  "decorated_pot_pattern",
  "dialog",
  "dimension",
  "dimension_type",
  "enchantment",
  "enchantment_provider",
  "frog_variant",
  "function",
  "instrument",
  "item_modifier",
  "jukebox_song",
  "loot_table",
  "number_provider",
  "painting_variant",
  "pig_sound_variant",
  "pig_variant",
  "predicate",
  "recipe",
  "slot_source",
  "structure",
  "sulfur_cube_archetype",
  "test_environment",
  "test_instance",
  "timeline",
  "trade_set",
  "trial_spawner",
  "trim_material",
  "trim_pattern",
  "villager_trade",
  "wolf_sound_variant",
  "wolf_variant",
  "world_clock",
  "zombie_nautilus_variant"
]);
var WorldgenFileCategories = Object.freeze([
  "worldgen/biome",
  "worldgen/carver",
  "worldgen/configured_carver",
  // Removed
  "worldgen/configured_feature",
  // Removed
  "worldgen/configured_structure_feature",
  // Removed
  "worldgen/configured_surface_builder",
  // Removed
  "worldgen/density_function",
  "worldgen/feature",
  "worldgen/flat_level_generator_preset",
  "worldgen/material_condition",
  "worldgen/material_rule",
  "worldgen/multi_noise_biome_source_parameter_list",
  "worldgen/noise",
  "worldgen/noise_settings",
  "worldgen/placed_feature",
  "worldgen/processor_list",
  "worldgen/structure",
  "worldgen/structure_set",
  "worldgen/template_pool",
  "worldgen/world_preset"
]);
var TaggableResourceLocationCategories = Object.freeze([...NormalFileCategories, ...RegistryCategories, ...WorldgenFileCategories]);
var TaggableResourceLocationCategory;
(function(TaggableResourceLocationCategory2) {
  function is(category) {
    return TaggableResourceLocationCategories.includes(category);
  }
  TaggableResourceLocationCategory2.is = is;
})(TaggableResourceLocationCategory || (TaggableResourceLocationCategory = {}));
var TagFileCategories = Object.freeze(TaggableResourceLocationCategories.map((key) => `tag/${key}`));
var DataFileCategories = Object.freeze([...NormalFileCategories, ...TagFileCategories, ...WorldgenFileCategories]);
var DataMiscCategories = Object.freeze([
  "attribute_modifier",
  "bossbar",
  "jigsaw_block_name",
  "random_sequence",
  "storage",
  "stopwatch"
]);
var DatapackCategories = Object.freeze([
  "attribute_modifier_uuid",
  "objective",
  "player_uuid",
  "score_holder",
  "tag",
  "team",
  ...DataFileCategories,
  ...DataMiscCategories
]);
var AssetsFileCategories = Object.freeze([
  "atlas",
  "block_definition",
  // blockstates
  "equipment",
  "font",
  "font/ttf",
  "font/otf",
  "font/unihex",
  "gpu_warnlist",
  "item_definition",
  // items
  "lang",
  "lang/deprecated",
  "model",
  "particle",
  "post_effect",
  "regional_compliancies",
  "shader",
  "shader/fragment",
  "shader/vertex",
  "sound",
  "sounds",
  // sounds.json
  "texture",
  "texture_meta",
  // *.png.mcmeta
  "waypoint_style"
]);
var AssetsMiscCategories = Object.freeze([
  "texture_slot",
  "shader_target",
  "translation_key"
]);
var ResourcepackCategories = Object.freeze([
  ...AssetsMiscCategories,
  ...AssetsFileCategories
]);
var FileCategories = Object.freeze([...DataFileCategories, ...AssetsFileCategories]);
var AllCategories = Object.freeze([
  ...DatapackCategories,
  ...ResourcepackCategories,
  ...McdocCategories,
  ...RegistryCategories
]);
var ResourceLocationCategories = Object.freeze([
  "mcdoc/dispatcher",
  ...DataMiscCategories,
  ...AssetsMiscCategories,
  ...FileCategories,
  ...RegistryCategories
]);
var ResourceLocationCategory;
(function(ResourceLocationCategory2) {
  function is(category) {
    return ResourceLocationCategories.includes(category);
  }
  ResourceLocationCategory2.is = is;
})(ResourceLocationCategory || (ResourceLocationCategory = {}));
var SymbolPath;
(function(SymbolPath2) {
  function fromSymbol(symbol5) {
    return symbol5 ? { category: symbol5.category, path: symbol5.path } : void 0;
  }
  SymbolPath2.fromSymbol = fromSymbol;
  function toString(path) {
    return JSON.stringify({ category: path.category, path: path.path });
  }
  SymbolPath2.toString = toString;
  function fromString(value) {
    return JSON.parse(value);
  }
  SymbolPath2.fromString = fromString;
})(SymbolPath || (SymbolPath = {}));
var SymbolUsageTypes = Object.freeze(["definition", "declaration", "implementation", "reference", "typeDefinition"]);
var SymbolUsageType;
(function(SymbolUsageType2) {
  function is(value) {
    return SymbolUsageTypes.includes(value);
  }
  SymbolUsageType2.is = is;
})(SymbolUsageType || (SymbolUsageType = {}));
var Symbol2;
(function(Symbol3) {
  function get(table, category, ...path) {
    if (isIterable(table)) {
      for (const t of table) {
        const result = get(t, category, ...path);
        if (result) {
          return result;
        }
      }
      return void 0;
    }
    return void 0;
  }
  Symbol3.get = get;
})(Symbol2 || (Symbol2 = {}));
var SymbolLocation;
(function(SymbolLocation2) {
  function create(doc, range, fullRange, contributor, additional) {
    return {
      ...Location.create(doc, range),
      ...fullRange ? { fullRange: Range.get(fullRange), fullPosRange: PositionRange.from(fullRange, doc) } : {},
      ...contributor ? { contributor } : {},
      ...additional ? additional : {}
    };
  }
  SymbolLocation2.create = create;
})(SymbolLocation || (SymbolLocation = {}));
var SymbolTable;
(function(SymbolTable2) {
  function link(table) {
    const linkSymbol = (symbol5, parentMap, parentSymbol, category, path) => {
      symbol5.category = category;
      symbol5.identifier = path[path.length - 1];
      symbol5.path = path;
      symbol5.parentMap = parentMap;
      if (parentSymbol) {
        symbol5.parentSymbol = parentSymbol;
      }
      if (symbol5.members) {
        linkSymbolMap(symbol5.members, symbol5, category, path);
      }
    };
    const linkSymbolMap = (map2, parentSymbol, category, path) => {
      for (const [identifier, childSymbol] of Object.entries(map2)) {
        linkSymbol(childSymbol, map2, parentSymbol, category, [...path, identifier]);
      }
    };
    const ans = (0, import_rfdc2.default)()(table);
    for (const [category, map2] of Object.entries(ans)) {
      linkSymbolMap(map2, void 0, category, []);
    }
    return ans;
  }
  SymbolTable2.link = link;
  function unlink(table) {
    const unlinkSymbol = (symbol5) => {
      delete symbol5.category;
      delete symbol5.identifier;
      delete symbol5.parentMap;
      delete symbol5.parentSymbol;
      delete symbol5.path;
      if (symbol5.members) {
        unlinkSymbolMap(symbol5.members);
      }
    };
    const unlinkSymbolMap = (map2) => {
      for (const childSymbol of Object.values(map2)) {
        unlinkSymbol(childSymbol);
      }
    };
    const ans = (0, import_rfdc2.default)({ circles: true })(table);
    for (const map2 of Object.values(ans)) {
      unlinkSymbolMap(map2);
    }
    return ans;
  }
  SymbolTable2.unlink = unlink;
  function serialize(table) {
    return JSON.stringify(unlink(table), bigintJsonLosslessReplacer);
  }
  SymbolTable2.serialize = serialize;
  function deserialize(json) {
    return link(JSON.parse(json, bigintJsonLosslessReviver));
  }
  SymbolTable2.deserialize = deserialize;
})(SymbolTable || (SymbolTable = {}));

// vendor/Spyglass/node_modules/.pnpm/vscode-languageserver-textdocument@1.0.12/node_modules/vscode-languageserver-textdocument/lib/esm/main.js
var FullTextDocument = class _FullTextDocument {
  constructor(uri, languageId, version, content) {
    this._uri = uri;
    this._languageId = languageId;
    this._version = version;
    this._content = content;
    this._lineOffsets = void 0;
  }
  get uri() {
    return this._uri;
  }
  get languageId() {
    return this._languageId;
  }
  get version() {
    return this._version;
  }
  getText(range) {
    if (range) {
      const start = this.offsetAt(range.start);
      const end = this.offsetAt(range.end);
      return this._content.substring(start, end);
    }
    return this._content;
  }
  update(changes, version) {
    for (const change of changes) {
      if (_FullTextDocument.isIncremental(change)) {
        const range = getWellformedRange(change.range);
        const startOffset = this.offsetAt(range.start);
        const endOffset = this.offsetAt(range.end);
        this._content = this._content.substring(0, startOffset) + change.text + this._content.substring(endOffset, this._content.length);
        const startLine = Math.max(range.start.line, 0);
        const endLine = Math.max(range.end.line, 0);
        let lineOffsets = this._lineOffsets;
        const addedLineOffsets = computeLineOffsets(change.text, false, startOffset);
        if (endLine - startLine === addedLineOffsets.length) {
          for (let i = 0, len = addedLineOffsets.length; i < len; i++) {
            lineOffsets[i + startLine + 1] = addedLineOffsets[i];
          }
        } else {
          if (addedLineOffsets.length < 1e4) {
            lineOffsets.splice(startLine + 1, endLine - startLine, ...addedLineOffsets);
          } else {
            this._lineOffsets = lineOffsets = lineOffsets.slice(0, startLine + 1).concat(addedLineOffsets, lineOffsets.slice(endLine + 1));
          }
        }
        const diff = change.text.length - (endOffset - startOffset);
        if (diff !== 0) {
          for (let i = startLine + 1 + addedLineOffsets.length, len = lineOffsets.length; i < len; i++) {
            lineOffsets[i] = lineOffsets[i] + diff;
          }
        }
      } else if (_FullTextDocument.isFull(change)) {
        this._content = change.text;
        this._lineOffsets = void 0;
      } else {
        throw new Error("Unknown change event received");
      }
    }
    this._version = version;
  }
  getLineOffsets() {
    if (this._lineOffsets === void 0) {
      this._lineOffsets = computeLineOffsets(this._content, true);
    }
    return this._lineOffsets;
  }
  positionAt(offset) {
    offset = Math.max(Math.min(offset, this._content.length), 0);
    const lineOffsets = this.getLineOffsets();
    let low = 0, high = lineOffsets.length;
    if (high === 0) {
      return { line: 0, character: offset };
    }
    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      if (lineOffsets[mid] > offset) {
        high = mid;
      } else {
        low = mid + 1;
      }
    }
    const line = low - 1;
    offset = this.ensureBeforeEOL(offset, lineOffsets[line]);
    return { line, character: offset - lineOffsets[line] };
  }
  offsetAt(position) {
    const lineOffsets = this.getLineOffsets();
    if (position.line >= lineOffsets.length) {
      return this._content.length;
    } else if (position.line < 0) {
      return 0;
    }
    const lineOffset = lineOffsets[position.line];
    if (position.character <= 0) {
      return lineOffset;
    }
    const nextLineOffset = position.line + 1 < lineOffsets.length ? lineOffsets[position.line + 1] : this._content.length;
    const offset = Math.min(lineOffset + position.character, nextLineOffset);
    return this.ensureBeforeEOL(offset, lineOffset);
  }
  ensureBeforeEOL(offset, lineOffset) {
    while (offset > lineOffset && isEOL(this._content.charCodeAt(offset - 1))) {
      offset--;
    }
    return offset;
  }
  get lineCount() {
    return this.getLineOffsets().length;
  }
  static isIncremental(event) {
    const candidate = event;
    return candidate !== void 0 && candidate !== null && typeof candidate.text === "string" && candidate.range !== void 0 && (candidate.rangeLength === void 0 || typeof candidate.rangeLength === "number");
  }
  static isFull(event) {
    const candidate = event;
    return candidate !== void 0 && candidate !== null && typeof candidate.text === "string" && candidate.range === void 0 && candidate.rangeLength === void 0;
  }
};
var TextDocument;
(function(TextDocument2) {
  function create(uri, languageId, version, content) {
    return new FullTextDocument(uri, languageId, version, content);
  }
  TextDocument2.create = create;
  function update(document, changes, version) {
    if (document instanceof FullTextDocument) {
      document.update(changes, version);
      return document;
    } else {
      throw new Error("TextDocument.update: document must be created by TextDocument.create");
    }
  }
  TextDocument2.update = update;
  function applyEdits(document, edits) {
    const text = document.getText();
    const sortedEdits = mergeSort(edits.map(getWellformedEdit), (a, b) => {
      const diff = a.range.start.line - b.range.start.line;
      if (diff === 0) {
        return a.range.start.character - b.range.start.character;
      }
      return diff;
    });
    let lastModifiedOffset = 0;
    const spans = [];
    for (const e of sortedEdits) {
      const startOffset = document.offsetAt(e.range.start);
      if (startOffset < lastModifiedOffset) {
        throw new Error("Overlapping edit");
      } else if (startOffset > lastModifiedOffset) {
        spans.push(text.substring(lastModifiedOffset, startOffset));
      }
      if (e.newText.length) {
        spans.push(e.newText);
      }
      lastModifiedOffset = document.offsetAt(e.range.end);
    }
    spans.push(text.substr(lastModifiedOffset));
    return spans.join("");
  }
  TextDocument2.applyEdits = applyEdits;
})(TextDocument || (TextDocument = {}));
function mergeSort(data, compare) {
  if (data.length <= 1) {
    return data;
  }
  const p = data.length / 2 | 0;
  const left = data.slice(0, p);
  const right = data.slice(p);
  mergeSort(left, compare);
  mergeSort(right, compare);
  let leftIdx = 0;
  let rightIdx = 0;
  let i = 0;
  while (leftIdx < left.length && rightIdx < right.length) {
    const ret = compare(left[leftIdx], right[rightIdx]);
    if (ret <= 0) {
      data[i++] = left[leftIdx++];
    } else {
      data[i++] = right[rightIdx++];
    }
  }
  while (leftIdx < left.length) {
    data[i++] = left[leftIdx++];
  }
  while (rightIdx < right.length) {
    data[i++] = right[rightIdx++];
  }
  return data;
}
function computeLineOffsets(text, isAtLineStart, textOffset = 0) {
  const result = isAtLineStart ? [textOffset] : [];
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    if (isEOL(ch)) {
      if (ch === 13 && i + 1 < text.length && text.charCodeAt(i + 1) === 10) {
        i++;
      }
      result.push(textOffset + i + 1);
    }
  }
  return result;
}
function isEOL(char) {
  return char === 13 || char === 10;
}
function getWellformedRange(range) {
  const start = range.start;
  const end = range.end;
  if (start.line > end.line || start.line === end.line && start.character > end.character) {
    return { start: end, end: start };
  }
  return range;
}
function getWellformedEdit(textEdit) {
  const range = getWellformedRange(textEdit.range);
  if (range !== textEdit.range) {
    return { newText: textEdit.newText, range };
  }
  return textEdit;
}

// vendor/Spyglass/packages/core/lib/symbol/SymbolUtil.js
var __decorate = function(decorators, target, key, desc) {
  var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var SymbolUtil = class _SymbolUtil extends EventDispatcher {
  #global;
  #trimmableSymbols = /* @__PURE__ */ new Set();
  #cache = /* @__PURE__ */ Object.create(null);
  #currentContributor;
  /**
   * @internal
   */
  _delayedOps = [];
  /**
   * @internal
   */
  _inDelayMode;
  get global() {
    return this.#global;
  }
  constructor(global, _currentContributor, _inDelayMode = false) {
    super();
    this.#global = global;
    this.#currentContributor = _currentContributor;
    this._inDelayMode = _inDelayMode;
    this.on("symbolCreated", ({ symbol: symbol5 }) => {
      this.#trimmableSymbols.add(SymbolPath.toString(symbol5));
    }).on("symbolRemoved", ({ symbol: symbol5 }) => {
      this.#trimmableSymbols.delete(SymbolPath.toString(symbol5));
    }).on("symbolLocationCreated", ({ symbol: symbol5, location }) => {
      const cache = this.#cache[location.contributor ?? "undefined"] ??= /* @__PURE__ */ Object.create(null);
      const fileSymbols = cache[location.uri] ??= /* @__PURE__ */ new Set();
      const path = SymbolPath.toString(symbol5);
      fileSymbols.add(path);
      this.#trimmableSymbols.delete(path);
    }).on("symbolLocationRemoved", ({ symbol: symbol5 }) => {
      const path = SymbolPath.toString(symbol5);
      this.#trimmableSymbols.add(path);
    });
  }
  /**
   * Build the internal cache of the SymbolUtil according to the current global symbol table.
   */
  buildCache() {
    _SymbolUtil.forEachSymbol(this.global, (symbol5) => {
      this.emit("symbolCreated", { symbol: symbol5 });
      _SymbolUtil.forEachLocationOfSymbol(symbol5, ({ type, location }) => {
        this.emit("symbolLocationCreated", { symbol: symbol5, type, location });
      });
    });
  }
  /**
   * @returns A clone of this SymbolUtil that is in delay mode: changes to the symbol table happened in the clone will
   * not take effect until the {@link SymbolUtil.applyDelayedEdits} method is called on that clone.
   *
   * The clone shares the same reference of the global symbol table and symbol stacks, meaning that after
   * `applyDelayedEdits` is called, the original SymbolUtil will also be modified.
   */
  clone() {
    return new _SymbolUtil(this.#global, this.#currentContributor, true);
  }
  /**
   * Apply edits done during the delay mode.
   */
  applyDelayedEdits() {
    this._delayedOps.forEach((f) => f());
    this._delayedOps = [];
    this._inDelayMode = false;
  }
  contributeAs(contributor, fn) {
    const originalValue = this.#currentContributor;
    this.#currentContributor = contributor;
    try {
      fn();
    } finally {
      this.#currentContributor = originalValue;
    }
    return this;
  }
  async contributeAsAsync(contributor, fn) {
    const originalValue = this.#currentContributor;
    this.#currentContributor = contributor;
    try {
      await fn();
    } finally {
      this.#currentContributor = originalValue;
    }
    return this;
  }
  /**
   * @param
   * 	- `contributor` - clear symbol locations contributed by this contributor. Pass in `undefined`
   * 	to select all symbol locations that don't have a contributor.
   * 	- `uri` - clear symbol locations associated with this URI.
   * 	- `predicate` - clear symbol locations matching this predicate
   */
  clear({ uri, contributor, predicate = () => true }) {
    const getCaches = () => {
      if (contributor) {
        return this.#cache[contributor] ? [this.#cache[contributor]] : [];
      } else {
        return Object.values(this.#cache);
      }
    };
    const getPaths = () => {
      const caches = getCaches();
      const sets = uri ? caches.map((cache) => cache[uri] ?? /* @__PURE__ */ new Set()) : caches.map((cache) => Object.values(cache)).flat();
      return sets.map((s) => [...s]).flat().map(SymbolPath.fromString);
    };
    const getTables = () => {
      return uri ? [this.#global] : [this.#global];
    };
    const paths = getPaths();
    const tables = getTables();
    for (const table of tables) {
      for (const path of paths) {
        const { symbol: symbol5 } = _SymbolUtil.lookupTable(table, path.category, path.path);
        if (!symbol5) {
          continue;
        }
        this.removeLocationsFromSymbol(symbol5, (data) => (!uri || data.location.uri === uri) && (!contributor || data.location.contributor === contributor) && predicate(data));
      }
      this.trim(table);
    }
  }
  lookup(category, path, node) {
    while (node) {
      if (node.locals) {
        const result = _SymbolUtil.lookupTable(node.locals, category, path);
        if (result.symbol) {
          return result;
        }
      }
      node = node.parent;
    }
    return _SymbolUtil.lookupTable(this.global, category, path);
  }
  query(doc, category, ...path) {
    const uri = _SymbolUtil.toUri(doc);
    const { parentSymbol, parentMap, symbol: symbol5 } = this.lookup(category, path, isDocAndNode(doc) ? doc.node : void 0);
    const visible = symbol5 ? _SymbolUtil.isVisible(symbol5, uri) : true;
    return new SymbolQuery({
      category,
      doc,
      contributor: this.#currentContributor,
      map: visible ? parentMap : void 0,
      parentSymbol,
      path,
      symbol: visible ? symbol5 : void 0,
      util: this
    });
  }
  getVisibleSymbols(category, uri) {
    const map2 = this.lookup(category, [], void 0).parentMap ?? void 0;
    return _SymbolUtil.filterVisibleSymbols(uri, map2);
  }
  /**
   * @returns A superset of the symbols that have contributed a location to `uri`. Entries are
   * added to the internal reverse cache when a symbol location is created (including via
   * {@link SymbolUtil.buildCache}), but they are intentionally never removed when the location
   * is removed. Callers are responsible for re-verifying that a returned symbol still has a
   * relevant location at `uri` before using it. Symbols that no longer exist in the global
   * symbol table are filtered out.
   */
  getSymbolCandidatesAtUri(uri) {
    const pathStrings = /* @__PURE__ */ new Set();
    for (const cache of Object.values(this.#cache)) {
      for (const pathString of cache[uri] ?? []) {
        pathStrings.add(pathString);
      }
    }
    const ans = [];
    for (const pathString of pathStrings) {
      const path = SymbolPath.fromString(pathString);
      const { symbol: symbol5 } = _SymbolUtil.lookupTable(this.#global, path.category, path.path);
      if (symbol5) {
        ans.push(symbol5);
      }
    }
    return ans;
  }
  static toUri(uri) {
    if (typeof uri === "string") {
      return uri;
    }
    if (isDocAndNode(uri)) {
      return uri.doc.uri;
    }
    return uri.uri;
  }
  /**
   * @see {@link SymbolUtil.trimMap}
   */
  trim(table) {
    const trimSymbol = (symbol5) => {
      if (!symbol5) {
        return;
      }
      if (_SymbolUtil.isTrimmable(symbol5)) {
        delete symbol5.parentMap[symbol5.identifier];
        this.emit("symbolRemoved", { symbol: symbol5 });
        trimSymbol(symbol5.parentSymbol);
      }
    };
    for (const pathString of this.#trimmableSymbols) {
      const path = SymbolPath.fromString(pathString);
      const { symbol: symbol5 } = _SymbolUtil.lookupTable(table, path.category, path.path);
      trimSymbol(symbol5);
    }
  }
  removeLocationsFromSymbol(symbol5, predicate) {
    for (const type of SymbolUsageTypes) {
      if (!symbol5[type]) {
        continue;
      }
      symbol5[type] = symbol5[type].reduce((result, location) => {
        if (predicate({ location, symbol: symbol5, type })) {
          this.emit("symbolLocationRemoved", { symbol: symbol5, type, location });
        } else {
          result.push(location);
        }
        return result;
      }, []);
    }
  }
  enterMap(parentSymbol, map2, category, path, identifier, addition, doc, contributor) {
    let ans = map2[identifier];
    if (ans) {
      this.amendSymbol(ans, addition, doc, contributor);
    } else {
      ans = this.createSymbol(category, parentSymbol, map2, path, identifier, addition, doc, contributor);
    }
    this.emit("symbolAmended", { symbol: ans });
    return ans;
  }
  static lookupTable(table, category, path) {
    let parentMap = table[category];
    let parentSymbol;
    let symbol5;
    for (let i = 0; i < path.length; i++) {
      symbol5 = parentMap?.[path[i]];
      if (!symbol5) {
        if (i !== path.length - 1) {
          parentSymbol = void 0;
          parentMap = void 0;
        }
        break;
      }
      if (i === path.length - 1) {
        break;
      }
      parentSymbol = symbol5;
      parentMap = symbol5.members;
    }
    return { parentSymbol, parentMap, symbol: symbol5 };
  }
  static lookupTables(tables, category, path) {
    let parentMap;
    let parentSymbol;
    for (let i = tables.length - 1; i >= 0; i--) {
      const table = tables[i];
      const result = this.lookupTable(table, category, path);
      if (result.symbol) {
        return result;
      }
      if (!parentSymbol && !parentMap && (result.parentSymbol || result.parentMap)) {
        parentSymbol = result.parentSymbol;
        parentMap = result.parentMap;
      }
    }
    return { parentSymbol, parentMap, symbol: void 0 };
  }
  createSymbol(category, parentSymbol, parentMap, path, identifier, addition, doc, contributor) {
    const ans = parentMap[identifier] = {
      category,
      identifier,
      ...parentSymbol ? { parentSymbol } : {},
      parentMap,
      path,
      ...addition.data
    };
    this.emit("symbolCreated", { symbol: ans });
    this.amendSymbolUsage(ans, addition.usage, doc, contributor);
    return ans;
  }
  amendSymbol(symbol5, addition, doc, contributor) {
    this.amendSymbolMetadata(symbol5, addition.data);
    this.amendSymbolUsage(symbol5, addition.usage, doc, contributor);
  }
  amendSymbolMetadata(symbol5, addition) {
    if (addition) {
      if ("data" in addition) {
        symbol5.data = addition.data;
      }
      if ("desc" in addition) {
        symbol5.desc = addition.desc;
      }
      if (addition.relations && Object.keys(addition.relations).length) {
        symbol5.relations ??= {};
        for (const relationship of Object.keys(addition.relations)) {
          symbol5.relations[relationship] = addition.relations[relationship];
        }
      }
      if ("subcategory" in addition) {
        symbol5.subcategory = addition.subcategory;
      }
      if ("visibility" in addition) {
        const inGlobalTable = (v) => v === void 0 || v === 2 || v === 3;
        if (symbol5.visibility === addition.visibility || inGlobalTable(symbol5.visibility) && inGlobalTable(addition.visibility)) {
          symbol5.visibility = addition.visibility;
        } else {
          throw new Error(`Cannot change visibility from ${symbol5.visibility} to ${addition.visibility}: ${JSON.stringify(SymbolPath.fromSymbol(symbol5))}`);
        }
      }
      if (addition.visibilityRestriction?.length) {
        symbol5.visibilityRestriction = (symbol5.visibilityRestriction ?? []).concat(addition.visibilityRestriction);
      }
    }
  }
  amendSymbolUsage(symbol5, addition, doc, contributor) {
    if (addition) {
      const type = addition.type ?? "reference";
      const arr = symbol5[type] ??= [];
      const range = Range.get((SymbolAdditionUsageWithNode.is(addition) ? addition.node : addition.range) ?? 0);
      const location = SymbolLocation.create(doc, range, addition.fullRange, contributor, {
        accessType: addition.accessType,
        skipRenaming: addition.skipRenaming
      });
      if (!doc.uri.startsWith("file:")) {
        delete location.range;
        delete location.posRange;
        delete location.fullRange;
        delete location.fullPosRange;
      }
      arr.push(location);
      this.emit("symbolLocationCreated", { symbol: symbol5, type, location });
    }
  }
  /**
   * @returns The ultimate symbol being pointed by the passed-in `symbol`'s alias.
   */
  resolveAlias(symbol5) {
    return symbol5?.relations?.aliasOf ? this.resolveAlias(this.lookup(symbol5.relations.aliasOf.category, symbol5.relations.aliasOf.path).symbol) : symbol5;
  }
  static filterVisibleSymbols(uri, map2 = {}) {
    const ans = {};
    for (const [identifier, symbol5] of Object.entries(map2)) {
      if (_SymbolUtil.isVisible(symbol5, uri)) {
        ans[identifier] = symbol5;
      }
    }
    return ans;
  }
  static isTrimmable(symbol5) {
    return !Object.keys(symbol5.members ?? {}).length && !symbol5.declaration?.length && !symbol5.definition?.length && !symbol5.implementation?.length && !symbol5.reference?.length && !symbol5.typeDefinition?.length;
  }
  static isVisible(symbol5, _uri) {
    switch (symbol5.visibility) {
      case 3:
        return false;
      // FIXME: check with workspace root URIs.
      case 0:
      case 1:
      case 2:
      default:
        return true;
    }
  }
  /**
   * @returns If the symbol has declarations or definitions.
   */
  static isDeclared(symbol5) {
    return !!(symbol5?.declaration?.length || symbol5?.definition?.length);
  }
  /**
   * @returns If the symbol has definitions, or declarations and implementations.
   */
  static isDefined(symbol5) {
    return !!(symbol5?.definition?.length || symbol5?.definition?.length && symbol5?.implementation?.length);
  }
  /**
   * @returns If the symbol has implementations or definitions.
   */
  static isImplemented(symbol5) {
    return !!(symbol5?.implementation?.length || symbol5?.definition?.length);
  }
  /**
   * @returns If the symbol has references.
   */
  static isReferenced(symbol5) {
    return !!symbol5?.reference?.length;
  }
  /**
   * @returns If the symbol has type definitions.
   */
  static isTypeDefined(symbol5) {
    return !!symbol5?.typeDefinition?.length;
  }
  /**
   * @throws If the symbol does not have any declarations or definitions.
   */
  static getDeclaredLocation(symbol5) {
    return symbol5.declaration?.[0] ?? symbol5.definition?.[0] ?? (() => {
      throw new Error(`Cannot get declared location of ${JSON.stringify(SymbolPath.fromSymbol(symbol5))}`);
    })();
  }
  static forEachSymbolInMap(map2, fn) {
    for (const symbol5 of Object.values(map2)) {
      fn(symbol5);
      if (symbol5.members) {
        this.forEachSymbolInMap(symbol5.members, fn);
      }
    }
  }
  static forEachSymbol(table, fn) {
    for (const map2 of Object.values(table)) {
      this.forEachSymbolInMap(map2, fn);
    }
  }
  static forEachLocationOfSymbol(symbol5, fn) {
    for (const type of SymbolUsageTypes) {
      symbol5[type]?.forEach((location) => fn({ type, location }));
    }
  }
  static isVisibilityInGlobal(v) {
    return v === void 0 || v === 2 || v === 3;
  }
  static areVisibilitiesCompatible(v1, v2) {
    return this.isVisibilityInGlobal(v1) && this.isVisibilityInGlobal(v2) || v1 === 0 && v2 === 0 || v1 === 1 && v2 === 1;
  }
};
__decorate([
  DelayModeSupport()
], SymbolUtil.prototype, "clear", null);
__decorate([
  DelayModeSupport()
], SymbolUtil.prototype, "trim", null);
__decorate([
  DelayModeSupport()
], SymbolUtil.prototype, "removeLocationsFromSymbol", null);
var SymbolAdditionUsageWithRange;
(function(SymbolAdditionUsageWithRange2) {
  function is(usage) {
    return !!usage?.range;
  }
  SymbolAdditionUsageWithRange2.is = is;
})(SymbolAdditionUsageWithRange || (SymbolAdditionUsageWithRange = {}));
var SymbolAdditionUsageWithNode;
(function(SymbolAdditionUsageWithNode2) {
  function is(usage) {
    return !!usage?.node;
  }
  SymbolAdditionUsageWithNode2.is = is;
})(SymbolAdditionUsageWithNode || (SymbolAdditionUsageWithNode = {}));
var SymbolQuery = class _SymbolQuery {
  category;
  path;
  #doc;
  #node;
  /**
   * If only a string URI (instead of a {@link TextDocument}) is provided when constructing this class.
   *
   * If this is `true`, {@link SymbolAdditionUsageWithRange.range} is ignored and treated as `[0, 0)` when entering symbols through this class.
   */
  #createdWithUri;
  #currentContributor;
  #hasTriggeredIf = false;
  /**
   * The map where the queried symbol is stored. `undefined` if the map hasn't been created yet.
   */
  #map;
  #parentSymbol;
  /**
   * The queried symbol. `undefined` if the symbol hasn't been created yet.
   */
  #symbol;
  /**
   * The {@link SymbolUtil} where this query was created.
   */
  util;
  get symbol() {
    return this.#symbol;
  }
  get visibleMembers() {
    return SymbolUtil.filterVisibleSymbols(this.#doc.uri, this.path.length === 0 ? this.#map : this.#symbol?.members);
  }
  constructor({ category, contributor, doc, map: map2, parentSymbol, path, symbol: symbol5, util }) {
    this.category = category;
    this.path = path;
    if (typeof doc === "string") {
      doc = TextDocument.create(doc, "", 0, "");
      this.#createdWithUri = true;
    } else if (isDocAndNode(doc)) {
      this.#node = doc.node;
      doc = doc.doc;
    }
    this.#doc = doc;
    this.#currentContributor = contributor;
    this.#map = map2;
    this.#parentSymbol = parentSymbol;
    this.#symbol = symbol5;
    this.util = util;
  }
  heyGimmeDaSymbol() {
    return this.#symbol;
  }
  getData(predicate) {
    const data = this.#symbol?.data;
    return predicate(data) ? data : void 0;
  }
  with(fn) {
    fn(this);
    return this;
  }
  if(predicate, fn) {
    if (predicate.call(this, this.#symbol, this)) {
      fn.call(this, this.#symbol, this);
      this.#hasTriggeredIf = true;
    }
    return this;
  }
  /**
   * Calls `fn` if the queried symbol does not exist.
   */
  ifUnknown(fn) {
    return this.if((s) => s === void 0, fn);
  }
  /**
   * Calls `fn` if the queried symbol exists (i.e. has any of declarations/definitions/implementations/references/typeDefinitions).
   */
  ifKnown(fn) {
    return this.if((s) => s !== void 0, fn);
  }
  /**
   * Calls `fn` if the queried symbol has declarations or definitions.
   */
  ifDeclared(fn) {
    return this.if((s) => SymbolUtil.isDeclared(s), fn);
  }
  /**
   * Calls `fn` if the queried symbol has definitions, or both declarations and implementations.
   */
  ifDefined(fn) {
    return this.if(SymbolUtil.isDefined, fn);
  }
  /**
   * Calls `fn` if the queried symbol has implementations or definitions.
   */
  ifImplemented(fn) {
    return this.if(SymbolUtil.isImplemented, fn);
  }
  /**
   * Calls `fn` if the queried symbol has references.
   */
  ifReferenced(fn) {
    return this.if(SymbolUtil.isReferenced, fn);
  }
  /**
   * Calls `fn` if the queried symbol has type definitions.
   */
  ifTypeDefined(fn) {
    return this.if(SymbolUtil.isTypeDefined, fn);
  }
  /**
   * Calls `fn` if none of the former `if` conditions are met.
   */
  else(fn) {
    if (!this.#hasTriggeredIf) {
      fn.call(this, this.#symbol, this);
    }
    return this;
  }
  /**
   * Enters the queried symbol if none of the former `if` conditions are met.
   */
  elseEnter(symbol5) {
    return this.else(() => this.enter(symbol5));
  }
  /**
   * Resolves the queried symbol if it is an alias and if none of the former `if` conditions are met.
   *
   * @throws If the current symbol points to an non-existent symbol.
   */
  elseResolveAlias() {
    return this.else(() => this.resolveAlias());
  }
  _enter(addition) {
    const getAdditionVisibility = (addition2) => {
      return addition2.data?.visibility ?? this.symbol?.visibility ?? 2;
    };
    const getMap = (addition2) => {
      const additionVisibility = getAdditionVisibility(addition2);
      if (this.#map && SymbolUtil.areVisibilitiesCompatible(additionVisibility, this.#symbol?.visibility)) {
        return this.#map;
      }
      if (this.path.length > 1) {
        if (this.#parentSymbol) {
          if (!SymbolUtil.areVisibilitiesCompatible(additionVisibility, this.#parentSymbol.visibility)) {
            throw new Error(`Cannot enter member \u201C${this.getPath()}\u201D of ${SymbolFormatter.stringifyVisibility(additionVisibility)} visibility to parent of ${SymbolFormatter.stringifyVisibility(this.#parentSymbol.visibility)} visibility`);
          }
          return this.#parentSymbol.members ??= {};
        }
      } else {
        let table;
        if (SymbolUtil.isVisibilityInGlobal(additionVisibility)) {
          table = this.util.global;
        } else if (additionVisibility === 1) {
          if (!this.#node) {
            throw new Error(`Cannot enter \u201C${this.getPath()}\u201D with ${SymbolFormatter.stringifyVisibility(additionVisibility)} visibility as no node is supplied`);
          }
          let node = this.#node;
          while (node) {
            if (node.type === "file") {
              table = node.locals;
              break;
            }
            node = node.parent;
          }
          if (!table) {
            throw new Error(`Cannot enter \u201C${this.getPath()}\u201D with ${SymbolFormatter.stringifyVisibility(additionVisibility)} visibility as no file node is supplied`);
          }
        } else {
          if (!this.#node) {
            throw new Error(`Cannot enter \u201C${this.getPath()}\u201D with ${SymbolFormatter.stringifyVisibility(additionVisibility)} visibility as no node is supplied`);
          }
          let node = this.#node;
          while (node) {
            if (node.locals) {
              table = node.locals;
              break;
            }
            node = node.parent;
          }
          if (!table) {
            throw new Error(`Cannot enter \u201C${this.getPath()}\u201D with ${SymbolFormatter.stringifyVisibility(additionVisibility)} visibility as no node with locals is supplied`);
          }
        }
        return table[this.category] ??= {};
      }
      throw new Error(`Cannot create the symbol map for \u201C${this.getPath()}\u201D`);
    };
    if (this.#createdWithUri && SymbolAdditionUsageWithRange.is(addition.usage)) {
      addition.usage.range = Range.create(0, 0);
    }
    this.#map = getMap(addition);
    this.#symbol = this.util.enterMap(this.#parentSymbol, this.#map, this.category, this.path, this.path[this.path.length - 1], addition, this.#doc, this.#currentContributor);
    if (addition.usage?.node) {
      addition.usage.node.symbol = this.#symbol;
    }
  }
  /**
   * Enters the queried symbol.
   *
   * @throws If the parent of this symbol doesn't exist either.
   */
  enter(addition) {
    this._enter(addition);
    return this;
  }
  /**
   * Amends the queried symbol if the queried symbol exists (i.e. has any of declarations/definitions/implementations/references/typeDefinitions) and is visible at the current scope.
   *
   * This is equivalent to calling
   * ```typescript
   * query.ifKnown(function () {
   * 	this.enter(symbol)
   * })
   * ```
   *
   * Therefore, if the symbol is successfully amended, `elseX` methods afterwards will **not** be executed.
   */
  amend(symbol5) {
    return this.ifKnown(() => this.enter(symbol5));
  }
  /**
   * Resolves this symbol if it exists and is an alias.
   *
   * @throws If the current symbol points to an non-existent symbol. The state of this object will not be changed
   * after the error is thrown.
   */
  resolveAlias() {
    if (this.#symbol) {
      const result = this.util.resolveAlias(this.#symbol);
      if (!result) {
        throw new Error("The current symbol points to an non-existent symbol.");
      }
      this.#symbol = result;
      this.#map = result.parentMap;
      this.#parentSymbol = result.parentSymbol;
      this.path = result.path;
    }
    return this;
  }
  member() {
    let doc, identifier, fn;
    if (arguments.length === 2) {
      doc = this.#createdWithUri ? this.#doc.uri : this.#doc;
      identifier = arguments[0];
      fn = arguments[1];
    } else {
      doc = arguments[0];
      identifier = arguments[1];
      fn = arguments[2];
    }
    if (this.#symbol === void 0) {
      throw new Error(`Tried to query member symbol \u201C${identifier}\u201D from an undefined symbol (path \u201C${this.path.join(".")}\u201D)`);
    }
    const memberDoc = typeof doc === "string" && doc === this.#doc.uri && !this.#createdWithUri ? this.#doc : doc;
    const memberMap = this.#symbol.members;
    const memberSymbol = memberMap?.[identifier];
    const memberQueryResult = new _SymbolQuery({
      category: this.category,
      doc: memberDoc,
      contributor: this.#currentContributor,
      map: memberMap,
      parentSymbol: this.#symbol,
      path: [...this.path, identifier],
      symbol: memberSymbol,
      util: this.util
    });
    fn(memberQueryResult);
    return this;
  }
  /**
   * Do something with this query on each value in a given iterable. The query itself will be included
   * in the callback function as the second parameter.
   */
  onEach(values, fn) {
    for (const value of values) {
      fn.call(this, value, this);
    }
    return this;
  }
  forEachMember(fn) {
    return this.onEach(Object.keys(this.visibleMembers), (identifier) => this.member(identifier, (query) => fn(identifier, query)));
  }
  getPath() {
    return `${this.category}.${this.path.join("/")}`;
  }
};
__decorate([
  DelayModeSupport((self) => self.util)
], SymbolQuery.prototype, "_enter", null);
var SymbolFormatter;
(function(SymbolFormatter2) {
  const IndentChar = "+ ";
  function assertEqual(a, b) {
    if (a !== b) {
      throw new Error(`Assertion error: ${a} !== ${b}`);
    }
  }
  function stringifySymbolStack(stack) {
    return stack.map((table) => stringifySymbolTable(table)).join("\n------------\n");
  }
  SymbolFormatter2.stringifySymbolStack = stringifySymbolStack;
  function stringifySymbolTable(table, indent = "") {
    const ans = [];
    for (const category of Object.keys(table)) {
      const map2 = table[category];
      ans.push([category, stringifySymbolMap(map2, `${indent}${IndentChar}`)]);
    }
    return ans.map((v) => `CATEGORY ${v[0]}
${v[1]}`).join(`
${indent}------------
`) || "EMPTY TABLE";
  }
  SymbolFormatter2.stringifySymbolTable = stringifySymbolTable;
  function stringifySymbolMap(map2, indent = "") {
    if (!map2) {
      return "undefined";
    }
    const ans = [];
    for (const identifier of Object.keys(map2)) {
      const symbol5 = map2[identifier];
      assertEqual(identifier, symbol5.identifier);
      ans.push(stringifySymbol(symbol5, indent));
    }
    return ans.join(`
${indent}------------
`);
  }
  SymbolFormatter2.stringifySymbolMap = stringifySymbolMap;
  function stringifySymbol(symbol5, indent = "") {
    if (!symbol5) {
      return "undefined";
    }
    const ans = [];
    assertEqual(symbol5.path[symbol5.path.length - 1], symbol5.identifier);
    ans.push(`SYMBOL ${symbol5.path.join(".")} {${symbol5.category}${symbol5.subcategory ? ` (${symbol5.subcategory})` : ""}} [${stringifyVisibility(symbol5.visibility, symbol5.visibilityRestriction)}]`);
    if (symbol5.data) {
      ans.push(`${IndentChar}data: ${JSON.stringify(symbol5.data, bigintJsonNumberReplacer)}`);
    }
    if (symbol5.desc) {
      ans.push(`${IndentChar}description: ${symbol5.desc}`);
    }
    for (const type of SymbolUsageTypes) {
      if (symbol5[type]) {
        ans.push(`${IndentChar}${type}:
${symbol5[type].map((v) => `${indent}${IndentChar.repeat(2)}${JSON.stringify(v)}`).join(`
${indent}${IndentChar.repeat(2)}------------
`)}`);
      }
    }
    if (symbol5.relations) {
      ans.push(`${IndentChar}relations: ${JSON.stringify(symbol5.relations)}`);
    }
    if (symbol5.members) {
      ans.push(`${IndentChar}members:
${stringifySymbolMap(symbol5.members, `${indent}${IndentChar.repeat(2)}`)}`);
    }
    return ans.map((v) => `${indent}${v}`).join("\n");
  }
  SymbolFormatter2.stringifySymbol = stringifySymbol;
  function stringifyVisibility(visibility, visibilityRestriction) {
    let stringVisibility;
    switch (visibility) {
      case 0:
        stringVisibility = "Block";
        break;
      case 1:
        stringVisibility = "File";
        break;
      case 3:
        stringVisibility = "Restricted";
        break;
      default:
        stringVisibility = "Public";
        break;
    }
    return `${stringVisibility}${visibilityRestriction ? ` ${visibilityRestriction.map((v) => `\u201C${v}\u201D`).join(", ")}` : ""}`;
  }
  SymbolFormatter2.stringifyVisibility = stringifyVisibility;
  function stringifyLookupResult(result) {
    return `parentSymbol:
${stringifySymbol(result.parentSymbol, IndentChar)}
parentMap:
${stringifySymbolMap(result.parentMap, IndentChar)}
symbol:
${stringifySymbol(result.symbol, IndentChar)}`;
  }
  SymbolFormatter2.stringifyLookupResult = stringifyLookupResult;
})(SymbolFormatter || (SymbolFormatter = {}));
function DelayModeSupport(getUtil = (self) => self) {
  return (_target, _key, descripter) => {
    const decoratedMethod = descripter.value;
    descripter.value = function(...args) {
      const util = getUtil(this);
      if (util._inDelayMode) {
        util._delayedOps.push(decoratedMethod.bind(this, ...args));
      } else {
        decoratedMethod.apply(this, args);
      }
    };
    return descripter;
  };
}
function isDocAndNode(doc) {
  return !!doc.doc;
}

// vendor/Spyglass/packages/core/lib/service/fileUtil.js
var fileUtil;
(function(fileUtil2) {
  function getRelativeUriFromBase(target, base) {
    const baseUri = new Uri(base);
    const targetUri = new Uri(target);
    if (baseUri.origin !== targetUri.origin) {
      return void 0;
    }
    const baseComponents = baseUri.pathname.split("/").filter((v) => !!v).map(decodeURIComponent);
    const targetComponents = targetUri.pathname.split("/").filter((v) => !!v).map(decodeURIComponent);
    if (baseComponents.length > targetComponents.length || baseComponents.some((bc, i) => bc !== targetComponents[i])) {
      return void 0;
    }
    return targetComponents.slice(baseComponents.length).map(encodeURIComponent).join("/");
  }
  fileUtil2.getRelativeUriFromBase = getRelativeUriFromBase;
  function isSubUriOf(uri, base) {
    return getRelativeUriFromBase(uri, base) !== void 0;
  }
  fileUtil2.isSubUriOf = isSubUriOf;
  function* getRels(uri, rootUris) {
    for (const root of rootUris) {
      const rel = getRelativeUriFromBase(uri, root);
      if (rel !== void 0) {
        yield rel;
      }
    }
    return void 0;
  }
  fileUtil2.getRels = getRels;
  function getRel(uri, rootUris) {
    return getRels(uri, rootUris).next().value;
  }
  fileUtil2.getRel = getRel;
  function* getRoots(uri, rootUris) {
    for (const root of rootUris) {
      const rel = getRelativeUriFromBase(uri, root);
      if (rel !== void 0) {
        yield root;
      }
    }
    return void 0;
  }
  fileUtil2.getRoots = getRoots;
  function getRoot(uri, rootUris) {
    return getRoots(uri, rootUris).next().value;
  }
  fileUtil2.getRoot = getRoot;
  function isRootUri(uri) {
    return uri.endsWith("/");
  }
  fileUtil2.isRootUri = isRootUri;
  function ensureEndingSlash(uri) {
    return isRootUri(uri) ? uri : `${uri}/`;
  }
  fileUtil2.ensureEndingSlash = ensureEndingSlash;
  function trimEndingSlash(uri) {
    return isRootUri(uri) ? uri.slice(0, -1) : uri;
  }
  fileUtil2.trimEndingSlash = trimEndingSlash;
  function joinEncodedPath(baseUri, encodedPath) {
    return ensureEndingSlash(baseUri) + (encodedPath.startsWith("/") ? encodedPath.slice(1) : encodedPath);
  }
  fileUtil2.joinEncodedPath = joinEncodedPath;
  function joinRawSegment(baseUri, rawSegment) {
    return joinEncodedPath(baseUri, encodeURIComponent(rawSegment));
  }
  fileUtil2.joinRawSegment = joinRawSegment;
  function isFileUri(uri) {
    return uri.startsWith("file:");
  }
  fileUtil2.isFileUri = isFileUri;
  function extname(value) {
    const i = value.lastIndexOf(".");
    return i >= 0 ? value.slice(i) : void 0;
  }
  fileUtil2.extname = extname;
  function basename(uri) {
    const i = uri.lastIndexOf("/");
    return i >= 0 ? uri.slice(i + 1) : uri;
  }
  fileUtil2.basename = basename;
  function dirname(uri) {
    const i = uri.lastIndexOf("/");
    return i >= 0 ? uri.slice(0, i) : uri;
  }
  fileUtil2.dirname = dirname;
  function getParentOfUri(uri) {
    return new Uri(".", trimEndingSlash(uri.toString()));
  }
  fileUtil2.getParentOfUri = getParentOfUri;
  async function ensureDir(externals, path, mode = 511) {
    try {
      await externals.fs.mkdir(path, { mode, recursive: true });
    } catch (e) {
      if (!externals.error.isKind(e, "EEXIST")) {
        throw e;
      }
    }
  }
  fileUtil2.ensureDir = ensureDir;
  async function ensureParentOfFile(externals, path, mode = 511) {
    return ensureDir(externals, getParentOfUri(path), mode);
  }
  fileUtil2.ensureParentOfFile = ensureParentOfFile;
  async function chmod(externals, path, mode) {
    return externals.fs.chmod(path, mode);
  }
  fileUtil2.chmod = chmod;
  async function ensureWritable(externals, path) {
    try {
      await chmod(externals, path, 438);
    } catch (e) {
      if (!externals.error.isKind(e, "ENOENT")) {
        throw e;
      }
    }
  }
  fileUtil2.ensureWritable = ensureWritable;
  async function getAllFiles(externals, root, depth = Number.POSITIVE_INFINITY) {
    async function walk(path, level) {
      if (level > depth) {
        return [];
      }
      const entries = await externals.fs.readdir(path);
      return (await Promise.all(entries.map(async (e) => {
        const entryPath = fileUtil2.joinRawSegment(path.toString(), e.name);
        if (e.isDirectory()) {
          return await walk(entryPath, level + 1);
        } else if (e.isFile()) {
          return entryPath;
        } else {
          return [];
        }
      }))).flat();
    }
    return walk(root, 0);
  }
  fileUtil2.getAllFiles = getAllFiles;
  async function markReadOnly(externals, path) {
    return chmod(externals, path, 292);
  }
  fileUtil2.markReadOnly = markReadOnly;
  async function unlink(externals, path) {
    return externals.fs.unlink(path);
  }
  fileUtil2.unlink = unlink;
  async function readFile(externals, path) {
    return externals.fs.readFile(path);
  }
  fileUtil2.readFile = readFile;
  async function writeFile(externals, path, data, mode = 438) {
    await ensureParentOfFile(externals, path);
    await ensureWritable(externals, path);
    return externals.fs.writeFile(path, data, { mode });
  }
  fileUtil2.writeFile = writeFile;
  async function readJson(externals, path) {
    return JSON.parse(bufferToString(await readFile(externals, path)), bigintJsonNumberReviver);
  }
  fileUtil2.readJson = readJson;
  async function writeJson(externals, path, data) {
    return writeFile(externals, path, JSON.stringify(data, bigintJsonNumberReplacer));
  }
  fileUtil2.writeJson = writeJson;
  async function readGzippedFile(externals, path) {
    return decompressBytes(await readFile(externals, path), "gzip");
  }
  fileUtil2.readGzippedFile = readGzippedFile;
  async function writeGzippedFile(externals, path, buffer) {
    if (typeof buffer === "string") {
      buffer = new TextEncoder().encode(buffer);
    }
    return writeFile(externals, path, await compressBytes(buffer, "gzip"));
  }
  fileUtil2.writeGzippedFile = writeGzippedFile;
  async function readGzippedJson(externals, path, reviver) {
    return JSON.parse(bufferToString(await readGzippedFile(externals, path)), reviver ?? bigintJsonNumberReviver);
  }
  fileUtil2.readGzippedJson = readGzippedJson;
  async function writeGzippedJson(externals, path, data, replacer) {
    return writeGzippedFile(externals, path, JSON.stringify(data, replacer ?? bigintJsonNumberReplacer));
  }
  fileUtil2.writeGzippedJson = writeGzippedJson;
})(fileUtil || (fileUtil = {}));

// vendor/Spyglass/packages/core/lib/service/FileService.js
var FileService;
(function(FileService2) {
  function create(externals, cacheRoot) {
    const virtualUrisRoot = fileUtil.ensureEndingSlash(normalizeUri(new Uri("virtual-uris/", cacheRoot).toString()));
    return new FileServiceImpl(externals, virtualUrisRoot);
  }
  FileService2.create = create;
})(FileService || (FileService = {}));
var FileServiceImpl = class {
  externals;
  supporters = /* @__PURE__ */ new Map();
  /**
   * A two-way map from mapped physical URIs to virtual URIs.
   */
  map = new TwoWayMap();
  virtualUrisRoot;
  constructor(externals, virtualUrisRoot) {
    this.externals = externals;
    this.virtualUrisRoot = virtualUrisRoot === void 0 ? void 0 : fileUtil.ensureEndingSlash(normalizeUri(virtualUrisRoot));
  }
  register(protocol, supporter, force = false) {
    if (!force && this.supporters.has(protocol)) {
      throw new Error(`The protocol \u201C${protocol}\u201D is already associated with another supporter.`);
    }
    this.supporters.set(protocol, supporter);
  }
  unregister(protocol) {
    this.supporters.delete(protocol);
  }
  /**
   * @throws If the protocol of `uri` isn't supported.
   *
   * @returns The protocol if it's supported.
   */
  getSupportedProtocol(uri) {
    const protocol = new Uri(uri).protocol;
    if (!this.supporters.has(protocol)) {
      throw new Error(`The protocol \u201C${protocol}\u201D is unsupported.`);
    }
    return protocol;
  }
  /**
   * @throws
   */
  async hash(uri) {
    const protocol = this.getSupportedProtocol(uri);
    return this.supporters.get(protocol).hash(uri);
  }
  /**
   * @throws
   */
  readFile(uri) {
    const protocol = this.getSupportedProtocol(uri);
    return this.supporters.get(protocol).readFile(uri);
  }
  *listFiles() {
    for (const supporter of this.supporters.values()) {
      yield* supporter.listFiles();
    }
  }
  *listRoots() {
    for (const supporter of this.supporters.values()) {
      yield* supporter.listRoots();
    }
  }
  async mapToDisk(virtualUri) {
    if (fileUtil.isFileUri(virtualUri)) {
      return virtualUri;
    }
    if (!this.virtualUrisRoot) {
      return void 0;
    }
    try {
      let mappedUri = this.map.getKey(virtualUri);
      if (mappedUri === void 0) {
        mappedUri = normalizeUri(`${this.virtualUrisRoot}${await getSha1(virtualUri)}/${fileUtil.basename(virtualUri)}`);
        try {
          await fileUtil.unlink(this.externals, mappedUri);
        } catch (e) {
          if (!this.externals.error.isKind(e, "ENOENT")) {
            throw e;
          }
        }
        const buffer = await this.readFile(virtualUri);
        await fileUtil.writeFile(this.externals, mappedUri, buffer, 292);
        this.map.set(mappedUri, virtualUri);
      }
      return mappedUri;
    } catch (e) {
    }
    return void 0;
  }
  mapFromDisk(mappedUri) {
    if (!this.virtualUrisRoot) {
      return mappedUri;
    }
    return this.map.get(normalizeUri(mappedUri)) ?? mappedUri;
  }
};
var FileUriSupporter = class _FileUriSupporter {
  externals;
  roots;
  files;
  protocol = "file:";
  constructor(externals, roots, files) {
    this.externals = externals;
    this.roots = roots;
    this.files = files;
  }
  async hash(uri) {
    return hashFile(this.externals, uri);
  }
  readFile(uri) {
    return this.externals.fs.readFile(uri);
  }
  *listFiles() {
    for (const files of this.files.values()) {
      yield* files;
    }
  }
  listRoots() {
    return this.roots;
  }
  async mapToDisk(uri) {
    return uri;
  }
  static async create(dependencies, externals, logger) {
    const roots = [];
    const files = /* @__PURE__ */ new Map();
    for (const dependency of dependencies) {
      if (dependency.type !== "directory") {
        continue;
      }
      let { uri } = dependency;
      try {
        if (fileUtil.isFileUri(uri) && (await externals.fs.stat(uri)).isDirectory()) {
          uri = fileUtil.ensureEndingSlash(uri);
          roots.push(uri);
          files.set(uri, await fileUtil.getAllFiles(externals, uri));
        }
      } catch (e) {
        logger.error(`[FileUriSupporter#create] Bad dependency ${uri}`, e);
      }
    }
    return new _FileUriSupporter(externals, roots, files);
  }
};
var ArchiveUriSupporter = class _ArchiveUriSupporter {
  externals;
  logger;
  archiveHashes;
  entries;
  static Protocol = "archive:";
  protocol = _ArchiveUriSupporter.Protocol;
  /**
   * @param entries A map from archive names to unzipped entries.
   */
  constructor(externals, logger, archiveHashes, entries) {
    this.externals = externals;
    this.logger = logger;
    this.archiveHashes = archiveHashes;
    this.entries = entries;
  }
  async hash(uri) {
    const { archiveName, pathInArchive } = _ArchiveUriSupporter.decodeUri(new Uri(uri));
    if (!pathInArchive) {
      if (!this.archiveHashes.has(archiveName)) {
        throw new Error(`No archiveHashes entry for ${archiveName}`);
      }
      return this.archiveHashes.get(archiveName);
    } else {
      return getSha1(this.getDataInArchive(archiveName, pathInArchive));
    }
  }
  async readFile(uri) {
    const { archiveName, pathInArchive } = _ArchiveUriSupporter.decodeUri(new Uri(uri));
    return this.getDataInArchive(archiveName, pathInArchive);
  }
  /**
   * @throws
   */
  getDataInArchive(archiveName, pathInArchive) {
    const entries = this.entries.get(archiveName);
    if (!entries) {
      throw this.externals.error.createKind("ENOENT", `Archive \u201C${archiveName}\u201D has not been loaded into the memory`);
    }
    const entry = entries.get(pathInArchive);
    if (!entry) {
      throw this.externals.error.createKind("ENOENT", `Path \u201C${pathInArchive}\u201D does not exist in archive \u201C${archiveName}\u201D`);
    }
    if (entry.type !== "file") {
      throw this.externals.error.createKind("EISDIR", `Path \u201C${pathInArchive}\u201D in archive \u201C${archiveName}\u201D is not a file`);
    }
    return entry.data;
  }
  *listFiles() {
    for (const [archiveName, entries] of this.entries.entries()) {
      this.logger.info(`[ArchiveUriSupporter#listFiles] Listing ${entries.size} entries from ${archiveName}`);
      for (const entry of entries.values()) {
        if (entry.type === "file") {
          yield _ArchiveUriSupporter.getUri(archiveName, entry.path);
        }
      }
    }
  }
  *listRoots() {
    for (const archiveName of this.entries.keys()) {
      yield _ArchiveUriSupporter.getUri(archiveName);
    }
  }
  static getUri(archiveName, pathInArchive = "") {
    return `${_ArchiveUriSupporter.Protocol}//${archiveName}/${pathInArchive.replace(/\\/g, "/")}`;
  }
  /**
   * @throws When `uri` has the wrong protocol or hostname.
   */
  static decodeUri(uri) {
    if (uri.protocol !== _ArchiveUriSupporter.Protocol) {
      throw new Error(`Expected protocol \u201C${_ArchiveUriSupporter.Protocol}\u201D in ${uri}`);
    }
    const path = uri.pathname;
    if (!path) {
      throw new Error(`Missing path in archive uri ${uri}`);
    }
    return { archiveName: uri.host, pathInArchive: path.charAt(0) === "/" ? path.slice(1) : path };
  }
  static async create(dependencies, externals, logger) {
    const archiveHashes = /* @__PURE__ */ new Map();
    const entries = /* @__PURE__ */ new Map();
    for (const dependency of dependencies) {
      if (dependency.type === "directory") {
        continue;
      }
      const archiveName = dependency.type === "tarball-file" ? fileUtil.basename(dependency.uri) : dependency.name;
      try {
        if (entries.has(archiveName)) {
          throw new Error(`A different archive with ${archiveName} already exists`);
        }
        const bytes = dependency.type === "tarball-file" ? await externals.fs.readFile(dependency.uri) : dependency.data;
        const files = await externals.archive.decompressBall(bytes, { stripLevel: dependency.stripLevel ?? 0 });
        logger.info(`[ArchiveUriSupporter#create] Extracted ${files.length} files from ${archiveName}`);
        const hash = await getSha1(bytes);
        archiveHashes.set(archiveName, hash);
        entries.set(archiveName, new Map(files.map((f) => [f.path.replace(/\\/g, "/"), f])));
      } catch (e) {
        logger.error(`[ArchiveUriSupporter#create] Bad dependency ${archiveName}`, e);
      }
    }
    return new _ArchiveUriSupporter(externals, logger, archiveHashes, entries);
  }
};
async function hashFile(externals, uri) {
  return getSha1(await externals.fs.readFile(uri));
}

// vendor/Spyglass/packages/core/lib/service/CacheService.js
var LatestCacheVersion = 10;
var ChecksumReadConcurrency = 32;
function stableStringify(value) {
  return JSON.stringify(value, (_key, val) => {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      const sorted = {};
      for (const k of Object.keys(val).sort()) {
        sorted[k] = val[k];
      }
      return sorted;
    }
    return val;
  });
}
var Checksums;
(function(Checksums2) {
  function create() {
    return { fileContents: {}, files: {}, roots: {}, symbolRegistrars: {} };
  }
  Checksums2.create = create;
})(Checksums || (Checksums = {}));
function isStringRecord(value) {
  return !!value && typeof value === "object" && !Array.isArray(value) && Object.values(value).every((item) => typeof item === "string");
}
function isCacheFile(value) {
  if (!value || typeof value !== "object") {
    return false;
  }
  const cache = value;
  return typeof cache.version === "number" && typeof cache.contextHash === "string" && typeof cache.initializerHash === "string" && typeof cache.lintHash === "string" && !!cache.checksums && isStringRecord(cache.checksums.fileContents) && isStringRecord(cache.checksums.files) && isStringRecord(cache.checksums.roots) && isStringRecord(cache.checksums.symbolRegistrars) && Array.isArray(cache.projectRoots) && cache.projectRoots.every((root) => typeof root === "string") && !!cache.errors && typeof cache.errors === "object" && !!cache.symbols && typeof cache.symbols === "object";
}
function readFailedChecks(cache) {
  return Array.isArray(cache.failedChecks) ? cache.failedChecks.filter((uri) => typeof uri === "string") : [];
}
async function computeSymbolCacheName(projectRoots) {
  const sortedRoots = [...projectRoots].sort();
  const hash = await getSha1(sortedRoots.join(":"));
  return `symbols/${hash}.json.gz`;
}
var CacheService = class {
  cacheRoot;
  project;
  checksums = Checksums.create();
  errors = {};
  #hasValidatedFiles = false;
  #invalidatedFiles = /* @__PURE__ */ new Set();
  #pendingCache;
  #activeContextHash;
  #activeInitializerHash;
  #activeLintHash;
  #fileContentUpdateTokens = /* @__PURE__ */ new Map();
  /** File notifications received since the URI's latest completed hash recording. */
  #fileChangePendingUris = /* @__PURE__ */ new Set();
  // Monotonic counter bumped on every mutation of cached state (root updates, file tracking,
  // context commits, partial invalidation, transactions, reset). `saveOnce` snapshots its
  // value on start and skips publishing when it moved (see `isSaveSnapshotCurrent`), so a
  // stale snapshot is never published to the final cache file: on mismatch the `.tmp`
  // staging file is removed in the surrounding `finally` block, not left behind. Only the
  // narrow TOCTOU window between the final `isSaveSnapshotCurrent` check and the `rename()`
  // itself is unguarded. Distinct in meaning from `Project`'s `#resetGeneration` /
  // `#reinitializationGeneration`, which serialize lifecycle barriers.
  #hashUpdateGeneration = 0;
  #nextHashUpdateToken = 0;
  #pendingHashUpdates = /* @__PURE__ */ new Set();
  #rootUpdateTokens = /* @__PURE__ */ new Map();
  #saveQueue = Promise.resolve();
  #saveSuspensions = 0;
  /**
   * @param cacheRoot File path to the directory where cache files by Spyglass should be stored.
   * @param project
   */
  constructor(cacheRoot, project) {
    this.cacheRoot = cacheRoot;
    this.project = project;
    this.project.on("documentUpdated", ({ doc }) => {
      this.trackDocumentUpdate(doc);
    });
    this.project.on("rootsUpdated", ({ roots }) => {
      if (!this.#hasValidatedFiles) {
        return;
      }
      this.#hashUpdateGeneration += 1;
      const checksums = this.checksums;
      this.trackHashUpdate(async () => {
        for (const root of roots) {
          const token = ++this.#nextHashUpdateToken;
          this.#rootUpdateTokens.set(root, token);
          try {
            const hash = await this.project.fs.hash(root);
            if (this.checksums === checksums && this.#rootUpdateTokens.get(root) === token) {
              checksums.roots[root] = hash;
            }
          } catch (e) {
            if (!this.project.externals.error.isKind(e, "EISDIR")) {
              this.project.logger.error(`[CacheService#hash-root] ${root}`, e);
            }
          }
        }
      });
    });
    this.project.on("symbolRegistrarExecuted", ({ id, checksum }) => {
      this.#hashUpdateGeneration += 1;
      if (checksum !== void 0) {
        this.checksums.symbolRegistrars[id] = checksum;
      }
    });
    this.project.on("documentErrored", ({ uri, errors }) => {
      this.#hashUpdateGeneration += 1;
      this.errors[uri] = errors;
    });
  }
  /**
   * Synchronously stop a watcher-notified URI from reusing hashes recorded before the event.
   * Invalidating its update token also prevents an older in-flight hash operation from
   * recording stale values or clearing the marker after this notification.
   */
  markFileChange(uri) {
    this.#hashUpdateGeneration += 1;
    this.#fileChangePendingUris.add(uri);
    this.#fileContentUpdateTokens.delete(uri);
  }
  /**
   * Drop a removed URI's change marker. {@link trackDocumentUpdate} is what normally clears it,
   * but a deleted file is never bound again, so its marker would otherwise be retained for the
   * lifetime of the project and accumulate across bulk deletions.
   */
  clearFileChange(uri) {
    this.#fileChangePendingUris.delete(uri);
  }
  /** Track a processed document without requiring its AST to remain live until publication. */
  trackDocumentUpdate(doc) {
    if (!this.#hasValidatedFiles || !(doc.uri.startsWith(ArchiveUriSupporter.Protocol) || doc.uri.startsWith("file:"))) {
      return;
    }
    this.#hashUpdateGeneration += 1;
    const checksums = this.checksums;
    const token = ++this.#nextHashUpdateToken;
    this.#fileContentUpdateTokens.set(doc.uri, token);
    const text = doc.getText();
    this.trackHashUpdate(async () => {
      try {
        const stateHash = await getSha1(text);
        let fileContentHash;
        let fileHash;
        try {
          const bytes = await this.project.fs.readFile(doc.uri);
          const hashes = await Promise.all([
            getSha1(bufferToString(bytes)),
            getSha1(bytes)
          ]);
          fileContentHash = hashes[0];
          fileHash = hashes[1];
        } catch (e) {
          if (!this.project.externals.error.isKind(e, "EISDIR")) {
            this.project.logger.error(`[CacheService#hash-file] ${doc.uri}`, e);
          }
        }
        if (this.checksums === checksums && this.#fileContentUpdateTokens.get(doc.uri) === token) {
          checksums.fileContents[doc.uri] = stateHash;
          if (fileContentHash === stateHash && fileHash !== void 0) {
            checksums.files[doc.uri] = fileHash;
          } else {
            delete checksums.files[doc.uri];
          }
          this.#fileChangePendingUris.delete(doc.uri);
        }
      } catch (e) {
        if (!this.project.externals.error.isKind(e, "EISDIR")) {
          this.project.logger.error(`[CacheService#hash-file] ${doc.uri}`);
        }
      }
    });
  }
  /** Prevent cache publication while an async symbol/error mutation is in progress. */
  beginStateMutation() {
    this.#hashUpdateGeneration += 1;
    this.#saveSuspensions += 1;
    let settled = false;
    return () => {
      if (settled) {
        throw new Error("Cache state mutation has already settled");
      }
      settled = true;
      this.#hashUpdateGeneration += 1;
      this.#saveSuspensions -= 1;
    };
  }
  trackHashUpdate(update) {
    const pending = update().catch((e) => {
      this.project.logger.error("[CacheService#hash-update]", e);
    });
    this.#pendingHashUpdates.add(pending);
    void pending.then(() => this.#pendingHashUpdates.delete(pending));
  }
  async waitForPendingHashUpdates() {
    while (this.#pendingHashUpdates.size > 0) {
      await Promise.all(this.#pendingHashUpdates);
    }
  }
  /**
   * Build the checksum snapshot a save publishes, confirming that every tracked file on disk
   * still holds the text the in-memory state was built from.
   *
   * @param trustRecordedHashes Reuse the recorded hashes of tracked files that have both a
   * `fileContents` and a `files` entry instead of reading those files back from disk. Only
   * callers running right after a full rebuild may pass `true`: every tracked file was bound
   * moments ago, {@link trackDocumentUpdate} recorded both hashes from the same read, and
   * `saveOnce` awaits {@link waitForPendingHashUpdates} before getting here, so re-reading the
   * whole corpus repeats a verification that has just run. What is deliberately not trusted:
   * a file with no `fileContents` entry was never bound, one with no `files` entry is one
   * `trackDocumentUpdate` found disagreeing with its backing file (an unsaved client-managed
   * edit, for instance), and one in `#fileChangePendingUris` received a watcher notification
   * after its hashes were recorded. All three keep the full read path.
   *
   * The cost is that an external change the file watcher missed is no longer caught here, so
   * the reuse stays scoped to rebuild-driven saves; the autosave interval and `close()` keep
   * verifying every tracked file.
   *
   * @param trustRecordedHashesFor The same reuse, granted one URI at a time. A pass that covers
   * part of the corpus cannot pass `trustRecordedHashes` — `Project#analyzeProject` walks the
   * project's own files and leaves the dependency files, which outnumber them, untouched, and
   * the flag would extend its confidence to every file it never looked at, publishing whatever
   * external change the watcher missed on those. Membership is therefore earned per URI: the
   * pass read, bound, checked and published the document, and it is that publish which recorded
   * the hashes reused here. A URI the pass skipped, failed on, or stopped short of is absent
   * from the set and keeps the full read path. The three exclusions above still apply to
   * members, because each names a concrete reason the recorded hashes cannot be believed —
   * a reason about the file itself, which no caller is in a position to overrule.
   */
  async createVerifiedChecksums(checksums, generation, trustRecordedHashes = false, trustRecordedHashesFor) {
    const reusedUris = [];
    const readUris = [];
    for (const uri of this.project.getTrackedFiles()) {
      if ((trustRecordedHashes || trustRecordedHashesFor?.has(uri) === true) && !this.#fileChangePendingUris.has(uri) && checksums.fileContents[uri] !== void 0 && checksums.files[uri] !== void 0) {
        reusedUris.push(uri);
      } else {
        readUris.push(uri);
      }
    }
    const updates = await mapLimit(readUris, ChecksumReadConcurrency, async (uri) => {
      try {
        const bytes = await this.project.fs.readFile(uri);
        const clientDocument = this.project.getClientManaged(uri)?.doc;
        const [fileHash, fileContentHash, clientContentHash] = await Promise.all([
          getSha1(bytes),
          getSha1(bufferToString(bytes)),
          clientDocument ? getSha1(clientDocument.getText()) : void 0
        ]);
        return { clientContentHash, fileContentHash, fileHash, uri };
      } catch (e) {
        this.project.logger.error(`[CacheService#hash-file] ${uri}`, e);
        throw e;
      }
    });
    if (this.checksums !== checksums || this.#hashUpdateGeneration !== generation) {
      return void 0;
    }
    const verified = Checksums.create();
    verified.roots = { ...checksums.roots };
    verified.symbolRegistrars = { ...checksums.symbolRegistrars };
    for (const uri of reusedUris) {
      verified.files[uri] = checksums.files[uri];
      verified.fileContents[uri] = checksums.fileContents[uri];
    }
    for (const update of updates) {
      const stateHash = checksums.fileContents[update.uri];
      if (stateHash === void 0) {
        if (Object.hasOwn(this.errors, update.uri)) {
          return void 0;
        }
        verified.files[update.uri] = update.fileHash;
        continue;
      }
      if (stateHash !== update.fileContentHash || update.clientContentHash !== void 0 && update.clientContentHash !== stateHash) {
        return void 0;
      }
      verified.files[update.uri] = update.fileHash;
      verified.fileContents[update.uri] = stateHash;
    }
    return verified;
  }
  canSave() {
    return this.project.projectRoots.length > 0 && this.#hasValidatedFiles && this.#saveSuspensions === 0 && this.#activeContextHash !== void 0 && this.#activeInitializerHash !== void 0 && this.#activeLintHash !== void 0;
  }
  #cacheFilePath;
  async getCacheFileUri() {
    if (!this.#cacheFilePath) {
      const name = await computeSymbolCacheName(this.project.projectRoots);
      this.#cacheFilePath = new Uri(name, this.cacheRoot).toString();
    }
    return this.#cacheFilePath;
  }
  /**
   * Read and format-check the cache file. Symbols/errors/checksums are NOT
   * applied yet; call {@link activate} once the initializer + lint context is
   * available so we can compare fingerprints and drop stale caches.
   */
  async loadMetadata() {
    this.#pendingCache = void 0;
    if (this.project.projectRoots.length === 0) {
      return;
    }
    const __profiler = this.project.profilers.get("cache#loadMetadata");
    let filePath;
    try {
      filePath = await this.getCacheFileUri();
      this.project.logger.info(`[CacheService#loadMetadata] symbolCachePath = ${filePath}`);
      const cache = await fileUtil.readGzippedJson(this.project.externals, filePath, bigintJsonLosslessReviver);
      __profiler.task("Read File");
      const version = cache && typeof cache === "object" ? cache.version : void 0;
      if (version !== LatestCacheVersion) {
        this.project.logger.info(`[CacheService#loadMetadata] Unsupported cache format ${String(version)}; expected ${LatestCacheVersion}`);
      } else if (isCacheFile(cache)) {
        this.#pendingCache = cache;
      } else {
        this.project.logger.info(`[CacheService#loadMetadata] Invalid cache schema for format ${LatestCacheVersion}`);
      }
    } catch (e) {
      if (!this.project.externals.error.isKind(e, "ENOENT")) {
        this.project.logger.error("[CacheService#loadMetadata] ", e);
      }
    }
    __profiler.finalize();
  }
  /**
   * Compare the pending cache fingerprint against the current initializer/lint
   * context. On match the cached symbols/errors/checksums are adopted; on
   * mismatch (or missing pending cache) everything is dropped so the next
   * {@link validate} pass treats every file as added.
   */
  async activate(context) {
    const ans = { symbols: {} };
    const prepared = await this.prepareContext(context);
    this.commitContext(prepared);
    const cache = this.#pendingCache;
    this.#pendingCache = void 0;
    if (this.project.projectRoots.length === 0) {
      return ans;
    }
    const __profiler = this.project.profilers.get("cache#activate");
    try {
      if (!cache || cache.initializerHash !== prepared.initializerHash) {
        this.project.logger.info(`[CacheService#activate] initializer context ${cache ? "mismatch" : "missing"}; dropping cache`);
        this.checksums = Checksums.create();
        this.errors = {};
        this.project.restoreFailedCheckUris([]);
        this.#invalidatedFiles.clear();
        this.#hasValidatedFiles = false;
        return ans;
      }
      this.checksums = cache.checksums;
      this.errors = cache.errors;
      this.project.restoreFailedCheckUris(readFailedChecks(cache));
      ans.symbols = SymbolTable.link(cache.symbols);
      __profiler.task("Link Symbols");
      if (cache.lintHash !== prepared.lintHash) {
        this.project.logger.info("[CacheService#activate] lint context mismatch; partially invalidating cache");
        this.invalidatePartial("lint");
      } else if (cache.contextHash !== prepared.hash) {
        this.project.logger.info("[CacheService#activate] combined context mismatch; dropping cache");
        this.checksums = Checksums.create();
        this.errors = {};
        this.project.restoreFailedCheckUris([]);
        this.#invalidatedFiles.clear();
        ans.symbols = {};
        this.#hasValidatedFiles = false;
      }
    } finally {
      __profiler.finalize();
    }
    return ans;
  }
  /**
   * Refresh the fingerprint used by subsequent cache saves.
   *
   * @returns Whether an already-active context changed.
   */
  async updateContext(context) {
    const prepared = await this.prepareContext(context);
    this.commitContext(prepared);
    return prepared.changed;
  }
  /** Calculate a context fingerprint without making it active. */
  async prepareContext(context) {
    const [hash, initializerHash, lintHash] = await Promise.all([
      getSha1(stableStringify(context)),
      getSha1(stableStringify(context.initializerContext)),
      getSha1(stableStringify(context.lint))
    ]);
    const changedHashKinds = [];
    if (this.#activeInitializerHash !== void 0 && this.#activeInitializerHash !== initializerHash) {
      changedHashKinds.push("initializer");
    }
    if (this.#activeLintHash !== void 0 && this.#activeLintHash !== lintHash) {
      changedHashKinds.push("lint");
    }
    return {
      changed: this.#activeContextHash !== void 0 && this.#activeContextHash !== hash,
      changedHashKinds,
      hash,
      initializerHash,
      lintHash
    };
  }
  /** Make a previously prepared context fingerprint active. */
  commitContext(context) {
    this.#hashUpdateGeneration += 1;
    this.#activeContextHash = context.hash;
    this.#activeInitializerHash = context.initializerHash;
    this.#activeLintHash = context.lintHash;
  }
  /**
   * Invalidate cached file-derived state.
   * Callers may target a subset of files; omitting `uris` invalidates every cached file.
   * Initializer invalidation always discards all linked symbols and file-derived state because a
   * removed initializer provider cannot identify its former contributions in a new registry.
   *
   * Boundary with {@link reset}: prefer this method when staleness is scoped to a single hash
   * kind (lint or file-derived state), and a full `reset()` when every cache must go. An
   * `initializer` change can never stay partial and always takes the clear-all branch below.
   */
  invalidatePartial(hashKind, uris) {
    this.#hashUpdateGeneration += 1;
    const targets = hashKind === "initializer" ? /* @__PURE__ */ new Set([
      ...this.project.getTrackedFiles(),
      ...Object.keys(this.checksums.fileContents),
      ...Object.keys(this.checksums.files),
      ...Object.keys(this.errors)
    ]) : uris ?? /* @__PURE__ */ new Set([
      ...Object.keys(this.checksums.fileContents),
      ...Object.keys(this.checksums.files),
      ...Object.keys(this.errors)
    ]);
    for (const uri of targets) {
      this.#invalidatedFiles.add(uri);
      this.#fileContentUpdateTokens.delete(uri);
      delete this.checksums.fileContents[uri];
      delete this.checksums.files[uri];
      delete this.errors[uri];
    }
    if (hashKind === "initializer") {
      this.#pendingCache = void 0;
      this.#rootUpdateTokens.clear();
      this.checksums.roots = {};
      this.checksums.symbolRegistrars = {};
      this.project.symbols = new SymbolUtil({});
      this.project.symbols.buildCache();
    }
    this.#hasValidatedFiles = false;
  }
  /**
   * Snapshot mutable cache state and suspend saves while a project rebuild is in progress.
   * The snapshot can be restored without exposing a partially rebuilt symbol table on disk.
   */
  beginTransaction() {
    this.#hashUpdateGeneration += 1;
    const snapshot = {
      activeContextHash: this.#activeContextHash,
      activeInitializerHash: this.#activeInitializerHash,
      activeLintHash: this.#activeLintHash,
      checksums: {
        fileContents: { ...this.checksums.fileContents },
        files: { ...this.checksums.files },
        roots: { ...this.checksums.roots },
        symbolRegistrars: { ...this.checksums.symbolRegistrars }
      },
      errors: { ...this.errors },
      hasValidatedFiles: this.#hasValidatedFiles,
      invalidatedFiles: new Set(this.#invalidatedFiles),
      pendingCache: this.#pendingCache
    };
    this.#saveSuspensions += 1;
    let settled = false;
    const settle = () => {
      if (settled) {
        throw new Error("Cache transaction has already settled");
      }
      settled = true;
      this.#hashUpdateGeneration += 1;
      this.#saveSuspensions -= 1;
    };
    return {
      commit: () => settle(),
      rollback: () => {
        this.#activeContextHash = snapshot.activeContextHash;
        this.#activeInitializerHash = snapshot.activeInitializerHash;
        this.#activeLintHash = snapshot.activeLintHash;
        this.checksums = snapshot.checksums;
        this.errors = snapshot.errors;
        this.#hasValidatedFiles = snapshot.hasValidatedFiles;
        this.#invalidatedFiles = snapshot.invalidatedFiles;
        this.#pendingCache = snapshot.pendingCache;
        settle();
      }
    };
  }
  async validate() {
    const ans = {
      addedFiles: [],
      changedFiles: [],
      removedFiles: [],
      unchangedFiles: []
    };
    const failedCheckUris = this.project.getFailedCheckUris();
    const classifyUnchanged = (uri) => {
      if (failedCheckUris.has(uri)) {
        ans.changedFiles.push(uri);
      } else {
        ans.unchangedFiles.push(uri);
      }
    };
    const unchangedRoots = [];
    for (const [uri, checksum] of Object.entries(this.checksums.roots)) {
      try {
        const hash = await this.project.fs.hash(uri);
        if (hash === checksum) {
          unchangedRoots.push(uri);
        }
      } catch (e) {
        if (!this.project.externals.error.isKind(e, "EISDIR")) {
          this.project.logger.error(`[CacheService#hash-file] ${uri}`);
        }
      }
    }
    for (const [uri, checksum] of Object.entries(this.checksums.files)) {
      if (unchangedRoots.some((root) => fileUtil.isSubUriOf(uri, root))) {
        classifyUnchanged(uri);
        continue;
      }
      if (this.project.shouldExclude(uri)) {
        ans.removedFiles.push(uri);
        continue;
      }
      try {
        const hash = await this.project.fs.hash(uri);
        if (hash === checksum) {
          classifyUnchanged(uri);
        } else {
          ans.changedFiles.push(uri);
        }
      } catch (e) {
        if (this.project.externals.error.isKind(e, "ENOENT") || this.project.externals.error.isKind(e, "EISDIR")) {
          ans.removedFiles.push(uri);
        } else {
          this.project.logger.error(`[CacheService#validate] ${uri}`, e);
          ans.changedFiles.push(uri);
        }
      }
    }
    const trackedFiles = new Set(this.project.getTrackedFiles());
    for (const uri of this.#invalidatedFiles) {
      if (trackedFiles.has(uri) && !this.project.shouldExclude(uri)) {
        ans.changedFiles.push(uri);
      } else {
        ans.removedFiles.push(uri);
      }
    }
    for (const uri of trackedFiles) {
      if (!(uri in this.checksums.files) && !this.#invalidatedFiles.has(uri)) {
        ans.addedFiles.push(uri);
      }
    }
    this.#invalidatedFiles.clear();
    this.#hasValidatedFiles = true;
    return ans;
  }
  /**
   * @param options `trustRecordedHashes` skips re-reading tracked files whose hashes were just
   * recorded, and `trustRecordedHashesFor` skips the same reads for the listed URIs alone; see
   * {@link createVerifiedChecksums} for who may pass either.
   * @returns If the cache file was saved successfully.
   */
  save(options) {
    const result = this.#saveQueue.then(() => this.saveOnce(options));
    this.#saveQueue = result.then(() => void 0, () => void 0);
    return result;
  }
  async saveOnce(options) {
    if (!this.canSave()) {
      return false;
    }
    let filePath;
    try {
      filePath = await this.getCacheFileUri();
      await this.waitForPendingHashUpdates();
      const sourceChecksums = this.checksums;
      const generation = this.#hashUpdateGeneration;
      const checksums = await this.createVerifiedChecksums(sourceChecksums, generation, options?.trustRecordedHashes, options?.trustRecordedHashesFor);
      if (!checksums) {
        return false;
      }
      const contextHash = this.#activeContextHash;
      const initializerHash = this.#activeInitializerHash;
      const lintHash = this.#activeLintHash;
      const projectRoots = [...this.project.projectRoots];
      if (!this.isSaveSnapshotCurrent(sourceChecksums, generation, contextHash, initializerHash, lintHash, projectRoots) || contextHash === void 0 || initializerHash === void 0 || lintHash === void 0) {
        return false;
      }
      const __profiler = this.project.profilers.get("cache#save");
      const failedCheckUris = this.project.getFailedCheckUris();
      const cache = {
        version: LatestCacheVersion,
        contextHash,
        initializerHash,
        lintHash,
        projectRoots,
        checksums,
        symbols: SymbolTable.unlink(this.project.symbols.global),
        errors: this.createPersistedErrors(failedCheckUris),
        failedChecks: [...failedCheckUris]
      };
      __profiler.task("Unlink Symbols");
      const tempPath = `${filePath}.${await getSha1(`${Date.now()}:${Math.random()}`)}.tmp`;
      let published = false;
      try {
        await fileUtil.writeGzippedJson(this.project.externals, tempPath, cache, bigintJsonLosslessReplacer);
        __profiler.task("Write Temporary File");
        if (!this.isSaveSnapshotCurrent(sourceChecksums, generation, contextHash, initializerHash, lintHash, projectRoots)) {
          return false;
        }
        await this.project.externals.fs.rename(tempPath, filePath);
        published = true;
        __profiler.task("Publish File").finalize();
        return true;
      } finally {
        if (!published) {
          try {
            await this.project.externals.fs.unlink(tempPath);
          } catch (e) {
            if (!this.project.externals.error.isKind(e, "ENOENT")) {
              this.project.logger.error(`[CacheService#save] cleanup = ${tempPath}`, e);
            }
          }
        }
      }
    } catch (e) {
      this.project.logger.error(`[CacheService#save] path = ${filePath}`, e);
      throw e;
    }
  }
  /**
   * The error snapshot a save publishes: everything the live registry holds except the
   * diagnostics of a file whose check threw, which are a subset of what that file reports and
   * would otherwise be restored as its complete result for as long as its content is unchanged.
   *
   * The entries stay in the live registry, which is what lets a reset retract them from the
   * editor, and the checksums of those URIs are published as usual: a hash describes the
   * content, which is true regardless of how far processing got. Dropping the hashes instead
   * would leave a tracked file with no recorded state while the live registry — which is what
   * {@link createVerifiedChecksums} consults, not this filtered snapshot — still holds an error
   * entry for it, the one combination that method refuses to publish, and every save from then
   * on would fail. Keeping both means the failure is expressed by
   * {@link CacheFile.failedChecks} alone.
   */
  createPersistedErrors(failedCheckUris) {
    const ans = {};
    for (const [uri, errors] of Object.entries(this.errors)) {
      if (!failedCheckUris.has(uri)) {
        ans[uri] = errors;
      }
    }
    return ans;
  }
  isSaveSnapshotCurrent(checksums, generation, contextHash, initializerHash, lintHash, projectRoots) {
    return this.canSave() && this.checksums === checksums && this.#hashUpdateGeneration === generation && this.#activeContextHash === contextHash && this.#activeInitializerHash === initializerHash && this.#activeLintHash === lintHash && this.project.projectRoots.length === projectRoots.length && this.project.projectRoots.every((root, index) => root === projectRoots[index]);
  }
  async hasFileChangedSinceCache(doc) {
    return this.checksums.fileContents[doc.uri] !== await getSha1(doc.getText());
  }
  reset() {
    this.#hasValidatedFiles = false;
    this.#hashUpdateGeneration += 1;
    this.#fileContentUpdateTokens.clear();
    this.#invalidatedFiles.clear();
    this.#rootUpdateTokens.clear();
    this.checksums = Checksums.create();
    this.errors = {};
    return { symbols: {} };
  }
};

// vendor/Spyglass/packages/core/lib/service/Config.js
var import_rfdc3 = __toESM(require_rfdc(), 1);
var LinterSeverity;
(function(LinterSeverity2) {
  function is(value) {
    return value === "hint" || value === "information" || value === "warning" || value === "error";
  }
  LinterSeverity2.is = is;
  function toErrorSeverity(value) {
    switch (value) {
      case "error":
        return ErrorSeverity.Error;
      case "hint":
        return ErrorSeverity.Hint;
      case "information":
        return ErrorSeverity.Information;
      case "warning":
        return ErrorSeverity.Warning;
    }
  }
  LinterSeverity2.toErrorSeverity = toErrorSeverity;
})(LinterSeverity || (LinterSeverity = {}));
var LinterConfigValue;
(function(LinterConfigValue2) {
  function destruct(value) {
    if (value === null || value === void 0) {
      return void 0;
    }
    if (LinterSeverity.is(value)) {
      return { ruleSeverity: LinterSeverity.toErrorSeverity(value), ruleValue: true };
    }
    if (Array.isArray(value) && LinterSeverity.is(value[0])) {
      return { ruleSeverity: LinterSeverity.toErrorSeverity(value[0]), ruleValue: value[1] };
    }
    return { ruleSeverity: ErrorSeverity.Warning, ruleValue: value };
  }
  LinterConfigValue2.destruct = destruct;
})(LinterConfigValue || (LinterConfigValue = {}));
var SymbolLinterConfig;
(function(SymbolLinterConfig2) {
  function is(value) {
    return Arrayable.is(value, Complex.is) || Action.is(value);
  }
  SymbolLinterConfig2.is = is;
  let Complex;
  (function(Complex2) {
    function is2(v) {
      if (!v || typeof v !== "object") {
        return false;
      }
      const value = v;
      return (value.if === void 0 || Arrayable.is(value.if, Condition.is)) && (value.then === void 0 || Action.is(value.then)) && (value.override === void 0 || Arrayable.is(value.override, Complex2.is));
    }
    Complex2.is = is2;
  })(Complex = SymbolLinterConfig2.Complex || (SymbolLinterConfig2.Complex = {}));
  let Condition;
  (function(Condition2) {
    function is2(v) {
      if (!v || typeof v !== "object") {
        return false;
      }
      const value = v;
      return (value.category === void 0 || Arrayable.is(value.category, TypePredicates.isString)) && (value.pattern === void 0 || Arrayable.is(value.pattern, TypePredicates.isString)) && (value.excludePattern === void 0 || Arrayable.is(value.excludePattern, TypePredicates.isString)) && (value.namespace === void 0 || Arrayable.is(value.namespace, TypePredicates.isString)) && (value.excludeNamespace === void 0 || Arrayable.is(value.excludeNamespace, TypePredicates.isString));
    }
    Condition2.is = is2;
  })(Condition = SymbolLinterConfig2.Condition || (SymbolLinterConfig2.Condition = {}));
  let Action;
  (function(Action2) {
    function isDeclare(value) {
      return value !== void 0 && ["block", "file", "public"].includes(value.declare);
    }
    Action2.isDeclare = isDeclare;
    function isReport(value) {
      return value !== void 0 && ["inherit", "hint", "information", "warning", "error"].includes(value.report);
    }
    Action2.isReport = isReport;
    function is2(v) {
      if (!v || typeof v !== "object") {
        return false;
      }
      const value = v;
      return isDeclare(value) || isReport(value);
    }
    Action2.is = is2;
  })(Action = SymbolLinterConfig2.Action || (SymbolLinterConfig2.Action = {}));
})(SymbolLinterConfig || (SymbolLinterConfig = {}));
var VanillaConfig = {
  env: {
    dependencies: ["@vanilla-datapack", "@vanilla-resourcepack", "@vanilla-mcdoc"],
    exclude: [
      ".*/**",
      "**/node_modules/**",
      "**/__pycache__/**"
    ],
    customResources: {},
    feature: {
      codeActions: true,
      colors: true,
      completions: true,
      documentHighlighting: true,
      documentLinks: true,
      foldingRanges: true,
      formatting: true,
      hover: true,
      inlayHint: {
        enabledNodes: [
          "boolean",
          "double",
          "float",
          "integer",
          "long",
          "mcfunction:coordinate",
          "mcfunction:vector",
          "mcfunction:command_child/unknown"
        ]
      },
      semanticColoring: true,
      selectionRanges: true,
      signatures: true
    },
    gameVersion: "Auto",
    permissionLevel: 2,
    plugins: [],
    mcmetaSummaryOverrides: {},
    enableMcdocCaching: false
  },
  format: {
    blockStateBracketSpacing: { inside: 0 },
    blockStateCommaSpacing: { before: 0, after: 1 },
    blockStateEqualSpacing: { before: 0, after: 0 },
    blockStateTrailingComma: false,
    eol: "auto",
    nbtArrayBracketSpacing: { inside: 0 },
    nbtArrayCommaSpacing: { before: 0, after: 1 },
    nbtArraySemicolonSpacing: { after: 1 },
    nbtArrayTrailingComma: false,
    nbtByteSuffix: "b",
    nbtCompoundBracketSpacing: { inside: 0 },
    nbtCompoundColonSpacing: { before: 0, after: 1 },
    nbtCompoundCommaSpacing: { before: 0, after: 1 },
    nbtCompoundTrailingComma: false,
    nbtDoubleOmitSuffix: false,
    nbtDoubleSuffix: "d",
    nbtFloatSuffix: "f",
    nbtListBracketSpacing: { inside: 0 },
    nbtListCommaSpacing: { before: 0, after: 1 },
    nbtListTrailingComma: false,
    nbtLongSuffix: "L",
    nbtShortSuffix: "s",
    selectorBracketSpacing: { inside: 0 },
    selectorCommaSpacing: { before: 0, after: 1 },
    selectorEqualSpacing: { before: 0, after: 0 },
    selectorTrailingComma: false,
    timeOmitTickUnit: false
  },
  lint: {
    blockStateSortKeys: null,
    nbtCompoundSortKeys: null,
    selectorSortKeys: null,
    commandStringQuote: null,
    nbtKeyQuote: null,
    nbtPathQuote: null,
    nbtStringQuote: null,
    selectorKeyQuote: null,
    idOmitDefaultNamespace: null,
    nameOfNbtKey: null,
    nameOfObjective: null,
    nameOfScoreHolder: null,
    nameOfTag: null,
    nameOfTeam: null,
    nbtArrayLengthCheck: true,
    nbtBoolean: null,
    nbtListLengthCheck: null,
    nbtTypeCheck: "loosely",
    undeclaredSymbol: [
      {
        if: [
          { category: RegistryCategories, namespace: "minecraft" },
          { category: [...DataFileCategories, "bossbar", "objective", "stopwatch", "team"] }
        ],
        then: { report: "warning" }
      },
      {
        if: { category: ["attribute_modifier", "attribute_modifier_uuid", "tag"] },
        then: { declare: "public" }
      },
      {
        then: { declare: "block" }
      }
    ]
  },
  snippet: {
    executeIfScoreSet: "execute if score ${1:score_holder} ${2:objective} = ${1:score_holder} ${2:objective} $0",
    summonAec: 'summon minecraft:area_effect_cloud ~ ~ ~ {Age: -2147483648, Duration: -1, WaitTime: -2147483648, Tags: ["${1:tag}"]}'
  }
};
var PartialConfig;
(function(PartialConfig2) {
  function buildConfigFromEditorSettingsSafe(spyglassmcConfiguration) {
    const result = {};
    if (!spyglassmcConfiguration || typeof spyglassmcConfiguration !== "object") {
      return result;
    }
    if (spyglassmcConfiguration.env && typeof spyglassmcConfiguration.env === "object") {
      result.env = {};
      if (typeof spyglassmcConfiguration.env.gameVersion === "string") {
        result.env.gameVersion = spyglassmcConfiguration.env.gameVersion;
      }
      if (typeof spyglassmcConfiguration.env.enableMcdocCaching === "boolean") {
        result.env.enableMcdocCaching = spyglassmcConfiguration.env.enableMcdocCaching;
      }
      if (spyglassmcConfiguration.env.feature && typeof spyglassmcConfiguration.env.feature === "object") {
        result.env.feature = {};
        if (typeof spyglassmcConfiguration.env.feature.codeActions === "boolean") {
          result.env.feature.codeActions = spyglassmcConfiguration.env.feature.codeActions;
        }
        if (typeof spyglassmcConfiguration.env.feature.colors === "boolean") {
          result.env.feature.colors = spyglassmcConfiguration.env.feature.colors;
        }
        if (typeof spyglassmcConfiguration.env.feature.completions === "boolean") {
          result.env.feature.completions = spyglassmcConfiguration.env.feature.completions;
        }
        if (typeof spyglassmcConfiguration.env.feature.documentHighlighting === "boolean") {
          result.env.feature.documentHighlighting = spyglassmcConfiguration.env.feature.documentHighlighting;
        }
        if (typeof spyglassmcConfiguration.env.feature.documentLinks === "boolean") {
          result.env.feature.documentLinks = spyglassmcConfiguration.env.feature.documentLinks;
        }
        if (typeof spyglassmcConfiguration.env.feature.foldingRanges === "boolean") {
          result.env.feature.foldingRanges = spyglassmcConfiguration.env.feature.foldingRanges;
        }
        if (typeof spyglassmcConfiguration.env.feature.formatting === "boolean") {
          result.env.feature.formatting = spyglassmcConfiguration.env.feature.formatting;
        }
        if (typeof spyglassmcConfiguration.env.feature.hover === "boolean") {
          result.env.feature.hover = spyglassmcConfiguration.env.feature.hover;
        }
        if (spyglassmcConfiguration.env.feature.inlayHint && typeof spyglassmcConfiguration.env.feature.inlayHint === "object" && Array.isArray(spyglassmcConfiguration.env.feature.inlayHint.enabledNodes)) {
          result.env.feature.inlayHint = {
            enabledNodes: spyglassmcConfiguration.env.feature.inlayHint.enabledNodes.filter((element) => typeof element === "string")
          };
        }
        if (typeof spyglassmcConfiguration.env.feature.semanticColoring === "boolean") {
          result.env.feature.semanticColoring = spyglassmcConfiguration.env.feature.semanticColoring;
        }
        if (spyglassmcConfiguration.env.feature.semanticColoring && typeof spyglassmcConfiguration.env.feature.semanticColoring === "object" && Array.isArray(spyglassmcConfiguration.env.feature.semanticColoring.disabledLanguages)) {
          result.env.feature.semanticColoring = {
            disabledLanguages: spyglassmcConfiguration.env.feature.semanticColoring.disabledLanguages.filter((element) => typeof element === "string")
          };
        }
        if (typeof spyglassmcConfiguration.env.feature.selectionRanges === "boolean") {
          result.env.feature.selectionRanges = spyglassmcConfiguration.env.feature.selectionRanges;
        }
        if (typeof spyglassmcConfiguration.env.feature.signatures === "boolean") {
          result.env.feature.signatures = spyglassmcConfiguration.env.feature.signatures;
        }
      }
    }
    return result;
  }
  PartialConfig2.buildConfigFromEditorSettingsSafe = buildConfigFromEditorSettingsSafe;
})(PartialConfig || (PartialConfig = {}));
var ConfigService = class _ConfigService extends EventDispatcher {
  project;
  defaultConfig;
  static ConfigFileNames = Object.freeze(["spyglass.json", ".spyglassrc", ".spyglassrc.json"]);
  currentEditorConfiguration = {};
  constructor(project, defaultConfig = VanillaConfig) {
    super();
    this.project = project;
    this.defaultConfig = defaultConfig;
    const handler = async ({ uri }) => {
      if (_ConfigService.isConfigFile(uri)) {
        this.emit("changed", { config: await this.load() });
      }
    };
    project.on("fileCreated", handler);
    project.on("fileModified", handler);
    project.on("fileDeleted", handler);
  }
  async onEditorConfigurationUpdate(editorConfiguration) {
    this.currentEditorConfiguration = editorConfiguration;
    this.emit("changed", { config: await this.load() });
  }
  async load() {
    const overrides = [];
    for (const projectRoot of this.project.projectRoots) {
      for (const name of _ConfigService.ConfigFileNames) {
        const uri = projectRoot + name;
        try {
          const contents = await this.project.externals.fs.readFile(uri);
          overrides.push(JSON.parse(bufferToString(contents)));
        } catch (e) {
          if (this.project.externals.error.isKind(e, "ENOENT")) {
            continue;
          }
          this.emit("error", { error: e, uri });
        }
        break;
      }
    }
    return _ConfigService.merge(this.defaultConfig, this.currentEditorConfiguration, ...overrides);
  }
  static isConfigFile(uri) {
    return _ConfigService.ConfigFileNames.some((n) => uri.endsWith(`/${n}`));
  }
  static merge(base, ...overrides) {
    return overrides.reduce(merge, (0, import_rfdc3.default)()(base));
  }
};

// vendor/Spyglass/packages/core/lib/processor/binder/Binder.js
var IsAsync = /* @__PURE__ */ Symbol("IsAsyncBinder");
var SyncBinder;
(function(SyncBinder2) {
  function create(binder) {
    return binder;
  }
  SyncBinder2.create = create;
  function is(binder) {
    return !binder[IsAsync];
  }
  SyncBinder2.is = is;
})(SyncBinder || (SyncBinder = {}));
var AsyncBinder;
(function(AsyncBinder2) {
  function create(binder) {
    return Object.assign(binder, { [IsAsync]: true });
  }
  AsyncBinder2.create = create;
  function is(binder) {
    return binder[IsAsync];
  }
  AsyncBinder2.is = is;
})(AsyncBinder || (AsyncBinder = {}));

// vendor/Spyglass/packages/core/lib/processor/binder/builtin.js
var builtin_exports = {};
__export(builtin_exports, {
  any: () => any,
  attempt: () => attempt,
  dispatchSync: () => dispatchSync,
  fallback: () => fallback,
  fallbackSync: () => fallbackSync,
  noop: () => noop,
  registerBinders: () => registerBinders,
  resourceLocation: () => resourceLocation,
  symbol: () => symbol
});

// vendor/Spyglass/packages/core/lib/processor/util.js
function traversePreOrder(node, shouldContinue, shouldCallFn, fn) {
  traversePreOrderImpl(node, shouldContinue, shouldCallFn, fn, []);
}
function traversePreOrderImpl(node, shouldContinue, shouldCallFn, fn, parents) {
  if (shouldCallFn(node, parents)) {
    fn(node, parents);
  }
  if (!node.children || !shouldContinue(node, parents)) {
    return;
  }
  for (const child of node.children ?? []) {
    parents.unshift(node);
    traversePreOrderImpl(child, shouldContinue, shouldCallFn, fn, parents);
    parents.shift();
  }
}

// vendor/Spyglass/packages/core/lib/processor/binder/builtin.js
function attempt(binder, node, ctx) {
  const tempCtx = {
    ...ctx,
    err: new ErrorReporter(ctx.err.source),
    symbols: ctx.symbols.clone()
  };
  const processAfterBinder = () => {
    StateProxy.undoChanges(node);
    const totalErrorSpan = tempCtx.err.errors.map((e) => e.range.end - e.range.start).reduce((a, b) => a + b, 0);
    return {
      errorAmount: tempCtx.err.errors.length,
      totalErrorSpan,
      updateNodeAndCtx: () => {
        ctx.err.absorb(tempCtx.err);
        StateProxy.redoChanges(node);
        tempCtx.symbols.applyDelayedEdits();
      }
    };
  };
  if (SyncBinder.is(binder)) {
    binder(node, tempCtx);
    return processAfterBinder();
  } else {
    return (async () => {
      await binder(node, tempCtx);
      return processAfterBinder();
    })();
  }
}
function any(binders) {
  if (binders.length === 0) {
    throw new Error("Expected at least one binder");
  }
  const attemptSorter = (a, b) => a.errorAmount - b.errorAmount || a.totalErrorSpan - b.totalErrorSpan;
  if (binders.every(SyncBinder.is)) {
    return SyncBinder.create((node, ctx) => {
      const attempts = binders.map((binder) => attempt(binder, node, ctx)).sort(attemptSorter);
      attempts[0].updateNodeAndCtx();
    });
  } else {
    return AsyncBinder.create(async (node, ctx) => {
      const attempts = (await Promise.all(binders.map((binder) => attempt(binder, node, ctx)))).sort(attemptSorter);
      attempts[0].updateNodeAndCtx();
    });
  }
}
var noop = SyncBinder.create(() => {
});
var fallback = AsyncBinder.create(async (node, ctx) => {
  const promises = [];
  traversePreOrder(node, (node2) => !ctx.meta.hasBinder(node2.type), (node2) => ctx.meta.hasBinder(node2.type), (node2) => {
    const binder = ctx.meta.getBinder(node2.type);
    const result = binder(node2, ctx);
    if (result instanceof Promise) {
      promises.push(result);
    }
  });
  await Promise.all(promises);
});
var fallbackSync = SyncBinder.create((node, ctx) => {
  traversePreOrder(node, (node2) => !ctx.meta.hasBinder(node2.type), (node2) => ctx.meta.hasBinder(node2.type), (node2) => {
    const binder = ctx.meta.getBinder(node2.type);
    if (SyncBinder.is(binder)) {
      binder(node2, ctx);
    } else {
      ctx.logger.warn(`[fallbackSync] Trying to run async binder for "${node2.type}"`);
    }
  });
});
var dispatchSync = SyncBinder.create((node, ctx) => {
  for (const child of node.children ?? []) {
    if (ctx.meta.hasBinder(child.type)) {
      const binder = ctx.meta.getBinder(child.type);
      binder(child, ctx);
    }
  }
});
var resourceLocation = SyncBinder.create((node, ctx) => {
  const raw = ResourceLocationNode.toString(node, "full");
  let sanitizedRaw = ResourceLocation.lengthen(node.options.namespacePathSep === "." ? raw.replace(/\./g, ResourceLocation.NamespacePathSep) : raw);
  if (node.options.implicitPath) {
    const sepIndex = sanitizedRaw.indexOf(ResourceLocation.NamespacePathSep);
    sanitizedRaw = sanitizedRaw.substring(0, sepIndex + 1) + node.options.implicitPath + sanitizedRaw.substring(sepIndex + 1);
  }
  if (node.options.category) {
    ctx.symbols.query(ctx.doc, node.isTag ? `tag/${node.options.category}` : node.options.category, sanitizedRaw).enter({
      usage: { type: node.options.usageType, node, accessType: node.options.accessType }
    });
  }
  if (node.options.pool && !node.options.allowUnknown) {
    if (!node.options.pool.includes(sanitizedRaw)) {
      ctx.err.report(localize("expected", node.options.pool), node, ErrorSeverity.Error);
    }
    return;
  }
});
var symbol = SyncBinder.create((node, ctx) => {
  if (node.value) {
    const path = node.options.parentPath ? [...node.options.parentPath, node.value] : [node.value];
    ctx.symbols.query(ctx.doc, node.options.category, ...path).enter({
      data: { subcategory: node.options.subcategory },
      usage: { type: node.options.usageType, node, accessType: node.options.accessType }
    });
  }
});
function registerBinders(meta) {
  meta.registerBinder("resource_location", resourceLocation);
  meta.registerBinder("symbol", symbol);
}

// vendor/Spyglass/packages/core/lib/processor/checker/builtin.js
var builtin_exports2 = {};
__export(builtin_exports2, {
  any: () => any2,
  attempt: () => attempt2,
  dispatchSync: () => dispatchSync2,
  fallback: () => fallback2,
  fallbackSync: () => fallbackSync2,
  noop: () => noop2,
  registerCheckers: () => registerCheckers,
  resourceLocation: () => resourceLocation2,
  symbol: () => symbol2
});
function attempt2(checker, node, ctx) {
  const tempCtx = {
    ...ctx,
    err: new ErrorReporter(ctx.err.source),
    symbols: ctx.symbols.clone()
  };
  checker(node, tempCtx);
  StateProxy.undoChanges(node);
  const totalErrorSpan = tempCtx.err.errors.map((e) => e.range.end - e.range.start).reduce((a, b) => a + b, 0);
  return {
    errorAmount: tempCtx.err.errors.length,
    totalErrorSpan,
    updateNodeAndCtx: () => {
      ctx.err.absorb(tempCtx.err);
      StateProxy.redoChanges(node);
      tempCtx.symbols.applyDelayedEdits();
    }
  };
}
function any2(checkers) {
  if (checkers.length === 0) {
    throw new Error("Expected at least one checker");
  }
  return (node, ctx) => {
    const attempts = checkers.map((checker) => attempt2(checker, node, ctx)).sort((a, b) => a.errorAmount - b.errorAmount || a.totalErrorSpan - b.totalErrorSpan);
    attempts[0].updateNodeAndCtx();
  };
}
var noop2 = () => {
};
var fallback2 = async (node, ctx) => {
  const promises = [];
  traversePreOrder(node, (node2) => !ctx.meta.hasChecker(node2.type), (node2) => ctx.meta.hasChecker(node2.type), (node2) => {
    const checker = ctx.meta.getChecker(node2.type);
    const result = checker(node2, ctx);
    if (result instanceof Promise) {
      promises.push(result);
    }
  });
  await Promise.all(promises);
};
var fallbackSync2 = async (node, ctx) => {
  const promises = [];
  traversePreOrder(node, (node2) => !ctx.meta.hasChecker(node2.type), (node2) => ctx.meta.hasChecker(node2.type), (node2) => {
    const checker = ctx.meta.getChecker(node2.type);
    const result = checker(node2, ctx);
    if (result instanceof Promise) {
      ctx.logger.warn(`[fallbackSync] Trying to run async checker for "${node2.type}"`);
    }
  });
  await Promise.all(promises);
};
var dispatchSync2 = (node, ctx) => {
  for (const child of node.children ?? []) {
    if (ctx.meta.hasChecker(child.type)) {
      const checker = ctx.meta.getChecker(child.type);
      checker(child, ctx);
    }
  }
};
var resourceLocation2 = (node, ctx) => {
};
var symbol2 = (_node, _ctx) => {
};
function registerCheckers(meta) {
  meta.registerChecker("resource_location", resourceLocation2);
  meta.registerChecker("symbol", symbol2);
}

// vendor/Spyglass/packages/core/lib/processor/codeActions/builtin.js
var builtin_exports3 = {};
__export(builtin_exports3, {
  fallback: () => fallback3,
  file: () => file,
  registerProviders: () => registerProviders
});
var fallback3 = (node, ctx) => {
  const ans = [];
  traversePreOrder(node, (node2) => Range.containsRange(node2.range, ctx.range, true), (node2) => ctx.meta.hasCodeActionProvider(node2.type), (node2) => ans.push(...ctx.meta.getCodeActionProvider(node2.type)(node2, ctx)));
  return ans;
};
var file = (node, ctx) => {
  const ans = [];
  for (const error4 of FileNode.getErrors(node)) {
    const action = error4.info?.codeAction;
    if (!action) {
      continue;
    }
    if (!Range.containsRange(error4.range, ctx.range, true)) {
      continue;
    }
    ans.push({
      ...action,
      errors: [error4]
    });
  }
  return ans;
};
function registerProviders(meta) {
  meta.registerCodeActionProvider("file", file);
}

// vendor/Spyglass/packages/core/lib/processor/ColorInfoProvider.js
var Color;
(function(Color2) {
  Color2.NamedColors = /* @__PURE__ */ new Map([
    ["aqua", 5636095],
    ["black", 0],
    ["blue", 5592575],
    ["dark_aqua", 43690],
    ["dark_blue", 170],
    ["dark_gray", 5592405],
    ["dark_green", 43520],
    ["dark_purple", 11141290],
    ["dark_red", 11141120],
    ["gold", 16755200],
    ["gray", 11184810],
    ["green", 5635925],
    ["light_purple", 16733695],
    ["red", 16733525],
    ["white", 16777215],
    ["yellow", 16777045]
  ]);
  Color2.ColorNames = [...Color2.NamedColors.keys()];
  function fromNamed(value) {
    const composite = Color2.NamedColors.get(value);
    if (composite === void 0) {
      return void 0;
    }
    return fromCompositeRGB(composite);
  }
  Color2.fromNamed = fromNamed;
  function fromDecRGBA(r, g, b, a) {
    return [r, g, b, a];
  }
  Color2.fromDecRGBA = fromDecRGBA;
  function fromDecRGB(r, g, b) {
    return fromDecRGBA(r, g, b, 1);
  }
  Color2.fromDecRGB = fromDecRGB;
  function fromIntRGBA(r, g, b, a) {
    return fromDecRGBA(r / 255, g / 255, b / 255, a / 255);
  }
  Color2.fromIntRGBA = fromIntRGBA;
  function fromIntRGB(r, g, b) {
    return fromIntRGBA(r, g, b, 255);
  }
  Color2.fromIntRGB = fromIntRGB;
  function fromHexRGB(value) {
    var bigint = parseInt(value.slice(1), 16);
    var r = bigint >> 16 & 255;
    var g = bigint >> 8 & 255;
    var b = bigint & 255;
    return fromIntRGB(r, g, b);
  }
  Color2.fromHexRGB = fromHexRGB;
  function fromCompositeRGB(value) {
    const r = value >> 16 & 255;
    const g = value >> 8 & 255;
    const b = value & 255;
    return fromIntRGB(r, g, b);
  }
  Color2.fromCompositeRGB = fromCompositeRGB;
  function fromCompositeARGB(value) {
    value |= 0;
    const a = value >>> 24 & 255;
    const r = value >>> 16 & 255;
    const g = value >>> 8 & 255;
    const b = value & 255;
    return fromIntRGBA(r, g, b, a);
  }
  Color2.fromCompositeARGB = fromCompositeARGB;
})(Color || (Color = {}));
var ColorFormat;
(function(ColorFormat2) {
  ColorFormat2[ColorFormat2["DecRGBA"] = 0] = "DecRGBA";
  ColorFormat2[ColorFormat2["DecRGB"] = 1] = "DecRGB";
  ColorFormat2[ColorFormat2["IntRGBA"] = 2] = "IntRGBA";
  ColorFormat2[ColorFormat2["IntRGB"] = 3] = "IntRGB";
  ColorFormat2[ColorFormat2["HexRGBA"] = 4] = "HexRGBA";
  ColorFormat2[ColorFormat2["HexRGB"] = 5] = "HexRGB";
  ColorFormat2[ColorFormat2["CompositeRGB"] = 6] = "CompositeRGB";
  ColorFormat2[ColorFormat2["CompositeARGB"] = 7] = "CompositeARGB";
})(ColorFormat || (ColorFormat = {}));
var ColorPresentation;
(function(ColorPresentation2) {
  function fromColorFormat(format, color, range) {
    const presentation = colorPresentation(format, color);
    return { label: presentation, text: presentation, range };
  }
  ColorPresentation2.fromColorFormat = fromColorFormat;
  function colorPresentation(format, color) {
    const round = (num) => parseFloat(num.toFixed(3));
    switch (format) {
      case ColorFormat.DecRGBA:
        return color.map((c) => round(c)).join(" ");
      case ColorFormat.DecRGB:
        return color.slice(0, 3).map((c) => round(c)).join(" ");
      case ColorFormat.IntRGBA:
        return color.map((c) => Math.round(c * 255)).join(" ");
      case ColorFormat.IntRGB:
        return color.slice(0, 3).map((c) => Math.round(c * 255)).join(" ");
      case ColorFormat.HexRGBA:
        return `#${Math.round((color[0] * 255 << 24) + (color[1] * 255 << 16) + color[2] * 255 << 8 + color[3] * 255).toString(16).padStart(8, "0")}`;
      case ColorFormat.HexRGB:
        return `#${Math.round((color[0] * 255 << 16) + (color[1] * 255 << 8) + color[2] * 255).toString(16).padStart(6, "0")}`;
      case ColorFormat.CompositeRGB:
        return `${Math.round((color[0] * 255 << 16) + (color[1] * 255 << 8) + color[2] * 255)}`;
      case ColorFormat.CompositeARGB:
        return `${Number((BigInt(Math.round(color[3] * 255)) << 24n) + (BigInt(Math.round(color[0] * 255)) << 16n) + (BigInt(Math.round(color[1] * 255)) << 8n) + BigInt(Math.round(color[2] * 255))) << 0}`;
    }
  }
})(ColorPresentation || (ColorPresentation = {}));

// vendor/Spyglass/packages/core/lib/processor/colorizer/builtin.js
var builtin_exports4 = {};
__export(builtin_exports4, {
  boolean: () => boolean,
  comment: () => comment,
  error: () => error,
  fallback: () => fallback4,
  literal: () => literal2,
  number: () => number,
  registerColorizers: () => registerColorizers,
  resourceLocation: () => resourceLocation3,
  string: () => string,
  symbol: () => symbol3
});

// vendor/Spyglass/packages/core/lib/processor/colorizer/Colorizer.js
var ColorToken;
(function(ColorToken2) {
  function create(range, type, modifiers) {
    return { range: Range.get(range), type, modifiers };
  }
  ColorToken2.create = create;
  function fillGap(tokens, targetRange, type, modifiers) {
    const ans = [];
    let nextStart = Math.min(targetRange.start, tokens[0]?.range.start ?? Infinity);
    for (const t of tokens) {
      if (t.range.start > nextStart) {
        ans.push(ColorToken2.create(Range.create(nextStart, t.range.start), type, modifiers));
      }
      ans.push(t);
      nextStart = t.range.end;
    }
    if (nextStart < targetRange.end) {
      ans.push(ColorToken2.create(Range.create(nextStart, targetRange.end), type, modifiers));
    }
    return ans;
  }
  ColorToken2.fillGap = fillGap;
})(ColorToken || (ColorToken = {}));
var ColorTokenTypes = Object.freeze([
  "comment",
  "enum",
  "enumMember",
  "escape",
  "function",
  "keyword",
  "modifier",
  "number",
  "property",
  "string",
  "struct",
  "type",
  "variable",
  // Below are custom types.
  "error",
  "literal",
  "operator",
  "resourceLocation",
  "vector"
]);
var ColorTokenModifiers = Object.freeze([
  "declaration",
  "defaultLibrary",
  "definition",
  "deprecated",
  "documentation",
  "modification",
  "readonly"
  // Below are custom modifiers.
]);

// vendor/Spyglass/packages/core/lib/processor/colorizer/builtin.js
var fallback4 = (node, ctx) => {
  const ans = [];
  traversePreOrder(node, (node2) => !ctx.meta.hasColorizer(node2.type) && (!ctx.range || Range.intersects(node2.range, ctx.range)), (node2) => ctx.meta.hasColorizer(node2.type), (node2) => {
    const colorizer = ctx.meta.getColorizer(node2.type);
    const result = colorizer(node2, ctx);
    ans.push(...result);
  });
  return Object.freeze(ans);
};
var boolean = (node) => {
  return [ColorToken.create(node, "literal")];
};
var comment = (node) => {
  return [ColorToken.create(node, "comment")];
};
var error = (node) => {
  return [];
};
var literal2 = (node) => {
  return [ColorToken.create(node, node.options.colorTokenType ?? "literal")];
};
var number = (node) => {
  return [ColorToken.create(node, "number")];
};
var resourceLocation3 = (node, _ctx) => {
  let type;
  switch (node.options.category) {
    case "function":
    case "tag/function":
      type = "function";
      break;
    default:
      type = "resourceLocation";
      break;
  }
  return [ColorToken.create(node, type)];
};
var string = (node, ctx) => {
  if (node.children) {
    const colorizer = ctx.meta.getColorizer(node.children[0].type);
    const result = colorizer(node.children[0], ctx);
    return ColorToken.fillGap(result, node.range, node.options.colorTokenType ?? "string");
  } else {
    return [ColorToken.create(node, node.options.colorTokenType ?? "string")];
  }
};
var symbol3 = (node) => {
  return [ColorToken.create(node, "variable")];
};
function registerColorizers(meta) {
  meta.registerColorizer("boolean", boolean);
  meta.registerColorizer("comment", comment);
  meta.registerColorizer("error", error);
  meta.registerColorizer("float", number);
  meta.registerColorizer("integer", number);
  meta.registerColorizer("long", number);
  meta.registerColorizer("literal", literal2);
  meta.registerColorizer("resource_location", resourceLocation3);
  meta.registerColorizer("string", string);
  meta.registerColorizer("symbol", symbol3);
}

// vendor/Spyglass/packages/core/lib/processor/completer/builtin.js
var builtin_exports5 = {};
__export(builtin_exports5, {
  boolean: () => boolean2,
  dispatch: () => dispatch,
  escapeString: () => escapeString,
  fallback: () => fallback5,
  file: () => file2,
  literal: () => literal3,
  noop: () => noop3,
  normalizeResourceLocationLabels: () => normalizeResourceLocationLabels,
  record: () => record,
  registerCompleters: () => registerCompleters,
  resourceLocation: () => resourceLocation4,
  string: () => string2,
  symbol: () => symbol4
});
var import_binary_search3 = __toESM(require_binary_search(), 1);

// vendor/Spyglass/packages/core/lib/processor/completer/Completer.js
var CompletionItem;
(function(CompletionItem2) {
  function create(label, range, other) {
    const shouldEscape = other?.insertText === void 0 && needsEscape(label);
    return {
      ...other,
      label,
      range: Range.get(range),
      ...shouldEscape ? { insertText: escape(label) } : {}
    };
  }
  CompletionItem2.create = create;
  function needsEscape(textToInsert) {
    return /[\\$}]/.test(textToInsert);
  }
  CompletionItem2.needsEscape = needsEscape;
  function escape(textToInsert) {
    return textToInsert.replace(/([\\$}])/g, "\\$1");
  }
  CompletionItem2.escape = escape;
  function unescape(textToInsert) {
    return textToInsert.replace(/\\([\\$}])/g, "$1");
  }
  CompletionItem2.unescape = unescape;
})(CompletionItem || (CompletionItem = {}));

// vendor/Spyglass/packages/core/lib/processor/completer/builtin.js
var dispatch = (node, ctx) => {
  const child = AstNode.findShallowestChild({
    node,
    needle: ctx.offset,
    endInclusive: true,
    predicate: (n) => ctx.meta.hasCompleter(n.type)
  });
  return child ? ctx.meta.getCompleter(child.type)(child, ctx) : [];
};
var fallback5 = dispatch;
var boolean2 = (node, ctx) => {
  return [
    CompletionItem.create("false", node, {
      kind: 21
      /* CompletionKind.Constant */
    }),
    CompletionItem.create("true", node, {
      kind: 21
      /* CompletionKind.Constant */
    })
  ];
};
var file2 = (node, ctx) => {
  const completer = ctx.meta.getCompleterForLanguageID(ctx.doc.languageId);
  return completer(node.children[0], ctx);
};
var literal3 = (node) => {
  const kind = (/* @__PURE__ */ new Map([
    [
      "enum",
      13
      /* CompletionKind.Enum */
    ],
    [
      "enumMember",
      20
      /* CompletionKind.EnumMember */
    ],
    [
      "function",
      3
      /* CompletionKind.Function */
    ],
    [
      "keyword",
      14
      /* CompletionKind.Keyword */
    ],
    [
      "literal",
      14
      /* CompletionKind.Keyword */
    ],
    [
      "number",
      21
      /* CompletionKind.Constant */
    ],
    [
      "operator",
      24
      /* CompletionKind.Operator */
    ],
    [
      "property",
      10
      /* CompletionKind.Property */
    ],
    [
      "resourceLocation",
      17
      /* CompletionKind.File */
    ],
    [
      "variable",
      6
      /* CompletionKind.Variable */
    ]
  ])).get(node.options.colorTokenType ?? "keyword") ?? 14;
  return node.options.pool.map((v) => CompletionItem.create(v, node, { kind })) ?? [];
};
var noop3 = () => [];
var prefixed = (node, ctx) => {
  const child = node.children.find((c) => c.type !== "literal");
  if (!child) {
    return [CompletionItem.create("!", node)];
  }
  const childItems = dispatch(child, ctx);
  return childItems.map((item) => ({
    ...item,
    label: node.prefix + item.label,
    filterText: node.prefix + (item.filterText ?? item.label),
    insertText: node.prefix + (item.insertText ?? item.label)
  }));
};
function record(o) {
  return (node, ctx) => {
    if (!node.innerRange || !Range.contains(node.innerRange, ctx.offset, true)) {
      return [];
    }
    const completeKeys = (pair2) => o.key(node, pair2, ctx, pair2?.key ?? ctx.offset, false, false, existingKeys);
    const completePairs = (pair2) => o.key(node, pair2, ctx, pair2 ?? ctx.offset, true, hasNextPair || !!pair2?.end, existingKeys);
    const existingKeys = node.children.filter((n) => !!n.key).map((n) => n.key);
    const index = (0, import_binary_search3.default)(node.children, ctx.offset, (n, o2) => n.end ? Range.compareOffset(Range.translate(n, 0, -1), o2, true) : Range.compareOffset(n.range, o2, true));
    const pair = index >= 0 ? node.children[index] : void 0;
    const hasNextPair = !!node.children.find((n) => n.range.start > ctx.offset);
    if (!pair) {
      return completePairs(void 0);
    }
    const { key, sep, value } = pair;
    if (!key && !sep && !value) {
      return completePairs(void 0);
    }
    if (key && Range.contains(key, ctx.offset, true) || sep && ctx.offset <= sep.start) {
      if (!value || Range.isEmpty(value.range)) {
        return completePairs(pair);
      }
      return completeKeys(pair);
    }
    if (value && ctx.offset < value.range.start) {
      return o.value(node, pair, ctx, ctx.offset);
    }
    if (value && Range.contains(value, ctx.offset, true) || sep && ctx.offset >= sep.end || key && ctx.offset > key.range.end) {
      return o.value(node, pair, ctx, value ?? ctx.offset);
    }
    return [];
  };
}
function normalizeResourceLocationLabels(pool, node, ctx) {
  const config = LinterConfigValue.destruct(ctx.config.lint.idOmitDefaultNamespace);
  const includeEmptyNamespace = !node.options.requireCanonical && node.namespace === "";
  const includeDefaultNamespace = node.options.requireCanonical || config?.ruleValue !== true;
  const excludeDefaultNamespace = !node.options.requireCanonical && config?.ruleValue !== false;
  const filterPool = (rawPool) => {
    if (!node.options.implicitPath) {
      return rawPool;
    }
    const ans2 = [];
    for (const id of rawPool) {
      const sep = id.indexOf(ResourceLocation.NamespacePathSep);
      const path = id.slice(sep + 1);
      if (path.startsWith(node.options.implicitPath)) {
        ans2.push(id.slice(0, sep + 1) + path.slice(node.options.implicitPath.length));
      }
    }
    return ans2;
  };
  const defaultNsPrefix = ResourceLocation.DefaultNamespace + ResourceLocation.NamespacePathSep;
  const defaultNsIds = [];
  const otherIds = [];
  for (const id of filterPool(pool)) {
    if (id.startsWith(defaultNsPrefix)) {
      defaultNsIds.push(id);
    } else {
      otherIds.push(id);
    }
  }
  const ans = [
    ...otherIds,
    ...includeDefaultNamespace ? defaultNsIds : [],
    ...excludeDefaultNamespace ? defaultNsIds.map((id) => id.slice(defaultNsPrefix.length)) : [],
    ...includeEmptyNamespace ? defaultNsIds.map((id) => id.slice(ResourceLocation.DefaultNamespace.length)) : []
  ];
  if (node.options.namespacePathSep === ".") {
    return ans.map((v) => v.replace(ResourceLocation.NamespacePathSep, "."));
  }
  return ans;
}
var resourceLocation4 = (node, ctx) => {
  const getPool = (category) => {
    const symbols = ctx.symbols.getVisibleSymbols(category, ctx.doc.uri);
    const declarations = Object.entries(symbols).flatMap(([key, symbol5]) => SymbolUtil.isDeclared(symbol5) ? [key] : []);
    return normalizeResourceLocationLabels(declarations, node, ctx);
  };
  const pool = node.options.pool ? normalizeResourceLocationLabels(node.options.pool, node, ctx) : [
    ...!node.options.requireTag ? getPool(node.options.category) : [],
    ...node.options.allowTag ? getPool(`tag/${node.options.category}`).map((v) => `${ResourceLocation.TagPrefix}${v}`) : []
  ];
  const items = pool.map((v) => CompletionItem.create(v, node, {
    kind: 3
    /* CompletionKind.Function */
  }));
  if (node.options.category) {
    const symbols = ctx.symbols.getVisibleSymbols(node.options.category, ctx.doc.uri);
    const thisKey = Object.entries(symbols).flatMap(([key, symbol5]) => {
      if ((symbol5.declaration?.[0] ?? symbol5.definition?.[0])?.uri === ctx.doc.uri) {
        return [key];
      }
      return [];
    });
    if (thisKey.length > 0) {
      items.push(CompletionItem.create("THIS", node, {
        kind: 15,
        insertText: thisKey[0],
        detail: thisKey[0]
      }));
    }
  }
  return items;
};
var string2 = (node, ctx) => {
  if (node.children?.length) {
    return dispatch(node.children[0], ctx).map((item) => ({
      ...item,
      filterText: escapeString(item.filterText ?? item.label, node.quote),
      insertText: escapeString(item.insertText ?? item.label, node.quote)
    }));
  }
  if (node.options.quotes && node.value === "") {
    return node.options.quotes.map((q) => CompletionItem.create(`${q}${q}`, node, {
      insertText: `${q}$1${q}`,
      kind: 12
    }));
  }
  return [];
};
function escapeString(value, quote2) {
  if (!quote2) {
    return value;
  }
  value = CompletionItem.unescape(value);
  value = value.replaceAll("\\", "\\\\").replaceAll(quote2, '\\"');
  return CompletionItem.escape(value);
}
var symbol4 = (node, ctx) => {
  const path = node.options.parentPath ?? [];
  const symbols = ctx.symbols.query(ctx.doc, node.options.category, ...path).visibleMembers;
  return Object.entries(symbols).filter(([k, v]) => SymbolUtil.isDeclared(v)).map(([k, v]) => CompletionItem.create(k, node, {
    kind: 6
    /* CompletionKind.Variable */
  }));
};
function registerCompleters(meta) {
  meta.registerCompleter("boolean", boolean2);
  meta.registerCompleter("comment", noop3);
  meta.registerCompleter("float", noop3);
  meta.registerCompleter("integer", noop3);
  meta.registerCompleter("long", noop3);
  meta.registerCompleter("literal", literal3);
  meta.registerCompleter("prefixed", prefixed);
  meta.registerCompleter("resource_location", resourceLocation4);
  meta.registerCompleter("string", string2);
  meta.registerCompleter("symbol", symbol4);
}

// vendor/Spyglass/packages/core/lib/processor/formatter/builtin.js
var builtin_exports6 = {};
__export(builtin_exports6, {
  boolean: () => boolean3,
  comment: () => comment2,
  error: () => error2,
  fallback: () => fallback6,
  file: () => file3,
  float: () => float,
  integer: () => integer,
  literal: () => literal4,
  long: () => long,
  registerFormatters: () => registerFormatters,
  resourceLocation: () => resourceLocation5,
  string: () => string3
});
var fallback6 = (node) => {
  throw new Error(`No formatter registered for type ${node.type}`);
};
var error2 = (node) => {
  return "";
};
var file3 = (node, ctx) => {
  return node.children.map((child) => {
    return ctx.meta.getFormatter(child.type)(child, ctx);
  }).join("");
};
var boolean3 = (node) => {
  return node.value ? "true" : "false";
};
var comment2 = (node) => {
  return node.prefix + node.comment;
};
var float = (node) => {
  return node.value.toString();
};
var integer = (node) => {
  return node.value.toFixed();
};
var literal4 = (node) => {
  return node.value;
};
var long = (node) => {
  return node.value.toString();
};
var resourceLocation5 = (node) => {
  return ResourceLocationNode.toString(node, "origin", true);
};
var string3 = (node) => {
  return `"${node.value}"`;
};
function registerFormatters(meta) {
  meta.registerFormatter("error", error2);
  meta.registerFormatter("file", file3);
  meta.registerFormatter("boolean", boolean3);
  meta.registerFormatter("comment", comment2);
  meta.registerFormatter("float", float);
  meta.registerFormatter("integer", integer);
  meta.registerFormatter("long", long);
  meta.registerFormatter("literal", literal4);
  meta.registerFormatter("resource_location", resourceLocation5);
  meta.registerFormatter("string", string3);
}

// vendor/Spyglass/packages/core/lib/processor/formatter/Formatter.js
function formatterContextIndentation(ctx, additionalLevels = 0) {
  const total = ctx.indentLevel + additionalLevels;
  return ctx.insertSpaces ? " ".repeat(total * ctx.tabSize) : "	".repeat(total);
}

// vendor/Spyglass/packages/core/lib/processor/linter/builtin.js
var builtin_exports7 = {};
__export(builtin_exports7, {
  configValidator: () => configValidator,
  nameConvention: () => nameConvention,
  noop: () => noop4,
  quote: () => quote,
  registerLinters: () => registerLinters
});

// vendor/Spyglass/packages/core/lib/processor/linter/builtin/nbtBoolean.js
var BooleanLiteralPattern = /^(?:true|false)$/i;
var nbtBoolean = (node, ctx) => {
  if (node.typeDef?.kind !== "boolean") {
    return;
  }
  const raw = ctx.src.slice(node.range.start, node.range.end);
  const isLiteral = BooleanLiteralPattern.test(raw);
  if (ctx.ruleValue === false) {
    if (!isLiteral) {
      return;
    }
    ctx.err.lint(localize("expected-got", localize("nbt.node.byte"), localeQuote(raw)), node, {
      codeAction: {
        title: localize("code-action.nbt-type-to-byte"),
        isPreferred: true,
        changes: [
          {
            type: "edit",
            range: Range.get(node.range),
            text: node.value === 0 ? "0b" : "1b"
          }
        ]
      }
    });
    return;
  }
  if (isLiteral) {
    return;
  }
  const literal5 = node.value === 0 ? "false" : "true";
  ctx.err.lint(localize("expected", literal5), node, {
    codeAction: {
      title: localize("code-action.nbt-byte-to-literal"),
      isPreferred: true,
      changes: [{ type: "edit", range: Range.get(node.range), text: literal5 }]
    }
  });
};

// vendor/Spyglass/packages/core/lib/processor/linter/builtin/selectorSortKeys.js
var selectorSortKeys = (node, ctx) => {
  const expectedOrder = ctx.ruleValue;
  const pairs = node.children;
  const ranks = pairs.map((pair) => pair.key ? expectedOrder.indexOf(pair.key.value) : -1);
  let lastRank = -1;
  for (const rank of ranks) {
    if (rank === -1) {
      continue;
    }
    if (rank < lastRank) {
      const info = {};
      if (node.innerRange) {
        info.codeAction = {
          title: localize("code-action.selector-sort-keys"),
          isPreferred: true,
          changes: [
            {
              type: "edit",
              range: Range.get(node.innerRange),
              text: sort(node, ranks, ctx)
            }
          ]
        };
      }
      ctx.err.lint(localize("unsorted-keys"), node, info);
      return;
    }
    lastRank = rank;
  }
};
function sort(node, ranks, ctx) {
  const pairs = node.children;
  const sortedIndices = ranks.map((rank, index) => ({ index, rank: rank === -1 ? Number.MAX_SAFE_INTEGER : rank })).sort((a, b) => a.rank - b.rank || a.index - b.index).map(({ index }) => index);
  const bodyEnds = pairs.map((pair) => pair.value?.range.end ?? pair.end?.start ?? pair.range.end);
  const bodies = pairs.map((pair, index) => ctx.src.slice(pair.range.start, bodyEnds[index]));
  const separators = pairs.map((_, index) => ctx.src.slice(bodyEnds[index], index + 1 < pairs.length ? pairs[index + 1].range.start : node.innerRange.end));
  const prefix = ctx.src.slice(node.innerRange.start, pairs[0].range.start);
  return prefix + sortedIndices.map((pairIndex, slot) => bodies[pairIndex] + separators[slot]).join("");
}

// vendor/Spyglass/packages/core/lib/processor/linter/builtin/undeclaredSymbol.js
var undeclaredSymbol = (node, ctx) => {
  if (!node.symbol || SymbolUtil.isDeclared(node.symbol)) {
    return;
  }
  const action = getAction(ctx.ruleValue, node.symbol, ctx);
  if (SymbolLinterConfig.Action.isDeclare(action)) {
    ctx.symbols.query({ doc: ctx.doc, node }, node.symbol.category, ...node.symbol.path).amend({
      data: { visibility: getVisibility(action.declare) },
      usage: { type: "declaration", node }
    });
  }
  if (SymbolLinterConfig.Action.isReport(action)) {
    const info = {};
    const uriBuilder = ctx.meta.getUriBuilder(node.symbol.category);
    if (uriBuilder) {
      const uri = uriBuilder(node.symbol.identifier, ctx);
      if (uri) {
        info.codeAction = {
          title: localize("code-action.create-undeclared-file", node.symbol.category, localeQuote(node.symbol.identifier)),
          changes: [{ type: "create", uri }]
        };
      }
    }
    const severityOverride = action.report === "inherit" ? void 0 : LinterSeverity.toErrorSeverity(action.report);
    ctx.err.lint(localize("linter.undeclared-symbol.message", node.symbol.category, localeQuote(node.symbol.identifier)), node, info, severityOverride);
  }
};
function getAction(config, symbol5, ctx) {
  if (SymbolLinterConfig.Action.is(config)) {
    return config;
  }
  function test(conditions) {
    function testSingleCondition(condition) {
      const resourceLocation6 = ResourceLocation.lengthen(symbol5.identifier);
      const namespace = resourceLocation6.slice(0, resourceLocation6.indexOf(ResourceLocation.NamespacePathSep));
      return (condition.category ? Arrayable.toArray(condition.category).includes(symbol5.category) : true) && (condition.namespace ? Arrayable.toArray(condition.namespace).includes(namespace) : true) && (condition.excludeNamespace ? !Arrayable.toArray(condition.excludeNamespace).includes(namespace) : true) && (condition.pattern ? Arrayable.toArray(condition.pattern).some((p) => new RegExp(p).test(symbol5.identifier)) : true) && (condition.excludePattern ? !Arrayable.toArray(condition.excludePattern).some((p) => new RegExp(p).test(symbol5.identifier)) : true);
    }
    try {
      return Arrayable.toArray(conditions).some(testSingleCondition);
    } catch (e) {
      ctx.logger.error("[undeclaredSymbol#getAction] Likely encountered an illegal regular expression in the config", e);
      return false;
    }
  }
  function evaluateComplexes(complexes) {
    for (const complex of Arrayable.toArray(complexes)) {
      if (complex.if && !test(complex.if)) {
        continue;
      }
      return complex.override ? evaluateComplexes(complex.override) ?? complex.then : complex.then;
    }
    return void 0;
  }
  return evaluateComplexes(config);
}
function getVisibility(input) {
  switch (input) {
    case "block":
      return 0;
    case "file":
      return 1;
    case "public":
      return 2;
  }
}

// vendor/Spyglass/packages/core/lib/processor/linter/builtin.js
var noop4 = () => {
};
function nameConvention(key) {
  return (node, ctx) => {
    if (typeof node[key] !== "string") {
      throw new Error(`Trying to access property "${key}" of node type "${node.type}"`);
    }
    const name = node[key];
    try {
      const regex = new RegExp(ctx.ruleValue);
      if (!name.match(regex)) {
        ctx.err.lint(localize("linter.name-convention.illegal", localeQuote(name), localeQuote(ctx.ruleValue)), node);
      }
    } catch (e) {
      ctx.logger.error(`[nameConvention linter] The value \u201C${ctx.ruleValue}\u201D set for rule \u201C${ctx.ruleName}\u201D is not a valid regular expression.`, e);
    }
  };
}
var quote = (node, ctx) => {
  const config = ctx.ruleValue;
  const options = StateProxy.dereference(node.options);
  if (!options.quotes?.length) {
    return;
  }
  const mustValueBeQuoted = ctx.ruleName === "nbtStringQuote" && isSnbtPrimitive(node.value) ? true : options.unquotable ? node.value === "" && options.unquotable.allowEmpty !== true || [...node.value].some((c) => !isAllowedCharacter(c, options.unquotable)) : true;
  const isQuoteRequired = config.always || mustValueBeQuoted;
  const isQuoteProhibited = config.always === false && !mustValueBeQuoted;
  const currentQuote = node.quote;
  if (isQuoteRequired) {
    if (currentQuote === void 0) {
      const codeAction = quoteAction(node, getExpectedQuote(node.value, config));
      ctx.err.lint(localize("expected", localize("quote")), node, codeAction ? { codeAction } : void 0);
    } else if (config.type) {
      const expectedQuote = getExpectedQuote(node.value, config);
      if (currentQuote !== expectedQuote) {
        const codeAction = quoteAction(node, expectedQuote);
        ctx.err.lint(config.avoidEscape ? localize(expectedQuote === '"' ? "quote_prefer_double" : "quote_prefer_single") : localize("expected-got", localeQuote(expectedQuote), localeQuote(currentQuote)), node, codeAction ? { codeAction } : void 0);
      }
    }
  } else if (isQuoteProhibited && currentQuote !== void 0) {
    const codeAction = canSafelyEditString(node) ? {
      title: localize("code-action.string-unquote"),
      isPreferred: true,
      changes: [{ type: "edit", range: Range.get(node.range), text: node.value }]
    } : void 0;
    ctx.err.lint(localize("expected", localize("unquoted-string")), node, codeAction ? { codeAction } : void 0);
  }
};
var SnbtBooleanPattern = /^(?:true|false)$/i;
var SnbtIntegerPattern = /^[-+]?(?:0|[1-9][0-9]*)(?:b|s|l)?$/i;
var SnbtFloatWithSuffixPattern = /^[-+]?(?:[0-9]+\.?|[0-9]*\.[0-9]+)(?:e[-+]?[0-9]+)?[fd]$/i;
var SnbtDoublePattern = /^[-+]?(?:[0-9]+\.|[0-9]*\.[0-9]+)(?:e[-+]?[0-9]+)?$/i;
function isSnbtPrimitive(value) {
  return SnbtBooleanPattern.test(value) || SnbtIntegerPattern.test(value) || SnbtFloatWithSuffixPattern.test(value) || SnbtDoublePattern.test(value);
}
function getExpectedQuote(value, config) {
  const preferred = config.type === "single" ? "'" : '"';
  if (config.avoidEscape && value.includes(preferred)) {
    return preferred === '"' ? "'" : '"';
  }
  return preferred;
}
function quoteAction(node, quote2) {
  if (!canSafelyEditString(node)) {
    return void 0;
  }
  const escaped = node.value.replace(/[\\'"]/g, (c) => c === "\\" || c === quote2 ? `\\${c}` : c);
  return {
    title: localize(quote2 === '"' ? "code-action.string-double-quote" : "code-action.string-single-quote"),
    isPreferred: true,
    changes: [{ type: "edit", range: Range.get(node.range), text: `${quote2}${escaped}${quote2}` }]
  };
}
var ControlCharacterPattern = /[\u0000-\u001f]/;
function canSafelyEditString(node) {
  if (ControlCharacterPattern.test(node.value)) {
    return false;
  }
  for (let ancestor = node.parent; ancestor; ancestor = ancestor.parent) {
    if (StringBaseNode.is(ancestor)) {
      const decodedRange = IndexMap.toOuterRange(ancestor.valueMap, Range.create(0, ancestor.value.length));
      if (Range.containsRange(decodedRange, node.range, true) || Range.containsRange(ancestor.range, node.range, true)) {
        return false;
      }
    }
  }
  return true;
}
function isRecordKeyOf(node, recordType) {
  const pair = node.parent;
  return PairNode.is(pair) && pair.key === node && pair.parent?.type === recordType;
}
function hasStringTypeDefinition(node) {
  const typeDef = node.typeDef;
  return typeDef?.kind === "string" || typeDef?.kind === "union" && typeDef.members?.some((member) => member.kind === "string") === true;
}
function isNamedSymbolOf(node, category) {
  return node.symbol?.category === category && typeof node.value === "string";
}
var configValidator;
(function(configValidator2) {
  function getDocLink(name) {
    return `https://spyglassmc.com/user/lint/${name}`;
  }
  function wrapError(name, msg) {
    return `[Invalid Linter Config] [${name}] ${localize("linter-config-validator.wrapper", msg, getDocLink(name))}`;
  }
  function nameConvention2(name, val, logger) {
    if (typeof val !== "string") {
      logger.error(wrapError(name, localize("linter-config-validator.name-convention.type")));
      return false;
    }
    try {
      new RegExp(val);
    } catch (e) {
      logger.error(wrapError(name, localize("")), e);
      return false;
    }
    return true;
  }
  configValidator2.nameConvention = nameConvention2;
  function symbolLinterConfig(_name, value, _logger) {
    return SymbolLinterConfig.is(value);
  }
  configValidator2.symbolLinterConfig = symbolLinterConfig;
  function quoteConfig(name, value, logger) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      logger.error(wrapError(name, "Expects an object"));
      return false;
    }
    const { always, avoidEscape, type } = value;
    if (always !== void 0 && typeof always !== "boolean") {
      logger.error(wrapError(name, "Expects \u201Calways\u201D to be a boolean"));
      return false;
    }
    if (typeof (avoidEscape ?? false) !== "boolean") {
      logger.error(wrapError(name, "Expects \u201CavoidEscape\u201D to be a boolean or null"));
      return false;
    }
    if (type !== void 0 && type !== "double" && type !== "single") {
      logger.error(wrapError(name, "Expects \u201Ctype\u201D to be either \u201Cdouble\u201D or \u201Csingle\u201D"));
      return false;
    }
    return true;
  }
  configValidator2.quoteConfig = quoteConfig;
  function stringArray(name, value, logger) {
    if (!Array.isArray(value) || value.some((v) => typeof v !== "string")) {
      logger.error(wrapError(name, "Expects an array of strings"));
      return false;
    }
    return true;
  }
  configValidator2.stringArray = stringArray;
  function boolean5(name, value, logger) {
    if (typeof value !== "boolean") {
      logger.error(wrapError(name, "Expects a boolean"));
      return false;
    }
    return true;
  }
  configValidator2.boolean = boolean5;
})(configValidator || (configValidator = {}));
function registerLinters(meta) {
  meta.registerLinter("selectorSortKeys", {
    configValidator: configValidator.stringArray,
    linter: selectorSortKeys,
    nodePredicate: (n) => n.type === "mcfunction:entity_selector/arguments"
  });
  meta.registerLinter("commandStringQuote", {
    configValidator: configValidator.quoteConfig,
    linter: quote,
    nodePredicate: (n) => n.type === "string" && n.parent?.type === "mcfunction:command_child"
  });
  meta.registerLinter("nbtKeyQuote", {
    configValidator: configValidator.quoteConfig,
    linter: quote,
    nodePredicate: (n) => n.type === "nbt:string" && isRecordKeyOf(n, "nbt:compound")
  });
  meta.registerLinter("nbtPathQuote", {
    configValidator: configValidator.quoteConfig,
    linter: quote,
    nodePredicate: (n) => n.type === "nbt:string" && n.parent?.type === "nbt:path/key"
  });
  meta.registerLinter("nbtStringQuote", {
    configValidator: configValidator.quoteConfig,
    linter: quote,
    nodePredicate: (n) => n.type === "nbt:string" && !isRecordKeyOf(n, "nbt:compound") && n.parent?.type !== "nbt:path/key" && hasStringTypeDefinition(n)
  });
  meta.registerLinter("selectorKeyQuote", {
    configValidator: configValidator.quoteConfig,
    linter: quote,
    nodePredicate: (n) => n.type === "string" && isRecordKeyOf(n, "mcfunction:entity_selector/arguments")
  });
  meta.registerLinter("nameOfObjective", {
    configValidator: configValidator.nameConvention,
    linter: nameConvention("value"),
    nodePredicate: (n) => isNamedSymbolOf(n, "objective")
  });
  meta.registerLinter("nameOfScoreHolder", {
    configValidator: configValidator.nameConvention,
    linter: nameConvention("value"),
    nodePredicate: (n) => isNamedSymbolOf(n, "score_holder")
  });
  meta.registerLinter("nameOfTag", {
    configValidator: configValidator.nameConvention,
    linter: nameConvention("value"),
    nodePredicate: (n) => isNamedSymbolOf(n, "tag")
  });
  meta.registerLinter("nameOfTeam", {
    configValidator: configValidator.nameConvention,
    linter: nameConvention("value"),
    nodePredicate: (n) => isNamedSymbolOf(n, "team")
  });
  meta.registerLinter("nbtBoolean", {
    configValidator: configValidator.boolean,
    linter: nbtBoolean,
    nodePredicate: (n) => n.type === "nbt:byte"
  });
  meta.registerLinter("undeclaredSymbol", {
    configValidator: configValidator.symbolLinterConfig,
    linter: undeclaredSymbol,
    nodePredicate: (n) => n.symbol && !McdocCategories.includes(n.symbol.category)
  });
}

// vendor/Spyglass/packages/core/lib/service/ErrorReporter.js
var ErrorReporter = class {
  source;
  errors = [];
  constructor(source) {
    this.source = source;
  }
  /**
   * Reports a new error.
   */
  report(message, range, severity = ErrorSeverity.Error, info) {
    if (message.trim() === "") {
      throw new Error("Tried to report an error with no message");
    }
    this.errors.push(LanguageError.create(message, Range.get(range), severity, info, this.source));
  }
  /**
   * @returns All reported errors, and then clears the error stack.
   */
  dump() {
    const ans = Object.freeze(this.errors);
    this.errors = [];
    return ans;
  }
  /**
   * Adds all errors from another reporter's error stack to the current reporter.
   * This method does not affect the passed-in reporter.
   */
  absorb(reporter) {
    this.errors.push(...reporter.errors);
  }
};
var LinterErrorReporter = class _LinterErrorReporter extends ErrorReporter {
  ruleName;
  ruleSeverity;
  constructor(ruleName, ruleSeverity, source) {
    super(source);
    this.ruleName = ruleName;
    this.ruleSeverity = ruleSeverity;
  }
  lint(message, range, info, severityOverride) {
    return this.report(localize("linter.diagnostic-message-wrapper", message, this.ruleName), range, severityOverride ?? this.ruleSeverity, info);
  }
  static fromErrorReporter(reporter, ruleName, ruleSeverity) {
    const ans = new _LinterErrorReporter(ruleName, ruleSeverity, reporter.source);
    ans.errors = reporter.errors;
    return ans;
  }
};

// vendor/Spyglass/packages/core/lib/service/Context.js
var ContextBase;
(function(ContextBase2) {
  function create(project) {
    return {
      fs: project.fs,
      isDebugging: project.isDebugging,
      logger: project.logger,
      meta: project.meta,
      profilers: project.profilers,
      roots: project.roots,
      project: project.ctx
    };
  }
  ContextBase2.create = create;
})(ContextBase || (ContextBase = {}));
var ParserContext;
(function(ParserContext2) {
  function create(project, opts) {
    return {
      ...ContextBase.create(project),
      config: project.config,
      doc: opts.doc,
      err: opts.err ?? new ErrorReporter(project.ctx["errorSource"])
    };
  }
  ParserContext2.create = create;
})(ParserContext || (ParserContext = {}));
var ProcessorContext;
(function(ProcessorContext2) {
  function create(project, opts) {
    return {
      ...ContextBase.create(project),
      config: project.config,
      doc: opts.doc,
      src: opts.src ?? new ReadonlySource(opts.doc.getText()),
      symbols: project.symbols
    };
  }
  ProcessorContext2.create = create;
})(ProcessorContext || (ProcessorContext = {}));
var ProcessorWithRangeContext;
(function(ProcessorWithRangeContext2) {
  function create(project, opts) {
    return { ...ProcessorContext.create(project, opts), range: opts.range };
  }
  ProcessorWithRangeContext2.create = create;
})(ProcessorWithRangeContext || (ProcessorWithRangeContext = {}));
var ProcessorWithOffsetContext;
(function(ProcessorWithOffsetContext2) {
  function create(project, opts) {
    return { ...ProcessorContext.create(project, opts), offset: opts.offset };
  }
  ProcessorWithOffsetContext2.create = create;
})(ProcessorWithOffsetContext || (ProcessorWithOffsetContext = {}));
var BinderContext;
(function(BinderContext2) {
  function create(project, opts) {
    return {
      ...ProcessorContext.create(project, opts),
      err: opts.err ?? new ErrorReporter(project.ctx["errorSource"]),
      ensureBindingStarted: project.ensureBindingStarted?.bind(project)
    };
  }
  BinderContext2.create = create;
})(BinderContext || (BinderContext = {}));
var CheckerContext;
(function(CheckerContext2) {
  function create(project, opts) {
    return {
      ...ProcessorContext.create(project, opts),
      err: opts.err ?? new ErrorReporter(project.ctx["errorSource"]),
      ensureBindingStarted: project.ensureBindingStarted?.bind(project)
    };
  }
  CheckerContext2.create = create;
})(CheckerContext || (CheckerContext = {}));
var LinterContext;
(function(LinterContext2) {
  function create(project, opts) {
    return {
      ...ProcessorContext.create(project, opts),
      err: opts.err,
      queueLint: opts.queueLint,
      ruleName: opts.ruleName,
      ruleValue: opts.ruleValue
    };
  }
  LinterContext2.create = create;
})(LinterContext || (LinterContext = {}));
var FormatterContext;
(function(FormatterContext2) {
  function create(project, opts) {
    return {
      ...ProcessorContext.create(project, opts),
      ...opts,
      indentLevel: 0,
      indent(additionalLevels) {
        return formatterContextIndentation(this, additionalLevels);
      }
    };
  }
  FormatterContext2.create = create;
})(FormatterContext || (FormatterContext = {}));
var CodeActionProviderContext;
(function(CodeActionProviderContext2) {
  function create(project, opts) {
    return { ...ProcessorContext.create(project, opts), range: opts.range };
  }
  CodeActionProviderContext2.create = create;
})(CodeActionProviderContext || (CodeActionProviderContext = {}));
var ColorizerContext;
(function(ColorizerContext2) {
  function create(project, opts) {
    return ProcessorWithRangeContext.create(project, opts);
  }
  ColorizerContext2.create = create;
})(ColorizerContext || (ColorizerContext = {}));
var CompleterContext;
(function(CompleterContext2) {
  function create(project, opts) {
    return {
      ...ProcessorContext.create(project, opts),
      offset: opts.offset,
      triggerCharacter: opts.triggerCharacter
    };
  }
  CompleterContext2.create = create;
})(CompleterContext || (CompleterContext = {}));
var SignatureHelpProviderContext;
(function(SignatureHelpProviderContext2) {
  function create(project, opts) {
    return ProcessorWithOffsetContext.create(project, opts);
  }
  SignatureHelpProviderContext2.create = create;
})(SignatureHelpProviderContext || (SignatureHelpProviderContext = {}));
var UriBinderContext;
(function(UriBinderContext2) {
  function create(project, opts = {}) {
    return {
      ...ContextBase.create(project),
      config: project.config,
      queueLint: opts.queueLint,
      symbols: project.symbols
    };
  }
  UriBinderContext2.create = create;
})(UriBinderContext || (UriBinderContext = {}));
var UriPredicateContext;
(function(UriPredicateContext2) {
  function create(project) {
    return { ...ContextBase.create(project) };
  }
  UriPredicateContext2.create = create;
})(UriPredicateContext || (UriPredicateContext = {}));

// vendor/Spyglass/packages/core/lib/service/Dependency.js
var DependencyKey;
(function(DependencyKey2) {
  function is(value) {
    return value.startsWith("@");
  }
  DependencyKey2.is = is;
})(DependencyKey || (DependencyKey = {}));

// vendor/Spyglass/packages/core/lib/service/Hover.js
var Hover;
(function(Hover2) {
  function create(range, markdown) {
    return { range: Range.get(range), markdown };
  }
  Hover2.create = create;
})(Hover || (Hover = {}));

// vendor/Spyglass/packages/core/lib/service/MetaRegistry.js
var MetaRegistry = class {
  /**
   * A map from language IDs to language options.
   */
  #languages = /* @__PURE__ */ new Map();
  #binders = /* @__PURE__ */ new Map();
  #checkers = /* @__PURE__ */ new Map();
  #colorizers = /* @__PURE__ */ new Map();
  #codeActionProviders = /* @__PURE__ */ new Map();
  #completers = /* @__PURE__ */ new Map();
  #dependencyProviders = /* @__PURE__ */ new Map();
  #formatters = /* @__PURE__ */ new Map();
  #inlayHintProviders = /* @__PURE__ */ new Set();
  #linters = /* @__PURE__ */ new Map();
  #parsers = /* @__PURE__ */ new Map();
  #signatureHelpProviders = /* @__PURE__ */ new Set();
  #symbolRegistrars = /* @__PURE__ */ new Map();
  #custom = /* @__PURE__ */ new Map();
  #uriBinders = /* @__PURE__ */ new Set();
  #uriSymbolClearers = /* @__PURE__ */ new Set();
  #uriBuilders = /* @__PURE__ */ new Map();
  #uriSorter = () => 0;
  constructor() {
    builtin_exports.registerBinders(this);
    builtin_exports2.registerCheckers(this);
    builtin_exports3.registerProviders(this);
    builtin_exports4.registerColorizers(this);
    builtin_exports5.registerCompleters(this);
    builtin_exports6.registerFormatters(this);
    builtin_exports7.registerLinters(this);
  }
  /**
   * Registers a new language.
   * @param languageID The language ID. e.g. `"mcfunction"`
   * @param options The language options for this language.
   */
  registerLanguage(languageID, options) {
    this.#languages.set(languageID, options);
  }
  /**
   * An array of all registered language IDs.
   */
  getLanguages() {
    return Array.from(this.#languages.keys());
  }
  getLanguageOptions(language2) {
    return this.#languages.get(language2);
  }
  /**
   * An array of characters that trigger a completion request.
   */
  getTriggerCharacters() {
    return Array.from(this.#languages.values()).flatMap((v) => v.triggerCharacters ?? []);
  }
  /**
   * @param fileExtension The file extension including the leading dot. e.g. `".mcfunction"`.
   * @returns The language ID registered for the file extension, or `undefined`.
   */
  getLanguageID(fileExtension) {
    for (const [languageID, { extensions }] of this.#languages) {
      if (extensions.includes(fileExtension)) {
        return languageID;
      }
    }
    return void 0;
  }
  hasBinder(type) {
    return this.#binders.has(type);
  }
  getBinder(type) {
    return this.#binders.get(type) ?? builtin_exports.fallback;
  }
  registerBinder(type, binder) {
    this.#binders.set(type, binder);
  }
  hasChecker(type) {
    return this.#checkers.has(type);
  }
  getChecker(type) {
    return this.#checkers.get(type) ?? builtin_exports2.fallback;
  }
  registerChecker(type, checker) {
    this.#checkers.set(type, checker);
  }
  hasCodeActionProvider(type) {
    return this.#codeActionProviders.has(type);
  }
  getCodeActionProvider(type) {
    return this.#codeActionProviders.get(type) ?? builtin_exports3.fallback;
  }
  registerCodeActionProvider(type, codeActionProvider) {
    this.#codeActionProviders.set(type, codeActionProvider);
  }
  hasColorizer(type) {
    return this.#colorizers.has(type);
  }
  getColorizer(type) {
    return this.#colorizers.get(type) ?? builtin_exports4.fallback;
  }
  registerColorizer(type, colorizer) {
    this.#colorizers.set(type, colorizer);
  }
  hasCompleter(type) {
    return this.#completers.has(type);
  }
  getCompleter(type) {
    return this.#completers.get(type) ?? builtin_exports5.fallback;
  }
  registerCompleter(type, completer) {
    this.#completers.set(type, completer);
  }
  shouldComplete(languageID, triggerCharacter) {
    const language2 = this.#languages.get(languageID);
    return !triggerCharacter || !!language2?.triggerCharacters?.includes(triggerCharacter);
  }
  getCompleterForLanguageID(languageID) {
    return this.#languages.get(languageID)?.completer ?? builtin_exports5.fallback;
  }
  getDependencyProvider(key) {
    return this.#dependencyProviders.get(key);
  }
  registerDependencyProvider(key, provider) {
    this.#dependencyProviders.set(key, provider);
  }
  hasFormatter(type) {
    return this.#formatters.has(type);
  }
  getFormatter(type) {
    return this.#formatters.get(type) ?? builtin_exports6.fallback;
  }
  registerFormatter(type, formatter) {
    this.#formatters.set(type, formatter);
  }
  registerInlayHintProvider(provider) {
    this.#inlayHintProviders.add(provider);
  }
  get inlayHintProviders() {
    return this.#inlayHintProviders;
  }
  getLinter(ruleName) {
    return this.#linters.get(ruleName) ?? { configValidator: () => false, linter: builtin_exports7.noop, nodePredicate: () => false };
  }
  registerLinter(ruleName, options) {
    this.#linters.set(ruleName, options);
  }
  hasParser(id) {
    return this.#parsers.has(id);
  }
  getParser(id) {
    const ans = this.#parsers.get(id);
    if (!ans) {
      throw new Error(`There is no parser '${id}'`);
    }
    return ans;
  }
  getParserLazily(id) {
    return Lazy.create(() => this.getParser(id));
  }
  registerParser(id, parser) {
    this.#parsers.set(id, parser);
  }
  /**
   * @returns The corresponding `Parser` for the language ID.
   * @throws If there's no such language in the registry.
   */
  getParserForLanguageId(languageID) {
    if (this.#languages.has(languageID)) {
      return this.#languages.get(languageID).parser;
    }
    throw new Error(`There is no parser registered for language ID '${languageID}'`);
  }
  registerSignatureHelpProvider(provider) {
    this.#signatureHelpProviders.add(provider);
  }
  get signatureHelpProviders() {
    return this.#signatureHelpProviders;
  }
  registerSymbolRegistrar(id, registrar) {
    this.#symbolRegistrars.set(id, registrar);
  }
  get symbolRegistrars() {
    return this.#symbolRegistrars;
  }
  registerCustom(group, id, object) {
    let groupRegistry = this.#custom.get(group);
    if (!groupRegistry) {
      groupRegistry = /* @__PURE__ */ new Map();
      this.#custom.set(group, groupRegistry);
    }
    groupRegistry.set(id, object);
  }
  getCustom(group) {
    return this.#custom.get(group);
  }
  registerUriBinder(uriBinder) {
    this.#uriBinders.add(uriBinder);
  }
  get uriBinders() {
    return this.#uriBinders;
  }
  registerUriSymbolClearer(uriSymbolClearer) {
    this.#uriSymbolClearers.add(uriSymbolClearer);
  }
  get uriSymbolClearers() {
    return this.#uriSymbolClearers;
  }
  hasUriBuilder(category) {
    return this.#uriBuilders.has(category);
  }
  getUriBuilder(category) {
    return this.#uriBuilders.get(category);
  }
  registerUriBuilder(category, builder) {
    this.#uriBuilders.set(category, builder);
  }
  setUriSorter(uriSorter) {
    const nextSorter = this.#uriSorter;
    this.#uriSorter = (a, b) => uriSorter(a, b, nextSorter);
  }
  get uriSorter() {
    return this.#uriSorter;
  }
};

// vendor/Spyglass/packages/core/lib/service/Profiler.js
var TopNImpl = class {
  id;
  logger;
  n;
  reporter;
  #finalized = false;
  #startTime;
  #lastTime;
  #taskCount = 0;
  #topTasks = [];
  #minTime = Infinity;
  #maxTime = 0;
  constructor(id, logger, n, reporter) {
    this.id = id;
    this.logger = logger;
    this.n = n;
    this.reporter = reporter;
    this.#startTime = this.#lastTime = performance.now();
  }
  task(name) {
    if (this.#finalized) {
      throw new Error("The profiler has already been finalized");
    }
    this.#taskCount++;
    const time = performance.now();
    const duration = time - this.#lastTime;
    this.#lastTime = time;
    this.#minTime = Math.min(this.#minTime, duration);
    this.#maxTime = Math.max(this.#maxTime, duration);
    this.#topTasks.push([name, duration]);
    this.#topTasks.sort((a, b) => b[1] - a[1]);
    if (this.#topTasks.length > this.n) {
      this.#topTasks = this.#topTasks.slice(0, -1);
    }
    return this;
  }
  finalize() {
    this.#finalized = true;
    const longestTaskNameLength = this.#topTasks.reduce((length, [name]) => Math.max(length, name.length), 0);
    const totalDuration = this.#lastTime - this.#startTime;
    this.logger.info(`[Profiler: ${this.id}] == Summary ==`);
    this.logger.info(`[Profiler: ${this.id}] Total tasks: ${this.#taskCount} done in ${totalDuration} ms`);
    this.logger.info(`[Profiler: ${this.id}] Min/Avg/Max: ${this.#minTime} / ${totalDuration / this.#taskCount} / ${this.#maxTime} ms`);
    this.logger.info(`[Profiler: ${this.id}] Top ${Math.min(this.n, this.#topTasks.length)} task(s):`);
    for (const [name, time] of this.#topTasks) {
      this.logger.info(`[Profiler: ${this.id}] ${name}${" ".repeat(longestTaskNameLength - name.length)} - ${time} ms (${time / totalDuration * 100}%)`);
    }
    this.reporter?.({
      id: this.id,
      style: "top-n",
      totalTasks: this.#taskCount,
      totalMs: totalDuration,
      minMs: this.#taskCount === 0 ? 0 : this.#minTime,
      avgMs: this.#taskCount === 0 ? 0 : totalDuration / this.#taskCount,
      maxMs: this.#maxTime,
      tasks: this.#topTasks.map(([name, durationMs]) => ({ name, durationMs })),
      topN: this.n
    });
  }
};
var TotalTaskName = "Total";
var TotalImpl = class {
  id;
  logger;
  reporter;
  #finalized = false;
  #startTime;
  #lastTime;
  #tasks = [];
  #longestTaskNameLength = 0;
  constructor(id, logger, reporter) {
    this.id = id;
    this.logger = logger;
    this.reporter = reporter;
    this.#startTime = this.#lastTime = performance.now();
  }
  task(name) {
    if (this.#finalized) {
      throw new Error("The profiler is finalized.");
    }
    const time = performance.now();
    const duration = time - this.#lastTime;
    this.#lastTime = time;
    this.#tasks.push([name, duration]);
    this.#longestTaskNameLength = Math.max(this.#longestTaskNameLength, name.length);
    this.logger.info(`[Profiler: ${this.id}] Done: ${name} in ${duration} ms`);
    return this;
  }
  finalize() {
    this.#finalized = true;
    this.#tasks.push([TotalTaskName, this.#lastTime - this.#startTime]);
    this.#longestTaskNameLength = Math.max(this.#longestTaskNameLength, TotalTaskName.length);
    this.logger.info(`[Profiler: ${this.id}] == Summary ==`);
    for (const [name, time] of this.#tasks) {
      this.logger.info(`[Profiler: ${this.id}] ${name}${" ".repeat(this.#longestTaskNameLength - name.length)} - ${time} ms`);
    }
    const taskSummaries = this.#tasks.filter(([name]) => name !== TotalTaskName).map(([name, durationMs]) => ({ name, durationMs }));
    const taskDurations = taskSummaries.map((task) => task.durationMs);
    const totalMs = this.#lastTime - this.#startTime;
    this.reporter?.({
      id: this.id,
      style: "total",
      totalTasks: taskSummaries.length,
      totalMs,
      minMs: taskDurations.length === 0 ? 0 : Math.min(...taskDurations),
      avgMs: taskDurations.length === 0 ? 0 : totalMs / taskDurations.length,
      maxMs: taskDurations.length === 0 ? 0 : Math.max(...taskDurations),
      tasks: taskSummaries
    });
  }
};
var NoopImpl = class {
  task() {
    return this;
  }
  finalize() {
  }
};
var ProfilerFactory = class _ProfilerFactory {
  logger;
  reporter;
  #enabledProfilers;
  constructor(logger, enabledProfilers, reporter) {
    this.logger = logger;
    this.reporter = reporter;
    this.#enabledProfilers = new Set(enabledProfilers);
  }
  get(id, style = "total", n) {
    if (this.#enabledProfilers.has(id)) {
      switch (style) {
        case "top-n":
          return new TopNImpl(id, this.logger, n, this.reporter);
        case "total":
          return new TotalImpl(id, this.logger, this.reporter);
        default:
          return Dev.assertNever(style);
      }
    } else {
      return new NoopImpl();
    }
  }
  static noop() {
    return new _ProfilerFactory(Logger.noop(), []);
  }
};

// vendor/Spyglass/packages/core/lib/service/Project.js
var import_picomatch = __toESM(require_picomatch2(), 1);
var __decorate2 = function(decorators, target, key, desc) {
  var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var CacheAutoSaveInterval = 6e5;
var Project = class _Project extends EventDispatcher {
  static RootSuffix = "/pack.mcmeta";
  /** Prevent circular binding. */
  #bindingInProgressUris = /* @__PURE__ */ new Set();
  /** Number of documents currently being bound. */
  get bindingInProgressCount() {
    return this.#bindingInProgressUris.size;
  }
  #cacheSaverIntervalId;
  cacheService;
  /** URI of files that are currently managed by the language client. */
  #clientManagedUris = /* @__PURE__ */ new Set();
  #clientManagedDocAndNodes = /* @__PURE__ */ new Map();
  /** Logical project URI to the URI used by the language client, and vice versa. */
  #clientManagedUriMap = new TwoWayMap();
  /**
   * What {@link withClientFeatureAccess} published for an AST, keyed by that AST. Weak so that
   * the entry of a document that was closed, edited or reparsed — all of which leave a new node
   * behind — goes away with the node it describes, without a cleanup path of its own.
   */
  #featurePublishedStates = /* @__PURE__ */ new WeakMap();
  #configService;
  #symbolUpToDateUris = /* @__PURE__ */ new Set();
  /**
   * URI of files whose last check threw. Kept next to the other per-URI project state rather
   * than in `CacheService` so that a cache reset does not silently drop it: the failure is a
   * fact about this session's processing, not about the cached content. `CacheService` reads it
   * through {@link getFailedCheckUris} to persist it and to keep the incomplete diagnostics of
   * those URIs out of the cache file, and refills it through {@link restoreFailedCheckUris} when
   * a cache is loaded; {@link queueFailedCheckRetries} is what then acts on what it holds.
   */
  #failedCheckUris = /* @__PURE__ */ new Set();
  #queuedLintUris = /* @__PURE__ */ new Set();
  #queuedLintFlushPromise;
  /** File-deletion events whose core cleanup is run inline by `#ready`. */
  #inlineFileDeletedUris = /* @__PURE__ */ new Set();
  /** File-deletion URIs processed inline by the active `#ready` generation. */
  #readyFileDeletedUris;
  #initializers;
  #reinitializationPredicates = /* @__PURE__ */ new Set();
  #reinitializationGeneration = 0;
  #processedReinitializationGeneration = 0;
  #reinitializationPromise;
  #resetGeneration = 0;
  #processedResetGeneration = 0;
  #resetPromise;
  #watcher;
  #registeredWatcher;
  #lifecyclePromise = Promise.resolve();
  #configUpdatePromise = Promise.resolve();
  /** The {@link analyzeProject} run that is currently working outside the lifecycle queue. */
  #activeAnalysis;
  get watchedFiles() {
    return this.#watcher?.watchedFiles ?? new UriStore();
  }
  #initPromise;
  #readyPromise;
  #isInitialized = false;
  #isReady = false;
  get isReady() {
    return this.#isReady;
  }
  config;
  externals;
  fs;
  isDebugging;
  logger;
  #meta = new MetaRegistry();
  get meta() {
    return this.#meta;
  }
  profilers;
  projectRoots;
  symbols;
  #dependencyRoots;
  #dependencyFiles;
  #roots = [];
  /**
   * All tracked root URIs. Each URI in this array is guaranteed to end with a slash (`/`).
   *
   * Includes the roots of all dependencies, the project root, and all data pack roots identified
   * by `pack.mcmeta` files.
   *
   * Some URIs in the array may overlap with each other. In such cases, the deeper ones are guaranteed to come
   * before the shallower ones (e.g. `file:///foo/bar/` will come before `file:///foo/`).
   */
  get roots() {
    return this.#roots;
  }
  #ctx;
  /**
   * Arbitrary information that will be included in the `project` property of all `Context`s.
   */
  get ctx() {
    return this.#ctx;
  }
  #cacheRoot;
  /**
   * File URI to a directory where all cache files of Spyglass should be stored.
   */
  get cacheRoot() {
    return this.#cacheRoot;
  }
  updateRoots() {
    const rawRoots = [...this.#dependencyRoots ?? [], ...this.projectRoots];
    const ans = new Set(rawRoots);
    for (const file5 of this.getTrackedFiles()) {
      if (file5.endsWith(_Project.RootSuffix) && rawRoots.some((r) => file5.startsWith(r))) {
        ans.add(file5.slice(0, 1 - _Project.RootSuffix.length));
      }
    }
    this.#roots = [...ans].sort((a, b) => b.length - a.length);
    this.emit("rootsUpdated", { roots: this.#roots });
  }
  /**
   * Get all files that are tracked and supported.
   *
   * Files in cached archives may not show up in the result as those files
   * are not loaded into the memory.
   */
  getTrackedFiles() {
    const supportedFiles = [...this.#dependencyFiles ?? [], ...this.watchedFiles];
    this.logger.info(`[Project#getTrackedFiles] Listed ${supportedFiles.length} supported files`);
    return supportedFiles;
  }
  /**
   * A snapshot of the URIs whose last check threw. `CacheService` persists it and consults it
   * when classifying a cached file, which is what turns the failure into one the next session
   * still knows about. A snapshot rather than the live set: a save reads this once and then
   * works asynchronously, and both the list it writes and the diagnostics it leaves out have to
   * come from the same reading.
   */
  getFailedCheckUris() {
    return new Set(this.#failedCheckUris);
  }
  /**
   * Replace the failed-check ledger with what a loaded cache carried, or with nothing when the
   * cache was dropped. The counterpart of {@link getFailedCheckUris} and the only way anything
   * outside this class writes the ledger: recording a failure stays with the check stage, which
   * is the only place that knows one happened.
   */
  restoreFailedCheckUris(uris) {
    this.#failedCheckUris.clear();
    for (const uri of uris) {
      this.#failedCheckUris.add(uri);
    }
  }
  constructor({ cacheRoot, defaultConfig, externals, fs = FileService.create(externals, cacheRoot), initializers = [], isDebugging = false, logger = Logger.create(), profilers = ProfilerFactory.noop(), projectRoots }) {
    super();
    this.#cacheRoot = fileUtil.ensureEndingSlash(normalizeUri(cacheRoot));
    this.externals = externals;
    this.fs = fs;
    this.#initializers = initializers;
    this.isDebugging = isDebugging;
    this.logger = logger;
    this.profilers = profilers;
    this.projectRoots = Array.from(new Set(projectRoots.map((r) => fileUtil.ensureEndingSlash(normalizeUri(r)))));
    this.cacheService = new CacheService(this.#cacheRoot, this);
    this.#configService = new ConfigService(this, defaultConfig);
    this.symbols = new SymbolUtil({});
    this.#ctx = {};
    this.logger.info(`[Project] [init] cacheRoot = ${this.#cacheRoot}`);
    this.logger.info(`[Project] [init] projectRoots = ${projectRoots.join(" ")}`);
    this.#configService.on("changed", ({ config }) => {
      this.cancelActiveAnalysis("Project#applyConfigUpdate");
      this.#configUpdatePromise = this.enqueueLifecycle(() => this.applyConfigUpdate(config)).catch((e) => this.logger.error("[Project] [Config] Failed applying update", e));
    }).on("error", ({ error: error4, uri }) => this.logger.error(`[Project] [Config] Failed loading ${uri}`, error4));
    this.#cacheSaverIntervalId = setInterval(() => {
      void this.cacheService.save().catch((e) => this.logger.error("[Project#cache-autosave]", e));
    }, CacheAutoSaveInterval);
    this.#cacheSaverIntervalId.unref?.();
    this.on("documentUpdated", async ({ doc, node }) => {
      await this.emitAsync("documentErrored", this.createDocumentErrorEvent(doc, node));
    }).on("documentRemoved", ({ uri }) => {
      this.#failedCheckUris.delete(uri);
      this.emit("documentErrored", { checkOutcome: "not-run", errors: [], uri });
    }).on("fileCreated", ({ uri }) => {
      this.cancelActiveAnalysis(`[Project#fileCreated] ${uri}`);
      this.cacheService.markFileChange(uri);
      const process2 = async () => {
        await this.settleActiveAnalysis(`[Project#fileCreated] ${uri}`);
        if (uri.endsWith(_Project.RootSuffix)) {
          this.updateRoots();
        }
        this.bindUri(uri);
        await this.ensureBindingStarted(uri);
        if (this.isOnlyWatched(uri)) {
          this.queueLint(uri);
        }
        await this.flushQueuedLints();
      };
      if (this.shouldReinitializeFor(uri)) {
        this.requestReinitialization(uri, process2);
        return;
      }
      this.requestLifecycle(process2, `[Project#fileCreated] ${uri}`);
    }).on("fileModified", ({ uri }) => {
      this.cancelActiveAnalysis(`[Project#fileModified] ${uri}`);
      this.cacheService.markFileChange(uri);
      const process2 = async () => {
        await this.settleActiveAnalysis(`[Project#fileModified] ${uri}`);
        this.#symbolUpToDateUris.delete(uri);
        this.removeCachedTextDocument(uri);
        if (this.isOnlyWatched(uri)) {
          await this.ensureBindingStarted(uri);
          this.queueLint(uri);
        }
        await this.flushQueuedLints();
      };
      if (this.shouldReinitializeFor(uri)) {
        this.requestReinitialization(uri, process2);
        return;
      }
      this.requestLifecycle(process2, `[Project#fileModified] ${uri}`);
    }).on("fileDeleted", ({ uri }) => {
      this.cancelActiveAnalysis(`[Project#fileDeleted] ${uri}`);
      this.cacheService.markFileChange(uri);
      const readyFileDeletedUris = this.#readyFileDeletedUris;
      const process2 = async () => {
        if (readyFileDeletedUris?.has(uri)) {
          return;
        }
        await this.settleActiveAnalysis(`[Project#fileDeleted] ${uri}`);
        await this.processFileDeleted(uri);
      };
      if (this.#inlineFileDeletedUris.has(uri)) {
        if (this.shouldReinitializeFor(uri)) {
          this.requestReinitialization(uri, () => {
          });
        }
        return;
      }
      if (this.shouldReinitializeFor(uri)) {
        this.requestReinitialization(uri, process2);
        return;
      }
      this.requestLifecycle(process2, `[Project#fileDeleted] ${uri}`);
    });
  }
  async processFileDeleted(uri, forceDocumentRemoval = false) {
    if (uri.endsWith(_Project.RootSuffix)) {
      this.updateRoots();
    }
    this.#symbolUpToDateUris.delete(uri);
    this.cacheService.clearFileChange(uri);
    this.clearUriSymbolLocations(uri);
    if (forceDocumentRemoval) {
      this.removeCachedTextDocument(uri);
      this.emit("documentRemoved", { uri });
    } else {
      this.tryClearingCache(uri);
    }
    await this.flushQueuedLints();
  }
  /**
   * Load the config file and initialize parsers and processors.
   */
  async init() {
    return this.#initPromise ??= this.#init();
  }
  async #init() {
    this.#isInitialized = false;
    const __profiler = this.profilers.get("project#init");
    await this.cacheService.loadMetadata();
    __profiler.task("Load Cache Metadata");
    this.config = await this.#configService.load();
    __profiler.task("Load Config");
    this.commitInitializers(await this.runInitializers(false));
    __profiler.task("Initialize");
    const { symbols } = await this.cacheService.activate({
      initializerContext: this.#ctx,
      lint: this.config.lint
    });
    this.symbols = new SymbolUtil(symbols);
    this.symbols.buildCache();
    __profiler.task("Activate Cache").finalize();
    this.#isInitialized = true;
    return this;
  }
  async runInitializers(failOnError) {
    const meta = new MetaRegistry();
    const reinitializationPredicates = /* @__PURE__ */ new Set();
    const initCtx = {
      cacheRoot: this.cacheRoot,
      config: this.config,
      externals: this.externals,
      isDebugging: this.isDebugging,
      logger: this.logger,
      meta,
      profilers: this.profilers,
      projectRoots: this.projectRoots,
      reinitializeOnChange: (predicate) => reinitializationPredicates.add(predicate)
    };
    const results = await Promise.allSettled(this.#initializers.map((init) => init(initCtx)));
    let ctx = {};
    const errors = [];
    results.forEach((result, i) => {
      if (result.status === "rejected") {
        errors.push(result.reason);
        this.logger.error(`[Project] [runInitializers] [${i}] \u201C${this.#initializers[i].name}\u201D`, result.reason);
      } else if (result.value) {
        ctx = { ...ctx, ...result.value };
      }
    });
    if (failOnError && errors.length > 0) {
      throw new AggregateError(errors, "One or more project initializers failed");
    }
    return { ctx, meta, reinitializationPredicates };
  }
  commitInitializers(result) {
    this.#meta = result.meta;
    this.#reinitializationPredicates = result.reinitializationPredicates;
    this.#ctx = result.ctx;
  }
  /**
   * Snapshot all project and cache state that a rebuild mutates. Reinitialization and manual
   * cache resets share this boundary so neither operation can expose a failed partial rebuild.
   */
  beginProjectRebuildTransaction() {
    const snapshot = {
      bindingInProgressUris: new Set(this.#bindingInProgressUris),
      clientManagedDocAndNodes: new Map(this.#clientManagedDocAndNodes),
      ctx: this.#ctx,
      dependencyFiles: this.#dependencyFiles,
      dependencyRoots: this.#dependencyRoots,
      failedCheckUris: new Set(this.#failedCheckUris),
      isReady: this.#isReady,
      meta: this.#meta,
      queuedLintUris: new Set(this.#queuedLintUris),
      readyPromise: this.#readyPromise,
      reinitializationPredicates: this.#reinitializationPredicates,
      roots: this.#roots,
      symbols: this.symbols,
      symbolUpToDateUris: new Set(this.#symbolUpToDateUris)
    };
    const cacheTransaction = this.cacheService.beginTransaction();
    let settled = false;
    const settle = () => {
      if (settled) {
        throw new Error("Project rebuild transaction has already settled");
      }
      settled = true;
    };
    return {
      commit: () => {
        settle();
        cacheTransaction.commit();
      },
      rollback: () => {
        settle();
        cacheTransaction.rollback();
        this.#bindingInProgressUris.clear();
        snapshot.bindingInProgressUris.forEach((uri) => this.#bindingInProgressUris.add(uri));
        this.#clientManagedDocAndNodes.clear();
        snapshot.clientManagedDocAndNodes.forEach((value, uri) => this.#clientManagedDocAndNodes.set(uri, value));
        this.#ctx = snapshot.ctx;
        this.#dependencyFiles = snapshot.dependencyFiles;
        this.#dependencyRoots = snapshot.dependencyRoots;
        this.#failedCheckUris.clear();
        snapshot.failedCheckUris.forEach((uri) => this.#failedCheckUris.add(uri));
        this.#isReady = snapshot.isReady;
        this.#meta = snapshot.meta;
        this.#queuedLintUris.clear();
        snapshot.queuedLintUris.forEach((uri) => this.#queuedLintUris.add(uri));
        this.#readyPromise = snapshot.readyPromise;
        this.#reinitializationPredicates = snapshot.reinitializationPredicates;
        this.#roots = snapshot.roots;
        this.symbols = snapshot.symbols;
        this.#symbolUpToDateUris.clear();
        snapshot.symbolUpToDateUris.forEach((uri) => this.#symbolUpToDateUris.add(uri));
      }
    };
  }
  /**
   * Run project initializers again and rebuild the project when their cache
   * context changed.
   */
  async reinitialize() {
    await this.scheduleReinitialization();
    return this;
  }
  scheduleReinitialization() {
    this.cancelActiveAnalysis("Project#reinitialize");
    this.#reinitializationGeneration += 1;
    if (!this.#reinitializationPromise) {
      const operation = this.enqueueLifecycle(() => this.drainReinitializations());
      const tracked = operation.finally(() => {
        if (this.#reinitializationPromise === tracked) {
          this.#reinitializationPromise = void 0;
        }
      });
      this.#reinitializationPromise = tracked;
    }
    return this.#reinitializationPromise;
  }
  /**
   * Coalescing loop behind {@link scheduleReinitialization}, mirroring {@link drainResets} but
   * on the independent `#reinitializationGeneration` barrier: reinitializations only coalesce
   * with each other, never with resets, and the two kinds serialize solely via
   * `enqueueLifecycle` (FIFO) order. Unlike `drainResets` it returns whether the last pass
   * changed the cache context, which is why the two drains stay separate implementations.
   */
  async drainReinitializations() {
    await this.settleActiveAnalysis("Project#reinitialize");
    let lastError;
    let contextChanged = false;
    while (this.#processedReinitializationGeneration < this.#reinitializationGeneration) {
      const generation = this.#reinitializationGeneration;
      try {
        contextChanged = await this.reinitializeOnce();
        lastError = void 0;
      } catch (e) {
        lastError = e;
      }
      this.#processedReinitializationGeneration = generation;
    }
    if (lastError !== void 0) {
      throw lastError;
    }
    return contextChanged;
  }
  async reinitializeOnce() {
    if (!this.#isInitialized) {
      return false;
    }
    this.logger.info("[Project#reinitialize] Initiated...");
    const staged = await this.runInitializers(true);
    const preparedContext = await this.cacheService.prepareContext({
      initializerContext: staged.ctx,
      lint: this.config.lint
    });
    if (!preparedContext.changed) {
      this.commitInitializers(staged);
      this.emit("reinitialized", { contextChanged: false });
      return false;
    }
    const transaction = this.beginProjectRebuildTransaction();
    let diagnostics;
    try {
      this.commitInitializers(staged);
      diagnostics = await this.rebuildProjectFromEmptyCache();
      this.cacheService.commitContext(preparedContext);
      transaction.commit();
    } catch (e) {
      transaction.rollback();
      throw e;
    }
    await this.publishRebuildEvents(diagnostics, false);
    this.emit("reinitialized", { contextChanged: true });
    return true;
  }
  shouldReinitializeFor(uri) {
    for (const predicate of this.#reinitializationPredicates) {
      try {
        if (predicate(uri)) {
          return true;
        }
      } catch (e) {
        this.logger.error("[Project#shouldReinitializeFor]", e);
      }
    }
    return false;
  }
  enqueueLifecycle(operation) {
    const result = this.#lifecyclePromise.then(operation);
    this.#lifecyclePromise = result.then(() => void 0, () => void 0);
    return result;
  }
  requestLifecycle(operation, label) {
    this.enqueueLifecycle(operation).catch((e) => this.logger.error(label, e));
  }
  /**
   * Ask the analysis working outside the lifecycle queue, if any, to stop at its next file
   * boundary. Raising the flag is synchronous, which is why callers that are about to enqueue a
   * lifecycle operation signal here first: the analysis then winds down while the operations
   * already queued ahead of them run, instead of only once their own reaches the front.
   *
   * Signalling on its own is never enough. Every path that then mutates the state the analysis
   * reads has to await {@link settleActiveAnalysis} before it does so.
   *
   * @param reason The lifecycle path that invalidated the analysis, e.g. `Project#reset`.
   */
  cancelActiveAnalysis(reason) {
    const analysis = this.#activeAnalysis;
    if (!analysis || analysis.controller.signal.aborted) {
      return;
    }
    this.logger.info(`[Project#analyzeProject] Cancelling for ${reason}`);
    analysis.controller.abort();
  }
  /**
   * Cancel the running analysis and wait until it finished the file it is on. Two kinds of
   * operation go through this first. One replaces the symbol table: emptying it while a file is
   * halfway through its check publishes diagnostics derived from a table that no longer exists,
   * which is the very race the two-pass split in {@link analyzeProject} exists to avoid. The
   * other replaces the content of a single document — a watcher event or an editor notification.
   * There the analysis still holds the pre-change AST, and a publish it completes afterwards
   * puts the diagnostics of that older content back on top of the fresh ones.
   *
   * Await this from inside the lifecycle queue, or from {@link close}, which drains that queue
   * rather than entering it. An analysis enters the queue exactly once, to register itself, and
   * never re-enters it afterwards, so a queued operation waiting for the analysis cannot
   * deadlock against it.
   */
  async settleActiveAnalysis(reason) {
    const analysis = this.#activeAnalysis;
    this.cancelActiveAnalysis(reason);
    await analysis?.stopped.promise;
  }
  requestReinitialization(uri, processFileEvent) {
    this.scheduleReinitialization().then((contextChanged) => {
      if (!contextChanged) {
        return this.enqueueLifecycle(processFileEvent);
      }
      return void 0;
    }, (e) => {
      this.logger.error(`[Project#reinitialize] Failed after change to ${uri}`, e);
      return this.enqueueLifecycle(processFileEvent);
    }).catch((e) => this.logger.error(`[Project#fileEvent] Failed processing ${uri}`, e));
  }
  /**
   * Finish the initial run of parsing and binding the entire project. Only the documents the
   * client has open are checked as well; see {@link analyzeProject} for the rest of the corpus.
   */
  async ready(options = {}) {
    return this.#readyPromise ??= this.enqueueLifecycle(() => this.runReady(options));
  }
  async runReady(options = {}, diagnostics, propagateProcessorErrors = false) {
    const readyFileDeletedUris = /* @__PURE__ */ new Set();
    this.#readyFileDeletedUris = readyFileDeletedUris;
    try {
      return await this.#ready(options, diagnostics, propagateProcessorErrors, readyFileDeletedUris);
    } finally {
      if (this.#readyFileDeletedUris === readyFileDeletedUris) {
        this.#readyFileDeletedUris = void 0;
      }
    }
  }
  async #ready({ projectRootsWatcher } = {}, diagnostics, propagateProcessorErrors = false, readyFileDeletedUris = /* @__PURE__ */ new Set()) {
    if (!this.#isInitialized) {
      throw new Error("Project.ready() must be called after Project.init() resolves");
    }
    this.#isReady = false;
    const stagedDiagnostics = diagnostics ?? [];
    const shouldPublishEvents = diagnostics === void 0;
    if (projectRootsWatcher !== void 0) {
      this.#watcher = projectRootsWatcher;
    }
    const getDependencies = async () => {
      const dependencies = [];
      for (const input of this.config.env.dependencies) {
        try {
          if (DependencyKey.is(input)) {
            const provider = this.meta.getDependencyProvider(input);
            if (!provider) {
              throw new Error(`No provider for ${input}`);
            }
            dependencies.push(await provider());
            this.logger.info(`[Project] [getDependencies] Executed provider \u201C${input}\u201D`);
          } else {
            const stats = await this.externals.fs.stat(input);
            if (stats.isDirectory()) {
              dependencies.push({ type: "directory", uri: input });
            } else if (stats.isFile()) {
              dependencies.push({ type: "tarball-file", uri: input });
            } else {
              throw new Error("Unsupported file entry type");
            }
          }
        } catch (e) {
          this.logger.error(`[Project] [getDependencies] Bad dependency \u201C${input}\u201D`, e);
        }
      }
      return dependencies;
    };
    const listDependencyFiles = async () => {
      const dependencies = await getDependencies();
      const fileUriSupporter = await FileUriSupporter.create(dependencies, this.externals, this.logger);
      const archiveUriSupporter = await ArchiveUriSupporter.create(dependencies, this.externals, this.logger);
      this.fs.register("file:", fileUriSupporter, true);
      this.fs.register(ArchiveUriSupporter.Protocol, archiveUriSupporter, true);
    };
    const listProjectFiles = async () => {
      if (!this.#watcher) {
        return;
      }
      if (this.#registeredWatcher !== this.#watcher) {
        this.#watcher.on("add", (uri) => {
          if (this.shouldExclude(uri)) {
            return;
          }
          this.emit("fileCreated", { uri });
        }).on("change", (uri) => {
          if (this.shouldExclude(uri)) {
            return;
          }
          this.emit("fileModified", { uri });
        }).on("unlink", (uri) => {
          this.emit("fileDeleted", { uri });
        }).on("error", (e) => {
          this.logger.error("[Project#watcher]", e);
        });
        this.#registeredWatcher = this.#watcher;
        await this.#watcher.ready();
      }
    };
    const __profiler = this.profilers.get("project#ready");
    await Promise.all([listDependencyFiles(), listProjectFiles()]);
    this.#dependencyFiles = new Set([...this.fs.listFiles()].filter((uri) => !this.shouldExclude(uri)));
    this.#dependencyRoots = new Set(this.fs.listRoots());
    this.updateRoots();
    __profiler.task("List URIs");
    for (const [id, { checksum, registrar }] of this.meta.symbolRegistrars) {
      const cacheChecksum = this.cacheService.checksums.symbolRegistrars[id];
      if (cacheChecksum === void 0 || checksum !== cacheChecksum) {
        this.symbols.clear({ contributor: `symbol_registrar/${id}` });
        this.symbols.contributeAs(`symbol_registrar/${id}`, () => {
          registrar(this.symbols, { logger: this.logger });
        });
        this.emit("symbolRegistrarExecuted", { id, checksum });
      } else {
        this.logger.info(`[SymbolRegistrar] Skipped \u201C${id}\u201D thanks to cache ${checksum}`);
      }
    }
    __profiler.task("Register Symbols");
    for (const [uri, values] of Object.entries(this.cacheService.errors)) {
      stagedDiagnostics.push({
        // Restored, not produced: nothing checked these documents in this session, and the
        // cache does not record how the session that produced them ended.
        data: { checkOutcome: "not-run", errors: values, uri },
        name: "documentErrored"
      });
    }
    __profiler.task("Pop Errors");
    const { addedFiles, changedFiles, removedFiles } = await this.cacheService.validate();
    this.logger.info(`[Project#ready] Files added/changed/removed: ${addedFiles.length}/${changedFiles.length}/${removedFiles.length}`);
    const freshlyPublishedUris = /* @__PURE__ */ new Set();
    for (const uri of removedFiles) {
      this.#inlineFileDeletedUris.add(uri);
      try {
        this.emit("fileDeleted", { uri });
      } finally {
        this.#inlineFileDeletedUris.delete(uri);
      }
      await this.processFileDeleted(uri, true);
      readyFileDeletedUris.add(uri);
      freshlyPublishedUris.add(uri);
    }
    __profiler.task("Validate Cache");
    if (addedFiles.length > 0) {
      this.bindUri(addedFiles);
    }
    __profiler.task("Bind URIs");
    const files = [...addedFiles, ...changedFiles].sort(this.meta.uriSorter);
    __profiler.task("Sort URIs");
    const fileCountByExtension = /* @__PURE__ */ new Map();
    for (const file5 of files) {
      const ext = fileUtil.extname(file5)?.replace(/^\./, "");
      if (ext) {
        fileCountByExtension.set(ext, (fileCountByExtension.get(ext) ?? 0) + 1);
      }
    }
    this.logger.info(`[Project#ready] == Files to bind ==`);
    for (const [ext, count] of fileCountByExtension.entries()) {
      this.logger.info(`[Project#ready] File extension ${ext}: ${count}`);
    }
    const __parseProfiler = this.profilers.get("project#ready#parse", "top-n", 50);
    const __bindProfiler = this.profilers.get("project#ready#bind", "top-n", 50);
    for (const uri of files) {
      await this.#parseAndBindForReady(uri, __parseProfiler, __bindProfiler, shouldPublishEvents, propagateProcessorErrors, freshlyPublishedUris);
    }
    __parseProfiler.finalize();
    __bindProfiler.finalize();
    __profiler.task("Bind Files");
    await this.rebindAndCheckClientManaged(propagateProcessorErrors);
    this.#isReady = true;
    __profiler.finalize();
    if (shouldPublishEvents) {
      const staged = stagedDiagnostics.filter((event) => !freshlyPublishedUris.has(event.data.uri));
      this.queueFailedCheckRetries();
      await this.publishRebuildEvents(staged, true);
    }
    return this;
  }
  /**
   * Queue the closed files whose last check threw, so that the drain that
   * {@link publishRebuildEvents} runs checks them again.
   *
   * A scan binds closed files and stops there, because whole-corpus checker results are
   * {@link analyzeProject}'s job. These files are the exception: their diagnostics were kept out
   * of the cache, so nothing restores them either, and leaving them to the next analysis means
   * the failure outlives yet another session. Queueing them here puts the retry on the pass that
   * already publishes, right after the staged entries and before READY.
   *
   * Client-managed documents are left out. {@link rebindAndCheckClientManaged} has just
   * rechecked every one of them, which cleared the marker of each retry that succeeded.
   */
  queueFailedCheckRetries() {
    for (const uri of this.#failedCheckUris) {
      if (!this.#clientManagedDocAndNodes.has(uri)) {
        this.#queuedLintUris.add(uri);
      }
    }
  }
  /**
   * Behavior of the `Project` instance is undefined after this function has settled.
   */
  async close() {
    clearInterval(this.#cacheSaverIntervalId);
    this.cancelActiveAnalysis("Project#close");
    await this.#watcher?.close();
    for (; ; ) {
      const lifecycle = this.#lifecyclePromise;
      await lifecycle;
      if (lifecycle === this.#lifecyclePromise) {
        break;
      }
    }
    await this.settleActiveAnalysis("Project#close");
    try {
      await this.cacheService.save();
    } catch (e) {
      this.logger.error("[Project#close] Failed saving cache", e);
    }
  }
  /**
   * Run the initial scan again on the watcher this project already holds: relist the dependency
   * and project files, drop the binding state, validate the cache and bind what it reports as
   * added or changed, recheck the documents the client has open, then publish the staged
   * diagnostics and READY the way {@link ready} does. The cache itself is kept, which is what
   * separates this from {@link reset}: a reset discards it and rebuilds the symbol table and the
   * recorded hashes from nothing.
   *
   * Unlike {@link reset}, this neither enters the lifecycle queue nor cancels and awaits a
   * running analysis, so nothing makes it exclusive with the operations that read the state it
   * mutates. Run alongside {@link analyzeProject} it removes and re-registers symbols while the
   * passes walk them, which is the race the two-pass split of that method exists to prevent; run
   * alongside a reset, a config update, or a watcher event, two rebuilds interleave on one symbol
   * table and one `#readyPromise`.
   *
   * The caller therefore owns the exclusion: invoke it only when no analysis and no other
   * lifecycle operation is in flight. Use {@link reset} where those guarantees are needed.
   */
  async restart() {
    this.#bindingInProgressUris.clear();
    this.#symbolUpToDateUris.clear();
    const readyPromise = this.runReady({ projectRootsWatcher: this.#watcher });
    this.#readyPromise = readyPromise;
    await readyPromise;
  }
  async restartForRebuild(diagnostics) {
    this.#bindingInProgressUris.clear();
    this.#symbolUpToDateUris.clear();
    const readyPromise = this.runReady({ projectRootsWatcher: this.#watcher }, diagnostics, true);
    this.#readyPromise = readyPromise;
    await readyPromise;
  }
  /**
   * Schedule a complete project cache reset behind other project lifecycle operations.
   *
   * A reset rebuilds the cache, the symbol table, and the recorded file hashes, binds every
   * tracked file, and rechecks the documents the client has open. It does not check closed
   * documents: their diagnostics are {@link analyzeProject}'s result, and a reset discards the
   * cache entry that held them, so they stay absent until the next analysis.
   *
   * Concurrent calls coalesce through the `#resetGeneration` counter: each call bumps the
   * generation and awaits the single in-flight {@link drainResets} pass instead of enqueueing
   * another lifecycle operation. Resets requested while a drain is already rebuilding are
   * absorbed by the next loop iteration, which jumps straight to the latest generation.
   */
  async reset() {
    this.cancelActiveAnalysis("Project#reset");
    this.#resetGeneration += 1;
    if (!this.#resetPromise) {
      const operation = this.enqueueLifecycle(() => this.drainResets());
      const tracked = operation.finally(() => {
        if (this.#resetPromise === tracked) {
          this.#resetPromise = void 0;
        }
      });
      this.#resetPromise = tracked;
    }
    await this.#resetPromise;
  }
  /** Kept as the public cache-reset API while callers migrate to {@link reset}. */
  async resetCache() {
    await this.reset();
  }
  /**
   * Coalescing loop behind {@link reset}: snapshot `#resetGeneration`, run one full rebuild,
   * then mark the snapshot as processed. Resets requested mid-rebuild raise the generation and
   * cost exactly one extra iteration against the latest state. This counter only serializes
   * reset barriers; it is unrelated to `CacheService`'s `#hashUpdateGeneration`, which guards
   * save atomicity.
   */
  async drainResets() {
    await this.settleActiveAnalysis("Project#reset");
    let lastError;
    for (; ; ) {
      while (this.#processedResetGeneration < this.#resetGeneration) {
        const generation = this.#resetGeneration;
        try {
          await this.resetOnce();
          lastError = void 0;
        } catch (e) {
          lastError = e;
        }
        this.#processedResetGeneration = generation;
      }
      if (lastError !== void 0) {
        throw lastError;
      }
      await this.saveCacheAfterRebuild("Project#drainResets");
      if (this.#processedResetGeneration >= this.#resetGeneration) {
        break;
      }
    }
  }
  /**
   * Persist the cache before a settled rebuild returns to its caller. Otherwise the symbol table
   * and the file hashes the rebuild produced live only in memory until the 10-minute autosave
   * or `close()`, and a crash in that window loses them. Keeping this best-effort save in the
   * lifecycle queue serializes it with resets and config updates, and every caller runs it once
   * per settled rebuild batch rather than once per {@link resetOnce} pass — `CacheService#save`
   * costs seconds on a large corpus, so a coalescing loop must not repeat it per iteration.
   * Editor-driven bind/check mutations do not use that queue: if one changes the cache generation
   * during this save, `CacheService#save` reports the skip by returning false — outside the narrow
   * window it leaves unguarded between its last snapshot check and the rename — and the next
   * autosave or `close()` can persist the state instead. Both the skip and a failed save are
   * logged and swallowed; callers continue as if the rebuild succeeded.
   *
   * Because the rebuild just bound every tracked file, this path saves with
   * `trustRecordedHashes` so that `CacheService` reuses the checksums binding recorded rather
   * than reading the whole corpus a second time. The autosave interval and `close()` run
   * arbitrarily long after a rebuild and keep the full verification.
   *
   * @param origin Identifies the calling path in the logs, e.g. `Project#drainResets`.
   */
  async saveCacheAfterRebuild(origin) {
    try {
      const saved = await this.cacheService.save({ trustRecordedHashes: true });
      if (!saved) {
        this.logger.warn(`[${origin}] Finished rebuild without saving cache`);
      }
    } catch (e) {
      this.logger.error(`[${origin}] Failed saving cache`, e);
    }
  }
  async resetOnce(preparedContext) {
    const transaction = this.beginProjectRebuildTransaction();
    let diagnostics;
    try {
      diagnostics = await this.rebuildProjectFromEmptyCache();
      if (preparedContext) {
        this.cacheService.commitContext(preparedContext);
      }
      transaction.commit();
    } catch (e) {
      transaction.rollback();
      throw e;
    }
    await this.publishRebuildEvents(diagnostics, false);
  }
  async rebuildProjectFromEmptyCache() {
    this.logger.info("[Project#resetCache] Initiated...");
    this.#isReady = false;
    this.reparseClientManaged();
    this.#queuedLintUris.clear();
    const diagnostics = [];
    for (const [uri, errors] of Object.entries(this.cacheService.errors)) {
      if (errors.length === 0 || this.#clientManagedDocAndNodes.has(uri)) {
        continue;
      }
      diagnostics.push({
        data: { checkOutcome: "not-run", errors: [], uri },
        name: "documentErrored"
      });
    }
    const { symbols } = this.cacheService.reset();
    this.symbols = new SymbolUtil(symbols);
    this.symbols.buildCache();
    await this.restartForRebuild(diagnostics);
    return diagnostics;
  }
  /**
   * Apply a changed config, rebuilding the project when the cache context fingerprint changed.
   *
   * The prepared context reports `changedHashKinds`, but it is intentionally unused here:
   * when the cache context fingerprint changes, we always go through a full {@link resetOnce}
   * to keep initializer state consistent and avoid partial-invalidation corner cases (config
   * changes that leave the fingerprint unchanged do not trigger a rebuild at all). Narrowing
   * lint-only changes to `CacheService#invalidatePartial` is tracked separately on the
   * project board ("[fork] cache transaction ..." item).
   *
   * This path does not bump `#resetGeneration`, so it never coalesces with manual
   * {@link reset} calls; the two are serialized only by `enqueueLifecycle` (FIFO) order.
   */
  async applyConfigUpdate(config) {
    await this.settleActiveAnalysis("Project#applyConfigUpdate");
    const oldConfig = this.config;
    this.config = config;
    this.logger.info("[Project] [Config] Changed");
    this.emit("configChanged", { oldConfig, newConfig: config });
    if (this.#isInitialized) {
      const preparedContext = await this.cacheService.prepareContext({
        initializerContext: this.#ctx,
        lint: config.lint
      });
      if (preparedContext.changed) {
        await this.resetOnce(preparedContext);
        await this.saveCacheAfterRebuild("Project#applyConfigUpdate");
      }
    }
  }
  /**
   * Recheck the documents the client has open, once every tracked file is bound. They are the
   * only documents a rebuild checks: the whole corpus belongs to {@link analyzeProject}.
   *
   * Nothing is queued here (`'none'`), and no queued lint is flushed either. Every open document
   * is already scheduled below, and a redirect to a closed one would publish exactly the
   * half-corpus result this pass stopped producing. See {@link publishRebuildEvents}.
   */
  async rebindAndCheckClientManaged(propagateProcessorErrors) {
    const entries = [...this.#clientManagedDocAndNodes.entries()];
    for (const [, { doc, node }] of entries) {
      await this.bind(doc, node, propagateProcessorErrors, "none");
    }
    await Promise.all(entries.map(([, { doc, node }]) => this.checkWithoutLintFlush(doc, node, propagateProcessorErrors, "none")));
  }
  /**
   * @param drainQueuedLints Whether to drain the implicit lint queue between the staged
   * diagnostics and READY. An initial scan binds documents other documents depend on, and its
   * clearers queue those dependents; draining them after the staged (possibly stale) entries —
   * flushing first would let the staged entries roll the fresh results back — and before READY
   * is what keeps a `ready` listener from observing the stale ones. A rebuild passes `false`:
   * it queues nothing, because every bind and check it runs uses `'none'` propagation and
   * `rebuildProjectFromEmptyCache` empties the queue up front, and a drain publishes closed
   * documents, which is {@link analyzeProject}'s job.
   */
  async publishRebuildEvents(diagnostics, drainQueuedLints) {
    for (const event of diagnostics) {
      await this.emitAsync(event.name, event.data);
    }
    for (const value of this.#clientManagedDocAndNodes.values()) {
      await this.emitAsync("documentUpdated", value);
    }
    if (drainQueuedLints) {
      await this.flushQueuedLints();
    }
    await this.emitAsync("ready", {});
  }
  /**
   * The completion state travels on the node the diagnostics were collected from, so every
   * publish reports the state of the very pass that produced them without threading a flag
   * through the calls in between. A node carries at most one of the two markers: a checker that
   * completes replaces the failure marker with its results, and one that throws leaves
   * `checkerErrors` unset, because only the checker's own failure is recorded as one.
   */
  createDocumentErrorEvent(doc, node) {
    return {
      checkOutcome: node.checkerFailed ? "failed" : node.checkerErrors ? "complete" : "not-run",
      errors: FileNode.getErrors(node).map((e) => LanguageError.withPosRange(e, doc)),
      uri: doc.uri,
      version: doc.version
    };
  }
  reparseClientManaged() {
    for (const [uri, { doc }] of this.#clientManagedDocAndNodes) {
      this.#clientManagedDocAndNodes.set(uri, { doc, node: this.parse(doc) });
    }
  }
  normalizeUri(uri) {
    return this.fs.mapFromDisk(normalizeUri(uri));
  }
  isCacheUri(uri) {
    return normalizeUri(uri).startsWith(normalizeUri(this.#cacheRoot));
  }
  static TextDocumentCacheMaxLength = 268435456;
  #textDocumentCache = /* @__PURE__ */ new Map();
  #textDocumentCacheLength = 0;
  removeCachedTextDocument(uri) {
    const doc = this.#textDocumentCache.get(uri);
    if (doc && !(doc instanceof Promise)) {
      this.#textDocumentCacheLength -= doc.getText().length;
    }
    this.#textDocumentCache.delete(uri);
  }
  async read(uri) {
    const createTextDocument = async (uri2) => {
      const languageId = this.guessLanguageID(uri2);
      if (!this.isSupportedLanguage(uri2, languageId)) {
        return void 0;
      }
      try {
        const content = bufferToString(await this.fs.readFile(uri2));
        return TextDocument.create(uri2, languageId, -1, content);
      } catch (e) {
        this.logger.warn(`[Project] [read] Failed creating TextDocument for ${uri2}`, e);
        return void 0;
      }
    };
    const trimCache = () => {
      const iterator = this.#textDocumentCache.keys();
      while (this.#textDocumentCacheLength > _Project.TextDocumentCacheMaxLength) {
        const result = iterator.next();
        if (result.done) {
          throw new Error(`[Project] [read] Cache is too large with length ${this.#textDocumentCacheLength} even though it's empty; make sure to call 'removeCachedTextDocument()' instead of 'this.#textDocumentCache.delete()'`);
        }
        this.removeCachedTextDocument(result.value);
      }
    };
    const getCacheHandlingPromise = async (uri2) => {
      if (this.#textDocumentCache.has(uri2)) {
        const ans = this.#textDocumentCache.get(uri2);
        this.#textDocumentCache.delete(uri2);
        this.#textDocumentCache.set(uri2, ans);
        return ans;
      } else {
        const promise = createTextDocument(uri2);
        this.#textDocumentCache.set(uri2, promise);
        const doc = await promise;
        if (this.#textDocumentCache.get(uri2) === promise) {
          if (doc) {
            this.#textDocumentCache.set(uri2, doc);
            this.#textDocumentCacheLength += doc.getText().length;
            trimCache();
          } else {
            this.#textDocumentCache.delete(uri2);
          }
        }
        return doc;
      }
    };
    uri = this.normalizeUri(uri);
    if (this.#clientManagedUris.has(uri)) {
      const result = this.#clientManagedDocAndNodes.get(uri);
      if (result) {
        return result.doc;
      }
      throw new Error(`[Project] [read] Client-managed URI ${uri} does not have a TextDocument in the cache`);
    }
    return getCacheHandlingPromise(uri);
  }
  parse(doc) {
    const ctx = ParserContext.create(this, { doc });
    const parser = ctx.meta.getParserForLanguageId(ctx.doc.languageId);
    if (!parser) {
      return {
        type: "file",
        range: Range.create(0),
        children: [],
        locals: /* @__PURE__ */ Object.create(null),
        parserErrors: []
      };
    }
    const src = new Source(doc.getText());
    return file4(parser)(src, ctx);
  }
  async bind(doc, node, propagateErrors = false, propagation = "full") {
    if (node.binderErrors) {
      return;
    }
    this.#bindingInProgressUris.add(doc.uri);
    const endCacheMutation = this.cacheService.beginStateMutation();
    try {
      const binder = this.meta.getBinder(node.type);
      const ctx = BinderContext.create(this, { doc });
      this.clearUriSymbolLocations(doc.uri, "binder", propagation);
      await ctx.symbols.contributeAsAsync("binder", async () => {
        const proxy = StateProxy.create(node);
        await binder(proxy, ctx);
        node.binderErrors = ctx.err.dump();
      });
      this.#symbolUpToDateUris.add(doc.uri);
    } catch (e) {
      this.logger.error(`[Project] [bind] Failed for ${doc.uri} # ${doc.version}`, e);
      if (propagateErrors) {
        throw e;
      }
    } finally {
      this.#bindingInProgressUris.delete(doc.uri);
      endCacheMutation();
    }
  }
  async check(doc, node, propagateErrors = false) {
    await this.checkWithoutLintFlush(doc, node, propagateErrors);
    try {
      await this.flushQueuedLints();
    } catch (e) {
      this.logger.error(`[Project] [check] Failed for ${doc.uri} # ${doc.version}`, e);
      if (propagateErrors) {
        throw e;
      }
    }
  }
  /**
   * Checker + linter stages without the trailing queued-lint flush. The
   * implicit lint drain calls this directly: flushing there would await the
   * drain's own promise and deadlock. {@link check} wraps this and flushes.
   *
   * Either outcome is recorded twice: on the node as {@link FileNode.checkerFailed}, which is
   * what a publish reports as its {@link DocumentErrorEvent.checkOutcome}, and per URI in
   * `#failedCheckUris`, which outlives the node. A failure is recorded before this method
   * returns and therefore before its caller publishes, so no listener sees partial diagnostics
   * described as anything else; a success clears both only once the fresh results are on the
   * node, so the reverse pairing — old partial diagnostics next to a cleared marker — cannot
   * happen either.
   *
   * @returns Whether the node ends up holding a complete checker result. `false` means the
   * checker threw and `propagateErrors` swallowed it, which leaves the document's diagnostics a
   * subset of what it should report. A caller that records a document as processed — see
   * {@link analyzeProject}, which then lets the cache trust its recorded hashes — has to keep
   * such a document out of its results. A caller that only publishes needs nothing beyond that:
   * the markers above are what keep the incomplete diagnostics out of the cache and bring the
   * document back for another check, at the next scan through {@link queueFailedCheckRetries}.
   */
  async checkWithoutLintFlush(doc, node, propagateErrors = false, propagation = "full") {
    if (node.checkerErrors) {
      delete node.checkerFailed;
      this.#failedCheckUris.delete(doc.uri);
      return true;
    }
    const endCacheMutation = this.cacheService.beginStateMutation();
    const __checkProfiler = this.profilers.get("project#check", "top-n", 50);
    const __lintProfiler = this.profilers.get("project#lint", "top-n", 50);
    const ctx = CheckerContext.create(this, { doc });
    let checkerCompleted = false;
    try {
      const checker = this.meta.getChecker(node.type);
      ctx.symbols.clear({ contributor: "checker", uri: doc.uri });
      await ctx.symbols.contributeAsAsync("checker", async () => {
        await checker(StateProxy.create(node), ctx);
        node.checkerErrors = ctx.err.dump();
        checkerCompleted = true;
        delete node.checkerFailed;
        this.#failedCheckUris.delete(doc.uri);
        __checkProfiler.task(doc.uri);
        this.lint(doc, node, propagation);
        __lintProfiler.task(doc.uri);
      });
      return true;
    } catch (e) {
      this.logger.error(`[Project] [check] Failed for ${doc.uri} # ${doc.version}`, e);
      if (!checkerCompleted) {
        ctx.symbols.clear({ contributor: "checker", uri: doc.uri });
        node.checkerFailed = true;
        this.#failedCheckUris.add(doc.uri);
      }
      if (propagateErrors) {
        throw e;
      }
      return checkerCompleted;
    } finally {
      endCacheMutation();
      __checkProfiler.finalize();
      __lintProfiler.finalize();
    }
  }
  lint(doc, node, propagation = "full") {
    if (node.linterErrors) {
      return;
    }
    node.linterErrors = [];
    for (const [ruleName, rawValue] of Object.entries(this.config.lint)) {
      try {
        const result = LinterConfigValue.destruct(rawValue);
        if (!result) {
          continue;
        }
        const { ruleSeverity, ruleValue } = result;
        const { configValidator: configValidator2, linter, nodePredicate } = this.meta.getLinter(ruleName);
        if (!configValidator2(ruleName, ruleValue, this.logger)) {
          continue;
        }
        const ctx = LinterContext.create(this, {
          doc,
          err: new LinterErrorReporter(ruleName, ruleSeverity, this.ctx["errorSource"]),
          // Cross-document rules keep redirecting to their canonical owner
          // under `owner-only`; only `none` silences them entirely.
          queueLint: propagation === "none" ? void 0 : (uri) => this.queueLint(uri),
          ruleName,
          ruleValue
        });
        traversePreOrder(node, () => true, () => true, (node2) => {
          if (nodePredicate(node2)) {
            const proxy = StateProxy.create(node2);
            linter(proxy, ctx);
          }
        });
        node.linterErrors.push(...ctx.err.dump());
      } catch (e) {
        this.logger.error(`[Project] [lint] Rule \u201C${ruleName}\u201D failed for ${doc.uri} # ${doc.version}`, e);
      }
    }
  }
  /** Queue a non-client-managed document for a post-processing lint pass. */
  queueLint(uri) {
    this.#queuedLintUris.add(this.normalizeUri(uri));
  }
  /**
   * Lint documents requested by processors without retaining them as
   * client-managed editor documents. A single drain deduplicates cycles among
   * cross-document lint rules and republishes the target's diagnostics.
   *
   * Every pass inside the drain runs with `owner-only` propagation. URI
   * clearers of the redrained documents stay silent, so clearer-driven reverse
   * reference propagation stops after the first queued generation instead of
   * walking the dependency graph. Cross-document linters are different: they
   * may still queue canonical owners from inside the drain, and those
   * intentional redirects are drained as well. Whole-corpus diagnostics are
   * {@link analyzeProject}'s job, not the editor path's: a reset only rebinds
   * the corpus and rechecks the open documents.
   *
   * The exception is a document {@link queueFailedCheckRetries} put here, which runs at `none`:
   * see the drain body.
   */
  async flushQueuedLints() {
    if (!this.#isReady || this.#queuedLintUris.size === 0) {
      return;
    }
    if (this.#queuedLintFlushPromise) {
      await this.#queuedLintFlushPromise;
      return;
    }
    const drain = async () => {
      const processed = /* @__PURE__ */ new Set();
      while (this.#queuedLintUris.size > 0) {
        const uris = [...this.#queuedLintUris];
        this.#queuedLintUris.clear();
        for (const uri of uris) {
          if (processed.has(uri)) {
            continue;
          }
          processed.add(uri);
          const clientManaged = this.#clientManagedDocAndNodes.get(uri);
          if (clientManaged) {
            delete clientManaged.node.linterErrors;
            this.lint(clientManaged.doc, clientManaged.node, "owner-only");
            await this.emitAsync("documentUpdated", clientManaged);
            continue;
          }
          const doc = await this.read(uri);
          if (!doc) {
            await this.emitAsync("documentErrored", {
              checkOutcome: "not-run",
              errors: [],
              uri
            });
            continue;
          }
          const node = this.parse(doc);
          const propagation = this.#failedCheckUris.has(uri) ? "none" : "owner-only";
          await this.bind(doc, node, false, propagation);
          await this.checkWithoutLintFlush(doc, node, false, propagation);
          await this.emitAsync("documentUpdated", { doc, node });
        }
      }
    };
    const promise = drain();
    this.#queuedLintFlushPromise = promise;
    try {
      await promise;
    } finally {
      if (this.#queuedLintFlushPromise === promise) {
        this.#queuedLintFlushPromise = void 0;
      }
    }
  }
  // @SingletonPromise()
  async ensureBindingStarted(uri) {
    uri = this.normalizeUri(uri);
    if (this.#symbolUpToDateUris.has(uri) || this.#bindingInProgressUris.has(uri)) {
      return;
    }
    this.#bindingInProgressUris.add(uri);
    try {
      const doc = await this.read(uri);
      if (!doc || !await this.cacheService.hasFileChangedSinceCache(doc)) {
        return;
      }
      const node = this.parse(doc);
      const isAnalyzing = this.#activeAnalysis !== void 0;
      await this.bind(doc, node, false, isAnalyzing ? "none" : "full");
      if (!isAnalyzing) {
        this.emit("documentUpdated", { doc, node });
      }
    } finally {
      this.#bindingInProgressUris.delete(uri);
    }
  }
  /**
   * @param publishDiagnostics Whether this pass streams its bind-only result per file. Initial
   * scans do; a rebuild does not, because a bind-only diagnostic for a closed document would
   * replace the checker/linter result {@link analyzeProject} published for it with a subset of
   * itself, and nothing in the rebuild restores the difference.
   */
  async #parseAndBindForReady(uri, parseProfiler, bindProfiler, publishDiagnostics, propagateProcessorErrors, publishedUris) {
    uri = this.normalizeUri(uri);
    if (this.#symbolUpToDateUris.has(uri) || this.#bindingInProgressUris.has(uri)) {
      return;
    }
    this.#bindingInProgressUris.add(uri);
    try {
      const doc = await this.read(uri);
      if (!doc || !await this.cacheService.hasFileChangedSinceCache(doc)) {
        return;
      }
      const node = this.parse(doc);
      parseProfiler.task(uri);
      await this.bind(doc, node, propagateProcessorErrors, publishDiagnostics ? "full" : "none");
      bindProfiler.task(uri);
      if (publishDiagnostics) {
        await this.emitAsync("documentUpdated", { doc, node });
        publishedUris.add(uri);
      } else {
        this.cacheService.trackDocumentUpdate(doc);
      }
    } finally {
      this.#bindingInProgressUris.delete(uri);
    }
  }
  bindUri(param) {
    const ctx = UriBinderContext.create(this);
    const uris = Array.isArray(param) ? param : [param];
    const endCacheMutation = this.cacheService.beginStateMutation();
    try {
      for (const uri of uris) {
        ctx.symbols.clear({ contributor: "uri_binder", uri });
      }
      ctx.symbols.contributeAs("uri_binder", () => {
        for (const binder of this.meta.uriBinders) {
          binder(uris, ctx);
        }
      });
    } finally {
      endCacheMutation();
    }
  }
  /**
   * Clear core locations for one URI and first give plugins a chance to remove
   * metadata that is keyed by that URI rather than represented as a location.
   * Checker contributions are intentionally excluded: they are cleared after
   * every check and must not invalidate binder-owned metadata.
   *
   * Clearers only queue dependent documents under `full` propagation. Anything
   * else leaves `queueLint` unset, which the clearers treat as a no-op.
   */
  clearUriSymbolLocations(uri, contributor = void 0, propagation = "full") {
    const ctx = UriBinderContext.create(this, {
      queueLint: propagation === "full" ? (target) => this.queueLint(target) : void 0
    });
    for (const clearer of this.meta.uriSymbolClearers) {
      clearer(uri, ctx);
    }
    this.symbols.clear({ contributor, uri });
  }
  static AnalysisYieldInterval = 100;
  /**
   * Replace the diagnostics of a URI that turned out to be unreadable during an analysis, but
   * only if a bind ever registered that URI.
   *
   * A URI that was never bound was never readable to begin with (`read` also returns `undefined`
   * for unsupported languages, e.g. `pack.mcmeta` in a project without a JSON language).
   * Publishing for those would register an error key that has no file-content checksum, which
   * makes `CacheService#createVerifiedChecksums` abort every later save.
   */
  async #publishEmptyDiagnosticsIfBound(uri) {
    if (this.#symbolUpToDateUris.has(uri)) {
      await this.emitAsync("documentErrored", { checkOutcome: "not-run", errors: [], uri });
    }
  }
  /**
   * Run all four stages of document processing (`read`, `parse`, `bind`, and `check`, which
   * includes `lint`) on every supported file under {@link projectRoots} and emit the results as
   * `documentUpdated`/`documentErrored` events, regardless of whether the files are currently
   * managed by the client.
   *
   * The work is split into two passes over the same file list. The `prepare` pass reads and binds
   * every file; the `analyze` pass checks and publishes them. Checking a document while other
   * documents are still unbound makes the checker and the linter report symbols that merely have
   * not been registered yet, and those errors are stored on the node, where no later pass removes
   * them. Every publish the run makes therefore belongs to the second pass, down to the empty
   * diagnostics of a file that turned out to be unreadable.
   *
   * Neither pass queues implicit lints (`'none'`): every file is scheduled already, so a queued
   * lint could only redo work this method does anyway — and each redo binds again, which queues
   * further documents.
   *
   * The analysis only starts after the READY process is complete, which guarantees that the
   * global symbol table is fully populated before any file is checked. It also starts behind
   * everything the lifecycle queue already holds, so a reset or a config rebuild that was
   * requested first finishes before the first file is read.
   *
   * The analysis itself runs outside that queue: it takes minutes on a large project, and the
   * same queue carries every editor-driven update. What keeps it consistent instead is that
   * lifecycle operations invalidating the state it reads stop it at its next file boundary — see
   * {@link cancelActiveAnalysis} and {@link settleActiveAnalysis}. Such a run reports
   * `cancelled`, exactly like one the caller aborted through {@link AnalyzeProjectOptions.signal}.
   *
   * Every publish here is awaited, so that the diagnostics of one URI cannot overtake each other
   * when a listener is slow. A `documentUpdated` or `documentErrored` listener therefore must not
   * await a lifecycle operation of this project — `reset`, `close`, or this method — from inside
   * the publish. Those operations wait for the run to reach its next file boundary, and the run
   * cannot reach one until the publish it is sitting in returns: neither side would ever settle.
   * A listener that needs one has to start it without awaiting it.
   *
   * Dependency files are not analyzed.
   *
   * A run that completes persists the cache on its way out. The diagnostics it published for the
   * whole corpus live only in memory until the 10-minute autosave or `close()` otherwise, and a
   * crash in that window throws away the minutes the run cost. That save is best-effort: a
   * failure or a skip is logged and the analysis still reports success. A cancelled run skips it.
   *
   * If an analysis is already in progress, the Promise of that analysis is returned instead and
   * the passed-in `options` are ignored.
   */
  async analyzeProject(options = {}) {
    await this.ready();
    const analysis = {
      controller: new AbortController(),
      stopped: Promise.withResolvers()
    };
    await this.enqueueLifecycle(() => {
      this.#activeAnalysis = analysis;
    });
    const release = () => {
      if (this.#activeAnalysis === analysis) {
        this.#activeAnalysis = void 0;
      }
      analysis.stopped.resolve();
    };
    const isCancelled = () => analysis.controller.signal.aborted || options.signal?.aborted === true;
    try {
      const files = [...new Set(this.getTrackedFiles().map((uri) => this.normalizeUri(uri)))].filter((uri) => this.projectRoots.some((root) => fileUtil.isSubUriOf(uri, root)) && !this.shouldExclude(uri)).sort(this.meta.uriSorter);
      this.logger.info(`[Project#analyzeProject] Analyzing ${files.length} files`);
      const __profiler = this.profilers.get("project#analyzeProject");
      let cancelled = false;
      const boundUris = /* @__PURE__ */ new Set();
      const unreadableUris = /* @__PURE__ */ new Set();
      const analyzedUris = /* @__PURE__ */ new Set();
      let prepared = 0;
      let analyzed = 0;
      for (const uri of files) {
        if (isCancelled()) {
          cancelled = true;
          this.logger.info(`[Project#analyzeProject] Cancelled while preparing ${prepared}/${files.length} files`);
          break;
        }
        try {
          const clientManaged = this.#clientManagedDocAndNodes.get(uri);
          if (clientManaged) {
            delete clientManaged.node.binderErrors;
            delete clientManaged.node.checkerErrors;
            delete clientManaged.node.linterErrors;
            await this.bind(clientManaged.doc, clientManaged.node, false, "none");
            boundUris.add(uri);
          } else {
            this.removeCachedTextDocument(uri);
            const doc = await this.read(uri);
            if (doc) {
              await this.bind(doc, this.parse(doc), false, "none");
              boundUris.add(uri);
            } else {
              unreadableUris.add(uri);
            }
          }
        } catch (e) {
          this.logger.error(`[Project#analyzeProject] Failed to prepare ${uri}`, e);
        }
        prepared += 1;
        options.onProgress?.(prepared, files.length, "prepare");
        if (prepared % _Project.AnalysisYieldInterval === 0) {
          await new Promise((resolve) => setTimeout(resolve, 0));
        }
      }
      __profiler.task("Prepare Files");
      for (const uri of files) {
        if (isCancelled()) {
          cancelled = true;
          this.logger.info(`[Project#analyzeProject] Cancelled after ${analyzed}/${files.length} files`);
          break;
        }
        try {
          if (boundUris.has(uri)) {
            const clientManaged = this.#clientManagedDocAndNodes.get(uri);
            if (clientManaged) {
              delete clientManaged.node.checkerErrors;
              delete clientManaged.node.linterErrors;
              const checked = await this.checkWithoutLintFlush(clientManaged.doc, clientManaged.node, false, "none");
              await this.emitAsync("documentUpdated", clientManaged);
              if (checked) {
                analyzedUris.add(uri);
              }
            } else {
              const doc = await this.read(uri);
              if (doc) {
                const node = this.parse(doc);
                await this.bind(doc, node, false, "none");
                const checked = await this.checkWithoutLintFlush(doc, node, false, "none");
                await this.emitAsync("documentUpdated", { doc, node });
                if (checked) {
                  analyzedUris.add(uri);
                }
              } else {
                await this.#publishEmptyDiagnosticsIfBound(uri);
              }
            }
          } else if (unreadableUris.has(uri)) {
            await this.#publishEmptyDiagnosticsIfBound(uri);
          }
        } catch (e) {
          this.logger.error(`[Project#analyzeProject] Failed for ${uri}`, e);
        }
        analyzed += 1;
        options.onProgress?.(analyzed, files.length, "analyze");
        if (analyzed % _Project.AnalysisYieldInterval === 0) {
          await new Promise((resolve) => setTimeout(resolve, 0));
        }
      }
      __profiler.task("Analyze Files");
      release();
      cancelled ||= isCancelled();
      if (!cancelled) {
        try {
          const saved = await this.cacheService.save({
            trustRecordedHashesFor: analyzedUris
          });
          if (!saved) {
            this.logger.warn("[Project#analyzeProject] Finished analysis without saving cache");
          }
        } catch (e) {
          this.logger.error("[Project#analyzeProject] Failed saving cache", e);
        }
      }
      __profiler.task("Save Cache").finalize();
      return { analyzedFiles: analyzedUris.size, cancelled, totalFiles: files.length };
    } finally {
      release();
    }
  }
  /**
   * Whether an editor notification for this URI can reach anything a running analysis reads.
   *
   * The notification handlers below return without touching a thing for two kinds of URI. A
   * direct `archive:` one cannot be client-managed at all. An excluded one is not either: the
   * language has no support registered, or the user's `exclude` config covers the path. Both are
   * ordinary things to have open — a vanilla mcdoc file browsed out of a dependency, the README
   * of the datapack — and cancelling for them would abort a run that takes minutes, one
   * keystroke at a time.
   *
   * The handlers repeat these checks rather than sharing this one, because they run inside the
   * lifecycle queue, where the config may have been reloaded since the notification arrived. A
   * verdict this method gets wrong there costs nothing beyond timing: it is only the early
   * signal, and the wait that actually protects the analysis sits behind the handler's own
   * checks.
   *
   * @param languageID What the client called the document. Only `didOpen` carries one; `didChange`
   * and `didClose` pass `undefined` and are answered from the document `didOpen` registered,
   * whose absence is the early return those two handlers take.
   */
  canBeClientManaged(uri, languageID) {
    const clientUri = normalizeUri(uri);
    const projectUri = this.normalizeUri(clientUri);
    if (!this.isCacheUri(clientUri) && projectUri.startsWith(ArchiveUriSupporter.Protocol)) {
      return false;
    }
    languageID ??= this.#clientManagedDocAndNodes.get(projectUri)?.doc.languageId;
    return languageID !== void 0 && !this.shouldExclude(projectUri, languageID);
  }
  /**
   * Notify that a new document was opened in the editor.
   */
  async onDidOpen(uri, languageID, version, content) {
    if (this.canBeClientManaged(uri, languageID)) {
      this.cancelActiveAnalysis(`[Project#onDidOpen] ${uri}`);
    }
    await this.enqueueLifecycle(() => this.onDidOpenOnce(uri, languageID, version, content));
  }
  async onDidOpenOnce(uri, languageID, version, content) {
    const clientUri = normalizeUri(uri);
    const isCacheUri = this.isCacheUri(clientUri);
    uri = this.normalizeUri(clientUri);
    if (!isCacheUri && uri.startsWith(ArchiveUriSupporter.Protocol)) {
      return;
    }
    if (this.shouldExclude(uri, languageID)) {
      return;
    }
    await this.settleActiveAnalysis(`[Project#onDidOpen] ${uri}`);
    const doc = TextDocument.create(uri, languageID, version, content);
    const node = this.parse(doc);
    this.#clientManagedUris.add(uri);
    this.#clientManagedDocAndNodes.set(uri, { doc, node });
    this.#clientManagedUriMap.delete(uri);
    this.#clientManagedUriMap.set(uri, clientUri);
    if (this.#isReady) {
      await this.bind(doc, node);
      await this.check(doc, node);
      this.emit("documentUpdated", { doc, node });
    }
  }
  /**
   * Notify that an existing document was changed in the editor.
   * @throws If there is no `TextDocument` corresponding to the URI.
   */
  async onDidChange(uri, changes, version) {
    if (this.canBeClientManaged(uri, void 0)) {
      this.cancelActiveAnalysis(`[Project#onDidChange] ${uri}`);
    }
    await this.enqueueLifecycle(() => this.onDidChangeOnce(uri, changes, version));
  }
  async onDidChangeOnce(uri, changes, version) {
    const clientUri = normalizeUri(uri);
    const isCacheUri = this.isCacheUri(clientUri);
    uri = this.normalizeUri(clientUri);
    this.#symbolUpToDateUris.delete(uri);
    if (!isCacheUri && uri.startsWith(ArchiveUriSupporter.Protocol)) {
      return;
    }
    const doc = this.#clientManagedDocAndNodes.get(uri)?.doc;
    if (!doc || this.shouldExclude(uri, doc.languageId)) {
      return;
    }
    await this.settleActiveAnalysis(`[Project#onDidChange] ${uri}`);
    TextDocument.update(doc, changes, version);
    const node = this.parse(doc);
    this.#clientManagedDocAndNodes.set(uri, { doc, node });
    if (this.#isReady) {
      await this.bind(doc, node);
      await this.check(doc, node);
      this.emit("documentUpdated", { doc, node });
    }
  }
  /**
   * Notify that an existing document was closed in the editor.
   */
  async onDidClose(uri) {
    if (this.canBeClientManaged(uri, void 0)) {
      this.cancelActiveAnalysis(`[Project#onDidClose] ${uri}`);
    }
    await this.enqueueLifecycle(() => this.onDidCloseOnce(uri));
  }
  async onDidCloseOnce(uri) {
    const clientUri = normalizeUri(uri);
    const isCacheUri = this.isCacheUri(clientUri);
    uri = this.normalizeUri(clientUri);
    if (!isCacheUri && uri.startsWith(ArchiveUriSupporter.Protocol)) {
      return;
    }
    const wasClientManaged = this.#clientManagedUris.has(uri);
    if (wasClientManaged) {
      await this.settleActiveAnalysis(`[Project#onDidClose] ${uri}`);
    }
    this.#clientManagedUris.delete(uri);
    this.#clientManagedDocAndNodes.delete(uri);
    let restored;
    if (isCacheUri && wasClientManaged && this.#isReady) {
      this.#symbolUpToDateUris.delete(uri);
      this.removeCachedTextDocument(uri);
      const doc = await this.read(uri);
      if (doc) {
        const node = this.parse(doc);
        await this.bind(doc, node);
        await this.check(doc, node);
        restored = { doc, node };
      } else {
        this.clearUriSymbolLocations(uri);
      }
    }
    this.#clientManagedUriMap.delete(uri);
    if (restored) {
      this.emit("documentUpdated", restored);
    }
    this.tryClearingCache(uri);
    await this.flushQueuedLints();
  }
  /**
   * Run `callback` with whatever a language feature is allowed to read for `uri` at this moment,
   * and hold the project still for as long as it runs.
   *
   * With an analysis in flight the callback is handed `analysis-running` right away, from outside
   * the lifecycle queue. Queueing the request instead would be correct and useless: the queue does
   * not run again until the analysis has walked the whole corpus, which is minutes on a real
   * project, and a hover that answers after four minutes is a hover that never answered. Nothing
   * here cancels the analysis either — a feature request arrives on every keystroke, and a run
   * that restarts on each of them never finishes at all.
   *
   * Without one, the bind, the check, the publish and the callback all run inside a single
   * lifecycle operation. The callback is inside it because it is the half that reads: an analysis
   * registering itself while the callback walks the symbol table is the same race in the other
   * direction, and the queue is what orders the two.
   *
   * The publish is the one part that does not repeat. Every stage returns early once its own
   * results are on the node, so a second request for an unedited document runs no binder and no
   * checker and would republish what the first one already sent — and a client that redraws its
   * problems view on a publish drops the hover that asked, which sends the request again. See
   * {@link takeFeaturePublish} for what counts as unchanged and for the publishes it leaves
   * alone.
   *
   * The analysis is therefore looked for twice, once before entering the queue and once from
   * inside it. Only the second check is authoritative: an analysis registers itself through this
   * same queue, so one that started between the first check and the enqueue is already recorded by
   * the time the operation runs. The first check exists only to keep a request that is going to be
   * refused anyway out of a queue it would sit in for minutes.
   *
   * The callback must not start another lifecycle operation — a reset, a config update, an editor
   * notification — since it already occupies the one it would wait for.
   */
  async withClientFeatureAccess(uri, callback) {
    if (this.#activeAnalysis !== void 0) {
      return await callback({ kind: "unavailable", reason: "analysis-running" });
    }
    return await this.enqueueLifecycle(async () => {
      if (this.#activeAnalysis !== void 0) {
        return await callback({ kind: "unavailable", reason: "analysis-running" });
      }
      const result = this.#isReady ? this.#clientManagedDocAndNodes.get(this.normalizeUri(uri)) : void 0;
      if (!result) {
        return await callback({ kind: "unavailable", reason: "project-not-ready" });
      }
      await this.bind(result.doc, result.node);
      await this.check(result.doc, result.node);
      if (this.takeFeaturePublish(result)) {
        this.emit("documentUpdated", result);
      }
      return await callback({ kind: "checked", doc: result.doc, node: result.node });
    });
  }
  /**
   * Whether {@link withClientFeatureAccess} still has something to publish for `result`, recording
   * it as published when it has.
   *
   * `false` only for a document whose stages all returned early on results this very method
   * already saw published, which is the request that arrives on an unedited document after
   * another one just answered for it. Anything a stage recomputed — including a check that ends
   * up reporting nothing, which is what retracts the diagnostics a client is still displaying —
   * leaves a different set of arrays on the node and publishes.
   *
   * Only the publishes of this gate are recorded, so a request is still the thing that brings an
   * open document back in front of a client after another code path published it: the record is
   * what the gate sent, not what the client last received. This gate is also the only reader of
   * the record, and every one of its calls runs inside the lifecycle queue, so the read and the
   * write below cannot be split by another request.
   */
  takeFeaturePublish({ doc, node }) {
    const previous = this.#featurePublishedStates.get(node);
    const current = {
      binderErrors: node.binderErrors,
      checkerErrors: node.checkerErrors,
      checkerFailed: node.checkerFailed,
      linterErrors: node.linterErrors,
      parserErrors: node.parserErrors,
      version: doc.version
    };
    if (previous && previous.binderErrors === current.binderErrors && previous.checkerErrors === current.checkerErrors && previous.checkerFailed === current.checkerFailed && previous.linterErrors === current.linterErrors && previous.parserErrors === current.parserErrors && previous.version === current.version) {
      return false;
    }
    this.#featurePublishedStates.set(node, current);
    return true;
  }
  /**
   * Run `callback` with the global symbol table, under the same rules as
   * {@link withClientFeatureAccess}: refused outright while an analysis runs, held inside one
   * lifecycle operation otherwise.
   *
   * This is the variant for the requests that name no document — a workspace symbol query is the
   * one in the language server — and it reads the very same table those rules exist to protect,
   * mid-rebuild for the whole of an analysis. The table is passed as it is rather than copied: a
   * snapshot of it costs time proportional to the corpus on every request, which is what the
   * lifecycle operation around the callback makes unnecessary. The callback must therefore read it
   * and be done with it, not keep the reference.
   */
  async withGlobalSymbolAccess(callback) {
    if (this.#activeAnalysis !== void 0) {
      return await callback({ kind: "unavailable", reason: "analysis-running" });
    }
    return await this.enqueueLifecycle(async () => {
      if (this.#activeAnalysis !== void 0) {
        return await callback({ kind: "unavailable", reason: "analysis-running" });
      }
      if (!this.#isReady) {
        return await callback({ kind: "unavailable", reason: "project-not-ready" });
      }
      return await callback({ kind: "readable", symbols: this.symbols.global });
    });
  }
  getClientManaged(uri) {
    uri = this.normalizeUri(uri);
    return this.#clientManagedDocAndNodes.get(uri);
  }
  /**
   * Return the URI by which the language client manages a logical project URI.
   */
  getClientManagedUri(uri) {
    return this.#clientManagedUriMap.get(this.normalizeUri(uri));
  }
  async showCacheRoot() {
    if (!this.#cacheRoot) {
      return;
    }
    try {
      await fileUtil.ensureDir(this.externals, this.#cacheRoot);
      await this.externals.fs.showFile(this.#cacheRoot);
    } catch (e) {
      this.logger.error("[Service#showCacheRoot]", e);
    }
  }
  /**
   * Returns true iff the URI should be excluded from all Spyglass language support.
   *
   * @param language Optional. If ommitted, a language will be derived from the URI according to
   *                 its file extension.
   */
  shouldExclude(uri, language2) {
    return !this.isSupportedLanguage(uri, language2) && !ConfigService.isConfigFile(uri) || this.isUserExcluded(uri);
  }
  isSupportedLanguage(uri, language2) {
    language2 ??= this.guessLanguageID(uri);
    const languageOptions = this.meta.getLanguageOptions(language2);
    if (!languageOptions) {
      return false;
    }
    const { uriPredicate } = languageOptions;
    return uriPredicate?.(uri, UriPredicateContext.create(this)) ?? true;
  }
  /**
   * Guess a language ID from a URI. The guessed language ID may or may not actually be supported.
   */
  guessLanguageID(uri) {
    const ext = fileUtil.extname(uri) ?? ".spyglassmc-unknown";
    return this.meta.getLanguageID(ext) ?? ext.slice(1);
  }
  isUserExcluded(uri) {
    if (this.config.env.exclude.length === 0) {
      return false;
    }
    for (const rel of fileUtil.getRels(uri, this.projectRoots)) {
      if ((0, import_picomatch.default)(this.config.env.exclude, { dot: true, posixSlashes: false })(rel)) {
        return true;
      }
    }
    return false;
  }
  tryClearingCache(uri) {
    if (this.shouldRemove(uri)) {
      this.removeCachedTextDocument(uri);
      this.emit("documentRemoved", { uri });
    }
  }
  shouldRemove(uri) {
    return !this.#clientManagedUris.has(uri) && !this.#dependencyFiles?.has(uri) && !this.watchedFiles.has(uri);
  }
  isOnlyWatched(uri) {
    return this.watchedFiles.has(uri) && !this.#clientManagedUris.has(uri) && !this.#dependencyFiles?.has(uri);
  }
  async onEditorConfigurationUpdate(editorConfiguration) {
    await this.#configService.onEditorConfigurationUpdate(editorConfiguration);
    await this.#configUpdatePromise;
  }
};
__decorate2([
  SingletonPromise()
], Project.prototype, "bind", null);
__decorate2([
  SingletonPromise()
], Project.prototype, "check", null);
__decorate2([
  SingletonPromise(() => "analyzeProject")
], Project.prototype, "analyzeProject", null);

// vendor/Spyglass/packages/core/lib/service/SymbolLocations.js
var SymbolLocations;
(function(SymbolLocations2) {
  function create(range, locations) {
    return { range: Range.get(range), locations };
  }
  SymbolLocations2.create = create;
})(SymbolLocations || (SymbolLocations = {}));

// vendor/Spyglass/packages/core/lib/parser/Parser.js
var Failure = /* @__PURE__ */ Symbol("Failure");

// vendor/Spyglass/packages/core/lib/parser/util.js
function map(parser, fn) {
  return (src, ctx) => {
    const result = parser(src, ctx);
    if (result === Failure) {
      return Failure;
    }
    const ans = fn(result, src, ctx);
    return ans;
  };
}

// vendor/Spyglass/packages/core/lib/parser/boolean.js
var boolean4 = map(literal("false", "true"), (res) => ({
  type: "boolean",
  range: res.range,
  value: res.value === "" ? void 0 : res.value === "true"
}));

// vendor/Spyglass/packages/core/lib/parser/error.js
var error3 = (src, ctx) => {
  if (!src.canRead()) {
    return void 0;
  }
  const ans = { type: "error", range: Range.create(src, () => src.skipRemaining()) };
  ctx.err.report(localize("error.unparseable-content"), ans);
  return ans;
};

// vendor/Spyglass/packages/core/lib/parser/file.js
function file4(parser) {
  return (src, ctx) => {
    const fullRange = Range.create(src, src.string.length);
    const ans = {
      type: "file",
      range: fullRange,
      children: [],
      locals: /* @__PURE__ */ Object.create(null),
      parserErrors: []
    };
    src.skipWhitespace();
    const result = parser(src, ctx);
    if (result && result !== Failure) {
      ans.children.push(result);
    }
    if (src.skipWhitespace().canRead()) {
      ans.children.push(error3(src, ctx));
    }
    AstNode.setParents(ans);
    ans.parserErrors = ctx.err.dump();
    return ans;
  };
}

// vendor/Spyglass/packages/core/lib/parser/string.js
function string4(options) {
  return (src, ctx) => {
    const ans = {
      type: "string",
      range: Range.create(src),
      options,
      value: "",
      valueMap: []
    };
    let start;
    if (options.quotes?.length && (src.peek() === '"' || src.peek() === "'")) {
      const currentQuote = src.read();
      ans.quote = currentQuote;
      let cStart = src.cursor;
      start = cStart;
      while (src.canRead() && src.peek() !== currentQuote) {
        const c = src.peek();
        if (options.escapable && c === "\\") {
          src.skip();
          const c2 = src.read();
          if (c2 === "\\" || c2 === currentQuote || EscapeChar.is(options.escapable.characters, c2)) {
            ans.valueMap.push({
              inner: Range.create(ans.value.length, ans.value.length + 1),
              outer: Range.create(cStart, src)
            });
            ans.value += EscapeTable.get(c2);
          } else if (options.escapable.unicode && c2 === "u") {
            const hex = src.peek(4);
            if (/^[0-9a-f]{4}$/i.test(hex)) {
              src.skip(4);
              ans.valueMap.push({
                inner: Range.create(ans.value.length, ans.value.length + 1),
                outer: Range.create(cStart, src)
              });
              ans.value += String.fromCharCode(parseInt(hex, 16));
            } else {
              ctx.err.report(localize("parser.string.illegal-unicode-escape"), Range.create(src, src.getCharRange(3).end));
              ans.valueMap.push({
                inner: Range.create(ans.value.length, ans.value.length + 1),
                outer: Range.create(cStart, src)
              });
              ans.value += c2;
            }
          } else {
            if (!options.escapable.allowUnknown) {
              ctx.err.report(localize("parser.string.illegal-escape", localeQuote(c2)), src.getCharRange(-1));
            }
            ans.valueMap.push({
              inner: Range.create(ans.value.length, ans.value.length + 1),
              outer: Range.create(cStart, src)
            });
            ans.value += c2;
          }
          cStart = src.cursor;
        } else {
          src.skip();
          const cEnd = src.cursor;
          if (cEnd - cStart > 1) {
            ans.valueMap.push({
              inner: Range.create(ans.value.length, ans.value.length + 1),
              outer: Range.create(cStart, cEnd)
            });
          }
          ans.value += c;
          cStart = cEnd;
        }
      }
      if (!src.trySkip(currentQuote)) {
        ctx.err.report(localize("expected", localeQuote(currentQuote)), src);
      }
      if (!options.quotes.includes(currentQuote)) {
        ctx.err.report(localize("parser.string.illegal-quote", options.quotes), ans);
      }
    } else if (options.unquotable) {
      start = src.cursor;
      while (src.canRead() && isAllowedCharacter(src.peek(), options.unquotable)) {
        ans.value += src.read();
      }
      if (!ans.value && !options.unquotable.allowEmpty) {
        ctx.err.report(localize("expected", localize("string")), src);
      }
    } else {
      start = src.cursor;
      ctx.err.report(localize("expected", options.quotes), src);
    }
    ans.valueMap.unshift({ inner: Range.create(0), outer: Range.create(start) });
    if (options.value?.parser) {
      const valueResult = parseStringValue(options.value.parser, ans.value, ans.valueMap, ctx);
      if (valueResult !== Failure) {
        ans.children = [valueResult];
      }
    }
    ans.range.end = src.cursor;
    return ans;
  };
}
function parseStringValue(parser, value, map2, ctx) {
  const valueSrc = new Source(value, map2);
  const valueCtx = {
    ...ctx,
    doc: TextDocument.create(ctx.doc.uri, ctx.doc.languageId, ctx.doc.version, value)
  };
  return parser(valueSrc, valueCtx);
}
var BrigadierUnquotableCharacters = Object.freeze([
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "_",
  ".",
  "+",
  "-"
]);
var BrigadierUnquotableCharacterSet = new Set(BrigadierUnquotableCharacters);
var BrigadierUnquotableOption = {
  allowEmpty: true,
  allowList: BrigadierUnquotableCharacterSet
};
var BrigadierStringOptions = {
  escapable: {},
  quotes: ['"', "'"],
  unquotable: BrigadierUnquotableOption
};
var brigadierString = string4(BrigadierStringOptions);
function isAllowedCharacter(c, options) {
  return options.allowList?.has(c) ?? !options.blockList?.has(c);
}

// src/index.ts
function engineSeverityNames() {
  return [
    ErrorSeverity.Hint,
    ErrorSeverity.Information,
    ErrorSeverity.Warning,
    ErrorSeverity.Error
  ].map((s) => String(s));
}
console.log(engineSeverityNames().join(","));
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  engineSeverityNames
});
