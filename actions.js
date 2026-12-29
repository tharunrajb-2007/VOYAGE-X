// @bun
// ../node_modules/zod/v4/core/core.js
var _a;
function $constructor(name, initializer, params) {
  function init(inst, def) {
    if (!inst._zod) {
      Object.defineProperty(inst, "_zod", {
        value: {
          def,
          constr: _,
          traits: new Set
        },
        enumerable: false
      });
    }
    if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    const proto = _.prototype;
    const keys = Object.keys(proto);
    for (let i = 0;i < keys.length; i++) {
      const k = keys[i];
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a;
    const inst = params?.Parent ? new Definition : this;
    init(inst, def);
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = Symbol("zod_brand");

class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// ../node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = {};
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        newShape[key] = currDef.shape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = { ...schema._zod.def.shape };
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        delete newShape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = schema._zod.def.shape;
    for (const key in shape) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function merge(a, b) {
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const def = mergeDefs(a._zod.def, {
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in oldShape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      } else {
        for (const key in oldShape) {
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    },
    checks: []
  });
  return clone(schema, def);
}
function required(Class, schema, mask) {
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in shape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      } else {
        for (const key in oldShape) {
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    }
  });
  return clone(schema, def);
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config) {
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
  rest.path ?? (rest.path = []);
  rest.message = message;
  if (ctx?.reportInput) {
    rest.input = _input;
  }
  return rest;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}

// ../node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// ../node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);
var _encode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parse(_Err)(schema, value, ctx);
};
var _decode = (_Err) => (schema, value, _ctx) => {
  return _parse(_Err)(schema, value, _ctx);
};
var _encodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parseAsync(_Err)(schema, value, ctx);
};
var _decodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _parseAsync(_Err)(schema, value, _ctx);
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const timeRegex = `${time}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var _null = /^null$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// ../node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    var _a;
    (_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = new Set);
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// ../node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join(`
`));
  }
}

// ../node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 4,
  patch: 3
};

// ../node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  defineLazy(inst, "~standard", () => ({
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      if (!def.normalize && def.protocol?.source === httpProtocol.source) {
        if (!/^https?:\/\//i.test(trimmed)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid URL format",
            input: payload.value,
            inst,
            continue: !def.abort
          });
          return;
        }
      }
      const url = new URL(trimmed);
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: def.hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.normalize) {
        payload.value = url.href;
      } else {
        payload.value = trimmed;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv4`;
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv6`;
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const parts = payload.value.split("/");
    try {
      if (parts.length !== 2)
        throw new Error;
      const [address, prefix] = parts;
      if (!prefix)
        throw new Error;
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error;
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error;
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64";
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64url";
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
  const isPresent = key in input;
  if (result.issues.length) {
    if (isOptionalIn && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && !isOptionalIn) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  for (const k of keys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    keys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const isOptionalIn = _catchall.optin === "optional";
  const isOptionalOut = _catchall.optout === "optional";
  for (const key in input) {
    if (key === "__proto__")
      continue;
    if (keySet.has(key))
      continue;
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
    } else {
      handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  if (!desc?.get) {
    const sh = def.shape;
    Object.defineProperty(def, "shape", {
      get: () => {
        const newSh = { ...sh };
        Object.defineProperty(def, "shape", {
          value: newSh
        });
        return newSh;
      }
    });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = new Set);
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = {};
    const proms = [];
    const shape = value.shape;
    for (const key of value.keys) {
      const el = shape[key];
      const isOptionalIn = el._zod.optin === "optional";
      const isOptionalOut = el._zod.optout === "optional";
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
      } else {
        handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {};`);
    for (const key of normalized.keys) {
      const id = ids[key];
      const k = esc(key);
      const schema = shape[key];
      const isOptionalIn = schema?._zod?.optin === "optional";
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(key)};`);
      if (isOptionalIn && isOptionalOut) {
        doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${k} in input;
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          if (${id}.value === undefined) {
            newResult[${k}] = undefined;
          } else {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  for (const iss of left.issues) {
    if (iss.code === "unrecognized_keys") {
      unrecIssue ?? (unrecIssue = iss);
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).l = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  for (const iss of right.issues) {
    if (iss.code === "unrecognized_keys") {
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).r = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length && unrecIssue) {
    result.issues.push({ ...unrecIssue, keys: bothKeys });
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values) {
      payload.value = {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          unrecognized = unrecognized ?? [];
          unrecognized.push(key);
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized
        });
      }
    } else {
      payload.value = {};
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[keyResult.value] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[keyResult.value] = result.value;
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  if (def.values.length === 0) {
    throw new Error("Cannot create literal schema with no valid values");
  }
  const values = new Set(def.values);
  inst._zod.values = values;
  inst._zod.pattern = new RegExp(`^(${def.values.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    payload.fallback = true;
    return payload;
  };
});
function handleOptionalResult(result, input) {
  if (input === undefined && (result.issues.length || result.fallback)) {
    return { issues: [], value: undefined };
  }
  return result;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, undefined]) : undefined;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      const input = payload.value;
      const result = def.innerType._zod.run(payload, ctx);
      if (result instanceof Promise)
        return result.then((r) => handleOptionalResult(r, input));
      return handleOptionalResult(result, input);
    }
    if (payload.value === undefined) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.value;
        if (result.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
          payload.fallback = true;
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
      payload.fallback = true;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues, fallback: left.fallback }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
  defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "innerType", () => {
    const d = def;
    if (!d._cachedInner)
      d._cachedInner = def.getter();
    return d._cachedInner;
  });
  defineLazy(inst._zod, "pattern", () => inst._zod.innerType?._zod?.pattern);
  defineLazy(inst._zod, "propValues", () => inst._zod.innerType?._zod?.propValues);
  defineLazy(inst._zod, "optin", () => inst._zod.innerType?._zod?.optin ?? undefined);
  defineLazy(inst._zod, "optout", () => inst._zod.innerType?._zod?.optout ?? undefined);
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// ../node_modules/zod/v4/core/registries.js
var _a2;
var $output = Symbol("ZodOutput");
var $input = Symbol("ZodInput");

class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// ../node_modules/zod/v4/core/api.js
function _string(Class, params) {
  return new Class({
    type: "string",
    ...normalizeParams(params)
  });
}
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class, params) {
  return new Class({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _null2(Class, params) {
  return new Class({
    type: "null",
    ...normalizeParams(params)
  });
}
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _slugify() {
  return _overwrite((input) => slugify(input));
}
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// ../node_modules/zod/v4/core/to-json-schema.js
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    external: params?.external ?? undefined
  };
}
function process(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      process(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    Object.assign(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
    }
    if (entry[1] === root) {
      return { ref: "#" };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + defId };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
        continue;
      }
    }
  }
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        Object.assign(schema, refSchema);
      }
      Object.assign(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  for (const entry of [...ctx.seen.entries()].reverse()) {
    flattenRef(entry[0]);
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  Object.assign(result, root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (seen.def && seen.defId) {
      if (seen.def.id === seen.defId)
        delete seen.def.id;
      defs[seen.defId] = seen.def;
    }
  }
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  process(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  process(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// ../node_modules/zod/v4/core/json-schema-processors.js
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time") {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const regexes = [...patterns];
    if (regexes.length === 1)
      json.pattern = regexes[0].source;
    else if (regexes.length > 1) {
      json.allOf = [
        ...regexes.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
  if (typeof format === "string" && format.includes("int"))
    json.type = "integer";
  else
    json.type = "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (typeof multipleOf === "number")
    json.multipleOf = multipleOf;
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var literalProcessor = (schema, ctx, json, _params) => {
  const def = schema._zod.def;
  const vals = [];
  for (const val of def.values) {
    if (val === undefined) {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
      }
    } else if (typeof val === "bigint") {
      if (ctx.unrepresentable === "throw") {
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      } else {
        vals.push(Number(val));
      }
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {} else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var customProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Custom types cannot be represented in JSON Schema");
  }
};
var transformProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Transforms cannot be represented in JSON Schema");
  }
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = process(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  json.properties = {};
  const shape = def.shape;
  for (const key in shape) {
    json.properties[key] = process(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    });
  }
  const allKeys = new Set(Object.keys(shape));
  const requiredKeys = new Set([...allKeys].filter((key) => {
    const v = def.shape[key]._zod;
    if (ctx.io === "input") {
      return v.optin === undefined;
    } else {
      return v.optout === undefined;
    }
  }));
  if (requiredKeys.size > 0) {
    json.required = Array.from(requiredKeys);
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = process(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => process(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = process(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = process(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => ("allOf" in val) && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
};
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const keyBag = keyType._zod.bag;
  const patterns = keyBag?.patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = process(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      json.patternProperties[pattern.source] = valueSchema;
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = process(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
    }
    json.additionalProperties = process(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  if (keyValues) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues;
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.default = JSON.parse(JSON.stringify(def.defaultValue));
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io === "input")
    json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  process(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var lazyProcessor = (schema, ctx, _json, params) => {
  const innerType = schema._zod.innerType;
  process(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
// ../node_modules/zod/v4/classic/iso.js
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function date2(params) {
  return _isoDate(ZodISODate, params);
}
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// ../node_modules/zod/v4/classic/errors.js
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  Object.defineProperties(inst, {
    format: {
      value: (mapper) => formatError(inst, mapper)
    },
    flatten: {
      value: (mapper) => flattenError(inst, mapper)
    },
    addIssue: {
      value: (issue) => {
        inst.issues.push(issue);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    addIssues: {
      value: (issues) => {
        inst.issues.push(...issues);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    isEmpty: {
      get() {
        return inst.issues.length === 0;
      }
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, {
  Parent: Error
});

// ../node_modules/zod/v4/classic/parse.js
var parse3 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// ../node_modules/zod/v4/classic/schemas.js
var _installedGroups = /* @__PURE__ */ new WeakMap;
function _installLazyMethods(inst, group, methods) {
  const proto = Object.getPrototypeOf(inst);
  let installed = _installedGroups.get(proto);
  if (!installed) {
    installed = new Set;
    _installedGroups.set(proto, installed);
  }
  if (installed.has(group))
    return;
  installed.add(group);
  for (const key in methods) {
    const fn = methods[key];
    Object.defineProperty(proto, key, {
      configurable: true,
      enumerable: false,
      get() {
        const bound = fn.bind(this);
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: bound
        });
        return bound;
      },
      set(v) {
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: v
        });
      }
    });
  }
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  $ZodType.init(inst, def);
  Object.assign(inst["~standard"], {
    jsonSchema: {
      input: createStandardJSONSchemaMethod(inst, "input"),
      output: createStandardJSONSchemaMethod(inst, "output")
    }
  });
  inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
  inst.def = def;
  inst.type = def.type;
  Object.defineProperty(inst, "_def", { value: def });
  inst.parse = (data, params) => parse3(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse2(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync2(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync2(inst, data, params);
  inst.spa = inst.safeParseAsync;
  inst.encode = (data, params) => encode(inst, data, params);
  inst.decode = (data, params) => decode(inst, data, params);
  inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
  inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
  inst.safeEncode = (data, params) => safeEncode(inst, data, params);
  inst.safeDecode = (data, params) => safeDecode(inst, data, params);
  inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
  inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
  _installLazyMethods(inst, "ZodType", {
    check(...chks) {
      const def = this.def;
      return this.clone(mergeDefs(def, {
        checks: [
          ...def.checks ?? [],
          ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }), { parent: true });
    },
    with(...chks) {
      return this.check(...chks);
    },
    clone(def, params) {
      return clone(this, def, params);
    },
    brand() {
      return this;
    },
    register(reg, meta) {
      reg.add(this, meta);
      return this;
    },
    refine(check, params) {
      return this.check(refine(check, params));
    },
    superRefine(refinement, params) {
      return this.check(superRefine(refinement, params));
    },
    overwrite(fn) {
      return this.check(_overwrite(fn));
    },
    optional() {
      return optional(this);
    },
    exactOptional() {
      return exactOptional(this);
    },
    nullable() {
      return nullable(this);
    },
    nullish() {
      return optional(nullable(this));
    },
    nonoptional(params) {
      return nonoptional(this, params);
    },
    array() {
      return array(this);
    },
    or(arg) {
      return union([this, arg]);
    },
    and(arg) {
      return intersection(this, arg);
    },
    transform(tx) {
      return pipe(this, transform(tx));
    },
    default(d) {
      return _default(this, d);
    },
    prefault(d) {
      return prefault(this, d);
    },
    catch(params) {
      return _catch(this, params);
    },
    pipe(target) {
      return pipe(this, target);
    },
    readonly() {
      return readonly(this);
    },
    describe(description) {
      const cl = this.clone();
      globalRegistry.add(cl, { description });
      return cl;
    },
    meta(...args) {
      if (args.length === 0)
        return globalRegistry.get(this);
      const cl = this.clone();
      globalRegistry.add(cl, args[0]);
      return cl;
    },
    isOptional() {
      return this.safeParse(undefined).success;
    },
    isNullable() {
      return this.safeParse(null).success;
    },
    apply(fn) {
      return fn(this);
    }
  });
  Object.defineProperty(inst, "description", {
    get() {
      return globalRegistry.get(inst)?.description;
    },
    configurable: true
  });
  return inst;
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  const bag = inst._zod.bag;
  inst.format = bag.format ?? null;
  inst.minLength = bag.minimum ?? null;
  inst.maxLength = bag.maximum ?? null;
  _installLazyMethods(inst, "_ZodString", {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  });
});
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
  inst.email = (params) => inst.check(_email(ZodEmail, params));
  inst.url = (params) => inst.check(_url(ZodURL, params));
  inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
  inst.emoji = (params) => inst.check(_emoji2(ZodEmoji, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
  inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
  inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
  inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
  inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
  inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
  inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
  inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
  inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
  inst.xid = (params) => inst.check(_xid(ZodXID, params));
  inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
  inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
  inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
  inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
  inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
  inst.e164 = (params) => inst.check(_e164(ZodE164, params));
  inst.datetime = (params) => inst.check(datetime2(params));
  inst.date = (params) => inst.check(date2(params));
  inst.time = (params) => inst.check(time2(params));
  inst.duration = (params) => inst.check(duration2(params));
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
  _installLazyMethods(inst, "ZodNumber", {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  });
  const bag = inst._zod.bag;
  inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
  inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
  inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
  inst.isFinite = true;
  inst.format = bag.format ?? null;
});
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
  _installLazyMethods(inst, "ZodArray", {
    min(n, params) {
      return this.check(_minLength(n, params));
    },
    nonempty(params) {
      return this.check(_minLength(1, params));
    },
    max(n, params) {
      return this.check(_maxLength(n, params));
    },
    length(n, params) {
      return this.check(_length(n, params));
    },
    unwrap() {
      return this.element;
    }
  });
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  defineLazy(inst, "shape", () => {
    return def.shape;
  });
  _installLazyMethods(inst, "ZodObject", {
    keyof() {
      return _enum(Object.keys(this._zod.def.shape));
    },
    catchall(catchall) {
      return this.clone({ ...this._zod.def, catchall });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: never() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: undefined });
    },
    extend(incoming) {
      return extend(this, incoming);
    },
    safeExtend(incoming) {
      return safeExtend(this, incoming);
    },
    merge(other) {
      return merge(this, other);
    },
    pick(mask) {
      return pick(this, mask);
    },
    omit(mask) {
      return omit(this, mask);
    },
    partial(...args) {
      return partial(ZodOptional, this, args[0]);
    },
    required(...args) {
      return required(ZodNonOptional, this, args[0]);
    }
  });
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = Object.values(def.entries);
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    payload.value = output;
    payload.fallback = true;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodLazy = /* @__PURE__ */ $constructor("ZodLazy", (inst, def) => {
  $ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => lazyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
function json(params) {
  const jsonSchema = lazy(() => {
    return union([string2(params), number2(), boolean2(), _null3(), array(jsonSchema), record(string2(), jsonSchema)]);
  });
  return jsonSchema;
}
// ../node_modules/@hatch/space-sdk/dist/server-contract.js
var ACTION_BRAND = "@hatch/space-sdk/action/v1";
var LEGACY_ACTION_BRAND = Symbol.for("@hatch/space-sdk/action");
function createDefineAction() {
  return function defineAction(spec) {
    return {
      __brand: ACTION_BRAND,
      request: spec.request,
      response: spec.response,
      ...spec.description !== undefined ? { description: spec.description } : {},
      ...spec.privileged !== undefined ? { privileged: spec.privileged } : {},
      handler: spec.handler
    };
  };
}
// ../node_modules/drizzle-orm/entity.js
var entityKind = Symbol.for("drizzle:entityKind");
var hasOwnEntityKind = Symbol.for("drizzle:hasOwnEntityKind");
function is(value, type) {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (value instanceof type) {
    return true;
  }
  if (!Object.prototype.hasOwnProperty.call(type, entityKind)) {
    throw new Error(`Class "${type.name ?? "<unknown>"}" doesn't look like a Drizzle entity. If this is incorrect and the class is provided by Drizzle, please report this as a bug.`);
  }
  let cls = Object.getPrototypeOf(value).constructor;
  if (cls) {
    while (cls) {
      if (entityKind in cls && cls[entityKind] === type[entityKind]) {
        return true;
      }
      cls = Object.getPrototypeOf(cls);
    }
  }
  return false;
}

// ../node_modules/drizzle-orm/column.js
class Column {
  constructor(table, config) {
    this.table = table;
    this.config = config;
    this.name = config.name;
    this.keyAsName = config.keyAsName;
    this.notNull = config.notNull;
    this.default = config.default;
    this.defaultFn = config.defaultFn;
    this.onUpdateFn = config.onUpdateFn;
    this.hasDefault = config.hasDefault;
    this.primary = config.primaryKey;
    this.isUnique = config.isUnique;
    this.uniqueName = config.uniqueName;
    this.uniqueType = config.uniqueType;
    this.dataType = config.dataType;
    this.columnType = config.columnType;
    this.generated = config.generated;
    this.generatedIdentity = config.generatedIdentity;
  }
  static [entityKind] = "Column";
  name;
  keyAsName;
  primary;
  notNull;
  default;
  defaultFn;
  onUpdateFn;
  hasDefault;
  isUnique;
  uniqueName;
  uniqueType;
  dataType;
  columnType;
  enumValues = undefined;
  generated = undefined;
  generatedIdentity = undefined;
  config;
  mapFromDriverValue(value) {
    return value;
  }
  mapToDriverValue(value) {
    return value;
  }
  shouldDisableInsert() {
    return this.config.generated !== undefined && this.config.generated.type !== "byDefault";
  }
}

// ../node_modules/drizzle-orm/column-builder.js
class ColumnBuilder {
  static [entityKind] = "ColumnBuilder";
  config;
  constructor(name, dataType, columnType) {
    this.config = {
      name,
      keyAsName: name === "",
      notNull: false,
      default: undefined,
      hasDefault: false,
      primaryKey: false,
      isUnique: false,
      uniqueName: undefined,
      uniqueType: undefined,
      dataType,
      columnType,
      generated: undefined
    };
  }
  $type() {
    return this;
  }
  notNull() {
    this.config.notNull = true;
    return this;
  }
  default(value) {
    this.config.default = value;
    this.config.hasDefault = true;
    return this;
  }
  $defaultFn(fn) {
    this.config.defaultFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $default = this.$defaultFn;
  $onUpdateFn(fn) {
    this.config.onUpdateFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $onUpdate = this.$onUpdateFn;
  primaryKey() {
    this.config.primaryKey = true;
    this.config.notNull = true;
    return this;
  }
  setName(name) {
    if (this.config.name !== "")
      return;
    this.config.name = name;
  }
}

// ../node_modules/drizzle-orm/table.utils.js
var TableName = Symbol.for("drizzle:Name");

// ../node_modules/drizzle-orm/tracing-utils.js
function iife(fn, ...args) {
  return fn(...args);
}

// ../node_modules/drizzle-orm/pg-core/columns/enum.js
var isPgEnumSym = Symbol.for("drizzle:isPgEnum");
function isPgEnum(obj) {
  return !!obj && typeof obj === "function" && isPgEnumSym in obj && obj[isPgEnumSym] === true;
}

// ../node_modules/drizzle-orm/subquery.js
class Subquery {
  static [entityKind] = "Subquery";
  constructor(sql, fields, alias, isWith = false, usedTables = []) {
    this._ = {
      brand: "Subquery",
      sql,
      selectedFields: fields,
      alias,
      isWith,
      usedTables
    };
  }
}

// ../node_modules/drizzle-orm/version.js
var version2 = "0.45.2";

// ../node_modules/drizzle-orm/tracing.js
var otel;
var rawTracer;
var tracer = {
  startActiveSpan(name, fn) {
    if (!otel) {
      return fn();
    }
    if (!rawTracer) {
      rawTracer = otel.trace.getTracer("drizzle-orm", version2);
    }
    return iife((otel2, rawTracer2) => rawTracer2.startActiveSpan(name, (span) => {
      try {
        return fn(span);
      } catch (e) {
        span.setStatus({
          code: otel2.SpanStatusCode.ERROR,
          message: e instanceof Error ? e.message : "Unknown error"
        });
        throw e;
      } finally {
        span.end();
      }
    }), otel, rawTracer);
  }
};

// ../node_modules/drizzle-orm/view-common.js
var ViewBaseConfig = Symbol.for("drizzle:ViewBaseConfig");

// ../node_modules/drizzle-orm/table.js
var Schema = Symbol.for("drizzle:Schema");
var Columns = Symbol.for("drizzle:Columns");
var ExtraConfigColumns = Symbol.for("drizzle:ExtraConfigColumns");
var OriginalName = Symbol.for("drizzle:OriginalName");
var BaseName = Symbol.for("drizzle:BaseName");
var IsAlias = Symbol.for("drizzle:IsAlias");
var ExtraConfigBuilder = Symbol.for("drizzle:ExtraConfigBuilder");
var IsDrizzleTable = Symbol.for("drizzle:IsDrizzleTable");

class Table {
  static [entityKind] = "Table";
  static Symbol = {
    Name: TableName,
    Schema,
    OriginalName,
    Columns,
    ExtraConfigColumns,
    BaseName,
    IsAlias,
    ExtraConfigBuilder
  };
  [TableName];
  [OriginalName];
  [Schema];
  [Columns];
  [ExtraConfigColumns];
  [BaseName];
  [IsAlias] = false;
  [IsDrizzleTable] = true;
  [ExtraConfigBuilder] = undefined;
  constructor(name, schema, baseName) {
    this[TableName] = this[OriginalName] = name;
    this[Schema] = schema;
    this[BaseName] = baseName;
  }
}

// ../node_modules/drizzle-orm/sql/sql.js
function isSQLWrapper(value) {
  return value !== null && value !== undefined && typeof value.getSQL === "function";
}
function mergeQueries(queries) {
  const result = { sql: "", params: [] };
  for (const query of queries) {
    result.sql += query.sql;
    result.params.push(...query.params);
    if (query.typings?.length) {
      if (!result.typings) {
        result.typings = [];
      }
      result.typings.push(...query.typings);
    }
  }
  return result;
}

class StringChunk {
  static [entityKind] = "StringChunk";
  value;
  constructor(value) {
    this.value = Array.isArray(value) ? value : [value];
  }
  getSQL() {
    return new SQL([this]);
  }
}

class SQL {
  constructor(queryChunks) {
    this.queryChunks = queryChunks;
    for (const chunk of queryChunks) {
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        this.usedTables.push(schemaName === undefined ? chunk[Table.Symbol.Name] : schemaName + "." + chunk[Table.Symbol.Name]);
      }
    }
  }
  static [entityKind] = "SQL";
  decoder = noopDecoder;
  shouldInlineParams = false;
  usedTables = [];
  append(query) {
    this.queryChunks.push(...query.queryChunks);
    return this;
  }
  toQuery(config) {
    return tracer.startActiveSpan("drizzle.buildSQL", (span) => {
      const query = this.buildQueryFromSourceParams(this.queryChunks, config);
      span?.setAttributes({
        "drizzle.query.text": query.sql,
        "drizzle.query.params": JSON.stringify(query.params)
      });
      return query;
    });
  }
  buildQueryFromSourceParams(chunks, _config) {
    const config = Object.assign({}, _config, {
      inlineParams: _config.inlineParams || this.shouldInlineParams,
      paramStartIndex: _config.paramStartIndex || { value: 0 }
    });
    const {
      casing,
      escapeName,
      escapeParam,
      prepareTyping,
      inlineParams,
      paramStartIndex
    } = config;
    return mergeQueries(chunks.map((chunk) => {
      if (is(chunk, StringChunk)) {
        return { sql: chunk.value.join(""), params: [] };
      }
      if (is(chunk, Name)) {
        return { sql: escapeName(chunk.value), params: [] };
      }
      if (chunk === undefined) {
        return { sql: "", params: [] };
      }
      if (Array.isArray(chunk)) {
        const result = [new StringChunk("(")];
        for (const [i, p] of chunk.entries()) {
          result.push(p);
          if (i < chunk.length - 1) {
            result.push(new StringChunk(", "));
          }
        }
        result.push(new StringChunk(")"));
        return this.buildQueryFromSourceParams(result, config);
      }
      if (is(chunk, SQL)) {
        return this.buildQueryFromSourceParams(chunk.queryChunks, {
          ...config,
          inlineParams: inlineParams || chunk.shouldInlineParams
        });
      }
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        const tableName = chunk[Table.Symbol.Name];
        return {
          sql: schemaName === undefined || chunk[IsAlias] ? escapeName(tableName) : escapeName(schemaName) + "." + escapeName(tableName),
          params: []
        };
      }
      if (is(chunk, Column)) {
        const columnName = casing.getColumnCasing(chunk);
        if (_config.invokeSource === "indexes") {
          return { sql: escapeName(columnName), params: [] };
        }
        const schemaName = chunk.table[Table.Symbol.Schema];
        return {
          sql: chunk.table[IsAlias] || schemaName === undefined ? escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName) : escapeName(schemaName) + "." + escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName),
          params: []
        };
      }
      if (is(chunk, View)) {
        const schemaName = chunk[ViewBaseConfig].schema;
        const viewName = chunk[ViewBaseConfig].name;
        return {
          sql: schemaName === undefined || chunk[ViewBaseConfig].isAlias ? escapeName(viewName) : escapeName(schemaName) + "." + escapeName(viewName),
          params: []
        };
      }
      if (is(chunk, Param)) {
        if (is(chunk.value, Placeholder)) {
          return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
        }
        const mappedValue = chunk.value === null ? null : chunk.encoder.mapToDriverValue(chunk.value);
        if (is(mappedValue, SQL)) {
          return this.buildQueryFromSourceParams([mappedValue], config);
        }
        if (inlineParams) {
          return { sql: this.mapInlineParam(mappedValue, config), params: [] };
        }
        let typings = ["none"];
        if (prepareTyping) {
          typings = [prepareTyping(chunk.encoder)];
        }
        return { sql: escapeParam(paramStartIndex.value++, mappedValue), params: [mappedValue], typings };
      }
      if (is(chunk, Placeholder)) {
        return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
      }
      if (is(chunk, SQL.Aliased) && chunk.fieldAlias !== undefined) {
        return { sql: escapeName(chunk.fieldAlias), params: [] };
      }
      if (is(chunk, Subquery)) {
        if (chunk._.isWith) {
          return { sql: escapeName(chunk._.alias), params: [] };
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk._.sql,
          new StringChunk(") "),
          new Name(chunk._.alias)
        ], config);
      }
      if (isPgEnum(chunk)) {
        if (chunk.schema) {
          return { sql: escapeName(chunk.schema) + "." + escapeName(chunk.enumName), params: [] };
        }
        return { sql: escapeName(chunk.enumName), params: [] };
      }
      if (isSQLWrapper(chunk)) {
        if (chunk.shouldOmitSQLParens?.()) {
          return this.buildQueryFromSourceParams([chunk.getSQL()], config);
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk.getSQL(),
          new StringChunk(")")
        ], config);
      }
      if (inlineParams) {
        return { sql: this.mapInlineParam(chunk, config), params: [] };
      }
      return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
    }));
  }
  mapInlineParam(chunk, { escapeString }) {
    if (chunk === null) {
      return "null";
    }
    if (typeof chunk === "number" || typeof chunk === "boolean") {
      return chunk.toString();
    }
    if (typeof chunk === "string") {
      return escapeString(chunk);
    }
    if (typeof chunk === "object") {
      const mappedValueAsString = chunk.toString();
      if (mappedValueAsString === "[object Object]") {
        return escapeString(JSON.stringify(chunk));
      }
      return escapeString(mappedValueAsString);
    }
    throw new Error("Unexpected param value: " + chunk);
  }
  getSQL() {
    return this;
  }
  as(alias) {
    if (alias === undefined) {
      return this;
    }
    return new SQL.Aliased(this, alias);
  }
  mapWith(decoder) {
    this.decoder = typeof decoder === "function" ? { mapFromDriverValue: decoder } : decoder;
    return this;
  }
  inlineParams() {
    this.shouldInlineParams = true;
    return this;
  }
  if(condition) {
    return condition ? this : undefined;
  }
}

class Name {
  constructor(value) {
    this.value = value;
  }
  static [entityKind] = "Name";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function isDriverValueEncoder(value) {
  return typeof value === "object" && value !== null && "mapToDriverValue" in value && typeof value.mapToDriverValue === "function";
}
var noopDecoder = {
  mapFromDriverValue: (value) => value
};
var noopEncoder = {
  mapToDriverValue: (value) => value
};
var noopMapper = {
  ...noopDecoder,
  ...noopEncoder
};

class Param {
  constructor(value, encoder = noopEncoder) {
    this.value = value;
    this.encoder = encoder;
  }
  static [entityKind] = "Param";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function sql(strings, ...params) {
  const queryChunks = [];
  if (params.length > 0 || strings.length > 0 && strings[0] !== "") {
    queryChunks.push(new StringChunk(strings[0]));
  }
  for (const [paramIndex, param2] of params.entries()) {
    queryChunks.push(param2, new StringChunk(strings[paramIndex + 1]));
  }
  return new SQL(queryChunks);
}
((sql2) => {
  function empty() {
    return new SQL([]);
  }
  sql2.empty = empty;
  function fromList(list) {
    return new SQL(list);
  }
  sql2.fromList = fromList;
  function raw(str) {
    return new SQL([new StringChunk(str)]);
  }
  sql2.raw = raw;
  function join(chunks, separator) {
    const result = [];
    for (const [i, chunk] of chunks.entries()) {
      if (i > 0 && separator !== undefined) {
        result.push(separator);
      }
      result.push(chunk);
    }
    return new SQL(result);
  }
  sql2.join = join;
  function identifier(value) {
    return new Name(value);
  }
  sql2.identifier = identifier;
  function placeholder2(name2) {
    return new Placeholder(name2);
  }
  sql2.placeholder = placeholder2;
  function param2(value, encoder) {
    return new Param(value, encoder);
  }
  sql2.param = param2;
})(sql || (sql = {}));
((SQL2) => {

  class Aliased {
    constructor(sql2, fieldAlias) {
      this.sql = sql2;
      this.fieldAlias = fieldAlias;
    }
    static [entityKind] = "SQL.Aliased";
    isSelectionField = false;
    getSQL() {
      return this.sql;
    }
    clone() {
      return new Aliased(this.sql, this.fieldAlias);
    }
  }
  SQL2.Aliased = Aliased;
})(SQL || (SQL = {}));

class Placeholder {
  constructor(name2) {
    this.name = name2;
  }
  static [entityKind] = "Placeholder";
  getSQL() {
    return new SQL([this]);
  }
}
var IsDrizzleView = Symbol.for("drizzle:IsDrizzleView");

class View {
  static [entityKind] = "View";
  [ViewBaseConfig];
  [IsDrizzleView] = true;
  constructor({ name: name2, schema, selectedFields, query }) {
    this[ViewBaseConfig] = {
      name: name2,
      originalName: name2,
      schema,
      selectedFields,
      query,
      isExisting: !query,
      isAlias: false
    };
  }
  getSQL() {
    return new SQL([this]);
  }
}
Column.prototype.getSQL = function() {
  return new SQL([this]);
};
Table.prototype.getSQL = function() {
  return new SQL([this]);
};
Subquery.prototype.getSQL = function() {
  return new SQL([this]);
};

// ../node_modules/drizzle-orm/utils.js
function getColumnNameAndConfig(a, b) {
  return {
    name: typeof a === "string" && a.length > 0 ? a : "",
    config: typeof a === "object" ? a : b
  };
}
var textDecoder = typeof TextDecoder === "undefined" ? null : new TextDecoder;

// ../node_modules/drizzle-orm/sql/expressions/conditions.js
function bindIfParam(value, column) {
  if (isDriverValueEncoder(column) && !isSQLWrapper(value) && !is(value, Param) && !is(value, Placeholder) && !is(value, Column) && !is(value, Table) && !is(value, View)) {
    return new Param(value, column);
  }
  return value;
}
var eq = (left, right) => {
  return sql`${left} = ${bindIfParam(right, left)}`;
};

// ../node_modules/drizzle-orm/sql/expressions/select.js
function asc(column) {
  return sql`${column} asc`;
}
function desc(column) {
  return sql`${column} desc`;
}
// ../node_modules/@hatch/space-sdk/dist/saved_product_lists.js
var SAVED_PRODUCT_LISTS_OWNER_ONLY_CODE = "saved_product_lists_owner_only";
var SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND = "@hatch/space-sdk/SavedProductListsUnavailableError/v1";

class SavedProductListsUnavailableError extends Error {
  __brand = SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND;
  code = SAVED_PRODUCT_LISTS_OWNER_ONLY_CODE;
  constructor(message = "Live saved products are available only to the Space owner", options) {
    super(message, options);
    this.name = "SavedProductListsUnavailableError";
  }
  static is(value) {
    if (value instanceof SavedProductListsUnavailableError)
      return true;
    return typeof value === "object" && value !== null && value.__brand === SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND;
  }
}
var CHECKED_FIELDS = ["name", "price", "sale_price", "currency"];
function sameSave(a, b) {
  return a.product.citation_id !== undefined && a.product.citation_id === b.product.citation_id && a.product.url === b.product.url && a.savedAt !== null && a.savedAt === b.savedAt;
}
function mergeSavedProductListsCache(previous, next) {
  if (!previous)
    return next;
  return {
    lists: next.lists.map((list) => {
      const earlier = previous.lists.find((candidate) => candidate.list === list.list);
      if (!earlier)
        return list;
      return {
        ...list,
        items: list.items.map((item) => {
          if (item.product.type !== "catalog" || item.price !== "saved" && item.price !== "refreshing") {
            return item;
          }
          const checked = earlier.items.find((candidate) => (candidate.price === "current" || candidate.price === "cached") && sameSave(candidate, item));
          if (!checked)
            return item;
          const product = { ...item.product };
          for (const field of CHECKED_FIELDS) {
            if (checked.product[field] === undefined)
              delete product[field];
            else
              product[field] = checked.product[field];
          }
          return { ...item, product, price: "cached" };
        })
      };
    })
  };
}

// ../node_modules/@hatch/space-sdk/dist/saved_products_action.js
var MAX_LISTS = 20;
var MAX_LIST_NAME_BYTES = 256;
var CACHE_TABLE = "hatch_saved_products";
var IMAGE_KEY = /^saved-products\/[0-9a-f]{64}\.img$/;
var IMAGE_CONTENT_TYPES = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
var MAX_COMMIT_ATTEMPTS = 5;
var displayMessage = string2().refine((message) => message.trim().length > 0);
var savedProductsMessagesSchema = object({
  currentPrice: displayMessage,
  lastCheckedPrice: displayMessage,
  savedPrice: displayMessage,
  snapshotNotice: displayMessage,
  unavailableNotice: displayMessage,
  ownerSharedCopyNotice: displayMessage
});
var ENGLISH_MESSAGES = {
  currentPrice: "Current price",
  lastCheckedPrice: "Last checked price",
  savedPrice: "Saved price",
  snapshotNotice: "These are the saved products from the owner's last visit; prices may have changed since.",
  unavailableNotice: "Saved products aren't available in this copy.",
  ownerSharedCopyNotice: "This is your shared copy. Open the original Space in Muse to see live saved products."
};
var SAVED_PRODUCTS_REQUEST_SCHEMA = object({}).strict();
var PRODUCT_SCHEMA = object({
  type: _enum(["catalog", "marketplace", "browser"]),
  url: string2(),
  name: string2(),
  image_url: string2().nullable().optional(),
  citation_id: string2().optional(),
  product_id: string2().optional(),
  provider: string2().optional(),
  retailer_name: string2().optional(),
  brand: string2().optional(),
  price: string2().optional(),
  sale_price: string2().optional(),
  currency: string2().optional()
}).catchall(json());
var SAVED_PRODUCTS_RESPONSE_SCHEMA = object({
  lists: array(object({
    list: string2(),
    missing: boolean2(),
    items: array(object({
      product: PRODUCT_SCHEMA,
      image: string2().nullable(),
      priceLabel: string2().nullable()
    }))
  })),
  snapshotAt: string2().nullable(),
  notice: string2().nullable()
});
function savedProductsActionFor() {
  const defineAction = createDefineAction();
  return function savedProductsAction(options) {
    const configured = options?.messages;
    const messages = configured === "en" ? ENGLISH_MESSAGES : authoredMessages(configured);
    const selection = selectionOf(options);
    return defineAction({
      request: SAVED_PRODUCTS_REQUEST_SCHEMA,
      response: SAVED_PRODUCTS_RESPONSE_SCHEMA,
      description: "Returns the owner's saved product lists for this page: live for the owner, and the owner's last saved copy for anyone else.",
      handler: (ctx) => readSavedProducts(ctx, selection, messages)
    });
  };
}
function authoredMessages(configured) {
  const result = savedProductsMessagesSchema.safeParse(configured);
  if (!result.success) {
    throw new TypeError(`savedProductsAction requires messages: "en" for an English Space or all six display messages in the Space's language`);
  }
  return result.data;
}
function selectionOf(options) {
  if (options.lists === undefined)
    return { key: "declared", lists: [] };
  const lists = [...options.lists];
  if (lists.length === 0 || lists.length > MAX_LISTS) {
    throw new TypeError("savedProductsAction takes 1 to 20 list names");
  }
  const encoder = new TextEncoder;
  for (const name of lists) {
    if (typeof name !== "string" || name.length === 0 || encoder.encode(name).length > MAX_LIST_NAME_BYTES) {
      throw new TypeError("savedProductsAction takes list names of 1 to 256 UTF-8 bytes");
    }
  }
  if (new Set(lists).size !== lists.length) {
    throw new TypeError("savedProductsAction takes unique list names");
  }
  return { key: `lists:${JSON.stringify(lists)}`, lists };
}
async function readSavedProducts(ctx, selection, messages) {
  const startedMs = Date.now();
  let live;
  try {
    live = await ctx.tool.saved_product_lists(selection.lists);
  } catch (error) {
    if (!SavedProductListsUnavailableError.is(error))
      throw error;
    return savedCopy(ctx, selection, messages);
  }
  const lists = await commitLiveRead(ctx, selection, live, startedMs);
  return {
    lists: await publicLists(ctx, lists, { live: true, messages }),
    snapshotAt: null,
    notice: null
  };
}
async function savedCopy(ctx, selection, messages) {
  const ownerCopy = ctx.viewer?.source === "cloudflare" && ctx.viewer.isOwner === true;
  const unavailable = { lists: [], snapshotAt: null, notice: ownerCopy ? messages.ownerSharedCopyNotice : messages.unavailableNotice };
  const declared = ctx.savedProductLists;
  const names = selection.lists.length === 0 ? declared : selection.lists;
  if (declared === undefined || names === undefined || names.some((name) => !declared.includes(name))) {
    return unavailable;
  }
  const db = ctx.db();
  const row = await cacheTableExists(db) ? await readRow(db, selection) : null;
  if (row === null)
    return unavailable;
  const saved = new Map(row.lists.lists.map((list) => [list.list, list]));
  const lists = names.flatMap((name) => saved.get(name) ?? []);
  if (lists.length === 0)
    return unavailable;
  return {
    lists: await publicLists(ctx, { lists }, { live: false, messages }),
    snapshotAt: row.readAt,
    notice: ownerCopy ? messages.ownerSharedCopyNotice : messages.snapshotNotice
  };
}
async function commitLiveRead(ctx, selection, live, startedMs) {
  const db = ctx.db();
  await db.run(sql`CREATE TABLE IF NOT EXISTS hatch_saved_products (
      selection TEXT PRIMARY KEY NOT NULL,
      revision INTEGER NOT NULL,
      started_ms INTEGER NOT NULL,
      read_at TEXT NOT NULL,
      fingerprint TEXT NOT NULL,
      lists TEXT NOT NULL
    )`);
  const readAt = new Date().toISOString();
  const fresh = withoutPhotoUrls(live);
  for (let attempt = 0;attempt < MAX_COMMIT_ATTEMPTS; attempt += 1) {
    const row = await readRow(db, selection);
    if (row !== null && row.startedMs > startedMs)
      return row.lists;
    const merged = mergeSavedProductListsCache(row?.lists, fresh);
    const fingerprint = await fingerprintOf(merged);
    const body = JSON.stringify(merged);
    const committed = row === null ? await db.all(sql`INSERT INTO hatch_saved_products (selection, revision, started_ms, read_at, fingerprint, lists)
              VALUES (${selection.key}, 1, ${startedMs}, ${readAt}, ${fingerprint}, ${body})
              ON CONFLICT(selection) DO NOTHING RETURNING revision`) : await db.all(sql`UPDATE hatch_saved_products
              SET revision = revision + 1, started_ms = ${startedMs}, read_at = ${readAt},
                fingerprint = ${fingerprint}, lists = ${body}
              WHERE selection = ${selection.key} AND revision = ${row.revision} RETURNING revision`);
    if (committed.length === 0)
      continue;
    if (row?.fingerprint !== fingerprint)
      ctx.invalidateQueries();
    return merged;
  }
  throw new Error("the saved products cache kept changing during this read; try again");
}
async function cacheTableExists(db) {
  const rows = await db.all(sql`SELECT name FROM sqlite_master WHERE type = 'table' AND name = ${CACHE_TABLE}`);
  return rows.length > 0;
}
var STORED_ITEM = object({
  product: PRODUCT_SCHEMA,
  image: _null3(),
  imageKey: string2().regex(IMAGE_KEY).nullable(),
  imageVersion: string2().min(1).nullable(),
  savedAt: string2().nullable(),
  price: _enum(["current", "saved", "refreshing", "cached"])
});
var STORED_LISTS = object({
  lists: array(object({ list: string2(), missing: boolean2(), items: array(STORED_ITEM) }))
});
var STORED_ROW = object({
  revision: number2().int(),
  started_ms: number2().int(),
  read_at: string2(),
  fingerprint: string2(),
  lists: string2()
});
async function readRow(db, selection) {
  const rows = await db.all(sql`SELECT revision, started_ms, read_at, fingerprint, lists FROM hatch_saved_products
      WHERE selection = ${selection.key}`);
  if (rows.length === 0)
    return null;
  const row = STORED_ROW.safeParse(rows[0]);
  let lists;
  try {
    lists = row.success ? JSON.parse(row.data.lists) : undefined;
  } catch {
    lists = undefined;
  }
  const parsed = STORED_LISTS.safeParse(lists);
  if (!row.success || !parsed.success) {
    throw new Error("the saved products cache in this Space's database is unreadable");
  }
  return {
    revision: row.data.revision,
    startedMs: row.data.started_ms,
    readAt: row.data.read_at,
    fingerprint: row.data.fingerprint,
    lists: parsed.data
  };
}
function withoutPhotoUrls(lists) {
  return {
    lists: lists.lists.map((list) => ({
      ...list,
      items: list.items.map((item) => ({ ...item, image: null }))
    }))
  };
}
async function fingerprintOf(lists) {
  const shown = lists.lists.map((list) => ({
    list: list.list,
    missing: list.missing,
    items: list.items.map((item) => {
      const { image_url: _expiring, ...product } = item.product;
      return {
        product,
        imageKey: item.imageKey,
        imageVersion: item.imageVersion,
        savedAt: item.savedAt,
        price: item.price === "current" || item.price === "cached" ? "checked" : "saved"
      };
    })
  }));
  const bytes = new TextEncoder().encode(canonicalJson(shown));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
function canonicalJson(value) {
  if (Array.isArray(value))
    return `[${value.map(canonicalJson).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value).filter(([, field]) => field !== undefined).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
    return `{${entries.map(([key, field]) => `${JSON.stringify(key)}:${canonicalJson(field)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}
async function publicLists(ctx, lists, { live, messages }) {
  const photos = new Map;
  const photo = (item) => {
    const { imageKey: key, imageVersion: version } = item;
    if (key === null || version === null)
      return Promise.resolve(null);
    const cacheKey = `${key}
${version}`;
    let url = photos.get(cacheKey);
    if (url === undefined) {
      url = live ? versionedUrl(ctx, key, version) : storedPhotoUrl(ctx, key);
      photos.set(cacheKey, url);
    }
    return url;
  };
  return Promise.all(lists.lists.map(async (list) => ({
    list: list.list,
    missing: list.missing,
    items: await Promise.all(list.items.map(async (item) => ({
      product: item.product,
      image: await photo(item),
      priceLabel: priceLabel(item, live, messages)
    })))
  })));
}
async function storedPhotoUrl(ctx, key) {
  const stored = await ctx.blobs.head(key);
  if (stored === null || stored.key !== key || !IMAGE_CONTENT_TYPES.has(stored.contentType) || stored.size <= 0 || stored.etag.length === 0) {
    return null;
  }
  return versionedUrl(ctx, key, stored.etag);
}
async function versionedUrl(ctx, key, version) {
  const url = await ctx.blobs.getUrl(key);
  const hash = url.indexOf("#");
  const [base, fragment] = hash === -1 ? [url, ""] : [url.slice(0, hash), url.slice(hash)];
  return `${base}${base.includes("?") ? "&" : "?"}v=${encodeURIComponent(version)}${fragment}`;
}
function priceLabel(item, live, messages) {
  const { price, sale_price: sale } = item.product;
  if (!price && !sale)
    return null;
  switch (item.price) {
    case "current":
      return live ? messages.currentPrice : messages.lastCheckedPrice;
    case "cached":
      return messages.lastCheckedPrice;
    case "saved":
    case "refreshing":
      return messages.savedPrice;
  }
}

// ../node_modules/@hatch/space-sdk/dist/index.js
var defineAction = createDefineAction();
var savedProductsAction = savedProductsActionFor();

// ../node_modules/drizzle-orm/sqlite-core/foreign-keys.js
class ForeignKeyBuilder {
  static [entityKind] = "SQLiteForeignKeyBuilder";
  reference;
  _onUpdate;
  _onDelete;
  constructor(config, actions) {
    this.reference = () => {
      const { name, columns, foreignColumns } = config();
      return { name, columns, foreignTable: foreignColumns[0].table, foreignColumns };
    };
    if (actions) {
      this._onUpdate = actions.onUpdate;
      this._onDelete = actions.onDelete;
    }
  }
  onUpdate(action) {
    this._onUpdate = action;
    return this;
  }
  onDelete(action) {
    this._onDelete = action;
    return this;
  }
  build(table) {
    return new ForeignKey(table, this);
  }
}

class ForeignKey {
  constructor(table, builder) {
    this.table = table;
    this.reference = builder.reference;
    this.onUpdate = builder._onUpdate;
    this.onDelete = builder._onDelete;
  }
  static [entityKind] = "SQLiteForeignKey";
  reference;
  onUpdate;
  onDelete;
  getName() {
    const { name, columns, foreignColumns } = this.reference();
    const columnNames = columns.map((column) => column.name);
    const foreignColumnNames = foreignColumns.map((column) => column.name);
    const chunks = [
      this.table[TableName],
      ...columnNames,
      foreignColumns[0].table[TableName],
      ...foreignColumnNames
    ];
    return name ?? `${chunks.join("_")}_fk`;
  }
}

// ../node_modules/drizzle-orm/sqlite-core/unique-constraint.js
function uniqueKeyName(table, columns) {
  return `${table[TableName]}_${columns.join("_")}_unique`;
}

// ../node_modules/drizzle-orm/sqlite-core/columns/common.js
class SQLiteColumnBuilder extends ColumnBuilder {
  static [entityKind] = "SQLiteColumnBuilder";
  foreignKeyConfigs = [];
  references(ref, actions = {}) {
    this.foreignKeyConfigs.push({ ref, actions });
    return this;
  }
  unique(name) {
    this.config.isUnique = true;
    this.config.uniqueName = name;
    return this;
  }
  generatedAlwaysAs(as, config) {
    this.config.generated = {
      as,
      type: "always",
      mode: config?.mode ?? "virtual"
    };
    return this;
  }
  buildForeignKeys(column, table) {
    return this.foreignKeyConfigs.map(({ ref, actions }) => {
      return ((ref2, actions2) => {
        const builder = new ForeignKeyBuilder(() => {
          const foreignColumn = ref2();
          return { columns: [column], foreignColumns: [foreignColumn] };
        });
        if (actions2.onUpdate) {
          builder.onUpdate(actions2.onUpdate);
        }
        if (actions2.onDelete) {
          builder.onDelete(actions2.onDelete);
        }
        return builder.build(table);
      })(ref, actions);
    });
  }
}

class SQLiteColumn extends Column {
  constructor(table, config) {
    if (!config.uniqueName) {
      config.uniqueName = uniqueKeyName(table, [config.name]);
    }
    super(table, config);
    this.table = table;
  }
  static [entityKind] = "SQLiteColumn";
}

// ../node_modules/drizzle-orm/sqlite-core/columns/blob.js
class SQLiteBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteBigInt");
  }
  build(table) {
    return new SQLiteBigInt(table, this.config);
  }
}

class SQLiteBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteBigInt";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return BigInt(buf.toString("utf8"));
    }
    return BigInt(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(value.toString());
  }
}

class SQLiteBlobJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteBlobJson");
  }
  build(table) {
    return new SQLiteBlobJson(table, this.config);
  }
}

class SQLiteBlobJson extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobJson";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return JSON.parse(buf.toString("utf8"));
    }
    return JSON.parse(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(JSON.stringify(value));
  }
}

class SQLiteBlobBufferBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobBufferBuilder";
  constructor(name) {
    super(name, "buffer", "SQLiteBlobBuffer");
  }
  build(table) {
    return new SQLiteBlobBuffer(table, this.config);
  }
}

class SQLiteBlobBuffer extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobBuffer";
  mapFromDriverValue(value) {
    if (Buffer.isBuffer(value)) {
      return value;
    }
    return Buffer.from(value);
  }
  getSQLType() {
    return "blob";
  }
}
function blob(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "json") {
    return new SQLiteBlobJsonBuilder(name);
  }
  if (config?.mode === "bigint") {
    return new SQLiteBigIntBuilder(name);
  }
  return new SQLiteBlobBufferBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/custom.js
class SQLiteCustomColumnBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteCustomColumnBuilder";
  constructor(name, fieldConfig, customTypeParams) {
    super(name, "custom", "SQLiteCustomColumn");
    this.config.fieldConfig = fieldConfig;
    this.config.customTypeParams = customTypeParams;
  }
  build(table) {
    return new SQLiteCustomColumn(table, this.config);
  }
}

class SQLiteCustomColumn extends SQLiteColumn {
  static [entityKind] = "SQLiteCustomColumn";
  sqlName;
  mapTo;
  mapFrom;
  constructor(table, config) {
    super(table, config);
    this.sqlName = config.customTypeParams.dataType(config.fieldConfig);
    this.mapTo = config.customTypeParams.toDriver;
    this.mapFrom = config.customTypeParams.fromDriver;
  }
  getSQLType() {
    return this.sqlName;
  }
  mapFromDriverValue(value) {
    return typeof this.mapFrom === "function" ? this.mapFrom(value) : value;
  }
  mapToDriverValue(value) {
    return typeof this.mapTo === "function" ? this.mapTo(value) : value;
  }
}
function customType(customTypeParams) {
  return (a, b) => {
    const { name, config } = getColumnNameAndConfig(a, b);
    return new SQLiteCustomColumnBuilder(name, config, customTypeParams);
  };
}

// ../node_modules/drizzle-orm/sqlite-core/columns/integer.js
class SQLiteBaseIntegerBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBaseIntegerBuilder";
  constructor(name, dataType, columnType) {
    super(name, dataType, columnType);
    this.config.autoIncrement = false;
  }
  primaryKey(config) {
    if (config?.autoIncrement) {
      this.config.autoIncrement = true;
    }
    this.config.hasDefault = true;
    return super.primaryKey();
  }
}

class SQLiteBaseInteger extends SQLiteColumn {
  static [entityKind] = "SQLiteBaseInteger";
  autoIncrement = this.config.autoIncrement;
  getSQLType() {
    return "integer";
  }
}

class SQLiteIntegerBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteIntegerBuilder";
  constructor(name) {
    super(name, "number", "SQLiteInteger");
  }
  build(table) {
    return new SQLiteInteger(table, this.config);
  }
}

class SQLiteInteger extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteInteger";
}

class SQLiteTimestampBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteTimestampBuilder";
  constructor(name, mode) {
    super(name, "date", "SQLiteTimestamp");
    this.config.mode = mode;
  }
  defaultNow() {
    return this.default(sql`(cast((julianday('now') - 2440587.5)*86400000 as integer))`);
  }
  build(table) {
    return new SQLiteTimestamp(table, this.config);
  }
}

class SQLiteTimestamp extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteTimestamp";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    if (this.config.mode === "timestamp") {
      return new Date(value * 1000);
    }
    return new Date(value);
  }
  mapToDriverValue(value) {
    const unix = value.getTime();
    if (this.config.mode === "timestamp") {
      return Math.floor(unix / 1000);
    }
    return unix;
  }
}

class SQLiteBooleanBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteBooleanBuilder";
  constructor(name, mode) {
    super(name, "boolean", "SQLiteBoolean");
    this.config.mode = mode;
  }
  build(table) {
    return new SQLiteBoolean(table, this.config);
  }
}

class SQLiteBoolean extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteBoolean";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    return Number(value) === 1;
  }
  mapToDriverValue(value) {
    return value ? 1 : 0;
  }
}
function integer2(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "timestamp" || config?.mode === "timestamp_ms") {
    return new SQLiteTimestampBuilder(name, config.mode);
  }
  if (config?.mode === "boolean") {
    return new SQLiteBooleanBuilder(name, config.mode);
  }
  return new SQLiteIntegerBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/numeric.js
class SQLiteNumericBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBuilder";
  constructor(name) {
    super(name, "string", "SQLiteNumeric");
  }
  build(table) {
    return new SQLiteNumeric(table, this.config);
  }
}

class SQLiteNumeric extends SQLiteColumn {
  static [entityKind] = "SQLiteNumeric";
  mapFromDriverValue(value) {
    if (typeof value === "string")
      return value;
    return String(value);
  }
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericNumberBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericNumberBuilder";
  constructor(name) {
    super(name, "number", "SQLiteNumericNumber");
  }
  build(table) {
    return new SQLiteNumericNumber(table, this.config);
  }
}

class SQLiteNumericNumber extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericNumber";
  mapFromDriverValue(value) {
    if (typeof value === "number")
      return value;
    return Number(value);
  }
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteNumericBigInt");
  }
  build(table) {
    return new SQLiteNumericBigInt(table, this.config);
  }
}

class SQLiteNumericBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericBigInt";
  mapFromDriverValue = BigInt;
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}
function numeric(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  const mode = config?.mode;
  return mode === "number" ? new SQLiteNumericNumberBuilder(name) : mode === "bigint" ? new SQLiteNumericBigIntBuilder(name) : new SQLiteNumericBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/real.js
class SQLiteRealBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteRealBuilder";
  constructor(name) {
    super(name, "number", "SQLiteReal");
  }
  build(table) {
    return new SQLiteReal(table, this.config);
  }
}

class SQLiteReal extends SQLiteColumn {
  static [entityKind] = "SQLiteReal";
  getSQLType() {
    return "real";
  }
}
function real(name) {
  return new SQLiteRealBuilder(name ?? "");
}

// ../node_modules/drizzle-orm/sqlite-core/columns/text.js
class SQLiteTextBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextBuilder";
  constructor(name, config) {
    super(name, "string", "SQLiteText");
    this.config.enumValues = config.enum;
    this.config.length = config.length;
  }
  build(table) {
    return new SQLiteText(table, this.config);
  }
}

class SQLiteText extends SQLiteColumn {
  static [entityKind] = "SQLiteText";
  enumValues = this.config.enumValues;
  length = this.config.length;
  constructor(table, config) {
    super(table, config);
  }
  getSQLType() {
    return `text${this.config.length ? `(${this.config.length})` : ""}`;
  }
}

class SQLiteTextJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteTextJson");
  }
  build(table) {
    return new SQLiteTextJson(table, this.config);
  }
}

class SQLiteTextJson extends SQLiteColumn {
  static [entityKind] = "SQLiteTextJson";
  getSQLType() {
    return "text";
  }
  mapFromDriverValue(value) {
    return JSON.parse(value);
  }
  mapToDriverValue(value) {
    return JSON.stringify(value);
  }
}
function text(a, b = {}) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config.mode === "json") {
    return new SQLiteTextJsonBuilder(name);
  }
  return new SQLiteTextBuilder(name, config);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/all.js
function getSQLiteColumnBuilders() {
  return {
    blob,
    customType,
    integer: integer2,
    numeric,
    real,
    text
  };
}

// ../node_modules/drizzle-orm/sqlite-core/table.js
var InlineForeignKeys = Symbol.for("drizzle:SQLiteInlineForeignKeys");

class SQLiteTable extends Table {
  static [entityKind] = "SQLiteTable";
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys
  });
  [Table.Symbol.Columns];
  [InlineForeignKeys] = [];
  [Table.Symbol.ExtraConfigBuilder] = undefined;
}
function sqliteTableBase(name, columns, extraConfig, schema, baseName = name) {
  const rawTable = new SQLiteTable(name, schema, baseName);
  const parsedColumns = typeof columns === "function" ? columns(getSQLiteColumnBuilders()) : columns;
  const builtColumns = Object.fromEntries(Object.entries(parsedColumns).map(([name2, colBuilderBase]) => {
    const colBuilder = colBuilderBase;
    colBuilder.setName(name2);
    const column = colBuilder.build(rawTable);
    rawTable[InlineForeignKeys].push(...colBuilder.buildForeignKeys(column, rawTable));
    return [name2, column];
  }));
  const table = Object.assign(rawTable, builtColumns);
  table[Table.Symbol.Columns] = builtColumns;
  table[Table.Symbol.ExtraConfigColumns] = builtColumns;
  if (extraConfig) {
    table[SQLiteTable.Symbol.ExtraConfigBuilder] = extraConfig;
  }
  return table;
}
var sqliteTable = (name, columns, extraConfig) => {
  return sqliteTableBase(name, columns, extraConfig);
};

// src/schema.ts
var states = sqliteTable("states", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  tagline: text("tagline").notNull().default(""),
  description: text("description").notNull().default(""),
  imageKey: text("image_key").notNull().default(""),
  sort: integer2("sort").notNull().default(0)
});
var destinations = sqliteTable("destinations", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  stateId: integer2("state_id").notNull(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  tamilName: text("tamil_name").notNull().default(""),
  district: text("district").notNull().default(""),
  category: text("category").notNull().default("Temple Town"),
  tagline: text("tagline").notNull().default(""),
  overview: text("overview").notNull().default(""),
  imageKey: text("image_key").notNull().default(""),
  bestTime: text("best_time").notNull().default(""),
  idealDays: text("ideal_days").notNull().default(""),
  howToReach: text("how_to_reach").notNull().default(""),
  foodGuide: text("food_guide").notNull().default(""),
  stayGuide: text("stay_guide").notNull().default(""),
  tips: text("tips").notNull().default(""),
  featured: integer2("featured").notNull().default(0),
  recommendedHotel: text("recommended_hotel").notNull().default(""),
  sort: integer2("sort").notNull().default(0)
});
var attractions = sqliteTable("attractions", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  destinationId: integer2("destination_id").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull().default("Landmark"),
  description: text("description").notNull().default(""),
  distance: text("distance").notNull().default(""),
  timings: text("timings").notNull().default(""),
  entryFee: text("entry_fee").notNull().default(""),
  imageKey: text("image_key").notNull().default(""),
  sort: integer2("sort").notNull().default(0)
});
var packages = sqliteTable("packages", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  destinationSlugs: text("destination_slugs").notNull().default("[]"),
  routeLabel: text("route_label").notNull().default(""),
  durationDays: integer2("duration_days").notNull().default(2),
  priceFrom: integer2("price_from").notNull().default(0),
  summary: text("summary").notNull().default(""),
  itinerary: text("itinerary").notNull().default(""),
  inclusions: text("inclusions").notNull().default(""),
  imageKey: text("image_key").notNull().default(""),
  featured: integer2("featured").notNull().default(0),
  recommendedHotel: text("recommended_hotel").notNull().default(""),
  sort: integer2("sort").notNull().default(0)
});
var adminAuth = sqliteTable("admin_auth", {
  id: integer2("id").primaryKey(),
  passwordHash: text("password_hash").notNull(),
  salt: text("salt").notNull(),
  failedAttempts: integer2("failed_attempts").notNull().default(0),
  lockedUntil: integer2("locked_until").notNull().default(0),
  updatedAt: integer2("updated_at").notNull().default(0)
});
var adminSessions = sqliteTable("admin_sessions", {
  tokenHash: text("token_hash").primaryKey(),
  createdAt: integer2("created_at").notNull(),
  expiresAt: integer2("expires_at").notNull()
});
var enquiries = sqliteTable("enquiries", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  destination: text("destination").notNull().default(""),
  packageName: text("package_name").notNull().default(""),
  travelDate: text("travel_date").notNull().default(""),
  travellers: integer2("travellers").notNull().default(2),
  message: text("message").notNull().default(""),
  status: text("status", { enum: ["new", "contacted", "confirmed", "closed"] }).notNull().default("new"),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});

// src/seed.ts
var SEED_STATES = [
  { name: "Tamil Nadu", slug: "tamil-nadu", tagline: "Temple towns, hill stations & the southern tip of India", description: "From Rameswaram's island temple to Ooty's tea hills, Tamil Nadu packs pilgrimage, heritage and hill country into one state.", imageKey: "madurai" },
  { name: "Kerala", slug: "kerala", tagline: "Backwaters, tea gardens & God's Own Country", description: "Houseboats on still backwaters, misty Munnar tea slopes and Kochi's spice-scented old town.", imageKey: "alleppey" },
  { name: "Karnataka", slug: "karnataka", tagline: "Palaces, ruins & coffee country", description: "Hampi's stone empire, Mysuru's palace lights, Coorg's coffee estates and Bengaluru's garden-city buzz.", imageKey: "hampi" },
  { name: "Andhra Pradesh", slug: "andhra-pradesh", tagline: "Sacred hills & a long golden coast", description: "Tirumala's sacred hill, Visakhapatnam's beaches and the green Araku valley.", imageKey: "tirupati" },
  { name: "Gujarat", slug: "gujarat", tagline: "Statues, shrines & the white desert", description: "The Statue of Unity, Somnath and Dwarka's jyotirlinga coast, and the salt-white Rann of Kutch.", imageKey: "rann-of-kutch" }
];
var A = (name, category, description, distance, timings, entryFee, q) => ({ name, category, description, distance, timings, entryFee, q });
var SEED_DESTINATIONS = [
  {
    state: "tamil-nadu",
    name: "Rameswaram",
    slug: "rameswaram",
    tamilName: "\u0BB0\u0BBE\u0BAE\u0BC7\u0BB8\u0BCD\u0BB5\u0BB0\u0BAE\u0BCD",
    district: "Ramanathapuram",
    category: "Temple Town",
    tagline: "The island where Rama worshipped Shiva",
    overview: "Rameswaram sits on Pamban Island between the Gulf of Mannar and Palk Bay. One of the four Char Dham pilgrimage towns and home to a Jyotirlinga, it pairs deep devotion with sea bridges, a ghost town at land's end, and the memorial of Dr. A.P.J. Abdul Kalam, who was born here.",
    bestTime: "October \u2013 March",
    idealDays: "2 days",
    howToReach: "Trains cross the new Pamban vertical-lift rail bridge from Chennai and Madurai. By road via Mandapam over the Pamban road bridge; nearest airport Madurai (approx. 170 km).",
    food: "Signature: fresh seafood meals & fish fry near the temple streets|Must try: idli\u2013sambar breakfasts, filter coffee, banana-leaf veg meals for pilgrims|Where: small eateries around the temple and bus stand; seafood stalls towards Dhanushkodi road|Note: many hotels near the temple serve pure-veg satvik food",
    stay: "Temple-side lodges: simple AC/non-AC family rooms, walkable to darshan \u2014 best for early-morning theertham bath|Resorts on the Dhanushkodi road: quieter, sea-facing, good for families|Budget dormitories & mutt rooms for pilgrim groups|Tip: book ahead on new-moon days and festival weekends",
    tips: "Start the 22-theertham bath early morning with a change of clothes.|Dhanushkodi entry can stop in rough weather \u2014 check before you go.|Dress modestly for temple darshan; phones are restricted inside.",
    featured: true,
    attractions: [
      A("Ramanathaswamy Temple", "Temple", "The heart of Rameswaram \u2014 a Jyotirlinga shrine famous for some of India's longest temple corridors lined with carved pillars, and the 22 sacred theertham wells where pilgrims bathe.", "In town", "Early morning \u2013 evening (break midday)", "Free darshan; special tickets at counter", "Ramanathaswamy Temple corridor pillars Rameswaram"),
      A("Pamban Bridge", "Landmark", "India's first vertical-lift railway sea bridge (opened 2025) beside the road bridge \u2014 the classic arrival view over turquoise water and fishing boats. Best at golden hour.", "Approx. 10 km", "All day (viewpoints)", "Free", "Pamban Bridge Rameswaram sea bridge"),
      A("Dhanushkodi & Arichal Munai", "Beach / Heritage", "The ghost town destroyed in the 1964 cyclone \u2014 ruined church, station and post office on a sand strip where the Bay of Bengal meets the Indian Ocean at land's end.", "Approx. 20 km", "Morning \u2013 late afternoon", "Free; vehicle entry rules apply", "Dhanushkodi ghost town ruins beach"),
      A("Dr. A.P.J. Abdul Kalam Memorial", "Memorial", "A grand memorial at Peikarumbu honouring the former President, with exhibits from his life as a scientist and teacher. The House of Kalam museum on Mosque Street is nearby.", "Approx. 3 km", "Daytime hours", "Free / nominal", "APJ Abdul Kalam Memorial Rameswaram"),
      A("Agni Theertham", "Sacred Shore", "The sea-bathing ghat in front of the temple, busiest at sunrise as pilgrims take their first dip before darshan.", "In town", "Sunrise best", "Free"),
      A("Gandhamadhana Parvatham", "Viewpoint", "The island's highest point with Rama's footprints in a small shrine and a full view over Rameswaram and the sea.", "Approx. 3 km", "Daytime", "Nominal")
    ]
  },
  {
    state: "tamil-nadu",
    name: "Kanyakumari",
    slug: "kanyakumari",
    tamilName: "\u0B95\u0BA9\u0BCD\u0BA9\u0BBF\u0BAF\u0BBE\u0B95\u0BC1\u0BAE\u0BB0\u0BBF",
    district: "Kanyakumari",
    category: "Coastal",
    tagline: "Where three seas meet at India's tip",
    overview: "At the southernmost tip of mainland India, the Arabian Sea, Bay of Bengal and Indian Ocean meet. Watch the sun rise and set over the same water, ferry to the Vivekananda Rock, and stand under the 133-ft Thiruvalluvar statue.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Kanyakumari railway station connects to Chennai, Madurai and Trivandrum. Nearest airport Trivandrum (approx. 90 km).",
    food: "Signature: coastal seafood, fish curry meals|Must try: banana chips, filter coffee, fresh tender coconut at sunrise point|Where: eateries near the beach road and temple street",
    stay: "Beach-road hotels: sea-facing rooms, sunrise from the balcony|Temple-street lodges: budget family rooms for pilgrims|Tip: sea-view rooms sell out on full-moon weekends",
    tips: "Ferry to Vivekananda Rock stops in rough seas \u2014 go early.|Sunrise point gets crowded; reach 30 minutes before.|Combine with Suchindram temple on the way in.",
    featured: true,
    attractions: [
      A("Vivekananda Rock Memorial", "Memorial", "A memorial on a rock island where Swami Vivekananda meditated, reached by ferry, with a meditation hall and sweeping sea views.", "Ferry from shore", "Daytime ferry hours", "Ferry + entry ticket", "Vivekananda Rock Memorial Kanyakumari ferry"),
      A("Thiruvalluvar Statue", "Landmark", "The 133-feet stone statue of poet-saint Thiruvalluvar standing on a rock in the sea, honouring the 133 chapters of the Thirukkural.", "Ferry from shore", "Daytime", "Ferry ticket", "Thiruvalluvar statue Kanyakumari"),
      A("Kumari Amman Temple", "Temple", "The ancient seaside temple of Goddess Kanya Kumari, one of the Shakti Peethas, famous for the goddess's sparkling nose ring.", "In town", "Morning & evening", "Free darshan", "Kumari Amman Temple Kanyakumari"),
      A("Sunrise & Sunset Point", "Viewpoint", "One of the few places in India where you can watch both sunrise and sunset over the sea from the same shore.", "In town", "Dawn & dusk", "Free"),
      A("Gandhi Mandapam", "Memorial", "Memorial where Mahatma Gandhi's ashes were kept before immersion; sunlight falls on the exact spot on his birthday.", "In town", "Daytime", "Free")
    ]
  },
  {
    state: "tamil-nadu",
    name: "Thiruchendur",
    slug: "thiruchendur",
    tamilName: "\u0BA4\u0BBF\u0BB0\u0BC1\u0B9A\u0BCD\u0B9A\u0BC6\u0BA8\u0BCD\u0BA4\u0BC2\u0BB0\u0BCD",
    district: "Thoothukudi",
    category: "Temple Town",
    tagline: "Murugan's temple on the seashore",
    overview: "One of the six abodes of Lord Murugan (Arupadai Veedu), Thiruchendur's temple stands right on the Bay of Bengal shore \u2014 the only one of the six by the sea. Pilgrims bathe in the waves, then walk straight into darshan.",
    bestTime: "October \u2013 March",
    idealDays: "1 day",
    howToReach: "Thiruchendur railway station and buses from Tirunelveli, Thoothukudi and Madurai. Nearest airport Thoothukudi (approx. 40 km).",
    food: "Signature: temple prasadam, seafood meals|Must try: panakam & neermore coolers, banana-leaf meals|Where: veg hotels around the temple streets",
    stay: "Temple-side lodges: simple pilgrim rooms near the shore|Small hotels on the main road: AC family rooms|Tip: Skanda Sashti festival days need advance booking",
    tips: "Bathing in the sea before darshan is the tradition \u2014 carry a change of clothes.|Combine with Tirunelveli or Kanyakumari in one circuit.|Early morning darshan is calmer.",
    featured: true,
    attractions: [
      A("Arulmigu Subramaniya Swamy Temple", "Temple", "The seashore Murugan temple with a towering 9-tier rajagopuram; legend says Murugan defeated the demon Surapadman here.", "In town, on the shore", "Early morning \u2013 night", "Free darshan; special tickets available", "Thiruchendur Murugan temple gopuram sea"),
      A("Thiruchendur Beach", "Beach", "The temple beach where pilgrims take a holy dip; sunrise over the Bay of Bengal here is unforgettable.", "In town", "All day; sunrise best", "Free", "Thiruchendur beach sunrise temple"),
      A("Valli Cave (Valli Gugai)", "Sacred Spot", "A small cave shrine near the temple linked to Murugan's consort Valli, visited after main darshan.", "Approx. 1 km", "Daytime", "Free"),
      A("Nazhi Kinaru", "Sacred Well", "A sacred well inside the temple complex whose water is believed to have healing properties; devotees sprinkle it after the sea bath.", "Inside temple", "Temple hours", "Nominal")
    ]
  },
  {
    state: "tamil-nadu",
    name: "Palani",
    slug: "palani",
    tamilName: "\u0BAA\u0BB4\u0BA9\u0BBF",
    district: "Dindigul",
    category: "Temple Town",
    tagline: "Murugan of the hill, famed for panchamirtham",
    overview: "The third of Murugan's six abodes, Palani's Dhandayuthapani temple crowns Sivagiri hill. Pilgrims climb the steps or ride the winch and rope car, and no trip ends without the famous Palani panchamirtham prasadam.",
    bestTime: "September \u2013 March",
    idealDays: "1 day",
    howToReach: "Palani railway station; buses from Coimbatore, Madurai and Dindigul. Nearest airport Coimbatore (approx. 110 km).",
    food: "Signature: Palani panchamirtham (temple prasadam)|Must try: veg meals, filter coffee, local sweets near the hill foot|Where: hotels around the bus stand and hill entrance",
    stay: "Hill-foot lodges: budget pilgrim rooms, walkable to steps|Town hotels: AC family rooms on the main road|Tip: Thai Poosam season is extremely crowded",
    tips: "Winch and rope car queues grow by mid-morning \u2014 go early or climb the steps.|Buy panchamirtham only from authorised temple counters.|Combine with Kodaikanal (approx. 65 km) for a hill break.",
    featured: true,
    attractions: [
      A("Dhandayuthapani Temple, Sivagiri Hill", "Temple", "Murugan as a young ascetic with a staff, on a hill reached by 693 steps, winch or rope car; the idol is traditionally made of navapashanam herbs.", "Hilltop, in town", "Early morning \u2013 night", "Free darshan; winch/rope car ticketed", "Palani Dhandayuthapani temple hill steps"),
      A("Thiru Avinankudi Temple", "Temple", "The ancient temple at the foot of the hill, traditionally visited before climbing to the main shrine.", "Hill foot", "Morning & evening", "Free", "Thiru Avinankudi temple Palani"),
      A("Palani Panchamirtham", "Food / Prasadam", "The GI-tagged sweet prasadam of banana, jaggery, ghee, honey and cardamom \u2014 the taste everyone carries home from Palani.", "Temple counters", "Temple hours", "Priced per jar", "Palani panchamirtham prasadam"),
      A("Idumban Temple", "Temple", "Shrine on the neighbouring Idumban hill linked to the legend of Idumban carrying the two hills.", "Approx. 1 km", "Daytime", "Free")
    ]
  },
  {
    state: "tamil-nadu",
    name: "Madurai",
    slug: "madurai",
    tamilName: "\u0BAE\u0BA4\u0BC1\u0BB0\u0BC8",
    district: "Madurai",
    category: "Heritage City",
    tagline: "The city that never sleeps, ruled by Meenakshi",
    overview: "One of the world's oldest continuously inhabited cities, Madurai revolves around the magnificent Meenakshi Amman Temple. Come for the gopurams, stay for the jasmine, the jigarthanda, and streets that eat well past midnight.",
    bestTime: "October \u2013 March",
    idealDays: "2 days",
    howToReach: "Madurai airport and a major railway junction; well connected by road to Rameswaram, Kodaikanal and Kanyakumari.",
    food: "Signature: jigarthanda, Madurai idli, kari dosai|Must try: bun parotta, mutton chukka, filter coffee|Where: old-city eateries around the temple and Goripalayam",
    stay: "Old-city hotels: walkable to Meenakshi temple|Business hotels near the railway station & airport road|Heritage stays in converted mansions",
    tips: "See the evening ceremony at Meenakshi temple.|The temple is huge \u2014 keep 2\u20133 hours.|Madurai is the natural gateway to Rameswaram and Kodaikanal.",
    featured: true,
    attractions: [
      A("Meenakshi Amman Temple", "Temple", "A vast temple city with 14 colourful gopurams, the thousand-pillared hall, and the divine wedding legend of Meenakshi and Sundareswarar.", "City centre", "Morning & evening", "Free darshan; hall ticket nominal", "Meenakshi Amman Temple Madurai gopuram"),
      A("Thirumalai Nayakkar Mahal", "Palace", "A 17th-century palace of giant pillars and stucco work, blending Dravidian and Islamic styles; evening light-and-sound show.", "Approx. 2 km", "Daytime; show in evening", "Entry ticket", "Thirumalai Nayakkar Mahal Madurai palace"),
      A("Gandhi Memorial Museum", "Museum", "One of India's five Gandhi museums, in the old Tamukkam palace, with the blood-stained cloth from his last day.", "Approx. 4 km", "Daytime (closed some holidays)", "Entry ticket", "Gandhi Memorial Museum Madurai"),
      A("Alagar Kovil & Pazhamudircholai", "Temple", "Vishnu and Murugan shrines in green hills on the city's edge, central to the Chithirai festival.", "Approx. 20 km", "Morning & evening", "Free"),
      A("Vaigai River & Flower Market", "Local Life", "Madurai's famous jasmine market \u2014 the scent that gave the city its 'Malligai' identity.", "City centre", "Early morning", "Free")
    ]
  },
  {
    state: "tamil-nadu",
    name: "Thanjavur",
    slug: "thanjavur",
    tamilName: "\u0BA4\u0B9E\u0BCD\u0B9A\u0BBE\u0BB5\u0BC2\u0BB0\u0BCD",
    district: "Thanjavur",
    category: "Heritage City",
    tagline: "The Big Temple and a thousand years of art",
    overview: "Capital of the Chola empire, Thanjavur is crowned by the Brihadeeswarar 'Big Temple' \u2014 a UNESCO World Heritage granite marvel over 1,000 years old. Add Tanjore paintings, bronze casting and Carnatic music heritage.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Thanjavur railway station; nearest airport Trichy (approx. 60 km). Easy road trips from Trichy and Kumbakonam.",
    food: "Signature: filter coffee, degree coffee, traditional veg meals|Must try: Thanjavur-style sambar rice, sweets near the palace|Where: old-town messes and coffee houses",
    stay: "Town hotels near the Big Temple and bus stand|Heritage homestays in old agraharam streets",
    tips: "Visit the Big Temple at sunrise or golden hour for the granite glow.|Combine with Kumbakonam temple circuit and Darasuram.|Look for authentic Tanjore paintings in artisan workshops.",
    attractions: [
      A("Brihadeeswarar Temple (Big Temple)", "Temple / UNESCO", "Raja Raja Chola's granite masterpiece (1010 CE) with a 66-metre vimana and a monolithic Nandi \u2014 a UNESCO World Heritage site.", "In town", "Morning & evening", "Free", "Brihadeeswarar Temple Thanjavur vimana"),
      A("Thanjavur Maratha Palace", "Palace", "A sprawling palace complex with the Saraswathi Mahal library, art gallery of Chola bronzes and a bell tower.", "Approx. 1 km", "Daytime", "Entry ticket", "Thanjavur palace Saraswathi Mahal library"),
      A("Saraswathi Mahal Library", "Library / Museum", "One of Asia's oldest libraries, holding rare palm-leaf manuscripts in many languages.", "Inside palace", "Daytime", "With palace ticket"),
      A("Schwartz Church", "Heritage", "An 18th-century church built by Raja Serfoji II for the missionary Schwartz, near the Big Temple.", "Approx. 1 km", "Daytime", "Free")
    ]
  },
  {
    state: "tamil-nadu",
    name: "Ooty",
    slug: "ooty",
    tamilName: "\u0B8A\u0B9F\u0BCD\u0B9F\u0BBF",
    district: "Nilgiris",
    category: "Hill Station",
    tagline: "Queen of the Nilgiris",
    overview: "Tea gardens, eucalyptus air and a toy train climbing through tunnels \u2014 Ooty (Udhagamandalam) is Tamil Nadu's classic hill escape, ringed by the blue Nilgiri mountains.",
    bestTime: "October \u2013 June",
    idealDays: "2\u20133 days",
    howToReach: "Nilgiri Mountain Railway from Mettupalayam; road from Coimbatore (approx. 85 km). Nearest airport Coimbatore.",
    food: "Signature: homemade chocolates, Ooty varkey, Nilgiri tea|Must try: hot momos & soups on Commercial Road, bakery buns|Where: Charing Cross and Commercial Road eateries",
    stay: "Lake-side & town hotels: family rooms with valley views|Tea-estate cottages and homestays outside town|Tip: summer weekends need advance booking",
    tips: "Book the toy train well in advance.|Carry warm clothes year-round.|Combine with Coonoor and Kotagiri day trips.",
    attractions: [
      A("Nilgiri Mountain Railway", "Heritage Ride", "The UNESCO-listed toy train climbing from Mettupalayam through tunnels, bridges and tea slopes to Ooty.", "From Mettupalayam", "Scheduled departures", "Ticketed; book early", "Nilgiri Mountain Railway toy train Ooty"),
      A("Ooty Lake & Boating", "Lake", "A man-made lake ringed by eucalyptus, with pedal and motor boats and a small amusement area.", "In town", "Daytime", "Entry + boating charges", "Ooty lake boating Nilgiris"),
      A("Botanical Gardens", "Garden", "Terraced gardens from 1848 with exotic trees, a fossil tree trunk and the famous flower show in May.", "In town", "Daytime", "Entry ticket", "Ooty botanical gardens flower beds"),
      A("Doddabetta Peak", "Viewpoint", "The highest peak in the Nilgiris (2,637 m) with a telescope house and views over the whole range.", "Approx. 9 km", "Daytime", "Entry ticket"),
      A("Tea Factory & Museum", "Experience", "See Nilgiri tea being made and taste fresh brews overlooking the gardens.", "Approx. 4 km", "Daytime", "Entry ticket")
    ]
  },
  {
    state: "tamil-nadu",
    name: "Kodaikanal",
    slug: "kodaikanal",
    tamilName: "\u0B95\u0BCA\u0B9F\u0BC8\u0B95\u0BCD\u0B95\u0BBE\u0BA9\u0BB2\u0BCD",
    district: "Dindigul",
    category: "Hill Station",
    tagline: "Princess of hill stations",
    overview: "A star-shaped lake, pine forests, misty cliffs and homemade chocolate \u2014 Kodaikanal is the gentle, romantic hill town of the Palani hills.",
    bestTime: "October \u2013 June",
    idealDays: "2\u20133 days",
    howToReach: "Road from Madurai (approx. 120 km) and Palani (approx. 65 km); nearest railhead Kodai Road, airport Madurai.",
    food: "Signature: homemade chocolates, Kodai cheese, plums & pears|Must try: hot soups, Tibetan momos, bakery items near the lake|Where: lake road and Anna Salai eateries",
    stay: "Lake-view hotels and cottages|Forest-edge resorts and homestays in Vattakanal|Budget lodges near the bus stand",
    tips: "Cycle around the lake in the morning mist.|Coaker's Walk is best before clouds roll in.|Carry a jacket \u2014 evenings are cold.",
    attractions: [
      A("Kodai Lake", "Lake", "The star-shaped heart of town \u2014 boating, cycling and horse rides around a 5 km shore path.", "Town centre", "Daytime", "Boating charges", "Kodaikanal lake boating"),
      A("Coaker's Walk", "Viewpoint", "A cliff-edge promenade with valley views that appear and vanish in rolling mist.", "Approx. 1 km", "Daytime", "Entry ticket", "Coakers Walk Kodaikanal mist valley"),
      A("Pillar Rocks", "Nature", "Three giant granite pillars rising from the forest, often wrapped in clouds.", "Approx. 8 km", "Daytime", "Entry ticket", "Pillar Rocks Kodaikanal"),
      A("Bryant Park & Rose Garden", "Garden", "Botanical park beside the lake, famous for its summer flower show.", "Near lake", "Daytime", "Entry ticket"),
      A("Silver Cascade Falls", "Waterfall", "A roadside waterfall on the Kodai\u2013Madurai road, fed by the lake's outflow.", "Approx. 8 km", "Daytime", "Free")
    ]
  },
  {
    state: "tamil-nadu",
    name: "Mahabalipuram",
    slug: "mahabalipuram",
    tamilName: "\u0BAE\u0B95\u0BBE\u0BAA\u0BB2\u0BBF\u0BAA\u0BC1\u0BB0\u0BAE\u0BCD",
    district: "Chengalpattu",
    category: "Heritage Coast",
    tagline: "Stone carvings by the sea",
    overview: "A 7th-century Pallava port where temples are carved from single rocks by the Bay of Bengal. The Shore Temple, Arjuna's Penance and the Five Rathas make Mahabalipuram an open-air museum \u2014 a UNESCO World Heritage site.",
    bestTime: "November \u2013 February",
    idealDays: "1\u20132 days",
    howToReach: "Approx. 55 km south of Chennai on the East Coast Road; buses and cabs from Chennai, nearest airport Chennai.",
    food: "Signature: fresh seafood, grilled fish, prawn fry|Must try: beach-shack meals, tender coconut|Where: Othavadai Street cafes and beach restaurants",
    stay: "Beach resorts on the ECR|Backpacker guesthouses in town|Heritage hotels near the monuments",
    tips: "Sunrise at the Shore Temple is magical.|Hire a guide at Arjuna's Penance to read the carvings.|Combine with Chennai or Pondicherry along the ECR.",
    attractions: [
      A("Shore Temple", "Temple / UNESCO", "Twin Shiva shrines on the beach from 700 CE, among India's oldest stone temples, glowing at sunrise.", "Seashore", "Daytime", "Entry ticket (ASI)", "Shore Temple Mahabalipuram sunrise"),
      A("Arjuna's Penance", "Rock Carving", "A giant open-air bas-relief carved on two boulders, telling stories from the Mahabharata and Panchatantra.", "In town", "Daytime", "With monument ticket", "Arjunas Penance Mahabalipuram carving"),
      A("Pancha Rathas (Five Rathas)", "Monuments", "Five monolithic chariot-shaped shrines, each carved from a single rock, named after the Pandavas.", "Approx. 1 km", "Daytime", "With monument ticket", "Five Rathas Pancha Rathas Mahabalipuram"),
      A("Krishna's Butter Ball", "Landmark", "A huge balancing boulder that has sat on a slope for centuries \u2014 the town's favourite photo spot.", "In town", "Daytime", "Free"),
      A("Mahabalipuram Beach & Lighthouse", "Beach", "Sandy beach with fishing boats and an old lighthouse you can climb for coastal views.", "In town", "Daytime", "Lighthouse ticket")
    ]
  },
  {
    state: "tamil-nadu",
    name: "Chennai",
    slug: "chennai",
    tamilName: "\u0B9A\u0BC6\u0BA9\u0BCD\u0BA9\u0BC8",
    district: "Chennai",
    category: "Metro City",
    tagline: "Gateway to the South",
    overview: "Tamil Nadu's capital blends Marina Beach mornings, ancient temples, colonial landmarks and legendary filter coffee. The natural start or end point for any South India journey.",
    bestTime: "November \u2013 February",
    idealDays: "2 days",
    howToReach: "Chennai International Airport, Central & Egmore railway stations, and highways to every part of the state.",
    food: "Signature: idli\u2013sambar, filter coffee, Chennai biryani|Must try: murukku sandwich at Marina, Sundari Akka-style street food, jigarthanda|Where: Mylapore, Triplicane and Marina beach stalls",
    stay: "Hotels across budgets in Egmore, T. Nagar and OMR|Beach-side stays near Besant Nagar (Elliot's Beach)",
    tips: "Marina Beach at sunrise is a Chennai ritual.|Use metro to beat traffic.|Day-trip to Mahabalipuram along the ECR.",
    attractions: [
      A("Marina Beach", "Beach", "One of the world's longest urban beaches \u2014 sunrise walks, lighthouse views and famous beach snacks.", "City coast", "All day; sunrise best", "Free", "Marina Beach Chennai sunrise"),
      A("Kapaleeshwarar Temple, Mylapore", "Temple", "A colourful Dravidian temple in old Mylapore, surrounded by flower sellers, filter-coffee hotels and heritage streets.", "Mylapore", "Morning & evening", "Free", "Kapaleeshwarar Temple Mylapore Chennai"),
      A("Fort St. George & Museum", "Heritage", "The 1644 fort where modern Chennai began, now housing a museum of colonial-era artefacts.", "George Town", "Daytime (closed Fridays)", "Entry ticket", "Fort St George Chennai museum"),
      A("San Thome Cathedral", "Church", "A neo-Gothic basilica built over the tomb of St. Thomas the Apostle, near Marina Beach.", "Santhome", "Daytime", "Free"),
      A("DakshinaChitra Museum", "Museum", "A living museum of South Indian homes, crafts and culture on the ECR.", "Approx. 25 km", "Daytime (closed Tuesdays)", "Entry ticket")
    ]
  },
  {
    state: "kerala",
    name: "Munnar",
    slug: "munnar",
    tamilName: "\u0BAE\u0BC2\u0BA3\u0BBE\u0BB1\u0BC1",
    district: "Idukki",
    category: "Hill Station",
    tagline: "Tea gardens in the clouds",
    overview: "Rolling emerald tea estates, misty peaks and the endangered Nilgiri tahr \u2014 Munnar is Kerala's beloved high-range hill station at the meeting of three mountain streams.",
    bestTime: "September \u2013 May",
    idealDays: "2\u20133 days",
    howToReach: "Road from Kochi (approx. 130 km) and Madurai (approx. 160 km); nearest airport Kochi.",
    food: "Signature: Kerala sadya, appam with stew|Must try: fresh tea, banana fry (pazham pori), cardamom-spiced bakes|Where: town restaurants and estate cafes",
    stay: "Tea-estate resorts and valley-view cottages|Town hotels for easy sightseeing|Homestays in Chinnakanal & Devikulam",
    tips: "Eravikulam park closes during tahr calving season \u2014 check dates.|Start sightseeing early; mist closes views by afternoon.|Carry warm layers.",
    featured: true,
    attractions: [
      A("Eravikulam National Park", "National Park", "Home of the Nilgiri tahr and Anamudi, South India's highest peak; rolling shola grasslands above the tea.", "Approx. 15 km", "Daytime", "Entry ticket; online booking advised", "Eravikulam National Park Nilgiri tahr Munnar"),
      A("Tea Gardens & Tata Tea Museum", "Experience", "Walk the manicured tea slopes and see a century of tea-making at the KDHP museum with a tasting.", "In/near town", "Daytime", "Entry ticket", "Munnar tea plantation workers green hills"),
      A("Mattupetty Dam & Lake", "Lake", "A hill lake for boating with tea gardens and forests all around; elephants sometimes visit the shores.", "Approx. 13 km", "Daytime", "Boating charges", "Mattupetty Dam lake Munnar"),
      A("Top Station", "Viewpoint", "A high viewpoint on the Kerala\u2013Tamil Nadu border with views over the Western Ghats and Theni valley.", "Approx. 32 km", "Daytime", "Entry ticket"),
      A("Attukad Waterfalls", "Waterfall", "A cascade between tea hills, fullest after the monsoon.", "Approx. 9 km", "Daytime", "Free")
    ]
  },
  {
    state: "kerala",
    name: "Alleppey",
    slug: "alleppey",
    tamilName: "\u0B86\u0BB2\u0BAA\u0BCD\u0BAA\u0BC1\u0BB4\u0BC8",
    district: "Alappuzha",
    category: "Backwaters",
    tagline: "Venice of the East",
    overview: "Alleppey (Alappuzha) is the houseboat capital of Kerala \u2014 a maze of canals, lagoons and paddy fields below sea level, best experienced drifting slowly with a karimeen fry lunch on board.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Alappuzha railway station; Kochi airport approx. 85 km; buses from Kochi, Kottayam and Trivandrum.",
    food: "Signature: karimeen pollichathu (pearl spot fish), Kerala sadya on banana leaf|Must try: toddy-shop style seafood, appam & duck curry|Where: houseboat kitchens and canal-side eateries",
    stay: "Houseboats: private 1\u20133 bedroom boats with crew & meals|Backwater resorts and homestays on the canals|Town hotels near the boat jetty",
    tips: "Book houseboats from registered operators; check inclusions.|Day cruises suit small budgets.|Sunset on Vembanad lake is the highlight.",
    featured: true,
    attractions: [
      A("Houseboat Cruise on Vembanad Lake", "Experience", "Drift through canals and the vast Vembanad lake past paddy fields, village life and Chinese fishing nets.", "From boat jetty", "Day cruise / overnight", "Priced per boat", "Alleppey houseboat backwaters Kerala cruise"),
      A("Alleppey Beach & Pier", "Beach", "A lively beach with a 150-year-old pier reaching into the Arabian Sea and sunset food stalls.", "In town", "All day", "Free", "Alleppey beach pier sunset"),
      A("Pathiramanal Island", "Island", "A small green island in Vembanad lake, a haven for migratory birds, reached by boat.", "Boat ride", "Daytime", "Boat charges"),
      A("Ambalapuzha Sri Krishna Temple", "Temple", "Famous for its sweet palpayasam prasadam and Kerala-style murals, a short drive south.", "Approx. 14 km", "Morning & evening", "Free")
    ]
  },
  {
    state: "kerala",
    name: "Kochi",
    slug: "kochi",
    tamilName: "\u0B95\u0BCA\u0B9A\u0BCD\u0B9A\u0BBF",
    district: "Ernakulam",
    category: "Heritage City",
    tagline: "Where the world came to trade spices",
    overview: "Portuguese, Dutch, British and Jewish layers meet in Kochi's old Fort Kochi quarter \u2014 Chinese fishing nets, spice godowns, art cafes and the Kochi-Muziris Biennale.",
    bestTime: "October \u2013 March",
    idealDays: "2 days",
    howToReach: "Cochin International Airport; Ernakulam railway stations; metro and ferries across the harbour.",
    food: "Signature: Malabar biryani, seafood thali|Must try: appam & stew, Fort Kochi cafe bakes, fresh catch grilled at the nets|Where: Fort Kochi, Mattancherry and MG Road",
    stay: "Heritage hotels & homestays in Fort Kochi|City hotels in Ernakulam near metro",
    tips: "Watch Kathakali makeup being applied before the evening show.|Walk Fort Kochi early morning.|Ferry rides are cheap and scenic.",
    attractions: [
      A("Chinese Fishing Nets, Fort Kochi", "Landmark", "Giant cantilevered nets introduced by Chinese traders centuries ago, silhouetted against sunset.", "Fort Kochi shore", "All day; sunset best", "Free to watch", "Chinese fishing nets Fort Kochi sunset"),
      A("Mattancherry Palace (Dutch Palace)", "Palace", "A Portuguese-built palace with stunning Kerala murals of the Ramayana and Mahabharata.", "Mattancherry", "Daytime (closed Fridays)", "Entry ticket", "Mattancherry Palace Dutch Palace Kochi murals"),
      A("Jew Town & Paradesi Synagogue", "Heritage", "Spice shops and antique stores around one of India's oldest synagogues (1568).", "Mattancherry", "Daytime (closed Fri\u2013Sat)", "Entry ticket"),
      A("St. Francis Church", "Church", "India's oldest European church (1503), where Vasco da Gama was first buried.", "Fort Kochi", "Daytime", "Free"),
      A("Kerala Kathakali Centre", "Culture", "Evening Kathakali performances with live makeup demonstration.", "Fort Kochi", "Evening shows", "Show ticket")
    ]
  },
  {
    state: "kerala",
    name: "Wayanad",
    slug: "wayanad",
    tamilName: "\u0BB5\u0BAF\u0BA8\u0BBE\u0B9F\u0BC1",
    district: "Wayanad",
    category: "Hill Station",
    tagline: "Green forests, caves & waterfalls",
    overview: "Wayanad is Kerala's wild north \u2014 spice plantations, prehistoric Edakkal caves, misty Chembra peak and waterfalls deep in the Western Ghats.",
    bestTime: "October \u2013 May",
    idealDays: "2\u20133 days",
    howToReach: "Road from Kozhikode (approx. 85 km) and Bengaluru (approx. 280 km); nearest airport Kozhikode.",
    food: "Signature: Malabar biryani, bamboo rice payasam|Must try: tribal honey, spice-infused curries, banana chips|Where: Kalpetta & Sultan Bathery eateries",
    stay: "Plantation resorts and tree houses|Homestays in Kalpetta, Vythiri & Meppadi",
    tips: "Edakkal caves need a climb \u2014 wear grip shoes.|Chembra trek needs forest permission.|Monsoon waterfalls are spectacular but slippery.",
    attractions: [
      A("Edakkal Caves", "Heritage / Nature", "Prehistoric rock shelters with Stone Age carvings, reached by a scenic climb.", "Approx. 25 km from Kalpetta", "Daytime (closed Mondays)", "Entry ticket", "Edakkal caves Wayanad carvings"),
      A("Chembra Peak", "Trek", "Wayanad's highest peak with the famous heart-shaped lake on the trail.", "Near Meppadi", "Morning treks", "Forest permit + guide", "Chembra peak heart lake Wayanad"),
      A("Soochipara Waterfalls", "Waterfall", "A three-tiered falls in dense forest with a natural pool at its base.", "Approx. 22 km", "Daytime", "Entry ticket", "Soochipara waterfalls Wayanad"),
      A("Banasura Sagar Dam", "Lake", "India's largest earthen dam, with boating and views of Banasura hill.", "Approx. 21 km", "Daytime", "Entry + boating"),
      A("Pookode Lake", "Lake", "A freshwater lake in evergreen forest with pedal boats and an aquarium.", "Near Vythiri", "Daytime", "Entry + boating")
    ]
  },
  {
    state: "karnataka",
    name: "Hampi",
    slug: "hampi",
    tamilName: "\u0BB9\u0BAE\u0BCD\u0BAA\u0BBF",
    district: "Vijayanagara",
    category: "Heritage",
    tagline: "The ruined capital of an empire",
    overview: "Boulder-strewn hills, a river, and the magnificent ruins of Vijayanagara \u2014 Hampi's stone chariot, musical pillars and Virupaksha temple make it India's greatest open-air heritage landscape (UNESCO).",
    bestTime: "October \u2013 February",
    idealDays: "2\u20133 days",
    howToReach: "Hosapete railway station (approx. 13 km); nearest airport Hubballi/Belagavi; buses from Bengaluru and Goa.",
    food: "Signature: North Karnataka jolada rotti meals|Must try: banana pancakes & cafes in Hampi village, filter coffee|Where: Hampi bazaar and Virupapur Gaddi cafes",
    stay: "Guesthouses in Hampi village & Virupapur Gaddi|Resorts near Kamalapura and Hosapete",
    tips: "Sunrise from Matanga Hill is unmissable.|Rent a cycle or scooter to cover ruins.|Carry water and a hat \u2014 little shade.",
    featured: true,
    attractions: [
      A("Vittala Temple & Stone Chariot", "Temple / UNESCO", "Hampi's icon \u2014 the stone chariot and musical pillars of the Vittala temple complex.", "Approx. 3 km", "Daytime", "Entry ticket (ASI)", "Hampi stone chariot Vittala temple"),
      A("Virupaksha Temple", "Temple", "A living Shiva temple with a towering gopuram at the heart of Hampi bazaar, in worship for centuries.", "Hampi village", "Morning \u2013 evening", "Free / nominal", "Virupaksha Temple Hampi gopuram"),
      A("Matanga Hill Sunrise", "Viewpoint", "The highest point in Hampi for sunrise over ruins, river and boulder hills.", "Near bazaar", "Sunrise", "Free", "Matanga Hill Hampi sunrise view"),
      A("Lotus Mahal & Elephant Stables", "Palace Ruins", "Graceful Indo-Islamic palace architecture in the royal enclosure.", "Kamalapura side", "Daytime", "With monument ticket"),
      A("Coracle Ride on Tungabhadra", "Experience", "Round coracle boats ferry visitors across the river to the hippie side and Anegundi.", "River ghat", "Daytime", "Boat charges")
    ]
  },
  {
    state: "karnataka",
    name: "Mysuru",
    slug: "mysuru",
    tamilName: "\u0BAE\u0BC8\u0B9A\u0BC2\u0BB0\u0BC1",
    district: "Mysuru",
    category: "Heritage City",
    tagline: "City of palaces and silk",
    overview: "Mysuru glows with its illuminated palace, sandalwood, silk sarees and the famous Mysore pak. Dasara here is one of India's grandest royal festivals.",
    bestTime: "October \u2013 February",
    idealDays: "2 days",
    howToReach: "Mysuru railway station; approx. 140 km from Bengaluru by expressway; nearest airport Bengaluru/Mysuru.",
    food: "Signature: Mysore masala dosa, Mysore pak|Must try: filter coffee, idli at old hotels, betel leaf after meals|Where: Devaraja Market area and old-city hotels",
    stay: "Heritage hotels near the palace|Business hotels on Sayyaji Rao Road",
    tips: "Palace illumination on Sundays & holidays evenings.|Visit Chamundi Hill at sunrise.|Devaraja Market for silk, sandalwood & spices.",
    attractions: [
      A("Mysore Palace (Amba Vilas)", "Palace", "The Wadiyar palace of stained glass, carved doors and golden halls \u2014 lit by nearly a lakh bulbs on special evenings.", "City centre", "Daytime; illumination evenings", "Entry ticket", "Mysore Palace illuminated night"),
      A("Chamundeshwari Temple, Chamundi Hill", "Temple", "The goddess temple atop Chamundi Hill with the giant Nandi and city views.", "Approx. 13 km", "Morning \u2013 evening", "Free; special darshan ticketed", "Chamundi Hill temple Mysore Nandi"),
      A("Brindavan Gardens", "Garden", "Terraced musical-fountain gardens below the KRS dam, best after dark.", "Approx. 21 km", "Daytime \u2013 evening show", "Entry ticket", "Brindavan Gardens Mysore musical fountain"),
      A("Devaraja Market", "Market", "A century-old bazaar of flowers, silk, sandalwood, spices and Mysore pak.", "City centre", "Daytime", "Free"),
      A("Mysuru Zoo", "Zoo", "One of India's oldest and best-kept zoos, opposite the palace lake.", "Approx. 3 km", "Daytime (closed Tuesdays)", "Entry ticket")
    ]
  },
  {
    state: "karnataka",
    name: "Coorg",
    slug: "coorg",
    tamilName: "\u0B95\u0BC2\u0BB0\u0BCD\u0B95\u0BCD",
    district: "Kodagu",
    category: "Hill Station",
    tagline: "Coffee country of Karnataka",
    overview: "Mist, coffee estates, waterfalls and Kodava hospitality \u2014 Coorg (Kodagu) is a green highland of pepper vines, orange groves and the Kaveri's source at Talacauvery.",
    bestTime: "October \u2013 May",
    idealDays: "2\u20133 days",
    howToReach: "Road from Bengaluru (approx. 265 km) and Mysuru (approx. 120 km); nearest airport Kannur/Mangaluru.",
    food: "Signature: pandi curry (Kodava pork), akki rotti|Must try: filter coffee from estate beans, bamboo shoot curry|Where: Madikeri town and homestay kitchens",
    stay: "Coffee-estate homestays & resorts|Town hotels in Madikeri",
    tips: "Homestay meals are the real Coorg experience.|Abbey Falls is fullest after monsoon.|Carry a light jacket year-round.",
    attractions: [
      A("Abbey Falls", "Waterfall", "A coffee-estate waterfall crashing through spice trees near Madikeri.", "Approx. 8 km", "Daytime", "Entry ticket", "Abbey Falls Coorg waterfall"),
      A("Raja's Seat", "Viewpoint", "A garden viewpoint where Kodagu kings watched sunsets over misty valleys.", "Madikeri town", "Sunrise & sunset", "Entry ticket", "Rajas Seat Madikeri Coorg sunset"),
      A("Dubare Elephant Camp", "Experience", "River-side camp to watch elephants bathe and feed, on the Kaveri banks.", "Approx. 30 km", "Morning & afternoon sessions", "Entry + activity charges", "Dubare elephant camp Coorg Kaveri"),
      A("Talacauvery", "Sacred Source", "The source of the river Kaveri on Brahmagiri hill, with a small temple and tank.", "Approx. 44 km", "Morning \u2013 evening", "Free"),
      A("Namdroling Monastery, Bylakuppe", "Monastery", "The Golden Temple of the Tibetan settlement \u2014 vast gilded statues and prayer halls.", "Approx. 35 km", "Daytime", "Free")
    ]
  },
  {
    state: "karnataka",
    name: "Bengaluru",
    slug: "bengaluru",
    tamilName: "\u0BAA\u0BC6\u0B99\u0BCD\u0B95\u0BB3\u0BC2\u0BB0\u0BC1",
    district: "Bengaluru Urban",
    category: "Metro City",
    tagline: "Garden city, tech capital",
    overview: "Parks, palaces, breweries and the best dosa breakfasts \u2014 Bengaluru mixes old garden-city charm with India's startup energy and famously pleasant weather.",
    bestTime: "Year-round; Oct \u2013 Feb best",
    idealDays: "2 days",
    howToReach: "Kempegowda International Airport, major railway stations and metro network.",
    food: "Signature: masala dosa & filter coffee at heritage darshinis|Must try: benne dosa, Mangalore buns, craft brewery food|Where: Malleswaram, Basavanagudi, Indiranagar",
    stay: "Hotels in MG Road, Indiranagar & Koramangala|Airport-side stays for early flights",
    tips: "Use the metro to skip traffic.|Lalbagh early morning is local Bengaluru at its best.|Day trips: Nandi Hills sunrise, Mysuru.",
    attractions: [
      A("Lalbagh Botanical Garden", "Garden", "A 240-acre garden from Hyder Ali's era with a glasshouse modelled on London's Crystal Palace.", "South Bengaluru", "Daytime", "Entry ticket", "Lalbagh botanical garden glasshouse Bengaluru"),
      A("Bangalore Palace", "Palace", "A Tudor-style royal palace with fortified towers, wood carvings and vintage photographs.", "Vasanth Nagar", "Daytime", "Entry ticket", "Bangalore Palace Tudor architecture"),
      A("Cubbon Park & Vidhana Soudha", "Park / Landmark", "Green lungs of the city beside the grand granite seat of Karnataka's legislature.", "City centre", "Daytime", "Free (park)", "Vidhana Soudha Bengaluru Cubbon Park"),
      A("ISKCON Temple Bengaluru", "Temple", "A hilltop Krishna temple complex with evening aarti and prasadam counters.", "Rajajinagar", "Morning & evening", "Free"),
      A("Church Street & MG Road", "City Life", "Bookstores, cafes and pubs in the city's most walkable stretch.", "City centre", "All day", "Free")
    ]
  },
  {
    state: "andhra-pradesh",
    name: "Tirupati",
    slug: "tirupati",
    tamilName: "\u0BA4\u0BBF\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BA4\u0BBF",
    district: "Tirupati",
    category: "Temple Town",
    tagline: "The hill of Lord Venkateswara",
    overview: "Tirumala, above Tirupati town, is among the world's most visited pilgrimage centres. The Venkateswara temple, its famous laddu prasadam and the seven hills draw millions every year.",
    bestTime: "September \u2013 February",
    idealDays: "2 days",
    howToReach: "Tirupati railway station and airport; buses and cabs climb to Tirumala; approx. 135 km from Chennai.",
    food: "Signature: Tirupati laddu prasadam|Must try: Andhra meals, pesarattu, filter coffee|Where: hotels near the railway station and Alipiri",
    stay: "TTD cottages & choultries in Tirumala (book online)|Hotels in Tirupati town near station",
    tips: "Book darshan tickets online well in advance (TTD portal).|Walking the Alipiri steps is a cherished vow.|Dress code applies for darshan.",
    featured: true,
    attractions: [
      A("Sri Venkateswara Temple, Tirumala", "Temple", "The hilltop temple of Lord Venkateswara, famed for its golden vimana, huge pilgrim crowds and laddu prasadam.", "Tirumala hills", "Nearly all day (darshan slots)", "Free / ticketed darshan via TTD", "Tirumala Venkateswara temple gopuram"),
      A("Sri Padmavathi Temple, Tiruchanur", "Temple", "Temple of Goddess Padmavathi, consort of Venkateswara, traditionally visited with Tirumala.", "Approx. 5 km", "Morning \u2013 evening", "Free / ticketed", "Padmavathi temple Tiruchanur Tirupati"),
      A("Kapila Theertham", "Waterfall Temple", "A Shiva temple at the foot of the hills beside a waterfall cascading from the rocks.", "Alipiri side", "Morning \u2013 evening", "Free", "Kapila Theertham waterfall Tirupati"),
      A("Talakona Waterfalls", "Waterfall", "Andhra's highest waterfall in the Sri Venkateswara National Park forest.", "Approx. 55 km", "Daytime", "Entry ticket"),
      A("Sri Venkateswara Zoological Park", "Zoo", "A large forest zoo on the Tirupati\u2013Tirumala foothills road.", "Approx. 10 km", "Daytime (closed Tuesdays)", "Entry ticket")
    ]
  },
  {
    state: "andhra-pradesh",
    name: "Visakhapatnam",
    slug: "visakhapatnam",
    tamilName: "\u0BB5\u0BBF\u0B9A\u0BBE\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BBF\u0BA9\u0BAE\u0BCD",
    district: "Visakhapatnam",
    category: "Coastal City",
    tagline: "City of destiny on the Bay of Bengal",
    overview: "Vizag pairs a working port and submarine museum with golden beaches, green hills and the scenic coastal road to Bheemili \u2014 Andhra's favourite seaside city.",
    bestTime: "October \u2013 March",
    idealDays: "2 days",
    howToReach: "Visakhapatnam airport and a major railway station on the Chennai\u2013Kolkata line.",
    food: "Signature: Andhra seafood, fish pulusu, bamboo chicken (Araku style)|Must try: beach-road corn & snacks, Andhra biryani|Where: RK Beach road and Jagadamba junction",
    stay: "Beach-road hotels with sea views|Business hotels near Dwaraka Nagar",
    tips: "RK Beach evenings are the city's living room.|Combine with Araku Valley train ride.|Kailasagiri ropeway at sunset.",
    attractions: [
      A("RK Beach & INS Kursura Submarine Museum", "Beach / Museum", "The city's main beach with a real decommissioned submarine turned museum on the shore.", "Beach road", "Museum daytime", "Museum ticket", "INS Kursura submarine museum Visakhapatnam RK Beach"),
      A("Kailasagiri Hill Park", "Viewpoint", "A hilltop park with giant Shiva\u2013Parvathi statues, ropeway and panoramic bay views.", "Approx. 8 km", "Daytime \u2013 evening", "Entry + ropeway", "Kailasagiri Visakhapatnam Shiva Parvathi statue"),
      A("Rushikonda Beach", "Beach", "A Blue Flag beach for swimming and water sports, north of the city.", "Approx. 11 km", "Daytime", "Free; activities charged", "Rushikonda Beach Visakhapatnam"),
      A("Simhachalam Temple", "Temple", "An ancient hill temple of Varaha Narasimha, blending Chalukya and Odisha architecture.", "Approx. 16 km", "Morning \u2013 evening", "Free / ticketed"),
      A("Yarada Beach & Dolphin's Nose", "Beach / Viewpoint", "A quiet cove beach below the Dolphin's Nose headland and lighthouse.", "Approx. 15 km", "Daytime", "Free")
    ]
  },
  {
    state: "andhra-pradesh",
    name: "Araku Valley",
    slug: "araku",
    tamilName: "\u0B85\u0BB0\u0B95\u0BCD\u0B95\u0BC1",
    district: "Alluri Sitharama Raju",
    category: "Hill Station",
    tagline: "Coffee hills and tribal heartland",
    overview: "A green valley of coffee plantations, waterfalls and tribal culture in the Eastern Ghats \u2014 reached by one of India's prettiest train journeys through tunnels and viaducts from Vizag.",
    bestTime: "October \u2013 March",
    idealDays: "2 days",
    howToReach: "Train from Visakhapatnam (approx. 120 km, famous ghat section) or road via Ananthagiri hills.",
    food: "Signature: bamboo chicken, Araku coffee|Must try: tribal honey, jackfruit & seasonal fruits|Where: Araku town eateries and coffee house",
    stay: "Hill resorts and cottages in Araku & Ananthagiri|APTDC-style lodges near the valley",
    tips: "Book the Vizag\u2013Araku train's vista-dome coach early.|Borra Caves en route are a must-stop.|Mornings are misty and cold in winter.",
    attractions: [
      A("Borra Caves", "Caves", "Million-year-old limestone caves with stalactites, lit walkways and a Shiva shrine inside.", "Approx. 35 km (en route)", "Daytime", "Entry ticket", "Borra Caves Araku stalactites"),
      A("Araku Coffee Plantations & Museum", "Experience", "Organic coffee estates and a museum celebrating the valley's famous brew.", "Araku town", "Daytime", "Entry ticket", "Araku valley coffee plantation"),
      A("Tribal Museum", "Museum", "Exhibits on the lifestyle, art and festivals of Eastern Ghats tribal communities, with Dhimsa dance shows.", "Araku town", "Daytime", "Entry ticket"),
      A("Katiki Waterfalls", "Waterfall", "A forest waterfall near Borra, reached by a short trek and jeep ride.", "Approx. 40 km", "Daytime", "Nominal"),
      A("Ananthagiri Hills Viewpoints", "Viewpoint", "Coffee-covered hills and valley viewpoints on the Vizag\u2013Araku road.", "En route", "Daytime", "Free")
    ]
  },
  {
    state: "gujarat",
    name: "Statue of Unity (Kevadia)",
    slug: "statue-of-unity",
    tamilName: "\u0B92\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BC8 \u0B9A\u0BBF\u0BB2\u0BC8",
    district: "Narmada",
    category: "Landmark",
    tagline: "The world's tallest statue",
    overview: "At 182 metres, the Statue of Unity honouring Sardar Vallabhbhai Patel towers over the Narmada river and Sardar Sarovar Dam, surrounded by gardens, a jungle safari and a riverfront of attractions.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Ekta Nagar railway station; approx. 90 km from Vadodara airport by road.",
    food: "Signature: Gujarati thali|Must try: thepla, dhokla, khaman at food courts|Where: Ekta Nagar food zones and hotels",
    stay: "Hotels & tent city near Ekta Nagar|Resorts along the Narmada riverfront",
    tips: "Book viewing-gallery tickets online in advance.|Closed on Mondays \u2014 plan around it.|Evening laser show on the statue is spectacular.",
    featured: true,
    attractions: [
      A("Statue of Unity Viewing Gallery", "Landmark", "Ride lifts to the chest-level gallery at 153 m for views of the dam, river and Satpura hills; museum and audio-visual gallery at the base.", "Kevadia", "Daytime (closed Mondays)", "Ticketed; book online", "Statue of Unity viewing gallery Narmada"),
      A("Valley of Flowers", "Garden", "A vast riverside flower garden with themed sections below the statue.", "Near statue", "Daytime", "With complex ticket", "Valley of Flowers Statue of Unity"),
      A("Jungle Safari", "Safari Park", "A large zoological park with lions, tigers, giraffes and exotic birds near the statue complex.", "Approx. 2 km", "Daytime", "Entry ticket", "Jungle Safari Statue of Unity animals"),
      A("Sardar Sarovar Dam Viewpoint", "Viewpoint", "View the massive dam and reservoir that the statue overlooks.", "Near statue", "Daytime", "With ticket"),
      A("Glow Garden & Laser Show", "Evening Show", "An illuminated garden and projection mapping show on the statue after dark.", "Ekta Nagar", "Evening", "Ticketed")
    ]
  },
  {
    state: "gujarat",
    name: "Somnath",
    slug: "somnath",
    tamilName: "\u0B9A\u0BCB\u0BAE\u0BCD\u0BA8\u0BBE\u0BA4\u0BCD",
    district: "Gir Somnath",
    category: "Temple Town",
    tagline: "The first Jyotirlinga by the sea",
    overview: "Somnath's grand temple stands where the waves of the Arabian Sea touch the shrine \u2014 revered as the first of the twelve Jyotirlingas, rebuilt many times through history.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Veraval railway station (approx. 7 km); Diu airport approx. 85 km; road from Rajkot and Junagadh.",
    food: "Signature: Gujarati thali, Kathiyawadi meals|Must try: thepla, chaas, temple-area sweets|Where: hotels near the temple and Veraval",
    stay: "Trust guest houses & hotels near the temple|Sea-facing stays along the promenade",
    tips: "Evening aarti and the sound-and-light show are moving.|Combine with Gir safari and Dwarka circuit.|Phones/bags not allowed inside \u2014 use lockers.",
    attractions: [
      A("Somnath Jyotirlinga Temple", "Temple", "The majestic Chalukya-style temple on the shore, with the Baan Stambh pillar pointing unobstructed towards the South Pole.", "Seashore, in town", "Early morning \u2013 night", "Free darshan", "Somnath temple sea shore Gujarat"),
      A("Somnath Beach & Promenade", "Beach", "A long seaside promenade for sunset walks beside the temple.", "In town", "All day", "Free", "Somnath beach promenade sunset"),
      A("Triveni Sangam", "Sacred Confluence", "Confluence of the Hiran, Kapila and Saraswati rivers meeting the sea near the temple.", "Approx. 1.5 km", "Daytime", "Free"),
      A("Bhalka Tirtha", "Sacred Spot", "Where Lord Krishna is believed to have been struck by the hunter's arrow, ending his earthly journey.", "Approx. 5 km", "Morning \u2013 evening", "Free"),
      A("Prabhas Patan Museum", "Museum", "Sculptures and remains from the ancient Somnath temples through the centuries.", "Approx. 1 km", "Daytime", "Entry ticket")
    ]
  },
  {
    state: "gujarat",
    name: "Dwarka",
    slug: "dwarka",
    tamilName: "\u0BA4\u0BC1\u0BB5\u0BBE\u0BB0\u0B95\u0BC8",
    district: "Devbhumi Dwarka",
    category: "Temple Town",
    tagline: "Krishna's golden city",
    overview: "One of the four Char Dham sites, Dwarka is Krishna's legendary capital on the Gomti river meeting the Arabian Sea \u2014 crowned by the towering Dwarkadhish temple.",
    bestTime: "October \u2013 March",
    idealDays: "2 days",
    howToReach: "Dwarka railway station; Jamnagar airport approx. 130 km; road circuit with Somnath (approx. 230 km).",
    food: "Signature: Gujarati thali, Kathiyawadi food|Must try: thepla, fafda-jalebi breakfasts, chaas|Where: eateries around the temple town",
    stay: "Hotels & dharamshalas near Dwarkadhish temple|Sea-facing stays on the Gomti ghat side",
    tips: "Combine Dwarka + Bet Dwarka + Nageshwar in one day.|Flag-changing ceremony at the temple is a spectacle.|Start early for Bet Dwarka boats.",
    attractions: [
      A("Dwarkadhish Temple", "Temple", "The five-storeyed Jagat Mandir of Krishna with its soaring shikhara and daily flag-changing ritual.", "In town", "Morning & evening", "Free darshan", "Dwarkadhish temple Dwarka shikhara"),
      A("Bet Dwarka Island", "Island Temple", "Krishna's island residence reached by boat, with the ancient Bet Dwarkadhish temple.", "Boat from Okha (approx. 30 km)", "Daytime boats", "Boat charges", "Bet Dwarka island temple boat"),
      A("Nageshwar Jyotirlinga Temple", "Temple", "One of the twelve Jyotirlingas, with a giant seated Shiva statue on the Dwarka\u2013Bet Dwarka road.", "Approx. 17 km", "Morning \u2013 evening", "Free", "Nageshwar Jyotirlinga temple Shiva statue Dwarka"),
      A("Gomti Ghat & Sudama Setu", "Riverfront", "Steps to the Gomti river and the pedestrian bridge to Panchkui beach for sunset.", "In town", "All day", "Bridge ticket nominal"),
      A("Rukmini Devi Temple", "Temple", "An intricately carved temple dedicated to Krishna's queen Rukmini, outside town.", "Approx. 2 km", "Morning & evening", "Free")
    ]
  },
  {
    state: "gujarat",
    name: "Rann of Kutch",
    slug: "rann-of-kutch",
    tamilName: "\u0B95\u0B9F\u0BCD\u0B9A\u0BCD \u0BB5\u0BC6\u0BB3\u0BCD\u0BB3\u0BC8 \u0BAA\u0BBE\u0BB2\u0BC8\u0BB5\u0BA9\u0BAE\u0BCD",
    district: "Kutch",
    category: "Desert",
    tagline: "The white salt desert under the moon",
    overview: "One of the world's largest salt deserts \u2014 a blinding white plain to the horizon, magical at full moon during the Rann Utsav festival of music, crafts and Kutchi hospitality.",
    bestTime: "November \u2013 February (Rann Utsav)",
    idealDays: "2\u20133 days",
    howToReach: "Bhuj airport and railway station; Dhordo tent city approx. 85 km from Bhuj by road. Permit required for the white desert.",
    food: "Signature: Kutchi dabeli, Gujarati thali|Must try: bajra rotla with garlic chutney, chaas, Kutchi sweets|Where: tent-city dining and Bhuj eateries",
    stay: "Rann Utsav tent city at Dhordo (seasonal)|Resorts & homestays in Dhordo, Hodka and Bhuj",
    tips: "Full-moon nights book out months ahead.|Carry warm clothes \u2014 desert nights are cold.|Get the BSF permit online or at checkposts.",
    featured: true,
    attractions: [
      A("White Rann at Dhordo", "Desert", "Walk the endless salt crust at sunset and under moonlight; camel carts and cultural performances during Rann Utsav.", "Dhordo", "Sunset & full-moon nights", "Permit required", "White Rann of Kutch salt desert sunset"),
      A("Kala Dungar (Black Hill)", "Viewpoint", "The highest point in Kutch with panoramic views over the white desert and the Dattatreya temple.", "Approx. 25 km from Dhordo", "Daytime", "Free / nominal", "Kala Dungar Kutch view white desert"),
      A("Hodka & Bhirandiyara Craft Villages", "Craft Village", "Meet Kutchi artisans \u2014 embroidery, leather work, lacquer and mud-mirror bhunga homes.", "Near Dhordo", "Daytime", "Free to visit"),
      A("Mandvi Beach & Vijay Vilas Palace", "Beach / Palace", "A royal beach palace and clean sandy beach on the Kutch coast.", "Approx. 60 km from Bhuj", "Daytime", "Palace entry ticket"),
      A("Aina Mahal & Prag Mahal, Bhuj", "Palace", "Mirror palace and Italian-Gothic palace in the heart of Bhuj old town.", "Bhuj", "Daytime", "Entry ticket")
    ]
  }
];
var SEED_PACKAGES = [
  {
    name: "Rameswaram Divine Island Trip",
    slug: "rameswaram-divine",
    destinations: ["rameswaram"],
    route: "Madurai \u2192 Rameswaram \u2192 Dhanushkodi",
    days: 2,
    price: 6999,
    imageKey: "rameswaram",
    featured: true,
    summary: "Theertham bath, Ramanathaswamy darshan, Pamban Bridge views, Dhanushkodi ghost town and Kalam Memorial \u2014 the complete island in two unhurried days.",
    itinerary: "Day 1: Arrive Rameswaram over Pamban Bridge, Agni Theertham & temple darshan, Kalam Memorial, sunset at Pamban viewpoint.|Day 2: Sunrise theertham bath, Dhanushkodi & Arichal Munai, Gandhamadhana Parvatham, return to Madurai.",
    inclusions: "AC cab for sightseeing|1 night hotel stay with breakfast|Temple darshan assistance|Driver & toll charges"
  },
  {
    name: "Murugan Arupadai Circuit \u2014 South",
    slug: "murugan-circuit",
    destinations: ["palani", "thiruchendur", "madurai"],
    route: "Madurai \u2192 Palani \u2192 Thiruchendur",
    days: 3,
    price: 11999,
    imageKey: "thiruchendur",
    featured: true,
    summary: "Two of Murugan's six abodes plus Meenakshi's Madurai \u2014 hill temple, seashore temple and temple city in one devotional circuit.",
    itinerary: "Day 1: Madurai Meenakshi temple & Thirumalai Nayakkar Mahal.|Day 2: Palani hill temple by winch/rope car, panchamirtham shopping.|Day 3: Thiruchendur seashore darshan & beach sunrise, return.",
    inclusions: "AC vehicle throughout|2 nights hotel stay with breakfast|Darshan guidance at each temple|All tolls & parking"
  },
  {
    name: "Kanyakumari Sunrise Special",
    slug: "kanyakumari-sunrise",
    destinations: ["kanyakumari", "thiruchendur"],
    route: "Kanyakumari \u2192 Thiruchendur",
    days: 2,
    price: 7499,
    imageKey: "kanyakumari",
    featured: false,
    summary: "Sunrise where three seas meet, ferry to Vivekananda Rock, Kumari Amman darshan and a seashore Murugan visit.",
    itinerary: "Day 1: Arrive Kanyakumari, Vivekananda Rock & Thiruvalluvar statue ferry, sunset point.|Day 2: Sunrise, Kumari Amman temple, drive to Thiruchendur darshan, return.",
    inclusions: "AC cab|1 night sea-side hotel with breakfast|Ferry ticket assistance"
  },
  {
    name: "Ooty\u2013Coorg Hills Escape",
    slug: "ooty-coorg",
    destinations: ["ooty", "coorg"],
    route: "Coimbatore \u2192 Ooty \u2192 Coorg",
    days: 5,
    price: 21999,
    imageKey: "ooty",
    featured: true,
    summary: "Toy train, tea gardens and lake mornings in Ooty, then coffee estates, waterfalls and Kodava food in Coorg.",
    itinerary: "Day 1: Coimbatore to Ooty, lake & botanical gardens.|Day 2: Toy train ride, Doddabetta & tea factory.|Day 3: Drive to Coorg via Bandipur forest.|Day 4: Abbey Falls, Raja's Seat, Dubare elephants.|Day 5: Coffee estate walk & return.",
    inclusions: "AC cab for 5 days|4 nights stay with breakfast|Toy train ticket assistance"
  },
  {
    name: "Kerala Backwater & Tea Trail",
    slug: "kerala-trail",
    destinations: ["kochi", "munnar", "alleppey"],
    route: "Kochi \u2192 Munnar \u2192 Alleppey",
    days: 5,
    price: 23999,
    imageKey: "alleppey",
    featured: true,
    summary: "Fort Kochi heritage, Munnar tea slopes and a private houseboat night on the Alleppey backwaters.",
    itinerary: "Day 1: Kochi \u2014 Chinese nets, Mattancherry, Kathakali show.|Day 2: Drive to Munnar, tea gardens & museum.|Day 3: Eravikulam park & Mattupetty lake.|Day 4: To Alleppey, board houseboat for the night.|Day 5: Disembark, Alleppey beach, return to Kochi.",
    inclusions: "AC cab|3 nights hotel + 1 night houseboat with all meals|Kathakali show tickets"
  },
  {
    name: "Hampi\u2013Mysuru Heritage Trail",
    slug: "hampi-mysuru",
    destinations: ["hampi", "mysuru", "bengaluru"],
    route: "Bengaluru \u2192 Mysuru \u2192 Hampi",
    days: 5,
    price: 20999,
    imageKey: "hampi",
    featured: false,
    summary: "Palace lights in Mysuru, then the stone empire of Hampi \u2014 chariot, musical pillars and Matanga Hill sunrise.",
    itinerary: "Day 1: Bengaluru to Mysuru, palace & Devaraja market.|Day 2: Chamundi Hill, Brindavan Gardens, overnight train/drive to Hospet.|Day 3: Hampi \u2014 Vittala temple, stone chariot, Virupaksha.|Day 4: Matanga sunrise, royal enclosure, coracle ride.|Day 5: Return to Bengaluru.",
    inclusions: "AC cab|4 nights stay with breakfast|Licensed guide in Hampi"
  },
  {
    name: "Tirupati Darshan Package",
    slug: "tirupati-darshan",
    destinations: ["tirupati"],
    route: "Chennai \u2192 Tirupati \u2192 Tirumala",
    days: 2,
    price: 6499,
    imageKey: "tirupati",
    featured: false,
    summary: "Comfortable Chennai\u2013Tirupati travel with darshan assistance, Padmavathi temple and Kapila Theertham.",
    itinerary: "Day 1: Chennai to Tirupati, Padmavathi temple & Kapila Theertham.|Day 2: Tirumala darshan (slot as booked), laddu prasadam, return to Chennai.",
    inclusions: "AC cab|1 night hotel with breakfast|Darshan booking guidance (TTD tickets at actuals)"
  },
  {
    name: "Gujarat Jyotirlinga & Statue Tour",
    slug: "gujarat-tour",
    destinations: ["dwarka", "somnath", "statue-of-unity"],
    route: "Dwarka \u2192 Somnath \u2192 Kevadia",
    days: 5,
    price: 24999,
    imageKey: "statue-of-unity",
    featured: true,
    summary: "Dwarkadhish, Nageshwar and Somnath jyotirlingas, finishing at the world's tallest statue on the Narmada.",
    itinerary: "Day 1: Arrive Dwarka, Dwarkadhish darshan & Gomti ghat.|Day 2: Bet Dwarka & Nageshwar.|Day 3: Drive to Somnath via Porbandar, evening aarti.|Day 4: Somnath darshan, drive/flight towards Kevadia.|Day 5: Statue of Unity viewing gallery & valley of flowers, return.",
    inclusions: "AC cab|4 nights stay with breakfast|Statue of Unity ticket assistance"
  },
  {
    name: "Rann Utsav White Desert Special",
    slug: "rann-utsav",
    destinations: ["rann-of-kutch"],
    route: "Bhuj \u2192 Dhordo \u2192 Kala Dungar",
    days: 3,
    price: 16999,
    imageKey: "rann-of-kutch",
    featured: false,
    summary: "Two nights by the white desert \u2014 sunset and moonrise on the salt, craft villages and Kala Dungar views.",
    itinerary: "Day 1: Bhuj to Dhordo, white Rann sunset.|Day 2: Kala Dungar, Hodka craft village, cultural evening.|Day 3: Sunrise on the Rann, return to Bhuj.",
    inclusions: "AC cab from Bhuj|2 nights tent/resort stay with meals|Rann permit assistance"
  },
  {
    name: "Madurai\u2013Kodaikanal\u2013Thanjavur Triangle",
    slug: "tn-triangle",
    destinations: ["madurai", "kodaikanal", "thanjavur"],
    route: "Madurai \u2192 Kodaikanal \u2192 Thanjavur",
    days: 5,
    price: 19999,
    imageKey: "madurai",
    featured: false,
    summary: "Meenakshi's city, Kodai's misty lake and the thousand-year-old Big Temple in one classic Tamil Nadu loop.",
    itinerary: "Day 1: Madurai Meenakshi temple & palace.|Day 2: Drive to Kodaikanal, lake & Coaker's Walk.|Day 3: Pillar Rocks, Bryant Park, chocolate shopping.|Day 4: Drive to Thanjavur, Big Temple at golden hour.|Day 5: Palace & library, return to Madurai/Trichy.",
    inclusions: "AC cab|4 nights stay with breakfast|Guide in Madurai & Thanjavur"
  }
];

// src/expand2.ts
var D = (d) => d;
var NEW_DESTINATIONS_2 = [
  D({
    state: "tamil-nadu",
    name: "Kanchipuram",
    slug: "kanchipuram",
    tamil: "\u0B95\u0BBE\u0B9E\u0BCD\u0B9A\u0BBF\u0BAA\u0BC1\u0BB0\u0BAE\u0BCD",
    district: "Kanchipuram",
    category: "Temple Town",
    tagline: "City of a thousand temples & silk sarees",
    overview: "One of the seven sacred cities of Hinduism, Kanchipuram is famed for Ekambareswarar, Kamakshi Amman and Varadaraja Perumal temples \u2014 and the world-famous Kanchipuram silk saree woven in its streets.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Approx. 75 km from Chennai by road; Kanchipuram railway station on the Chengalpattu\u2013Arakkonam line.",
    food: "Signature: Kanchipuram idli (temple-style spiced idli)|Must try: filter coffee, veg meals near the temples|Where: eateries around Gandhi Road",
    hotel: "Hotel Tamilnadu (TTDC), Kanchipuram \u2014 convenient stay near the temple circuit",
    spots: [
      "Ekambareswarar Temple|Temple|Vast Shiva temple with a 59-metre gopuram and the sacred mango tree of legend.|In town",
      "Kamakshi Amman Temple|Temple|The goddess Kamakshi's shrine, heart of Kanchipuram's Shakti worship.|In town",
      "Varadaraja Perumal Temple|Temple|Grand Vishnu temple with a 100-pillared hall of carved stone chains.|Approx. 3 km",
      "Kailasanathar Temple|Temple|The oldest temple in town, an 8th-century Pallava sandstone masterpiece.|In town",
      "Silk Saree Weaving Streets|Shopping|Watch master weavers create Kanchipuram silk sarees and buy direct.|In town",
      "Vaikunta Perumal Temple|Temple|Pallava-era Vishnu temple with lion-pillared corridors and murals.|In town"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Velankanni",
    slug: "velankanni",
    tamil: "\u0BB5\u0BC7\u0BB3\u0BBE\u0B99\u0BCD\u0B95\u0BA3\u0BCD\u0BA3\u0BBF",
    district: "Nagapattinam",
    category: "Pilgrim Coast",
    tagline: "Our Lady of Good Health by the sea",
    overview: "Velankanni's Basilica of Our Lady of Good Health draws lakhs of pilgrims of all faiths to the Bay of Bengal shore, especially for the September feast.",
    best: "September \u2013 March",
    days: "1 day",
    reach: "Velankanni railway station; approx. 12 km from Nagapattinam, 350 km from Chennai.",
    food: "Signature: coastal seafood meals|Must try: filter coffee, bakery snacks near the basilica|Where: eateries on the main road to the church",
    hotel: "Hotel Seagate, Velankanni \u2014 comfortable stay near the basilica",
    spots: [
      "Basilica of Our Lady of Good Health|Church|The white Gothic basilica, the 'Lourdes of the East', beside the sea.|In town",
      "Velankanni Beach|Beach|Pilgrim beach for sunrise walks and holy dips.|In town",
      "Morning Star Church|Church|A quiet church marking one of the apparition spots of Our Lady.|In town",
      "Nagapattinam Port & Lighthouse|Landmark|The old port town and lighthouse, 12 km north.|Approx. 12 km",
      "Sikkal Singaravelan Temple|Temple|Murugan temple near Nagapattinam, famous for Soorasamharam.|Approx. 18 km",
      "Poompuhar (Kaveripoompattinam)|Heritage|Ancient Chola port where the Kaveri meets the sea, with a Silappathikaram gallery.|Approx. 55 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Valparai",
    slug: "valparai",
    tamil: "\u0BB5\u0BBE\u0BB2\u0BCD\u0BAA\u0BBE\u0BB1\u0BC8",
    district: "Coimbatore",
    category: "Hill Station",
    tagline: "Tea estates & lion-tailed macaques",
    overview: "Valparai is a misty tea-estate hill town in the Anamalai hills \u2014 40 hairpin bends from Pollachi, waterfalls, dams and rare wildlife in the surrounding rainforest.",
    best: "October \u2013 May",
    days: "2 days",
    reach: "Approx. 105 km from Coimbatore via Pollachi and the 40-hairpin Aliyar ghat road.",
    food: "Signature: estate tea, hot bajji in the mist|Must try: meals in town hotels, fresh oranges in season|Where: Valparai town eateries",
    hotel: "Sterling Valparai \u2014 hill resort amid tea estates",
    spots: [
      "Aliyar Dam & Park|Dam|Reservoir and gardens at the foot of the ghat, first stop on the climb.|Approx. 25 km",
      "Monkey Falls|Waterfall|Roadside falls in the forest ghat, best after rains.|Approx. 30 km",
      "Balaji Temple, Karamalai Estate|Temple|A serene Venkateswara temple inside a tea estate.|Approx. 8 km",
      "Nallamudi Poonjolai Viewpoint|Viewpoint|Tea-valley panorama with mist rolling over the estates.|Approx. 15 km",
      "Sholayar Dam|Dam|One of Asia's deepest dams, in thick forest near the Kerala border.|Approx. 20 km",
      "Chinnakallar Falls|Waterfall|Rainforest falls in one of India's wettest spots, via estate roads.|Approx. 15 km",
      "Anamalai Tiger Reserve (Topslip)|Wildlife|Forest safaris and elephant camp on the Pollachi side.|Approx. 55 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Dindigul",
    slug: "dindigul",
    tamil: "\u0BA4\u0BBF\u0BA3\u0BCD\u0B9F\u0BC1\u0B95\u0BCD\u0B95\u0BB2\u0BCD",
    district: "Dindigul",
    category: "Heritage City",
    tagline: "Rock fort city, home of Dindigul biryani",
    overview: "Dindigul is crowned by its 17th-century Rock Fort and famous across Tamil Nadu for its seeraga samba biryani \u2014 a tasty gateway to Palani, Kodaikanal and Sirumalai.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Dindigul railway junction; approx. 65 km from Madurai, gateway to Palani and Kodaikanal.",
    food: "Signature: Dindigul thalappakatti-style seeraga samba biryani|Must try: filter coffee, jigarthanda|Where: biryani hotels around the bus stand",
    hotel: "Hotel Rock Fort View, Dindigul \u2014 stay facing the Rock Fort",
    spots: [
      "Dindigul Rock Fort|Fort|A fort on a 280-feet rock with temples and city views, built under Madurai Nayaks and Tipu Sultan.|In town",
      "Abirami Amman Temple|Temple|Popular goddess temple at the Rock Fort foot.|In town",
      "Sirumalai Hills|Hill Station|Quiet coffee-and-fruit hills with viewpoints, a local weekend escape.|Approx. 25 km",
      "Athoor Dam (Kamarajar Sagar)|Dam / Nature|Scenic reservoir with the Western Ghats backdrop and a Dutch-era church nearby.|Approx. 30 km",
      "Begampur Big Mosque|Heritage|A 17th-century mosque built in the Nayak era.|In town",
      "Palani Murugan Temple|Temple|Arupadai Veedu hill temple, an easy drive from Dindigul.|Approx. 55 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Erode",
    slug: "erode",
    tamil: "\u0B88\u0BB0\u0BCB\u0B9F\u0BC1",
    district: "Erode",
    category: "City",
    tagline: "Turmeric city on the Kaveri",
    overview: "Erode, the turmeric and textile city on the Kaveri, pairs Sangameswarar temple at Bhavani, the Kodumudi temple and the great Bhavanisagar Dam with famous mess meals.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Erode railway junction; approx. 100 km from Coimbatore and Salem.",
    food: "Signature: Erode mess meals, turmeric-city veg and non-veg|Must try: filter coffee, karupatti sweets|Where: mess hotels near the bus stand",
    hotel: "Hotel Atrium, Erode \u2014 comfortable city hotel near the railway station",
    spots: [
      "Sangameswarar Temple, Bhavani|Temple|Ancient Shiva temple where Kaveri, Bhavani and the mythical Amudha meet.|Approx. 15 km",
      "Bhavanisagar Dam|Dam|One of the world's largest earthen dams, with gardens and crocodile park nearby.|Approx. 35 km",
      "Kodumudi Magudeswarar Temple|Temple|Shiva, Vishnu and Brahma in one Kaveri-side temple complex.|Approx. 40 km",
      "Vellode Bird Sanctuary|Nature|Wetland sanctuary with pelicans and migratory birds in season.|Approx. 15 km",
      "Thindal Murugan Temple|Temple|Hill temple of Murugan overlooking Erode city.|Approx. 8 km",
      "Periyar Memorial House|Heritage|Birthplace-home of social reformer Periyar E. V. Ramasamy.|In town"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Krishnagiri",
    slug: "krishnagiri",
    tamil: "\u0B95\u0BBF\u0BB0\u0BC1\u0BB7\u0BCD\u0BA3\u0B95\u0BBF\u0BB0\u0BBF",
    district: "Krishnagiri",
    category: "Nature / Heritage",
    tagline: "Mango country & the great dam",
    overview: "Krishnagiri is Tamil Nadu's mango capital \u2014 the Krishnagiri Dam gardens, hill fort, KRP Dam and the road to Hogenakkal and Yelagiri make it a green weekend base.",
    best: "October \u2013 March (mangoes May\u2013June)",
    days: "1 day",
    reach: "On NH-44, approx. 90 km from Bengaluru and 215 km from Chennai.",
    food: "Signature: Krishnagiri mangoes in season|Must try: highway dhaba meals, filter coffee|Where: NH-44 eateries and town hotels",
    hotel: "Hotel Tamilnadu (TTDC), Krishnagiri \u2014 stay near the dam gardens",
    spots: [
      "Krishnagiri Dam & Gardens (KRP Dam)|Dam|Reservoir park with musical fountain and boating, the town's favourite evening spot.|Approx. 7 km",
      "Krishnagiri Hill Fort|Fort|Ancient hill fort with temples and views over mango country.|In town",
      "Rayakottai Fort|Fort|Hill fort of Tipu Sultan era with a temple and reservoir views.|Approx. 30 km",
      "Kaveripattinam Temples|Temple|Old temple town on the Thenpennai river with Chola-era shrines.|Approx. 20 km",
      "Shoolagiri Hills|Nature|Green hill drives and mango orchards towards Hosur.|Approx. 25 km",
      "Hogenakkal Falls|Waterfall|The 'Niagara of India' coracle falls, a day trip from Krishnagiri.|Approx. 90 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Salem",
    slug: "salem",
    tamil: "\u0B9A\u0BC7\u0BB2\u0BAE\u0BCD",
    district: "Salem",
    category: "City",
    tagline: "Steel city, gateway to Yercaud",
    overview: "Salem sits in a ring of hills at the foot of Yercaud \u2014 Sugavaneswarar temple, Mettur Dam and the 20-hairpin climb to the Shevaroy hills start here.",
    best: "October \u2013 March",
    days: "1 day (with Yercaud)",
    reach: "Salem railway junction and airport; approx. 340 km from Chennai, 200 km from Bengaluru.",
    food: "Signature: Salem mess meals, thattu vadai set|Must try: filter coffee, mango in season|Where: mess hotels near the old bus stand",
    hotel: "Grand Estancia, Salem \u2014 comfortable hotel on the Yercaud road side",
    spots: [
      "Sugavaneswarar Temple|Temple|Ancient Shiva temple in the heart of Salem city.|In town",
      "Mettur Dam (Stanley Reservoir)|Dam|The great Kaveri dam with park and viewpoint, lifeline of the delta.|Approx. 50 km",
      "Yercaud Hill Station|Hill Station|Lake, viewpoints and coffee hills via 20 hairpin bends.|Approx. 30 km",
      "Kottai Mariamman Temple|Temple|Famous goddess temple in the fort area of Salem.|In town",
      "1008 Lingam Temple, Ariyanoor|Temple|Unique temple with 1008 Shiva lingas in one complex.|Approx. 10 km",
      "Kurumbapatti Zoological Park|Nature|Small forest zoo on the Yercaud foothills.|Approx. 10 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Tirunelveli",
    slug: "tirunelveli",
    tamil: "\u0BA4\u0BBF\u0BB0\u0BC1\u0BA8\u0BC6\u0BB2\u0BCD\u0BB5\u0BC7\u0BB2\u0BBF",
    district: "Tirunelveli",
    category: "Heritage City",
    tagline: "Halwa city on the Thamirabarani",
    overview: "Tirunelveli is famed for Nellaiappar temple's musical pillars, Iruttukadai halwa, and as the gateway to Courtallam falls, Manjolai tea hills and the Agasthiyar falls.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Tirunelveli railway junction; approx. 150 km from Madurai, 80 km from Kanyakumari.",
    food: "Signature: Tirunelveli halwa (Iruttukadai)|Must try: sodhi meals, filter coffee|Where: halwa shops near Nellaiappar temple",
    hotel: "Hotel Tamilnadu (TTDC), Tirunelveli \u2014 convenient city stay",
    spots: [
      "Nellaiappar\u2013Kanthimathi Temple|Temple|Twin Shiva\u2013Parvathi temple famous for musical stone pillars.|In town",
      "Courtallam Falls|Waterfall|The 'Spa of South India' \u2014 herbal waterfalls in the Western Ghats foothills.|Approx. 60 km",
      "Agasthiyar Falls (Papanasam)|Waterfall|Sacred falls and Sorimuthu Ayyanar temple inside Kalakkad forest.|Approx. 50 km",
      "Manjolai Tea Hills|Hill Station|Emerald tea estates above the clouds, via Manimuthar dam.|Approx. 55 km",
      "Krishnapuram Venkatachalapathy Temple|Temple|Nayak-era temple with life-size sculpted pillars.|Approx. 12 km",
      "Tirunelveli Halwa Street|Food|The famous halwa shops around the temple \u2014 a must-taste stop.|In town"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Vellore",
    slug: "vellore",
    tamil: "\u0BB5\u0BC7\u0BB2\u0BC2\u0BB0\u0BCD",
    district: "Vellore",
    category: "Heritage City",
    tagline: "Fort city & the Golden Temple",
    overview: "Vellore pairs a grand moated fort with Jalakandeswarar temple and the dazzling Sripuram Golden Temple \u2014 a perfect Chennai\u2013Bengaluru highway stop.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Katpadi railway station; approx. 135 km from Chennai on NH-48.",
    food: "Signature: veg meals, filter coffee|Must try: biryani, bakery snacks near the fort|Where: eateries around the fort and bus stand",
    hotel: "Hotel Surabi International, Vellore \u2014 comfortable stay near the fort",
    spots: [
      "Vellore Fort|Fort|A 16th-century granite fort with a wide moat, among India's best preserved.|In town",
      "Jalakandeswarar Temple|Temple|Exquisite Vijayanagara temple inside Vellore Fort with carved kalyana mandapam.|In fort",
      "Sripuram Golden Temple|Temple|A temple covered in gold leaf set in a star-shaped landscaped park.|Approx. 8 km",
      "Government Museum, Vellore|Museum|Artefacts and sculpture inside the fort complex.|In fort",
      "Amirthi Zoological Park|Nature|Forest park and small zoo in the Javadi hills foothills.|Approx. 25 km",
      "Yelagiri Hills|Hill Station|Quiet hill station with a lake and viewpoints, a weekend drive away.|Approx. 80 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Hogenakkal",
    slug: "hogenakkal",
    tamil: "\u0B92\u0B95\u0BC7\u0BA9\u0B95\u0BCD\u0B95\u0BB2\u0BCD",
    district: "Dharmapuri",
    category: "Waterfall",
    tagline: "Niagara of India \u2014 coracle rides & falls",
    overview: "At Hogenakkal the Kaveri crashes through rocky gorges in a mist of falls \u2014 ride a round coracle boat, eat fresh river fish fry, and feel the 'smoking rocks' spray.",
    best: "July \u2013 February",
    days: "1 day",
    reach: "Approx. 45 km from Dharmapuri, 180 km from Bengaluru via Krishnagiri.",
    food: "Signature: fresh Kaveri fish fry by the falls|Must try: meals at riverside stalls|Where: fish stalls near the coracle point",
    hotel: "Hotel Tamilnadu (TTDC), Hogenakkal \u2014 stay near the falls",
    spots: [
      "Hogenakkal Main Falls|Waterfall|The Kaveri plunging through carbonatite rock gorges in multiple cascades.|In town",
      "Coracle Boat Ride|Experience|Round bamboo coracles spin through the gorge to the falls' base.|In town",
      "Hanging Bridge Viewpoint|Viewpoint|Bridge over the gorge for the classic falls panorama.|In town",
      "Melagiri Hills|Nature|Forested hills and elephant country around Hogenakkal.|Surroundings",
      "Theerthamalai Temple|Temple|Hill temple of Shiva with a sacred spring, near Harur.|Approx. 60 km",
      "Dharmapuri Town Temples|Temple|Kottai Perumal and Mallikarjuna temples in the district town.|Approx. 45 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Theni",
    slug: "theni",
    tamil: "\u0BA4\u0BC7\u0BA9\u0BBF",
    district: "Theni",
    category: "Nature",
    tagline: "Cardamom hills, dams & grape country",
    overview: "Theni district is a green valley between the Western Ghats and Madurai \u2014 Vaigai Dam, Suruli Falls, Meghamalai tea hills and Cumbum grape vineyards.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Approx. 75 km from Madurai; gateway to Munnar and Thekkady.",
    food: "Signature: Theni parotta & salna, grape juice in Cumbum|Must try: filter coffee, banana-leaf meals|Where: eateries in Theni and Cumbum",
    hotel: "Hotel Western Ghats, Theni \u2014 comfortable valley stay",
    spots: [
      "Vaigai Dam & Gardens|Dam|Reservoir gardens and boating below the Western Ghats.|Approx. 15 km",
      "Suruli Falls|Waterfall|Two-stage falls in a forested valley near Cumbum.|Approx. 55 km",
      "Meghamalai (High Wavy Mountains)|Hill Station|Tea estates and misty viewpoints above the clouds.|Approx. 55 km",
      "Cumbum Grape Vineyards|Experience|Walk through grape gardens in the Cumbum valley.|Approx. 35 km",
      "Kumbakarai Falls|Waterfall|Gentle forest falls near Periyakulam, popular for bathing.|Approx. 25 km",
      "Sothuparai Dam|Dam|Quiet reservoir in green hills near Periyakulam.|Approx. 30 km"
    ]
  }),
  D({
    state: "gujarat",
    name: "Ahmedabad",
    slug: "ahmedabad",
    tamil: "\u0B85\u0B95\u0BAE\u0BA4\u0BBE\u0BAA\u0BBE\u0BA4\u0BCD",
    district: "Ahmedabad",
    category: "Heritage City",
    tagline: "India's first UNESCO World Heritage City",
    overview: "Ahmedabad blends the Sabarmati Ashram, pol-house old city, Sidi Saiyyed jali and the Atal Bridge riverfront \u2014 Gandhi's city and Gujarat's food capital.",
    best: "November \u2013 February",
    days: "2 days",
    reach: "Ahmedabad international airport and railway station; gateway to Statue of Unity.",
    food: "Signature: Gujarati thali, dhokla, fafda-jalebi|Must try: Manek Chowk night food street|Where: old city and CG Road eateries",
    hotel: "Hyatt Regency Ahmedabad \u2014 central hotel near the riverfront",
    spots: [
      "Sabarmati Ashram|Heritage|Gandhi's home by the river, from where the Dandi March began.|Riverfront",
      "Atal Bridge & Sabarmati Riverfront|Landmark|Colourful pedestrian bridge and promenades on the Sabarmati.|Riverfront",
      "Sidi Saiyyed Mosque Jali|Heritage|The famous stone 'tree of life' lattice window, Ahmedabad's symbol.|Old city",
      "Adalaj Stepwell|Heritage|A five-storey carved stepwell of Indo-Islamic art.|Approx. 18 km",
      "Manek Chowk Night Market|Food|Jewellery market by day, legendary street-food chowk by night.|Old city",
      "Kankaria Lake|Lake|Lakefront promenade, toy train and zoo in the city.|Approx. 5 km",
      "Akshardham Gandhinagar|Temple|Grand Swaminarayan temple complex in the capital city nearby.|Approx. 30 km"
    ]
  }),
  D({
    state: "telangana",
    name: "Warangal",
    slug: "warangal",
    tamil: "\u0BB5\u0BBE\u0BB0\u0B99\u0BCD\u0B95\u0BB2\u0BCD",
    district: "Warangal",
    category: "Heritage City",
    tagline: "Kakatiya capital of stone wonders",
    overview: "Warangal was the Kakatiya capital \u2014 the Thousand Pillar Temple, Warangal Fort's great stone gateways and Ramappa Temple (UNESCO) showcase medieval Deccan art.",
    best: "October \u2013 February",
    days: "1\u20132 days",
    reach: "Warangal railway station; approx. 145 km from Hyderabad.",
    food: "Signature: Telangana meals, sarva pindi snacks|Must try: biryani, filter coffee|Where: eateries near the bus stand",
    hotel: "Hotel Ashoka, Warangal \u2014 comfortable stay near the fort area",
    spots: [
      "Thousand Pillar Temple|Temple|Star-shaped Kakatiya temple of Shiva, Vishnu and Surya in Hanamkonda.|In town",
      "Warangal Fort & Stone Gateways|Fort|Massive fort ruins with the iconic Kakatiya Kala Thoranam arches.|In town",
      "Ramappa Temple (UNESCO)|Temple|13th-century temple with floating bricks and exquisite bracket figures.|Approx. 65 km",
      "Bhadrakali Temple & Lake|Temple|Goddess Bhadrakali shrine beside a scenic lake.|In town",
      "Pakhal Lake|Lake|Forest-fringed reservoir built by Kakatiya kings.|Approx. 50 km",
      "Laknavaram Lake|Lake|Hanging bridge over island-dotted waters in the forest.|Approx. 70 km"
    ]
  }),
  D({
    state: "telangana",
    name: "Nagarjuna Sagar",
    slug: "nagarjuna-sagar",
    tamil: "\u0BA8\u0BBE\u0B95\u0BBE\u0BB0\u0BCD\u0B9C\u0BC1\u0BA9 \u0B9A\u0BBE\u0B95\u0BB0\u0BCD",
    district: "Nalgonda",
    category: "Dam / Heritage",
    tagline: "Great dam & Buddhist island museum",
    overview: "Nagarjuna Sagar's massive dam on the Krishna created one of the world's largest man-made lakes; boats ferry visitors to Nagarjunakonda island's Buddhist ruins.",
    best: "October \u2013 February",
    days: "1\u20132 days",
    reach: "Approx. 165 km from Hyderabad by road.",
    food: "Signature: Andhra-Telangana meals, river fish curry|Must try: filter coffee at dam-view eateries|Where: restaurants near the dam",
    hotel: "Haritha Vijay Vihar (Telangana Tourism), Nagarjuna Sagar \u2014 lake-view stay by the dam",
    spots: [
      "Nagarjuna Sagar Dam|Dam|One of the world's largest masonry dams, spectacular when gates open.|In town",
      "Nagarjunakonda Island Museum|Heritage|Boat ride to Buddhist stupas and a museum on the island hill.|Boat from shore",
      "Ethipothala Falls|Waterfall|Cascading falls on the Chandravanka stream near the dam.|Approx. 11 km",
      "Anupu Buddhist Site|Heritage|Reconstructed ancient Buddhist university ruins on the bank.|Approx. 10 km",
      "Srisailam Road Forest Drive|Nature|Scenic Nallamala forest road towards Srisailam temple.|Surroundings",
      "Macherla Chenna Kesava Temple|Temple|Ancient Vishnu temple in the nearby town.|Approx. 25 km"
    ]
  }),
  D({
    state: "telangana",
    name: "Yadadri",
    slug: "yadadri",
    tamil: "\u0BAF\u0BBE\u0BA4\u0BBE\u0BA4\u0BCD\u0BB0\u0BBF",
    district: "Yadadri Bhuvanagiri",
    category: "Temple Town",
    tagline: "Lakshmi Narasimha on the hill",
    overview: "Yadadri's rebuilt Lakshmi Narasimha temple in black granite is Telangana's grandest new pilgrim destination, an easy drive from Hyderabad.",
    best: "October \u2013 March",
    days: "Day trip",
    reach: "Approx. 65 km from Hyderabad; Raigiri railway station nearby.",
    food: "Signature: temple prasadam, Telangana meals|Must try: filter coffee, snacks near the hill foot|Where: eateries around the temple town",
    hotel: "Haritha Hotel (Telangana Tourism), Yadadri \u2014 stay near the temple hill",
    spots: [
      "Yadadri Lakshmi Narasimha Temple|Temple|Magnificent black-granite temple of Narasimha atop the hill.|Hilltop",
      "Surendrapuri Mythological Museum|Museum|Walk-through museum of Hindu epics and temple replicas.|Approx. 3 km",
      "Bhongir Fort|Fort|A monolithic rock fort with a palace and views, on the Hyderabad road.|Approx. 20 km",
      "Kolanu Pak Jain Temple|Temple|Ancient Jain temple with a 5-feet jade Mahavira idol.|Approx. 25 km",
      "Aleru Jain Temples|Temple|Historic Jain shrines in the nearby town.|Approx. 30 km",
      "Raigiri Hill Viewpoints|Viewpoint|Sunset views over the temple town and plains.|In town"
    ]
  }),
  D({
    state: "telangana",
    name: "Ananthagiri Hills",
    slug: "ananthagiri-hills",
    tamil: "\u0B85\u0BA9\u0BA8\u0BCD\u0BA4\u0B95\u0BBF\u0BB0\u0BBF \u0BAE\u0BB2\u0BC8",
    district: "Vikarabad",
    category: "Hill Station",
    tagline: "Hyderabad's green weekend hills",
    overview: "Ananthagiri's forested hills near Vikarabad are Hyderabad's closest hill escape \u2014 coffee plantations, the Anantha Padmanabha temple and misty viewpoints.",
    best: "July \u2013 February",
    days: "1\u20132 days",
    reach: "Approx. 90 km from Hyderabad via Vikarabad.",
    food: "Signature: coffee-estate brews, Telangana meals|Must try: pakoda and chai at viewpoints|Where: Vikarabad town eateries",
    hotel: "Haritha Resort (Telangana Tourism), Ananthagiri \u2014 forest resort in the hills",
    spots: [
      "Anantha Padmanabha Swamy Temple|Temple|Ancient Vishnu temple in the Ananthagiri forest.|In hills",
      "Coffee Plantations|Experience|Walk through coffee and pepper estates in the mist.|In hills",
      "Kotepally Reservoir|Lake|Kayaking and boating on a forest reservoir.|Approx. 15 km",
      "Bugga Ramalingeswara Temple|Temple|Shiva temple where a stream flows through the sanctum.|Approx. 10 km",
      "Vikarabad Forest Viewpoints|Viewpoint|Sunrise and sunset points over the green hills.|In hills",
      "Sarpanpally Lake|Lake|Quiet lake for picnics near Vikarabad town.|Approx. 12 km"
    ]
  })
];
var MAHARASHTRA = [
  D({
    state: "maharashtra",
    name: "Ajanta & Ellora (Aurangabad)",
    slug: "ajanta-ellora",
    tamil: "\u0B85\u0B9C\u0BA8\u0BCD\u0BA4\u0BBE \u0B8E\u0BB2\u0BCD\u0BB2\u0BCB\u0BB0\u0BBE",
    district: "Chhatrapati Sambhajinagar",
    category: "UNESCO Heritage",
    tagline: "Cave temples that stun the world",
    overview: "Ajanta's painted Buddhist caves and Ellora's rock-cut Kailasa temple are India's greatest ancient art \u2014 a UNESCO pair every traveller should see once.",
    best: "October \u2013 March",
    days: "2\u20133 days",
    reach: "Aurangabad airport and railway station; Ellora 30 km, Ajanta 105 km.",
    food: "Signature: Maharashtrian thali, paan|Must try: tahri, naan khalia at old-city eateries|Where: Aurangabad city restaurants",
    hotel: "Welcomhotel by ITC, Aurangabad \u2014 comfortable base for Ajanta\u2013Ellora",
    spots: [
      "Ellora Caves & Kailasa Temple|UNESCO Caves|The world's largest monolithic rock excavation, carved top-down.|Approx. 30 km",
      "Ajanta Caves|UNESCO Caves|2nd-century BCE Buddhist cave paintings of timeless beauty.|Approx. 105 km",
      "Grishneshwar Jyotirlinga Temple|Temple|One of the 12 Jyotirlingas, beside Ellora caves.|Approx. 31 km",
      "Daulatabad Fort|Fort|A mighty hill fort with a maze-like defence system.|Approx. 15 km",
      "Bibi Ka Maqbara|Heritage|The 'Taj of the Deccan', Aurangzeb's son's mausoleum for his mother.|In town",
      "Panchakki Water Mill|Heritage|A 17th-century water mill powered by an underground aqueduct.|In town"
    ]
  }),
  D({
    state: "maharashtra",
    name: "Lonavala",
    slug: "lonavala",
    tamil: "\u0BB2\u0BCB\u0BA9\u0BBE\u0BB5\u0BBE\u0BB2\u0BBE",
    district: "Pune",
    category: "Hill Station",
    tagline: "Monsoon waterfalls & chikki",
    overview: "Mumbai\u2013Pune's favourite weekend hill station \u2014 Tiger Point clouds, Bhushi Dam splashes, Karla caves and famous Lonavala chikki.",
    best: "June \u2013 February",
    days: "2 days",
    reach: "Lonavala railway station on Mumbai\u2013Pune line; expressway drive 80 km from Mumbai.",
    food: "Signature: Lonavala chikki, fudge|Must try: vada pav, corn pakoda at Tiger Point|Where: main market and viewpoint stalls",
    hotel: "Fariyas Resort, Lonavala \u2014 valley-view resort near the town",
    spots: [
      "Tiger Point (Tiger's Leap)|Viewpoint|Cliff viewpoint over misty valleys, magical in monsoon.|Approx. 8 km",
      "Bhushi Dam|Dam|Steps where monsoon water flows over \u2014 a beloved splash spot.|Approx. 6 km",
      "Karla & Bhaja Caves|Caves|Ancient Buddhist rock-cut chaityas near Lonavala.|Approx. 10 km",
      "Lohagad Fort|Fort|Trek to a Maratha hill fort with the 'scorpion's tail' rampart.|Approx. 12 km",
      "Pawna Lake|Lake|Camp by the reservoir with fort views at sunset.|Approx. 25 km",
      "Rajmachi Fort & Point|Fort / Viewpoint|Twin forts above the Ulhas valley, popular trek.|Approx. 15 km",
      "Lion's Point & Amby Valley Drive|Viewpoint|Scenic ghat viewpoints towards Amby Valley.|Approx. 12 km"
    ]
  }),
  D({
    state: "maharashtra",
    name: "Mahabaleshwar",
    slug: "mahabaleshwar",
    tamil: "\u0BAE\u0B95\u0BBE\u0BAA\u0BB2\u0BC7\u0BB7\u0BCD\u0BB5\u0BB0\u0BCD",
    district: "Satara",
    category: "Hill Station",
    tagline: "Strawberry capital of the Sahyadris",
    overview: "Mahabaleshwar is strawberries and cream, Venna Lake boating, Arthur's Seat cliffs and the Krishna river's source temple at old Mahabaleshwar.",
    best: "October \u2013 June",
    days: "2\u20133 days",
    reach: "Approx. 120 km from Pune, 260 km from Mumbai by ghat roads.",
    food: "Signature: strawberries with cream, corn patties|Must try: mulberry and raspberry in season, chikki|Where: Mapro Garden and market stalls",
    hotel: "Le M\xE9ridien Mahabaleshwar Resort & Spa \u2014 forest resort near Venna Lake",
    spots: [
      "Venna Lake|Lake|Boating and horse rides on the town's pretty lake.|In town",
      "Arthur's Seat & Echo Point|Viewpoint|Dramatic cliff views over the Savitri valley.|Approx. 12 km",
      "Mapro Garden, Panchgani|Experience|Strawberry farm, pizzas and fruit products on the Panchgani road.|Approx. 15 km",
      "Pratapgad Fort|Fort|Shivaji Maharaj's fort where Afzal Khan was defeated.|Approx. 24 km",
      "Old Mahabaleshwar Temples|Temple|Krishna source temple and Mahabaleshwar Shiva shrine.|Approx. 6 km",
      "Lingmala Waterfall|Waterfall|Forest waterfall best in and after monsoon.|Approx. 6 km",
      "Table Land, Panchgani|Viewpoint|One of Asia's largest volcanic plateaus with valley views.|Approx. 18 km"
    ]
  })
];
var GOA = [
  D({
    state: "goa",
    name: "Panaji (Panjim)",
    slug: "panaji",
    tamil: "\u0BAA\u0BA9\u0BBE\u0B9C\u0BBF",
    district: "North Goa",
    category: "Heritage City",
    tagline: "Goa's colourful Latin-quarter capital",
    overview: "Panaji charms with Fontainhas' Portuguese lanes, the white Immaculate Conception church steps, Mandovi river cruises and Goan-Portuguese food.",
    best: "November \u2013 February",
    days: "1\u20132 days",
    reach: "Approx. 30 km from Dabolim airport; Karmali railway station nearby.",
    food: "Signature: Goan fish curry rice, prawn balchao|Must try: bebinca, cafreal chicken, feni cocktails|Where: Fontainhas and Campal restaurants",
    hotel: "Panjim Inn, Fontainhas \u2014 heritage hotel in the Latin Quarter",
    spots: [
      "Fontainhas Latin Quarter|Heritage|Colourful Portuguese houses and art galleries in winding lanes.|In town",
      "Our Lady of the Immaculate Conception Church|Church|The white zigzag-staircase church, Panaji's postcard icon.|In town",
      "Mandovi River Sunset Cruise|Experience|Evening cruise with Goan music and dance performances.|Riverfront",
      "Miramar Beach|Beach|City beach where the Mandovi meets the sea.|Approx. 3 km",
      "Dona Paula Viewpoint|Viewpoint|Jetty viewpoint where two rivers meet the Arabian Sea.|Approx. 7 km",
      "Goa State Museum & Kala Academy|Museum|Goan history, art and culture by the riverfront.|In town",
      "Reis Magos Fort|Fort|Restored Portuguese fort across the Mandovi with river views.|Approx. 5 km"
    ]
  }),
  D({
    state: "goa",
    name: "Palolem (South Goa)",
    slug: "palolem",
    tamil: "\u0BAA\u0BBE\u0BB2\u0BCB\u0BB2\u0BC6\u0BAE\u0BCD",
    district: "South Goa",
    category: "Beach",
    tagline: "Goa's most beautiful crescent beach",
    overview: "Palolem's palm-fringed crescent is South Goa at its best \u2014 kayaking, dolphin boats, silent-disco nights and the quieter Agonda and Patnem beaches nearby.",
    best: "November \u2013 February",
    days: "2\u20133 days",
    reach: "Canacona railway station approx. 3 km; approx. 65 km from Dabolim airport.",
    food: "Signature: beach-shack seafood, wood-fired pizza|Must try: fish thali, fresh juices, banana pancakes|Where: Palolem beach shacks",
    hotel: "The Fern Gardenia Resort, Palolem \u2014 resort near Palolem beach",
    spots: [
      "Palolem Beach|Beach|The famous crescent bay for swimming, kayaking and sunset.|In town",
      "Agonda Beach|Beach|Long, quiet turtle-nesting beach north of Palolem.|Approx. 10 km",
      "Patnem Beach|Beach|Laid-back neighbouring cove with yoga cafes.|Approx. 2 km",
      "Butterfly Beach Boat Trip|Beach|Boat to a hidden cove with dolphin spotting en route.|Boat from Palolem",
      "Cotigao Wildlife Sanctuary|Nature|Forest trails and a treetop watchtower near Canacona.|Approx. 12 km",
      "Cabo de Rama Fort|Fort|Cliff fort ruins with sweeping sea views in South Goa.|Approx. 25 km",
      "Cola Beach & Lagoon|Beach|A lagoon-meets-sea beach hidden below cliffs.|Approx. 18 km"
    ]
  }),
  D({
    state: "goa",
    name: "Baga & Calangute (North Goa)",
    slug: "baga-calangute",
    tamil: "\u0BAA\u0BBE\u0B95\u0BBE \u0B95\u0BBE\u0BB2\u0B99\u0BCD\u0B95\u0BC1\u0B9F\u0BCD",
    district: "North Goa",
    category: "Beach",
    tagline: "Goa's party beach stretch",
    overview: "Baga\u2013Calangute\u2013Candolim is Goa's liveliest coast \u2014 water sports, beach shacks, Tito's Lane nightlife and flea markets, with Fort Aguada at the end.",
    best: "November \u2013 February",
    days: "2\u20133 days",
    reach: "Approx. 40 km from Dabolim airport; Thivim station approx. 20 km.",
    food: "Signature: shack seafood, Goan thali|Must try: prawn curry rice, kingfish fry, cocktails|Where: Baga and Candolim beach shacks",
    hotel: "Taj Fort Aguada Resort & Spa, Candolim \u2014 heritage resort by Fort Aguada",
    spots: [
      "Baga Beach & Tito's Lane|Beach / Nightlife|Water sports by day, famous nightlife lane by night.|In town",
      "Calangute Beach|Beach|The 'Queen of Beaches', Goa's longest and busiest stretch.|Approx. 2 km",
      "Candolim Beach|Beach|Quieter sands with the River Princess shipwreck views.|Approx. 4 km",
      "Fort Aguada & Lighthouse|Fort|17th-century Portuguese fort guarding the Mandovi mouth.|Approx. 8 km",
      "Sinquerim Beach & Water Sports|Beach|Jet-ski, parasailing and banana rides near the fort.|Approx. 7 km",
      "Arpora Saturday Night Market|Shopping|Flea market with food, music and handicrafts (seasonal).|Approx. 3 km",
      "Snow Park & Club Cabana|Experience|Indoor snow park and hilltop open-air club near Arpora.|Approx. 3 km"
    ]
  }),
  D({
    state: "goa",
    name: "Old Goa",
    slug: "old-goa",
    tamil: "\u0BAA\u0BB4\u0BC8\u0BAF \u0B95\u0BCB\u0BB5\u0BBE",
    district: "North Goa",
    category: "UNESCO Heritage",
    tagline: "Churches of the Portuguese empire",
    overview: "Old Goa's UNESCO churches \u2014 Bom Jesus with St. Francis Xavier's relics, Se Cathedral and St. Augustine's tower \u2014 recall the 'Rome of the East'.",
    best: "November \u2013 February",
    days: "Half day",
    reach: "Approx. 10 km from Panaji; Old Goa (Karmali) railway station nearby.",
    food: "Signature: Goan thali at local eateries|Must try: bebinca, sorpotel with sannas|Where: restaurants near the basilica",
    hotel: "Panjim Inn, Fontainhas \u2014 stay in Panaji, 10 km from Old Goa",
    spots: [
      "Basilica of Bom Jesus|Church / UNESCO|Holds the relics of St. Francis Xavier in a silver casket.|In town",
      "Se Cathedral|Church / UNESCO|One of Asia's largest churches, with the Golden Bell.|In town",
      "Church of St. Francis of Assisi|Church|Manueline church with carved wooden interiors and museum.|In town",
      "St. Augustine Tower Ruins|Heritage|The lone tower of a once-grand Augustinian church.|In town",
      "Museum of Christian Art|Museum|Indo-Portuguese Christian art treasures.|In town",
      "Divar Island Ferry & Villages|Island|Ferry to a sleepy island of Portuguese-era villages.|Ferry from Old Goa",
      "Chorao Island & Salim Ali Bird Sanctuary|Nature|Mangrove bird sanctuary on Chorao island.|Approx. 12 km"
    ]
  }),
  D({
    state: "goa",
    name: "Dudhsagar & Mollem",
    slug: "dudhsagar",
    tamil: "\u0BA4\u0BC2\u0BA4\u0BCD\u0B9A\u0BBE\u0B95\u0BB0\u0BCD",
    district: "South Goa",
    category: "Waterfall / Nature",
    tagline: "Sea of milk in the Western Ghats",
    overview: "Dudhsagar's four-tiered cascade crashes beside a railway bridge in the Bhagwan Mahavir sanctuary \u2014 jeep safaris, spice farms and Tambdi Surla's ancient temple complete the day.",
    best: "October \u2013 May (jeeps seasonal)",
    days: "1 day",
    reach: "Approx. 60 km from Panaji; jeeps from Kulem village, Castle Rock trains pass the falls.",
    food: "Signature: spice-farm Goan lunch|Must try: cashew feni tasting, banana-leaf meals|Where: spice plantations near Ponda",
    hotel: "Dudhsagar Spa Resort, Mollem \u2014 resort near the sanctuary gate",
    spots: [
      "Dudhsagar Waterfalls|Waterfall|310-metre four-tiered falls, best seen from the jeep viewpoint and pool.|Jeep from Kulem",
      "Bhagwan Mahavir Wildlife Sanctuary|Nature|Forest trails, deer and birdlife around Mollem.|In area",
      "Tambdi Surla Mahadev Temple|Temple|12th-century Kadamba temple hidden in the forest.|Approx. 22 km",
      "Spice Plantations, Ponda|Experience|Guided spice farm tours with Goan lunch.|Approx. 35 km",
      "Sahakari Spice Farm Elephant Bath|Experience|Elephant interactions at the spice farm (seasonal).|Approx. 35 km",
      "Devil's Canyon & River Pools|Nature|Rocky river pools near the sanctuary for a cool dip.|In area",
      "Kulem Railway View of the Falls|Viewpoint|Trains crossing the bridge before the falls \u2014 a famous photo.|Kulem"
    ]
  }),
  D({
    state: "goa",
    name: "Anjuna & Vagator",
    slug: "anjuna-vagator",
    tamil: "\u0B85\u0B9E\u0BCD\u0B9A\u0BC1\u0BA9\u0BBE \u0BB5\u0BBE\u0B95\u0BC7\u0B9F\u0BCD\u0B9F\u0BB0\u0BCD",
    district: "North Goa",
    category: "Beach",
    tagline: "Flea markets, cliffs & Chapora Fort",
    overview: "Anjuna's Wednesday flea market and Vagator's red cliffs under Chapora Fort are North Goa's bohemian side \u2014 trance parties, beach cafes and sunset points.",
    best: "November \u2013 February",
    days: "2 days",
    reach: "Approx. 45 km from Dabolim airport; Thivim station approx. 18 km.",
    food: "Signature: beach-cafe breakfasts, seafood|Must try: thali at local joints, wood-fired pizza|Where: Anjuna and Vagator cafes",
    hotel: "W Goa, Vagator \u2014 luxury resort above Vagator beach",
    spots: [
      "Anjuna Beach & Flea Market|Beach / Shopping|Rocky beach with the famous Wednesday flea market (seasonal).|In town",
      "Vagator Beach (Big & Little)|Beach|Red-cliff coves with shacks and sunset views.|Approx. 3 km",
      "Chapora Fort|Fort|The 'Dil Chahta Hai' fort with views over Vagator and Morjim.|Approx. 4 km",
      "Ozran Beach|Beach|Quiet cove below the Vagator cliffs.|Approx. 3 km",
      "Morjim Beach|Beach|Olive ridley turtle beach with Russian cafes.|Approx. 8 km",
      "Ashwem & Mandrem Beaches|Beach|Serene north-Goa sands with boutique stays.|Approx. 12 km",
      "Hilltop & Curlies Nightlife|Nightlife|Legendary Anjuna party venues (seasonal).|Anjuna"
    ]
  }),
  D({
    state: "goa",
    name: "Colva & Benaulim",
    slug: "colva",
    tamil: "\u0B95\u0BCA\u0BB2\u0BCD\u0BB5\u0BBE",
    district: "South Goa",
    category: "Beach",
    tagline: "South Goa's classic family beaches",
    overview: "Colva and Benaulim offer long white sands, beach shacks and water sports near Margao \u2014 South Goa's easy family base with churches and spice farms inland.",
    best: "November \u2013 February",
    days: "2 days",
    reach: "Margao railway station approx. 6 km; Dabolim airport approx. 25 km.",
    food: "Signature: Goan fish thali, prawn curry|Must try: bebinca, cafreal, beach-shack grills|Where: Colva and Benaulim shacks",
    hotel: "Kenilworth Resort & Spa, Utorda \u2014 beach resort near Colva",
    spots: [
      "Colva Beach|Beach|Long white-sand beach with shacks and water sports.|In town",
      "Benaulim Beach|Beach|Quieter fishing-village beach south of Colva.|Approx. 3 km",
      "Our Lady of Mercy Church, Colva|Church|Famous church housing the Menino Jesus statue.|In town",
      "Margao Municipal Market|Shopping|Goan spices, cashews, sausages and local produce.|Approx. 6 km",
      "Sernabatim & Varca Beaches|Beach|Resort-lined calm beaches for long walks.|Approx. 5\u20138 km",
      "Betul Lighthouse & River Mouth|Viewpoint|Where the Sal river meets the sea, with fishing boats.|Approx. 18 km",
      "Chandor Heritage Houses|Heritage|Portuguese-era mansion tours in Chandor village.|Approx. 15 km"
    ]
  }),
  D({
    state: "goa",
    name: "Arambol & North Goa Villages",
    slug: "arambol",
    tamil: "\u0B85\u0BB0\u0BAE\u0BCD\u0BAA\u0BCB\u0BB2\u0BCD",
    district: "North Goa",
    category: "Beach",
    tagline: "Bohemian beach, sweet-water lake",
    overview: "Arambol is Goa's free-spirit north \u2014 drum circles at sunset, a sweet-water lake behind the beach, paragliding cliffs and the quiet Querim and Keri beaches beyond.",
    best: "November \u2013 February",
    days: "2 days",
    reach: "Approx. 55 km from Dabolim airport; Pernem station approx. 18 km.",
    food: "Signature: beach-cafe world food, seafood|Must try: smoothie bowls, thali at local joints|Where: Arambol beach road cafes",
    hotel: "DoubleTree by Hilton Goa, Arpora \u2014 resort base for north Goa beaches",
    spots: [
      "Arambol Beach & Sunset Drum Circle|Beach|Bohemian beach famous for sunset gatherings.|In town",
      "Sweet Water Lake, Arambol|Lake|A freshwater lake steps from the sea, with mud-bath banks.|Approx. 1 km",
      "Paragliding at Arambol Cliff|Adventure|Tandem flights over the coast in season.|In town",
      "Querim (Keri) Beach & Terekhol Fort|Beach / Fort|Goa's northernmost beach and a fort-turned-heritage-hotel.|Approx. 8 km",
      "Kalacha Beach|Beach|Hidden cove beyond the Arambol cliffs.|Approx. 2 km",
      "Siolim & Chapora River Villages|Village|Portuguese houses and riverfront churches inland.|Approx. 12 km",
      "Mapusa Friday Market|Shopping|North Goa's big weekly market for spices and produce.|Approx. 18 km"
    ]
  })
];
var RAJASTHAN = [
  D({
    state: "rajasthan",
    name: "Jaisalmer",
    slug: "jaisalmer",
    tamil: "\u0B9C\u0BC6\u0BAF\u0BCD\u0B9A\u0BB2\u0BCD\u0BAE\u0BC7\u0BB0\u0BCD",
    district: "Jaisalmer",
    category: "Heritage / Desert",
    tagline: "The Golden City in the Thar",
    overview: "Jaisalmer's living sandstone fort rises from the Thar desert \u2014 havelis, Jain temples, camel safaris and a night under stars at Sam sand dunes.",
    best: "October \u2013 March",
    days: "2\u20133 days",
    reach: "Jaisalmer airport (seasonal) and railway station; approx. 575 km from Jaipur.",
    food: "Signature: dal baati, ker sangri, laal maas|Must try: rooftop dinners facing the fort|Where: fort-view restaurants in town",
    hotel: "Suryagarh, Jaisalmer \u2014 palace-style luxury hotel in the desert",
    spots: [
      "Jaisalmer Fort (Sonar Quila)|Fort / UNESCO|A living fort of homes, temples and shops in golden sandstone.|In town",
      "Patwon Ki Haveli|Heritage|Intricately carved merchant havelis in the old city.|In town",
      "Sam Sand Dunes Camel Safari|Desert|Sunset camel ride and desert camp night with folk music.|Approx. 40 km",
      "Gadisar Lake|Lake|Historic reservoir with shrines and boating at dawn.|In town",
      "Jain Temples inside the Fort|Temple|12th-century carved Jain temples within the fort.|In fort",
      "Kuldhara Abandoned Village|Heritage|The mysterious deserted Paliwal village in the desert.|Approx. 18 km",
      "Tanot Mata Temple & Longewala|Temple / War Memorial|Border temple and 1971 battle memorial near Pakistan border.|Approx. 120 km"
    ]
  }),
  D({
    state: "rajasthan",
    name: "Jodhpur",
    slug: "jodhpur",
    tamil: "\u0B9C\u0BCB\u0BA4\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD",
    district: "Jodhpur",
    category: "Heritage City",
    tagline: "The Blue City under Mehrangarh",
    overview: "Mehrangarh Fort towers over Jodhpur's blue old city \u2014 clock-tower bazaars, Umaid Bhawan Palace and the best mirchi vada in Rajasthan.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Jodhpur airport and railway station; approx. 340 km from Jaipur.",
    food: "Signature: mirchi vada, pyaaz kachori, makhaniya lassi|Must try: laal maas, ghewar|Where: Sardar Market and old-city eateries",
    hotel: "RAAS Jodhpur \u2014 boutique hotel at the foot of Mehrangarh Fort",
    spots: [
      "Mehrangarh Fort|Fort|One of India's grandest forts, with palaces and a superb museum.|In town",
      "Blue City Old Town Walk|Heritage|Indigo lanes of Brahmapuri below the fort.|In town",
      "Jaswant Thada|Heritage|White-marble cenotaph by a lake near the fort.|Approx. 1 km",
      "Umaid Bhawan Palace|Palace|Art-deco palace, part royal home, part luxury hotel and museum.|Approx. 4 km",
      "Sardar Market & Clock Tower|Shopping|Spices, textiles and street food in the old bazaar.|In town",
      "Mandore Gardens|Heritage|Cenotaphs and temples in gardens north of the city.|Approx. 9 km",
      "Bishnoi Village Safari|Experience|Jeep safari to Bishnoi villages and blackbuck country.|Approx. 25 km"
    ]
  }),
  D({
    state: "rajasthan",
    name: "Pushkar",
    slug: "pushkar",
    tamil: "\u0BAA\u0BC1\u0BB7\u0BCD\u0B95\u0BB0\u0BCD",
    district: "Ajmer",
    category: "Temple Town",
    tagline: "Brahma temple & the sacred lake",
    overview: "Pushkar wraps around a sacred lake of 52 ghats with the world's most famous Brahma temple, rooftop cafes and the great November camel fair.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Ajmer railway station approx. 15 km; approx. 145 km from Jaipur.",
    food: "Signature: rooftop cafe thalis, malpua|Must try: falafel, lassi, rose products|Where: lake-view cafes in the bazaar",
    hotel: "Ananta Spa & Resorts, Pushkar \u2014 resort in the Aravalli foothills",
    spots: [
      "Brahma Temple, Pushkar|Temple|The rare temple dedicated to Lord Brahma beside the lake.|In town",
      "Pushkar Lake & 52 Ghats|Sacred Lake|Evening aarti and holy dips around the sacred lake.|In town",
      "Savitri Temple Ropeway|Temple / Viewpoint|Hilltop temple with views over lake and desert.|Approx. 2 km",
      "Pushkar Camel Fair Grounds|Festival|The world-famous November fair of camels and culture.|In town",
      "Ajmer Sharif Dargah|Shrine|Sufi saint Khwaja Moinuddin Chishti's dargah in Ajmer.|Approx. 15 km",
      "Ana Sagar Lake, Ajmer|Lake|Lakeside pavilions and sunset views in Ajmer.|Approx. 16 km",
      "Pushkar Bazaar|Shopping|Silver jewellery, textiles and rose attar in the main bazaar.|In town"
    ]
  })
];
var DELHI = [
  D({
    state: "delhi",
    name: "Old Delhi",
    slug: "old-delhi",
    tamil: "\u0BAA\u0BB4\u0BC8\u0BAF \u0B9F\u0BC6\u0BB2\u0BCD\u0BB2\u0BBF",
    district: "Central Delhi",
    category: "Heritage / Food",
    tagline: "Mughal lanes & legendary food",
    overview: "Shahjahanabad's lanes hold Jama Masjid, Chandni Chowk's food legends, spice markets and havelis \u2014 Delhi at its most delicious and historic.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Chandni Chowk and Jama Masjid metro stations.",
    food: "Signature: parathas, kebabs, jalebi, chaat|Must try: Karim's kebabs, Old Famous Jalebi Wala|Where: Chandni Chowk lanes",
    hotel: "Haveli Dharampura, Old Delhi \u2014 heritage haveli hotel in Chandni Chowk",
    spots: [
      "Jama Masjid|Mosque|India's grand Mughal mosque with minaret views over Old Delhi.|In town",
      "Chandni Chowk Food Walk|Food|Parathe Wali Gali, kebabs, chaat and sweets in historic lanes.|In town",
      "Red Fort (Lal Qila)|Fort / UNESCO|Mughal imperial fort beside Chandni Chowk.|In town",
      "Khari Baoli Spice Market|Shopping|Asia's largest spice market, a sensory overload.|In town",
      "Gurudwara Sis Ganj Sahib|Temple|Sikh shrine marking Guru Tegh Bahadur's martyrdom site.|Chandni Chowk",
      "Raj Ghat|Memorial|Mahatma Gandhi's samadhi on the Yamuna bank.|Approx. 3 km",
      "Feroz Shah Kotla Fort|Fort|14th-century fort with an Ashokan pillar.|Approx. 3 km"
    ]
  }),
  D({
    state: "delhi",
    name: "South Delhi (Qutub & Hauz Khas)",
    slug: "south-delhi",
    tamil: "\u0BA4\u0BC6\u0BB1\u0BCD\u0B95\u0BC1 \u0B9F\u0BC6\u0BB2\u0BCD\u0BB2\u0BBF",
    district: "South Delhi",
    category: "Heritage City",
    tagline: "Minarets, tombs & cafe villages",
    overview: "South Delhi layers the Qutub Minar complex, Humayun's Tomb gardens, Lotus Temple and Hauz Khas village cafes over a thousand years of history.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Qutub Minar, Hauz Khas and Kalkaji Mandir metro stations.",
    food: "Signature: Hauz Khas cafe food, kebabs|Must try: Khan Market bakeries, south-Indian at Saravanaa Bhavan|Where: Hauz Khas Village, Khan Market",
    hotel: "The Lodhi, New Delhi \u2014 luxury hotel near Lodhi Gardens",
    spots: [
      "Qutub Minar Complex|UNESCO Heritage|The 73-metre minaret, Iron Pillar and Quwwat-ul-Islam mosque.|Mehrauli",
      "Humayun's Tomb|UNESCO Heritage|Garden tomb that inspired the Taj Mahal.|Nizamuddin",
      "Lotus Temple|Temple|Bahai house of worship shaped like a lotus flower.|Kalkaji",
      "Hauz Khas Village & Lake|Heritage / Cafes|Medieval reservoir, madrasa ruins and cafe lanes.|Hauz Khas",
      "Lodhi Gardens|Gardens|15th-century tombs in Delhi's loveliest park.|Lodhi Road",
      "Mehrauli Archaeological Park|Heritage|Tombs and stepwells beside the Qutub complex.|Mehrauli",
      "Khan Market|Shopping|Delhi's poshest market for books, food and fashion.|Near India Gate"
    ]
  }),
  D({
    state: "delhi",
    name: "New Delhi (India Gate & Museums)",
    slug: "new-delhi",
    tamil: "\u0BAA\u0BC1\u0BA4\u0BC1 \u0B9F\u0BC6\u0BB2\u0BCD\u0BB2\u0BBF",
    district: "New Delhi",
    category: "Metro City",
    tagline: "Capital avenues & national museums",
    overview: "Lutyens' Delhi \u2014 India Gate, Kartavya Path, Rashtrapati Bhavan, Connaught Place and the National Museum \u2014 is the ceremonial heart of India.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Rajiv Chowk and Central Secretariat metro stations.",
    food: "Signature: Connaught Place restaurants, chaat|Must try: butter chicken, kulfi, bakery at Wenger's|Where: Connaught Place, Bengali Market",
    hotel: "The Imperial, New Delhi \u2014 heritage hotel on Janpath",
    spots: [
      "India Gate & Kartavya Path|Landmark|War memorial and grand avenue, best at dusk.|Central Delhi",
      "Rashtrapati Bhavan & Amrit Udyan|Landmark|Presidential palace and Mughal-style gardens (seasonal entry).|Raisina Hill",
      "Connaught Place|Shopping|Colonial colonnaded market of shops and restaurants.|Central Delhi",
      "National Museum|Museum|5,000 years of Indian art and artefacts.|Janpath",
      "Gurudwara Bangla Sahib|Temple|Golden-domed Sikh temple with a serene sarovar.|Near CP",
      "Agrasen Ki Baoli|Heritage|A hauntingly beautiful medieval stepwell near CP.|Hailey Road",
      "National War Memorial & Museum|Memorial|Memorial complex beside India Gate lawns.|Kartavya Path"
    ]
  }),
  D({
    state: "delhi",
    name: "East Delhi (Akshardham & Yamuna)",
    slug: "east-delhi",
    tamil: "\u0B95\u0BBF\u0BB4\u0B95\u0BCD\u0B95\u0BC1 \u0B9F\u0BC6\u0BB2\u0BCD\u0BB2\u0BBF",
    district: "East Delhi",
    category: "Temple / City",
    tagline: "Akshardham's carved wonder",
    overview: "East Delhi is home to Swaminarayan Akshardham's breathtaking carved temple, the Yamuna riverfront and the crafts bazaars of Dilli Haat INA nearby.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Akshardham metro station on the Blue Line.",
    food: "Signature: Akshardham food court satvik meals|Must try: regional thalis at Dilli Haat|Where: Akshardham complex, INA",
    hotel: "The Leela Ambience Convention Hotel, East Delhi \u2014 luxury hotel near Akshardham",
    spots: [
      "Swaminarayan Akshardham Temple|Temple|Pink-stone carved temple with exhibitions and musical fountain show.|In town",
      "Akshardham Water Show (Sahaj Anand)|Show|Evening fountain and light show on Vedic themes.|In complex",
      "Yamuna Riverfront & Boat Club|Riverfront|Boating and riverside walks near Wazirabad.|Approx. 10 km",
      "Dilli Haat INA|Shopping / Food|Crafts and food stalls from every Indian state.|Approx. 12 km",
      "Purana Qila (Old Fort)|Fort|Mughal-era fort with a lake and light show near Pragati Maidan.|Approx. 6 km",
      "National Zoological Park|Nature|Delhi zoo beside Purana Qila.|Approx. 7 km",
      "Crafts Museum, Pragati Maidan|Museum|Village-craft complex of Indian handicrafts.|Approx. 6 km"
    ]
  })
];
var UP = [
  D({
    state: "uttar-pradesh",
    name: "Mathura\u2013Vrindavan",
    slug: "mathura-vrindavan",
    tamil: "\u0BAE\u0BA4\u0BC1\u0BB0\u0BBE \u0BAA\u0BBF\u0BB0\u0BC1\u0BA8\u0BCD\u0BA4\u0BBE\u0BB5\u0BA9\u0BAE\u0BCD",
    district: "Mathura",
    category: "Temple City",
    tagline: "Krishna's birthplace & childhood lanes",
    overview: "Mathura is Krishna's birthplace and Vrindavan his childhood playground \u2014 Prem Mandir's glow, Banke Bihari darshan and Yamuna ghats fill the Braj circuit.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Mathura railway junction; approx. 160 km from Delhi via Yamuna Expressway.",
    food: "Signature: Mathura peda, kachori-sabzi|Must try: lassi, bedai breakfast, chaat|Where: old-city lanes near the temples",
    hotel: "Nidhivan Sarovar Portico, Vrindavan \u2014 comfortable stay near Prem Mandir",
    spots: [
      "Shri Krishna Janmabhoomi, Mathura|Temple|Krishna's birthplace temple complex beside the Yamuna.|Mathura",
      "Prem Mandir, Vrindavan|Temple|White-marble temple glowing with coloured lights at night.|Vrindavan",
      "Banke Bihari Temple|Temple|Vrindavan's most beloved Krishna shrine with curtain darshan.|Vrindavan",
      "Vishram Ghat, Mathura|Sacred Ghat|Yamuna ghat for evening aarti and boat rides.|Mathura",
      "Govardhan Hill Parikrama|Pilgrimage|The sacred hill Krishna lifted, circled by devotees.|Approx. 25 km",
      "Barsana & Nandgaon|Temple Town|Radha's and Nanda's villages, famous for Lathmar Holi.|Approx. 45 km",
      "ISKCON Krishna Balaram Mandir|Temple|International Krishna temple with kirtans in Vrindavan.|Vrindavan"
    ]
  }),
  D({
    state: "uttar-pradesh",
    name: "Ayodhya",
    slug: "ayodhya",
    tamil: "\u0B85\u0BAF\u0BCB\u0BA4\u0BCD\u0BA4\u0BBF",
    district: "Ayodhya",
    category: "Temple City",
    tagline: "Ram Janmabhoomi on the Sarayu",
    overview: "Ayodhya, Lord Ram's birthplace on the Sarayu river, now centres on the grand Ram Mandir with Hanuman Garhi, Kanak Bhawan and the Saryu aarti ghats.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Ayodhya airport and railway station; approx. 135 km from Lucknow.",
    food: "Signature: satvik thali, kachori-jalebi|Must try: lassi, peda prasadam|Where: eateries near Hanuman Garhi",
    hotel: "Hotel Ramayana, Ayodhya \u2014 comfortable stay near the Ram Mandir",
    spots: [
      "Shri Ram Janmabhoomi Mandir|Temple|The grand Ram temple at his birthplace, centre of Ayodhya.|In town",
      "Hanuman Garhi|Temple|Hilltop Hanuman temple traditionally visited before Ram darshan.|In town",
      "Kanak Bhawan|Temple|Palace-temple of Ram and Sita with golden idols.|In town",
      "Saryu River Ghats & Aarti|Sacred Ghat|Evening aarti and holy dips on the Sarayu.|Riverfront",
      "Ram Ki Paidi|Ghat|Series of bathing ghats along the Sarayu, lit during Deepotsav.|Riverfront",
      "Dashrath Mahal|Temple|King Dashrath's palace-temple in the old city.|In town",
      "Guptar Ghat|Sacred Ghat|Where Ram is believed to have taken jal samadhi.|Approx. 8 km"
    ]
  }),
  D({
    state: "uttar-pradesh",
    name: "Prayagraj",
    slug: "prayagraj",
    tamil: "\u0BAA\u0BBF\u0BB0\u0BAF\u0BBE\u0B95\u0BCD\u0BB0\u0BBE\u0B9C\u0BCD",
    district: "Prayagraj",
    category: "Temple City",
    tagline: "Triveni Sangam & the Kumbh Mela",
    overview: "Prayagraj is where Ganga, Yamuna and the mythical Saraswati meet \u2014 the Triveni Sangam, Kumbh Mela grounds, Anand Bhavan and Allahabad Fort.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Prayagraj airport and railway junction; approx. 200 km from Varanasi.",
    food: "Signature: kachori-sabzi, chaat, lassi|Must try: guava (Allahabadi amrood), sweets|Where: Civil Lines and old-city eateries",
    hotel: "Hotel Kanha Shyam, Prayagraj \u2014 central Civil Lines hotel",
    spots: [
      "Triveni Sangam|Sacred Confluence|Boat to the meeting point of Ganga, Yamuna and Saraswati.|Riverfront",
      "Kumbh Mela Grounds & Ghats|Pilgrimage|Vast ghats hosting the world's largest gathering.|Riverfront",
      "Anand Bhavan|Heritage|Nehru family home turned museum of the freedom movement.|In town",
      "Allahabad Fort & Akshayavat|Fort|Akbar's fort at the Sangam with the immortal banyan tree.|Riverfront",
      "Bade Hanuman Ji Temple|Temple|Unique reclining Hanuman idol near the Sangam.|Riverfront",
      "Khusro Bagh|Heritage|Mughal garden tombs in the old city.|In town",
      "Alfred Park (Chandra Shekhar Azad Park)|Park|Historic park where Azad attained martyrdom.|In town"
    ]
  })
];
var UTTARAKHAND = [
  D({
    state: "uttarakhand",
    name: "Nainital",
    slug: "nainital",
    tamil: "\u0BA8\u0BC8\u0BA9\u0BBF\u0B9F\u0BBE\u0BB2\u0BCD",
    district: "Nainital",
    category: "Hill Station",
    tagline: "Lake district queen of Kumaon",
    overview: "Nainital wraps around its emerald kidney-shaped lake \u2014 boating on Mall Road, Naina Devi temple, ropeway views and the lake circuit of Bhimtal and Sattal.",
    best: "March \u2013 June, Sep \u2013 Nov",
    days: "2\u20133 days",
    reach: "Kathgodam railway station approx. 35 km; Pantnagar airport approx. 65 km.",
    food: "Signature: Kumaoni thali, momos, bakery bakes|Must try: bal mithai sweets, cafe breakfasts|Where: Mall Road eateries",
    hotel: "The Naini Retreat, Nainital \u2014 heritage hotel above the lake",
    spots: [
      "Naini Lake Boating|Lake|Row and paddle boats on the famous lake below Mall Road.|In town",
      "Naina Devi Temple|Temple|Shakti Peetha goddess temple on the lake's north shore.|In town",
      "Snow View Ropeway|Viewpoint|Cable car to Himalayan views of Nanda Devi range.|In town",
      "Bhimtal, Sattal & Naukuchiatal|Lake|The quieter lake circuit east of Nainital.|Approx. 22\u201326 km",
      "Tiffin Top (Dorothy's Seat)|Viewpoint|Pine-clad viewpoint over lake and town.|Approx. 4 km",
      "Eco Cave Gardens|Nature|Interconnected caves named after animals.|In town",
      "Kainchi Dham|Temple|Neem Karoli Baba's ashram temple on the Almora road.|Approx. 17 km"
    ]
  }),
  D({
    state: "uttarakhand",
    name: "Mussoorie",
    slug: "mussoorie",
    tamil: "\u0BAE\u0BC1\u0B9A\u0BCB\u0BB0\u0BBF",
    district: "Dehradun",
    category: "Hill Station",
    tagline: "Queen of the Hills above Dehradun",
    overview: "Mussoorie's Mall Road, Kempty Falls and Gun Hill ropeway look over the Doon valley \u2014 Ruskin Bond country and a classic summer escape.",
    best: "March \u2013 June, Sep \u2013 Nov",
    days: "2\u20133 days",
    reach: "Approx. 35 km from Dehradun railway station and airport.",
    food: "Signature: cafe bakes, momos, Garhwali thali|Must try: Landour bakery treats, corn at viewpoints|Where: Mall Road and Landour cafes",
    hotel: "JW Marriott Mussoorie Walnut Grove Resort \u2014 luxury resort in the hills",
    spots: [
      "Mall Road & Library Chowk|Promenade|The classic hill-station stroll with shops and cafes.|In town",
      "Kempty Falls|Waterfall|Tiered falls with bathing pools on the Yamuna road.|Approx. 15 km",
      "Gun Hill Ropeway|Viewpoint|Cable car to the second-highest peak views.|In town",
      "Camel's Back Road|Nature|Quiet sunset walk shaped like a camel's hump.|In town",
      "Landour & Lal Tibba|Viewpoint|Colonial cantonment lanes and Mussoorie's highest point.|Approx. 6 km",
      "Company Garden|Gardens|Manicured gardens with boating and food stalls.|Approx. 3 km",
      "Dhanaulti Eco Park|Nature|Deodar forests and viewpoints towards Tehri.|Approx. 24 km"
    ]
  }),
  D({
    state: "uttarakhand",
    name: "Kedarnath",
    slug: "kedarnath",
    tamil: "\u0B95\u0BC7\u0BA4\u0BBE\u0BB0\u0BCD\u0BA8\u0BBE\u0BA4\u0BCD",
    district: "Rudraprayag",
    category: "Temple Town",
    tagline: "Jyotirlinga in the high Himalayas",
    overview: "Kedarnath's stone Jyotirlinga temple stands at 3,583 metres below snow peaks \u2014 reached by a 16-km trek from Gaurikund or by helicopter, open May to October/November.",
    best: "May \u2013 June, Sep \u2013 Oct",
    days: "2\u20133 days",
    reach: "Trek from Gaurikund (16 km) or helicopter from Phata/Sersi; base towns Rudraprayag and Sonprayag.",
    food: "Signature: satvik meals, Maggi and chai on the trek|Must try: local rajma, hot soups at dhabas|Where: Gaurikund and Kedarnath eateries",
    hotel: "GMVN Tourist Rest House, Kedarnath \u2014 government stay near the temple (book early)",
    spots: [
      "Kedarnath Jyotirlinga Temple|Temple|Ancient stone temple of Shiva amid Himalayan peaks.|In town",
      "Bhairavnath Temple|Temple|Guardian deity shrine above Kedarnath town.|Approx. 1 km",
      "Adi Shankaracharya Samadhi|Heritage|Samadhi of Adi Shankaracharya behind the temple.|Behind temple",
      "Vasuki Tal|Lake|High-altitude glacial lake trek above Kedarnath.|Approx. 8 km trek",
      "Gaurikund Hot Springs|Sacred Spring|Hot spring and Gauri temple at the trek start.|Approx. 16 km",
      "Triyuginarayan Temple|Temple|Where Shiva married Parvati, with an eternal flame.|Approx. 25 km from Sonprayag",
      "Sonprayag & Mandakini Confluence|Nature|River confluence town on the Kedarnath route.|Base town"
    ]
  })
];
var HIMACHAL = [
  D({
    state: "himachal-pradesh",
    name: "Shimla",
    slug: "shimla",
    tamil: "\u0B9A\u0BBF\u0BAE\u0BCD\u0BB2\u0BBE",
    district: "Shimla",
    category: "Hill Station",
    tagline: "Colonial summer capital & toy train",
    overview: "Shimla's Ridge, Mall Road, Christ Church and UNESCO toy train recall the British summer capital \u2014 with Kufri snow points and Jakhoo temple above.",
    best: "March \u2013 June, Dec \u2013 Feb for snow",
    days: "2\u20133 days",
    reach: "Kalka\u2013Shimla toy train (UNESCO); Chandigarh airport approx. 115 km.",
    food: "Signature: Himachali thali, momos, bakery bakes|Must try: siddu, cafe breakfasts on Mall Road|Where: Mall Road eateries",
    hotel: "Wildflower Hall, Shimla \u2014 luxury Oberoi resort in cedar forests",
    spots: [
      "The Ridge & Christ Church|Landmark|Shimla's promenade and yellow neo-Gothic church.|In town",
      "Mall Road & Scandal Point|Promenade|Shops, cafes and colonial buildings.|In town",
      "Kalka\u2013Shimla Toy Train|UNESCO Ride|Narrow-gauge railway through 102 tunnels.|Shimla station",
      "Jakhoo Temple & Hanuman Statue|Temple|Hilltop temple with a giant Hanuman statue.|Approx. 2 km",
      "Kufri Snow Point|Snow / Adventure|Skiing and yak rides in winter snow.|Approx. 16 km",
      "Viceregal Lodge (IIAS)|Heritage|Grand British-era lodge with gardens.|Approx. 4 km",
      "Green Valley & Fagu|Viewpoint|Cedar valley viewpoints on the Narkanda road.|Approx. 10\u201320 km"
    ]
  }),
  D({
    state: "himachal-pradesh",
    name: "Dharamshala & McLeod Ganj",
    slug: "dharamshala",
    tamil: "\u0BA4\u0BB0\u0BCD\u0BAE\u0B9A\u0BBE\u0BB2\u0BBE",
    district: "Kangra",
    category: "Hill Station",
    tagline: "Dalai Lama's home under the Dhauladhars",
    overview: "McLeod Ganj is the Dalai Lama's exile home \u2014 Tibetan monasteries, Bhagsu waterfall, Triund trek and the world's most scenic cricket stadium below.",
    best: "March \u2013 June, Sep \u2013 Nov",
    days: "2\u20133 days",
    reach: "Kangra (Gaggal) airport approx. 15 km; Pathankot railhead approx. 85 km.",
    food: "Signature: Tibetan momos, thukpa, cafe bakes|Must try: butter tea, Israeli cafe food|Where: McLeod Ganj cafes",
    hotel: "Hyatt Regency Dharamshala Resort \u2014 luxury resort in the Dhauladhar foothills",
    spots: [
      "Tsuglagkhang Complex (Dalai Lama Temple)|Monastery|The Dalai Lama's temple and Tibet museum.|McLeod Ganj",
      "Bhagsunath Temple & Waterfall|Temple / Waterfall|Ancient Shiva temple and falls above McLeod Ganj.|Approx. 2 km",
      "Triund Trek|Trek|Popular ridge trek with Dhauladhar snow views.|Trail from McLeod Ganj",
      "HPCA Cricket Stadium, Dharamshala|Landmark|One of the world's most beautiful cricket grounds.|Approx. 8 km",
      "Norbulingka Institute|Culture|Tibetan arts institute with gardens and workshops.|Approx. 12 km",
      "Dal Lake, Naddi|Lake|Small deodar-ringed lake near McLeod Ganj.|Approx. 3 km",
      "Kangra Fort & Masroor Temples|Fort / Heritage|Ancient fort and rock-cut temples in Kangra valley.|Approx. 25\u201340 km"
    ]
  }),
  D({
    state: "himachal-pradesh",
    name: "Dalhousie & Khajjiar",
    slug: "dalhousie",
    tamil: "\u0B9F\u0BB2\u0BCD\u0BB9\u0BB5\u0BC1\u0B9A\u0BBF",
    district: "Chamba",
    category: "Hill Station",
    tagline: "Pine hills & mini Switzerland",
    overview: "Dalhousie's colonial churches and pine walks pair with Khajjiar's meadow-lake 'mini Switzerland' and the Ravi river town of Chamba.",
    best: "March \u2013 June, Sep \u2013 Nov",
    days: "2\u20133 days",
    reach: "Pathankot railway station approx. 85 km; Gaggal airport approx. 110 km.",
    food: "Signature: Himachali thali, momos, cafe food|Must try: chana madra, bakery treats|Where: Gandhi Chowk eateries",
    hotel: "Grand View Hotel, Dalhousie \u2014 heritage hotel near Gandhi Chowk",
    spots: [
      "Khajjiar Meadow & Lake|Nature|Saucer-shaped meadow with a lake, called mini Switzerland.|Approx. 24 km",
      "St. John's Church & Gandhi Chowk|Heritage|Colonial church and the town's main square.|In town",
      "Panchpula Waterfall|Waterfall|Streams and memorial in pine forest.|Approx. 3 km",
      "Dainkund Peak|Viewpoint|Highest point near Dalhousie with Pholani Devi temple.|Approx. 10 km",
      "Satdhara Falls|Waterfall|Seven springs said to have medicinal mica water.|Approx. 2 km",
      "Chamba Town & Laxmi Narayan Temple|Heritage|Ancient temple town on the Ravi river.|Approx. 55 km",
      "Kalatop Wildlife Sanctuary|Nature|Deodar forest trails and viewpoints.|Approx. 12 km"
    ]
  }),
  D({
    state: "himachal-pradesh",
    name: "Spiti Valley (Kaza)",
    slug: "spiti-valley",
    tamil: "\u0BB8\u0BCD\u0BAA\u0BBF\u0BA4\u0BBF \u0BAA\u0BB3\u0BCD\u0BB3\u0BA4\u0BCD\u0BA4\u0BBE\u0B95\u0BCD\u0B95\u0BC1",
    district: "Lahaul & Spiti",
    category: "High Altitude",
    tagline: "Cold desert monasteries & starry skies",
    overview: "Spiti is a high-altitude cold desert of white monasteries, fossil villages and turquoise rivers \u2014 Key Monastery, Chandratal lake and the world's highest post office at Hikkim.",
    best: "May \u2013 October",
    days: "4\u20135 days",
    reach: "Road from Manali via Atal Tunnel\u2013Kunzum La or from Shimla via Kinnaur; acclimatise well.",
    food: "Signature: thukpa, momos, seabuckthorn juice|Must try: local barley dishes, cafe food in Kaza|Where: Kaza cafes and homestays",
    hotel: "Hotel Deyzor, Kaza \u2014 cosy traveller hotel in Kaza town",
    spots: [
      "Key Monastery|Monastery|Spiti's largest monastery, a white pyramid above the river.|Approx. 14 km",
      "Chandratal Lake|Lake|Crescent moon lake at 4,250 m with camping under stars.|Approx. 90 km",
      "Hikkim Post Office & Langza Buddha|Village|World's highest post office and giant Buddha statue village.|Approx. 15\u201318 km",
      "Komic Village|Village|One of the world's highest motorable villages with a monastery.|Approx. 20 km",
      "Pin Valley National Park|Nature|Snow leopard country and Mud village trails.|Approx. 50 km",
      "Dhankar Monastery & Lake|Monastery|Cliff-edge monastery above the Spiti\u2013Pin confluence.|Approx. 35 km",
      "Tabo Monastery|Monastery|1,000-year-old 'Ajanta of the Himalayas' murals.|Approx. 48 km"
    ]
  })
];
var PUNJAB = [
  D({
    state: "punjab",
    name: "Patiala",
    slug: "patiala",
    tamil: "\u0BAA\u0BBE\u0B9F\u0BCD\u0B9F\u0BBF\u0BAF\u0BBE\u0BB2\u0BBE",
    district: "Patiala",
    category: "Heritage City",
    tagline: "Royal city of the Patiala peg",
    overview: "Patiala's Qila Mubarak, Sheesh Mahal and Baradari gardens recall the great Sikh princely state \u2014 with famous juttis, parandas and hearty food.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Patiala railway station; approx. 70 km from Chandigarh.",
    food: "Signature: Patiala chicken, lassi, kulcha|Must try: jalebi, Punjabi thali|Where: old-city eateries near Qila Mubarak",
    hotel: "Hotel Harbans Residency, Patiala \u2014 comfortable city hotel",
    spots: [
      "Qila Mubarak Complex|Fort|The royal fort-palace of Patiala's maharajas.|In town",
      "Sheesh Mahal & Old Moti Bagh Palace|Palace|Mirror palace and museum of royal artefacts.|In town",
      "Baradari Gardens|Gardens|Colonial-era gardens with the Rajindra Kothi.|In town",
      "Gurudwara Dukh Niwaran Sahib|Temple|Sikh shrine by a sacred sarovar.|In town",
      "Patiala Jutti & Paranda Bazaars|Shopping|Famous embroidered juttis and hair ornaments.|Old city",
      "Kali Devi Temple|Temple|Historic goddess temple of the Patiala royals.|In town",
      "Bahadurgarh Fort|Fort|Massive fort on the Patiala\u2013Chandigarh road.|Approx. 8 km"
    ]
  }),
  D({
    state: "punjab",
    name: "Anandpur Sahib",
    slug: "anandpur-sahib",
    tamil: "\u0B86\u0BA9\u0BA8\u0BCD\u0BA4\u0BAA\u0BC2\u0BB0\u0BCD \u0B9A\u0BBE\u0BB9\u0BBF\u0BAA\u0BCD",
    district: "Rupnagar",
    category: "Temple Town",
    tagline: "Birthplace of the Khalsa",
    overview: "Anandpur Sahib is where Guru Gobind Singh founded the Khalsa in 1699 \u2014 Takht Sri Kesgarh Sahib, the Virasat-e-Khalsa museum and Hola Mohalla festival.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Anandpur Sahib railway station; approx. 80 km from Chandigarh.",
    food: "Signature: langar meal, Punjabi thali|Must try: lassi, jalebi near the takht|Where: eateries around the gurudwara",
    hotel: "Hotel Virasat, Anandpur Sahib \u2014 stay near the Takht and museum",
    spots: [
      "Takht Sri Kesgarh Sahib|Temple|One of the five Takhts, where the Khalsa was founded.|In town",
      "Virasat-e-Khalsa Museum|Museum|Stunning museum of Sikh history and Punjab heritage.|In town",
      "Gurudwara Sisganj Sahib|Temple|Shrine marking where Guru Tegh Bahadur's head was brought.|In town",
      "Hola Mohalla Festival Grounds|Festival|Martial-arts festival held every March.|In town",
      "Naina Devi Temple, Bilaspur|Temple|Hilltop Shakti Peetha across the Himachal border.|Approx. 30 km",
      "Bhakra Dam & Gobind Sagar Lake|Dam|One of India's highest dams, a scenic drive away.|Approx. 35 km",
      "Ropar (Rupnagar) Wetland & Museum|Nature|Indus Valley site and wetland on the Sutlej.|Approx. 40 km"
    ]
  }),
  D({
    state: "punjab",
    name: "Ludhiana",
    slug: "ludhiana",
    tamil: "\u0BB2\u0BC2\u0BA4\u0BBF\u0BAF\u0BBE\u0BA9\u0BBE",
    district: "Ludhiana",
    category: "City",
    tagline: "Manchester of India, food capital",
    overview: "Ludhiana is Punjab's industrial and food heart \u2014 PAU museum, Hardy World, hosiery markets and legendary Punjabi dhabas on the GT Road.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Ludhiana railway junction on the Delhi\u2013Amritsar line.",
    food: "Signature: butter chicken, kulcha, lassi|Must try: dhaba thalis on GT Road|Where: Ghumar Mandi and Model Town eateries",
    hotel: "Hyatt Regency Ludhiana \u2014 luxury hotel on the Ferozepur road",
    spots: [
      "Punjab Agricultural University Museum|Museum|Rural Punjab heritage museum and campus gardens.|In town",
      "Hardy World Amusement Park|Experience|Water and amusement park for families.|Approx. 8 km",
      "Gurudwara Nanaksar Jagraon|Temple|Serene Sikh shrine near Ludhiana.|Approx. 35 km",
      "Lodhi Fort Ruins|Fort|500-year-old fort remains by the Sutlej.|In town",
      "Chaura Bazaar & Hosiery Markets|Shopping|Wholesale woollens and garments at factory prices.|Old city",
      "Sutlej Riverfront & Tiger Safari|Nature|Zoo and river views at the city edge.|Approx. 6 km",
      "Phillaur Fort & Police Academy Museum|Heritage|Maharaja Ranjit Singh-era fort on the Sutlej.|Approx. 15 km"
    ]
  }),
  D({
    state: "punjab",
    name: "Bathinda",
    slug: "bathinda",
    tamil: "\u0BAA\u0BA4\u0BBF\u0BA3\u0BCD\u0B9F\u0BBE",
    district: "Bathinda",
    category: "Heritage City",
    tagline: "Qila Mubarak & lake city of Malwa",
    overview: "Bathinda, one of Punjab's oldest cities, holds the Qila Mubarak fort where Razia Sultan was imprisoned, a rose garden and lakes in the Malwa heartland.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Bathinda railway junction; approx. 220 km from Chandigarh.",
    food: "Signature: Malwa thali, lassi, kulcha|Must try: jalebi, Punjabi sweets|Where: eateries near the fort and bus stand",
    hotel: "Hotel Bahia Fort, Bathinda \u2014 stay near Qila Mubarak",
    spots: [
      "Qila Mubarak, Bathinda|Fort|Ancient fort linked to Razia Sultan and Guru Gobind Singh.|In town",
      "Rose Garden & Musical Fountain|Gardens|City garden with evening fountain shows.|In town",
      "Bathinda Lakes & Boating|Lake|Thermal-plant lakes with boating and promenades.|In town",
      "Takht Sri Damdama Sahib, Talwandi Sabo|Temple|One of the five Takhts, where Guru Gobind Singh stayed.|Approx. 30 km",
      "Gurudwara Haji Rattan|Shrine|Historic shrine visited by Guru Nanak.|In town",
      "Maiser Khana Temple|Temple|Popular goddess temple in Bathinda district.|Approx. 25 km",
      "Chetak Park & Zoological Garden|Nature|Family park and small zoo in the city.|In town"
    ]
  })
];
var BENGAL = [
  D({
    state: "west-bengal",
    name: "Sundarbans",
    slug: "sundarbans",
    tamil: "\u0B9A\u0BC1\u0BA8\u0BCD\u0BA4\u0BB0\u0BB5\u0BA9\u0BAE\u0BCD",
    district: "South 24 Parganas",
    category: "Wildlife",
    tagline: "Mangrove kingdom of the Bengal tiger",
    overview: "The Sundarbans is the world's largest mangrove forest \u2014 boat safaris through tidal creeks in search of swimming Bengal tigers, crocodiles and dolphins.",
    best: "November \u2013 February",
    days: "2 days",
    reach: "Approx. 100 km from Kolkata to Godkhali jetty, then boat to Sajnekhali/Pakhiralay.",
    food: "Signature: Bengali fish curry rice on the boat|Must try: crab curry, mishti doi|Where: resort and boat kitchens",
    hotel: "Sundarban Tiger Roar Resort, Dayapur \u2014 eco-resort by the forest",
    spots: [
      "Boat Safari, Sajnekhali Watchtower|Wildlife|Creek safari with watchtowers for tiger and deer sightings.|By boat",
      "Sudhanyakhali Watchtower|Wildlife|Freshwater pond where tigers and deer come to drink.|By boat",
      "Dobanki Canopy Walk|Nature|Elevated walkway through mangrove forest.|By boat",
      "Pakhiralay Village & Birding|Village|Island village life and birdwatching trails.|In area",
      "Netidhopani Watchtower|Wildlife|Remote watchtower in tiger territory (permit routes).|By boat",
      "Bonbibi Temple & Village Culture|Culture|Forest-goddess worship of Sundarbans islanders.|In villages",
      "Hamilton Bungalow, Gosaba|Heritage|Colonial-era bungalow of the Gosaba cooperative experiment.|Approx. by boat"
    ]
  }),
  D({
    state: "west-bengal",
    name: "Shantiniketan",
    slug: "shantiniketan",
    tamil: "\u0B9A\u0BBE\u0BA8\u0BCD\u0BA4\u0BBF\u0BA8\u0BBF\u0B95\u0BC7\u0BA4\u0BA9\u0BCD",
    district: "Birbhum",
    category: "Heritage",
    tagline: "Tagore's open-air university town",
    overview: "Rabindranath Tagore's Shantiniketan is art under trees \u2014 Visva-Bharati campus, Sonajhuri haat crafts, Baul singers and the red-soil Khoai.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Bolpur railway station; approx. 160 km from Kolkata.",
    food: "Signature: Bengali thali, mishti doi|Must try: cafe food near Sonajhuri, pitha in winter|Where: Bolpur and Shantiniketan eateries",
    hotel: "The Mark & Meadows, Shantiniketan \u2014 resort near Sonajhuri forest",
    spots: [
      "Visva-Bharati Campus & Kala Bhavana|Heritage|Tagore's university with open-air classes and art buildings.|In town",
      "Rabindra Bhavana Museum|Museum|Tagore's homes, manuscripts and Nobel replica.|In town",
      "Sonajhuri Haat (Saturday Market)|Shopping|Handicrafts, sarees and Baul music under sal trees.|Approx. 3 km",
      "Khoai & Kopai River|Nature|Red-soil ravines and the Kopai river of Tagore's poems.|Approx. 3 km",
      "Ballavpur Wildlife Sanctuary|Nature|Deer park in sal forest near Shantiniketan.|Approx. 3 km",
      "Kankalitala Shakti Peetha|Temple|One of the 51 Shakti Peethas on the Kopai bank.|Approx. 9 km",
      "Amar Kutir Craft Centre|Shopping|Leather goods, batik and handloom by local artisans.|Approx. 5 km"
    ]
  }),
  D({
    state: "west-bengal",
    name: "Digha & Mandarmani",
    slug: "digha",
    tamil: "\u0BA4\u0BBF\u0B95\u0BBE",
    district: "Purba Medinipur",
    category: "Beach",
    tagline: "Bengal's favourite sea beach",
    overview: "Digha and Mandarmani are West Bengal's beach weekend \u2014 long drives on the sand, seafood shacks, sunrise over the Bay of Bengal and Tajpur's red crabs.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Digha railway station; approx. 185 km from Kolkata.",
    food: "Signature: sea-fish curry rice, crab masala|Must try: fried pomfret, mishti doi|Where: beachfront shacks in New Digha",
    hotel: "Hotel Sea Hawk, Digha \u2014 beachfront hotel in New Digha",
    spots: [
      "New Digha Beach|Beach|Wide sandy beach with shacks and sunrise views.|In town",
      "Mandarmani Beach Drive|Beach|One of India's longest motorable beaches at low tide.|Approx. 20 km",
      "Tajpur Red Crab Beach|Beach|Quiet beach famous for red ghost crabs.|Approx. 15 km",
      "Old Digha & Marine Aquarium|Beach / Museum|Rocky shore and regional marine aquarium centre.|In town",
      "Udaipur Beach (Odisha border)|Beach|Secluded beach where Bengal meets Odisha.|Approx. 3 km",
      "Shankarpur Fishing Harbour|Harbour|Colourful fishing boats and fresh catch auctions.|Approx. 14 km",
      "Chandaneswar Shiva Temple|Temple|Popular Shiva temple near the Odisha border.|Approx. 8 km"
    ]
  })
];
var ODISHA = [
  D({
    state: "odisha",
    name: "Bhubaneswar",
    slug: "bhubaneswar",
    tamil: "\u0BAA\u0BC1\u0BB5\u0BA9\u0BC7\u0BB8\u0BCD\u0BB5\u0BB0\u0BCD",
    district: "Khordha",
    category: "Temple City",
    tagline: "Temple city of India",
    overview: "Bhubaneswar layers Lingaraj temple's towering shikhara, Udayagiri Jain caves, Dhauli peace pagoda and Nandankanan zoo \u2014 Odisha's capital of temples.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Bhubaneswar airport and railway station; Puri 60 km, Konark 65 km.",
    food: "Signature: Odia thali, dalma, chhena poda|Must try: dahi bara aloo dum, rasagola|Where: old-town and Saheed Nagar eateries",
    hotel: "Mayfair Lagoon, Bhubaneswar \u2014 luxury resort hotel in the city",
    spots: [
      "Lingaraj Temple|Temple|The great Shiva temple, masterpiece of Kalinga architecture.|Old town",
      "Udayagiri & Khandagiri Caves|Caves|Jain rock-cut caves of King Kharavela's era.|Approx. 8 km",
      "Dhauli Shanti Stupa|Heritage|Peace pagoda where Ashoka turned to Buddhism after Kalinga war.|Approx. 8 km",
      "Nandankanan Zoological Park|Nature|White tiger safari and botanical gardens.|Approx. 15 km",
      "Mukteshwar & Rajarani Temples|Temple|Jewel-like carved temples of the old city.|Old town",
      "Odisha State Museum & Tribal Museum|Museum|Tribal art, palm-leaf manuscripts and heritage.|In town",
      "Ekamra Haat|Shopping|Handicrafts market for Odisha handloom and crafts.|In town"
    ]
  }),
  D({
    state: "odisha",
    name: "Chilika Lake",
    slug: "chilika",
    tamil: "\u0B9A\u0BBF\u0BB2\u0BBF\u0B95\u0BBE \u0B8F\u0BB0\u0BBF",
    district: "Puri / Khordha / Ganjam",
    category: "Nature",
    tagline: "Asia's largest brackish lagoon & dolphins",
    overview: "Chilika is a vast lagoon of flamingos, Irrawaddy dolphins at Satapada, Kalijai island temple and fishing villages \u2014 best by boat at dawn.",
    best: "November \u2013 February",
    days: "1\u20132 days",
    reach: "Satapada approx. 50 km from Puri; Balugaon station for Barkul side.",
    food: "Signature: Chilika crab and prawn curry|Must try: fish thali at Satapada|Where: OTDC Panthanivas and local eateries",
    hotel: "OTDC Panthanivas, Satapada \u2014 lakeside stay by the dolphin point",
    spots: [
      "Irrawaddy Dolphin Boat Ride, Satapada|Wildlife|Boat safari to spot rare Irrawaddy dolphins.|Satapada",
      "Kalijai Island Temple|Temple|Island goddess temple reached by boat.|By boat",
      "Nalabana Bird Sanctuary|Nature|Flamingos and migratory birds on the lagoon islands (seasonal).|By boat",
      "Sea Mouth & Rajhans Island|Nature|Where Chilika meets the Bay of Bengal.|By boat",
      "Mangalajodi Wetlands|Nature|Community-run birding hotspot on the north shore.|Approx. 60 km",
      "Barkul & Rambha Boating|Lake|Quieter southern lagoon resorts and islands.|Approx. 80\u2013100 km",
      "Fishing Villages of Chilika|Village|See lagoon fishing life and prawn culture.|Surroundings"
    ]
  }),
  D({
    state: "odisha",
    name: "Konark",
    slug: "konark",
    tamil: "\u0B95\u0BCB\u0BA9\u0BBE\u0BB0\u0BCD\u0B95\u0BCD",
    district: "Puri",
    category: "UNESCO Heritage",
    tagline: "The Sun Temple chariot of stone",
    overview: "Konark's 13th-century Sun Temple is a colossal stone chariot with carved wheels \u2014 paired with Chandrabhaga beach and the Puri marine drive.",
    best: "October \u2013 March",
    days: "Day trip",
    reach: "Approx. 35 km from Puri, 65 km from Bhubaneswar on the marine drive.",
    food: "Signature: Odia thali, seafood at Chandrabhaga|Must try: chhena poda, coconut water|Where: eateries near the temple",
    hotel: "Lotus Eco Resort, Konark \u2014 eco-resort near Chandrabhaga beach",
    spots: [
      "Konark Sun Temple|UNESCO Heritage|The chariot-shaped temple with 24 carved stone wheels.|In town",
      "Chandrabhaga Beach|Beach|Blue Flag beach for sunrise near Konark.|Approx. 3 km",
      "Konark Museum (ASI)|Museum|Sculptures and fragments of the Sun Temple.|In town",
      "Ramachandi Temple & River Mouth|Temple|Goddess temple where Kushabhadra meets the sea.|Approx. 8 km",
      "Kuruma Buddhist Site|Heritage|Ancient Buddhist remains near Konark.|Approx. 8 km",
      "Puri Marine Drive|Scenic Drive|Coastal road from Konark to Puri through casuarina forests.|35 km drive",
      "Astaranga Beach|Beach|Quiet beach famous for colourful sunsets.|Approx. 25 km"
    ]
  }),
  D({
    state: "odisha",
    name: "Gopalpur-on-Sea",
    slug: "gopalpur",
    tamil: "\u0B95\u0BCB\u0BAA\u0BBE\u0BB2\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD",
    district: "Ganjam",
    category: "Beach",
    tagline: "Quiet colonial beach of Odisha",
    overview: "Gopalpur is a serene old port beach \u2014 lighthouse views, fishing boats, Tampara lake and the silk city of Berhampur nearby.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Berhampur railway station approx. 16 km; Bhubaneswar approx. 170 km.",
    food: "Signature: seafood thali, Odia meals|Must try: crab curry, chhena poda|Where: beachfront eateries",
    hotel: "Mayfair Palm Beach Resort, Gopalpur \u2014 heritage beach resort",
    spots: [
      "Gopalpur Beach & Lighthouse|Beach|Calm beach with a climbable lighthouse for sea views.|In town",
      "Tampara Lake|Lake|Freshwater lake for boating near Chatrapur.|Approx. 25 km",
      "Berhampur Silk & Markets|Shopping|Famous Berhampuri silk sarees and street food.|Approx. 16 km",
      "Tara Tarini Temple|Temple|Hilltop Shakti Peetha above the Rushikulya river.|Approx. 30 km",
      "Rushikulya Olive Ridley Beach|Nature|Mass turtle nesting beach (seasonal, guided).|Approx. 20 km",
      "Old Port Ruins & Jetty|Heritage|Remains of the colonial trading port.|In town",
      "Potagarh Fort Ruins|Heritage|18th-century fort remains near the coast.|Approx. 5 km"
    ]
  })
];
var MP = [
  D({
    state: "madhya-pradesh",
    name: "Khajuraho",
    slug: "khajuraho",
    tamil: "\u0B95\u0B9C\u0BC1\u0BB0\u0BBE\u0BB9\u0BCB",
    district: "Chhatarpur",
    category: "UNESCO Heritage",
    tagline: "Temples of stone poetry",
    overview: "Khajuraho's Chandela temples are world-famous for their sculpted walls \u2014 Lakshmana and Kandariya Mahadev temples, Jain shrines and the Raneh Falls canyon.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Khajuraho airport and railway station; approx. 175 km from Jhansi.",
    food: "Signature: Bundelkhandi thali|Must try: rooftop dinners facing the temples|Where: restaurants near the Western Group",
    hotel: "The Lalit Temple View, Khajuraho \u2014 luxury hotel facing the temples",
    spots: [
      "Western Group of Temples|UNESCO Heritage|Lakshmana, Kandariya Mahadev and Vishvanatha temples.|In town",
      "Eastern Group & Jain Temples|UNESCO Heritage|Parsvanatha and Adinatha Jain temples with fine sculpture.|Approx. 2 km",
      "Light & Sound Show|Show|Evening show narrating the Chandela story at the temples.|Western Group",
      "Raneh Falls & Ken Gharial Sanctuary|Nature|Canyon falls and gharial crocodiles on the Ken river.|Approx. 20 km",
      "Panna National Park|Wildlife|Tiger safari in the Vindhyan forests.|Approx. 45 km",
      "Dhubela Museum & Palace|Museum|Bundela heritage museum by a lake.|Approx. 60 km",
      "Old Khajuraho Village Walk|Village|Village life, pottery and local temples.|In town"
    ]
  }),
  D({
    state: "madhya-pradesh",
    name: "Indore",
    slug: "indore",
    tamil: "\u0B87\u0BA8\u0BCD\u0BA4\u0BC2\u0BB0\u0BCD",
    district: "Indore",
    category: "City / Food",
    tagline: "India's cleanest city & street-food capital",
    overview: "Indore is famous for Sarafa Bazaar's night food street, Rajwada palace, Lal Bagh and being India's cleanest city \u2014 gateway to Maheshwar and Mandu.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Indore airport and railway station; Ujjain 55 km.",
    food: "Signature: poha-jalebi, bhutte ka kees, garadu|Must try: Sarafa Bazaar night food, khopra patties|Where: Sarafa and Chappan Dukan",
    hotel: "Sayaji Hotel, Indore \u2014 luxury hotel near Vijay Nagar",
    spots: [
      "Sarafa Bazaar Night Food Street|Food|Jewellery market that becomes a food paradise at night.|Old city",
      "Rajwada Palace|Heritage|Holkar palace in the heart of the old city.|Old city",
      "Lal Bagh Palace|Palace|Grand Holkar palace with European interiors.|Approx. 4 km",
      "Chappan Dukan|Food|56-shop food street of Indore favourites.|New Palasia",
      "Khajrana Ganesh Temple|Temple|Popular Ganesh temple of the Holkar era.|Approx. 6 km",
      "Maheshwar (Ahilya Fort & Ghats)|Heritage|Ahilyabai's capital on the Narmada with fort and ghats.|Approx. 95 km",
      "Mandu Fort City|Heritage|Afghan-era fort city of palaces and the Jahaz Mahal.|Approx. 95 km"
    ]
  }),
  D({
    state: "madhya-pradesh",
    name: "Pachmarhi",
    slug: "pachmarhi",
    tamil: "\u0BAA\u0B9A\u0BCD\u0BAE\u0BBE\u0BB0\u0BBF",
    district: "Narmadapuram",
    category: "Hill Station",
    tagline: "Queen of the Satpuras",
    overview: "Pachmarhi is Madhya Pradesh's only hill station \u2014 Bee Falls, Dhoopgarh sunset, Pandav caves and Satpura forest trails in a biosphere reserve.",
    best: "October \u2013 June",
    days: "2\u20133 days",
    reach: "Pipariya railway station approx. 55 km; Bhopal approx. 200 km.",
    food: "Signature: MP thali, corn and chai at viewpoints|Must try: local bakery, forest honey|Where: town eateries",
    hotel: "Hotel Highlands (MP Tourism), Pachmarhi \u2014 hill resort in town",
    spots: [
      "Bee Falls (Jamuna Prapat)|Waterfall|Forest waterfall with a natural bathing pool.|Approx. 3 km",
      "Dhoopgarh Sunset Point|Viewpoint|Highest point of the Satpuras for sunset views.|Approx. 10 km",
      "Pandav Caves|Caves|Ancient rock-cut caves linked to the Mahabharata.|In town",
      "Jata Shankar Caves|Caves|Sacred cave shrine with rock formations like Shiva's locks.|Approx. 2 km",
      "Priyadarshini Point (Forsyth Point)|Viewpoint|Valley viewpoint where Pachmarhi was discovered.|Approx. 3 km",
      "Handi Khoh & Duchess Falls|Nature|Deep gorge and hidden forest falls (guided).|Approx. 4\u20138 km",
      "Satpura National Park Safari|Wildlife|Boat and jeep safaris from Madhai gate.|Approx. 90 km"
    ]
  }),
  D({
    state: "madhya-pradesh",
    name: "Jabalpur & Bhedaghat",
    slug: "jabalpur",
    tamil: "\u0B9C\u0BAA\u0BB2\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD",
    district: "Jabalpur",
    category: "Nature / City",
    tagline: "Marble Rocks & Dhuandhar Falls",
    overview: "Jabalpur's Bhedaghat is a marble gorge on the Narmada \u2014 boat rides between white cliffs, Dhuandhar's roaring falls and Chausath Yogini temple above.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Jabalpur airport and railway junction; Bhedaghat approx. 25 km.",
    food: "Signature: MP thali, khoya jalebi|Must try: chaat at Sadar Bazaar|Where: city eateries",
    hotel: "Vijan Mahal, Jabalpur \u2014 luxury hotel in the city",
    spots: [
      "Marble Rocks Boat Ride, Bhedaghat|Nature|Boat between towering white marble cliffs on the Narmada.|Approx. 25 km",
      "Dhuandhar Waterfall|Waterfall|The Narmada plunging in a mist of spray at Bhedaghat.|Approx. 25 km",
      "Chausath Yogini Temple|Temple|Circular hilltop temple of 64 yoginis above the gorge.|Bhedaghat",
      "Balancing Rock & Madan Mahal Fort|Heritage|Gravity-defying rock and Gond fort in Jabalpur.|In town",
      "Rani Durgavati Museum|Museum|Tribal and Gond heritage museum.|In town",
      "Bargi Dam & Cruise|Dam|Narmada reservoir cruise near Jabalpur.|Approx. 40 km",
      "Kanha National Park Gateway|Wildlife|Tiger reserve trips from Jabalpur side.|Approx. 165 km"
    ]
  })
];
var JK = [
  D({
    state: "jammu-kashmir",
    name: "Gulmarg",
    slug: "gulmarg",
    tamil: "\u0B95\u0BC1\u0BB2\u0BCD\u0BAE\u0BBE\u0BB0\u0BCD\u0B95\u0BCD",
    district: "Baramulla",
    category: "Hill / Snow",
    tagline: "Meadow of flowers & gondola to the clouds",
    overview: "Gulmarg is Kashmir's snow capital \u2014 the two-phase Gondola to Apharwat peak, skiing meadows, pine forests and summer flower carpets.",
    best: "Dec \u2013 Mar for snow, Apr \u2013 Jun for meadows",
    days: "1\u20132 days",
    reach: "Approx. 50 km from Srinagar airport by road.",
    food: "Signature: Kashmiri wazwan, kahwa tea|Must try: hot Maggi and chai in the snow|Where: market eateries and hotels",
    hotel: "The Khyber Himalayan Resort & Spa, Gulmarg \u2014 luxury resort by the gondola",
    spots: [
      "Gulmarg Gondola Phase 1 & 2|Cable Car|One of the world's highest cable cars to Apharwat peak.|In town",
      "Skiing & Snow Activities|Adventure|Ski slopes, sledging and snow biking in winter.|Meadows",
      "St. Mary's Church & Golf Course|Heritage|Colonial church beside one of the highest golf courses.|In town",
      "Alpather Lake Trek|Lake|Frozen alpine lake below Apharwat peak (summer trek).|Trek from Phase 2",
      "Maharani Temple (Shiva Temple)|Temple|Hilltop temple with meadow views, seen in many films.|In town",
      "Drung Waterfall, Tangmarg|Waterfall|Frozen waterfall in winter on the Gulmarg road.|Approx. 15 km",
      "Strawberry Valley & Ningli Nalla|Nature|Meadow walks and streams below Gulmarg.|Surroundings"
    ]
  }),
  D({
    state: "jammu-kashmir",
    name: "Pahalgam",
    slug: "pahalgam",
    tamil: "\u0BAA\u0BB9\u0BB2\u0BCD\u0B95\u0BBE\u0BAE\u0BCD",
    district: "Anantnag",
    category: "Hill Station",
    tagline: "Valley of shepherds on the Lidder",
    overview: "Pahalgam is pine forests and the Lidder river \u2014 Betaab and Aru valleys, Baisaran meadows on ponyback and the Amarnath yatra base.",
    best: "April \u2013 October",
    days: "2 days",
    reach: "Approx. 90 km from Srinagar airport.",
    food: "Signature: Kashmiri trout, wazwan dishes|Must try: kahwa, bakery girda|Where: Main Market eateries",
    hotel: "Pahalgam Hotel, Pahalgam \u2014 classic hotel by the Lidder river",
    spots: [
      "Betaab Valley|Nature|Film-famous green valley between pine mountains.|Approx. 15 km",
      "Aru Valley|Nature|Meadow village and trek base by the Lidder.|Approx. 12 km",
      "Baisaran Meadow (Mini Switzerland)|Meadow|Pony ride to a pine-ringed meadow viewpoint.|Approx. 5 km",
      "Chandanwari|Nature|Snow point and Amarnath yatra starting point.|Approx. 16 km",
      "Lidder River Rafting & Fishing|Adventure|White-water rafting and trout fishing (seasonal).|In town",
      "Mamaleshwar Temple|Temple|Ancient Shiva temple on the Lidder bank.|In town",
      "Tulian Lake Trek|Lake|High-altitude lake trek from Baisaran (guided).|Trek route"
    ]
  }),
  D({
    state: "jammu-kashmir",
    name: "Sonamarg",
    slug: "sonamarg",
    tamil: "\u0B9A\u0BCB\u0BA9\u0BBE\u0BAE\u0BBE\u0BB0\u0BCD\u0B95\u0BCD",
    district: "Ganderbal",
    category: "Hill Station",
    tagline: "Meadow of gold on the Sindh river",
    overview: "Sonamarg's golden meadows sit below Thajiwas glacier on the Srinagar\u2013Leh highway \u2014 pony rides, river rafting and the gateway to Zoji La.",
    best: "April \u2013 October",
    days: "1\u20132 days",
    reach: "Approx. 80 km from Srinagar on the Leh highway.",
    food: "Signature: Kashmiri meals, kahwa|Must try: trout, hot chai by the river|Where: market eateries",
    hotel: "Hotel Snowland, Sonamarg \u2014 comfortable stay by the meadows",
    spots: [
      "Thajiwas Glacier Pony Ride|Glacier|Pony or trek to the glacier viewpoint above Sonamarg.|Approx. 3 km",
      "Sindh River Rafting|Adventure|Rafting on the glacial Sindh river (seasonal).|In town",
      "Zoji La Pass Drive|Pass|Dramatic high pass towards Drass and Ladakh.|Approx. 25 km",
      "Baltal Valley|Nature|Amarnath yatra base valley beyond Sonamarg.|Approx. 15 km",
      "Vishansar & Krishansar Lakes Trek|Trek|Great Lakes trek starting from Sonamarg (guided).|Trek route",
      "Sarbal Village & Trout Farms|Village|Fishing village and trout hatcheries nearby.|Approx. 5 km",
      "Nilgrath & Meadow Walks|Nature|Golden meadow walks along the Sindh.|Surroundings"
    ]
  }),
  D({
    state: "jammu-kashmir",
    name: "Vaishno Devi (Katra)",
    slug: "vaishno-devi",
    tamil: "\u0BB5\u0BC8\u0BB7\u0BCD\u0BA3\u0BCB \u0BA4\u0BC7\u0BB5\u0BBF",
    district: "Reasi",
    category: "Temple Town",
    tagline: "Mata Vaishno Devi's hill shrine",
    overview: "The Vaishno Devi shrine in the Trikuta hills is one of India's most visited pilgrimages \u2014 a 13-km trek from Katra to the holy cave, with Bhairavnath temple above.",
    best: "March \u2013 October (year-round)",
    days: "2 days",
    reach: "Katra railway station; Jammu airport approx. 50 km; helicopter from Katra.",
    food: "Signature: satvik thali, rajma-chawal|Must try: dry-fruit prasadam, lassi|Where: Katra main bazaar eateries",
    hotel: "Hotel The White, Katra \u2014 comfortable stay near the yatra base",
    spots: [
      "Mata Vaishno Devi Holy Cave (Bhawan)|Temple|The sacred cave shrine of the three Pindis.|13 km trek from Katra",
      "Ardhkuwari Cave|Temple|Midway cave where the goddess meditated.|6 km trek",
      "Bhairavnath Temple|Temple|Hilltop temple completing the yatra.|Above Bhawan",
      "Banganga & Charan Paduka|Sacred Spots|Holy stream and goddess's footprints on the trek path.|Trek route",
      "Patnitop Hill Station|Hill Station|Pine meadows and viewpoints near Katra.|Approx. 80 km",
      "Shiv Khori Cave Temple|Temple|Natural Shiva cave shrine near Reasi.|Approx. 70 km",
      "Chenab Bridge Viewpoint, Reasi|Landmark|Views of the world's highest rail bridge over Chenab.|Approx. 30 km"
    ]
  })
];
var LADAKH = [
  D({
    state: "ladakh",
    name: "Nubra Valley",
    slug: "nubra-valley",
    tamil: "\u0BA8\u0BC1\u0BAA\u0BCD\u0BB0\u0BBE \u0BAA\u0BB3\u0BCD\u0BB3\u0BA4\u0BCD\u0BA4\u0BBE\u0B95\u0BCD\u0B95\u0BC1",
    district: "Leh",
    category: "High Altitude",
    tagline: "Sand dunes, camels & Diskit monastery",
    overview: "Over Khardung La, Nubra Valley mixes Hunder's sand dunes and double-humped camels with Diskit monastery's giant Maitreya Buddha.",
    best: "May \u2013 September",
    days: "2 days",
    reach: "Approx. 160 km from Leh via Khardung La; Inner Line Permit required.",
    food: "Signature: thukpa, momos, apricot jam|Must try: seabuckthorn juice, butter tea|Where: Hunder and Diskit camps",
    hotel: "Nubra Ethnic Camp, Hunder \u2014 luxury tents by the sand dunes",
    spots: [
      "Hunder Sand Dunes & Bactrian Camels|Desert|Camel rides on cold-desert dunes between snow peaks.|Hunder",
      "Diskit Monastery & Maitreya Buddha|Monastery|32-metre Buddha statue overlooking the valley.|Diskit",
      "Khardung La Pass|Pass|One of the world's highest motorable passes en route.|On Leh road",
      "Panamik Hot Springs|Nature|Sulphur hot springs in the Nubra valley.|Approx. 25 km",
      "Turtuk Village|Village|Balti village near the border with apricot orchards.|Approx. 85 km",
      "Sumur & Samstanling Monastery|Monastery|Quiet monastery village across the Shyok river.|Approx. 20 km",
      "Shyok River Views|Nature|Braided river plains below the Karakoram range.|Surroundings"
    ]
  }),
  D({
    state: "ladakh",
    name: "Pangong Lake",
    slug: "pangong-lake",
    tamil: "\u0BAA\u0BBE\u0B99\u0BCD\u0B95\u0BBE\u0B99\u0BCD \u0B8F\u0BB0\u0BBF",
    district: "Leh",
    category: "High Altitude",
    tagline: "The lake that changes colours",
    overview: "Pangong Tso's blue waters stretch 134 km into Tibet at 4,225 metres \u2014 sunrise colours, lakeside camps and the Chang La pass drive from Leh.",
    best: "May \u2013 September",
    days: "1\u20132 days",
    reach: "Approx. 160 km from Leh via Chang La; Inner Line Permit required.",
    food: "Signature: camp thukpa, momos, hot soups|Must try: butter tea at lakeside cafes|Where: Spangmik and Man village camps",
    hotel: "Pangong Sarai, Man Village \u2014 luxury lakeside cottages",
    spots: [
      "Pangong Tso Sunrise & Sunset|Lake|Watch the lake shift from turquoise to deep blue.|Lakeshore",
      "Spangmik & Man Villages|Village|Lakeside villages with camps and homestays.|Lakeshore",
      "Chang La Pass|Pass|High pass with a temple and army cafe en route.|On Leh road",
      "Tangtse & Durbuk Villages|Village|Green valley villages on the Pangong road.|En route",
      "Merak & Chushul Drive|Scenic Drive|Remote lakeside road towards Rezang La memorial.|Approx. 40 km",
      "Rezang La War Memorial|Memorial|1962 battle memorial near Chushul (permit route).|Approx. 60 km",
      "Birdwatching at the Lake|Nature|Bar-headed geese and Brahminy ducks in summer.|Lakeshore"
    ]
  }),
  D({
    state: "ladakh",
    name: "Sham Valley (Alchi\u2013Likir)",
    slug: "sham-valley",
    tamil: "\u0BB7\u0BBE\u0BAE\u0BCD \u0BAA\u0BB3\u0BCD\u0BB3\u0BA4\u0BCD\u0BA4\u0BBE\u0B95\u0BCD\u0B95\u0BC1",
    district: "Leh",
    category: "Heritage",
    tagline: "Ancient monasteries on the Indus",
    overview: "Sham Valley west of Leh holds Alchi's 1,000-year-old murals, Likir monastery, Magnetic Hill and the Indus\u2013Zanskar confluence at Sangam.",
    best: "May \u2013 September",
    days: "1\u20132 days",
    reach: "Approx. 65 km from Leh on the Srinagar highway.",
    food: "Signature: thukpa, momos, apricot dishes|Must try: local barley soup, butter tea|Where: Alchi and Likir village eateries",
    hotel: "Alchi Resort, Alchi \u2014 garden resort near the monastery",
    spots: [
      "Alchi Monastery (Choskor)|Monastery|11th-century murals, among Ladakh's oldest art treasures.|Alchi",
      "Likir Monastery|Monastery|Hilltop monastery with a giant Maitreya statue.|Approx. 10 km",
      "Magnetic Hill|Landmark|Optical-illusion hill where vehicles seem to roll uphill.|On Leh road",
      "Indus\u2013Zanskar Sangam, Nimmu|Nature|Two-coloured river confluence, rafting start point.|Approx. 35 km",
      "Gurudwara Pathar Sahib|Temple|Sikh shrine on the Leh\u2013Kargil highway.|Approx. 25 km",
      "Basgo Palace & Monastery|Heritage|Ruined palace and temples above the Indus.|Approx. 40 km",
      "Rizong Monastery|Monastery|Secluded 'paradise for meditation' monastery.|Approx. 25 km"
    ]
  }),
  D({
    state: "ladakh",
    name: "Zanskar Valley",
    slug: "zanskar",
    tamil: "\u0B9C\u0BBE\u0BA9\u0BCD\u0BB8\u0BCD\u0B95\u0BBE\u0BB0\u0BCD",
    district: "Kargil",
    category: "High Altitude",
    tagline: "Remote valley of frozen rivers",
    overview: "Zanskar is Ladakh's wild frontier \u2014 Padum town, Phuktal cliff monastery, Drang-Drung glacier and the famous Chadar frozen-river trek in winter.",
    best: "June \u2013 September",
    days: "3\u20134 days",
    reach: "Road from Leh via Nimmu\u2013Padum or Kargil\u2013Rangdum; long mountain drives.",
    food: "Signature: thukpa, momos, local barley dishes|Must try: butter tea, apricot jam|Where: Padum town eateries",
    hotel: "Hotel Omasila, Padum \u2014 comfortable base in Zanskar's capital",
    spots: [
      "Phuktal Monastery|Monastery|Cliff-cave monastery reached by a scenic trek.|Trek from Purne",
      "Drang-Drung Glacier, Pensi La|Glacier|Vast glacier viewpoint on the Kargil\u2013Padum road.|En route",
      "Padum & Karsha Monastery|Monastery|Zanskar's capital and its largest monastery across the river.|Padum",
      "Stongdey & Zangla Fort|Heritage|Monastery and ruined royal fort in the valley.|Approx. 20\u201335 km",
      "Chadar Trek (Winter)|Trek|Walk the frozen Zanskar river in Jan\u2013Feb (guided).|Seasonal",
      "Sani Lake & Kanishka Stupa|Heritage|Sacred lake and ancient stupa near Padum.|Approx. 6 km",
      "Rangdum Monastery & Suru Valley|Monastery|Hill monastery amid green Suru valley meadows.|En route"
    ]
  })
];
var ASSAM = [
  D({
    state: "assam",
    name: "Guwahati",
    slug: "guwahati",
    tamil: "\u0B95\u0BC1\u0BB5\u0BB9\u0BBE\u0BA4\u0BCD\u0BA4\u0BBF",
    district: "Kamrup Metropolitan",
    category: "Metro City",
    tagline: "Gateway to the North East & Kamakhya",
    overview: "Guwahati on the Brahmaputra is the North East's gateway \u2014 Kamakhya Shakti Peetha, Umananda island temple, river cruises and Assamese food.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Guwahati airport and railway station; hub for Meghalaya and Arunachal.",
    food: "Signature: Assamese thali, masor tenga, duck curry|Must try: pitha, Assam tea|Where: GS Road and Pan Bazaar eateries",
    hotel: "Vivanta Guwahati \u2014 luxury hotel near Khanapara",
    spots: [
      "Kamakhya Temple, Nilachal Hill|Temple|One of the 51 Shakti Peethas, centre of Ambubachi festival.|In town",
      "Umananda Island Temple|Temple|Shiva temple on Peacock Island in the Brahmaputra.|Ferry from shore",
      "Brahmaputra River Cruise|Experience|Sunset cruise on the mighty Brahmaputra.|Riverfront",
      "Assam State Museum & Planetarium|Museum|Assam heritage and tribal culture exhibits.|In town",
      "Basistha Ashram & Waterfalls|Temple|Forest ashram with streams at the city edge.|Approx. 12 km",
      "Srimanta Sankardev Kalakshetra|Culture|Cultural complex of Assamese art and heritage.|Approx. 10 km",
      "Fancy Bazaar & Pan Bazaar|Shopping|Assam silk (mekhela chador), tea and handicrafts.|In town"
    ]
  }),
  D({
    state: "assam",
    name: "Majuli Island",
    slug: "majuli",
    tamil: "\u0BAE\u0BBE\u0B9C\u0BC1\u0BB2\u0BBF",
    district: "Majuli",
    category: "Island / Culture",
    tagline: "World's largest river island of satras",
    overview: "Majuli in the Brahmaputra is a living culture island \u2014 Vaishnavite satras, mask-making, pottery villages and sunset ferry rides.",
    best: "October \u2013 March",
    days: "2 days",
    reach: "Ferry from Nimati Ghat near Jorhat (approx. 1 hour).",
    food: "Signature: Assamese thali, fish curry|Must try: rice beer (apong) with Mishing community, pitha|Where: homestay kitchens",
    hotel: "Me:Po Okum Eco Camp, Majuli \u2014 bamboo cottage stay on the island",
    spots: [
      "Auniati & Dakhinpat Satras|Monastery|Historic Vaishnavite monasteries with museums and dance.|In island",
      "Samaguri Satra Mask Making|Culture|Traditional mask-making art of Majuli.|In island",
      "Kamalabari & Garamur Satras|Monastery|Centres of Sattriya dance and music.|In island",
      "Mishing Tribal Villages|Village|Stilt-house villages and weaving traditions.|In island",
      "Brahmaputra Sunset Ferry|Experience|Golden-hour ferry views across the river.|Ferry route",
      "Pottery Village, Salmora|Culture|Handmade pottery without the wheel, an ancient craft.|In island",
      "Birdwatching Wetlands|Nature|Migratory birds in Majuli's beels in winter.|In island"
    ]
  }),
  D({
    state: "assam",
    name: "Sivasagar",
    slug: "sivasagar",
    tamil: "\u0B9A\u0BBF\u0BB5\u0B9A\u0BBE\u0B95\u0BB0\u0BCD",
    district: "Sivasagar",
    category: "Heritage",
    tagline: "Ahom kingdom capital & Rang Ghar",
    overview: "Sivasagar was the Ahom capital for 600 years \u2014 Rang Ghar amphitheatre, Talatal Ghar palace, Shiva Dol temple and vast royal tanks.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Sivasagar railway station; approx. 360 km from Guwahati, 80 km from Jorhat.",
    food: "Signature: Assamese thali, duck curry|Must try: pitha, Assam tea|Where: town eateries",
    hotel: "Hotel Brahmaputra, Sivasagar \u2014 comfortable town stay",
    spots: [
      "Rang Ghar|Heritage|Asia's oldest amphitheatre, the Ahom royal sports pavilion.|In town",
      "Talatal Ghar & Kareng Ghar|Palace|Seven-storey Ahom palace with underground tunnels.|Approx. 4 km",
      "Shiva Dol Temple & Sivasagar Tank|Temple|Tall Shiva temple beside the great royal tank.|In town",
      "Joysagar Tank & Temples|Heritage|Largest man-made tank of the Ahoms with temple complex.|Approx. 5 km",
      "Charaideo Maidams (UNESCO)|Heritage|Ahom royal burial mounds, the 'Pyramids of Assam'.|Approx. 30 km",
      "Gargaon Palace|Palace|Ahom palace ruins near Sivasagar.|Approx. 13 km",
      "Tea Gardens of Upper Assam|Experience|Endless tea estates around Sivasagar and Jorhat.|Surroundings"
    ]
  }),
  D({
    state: "assam",
    name: "Tezpur",
    slug: "tezpur",
    tamil: "\u0BA4\u0BC7\u0BB8\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD",
    district: "Sonitpur",
    category: "Heritage City",
    tagline: "City of eternal romance on the Brahmaputra",
    overview: "Tezpur blends Agnigarh hill, Cole Park, ancient ruins and Brahmaputra views \u2014 gateway to Nameri and Arunachal's Tawang road.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Tezpur airport (limited flights); approx. 180 km from Guwahati.",
    food: "Signature: Assamese thali, fish curry|Must try: pitha, Assam tea|Where: town eateries",
    hotel: "Hotel KRC Palace, Tezpur \u2014 comfortable town hotel",
    spots: [
      "Agnigarh Hill|Viewpoint|Legendary hill of Usha\u2013Aniruddha with Brahmaputra views.|In town",
      "Cole Park (Chitralekha Udyan)|Gardens|Lake park with ancient stone sculptures.|In town",
      "Bamuni Hills Ruins|Heritage|9th-century temple ruins above the Brahmaputra.|Approx. 5 km",
      "Mahabhairav Temple|Temple|Ancient Shiva temple with a huge lingam.|In town",
      "Nameri National Park|Wildlife|River rafting and birding in foothill forests.|Approx. 35 km",
      "Kolia Bhomora Bridge|Landmark|3-km bridge over the Brahmaputra at Tezpur.|Riverfront",
      "Bura-Chapori Wildlife Sanctuary|Nature|Grassland sanctuary across the river (seasonal).|Approx. 40 km"
    ]
  })
];
var MEGHALAYA = [
  D({
    state: "meghalaya",
    name: "Cherrapunji (Sohra)",
    slug: "cherrapunji",
    tamil: "\u0B9A\u0BBF\u0BB0\u0BAA\u0BC1\u0B9E\u0BCD\u0B9A\u0BBF",
    district: "East Khasi Hills",
    category: "Nature",
    tagline: "Waterfalls & living root bridges",
    overview: "Cherrapunji, once Earth's wettest place, is Nohkalikai Falls, Mawsmai caves, Seven Sisters falls and the double-decker living root bridge trek.",
    best: "October \u2013 May",
    days: "2 days",
    reach: "Approx. 55 km from Shillong by mountain road.",
    food: "Signature: Khasi jadoh, momos, local thali|Must try: cafe food in Sohra, oranges in season|Where: Sohra town eateries",
    hotel: "Polo Orchid Resort, Cherrapunji \u2014 resort overlooking the valley",
    spots: [
      "Nohkalikai Falls|Waterfall|India's tallest plunge waterfall into a green pool.|Approx. 5 km",
      "Double Decker Living Root Bridge, Nongriat|Trek|3,500-step trek to the famous two-level root bridge.|Trek from Tyrna",
      "Mawsmai Cave|Cave|Lit limestone cave with stalactites.|Approx. 6 km",
      "Seven Sisters Falls (Nohsngithiang)|Waterfall|Seven streams plunging over cliffs in monsoon.|Approx. 4 km",
      "Eco Park & Bangladesh Plains View|Viewpoint|Cliff-edge views to the Bangladesh plains.|In town",
      "Arwah Cave|Cave|Fossil-rich cave with a stream inside.|Approx. 4 km",
      "Wei Sawdong & Dainthlen Falls|Waterfall|Turquoise tiered falls near Sohra.|Approx. 12 km"
    ]
  }),
  D({
    state: "meghalaya",
    name: "Dawki & Shnongpdeng",
    slug: "dawki",
    tamil: "\u0B9F\u0BBE\u0BB5\u0BCD\u0B95\u0BBF",
    district: "West Jaintia Hills",
    category: "Nature",
    tagline: "Crystal-clear Umngot river boats",
    overview: "Dawki's Umngot river is so clear boats seem to float on air \u2014 Shnongpdeng camping, cliff jumping and the India\u2013Bangladesh border at Tamabil.",
    best: "October \u2013 May",
    days: "1\u20132 days",
    reach: "Approx. 85 km from Shillong via Jowai road.",
    food: "Signature: Khasi meals, riverside barbecue|Must try: momos, local fish curry|Where: Shnongpdeng camps",
    hotel: "Shnongpdeng Riverside Camps \u2014 tents by the Umngot river",
    spots: [
      "Umngot River Boating, Dawki|Experience|Glass-clear river boat rides below the suspension bridge.|Dawki",
      "Shnongpdeng Camping & Kayaking|Adventure|Riverside camping, kayaking and cliff jumping.|Approx. 8 km",
      "India\u2013Bangladesh Border, Tamabil|Landmark|Border crossing point and Friendship Gate.|Approx. 2 km",
      "Byrdaw Falls & Riwai Root Bridge|Waterfall|Falls and a living root bridge near Mawlynnong road.|En route",
      "Krang Suri Falls|Waterfall|Turquoise waterfall pool near Jowai.|Approx. 35 km",
      "Borhill Falls & Dawki Bridge Views|Viewpoint|Waterfall and bridge panoramas over the river.|In area",
      "Jaflong Zero Point Views|Viewpoint|Views across to Bangladesh's Jaflong hills.|Border area"
    ]
  }),
  D({
    state: "meghalaya",
    name: "Mawlynnong",
    slug: "mawlynnong",
    tamil: "\u0BAE\u0BBE\u0BB5\u0BCD\u0BB2\u0BBF\u0BA9\u0BCD\u0BA9\u0BBE\u0B99\u0BCD",
    district: "East Khasi Hills",
    category: "Village",
    tagline: "Asia's cleanest village",
    overview: "Mawlynnong is famed as Asia's cleanest village \u2014 flower-lined lanes, a living root bridge at Riwai, balancing rock and sky-walk views to Bangladesh.",
    best: "October \u2013 May",
    days: "1 day",
    reach: "Approx. 80 km from Shillong; often combined with Dawki.",
    food: "Signature: Khasi home meals|Must try: local pineapple, honey|Where: village homestay kitchens",
    hotel: "Mawlynnong Homestays \u2014 stay with Khasi families in the village",
    spots: [
      "Mawlynnong Village Walk|Village|Spotless lanes, gardens and community cleanliness model.|In village",
      "Living Root Bridge, Riwai|Nature|A single living root bridge over a stream.|Approx. 2 km",
      "Balancing Rock|Landmark|A boulder balanced on a smaller rock by nature.|In village",
      "Sky Walk Bamboo Viewpoint|Viewpoint|Bamboo tower views to Bangladesh plains.|In village",
      "Byrdaw Falls|Waterfall|Forest waterfall near the village.|Approx. 4 km",
      "Church of the Epiphany|Heritage|Village church at the centre of Mawlynnong.|In village",
      "Nohwet Living Root Bridge & Viewpoint|Nature|Quieter root bridge and valley views nearby.|Approx. 5 km"
    ]
  }),
  D({
    state: "meghalaya",
    name: "Jowai & Krang Suri",
    slug: "jowai",
    tamil: "\u0B9C\u0BCB\u0BB5\u0BBE\u0BAF\u0BCD",
    district: "West Jaintia Hills",
    category: "Nature",
    tagline: "Turquoise falls of the Jaintia Hills",
    overview: "Jowai is the Jaintia Hills capital \u2014 Krang Suri's turquoise pool, Tyrshi falls, Nartiang monoliths and the sacred forests of Meghalaya's east.",
    best: "October \u2013 May",
    days: "1\u20132 days",
    reach: "Approx. 65 km from Shillong on the Dawki road.",
    food: "Signature: Jaintia meals, momos|Must try: local rice dishes, tea|Where: Jowai town eateries",
    hotel: "Hotel Highwinds, Jowai \u2014 comfortable town stay",
    spots: [
      "Krang Suri Falls|Waterfall|Turquoise-blue waterfall pool, Meghalaya's most photographed.|Approx. 30 km",
      "Tyrshi Falls|Waterfall|Wide curtain falls near Jowai town.|Approx. 5 km",
      "Nartiang Monoliths|Heritage|Tallest monoliths in Meghalaya from the Jaintia kingdom.|Approx. 25 km",
      "Nartiang Durga Temple|Temple|One of the 51 Shakti Peethas in the Jaintia Hills.|Approx. 25 km",
      "Thadlaskein Lake|Lake|Legendary lake of the Jaintia warriors.|Approx. 8 km",
      "Lalong Park & Jowai Views|Viewpoint|Town viewpoint over the Myntdu river valley.|In town",
      "Umlawan Cave & Syntu Ksiar|Nature|Caves and river pools in the Jaintia Hills.|Surroundings"
    ]
  })
];
var SIKKIM = [
  D({
    state: "sikkim",
    name: "Pelling",
    slug: "pelling",
    tamil: "\u0BAA\u0BC6\u0BB2\u0BCD\u0BB2\u0BBF\u0B99\u0BCD",
    district: "Gyalshing",
    category: "Hill Station",
    tagline: "Kanchenjunga views & sky walk",
    overview: "Pelling faces Kanchenjunga across the valley \u2014 Pemayangtse monastery, Rabdentse ruins, Khecheopalri lake and India's first glass sky walk.",
    best: "March \u2013 May, Oct \u2013 Dec",
    days: "2\u20133 days",
    reach: "Approx. 130 km from Bagdogra airport; 115 km from Gangtok.",
    food: "Signature: momos, thukpa, Sikkimese thali|Must try: local cheese, millet dishes|Where: Upper Pelling eateries",
    hotel: "The Elgin Mount Pandim, Pelling \u2014 heritage hotel with Kanchenjunga views",
    spots: [
      "Pelling Sky Walk & Chenrezig Statue|Viewpoint|Glass sky walk beside a giant Chenrezig statue.|Approx. 4 km",
      "Pemayangtse Monastery|Monastery|Sikkim's premier Nyingma monastery with a wooden heaven model.|Approx. 2 km",
      "Rabdentse Ruins|Heritage|Ruined second capital of Sikkim in forest.|Approx. 3 km",
      "Khecheopalri Lake|Lake|Sacred wish-fulfilling lake amid prayer flags.|Approx. 27 km",
      "Kanchenjunga Falls|Waterfall|Perennial waterfall on the Yuksom road.|Approx. 28 km",
      "Sangachoeling Monastery|Monastery|Hilltop monastery above Pelling with valley views.|Approx. 2 km",
      "Yuksom & Norbugang Coronation Throne|Heritage|Sikkim's first capital and coronation site.|Approx. 35 km"
    ]
  }),
  D({
    state: "sikkim",
    name: "Lachung & Yumthang",
    slug: "lachung",
    tamil: "\u0BB2\u0BBE\u0B9A\u0BCD\u0B9A\u0BC1\u0B99\u0BCD",
    district: "Mangan",
    category: "Hill Station",
    tagline: "Valley of Flowers of Sikkim",
    overview: "Lachung is the base for Yumthang Valley's rhododendron meadows and Zero Point snow \u2014 North Sikkim's most loved mountain journey.",
    best: "March \u2013 June, Oct \u2013 Dec",
    days: "2\u20133 days",
    reach: "Approx. 120 km from Gangtok; permits arranged via tour operators.",
    food: "Signature: momos, thukpa, yak cheese|Must try: local millet beer (tongba) for adults|Where: Lachung hotel kitchens",
    hotel: "Yarlam Resort, Lachung \u2014 luxury resort in Lachung village",
    spots: [
      "Yumthang Valley of Flowers|Nature|Rhododendron and primula meadows by the Lachung river.|Approx. 25 km",
      "Zero Point (Yumesamdong)|Snow|Snow point at 15,300 ft near the Tibet border.|Approx. 50 km",
      "Lachung Monastery|Monastery|Colourful monastery above the village.|In town",
      "Bhim Nala & Seven Sisters Waterfalls|Waterfall|Roadside falls on the Gangtok\u2013Lachung highway.|En route",
      "Chungthang Confluence|Nature|Where Lachen and Lachung rivers form the Teesta.|Approx. 30 km",
      "Singhik Viewpoint|Viewpoint|Kanchenjunga views on the North Sikkim road.|En route",
      "Hot Springs, Yumthang|Nature|Sulphur hot springs near the valley entrance.|Approx. 24 km"
    ]
  }),
  D({
    state: "sikkim",
    name: "Namchi",
    slug: "namchi",
    tamil: "\u0BA8\u0BBE\u0BAE\u0BCD\u0B9A\u0BCD\u0B9A\u0BBF",
    district: "Namchi",
    category: "Hill Station",
    tagline: "Char Dham & giant Shiva of South Sikkim",
    overview: "Namchi's Siddheshwar Dham recreates India's Char Dham and 12 Jyotirlingas on one hill, with the Samdruptse Guru Padmasambhava statue above town.",
    best: "March \u2013 June, Oct \u2013 Dec",
    days: "1\u20132 days",
    reach: "Approx. 78 km from Gangtok, 100 km from Bagdogra.",
    food: "Signature: momos, thukpa, Sikkimese thali|Must try: local bakery, tea|Where: Namchi bazaar eateries",
    hotel: "Summit Sobralia Resort & Spa, Namchi \u2014 hill resort above town",
    spots: [
      "Siddheshwar Dham (Char Dham)|Temple|Replicas of Char Dham and 12 Jyotirlingas with a giant Shiva.|Approx. 5 km",
      "Samdruptse Statue|Landmark|45-metre Guru Padmasambhava statue above Namchi.|Approx. 7 km",
      "Rock Garden, Namchi|Gardens|Landscaped garden with valley views.|In town",
      "Tendong Hill Trek|Trek|Forest hill trek with Himalayan views.|Approx. 15 km",
      "Maenam Hill & Wildlife Sanctuary|Nature|Rhododendron forests above Ravangla side.|Approx. 20 km",
      "Temi Tea Garden|Experience|Sikkim's only tea estate, with tasting and views.|Approx. 20 km",
      "Ralang Monastery|Monastery|Kagyu monastery near Ravangla.|Approx. 25 km"
    ]
  }),
  D({
    state: "sikkim",
    name: "Ravangla",
    slug: "ravangla",
    tamil: "\u0BB0\u0BB5\u0BBE\u0B99\u0BCD\u0BB2\u0BBE",
    district: "Namchi",
    category: "Hill Station",
    tagline: "Buddha Park under the Himalayas",
    overview: "Ravangla's Buddha Park holds a 130-feet golden Buddha facing the Himalayas \u2014 with Ralang monastery, Temi tea and Maenam hill trails around.",
    best: "March \u2013 June, Oct \u2013 Dec",
    days: "1\u20132 days",
    reach: "Approx. 65 km from Gangtok, 120 km from Bagdogra.",
    food: "Signature: momos, thukpa, cafe food|Must try: Temi tea, local cheese|Where: Ravangla market eateries",
    hotel: "Buddha Park Residency, Ravangla \u2014 stay near Buddha Park",
    spots: [
      "Buddha Park (Tathagata Tsal)|Landmark|130-feet Buddha statue in landscaped gardens.|In town",
      "Ralang Monastery (Old & New)|Monastery|Kagyu monasteries with masked dance festivals.|Approx. 6 km",
      "Temi Tea Garden|Experience|Sikkim's tea estate with cherry-blossom avenues.|Approx. 16 km",
      "Maenam Hill Trek|Trek|Forest trek to a viewpoint over the Himalayas.|Trail from Ravangla",
      "Borong Hot Springs|Nature|Riverside hot springs below Ravangla (seasonal).|Approx. 12 km",
      "Tibetan Carpet Centre, Ravangla|Shopping|Handwoven Tibetan carpets and crafts.|In town",
      "Rayong Sunrise Viewpoint|Viewpoint|Sunrise over Kanchenjunga range near Ravangla.|Approx. 8 km"
    ]
  })
];
var ALL_NEW_2 = [
  ...NEW_DESTINATIONS_2,
  ...MAHARASHTRA,
  ...GOA,
  ...RAJASTHAN,
  ...DELHI,
  ...UP,
  ...UTTARAKHAND,
  ...HIMACHAL,
  ...PUNJAB,
  ...BENGAL,
  ...ODISHA,
  ...MP,
  ...JK,
  ...LADAKH,
  ...ASSAM,
  ...MEGHALAYA,
  ...SIKKIM
];
var EXTRA_SPOTS = {
  rameswaram: [
    "Kothandaramar Temple, Dhanushkodi Road|Temple|Temple where Rama crowned Vibhishana, surrounded by sea on the Dhanushkodi road.|Approx. 12 km",
    "Villoondi Theertham|Sacred Shore|Where Rama shot an arrow into the sea to quench Sita's thirst; a freshwater spring in the sea.|Approx. 7 km",
    "Lakshmana Theertham & Rama Theertham|Sacred Tanks|Sacred temple tanks linked to Rama and Lakshmana in Rameswaram town.|In town",
    "Five-Faced Hanuman Temple|Temple|Hanuman with five faces; floating stones said to be from Rama Setu are kept here.|In town",
    "Ariyaman Beach (Kushi Beach)|Beach|Calm, shallow beach ideal for families on the Mandapam road.|Approx. 27 km",
    "Kurusadai Island & Gulf of Mannar Marine Park|Nature|Coral island boat trips in India's first marine biosphere reserve (permit based).|Boat from Mandapam",
    "Rama Setu (Adam's Bridge) Viewpoint|Viewpoint|The chain of shoals towards Sri Lanka seen from Arichal Munai at land's end.|Approx. 20 km"
  ],
  kanyakumari: [
    "Suchindram Thanumalayan Temple|Temple|Trimurti temple with musical pillars on the Nagercoil road.|Approx. 13 km",
    "Vattakottai Fort|Fort|Seaside circular fort with views to the Western Ghats.|Approx. 7 km",
    "Mathur Aqueduct & Pechiparai Dam|Nature|Asia's tallest trough aqueduct and a forest dam in the hills.|Approx. 45\u201360 km"
  ],
  thiruchendur: [
    "Manapad Beach & Holy Cross Church|Beach / Heritage|Historic coastal village with a famed church and surfing beach.|Approx. 20 km",
    "Kulasekarapattinam Mutharamman Temple|Temple|Famous goddess temple known for Dasara festival costumes.|Approx. 18 km",
    "Thoothukudi Port & Pearl City|City|Port city known for pearls, salt pans and macaroons.|Approx. 40 km",
    "Vana Tirupati & Alwarthirunagari|Temple|Divya Desam Vishnu temples near Thiruchendur.|Approx. 25 km"
  ],
  palani: [
    "Kodaikanal Hill Station|Hill Station|Lake, pine forests and viewpoints above Palani hills.|Approx. 65 km",
    "Sri Kulanthai Velappar Temple, Poombara|Temple|Murugan temple in the Palani hills foothills.|Approx. 25 km",
    "Varathamanathi Dam|Dam|Quiet reservoir picnic spot near Palani.|Approx. 12 km",
    "Idumban Temple & Hill|Temple|Shrine of Idumban, Murugan's devotee, in Palani town.|In town"
  ],
  madurai: [
    "Alagar Kovil & Pazhamudhircholai|Temple|Vishnu temple and Arupadai Murugan shrine in the Alagar hills.|Approx. 21\u201325 km",
    "Thiruparankundram Murugan Temple|Temple|Arupadai Veedu 1, rock-cut temple near Madurai.|Approx. 8 km",
    "Koodal Azhagar Temple|Temple|Divya Desam Vishnu temple in the heart of Madurai.|In town"
  ],
  thanjavur: [
    "Kumbakonam Temple Town|Temple Town|Mahamaham tank and dozens of ancient temples.|Approx. 40 km",
    "Swamimalai Murugan Temple|Temple|Arupadai Veedu 4 near Kumbakonam.|Approx. 45 km",
    "Saraswathi Mahal Library|Heritage|One of Asia's oldest libraries in the palace complex.|In town",
    "Grand Anicut (Kallanai)|Heritage|2,000-year-old Chola dam across the Kaveri.|Approx. 25 km"
  ],
  ooty: [
    "Coonoor & Sim's Park|Hill Station|Tea gardens, Dolphin's Nose viewpoint and Lamb's Rock.|Approx. 19 km",
    "Avalanche Lake & Emerald Lake|Nature|Forest lakes in the Nilgiri biosphere (permit entry).|Approx. 28 km",
    "Pykara Lake & Waterfalls|Lake|Boating and falls on the Mysuru road.|Approx. 20 km"
  ],
  kodaikanal: [
    "Berijam Lake|Nature|Forest lake inside the wildlife sanctuary (permit entry).|Approx. 21 km",
    "Mannavanur Lake & Sheep Farm|Nature|Meadow lake village beyond Kodaikanal.|Approx. 35 km",
    "Dolphin's Nose & Echo Rock|Viewpoint|Cliff viewpoints over the plains on the Vattakanal side.|Approx. 8 km"
  ],
  mahabalipuram: [
    "Tiger Cave|Heritage|Rock-cut cave shrine with tiger-head carvings north of town.|Approx. 5 km",
    "Crocodile Bank (Madras Crocodile Bank Trust)|Nature|Crocodile and reptile conservation centre on ECR.|Approx. 14 km",
    "DakshinaChitra Museum|Museum|Living museum of South Indian heritage houses on ECR.|Approx. 25 km",
    "Alamparai Fort & Backwaters|Fort|Ruined Dutch fort by the backwaters near Kadapakkam.|Approx. 50 km"
  ],
  chennai: [
    "Mahabalipuram Shore Temple|UNESCO Heritage|Pallava rock-cut wonders down the East Coast Road.|Approx. 55 km",
    "DakshinaChitra & Crocodile Bank, ECR|Museum / Nature|Heritage museum and reptile park on the coast road.|Approx. 25\u201340 km",
    "Pulicat Lake & Bird Sanctuary|Nature|Flamingos and the Dutch cemetery at Pulicat.|Approx. 55 km"
  ],
  munnar: [
    "Top Station Viewpoint|Viewpoint|Highest point on the Munnar\u2013Kodaikanal road, above the clouds.|Approx. 32 km",
    "Kolukkumalai Tea Estate|Experience|World's highest tea estate, sunrise jeep trips.|Approx. 35 km",
    "Anamudi Peak View (Eravikulam)|Nature|South India's highest peak seen from Rajamalai.|Approx. 15 km"
  ],
  alleppey: [
    "Marari Beach|Beach|Quiet fishing-village beach north of Alleppey.|Approx. 11 km",
    "Pathiramanal Island|Nature|Bird island in Vembanad Lake, reached by boat.|Boat from Alleppey",
    "Ambalappuzha Sri Krishna Temple|Temple|Famous for its sweet palpayasam prasadam.|Approx. 14 km",
    "Kuttanad Paddy Fields|Nature|Below-sea-level farming landscape of the backwaters.|Surroundings"
  ],
  kochi: [
    "Athirappilly Waterfalls|Waterfall|Kerala's largest waterfall, the 'Niagara of India'.|Approx. 70 km",
    "Cherai Beach & Vypin Island|Beach|Calm beach where backwaters meet the sea.|Approx. 25 km",
    "Kerala Folklore Museum|Museum|Three floors of Kerala art, masks and antiques.|Thevara"
  ],
  wayanad: [
    "Banasura Sagar Dam|Dam|India's largest earthen dam with island views.|Approx. 21 km",
    "Kuruva Island|Nature|River island forest reached by bamboo raft.|Approx. 40 km",
    "Thirunelli Temple & Papanasini|Temple|Ancient Vishnu temple in Brahmagiri forest.|Approx. 65 km"
  ],
  hampi: [
    "Tungabhadra River Coracle Ride|Experience|Round-boat rides among the boulders at sunset.|In town",
    "Anjanadri Hill (Hanuman Birthplace)|Temple|Hill temple believed to be Hanuman's birthplace across the river.|Approx. 5 km",
    "Sanapur Lake|Lake|Reservoir among boulders, popular for cliff views.|Approx. 8 km"
  ],
  mysuru: [
    "Srirangapatna & Tipu Sultan's Summer Palace|Heritage|Island fortress town of Tipu Sultan on the Kaveri.|Approx. 19 km",
    "Ranganathittu Bird Sanctuary|Nature|Boat safaris among painted storks and crocodiles.|Approx. 18 km",
    "Nanjangud Srikanteshwara Temple|Temple|Ancient Shiva temple town south of Mysuru.|Approx. 23 km"
  ],
  coorg: [
    "Mandalpatti Viewpoint|Viewpoint|Jeep ride to misty grassland viewpoints above Madikeri.|Approx. 20 km",
    "Nisargadhama Island|Nature|Bamboo island park on the Kaveri near Kushalnagar.|Approx. 30 km",
    "Golden Temple, Bylakuppe|Monastery|Tibetan Buddhist monastery with golden statues.|Approx. 35 km"
  ],
  bengaluru: [
    "Nandi Hills Sunrise|Viewpoint|Fort hill sunrise point north of Bengaluru.|Approx. 60 km",
    "Bannerghatta National Park|Wildlife|Safari park and butterfly conservatory.|Approx. 22 km",
    "ISKCON Temple & Orion Mall, Rajajinagar|Temple|Grand Krishna temple beside a lake mall.|In town"
  ],
  tirupati: [
    "Sri Kalahasti Temple|Temple|Vayu linga Shiva temple famous for Rahu-Ketu puja.|Approx. 36 km",
    "Talakona Waterfalls|Waterfall|Highest waterfall in Andhra Pradesh in forest hills.|Approx. 60 km",
    "Chandragiri Fort & Palace|Fort|Vijayanagara fort palace near Tirupati.|Approx. 12 km"
  ],
  visakhapatnam: [
    "Borra Caves & Araku Valley|Caves / Hills|Million-year-old caves and coffee valley by train.|Approx. 90\u2013110 km",
    "Simhachalam Varaha Lakshmi Narasimha Temple|Temple|Hill temple of Vishnu in lion-boar form.|Approx. 18 km",
    "Bheemili Beach & Dutch Cemetery|Beach|Quiet colonial beach town north of Vizag.|Approx. 30 km"
  ],
  araku: [
    "Katiki Waterfalls|Waterfall|Forest waterfall near Borra Caves station.|Approx. 30 km",
    "Padmapuram Gardens|Gardens|Tree-top huts and gardens in Araku town.|In town",
    "Tyda Nature Camp & Jungle Bells|Nature|Forest resort and trekking in the Eastern Ghats.|Approx. 35 km"
  ],
  "statue-of-unity": [
    "Sardar Sarovar Dam Viewpoint|Dam|Views of the great Narmada dam from the statue complex.|In complex",
    "Ekta Cruise & River Rafting|Experience|Boat cruise and rafting on the Narmada (seasonal).|In complex",
    "Shoolpaneshwar Wildlife Sanctuary|Nature|Forest sanctuary around the Narmada valley.|Surroundings"
  ],
  somnath: [
    "Bhalka Tirtha|Temple|Where Krishna was struck by the hunter's arrow.|Approx. 5 km",
    "Triveni Sangam, Somnath|Sacred Confluence|Meeting of Hiran, Kapila and Saraswati rivers.|Approx. 2 km",
    "Gir National Park Safari|Wildlife|Asiatic lion safari from Sasan Gir.|Approx. 65 km"
  ],
  dwarka: [
    "Shivrajpur Beach|Beach|Blue Flag beach near Dwarka for swimming.|Approx. 12 km",
    "Rukmini Devi Temple|Temple|Temple of Krishna's queen outside Dwarka town.|Approx. 2 km",
    "Gopi Talav|Sacred Pond|Pond linked to Krishna and the gopis' legend.|Approx. 20 km"
  ],
  "rann-of-kutch": [
    "Kalo Dungar (Black Hill) Sunset|Viewpoint|Highest point of Kutch with magnetic-hill road.|Approx. 25 km from Dhordo",
    "Hodka & Ludiya Craft Villages|Village|Embroidery, leather and Rogan art villages of Kutch.|Surroundings",
    "Mandvi Beach & Vijay Vilas Palace|Beach / Palace|Beach town and royal palace on the Kutch coast.|Approx. 150 km"
  ]
};
Object.assign(EXTRA_SPOTS, {
  thiruparankundram: [
    "Meenakshi Amman Temple, Madurai|Temple|The great goddess temple of Madurai, minutes away.|Approx. 8 km",
    "Thirumalai Nayakkar Mahal|Palace|Grand Nayak palace with giant pillars in Madurai.|Approx. 9 km",
    "Samanar Hills Jain Caves|Heritage|Ancient Jain cave beds and carvings near Madurai.|Approx. 12 km",
    "Vandiyur Mariamman Teppakulam|Sacred Tank|Vast temple tank famous for the float festival.|Approx. 10 km"
  ],
  swamimalai: [
    "Mahamaham Tank, Kumbakonam|Sacred Tank|The great festival tank of Kumbakonam.|Approx. 6 km",
    "Adi Kumbeswarar Temple|Temple|Central Shiva temple of Kumbakonam.|Approx. 6 km",
    "Darasuram Airavatesvara Temple|UNESCO Heritage|Chola temple masterpiece near Kumbakonam.|Approx. 10 km",
    "Thanjavur Big Temple|UNESCO Heritage|Brihadeeswarar temple, the Chola granite wonder.|Approx. 40 km"
  ],
  thiruthani: [
    "Tirupati Balaji Temple (Tirumala)|Temple|Venkateswara temple, an easy drive from Thiruthani.|Approx. 65 km",
    "Nagari Hills Viewpoints|Nature|Rocky hill views on the Andhra border.|Surroundings",
    "Sri Kalahasti Temple|Temple|Vayu linga temple near Tirupati.|Approx. 85 km",
    "Chennai Day Trip|City|Marina Beach and Kapaleeshwarar temple in Chennai.|Approx. 85 km"
  ],
  pazhamudhircholai: [
    "Meenakshi Amman Temple, Madurai|Temple|Madurai's iconic goddess temple.|Approx. 25 km",
    "Thiruparankundram Murugan Temple|Temple|Arupadai Veedu 1 near Madurai.|Approx. 30 km",
    "Gandhi Memorial Museum, Madurai|Museum|Museum in the Tamukkam palace with Gandhi's blood-stained cloth.|Approx. 24 km",
    "Vaigai Dam|Dam|Reservoir gardens on the Madurai\u2013Theni road.|Approx. 70 km"
  ],
  trichy: [
    "Samayapuram Mariamman Temple|Temple|Famous goddess temple north of Trichy.|Approx. 12 km",
    "Thiruvanaikaval Jambukeswarar Temple|Temple|Water-element Shiva temple near Srirangam.|Approx. 8 km",
    "St. Joseph's Church & Teppakulam|Heritage|Old church and temple tank in Trichy city.|In town",
    "Puliyancholai Falls|Waterfall|Forest falls at the Kolli hills foothills.|Approx. 70 km"
  ],
  kumbakonam: [
    "Darasuram Airavatesvara Temple|UNESCO Heritage|Chola masterpiece with stone chariot mandapam.|Approx. 4 km",
    "Swamimalai Murugan Temple|Temple|Arupadai Veedu 4 near Kumbakonam.|Approx. 6 km",
    "Navagraha Temples Circuit|Temple|Nine planet temples around Kumbakonam.|Surroundings",
    "Thiruvidaimarudur Mahalingeswarar Temple|Temple|Vast Shiva temple with fine sculpture.|Approx. 9 km"
  ],
  coimbatore: [
    "Valparai Tea Hills|Hill Station|Tea estates and waterfalls in the Anamalai hills.|Approx. 105 km",
    "Palani Murugan Temple|Temple|Arupadai Veedu hill temple east of Coimbatore.|Approx. 105 km",
    "Ooty & Nilgiri Hills|Hill Station|Queen of hill stations via Mettupalayam ghat.|Approx. 85 km",
    "Kovai Kutralam Falls|Waterfall|Forest waterfall near Siruvani.|Approx. 35 km"
  ],
  yercaud: [
    "Salem City & Sugavaneswarar Temple|City|Steel city at the Yercaud foothills.|Approx. 30 km",
    "Mettur Dam|Dam|The great Kaveri dam and park.|Approx. 80 km",
    "Shevaroy Temple & Bear's Cave|Temple|Hilltop temple and cave on the Servarayan peak.|Approx. 5 km",
    "Kolli Hills & Agaya Gangai Falls|Hill Station|Hairpin-bend hills with a 300-feet waterfall.|Approx. 95 km"
  ],
  thiruvananthapuram: [
    "Kovalam Lighthouse Beach|Beach|Kerala's classic beach resort south of the city.|Approx. 16 km",
    "Poovar Backwaters & Golden Beach|Nature|Boat ride where river, lake and sea meet.|Approx. 30 km",
    "Kanyakumari Sunrise Point|Coastal|India's southern tip, a scenic coastal drive away.|Approx. 90 km",
    "Varkala Cliff Beach|Beach|Cliff-top beach and Janardhana temple north of the city.|Approx. 45 km"
  ],
  thekkady: [
    "Munnar Tea Hills|Hill Station|Tea gardens and viewpoints north of Thekkady.|Approx. 90 km",
    "Chellarkovil Viewpoint|Viewpoint|Views over Tamil Nadu plains from the ghat edge.|Approx. 15 km",
    "Mangala Devi Temple|Temple|Ancient hill temple inside Periyar reserve (festival access).|Forest area",
    "Vagamon Meadows|Hill Station|Rolling green meadows and pine forests.|Approx. 45 km"
  ],
  kovalam: [
    "Sree Padmanabhaswamy Temple, Trivandrum|Temple|The famed Vishnu temple in the capital.|Approx. 16 km",
    "Poovar Island & Backwaters|Nature|Boat through backwaters to the golden beach.|Approx. 18 km",
    "Vizhinjam Fishing Harbour & Aquarium|Harbour|Fishing harbour and marine aquarium near Kovalam.|Approx. 3 km",
    "Aazhimala Shiva Statue|Landmark|Giant Shiva statue by the sea at Aazhimala.|Approx. 20 km"
  ],
  guruvayur: [
    "Thrissur Vadakkunnathan Temple|Temple|Ancient Shiva temple and Pooram festival ground.|Approx. 30 km",
    "Chavakkad Beach|Beach|Quiet beach near Guruvayur town.|Approx. 5 km",
    "Athirapally Waterfalls|Waterfall|Kerala's largest waterfall in the forest.|Approx. 75 km",
    "Kodungallur Bhagavathy Temple|Temple|Famous goddess temple of central Kerala.|Approx. 40 km"
  ],
  udupi: [
    "Murudeshwar Shiva Statue|Temple Coast|Giant Shiva by the sea north of Udupi.|Approx. 100 km",
    "Manipal University Town & Museum|City|Student town with anatomy and heritage museums.|Approx. 5 km",
    "Kollur Mookambika Temple|Temple|Goddess temple in the Kodachadri foothills.|Approx. 75 km",
    "Maravanthe Beach|Beach|Where highway runs between sea and river.|Approx. 55 km"
  ],
  gokarna: [
    "Yana Rocks|Nature|Towering black karst rock formations in forest.|Approx. 55 km",
    "Murudeshwar Temple & Statue|Temple Coast|Sea-facing Shiva statue south of Gokarna.|Approx. 75 km",
    "Karwar Beach & Kali River|Beach|Quiet harbour town near the Goa border.|Approx. 60 km",
    "Mirjan Fort|Fort|Laterite fort ruins near Kumta.|Approx. 25 km"
  ],
  chikmagalur: [
    "Belur & Halebidu Temples|UNESCO Heritage|Hoysala temple masterpieces near Hassan.|Approx. 55\u201370 km",
    "Kemmanagundi Hill Station|Hill Station|Rose gardens and Z-point viewpoints.|Approx. 55 km",
    "Bhadra Wildlife Sanctuary|Wildlife|Tiger reserve safaris near Lakkavalli.|Approx. 40 km",
    "Hirekolale Lake|Lake|Sunset lake below the Mullayanagiri range.|Approx. 10 km"
  ],
  murudeshwar: [
    "Gokarna Beaches|Beach|Om Beach and temple town north of Murudeshwar.|Approx. 75 km",
    "Udupi Krishna Matha|Temple|Krishna temple town south along the coast.|Approx. 100 km",
    "Jog Falls|Waterfall|One of India's tallest plunge waterfalls.|Approx. 95 km",
    "Idagunji Ganapati Temple|Temple|Famous Ganesh temple near Honnavar.|Approx. 20 km"
  ],
  badami: [
    "Pattadakal Temple Complex|UNESCO Heritage|Chalukya temple village on the Malaprabha.|Approx. 22 km",
    "Aihole Temple Village|Heritage|Cradle of Indian temple architecture.|Approx. 35 km",
    "Mahakuta Temples|Temple|Forest temple complex with a sacred spring.|Approx. 15 km",
    "Hampi Ruins|UNESCO Heritage|Vijayanagara capital ruins east of Badami.|Approx. 140 km"
  ],
  vijayawada: [
    "Mangalagiri Panakala Narasimha Temple|Temple|Hill temple famous for jaggery-water offering.|Approx. 12 km",
    "Kondapalli Fort & Toys Village|Fort / Craft|Hill fort and wooden toy-making village.|Approx. 25 km",
    "Amaravati Buddhist Stupa & Museum|Heritage|Ancient Buddhist capital on the Krishna.|Approx. 35 km",
    "Hamsaladeevi Beach|Beach|Where Krishna meets the Bay of Bengal.|Approx. 85 km"
  ],
  srisailam: [
    "Ahobilam Narasimha Temples|Temple|Nine Narasimha shrines in Nallamala forest.|Approx. 140 km",
    "Mahanandi Temple|Temple|Shiva temple with crystal-clear sacred pools.|Approx. 140 km",
    "Nagarjuna Sagar Dam|Dam|Great Krishna dam east of Srisailam.|Approx. 180 km",
    "Paladhara Panchadhara Falls|Waterfall|Forest streams near Srisailam town.|Approx. 5 km"
  ],
  lepakshi: [
    "Bengaluru City Sights|City|Cubbon Park, Lalbagh and Bangalore Palace.|Approx. 120 km",
    "Hindupur Town & Temples|Town|Nearest town for Lepakshi stays and food.|Approx. 15 km",
    "Penukonda Fort|Fort|Vijayanagara-era hill fort nearby.|Approx. 55 km",
    "Nandi Hills Sunrise|Viewpoint|Tipu's drop and sunrise views near Bengaluru.|Approx. 90 km"
  ],
  gandikota: [
    "Belum Caves|Caves|India's second-largest cave system with guided paths.|Approx. 60 km",
    "Kadapa City & Ameen Peer Dargah|City|District city with a famous Sufi dargah.|Approx. 80 km",
    "Ahobilam Narasimha Temples|Temple|Forest Narasimha shrines in Nallamala hills.|Approx. 110 km",
    "Mylavaram Dam & Reservoir|Dam|Scenic reservoir near Gandikota.|Approx. 25 km"
  ],
  hyderabad: [
    "Ramoji Film City|Theme Park|World's largest film studio complex day trip.|Approx. 30 km",
    "Yadadri Lakshmi Narasimha Temple|Temple|Grand new hill temple east of Hyderabad.|Approx. 65 km",
    "Bhongir Fort|Fort|Monolithic rock fort on the Warangal highway.|Approx. 50 km",
    "Nagarjuna Sagar Dam|Dam|Great Krishna dam and Buddhist island museum.|Approx. 165 km"
  ],
  mumbai: [
    "Lonavala Hill Station|Hill Station|Monsoon waterfalls and Tiger Point near Mumbai.|Approx. 80 km",
    "Alibaug Beaches & Kolaba Fort|Beach|Ferry to beach town with a sea fort.|Ferry from Gateway",
    "Sanjay Gandhi National Park & Kanheri Caves|Nature / Caves|Forest and Buddhist caves inside Mumbai.|Borivali",
    "Matheran Hill Station|Hill Station|Vehicle-free hill station with toy train.|Approx. 90 km"
  ],
  shirdi: [
    "Trimbakeshwar Jyotirlinga, Nashik|Temple|Jyotirlinga temple near Nashik city.|Approx. 115 km",
    "Ellora Caves & Grishneshwar|UNESCO Caves|Kailasa temple and Jyotirlinga near Aurangabad.|Approx. 110 km",
    "Bhandardara Lake & Randha Falls|Nature|Dam lake and waterfalls in the Sahyadris.|Approx. 75 km",
    "Sai Teerth Theme Park|Experience|Devotional theme park in Shirdi.|In town"
  ],
  goa: [
    "Panaji Latin Quarter|Heritage|Fontainhas colourful lanes and Mandovi cruises.|North Goa",
    "Old Goa Churches|UNESCO Heritage|Bom Jesus and Se Cathedral complex.|Approx. 10 km from Panaji",
    "Dudhsagar Waterfalls|Waterfall|Four-tiered falls in Bhagwan Mahavir sanctuary.|Approx. 60 km",
    "Palolem Beach, South Goa|Beach|Goa's most beautiful crescent beach.|South Goa"
  ],
  jaipur: [
    "Pushkar Brahma Temple & Lake|Temple Town|Sacred lake town west of Jaipur.|Approx. 145 km",
    "Ajmer Sharif Dargah|Shrine|Sufi dargah in Ajmer city.|Approx. 135 km",
    "Abhaneri Chand Baori Stepwell|Heritage|One of India's deepest stepwells.|Approx. 95 km",
    "Nahargarh Fort Sunset|Fort|Hill fort with Jaipur city views at sunset.|Approx. 8 km"
  ],
  udaipur: [
    "Kumbhalgarh Fort & Wall|Fort|Mewar fort with the second-longest wall in the world.|Approx. 85 km",
    "Ranakpur Jain Temples|Temple|Marble Jain temples with 1,444 carved pillars.|Approx. 95 km",
    "Eklingji & Nagda Temples|Temple|Ancient Shiva temples north of Udaipur.|Approx. 22 km",
    "Fateh Sagar Lake & Moti Magri|Lake|Lake promenade and Maharana Pratap memorial.|In town"
  ],
  delhi: [
    "Old Delhi Food Walk|Food|Chandni Chowk parathas, kebabs and jalebi.|Old Delhi",
    "Akshardham Temple|Temple|Carved Swaminarayan temple in East Delhi.|East Delhi",
    "Qutub Minar & Mehrauli|UNESCO Heritage|Minaret complex and archaeological park.|South Delhi",
    "Agra Taj Mahal Day Trip|UNESCO Wonder|Sunrise at the Taj via Yamuna Expressway.|Approx. 230 km"
  ],
  varanasi: [
    "Prayagraj Triveni Sangam|Sacred Confluence|Kumbh city where three rivers meet.|Approx. 120 km",
    "Chunar Fort & Vindhyachal Temple|Fort / Temple|Ganga-side fort and Shakti Peetha day trip.|Approx. 40\u201370 km",
    "Ramnagar Fort & Museum|Fort|Maharaja of Banaras fort across the Ganga.|Approx. 14 km",
    "Banaras Hindu University & Bharat Kala Bhavan|Heritage|Vast campus and art museum.|In town"
  ],
  agra: [
    "Mathura\u2013Vrindavan Krishna Circuit|Temple City|Krishna birthplace and Prem Mandir.|Approx. 60 km",
    "Bharatpur Keoladeo Bird Sanctuary|Nature|UNESCO wetland of migratory birds.|Approx. 55 km",
    "Sikandra Akbar's Tomb|Heritage|Akbar's garden mausoleum on the Delhi road.|Approx. 10 km",
    "Itimad-ud-Daulah (Baby Taj)|Heritage|Marble inlay tomb that inspired the Taj.|In town"
  ],
  rishikesh: [
    "Haridwar Har Ki Pauri Aarti|Sacred Ghat|Ganga aarti at the gateway of the Ganga.|Approx. 25 km",
    "Neelkanth Mahadev Temple|Temple|Shiva temple in the hills above Rishikesh.|Approx. 32 km",
    "Beatles Ashram (Chaurasi Kutia)|Heritage|Abandoned ashram where the Beatles stayed.|In town",
    "Kunjapuri Temple Sunrise|Temple / Viewpoint|Hilltop goddess temple with Himalayan sunrise.|Approx. 25 km"
  ],
  haridwar: [
    "Rishikesh Yoga & Rafting|Spiritual / Adventure|Ashrams, bridges and Ganga rafting.|Approx. 25 km",
    "Rajaji National Park Safari|Wildlife|Elephant and tiger reserve near Haridwar.|Approx. 10 km",
    "Daksh Mahadev Temple, Kankhal|Temple|Ancient Shiva temple in Kankhal town.|Approx. 5 km",
    "Shantikunj Ashram|Spiritual|Gayatri Pariwar headquarters and museum.|Approx. 6 km"
  ],
  manali: [
    "Kasol & Parvati Valley|Nature|Riverside village and Manikaran hot springs.|Approx. 75 km",
    "Naggar Castle & Roerich Gallery|Heritage|Castle and Russian artist's estate in Kullu valley.|Approx. 22 km",
    "Jana Waterfall & Village|Waterfall|Forest waterfall with Himachali food stalls.|Approx. 35 km",
    "Kullu Dussehra Grounds & Raghunath Temple|Temple|Famous Dussehra town on the Beas.|Approx. 40 km"
  ],
  amritsar: [
    "Gobindgarh Fort|Fort|Maharaja Ranjit Singh's fort with museums and shows.|In town",
    "Partition Museum|Museum|World's first Partition museum in Town Hall.|In town",
    "Ram Tirath Temple|Temple|Valmiki ashram linked to Luv-Kush legend.|Approx. 11 km",
    "Pul Kanjari & Wagah Village Tour|Heritage|Historic village near the border ceremony.|Approx. 35 km"
  ],
  kolkata: [
    "Sundarbans Tiger Reserve|Wildlife|Mangrove boat safaris from Kolkata.|Approx. 100 km",
    "Shantiniketan Tagore Town|Heritage|Visva-Bharati and Sonajhuri haat.|Approx. 160 km",
    "Kalighat Kali Temple|Temple|One of the 51 Shakti Peethas in south Kolkata.|In town",
    "Eco Park, New Town|Park|India's largest urban park with replicas and lake.|Approx. 15 km"
  ],
  darjeeling: [
    "Kalimpong Hill Town|Hill Station|Orchid nurseries and Deolo hill views.|Approx. 50 km",
    "Mirik Lake & Tea Gardens|Lake|Boating lake near the Nepal border.|Approx. 50 km",
    "Sandakphu Trek Viewpoint|Trek|Highest point of West Bengal, Everest views.|Trek route",
    "Padmaja Naidu Himalayan Zoo|Nature|Red pandas and snow leopards breeding centre.|In town"
  ],
  puri: [
    "Konark Sun Temple|UNESCO Heritage|Stone chariot temple on the marine drive.|Approx. 35 km",
    "Chilika Lake Dolphins, Satapada|Nature|Irrawaddy dolphin boat rides.|Approx. 50 km",
    "Raghurajpur Heritage Village|Village|Pattachitra painting village near Puri.|Approx. 14 km",
    "Alarnath Temple, Brahmagiri|Temple|Vishnu temple visited during Anavasara period.|Approx. 25 km"
  ],
  ujjain: [
    "Omkareshwar Jyotirlinga|Temple|Island Jyotirlinga temple on the Narmada.|Approx. 135 km",
    "Indore Sarafa Food Street|Food|Night food market and Rajwada palace.|Approx. 55 km",
    "Dewas Chamunda Mata Temple|Temple|Hill goddess temple near Ujjain.|Approx. 40 km",
    "Sandipani Ashram|Heritage|Where Krishna and Balarama studied.|In town"
  ],
  srinagar: [
    "Gulmarg Gondola & Snow|Hill / Snow|Cable car to Apharwat peak meadows.|Approx. 50 km",
    "Pahalgam Lidder Valley|Hill Station|Betaab and Aru valleys by the Lidder.|Approx. 90 km",
    "Sonamarg Golden Meadows|Hill Station|Thajiwas glacier pony rides.|Approx. 80 km",
    "Doodhpathri Meadows|Nature|Quiet milky-stream meadows west of Srinagar.|Approx. 45 km"
  ],
  leh: [
    "Pangong Lake|Lake|Colour-changing high-altitude lake.|Approx. 160 km",
    "Nubra Valley Sand Dunes|Desert|Bactrian camels and Diskit monastery.|Approx. 160 km",
    "Sham Valley Monasteries (Alchi\u2013Likir)|Heritage|Ancient murals and Magnetic Hill.|Approx. 65 km",
    "Leh Palace & Shanti Stupa|Heritage|Palace ruins and white stupa above Leh town.|In town"
  ],
  kaziranga: [
    "Guwahati Kamakhya Temple|Temple|Shakti Peetha in Assam's capital.|Approx. 200 km",
    "Majuli River Island|Island / Culture|Satras and mask-making on the Brahmaputra.|Approx. 150 km",
    "Hollongapar Gibbon Sanctuary|Wildlife|India's only ape, the hoolock gibbon, in forest.|Approx. 110 km",
    "Tea Garden Tours, Jorhat|Experience|Assam tea estates and tasting near Jorhat.|Approx. 100 km"
  ],
  shillong: [
    "Cherrapunji Waterfalls & Root Bridges|Nature|Nohkalikai falls and double-decker root bridge.|Approx. 55 km",
    "Dawki Umngot River|Nature|Crystal-clear river boating at the Bangladesh border.|Approx. 85 km",
    "Mawlynnong Cleanest Village|Village|Asia's cleanest village and balancing rock.|Approx. 80 km",
    "Laitlum Grand Canyon|Viewpoint|Dramatic gorge viewpoint near Shillong.|Approx. 25 km"
  ],
  gangtok: [
    "Pelling Kanchenjunga Views|Hill Station|Sky walk and Pemayangtse monastery in West Sikkim.|Approx. 115 km",
    "Lachung & Yumthang Valley|Hill Station|Valley of Flowers and Zero Point snow.|Approx. 120 km",
    "Namchi Char Dham|Temple|Char Dham replicas and giant Shiva statue.|Approx. 78 km",
    "Ravangla Buddha Park|Landmark|130-feet Buddha facing the Himalayas.|Approx. 65 km"
  ]
});
var TIMINGS = {
  Temple: ["Morning & evening", "Free darshan"],
  Church: ["Daytime", "Free"],
  Mosque: ["Daytime", "Free"],
  Monastery: ["Daytime", "Entry ticket"],
  Beach: ["All day; sunset best", "Free"],
  Lake: ["Daytime", "Boating charges"],
  Waterfall: ["Daytime", "Free / nominal"],
  Fort: ["Daytime", "Entry ticket"],
  Palace: ["Daytime", "Entry ticket"],
  Museum: ["Daytime (check weekly holiday)", "Entry ticket"],
  Nature: ["Daytime", "Free / nominal"],
  Wildlife: ["Morning & afternoon", "Safari charges; book ahead"],
  Viewpoint: ["Daytime; sunrise/sunset best", "Free / nominal"],
  Heritage: ["Daytime", "Free / nominal"],
  Shopping: ["Daytime \u2013 evening", "Free entry"],
  Food: ["Daytime \u2013 night", "Pay for food"],
  Experience: ["Daytime", "Activity charges"],
  Adventure: ["Daytime, seasonal", "Activity charges"],
  Trek: ["Early morning start", "Guide charges"],
  Village: ["Daytime", "Free"],
  Dam: ["Daytime", "Free / nominal"],
  Gardens: ["Daytime", "Entry ticket"],
  "Hill Station": ["All day", "Free"],
  "Temple Town": ["Morning & evening", "Free darshan"],
  City: ["All day", "Free"],
  Landmark: ["All day", "Free"]
};
function parseSpot(s) {
  const [name = "", category = "Sightseeing", description = "", distance = "Nearby"] = s.split("|");
  const key = Object.keys(TIMINGS).find((k) => category.includes(k));
  const [timings, entryFee] = (key ? TIMINGS[key] : undefined) ?? ["Daytime", "Check locally"];
  return { name, category, description, distance, timings, entryFee };
}
var NEW_PACKAGES_2 = [
  {
    name: "Goa Complete \u2014 North, South & Old Goa",
    slug: "goa-complete",
    destinations: ["baga-calangute", "panaji", "old-goa", "palolem", "dudhsagar"],
    routeLabel: "Baga\u2013Calangute \u2192 Panaji \u2192 Old Goa \u2192 Palolem \u2192 Dudhsagar",
    days: 5,
    price: 24999,
    imageKey: "palolem",
    featured: true,
    hotel: "Taj Fort Aguada Resort & Spa, Candolim",
    summary: "All of Goa in one trip: party beaches of the north, Latin-quarter Panaji, UNESCO Old Goa churches, Palolem's crescent in the south and Dudhsagar falls.",
    itinerary: "Day 1: Arrive Goa, Baga\u2013Calangute beach evening and Tito's Lane.|Day 2: Fort Aguada, Candolim, Anjuna\u2013Vagator and Chapora Fort sunset.|Day 3: Panaji Fontainhas, Old Goa churches and Mandovi sunset cruise.|Day 4: Drive south to Palolem and Agonda beaches.|Day 5: Dudhsagar jeep trip (seasonal) or beach morning, then departure.",
    inclusions: "AC cab throughout|4 nights resort stay with breakfast|Sunset cruise tickets|Dudhsagar jeep (seasonal)"
  },
  {
    name: "Rajasthan Royal Circuit \u2014 Jaipur, Jodhpur, Jaisalmer",
    slug: "rajasthan-royal",
    destinations: ["jaipur", "jodhpur", "jaisalmer", "pushkar"],
    routeLabel: "Jaipur \u2192 Pushkar \u2192 Jodhpur \u2192 Jaisalmer",
    days: 6,
    price: 34999,
    imageKey: "jaisalmer",
    featured: true,
    hotel: "ITC Rajputana, Jaipur",
    summary: "Pink city forts, Pushkar's sacred lake, Jodhpur's blue lanes under Mehrangarh and a desert night at Sam dunes in golden Jaisalmer.",
    itinerary: "Day 1: Arrive Jaipur \u2014 Hawa Mahal, City Palace, bazaars.|Day 2: Amber Fort and Nahargarh sunset.|Day 3: Drive to Pushkar, Brahma temple and lake aarti, continue to Jodhpur.|Day 4: Mehrangarh Fort, blue city walk, Sardar Market.|Day 5: Drive to Jaisalmer, fort and havelis, Gadisar Lake.|Day 6: Sam sand dunes camel safari and desert camp night / departure.",
    inclusions: "AC cab throughout|5 nights hotel stay with breakfast|Licensed guides in Jaipur, Jodhpur & Jaisalmer|Camel safari at Sam dunes"
  },
  {
    name: "Himachal Hills \u2014 Shimla, Manali & Dharamshala",
    slug: "himachal-hills",
    destinations: ["shimla", "manali", "dharamshala"],
    routeLabel: "Shimla \u2192 Manali \u2192 Dharamshala",
    days: 6,
    price: 32999,
    imageKey: "shimla",
    featured: false,
    hotel: "The Himalayan, Manali",
    summary: "Colonial Shimla, snow-point Manali and Tibetan McLeod Ganj \u2014 Himachal's three classic hill towns in one smooth circuit.",
    itinerary: "Day 1: Arrive Shimla \u2014 Ridge, Mall Road, Christ Church.|Day 2: Kufri and Jakhoo temple, drive towards Manali.|Day 3: Manali \u2014 Hadimba temple, Old Manali cafes, Mall Road.|Day 4: Solang Valley snow activities and Atal Tunnel drive.|Day 5: Drive to Dharamshala, McLeod Ganj monasteries.|Day 6: Bhagsu waterfall and departure.",
    inclusions: "AC cab throughout|5 nights hotel stay with breakfast|Toy train ticket assistance (Shimla)"
  },
  {
    name: "North East Trail \u2014 Guwahati, Shillong & Kaziranga",
    slug: "northeast-trail",
    destinations: ["guwahati", "shillong", "cherrapunji", "kaziranga"],
    routeLabel: "Guwahati \u2192 Shillong \u2192 Cherrapunji \u2192 Kaziranga",
    days: 6,
    price: 36999,
    imageKey: "cherrapunji",
    featured: false,
    hotel: "Ri Kynjai, Umiam Lake",
    summary: "Kamakhya temple, Shillong's pine hills, Cherrapunji waterfalls and root bridges, ending with rhino safaris in Kaziranga.",
    itinerary: "Day 1: Arrive Guwahati \u2014 Kamakhya temple and Brahmaputra cruise.|Day 2: Drive to Shillong via Umiam Lake, Police Bazaar evening.|Day 3: Cherrapunji \u2014 Nohkalikai falls, Mawsmai cave, Seven Sisters.|Day 4: Dawki Umngot river and Mawlynnong village.|Day 5: Drive to Kaziranga, evening at Kohora.|Day 6: Morning jeep safari for one-horned rhinos, departure.",
    inclusions: "AC cab throughout|5 nights hotel stay with breakfast|Kaziranga jeep safari|Boat ride at Dawki"
  },
  {
    name: "Tamil Nadu Grand Circuit \u2014 Temples, Hills & Falls",
    slug: "tn-grand-circuit",
    destinations: ["chennai", "mahabalipuram", "kanchipuram", "thanjavur", "madurai", "rameswaram", "kanyakumari"],
    routeLabel: "Chennai \u2192 Mahabalipuram \u2192 Kanchipuram \u2192 Thanjavur \u2192 Madurai \u2192 Rameswaram \u2192 Kanyakumari",
    days: 8,
    price: 39999,
    imageKey: "madurai",
    featured: true,
    hotel: "Hotel Sangam, Madurai",
    summary: "The complete Tamil Nadu yatra: Chennai, Mahabalipuram's shore temple, Kanchipuram silk city, Thanjavur Big Temple, Madurai Meenakshi, Rameswaram island and Kanyakumari's three-sea sunrise.",
    itinerary: "Day 1: Arrive Chennai \u2014 Marina Beach, Kapaleeshwarar temple.|Day 2: Mahabalipuram shore temple and Pancha Rathas, Kanchipuram temples and silk shopping.|Day 3: Drive to Thanjavur, Brihadeeswarar Big Temple.|Day 4: Kumbakonam and Swamimalai, drive to Madurai.|Day 5: Meenakshi temple, Thiruparankundram and Pazhamudhircholai.|Day 6: Drive to Rameswaram over Pamban Bridge, temple darshan.|Day 7: Dhanushkodi and Arichal Munai, drive to Kanyakumari for sunset.|Day 8: Sunrise at Kanyakumari, Vivekananda Rock ferry, departure.",
    inclusions: "AC vehicle throughout|7 nights hotel stay with breakfast|Darshan guidance at major temples|All tolls, parking & driver charges"
  }
];
async function applyExpansion2(ctx) {
  const db = ctx.db();
  const states2 = await db.select().from(states);
  const stateIds = new Map(states2.map((s) => [s.slug, s.id]));
  const existing = await db.select().from(destinations);
  const bySlug = new Map(existing.map((d) => [d.slug, d]));
  let added = 0;
  let sort = existing.length + 100;
  for (const d of ALL_NEW_2) {
    if (bySlug.has(d.slug))
      continue;
    const stateId = stateIds.get(d.state);
    if (!stateId)
      continue;
    const [row] = await db.insert(destinations).values({
      stateId,
      name: d.name,
      slug: d.slug,
      tamilName: d.tamil,
      district: d.district,
      category: d.category,
      tagline: d.tagline,
      overview: d.overview,
      imageKey: d.slug,
      bestTime: d.best,
      idealDays: d.days,
      howToReach: d.reach,
      foodGuide: d.food,
      stayGuide: `Recommended hotel: ${d.hotel}|Book early on weekends and festival days for the best rooms|Stay near the main sights to save travel time`,
      tips: `Best season: ${d.best}.|Start early to beat crowds and heat.|Cover the surrounding spots listed below \u2014 they are the best of ${d.name}.`,
      featured: 0,
      recommendedHotel: d.hotel,
      sort: sort++
    }).returning();
    if (!row)
      continue;
    added++;
    bySlug.set(d.slug, row);
    for (const [j, s] of d.spots.entries()) {
      const a = parseSpot(s);
      await db.insert(attractions).values({
        destinationId: row.id,
        name: a.name,
        category: a.category,
        description: a.description,
        distance: a.distance,
        timings: a.timings,
        entryFee: a.entryFee,
        imageKey: "",
        sort: j
      });
    }
  }
  const allAttrs = await db.select().from(attractions);
  const namesByDest = new Map;
  const countByDest = new Map;
  for (const a of allAttrs) {
    if (!namesByDest.has(a.destinationId))
      namesByDest.set(a.destinationId, new Set);
    namesByDest.get(a.destinationId)?.add(a.name.toLowerCase());
    countByDest.set(a.destinationId, (countByDest.get(a.destinationId) ?? 0) + 1);
  }
  for (const [slug, spots] of Object.entries(EXTRA_SPOTS)) {
    const dest = bySlug.get(slug);
    if (!dest)
      continue;
    const have = namesByDest.get(dest.id) ?? new Set;
    let j = countByDest.get(dest.id) ?? 0;
    for (const s of spots) {
      const a = parseSpot(s);
      if (have.has(a.name.toLowerCase()))
        continue;
      await db.insert(attractions).values({
        destinationId: dest.id,
        name: a.name,
        category: a.category,
        description: a.description,
        distance: a.distance,
        timings: a.timings,
        entryFee: a.entryFee,
        imageKey: "",
        sort: j++
      });
    }
  }
  const pkgs = await db.select().from(packages);
  const pkgSlugs = new Set(pkgs.map((p) => p.slug));
  let pSort = pkgs.length + 100;
  for (const p of NEW_PACKAGES_2) {
    if (pkgSlugs.has(p.slug))
      continue;
    await db.insert(packages).values({
      name: p.name,
      slug: p.slug,
      destinationSlugs: JSON.stringify(p.destinations),
      routeLabel: p.routeLabel,
      durationDays: p.days,
      priceFrom: p.price,
      summary: p.summary,
      itinerary: p.itinerary,
      inclusions: p.inclusions,
      imageKey: p.imageKey,
      featured: p.featured ? 1 : 0,
      recommendedHotel: p.hotel,
      sort: pSort++
    });
  }
  return added;
}
var TN_DISTRICTS = [
  D({
    state: "tamil-nadu",
    name: "Gangaikonda Cholapuram",
    slug: "gangaikonda-cholapuram",
    tamil: "\u0B95\u0B99\u0BCD\u0B95\u0BC8\u0B95\u0BCA\u0BA3\u0BCD\u0B9F \u0B9A\u0BCB\u0BB4\u0BAA\u0BC1\u0BB0\u0BAE\u0BCD",
    district: "Ariyalur",
    category: "UNESCO Heritage",
    tagline: "Rajendra Chola's great capital temple",
    overview: "Rajendra Chola I built this capital after his Ganga expedition \u2014 the Brihadisvara temple here rivals Thanjavur's, a UNESCO 'Great Living Chola Temple'.",
    best: "October \u2013 March",
    days: "Day trip",
    reach: "Approx. 70 km from Thanjavur, 35 km from Kumbakonam.",
    food: "Signature: veg meals, filter coffee|Must try: local sweets near the temple|Where: eateries in Jayankondam town",
    hotel: "Hotel Tamilnadu (TTDC), Thanjavur \u2014 base for the Chola temple circuit",
    spots: [
      "Brihadisvara Temple, Gangaikonda Cholapuram|UNESCO Heritage|Rajendra Chola's 11th-century temple with a graceful vimana.|In town",
      "Chola Gangam Lake (Ponneri)|Lake|The vast lake Rajendra filled with Ganga water.|Approx. 2 km",
      "Ariyalur Fossil Museum & Sites|Museum|Cretaceous fossils from Ariyalur's ancient seabed.|Approx. 35 km",
      "Kumbakonam Temple Town|Temple Town|Mahamaham tank and ancient temples nearby.|Approx. 35 km",
      "Darasuram Airavatesvara Temple|UNESCO Heritage|Chola masterpiece near Kumbakonam.|Approx. 40 km",
      "Jayankondam Town Temples|Temple|Local Shiva and Vishnu temples in the nearest town.|Approx. 12 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Pichavaram & Chidambaram",
    slug: "pichavaram",
    tamil: "\u0BAA\u0BBF\u0B9A\u0BCD\u0B9A\u0BBE\u0BB5\u0BB0\u0BAE\u0BCD",
    district: "Cuddalore",
    category: "Nature / Temple",
    tagline: "Mangrove boating & Nataraja temple",
    overview: "Pichavaram's mangrove forest is one of the world's largest \u2014 boat through green canals, then visit Chidambaram's Nataraja temple and Cuddalore's Silver Beach.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Chidambaram railway station; Pichavaram approx. 15 km from Chidambaram.",
    food: "Signature: coastal seafood meals|Must try: filter coffee, veg meals in Chidambaram|Where: eateries near the temple and boat jetty",
    hotel: "Hotel Tamilnadu (TTDC), Chidambaram \u2014 stay near the Nataraja temple",
    spots: [
      "Pichavaram Mangrove Boating|Nature|Row through mangrove canals where roots rise from the water.|Boat jetty",
      "Thillai Nataraja Temple, Chidambaram|Temple|Shiva as cosmic dancer; one of the Pancha Bhoota temples (space).|Approx. 15 km",
      "Silver Beach, Cuddalore|Beach|Long beach near Cuddalore port town.|Approx. 45 km",
      "Thiruvanthipuram Devanatha Temple|Temple|Hill Vishnu temple near Cuddalore.|Approx. 50 km",
      "Vaitheeswaran Koil|Temple|Mars (Angaraka) Navagraha temple south of Chidambaram.|Approx. 30 km",
      "Sirkazhi Sattainathar Temple|Temple|Shiva temple linked to saint Thirugnana Sambandar.|Approx. 20 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Kalvarayan Hills",
    slug: "kalvarayan-hills",
    tamil: "\u0B95\u0BB2\u0BCD\u0BB5\u0BB0\u0BBE\u0BAF\u0BA9\u0BCD \u0BAE\u0BB2\u0BC8",
    district: "Kallakurichi",
    category: "Hill Station",
    tagline: "Eastern Ghats waterfalls & tribal villages",
    overview: "The Kalvarayan Hills are Kallakurichi district's green Eastern Ghats \u2014 Megam Falls, Periyar Falls, Gomukhi Dam and quiet tribal hill villages.",
    best: "October \u2013 February",
    days: "1\u20132 days",
    reach: "Approx. 60 km from Kallakurichi town via Vellimalai ghat road.",
    food: "Signature: hill-village meals, local honey|Must try: filter coffee, snacks at Vellimalai|Where: small eateries in hill villages",
    hotel: "Hotel Tamilnadu (TTDC), Kallakurichi \u2014 base for the Kalvarayan hills",
    spots: [
      "Megam Falls|Waterfall|Forest waterfall in the Kalvarayan hills.|Hill area",
      "Periyar Falls|Waterfall|Seasonal falls near the hill villages.|Hill area",
      "Gomukhi Dam & Reservoir|Dam|Scenic dam at the Kalvarayan foothills.|Approx. 35 km",
      "Vellimalai Viewpoints|Viewpoint|Ghat-road viewpoints over the plains.|Hill road",
      "Kallakurichi Town Temples|Temple|Local temples in the district town.|Approx. 60 km",
      "Thirukovilur Veeratteswarar Temple|Temple|Ancient Shiva temple on the Thenpennai river.|Approx. 45 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Karur",
    slug: "karur",
    tamil: "\u0B95\u0BB0\u0BC2\u0BB0\u0BCD",
    district: "Karur",
    category: "Temple Town",
    tagline: "Ancient Chera capital on the Amaravathi",
    overview: "Karur, the old Chera capital Vanji, sits where the Amaravathi meets the Kaveri \u2014 Pasupatheswarar temple, Kalyana Venkatesa Perumal and textile fame.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Karur railway junction; approx. 75 km from Trichy and Erode.",
    food: "Signature: veg meals, filter coffee|Must try: local sweets, biryani|Where: eateries near the bus stand",
    hotel: "Hotel Hemala, Karur \u2014 comfortable town hotel",
    spots: [
      "Pasupatheswarar Temple|Temple|Ancient Shiva temple linked to saint Pugal Chola.|In town",
      "Kalyana Venkatesa Perumal Temple|Temple|Vishnu temple on the Amaravathi bank at Thanthonimalai.|Approx. 5 km",
      "Thanthoni Hills & Temples|Temple|Hill shrines above Karur town.|Approx. 5 km",
      "Nerur Sadasiva Brahmendra Samadhi|Heritage|Samadhi of the saint on the Kaveri bank.|Approx. 12 km",
      "Amaravathi Riverfront|Nature|River views at the Kaveri confluence.|In town",
      "Kodumudi Magudeswarar Temple|Temple|Trimurti temple on the Kaveri near Karur.|Approx. 40 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Mayiladuthurai",
    slug: "mayiladuthurai",
    tamil: "\u0BAE\u0BAF\u0BBF\u0BB2\u0BBE\u0B9F\u0BC1\u0BA4\u0BC1\u0BB1\u0BC8",
    district: "Mayiladuthurai",
    category: "Temple Town",
    tagline: "Mayuranathar temple & Navagraha circuit",
    overview: "Mayiladuthurai on the Kaveri is famed for Mayuranathar temple where Parvathi worshipped as a peacock, and as a base for Navagraha temples like Vaitheeswaran Koil.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Mayiladuthurai railway junction; approx. 40 km from Kumbakonam.",
    food: "Signature: veg meals, filter coffee|Must try: local sweets, tiffin near the temple|Where: eateries around the temple streets",
    hotel: "Hotel Tamilnadu (TTDC), Mayiladuthurai \u2014 stay near the temple",
    spots: [
      "Mayuranathar Temple|Temple|Shiva temple where Goddess Parvathi worshipped as a peacock.|In town",
      "Vaitheeswaran Koil|Temple|Mars Navagraha temple famed for healing prayers.|Approx. 16 km",
      "Thirunallar Saneeswaran Temple|Temple|Saturn Navagraha temple near Karaikal.|Approx. 30 km",
      "Poompuhar Beach & Gallery|Heritage|Ancient Chola port where Kaveri meets the sea.|Approx. 25 km",
      "Tharangambadi (Tranquebar) Danish Fort|Fort|Danish colonial fort and beach town.|Approx. 30 km",
      "Sirkazhi Sattainathar Temple|Temple|Shiva temple of saint Sambandar's legend.|Approx. 20 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Namakkal",
    slug: "namakkal",
    tamil: "\u0BA8\u0BBE\u0BAE\u0B95\u0BCD\u0B95\u0BB2\u0BCD",
    district: "Namakkal",
    category: "Temple Town",
    tagline: "Giant Anjaneyar & rock fort town",
    overview: "Namakkal is famed for its 18-feet open-sky Anjaneyar, the Narasimha cave temple in the rock fort hill, and Kolli Hills' Agaya Gangai falls nearby.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Namakkal railway station; approx. 55 km from Salem and Erode.",
    food: "Signature: veg meals, filter coffee|Must try: local biryani, sweets|Where: eateries near the fort",
    hotel: "Hotel Tamilnadu (TTDC), Namakkal \u2014 stay near the Anjaneyar temple",
    spots: [
      "Namakkal Anjaneyar Temple|Temple|18-feet Hanuman idol worshipped in the open sky.|In town",
      "Narasimha Swamy Cave Temple|Temple|Rock-cut Vishnu cave temple in the fort hill.|In town",
      "Namakkal Rock Fort|Fort|Hill fort with views over the town.|In town",
      "Kolli Hills & Agaya Gangai Falls|Hill Station|70 hairpin bends to a 300-feet waterfall.|Approx. 55 km",
      "Tiruchengode Ardhanareeswarar Temple|Temple|Hill temple of half-Shiva half-Parvathi.|Approx. 35 km",
      "Jedarpalayam Dam & Kaveri Views|Dam|Kaveri barrage and picnic spot.|Approx. 35 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Perambalur",
    slug: "perambalur",
    tamil: "\u0BAA\u0BC6\u0BB0\u0BAE\u0BCD\u0BAA\u0BB2\u0BC2\u0BB0\u0BCD",
    district: "Perambalur",
    category: "Heritage",
    tagline: "Ranjankudi Fort & ancient temples",
    overview: "Perambalur district holds Ranjankudi's hill fort, Veppanthattai temples and the road to Gangaikonda Cholapuram \u2014 quiet heritage in central Tamil Nadu.",
    best: "October \u2013 March",
    days: "Day trip",
    reach: "On NH-38 between Trichy (55 km) and Chennai.",
    food: "Signature: veg meals, filter coffee|Must try: highway dhaba meals|Where: eateries in Perambalur town",
    hotel: "Hotel Tamilnadu (TTDC), Perambalur \u2014 highway stay",
    spots: [
      "Ranjankudi Fort|Fort|Hill fort with moat and views, linked to Arcot Nawabs' era.|Approx. 22 km",
      "Veppanthattai Madhura Kali Amman Temple|Temple|Popular goddess temple in Perambalur district.|Approx. 25 km",
      "Perambalur Town Temples|Temple|Local Shiva and Vishnu temples in town.|In town",
      "Gangaikonda Cholapuram Temple|UNESCO Heritage|Rajendra Chola's great temple east of Perambalur.|Approx. 65 km",
      "Thuraiyur & Pachamalai Hills|Nature|Green hill drives towards Pachamalai.|Approx. 40 km",
      "Ariyalur Fossil Sites|Museum|Ancient seabed fossils in the neighbouring district.|Approx. 40 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Pudukkottai & Sittanavasal",
    slug: "pudukkottai",
    tamil: "\u0BAA\u0BC1\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BCB\u0B9F\u0BCD\u0B9F\u0BC8",
    district: "Pudukkottai",
    category: "Heritage",
    tagline: "Cave paintings & Chettinad gateway",
    overview: "Pudukkottai district is Sittanavasal's Jain cave paintings, Thirumayam fort, Kudumiyanmalai music inscriptions and the gateway to Chettinad mansions.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Pudukkottai railway station; approx. 55 km from Trichy.",
    food: "Signature: Chettinad meals nearby|Must try: veg meals, filter coffee|Where: eateries in Pudukkottai town",
    hotel: "Hotel Tamilnadu (TTDC), Pudukkottai \u2014 town stay",
    spots: [
      "Sittanavasal Jain Cave Paintings|Heritage|7th-century Jain murals, the 'Ajanta of Tamil Nadu'.|Approx. 16 km",
      "Thirumayam Fort & Temples|Fort|Hill fort with Shiva and Vishnu cave temples.|Approx. 20 km",
      "Kudumiyanmalai Temple & Music Inscription|Temple|Shiva temple with ancient musical inscriptions.|Approx. 20 km",
      "Avudaiyarkoil Athmanathar Temple|Temple|Unique Shiva temple without an idol, famed for sculpture.|Approx. 45 km",
      "Karaikudi Chettinad Mansions|Heritage|Palatial Chettiar homes and Chettinad food.|Approx. 35 km",
      "Viralimalai Murugan Temple & Peacock Sanctuary|Temple / Nature|Hill Murugan temple with wild peacocks.|Approx. 30 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Arcot & Ranipet",
    slug: "arcot-ranipet",
    tamil: "\u0B86\u0BB1\u0BCD\u0B95\u0BBE\u0B9F\u0BC1 \u0BB0\u0BBE\u0BA3\u0BBF\u0BAA\u0BCD\u0BAA\u0BC7\u0B9F\u0BCD\u0B9F\u0BC8",
    district: "Ranipet",
    category: "Heritage",
    tagline: "Nawabs' Arcot on the Palar river",
    overview: "Arcot was the Nawabs' capital on the Palar \u2014 Delhi Gate, Jama Masjid, Mahendravadi cave temple and Vellore's fort a short drive away.",
    best: "October \u2013 March",
    days: "Day trip",
    reach: "Approx. 25 km from Vellore, 110 km from Chennai on NH-48.",
    food: "Signature: Arcot biryani and makkan peda sweets|Must try: filter coffee, kebabs|Where: eateries in Arcot town",
    hotel: "Hotel Surabi International, Vellore \u2014 base for Arcot\u2013Ranipet",
    spots: [
      "Arcot Delhi Gate & Fort Ruins|Heritage|Remains of the Nawabs' fort city on the Palar.|In town",
      "Arcot Jama Masjid & Nawab Tombs|Heritage|18th-century mosque and royal tombs.|In town",
      "Mahendravadi Cave Temple|Temple|Pallava rock-cut Vishnu cave temple.|Approx. 20 km",
      "Vellore Fort & Golden Temple|Fort / Temple|Moated fort and Sripuram Golden Temple nearby.|Approx. 25 km",
      "Wallajah Town Temples|Temple|Local temples in the Ranipet district town.|Approx. 10 km",
      "Palar River Views, Ranipet|Nature|Riverfront views in the district headquarters.|In town"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Karaikudi (Chettinad)",
    slug: "karaikudi",
    tamil: "\u0B95\u0BBE\u0BB0\u0BC8\u0B95\u0BCD\u0B95\u0BC1\u0B9F\u0BBF",
    district: "Sivagangai",
    category: "Heritage",
    tagline: "Chettinad mansions & fiery cuisine",
    overview: "Karaikudi is the heart of Chettinad \u2014 palatial mansions with Burma teak and Italian marble, antique markets, Athangudi tiles and legendary spicy cuisine.",
    best: "October \u2013 March",
    days: "1\u20132 days",
    reach: "Karaikudi railway station; approx. 90 km from Madurai.",
    food: "Signature: Chettinad chicken, kuzhi paniyaram, crab masala|Must try: Chettinad meals in a heritage home|Where: heritage restaurants in Karaikudi",
    hotel: "The Bangala, Karaikudi \u2014 heritage Chettinad home stay",
    spots: [
      "Chettinad Mansions, Kanadukathan|Heritage|Palatial Chettiar homes open for guided visits.|Approx. 15 km",
      "Athangudi Tile Making|Craft|Handmade patterned floor tiles of Chettinad.|Approx. 10 km",
      "Karaikudi Antique Market|Shopping|Burma teak, enamelware and antiques in the old bazaar.|In town",
      "Pillayarpatti Karpaga Vinayagar Temple|Temple|Rock-cut Ganesh temple, one of the oldest in Tamil Nadu.|Approx. 12 km",
      "Kundrakudi Murugan Temple|Temple|Hill Murugan temple near Karaikudi.|Approx. 10 km",
      "Thirukoshtiyur Sowmya Narayana Temple|Temple|Vishnu temple of Ramanuja's famous sermon.|Approx. 25 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Courtallam",
    slug: "courtallam",
    tamil: "\u0B95\u0BC1\u0BB1\u0BCD\u0BB1\u0BBE\u0BB2\u0BAE\u0BCD",
    district: "Tenkasi",
    category: "Waterfall",
    tagline: "Spa of South India",
    overview: "Courtallam's herbal waterfalls in the Western Ghats foothills are Tamil Nadu's beloved bathing falls \u2014 Main Falls, Five Falls, Old Courtallam and Tenkasi temple.",
    best: "June \u2013 September (falls season), Oct \u2013 Feb",
    days: "1\u20132 days",
    reach: "Tenkasi railway station approx. 6 km; approx. 60 km from Tirunelveli.",
    food: "Signature: border parotta & salna at Tenkasi|Must try: filter coffee, banana chips|Where: eateries near the falls and Tenkasi",
    hotel: "Hotel Tamilnadu (TTDC), Courtallam \u2014 stay near Main Falls",
    spots: [
      "Courtallam Main Falls (Peraruvi)|Waterfall|The main bathing falls below the Kutralanathar temple.|In town",
      "Five Falls (Aintharuvi)|Waterfall|Five streams falling together, a family favourite.|Approx. 4 km",
      "Old Courtallam Falls|Waterfall|Quieter falls on the Tenkasi road.|Approx. 5 km",
      "Kutralanathar Temple|Temple|Shiva temple beside Main Falls, shaped like a conch.|In town",
      "Tenkasi Kasi Viswanathar Temple|Temple|Towering gopuram temple in Tenkasi town.|Approx. 6 km",
      "Papanasam & Agasthiyar Falls|Waterfall|Sacred falls in Kalakkad forest near Ambasamudram.|Approx. 50 km",
      "Shenbagadevi & Thenaruvi Falls|Waterfall|Forest falls above Main Falls (guided path).|Approx. 3 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Yelagiri Hills",
    slug: "yelagiri",
    tamil: "\u0B8F\u0BB2\u0B95\u0BBF\u0BB0\u0BBF",
    district: "Tirupathur",
    category: "Hill Station",
    tagline: "Quiet lake hills near Vellore",
    overview: "Yelagiri is a gentle hill station of orchards, a boating lake, Swamimalai viewpoint treks and paragliding \u2014 an easy weekend from Chennai and Bengaluru.",
    best: "October \u2013 June",
    days: "2 days",
    reach: "Approx. 160 km from Chennai, 90 km from Vellore via Jolarpet.",
    food: "Signature: hill-village meals, fresh fruits|Must try: filter coffee, bakery snacks|Where: eateries around the lake",
    hotel: "Hotel Tamilnadu (TTDC), Yelagiri \u2014 lakeside hill stay",
    spots: [
      "Punganoor Lake & Boating|Lake|Boating lake at the heart of Yelagiri.|In town",
      "Swamimalai Hill Trek & Viewpoint|Trek|Highest point of Yelagiri with valley views.|Trek from Mangalam",
      "Nature Park & Musical Fountain|Gardens|Landscaped park near the lake.|In town",
      "Jalagamparai Waterfalls|Waterfall|Seasonal falls at the hill foot near Tirupathur.|Approx. 20 km",
      "Paragliding at Yelagiri|Adventure|Tandem paragliding in season.|In town",
      "Amirthi Zoological Park|Nature|Forest zoo on the Vellore side foothills.|Approx. 70 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Tiruppur & Avinashi",
    slug: "tiruppur",
    tamil: "\u0BA4\u0BBF\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD",
    district: "Tiruppur",
    category: "City / Temple",
    tagline: "Knitwear capital & Avinashi temple",
    overview: "Tiruppur, India's knitwear capital, pairs the ancient Avinashi Lingeshwarar temple with Amaravathi Dam crocodiles and garment shopping at factory prices.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Tiruppur railway station; approx. 55 km from Coimbatore.",
    food: "Signature: Kongu meals, filter coffee|Must try: biryani, local sweets|Where: eateries near the bus stand",
    hotel: "Hotel Maniam Classic, Tiruppur \u2014 comfortable city hotel",
    spots: [
      "Avinashi Lingeshwarar Temple|Temple|Ancient Shiva temple famed for the Sundarar crocodile legend.|Approx. 12 km",
      "Amaravathi Dam & Crocodile Park|Dam / Nature|Reservoir with mugger crocodile farm near Udumalai.|Approx. 70 km",
      "Tiruppur Garment Shopping|Shopping|Knitwear and garments at factory-outlet prices.|In town",
      "Sivanmalai Murugan Temple, Kangeyam|Temple|Hill Murugan temple in Tiruppur district.|Approx. 35 km",
      "Kodiveri Dam & Falls|Nature|Cascading check-dam falls on the Bhavani river.|Approx. 60 km",
      "Uthukuli Butter & Town Temples|Town|Famous Uthukuli butter town near Tiruppur.|Approx. 30 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Tiruvannamalai",
    slug: "tiruvannamalai",
    tamil: "\u0BA4\u0BBF\u0BB0\u0BC1\u0BB5\u0BA3\u0BCD\u0BA3\u0BBE\u0BAE\u0BB2\u0BC8",
    district: "Tiruvannamalai",
    category: "Temple Town",
    tagline: "Arunachala hill & Girivalam path",
    overview: "Tiruvannamalai is Shiva as fire \u2014 the vast Arunachaleswarar temple, the sacred Arunachala hill, 14-km Girivalam path and Ramana Maharshi's ashram.",
    best: "October \u2013 March (Karthigai Deepam Nov\u2013Dec)",
    days: "1\u20132 days",
    reach: "Tiruvannamalai railway station; approx. 195 km from Chennai, 85 km from Vellore.",
    food: "Signature: satvik meals, filter coffee|Must try: tiffin near the temple, local sweets|Where: eateries around the temple streets",
    hotel: "Hotel Arunai Anantha, Tiruvannamalai \u2014 stay near the temple",
    spots: [
      "Arunachaleswarar Temple|Temple|One of India's largest temple complexes, Shiva as fire element.|In town",
      "Girivalam Path around Arunachala|Pilgrimage|14-km sacred walk around the hill, famous on full-moon nights.|Around hill",
      "Sri Ramana Maharshi Ashram|Spiritual|Ashram of Ramana Maharshi at the hill foot.|In town",
      "Virupaksha & Skandashram Caves|Caves|Meditation caves on Arunachala hill.|Hill path",
      "Sathanur Dam & Crocodile Park|Dam|Reservoir gardens and crocodile farm.|Approx. 30 km",
      "Gingee Fort|Fort|Mighty hill fort in neighbouring Villupuram district.|Approx. 45 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Tiruvarur",
    slug: "tiruvarur",
    tamil: "\u0BA4\u0BBF\u0BB0\u0BC1\u0BB5\u0BBE\u0BB0\u0BC2\u0BB0\u0BCD",
    district: "Tiruvarur",
    category: "Temple Town",
    tagline: "Thyagaraja temple & Asia's largest chariot",
    overview: "Tiruvarur's Thyagaraja temple is a temple-city of music and festivals \u2014 its Azhi Ther is among Asia's largest temple chariots, beside the Kamalalayam tank.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Tiruvarur railway station; approx. 55 km from Thanjavur.",
    food: "Signature: veg meals, filter coffee|Must try: local sweets, tiffin near the temple|Where: eateries around the temple",
    hotel: "Hotel Tamilnadu (TTDC), Tiruvarur \u2014 stay near the temple",
    spots: [
      "Thyagaraja Temple, Tiruvarur|Temple|Vast Shiva temple-city linked to the Trinity of Carnatic music.|In town",
      "Azhi Ther Temple Chariot|Heritage|One of Asia's largest temple chariots.|In town",
      "Kamalalayam Temple Tank|Sacred Tank|One of India's largest temple tanks.|In town",
      "Muthupet Lagoon & Mangroves|Nature|Lagoon boating and mangrove forests near the coast.|Approx. 35 km",
      "Mannargudi Rajagopalaswamy Temple|Temple|Grand Vishnu temple, 'Dakshina Dwarka'.|Approx. 28 km",
      "Thanjavur Big Temple|UNESCO Heritage|Brihadeeswarar temple west of Tiruvarur.|Approx. 55 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Gingee Fort",
    slug: "gingee",
    tamil: "\u0B9A\u0BC6\u0B9E\u0BCD\u0B9A\u0BBF",
    district: "Villupuram",
    category: "Fort",
    tagline: "Troy of the East",
    overview: "Gingee Fort's three hill citadels \u2014 Rajagiri, Krishnagiri and Chandrayandurg \u2014 earned it the name 'Troy of the East' from the British, above Villupuram plains.",
    best: "October \u2013 February",
    days: "Day trip",
    reach: "Approx. 45 km from Tiruvannamalai, 160 km from Chennai.",
    food: "Signature: veg meals, filter coffee|Must try: snacks in Gingee town|Where: eateries near the fort entrance",
    hotel: "Hotel Tamilnadu (TTDC), Villupuram \u2014 base for Gingee fort",
    spots: [
      "Rajagiri Fort & Kalyana Mahal|Fort|Main citadel with granaries, gymnasium and palace tower.|In town",
      "Krishnagiri Fort (Gingee)|Fort|Second hill fort facing Rajagiri across the town.|In town",
      "Chandrayandurg Hill|Fort|Third citadel hill of the Gingee complex.|In town",
      "Venkataramana Temple, Gingee|Temple|Vijayanagara temple at the fort foot.|In town",
      "Villupuram Town Temples|Temple|District town temples and markets.|Approx. 35 km",
      "Tiruvannamalai Arunachaleswarar Temple|Temple|Great Shiva temple west of Gingee.|Approx. 45 km"
    ]
  }),
  D({
    state: "tamil-nadu",
    name: "Srivilliputhur",
    slug: "srivilliputhur",
    tamil: "\u0BB8\u0BCD\u0BB0\u0BC0\u0BB5\u0BBF\u0BB2\u0BCD\u0BB2\u0BBF\u0BAA\u0BC1\u0BA4\u0BCD\u0BA4\u0BC2\u0BB0\u0BCD",
    district: "Virudhunagar",
    category: "Temple Town",
    tagline: "Andal temple & Tamil Nadu's emblem gopuram",
    overview: "Srivilliputhur's Andal temple gopuram is the emblem of Tamil Nadu \u2014 birthplace of saint Andal, famed for palkova sweets and the Grizzled Squirrel sanctuary.",
    best: "October \u2013 March",
    days: "1 day",
    reach: "Srivilliputhur railway station; approx. 75 km from Madurai.",
    food: "Signature: Srivilliputhur palkova|Must try: filter coffee, veg meals|Where: palkova shops near the temple",
    hotel: "Hotel Tamilnadu (TTDC), Srivilliputhur \u2014 stay near the Andal temple",
    spots: [
      "Andal Temple & Emblem Gopuram|Temple|Andal's birthplace; its gopuram is Tamil Nadu's state emblem.|In town",
      "Vatapatrasayi Temple|Temple|Vishnu temple adjoining the Andal shrine.|In town",
      "Shenbaga Thoppu Grizzled Squirrel Sanctuary|Wildlife|Forest sanctuary of the rare grizzled giant squirrel.|Approx. 15 km",
      "Pilavakkal Dam & Gardens|Dam|Reservoir picnic spot near Watrap.|Approx. 25 km",
      "Thiruthangal Ninra Narayana Temple|Temple|Divya Desam Vishnu temple near Sivakasi.|Approx. 35 km",
      "Sivakasi Town & Fireworks Heritage|Town|India's fireworks and printing capital nearby.|Approx. 40 km"
    ]
  })
];
ALL_NEW_2.push(...TN_DISTRICTS);

// src/expand.ts
var NEW_STATES = [
  { name: "Telangana", slug: "telangana", tagline: "Charminar, biryani & a tech capital", description: "Hyderabad's old-city heritage and world-famous biryani.", imageKey: "hyderabad" },
  { name: "Maharashtra", slug: "maharashtra", tagline: "Mumbai dreams & Sai Baba's Shirdi", description: "India's financial capital and one of its most loved pilgrimage towns.", imageKey: "mumbai" },
  { name: "Goa", slug: "goa", tagline: "Beaches, shacks & susegad", description: "Golden beaches, Portuguese heritage and laid-back coastal life.", imageKey: "goa" },
  { name: "Rajasthan", slug: "rajasthan", tagline: "Forts, palaces & royal cities", description: "Jaipur's pink old city and Udaipur's lake palaces.", imageKey: "jaipur" },
  { name: "Delhi", slug: "delhi", tagline: "The capital of empires", description: "Mughal monuments, Lutyens' avenues and legendary street food.", imageKey: "delhi" },
  { name: "Uttar Pradesh", slug: "uttar-pradesh", tagline: "Taj Mahal & the eternal city", description: "Agra's Taj Mahal and Varanasi's sacred ghats.", imageKey: "agra" },
  { name: "Uttarakhand", slug: "uttarakhand", tagline: "Where the Ganga meets the Himalayas", description: "Rishikesh yoga ashrams and Haridwar's Ganga aarti.", imageKey: "rishikesh" },
  { name: "Himachal Pradesh", slug: "himachal-pradesh", tagline: "Snow peaks & mountain towns", description: "Manali's valleys, pine forests and Himalayan passes.", imageKey: "manali" },
  { name: "Punjab", slug: "punjab", tagline: "Golden Temple & hearty food", description: "Amritsar's Golden Temple and famous Punjabi hospitality.", imageKey: "amritsar" },
  { name: "West Bengal", slug: "west-bengal", tagline: "Kolkata soul & Darjeeling tea", description: "Howrah Bridge, trams, sweets and Himalayan tea gardens.", imageKey: "kolkata" },
  { name: "Odisha", slug: "odisha", tagline: "Jagannath's temple city", description: "Puri's Jagannath temple, Rath Yatra and golden beach.", imageKey: "puri" },
  { name: "Madhya Pradesh", slug: "madhya-pradesh", tagline: "Heart of India", description: "Ujjain's Mahakaleshwar Jyotirlinga on the Shipra.", imageKey: "ujjain" },
  { name: "Jammu & Kashmir", slug: "jammu-kashmir", tagline: "Paradise on earth", description: "Dal Lake houseboats and Mughal gardens in Srinagar.", imageKey: "srinagar" },
  { name: "Ladakh", slug: "ladakh", tagline: "High-altitude lakes & monasteries", description: "Pangong Lake, Leh palaces and stark Himalayan beauty.", imageKey: "leh" },
  { name: "Assam", slug: "assam", tagline: "Rhinos, tea & the Brahmaputra", description: "Kaziranga's one-horned rhinos and endless tea gardens.", imageKey: "kaziranga" },
  { name: "Meghalaya", slug: "meghalaya", tagline: "Abode of clouds", description: "Shillong's lakes, waterfalls and living root bridges nearby.", imageKey: "shillong" },
  { name: "Sikkim", slug: "sikkim", tagline: "Kanchenjunga views & monasteries", description: "Gangtok's mountain views and Buddhist heritage.", imageKey: "gangtok" }
];
var D2 = (d) => d;
var NEW_DESTINATIONS = [
  D2({
    state: "tamil-nadu",
    name: "Thiruparankundram",
    slug: "thiruparankundram",
    tamilName: "\u0BA4\u0BBF\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BB0\u0B99\u0BCD\u0B95\u0BC1\u0BA9\u0BCD\u0BB1\u0BAE\u0BCD",
    district: "Madurai",
    category: "Temple Town",
    tagline: "Arupadai Veedu 1 \u2014 where Murugan married Deivanai",
    overview: "The first of Murugan's six abodes (Arupadai Veedu). This rock-cut temple at the foot of Thiruparankundram hill near Madurai is where Murugan married Deivanai, daughter of Indra, after defeating the demon Surapadman.",
    bestTime: "October \u2013 March",
    idealDays: "Half day (with Madurai)",
    howToReach: "Approx. 8 km from Madurai city; buses and autos from Madurai railway station and Periyar bus stand.",
    food: "Signature: Madurai jigarthanda & kari dosai in the city|Must try: filter coffee and tiffin near the temple street|Where: eateries around the hill foot and in Madurai",
    stay: "Stay in Madurai city for the full Arupadai circuit base|Temple-side lodges for early darshan",
    tips: "Combine with Meenakshi temple and Pazhamudhircholai in one Madurai day.|Panguni festival wedding re-enactment is famous here.",
    hotel: "Hotel Sangam, Madurai \u2014 comfortable family hotel, easy base for Thiruparankundram, Meenakshi temple and Pazhamudhircholai",
    attractions: [
      ["Subramaniya Swamy Temple, Thiruparankundram", "Temple", "Ancient rock-cut Murugan temple with a towering gopuram against the granite hill; the divine wedding of Murugan and Deivanai is celebrated here.", "In town", "Morning & evening", "Free darshan"],
      ["Thiruparankundram Hill & Kasi Viswanathar Shrine", "Hill Shrine", "Steps up the hill lead to shrines and views over Madurai's plains and temple towers.", "Hilltop", "Daytime", "Free"],
      ["Saravana Poigai", "Sacred Tank", "The temple tank linked to Murugan's birth legend, busy during festivals.", "Near temple", "All day", "Free"]
    ]
  }),
  D2({
    state: "tamil-nadu",
    name: "Swamimalai",
    slug: "swamimalai",
    tamilName: "\u0B9A\u0BC1\u0BB5\u0BBE\u0BAE\u0BBF\u0BAE\u0BB2\u0BC8",
    district: "Thanjavur",
    category: "Temple Town",
    tagline: "Arupadai Veedu 4 \u2014 where Murugan taught Shiva",
    overview: "The fourth of the six abodes, near Kumbakonam. Here the child Murugan explained the meaning of the sacred 'Om' to his father Shiva \u2014 hence the name Swaminathan, the guru of his own father. The temple sits atop a small artificial hill of 60 steps.",
    bestTime: "October \u2013 March",
    idealDays: "Half day (with Kumbakonam)",
    howToReach: "Approx. 6 km from Kumbakonam; buses and autos from Kumbakonam railway station. Nearest airport Trichy.",
    food: "Signature: Kumbakonam degree coffee|Must try: traditional veg meals, murukku & sweets|Where: hotels in Kumbakonam town",
    stay: "Stay in Kumbakonam for the temple-town circuit|Small lodges near Swamimalai temple",
    tips: "Each of the 60 steps is named after a Tamil year.|Combine with Kumbakonam and Thanjavur temples.",
    hotel: "Hotel Raya's, Kumbakonam \u2014 well-known comfortable stay, approx. 6 km from Swamimalai temple",
    attractions: [
      ["Swaminatha Swamy Temple", "Temple", "Murugan as Swaminathan atop a 60-step hillock, with Shiva (Sundareswarar) and Parvathi shrines below \u2014 the guru-disciple legend carved in stone.", "In town", "Morning & evening", "Free darshan"],
      ["Kumbakonam Temple Circuit", "Temple Town", "Adi Kumbeswarar, Sarangapani and dozens of ancient temples in the neighbouring temple town.", "Approx. 6 km", "Morning & evening", "Free"],
      ["Cauvery River Ghats", "Riverfront", "Bathing ghats and riverside shrines along the Cauvery near Swamimalai.", "Approx. 2 km", "All day", "Free"]
    ]
  }),
  D2({
    state: "tamil-nadu",
    name: "Thiruthani",
    slug: "thiruthani",
    tamilName: "\u0BA4\u0BBF\u0BB0\u0BC1\u0BA4\u0BCD\u0BA4\u0BA3\u0BBF",
    district: "Tiruvallur",
    category: "Temple Town",
    tagline: "Arupadai Veedu 5 \u2014 where Murugan married Valli",
    overview: "The fifth of the six abodes, on a hill near the Tamil Nadu\u2013Andhra border. Thiruthani is where Murugan married Valli, and where he is believed to have regained his peace after the battle with Surapadman \u2014 'Thani' means the place that cooled his anger.",
    bestTime: "October \u2013 March",
    idealDays: "1 day",
    howToReach: "Thiruthani railway station on the Chennai\u2013Tirupati line; approx. 85 km from Chennai by road.",
    food: "Signature: temple prasadam & veg meals|Must try: tiffin and filter coffee near the hill foot|Where: hotels around the bus stand",
    stay: "Hill-foot lodges and small hotels for pilgrims|Day trip from Chennai or Tirupati is common",
    tips: "365 steps up the hill \u2014 one for each day of the year; vehicle road also available.|Aadi Krithigai festival draws huge crowds.",
    hotel: "Hotel Tamilnadu (TTDC), Thiruthani \u2014 government-run stay near the hill foot, convenient for early darshan",
    attractions: [
      ["Subramaniya Swamy Temple, Thiruthani Hill", "Temple", "Murugan with Valli and Deivanai on the hilltop, reached by 365 steps or the ghat road, with wide views of the plains.", "Hilltop, in town", "Early morning \u2013 night", "Free darshan"],
      ["Saravana Poigai & Indra Theertham", "Sacred Tanks", "Temple tanks at the hill foot where devotees bathe before climbing.", "Hill foot", "Daytime", "Free"],
      ["Veerattaneswarar Temple", "Temple", "Ancient Shiva temple in Thiruthani town, one of the sacred Ashta Veerattanam shrines.", "In town", "Morning & evening", "Free"]
    ]
  }),
  D2({
    state: "tamil-nadu",
    name: "Pazhamudhircholai",
    slug: "pazhamudhircholai",
    tamilName: "\u0BAA\u0BB4\u0BAE\u0BC1\u0BA4\u0BBF\u0BB0\u0BCD\u0B9A\u0BCD\u0B9A\u0BCB\u0BB2\u0BC8",
    district: "Madurai",
    category: "Temple Town",
    tagline: "Arupadai Veedu 6 \u2014 Murugan in the fruit orchard hills",
    overview: "The sixth and final abode, in the green Alagar hills near Madurai. Pazhamudhircholai means 'grove of ripe fruits' \u2014 legend tells of the aged saint Avvaiyar and Murugan's famous question about which fruit she wanted, hot or cold. Murugan stands here with both Valli and Deivanai.",
    bestTime: "October \u2013 March",
    idealDays: "Half day (with Madurai)",
    howToReach: "Approx. 25 km from Madurai via Alagar Kovil; buses from Madurai to Alagar Kovil, then autos up the hill.",
    food: "Signature: Madurai jigarthanda back in the city|Must try: coconut & fruit stalls on the hill road|Where: small eateries near Alagar Kovil",
    stay: "Stay in Madurai city|Forest-side lodges near Alagar Kovil are basic",
    tips: "Visit Alagar Kovil (Vishnu) on the way up.|Beware of monkeys \u2014 keep food packets closed.",
    hotel: "Hotel Sangam, Madurai \u2014 the comfortable base for Pazhamudhircholai and the Madurai Arupadai temples",
    attractions: [
      ["Pazhamudhircholai Murugan Temple", "Temple", "Murugan with Valli and Deivanai in a forested hill shrine, the last of the six abodes, linked to Avvaiyar's fruit legend.", "Alagar hills", "Morning & evening", "Free darshan"],
      ["Alagar Kovil (Kallazhagar Temple)", "Temple", "The Vishnu temple at the hill foot, centre of Madurai's Chithirai festival when Alagar enters the Vaigai.", "Hill foot", "Morning & evening", "Free"],
      ["Noopura Gangai", "Sacred Spring", "A perennial spring on the hill where devotees take a holy bath.", "Approx. 1 km uphill", "Daytime", "Free"]
    ]
  }),
  D2({
    state: "tamil-nadu",
    name: "Tiruchirappalli (Trichy)",
    slug: "trichy",
    tamilName: "\u0BA4\u0BBF\u0BB0\u0BC1\u0B9A\u0BCD\u0B9A\u0BBF\u0BB0\u0BBE\u0BAA\u0BCD\u0BAA\u0BB3\u0BCD\u0BB3\u0BBF",
    district: "Tiruchirappalli",
    category: "Heritage City",
    tagline: "Rockfort city on the Cauvery",
    overview: "Trichy is crowned by the Rockfort temple rising from an ancient rock, with Srirangam's vast Ranganathaswamy temple \u2014 one of the largest functioning temple complexes in the world \u2014 across the Cauvery.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Trichy international airport and a major railway junction; central hub for Thanjavur, Madurai and Kumbakonam.",
    food: "Signature: Trichy filter coffee, banana-leaf meals|Must try: Burma-style atho near the rockfort, jigarthanda|Where: old-city eateries around Rockfort & Srirangam",
    stay: "Hotels near the railway station & central bus stand|Heritage stays in Srirangam agraharam streets",
    tips: "Climb Rockfort at sunrise or sunset.|Srirangam needs half a day on its own.",
    hotel: "Hotel Sangam, Trichy \u2014 reliable central hotel near the railway station for Rockfort and Srirangam visits",
    attractions: [
      ["Rockfort Ucchi Pillayar Temple", "Temple", "A Ganesh temple atop an 83-metre rock reached by 417 steps, with the Thayumanaswamy Shiva temple midway and city views.", "City centre", "Morning & evening", "Free / nominal"],
      ["Sri Ranganathaswamy Temple, Srirangam", "Temple", "A temple-city of 21 gopurams on an island in the Cauvery \u2014 the foremost of the 108 Divya Desams.", "Approx. 7 km", "Morning & evening", "Free darshan"],
      ["Kallanai Dam (Grand Anicut)", "Heritage", "One of the world's oldest dams, built by Karikala Chola across the Cauvery nearly 2,000 years ago.", "Approx. 15 km", "Daytime", "Free"]
    ]
  }),
  D2({
    state: "tamil-nadu",
    name: "Kumbakonam",
    slug: "kumbakonam",
    tamilName: "\u0B95\u0BC1\u0BAE\u0BCD\u0BAA\u0B95\u0BCB\u0BA3\u0BAE\u0BCD",
    district: "Thanjavur",
    category: "Temple Town",
    tagline: "Temple town of the Mahamaham",
    overview: "Kumbakonam packs hundreds of ancient temples into one Cauvery-side town, famous for the Mahamaham festival every 12 years, degree coffee, silk sarees and bronze casting.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Kumbakonam railway station; road from Thanjavur (40 km) and Trichy (90 km).",
    food: "Signature: Kumbakonam degree coffee|Must try: kadappa, veg meals, murukku & sweets|Where: old-town coffee houses",
    stay: "Town hotels near the bus stand and temples|Heritage homestays in agraharam streets",
    tips: "Base here for Swamimalai and Navagraha temple circuit.|Temple mornings are calmest.",
    hotel: "Hotel Raya's, Kumbakonam \u2014 comfortable town hotel, ideal base for Kumbakonam and Swamimalai temples",
    attractions: [
      ["Adi Kumbeswarar Temple", "Temple", "The town's central Shiva temple linked to the Mahamaham legend of the nectar pot.", "In town", "Morning & evening", "Free"],
      ["Mahamaham Tank", "Sacred Tank", "The vast temple tank where lakhs bathe during the 12-year Mahamaham festival.", "In town", "All day", "Free"],
      ["Sarangapani Temple", "Temple", "A grand Vishnu temple with a chariot-shaped sanctum and towering gopuram.", "In town", "Morning & evening", "Free"]
    ]
  }),
  D2({
    state: "tamil-nadu",
    name: "Coimbatore",
    slug: "coimbatore",
    tamilName: "\u0B95\u0BCB\u0BAF\u0BAE\u0BCD\u0BAA\u0BC1\u0BA4\u0BCD\u0BA4\u0BC2\u0BB0\u0BCD",
    district: "Coimbatore",
    category: "Metro City",
    tagline: "Manchester of South India, gateway to the hills",
    overview: "Coimbatore blends textile-city energy with the Isha Yoga Centre's 112-ft Adiyogi, Marudhamalai Murugan temple and easy escapes to Ooty, Valparai and the Western Ghats.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Coimbatore international airport and major railway junction; gateway to Ooty and Palani.",
    food: "Signature: Kovai biryani, filter coffee|Must try: Annapoorna-style sambar idli, street chaat|Where: RS Puram and Gandhipuram eateries",
    stay: "Business hotels in RS Puram & Avinashi Road|Resorts near Isha and the foothills",
    tips: "Adiyogi light show in the evening is spectacular.|Combine with Ooty or Palani trips.",
    hotel: "The Residency Towers, Coimbatore \u2014 central, comfortable hotel for city and Isha visits",
    attractions: [
      ["Adiyogi Shiva Statue, Isha Yoga Centre", "Landmark", "The 112-feet Adiyogi bust at the foothills of Velliangiri, with Dhyanalinga and evening light show.", "Approx. 30 km", "Daytime \u2013 evening show", "Free entry"],
      ["Marudhamalai Murugan Temple", "Temple", "A hill temple of Murugan on the city's western edge, popular with devotees.", "Approx. 15 km", "Morning & evening", "Free"],
      ["Gedee Car Museum & VOC Park", "Museum", "Vintage cars and a city park-zoo in the heart of Coimbatore.", "City centre", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "tamil-nadu",
    name: "Yercaud",
    slug: "yercaud",
    tamilName: "\u0B8F\u0BB1\u0BCD\u0B95\u0BBE\u0B9F\u0BC1",
    district: "Salem",
    category: "Hill Station",
    tagline: "Jewel of the Shevaroy hills",
    overview: "A quiet coffee-and-orange hill station above Salem, centred on a pretty lake with boating, viewpoints over the plains and cool Shevaroy breezes \u2014 Tamil Nadu's most underrated weekend hill escape.",
    bestTime: "October \u2013 June",
    idealDays: "2 days",
    howToReach: "Approx. 30 km ghat road from Salem railway station; nearest airport Salem/Trichy.",
    food: "Signature: fresh coffee, oranges & jackfruit in season|Must try: bakery items and hot tiffin by the lake|Where: lake-road eateries",
    stay: "Lake-view hotels and coffee-estate resorts|Budget lodges near the bus stand",
    tips: "20 hairpin bends from Salem \u2014 drive carefully.|Lady's Seat at sunset for plains views.",
    hotel: "Grand Palace Hotel & Spa, Yercaud \u2014 hilltop stay with valley views near the lake",
    attractions: [
      ["Yercaud Lake & Boating", "Lake", "The emerald centrepiece lake with pedal boats and a shaded shore path.", "Town centre", "Daytime", "Boating charges"],
      ["Lady's Seat & Pagoda Point", "Viewpoint", "Cliff viewpoints over Salem city and the plains far below.", "Approx. 2\u20134 km", "Daytime; sunset best", "Nominal"],
      ["Killiyur Falls", "Waterfall", "A 90-feet waterfall in a green gorge, best after rains.", "Approx. 3 km", "Daytime", "Free"]
    ]
  }),
  D2({
    state: "kerala",
    name: "Thiruvananthapuram",
    slug: "thiruvananthapuram",
    tamilName: "\u0BA4\u0BBF\u0BB0\u0BC1\u0BB5\u0BA9\u0BA8\u0BCD\u0BA4\u0BAA\u0BC1\u0BB0\u0BAE\u0BCD",
    district: "Thiruvananthapuram",
    category: "Heritage City",
    tagline: "Kerala's capital of the Padmanabha temple",
    overview: "Kerala's capital revolves around the Sree Padmanabhaswamy Temple, among the richest temples in the world, with palaces, museums and Kovalam beach a short drive away.",
    bestTime: "October \u2013 March",
    idealDays: "2 days",
    howToReach: "Thiruvananthapuram international airport and railway station; approx. 90 km from Kanyakumari.",
    food: "Signature: Kerala sadya, appam & stew|Must try: banana fry, filter coffee, seafood meals|Where: East Fort and MG Road eateries",
    stay: "City hotels near MG Road & East Fort|Beach stays at Kovalam",
    tips: "Strict dress code at Padmanabhaswamy temple.|Combine with Kovalam and Kanyakumari.",
    hotel: "Uday Samudra Leisure Beach Hotel, Kovalam \u2014 beachside stay near Thiruvananthapuram, great after temple visits",
    attractions: [
      ["Sree Padmanabhaswamy Temple", "Temple", "Vishnu reclining on Anantha, famed for its vaults of treasure and Dravidian-Kerala architecture.", "East Fort", "Morning & evening", "Free darshan"],
      ["Napier Museum & Zoo", "Museum", "A 19th-century Indo-Saracenic museum and one of India's oldest zoos in green gardens.", "City centre", "Daytime (closed Mondays)", "Entry ticket"],
      ["Kuthiramalika Palace", "Palace", "The 'palace of horses' beside the temple, with carved wooden brackets and royal collections.", "East Fort", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "kerala",
    name: "Thekkady (Periyar)",
    slug: "thekkady",
    tamilName: "\u0BA4\u0BC7\u0B95\u0BCD\u0B95\u0B9F\u0BBF",
    district: "Idukki",
    category: "Wildlife",
    tagline: "Boat rides among elephants",
    overview: "Periyar Tiger Reserve's lake winds through forested hills where elephants, gaur and deer come to drink \u2014 Thekkady pairs wildlife boating with spice gardens and bamboo rafting.",
    bestTime: "October \u2013 May",
    idealDays: "2 days",
    howToReach: "Road from Madurai (approx. 140 km) and Kochi (approx. 190 km); nearest railhead Kottayam.",
    food: "Signature: Kerala meals with fresh spices|Must try: cardamom tea, banana fry, tribal honey|Where: Kumily town eateries",
    stay: "Jungle resorts and spice-estate homestays in Kumily|KTDC hotels inside the reserve",
    tips: "Book Periyar boat tickets online early \u2014 morning boats see more animals.|Carry a jacket for boat rides.",
    hotel: "Spice Village, Thekkady \u2014 eco-resort in a spice garden near the Periyar reserve gate",
    attractions: [
      ["Periyar Lake Boat Safari", "Wildlife", "Cruise the forest lake watching elephants, sambar, gaur and birds along the shores.", "Inside reserve", "Morning & afternoon boats", "Boat ticket; book online"],
      ["Spice Plantation Tour", "Experience", "Walk cardamom, pepper, vanilla and cinnamon gardens with a guide.", "Kumily", "Daytime", "Tour charges"],
      ["Kathakali & Kalaripayattu Shows", "Culture", "Evening performances of Kerala's dance-drama and martial art in Kumily.", "Kumily town", "Evening", "Show ticket"]
    ]
  }),
  D2({
    state: "kerala",
    name: "Kovalam",
    slug: "kovalam",
    tamilName: "\u0B95\u0BCB\u0BB5\u0BB3\u0BAE\u0BCD",
    district: "Thiruvananthapuram",
    category: "Beach",
    tagline: "Lighthouse beach of Kerala",
    overview: "A crescent of three beaches under a red-and-white lighthouse, Kovalam is Kerala's classic beach resort \u2014 ayurveda, seafood shacks and sunset over the Arabian Sea.",
    bestTime: "October \u2013 March",
    idealDays: "2 days",
    howToReach: "Approx. 16 km from Thiruvananthapuram airport and railway station.",
    food: "Signature: grilled seafood, fish curry meals|Must try: banana fry, fresh juices at beach cafes|Where: Lighthouse Beach shacks",
    stay: "Beach resorts above Lighthouse Beach|Ayurveda resorts and homestays inland",
    tips: "Swim only in lifeguard zones.|Sunset from the lighthouse top.",
    hotel: "Uday Samudra Leisure Beach Hotel, Kovalam \u2014 beachfront rooms and pool by Lighthouse Beach",
    attractions: [
      ["Lighthouse Beach", "Beach", "The main crescent beach with the striped Vizhinjam lighthouse you can climb.", "In town", "All day; sunset best", "Lighthouse ticket"],
      ["Hawah Beach & Samudra Beach", "Beach", "Quieter neighbouring coves for walks and fishing-boat views.", "Approx. 1 km", "All day", "Free"],
      ["Ayurveda & Yoga Centres", "Wellness", "Traditional Kerala ayurvedic treatments and beach yoga sessions.", "In town", "Daytime", "Treatment charges"]
    ]
  }),
  D2({
    state: "kerala",
    name: "Guruvayur",
    slug: "guruvayur",
    tamilName: "\u0B95\u0BC1\u0BB0\u0BC1\u0BB5\u0BBE\u0BAF\u0BC2\u0BB0\u0BCD",
    district: "Thrissur",
    category: "Temple Town",
    tagline: "Krishna's Dwarka of the South",
    overview: "One of Kerala's most sacred Krishna temples, Guruvayur draws devotees for darshan, weddings and the famous elephant sanctuary at Punnathur Kotta.",
    bestTime: "October \u2013 March",
    idealDays: "1 day",
    howToReach: "Guruvayur railway station; approx. 30 km from Thrissur, 80 km from Kochi airport.",
    food: "Signature: temple prasadam, Kerala sadya|Must try: banana chips, filter coffee|Where: veg hotels around the temple",
    stay: "Devaswom guest houses and hotels near the temple|Book ahead on Ekadashi days",
    tips: "Strict dress code \u2014 mundu/saree for darshan.|Non-Hindus are not permitted inside the temple.",
    hotel: "Hotel Guruvayur Gateway (KTDC), Guruvayur \u2014 comfortable stay a short walk from the temple",
    attractions: [
      ["Guruvayur Sri Krishna Temple", "Temple", "The beloved Krishna shrine where devotees offer thulabharam and witness the Seeveli elephant procession.", "In town", "Early morning \u2013 night", "Free darshan"],
      ["Punnathur Kotta Elephant Sanctuary", "Sanctuary", "Home to dozens of temple elephants in a former palace grounds.", "Approx. 3 km", "Daytime", "Entry ticket"],
      ["Mammiyoor Mahadeva Temple", "Temple", "The Shiva temple traditionally visited before Guruvayur darshan.", "Approx. 1 km", "Morning & evening", "Free"]
    ]
  }),
  D2({
    state: "karnataka",
    name: "Udupi",
    slug: "udupi",
    tamilName: "\u0B89\u0B9F\u0BC1\u0BAA\u0BCD\u0BAA\u0BBF",
    district: "Udupi",
    category: "Temple Town",
    tagline: "Krishna Matha and masala dosa's home",
    overview: "Udupi's Sri Krishna Matha, founded by Madhvacharya, is famed for darshan through the Kanakana Kindi window \u2014 and the town gave the world the Udupi vegetarian restaurant tradition.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Udupi railway station on the Konkan line; Mangaluru airport approx. 60 km.",
    food: "Signature: Udupi masala dosa, sambar & filter coffee|Must try: neer dosa, gadbad ice cream|Where: Car Street and town hotels",
    stay: "Hotels near the Krishna Matha and bus stand|Beach stays at Malpe",
    tips: "Combine with Malpe beach and St. Mary's Island boat.|Paryaya festival every two years is grand.",
    hotel: "Hotel Paradise Isle Beach Resort, Malpe \u2014 beachside stay near Udupi town and Krishna Matha",
    attractions: [
      ["Sri Krishna Matha, Udupi", "Temple", "Darshan of Krishna through the silver Kanakana Kindi window, surrounded by the Ashta Mathas.", "Car Street", "Morning \u2013 night", "Free darshan"],
      ["Malpe Beach & St. Mary's Island", "Beach / Island", "Golden beach and a boat ride to basalt-column islands in the Arabian Sea.", "Approx. 6 km", "Daytime boats", "Boat charges"],
      ["Kaup Lighthouse & Beach", "Beach", "A striped lighthouse on a rocky shore south of Udupi.", "Approx. 15 km", "Daytime", "Nominal"]
    ]
  }),
  D2({
    state: "karnataka",
    name: "Gokarna",
    slug: "gokarna",
    tamilName: "\u0B95\u0BCB\u0B95\u0BB0\u0BCD\u0BA3\u0BAE\u0BCD",
    district: "Uttara Kannada",
    category: "Beach / Temple Town",
    tagline: "Temple town with Om-shaped beach",
    overview: "Gokarna pairs the ancient Mahabaleshwar Shiva temple with a string of golden beaches \u2014 Om Beach, Kudle and Half Moon \u2014 loved by pilgrims and backpackers alike.",
    bestTime: "October \u2013 March",
    idealDays: "2\u20133 days",
    howToReach: "Gokarna Road railway station; Goa airport approx. 140 km; road from Udupi and Hubballi.",
    food: "Signature: beach-shack seafood, thalis|Must try: banana pancakes, fresh juices at Kudle cafes|Where: Om Beach and Kudle shacks",
    stay: "Beach resorts and cottages at Om Beach & Kudle|Town lodges near the temple",
    tips: "Trek the beach-to-beach cliff path in the morning.|Dress modestly in the temple town.",
    hotel: "SwaSwara, Om Beach, Gokarna \u2014 serene wellness resort above Om Beach",
    attractions: [
      ["Om Beach", "Beach", "A beach shaped like the sacred Om symbol, with boat rides and sunset cafes.", "Approx. 6 km", "All day", "Free"],
      ["Mahabaleshwar Temple", "Temple", "The ancient Shiva temple housing the Atmalinga, heart of pilgrim Gokarna.", "In town", "Morning & evening", "Free darshan"],
      ["Kudle & Half Moon Beaches", "Beach", "Crescent coves reached by cliff paths, perfect for slow beach days.", "Approx. 4\u20138 km", "All day", "Free"]
    ]
  }),
  D2({
    state: "karnataka",
    name: "Chikmagalur",
    slug: "chikmagalur",
    tamilName: "\u0B9A\u0BBF\u0B95\u0BCD\u0B95\u0BAE\u0B95\u0BB3\u0BC2\u0BB0\u0BC1",
    district: "Chikkamagaluru",
    category: "Hill Station",
    tagline: "Where coffee came to India",
    overview: "Legend says Baba Budan brought coffee seeds to these hills 350 years ago. Chikmagalur is emerald estates, Mullayanagiri peak and misty Western Ghats drives.",
    bestTime: "October \u2013 May",
    idealDays: "2\u20133 days",
    howToReach: "Road from Bengaluru (approx. 245 km) and Mangaluru; nearest railhead Kadur/Hassan.",
    food: "Signature: estate filter coffee, akki rotti|Must try: Malnad-style meals, jackfruit dishes in season|Where: town cafes and homestay kitchens",
    stay: "Coffee-estate resorts and homestays|Town hotels in Chikmagalur",
    tips: "Sunrise trek to Mullayanagiri, Karnataka's highest peak.|Estate tours need advance booking.",
    hotel: "The Serai, Chikmagalur \u2014 luxury resort inside a coffee estate",
    attractions: [
      ["Mullayanagiri Peak", "Trek / Viewpoint", "Karnataka's highest peak (1,930 m) with a small Shiva temple and cloud-sea views.", "Approx. 20 km", "Sunrise best", "Free / nominal"],
      ["Coffee Estate Tour", "Experience", "Walk coffee and pepper estates and taste single-estate brews.", "Around town", "Daytime", "Tour charges"],
      ["Baba Budangiri & Hebbe Falls", "Nature", "Sacred caves and a forest waterfall near Kemmanagundi.", "Approx. 30\u201355 km", "Daytime", "Jeep charges for falls"]
    ]
  }),
  D2({
    state: "karnataka",
    name: "Murudeshwar",
    slug: "murudeshwar",
    tamilName: "\u0BAE\u0BC1\u0BB0\u0BC1\u0BA4\u0BC7\u0BB7\u0BCD\u0BB5\u0BB0\u0BCD",
    district: "Uttara Kannada",
    category: "Temple Coast",
    tagline: "Giant Shiva by the Arabian Sea",
    overview: "A 123-feet seated Shiva statue gazes over the sea beside the towering Murudeshwar temple gopuram \u2014 one of Karnataka's most dramatic coastal sights, with Netrani island diving nearby.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Murudeshwar railway station on the Konkan line; road from Udupi (100 km) and Gokarna (80 km).",
    food: "Signature: coastal seafood meals|Must try: neer dosa, fish fry near the beach|Where: eateries around the temple",
    stay: "Sea-facing hotels by the temple beach|Resorts on the Bhatkal road",
    tips: "Lift to the gopuram top for statue-and-sea views.|Sunset behind the Shiva statue is iconic.",
    hotel: "RNS Residency, Murudeshwar \u2014 sea-facing hotel right beside the temple and Shiva statue",
    attractions: [
      ["Murudeshwar Shiva Statue & Temple", "Temple / Landmark", "One of the world's tallest Shiva statues beside a 20-storey gopuram on a sea-washed hillock.", "In town", "Morning \u2013 evening", "Free; lift ticketed"],
      ["Murudeshwar Beach", "Beach", "Sandy beach for walks and water sports below the temple hill.", "In town", "All day", "Free"],
      ["Netrani Island Diving", "Adventure", "Boat trips to Netrani island for snorkelling and scuba in clear waters.", "Boat from shore", "Daytime, seasonal", "Activity charges"]
    ]
  }),
  D2({
    state: "karnataka",
    name: "Badami",
    slug: "badami",
    tamilName: "\u0BAA\u0BBE\u0BA4\u0BBE\u0BAE\u0BBF",
    district: "Bagalkote",
    category: "Heritage",
    tagline: "Cave temples in red sandstone cliffs",
    overview: "The Chalukya capital Badami is famed for 6th-century rock-cut cave temples above Agastya lake, with Pattadakal and Aihole's temple fields nearby \u2014 a UNESCO heritage cluster.",
    bestTime: "October \u2013 February",
    idealDays: "2 days",
    howToReach: "Badami railway station; Hubballi airport approx. 110 km; road from Hampi (approx. 140 km).",
    food: "Signature: North Karnataka jolada rotti meals|Must try: filter coffee, local sweets|Where: town eateries near the bus stand",
    stay: "Hotels in Badami town|Heritage resorts near Pattadakal",
    tips: "Caves are best in morning light.|Combine Badami\u2013Pattadakal\u2013Aihole in one circuit.",
    hotel: "The Heritage Resort, Badami \u2014 garden resort near the cave temples",
    attractions: [
      ["Badami Cave Temples", "Caves / Heritage", "Four rock-cut caves of Shiva, Vishnu and Jain shrines with superb 6th-century sculpture.", "In town", "Daytime", "Entry ticket (ASI)"],
      ["Agastya Lake & Bhutanatha Temples", "Lake / Temple", "Temples reflected in the green lake below the red cliffs.", "In town", "All day", "Free"],
      ["Pattadakal Temple Complex", "UNESCO Heritage", "A village of 8th-century Chalukya temples blending north and south styles.", "Approx. 22 km", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "andhra-pradesh",
    name: "Vijayawada",
    slug: "vijayawada",
    tamilName: "\u0BB5\u0BBF\u0B9C\u0BAF\u0BB5\u0BBE\u0B9F\u0BBE",
    district: "NTR",
    category: "City / Temple",
    tagline: "Kanaka Durga on Indrakeeladri hill",
    overview: "On the Krishna river's banks, Vijayawada is home to the Kanaka Durga temple atop Indrakeeladri hill, the Prakasam Barrage and Bhavani Island \u2014 Andhra's commercial heart.",
    bestTime: "October \u2013 February",
    idealDays: "1\u20132 days",
    howToReach: "Vijayawada airport and one of India's busiest railway junctions.",
    food: "Signature: Andhra meals, punugulu snacks|Must try: idli\u2013sambar, filter coffee, mango in season|Where: MG Road and old-city eateries",
    stay: "Business hotels on MG Road & Benz Circle|River-view stays near the barrage",
    tips: "Dasara at Kanaka Durga temple is massive.|Evening boat to Bhavani Island.",
    hotel: "Novotel Vijayawada Varun \u2014 modern hotel near MG Road, convenient for temple and city visits",
    attractions: [
      ["Kanaka Durga Temple, Indrakeeladri", "Temple", "Goddess Durga's hill temple overlooking the Krishna, reached by steps or ghat road.", "In town", "Morning \u2013 evening", "Free darshan"],
      ["Prakasam Barrage & Bhavani Island", "Riverfront", "The great Krishna barrage and a green island resort reached by boat.", "In town", "Daytime \u2013 evening", "Boat charges"],
      ["Undavalli Caves", "Caves", "Ancient rock-cut caves with a giant reclining Vishnu, across the river.", "Approx. 8 km", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "andhra-pradesh",
    name: "Srisailam",
    slug: "srisailam",
    tamilName: "\u0BB8\u0BCD\u0BB0\u0BC0\u0B9A\u0BC8\u0BB2\u0BAE\u0BCD",
    district: "Nandyal",
    category: "Temple Town",
    tagline: "Jyotirlinga in the Nallamala forest",
    overview: "Deep in the Nallamala hills, Srisailam's Mallikarjuna temple is both a Jyotirlinga and a Shakti Peetha \u2014 a rare double blessing \u2014 above the Krishna river gorge and dam.",
    bestTime: "October \u2013 March",
    idealDays: "2 days",
    howToReach: "Road from Hyderabad (approx. 215 km) through forest ghats; nearest railhead Markapur.",
    food: "Signature: Andhra veg meals, temple prasadam|Must try: filter coffee, local sweets|Where: eateries near the temple",
    stay: "Devasthanam cottages and hotels in Srisailam|Forest resorts near the dam",
    tips: "Forest road has checkpost timings \u2014 plan daylight driving.|Sparsha darshan tickets book out on weekends.",
    hotel: "Haritha Hotel (APTDC), Srisailam \u2014 comfortable stay near the Mallikarjuna temple",
    attractions: [
      ["Mallikarjuna Swamy Temple", "Temple", "Shiva as Mallikarjuna with Goddess Bhramaramba \u2014 Jyotirlinga and Shakti Peetha in one complex.", "In town", "Morning \u2013 evening", "Free / ticketed darshan"],
      ["Srisailam Dam & Krishna Gorge", "Viewpoint", "A massive dam across the Krishna between forested hills.", "Approx. 13 km", "Daytime", "Free viewpoints"],
      ["Pathala Ganga Ropeway", "Experience", "Ropeway down to the Krishna river for a holy dip and boat rides.", "Approx. 1 km", "Daytime", "Ropeway ticket"]
    ]
  }),
  D2({
    state: "andhra-pradesh",
    name: "Lepakshi",
    slug: "lepakshi",
    tamilName: "\u0BB2\u0BC7\u0BAA\u0BBE\u0B95\u0BCD\u0BB7\u0BBF",
    district: "Sri Sathya Sai",
    category: "Heritage",
    tagline: "The hanging pillar temple",
    overview: "Lepakshi's Veerabhadra temple is a Vijayanagara masterpiece \u2014 a pillar that hangs without touching the ground, giant frescoes, and one of India's largest monolithic Nandi statues.",
    bestTime: "October \u2013 February",
    idealDays: "Day trip",
    howToReach: "Approx. 120 km from Bengaluru; Hindupur railway station approx. 15 km.",
    food: "Signature: Andhra meals in Hindupur|Must try: filter coffee, local snacks|Where: small eateries near the temple",
    stay: "Day trip from Bengaluru is common|Small lodges in Lepakshi & Hindupur",
    tips: "Pass a cloth under the hanging pillar to see the gap.|Combine with Bengaluru weekend trips.",
    hotel: "Hotel Haritha (APTDC), Lepakshi \u2014 simple comfortable stay near the Veerabhadra temple",
    attractions: [
      ["Veerabhadra Temple, Lepakshi", "Temple / Heritage", "16th-century temple with the famous hanging pillar, frescoed ceilings and carved mandapas.", "In town", "Morning & evening", "Free"],
      ["Monolithic Nandi", "Landmark", "A 27-feet single-rock Nandi, among India's largest, facing the temple.", "Approx. 500 m", "All day", "Free"],
      ["Jatayu Park & Nagalinga", "Heritage", "The seven-hooded Naga sculpture sheltering a Shiva linga inside the temple.", "In temple", "Temple hours", "Free"]
    ]
  }),
  D2({
    state: "andhra-pradesh",
    name: "Gandikota",
    slug: "gandikota",
    tamilName: "\u0B95\u0BA3\u0BCD\u0B9F\u0BBF\u0B95\u0BCB\u0B9F\u0BCD\u0B9F\u0BC8",
    district: "YSR Kadapa",
    category: "Nature / Heritage",
    tagline: "Grand Canyon of India",
    overview: "The Pennar river carves a dramatic gorge through red granite at Gandikota, watched over by an ancient fort with temples and a mosque \u2014 India's answer to the Grand Canyon, best at sunrise.",
    bestTime: "October \u2013 February",
    idealDays: "1\u20132 days",
    howToReach: "Road from Kadapa (approx. 80 km) and Bengaluru (approx. 290 km); nearest railhead Jammalamadugu.",
    food: "Signature: Rayalaseema spicy meals|Must try: ragi sangati, local snacks|Where: Haritha resort restaurant & village eateries",
    stay: "Haritha resort inside the fort area|Camping by the gorge (with permission)",
    tips: "Sunrise and sunset at the gorge viewpoint.|Carry water \u2014 very little shade.",
    hotel: "Haritha Hotel (APTDC), Gandikota \u2014 stay inside the fort area, steps from the gorge viewpoint",
    attractions: [
      ["Gandikota Gorge Viewpoint", "Nature", "The Pennar river winding through towering red cliffs \u2014 the famous canyon view.", "Fort edge", "Sunrise & sunset", "Free"],
      ["Gandikota Fort", "Fort", "A sprawling fort with Ranganatha and Madhavaraya temples and a Jamia Masjid inside.", "In town", "Daytime", "Free / nominal"],
      ["Belum Caves", "Caves", "India's second-largest cave system, with lit underground passages.", "Approx. 60 km", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "telangana",
    name: "Hyderabad",
    slug: "hyderabad",
    tamilName: "\u0BB9\u0BC8\u0BA4\u0BB0\u0BBE\u0BAA\u0BBE\u0BA4\u0BCD",
    district: "Hyderabad",
    category: "Metro City",
    tagline: "Charminar, Golconda & biryani",
    overview: "Hyderabad mixes Nizam-era palaces, the Charminar old city, Golconda fort and legendary biryani with a modern tech skyline.",
    bestTime: "October \u2013 February",
    idealDays: "2\u20133 days",
    howToReach: "Rajiv Gandhi International Airport and major railway stations; metro across the city.",
    food: "Signature: Hyderabadi biryani, haleem in Ramzan|Must try: Irani chai & Osmania biscuits, double ka meetha|Where: Old City, Paradise & Bawarchi",
    stay: "Hotels in Banjara Hills, Hitech City & near Charminar",
    tips: "Golconda sound-and-light show in the evening.|Laad Bazaar for bangles near Charminar.",
    hotel: "Taj Krishna, Hyderabad \u2014 classic luxury hotel in Banjara Hills",
    attractions: [
      ["Charminar & Laad Bazaar", "Landmark", "The 1591 four-minaret icon of Hyderabad above bangle and pearl bazaars.", "Old City", "Daytime", "Entry ticket"],
      ["Golconda Fort", "Fort", "A vast hill fort famous for its acoustics, palaces and evening light show.", "Approx. 11 km", "Daytime; show evening", "Entry ticket"],
      ["Ramoji Film City", "Theme Park", "One of the world's largest film studio complexes, a full-day outing.", "Approx. 30 km", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "maharashtra",
    name: "Mumbai",
    slug: "mumbai",
    tamilName: "\u0BAE\u0BC1\u0BAE\u0BCD\u0BAA\u0BC8",
    district: "Mumbai",
    category: "Metro City",
    tagline: "City of dreams by the Arabian Sea",
    overview: "Gateway of India, Marine Drive's Queen's Necklace, Elephanta caves and Bollywood energy \u2014 Mumbai is India's most electric city.",
    bestTime: "November \u2013 February",
    idealDays: "2\u20133 days",
    howToReach: "Chhatrapati Shivaji Maharaj International Airport; local trains and metro across the city.",
    food: "Signature: vada pav, pav bhaji, Bombay sandwich|Must try: Irani cafe bun maska, seafood at Mahesh Lunch Home|Where: Colaba, Juhu, Mohammed Ali Road",
    stay: "Hotels in Colaba, Bandra & Andheri near airport",
    tips: "Marine Drive at sunset.|Elephanta ferry from Gateway \u2014 closed Mondays.",
    hotel: "The Taj Mahal Palace, Mumbai \u2014 the iconic heritage hotel facing the Gateway of India",
    attractions: [
      ["Gateway of India & Colaba", "Landmark", "The great arch on the harbour beside the Taj hotel and Colaba Causeway shopping.", "Colaba", "All day", "Free"],
      ["Marine Drive & Girgaon Chowpatty", "Promenade", "The sweeping bay promenade lit like a necklace at night.", "South Mumbai", "All day; evening best", "Free"],
      ["Elephanta Caves", "UNESCO Caves", "Rock-cut Shiva caves on an island an hour by ferry from the Gateway.", "Ferry from Gateway", "Daytime (closed Mondays)", "Ferry + entry"]
    ]
  }),
  D2({
    state: "maharashtra",
    name: "Shirdi",
    slug: "shirdi",
    tamilName: "\u0BB7\u0BC0\u0BB0\u0BCD\u0B9F\u0BBF",
    district: "Ahmednagar",
    category: "Temple Town",
    tagline: "Sai Baba's sacred town",
    overview: "Shirdi is where Sai Baba lived and attained samadhi \u2014 the Samadhi Mandir, Dwarkamai and Chavadi draw devotees from across India every day.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Shirdi airport and Sainagar Shirdi railway station; approx. 240 km from Mumbai, 90 km from Nashik.",
    food: "Signature: temple prasadam meals, Maharashtrian thali|Must try: misal pav, sabudana khichdi|Where: eateries around the temple",
    stay: "Sansthan bhakta niwas and hotels near the temple",
    tips: "Book darshan and aarti passes online in advance.|Thursdays and weekends are most crowded.",
    hotel: "Hotel Sun-n-Sand, Shirdi \u2014 comfortable hotel a short walk from Sai Baba temple",
    attractions: [
      ["Shri Saibaba Samadhi Mandir", "Temple", "The marble samadhi shrine of Sai Baba, heart of Shirdi pilgrimage.", "In town", "Early morning \u2013 night", "Free darshan; passes online"],
      ["Dwarkamai & Chavadi", "Sacred Spots", "The mosque where Baba lived and the chavadi where he slept on alternate nights.", "Near temple", "Daytime", "Free"],
      ["Shani Shingnapur", "Temple", "The famous open-air Shani temple village, a popular combined trip.", "Approx. 70 km", "All day", "Free"]
    ]
  }),
  D2({
    state: "goa",
    name: "Goa",
    slug: "goa",
    tamilName: "\u0B95\u0BCB\u0BB5\u0BBE",
    district: "North & South Goa",
    category: "Beach",
    tagline: "Beaches, churches & susegad",
    overview: "India's beach capital \u2014 Baga and Candolim buzz in the north, Palolem and Agonda slow down in the south, with Old Goa's Portuguese churches between.",
    bestTime: "November \u2013 February",
    idealDays: "3\u20134 days",
    howToReach: "Goa Dabolim and Mopa airports; Madgaon and Thivim railway stations.",
    food: "Signature: fish curry rice, prawn balchao, bebinca|Must try: beach-shack grilled seafood, feni cocktails|Where: Baga, Candolim, Palolem shacks",
    stay: "Beach resorts in Candolim\u2013Baga (north) or Palolem\u2013Agonda (south)",
    tips: "Rent a scooter to beach-hop.|Old Goa churches in the morning calm.",
    hotel: "Taj Fort Aguada Resort & Spa, Candolim \u2014 heritage beach resort by the Aguada fort",
    attractions: [
      ["Baga & Calangute Beaches", "Beach", "Goa's liveliest beach stretch \u2014 shacks, water sports and nightlife.", "North Goa", "All day", "Free"],
      ["Basilica of Bom Jesus, Old Goa", "Church / UNESCO", "The 16th-century basilica holding St. Francis Xavier's relics.", "Old Goa", "Daytime", "Free"],
      ["Dudhsagar Waterfalls", "Waterfall", "A four-tiered 'sea of milk' falls in the Bhagwan Mahavir sanctuary.", "Approx. 60 km", "Daytime, seasonal jeeps", "Jeep + entry"]
    ]
  }),
  D2({
    state: "rajasthan",
    name: "Jaipur",
    slug: "jaipur",
    tamilName: "\u0B9C\u0BC6\u0BAF\u0BCD\u0BAA\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD",
    district: "Jaipur",
    category: "Heritage City",
    tagline: "The Pink City",
    overview: "Hawa Mahal, Amber Fort and City Palace \u2014 Jaipur's pink old city is the classic first stop of the Golden Triangle, full of bazaars and royal heritage.",
    bestTime: "October \u2013 March",
    idealDays: "2\u20133 days",
    howToReach: "Jaipur airport and railway station; approx. 280 km from Delhi by expressway.",
    food: "Signature: dal baati churma, pyaaz kachori|Must try: lassi at Lassiwala, ghewar sweets|Where: old-city bazaars, MI Road",
    stay: "Heritage havelis in the old city & hotels on MI Road",
    tips: "Amber Fort early morning to beat crowds and heat.|Bazaars: Johari for jewellery, Bapu for textiles.",
    hotel: "ITC Rajputana, Jaipur \u2014 palace-style luxury hotel near the railway station",
    attractions: [
      ["Hawa Mahal", "Palace", "The five-storey pink 'Palace of Winds' with 953 latticed windows.", "Old city", "Daytime", "Entry ticket"],
      ["Amber Fort", "Fort / UNESCO", "A hilltop fort-palace of mirror halls and courtyards above Maota lake.", "Approx. 11 km", "Daytime", "Entry ticket"],
      ["City Palace & Jantar Mantar", "Palace / Observatory", "The royal palace complex beside an 18th-century astronomical observatory.", "Old city", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "rajasthan",
    name: "Udaipur",
    slug: "udaipur",
    tamilName: "\u0B89\u0BA4\u0BAF\u0BCD\u0BAA\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD",
    district: "Udaipur",
    category: "Heritage City",
    tagline: "City of Lakes",
    overview: "White palaces reflected in Lake Pichola, rooftop cafes and sunset boat rides \u2014 Udaipur is Rajasthan's most romantic city.",
    bestTime: "October \u2013 March",
    idealDays: "2\u20133 days",
    howToReach: "Udaipur airport and railway station; road from Jaipur and Ahmedabad.",
    food: "Signature: dal baati, rooftop thalis|Must try: lake-view dinners, Rajasthani sweets|Where: old-city rooftop restaurants",
    stay: "Lake-view heritage hotels around Pichola & Lal Ghat",
    tips: "Sunset boat on Lake Pichola.|City Palace needs half a day.",
    hotel: "The Leela Palace, Udaipur \u2014 lakeside luxury palace hotel on Lake Pichola",
    attractions: [
      ["City Palace, Udaipur", "Palace", "Rajasthan's largest palace complex above Lake Pichola, with museums and courtyards.", "Old city", "Daytime", "Entry ticket"],
      ["Lake Pichola Boat Ride", "Lake", "Boats to Jag Mandir island palace with views of the Lake Palace hotel.", "From City Palace jetty", "Daytime; sunset best", "Boat ticket"],
      ["Sajjangarh Monsoon Palace", "Palace / Viewpoint", "A hilltop palace for sunset views over lakes and Aravalli hills.", "Approx. 9 km", "Daytime \u2013 sunset", "Entry ticket"]
    ]
  }),
  D2({
    state: "delhi",
    name: "Delhi",
    slug: "delhi",
    tamilName: "\u0B9F\u0BC6\u0BB2\u0BCD\u0BB2\u0BBF",
    district: "Delhi",
    category: "Metro City",
    tagline: "Capital of empires",
    overview: "India Gate, Red Fort, Humayun's Tomb, Qutub Minar and Old Delhi's food lanes \u2014 Delhi layers a thousand years of history in one capital.",
    bestTime: "October \u2013 March",
    idealDays: "2\u20133 days",
    howToReach: "Indira Gandhi International Airport; metro covers most sights.",
    food: "Signature: Old Delhi kebabs & parathas, chaat|Must try: butter chicken, chole bhature, kulfi|Where: Chandni Chowk, Connaught Place",
    stay: "Hotels in Connaught Place, Aerocity & South Delhi",
    tips: "Use the metro; avoid peak-hour roads.|Red Fort closed Mondays.",
    hotel: "The Imperial, New Delhi \u2014 heritage luxury hotel on Janpath near Connaught Place",
    attractions: [
      ["India Gate & Kartavya Path", "Landmark", "The war memorial arch and grand ceremonial avenue, lovely at dusk.", "Central Delhi", "All day", "Free"],
      ["Red Fort & Chandni Chowk", "Fort / Old City", "Mughal fort beside Old Delhi's legendary food and bazaar lanes.", "Old Delhi", "Daytime (closed Mondays)", "Entry ticket"],
      ["Humayun's Tomb & Qutub Minar", "UNESCO Heritage", "Garden tomb that inspired the Taj, and the world's tallest brick minaret.", "South Delhi", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "uttar-pradesh",
    name: "Varanasi",
    slug: "varanasi",
    tamilName: "\u0BB5\u0BBE\u0BB0\u0BA3\u0BBE\u0B9A\u0BBF",
    district: "Varanasi",
    category: "Temple City",
    tagline: "The eternal city on the Ganga",
    overview: "One of the world's oldest living cities \u2014 dawn boats on the Ganga, the Kashi Vishwanath Jyotirlinga, and the fire-lit Ganga aarti at Dashashwamedh Ghat.",
    bestTime: "October \u2013 March",
    idealDays: "2\u20133 days",
    howToReach: "Varanasi airport and railway station; well connected to Delhi and Lucknow.",
    food: "Signature: kachori-sabzi breakfast, banarasi paan|Must try: lassi, malaiyyo in winter, chaat|Where: old-city lanes near the ghats",
    stay: "Ghat-side heritage hotels & hotels near the cantonment",
    tips: "Sunrise boat ride is unmissable.|Book Kashi Vishwanath darshan slots online.",
    hotel: "BrijRama Palace, Varanasi \u2014 heritage palace hotel right on Darbhanga Ghat",
    attractions: [
      ["Kashi Vishwanath Temple & Corridor", "Temple", "The Jyotirlinga shrine of Shiva, now with a grand corridor to the Ganga.", "Old city", "Early morning \u2013 night", "Free / ticketed darshan"],
      ["Ganga Aarti, Dashashwamedh Ghat", "Ceremony", "Priests with fire lamps perform the famous evening aarti \u2014 watch from a boat.", "Riverfront", "Evening", "Free; boat charges"],
      ["Sarnath", "Buddhist Heritage", "Where Buddha gave his first sermon \u2014 stupas, museum and monasteries.", "Approx. 10 km", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "uttar-pradesh",
    name: "Agra",
    slug: "agra",
    tamilName: "\u0B86\u0B95\u0BCD\u0BB0\u0BBE",
    district: "Agra",
    category: "Heritage City",
    tagline: "Home of the Taj Mahal",
    overview: "The Taj Mahal at sunrise is India's most visited sight; add Agra Fort, Mehtab Bagh's river view and Fatehpur Sikri for the full Mughal story.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Agra Cantt railway station; approx. 230 km from Delhi via Yamuna Expressway.",
    food: "Signature: Agra petha sweets, Mughlai kebabs|Must try: bedai-jalebi breakfast, chaat|Where: old-city eateries near the Taj",
    stay: "Hotels near the Taj East Gate & Fatehabad Road",
    tips: "Taj Mahal closed Fridays; sunrise entry is magical.|Book tickets online to skip queues.",
    hotel: "The Oberoi Amarvilas, Agra \u2014 every room faces the Taj Mahal",
    attractions: [
      ["Taj Mahal", "UNESCO Wonder", "Shah Jahan's white-marble mausoleum for Mumtaz Mahal, glowing at sunrise.", "Yamuna bank", "Sunrise \u2013 sunset (closed Fridays)", "Entry ticket; book online"],
      ["Agra Fort", "Fort / UNESCO", "The red-sandstone Mughal capital with palaces and Taj views.", "Approx. 2 km", "Daytime", "Entry ticket"],
      ["Fatehpur Sikri", "UNESCO Heritage", "Akbar's abandoned red-sandstone capital city with Buland Darwaza.", "Approx. 40 km", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "uttarakhand",
    name: "Rishikesh",
    slug: "rishikesh",
    tamilName: "\u0BB0\u0BBF\u0BB7\u0BBF\u0B95\u0BC7\u0BB7\u0BCD",
    district: "Dehradun",
    category: "Spiritual / Adventure",
    tagline: "Yoga capital on the Ganga",
    overview: "Ashrams, yoga schools, white-water rafting and the Ganga aarti at Triveni Ghat \u2014 Rishikesh is where the Himalayas meet the plains.",
    bestTime: "September \u2013 June",
    idealDays: "2\u20133 days",
    howToReach: "Dehradun airport approx. 35 km; Haridwar railway station approx. 25 km.",
    food: "Signature: satvik cafe food, German bakery bakes|Must try: riverside cafe breakfasts, lassi|Where: Laxman Jhula & Tapovan cafes",
    stay: "Riverside resorts, ashrams & yoga retreats in Tapovan",
    tips: "Rafting season is Sep\u2013Jun (closed in monsoon).|Evening aarti at Triveni Ghat.",
    hotel: "Taj Rishikesh Resort & Spa \u2014 luxury riverside resort in the Himalayan foothills",
    attractions: [
      ["Laxman Jhula & Ram Jhula", "Landmark", "Suspension bridges over the emerald Ganga between ashram towns.", "In town", "All day", "Free"],
      ["Ganga Rafting, Shivpuri\u2013Rishikesh", "Adventure", "Grade II\u2013III rapids on the Ganga with cliff jumps and beach stops.", "From Shivpuri", "Daytime, seasonal", "Activity charges"],
      ["Triveni Ghat Aarti", "Ceremony", "Evening Ganga aarti with lamps and chanting at the confluence ghat.", "In town", "Evening", "Free"]
    ]
  }),
  D2({
    state: "uttarakhand",
    name: "Haridwar",
    slug: "haridwar",
    tamilName: "\u0BB9\u0BB0\u0BBF\u0BA4\u0BCD\u0BA4\u0BC1\u0BB5\u0BBE\u0BB0\u0BCD",
    district: "Haridwar",
    category: "Temple City",
    tagline: "Gateway of the Ganga",
    overview: "Where the Ganga leaves the mountains for the plains \u2014 Har Ki Pauri's evening aarti, Mansa Devi ropeway and one of the four Kumbh Mela cities.",
    bestTime: "October \u2013 April",
    idealDays: "1\u20132 days",
    howToReach: "Haridwar railway station; Dehradun airport approx. 40 km.",
    food: "Signature: satvik thalis, aloo puri breakfast|Must try: lassi, sweets at Mohanji Puri Wale|Where: bazaars near Har Ki Pauri",
    stay: "Hotels and ashrams near Har Ki Pauri & railway station",
    tips: "Reach Har Ki Pauri an hour before evening aarti.|Combine with Rishikesh (25 km).",
    hotel: "Haveli Hari Ganga, Haridwar \u2014 heritage haveli hotel on the Ganga near Har Ki Pauri",
    attractions: [
      ["Har Ki Pauri & Ganga Aarti", "Sacred Ghat", "The most sacred ghat in Haridwar, with the famous fire aarti at dusk.", "In town", "All day; aarti at dusk", "Free"],
      ["Mansa Devi Temple Ropeway", "Temple", "Ropeway to the goddess temple atop Bilwa Parvat with city-river views.", "Approx. 1 km", "Daytime", "Ropeway ticket"],
      ["Chandi Devi Temple", "Temple", "Hilltop goddess temple across the river, reached by ropeway or trek.", "Approx. 4 km", "Daytime", "Ropeway ticket"]
    ]
  }),
  D2({
    state: "himachal-pradesh",
    name: "Manali",
    slug: "manali",
    tamilName: "\u0BAE\u0BA3\u0BBE\u0BB2\u0BBF",
    district: "Kullu",
    category: "Hill Station",
    tagline: "Snow, pines & the Beas river",
    overview: "Manali pairs Old Manali cafes and Hadimba temple with snow points at Solang and the Atal Tunnel to Lahaul \u2014 Himachal's most loved mountain town.",
    bestTime: "March \u2013 June, Oct \u2013 Feb for snow",
    idealDays: "3 days",
    howToReach: "Bhuntar airport approx. 50 km; overnight buses from Delhi and Chandigarh.",
    food: "Signature: Himachali thali, trout fish|Must try: Old Manali cafe bakes, momos, siddu|Where: Mall Road & Old Manali",
    stay: "Riverside resorts on the Beas & cottages in Old Manali",
    tips: "Snow at Solang/Atal Tunnel depends on season.|Book Rohtang permits online in season.",
    hotel: "The Himalayan, Manali \u2014 Victorian-style luxury resort with mountain views",
    attractions: [
      ["Solang Valley", "Adventure / Snow", "Skiing, ropeway and snow activities in a pine-ringed valley.", "Approx. 14 km", "Daytime", "Activity charges"],
      ["Hadimba Devi Temple & Old Manali", "Temple", "A pagoda-roofed forest temple beside cafe-lined Old Manali lanes.", "In town", "Daytime", "Free"],
      ["Atal Tunnel & Sissu", "Scenic Drive", "Through the 9-km tunnel to Lahaul's waterfalls and stark mountains.", "Approx. 40 km", "Daytime", "Cab charges"]
    ]
  }),
  D2({
    state: "punjab",
    name: "Amritsar",
    slug: "amritsar",
    tamilName: "\u0B85\u0BAE\u0BBF\u0BB0\u0BCD\u0BA4\u0B9A\u0BB0\u0BB8\u0BCD",
    district: "Amritsar",
    category: "Temple City",
    tagline: "Golden Temple & Punjabi heart",
    overview: "The Golden Temple's serene sarovar, Jallianwala Bagh's solemn garden, Wagah border ceremony and legendary Punjabi food \u2014 Amritsar moves every visitor.",
    bestTime: "October \u2013 March",
    idealDays: "2 days",
    howToReach: "Amritsar airport and railway station; approx. 450 km from Delhi.",
    food: "Signature: Amritsari kulcha, lassi, langar meal|Must try: jalebi, Amritsari fish|Where: old-city lanes near the temple",
    stay: "Hotels near the Golden Temple & railway station",
    tips: "Visit the Golden Temple at dawn and after dark.|Wagah ceremony \u2014 reach early for seats.",
    hotel: "Hyatt Regency Amritsar \u2014 comfortable hotel near the Golden Temple",
    attractions: [
      ["Golden Temple (Sri Harmandir Sahib)", "Temple", "Sikhism's holiest shrine, gold-clad and reflected in the Amrit Sarovar, with the world's largest free kitchen.", "Old city", "Nearly all day", "Free"],
      ["Jallianwala Bagh", "Memorial", "The memorial garden of the 1919 massacre, minutes from the temple.", "Old city", "Daytime", "Free"],
      ["Wagah Border Ceremony", "Ceremony", "The daily flag-lowering ceremony at the India\u2013Pakistan border.", "Approx. 30 km", "Evening", "Free"]
    ]
  }),
  D2({
    state: "west-bengal",
    name: "Kolkata",
    slug: "kolkata",
    tamilName: "\u0B95\u0BCA\u0BB2\u0BCD\u0B95\u0BA4\u0BCD\u0BA4\u0BBE",
    district: "Kolkata",
    category: "Metro City",
    tagline: "City of Joy",
    overview: "Howrah Bridge, trams, Victoria Memorial, Kumartuli idol-makers and mishti doi \u2014 Kolkata is India's cultural capital with a big heart.",
    bestTime: "October \u2013 February",
    idealDays: "2\u20133 days",
    howToReach: "Kolkata airport; Howrah and Sealdah railway stations; metro and trams.",
    food: "Signature: rosogolla, mishti doi, kathi rolls|Must try: fish curry rice, puchka, kosha mangsho|Where: Park Street, Gariahat, old-city cabins",
    stay: "Hotels in Park Street, Salt Lake & New Town",
    tips: "Durga Puja (Sep\u2013Oct) is Kolkata at its grandest.|Tram ride through North Kolkata.",
    hotel: "The Oberoi Grand, Kolkata \u2014 the heritage 'Grande Dame of Chowringhee'",
    attractions: [
      ["Victoria Memorial", "Landmark", "A white-marble museum and gardens honouring Queen Victoria, Kolkata's icon.", "Maidan", "Daytime (closed Mondays)", "Entry ticket"],
      ["Howrah Bridge & Hooghly Ghats", "Landmark", "The great cantilever bridge and flower market at Mullick Ghat at dawn.", "Hooghly river", "All day", "Free"],
      ["Dakshineswar Kali Temple", "Temple", "The riverside Kali temple where Ramakrishna Paramahamsa worshipped.", "Approx. 20 km", "Morning & evening", "Free"]
    ]
  }),
  D2({
    state: "west-bengal",
    name: "Darjeeling",
    slug: "darjeeling",
    tamilName: "\u0B9F\u0BBE\u0BB0\u0BCD\u0B9C\u0BBF\u0BB2\u0BBF\u0B99\u0BCD",
    district: "Darjeeling",
    category: "Hill Station",
    tagline: "Tea gardens under Kanchenjunga",
    overview: "The toy train, Tiger Hill sunrise over Kanchenjunga, and the world's most famous tea \u2014 Darjeeling is the queen of eastern hill stations.",
    bestTime: "March \u2013 May, Oct \u2013 Dec",
    idealDays: "2\u20133 days",
    howToReach: "Bagdogra airport approx. 70 km; toy train from New Jalpaiguri.",
    food: "Signature: Darjeeling tea, momos, thukpa|Must try: Glenary's bakery, Tibetan kitchen meals|Where: Mall Road cafes",
    stay: "Heritage hotels and tea-estate stays around Mall Road",
    tips: "Tiger Hill sunrise needs a 4 am start.|Joy ride on the toy train to Ghum.",
    hotel: "Mayfair Darjeeling \u2014 heritage luxury hotel near Mall Road with Kanchenjunga views",
    attractions: [
      ["Darjeeling Himalayan Railway (Toy Train)", "UNESCO Ride", "The narrow-gauge steam railway looping through Batasia Loop to Ghum.", "Darjeeling station", "Scheduled joy rides", "Ticketed; book early"],
      ["Tiger Hill Sunrise", "Viewpoint", "Sunrise lighting up Kanchenjunga and, on clear days, Everest.", "Approx. 11 km", "Pre-dawn", "Entry ticket"],
      ["Happy Valley Tea Estate", "Experience", "Tour a working Darjeeling tea garden and taste first-flush brews.", "Approx. 3 km", "Daytime", "Tour charges"]
    ]
  }),
  D2({
    state: "odisha",
    name: "Puri",
    slug: "puri",
    tamilName: "\u0BAA\u0BC2\u0BB0\u0BBF",
    district: "Puri",
    category: "Temple Town",
    tagline: "Jagannath's city by the sea",
    overview: "One of the Char Dham, Puri is Lord Jagannath's temple city \u2014 the Rath Yatra chariot festival, a golden beach and the Sun Temple at Konark nearby.",
    bestTime: "October \u2013 March",
    idealDays: "2 days",
    howToReach: "Puri railway station; Bhubaneswar airport approx. 60 km.",
    food: "Signature: temple mahaprasad, Odia thali|Must try: khaja sweets, seafood by the beach|Where: Grand Road eateries",
    stay: "Beach hotels on Marine Drive & near the temple",
    tips: "Non-Hindus are not permitted inside Jagannath temple.|Sunrise on Puri beach; Konark day trip.",
    hotel: "Mayfair Waves, Puri \u2014 beachfront resort on Marine Drive",
    attractions: [
      ["Jagannath Temple, Puri", "Temple", "The towering Char Dham shrine of Jagannath, Balabhadra and Subhadra, famed for Rath Yatra.", "Grand Road", "Early morning \u2013 night", "Free darshan"],
      ["Puri Golden Beach", "Beach", "A Blue Flag beach for sunrise walks and sand art.", "In town", "All day", "Free"],
      ["Konark Sun Temple", "UNESCO Heritage", "The 13th-century chariot-shaped Sun Temple with carved stone wheels.", "Approx. 35 km", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "madhya-pradesh",
    name: "Ujjain",
    slug: "ujjain",
    tamilName: "\u0B89\u0B9C\u0BCD\u0B9C\u0BC8\u0BA9\u0BCD",
    district: "Ujjain",
    category: "Temple City",
    tagline: "Mahakal's city on the Shipra",
    overview: "Ujjain's Mahakaleshwar is the only south-facing Jyotirlinga, famed for the pre-dawn Bhasma Aarti; the Shipra ghats host the Simhastha Kumbh.",
    bestTime: "October \u2013 March",
    idealDays: "1\u20132 days",
    howToReach: "Ujjain railway station; Indore airport approx. 55 km.",
    food: "Signature: poha-jalebi breakfast, Malwa thali|Must try: sabudana khichdi, lassi|Where: eateries near the temple",
    stay: "Hotels near Mahakaleshwar temple & railway station",
    tips: "Bhasma Aarti passes book out \u2014 reserve online early.|Mahakal Lok corridor is best after dark.",
    hotel: "Hotel Imperial Grand, Ujjain \u2014 comfortable hotel near the Mahakaleshwar temple",
    attractions: [
      ["Mahakaleshwar Jyotirlinga Temple", "Temple", "Shiva as Mahakal, with the famous Bhasma Aarti and the new Mahakal Lok corridor.", "In town", "Early morning \u2013 night", "Free / ticketed darshan"],
      ["Ram Ghat, Shipra River", "Sacred Ghat", "The main bathing ghat and evening Shipra aarti.", "In town", "All day; aarti evening", "Free"],
      ["Harsiddhi Temple & Kal Bhairav", "Temple", "A Shakti Peetha and the unique liquor-offering Kal Bhairav shrine.", "In town", "Morning & evening", "Free"]
    ]
  }),
  D2({
    state: "jammu-kashmir",
    name: "Srinagar",
    slug: "srinagar",
    tamilName: "\u0BB8\u0BCD\u0BB0\u0BC0\u0BA8\u0B95\u0BB0\u0BCD",
    district: "Srinagar",
    category: "Hill / Lake City",
    tagline: "Houseboats on Dal Lake",
    overview: "Shikara rides on Dal Lake, Mughal gardens, floating vegetable markets and snow views \u2014 Srinagar is Kashmir's timeless capital.",
    bestTime: "March \u2013 October",
    idealDays: "3 days",
    howToReach: "Srinagar airport; road from Jammu via Banihal tunnel.",
    food: "Signature: Kashmiri wazwan, rogan josh|Must try: kahwa tea, Kashmiri pulao, bakery girda|Where: Boulevard Road & old-city eateries",
    stay: "Dal Lake houseboats & hotels on Boulevard Road",
    tips: "Dawn floating market by shikara.|Combine with Gulmarg and Pahalgam day trips.",
    hotel: "The Lalit Grand Palace, Srinagar \u2014 heritage palace hotel overlooking Dal Lake",
    attractions: [
      ["Dal Lake Shikara Ride", "Lake", "Glide past houseboats, lotus gardens and floating markets on the famous lake.", "In town", "All day; dawn best", "Shikara charges"],
      ["Mughal Gardens \u2014 Nishat & Shalimar", "Gardens", "Terraced Persian-style gardens between Dal Lake and the Zabarwan hills.", "Lake shore", "Daytime", "Entry ticket"],
      ["Shankaracharya Temple", "Temple / Viewpoint", "Ancient Shiva temple atop a hill with the best view of Srinagar.", "Hilltop", "Daytime", "Free"]
    ]
  }),
  D2({
    state: "ladakh",
    name: "Leh (Ladakh)",
    slug: "leh",
    tamilName: "\u0BB2\u0BC7",
    district: "Leh",
    category: "High Altitude",
    tagline: "Pangong Lake & monasteries",
    overview: "Leh is the gateway to Ladakh \u2014 Pangong Tso's changing blues, Nubra sand dunes, ancient monasteries and some of India's most dramatic roads.",
    bestTime: "May \u2013 September",
    idealDays: "4\u20135 days",
    howToReach: "Leh airport (acclimatise a day on arrival); road from Srinagar and Manali in season.",
    food: "Signature: thukpa, momos, butter tea|Must try: Ladakhi skyu, apricot jam, seabuckthorn juice|Where: Leh main bazaar cafes",
    stay: "Hotels and guesthouses in Leh town; camps at Pangong & Nubra",
    tips: "Rest the first day for altitude; carry permits for Pangong/Nubra.|Inner Line Permit required \u2014 arranged by hotels/agents.",
    hotel: "The Grand Dragon Ladakh, Leh \u2014 comfortable hotel in Leh town, ideal for acclimatisation",
    attractions: [
      ["Pangong Tso Lake", "Lake", "The famous high-altitude lake shifting from turquoise to deep blue, via Chang La pass.", "Approx. 160 km", "Day trip / overnight", "Permit required"],
      ["Thiksey & Hemis Monasteries", "Monastery", "Grand Tibetan Buddhist monasteries with murals, statues and morning prayers.", "Approx. 20\u201345 km", "Daytime", "Entry ticket"],
      ["Nubra Valley & Khardung La", "Valley / Pass", "Over one of the world's highest motorable passes to sand dunes and Bactrian camels.", "Approx. 160 km", "Overnight trip", "Permit required"]
    ]
  }),
  D2({
    state: "assam",
    name: "Kaziranga",
    slug: "kaziranga",
    tamilName: "\u0B95\u0BBE\u0B9A\u0BBF\u0BB0\u0B99\u0BCD\u0B95\u0BBE",
    district: "Golaghat",
    category: "Wildlife",
    tagline: "Home of the one-horned rhino",
    overview: "Kaziranga's grasslands hold two-thirds of the world's one-horned rhinoceroses, plus tigers, elephants and swamp deer \u2014 a UNESCO World Heritage safari.",
    bestTime: "November \u2013 April",
    idealDays: "2 days",
    howToReach: "Jorhat airport approx. 100 km; Guwahati approx. 200 km by road.",
    food: "Signature: Assamese thali, masor tenga fish curry|Must try: Assam tea, pitha sweets|Where: resort restaurants in Kohora",
    stay: "Jungle resorts and lodges around Kohora gate",
    tips: "Park closed in monsoon (May\u2013Oct).|Book jeep safaris for early morning.",
    hotel: "Iora \u2014 The Retreat, Kaziranga \u2014 resort near Kohora gate, convenient for safaris",
    attractions: [
      ["Jeep Safari, Central Range (Kohora)", "Safari", "Grassland safari for rhinos, elephants, buffalo and deer.", "Kohora gate", "Morning & afternoon", "Safari charges; book ahead"],
      ["Elephant Safari, Western Range", "Safari", "Dawn elephant-back safari for close rhino sightings (seasonal).", "Bagori gate", "Early morning", "Safari charges"],
      ["Orchid & Biodiversity Park", "Park", "Assam's orchids, rice museum and cultural shows near Kohora.", "Kohora", "Daytime", "Entry ticket"]
    ]
  }),
  D2({
    state: "meghalaya",
    name: "Shillong",
    slug: "shillong",
    tamilName: "\u0BB7\u0BBF\u0BB2\u0BCD\u0BB2\u0BBE\u0B99\u0BCD",
    district: "East Khasi Hills",
    category: "Hill Station",
    tagline: "Scotland of the East",
    overview: "Pine hills, Umiam Lake, waterfalls and a lively music scene \u2014 Shillong is the gateway to Cherrapunji's living root bridges and Mawlynnong.",
    bestTime: "October \u2013 May",
    idealDays: "2\u20133 days",
    howToReach: "Guwahati airport approx. 120 km; scenic road via Umiam Lake.",
    food: "Signature: Khasi jadoh rice, momos|Must try: cafe bakes, local pork dishes|Where: Police Bazaar cafes",
    stay: "Hotels around Police Bazaar & lake-view resorts at Umiam",
    tips: "Day trip to Cherrapunji (Sohra) for falls and caves.|Carry rain gear in monsoon.",
    hotel: "Ri Kynjai, Umiam Lake \u2014 serene lake-view resort near Shillong",
    attractions: [
      ["Umiam Lake", "Lake", "A vast reservoir lake for boating and sunset views on the Guwahati road.", "Approx. 15 km", "Daytime", "Boating charges"],
      ["Elephant Falls & Shillong Peak", "Waterfall / Viewpoint", "A three-tiered falls and the city's highest viewpoint.", "Approx. 10\u201312 km", "Daytime", "Entry ticket"],
      ["Cherrapunji (Sohra) Day Trip", "Nature", "Nohkalikai Falls, Mawsmai caves and living root bridges in one of Earth's wettest places.", "Approx. 55 km", "Day trip", "Entry tickets"]
    ]
  }),
  D2({
    state: "sikkim",
    name: "Gangtok",
    slug: "gangtok",
    tamilName: "\u0B95\u0BC7\u0B99\u0BCD\u0B9F\u0BBE\u0B95\u0BCD",
    district: "Gangtok",
    category: "Hill Station",
    tagline: "Kanchenjunga views & monasteries",
    overview: "Sikkim's capital pairs MG Marg's cafes with Rumtek Monastery, Tsomgo Lake and Nathula Pass \u2014 Himalayan views on clear mornings.",
    bestTime: "March \u2013 June, Oct \u2013 Dec",
    idealDays: "3 days",
    howToReach: "Bagdogra airport approx. 125 km; Pakyong airport near Gangtok.",
    food: "Signature: momos, thukpa, Sikkimese thali|Must try: local cheese, millet beer (tongba) for adults|Where: MG Marg restaurants",
    stay: "Hotels around MG Marg with mountain views",
    tips: "Nathula/Tsomgo need permits \u2014 arranged via hotels.|Clear Kanchenjunga views at dawn.",
    hotel: "Mayfair Spa Resort & Casino, Gangtok \u2014 luxury resort in the hills above Gangtok",
    attractions: [
      ["MG Marg & Ropeway", "City Life", "Pedestrian promenade of cafes and shops, with a ropeway over the town.", "City centre", "All day", "Ropeway ticket"],
      ["Rumtek Monastery", "Monastery", "Seat of the Karmapa, with golden stupas and Himalayan views.", "Approx. 24 km", "Daytime", "Entry ticket"],
      ["Tsomgo Lake & Nathula Pass", "Lake / Pass", "A sacred glacial lake and the India\u2013China border pass (permit required).", "Approx. 40\u201355 km", "Day trip", "Permit + cab charges"]
    ]
  })
];
var EXISTING_DESTINATION_HOTELS = {
  rameswaram: "Hotel Daiwik, Rameswaram \u2014 comfortable family hotel near the temple, ideal for early theertham bath and darshan",
  kanyakumari: "Sparsa Resort, Kanyakumari \u2014 sea-facing resort near the sunrise point and ferry jetty",
  thiruchendur: "Hotel Tamilnadu (TTDC), Thiruchendur \u2014 government-run stay near the seashore Murugan temple",
  palani: "Hotel Tamilnadu (TTDC), Palani \u2014 convenient stay near the hill foot and winch station",
  madurai: "Hotel Sangam, Madurai \u2014 comfortable family hotel, easy base for Meenakshi temple and Arupadai visits",
  thanjavur: "Sangam Hotel, Thanjavur \u2014 well-known stay near the Big Temple",
  ooty: "Savoy, Ooty \u2014 IHCL SeleQtions heritage hotel with gardens near the town centre",
  kodaikanal: "The Carlton, Kodaikanal \u2014 lake-facing heritage hotel beside Kodai Lake",
  mahabalipuram: "Radisson Blu Resort Temple Bay, Mahabalipuram \u2014 beach resort near the Shore Temple",
  chennai: "The Residency Towers, Chennai \u2014 central T. Nagar hotel for city sightseeing",
  munnar: "Fragrant Nature, Munnar \u2014 valley-view resort amid tea gardens",
  alleppey: "Ramada by Wyndham, Alleppey \u2014 lakeside hotel near the houseboat jetty",
  kochi: "Brunton Boatyard, Fort Kochi \u2014 heritage harbour-front hotel in old Kochi",
  wayanad: "Vythiri Resort, Wayanad \u2014 rainforest resort with tree houses near Vythiri",
  hampi: "Heritage Resort, Hampi \u2014 garden resort near the ruins and Kamalapura",
  mysuru: "Radisson Blu Plaza Hotel, Mysore \u2014 facing Mysore Palace and the lake",
  coorg: "Taj Madikeri Resort & Spa, Coorg \u2014 rainforest luxury resort above Madikeri",
  bengaluru: "Taj MG Road, Bengaluru \u2014 central hotel for Cubbon Park, MG Road and city sights",
  tirupati: "Fortune Select Grand Ridge, Tirupati \u2014 comfortable hotel near the railway station for Tirumala darshan trips",
  visakhapatnam: "Novotel Visakhapatnam Varun Beach \u2014 sea-facing hotel on RK Beach road",
  araku: "Haritha Valley Resort (APTDC), Araku \u2014 hill resort in the Araku valley",
  "statue-of-unity": "The Fern Sardar Sarovar Resort, Ekta Nagar \u2014 resort near the Statue of Unity complex",
  somnath: "The Fern Residency, Somnath \u2014 comfortable stay near the Somnath temple",
  dwarka: "Lords Eco Inn, Dwarka \u2014 well-located hotel near Dwarkadhish temple",
  "rann-of-kutch": "Rann Utsav Tent City, Dhordo \u2014 seasonal luxury tents by the white desert (Nov\u2013Feb)"
};
var EXISTING_PACKAGE_HOTELS = {
  "rameswaram-divine": "Hotel Daiwik, Rameswaram",
  "kanyakumari-sunrise": "Sparsa Resort, Kanyakumari",
  "ooty-coorg": "Savoy, Ooty \u2014 IHCL SeleQtions",
  "kerala-trail": "Brunton Boatyard, Fort Kochi",
  "hampi-mysuru": "Radisson Blu Plaza Hotel, Mysore",
  "tirupati-darshan": "Fortune Select Grand Ridge, Tirupati",
  "gujarat-tour": "Lords Eco Inn, Dwarka",
  "rann-utsav": "Rann Utsav Tent City, Dhordo",
  "tn-triangle": "Hotel Sangam, Madurai"
};
var ARUPADAI_PACKAGE = {
  slug: "murugan-circuit",
  name: "Arupadai Veedu \u2014 Six Murugan Temples Circuit",
  destinations: ["thiruparankundram", "thiruchendur", "palani", "swamimalai", "thiruthani", "pazhamudhircholai"],
  routeLabel: "Madurai \u2192 Thiruparankundram \u2192 Thiruchendur \u2192 Palani \u2192 Swamimalai \u2192 Thiruthani \u2192 Pazhamudhircholai",
  durationDays: 6,
  priceFrom: 21999,
  summary: "The complete Arupadai Veedu yatra \u2014 all six sacred abodes of Lord Murugan in one devotional circuit: Thiruparankundram, Thiruchendur, Palani, Swamimalai, Thiruthani and Pazhamudhircholai, with Madurai Meenakshi darshan included.",
  itinerary: "Day 1: Arrive Madurai, Meenakshi temple darshan, then Thiruparankundram (Arupadai 1) \u2014 where Murugan married Deivanai.|Day 2: Drive to Thiruchendur (Arupadai 2), sea bath and seashore Murugan darshan, beach sunset.|Day 3: Drive to Palani (Arupadai 3), hill temple by winch/rope car, panchamirtham prasadam.|Day 4: Drive via Trichy to Kumbakonam, Swamimalai (Arupadai 4) \u2014 where Murugan taught Shiva the meaning of Om.|Day 5: Drive to Thiruthani (Arupadai 5), climb the 365 steps for darshan with Valli and Deivanai.|Day 6: Return to Madurai for Pazhamudhircholai (Arupadai 6) in the Alagar hills, completing all six abodes, then departure.",
  inclusions: "AC vehicle throughout the circuit|5 nights hotel stay with breakfast|Darshan guidance at all six Arupadai temples|Madurai Meenakshi temple visit included|All tolls, parking & driver charges",
  imageKey: "thiruparankundram",
  recommendedHotel: "Hotel Sangam, Madurai \u2014 your comfortable base for the Madurai Arupadai temples",
  featured: true
};
var NEW_PACKAGES = [
  {
    name: "Golden Triangle \u2014 Delhi, Agra, Jaipur",
    slug: "golden-triangle",
    destinations: ["delhi", "agra", "jaipur"],
    routeLabel: "Delhi \u2192 Agra \u2192 Jaipur \u2192 Delhi",
    days: 5,
    price: 28999,
    imageKey: "agra",
    featured: true,
    hotel: "ITC Rajputana, Jaipur",
    summary: "India's most-loved circuit: Delhi's monuments, sunrise at the Taj Mahal, and Jaipur's pink-city forts and bazaars.",
    itinerary: "Day 1: Arrive Delhi \u2014 India Gate, Humayun's Tomb, evening at Connaught Place.|Day 2: Old Delhi \u2014 Red Fort, Chandni Chowk food walk, drive to Agra.|Day 3: Taj Mahal at sunrise, Agra Fort, drive to Jaipur via Fatehpur Sikri.|Day 4: Amber Fort, Hawa Mahal, City Palace and bazaars.|Day 5: Return to Delhi for departure.",
    inclusions: "AC cab throughout|4 nights hotel stay with breakfast|Licensed guides in Delhi, Agra & Jaipur|Monument ticket assistance"
  },
  {
    name: "Goa Beach Getaway",
    slug: "goa-getaway",
    destinations: ["goa"],
    routeLabel: "North Goa beaches \u2192 Old Goa \u2192 South Goa",
    days: 4,
    price: 18999,
    imageKey: "goa",
    featured: false,
    hotel: "Taj Fort Aguada Resort & Spa, Candolim",
    summary: "Beach mornings, Old Goa churches, a Mandovi sunset cruise and one slow South Goa day.",
    itinerary: "Day 1: Arrive Goa, Baga\u2013Calangute beach evening.|Day 2: Old Goa churches, Panjim Latin quarter, sunset cruise.|Day 3: South Goa \u2014 Palolem and Agonda beaches.|Day 4: Beach breakfast and departure.",
    inclusions: "Airport transfers & AC cab|3 nights beach resort with breakfast|Sunset cruise tickets"
  },
  {
    name: "Varanasi\u2013Prayagraj Spiritual Trail",
    slug: "varanasi-trail",
    destinations: ["varanasi"],
    routeLabel: "Varanasi ghats \u2192 Sarnath",
    days: 3,
    price: 14999,
    imageKey: "varanasi",
    featured: false,
    hotel: "BrijRama Palace, Varanasi",
    summary: "Sunrise boat on the Ganga, Kashi Vishwanath darshan, evening aarti and Buddha's Sarnath.",
    itinerary: "Day 1: Arrive Varanasi, evening Ganga aarti from a boat.|Day 2: Sunrise boat ride, Kashi Vishwanath darshan, old-city food walk.|Day 3: Sarnath excursion and departure.",
    inclusions: "AC cab|2 nights ghat-side hotel with breakfast|Boat rides for aarti & sunrise"
  },
  {
    name: "Kashmir \u2014 Srinagar & Gulmarg",
    slug: "kashmir-tour",
    destinations: ["srinagar"],
    routeLabel: "Srinagar \u2192 Gulmarg \u2192 Srinagar",
    days: 4,
    price: 26999,
    imageKey: "srinagar",
    featured: false,
    hotel: "The Lalit Grand Palace, Srinagar",
    summary: "Dal Lake houseboat night, Mughal gardens and a snow day in Gulmarg with the gondola.",
    itinerary: "Day 1: Arrive Srinagar, shikara ride and houseboat night on Dal Lake.|Day 2: Mughal gardens \u2014 Nishat, Shalimar, Chashme Shahi.|Day 3: Gulmarg day trip with gondola ride.|Day 4: Floating market at dawn and departure.",
    inclusions: "AC cab|2 nights hotel + 1 night houseboat with breakfast & dinner|Shikara ride included"
  }
];
async function applyExpansion(ctx) {
  const db = ctx.db();
  const existingStates = await db.select().from(states);
  const stateIds = new Map(existingStates.map((s) => [s.slug, s.id]));
  let sort = existingStates.length + 10;
  for (const s of NEW_STATES) {
    if (stateIds.has(s.slug))
      continue;
    const [row] = await db.insert(states).values({ ...s, sort: sort++ }).returning();
    if (row)
      stateIds.set(s.slug, row.id);
  }
  const existingDests = await db.select().from(destinations);
  const destBySlug = new Map(existingDests.map((d) => [d.slug, d]));
  let added = 0;
  let dSort = existingDests.length + 10;
  for (const d of NEW_DESTINATIONS) {
    if (destBySlug.has(d.slug))
      continue;
    const stateId = stateIds.get(d.state);
    if (!stateId)
      continue;
    const [row] = await db.insert(destinations).values({
      stateId,
      name: d.name,
      slug: d.slug,
      tamilName: d.tamilName,
      district: d.district,
      category: d.category,
      tagline: d.tagline,
      overview: d.overview,
      imageKey: d.slug,
      bestTime: d.bestTime,
      idealDays: d.idealDays,
      howToReach: d.howToReach,
      foodGuide: d.food,
      stayGuide: d.stay,
      tips: d.tips,
      featured: d.featured ? 1 : 0,
      recommendedHotel: d.hotel,
      sort: dSort++
    }).returning();
    if (!row)
      continue;
    added++;
    for (const [j, a] of d.attractions.entries()) {
      await db.insert(attractions).values({
        destinationId: row.id,
        name: a[0],
        category: a[1],
        description: a[2],
        distance: a[3],
        timings: a[4],
        entryFee: a[5],
        imageKey: "",
        sort: j
      });
    }
  }
  for (const [slug, hotel] of Object.entries(EXISTING_DESTINATION_HOTELS)) {
    const d = destBySlug.get(slug);
    if (d && !d.recommendedHotel) {
      await db.update(destinations).set({ recommendedHotel: hotel }).where(eq(destinations.id, d.id));
    }
  }
  const existingPkgs = await db.select().from(packages);
  const pkgBySlug = new Map(existingPkgs.map((p) => [p.slug, p]));
  for (const [slug, hotel] of Object.entries(EXISTING_PACKAGE_HOTELS)) {
    const p = pkgBySlug.get(slug);
    if (p && !p.recommendedHotel) {
      await db.update(packages).set({ recommendedHotel: hotel }).where(eq(packages.id, p.id));
    }
  }
  const murugan = pkgBySlug.get(ARUPADAI_PACKAGE.slug);
  if (murugan && murugan.name.includes("South")) {
    const { slug: _slug, destinations: _dests, featured: _f, ...rest } = ARUPADAI_PACKAGE;
    await db.update(packages).set({
      ...rest,
      destinationSlugs: JSON.stringify(ARUPADAI_PACKAGE.destinations),
      featured: 1
    }).where(eq(packages.id, murugan.id));
  } else if (murugan && !murugan.recommendedHotel) {
    await db.update(packages).set({ recommendedHotel: ARUPADAI_PACKAGE.recommendedHotel }).where(eq(packages.id, murugan.id));
  }
  let pSort = existingPkgs.length + 10;
  for (const p of NEW_PACKAGES) {
    if (pkgBySlug.has(p.slug))
      continue;
    await db.insert(packages).values({
      name: p.name,
      slug: p.slug,
      destinationSlugs: JSON.stringify(p.destinations),
      routeLabel: p.routeLabel,
      durationDays: p.days,
      priceFrom: p.price,
      summary: p.summary,
      itinerary: p.itinerary,
      inclusions: p.inclusions,
      imageKey: p.imageKey,
      featured: p.featured ? 1 : 0,
      recommendedHotel: p.hotel,
      sort: pSort++
    });
  }
  const added2 = await applyExpansion2(ctx);
  const all = await db.select().from(destinations);
  return { added: added + added2, destinations: all.length };
}

// src/actions.ts
function slugify2(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
var SESSION_MS = 7 * 24 * 60 * 60 * 1000;
var MAX_FAILED = 5;
var LOCK_MS = 5 * 60 * 1000;
var PBKDF2_ITERATIONS = 600000;
async function sha256Hex(input) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function randomHex(bytes) {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return [...buf].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function hexToBytes(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0;i < out.length; i++)
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}
function safeEqual(a, b) {
  if (a.length !== b.length)
    return false;
  let diff = 0;
  for (let i = 0;i < a.length; i++)
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function hashPassword(password, saltHex, iterations = PBKDF2_ITERATIONS) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: hexToBytes(saltHex), iterations }, key, 256);
  const hex = [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `pbkdf2$${iterations}$${hex}`;
}
async function verifyPassword(password, saltHex, stored) {
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "pbkdf2")
    return false;
  const iterations = Number(parts[1]);
  if (!Number.isInteger(iterations) || iterations < 1000)
    return false;
  return safeEqual(await hashPassword(password, saltHex, iterations), stored);
}
async function getAdminAuth(ctx) {
  const rows = await ctx.db().select().from(adminAuth).where(eq(adminAuth.id, 1)).limit(1);
  return rows[0] ?? null;
}
async function requireAdmin(ctx, token) {
  if (ctx.viewer?.isOwner)
    return;
  if (token) {
    const tokenHash = await sha256Hex(token);
    const rows = await ctx.db().select().from(adminSessions).where(eq(adminSessions.tokenHash, tokenHash)).limit(1);
    const session = rows[0];
    if (session && session.expiresAt > Date.now())
      return;
  }
  throw new Error("Admin password required. Please open the Admin dashboard and enter the password.");
}
var adminTokenField = string2().max(200).default("");
var stateOut = object({ id: number2(), name: string2(), slug: string2(), tagline: string2(), description: string2(), imageKey: string2() });
var destOut = object({
  id: number2(),
  stateId: number2(),
  name: string2(),
  slug: string2(),
  tamilName: string2(),
  district: string2(),
  category: string2(),
  tagline: string2(),
  overview: string2(),
  imageKey: string2(),
  bestTime: string2(),
  idealDays: string2(),
  howToReach: string2(),
  foodGuide: string2(),
  stayGuide: string2(),
  tips: string2(),
  featured: boolean2(),
  recommendedHotel: string2()
});
var attrOut = object({
  id: number2(),
  destinationId: number2(),
  name: string2(),
  category: string2(),
  description: string2(),
  distance: string2(),
  timings: string2(),
  entryFee: string2(),
  imageKey: string2()
});
var pkgOut = object({
  id: number2(),
  name: string2(),
  slug: string2(),
  destinations: array(string2()),
  routeLabel: string2(),
  durationDays: number2(),
  priceFrom: number2(),
  summary: string2(),
  itinerary: string2(),
  inclusions: string2(),
  imageKey: string2(),
  featured: boolean2(),
  recommendedHotel: string2()
});
var enquiryOut = object({
  id: number2(),
  name: string2(),
  phone: string2(),
  email: string2(),
  destination: string2(),
  packageName: string2(),
  travelDate: string2(),
  travellers: number2(),
  message: string2(),
  status: _enum(["new", "contacted", "confirmed", "closed"]),
  createdAt: string2()
});
var okRes = object({ ok: literal(true) });
var Actions = {
  getCatalog: defineAction({
    description: "Returns all states, destinations, attractions and tour packages for the VoyageX site, plus whether the viewer is the owner (admin).",
    request: object({}),
    response: object({
      states: array(stateOut),
      destinations: array(destOut),
      attractions: array(attrOut),
      packages: array(pkgOut),
      isOwner: boolean2(),
      imageUrls: record(string2(), string2())
    }),
    async handler(ctx) {
      const db = ctx.db();
      const [st, de, at, pk] = await Promise.all([
        db.select().from(states).orderBy(asc(states.sort), asc(states.id)),
        db.select().from(destinations).orderBy(asc(destinations.sort), asc(destinations.id)),
        db.select().from(attractions).orderBy(asc(attractions.sort), asc(attractions.id)),
        db.select().from(packages).orderBy(asc(packages.sort), asc(packages.id))
      ]);
      const blobKeys = [...new Set([...st, ...de, ...at, ...pk].map((r) => r.imageKey).filter((k) => k.startsWith("blob:")))];
      const imageUrls = {};
      await Promise.all(blobKeys.map(async (k) => {
        try {
          imageUrls[k] = await ctx.blobs.getUrl(k.slice("blob:".length));
        } catch {}
      }));
      return {
        imageUrls,
        states: st.map((s) => ({ id: s.id, name: s.name, slug: s.slug, tagline: s.tagline, description: s.description, imageKey: s.imageKey })),
        destinations: de.map((d) => ({ ...d, featured: d.featured === 1 })),
        attractions: at,
        packages: pk.map((p) => ({
          id: p.id,
          name: p.name,
          slug: p.slug,
          destinations: safeParseList(p.destinationSlugs),
          routeLabel: p.routeLabel,
          durationDays: p.durationDays,
          priceFrom: p.priceFrom,
          summary: p.summary,
          itinerary: p.itinerary,
          inclusions: p.inclusions,
          imageKey: p.imageKey,
          featured: p.featured === 1,
          recommendedHotel: p.recommendedHotel
        })),
        isOwner: !!ctx.viewer?.isOwner
      };
    }
  }),
  seedCatalog: defineAction({
    description: "Seeds the starter VoyageX catalog (5 states, destinations, attractions, packages) once; does nothing if content already exists.",
    request: object({ adminToken: adminTokenField }),
    response: object({ seeded: boolean2(), destinations: number2() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db();
      const existing = await db.select().from(states).limit(1);
      if (existing.length > 0) {
        const r = await applyExpansion(ctx);
        ctx.invalidateQueries();
        return { seeded: false, destinations: r.destinations };
      }
      const stateIds = new Map;
      for (const [i, s] of SEED_STATES.entries()) {
        const [row] = await db.insert(states).values({ ...s, sort: i }).returning();
        if (row)
          stateIds.set(s.slug, row.id);
      }
      for (const [i, d] of SEED_DESTINATIONS.entries()) {
        const stateId = stateIds.get(d.state);
        if (!stateId)
          continue;
        const [row] = await db.insert(destinations).values({
          stateId,
          name: d.name,
          slug: d.slug,
          tamilName: d.tamilName,
          district: d.district,
          category: d.category,
          tagline: d.tagline,
          overview: d.overview,
          imageKey: d.slug,
          bestTime: d.bestTime,
          idealDays: d.idealDays,
          howToReach: d.howToReach,
          foodGuide: d.food,
          stayGuide: d.stay,
          tips: d.tips,
          featured: d.featured ? 1 : 0,
          sort: i
        }).returning();
        if (!row)
          continue;
        for (const [j, a] of d.attractions.entries()) {
          await db.insert(attractions).values({
            destinationId: row.id,
            name: a.name,
            category: a.category,
            description: a.description,
            distance: a.distance,
            timings: a.timings,
            entryFee: a.entryFee,
            imageKey: a.q ? `${d.slug}-${slugify2(a.name)}` : "",
            sort: j
          });
        }
      }
      for (const [i, p] of SEED_PACKAGES.entries()) {
        await db.insert(packages).values({
          name: p.name,
          slug: p.slug,
          destinationSlugs: JSON.stringify(p.destinations),
          routeLabel: p.route,
          durationDays: p.days,
          priceFrom: p.price,
          summary: p.summary,
          itinerary: p.itinerary,
          inclusions: p.inclusions,
          imageKey: p.imageKey,
          featured: p.featured ? 1 : 0,
          sort: i
        });
      }
      const r = await applyExpansion(ctx);
      ctx.invalidateQueries();
      return { seeded: true, destinations: r.destinations };
    }
  }),
  expandCatalog: defineAction({
    description: "Expands VoyageX to all-India coverage: adds new states/destinations/packages (incl. all six Arupadai Veedu temples) and fills a specific recommended hotel for every destination and package. Idempotent; safe to run again.",
    request: object({ adminToken: adminTokenField }),
    response: object({ added: number2(), destinations: number2() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const r = await applyExpansion(ctx);
      ctx.invalidateQueries();
      return r;
    }
  }),
  submitEnquiry: defineAction({
    description: "Saves a traveller's booking enquiry for a destination or package.",
    request: object({
      name: string2().trim().min(1).max(80),
      phone: string2().trim().min(7).max(20),
      email: string2().trim().max(120).default(""),
      destination: string2().trim().max(80).default(""),
      packageName: string2().trim().max(120).default(""),
      travelDate: string2().trim().max(20).default(""),
      travellers: number2().int().min(1).max(100).default(2),
      message: string2().trim().max(1000).default("")
    }),
    response: object({ id: number2() }),
    async handler(ctx, args) {
      const db = ctx.db();
      const [row] = await db.insert(enquiries).values(args).returning();
      if (!row)
        throw new Error("Could not save your enquiry. Please try again.");
      ctx.invalidateQueries();
      return { id: row.id };
    }
  }),
  listEnquiries: defineAction({
    description: "Admin: lists booking enquiries, newest first. Admin password or site owner.",
    request: object({ adminToken: adminTokenField }),
    response: object({ enquiries: array(enquiryOut) }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const rows = await ctx.db().select().from(enquiries).orderBy(desc(enquiries.id));
      return { enquiries: rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })) };
    }
  }),
  updateEnquiryStatus: defineAction({
    description: "Admin: updates an enquiry's status (new/contacted/confirmed/closed). Admin password or site owner.",
    request: object({ id: number2(), status: _enum(["new", "contacted", "confirmed", "closed"]), adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      await ctx.db().update(enquiries).set({ status: args.status }).where(eq(enquiries.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deleteEnquiry: defineAction({
    description: "Admin: deletes an enquiry. Admin password or site owner.",
    request: object({ id: number2(), adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      await ctx.db().delete(enquiries).where(eq(enquiries.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  saveState: defineAction({
    description: "Admin: creates a new state/region so new areas can be added without code changes. Admin password or site owner.",
    request: object({
      name: string2().trim().min(1).max(60),
      tagline: string2().trim().max(160).default(""),
      description: string2().trim().max(600).default(""),
      imageKey: string2().trim().max(120).default(""),
      adminToken: adminTokenField
    }),
    response: object({ id: number2() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db();
      const { adminToken: _t, ...stateArgs } = args;
      const [row] = await db.insert(states).values({ ...stateArgs, slug: slugify2(args.name), sort: 99 }).returning();
      if (!row)
        throw new Error("Could not add state.");
      ctx.invalidateQueries();
      return { id: row.id };
    }
  }),
  saveDestination: defineAction({
    description: "Admin: creates or updates a destination with its overview, food guide, stay guide and tips. Admin password or site owner.",
    request: object({
      id: number2().nullable().default(null),
      stateId: number2(),
      name: string2().trim().min(1).max(80),
      tamilName: string2().trim().max(80).default(""),
      district: string2().trim().max(80).default(""),
      category: string2().trim().max(40).default("Temple Town"),
      tagline: string2().trim().max(160).default(""),
      overview: string2().trim().max(2000).default(""),
      imageKey: string2().trim().max(120).default(""),
      bestTime: string2().trim().max(80).default(""),
      idealDays: string2().trim().max(40).default(""),
      howToReach: string2().trim().max(1000).default(""),
      foodGuide: string2().trim().max(2000).default(""),
      stayGuide: string2().trim().max(2000).default(""),
      tips: string2().trim().max(1000).default(""),
      featured: boolean2().default(false),
      recommendedHotel: string2().trim().max(300).default(""),
      adminToken: adminTokenField
    }),
    response: object({ id: number2() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db();
      const { id, featured, adminToken: _t, ...rest } = args;
      const values = { ...rest, featured: featured ? 1 : 0 };
      if (id) {
        await db.update(destinations).set(values).where(eq(destinations.id, id));
        ctx.invalidateQueries();
        return { id };
      }
      const [row] = await db.insert(destinations).values({ ...values, slug: slugify2(args.name), sort: 99 }).returning();
      if (!row)
        throw new Error("Could not add destination.");
      ctx.invalidateQueries();
      return { id: row.id };
    }
  }),
  deleteDestination: defineAction({
    description: "Admin: deletes a destination and its attractions. Admin password or site owner.",
    request: object({ id: number2(), adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db();
      await db.delete(attractions).where(eq(attractions.destinationId, args.id));
      await db.delete(destinations).where(eq(destinations.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  saveAttraction: defineAction({
    description: "Admin: creates or updates an attraction under a destination. Admin password or site owner.",
    request: object({
      id: number2().nullable().default(null),
      destinationId: number2(),
      name: string2().trim().min(1).max(120),
      category: string2().trim().max(40).default("Landmark"),
      description: string2().trim().max(1200).default(""),
      distance: string2().trim().max(60).default(""),
      timings: string2().trim().max(120).default(""),
      entryFee: string2().trim().max(120).default(""),
      imageKey: string2().trim().max(120).default(""),
      adminToken: adminTokenField
    }),
    response: object({ id: number2() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db();
      const { id, adminToken: _t, ...values } = args;
      if (id) {
        await db.update(attractions).set(values).where(eq(attractions.id, id));
        ctx.invalidateQueries();
        return { id };
      }
      const [row] = await db.insert(attractions).values({ ...values, sort: 99 }).returning();
      if (!row)
        throw new Error("Could not add attraction.");
      ctx.invalidateQueries();
      return { id: row.id };
    }
  }),
  deleteAttraction: defineAction({
    description: "Admin: deletes an attraction. Admin password or site owner.",
    request: object({ id: number2(), adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      await ctx.db().delete(attractions).where(eq(attractions.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  savePackage: defineAction({
    description: "Admin: creates or updates a tour package with itinerary and inclusions. Admin password or site owner.",
    request: object({
      id: number2().nullable().default(null),
      name: string2().trim().min(1).max(120),
      destinations: array(string2().max(60)).max(10).default([]),
      routeLabel: string2().trim().max(160).default(""),
      durationDays: number2().int().min(1).max(30).default(2),
      priceFrom: number2().int().min(0).max(1e7).default(0),
      summary: string2().trim().max(1200).default(""),
      itinerary: string2().trim().max(3000).default(""),
      inclusions: string2().trim().max(1200).default(""),
      imageKey: string2().trim().max(120).default(""),
      featured: boolean2().default(false),
      recommendedHotel: string2().trim().max(300).default(""),
      adminToken: adminTokenField
    }),
    response: object({ id: number2() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db();
      const { id, destinations: destinations2, featured, adminToken: _t, ...rest } = args;
      const values = { ...rest, destinationSlugs: JSON.stringify(destinations2), featured: featured ? 1 : 0 };
      if (id) {
        await db.update(packages).set(values).where(eq(packages.id, id));
        ctx.invalidateQueries();
        return { id };
      }
      const [row] = await db.insert(packages).values({ ...values, slug: slugify2(args.name), sort: 99 }).returning();
      if (!row)
        throw new Error("Could not add package.");
      ctx.invalidateQueries();
      return { id: row.id };
    }
  }),
  deletePackage: defineAction({
    description: "Admin: deletes a tour package. Admin password or site owner.",
    request: object({ id: number2(), adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      await ctx.db().delete(packages).where(eq(packages.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  adminSetupStatus: defineAction({
    description: "Admin: reports whether the admin password has been set up, and whether the viewer is the site owner.",
    request: object({}),
    response: object({ passwordSet: boolean2(), isOwner: boolean2() }),
    async handler(ctx) {
      const auth = await getAdminAuth(ctx);
      return { passwordSet: !!auth, isOwner: !!ctx.viewer?.isOwner };
    }
  }),
  bootstrapAdminPassword: defineAction({
    description: "Admin: one-time setup of the admin dashboard password by the site owner. Does nothing once a password is set.",
    request: object({ password: string2().min(6).max(200) }),
    response: object({ created: boolean2() }),
    async handler(ctx, args) {
      if (!ctx.viewer?.isOwner)
        throw new Error("Only the site owner can set up the admin password.");
      const existing = await getAdminAuth(ctx);
      if (existing)
        return { created: false };
      const salt = randomHex(16);
      await ctx.db().insert(adminAuth).values({
        id: 1,
        salt,
        passwordHash: await hashPassword(args.password, salt),
        failedAttempts: 0,
        lockedUntil: 0,
        updatedAt: Date.now()
      });
      return { created: true };
    }
  }),
  resetAdminPasswordByOwner: defineAction({
    description: "Admin: site owner resets a forgotten admin password from inside Muse. All admin sessions are signed out.",
    request: object({ newPassword: string2().min(6).max(200) }),
    response: okRes,
    async handler(ctx, args) {
      if (!ctx.viewer?.isOwner)
        throw new Error("Only the site owner can reset the admin password.");
      const db = ctx.db();
      const salt = randomHex(16);
      const values = {
        salt,
        passwordHash: await hashPassword(args.newPassword, salt),
        failedAttempts: 0,
        lockedUntil: 0,
        updatedAt: Date.now()
      };
      const existing = await getAdminAuth(ctx);
      if (existing)
        await db.update(adminAuth).set(values).where(eq(adminAuth.id, 1));
      else
        await db.insert(adminAuth).values({ id: 1, ...values });
      const sessions = await db.select().from(adminSessions);
      for (const session of sessions) {
        await db.delete(adminSessions).where(eq(adminSessions.tokenHash, session.tokenHash));
      }
      return { ok: true };
    }
  }),
  adminLogin: defineAction({
    description: "Admin: logs in to the Admin dashboard with the admin password (no email/Gmail needed) and returns a session token.",
    request: object({ password: string2().min(1).max(200) }),
    response: object({ token: string2(), expiresAt: number2() }),
    async handler(ctx, args) {
      const db = ctx.db();
      const auth = await getAdminAuth(ctx);
      if (!auth)
        throw new Error("Admin password is not set up yet. The site owner can set it from the Admin screen.");
      const now = Date.now();
      if (auth.lockedUntil > now) {
        const mins = Math.max(1, Math.ceil((auth.lockedUntil - now) / 60000));
        throw new Error(`Too many wrong attempts. Please wait ${mins} minute${mins === 1 ? "" : "s"} and try again.`);
      }
      if (!await verifyPassword(args.password, auth.salt, auth.passwordHash)) {
        const failed = auth.failedAttempts + 1;
        await db.update(adminAuth).set({
          failedAttempts: failed >= MAX_FAILED ? 0 : failed,
          lockedUntil: failed >= MAX_FAILED ? now + LOCK_MS : 0,
          updatedAt: now
        }).where(eq(adminAuth.id, 1));
        throw new Error(failed >= MAX_FAILED ? "Wrong password. Admin login is locked for 5 minutes." : "Wrong password. Please check and try again.");
      }
      await db.update(adminAuth).set({ failedAttempts: 0, lockedUntil: 0, updatedAt: now }).where(eq(adminAuth.id, 1));
      const token = randomHex(32);
      const expiresAt = now + SESSION_MS;
      await db.insert(adminSessions).values({
        tokenHash: await sha256Hex(token),
        createdAt: now,
        expiresAt
      });
      return { token, expiresAt };
    }
  }),
  checkAdminSession: defineAction({
    description: "Admin: checks whether an admin session token is still valid.",
    request: object({ adminToken: adminTokenField }),
    response: object({ valid: boolean2() }),
    async handler(ctx, args) {
      if (!args.adminToken)
        return { valid: false };
      const tokenHash = await sha256Hex(args.adminToken);
      const rows = await ctx.db().select().from(adminSessions).where(eq(adminSessions.tokenHash, tokenHash)).limit(1);
      const session = rows[0];
      return { valid: !!session && session.expiresAt > Date.now() };
    }
  }),
  adminLogout: defineAction({
    description: "Admin: logs out and invalidates the admin session token.",
    request: object({ adminToken: adminTokenField }),
    response: okRes,
    async handler(ctx, args) {
      if (args.adminToken) {
        await ctx.db().delete(adminSessions).where(eq(adminSessions.tokenHash, await sha256Hex(args.adminToken)));
      }
      return { ok: true };
    }
  }),
  changeAdminPassword: defineAction({
    description: "Admin: changes the admin dashboard password after verifying the current password. All other admin sessions are signed out.",
    request: object({
      adminToken: adminTokenField,
      currentPassword: string2().min(1).max(200),
      newPassword: string2().min(6).max(200)
    }),
    response: okRes,
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db();
      const auth = await getAdminAuth(ctx);
      if (!auth)
        throw new Error("Admin password is not set up yet.");
      if (!await verifyPassword(args.currentPassword, auth.salt, auth.passwordHash)) {
        throw new Error("Current password is wrong. Password was not changed.");
      }
      const salt = randomHex(16);
      await db.update(adminAuth).set({
        salt,
        passwordHash: await hashPassword(args.newPassword, salt),
        failedAttempts: 0,
        lockedUntil: 0,
        updatedAt: Date.now()
      }).where(eq(adminAuth.id, 1));
      const sessions = await db.select().from(adminSessions);
      for (const session of sessions) {
        await db.delete(adminSessions).where(eq(adminSessions.tokenHash, session.tokenHash));
      }
      return { ok: true };
    }
  }),
  uploadAdminImage: defineAction({
    description: "Admin: uploads a photo (destination, attraction, package, state or hotel) to VoyageX storage and returns its image key for use in admin forms.",
    request: object({
      adminToken: adminTokenField,
      dataBase64: string2().min(100).max(9000000),
      mimeType: _enum(["image/jpeg", "image/png", "image/webp"])
    }),
    response: object({ imageKey: string2(), url: string2() }),
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const ext = args.mimeType === "image/png" ? "png" : args.mimeType === "image/webp" ? "webp" : "jpg";
      const key = `admin-img/${randomHex(16)}.${ext}`;
      const binary = atob(args.dataBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0;i < binary.length; i++)
        bytes[i] = binary.charCodeAt(i);
      await ctx.blobs.put(key, bytes, { contentType: args.mimeType });
      return { imageKey: `blob:${key}`, url: await ctx.blobs.getUrl(key) };
    }
  }),
  updateRecommendedHotel: defineAction({
    description: "Admin: adds or updates the specific recommended hotel for a destination or a package.",
    request: object({
      adminToken: adminTokenField,
      kind: _enum(["destination", "package"]),
      id: number2(),
      hotel: string2().trim().max(300)
    }),
    response: okRes,
    async handler(ctx, args) {
      await requireAdmin(ctx, args.adminToken);
      const db = ctx.db();
      if (args.kind === "destination") {
        await db.update(destinations).set({ recommendedHotel: args.hotel }).where(eq(destinations.id, args.id));
      } else {
        await db.update(packages).set({ recommendedHotel: args.hotel }).where(eq(packages.id, args.id));
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  })
};
function safeParseList(s) {
  try {
    const v = JSON.parse(s);
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
export {
  Actions
};
