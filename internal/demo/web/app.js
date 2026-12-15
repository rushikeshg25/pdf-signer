// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, s = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), c = (e, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in e) t(r, i, {
		get: e[i],
		enumerable: !0
	});
	return n & 1 || t(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, l = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, u = (n, r, o) => (o = n == null ? {} : e(i(n)), l(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), d = /* @__PURE__ */ s(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && j(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && j(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), A = k.port2;
		k.port1.onmessage = D, O = function() {
			A.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function j(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, j(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ s(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ s(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function D(e, t) {
		return E(e.type, t, e.props);
	}
	function O(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function k(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var A = /\/+/g;
	function j(e, t) {
		return typeof e == "object" && e && e.key != null ? k("" + e.key) : t.toString(36);
	}
	function M(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function N(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, N(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + j(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(A, "$&/") + "/"), N(o, r, i, "", function(e) {
			return e;
		})) : o != null && (O(o) && (o = D(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(A, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + j(a, u), c += N(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + j(a, u++), c += N(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return N(M(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function P(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return N(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function F(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var I = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, L = {
		map: P,
		forEach: function(e, t, n) {
			P(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return P(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return P(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!O(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = L, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = O, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: F
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = w.T, n = {};
		w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, I);
		} catch (e) {
			I(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.2.8";
})), m = /* @__PURE__ */ s(((e, t) => {
	t.exports = p();
})), h = /* @__PURE__ */ s(((e) => {
	var t = m();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal");
	function o(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function c(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return o(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = s.T, n = i.p;
		try {
			if (s.T = null, i.p = 2, e) return e();
		} finally {
			s.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = c(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = c(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return s.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return s.H.useHostTransitionStatus();
	}, e.version = "19.2.8";
})), g = /* @__PURE__ */ s(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = /* @__PURE__ */ s(((e) => {
	var t = f(), n = m(), r = g();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = d(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var p = Object.assign, h = Symbol.for("react.element"), _ = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), C = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), T = Symbol.for("react.suspense"), E = Symbol.for("react.suspense_list"), D = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), k = Symbol.for("react.activity"), A = Symbol.for("react.memo_cache_sentinel"), j = Symbol.iterator;
	function M(e) {
		return typeof e != "object" || !e ? null : (e = j && e[j] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var N = Symbol.for("react.client.reference");
	function P(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === N ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case T: return "Suspense";
			case E: return "SuspenseList";
			case k: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case C: return e.displayName || "Context";
			case S: return (e._context.displayName || "Context") + ".Consumer";
			case w:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
			case D: return t = e.displayName || null, t === null ? P(e.type) || "Memo" : t;
			case O:
				t = e._payload, e = e._init;
				try {
					return P(e(t));
				} catch {}
		}
		return null;
	}
	var F = Array.isArray, I = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, L = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, R = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, z = [], B = -1;
	function ee(e) {
		return { current: e };
	}
	function V(e) {
		0 > B || (e.current = z[B], z[B] = null, B--);
	}
	function H(e, t) {
		B++, z[B] = e.current, e.current = t;
	}
	var te = ee(null), U = ee(null), W = ee(null), ne = ee(null);
	function re(e, t) {
		switch (H(W, t), H(U, e), H(te, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Wd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Wd(t), e = Gd(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		V(te), H(te, e);
	}
	function ie() {
		V(te), V(U), V(W);
	}
	function G(e) {
		e.memoizedState !== null && H(ne, e);
		var t = te.current, n = Gd(t, e.type);
		t !== n && (H(U, e), H(te, n));
	}
	function ae(e) {
		U.current === e && (V(te), V(U)), ne.current === e && (V(ne), Qf._currentValue = R);
	}
	var oe, se;
	function K(e) {
		if (oe === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			oe = t && t[1] || "", se = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + oe + e + se;
	}
	var ce = !1;
	function le(e, t) {
		if (!e || ce) return "";
		ce = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			ce = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? K(n) : "";
	}
	function ue(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return K(e.type);
			case 16: return K("Lazy");
			case 13: return e.child !== t && t !== null ? K("Suspense Fallback") : K("Suspense");
			case 19: return K("SuspenseList");
			case 0:
			case 15: return le(e.type, !1);
			case 11: return le(e.type.render, !1);
			case 1: return le(e.type, !0);
			case 31: return K("Activity");
			default: return "";
		}
	}
	function de(e) {
		try {
			var t = "", n = null;
			do
				t += ue(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var fe = Object.prototype.hasOwnProperty, q = t.unstable_scheduleCallback, pe = t.unstable_cancelCallback, me = t.unstable_shouldYield, he = t.unstable_requestPaint, J = t.unstable_now, ge = t.unstable_getCurrentPriorityLevel, Y = t.unstable_ImmediatePriority, _e = t.unstable_UserBlockingPriority, ve = t.unstable_NormalPriority, ye = t.unstable_LowPriority, be = t.unstable_IdlePriority, xe = t.log, Se = t.unstable_setDisableYieldValue, Ce = null, we = null;
	function Te(e) {
		if (typeof xe == "function" && Se(e), we && typeof we.setStrictMode == "function") try {
			we.setStrictMode(Ce, e);
		} catch {}
	}
	var Ee = Math.clz32 ? Math.clz32 : ke, De = Math.log, Oe = Math.LN2;
	function ke(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (De(e) / Oe | 0) | 0;
	}
	var Ae = 256, je = 262144, Me = 4194304;
	function Ne(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function Pe(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Ne(n))) : i = Ne(o) : i = Ne(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Ne(n))) : i = Ne(o)) : i = Ne(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function Fe(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function Ie(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function Le() {
		var e = Me;
		return Me <<= 1, !(Me & 62914560) && (Me = 4194304), e;
	}
	function Re(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function ze(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Be(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ee(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Ve(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Ve(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ee(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function He(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ee(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Ue(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : We(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function We(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function Ge(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function Ke() {
		var e = L.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function qe(e, t) {
		var n = L.p;
		try {
			return L.p = e, t();
		} finally {
			L.p = n;
		}
	}
	var Je = Math.random().toString(36).slice(2), Ye = "__reactFiber$" + Je, Xe = "__reactProps$" + Je, Ze = "__reactContainer$" + Je, Qe = "__reactEvents$" + Je, $e = "__reactListeners$" + Je, et = "__reactHandles$" + Je, tt = "__reactResources$" + Je, nt = "__reactMarker$" + Je;
	function rt(e) {
		delete e[Ye], delete e[Xe], delete e[Qe], delete e[$e], delete e[et];
	}
	function it(e) {
		var t = e[Ye];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Ze] || n[Ye]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = mf(e); e !== null;) {
					if (n = e[Ye]) return n;
					e = mf(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function at(e) {
		if (e = e[Ye] || e[Ze]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function ot(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function st(e) {
		var t = e[tt];
		return t ||= e[tt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function ct(e) {
		e[nt] = !0;
	}
	var lt = /* @__PURE__ */ new Set(), ut = {};
	function dt(e, t) {
		ft(e, t), ft(e + "Capture", t);
	}
	function ft(e, t) {
		for (ut[e] = t, e = 0; e < t.length; e++) lt.add(t[e]);
	}
	var pt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), mt = {}, ht = {};
	function gt(e) {
		return fe.call(ht, e) ? !0 : fe.call(mt, e) ? !1 : pt.test(e) ? ht[e] = !0 : (mt[e] = !0, !1);
	}
	function _t(e, t, n) {
		if (gt(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, "" + n);
			}
		}
	}
	function vt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function yt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function bt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function xt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function St(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Ct(e) {
		if (!e._valueTracker) {
			var t = xt(e) ? "checked" : "value";
			e._valueTracker = St(e, t, "" + e[t]);
		}
	}
	function wt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = xt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	function Tt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Et = /[\n"\\]/g;
	function Dt(e) {
		return e.replace(Et, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Ot(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + bt(t)) : e.value !== "" + bt(t) && (e.value = "" + bt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : At(e, o, bt(n)) : At(e, o, bt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + bt(s) : e.removeAttribute("name");
	}
	function kt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Ct(e);
				return;
			}
			n = n == null ? "" : "" + bt(n), t = t == null ? n : "" + bt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Ct(e);
	}
	function At(e, t, n) {
		t === "number" && Tt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function jt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + bt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Mt(e, t, n) {
		t != null && (t = "" + bt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + bt(n);
	}
	function Nt(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (F(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = bt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Ct(e);
	}
	function Pt(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Ft = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function It(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Ft.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Lt(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && It(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && It(e, o, t[o]);
	}
	function Rt(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var zt = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Bt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function Vt(e) {
		return Bt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function Ht() {}
	var Ut = null;
	function Wt(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Gt = null, Kt = null;
	function qt(e) {
		var t = at(e);
		if (t && (e = t.stateNode)) {
			var n = e[Xe] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (Ot(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Dt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Xe] || null;
								if (!a) throw Error(i(90));
								Ot(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && wt(r);
					}
					break;
				case "textarea":
					Mt(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && jt(e, !!n.multiple, t, !1);
			}
		}
	}
	var Jt = !1;
	function Yt(e, t, n) {
		if (Jt) return e(t, n);
		Jt = !0;
		try {
			return e(t);
		} finally {
			if (Jt = !1, (Gt !== null || Kt !== null) && (xu(), Gt && (t = Gt, e = Kt, Kt = Gt = null, qt(t), e))) for (t = 0; t < e.length; t++) qt(e[t]);
		}
	}
	function Xt(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Xe] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var Zt = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Qt = !1;
	if (Zt) try {
		var $t = {};
		Object.defineProperty($t, "passive", { get: function() {
			Qt = !0;
		} }), window.addEventListener("test", $t, $t), window.removeEventListener("test", $t, $t);
	} catch {
		Qt = !1;
	}
	var en = null, tn = null, nn = null;
	function rn() {
		if (nn) return nn;
		var e, t = tn, n = t.length, r, i = "value" in en ? en.value : en.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return nn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function an(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function on() {
		return !0;
	}
	function sn() {
		return !1;
	}
	function cn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? on : sn, this.isPropagationStopped = sn, this;
		}
		return p(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = on);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = on);
			},
			persist: function() {},
			isPersistent: on
		}), t;
	}
	var ln = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, un = cn(ln), dn = p({}, ln, {
		view: 0,
		detail: 0
	}), fn = cn(dn), pn, mn, hn, gn = p({}, dn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Dn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== hn && (hn && e.type === "mousemove" ? (pn = e.screenX - hn.screenX, mn = e.screenY - hn.screenY) : mn = pn = 0, hn = e), pn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : mn;
		}
	}), _n = cn(gn), vn = cn(p({}, gn, { dataTransfer: 0 })), yn = cn(p({}, dn, { relatedTarget: 0 })), bn = cn(p({}, ln, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), xn = cn(p({}, ln, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Sn = cn(p({}, ln, { data: 0 })), Cn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, wn = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, Tn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function En(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Tn[e]) ? !!t[e] : !1;
	}
	function Dn() {
		return En;
	}
	var On = cn(p({}, dn, {
		key: function(e) {
			if (e.key) {
				var t = Cn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = an(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? wn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Dn,
		charCode: function(e) {
			return e.type === "keypress" ? an(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? an(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), kn = cn(p({}, gn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), An = cn(p({}, dn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Dn
	})), jn = cn(p({}, ln, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Mn = cn(p({}, gn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Nn = cn(p({}, ln, {
		newState: 0,
		oldState: 0
	})), Pn = [
		9,
		13,
		27,
		32
	], Fn = Zt && "CompositionEvent" in window, In = null;
	Zt && "documentMode" in document && (In = document.documentMode);
	var Ln = Zt && "TextEvent" in window && !In, Rn = Zt && (!Fn || In && 8 < In && 11 >= In), zn = " ", Bn = !1;
	function Vn(e, t) {
		switch (e) {
			case "keyup": return Pn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Hn(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Un = !1;
	function Wn(e, t) {
		switch (e) {
			case "compositionend": return Hn(t);
			case "keypress": return t.which === 32 ? (Bn = !0, zn) : null;
			case "textInput": return e = t.data, e === zn && Bn ? null : e;
			default: return null;
		}
	}
	function Gn(e, t) {
		if (Un) return e === "compositionend" || !Fn && Vn(e, t) ? (e = rn(), nn = tn = en = null, Un = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Rn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Kn = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function qn(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Kn[e.type] : t === "textarea";
	}
	function Jn(e, t, n, r) {
		Gt ? Kt ? Kt.push(r) : Kt = [r] : Gt = r, t = Od(t, "onChange"), 0 < t.length && (n = new un("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Yn = null, Xn = null;
	function Zn(e) {
		bd(e, 0);
	}
	function Qn(e) {
		if (wt(ot(e))) return e;
	}
	function $n(e, t) {
		if (e === "change") return t;
	}
	var er = !1;
	if (Zt) {
		var tr;
		if (Zt) {
			var nr = "oninput" in document;
			if (!nr) {
				var rr = document.createElement("div");
				rr.setAttribute("oninput", "return;"), nr = typeof rr.oninput == "function";
			}
			tr = nr;
		} else tr = !1;
		er = tr && (!document.documentMode || 9 < document.documentMode);
	}
	function ir() {
		Yn && (Yn.detachEvent("onpropertychange", ar), Xn = Yn = null);
	}
	function ar(e) {
		if (e.propertyName === "value" && Qn(Xn)) {
			var t = [];
			Jn(t, Xn, e, Wt(e)), Yt(Zn, t);
		}
	}
	function or(e, t, n) {
		e === "focusin" ? (ir(), Yn = t, Xn = n, Yn.attachEvent("onpropertychange", ar)) : e === "focusout" && ir();
	}
	function sr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Qn(Xn);
	}
	function cr(e, t) {
		if (e === "click") return Qn(t);
	}
	function lr(e, t) {
		if (e === "input" || e === "change") return Qn(t);
	}
	function ur(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var dr = typeof Object.is == "function" ? Object.is : ur;
	function fr(e, t) {
		if (dr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!fe.call(t, i) || !dr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function pr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function mr(e, t) {
		var n = pr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = pr(n);
		}
	}
	function hr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? hr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function gr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Tt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Tt(e.document);
		}
		return t;
	}
	function _r(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var vr = Zt && "documentMode" in document && 11 >= document.documentMode, yr = null, br = null, xr = null, Sr = !1;
	function Cr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Sr || yr == null || yr !== Tt(r) || (r = yr, "selectionStart" in r && _r(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), xr && fr(xr, r) || (xr = r, r = Od(br, "onSelect"), 0 < r.length && (t = new un("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = yr)));
	}
	function wr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Tr = {
		animationend: wr("Animation", "AnimationEnd"),
		animationiteration: wr("Animation", "AnimationIteration"),
		animationstart: wr("Animation", "AnimationStart"),
		transitionrun: wr("Transition", "TransitionRun"),
		transitionstart: wr("Transition", "TransitionStart"),
		transitioncancel: wr("Transition", "TransitionCancel"),
		transitionend: wr("Transition", "TransitionEnd")
	}, Er = {}, Dr = {};
	Zt && (Dr = document.createElement("div").style, "AnimationEvent" in window || (delete Tr.animationend.animation, delete Tr.animationiteration.animation, delete Tr.animationstart.animation), "TransitionEvent" in window || delete Tr.transitionend.transition);
	function Or(e) {
		if (Er[e]) return Er[e];
		if (!Tr[e]) return e;
		var t = Tr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Dr) return Er[e] = t[n];
		return e;
	}
	var kr = Or("animationend"), Ar = Or("animationiteration"), jr = Or("animationstart"), Mr = Or("transitionrun"), Nr = Or("transitionstart"), Pr = Or("transitioncancel"), Fr = Or("transitionend"), Ir = /* @__PURE__ */ new Map(), Lr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Lr.push("scrollEnd");
	function Rr(e, t) {
		Ir.set(e, t), dt(t, [e]);
	}
	var zr = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Br = [], Vr = 0, Hr = 0;
	function Ur() {
		for (var e = Vr, t = Hr = Vr = 0; t < e;) {
			var n = Br[t];
			Br[t++] = null;
			var r = Br[t];
			Br[t++] = null;
			var i = Br[t];
			Br[t++] = null;
			var a = Br[t];
			if (Br[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && qr(n, i, a);
		}
	}
	function Wr(e, t, n, r) {
		Br[Vr++] = e, Br[Vr++] = t, Br[Vr++] = n, Br[Vr++] = r, Hr |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Gr(e, t, n, r) {
		return Wr(e, t, n, r), Jr(e);
	}
	function Kr(e, t) {
		return Wr(e, null, null, t), Jr(e);
	}
	function qr(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ee(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Jr(e) {
		if (50 < fu) throw fu = 0, pu = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Yr = {};
	function Xr(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Zr(e, t, n, r) {
		return new Xr(e, t, n, r);
	}
	function Qr(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function $r(e, t) {
		var n = e.alternate;
		return n === null ? (n = Zr(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function ei(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function ti(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") Qr(e) && (s = 1);
		else if (typeof e == "string") s = Z(e, n, te.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (e) {
			case k: return e = Zr(31, n, t, a), e.elementType = k, e.lanes = o, e;
			case y: return ni(n.children, a, o, t);
			case b:
				s = 8, a |= 24;
				break;
			case x: return e = Zr(12, n, t, a | 2), e.elementType = x, e.lanes = o, e;
			case T: return e = Zr(13, n, t, a), e.elementType = T, e.lanes = o, e;
			case E: return e = Zr(19, n, t, a), e.elementType = E, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case C:
						s = 10;
						break e;
					case S:
						s = 9;
						break e;
					case w:
						s = 11;
						break e;
					case D:
						s = 14;
						break e;
					case O:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Zr(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ni(e, t, n, r) {
		return e = Zr(7, e, r, t), e.lanes = n, e;
	}
	function ri(e, t, n) {
		return e = Zr(6, e, null, t), e.lanes = n, e;
	}
	function ii(e) {
		var t = Zr(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function ai(e, t, n) {
		return t = Zr(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var oi = /* @__PURE__ */ new WeakMap();
	function si(e, t) {
		if (typeof e == "object" && e) {
			var n = oi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: de(t)
			}, oi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: de(t)
		};
	}
	var ci = [], li = 0, ui = null, di = 0, fi = [], pi = 0, mi = null, hi = 1, gi = "";
	function _i(e, t) {
		ci[li++] = di, ci[li++] = ui, ui = e, di = t;
	}
	function vi(e, t, n) {
		fi[pi++] = hi, fi[pi++] = gi, fi[pi++] = mi, mi = e;
		var r = hi;
		e = gi;
		var i = 32 - Ee(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ee(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, hi = 1 << 32 - Ee(t) + i | n << i | r, gi = a + e;
		} else hi = 1 << a | n << i | r, gi = e;
	}
	function yi(e) {
		e.return !== null && (_i(e, 1), vi(e, 1, 0));
	}
	function bi(e) {
		for (; e === ui;) ui = ci[--li], ci[li] = null, di = ci[--li], ci[li] = null;
		for (; e === mi;) mi = fi[--pi], fi[pi] = null, gi = fi[--pi], fi[pi] = null, hi = fi[--pi], fi[pi] = null;
	}
	function xi(e, t) {
		fi[pi++] = hi, fi[pi++] = gi, fi[pi++] = mi, hi = t.id, gi = t.overflow, mi = e;
	}
	var Si = null, Ci = null, wi = !1, Ti = null, Ei = !1, Di = Error(i(519));
	function Oi(e) {
		throw Pi(si(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Di;
	}
	function ki(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Ye] = e, t[Xe] = r, n) {
			case "dialog":
				xd("cancel", t), xd("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				xd("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < vd.length; n++) xd(vd[n], t);
				break;
			case "source":
				xd("error", t);
				break;
			case "img":
			case "image":
			case "link":
				xd("error", t), xd("load", t);
				break;
			case "details":
				xd("toggle", t);
				break;
			case "input":
				xd("invalid", t), kt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				xd("invalid", t);
				break;
			case "textarea": xd("invalid", t), Nt(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Pd(t.textContent, n) ? (r.popover != null && (xd("beforetoggle", t), xd("toggle", t)), r.onScroll != null && xd("scroll", t), r.onScrollEnd != null && xd("scrollend", t), r.onClick != null && (t.onclick = Ht), t = !0) : t = !1, t || Oi(e, !0);
	}
	function Ai(e) {
		for (Si = e.return; Si;) switch (Si.tag) {
			case 5:
			case 31:
			case 13:
				Ei = !1;
				return;
			case 27:
			case 3:
				Ei = !0;
				return;
			default: Si = Si.return;
		}
	}
	function ji(e) {
		if (e !== Si) return !1;
		if (!wi) return Ai(e), wi = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Kd(e.type, e.memoizedProps)), n = !n), n && Ci && Oi(e), Ai(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Ci = pf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Ci = pf(e);
		} else t === 27 ? (t = Ci, ef(e.type) ? (e = ff, ff = null, Ci = e) : Ci = t) : Ci = Si ? df(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Mi() {
		Ci = Si = null, wi = !1;
	}
	function Ni() {
		var e = Ti;
		return e !== null && (Ql === null ? Ql = e : Ql.push.apply(Ql, e), Ti = null), e;
	}
	function Pi(e) {
		Ti === null ? Ti = [e] : Ti.push(e);
	}
	var Fi = ee(null), Ii = null, Li = null;
	function Ri(e, t, n) {
		H(Fi, t._currentValue), t._currentValue = n;
	}
	function zi(e) {
		e._currentValue = Fi.current, V(Fi);
	}
	function Bi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Vi(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Bi(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Bi(s, n, e), s = null;
			} else s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function Hi(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					dr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === ne.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			a = a.return;
		}
		e !== null && Vi(t, e, n, r), t.flags |= 262144;
	}
	function Ui(e) {
		for (e = e.firstContext; e !== null;) {
			if (!dr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Wi(e) {
		Ii = e, Li = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Gi(e) {
		return qi(Ii, e);
	}
	function Ki(e, t) {
		return Ii === null && Wi(e), qi(e, t);
	}
	function qi(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Li === null) {
			if (e === null) throw Error(i(308));
			Li = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Li = Li.next = t;
		return n;
	}
	var Ji = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Yi = t.unstable_scheduleCallback, Xi = t.unstable_NormalPriority, Zi = {
		$$typeof: C,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Qi() {
		return {
			controller: new Ji(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function $i(e) {
		e.refCount--, e.refCount === 0 && Yi(Xi, function() {
			e.controller.abort();
		});
	}
	var ea = null, ta = 0, na = 0, ra = null;
	function ia(e, t) {
		if (ea === null) {
			var n = ea = [];
			ta = 0, na = fd(), ra = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return ta++, t.then(aa, aa), t;
	}
	function aa() {
		if (--ta === 0 && ea !== null) {
			ra !== null && (ra.status = "fulfilled");
			var e = ea;
			ea = null, na = 0, ra = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function oa(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var sa = I.S;
	I.S = function(e, t) {
		tu = J(), typeof t == "object" && t && typeof t.then == "function" && ia(e, t), sa !== null && sa(e, t);
	};
	var ca = ee(null);
	function la() {
		var e = ca.current;
		return e === null ? Il.pooledCache : e;
	}
	function ua(e, t) {
		t === null ? H(ca, ca.current) : H(ca, t.pool);
	}
	function da() {
		var e = la();
		return e === null ? null : {
			parent: Zi._currentValue,
			pool: e
		};
	}
	var fa = Error(i(460)), pa = Error(i(474)), ma = Error(i(542)), ha = { then: function() {} };
	function ga(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function _a(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Ht, Ht), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, xa(e), e;
			default:
				if (typeof t.status == "string") t.then(Ht, Ht);
				else {
					if (e = Il, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, xa(e), e;
				}
				throw ya = t, fa;
		}
	}
	function va(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (ya = e, fa) : e;
		}
	}
	var ya = null;
	function ba() {
		if (ya === null) throw Error(i(459));
		var e = ya;
		return ya = null, e;
	}
	function xa(e) {
		if (e === fa || e === ma) throw Error(i(483));
	}
	var Sa = null, Ca = 0;
	function wa(e) {
		var t = Ca;
		return Ca += 1, Sa === null && (Sa = []), _a(Sa, e, t);
	}
	function Ta(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Ea(e, t) {
		throw t.$$typeof === h ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Da(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = $r(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = ri(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === O && va(i) === t.type) ? (t = a(t, n.props), Ta(t, n), t.return = e, t) : (t = ti(n.type, n.key, n.props, null, e.mode, r), Ta(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = ai(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = ni(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = ri("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case _: return n = ti(t.type, t.key, t.props, null, e.mode, n), Ta(n, t), n.return = e, n;
					case v: return t = ai(t, e.mode, n), t.return = e, t;
					case O: return t = va(t), f(e, t, n);
				}
				if (F(t) || M(t)) return t = ni(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, wa(t), n);
				if (t.$$typeof === C) return f(e, Ki(e, t), n);
				Ea(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case _: return n.key === i ? l(e, t, n, r) : null;
					case v: return n.key === i ? u(e, t, n, r) : null;
					case O: return n = va(n), p(e, t, n, r);
				}
				if (F(n) || M(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, wa(n), r);
				if (n.$$typeof === C) return p(e, t, Ki(e, n), r);
				Ea(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case O: return r = va(r), m(e, t, n, r, i);
				}
				if (F(r) || M(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, wa(r), i);
				if (r.$$typeof === C) return m(e, t, n, Ki(t, r), i);
				Ea(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), wi && _i(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return wi && _i(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), wi && _i(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), wi && _i(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return wi && _i(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), wi && _i(a, g), u;
		}
		function b(e, r, o, c) {
			if (typeof o == "object" && o && o.type === y && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case _:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === y) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === O && va(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Ta(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === y ? (c = ni(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = ti(o.type, o.key, o.props, null, e.mode, c), Ta(c, o), c.return = e, e = c);
						}
						return s(e);
					case v:
						e: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = ai(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case O: return o = va(o), b(e, r, o, c);
				}
				if (F(o)) return h(e, r, o, c);
				if (M(o)) {
					if (l = M(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, wa(o), c);
				if (o.$$typeof === C) return b(e, r, Ki(e, o), c);
				Ea(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = ri(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Ca = 0;
				var i = b(e, t, n, r);
				return Sa = null, i;
			} catch (t) {
				if (t === fa || t === ma) throw t;
				var a = Zr(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Oa = Da(!0), ka = Da(!1), Aa = !1;
	function ja(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function Ma(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Na(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Pa(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Fl & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Jr(e), qr(e, null, n), t;
		}
		return Wr(e, r, t, n), Jr(e);
	}
	function Fa(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, He(e, n);
		}
	}
	function Ia(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var La = !1;
	function Ra() {
		if (La) {
			var e = ra;
			if (e !== null) throw e;
		}
	}
	function za(e, t, n, r) {
		La = !1;
		var i = e.updateQueue;
		Aa = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, m = f !== s.lane;
				if (m ? (Rl & f) === f : (r & f) === f) {
					f !== 0 && f === na && (La = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var h = e, g = s;
						f = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (h = g.payload, typeof h == "function") {
									d = h.call(_, d, f);
									break e;
								}
								d = h;
								break e;
							case 3: h.flags = h.flags & -65537 | 128;
							case 0:
								if (h = g.payload, f = typeof h == "function" ? h.call(_, d, f) : h, f == null) break e;
								d = p({}, d, f);
								break e;
							case 2: Aa = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, m && (e.flags |= 8192), m = i.callbacks, m === null ? i.callbacks = [f] : m.push(f));
				} else m = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = m, c = d) : u = u.next = m, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					m = s, s = m.next, m.next = null, i.lastBaseUpdate = m, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Kl |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Ba(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Va(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Ba(n[e], t);
	}
	var Ha = ee(null), Ua = ee(0);
	function Wa(e, t) {
		e = Wl, H(Ua, e), H(Ha, t), Wl = e | t.baseLanes;
	}
	function Ga() {
		H(Ua, Wl), H(Ha, Ha.current);
	}
	function Ka() {
		Wl = Ua.current, V(Ha), V(Ua);
	}
	var qa = ee(null), Ja = null;
	function Ya(e) {
		var t = e.alternate;
		H(eo, eo.current & 1), H(qa, e), Ja === null && (t === null || Ha.current !== null || t.memoizedState !== null) && (Ja = e);
	}
	function Xa(e) {
		H(eo, eo.current), H(qa, e), Ja === null && (Ja = e);
	}
	function Za(e) {
		e.tag === 22 ? (H(eo, eo.current), H(qa, e), Ja === null && (Ja = e)) : Qa(e);
	}
	function Qa() {
		H(eo, eo.current), H(qa, qa.current);
	}
	function $a(e) {
		V(qa), Ja === e && (Ja = null), V(eo);
	}
	var eo = ee(0);
	function to(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || cf(n) || lf(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var no = 0, ro = null, io = null, ao = null, oo = !1, so = !1, co = !1, lo = 0, uo = 0, fo = null, po = 0;
	function mo() {
		throw Error(i(321));
	}
	function ho(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!dr(e[n], t[n])) return !1;
		return !0;
	}
	function go(e, t, n, r, i, a) {
		return no = a, ro = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, I.H = e === null || e.memoizedState === null ? Ns : Ps, co = !1, a = n(r, i), co = !1, so && (a = vo(t, n, r, i)), _o(e), a;
	}
	function _o(e) {
		I.H = Ms;
		var t = io !== null && io.next !== null;
		if (no = 0, ao = io = ro = null, oo = !1, uo = 0, fo = null, t) throw Error(i(300));
		e === null || Zs || (e = e.dependencies, e !== null && Ui(e) && (Zs = !0));
	}
	function vo(e, t, n, r) {
		ro = e;
		var a = 0;
		do {
			if (so && (fo = null), uo = 0, so = !1, 25 <= a) throw Error(i(301));
			if (a += 1, ao = io = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			I.H = Fs, o = t(n, r);
		} while (so);
		return o;
	}
	function yo() {
		var e = I.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? Eo(t) : t, e = e.useState()[0], (io === null ? null : io.memoizedState) !== e && (ro.flags |= 1024), t;
	}
	function bo() {
		var e = lo !== 0;
		return lo = 0, e;
	}
	function xo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function So(e) {
		if (oo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			oo = !1;
		}
		no = 0, ao = io = ro = null, so = !1, uo = lo = 0, fo = null;
	}
	function Co() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return ao === null ? ro.memoizedState = ao = e : ao = ao.next = e, ao;
	}
	function wo() {
		if (io === null) {
			var e = ro.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = io.next;
		var t = ao === null ? ro.memoizedState : ao.next;
		if (t !== null) ao = t, io = e;
		else {
			if (e === null) throw ro.alternate === null ? Error(i(467)) : Error(i(310));
			io = e, e = {
				memoizedState: io.memoizedState,
				baseState: io.baseState,
				baseQueue: io.baseQueue,
				queue: io.queue,
				next: null
			}, ao === null ? ro.memoizedState = ao = e : ao = ao.next = e;
		}
		return ao;
	}
	function To() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function Eo(e) {
		var t = uo;
		return uo += 1, fo === null && (fo = []), e = _a(fo, e, t), t = ro, (ao === null ? t.memoizedState : ao.next) === null && (t = t.alternate, I.H = t === null || t.memoizedState === null ? Ns : Ps), e;
	}
	function Do(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return Eo(e);
			if (e.$$typeof === C) return Gi(e);
		}
		throw Error(i(438, String(e)));
	}
	function Oo(e) {
		var t = null, n = ro.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = ro.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = To(), ro.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = A;
		return t.index++, n;
	}
	function ko(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Ao(e) {
		return jo(wo(), io, e);
	}
	function jo(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (no & f) === f : (Rl & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === na && (d = !0);
					else if ((no & p) === p) {
						u = u.next, p === na && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, ro.lanes |= p, Kl |= p;
					f = u.action, co && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, ro.lanes |= f, Kl |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !dr(o, e.memoizedState) && (Zs = !0, d && (n = ra, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Mo(e) {
		var t = wo(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			dr(o, t.memoizedState) || (Zs = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function No(e, t, n) {
		var r = ro, a = wo(), o = wi;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !dr((io || a).memoizedState, n);
		if (s && (a.memoizedState = n, Zs = !0), a = a.queue, is(Io.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || ao !== null && ao.memoizedState.tag & 1) {
			if (r.flags |= 2048, $o(9, { destroy: void 0 }, Fo.bind(null, r, a, n, t), null), Il === null) throw Error(i(349));
			o || no & 127 || Po(r, t, n);
		}
		return n;
	}
	function Po(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = ro.updateQueue, t === null ? (t = To(), ro.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Fo(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Lo(t) && Ro(e);
	}
	function Io(e, t, n) {
		return n(function() {
			Lo(t) && Ro(e);
		});
	}
	function Lo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !dr(e, n);
		} catch {
			return !0;
		}
	}
	function Ro(e) {
		var t = Kr(e, 2);
		t !== null && gu(t, e, 2);
	}
	function zo(e) {
		var t = Co();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), co) {
				Te(!0);
				try {
					n();
				} finally {
					Te(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ko,
			lastRenderedState: e
		}, t;
	}
	function Bo(e, t, n, r) {
		return e.baseState = n, jo(e, io, typeof r == "function" ? r : ko);
	}
	function Vo(e, t, n, r, a) {
		if (ks(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			I.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Ho(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Ho(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = I.T, o = {};
			I.T = o;
			try {
				var s = n(i, r), c = I.S;
				c !== null && c(o, s), Uo(e, t, s);
			} catch (n) {
				Go(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), I.T = a;
			}
		} else try {
			a = n(i, r), Uo(e, t, a);
		} catch (n) {
			Go(e, t, n);
		}
	}
	function Uo(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Wo(e, t, n);
		}, function(n) {
			return Go(e, t, n);
		}) : Wo(e, t, n);
	}
	function Wo(e, t, n) {
		t.status = "fulfilled", t.value = n, Ko(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ho(e, n)));
	}
	function Go(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Ko(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Ko(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function qo(e, t) {
		return t;
	}
	function Jo(e, t) {
		if (wi) {
			var n = Il.formState;
			if (n !== null) {
				e: {
					var r = ro;
					if (wi) {
						if (Ci) {
							t: {
								for (var i = Ci, a = Ei; i.nodeType !== 8;) if (!a || (i = df(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Ci = df(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						Oi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Co(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: qo,
			lastRenderedState: t
		}, n.queue = r, n = Es.bind(null, ro, r), r.dispatch = n, r = zo(!1), a = Os.bind(null, ro, !1, r.queue), r = Co(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Vo.bind(null, ro, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Yo(e) {
		return Xo(wo(), io, e);
	}
	function Xo(e, t, n) {
		if (t = jo(e, t, qo)[0], e = Ao(ko)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = Eo(t);
		} catch (e) {
			throw e === fa ? ma : e;
		}
		else r = t;
		t = wo();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (ro.flags |= 2048, $o(9, { destroy: void 0 }, Zo.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Zo(e, t) {
		e.action = t;
	}
	function Qo(e) {
		var t = wo(), n = io;
		if (n !== null) return Xo(t, n, e);
		wo(), t = t.memoizedState, n = wo();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function $o(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = ro.updateQueue, t === null && (t = To(), ro.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function es() {
		return wo().memoizedState;
	}
	function ts(e, t, n, r) {
		var i = Co();
		ro.flags |= e, i.memoizedState = $o(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ns(e, t, n, r) {
		var i = wo();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		io !== null && r !== null && ho(r, io.memoizedState.deps) ? i.memoizedState = $o(t, a, n, r) : (ro.flags |= e, i.memoizedState = $o(1 | t, a, n, r));
	}
	function rs(e, t) {
		ts(8390656, 8, e, t);
	}
	function is(e, t) {
		ns(2048, 8, e, t);
	}
	function as(e) {
		ro.flags |= 4;
		var t = ro.updateQueue;
		if (t === null) t = To(), ro.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function os(e) {
		var t = wo().memoizedState;
		return as({
			ref: t,
			nextImpl: e
		}), function() {
			if (Fl & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ss(e, t) {
		return ns(4, 2, e, t);
	}
	function cs(e, t) {
		return ns(4, 4, e, t);
	}
	function ls(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function us(e, t, n) {
		n = n == null ? null : n.concat([e]), ns(4, 4, ls.bind(null, t, e), n);
	}
	function ds() {}
	function fs(e, t) {
		var n = wo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && ho(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function ps(e, t) {
		var n = wo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && ho(t, r[1])) return r[0];
		if (r = e(), co) {
			Te(!0);
			try {
				e();
			} finally {
				Te(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function ms(e, t, n) {
		return n === void 0 || no & 0x40000000 && !(Rl & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = hu(), ro.lanes |= e, Kl |= e, n);
	}
	function hs(e, t, n, r) {
		return dr(n, t) ? n : Ha.current === null ? !(no & 42) || no & 0x40000000 && !(Rl & 261930) ? (Zs = !0, e.memoizedState = n) : (e = hu(), ro.lanes |= e, Kl |= e, t) : (e = ms(e, n, r), dr(e, t) || (Zs = !0), e);
	}
	function gs(e, t, n, r, i) {
		var a = L.p;
		L.p = a !== 0 && 8 > a ? a : 8;
		var o = I.T, s = {};
		I.T = s, Os(e, !1, t, n);
		try {
			var c = i(), l = I.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Ds(e, t, oa(c, r), mu(e)) : Ds(e, t, r, mu(e));
		} catch (n) {
			Ds(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, mu());
		} finally {
			L.p = a, o !== null && s.types !== null && (o.types = s.types), I.T = o;
		}
	}
	function _s() {}
	function vs(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		gs(e, ys(e).queue, t, R, n === null ? _s : function() {
			return bs(e), n(r);
		});
	}
	function ys(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: R,
			baseState: R,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ko,
				lastRenderedState: R
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ko,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function bs(e) {
		var t = ys(e);
		t.next === null && (t = e.alternate.memoizedState), Ds(e, t.next.queue, {}, mu());
	}
	function xs() {
		return Gi(Qf);
	}
	function Ss() {
		return wo().memoizedState;
	}
	function Cs() {
		return wo().memoizedState;
	}
	function ws(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = mu();
					e = Na(n);
					var r = Pa(t, e, n);
					r !== null && (gu(r, t, n), Fa(r, t, n)), t = { cache: Qi() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Ts(e, t, n) {
		var r = mu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ks(e) ? As(t, n) : (n = Gr(e, t, n, r), n !== null && (gu(n, e, r), js(n, t, r)));
	}
	function Es(e, t, n) {
		Ds(e, t, n, mu());
	}
	function Ds(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (ks(e)) As(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, dr(s, o)) return Wr(e, t, i, 0), Il === null && Ur(), !1;
			} catch {}
			if (n = Gr(e, t, i, r), n !== null) return gu(n, e, r), js(n, t, r), !0;
		}
		return !1;
	}
	function Os(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: fd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ks(e)) {
			if (t) throw Error(i(479));
		} else t = Gr(e, n, r, 2), t !== null && gu(t, e, 2);
	}
	function ks(e) {
		var t = e.alternate;
		return e === ro || t !== null && t === ro;
	}
	function As(e, t) {
		so = oo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function js(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, He(e, n);
		}
	}
	var Ms = {
		readContext: Gi,
		use: Do,
		useCallback: mo,
		useContext: mo,
		useEffect: mo,
		useImperativeHandle: mo,
		useLayoutEffect: mo,
		useInsertionEffect: mo,
		useMemo: mo,
		useReducer: mo,
		useRef: mo,
		useState: mo,
		useDebugValue: mo,
		useDeferredValue: mo,
		useTransition: mo,
		useSyncExternalStore: mo,
		useId: mo,
		useHostTransitionStatus: mo,
		useFormState: mo,
		useActionState: mo,
		useOptimistic: mo,
		useMemoCache: mo,
		useCacheRefresh: mo
	};
	Ms.useEffectEvent = mo;
	var Ns = {
		readContext: Gi,
		use: Do,
		useCallback: function(e, t) {
			return Co().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Gi,
		useEffect: rs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), ts(4194308, 4, ls.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return ts(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			ts(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Co();
			t = t === void 0 ? null : t;
			var r = e();
			if (co) {
				Te(!0);
				try {
					e();
				} finally {
					Te(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Co();
			if (n !== void 0) {
				var i = n(t);
				if (co) {
					Te(!0);
					try {
						n(t);
					} finally {
						Te(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Ts.bind(null, ro, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Co();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = zo(e);
			var t = e.queue, n = Es.bind(null, ro, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: ds,
		useDeferredValue: function(e, t) {
			return ms(Co(), e, t);
		},
		useTransition: function() {
			var e = zo(!1);
			return e = gs.bind(null, ro, e.queue, !0, !1), Co().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = ro, a = Co();
			if (wi) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Il === null) throw Error(i(349));
				Rl & 127 || Po(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, rs(Io.bind(null, r, o, e), [e]), r.flags |= 2048, $o(9, { destroy: void 0 }, Fo.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Co(), t = Il.identifierPrefix;
			if (wi) {
				var n = gi, r = hi;
				n = (r & ~(1 << 32 - Ee(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = lo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = po++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: xs,
		useFormState: Jo,
		useActionState: Jo,
		useOptimistic: function(e) {
			var t = Co();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Os.bind(null, ro, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Oo,
		useCacheRefresh: function() {
			return Co().memoizedState = ws.bind(null, ro);
		},
		useEffectEvent: function(e) {
			var t = Co(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Fl & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Ps = {
		readContext: Gi,
		use: Do,
		useCallback: fs,
		useContext: Gi,
		useEffect: is,
		useImperativeHandle: us,
		useInsertionEffect: ss,
		useLayoutEffect: cs,
		useMemo: ps,
		useReducer: Ao,
		useRef: es,
		useState: function() {
			return Ao(ko);
		},
		useDebugValue: ds,
		useDeferredValue: function(e, t) {
			return hs(wo(), io.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Ao(ko)[0], t = wo().memoizedState;
			return [typeof e == "boolean" ? e : Eo(e), t];
		},
		useSyncExternalStore: No,
		useId: Ss,
		useHostTransitionStatus: xs,
		useFormState: Yo,
		useActionState: Yo,
		useOptimistic: function(e, t) {
			return Bo(wo(), io, e, t);
		},
		useMemoCache: Oo,
		useCacheRefresh: Cs
	};
	Ps.useEffectEvent = os;
	var Fs = {
		readContext: Gi,
		use: Do,
		useCallback: fs,
		useContext: Gi,
		useEffect: is,
		useImperativeHandle: us,
		useInsertionEffect: ss,
		useLayoutEffect: cs,
		useMemo: ps,
		useReducer: Mo,
		useRef: es,
		useState: function() {
			return Mo(ko);
		},
		useDebugValue: ds,
		useDeferredValue: function(e, t) {
			var n = wo();
			return io === null ? ms(n, e, t) : hs(n, io.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Mo(ko)[0], t = wo().memoizedState;
			return [typeof e == "boolean" ? e : Eo(e), t];
		},
		useSyncExternalStore: No,
		useId: Ss,
		useHostTransitionStatus: xs,
		useFormState: Qo,
		useActionState: Qo,
		useOptimistic: function(e, t) {
			var n = wo();
			return io === null ? (n.baseState = e, [e, n.queue.dispatch]) : Bo(n, io, e, t);
		},
		useMemoCache: Oo,
		useCacheRefresh: Cs
	};
	Fs.useEffectEvent = os;
	function Is(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : p({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Ls = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = mu(), i = Na(r);
			i.payload = t, n != null && (i.callback = n), t = Pa(e, i, r), t !== null && (gu(t, e, r), Fa(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = mu(), i = Na(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Pa(e, i, r), t !== null && (gu(t, e, r), Fa(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = mu(), r = Na(n);
			r.tag = 2, t != null && (r.callback = t), t = Pa(e, r, n), t !== null && (gu(t, e, n), Fa(t, e, n));
		}
	};
	function Rs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !fr(n, r) || !fr(i, a) : !0;
	}
	function zs(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ls.enqueueReplaceState(t, t.state, null);
	}
	function Bs(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = p({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Vs(e) {
		zr(e);
	}
	function Hs(e) {
		console.error(e);
	}
	function Us(e) {
		zr(e);
	}
	function Ws(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Gs(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ks(e, t, n) {
		return n = Na(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Ws(e, t);
		}, n;
	}
	function qs(e) {
		return e = Na(e), e.tag = 3, e;
	}
	function Js(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Gs(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Gs(t, n, r), typeof i != "function" && (iu === null ? iu = /* @__PURE__ */ new Set([this]) : iu.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Ys(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && Hi(t, n, a, !0), n = qa.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return Ja === null ? Ou() : n.alternate === null && Gl === 0 && (Gl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === ha ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Ku(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === ha ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Ku(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Ku(e, r, a), Ou(), !1;
		}
		if (wi) return t = qa.current, t === null ? (r !== Di && (t = Error(i(423), { cause: r }), Pi(si(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = si(r, n), a = Ks(e.stateNode, r, a), Ia(e, a), Gl !== 4 && (Gl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Di && (e = Error(i(422), { cause: r }), Pi(si(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = si(o, n), Zl === null ? Zl = [o] : Zl.push(o), Gl !== 4 && (Gl = 2), t === null) return !0;
		r = si(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Ks(n.stateNode, r, e), Ia(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (iu === null || !iu.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = qs(a), Js(a, e, n, r), Ia(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Xs = Error(i(461)), Zs = !1;
	function Qs(e, t, n, r) {
		t.child = e === null ? ka(t, null, n, r) : Oa(t, e.child, n, r);
	}
	function $s(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Wi(t), r = go(e, t, n, o, a, i), s = bo(), e !== null && !Zs ? (xo(e, t, i), Cc(e, t, i)) : (wi && s && yi(t), t.flags |= 1, Qs(e, t, r, i), t.child);
	}
	function ec(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Qr(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, tc(e, t, a, r, i)) : (e = ti(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !wc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? fr : n, n(o, r) && e.ref === t.ref) return Cc(e, t, i);
		}
		return t.flags |= 1, e = $r(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function tc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (fr(a, r) && e.ref === t.ref) {
				if (Zs = !1, t.pendingProps = r = a, wc(e, i)) e.flags & 131072 && (Zs = !0);
				else return t.lanes = e.lanes, Cc(e, t, i);
			}
		}
		return lc(e, t, n, r, i);
	}
	function nc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return ic(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ua(t, a === null ? null : a.cachePool), a === null ? Ga() : Wa(t, a), Za(t);
			else return r = t.lanes = 536870912, ic(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ua(t, null), Ga(), Qa(t)) : (ua(t, a.cachePool), Wa(t, a), Qa(t), t.memoizedState = null);
		return Qs(e, t, i, n), t.child;
	}
	function rc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function ic(e, t, n, r, i) {
		var a = la();
		return a = a === null ? null : {
			parent: Zi._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ua(t, null), Ga(), Za(t), e !== null && Hi(e, t, r, !0), t.childLanes = i, null;
	}
	function ac(e, t) {
		return t = vc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function oc(e, t, n) {
		return Oa(t, e.child, null, n), e = ac(t, t.pendingProps), e.flags |= 2, $a(t), t.memoizedState = null, e;
	}
	function sc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (wi) {
				if (r.mode === "hidden") return e = ac(t, r), t.lanes = 536870912, rc(null, e);
				if (Xa(t), (e = Ci) ? (e = sf(e, Ei), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: mi === null ? null : {
						id: hi,
						overflow: gi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ii(e), n.return = t, t.child = n, Si = t, Ci = null)) : e = null, e === null) throw Oi(t);
				return t.lanes = 536870912, null;
			}
			return ac(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Xa(t), a) {
				if (t.flags & 256) t.flags &= -257, t = oc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Zs || Hi(e, t, n, !1), a = (n & e.childLanes) !== 0, Zs || a) {
				if (r = Il, r !== null && (s = Ue(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Kr(e, s), gu(r, e, s), Xs;
				Ou(), t = oc(e, t, n);
			} else e = o.treeContext, Ci = df(s.nextSibling), Si = t, wi = !0, Ti = null, Ei = !1, e !== null && xi(t, e), t = ac(t, r), t.flags |= 4096;
			return t;
		}
		return e = $r(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function cc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function lc(e, t, n, r, i) {
		return Wi(t), n = go(e, t, n, r, void 0, i), r = bo(), e !== null && !Zs ? (xo(e, t, i), Cc(e, t, i)) : (wi && r && yi(t), t.flags |= 1, Qs(e, t, n, i), t.child);
	}
	function uc(e, t, n, r, i, a) {
		return Wi(t), t.updateQueue = null, n = vo(t, r, n, i), _o(e), r = bo(), e !== null && !Zs ? (xo(e, t, a), Cc(e, t, a)) : (wi && r && yi(t), t.flags |= 1, Qs(e, t, n, a), t.child);
	}
	function dc(e, t, n, r, i) {
		if (Wi(t), t.stateNode === null) {
			var a = Yr, o = n.contextType;
			typeof o == "object" && o && (a = Gi(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Ls, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, ja(t), o = n.contextType, a.context = typeof o == "object" && o ? Gi(o) : Yr, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Is(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Ls.enqueueReplaceState(a, a.state, null), za(t, r, a, i), Ra(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Bs(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Yr, typeof u == "object" && u && (o = Gi(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && zs(t, a, r, o), Aa = !1;
			var f = t.memoizedState;
			a.state = f, za(t, r, a, i), Ra(), l = t.memoizedState, s || f !== l || Aa ? (typeof d == "function" && (Is(t, n, d, r), l = t.memoizedState), (c = Aa || Rs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Ma(e, t), o = t.memoizedProps, u = Bs(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Yr, typeof l == "object" && l && (c = Gi(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && zs(t, a, r, c), Aa = !1, f = t.memoizedState, a.state = f, za(t, r, a, i), Ra();
			var p = t.memoizedState;
			o !== d || f !== p || Aa || e !== null && e.dependencies !== null && Ui(e.dependencies) ? (typeof s == "function" && (Is(t, n, s, r), p = t.memoizedState), (u = Aa || Rs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Ui(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, cc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Oa(t, e.child, null, i), t.child = Oa(t, null, n, i)) : Qs(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Cc(e, t, i), e;
	}
	function fc(e, t, n, r) {
		return Mi(), t.flags |= 256, Qs(e, t, n, r), t.child;
	}
	var pc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function mc(e) {
		return {
			baseLanes: e,
			cachePool: da()
		};
	}
	function hc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Yl), e;
	}
	function gc(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(eo.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (wi) {
				if (a ? Ya(t) : Qa(t), (e = Ci) ? (e = sf(e, Ei), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: mi === null ? null : {
						id: hi,
						overflow: gi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ii(e), n.return = t, t.child = n, Si = t, Ci = null)) : e = null, e === null) throw Oi(t);
				return lf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (Qa(t), a = t.mode, c = vc({
				mode: "hidden",
				children: c
			}, a), r = ni(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = mc(n), r.childLanes = hc(e, s, n), t.memoizedState = pc, rc(null, r)) : (Ya(t), _c(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (Ya(t), t.flags &= -257, t = yc(e, t, n)) : t.memoizedState === null ? (Qa(t), c = r.fallback, a = t.mode, r = vc({
				mode: "visible",
				children: r.children
			}, a), c = ni(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Oa(t, e.child, null, n), r = t.child, r.memoizedState = mc(n), r.childLanes = hc(e, s, n), t.memoizedState = pc, t = rc(null, r)) : (Qa(t), t.child = e.child, t.flags |= 128, t = null);
			else if (Ya(t), lf(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, Pi({
					value: r,
					source: null,
					stack: null
				}), t = yc(e, t, n);
			} else if (Zs || Hi(e, t, n, !1), s = (n & e.childLanes) !== 0, Zs || s) {
				if (s = Il, s !== null && (r = Ue(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, Kr(e, r), gu(s, e, r), Xs;
				cf(c) || Ou(), t = yc(e, t, n);
			} else cf(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, Ci = df(c.nextSibling), Si = t, wi = !0, Ti = null, Ei = !1, e !== null && xi(t, e), t = _c(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (Qa(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = $r(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = ni(c, a, n, null), c.flags |= 2) : c = $r(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, rc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = mc(n) : (a = c.cachePool, a === null ? a = da() : (l = Zi._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = hc(e, s, n), t.memoizedState = pc, rc(e.child, r)) : (Ya(t), n = e.child, e = n.sibling, n = $r(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function _c(e, t) {
		return t = vc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function vc(e, t) {
		return e = Zr(22, e, null, t), e.lanes = 0, e;
	}
	function yc(e, t, n) {
		return Oa(t, e.child, null, n), e = _c(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function bc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Bi(e.return, t, n);
	}
	function xc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Sc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = eo.current, s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, H(eo, o), Qs(e, t, r, n), r = wi ? di : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && bc(e, n, t);
			else if (e.tag === 19) bc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && to(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), xc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && to(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				xc(t, !0, n, null, a, r);
				break;
			case "together":
				xc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Cc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Kl |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (Hi(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = $r(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = $r(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function wc(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Ui(e)));
	}
	function Tc(e, t, n) {
		switch (t.tag) {
			case 3:
				re(t, t.stateNode.containerInfo), Ri(t, Zi, e.memoizedState.cache), Mi();
				break;
			case 27:
			case 5:
				G(t);
				break;
			case 4:
				re(t, t.stateNode.containerInfo);
				break;
			case 10:
				Ri(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Xa(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (Ya(t), e = Cc(e, t, n), e === null ? null : e.sibling) : gc(e, t, n) : (Ya(t), t.flags |= 128, null);
				Ya(t);
				break;
			case 19:
				var i = !!(e.flags & 128);
				if (r = (n & t.childLanes) !== 0, r ||= (Hi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Sc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), H(eo, eo.current), r) break;
				return null;
			case 22: return t.lanes = 0, nc(e, t, n, t.pendingProps);
			case 24: Ri(t, Zi, e.memoizedState.cache);
		}
		return Cc(e, t, n);
	}
	function Ec(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Zs = !0;
			else {
				if (!wc(e, n) && !(t.flags & 128)) return Zs = !1, Tc(e, t, n);
				Zs = !!(e.flags & 131072);
			}
		} else Zs = !1, wi && t.flags & 1048576 && vi(t, di, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = va(t.elementType), t.type = e, typeof e == "function") Qr(e) ? (r = Bs(e, r), t.tag = 1, t = dc(null, t, e, r, n)) : (t.tag = 0, t = lc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === w) {
								t.tag = 11, t = $s(null, t, e, r, n);
								break e;
							}
							if (a === D) {
								t.tag = 14, t = ec(null, t, e, r, n);
								break e;
							}
						}
						throw t = P(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return lc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Bs(r, t.pendingProps), dc(e, t, r, a, n);
			case 3:
				e: {
					if (re(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Ma(e, t), za(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Ri(t, Zi, r), r !== o.cache && Vi(t, [Zi], n, !0), Ra(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = fc(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = si(Error(i(424)), t), Pi(a), t = fc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, Ci = df(e.firstChild), Si = t, wi = !0, Ti = null, Ei = !0, n = ka(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (Mi(), r === a) {
							t = Cc(e, t, n);
							break e;
						}
						Qs(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return cc(e, t), e === null ? (n = Mf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : wi || (n = t.type, e = t.pendingProps, r = Ud(W.current).createElement(n), r[Ye] = t, r[Xe] = e, Ld(r, n, e), ct(r), t.stateNode = r) : t.memoizedState = Mf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return G(t), e === null && wi && (r = t.stateNode = hf(t.type, t.pendingProps, W.current), Si = t, Ei = !0, a = Ci, ef(t.type) ? (ff = a, Ci = df(r.firstChild)) : Ci = a), Qs(e, t, t.pendingProps.children, n), cc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && wi && ((a = r = Ci) && (r = af(r, t.type, t.pendingProps, Ei), r === null ? a = !1 : (t.stateNode = r, Si = t, Ci = df(r.firstChild), Ei = !1, a = !0)), a || Oi(t)), G(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Kd(a, o) ? r = null : s !== null && Kd(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = go(e, t, yo, null, null, n), Qf._currentValue = a), cc(e, t), Qs(e, t, r, n), t.child;
			case 6: return e === null && wi && ((e = n = Ci) && (n = of(n, t.pendingProps, Ei), n === null ? e = !1 : (t.stateNode = n, Si = t, Ci = null, e = !0)), e || Oi(t)), null;
			case 13: return gc(e, t, n);
			case 4: return re(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Oa(t, null, r, n) : Qs(e, t, r, n), t.child;
			case 11: return $s(e, t, t.type, t.pendingProps, n);
			case 7: return Qs(e, t, t.pendingProps, n), t.child;
			case 8:
			case 12: return Qs(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, Ri(t, t.type, r.value), Qs(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, Wi(t), a = Gi(a), r = r(a), t.flags |= 1, Qs(e, t, r, n), t.child;
			case 14: return ec(e, t, t.type, t.pendingProps, n);
			case 15: return tc(e, t, t.type, t.pendingProps, n);
			case 19: return Sc(e, t, n);
			case 31: return sc(e, t, n);
			case 22: return nc(e, t, n, t.pendingProps);
			case 24: return Wi(t), r = Gi(Zi), e === null ? (a = la(), a === null && (a = Il, o = Qi(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, ja(t), Ri(t, Zi, a)) : ((e.lanes & n) !== 0 && (Ma(e, t), za(t, null, null, n), Ra()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, Ri(t, Zi, r), r !== a.cache && Vi(t, [Zi], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Ri(t, Zi, r))), Qs(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function Dc(e) {
		e.flags |= 4;
	}
	function Oc(e, t, n, r, i) {
		if ((t = !!(e.mode & 32)) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Tu()) e.flags |= 8192;
				else throw ya = ha, pa;
			}
		} else e.flags &= -16777217;
	}
	function kc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Kf(t)) {
			if (Tu()) e.flags |= 8192;
			else throw ya = ha, pa;
		}
	}
	function Ac(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Le(), e.lanes |= t, Xl |= t);
	}
	function jc(e, t) {
		if (!wi) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function Mc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Nc(e, t, n) {
		var r = t.pendingProps;
		switch (bi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return Mc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), zi(Zi), ie(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ji(t) ? Dc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ni())), Mc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (Dc(t), o === null ? (Mc(t), Oc(t, a, null, r, n)) : (Mc(t), kc(t, o))) : o ? o === e.memoizedState ? (Mc(t), t.flags &= -16777217) : (Dc(t), Mc(t), kc(t, o)) : (e = e.memoizedProps, e !== r && Dc(t), Mc(t), Oc(t, a, e, r, n)), null;
			case 27:
				if (ae(t), n = W.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Dc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Mc(t), null;
					}
					e = te.current, ji(t) ? ki(t, e) : (e = hf(a, r, n), t.stateNode = e, Dc(t));
				}
				return Mc(t), null;
			case 5:
				if (ae(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Dc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Mc(t), null;
					}
					if (o = te.current, ji(t)) ki(t, o);
					else {
						var s = Ud(W.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[Ye] = t, o[Xe] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, Ld(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && Dc(t);
					}
				}
				return Mc(t), Oc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Dc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = W.current, ji(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Si, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[Ye] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Pd(e.nodeValue, n)), e || Oi(t, !0);
					} else e = Ud(e).createTextNode(r), e[Ye] = t, t.stateNode = e;
				}
				return Mc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ji(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[Ye] = t;
						} else Mi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Mc(t), e = !1;
					} else n = Ni(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? ($a(t), t) : ($a(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Mc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ji(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[Ye] = t;
						} else Mi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Mc(t), a = !1;
					} else a = Ni(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? ($a(t), t) : ($a(t), null);
				}
				return $a(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ac(t, t.updateQueue), Mc(t), null);
			case 4: return ie(), e === null && wd(t.stateNode.containerInfo), Mc(t), null;
			case 10: return zi(t.type), Mc(t), null;
			case 19:
				if (V(eo), r = t.memoizedState, r === null) return Mc(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) jc(r, !1);
					else {
						if (Gl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = to(e), o !== null) {
								for (t.flags |= 128, jc(r, !1), e = o.updateQueue, t.updateQueue = e, Ac(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ei(n, e), n = n.sibling;
								return H(eo, eo.current & 1 | 2), wi && _i(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && J() > nu && (t.flags |= 128, a = !0, jc(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = to(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Ac(t, e), jc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !wi) return Mc(t), null;
						} else 2 * J() - r.renderingStartTime > nu && n !== 536870912 && (t.flags |= 128, a = !0, jc(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Mc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = J(), e.sibling = null, n = eo.current, H(eo, a ? n & 1 | 2 : n & 1), wi && _i(t, r.treeForkCount), e);
			case 22:
			case 23: return $a(t), Ka(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Mc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Mc(t), n = t.updateQueue, n !== null && Ac(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && V(ca), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), zi(Zi), Mc(t), null;
			case 25:
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function Pc(e, t) {
		switch (bi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return zi(Zi), ie(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ae(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if ($a(t), t.alternate === null) throw Error(i(340));
					Mi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if ($a(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Mi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return V(eo), null;
			case 4: return ie(), null;
			case 10: return zi(t.type), null;
			case 22:
			case 23: return $a(t), Ka(), e !== null && V(ca), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return zi(Zi), null;
			default: return null;
		}
	}
	function Fc(e, t) {
		switch (bi(t), t.tag) {
			case 3:
				zi(Zi), ie();
				break;
			case 26:
			case 27:
			case 5:
				ae(t);
				break;
			case 4:
				ie();
				break;
			case 31:
				t.memoizedState !== null && $a(t);
				break;
			case 13:
				$a(t);
				break;
			case 19:
				V(eo);
				break;
			case 10:
				zi(t.type);
				break;
			case 22:
			case 23:
				$a(t), Ka(), e !== null && V(ca);
				break;
			case 24: zi(Zi);
		}
	}
	function Ic(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Gu(t, t.return, e);
		}
	}
	function Lc(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Gu(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Gu(t, t.return, e);
		}
	}
	function Rc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Va(t, n);
			} catch (t) {
				Gu(e, e.return, t);
			}
		}
	}
	function zc(e, t, n) {
		n.props = Bs(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Gu(e, t, n);
		}
	}
	function Bc(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Gu(e, t, n);
		}
	}
	function Vc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Gu(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Gu(e, t, n);
			}
			else n.current = null;
		}
	}
	function Hc(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Gu(e, e.return, t);
		}
	}
	function Uc(e, t, n) {
		try {
			var r = e.stateNode;
			Rd(r, e.type, n, t), r[Xe] = t;
		} catch (t) {
			Gu(e, e.return, t);
		}
	}
	function Wc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ef(e.type) || e.tag === 4;
	}
	function Gc(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Wc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && ef(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Kc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ht));
		else if (r !== 4 && (r === 27 && ef(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Kc(e, t, n), e = e.sibling; e !== null;) Kc(e, t, n), e = e.sibling;
	}
	function qc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && ef(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (qc(e, t, n), e = e.sibling; e !== null;) qc(e, t, n), e = e.sibling;
	}
	function Jc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Ld(t, r, n), t[Ye] = e, t[Xe] = n;
		} catch (t) {
			Gu(e, e.return, t);
		}
	}
	var Yc = !1, Xc = !1, Zc = !1, Qc = typeof WeakSet == "function" ? WeakSet : Set, $c = null;
	function el(e, t) {
		if (e = e.containerInfo, Vd = sp, e = gr(e), _r(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var a = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (Hd = {
			focusedElem: e,
			selectionRange: n
		}, sp = !1, $c = t; $c !== null;) if (t = $c, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, $c = e;
		else for (; $c !== null;) {
			switch (t = $c, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Bs(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Gu(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) rf(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								rf(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(i(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, $c = e;
				break;
			}
			$c = t.return;
		}
	}
	function tl(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				gl(e, n), r & 4 && Ic(5, n);
				break;
			case 1:
				if (gl(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Gu(n, n.return, e);
					}
					else {
						var i = Bs(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Gu(n, n.return, e);
						}
					}
				}
				r & 64 && Rc(n), r & 512 && Bc(n, n.return);
				break;
			case 3:
				if (gl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						Va(e, t);
					} catch (e) {
						Gu(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Jc(n);
			case 26:
			case 5:
				gl(e, n), t === null && r & 4 && Hc(n), r & 512 && Bc(n, n.return);
				break;
			case 12:
				gl(e, n);
				break;
			case 31:
				gl(e, n), r & 4 && sl(e, n);
				break;
			case 13:
				gl(e, n), r & 4 && cl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Yu.bind(null, n), uf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Yc, !r) {
					t = t !== null && t.memoizedState !== null || Xc, i = Yc;
					var a = Xc;
					Yc = r, (Xc = t) && !a ? vl(e, n, !!(n.subtreeFlags & 8772)) : gl(e, n), Yc = i, Xc = a;
				}
				break;
			case 30: break;
			default: gl(e, n);
		}
	}
	function nl(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, nl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && rt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var rl = null, il = !1;
	function al(e, t, n) {
		for (n = n.child; n !== null;) ol(e, t, n), n = n.sibling;
	}
	function ol(e, t, n) {
		if (we && typeof we.onCommitFiberUnmount == "function") try {
			we.onCommitFiberUnmount(Ce, n);
		} catch {}
		switch (n.tag) {
			case 26:
				Xc || Vc(n, t), al(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				Xc || Vc(n, t);
				var r = rl, i = il;
				ef(n.type) && (rl = n.stateNode, il = !1), al(e, t, n), gf(n.stateNode), rl = r, il = i;
				break;
			case 5: Xc || Vc(n, t);
			case 6:
				if (r = rl, i = il, rl = null, al(e, t, n), rl = r, il = i, rl !== null) {
					if (il) try {
						(rl.nodeType === 9 ? rl.body : rl.nodeName === "HTML" ? rl.ownerDocument.body : rl).removeChild(n.stateNode);
					} catch (e) {
						Gu(n, t, e);
					}
					else try {
						rl.removeChild(n.stateNode);
					} catch (e) {
						Gu(n, t, e);
					}
				}
				break;
			case 18:
				rl !== null && (il ? (e = rl, tf(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : tf(rl, n.stateNode));
				break;
			case 4:
				r = rl, i = il, rl = n.stateNode.containerInfo, il = !0, al(e, t, n), rl = r, il = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Lc(2, n, t), Xc || Lc(4, n, t), al(e, t, n);
				break;
			case 1:
				Xc || (Vc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && zc(n, t, r)), al(e, t, n);
				break;
			case 21:
				al(e, t, n);
				break;
			case 22:
				Xc = (r = Xc) || n.memoizedState !== null, al(e, t, n), Xc = r;
				break;
			default: al(e, t, n);
		}
	}
	function sl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				Gu(t, t.return, e);
			}
		}
	}
	function cl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			Gu(t, t.return, e);
		}
	}
	function ll(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new Qc()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Qc()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function ul(e, t) {
		var n = ll(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Xu.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function dl(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			e: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (ef(c.type)) {
							rl = c.stateNode, il = !1;
							break e;
						}
						break;
					case 5:
						rl = c.stateNode, il = !1;
						break e;
					case 3:
					case 4:
						rl = c.stateNode.containerInfo, il = !0;
						break e;
				}
				c = c.return;
			}
			if (rl === null) throw Error(i(160));
			ol(o, s, a), rl = null, il = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) pl(t, e), t = t.sibling;
	}
	var fl = null;
	function pl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				dl(t, e), ml(e), r & 4 && (Lc(3, e, e.return), Ic(3, e), Lc(5, e, e.return));
				break;
			case 1:
				dl(t, e), ml(e), r & 512 && (Xc || n === null || Vc(n, n.return)), r & 64 && Yc && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = fl;
				if (dl(t, e), ml(e), r & 512 && (Xc || n === null || Vc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) {
						if (r === null) {
							if (e.stateNode === null) {
								e: {
									r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
									t: switch (r) {
										case "title":
											o = a.getElementsByTagName("title")[0], (!o || o[nt] || o[Ye] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Ld(o, r, n), o[Ye] = e, ct(o), r = o;
											break e;
										case "link":
											var s = Wf("link", "href", a).get(r + (n.href || ""));
											if (s) {
												for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
													s.splice(c, 1);
													break t;
												}
											}
											o = a.createElement(r), Ld(o, r, n), a.head.appendChild(o);
											break;
										case "meta":
											if (s = Wf("meta", "content", a).get(r + (n.content || ""))) {
												for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
													s.splice(c, 1);
													break t;
												}
											}
											o = a.createElement(r), Ld(o, r, n), a.head.appendChild(o);
											break;
										default: throw Error(i(468, r));
									}
									o[Ye] = e, ct(o), r = o;
								}
								e.stateNode = r;
							} else Gf(a, e.type, e.stateNode);
						} else e.stateNode = zf(a, r, e.memoizedProps);
					} else o === r ? r === null && e.stateNode !== null && Uc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Gf(a, e.type, e.stateNode) : zf(a, r, e.memoizedProps));
				}
				break;
			case 27:
				dl(t, e), ml(e), r & 512 && (Xc || n === null || Vc(n, n.return)), n !== null && r & 4 && Uc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (dl(t, e), ml(e), r & 512 && (Xc || n === null || Vc(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						Pt(a, "");
					} catch (t) {
						Gu(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, Uc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (Zc = !0);
				break;
			case 6:
				if (dl(t, e), ml(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Gu(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Uf = null, a = fl, fl = yf(t.containerInfo), dl(t, e), fl = a, ml(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					Gu(e, e.return, t);
				}
				Zc && (Zc = !1, hl(e));
				break;
			case 4:
				r = fl, fl = yf(e.stateNode.containerInfo), dl(t, e), ml(e), fl = r;
				break;
			case 12:
				dl(t, e), ml(e);
				break;
			case 31:
				dl(t, e), ml(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ul(e, r)));
				break;
			case 13:
				dl(t, e), ml(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (eu = J()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ul(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = Yc, d = Xc;
				if (Yc = u || a, Xc = d || l, dl(t, e), Xc = d, Yc = u, ml(e), r & 8192) e: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || Yc || Xc || _l(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, a) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								Gu(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								Gu(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? nf(m, !0) : nf(l.stateNode, !1);
							} catch (e) {
								Gu(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break e;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, ul(e, n))));
				break;
			case 19:
				dl(t, e), ml(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ul(e, r)));
				break;
			case 30:
			case 21: break;
			default: dl(t, e), ml(e);
		}
	}
	function ml(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Wc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						qc(e, Gc(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (Pt(o, ""), n.flags &= -33), qc(e, Gc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						Kc(e, Gc(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Gu(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function hl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			hl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function gl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) tl(e, t.alternate, t), t = t.sibling;
	}
	function _l(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Lc(4, t, t.return), _l(t);
					break;
				case 1:
					Vc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && zc(t, t.return, n), _l(t);
					break;
				case 27: gf(t.stateNode);
				case 26:
				case 5:
					Vc(t, t.return), _l(t);
					break;
				case 22:
					t.memoizedState === null && _l(t);
					break;
				default: _l(t);
			}
			e = e.sibling;
		}
	}
	function vl(e, t, n) {
		for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					vl(i, a, n), Ic(4, a);
					break;
				case 1:
					if (vl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Gu(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Ba(c[i], s);
						} catch (e) {
							Gu(r, r.return, e);
						}
					}
					n && o & 64 && Rc(a), Bc(a, a.return);
					break;
				case 27: Jc(a);
				case 26:
				case 5:
					vl(i, a, n), n && r === null && o & 4 && Hc(a), Bc(a, a.return);
					break;
				case 12:
					vl(i, a, n);
					break;
				case 31:
					vl(i, a, n), n && o & 4 && sl(i, a);
					break;
				case 13:
					vl(i, a, n), n && o & 4 && cl(i, a);
					break;
				case 22:
					a.memoizedState === null && vl(i, a, n), Bc(a, a.return);
					break;
				case 30: break;
				default: vl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function yl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && $i(n));
	}
	function bl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && $i(e));
	}
	function xl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Sl(e, t, n, r), t = t.sibling;
	}
	function Sl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				xl(e, t, n, r), i & 2048 && Ic(9, t);
				break;
			case 1:
				xl(e, t, n, r);
				break;
			case 3:
				xl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && $i(e)));
				break;
			case 12:
				if (i & 2048) {
					xl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Gu(t, t.return, e);
					}
				} else xl(e, t, n, r);
				break;
			case 31:
			case 13:
				xl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? xl(e, t, n, r) : (a._visibility |= 2, Cl(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)) : a._visibility & 2 ? xl(e, t, n, r) : wl(e, t), i & 2048 && yl(o, t);
				break;
			case 24:
				xl(e, t, n, r), i & 2048 && bl(t.alternate, t);
				break;
			default: xl(e, t, n, r);
		}
	}
	function Cl(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Cl(a, o, s, c, i), Ic(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Cl(a, o, s, c, i)) : u._visibility & 2 ? Cl(a, o, s, c, i) : wl(a, o), i && l & 2048 && yl(o.alternate, o);
					break;
				case 24:
					Cl(a, o, s, c, i), i && l & 2048 && bl(o.alternate, o);
					break;
				default: Cl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function wl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					wl(n, r), i & 2048 && yl(r.alternate, r);
					break;
				case 24:
					wl(n, r), i & 2048 && bl(r.alternate, r);
					break;
				default: wl(n, r);
			}
			t = t.sibling;
		}
	}
	var Tl = 8192;
	function El(e, t, n) {
		if (e.subtreeFlags & Tl) for (e = e.child; e !== null;) Dl(e, t, n), e = e.sibling;
	}
	function Dl(e, t, n) {
		switch (e.tag) {
			case 26:
				El(e, t, n), e.flags & Tl && e.memoizedState !== null && Q(n, fl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				El(e, t, n);
				break;
			case 3:
			case 4:
				var r = fl;
				fl = yf(e.stateNode.containerInfo), El(e, t, n), fl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Tl, Tl = 16777216, El(e, t, n), Tl = r) : El(e, t, n));
				break;
			default: El(e, t, n);
		}
	}
	function Ol(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function kl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				$c = r, Ml(r, e);
			}
			Ol(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Al(e), e = e.sibling;
	}
	function Al(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				kl(e), e.flags & 2048 && Lc(9, e, e.return);
				break;
			case 3:
			case 12:
				kl(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, jl(e)) : kl(e);
				break;
			default: kl(e);
		}
	}
	function jl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				$c = r, Ml(r, e);
			}
			Ol(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Lc(8, t, t.return), jl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, jl(t));
					break;
				default: jl(t);
			}
			e = e.sibling;
		}
	}
	function Ml(e, t) {
		for (; $c !== null;) {
			var n = $c;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Lc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: $i(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, $c = r;
			else for (n = e; $c !== null;) {
				r = $c;
				var i = r.sibling, a = r.return;
				if (nl(r), r === n) {
					$c = null;
					break;
				}
				if (i !== null) {
					i.return = a, $c = i;
					break;
				}
				$c = a;
			}
		}
	}
	var Nl = {
		getCacheForType: function(e) {
			var t = Gi(Zi), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Gi(Zi).controller.signal;
		}
	}, Pl = typeof WeakMap == "function" ? WeakMap : Map, Fl = 0, Il = null, Ll = null, Rl = 0, zl = 0, Bl = null, Vl = !1, Hl = !1, Ul = !1, Wl = 0, Gl = 0, Kl = 0, ql = 0, Jl = 0, Yl = 0, Xl = 0, Zl = null, Ql = null, $l = !1, eu = 0, tu = 0, nu = 1e400, ru = null, iu = null, au = 0, ou = null, su = null, cu = 0, lu = 0, uu = null, du = null, fu = 0, pu = null;
	function mu() {
		return Fl & 2 && Rl !== 0 ? Rl & -Rl : I.T === null ? Ke() : fd();
	}
	function hu() {
		if (Yl === 0) {
			if (!(Rl & 536870912) || wi) {
				var e = je;
				je <<= 1, !(je & 3932160) && (je = 262144), Yl = e;
			} else Yl = 536870912;
		}
		return e = qa.current, e !== null && (e.flags |= 32), Yl;
	}
	function gu(e, t, n) {
		(e === Il && (zl === 2 || zl === 9) || e.cancelPendingCommit !== null) && (Cu(e, 0), bu(e, Rl, Yl, !1)), ze(e, n), Fl & 2 && e === Il || (e === Il && (!(Fl & 2) && (ql |= n), Gl === 4 && bu(e, Rl, Yl, !1)), id(e));
	}
	function _u(e, t, n) {
		if (Fl & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || Fe(e, t), a = r ? ju(e, t) : ku(e, t, !0), o = r;
		do {
			if (a === 0) {
				Hl && !r && bu(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !yu(n)) a = ku(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = Zl;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Cu(c, s).flags |= 256), s = ku(c, s, !1), s !== 2) {
								if (Ul && !l) {
									c.errorRecoveryDisabledLanes |= o, ql |= o, a = 4;
									break e;
								}
								o = Ql, Ql = a, o !== null && (Ql === null ? Ql = o : Ql.push.apply(Ql, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Cu(e, 0), bu(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							bu(r, t, Yl, !Vl);
							break e;
						case 2:
							Ql = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = eu + 300 - J(), 10 < a)) {
						if (bu(r, t, Yl, !Vl), Pe(r, 0, !0) !== 0) break e;
						cu = t, r.timeoutHandle = Yd(vu.bind(null, r, n, Ql, ru, $l, t, Yl, ql, Xl, Vl, o, "Throttled", -0, 0), a);
						break e;
					}
					vu(r, n, Ql, ru, $l, t, Yl, ql, Xl, Vl, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		id(e);
	}
	function vu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: Ht
			}, Dl(t, a, d);
			var m = (a & 62914560) === a ? eu - J() : (a & 4194048) === a ? tu - J() : 0;
			if (m = qf(d, m), m !== null) {
				cu = a, e.cancelPendingCommit = m(Ru.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), bu(e, a, o, !l);
				return;
			}
		}
		Ru(e, t, a, n, r, i, o, s, c);
	}
	function yu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!dr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function bu(e, t, n, r) {
		t &= ~Jl, t &= ~ql, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ee(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Ve(e, n, t);
	}
	function xu() {
		return Fl & 6 ? !0 : (ad(0, !1), !1);
	}
	function Su() {
		if (Ll !== null) {
			if (zl === 0) var e = Ll.return;
			else e = Ll, Li = Ii = null, So(e), Sa = null, Ca = 0, e = Ll;
			for (; e !== null;) Fc(e.alternate, e), e = e.return;
			Ll = null;
		}
	}
	function Cu(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, Xd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), cu = 0, Su(), Il = e, Ll = n = $r(e.current, null), Rl = t, zl = 0, Bl = null, Vl = !1, Hl = Fe(e, t), Ul = !1, Xl = Yl = Jl = ql = Kl = Gl = 0, Ql = Zl = null, $l = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - Ee(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Wl = t, Ur(), n;
	}
	function wu(e, t) {
		ro = null, I.H = Ms, t === fa || t === ma ? (t = ba(), zl = 3) : t === pa ? (t = ba(), zl = 4) : zl = t === Xs ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Bl = t, Ll === null && (Gl = 1, Ws(e, si(t, e.current)));
	}
	function Tu() {
		var e = qa.current;
		return e === null ? !0 : (Rl & 4194048) === Rl ? Ja === null : (Rl & 62914560) === Rl || Rl & 536870912 ? e === Ja : !1;
	}
	function Eu() {
		var e = I.H;
		return I.H = Ms, e === null ? Ms : e;
	}
	function Du() {
		var e = I.A;
		return I.A = Nl, e;
	}
	function Ou() {
		Gl = 4, Vl || (Rl & 4194048) !== Rl && qa.current !== null || (Hl = !0), !(Kl & 0x7ffffff) && !(ql & 0x7ffffff) || Il === null || bu(Il, Rl, Yl, !1);
	}
	function ku(e, t, n) {
		var r = Fl;
		Fl |= 2;
		var i = Eu(), a = Du();
		(Il !== e || Rl !== t) && (ru = null, Cu(e, t)), t = !1;
		var o = Gl;
		e: do
			try {
				if (zl !== 0 && Ll !== null) {
					var s = Ll, c = Bl;
					switch (zl) {
						case 8:
							Su(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							qa.current === null && (t = !0);
							var l = zl;
							if (zl = 0, Bl = null, Fu(e, s, c, l), n && Hl) {
								o = 0;
								break e;
							}
							break;
						default: l = zl, zl = 0, Bl = null, Fu(e, s, c, l);
					}
				}
				Au(), o = Gl;
				break;
			} catch (t) {
				wu(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Li = Ii = null, Fl = r, I.H = i, I.A = a, Ll === null && (Il = null, Rl = 0, Ur()), o;
	}
	function Au() {
		for (; Ll !== null;) Nu(Ll);
	}
	function ju(e, t) {
		var n = Fl;
		Fl |= 2;
		var r = Eu(), a = Du();
		Il !== e || Rl !== t ? (ru = null, nu = J() + 500, Cu(e, t)) : Hl = Fe(e, t);
		e: do
			try {
				if (zl !== 0 && Ll !== null) {
					t = Ll;
					var o = Bl;
					t: switch (zl) {
						case 1:
							zl = 0, Bl = null, Fu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (ga(o)) {
								zl = 0, Bl = null, Pu(t);
								break;
							}
							t = function() {
								zl !== 2 && zl !== 9 || Il !== e || (zl = 7), id(e);
							}, o.then(t, t);
							break e;
						case 3:
							zl = 7;
							break e;
						case 4:
							zl = 5;
							break e;
						case 7:
							ga(o) ? (zl = 0, Bl = null, Pu(t)) : (zl = 0, Bl = null, Fu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Ll.tag) {
								case 26: s = Ll.memoizedState;
								case 5:
								case 27:
									var c = Ll;
									if (s ? Kf(s) : c.stateNode.complete) {
										zl = 0, Bl = null;
										var l = c.sibling;
										if (l !== null) Ll = l;
										else {
											var u = c.return;
											u === null ? Ll = null : (Ll = u, Iu(u));
										}
										break t;
									}
							}
							zl = 0, Bl = null, Fu(e, t, o, 5);
							break;
						case 6:
							zl = 0, Bl = null, Fu(e, t, o, 6);
							break;
						case 8:
							Su(), Gl = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				Mu();
				break;
			} catch (t) {
				wu(e, t);
			}
		while (1);
		return Li = Ii = null, I.H = r, I.A = a, Fl = n, Ll === null ? (Il = null, Rl = 0, Ur(), Gl) : 0;
	}
	function Mu() {
		for (; Ll !== null && !me();) Nu(Ll);
	}
	function Nu(e) {
		var t = Ec(e.alternate, e, Wl);
		e.memoizedProps = e.pendingProps, t === null ? Iu(e) : Ll = t;
	}
	function Pu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = uc(n, t, t.pendingProps, t.type, void 0, Rl);
				break;
			case 11:
				t = uc(n, t, t.pendingProps, t.type.render, t.ref, Rl);
				break;
			case 5: So(t);
			default: Fc(n, t), t = Ll = ei(t, Wl), t = Ec(n, t, Wl);
		}
		e.memoizedProps = e.pendingProps, t === null ? Iu(e) : Ll = t;
	}
	function Fu(e, t, n, r) {
		Li = Ii = null, So(t), Sa = null, Ca = 0;
		var i = t.return;
		try {
			if (Ys(e, i, t, n, Rl)) {
				Gl = 1, Ws(e, si(n, e.current)), Ll = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Ll = i, t;
			Gl = 1, Ws(e, si(n, e.current)), Ll = null;
			return;
		}
		t.flags & 32768 ? (wi || r === 1 ? e = !0 : Hl || Rl & 536870912 ? e = !1 : (Vl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = qa.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Lu(t, e)) : Iu(t);
	}
	function Iu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Lu(t, Vl);
				return;
			}
			e = t.return;
			var n = Nc(t.alternate, t, Wl);
			if (n !== null) {
				Ll = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Ll = t;
				return;
			}
			Ll = t = e;
		} while (t !== null);
		Gl === 0 && (Gl = 5);
	}
	function Lu(e, t) {
		do {
			var n = Pc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Ll = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Ll = e;
				return;
			}
			Ll = e = n;
		} while (e !== null);
		Gl = 6, Ll = null;
	}
	function Ru(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			X();
		while (au !== 0);
		if (Fl & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= Hr, Be(e, n, o, s, c, l), e === Il && (Ll = Il = null, Rl = 0), su = t, ou = e, cu = n, lu = o, uu = a, du = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Zu(ve, function() {
				return Uu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
				r = I.T, I.T = null, a = L.p, L.p = 2, s = Fl, Fl |= 4;
				try {
					el(e, t, n);
				} finally {
					Fl = s, L.p = a, I.T = r;
				}
			}
			au = 1, zu(), Bu(), Vu();
		}
	}
	function zu() {
		if (au === 1) {
			au = 0;
			var e = ou, t = su, n = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || n) {
				n = I.T, I.T = null;
				var r = L.p;
				L.p = 2;
				var i = Fl;
				Fl |= 4;
				try {
					pl(t, e);
					var a = Hd, o = gr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && hr(s.ownerDocument.documentElement, s)) {
						if (c !== null && _r(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = mr(s, h), v = mr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					sp = !!Vd, Hd = Vd = null;
				} finally {
					Fl = i, L.p = r, I.T = n;
				}
			}
			e.current = t, au = 2;
		}
	}
	function Bu() {
		if (au === 2) {
			au = 0;
			var e = ou, t = su, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = I.T, I.T = null;
				var r = L.p;
				L.p = 2;
				var i = Fl;
				Fl |= 4;
				try {
					tl(e, t.alternate, t);
				} finally {
					Fl = i, L.p = r, I.T = n;
				}
			}
			au = 3;
		}
	}
	function Vu() {
		if (au === 4 || au === 3) {
			au = 0, he();
			var e = ou, t = su, n = cu, r = du;
			t.subtreeFlags & 10256 || t.flags & 10256 ? au = 5 : (au = 0, su = ou = null, Hu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (iu = null), Ge(n), t = t.stateNode, we && typeof we.onCommitFiberRoot == "function") try {
				we.onCommitFiberRoot(Ce, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = I.T, i = L.p, L.p = 2, I.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					I.T = t, L.p = i;
				}
			}
			cu & 3 && X(), id(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === pu ? fu++ : (fu = 0, pu = e) : fu = 0, ad(0, !1);
		}
	}
	function Hu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, $i(t)));
	}
	function X() {
		return zu(), Bu(), Vu(), Uu();
	}
	function Uu() {
		if (au !== 5) return !1;
		var e = ou, t = lu;
		lu = 0;
		var n = Ge(cu), r = I.T, a = L.p;
		try {
			L.p = 32 > n ? 32 : n, I.T = null, n = uu, uu = null;
			var o = ou, s = cu;
			if (au = 0, su = ou = null, cu = 0, Fl & 6) throw Error(i(331));
			var c = Fl;
			if (Fl |= 4, Al(o.current), Sl(o, o.current, s, n), Fl = c, ad(0, !1), we && typeof we.onPostCommitFiberRoot == "function") try {
				we.onPostCommitFiberRoot(Ce, o);
			} catch {}
			return !0;
		} finally {
			L.p = a, I.T = r, Hu(e, t);
		}
	}
	function Wu(e, t, n) {
		t = si(n, t), t = Ks(e.stateNode, t, 2), e = Pa(e, t, 2), e !== null && (ze(e, 2), id(e));
	}
	function Gu(e, t, n) {
		if (e.tag === 3) Wu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Wu(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (iu === null || !iu.has(r))) {
					e = si(n, e), n = qs(2), r = Pa(t, n, 2), r !== null && (Js(n, r, t, e), ze(r, 2), id(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Ku(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Pl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Ul = !0, i.add(n), e = qu.bind(null, e, t, n), t.then(e, e));
	}
	function qu(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Il === e && (Rl & n) === n && (Gl === 4 || Gl === 3 && (Rl & 62914560) === Rl && 300 > J() - eu ? !(Fl & 2) && Cu(e, 0) : Jl |= n, Xl === Rl && (Xl = 0)), id(e);
	}
	function Ju(e, t) {
		t === 0 && (t = Le()), e = Kr(e, t), e !== null && (ze(e, t), id(e));
	}
	function Yu(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Ju(e, n);
	}
	function Xu(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), Ju(e, n);
	}
	function Zu(e, t) {
		return q(e, t);
	}
	var Qu = null, $u = null, ed = !1, td = !1, nd = !1, rd = 0;
	function id(e) {
		e !== $u && e.next === null && ($u === null ? Qu = $u = e : $u = $u.next = e), td = !0, ed || (ed = !0, dd());
	}
	function ad(e, t) {
		if (!nd && td) {
			nd = !0;
			do
				for (var n = !1, r = Qu; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Ee(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, ud(r, a));
						} else a = Rl, a = Pe(r, r === Il ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || Fe(r, a) || (n = !0, ud(r, a));
					}
					r = r.next;
				}
			while (n);
			nd = !1;
		}
	}
	function od() {
		sd();
	}
	function sd() {
		td = ed = !1;
		var e = 0;
		rd !== 0 && Jd() && (e = rd);
		for (var t = J(), n = null, r = Qu; r !== null;) {
			var i = r.next, a = cd(r, t);
			a === 0 ? (r.next = null, n === null ? Qu = i : n.next = i, i === null && ($u = n)) : (n = r, (e !== 0 || a & 3) && (td = !0)), r = i;
		}
		au !== 0 && au !== 5 || ad(e, !1), rd !== 0 && (rd = 0);
	}
	function cd(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ee(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Ie(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Il, n = Rl, n = Pe(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (zl === 2 || zl === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && pe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || Fe(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && pe(r), Ge(n)) {
				case 2:
				case 8:
					n = _e;
					break;
				case 32:
					n = ve;
					break;
				case 268435456:
					n = be;
					break;
				default: n = ve;
			}
			return r = ld.bind(null, e), n = q(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && pe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function ld(e, t) {
		if (au !== 0 && au !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (X() && e.callbackNode !== n) return null;
		var r = Rl;
		return r = Pe(e, e === Il ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (_u(e, r, t), cd(e, J()), e.callbackNode != null && e.callbackNode === n ? ld.bind(null, e) : null);
	}
	function ud(e, t) {
		if (X()) return null;
		_u(e, t, !0);
	}
	function dd() {
		Qd(function() {
			Fl & 6 ? q(Y, od) : sd();
		});
	}
	function fd() {
		if (rd === 0) {
			var e = na;
			e === 0 && (e = Ae, Ae <<= 1, !(Ae & 261888) && (Ae = 256)), rd = e;
		}
		return rd;
	}
	function pd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Vt("" + e);
	}
	function md(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function hd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = pd((i[Xe] || null).action), o = r.submitter;
			o && (t = (t = o[Xe] || null) ? pd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new un("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (rd !== 0) {
								var e = o ? md(i, o) : new FormData(i);
								vs(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? md(i, o) : new FormData(i), vs(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var gd = 0; gd < Lr.length; gd++) {
		var _d = Lr[gd];
		Rr(_d.toLowerCase(), "on" + (_d[0].toUpperCase() + _d.slice(1)));
	}
	Rr(kr, "onAnimationEnd"), Rr(Ar, "onAnimationIteration"), Rr(jr, "onAnimationStart"), Rr("dblclick", "onDoubleClick"), Rr("focusin", "onFocus"), Rr("focusout", "onBlur"), Rr(Mr, "onTransitionRun"), Rr(Nr, "onTransitionStart"), Rr(Pr, "onTransitionCancel"), Rr(Fr, "onTransitionEnd"), ft("onMouseEnter", ["mouseout", "mouseover"]), ft("onMouseLeave", ["mouseout", "mouseover"]), ft("onPointerEnter", ["pointerout", "pointerover"]), ft("onPointerLeave", ["pointerout", "pointerover"]), dt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), dt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), dt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), dt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), dt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), dt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var vd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), yd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vd));
	function bd(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						zr(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						zr(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function xd(e, t) {
		var n = t[Qe];
		n === void 0 && (n = t[Qe] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Td(t, e, 2, !1), n.add(r));
	}
	function Sd(e, t, n) {
		var r = 0;
		t && (r |= 4), Td(n, e, r, t);
	}
	var Cd = "_reactListening" + Math.random().toString(36).slice(2);
	function wd(e) {
		if (!e[Cd]) {
			e[Cd] = !0, lt.forEach(function(t) {
				t !== "selectionchange" && (yd.has(t) || Sd(t, !1, e), Sd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Cd] || (t[Cd] = !0, Sd("selectionchange", !1, t));
		}
	}
	function Td(e, t, n, r) {
		switch (mp(t)) {
			case 2:
				var i = cp;
				break;
			case 8:
				i = lp;
				break;
			default: i = up;
		}
		n = i.bind(null, t, n, e), i = void 0, !Qt || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Ed(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = it(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		Yt(function() {
			var r = a, i = Wt(n), s = [];
			e: {
				var c = Ir.get(e);
				if (c !== void 0) {
					var l = un, u = e;
					switch (e) {
						case "keypress": if (an(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = On;
							break;
						case "focusin":
							u = "focus", l = yn;
							break;
						case "focusout":
							u = "blur", l = yn;
							break;
						case "beforeblur":
						case "afterblur":
							l = yn;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = _n;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = vn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = An;
							break;
						case kr:
						case Ar:
						case jr:
							l = bn;
							break;
						case Fr:
							l = jn;
							break;
						case "scroll":
						case "scrollend":
							l = fn;
							break;
						case "wheel":
							l = Mn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = xn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = kn;
							break;
						case "toggle":
						case "beforetoggle": l = Nn;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Xt(m, p), g != null && d.push(Dd(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== Ut && (u = n.relatedTarget || n.fromElement) && (it(u) || u[Ze])) break e;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? it(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = _n, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = kn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : ot(l), h = u == null ? c : ot(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, it(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) t: {
							for (d = kd, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break t;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && Ad(s, c, l, d, !1), u !== null && f !== null && Ad(s, f, u, d, !0);
					}
				}
				e: {
					if (c = r ? ot(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = $n;
					else if (qn(c)) {
						if (er) v = lr;
						else {
							v = sr;
							var y = or;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Rt(r.elementType) && (v = $n) : v = cr;
					if (v &&= v(e, r)) {
						Jn(s, v, n, i);
						break e;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && At(c, "number", c.value);
				}
				switch (y = r ? ot(r) : window, e) {
					case "focusin":
						(qn(y) || y.contentEditable === "true") && (yr = y, br = r, xr = null);
						break;
					case "focusout":
						xr = br = yr = null;
						break;
					case "mousedown":
						Sr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Sr = !1, Cr(s, n, i);
						break;
					case "selectionchange": if (vr) break;
					case "keydown":
					case "keyup": Cr(s, n, i);
				}
				var b;
				if (Fn) e: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break e;
						case "compositionend":
							x = "onCompositionEnd";
							break e;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break e;
					}
					x = void 0;
				}
				else Un ? Vn(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (Rn && n.locale !== "ko" && (Un || x !== "onCompositionStart" ? x === "onCompositionEnd" && Un && (b = rn()) : (en = i, tn = "value" in en ? en.value : en.textContent, Un = !0)), y = Od(r, x), 0 < y.length && (x = new Sn(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = Hn(n), b !== null && (x.data = b)))), (b = Ln ? Wn(e, n) : Gn(e, n)) && (x = Od(r, "onBeforeInput"), 0 < x.length && (y = new Sn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), hd(s, e, r, n, i);
			}
			bd(s, t);
		});
	}
	function Dd(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Od(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Xt(e, n), i != null && r.unshift(Dd(e, i, a)), i = Xt(e, t), i != null && r.push(Dd(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function kd(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Ad(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Xt(n, a), l != null && o.unshift(Dd(n, l, c))) : i || (l = Xt(n, a), l != null && o.push(Dd(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var jd = /\r\n?/g, Md = /\u0000|\uFFFD/g;
	function Nd(e) {
		return (typeof e == "string" ? e : "" + e).replace(jd, "\n").replace(Md, "");
	}
	function Pd(e, t) {
		return t = Nd(t), Nd(e) === t;
	}
	function Fd(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Pt(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Pt(e, "" + r);
				break;
			case "className":
				vt(e, "class", r);
				break;
			case "tabIndex":
				vt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				vt(e, n, r);
				break;
			case "style":
				Lt(e, r, o);
				break;
			case "data": if (t !== "object") {
				vt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Vt("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && Fd(e, t, "name", a.name, a, null), Fd(e, t, "formEncType", a.formEncType, a, null), Fd(e, t, "formMethod", a.formMethod, a, null), Fd(e, t, "formTarget", a.formTarget, a, null)) : (Fd(e, t, "encType", a.encType, a, null), Fd(e, t, "method", a.method, a, null), Fd(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Vt("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = Ht);
				break;
			case "onScroll":
				r != null && xd("scroll", e);
				break;
			case "onScrollEnd":
				r != null && xd("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = Vt("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				xd("beforetoggle", e), xd("toggle", e), _t(e, "popover", r);
				break;
			case "xlinkActuate":
				yt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				yt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				yt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				yt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				yt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				yt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				yt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				yt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				yt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				_t(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = zt.get(n) || n, _t(e, n, r));
		}
	}
	function Id(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				Lt(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? Pt(e, r) : (typeof r == "number" || typeof r == "bigint") && Pt(e, "" + r);
				break;
			case "onScroll":
				r != null && xd("scroll", e);
				break;
			case "onScrollEnd":
				r != null && xd("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = Ht);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": break;
			default: if (!ut.hasOwnProperty(n)) e: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[Xe] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break e;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : _t(e, n, r);
			}
		}
	}
	function Ld(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				xd("error", e), xd("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: Fd(e, t, o, s, n, null);
					}
				}
				a && Fd(e, t, "srcSet", n.srcSet, n, null), r && Fd(e, t, "src", n.src, n, null);
				return;
			case "input":
				xd("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: Fd(e, t, r, d, n, null);
					}
				}
				kt(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in xd("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: Fd(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && jt(e, !!r, n, !0) : jt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in xd("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: Fd(e, t, s, c, n, null);
				}
				Nt(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : Fd(e, t, l, r, n, null));
				return;
			case "dialog":
				xd("beforetoggle", e), xd("toggle", e), xd("cancel", e), xd("close", e);
				break;
			case "iframe":
			case "object":
				xd("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < vd.length; r++) xd(vd[r], e);
				break;
			case "image":
				xd("error", e), xd("load", e);
				break;
			case "details":
				xd("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": xd("error", e), xd("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: Fd(e, t, u, r, n, null);
				}
				return;
			default: if (Rt(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Id(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Fd(e, t, c, r, n, null));
	}
	function Rd(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || Fd(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							a = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && Fd(e, t, p, m, r, f);
					}
				}
				Ot(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || Fd(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && Fd(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? jt(e, !!n, n ? [] : "", !1) : jt(e, !!n, t, !0)) : jt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: Fd(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && Fd(e, t, s, a, r, o);
				}
				Mt(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : Fd(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? e.selected = p && typeof p != "function" && typeof p != "symbol" : Fd(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Fd(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: Fd(e, t, u, p, r, m);
				}
				return;
			default: if (Rt(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Id(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Id(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Fd(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Fd(e, t, f, p, r, m);
	}
	function zd(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Bd() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && zd(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && zd(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Vd = null, Hd = null;
	function Ud(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Wd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Gd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Kd(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var qd = null;
	function Jd() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== qd && (qd = e, !0) : (qd = null, !1);
	}
	var Yd = typeof setTimeout == "function" ? setTimeout : void 0, Xd = typeof clearTimeout == "function" ? clearTimeout : void 0, Zd = typeof Promise == "function" ? Promise : void 0, Qd = typeof queueMicrotask == "function" ? queueMicrotask : Zd === void 0 ? Yd : function(e) {
		return Zd.resolve(null).then(e).catch($d);
	};
	function $d(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function ef(e) {
		return e === "head";
	}
	function tf(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Np(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") gf(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, gf(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[nt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && gf(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Np(t);
	}
	function nf(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function rf(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					rf(n), rt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function af(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[nt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = df(e.nextSibling), e === null) break;
		}
		return null;
	}
	function of(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = df(e.nextSibling), e === null)) return null;
		return e;
	}
	function sf(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = df(e.nextSibling), e === null)) return null;
		return e;
	}
	function cf(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function lf(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function uf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function df(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var ff = null;
	function pf(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return df(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function mf(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function hf(e, t, n) {
		switch (t = Ud(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function gf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		rt(e);
	}
	var _f = /* @__PURE__ */ new Map(), vf = /* @__PURE__ */ new Set();
	function yf(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var bf = L.d;
	L.d = {
		f: xf,
		r: Sf,
		D: Tf,
		C: Ef,
		L: Df,
		m: Of,
		X: Af,
		S: kf,
		M: jf
	};
	function xf() {
		var e = bf.f(), t = xu();
		return e || t;
	}
	function Sf(e) {
		var t = at(e);
		t !== null && t.tag === 5 && t.type === "form" ? bs(t) : bf.r(e);
	}
	var Cf = typeof document > "u" ? null : document;
	function wf(e, t, n) {
		var r = Cf;
		if (r && typeof t == "string" && t) {
			var i = Dt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), vf.has(i) || (vf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Ld(t, "link", e), ct(t), r.head.appendChild(t)));
		}
	}
	function Tf(e) {
		bf.D(e), wf("dns-prefetch", e, null);
	}
	function Ef(e, t) {
		bf.C(e, t), wf("preconnect", e, t);
	}
	function Df(e, t, n) {
		bf.L(e, t, n);
		var r = Cf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Dt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Dt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Dt(n.imageSizes) + "\"]")) : i += "[href=\"" + Dt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Nf(e);
					break;
				case "script": a = Lf(e);
			}
			_f.has(a) || (e = p({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), _f.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Pf(a)) || t === "script" && r.querySelector(Rf(a)) || (t = r.createElement("link"), Ld(t, "link", e), ct(t), r.head.appendChild(t)));
		}
	}
	function Of(e, t) {
		bf.m(e, t);
		var n = Cf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Dt(r) + "\"][href=\"" + Dt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Lf(e);
			}
			if (!_f.has(a) && (e = p({
				rel: "modulepreload",
				href: e
			}, t), _f.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Rf(a))) return;
				}
				r = n.createElement("link"), Ld(r, "link", e), ct(r), n.head.appendChild(r);
			}
		}
	}
	function kf(e, t, n) {
		bf.S(e, t, n);
		var r = Cf;
		if (r && e) {
			var i = st(r).hoistableStyles, a = Nf(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Pf(a))) s.loading = 5;
				else {
					e = p({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = _f.get(a)) && Vf(e, n);
					var c = o = r.createElement("link");
					ct(c), Ld(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Bf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Af(e, t) {
		bf.X(e, t);
		var n = Cf;
		if (n && e) {
			var r = st(n).hoistableScripts, i = Lf(e), a = r.get(i);
			a || (a = n.querySelector(Rf(i)), a || (e = p({
				src: e,
				async: !0
			}, t), (t = _f.get(i)) && Hf(e, t), a = n.createElement("script"), ct(a), Ld(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function jf(e, t) {
		bf.M(e, t);
		var n = Cf;
		if (n && e) {
			var r = st(n).hoistableScripts, i = Lf(e), a = r.get(i);
			a || (a = n.querySelector(Rf(i)), a || (e = p({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = _f.get(i)) && Hf(e, t), a = n.createElement("script"), ct(a), Ld(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mf(e, t, n, r) {
		var a = (a = W.current) ? yf(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Nf(n.href), n = st(a).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Nf(n.href);
					var o = st(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Pf(e))) && !o._p && (s.instance = o, s.state.loading = 5), _f.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, _f.set(e, n), o || If(a, e, n, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Lf(n), n = st(a).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Nf(e) {
		return "href=\"" + Dt(e) + "\"";
	}
	function Pf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Ff(e) {
		return p({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function If(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Ld(t, "link", n), ct(t), e.head.appendChild(t));
	}
	function Lf(e) {
		return "[src=\"" + Dt(e) + "\"]";
	}
	function Rf(e) {
		return "script[async]" + e;
	}
	function zf(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Dt(n.href) + "\"]");
				if (r) return t.instance = r, ct(r), r;
				var a = p({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), ct(r), Ld(r, "style", a), Bf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Nf(n.href);
				var o = e.querySelector(Pf(a));
				if (o) return t.state.loading |= 4, t.instance = o, ct(o), o;
				r = Ff(n), (a = _f.get(a)) && Vf(r, a), o = (e.ownerDocument || e).createElement("link"), ct(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Ld(o, "link", r), t.state.loading |= 4, Bf(o, n.precedence, e), t.instance = o;
			case "script": return o = Lf(n.src), (a = e.querySelector(Rf(o))) ? (t.instance = a, ct(a), a) : (r = n, (a = _f.get(o)) && (r = p({}, n), Hf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), ct(a), Ld(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Bf(r, n.precedence, e));
		return t.instance;
	}
	function Bf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Vf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Hf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Uf = null;
	function Wf(e, t, n) {
		if (Uf === null) {
			var r = /* @__PURE__ */ new Map(), i = Uf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Uf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[nt] || a[Ye] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Gf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Z(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Kf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Q(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Nf(r.href), a = t.querySelector(Pf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, ct(a);
					return;
				}
				a = t.ownerDocument || t, r = Ff(r), (i = _f.get(i)) && Vf(r, i), a = a.createElement("link"), ct(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Ld(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var $ = 0;
	function qf(e, t) {
		return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $ === 0 && ($ = 62500 * Bd());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $ ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function Jf() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) Xf(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var Yf = null;
	function Xf(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = /* @__PURE__ */ new Map(), t.forEach(Zf, e), Yf = null, Jf.call(e));
	}
	function Zf(e, t) {
		if (!(t.state.loading & 4)) {
			var n = Yf.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), Yf.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var Qf = {
		$$typeof: C,
		Provider: null,
		Consumer: null,
		_currentValue: R,
		_currentValue2: R,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Re(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Re(0), this.hiddenUpdates = Re(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Zr(3, null, null, t), e.current = a, a.stateNode = e, t = Qi(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, ja(a), e;
	}
	function tp(e) {
		return e ? e = Yr : Yr;
	}
	function np(e, t, n, r, i, a) {
		i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Na(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Pa(e, r, t), n !== null && (gu(n, e, t), Fa(n, e, t));
	}
	function rp(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ip(e, t) {
		rp(e, t), (e = e.alternate) && rp(e, t);
	}
	function ap(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Kr(e, 67108864);
			t !== null && gu(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = mu();
			t = We(t);
			var n = Kr(e, t);
			n !== null && gu(n, e, t), ip(e, t);
		}
	}
	var sp = !0;
	function cp(e, t, n, r) {
		var i = I.T;
		I.T = null;
		var a = L.p;
		try {
			L.p = 2, up(e, t, n, r);
		} finally {
			L.p = a, I.T = i;
		}
	}
	function lp(e, t, n, r) {
		var i = I.T;
		I.T = null;
		var a = L.p;
		try {
			L.p = 8, up(e, t, n, r);
		} finally {
			L.p = a, I.T = i;
		}
	}
	function up(e, t, n, r) {
		if (sp) {
			var i = dp(r);
			if (i === null) Ed(e, t, r, fp, n), Cp(e, r);
			else if (Tp(i, e, t, n, r)) r.stopPropagation();
			else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
				for (; i !== null;) {
					var a = at(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = Ne(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ee(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									id(a), !(Fl & 6) && (nu = J() + 500, ad(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Kr(a, 2), s !== null && gu(s, a, 2), xu(), ip(a, 2);
					}
					if (a = dp(r), a === null && Ed(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Ed(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = Wt(e), pp(e);
	}
	var fp = null;
	function pp(e) {
		if (fp = null, e = it(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return fp = e, null;
	}
	function mp(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (ge()) {
				case Y: return 2;
				case _e: return 8;
				case ve:
				case ye: return 32;
				case be: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hp = !1, gp = null, _p = null, vp = null, yp = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map(), xp = [], Sp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Cp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				gp = null;
				break;
			case "dragenter":
			case "dragleave":
				_p = null;
				break;
			case "mouseover":
			case "mouseout":
				vp = null;
				break;
			case "pointerover":
			case "pointerout":
				yp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": bp.delete(t.pointerId);
		}
	}
	function wp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = at(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Tp(e, t, n, r, i) {
		switch (t) {
			case "focusin": return gp = wp(gp, e, t, n, r, i), !0;
			case "dragenter": return _p = wp(_p, e, t, n, r, i), !0;
			case "mouseover": return vp = wp(vp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ep(e) {
		var t = it(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, qe(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, qe(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Dp(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = dp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Ut = r, n.target.dispatchEvent(r), Ut = null;
			} else return t = at(n), t !== null && ap(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Op(e, t, n) {
		Dp(e) && n.delete(t);
	}
	function kp() {
		hp = !1, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op);
	}
	function Ap(e, n) {
		e.blockedOn === n && (e.blockedOn = null, hp || (hp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, kp)));
	}
	var jp = null;
	function Mp(e) {
		jp !== e && (jp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			jp === e && (jp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (pp(r || n) === null) continue;
					break;
				}
				var a = at(n);
				a !== null && (e.splice(t, 3), t -= 3, vs(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Np(e) {
		function t(t) {
			return Ap(t, e);
		}
		gp !== null && Ap(gp, e), _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), yp.forEach(t), bp.forEach(t);
		for (var n = 0; n < xp.length; n++) {
			var r = xp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);) Ep(n), n.blockedOn === null && xp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Xe] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Xe] || null) s = o.formAction;
					else if (pp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
			}
		}
	}
	function Pp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Fp(e) {
		this._internalRoot = e;
	}
	Ip.prototype.render = Fp.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		np(t.current, mu(), e, t, null, null);
	}, Ip.prototype.unmount = Fp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			np(e.current, 2, null, e, null, null), xu(), t[Ze] = null;
		}
	};
	function Ip(e) {
		this._internalRoot = e;
	}
	Ip.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = Ke();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
			xp.splice(n, 0, e), n === 0 && Ep(e);
		}
	};
	var Lp = n.version;
	if (Lp !== "19.2.8") throw Error(i(527, Lp, "19.2.8"));
	L.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode;
	};
	var Rp = {
		bundleType: 0,
		version: "19.2.8",
		rendererPackageName: "react-dom",
		currentDispatcherRef: I,
		reconcilerVersion: "19.2.8"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!zp.isDisabled && zp.supportsFiber) try {
			Ce = zp.inject(Rp), we = zp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Vs, s = Hs, c = Us;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, o, s, c, Pp), e[Ze] = t.current, wd(e), new Fp(t);
	};
})), v = /* @__PURE__ */ s(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = _();
})), y = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
// node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function b(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: y(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
// node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var x = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, S = (e) => {
	let t = x(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, C = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
}, w = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function T(e) {
	return e != null;
}
function E(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? w.width, a = e.size ?? e.height ?? w.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? C(...c) : C("lucide", ...s, ...c), u = t.strokeWidth ?? w["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? w.width) / Number(t.size ?? t.width ?? w.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(w).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && T(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && T(t.width) && { [r("width")]: t.width },
			..."height" in t && T(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function D(e, t = {}) {
	return E(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
// node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var O = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, k = /* @__PURE__ */ u(m(), 1), A = (0, k.createContext)({}), j = () => (0, k.useContext)(A), M = (0, k.forwardRef)(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...d }, f) => {
	let { size: p = 24, strokeWidth: m = 2, absoluteStrokeWidth: h = !1, nonScalingStroke: g = !1, color: _ = "currentColor", className: v = "" } = j() ?? {}, y = O(d), [b, x, S = []] = D(u, {
		color: e ?? _,
		width: n ?? t ?? p,
		height: r ?? t ?? p,
		strokeWidth: i ?? m,
		absoluteStrokeWidth: a ?? h,
		nonScalingStroke: o ?? g,
		className: C(v, s),
		hasA11yProp: y,
		attributes: d
	});
	return (0, k.createElement)(b, {
		ref: f,
		...x
	}, [...S.map(([e, t]) => (0, k.createElement)(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function N(e, t = [], n = []) {
	let r = typeof e == "string" ? b(e, t, n) : e, i = (0, k.forwardRef)(({ className: e, ...t }, n) => (0, k.createElement)(M, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = S(r.name)), i;
}
// node_modules/lucide-react/dist/esm/icons/arrow-down-to-line.mjs
var P = {
	name: "arrow-down-to-line",
	size: 24,
	node: [
		["path", {
			d: "M12 17V3",
			key: "1cwfxf"
		}],
		["path", {
			d: "m6 11 6 6 6-6",
			key: "12ii2o"
		}],
		["path", {
			d: "M19 21H5",
			key: "150jfl"
		}]
	]
};
P.node;
var F = N(P), I = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
I.node;
var L = N(I), R = {
	name: "circle-question-mark",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5",
			key: "1k8m61"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}]
	],
	aliases: ["help-circle", "circle-help"]
};
R.node;
var z = N(R), B = {
	name: "file-check-corner",
	size: 24,
	node: [
		["path", {
			d: "M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6",
			key: "g5mvt7"
		}],
		["path", {
			d: "M14 2v5a1 1 0 0 0 1 1h5",
			key: "wfsgrz"
		}],
		["path", {
			d: "m14 20 2 2 4-4",
			key: "15kota"
		}]
	],
	aliases: ["file-check-2"]
};
B.node;
var ee = N(B), V = {
	name: "file-text",
	size: 24,
	node: [
		["path", {
			d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
			key: "1oefj6"
		}],
		["path", {
			d: "M14 2v5a1 1 0 0 0 1 1h5",
			key: "wfsgrz"
		}],
		["path", {
			d: "M10 9H8",
			key: "b1mrlr"
		}],
		["path", {
			d: "M16 13H8",
			key: "t4e002"
		}],
		["path", {
			d: "M16 17H8",
			key: "z1uh3a"
		}]
	]
};
V.node;
var H = N(V), te = {
	name: "fingerprint-pattern",
	size: 24,
	node: [
		["path", {
			d: "M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",
			key: "1nerag"
		}],
		["path", {
			d: "M14 13.12c0 2.38 0 6.38-1 8.88",
			key: "o46ks0"
		}],
		["path", {
			d: "M17.29 21.02c.12-.6.43-2.3.5-3.02",
			key: "ptglia"
		}],
		["path", {
			d: "M2 12a10 10 0 0 1 18-6",
			key: "ydlgp0"
		}],
		["path", {
			d: "M2 16h.01",
			key: "1gqxmh"
		}],
		["path", {
			d: "M21.8 16c.2-2 .131-5.354 0-6",
			key: "drycrb"
		}],
		["path", {
			d: "M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",
			key: "1tidbn"
		}],
		["path", {
			d: "M8.65 22c.21-.66.45-1.32.57-2",
			key: "13wd9y"
		}],
		["path", {
			d: "M9 6.8a6 6 0 0 1 9 5.2v2",
			key: "1fr1j5"
		}]
	],
	aliases: ["fingerprint"]
};
te.node;
var U = N(te), W = {
	name: "lock-keyhole",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "16",
			r: "1",
			key: "1au0dj"
		}],
		["rect", {
			x: "3",
			y: "10",
			width: "18",
			height: "12",
			rx: "2",
			key: "6s8ecr"
		}],
		["path", {
			d: "M7 10V7a5 5 0 0 1 10 0v3",
			key: "1pqi11"
		}]
	]
};
W.node;
var ne = N(W), re = {
	name: "plus",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "M12 5v14",
		key: "s699le"
	}]]
};
re.node;
var ie = N(re), G = {
	name: "shield-check",
	size: 24,
	node: [["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}], ["path", {
		d: "m9 12 2 2 4-4",
		key: "dzmm74"
	}]]
};
G.node;
var ae = N(G), oe = {
	name: "trash",
	size: 24,
	node: [
		["path", {
			d: "M10 11v6",
			key: "nco0om"
		}],
		["path", {
			d: "M14 11v6",
			key: "outv1u"
		}],
		["path", {
			d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
			key: "miytrc"
		}],
		["path", {
			d: "M3 6h18",
			key: "d0wm0j"
		}],
		["path", {
			d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
			key: "e791ji"
		}]
	],
	aliases: ["trash-2"]
};
oe.node;
var se = N(oe), K = {
	name: "upload",
	size: 24,
	node: [
		["path", {
			d: "M12 3v12",
			key: "1x0j5s"
		}],
		["path", {
			d: "m17 8-5-5-5 5",
			key: "7q97r8"
		}],
		["path", {
			d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
			key: "ih7n3h"
		}]
	]
};
K.node;
var ce = N(K), le = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
le.node;
var ue = N(le), de = v(), fe = 4, q = (e, t) => !!(e.compareDocumentPosition(t) & fe), pe = (e, t) => q(e, t) ? -1 : 1, me = 16, he = 32;
function J(e) {
	let t = e.length < me ? null : e[0].el.parentNode;
	for (; t && !e.every(({ el: e }) => t.contains(e));) t = t.parentNode;
	if (t) {
		let n = new Map(e.map((e) => [e.el, e])), r = [], i = e[0].el.ownerDocument.createTreeWalker(t, 1), a = e.length * he;
		for (let o = t; o && a--; o = i.nextNode()) {
			let t = n.get(o);
			if (t && r.push(t) === e.length) return r;
		}
	}
	return e.sort((e, t) => pe(e.el, t.el));
}
function ge() {
	let e = /* @__PURE__ */ new Map(), t, n = [], r = !1, i, a = /* @__PURE__ */ new Set(), o = (t) => e.get(t.key) === t;
	function s(e, n) {
		i ??= new MutationObserver(() => t = void 0);
		let r = n[n.length - 1]?.el;
		for (let { el: t } of e) for (let e = t.parentNode; e && !a.has(e) && (a.add(e), i.observe(e, { childList: !0 }), !e.contains(r)); e = e.parentNode);
	}
	function c() {
		let n = [...e.values()], r = J(n.filter((e) => e.el.isConnected));
		return r.length < n.length ? r : (typeof MutationObserver < "u" && (i?.disconnect(), a.clear(), s(r, r)), t = r);
	}
	function l(e) {
		let t = n.filter(o);
		if (t.some((e) => !e.el.isConnected)) return;
		let r = e.filter(o);
		if (!(t.length * Math.log2(r.length + 2) > r.length)) {
			for (let e of t) {
				let t = 0, n = r.length;
				for (; t < n;) {
					let i = t + n >> 1;
					q(r[i].el, e.el) ? t = i + 1 : n = i;
				}
				r.splice(t, 0, e);
			}
			return i && s(t, r), r;
		}
	}
	return {
		list() {
			return i?.takeRecords().length && (t = void 0), t && (n.length || r) && (t = l(t)), n = [], r = !1, t ?? c();
		},
		add(s) {
			return t && e.has(s.key) && (r = !0), e.set(s.key, s), t && n.push(s), () => {
				o(s) && (e.delete(s.key), r = !0, e.size || (i?.disconnect(), a.clear(), t = void 0));
			};
		},
		get: (t) => e.get(t),
		size: () => e.size
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/trusted.js
var Y = (e) => e.isTrusted;
// node_modules/@ui-sdk/core/dist/foundation/forms/value.js
function _e(e, t) {
	setTimeout(() => {
		e.defaultPrevented || t();
	});
}
var ve = /* @__PURE__ */ new Set();
function ye(e) {
	for (let t = e; t; t = t.parentElement) if (ve.has(t)) return !0;
	return !1;
}
function be(e, t) {
	return e !== void 0 && t === void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/forms/form.js
var xe = /* @__PURE__ */ new WeakMap();
function Se(e) {
	return e ? xe.get(e)?.internals : void 0;
}
var Ce = /* @__PURE__ */ new Map();
function we(e) {
	if (typeof document > "u") return "";
	if (!Ce.has(e)) {
		let t = e === "select" ? document.createElement("select") : Object.assign(document.createElement("input"), { type: e });
		t.name = "message", t.required = !0, Ce.set(e, t.validationMessage);
	}
	return Ce.get(e);
}
var Te = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password",
	"date",
	"month",
	"week",
	"time",
	"datetime-local",
	"number"
]), Ee = /* @__PURE__ */ new WeakSet(), De = (e) => Array.from(e.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")).find((t) => t.form === e && (t.type === "submit" || t.type === "image")), Oe = (e) => e.filter((e) => e instanceof HTMLInputElement && Te.has(e.type));
function ke(e) {
	if (!e) return;
	let t = De(e);
	t ? t.disabled || t.click() : Oe(Array.from(e.elements)).filter((e) => !Ee.has(e)).length <= 1 && e.requestSubmit();
}
function Ae(e, t = ["input", "change"]) {
	e && !ye(e) && queueMicrotask(() => {
		e.isConnected && (t.includes("input") && e.dispatchEvent(new Event("input", {
			bubbles: !0,
			composed: !0
		})), t.includes("change") && e.dispatchEvent(new Event("change", { bubbles: !0 })));
	});
}
function je(e) {
	for (let t = e.parentElement; t; t = t.parentElement) if (t instanceof HTMLFieldSetElement && t.disabled && !t.querySelector(":scope > legend")?.contains(e)) return !0;
	return !1;
}
var Me = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function Ne(e, t) {
	let n = [], r = (n) => {
		n.target === e.form && _e(n, () => {
			t.reset(), t.write();
		});
	};
	e.ownerDocument.addEventListener("reset", r, !0), n.push(() => e.ownerDocument.removeEventListener("reset", r, !0));
	let i = () => t.focus();
	return e.addEventListener("focus", i), n.push(() => e.removeEventListener("focus", i)), n.push(Fe(e, t.disabled)), () => n.forEach((e) => e());
}
var Pe = /* @__PURE__ */ new WeakMap();
function Fe(e, t) {
	let n, r, i = !0, a = () => {
		if (r) {
			r.disconnect();
			for (let t = e.parentElement; t?.closest("fieldset"); t = t.parentElement) r.observe(t, {
				childList: !0,
				attributeFilter: ["disabled"]
			});
		}
		let i = je(e);
		i !== n && t(n = i);
	}, o = () => {
		i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), Pe.set(e, a));
	};
	return e.isConnected ? o() : queueMicrotask(o), () => {
		i = !1, r?.disconnect(), Pe.delete(e);
	};
}
var Ie = (e) => e.disabled || e.formDisabled, Le = (e, t) => Fe(e, (e) => t.set({ formDisabled: e }));
function Re(e, t) {
	let n = () => {
		let n = t.checked();
		e.checked !== n && (e.checked = n);
		let r = t.indeterminate?.() ?? !1;
		e.indeterminate !== r && (e.indeterminate = r);
	};
	n();
	let r = [t.subscribe(n), Ne(e, {
		...t,
		write: n
	})], i = (e) => {
		let n = t.control?.();
		n && !Ve(n) && (e.preventDefault(), t.focus(), t.activate?.(e));
	};
	return e.addEventListener("click", i), r.push(() => e.removeEventListener("click", i)), queueMicrotask(() => {
		let n = t.control?.();
		n && !Ve(n) && r.push(We(n, () => Ue(e)));
	}), () => r.forEach((e) => e());
}
function ze(e, t) {
	let n = xe.get(e);
	return n ? n.bind(e, n.internals, t) : () => {};
}
var Be = 0;
function Ve(e) {
	return e instanceof HTMLButtonElement || e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement || e instanceof HTMLMeterElement || e instanceof HTMLOutputElement || e instanceof HTMLProgressElement || xe.has(e);
}
function He(e, t = e) {
	return Se(e) ? We(t, () => Ue(e), e) : () => {};
}
function Ue(e) {
	let t = [], n = e.closest("label");
	return n?.control === e && t.push(n), e.id && e.getRootNode().querySelectorAll(`label[for="${CSS.escape(e.id)}"]`).forEach((r) => {
		r !== n && r.control === e && t.push(r);
	}), t.sort(pe);
}
function We(e, t, n = e) {
	let r, i = () => {
		let n = e.getAttribute("aria-labelledby");
		if (e.hasAttribute("aria-label") || n !== null && n !== r) return;
		let i = t();
		for (let e of i) e.id ||= `ui-sdk-label-${++Be}`;
		let a = i.map((e) => e.id).join(" ");
		a ? (r = a, n !== a && e.setAttribute("aria-labelledby", a)) : (r !== void 0 && e.removeAttribute("aria-labelledby"), r = void 0);
	};
	return queueMicrotask(i), n.addEventListener("focusin", i), () => n.removeEventListener("focusin", i);
}
function Ge(e) {
	e();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/details.js
var Ke = [
	"escape-key",
	"outside-press",
	"focus-out",
	"window-blur",
	"back",
	"swipe"
];
function qe(e) {
	return Ke.includes(e);
}
var Je = /* @__PURE__ */ new Set([
	"image-load",
	"image-error",
	"imperative",
	"item-removed",
	"unmount",
	"reset",
	"restore",
	"timeout",
	"resize",
	"page-hide"
]), Ye;
function Xe(e, t) {
	if (Ye === "agent") return Ye;
	if (Je.has(e)) return "programmatic";
	if (t) {
		let e = t();
		return e === "programmatic" && Ye ? Ye : e;
	}
	return Ye ?? "programmatic";
}
function Ze(e, t) {
	let n = Ye;
	Ye = e;
	try {
		return t();
	} finally {
		Ye = n;
	}
}
function Qe(e, t, n = !0) {
	if (!n) return {
		...e,
		source: t
	};
	let r = !1;
	return {
		...e,
		source: t,
		cancel: () => {
			r = !0;
		},
		get canceled() {
			return r;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/announce.js
var $e = /* @__PURE__ */ c({
	announce: () => rt,
	prepareAnnouncements: () => nt,
	setAnnouncer: () => et
});
function et(e) {
	at = e;
}
function tt(e, t) {
	let n = it.get(e);
	n || it.set(e, n = {});
	let r = n[t];
	if (r?.isConnected) return r;
	let i = e.createElement("div");
	return i.setAttribute("role", t === "assertive" ? "alert" : "status"), i.setAttribute("aria-live", t), i.setAttribute("aria-atomic", "true"), i.setAttribute("data-ui-sdk-announcer", t === "assertive" ? "assertive" : ""), i.style.cssText = "position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap", e.body.append(i), n[t] = i, i;
}
function nt(e) {
	!at && e.body && (tt(e, "polite"), tt(e, "assertive"));
}
function rt(e, { priority: t = "polite", doc: n = typeof document > "u" ? void 0 : document } = {}) {
	if (!e) return;
	if (at) return at(e, t);
	if (!n?.body) return;
	let r = tt(n, t);
	r.textContent = "", clearTimeout(ot[t]), ot[t] = setTimeout(() => {
		r.textContent = e;
	}, 100);
}
var it, at, ot, st = o((() => {
	it = /* @__PURE__ */ new WeakMap(), ot = {};
})), ct = "Loading", lt = 1e3, ut = /* @__PURE__ */ new WeakSet(), dt = (e) => (ut.add(e), e), ft = (e) => !!e && typeof e.then == "function" && !ut.has(e), pt = /* @__PURE__ */ Symbol("canceled action");
function mt(e, t, n) {
	let r = (e) => {
		n.failed(e);
	}, i = () => Ze(t, n.done), a;
	try {
		a = e({ source: t });
	} catch (e) {
		return r(e);
	}
	if (a !== pt) {
		if (!ft(a)) return i();
		n.pending(!0), a.then(() => {
			n.pending(!1), i();
		}, (e) => {
			n.pending(!1), r(e);
		});
	}
}
function ht(e, t) {
	let n = () => {
		let t = e.options().pendingAnnouncement ?? ct;
		Promise.resolve().then(() => (st(), $e)).then(({ announce: e }) => i && e(t), () => {});
	}, r, i = !1, a = e.store.subscribe(() => {
		let e = t();
		e !== i && (i = e, clearTimeout(r), e && (r = setTimeout(n, lt)));
	});
	e.onDestroy(() => {
		i = !1, clearTimeout(r), a();
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/button.js
function gt(e) {
	return e.tagName === "BUTTON" ? "button" : e.matches("a[href]") ? "link" : "other";
}
function _t(e) {
	return {
		role: (t, n) => e(t, n) === "other" ? "button" : void 0,
		roles: ["button"]
	};
}
function vt(e, t) {
	let n = e === "button", r = e === "unknown", i = n || r, a = t.disabled && !t.focusable, o = a && !i ? "-1" : e === "other" ? "0" : void 0;
	return {
		type: i ? t.type : void 0,
		disabled: i && a ? "" : void 0,
		"aria-disabled": t.disabled && (r || !(n && a)) ? "true" : void 0,
		tabindex: t.tabindex ?? o
	};
}
function yt(e, t) {
	Y(e) ? Ze("keyboard", () => t.click()) : t.click();
}
function bt(e, t) {
	e.target === t && gt(t) === "other" && (e.key === "Enter" ? (e.preventDefault(), e.repeat || yt(e, t)) : e.key === " " && e.preventDefault());
}
function xt(e, t) {
	e.target === t && e.key === " " && gt(t) === "other" && yt(e, t);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/keep.js
var St = /* @__PURE__ */ new WeakMap(), Ct, wt = !1, Tt = 0;
function Et(e) {
	Tt++;
	try {
		e();
	} finally {
		Tt--;
	}
}
function Dt(e) {
	let t = Ct, n = { starts: [] };
	Ct = n;
	let r;
	try {
		r = e();
	} finally {
		Ct = t;
	}
	return St.set(r, n), t ? t.starts.push(() => (jt(r), () => Mt(r))) : !wt && typeof document < "u" && jt(r), r;
}
function Ot(e) {
	let t = wt;
	wt = !0;
	try {
		return e();
	} finally {
		wt = t;
	}
}
function kt(e) {
	Ct && Ct.starts.push(e);
}
function At(e, t) {
	let n = Ct, r = { starts: [] };
	Ct = r;
	try {
		t();
	} finally {
		Ct = n;
	}
	let i = St.get(e);
	if (i) {
		i.starts.push(...r.starts);
		for (let e of i.stops ? r.starts : []) {
			let t = e();
			t && i.stops.push(t);
		}
	}
}
function jt(e) {
	let t = St.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function Mt(e) {
	let t = St.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
function Nt(e) {
	Mt(e), St.delete(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var Pt = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), Ft = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function It(e, t) {
	e?.[Pt]?.(t);
}
function Lt(e, t) {
	e?.[Ft]?.(t);
}
function Rt(e, t) {
	let n = e.options().controller, r = !1;
	kt(() => (r = !0, It(n, t), () => {
		r = !1, Lt(n, t);
	})), e.onOptions(({ controller: e }) => {
		e !== n && (Lt(n, t), n = e, r && It(e, t));
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
var zt = /* @__PURE__ */ new WeakMap();
function Bt(e, t) {
	let n = zt.get(e);
	n || zt.set(e, n = []), n.push(t);
}
function Vt(e, t, n) {
	Bt(e.store, {
		from: "options",
		keys: t,
		derive: n
	});
}
function Ht(e, t, n, r) {
	let i = zt.get(e);
	if (!i) return n;
	let a = n ?? {};
	for (let o of i) {
		if (!n && o.from === "state") continue;
		let i = {
			...r,
			...a
		}, s = o.from === "state" ? e.view(i, () => o.derive(i)) : o.derive(a, r, t);
		a = { ...a };
		for (let e of o.keys) s && e in s ? a[e] = s[e] : o.from === "state" && (a[e] = i[e]);
	}
	return n || Object.keys(a).length ? a : void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/after-bind.js
var Ut = /* @__PURE__ */ new Set();
function Wt(e) {
	Ut.add(e), queueMicrotask(() => {
		Ut.delete(e) && e();
	});
}
function Gt() {
	for (let e of Ut) Ut.delete(e), e();
}
// node_modules/@ui-sdk/core/dist/foundation/platform/style.js
function Kt(e, t, n) {
	let r = e.style.getPropertyValue(t), i = e.style.getPropertyPriority(t);
	e.style.setProperty(t, n);
	let a = e.style.getPropertyValue(t);
	return () => {
		e.style.getPropertyValue(t) === a && (r ? e.style.setProperty(t, r, i) : e.style.removeProperty(t));
	};
}
function qt(e) {
	if (typeof CSS < "u" && CSS.registerProperty) {
		for (let t of e) if (!tn.has(t)) {
			tn.add(t);
			try {
				CSS.registerProperty({
					name: t,
					syntax: "*",
					inherits: !1
				});
			} catch {}
		}
	}
}
function Jt(e) {
	if (rn.has(e)) return rn.get(e);
	let t;
	for (let n = e; n && !t; n = n.defaultView?.frameElement?.ownerDocument) t = n.head?.querySelector("meta[property=\"csp-nonce\"]");
	let n = t ? t.nonce || t.getAttribute("nonce") || "" : null;
	return rn.set(e, n), n;
}
function Yt(e, t, n) {
	if (!e.head) return;
	let r = e.defaultView;
	Jt(e) === "" && r && "adoptedStyleSheets" in e ? Zt(e, r, t, n) : Xt(e, t, n);
}
function Xt(e, t, n) {
	let r = e.getElementById(t);
	if (r) {
		if (an.get(r) === n) return;
		r.textContent !== n && (r.textContent = n), an.set(r, n);
		return;
	}
	let i = e.createElement("style");
	i.id = t;
	let a = Jt(e);
	a && (i.nonce = a), i.textContent = n, an.set(i, n);
	let o = e.head.querySelectorAll(":scope > style[id^=\"ui-sdk-\"]");
	o.length ? o[o.length - 1].after(i) : e.head.prepend(i);
}
function Zt(e, t, n, r) {
	let i = nn().get(e);
	i || nn().set(e, i = /* @__PURE__ */ new Map());
	let a = i.get(n);
	a || i.set(n, a = {
		sheet: new t.CSSStyleSheet(),
		css: ""
	}), a.css !== r && (a.sheet.replaceSync(r), a.css = r), e.adoptedStyleSheets.includes(a.sheet) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, a.sheet]);
}
function Qt(e) {
	Yt(e, "ui-sdk-hidden", "@layer ui-sdk { :where([data-slot][hidden]:not([hidden=\"until-found\"])) { display: none !important } }");
}
function $t(e) {
	typeof window < "u" && (performance.getEntriesByType("paint").length ? on ? on.push(e) : (on = [e], (window.requestIdleCallback ?? setTimeout)(() => {
		let e = on;
		on = void 0, e.forEach((e) => e());
	})) : e());
}
function en(e) {
	let t, n = requestAnimationFrame(() => {
		t = setTimeout(e);
	});
	return () => {
		cancelAnimationFrame(n), clearTimeout(t);
	};
}
var tn, nn, rn, an, on, sn = o((() => {
	tn = /* @__PURE__ */ new Set(), nn = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), rn = /* @__PURE__ */ new WeakMap(), an = /* @__PURE__ */ new WeakMap();
}));
// node_modules/@ui-sdk/core/dist/foundation/kernel/events.js
function cn(e, t, n, r) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
function ln(e) {
	let t = "nativeEvent" in e ? e.nativeEvent : e;
	return t.isComposing === !0 || t.keyCode === 229;
}
var un = o((() => {}));
sn(), un();
var dn = /* @__PURE__ */ new WeakSet();
function fn(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || dn.has(e) || dn.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var pn = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function mn(e, t) {
	return hn(e, t, void 0);
}
function hn(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(pn(e) && pn(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			let n = e, r = t;
			if (n.length !== r.length || dn.has(n) || dn.has(r)) return !1;
			for (let e = 0; e < n.length; e++) if (!hn(n[e], r[e], i)) return !1;
			return !0;
		}
		let n = e, a = t, o = Object.keys(n);
		if (o.length !== Object.keys(a).length) return !1;
		for (let e of o) if (!(e in a) || !hn(n[e], a[e], i)) return !1;
		return !0;
	} finally {
		i.length -= 2;
	}
}
function gn(e, t) {
	let n = e, r = 0, i = 0, a, o, s = !1, c, l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d, f = {
		get() {
			return c ?? p();
		},
		set(e, r = !1) {
			if (a && !r && !s) {
				let t = p();
				if (t !== n) {
					let n = { ...t };
					for (let t in e) delete n[t];
					f.set(n, !0);
				}
			}
			let i = [];
			for (let t in e) fn(n[t], e[t]) || i.push(t);
			if (!i.length) return;
			let o = n;
			n = {
				...n,
				...e
			}, m(i, o, i.every((e) => t.includes(e)), r);
		},
		subscribe(e) {
			return l.add(e), () => {
				l.delete(e);
			};
		},
		setFanout(e) {
			d = e;
		},
		follow(e) {
			a = e;
		},
		view(e, t) {
			let n = c;
			c = e;
			try {
				return t();
			} finally {
				c = n;
			}
		}
	};
	function p() {
		if (!a || s) return n;
		s = !0;
		let e;
		try {
			e = a(n);
		} finally {
			s = !1;
		}
		if (!e) return n;
		if (o?.state === n && o.over === e) return o.result;
		let t = n;
		for (let r in e) if (!fn(n[r], e[r])) {
			t = {
				...n,
				...e
			};
			break;
		}
		return o = {
			state: n,
			over: e,
			result: t
		}, t;
	}
	function m(e, t, n, a) {
		n || r++, a || i++;
		let o = (t) => t(n, a, e);
		l.forEach(o);
		for (let [t, n] of u) (!e.length || e.some((e) => !Object.hasOwn(t, e))) && n.forEach(o);
		d?.(e, t, o);
	}
	return _n.set(f, {
		state: () => n,
		renders: () => r,
		writes: () => i,
		touch: () => m([], n, !1, !1),
		skipping: u
	}), f;
}
var _n = /* @__PURE__ */ new WeakMap();
function vn(e, t, n) {
	return yn(_n.get(e).skipping, t, n);
}
function yn(e, t, n) {
	let r = e.get(t);
	return r || e.set(t, r = /* @__PURE__ */ new Set()), r.add(n), () => {
		r.delete(n), !r.size && e.get(t) === r && e.delete(t);
	};
}
var bn = (e) => _n.get(e).state(), xn = (e) => _n.get(e).renders(), Sn = (e, t) => {
	_n.set(e, _n.get(t));
}, Cn = (e) => _n.get(e).touch(), wn = (e) => typeof e == "object" && !!e && !Array.isArray(e), Tn = /* @__PURE__ */ new WeakMap();
function En(e) {
	let t = Tn.get(e);
	if (t) return t;
	let n = {
		selectors: /* @__PURE__ */ new Map(),
		selecting: /* @__PURE__ */ new Map()
	};
	return Tn.set(e, n), e.setFanout((t, r, i) => {
		let a = e.get();
		for (let e of t) {
			let t = n.selecting.get(e);
			if (!t) continue;
			let o = (t) => n.selectors.get(`${String(e)}:${t}`)?.forEach(i), s = r[e];
			for (let [n, r] of t) n(s, a[e], o) === !0 && r.forEach(i);
		}
	}), n;
}
function Dn(e) {
	let t = Object.entries(e).filter(([, e]) => wn(e) || typeof e == "function" || e.length > 0), n = (e, t) => wn(e) ? e.values(t) : typeof e == "function" ? e(t) : e, r = (e, r) => {
		let i = Ln(e, r);
		return t.map(([e, t]) => [e, n(t, i)]);
	};
	return {
		reading(t, r) {
			let i = Ln(t, r);
			return new Map(Object.entries(e).flatMap(([e, t]) => wn(t) ? [] : [[e, n(t, i)]]));
		},
		selection(e, t) {
			let n = r(e, t);
			return n.length ? JSON.stringify(n) : "";
		},
		subscribe(t, n, i) {
			let a = [vn(t.store, e, n)];
			for (let [o, s] of r(t, i)) {
				let r = e[o], i = wn(r) ? r.moved : An;
				a.push(...s.map((e) => On(t.store, o, e, n, i))), i !== An && a.push(kn(t.store, o, i, n));
			}
			return () => a.forEach((e) => e());
		}
	};
}
function On(e, t, n, r, i = An) {
	let a = kn(e, t, i, () => {}), o = yn(En(e).selectors, `${String(t)}:${n}`, r);
	return () => {
		o(), a();
	};
}
function kn(e, t, n, r) {
	let { selecting: i } = En(e), a = i.get(t);
	a || i.set(t, a = /* @__PURE__ */ new Map());
	let o = yn(a, n, r);
	return () => {
		o(), !a.size && i.get(t) === a && i.delete(t);
	};
}
function An(e, t, n) {
	if (e == null ? e = Pn(t, e) : t ??= Pn(e, t), jn(e) && jn(t)) {
		for (let r in e) Object.hasOwn(t, r) && Object.is(e[r], t[r]) || n(r);
		for (let r in t) Object.hasOwn(e, r) || n(r);
		return;
	}
	if (!Array.isArray(e) || !Array.isArray(t)) return [e, t].forEach(n);
	let r = 0, i = 0;
	for (; r < e.length && e[r] === t[r];) r++;
	for (; i < e.length - r && i < t.length - r && e[e.length - 1 - i] === t[t.length - 1 - i];) i++;
	for (let a of [e, t]) for (let e = r; e < a.length - i; e++) n(a[e]);
}
var jn = (e) => !!e && Object.getPrototypeOf(e) === Object.prototype, Mn = [], Nn = {}, Pn = (e, t) => Array.isArray(e) ? Mn : jn(e) ? Nn : t, Fn = (e) => e.owner, In = (e) => Fn(e).slots[e.slot], Ln = (e, t) => ({
	id: e.id,
	key: e.key,
	props: t,
	api: e.api
}), Rn = (e, t = e.props) => ({
	el: e.el,
	id: e.id,
	key: e.key,
	props: t,
	store: e.store,
	api: e.api
});
function zn(e) {
	let { parts: t } = e.owner, n = `${e.slot}:${e.key}`;
	t.has(n) || t.set(n, e), e.leases++;
	let r = !0;
	return () => {
		if (!r || (r = !1, --e.leases)) return;
		let { owner: t } = e;
		t.released.length || queueMicrotask(() => Vn(t)), t.released.push(e);
	};
}
function Bn(e) {
	let { owner: t } = e;
	t.released.length || queueMicrotask(() => Vn(t)), t.released.push(e);
}
function Vn(e) {
	for (let t of e.released) {
		let n = `${t.slot}:${t.key}`;
		!t.leases && e.parts.get(n) === t && e.parts.delete(n);
	}
	e.released = [];
}
function Hn(e, t = e.props, n = e.store.get()) {
	let r = In(e), i = Ln(e, t), a = r.attrs?.(n, i), o = r.role, s = typeof o == "function" ? o(n, i) : o, { name: c } = Fn(e), l = {
		"data-slot": e.slot === "root" ? c : `${c}-${e.slot}`,
		...o === void 0 ? void 0 : { role: s },
		...a
	};
	return o !== void 0 && (l.role = s), cr(e, l);
}
var Un = /* @__PURE__ */ new Set([
	"aria-label",
	"aria-labelledby",
	"aria-description",
	"title",
	"autocomplete",
	"autocapitalize",
	"autocorrect",
	"spellcheck",
	"inputmode",
	"enterkeyhint"
]);
function Wn(e, t) {
	let n;
	for (let r in e) e[r] !== void 0 && Un.has(r) && t(r) && ((n ??= { ...e })[r] = void 0);
	return n ?? e;
}
var Gn = (e) => typeof e == "string" && e.split(/\s+/).every((e) => e.startsWith("ui-sdk-"));
function Kn(e, t = e.props, n = e.store.get()) {
	return In(e).state?.(n, Ln(e, t)) ?? {};
}
function qn(e, t = e.props, n = e.store.get()) {
	return In(e).present?.(n, Ln(e, t)) ?? !0;
}
var Jn = (e) => In(e).direct?.names, Yn = (e, t = e.props) => In(e).selects?.selection(e, t) ?? "", Xn = {};
function Zn(e, t, n = e.props) {
	let r = In(e).selects, i = [zn(e), r ? r.subscribe(e, t, n) : vn(e.store, Xn, t)];
	return () => i.forEach((e) => e());
}
function Qn(e) {
	let { on: t, press: n } = In(e), r = {};
	for (let n in t) {
		let i = t[n];
		r[n] = (t) => {
			t.defaultPrevented || gr(t) || (Fn(e).sleeping?.wake(), i(t, Rn(e)));
		};
	}
	return typeof n == "function" && !r.click && (r.click = (t) => {
		t.defaultPrevented || (Fn(e).sleeping?.wake(), n(Rn(e), t));
	}), r;
}
function $n(e, t) {
	e.props !== t && (e.props = t, er(e));
}
function er(e) {
	e.propsListeners?.forEach((e) => e());
}
function tr(e, t) {
	let n = e.propsListeners ??= /* @__PURE__ */ new Set();
	return n.add(t), () => {
		n.delete(t);
	};
}
var nr = /* @__PURE__ */ new WeakMap();
function rr(e) {
	let t = In(e), n = nr.get(t);
	return n === void 0 && (n = !!t.attrs && "hidden" in t.attrs(e.store.get(), Ln(e, e.props)), nr.set(t, n)), n;
}
function ir(e, t, n = { by: "core" }) {
	let r = e, { parts: i } = r.owner, a = `${e.slot}:${e.key}`;
	!e.el && (i.get(a) ?? r) === r && (i.delete(a), i.set(a, r));
	let o = {};
	e.el = t, r.binding = o;
	let s = [zn(r)];
	rr(e) && Qt(t.ownerDocument);
	for (let [r, i] of Object.entries(Qn(e))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(r)) && s.push(cn(t, r, i));
	let c = In(e);
	c.live && s.push(c.live.attach(e, t)), n.by === "framework" && c.direct && s.push(c.direct.attach(e, t));
	let l = c.asleep?.(t, e);
	l && s.push(l);
	let u = () => {
		let n = c.bind?.(t, e);
		n && s.push(n);
	}, { sleeping: d } = r.owner;
	return d && c.bind ? (d.binds.add(u), s.push(() => d.binds.delete(u))) : u(), c.attrs && typeof MutationObserver < "u" && s.push(ur(r, t)), () => {
		s.forEach((e) => e()), r.binding === o && (e.el = r.binding = void 0, r.own !== void 0 && dr(r));
	};
}
function ar(e, t) {
	let n = e;
	if (n.ref) return n.ref;
	let r = null, i = () => {};
	return n.ref = (n) => {
		n !== r && (i(), r = n, i = n ? ir(e, n, t) : () => {});
	};
}
var or = [
	"aria-activedescendant",
	"aria-controls",
	"aria-describedby",
	"aria-details",
	"aria-errormessage",
	"aria-flowto",
	"aria-labelledby",
	"aria-owns",
	"for",
	"headers"
], sr = (e) => In(e).attrs?.(e.store.get(), Ln(e, {
	...e.props,
	id: void 0
})).id;
function cr(e, t) {
	let { owner: n } = e;
	if (!n.named?.size || !or.some((e) => t[e])) return t;
	let r = lr(n, e.store);
	if (!r.size) return t;
	let i = { ...t };
	for (let e of or) {
		let t = i[e];
		t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
	}
	return i;
}
function lr(e, t) {
	let n = xn(t);
	if (e.aliases?.version === n) return e.aliases.map;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.named) {
		let e = sr(t);
		e !== void 0 && e !== t.own && r.set(e, t.own);
	}
	return e.aliases = {
		version: n,
		map: r
	}, r;
}
function ur(e, t) {
	(t.hasAttribute("id") || e.own !== void 0) && dr(e);
	let n = new MutationObserver(() => dr(e));
	return n.observe(t, { attributeFilter: ["id"] }), () => n.disconnect();
}
function dr(e) {
	let { owner: t } = e;
	t.unread || (t.unread = /* @__PURE__ */ new Set(), Wt(() => fr(t, e.store))), t.unread.add(e);
}
function fr(e, t) {
	let n = e.unread;
	e.unread = void 0;
	let r = e.renamed === !0;
	e.renamed = void 0;
	for (let e of n) r = hr(e, e.el && pr(e.el)) || r;
	r && Cn(t);
}
var pr = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function mr(e, t) {
	!e.el && typeof t == "string" && In(e).attrs && hr(e, t) && (Fn(e).renamed = !0);
}
function hr(e, t) {
	let n = sr(e), r = t && t !== n ? t : void 0;
	if (r === e.own) return !1;
	let { owner: i } = e;
	return e.own = r, i.named ??= /* @__PURE__ */ new Set(), r === void 0 ? i.named.delete(e) : i.named.add(e), i.aliases = void 0, n !== void 0;
}
function gr(e) {
	return (e.type === "keydown" || e.type === "keyup") && ln(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/watchers.js
var _r = {}, vr = /* @__PURE__ */ new Set(), yr = /* @__PURE__ */ new WeakMap();
function br(e, t, n) {
	let r, i, a = () => {
		r?.(), r = void 0, i && vr.delete(i), i = void 0;
	};
	kt(() => {
		if (_r.add) r = _r.add(e, t, n);
		else if (typeof document < "u" && (vr.add(i = new WeakRef(e)), yr.set(e, () => r = _r.add?.(e, t, n)), vr.size % 1e3 == 0)) for (let e of vr) e.deref() || vr.delete(e);
		return a;
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function xr(e) {
	let t = e.slots((e) => e), n = e.name, r = e.label ?? n, i = (i) => {
		let a = i, o = i.id, s = gn({
			...e.state(a),
			...e.sync?.(a)
		}, e.live ?? []), c = [], l = [], u = Object.create(t), d = /* @__PURE__ */ new Set();
		function f(e) {
			d.has(e) || (d.add(e), Object.assign(u, e.slots), S(), e.extend?.(b));
		}
		let p = {
			name: n,
			label: r,
			slots: u,
			parts: /* @__PURE__ */ new Map(),
			released: []
		}, { parts: m } = p;
		function h(e = {}) {
			return e.id ?? (e.value == null ? "" : String(e.value));
		}
		let g;
		function _(e, t = {}, n = !1) {
			let r = h(t), i = `${e}:${r}`, a = m.get(i);
			if (!a) m.set(i, a = {
				slot: e,
				key: r,
				id: o,
				get api() {
					return b;
				},
				store: s,
				props: t,
				el: void 0,
				owner: p,
				leases: 0
			}), n && Bn(a);
			else if (n) return a;
			return a.props = t, er(a), a;
		}
		function v(e, t) {
			if (t === void 0) {
				for (let t of m.values()) if (t.slot === e && t.el?.isConnected) return t.el;
				return;
			}
			let n = m.get(`${e}:${t}`)?.el;
			return n?.isConnected ? n : void 0;
		}
		let y = {
			id: o,
			label: r,
			store: s,
			options: () => a,
			onOptions: (e) => l.push(e),
			onDestroy: (e) => c.push(e),
			parts: () => m.values(),
			element: v,
			props: (e, t = "") => {
				let n = g?.[e];
				return n && h(n) === t ? n : m.get(`${e}:${t}`)?.props;
			}
		}, b;
		function x() {
			b = e.api(y), Rt(y, b);
		}
		function S() {
			let { sleeping: e } = p;
			if (e) {
				p.sleeping = void 0, At(T, x);
				for (let t of [...e.binds]) t();
			}
		}
		e.asleep?.(a) ? p.sleeping = {
			wake: S,
			binds: /* @__PURE__ */ new Set()
		} : x();
		let C = !1, w = (t, n) => Ht(s, t, e.sync?.(t), n), T = {
			types: void 0,
			name: n,
			id: o,
			get: s.get,
			subscribe: s.subscribe,
			get api() {
				return S(), b;
			},
			part: _,
			use: f,
			preview(e) {
				let t = w({
					...e,
					id: o
				}, s.get()), n = s.get();
				for (let e in t) if (!fn(n[e], t[e])) return {
					...n,
					...t
				};
			},
			view(e, t, n) {
				let r = g;
				g = n;
				try {
					return s.view(e, t);
				} finally {
					g = r;
				}
			},
			setOptions(t) {
				let n = bn(s);
				a = t.id === o ? t : {
					...t,
					id: o
				}, p.sleeping && !e.asleep(a) && S();
				let r = w(a, n), i;
				try {
					for (let e of l) i = e(a, r) ?? i;
					let e = bn(s) === n ? r : w(a, bn(s));
					e && Ze(i, () => s.set(e, !0));
				} finally {}
			},
			startState: (t) => e.state({
				...t,
				id: o
			}),
			follow(e) {
				let t, n, r = (r = bn(s), i) => {
					if (i) return w({
						...i,
						id: o
					}, r);
					if (C) return n;
					let a = e();
					return (t?.options !== a || t.state !== r) && (t = {
						options: a,
						state: r
					}, n = w({
						...a,
						id: o
					}, r)), n;
				};
				return s.follow(r), r;
			},
			destroy() {
				C || (C = !0, Nt(T), Et(() => c.forEach((e) => e())));
			}
		};
		return Sn(T, s), br(T, m, e), T;
	}, a = (e) => Dt(() => i(e));
	return Object.defineProperty(a, "name", { value: n }), Object.assign(a, {
		options: e.options,
		slots: t
	});
}
var Sr = /* @__PURE__ */ new WeakMap();
function Cr(e) {
	let t = Sr.get(e);
	if (!t) {
		let { options: n, slots: r = {} } = e;
		t = {
			options: {
				debug: "boolean",
				...n
			},
			slots: Object.fromEntries(Object.entries(r).map(([e, t]) => [e, t.props ?? {}]))
		}, Sr.set(e, t);
	}
	return t;
}
var wr = (e) => xn(e), Tr = (e) => `${e[0].toUpperCase()}${e.slice(1)}`, Er = (e, t) => `on${Tr(e)}${t}`;
function Dr(e, t) {
	let { store: n, options: r } = e, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	return e.onOptions((e, t) => {
		if (!t) return;
		let n;
		for (let [e, r] of i) e in t && (fn(t[e], r.value) && (n = r.source), i.delete(e));
		return n;
	}), (s, c, l) => {
		if (o.has(s) && fn(o.get(s), c)) return !1;
		let u = (a.get(s) ?? 0) + 1;
		a.set(s, u);
		let d = n.get()[s];
		if (fn(d, c)) return !1;
		let { reason: f, event: p } = l, m = Qe(l, l.source ?? t(f, p));
		m.source;
		let h = r(), g = h[s] !== void 0, _ = o.has(s), v = o.get(s);
		o.set(s, c);
		try {
			Ze(m.source, () => {
				let e = Er(s, "Change"), t = h[e];
				typeof t == "function" && t(c, m);
				let r = a.get(s) !== u;
				m.canceled || g || r || n.set({ [s]: c });
			});
		} finally {
			_ ? o.set(s, v) : o.delete(s);
		}
		return !m.canceled && (_r.change?.(e.id, s, c, m, d), g && i.set(s, {
			value: c,
			source: m.source
		}), !0);
	};
}
function Or(e, t, n, r) {
	r.source ?? Xe(r.reason), r.reason;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/modality.js
var kr = "pointer", Ar = !1, jr = !1, Mr = "mouse", Nr = !1, Pr = () => Nr = !1, Fr = null, Ir = () => Fr = null;
function Lr(e) {
	(e.key === "Enter" || e.key === " ") && (Fr = e.target, setTimeout(Ir));
}
function Rr(e) {
	Lr(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (kr = "keyboard");
}
function zr(e) {
	if (kr = "pointer", !("pointerType" in e)) {
		Nr || (Mr = "touch");
		return;
	}
	Nr = !0, setTimeout(Pr);
	let t = e.pointerType;
	Mr = Hr(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function Br() {
	Ar || typeof document > "u" || (Ar = !0, document.addEventListener("keydown", Rr, !0), document.addEventListener("keyup", Lr, !0), document.addEventListener("pointerdown", zr, !0), document.addEventListener("touchstart", zr, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function Vr() {
	Ar || jr || (jr = !0, queueMicrotask(Br));
}
function Hr(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
function Ur(e) {
	return e.detail > 0 ? Mr : Fr && Fr.contains(e.target) ? "keyboard" : "virtual";
}
var Wr = () => kr === "keyboard" ? "keyboard" : Mr;
function Gr(e) {
	if (Br(), !e) return Wr();
	if (!Y(e)) return "programmatic";
	if (e.type.startsWith("key")) return "keyboard";
	if (e.type.startsWith("touch")) return "touch";
	if (e.type === "click") return Ur(e);
	let t = e.pointerType;
	return t === "mouse" || t === "touch" || t === "pen" ? Hr(e) ? "virtual" : t : "button" in e ? Mr : Wr();
}
function Kr(e) {
	Br();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
function qr(e) {
	Br();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/input-source.js
var Jr = (e, t) => Xe(e, t && (() => Gr(t)));
function Yr() {
	return Vr(), Jr;
}
function Xr(e, t = Yr()) {
	return Dr(e, t);
}
// node_modules/@ui-sdk/core/dist/components/button/button.js
function Zr(e) {
	let { store: t, options: n } = e, r = Yr(), i = (n, r, i) => {
		fn(t.get()[n], r) || (t.set({ [n]: r }), Or(e, n, r, {
			reason: "action",
			source: i
		}));
	};
	return ht(e, () => t.get().pending), { internal: { press(e, a = (t) => n().action?.(e, t)) {
		let o = t.get();
		if (Ie(o) || o.pending) return e?.preventDefault();
		let s = r("action", e);
		i("error", void 0, s), mt(a, s, {
			pending: (e) => i("pending", e, s),
			done: () => {},
			failed: (e) => i("error", e, s)
		});
	} } };
}
var Qr = Zr, $r = /* @__PURE__ */ xr({
	name: "button",
	options: {
		disabled: "boolean",
		focusableWhenDisabled: "boolean",
		type: "string",
		pendingAnnouncement: "string",
		action: "action"
	},
	state: (e) => ({
		disabled: !!e.disabled,
		formDisabled: !1,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button",
		element: "unknown",
		pending: !1,
		error: void 0
	}),
	sync: (e) => ({
		disabled: !!e.disabled,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button"
	}),
	api: (e) => Qr(e),
	slots: (e) => ({ root: e({
		..._t((e) => e.element),
		focus: "tab-stop",
		state: (e) => ({
			disabled: Ie(e),
			pending: e.pending,
			error: e.error
		}),
		attrs: (e) => ({
			...vt(e.element, {
				type: e.type,
				disabled: Ie(e),
				focusable: e.focusableWhenDisabled
			}),
			...e.pending && !Ie(e) && { "aria-disabled": "true" },
			"aria-busy": e.pending ? "true" : void 0,
			"data-disabled": Ie(e) ? "" : void 0,
			"data-pending": e.pending ? "" : void 0
		}),
		press: ({ api: e }, t) => e.internal.press(t),
		on: {
			keydown: (e, { el: t }) => bt(e, t),
			keyup: (e, { el: t }) => xt(e, t)
		},
		bind(e, { store: t }) {
			return t.set({ element: gt(e) }), Le(e, t);
		}
	}) })
});
// node_modules/@ui-sdk/core/dist/foundation/platform/env.js
function ei() {
	return ni && (/iP(hone|ad|od)/.test(navigator.platform) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}
function ti(e) {
	return !!e && ni && getComputedStyle(e).direction === "rtl";
}
var ni, ri = o((() => {
	ni = typeof window < "u" && typeof document < "u";
})), ii = g();
ri();
function ai() {
	return ni && typeof HTMLElement.prototype.showPopover == "function";
}
function oi(e) {
	return e || (ni && !ai() ? document.body : null);
}
function si(e = document) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
}
function ci(e) {
	let t = [e], n = e;
	for (; n;) {
		let e = n.assignedSlot ?? n.parentNode ?? n.host;
		e && e !== n.parentNode && t.push(e), n = e;
	}
	return t;
}
function li(e, t) {
	return ci(t).some((t) => e.contains(t));
}
var ui;
function di() {
	return ui ??= ni && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
}
function fi() {
	return !1;
}
var pi = {
	alt: "Alt",
	option: "Alt",
	opt: "Alt",
	shift: "Shift",
	ctrl: "Control",
	control: "Control",
	cmd: "Meta",
	command: "Meta",
	meta: "Meta",
	backspace: "Backspace",
	delete: "Delete",
	del: "Delete",
	enter: "Enter",
	return: "Enter",
	escape: "Escape",
	esc: "Escape",
	tab: "Tab",
	space: "Space",
	up: "ArrowUp",
	down: "ArrowDown",
	left: "ArrowLeft",
	right: "ArrowRight",
	arrowup: "ArrowUp",
	arrowdown: "ArrowDown",
	arrowleft: "ArrowLeft",
	arrowright: "ArrowRight",
	home: "Home",
	end: "End",
	pageup: "PageUp",
	pagedown: "PageDown"
};
function mi(e, t = di()) {
	return e.split("+").map((e) => {
		let n = e.toLowerCase();
		return n === "mod" ? t ? "Meta" : "Control" : pi[n] ? pi[n] : e.length === 1 ? e.toUpperCase() : e[0].toUpperCase() + e.slice(1);
	}).join("+");
}
var hi = {
	Meta: "⌘",
	Control: "⌃",
	Alt: "⌥",
	Shift: "⇧",
	Backspace: "⌫",
	Delete: "⌦",
	Enter: "↩",
	Escape: "⎋",
	Tab: "⇥",
	Space: "␣",
	ArrowUp: "↑",
	ArrowDown: "↓",
	ArrowLeft: "←",
	ArrowRight: "→",
	PageUp: "⇞",
	PageDown: "⇟",
	Home: "↖",
	End: "↘"
}, gi = {
	Control: "Ctrl",
	Delete: "Del",
	Escape: "Esc",
	ArrowUp: "Up",
	ArrowDown: "Down",
	ArrowLeft: "Left",
	ArrowRight: "Right"
};
function _i(e, t = di()) {
	let n = mi(e, t).split("+");
	return `\u2066${t ? n.map((e) => hi[e] ?? e).join("") : n.map((e) => gi[e] ?? e).join("+")}\u2069`;
}
function vi(e, t) {
	let n = e.key.length === 1 ? e.key.toLowerCase() : e.key;
	return t === "Space" ? n === " " : /^[A-Z0-9]$/.test(t) ? n === t.toLowerCase() || !/^[a-z0-9]$/.test(n) && e.code === (/\d/.test(t) ? `Digit${t}` : `Key${t}`) : n.toLowerCase() === t.toLowerCase();
}
var yi = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
function bi(e, t, n = di()) {
	let r = yi[+n], i = r.get(t);
	return i || r.set(t, i = mi(t, n).split("+")), vi(e, i.at(-1)) && e.metaKey === i.includes("Meta") && e.ctrlKey === i.includes("Control") && e.altKey === i.includes("Alt") && e.shiftKey === i.includes("Shift");
}
function xi(e) {
	return /(^|\+)(Meta|Control|Alt)(\+|$)/.test(mi(e, !0));
}
// node_modules/@ui-sdk/core/dist/foundation/focus/collection.js
var Si = (e, t) => e === "horizontal" || e === "vertical" ? e : t;
function Ci(e, t, n) {
	if (t === "both") return wi(e, n) ?? (e === "Home" ? "first" : e === "End" ? "last" : void 0);
	let r = t === "vertical" ? "ArrowDown" : n ? "ArrowLeft" : "ArrowRight", i = t === "vertical" ? "ArrowUp" : n ? "ArrowRight" : "ArrowLeft";
	if (e === r) return 1;
	if (e === i) return -1;
	if (e === "Home") return "first";
	if (e === "End") return "last";
}
function wi(e, t) {
	if (e === "ArrowDown" || e === (t ? "ArrowLeft" : "ArrowRight")) return 1;
	if (e === "ArrowUp" || e === (t ? "ArrowRight" : "ArrowLeft")) return -1;
}
function Ti(e, t = null) {
	let n = e.filter((e) => e.focusable);
	if (t !== null && n.some((e) => e.key === t)) return t;
	let r = n.filter((e) => !e.disabled);
	return (r.find((e) => e.preferred) ?? r[0] ?? n[0])?.key ?? null;
}
function Ei(e, t) {
	return e === "Home" || e === "End" ? !0 : e === "ArrowUp" || e === "ArrowDown" ? t.usesUpDown : e !== "ArrowLeft" && e !== "ArrowRight" || t.start === null || t.end === null ? !1 : t.start === t.end ? e === (t.rtl ? "ArrowRight" : "ArrowLeft") ? t.start > 0 : t.end < t.length : !0;
}
function Di(e, t, n, r) {
	if (t === "first") return 0;
	if (t === "last") return n - 1;
	let i = e + t;
	return r ? (i % n + n) % n : Math.max(0, Math.min(n - 1, i));
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/attrs.js
function Oi(e) {
	return {
		"data-open": e ? "" : void 0,
		"data-closed": e ? void 0 : ""
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/scrollbar.js
function ki(e, t) {
	let { x: n, y: r } = e, { borders: i } = t, a = n >= i.left && n < t.width - i.right && r >= i.top && r < t.height - i.bottom, o = n >= t.clientLeft && n < t.clientLeft + t.clientWidth && r >= t.clientTop && r < t.clientTop + t.clientHeight;
	return a && !o;
}
function Ai(e, t) {
	if (!(t instanceof Element)) return !1;
	if (t === t.ownerDocument.documentElement) return e.clientX >= t.clientWidth || e.clientY >= t.clientHeight;
	if (t.clientWidth === 0 && t.clientHeight === 0) return !1;
	let n = t.getBoundingClientRect(), r = getComputedStyle(t);
	return ki({
		x: e.clientX - n.left,
		y: e.clientY - n.top
	}, {
		width: n.width,
		height: n.height,
		clientLeft: t.clientLeft,
		clientTop: t.clientTop,
		clientWidth: t.clientWidth,
		clientHeight: t.clientHeight,
		borders: {
			top: parseFloat(r.borderTopWidth) || 0,
			right: parseFloat(r.borderRightWidth) || 0,
			bottom: parseFloat(r.borderBottomWidth) || 0,
			left: parseFloat(r.borderLeftWidth) || 0
		}
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/layers.js
un();
var ji = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.layers@2")] ??= {
	stack: [],
	listening: /* @__PURE__ */ new Map()
};
function Mi() {
	return ji.persistent ??= /* @__PURE__ */ new Set();
}
function Ni(e) {
	for (let t of Mi()) if (li(t, e)) return !0;
	return !1;
}
function Pi() {
	return [...Mi()].filter((e) => e.isConnected);
}
function Fi() {
	return ji.pushed ?? 0;
}
function Ii(e) {
	return Li().some((t) => (t.order ?? 0) > e);
}
function Li() {
	return ji.stack.filter((e) => e.active());
}
function Ri() {
	return Li();
}
function zi() {
	return ji.escapeAt ?? -1e400;
}
function Bi(e, t, n) {
	return Vi(e, ci(t), n);
}
function Vi(e, t, n) {
	return t.some((t) => e.contains(t, n)) ? !0 : Li().some((r) => r.parent === e && Vi(r, t, n));
}
function Hi(e, t) {
	let n = !1, r, i;
	function a(e, t, n) {
		let r = [], i = !1;
		if (Ni(t)) return {
			dismissed: r,
			consume: i
		};
		for (let a of [...ji.stack].reverse()) if (a.active()) {
			if (Bi(a, t, e) || (a.modal !== !1 && (i = !0), r.push(a), a.shield)) break;
		} else if (a.exiting?.()) {
			if (Bi(a, t, e)) break;
			if (a.modal === !1) continue;
			a.overBackdrop?.(n.x, n.y) && (i = !0);
			break;
		}
		return {
			dismissed: r,
			consume: i
		};
	}
	function o(e, t, n) {
		let { dismissed: r, consume: i } = a(e, t, n);
		for (let t of r) t.onOutsidePress?.(e);
		return i;
	}
	let s = cn(t, "pointerdown", (e) => {
		n = !1;
		let t = e.composedPath()[0];
		if (e.pointerType === "touch") {
			r = {
				x: e.clientX,
				y: e.clientY,
				target: t
			};
			return;
		}
		if (r = void 0, i = void 0, Ai(e, t)) return;
		let o = {
			x: e.clientX,
			y: e.clientY
		}, { dismissed: s, consume: c } = a(e, t, o);
		if (s[0]?.outsidePress === "click") {
			if (e.button !== 0) return;
			i = {
				layer: s[0],
				target: t,
				point: o
			}, c && (e.preventDefault(), n = !0);
		} else {
			c && (e.preventDefault(), n = !0);
			for (let t of s) t.onOutsidePress?.(e);
		}
	}, { capture: !0 }), c = cn(t, "pointerup", (e) => {
		let t = i;
		i = void 0, t && t.layer.active() && (Bi(t.layer, e.composedPath()[0], e) || o(e, t.target, t.point));
	}, { capture: !0 }), l = cn(t, "click", (e) => {
		if (n && e.detail) {
			n = !1, e.preventDefault(), e.stopPropagation();
			return;
		}
		if (n = !1, !r) return;
		let t = r;
		r = void 0, Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10 || o(e, t.target, {
			x: t.x,
			y: t.y
		}) && (e.preventDefault(), e.stopPropagation());
	}, { capture: !0 }), u = cn(e, "keydown", (t) => Yi(e, t)), d = cn(t, "blur", (e) => {
		for (let t of Li().reverse()) t.onBlur?.(e);
	});
	return () => {
		if (s(), c(), u(), d(), !n) return l();
		let e = () => (l(), r(), i()), r = cn(t, "pointerdown", e, { capture: !0 }), i = cn(t, "click", e, { capture: !0 });
	};
}
function Ui(e, t) {
	return Bi(e, t);
}
function Wi(e) {
	let t = ci(e);
	return Li().reverse().find((e) => t.some((t) => e.contains(t)));
}
function Gi(e) {
	ji.closed = e, setTimeout(() => {
		ji.closed === e && (ji.closed = void 0);
	});
}
function Ki() {
	return ji.closed;
}
function qi(e) {
	let t = e.defaultView;
	if (!t) return () => {};
	let n = ji.listening.get(e);
	n || ji.listening.set(e, n = {
		layers: 0,
		stop: Hi(e, t)
	});
	let r = n;
	return r.layers++, () => {
		--r.layers > 0 || (ji.listening.delete(e), r.stop());
	};
}
function Ji(e) {
	return e.el?.ownerDocument ?? document;
}
function Yi(e, t, n) {
	if (t.key !== "Escape" || t.defaultPrevented || ln(t)) return;
	let r = Li().filter((t) => Ji(t) === e).at(-1);
	!r?.onEscape || n && r !== n || (ji.escapeAt = performance.now(), r.onEscape(t));
}
function Xi(e, t) {
	Yi(Ji(e), t, e);
}
function Zi(e) {
	ji.pushed = (ji.pushed ?? 0) + 1, e.order = ji.pushed, ji.stack.push(e);
	let t = qi(Ji(e)), n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = ji.stack.indexOf(e);
		r !== -1 && ji.stack.splice(r, 1), t();
	};
}
un(), ri(), sn();
var Qi = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.modal@2")] ??= {
	holders: /* @__PURE__ */ new WeakMap(),
	thaw: /* @__PURE__ */ new WeakMap(),
	inert: /* @__PURE__ */ new WeakMap()
};
function $i(e = document, t) {
	let n = {}, r = Qi.holders.get(e);
	r || Qi.holders.set(e, r = /* @__PURE__ */ new Set()), r.size || Qi.thaw.set(e, ta(e)), r.add(n);
	let i = t && ei() ? ua(t) : void 0;
	return () => {
		r.delete(n) && (i?.(), r.size || (Qi.thaw.get(e)?.(), Qi.thaw.delete(e)));
	};
}
function ea({ scrollbar: e, gutter: t, padding: n }) {
	let r = {
		overflow: "hidden",
		"scroll-behavior": "auto"
	};
	return e > 0 && (t ? r["scrollbar-gutter"] = "stable" : r["padding-right"] = `${n + e}px`), r;
}
function ta(e) {
	let { scroller: t, gutter: n, padding: r } = na.get(e) ?? ra(e), i = ea({
		scrollbar: n,
		gutter: typeof CSS < "u" && CSS.supports("scrollbar-gutter", "stable"),
		padding: r
	}), a = Object.entries(i).map(([e, n]) => Kt(t, e, n));
	return n > 0 && a.push(Kt(e.documentElement, "--scrollbar-width", `${n}px`)), () => a.forEach((e) => e());
}
var na = /* @__PURE__ */ new WeakMap();
function ra(e) {
	let t = e.defaultView ?? window, n = ia(e, t), r = t.getComputedStyle(n);
	return {
		scroller: n,
		gutter: aa(n, e, t, r),
		padding: parseFloat(r.paddingRight) || 0
	};
}
function ia(e, t) {
	let { body: n, documentElement: r } = e;
	return !n || t.getComputedStyle(r).overflowY === "visible" ? r : /auto|scroll/.test(t.getComputedStyle(n).overflowY) ? n : r;
}
function aa(e, t, n, r) {
	if (e === t.documentElement) return n.innerWidth - e.clientWidth;
	let i = (parseFloat(r.borderLeftWidth) || 0) + (parseFloat(r.borderRightWidth) || 0);
	return e.offsetWidth - e.clientWidth - i;
}
function oa(e, t) {
	let n = t.getComputedStyle(e), r = /auto|scroll/.test(n.overflowY) && e.scrollHeight > e.clientHeight, i = /auto|scroll/.test(n.overflowX) && e.scrollWidth > e.clientWidth;
	return r || i;
}
function sa(e, t) {
	let { body: n, documentElement: r } = e.ownerDocument;
	for (let i = e; i && i !== n && i !== r; i = i.parentElement) if (oa(i, t)) return !0;
	return !1;
}
function ca(e) {
	return e.fingers > 1 || e.zoomed ? "browser" : e.scroller || e.slider || e.selecting ? "element" : "page";
}
var la = "@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }";
function ua(e) {
	let t = e.ownerDocument, n = t.defaultView ?? window;
	Yt(t, "ui-sdk-scroll-guard", la);
	let r = !e.hasAttribute("data-scroll-guard");
	r && e.setAttribute("data-scroll-guard", "");
	let i = "browser", a = cn(t, "touchstart", (e) => {
		let r = e.target instanceof Element ? e.target : null;
		i = ca({
			fingers: e.touches.length,
			zoomed: (n.visualViewport?.scale ?? 1) !== 1,
			scroller: !!r && sa(r, n),
			slider: !!r?.closest("input[type=\"range\"]"),
			selecting: t.getSelection()?.type === "Range"
		});
	}, {
		capture: !0,
		passive: !0
	}), o = cn(t, "touchmove", (e) => {
		i === "page" && e.cancelable && e.preventDefault();
	}, { passive: !1 });
	return () => {
		a(), o(), r && e.removeAttribute("data-scroll-guard");
	};
}
var da = "[aria-live]:not([aria-live=\"off\"]):not([data-slot=\"carousel-content\"]),[role=\"status\"],[role=\"alert\"],[role=\"log\"],output";
function fa(e) {
	let t = e.parentNode;
	return t instanceof ShadowRoot ? t.host : t;
}
function pa(e) {
	let t = e[0]?.ownerDocument ?? document, n = [
		...e,
		...Array.from(t.querySelectorAll(da)),
		...Pi()
	], r = n.filter((e) => !n.some((t) => t !== e && t.contains(e))), i = /* @__PURE__ */ new Set();
	for (let e of r) for (let t = e; t; t = fa(t)) i.add(t);
	let a = [];
	for (let e of r) for (let n = e; n && n !== t.body; n = fa(n)) for (let e of Array.from(n.parentNode?.children ?? [])) {
		if (i.has(e) || !(e instanceof HTMLElement)) continue;
		let t = Qi.inert.get(e) ?? (e.inert ? 1e400 : 0);
		t === 0 && (e.inert = !0), t !== 1e400 && Qi.inert.set(e, t + 1), a.push(e);
	}
	return () => {
		for (let e of a) {
			let t = Qi.inert.get(e);
			t !== void 0 && (t <= 1 ? (e.inert = !1, Qi.inert.delete(e)) : Qi.inert.set(e, t - 1));
		}
	};
}
function ma(e) {
	let t = e, n = pa(t), r = !1, i = (e) => {
		let r = n;
		t = e, n = pa(e), r();
	};
	return Object.assign(() => {
		r || (r = !0, n());
	}, { keep(e) {
		return r ? () => {} : (i([...t, e]), () => {
			r || i(t.filter((t) => t !== e));
		});
	} });
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-behavior.js
var ha = {
	tab: "close",
	blur: "always",
	outsidePress: "pointerdown",
	shield: !1,
	keepTrigger: !0,
	focusOnMount: !1,
	dismissOnFocusLoss: !0,
	closeWatcher: !1,
	blocking: !1,
	movesFocus: !0
}, ga = (e) => e.trapFocus ? "trap" : "flow", _a = {
	menu: ha,
	select: ha,
	combobox: {
		...ha,
		tab: "native"
	},
	popover: {
		...ha,
		tab: ga,
		blur: "iframe"
	},
	dialog: {
		...ha,
		tab: ga,
		blur: "never",
		outsidePress: "click",
		shield: !0,
		keepTrigger: !1,
		focusOnMount: !0,
		dismissOnFocusLoss: !1,
		closeWatcher: !0,
		blocking: (e) => e.inertAndLock
	},
	tooltip: {
		...ha,
		tab: "native",
		movesFocus: !1
	},
	hoverCard: {
		...ha,
		tab: "flow"
	},
	navigationMenu: {
		...ha,
		tab: "flow",
		blur: "never"
	}
};
function va(e, t) {
	let n = { ..._a[e] };
	for (let e of Object.keys(ha)) {
		let r = t[e];
		r !== void 0 && Object.assign(n, { [e]: r });
	}
	return n;
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-elements.js
var ya = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popup-elements@1")] ??= /* @__PURE__ */ new WeakMap();
function ba(e) {
	let t = ya();
	t.set(e, (t.get(e) ?? 0) + 1);
	let n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = (t.get(e) ?? 1) - 1;
		r > 0 ? t.set(e, r) : t.delete(e);
	};
}
function xa(e) {
	let t = ya();
	for (let n = e; n; n = n.parentNode ?? n.host ?? null) if (t.has(n)) return !0;
	return !1;
}
function Sa(e, t, n = `[data-slot="${e.getAttribute("data-slot")}"]`) {
	return t.target.closest(n) === e;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/tabbable.js
var Ca = "a[href],area[href],button,input:not([type='hidden']),select,textarea,iframe,summary,audio[controls],video[controls],[contenteditable]:not([contenteditable='false']),[tabindex]";
function wa(e) {
	return !(e instanceof HTMLElement) || e.tabIndex < 0 || e.matches(":disabled") || e.closest("[inert]") || (e.checked ? [] : Ta(e)).some((e) => e.checked && wa(e)) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility({ visibilityProperty: !0 }) : e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
}
function Ta(e) {
	return !(e instanceof HTMLInputElement) || e.type !== "radio" || !e.name ? [] : (e.form ? Array.from(e.form.elements) : Array.from(e.getRootNode().querySelectorAll(`input[name="${CSS.escape(e.name)}"]`))).filter((t) => t instanceof HTMLInputElement && t.type === "radio" && t.name === e.name && t.form === e.form);
}
function Ea(e) {
	return Array.from(e.querySelectorAll(Ca)).filter(wa);
}
function Da(e) {
	let t = (e) => [...e.filter((e) => e.index > 0).sort((e, t) => e.index - t.index), ...e.filter((e) => e.index <= 0)].flatMap((e) => e.stops), n = (e, r) => {
		for (let i of e) {
			let e = i.hasAttribute("tabindex") ? i.tabIndex : 0;
			if (i.hasAttribute("inert") || i.shadowRoot && e < 0) continue;
			let a = i.matches(Ca) && !i.shadowRoot?.delegatesFocus && wa(i) ? [i] : [], o = i instanceof HTMLSlotElement ? i.assignedElements() : [];
			if (i.shadowRoot || o.length) {
				let s = [];
				n(i.shadowRoot?.children ?? o, s), r.push({
					index: e,
					stops: [...a, ...t(s)]
				});
			} else r.push({
				index: e,
				stops: a
			}), n(i.children, r);
		}
	}, r = [];
	return n(e.children, r), r.flatMap((e) => e.stops);
}
function Oa(e, t) {
	let n = (e) => {
		for (let n = e; n && n !== t; n = n.parentElement) if (n.assignedSlot) return !0;
		return !1;
	};
	return e.filter((e) => e.tabIndex > 0 && !n(e)).sort((e, t) => e.tabIndex - t.tabIndex);
}
function ka(e, t) {
	return Ea((e.ownerDocument ?? document).body).find((n) => !n.contains(e) && !t?.contains(n) && q(e, n));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/frame-guards.js
un();
var Aa = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";
function ja(e, t) {
	let n = e.ownerDocument, r, i = [], a = () => {
		i.forEach((e) => e.remove()), i = [], r = void 0;
	}, o = () => {
		let e = n.createElement("span");
		return e.tabIndex = 0, e.setAttribute("aria-hidden", "true"), e.style.cssText = Aa, e;
	}, s = () => {
		let a = n.activeElement;
		!i.length && t() && a instanceof HTMLIFrameElement && e.contains(a) && (r = a, i = [o(), o()], a.before(i[0]), a.after(i[1]));
	}, c = () => {
		s(), setTimeout(s);
	}, l = cn(n.defaultView ?? window, "blur", c), u = cn(n, "focusout", c), d = cn(n, "focusin", (t) => {
		let n = i.indexOf(t.target), o = r;
		if (a(), n < 0 || !o) return;
		let s = Ea(e), c = n === 0 ? -1 : 1;
		(s.at((s.indexOf(o) + c) % s.length) ?? e).focus({ preventScroll: !0 });
	});
	return () => {
		l(), u(), d(), a();
	};
}
// node_modules/@ui-sdk/core/dist/foundation/motion/presence.js
var Ma = /* @__PURE__ */ new WeakMap();
function Na(e, t) {
	Ma.get(e)?.();
	let n = e.getAnimations?.({ subtree: !0 }).filter(Pa), r = n?.every((t) => Fa(t) !== e);
	if (e.setAttribute("data-starting-style", ""), n && r) for (let t of e.getAnimations({ subtree: !0 })) Pa(t) && !n.some((e) => Ia(t, e)) && t.finish();
	let i, a, o = requestAnimationFrame(() => a = setTimeout(() => {
		e.removeAttribute("data-starting-style"), t && (i = Va(e, t));
	}));
	return () => {
		cancelAnimationFrame(o), clearTimeout(a), i?.(), e.removeAttribute("data-starting-style");
	};
}
var Pa = (e) => "transitionProperty" in e, Fa = (e) => e.effect?.target, Ia = (e, t) => Fa(e) === Fa(t) && e.transitionProperty === t.transitionProperty;
function La(e) {
	return e.split(",").map((e) => {
		let t = parseFloat(e) || 0;
		return e.trim().endsWith("ms") ? t / 1e3 : t;
	});
}
function Ra(e) {
	return Math.max(za(getComputedStyle(e)), za(getComputedStyle(e, "::backdrop")));
}
function za(e) {
	let t = (e, t, n = "1") => {
		let r = La(e), i = La(t), a = n.split(",").map((e) => e.trim() === "infinite" ? 1 : parseFloat(e) || 1);
		return r.map((e, t) => (e * (a[t % a.length] ?? 1) + (i[t % i.length] ?? 0)) * 1e3);
	};
	return Math.max(0, ...t(e.transitionDuration, e.transitionDelay), ...t(e.animationDuration, e.animationDelay, e.animationIterationCount));
}
function Ba(e) {
	let t = 0;
	for (let n of e) {
		let e = n.effect?.getComputedTiming(), r = Number(e?.endTime);
		e && Number.isFinite(r) && (t = Math.max(t, r - (Number(e.localTime) || 0)));
	}
	return t;
}
function Va(e, t) {
	let n = !1, r = e.getAnimations({ subtree: !0 }), i = () => {
		n || (n = !0, clearTimeout(a), t());
	}, a = r.length ? setTimeout(i, Math.max(Ra(e), Ba(r)) + 50) : void 0;
	return r.length ? Promise.allSettled(r.map((e) => e.finished)).then(i) : Ge(i), () => {
		n = !0, clearTimeout(a);
	};
}
function Ha(e, t) {
	e.toggleAttribute("data-open", t), e.toggleAttribute("data-closed", !t);
}
function Ua(e, t) {
	Ma.get(e)?.(), e.removeAttribute("data-starting-style"), e.setAttribute("data-ending-style", "");
	let n = e.hasAttribute("inert");
	e.setAttribute("inert", "");
	let r = e.ownerDocument?.defaultView?.MutationObserver, i = !1, a = r && new r(() => i = !0);
	a?.observe(e, { attributeFilter: ["inert"] });
	let o = 0, s = () => {
		cancelAnimationFrame(o), Ma.delete(e), e.removeAttribute("data-ending-style"), i ||= !!a?.takeRecords().length, a?.disconnect(), i || e.toggleAttribute("inert", n);
	}, c = !1, l = Va(e, () => {
		if (!c) return s(), t();
		Ma.set(e, s), o = requestAnimationFrame(() => {
			o = requestAnimationFrame(s);
		}), t();
	});
	return c = !0, () => {
		l(), s();
	};
}
un(), ri(), sn();
function Wa(e) {
	return {
		consumeOutsidePress: e === !0 || e === "pointer",
		trapFocus: e === !0 || e === "trap-focus",
		inertAndLock: e === !0
	};
}
var Ga = {
	mouse: "pointer",
	pen: "pointer",
	touch: "touch",
	keyboard: "keyboard",
	virtual: "keyboard",
	programmatic: "imperative",
	agent: "imperative"
}, Ka = (e) => e ? Ga[Gr(e)] : "imperative";
function qa(e) {
	return e === "initial" || e === "hover" ? "none" : e === "touch" ? "popup" : "auto";
}
function Ja(e) {
	return e.focusable && !e.consumed ? !1 : e.type !== "pointerdown" || "later";
}
var Ya = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password"
]);
function Xa(e) {
	e.localName === "input" && Ya.has(e.type) && e.value && e.getAttribute("aria-expanded") !== "true" && e.select();
}
function Za(e, t) {
	for (let n of e) {
		let e = n();
		if (e && t(e)) return e;
	}
}
function Qa(e, t, n) {
	Vt(e, t, (e, t) => "open" in e && e.open !== t.open ? n(!!e.open, t) : void 0);
}
function $a(e, t, n, r = "") {
	let i = e.trigger == null || e.trigger === r, a = e.open && i;
	return {
		id: i ? `${t}-trigger` : void 0,
		"aria-haspopup": n,
		"aria-expanded": String(a),
		"aria-controls": i && e.mounted ? `${t}-content` : void 0,
		...Oi(a)
	};
}
function eo(e) {
	let t = e.disabled && e.focusableWhenDisabled;
	return {
		disabled: e.disabled && !t ? "" : void 0,
		"aria-disabled": t ? "true" : void 0,
		"data-disabled": e.disabled ? "" : void 0
	};
}
function to(e, t) {
	return {
		id: `${t}-content`,
		tabindex: "-1",
		hidden: e.mounted ? void 0 : "",
		...Oi(e.open)
	};
}
var no = "a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";
function ro(e, t) {
	return typeof e == "function" ? e() ?? void 0 : typeof e == "string" ? t.querySelector(e) ?? void 0 : e;
}
function io(e) {
	return e.isConnected && !e.closest("[inert]");
}
function ao(e) {
	let t = e.getRangeAt(0).cloneRange();
	return {
		range: t,
		backward: !t.collapsed && e.anchorNode === t.endContainer && e.anchorOffset === t.endOffset
	};
}
function oo() {
	let e = si();
	return !e || e === e.ownerDocument.body || !io(e) || e.checkVisibility?.() === !1;
}
function so(e, t) {
	return e.x < t.left || e.x > t.right || e.y < t.top || e.y > t.bottom;
}
function co(e) {
	return e.getRootNode().activeElement;
}
var lo = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popover-reset@2")] ??= /* @__PURE__ */ new WeakMap();
function uo(e, t) {
	let n = lo().get(e);
	n || lo().set(e, n = {
		selectors: /* @__PURE__ */ new Set(),
		css: ""
	});
	let r = n.selectors;
	t.every((e) => r.has(e)) || (t.forEach((e) => r.add(e)), n.css = `@layer ui-sdk { :where(${[...r].map((e) => `${e}[popover]`).join(", ")}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none } }`), n.css && Yt(e, "ui-sdk-popover-reset", n.css);
}
var fo = /* @__PURE__ */ new WeakSet();
function po(e) {
	ni && !fo.has(e) && (fo.add(e), $t(() => {
		uo(document, e), Qt(document);
	}));
}
function mo(e) {
	let t = globalThis.CloseWatcher;
	if (!t || !/Android/.test(navigator.userAgent)) return;
	let n;
	try {
		n = new t();
	} catch {
		return;
	}
	return n.addEventListener("close", (t) => {
		performance.now() - zi() < 100 || e(t);
	}), () => n?.destroy();
}
var ho = /* @__PURE__ */ new WeakMap(), go = /* @__PURE__ */ new WeakSet(), _o = /* @__PURE__ */ new WeakMap();
function vo(e, t) {
	for (let n = e; n; n = n.parent) if (n === t || go.has(n) && (n.order ?? 0) > (t.order ?? 0)) return !0;
	return !1;
}
function yo(e) {
	let t = va(e.preset, e), n = () => typeof t.tab == "function" ? t.tab(e.modal()) : t.tab, { store: r } = e, i, a, o, s, c, l, u = r.get().open ? "initial" : "imperative", d = t.focusOnMount && r.get().open, f = !1, p = !1, m = !1, h = !0, g, _, v = r.get().open, y = () => void 0, b = [], x = e.returnTrigger ?? e.trigger, S, C, w, T, E = (t, n) => e.onOpenChangeComplete?.(t, n), D = (e) => e || !!a?.el && ni;
	Qa({ store: r }, ["mounted"], (e) => D(e) === e ? { mounted: e } : void 0);
	function O(e) {
		g = e;
		let t = e?.isContentEditable ? e.ownerDocument.getSelection() : null;
		_ = t?.rangeCount && e.contains(t.anchorNode) ? ao(t) : void 0;
		let n = g && Wi(g), r = n ? void 0 : Ki();
		y = n?.returnTarget ?? (() => r);
	}
	let k = r.get().open;
	r.subscribe(() => {
		let { open: n } = r.get();
		if (n === k) return;
		if (k = n, n) {
			if (T?.(!0), e.onOpenChange?.(!0), s?.(), s = void 0, a) for (let e of [a.el, a.backdrop]) e && Ha(e, !0);
			d = !0, f = !0, h = !0;
			let t = ni ? si() : null;
			O(t && t !== t.ownerDocument.body ? t : void 0);
			let n = x();
			v = u === "imperative" || m && !!g && !Wi(g) && !Ki() && !(n && li(n, g));
			let o = !!a;
			r.set({ mounted: !0 }), i ? (o && B(), L()) : ni || (f = !1, E(!0));
			return;
		}
		let p = t.movesFocus && h;
		h = !0, d = !1, f = !1, u = "imperative", m = !1;
		let b = T?.(!1), S = a?.el;
		o && Gi(M());
		let C = y, w = _;
		if (_ = void 0, !S || !ni) {
			e.onOpenChange?.(!1, b), r.set({ mounted: !1 }), E(!1, b);
			return;
		}
		let D = si(), A = e.trigger(), j = !D || D === S.ownerDocument.body || li(S, D) || !!o && Ui(o, D) && !(A && li(A, D));
		e.onOpenChange?.(!1, b), i?.config.onClose?.();
		let N = Fi(), F = [S, ...a?.backdrop ? [a.backdrop] : []], I = F.length, R = F.map((e) => (Ha(e, !1), Ua(e, () => {
			--I > 0 || (s = void 0, r.set({ mounted: !1 }), B(), E(!1, b));
		})));
		if (I > 0 && (s = () => R.forEach((e) => e())), c?.(), c = void 0, l?.(), l = void 0, !p || !j) return;
		if (p === !0) {
			P(S, C, !1, w);
			let e = si();
			setTimeout(() => {
				e && !e.isConnected && oo() && !Ii(N) && P(S, C);
			});
			return;
		}
		if (p === "unless-moved") {
			queueMicrotask(() => {
				let e = si();
				e && e !== S.ownerDocument.body && !li(S, e) || Ii(N) || P(S, C, !1, w);
			});
			return;
		}
		let z = () => {
			ee(), clearTimeout(V), setTimeout(() => {
				let e = si();
				e && e !== S.ownerDocument.body || P(S, C, !1, w);
			});
		}, ee = cn(window, "pointerup", z, { capture: !0 }), V = setTimeout(z, 1e3);
	});
	function A(t, n, r = y, i = !1) {
		let a = () => r(n, i), o = () => N(t, i);
		return v ? [
			() => g,
			a,
			x,
			o,
			e.trigger
		] : [
			x,
			() => g,
			a,
			o,
			e.trigger
		];
	}
	let j = !1;
	function M(e = io, t = !1) {
		if (!j) {
			j = !0;
			try {
				return Za(A(a?.el, e, y, t), e);
			} finally {
				j = !1;
			}
		}
	}
	function N(e, t = !1) {
		let n = b[0]?.node;
		if (n?.isConnected && !e?.contains(n)) {
			for (let t of [...b.slice(1).map((e) => e.node), n.ownerDocument.body]) {
				let r = Ea(t).filter((t) => !e?.contains(t)), i = r.find((e) => q(n, e) && !n.contains(e)) ?? r.filter((e) => q(e, n)).pop();
				if (i) return i;
			}
			return;
		}
		let r = b.findIndex((e, t) => !e.node.isConnected && b[t + 1]?.node.isConnected);
		if (r === -1) return;
		let { next: i, previous: a } = b[r], o = b[r + 1].node, s = (e) => !!e?.isConnected && e.parentNode === o, c = s(i) ? i.previousElementSibling === a : !i && (a ? s(a) && !a.nextElementSibling : !o.firstElementChild);
		if (t && !c) return;
		let l = (e, t) => e.contains(t) || q(e, t), u = s(i) ? (e) => l(i, e) : s(a) ? (e) => q(a, e) && !a.contains(e) : (e) => l(o, e);
		for (let { node: t } of b.slice(r + 1)) {
			let n = Ea(t).filter((t) => !e?.contains(t)), r = s(a) ? n.filter((e) => !l(a, e) || a.contains(e)).pop() : void 0, i = n.find(u) ?? r ?? n[0];
			if (i) return i;
		}
	}
	function P(t, n, r = !1, i, a = e.finalFocus?.() ?? "trigger") {
		if (a === "none") return;
		let o = (e) => {
			if (!io(e) || t.contains(e)) return !1;
			let n = e.ownerDocument.getSelection(), r = i && e === g ? n?.rangeCount && e.contains(n.anchorNode) ? ao(n) : i : void 0;
			if (Kr(e), si() !== e) return !1;
			if (r && e.contains(r.range.startContainer)) {
				let { startContainer: e, startOffset: t, endContainer: i, endOffset: a } = r.range;
				r.backward ? n?.setBaseAndExtent(i, a, e, t) : n?.setBaseAndExtent(e, t, i, a);
			}
			return !0;
		}, s = A(t, o, n, r);
		a !== "trigger" && s.unshift(() => ro(a, t.ownerDocument)), Za(s, o);
	}
	function F(e) {
		if (!d || !a || !r.get().open || !t.movesFocus) return;
		d = !1;
		let n = u === "initial" && t.focusOnMount ? "auto" : qa(u);
		if (n === "none") return;
		let i = () => {
			if (!a || !r.get().open) return;
			let t = n === "popup" ? a.el : e?.();
			t && (qr(t), Xa(t));
		};
		p ? requestAnimationFrame(() => {
			let e = si();
			a && e && li(a.el, e) || i();
		}) : i();
	}
	function I(i, s) {
		let p = [], m = e.trigger(), h = s.host?.() ?? i;
		if (u === "initial" && !g) {
			let e = si();
			O(e && e !== e.ownerDocument.body && !li(i, e) ? e : void 0);
		}
		i.removeAttribute("hidden"), h.removeAttribute("hidden");
		let _ = a?.backdrop;
		if (_) {
			let e = R(_, s.inline);
			p.push(() => {
				e(), z(_);
			});
		}
		if (!s.inline) {
			h.setAttribute("popover", "manual");
			try {
				h.showPopover();
			} catch {}
		}
		if (s.position && e.position) {
			let t = e.position(() => s.anchor?.() ?? e.trigger(), i, s.position);
			S = t.place, C = t.follow, p.push(t, () => S = C = void 0), s.rendered && p.push(s.rendered(t.follow));
		}
		s.inline || ai() || h.style.zIndex || (h.style.zIndex = "2147483000"), p.push(Na(i, f ? () => {
			f = !1, E(!0);
		} : void 0)), Vr();
		let v = e.modal(), y = t.blur, T = e.persistent?.() ?? [], D = (e, t) => e === i && !!t && "clientX" in t && so({
			x: t.clientX,
			y: t.clientY
		}, i.getBoundingClientRect()), k = x() ?? (!m && g?.isConnected ? g : void 0);
		(k || !m) && (b = []);
		for (let e = k ?? null; e && e !== i.ownerDocument.body; e = e.parentElement) b.push({
			node: e,
			next: e.nextElementSibling,
			previous: e.previousElementSibling
		});
		let A = {
			parent: e.parent?.() ?? (m && Wi(m)),
			active: () => r.get().open,
			exiting: () => !r.get().open && r.get().mounted,
			modal: v.consumeOutsidePress,
			blocking: typeof t.blocking == "function" ? t.blocking(v) : t.blocking,
			outsidePress: t.outsidePress,
			shield: t.shield,
			component: e.owner?.component,
			id: e.owner?.id,
			el: i,
			contains: (t, n) => i.contains(t) && !D(t, n) || T.some((e) => e.contains(t)) || (e.contains ? e.contains(t, n) : !!e.trigger()?.contains(t)),
			overBackdrop: (e, t) => !!a?.backdrop && !so({
				x: e,
				y: t
			}, a.backdrop.getBoundingClientRect()) && so({
				x: e,
				y: t
			}, i.getBoundingClientRect()),
			returnTarget: M,
			onOutsidePress: (t) => {
				let n = t.composedPath()[0];
				e.close("outside-press", {
					event: t,
					focus: Ja({
						type: t.type,
						focusable: !!n?.closest?.(no),
						consumed: v.consumeOutsidePress
					})
				});
			},
			onEscape: (t) => {
				t.preventDefault(), e.onEscape ? e.onEscape(t) : e.close("escape-key", {
					event: t,
					focus: !0
				});
			},
			onBlur: y === "never" ? void 0 : y === "always" ? (t) => e.close("window-blur", {
				event: t,
				focus: !1
			}) : ((t) => setTimeout(() => {
				let n = co(i) ?? i.ownerDocument.activeElement;
				n?.tagName === "IFRAME" && !i.contains(n) && e.close("focus-out", {
					event: t,
					focus: !1
				});
			}))
		};
		o = A, ho.set(A, [i, ..._ ? [_] : []]), p.push(Zi(A)), _o.set(A, {
			inside: (e) => e.contains(i) || !!m && e.contains(m),
			again: () => {
				let e = si();
				B();
				for (let e of [h, _]) try {
					e?.hidePopover();
				} catch {}
				L(), e && e !== si() && e.focus({ preventScroll: !0 });
			}
		}), v.inertAndLock && go.add(A);
		for (let t of [e.onShow, s.onShow]) {
			let e = t?.(A);
			e && p.push(e);
		}
		let j, N, P, I = () => {
			let e = [
				i,
				...a?.backdrop ? [a.backdrop] : [],
				...T
			];
			m && t.keepTrigger && e.push(m);
			for (let t of Ri()) t !== A && vo(t, A) && e.push(...ho.get(t) ?? []);
			j = $i(i.ownerDocument, i);
			let n = ma(e);
			A.keep = n.keep, c = N = n;
		}, ee = () => {
			P?.(), N?.(), j?.(), c === N && (c = void 0), N = j = A.keep = void 0;
		};
		v.inertAndLock && (P = en(() => {
			if (P = void 0, !r.get().open) return;
			let e = si();
			I(), n() === "trap" && e && !io(e) && (d = !0, F(s.initialFocus));
		})), w = () => {
			let n = e.modal();
			A.modal = n.consumeOutsidePress, A.blocking = typeof t.blocking == "function" ? t.blocking(n) : t.blocking, n.inertAndLock ? go.add(A) : go.delete(A), n.inertAndLock && !v.inertAndLock && r.get().open ? I() : !n.inertAndLock && v.inertAndLock && ee(), v = n;
		}, p.push(ee, () => w = void 0);
		let V = new Set(Ri());
		for (let e = A.parent; e; e = e.parent) V.add(e);
		V.delete(A);
		for (let e of V) if (e.keep && vo(A, e)) for (let t of [i, ..._ ? [_] : []]) p.push(e.keep(t));
		if (n() === "flow" && t.dismissOnFocusLoss) {
			let t;
			p.push(cn(i.ownerDocument, "mousedown", (e) => {
				t = e, setTimeout(() => {
					t === e && (t = void 0);
				});
			}, { capture: !0 }), cn(i.ownerDocument, "focusin", (n) => {
				let a = co(i) ?? n.target;
				r.get().open && !Ui(A, a) && (t && A.contains(a, t) || e.close("focus-out", {
					event: n,
					focus: !1
				}));
			}));
		}
		if (p.push(ja(i, () => n() === "trap")), t.closeWatcher) {
			let t = mo((t) => e.close("back", {
				event: t,
				focus: !0
			}));
			t && (l = t, p.push(() => {
				t(), l === t && (l = void 0);
			}));
		}
		let H = (t) => {
			let n = t.target, r = t.submitter;
			(r?.getAttribute("formmethod") ?? n.getAttribute("method"))?.toLowerCase() === "dialog" && Wi(n) === A && (t.preventDefault(), e.close("close-press", {
				event: t,
				focus: !0,
				returnValue: r?.value || void 0
			}));
		};
		i.addEventListener("submit", H), p.push(() => i.removeEventListener("submit", H)), r.get().open && !d && n() === "trap" && oo() && (d = !0);
		for (let e of Ri()) {
			let t = _o.get(e);
			e !== A && t?.inside(i) && t.again();
		}
		return queueMicrotask(() => F(s.initialFocus)), () => {
			if (p.forEach((e) => e()), o === A && (o = void 0), !r.get().mounted && !s.inline) try {
				h.hidePopover();
			} catch {}
		};
	}
	function L() {
		if (!i || a) return;
		let { el: e, config: t } = i;
		a = {
			el: e,
			cleanup: () => {},
			backdrop: t.backdrop?.()
		}, a.cleanup = I(e, t);
	}
	function R(e, t = !1) {
		if (e.removeAttribute("hidden"), t) return Na(e);
		e.setAttribute("popover", "manual");
		try {
			e.showPopover();
		} catch {}
		return !ai() && !e.style.zIndex && (e.style.zIndex = "2147483000"), Na(e);
	}
	function z(e) {
		if (!r.get().mounted) try {
			e.hidePopover();
		} catch {}
	}
	function B() {
		if (!a) return;
		let { cleanup: e } = a;
		a = void 0, e();
	}
	function ee(t) {
		if (t.key === "Escape" && o) return Xi(o, t);
		let r = a?.el;
		if (t.key !== "Tab" || !r) return;
		let i = n();
		if (i === "native") return;
		if (i === "close") return e.close("focus-out", {
			event: t,
			focus: !1
		});
		let s = Ea(r), c = Da(r), l = c[0], u = c.at(-1), d = si(), f = !l || d === l || d === r, p = !u || d === u, m = i === "trap" ? Oa(s, r) : [];
		if (m.length) {
			let e = [...m, ...s.filter((e) => !m.includes(e))], n = e.indexOf(d), i = d === r ? e.at(t.shiftKey ? -1 : 0) : e.at((n + (t.shiftKey ? -1 : 1)) % e.length), a = m.includes(d) || !!i && m.includes(i), o = d?.shadowRoot, c = !t.shiftKey && !!o && Ea(o).length > 0;
			if (d !== r && (n < 0 || !a || c)) return;
			t.preventDefault(), i?.focus({ preventScroll: !0 });
			return;
		}
		if (i === "trap") {
			if (t.shiftKey ? f : p) {
				t.preventDefault(), ((t.shiftKey ? u : l) ?? r).focus({ preventScroll: !0 });
				return;
			}
			let e = s.indexOf(d), n = e < 0 ? void 0 : s[e + (t.shiftKey ? -1 : 1)], i = n && !n.checked ? Ta(n) : [];
			i.some((e) => e.checked) && !i.includes(d) && (t.preventDefault(), n?.focus({ preventScroll: !0 }));
			return;
		}
		let h = e.trigger();
		if (h) {
			if (t.shiftKey && f) t.preventDefault(), h.focus({ preventScroll: !0 });
			else if (!t.shiftKey && p) {
				let e = ka(h, r);
				if (!e) return;
				t.preventDefault(), e.focus();
			}
		}
	}
	return {
		bind(n, o = {}) {
			let s = !1, c = ba(n), l = () => {
				i = {
					el: n,
					config: o
				}, r.get().mounted && (a && a.el !== n && B(), L());
			};
			return n.isConnected ? l() : queueMicrotask(() => {
				!s && n.isConnected && l();
			}), () => {
				s = !0;
				let o = e.finalFocus?.() ?? "trigger";
				if (c(), i?.el === n && (i = void 0, a?.el === n)) {
					let e = si(), a = r.get().open && t.movesFocus && (!e || e === n.ownerDocument.body || li(n, e)), s = y;
					if (B(), a) {
						let e = _;
						_ = void 0, queueMicrotask(() => {
							!i && !n.isConnected && oo() && P(n, s, !0, e, o);
						});
					}
				}
			};
		},
		keydown: ee,
		triggerKeydown(e) {
			let t = a?.el;
			e.key === "Tab" && !e.shiftKey && t && r.get().open && n() === "flow" && (e.preventDefault(), (Da(t)[0] ?? t).focus({ preventScroll: !0 }));
		},
		opening(e, t) {
			u = e, p = t?.type === "pointerdown", m = t?.type === "keydown";
		},
		opener: () => u,
		observe(e) {
			T = e;
		},
		requestClose: (t, n) => e.close(t, {
			event: n,
			focus: !0
		}),
		returnFocus(e) {
			h = e;
		},
		initialFocus: F,
		place: () => S?.(),
		checkPlacement: () => C?.(),
		updateModal: () => w?.(),
		layer: () => o,
		element: () => a?.el,
		mountedAs: D,
		backdrop(e) {
			if (!a || a.backdrop === e) return () => {};
			let { el: t } = a, n = i?.config.host?.() ?? t, r = !!i?.config.inline;
			a.backdrop = e;
			let s = R(e, r), c = si();
			if (!r) try {
				n.hidePopover(), n.showPopover();
			} catch {}
			c && c !== si() && c.focus({ preventScroll: !0 });
			let l = o?.keep?.(e);
			return () => {
				l?.(), s(), a?.backdrop === e && (a.backdrop = void 0), z(e);
			};
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/bound-keys.js
var bo = /* @__PURE__ */ new WeakMap();
function xo(e, t) {
	let n = bo.get(e);
	if (n) {
		n.push(t);
		return;
	}
	let r = [t];
	bo.set(e, r), Wt(() => {
		bo.delete(e);
		let t = {};
		for (let e of r) e(t);
		e.set(t);
	});
}
function So(e, t, { now: n = !1 } = {}) {
	let r = (r) => n ? e.set({ [t]: r }) : xo(e, (e) => e[t] = r);
	return r(!0), () => r(!1);
}
function Co(e, t) {
	xo(e, (n) => {
		n[t] === void 0 && e.get()[t] === null && (n[t] = !1);
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/elements.js
function wo(e, t) {
	return J([...e.parts()].filter((e) => e.slot === t && !!e.el?.isConnected)).map(({ el: e, key: t, props: n }) => ({
		el: e,
		key: t,
		props: n
	}));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-steps.js
function To(e, t) {
	return dt(Promise.resolve({
		reason: e,
		source: Jr(e, t)
	}));
}
function Eo(e) {
	let { popup: t, store: n, rules: r = {} } = e, i = "imperative", a, o, s;
	t.observe((e) => {
		let t = e ? void 0 : o ?? {
			reason: i,
			source: "programmatic"
		};
		if (o = void 0, t) return a?.resolve(t), a = void 0, t;
	}), e.onDestroy(() => {
		a?.resolve({
			reason: "unmount",
			source: "programmatic"
		}), a = void 0;
	});
	function c(e) {
		if (!a) {
			let e;
			a = {
				promise: dt(new Promise((t) => e = t)),
				resolve: e
			};
		}
		if (e && !e.aborted) {
			let n = () => t.requestClose("imperative");
			e.addEventListener("abort", n, { once: !0 }), a.promise.then(() => e.removeEventListener("abort", n));
		}
		return a.promise;
	}
	function l(e = {}, t) {
		return u(e, t).result;
	}
	function u(a, o) {
		let { event: l, signal: u } = a;
		if (u?.aborted) return {
			opened: !1,
			result: To(i)
		};
		let d = a.reason ?? (l ? "trigger-press" : i), f = o ?? d, p = {
			...a,
			reason: f,
			payloadReason: d
		}, m = !1, h = (n = a.by ?? "imperative") => {
			s = a.anchor;
			let r = e.payload?.opening(a.trigger, a.payload, {
				reason: d,
				event: l
			});
			return t.opening(n, l), m = e.change(!0, {
				reason: f,
				event: l
			}), m || r?.(), m;
		};
		return n.get().open ? (t.opener() === "hover" && a.by !== "hover" && t.opening(a.by ?? "imperative", l), a.trigger === void 0 && e.payload?.reopening(a, { reason: d }) && a.anchor && (s = a.anchor), r.reopen?.(p, h), {
			opened: m,
			result: c(u)
		}) : (r.open ? r.open(p, h) : h(), {
			opened: m,
			result: m ? c(u) : To(f, l)
		});
	}
	function d(a = {}) {
		if (!n.get().open) return !1;
		let { event: s, returnValue: c } = a, l = a.reason ?? i;
		if (e.dismissal && !e.dismissal.allows(l, s)) return !1;
		let u = !1, d = () => {
			o = {
				reason: l,
				source: Jr(l, s),
				returnValue: c
			}, t.returnFocus(a.focus ?? e.returnFocus ?? !0);
			let n = e.change(!1, {
				reason: l,
				event: s,
				...c !== void 0 && { returnValue: c }
			});
			return n || (t.returnFocus(!0), o = void 0), u = n, n;
		};
		return r.close ? r.close({
			...a,
			reason: l
		}, d) : d(), u;
	}
	function f({ trigger: t, payload: n, anchor: r, reason: i, event: a }) {
		s = r, e.payload?.handOver(t, n, {
			reason: i,
			event: a
		});
	}
	let p = (e, t) => u({
		reason: i,
		event: t
	}, e).opened;
	return {
		api: {
			isOpen: () => n.get().open,
			setOpen: (e, { reason: t, event: n } = {}) => e ? p(t, n) : d({
				reason: t,
				event: n
			}),
			open: (e = {}) => l({
				...e,
				reason: e.reason ?? i
			}),
			close: ({ reason: e, event: t, returnValue: n } = {}) => d({
				reason: e,
				event: t,
				returnValue: n
			}),
			toggle: ({ reason: e, event: t } = {}) => n.get().open ? d({
				reason: e,
				event: t
			}) : p(e, t)
		},
		show: l,
		attempt: u,
		hide: d,
		takeOver: f,
		result: c,
		anchor: () => s
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/create-popup.js
function Do(e, t) {
	let n = e, { store: r, element: i, options: a } = n, { preset: o } = t, s = t.slot ?? "content", c = t.trigger ?? "trigger", l = Xr(n), u = (e) => e !== void 0 && n.props(s, e) || wo(n, s)[0]?.props || n.props(s) || {}, d = () => {
		if (_?.trigger) return _.trigger();
		let e = r.get().trigger;
		return e !== null && i(c, e) || i(c);
	}, f = null, p, m = () => {
		let e = r.get().trigger;
		if (_?.trigger || e === null || e === f) return d();
		let t = p ?? wo(n, c).length <= 1;
		return i(c, e) ?? (t ? i(c) : void 0);
	}, h = r.get().open;
	r.subscribe(() => {
		let { open: e, trigger: t } = r.get();
		e !== h && (h = e, e && (f = t !== null && !i(c, t) ? t : null, p = wo(n, c).length <= 1));
	});
	let g = {
		label: n.label,
		role: t.role ?? o.role,
		store: r,
		options: a,
		onOptions: n.onOptions,
		onDestroy: n.onDestroy,
		element: i,
		parts: n.parts,
		preset: o,
		get popup() {
			return O;
		},
		get control() {
			return k;
		},
		triggerElement: d,
		triggerSlot: c,
		triggerDisabled: (e) => !!n.props(c, e)?.disabled,
		contentProps: u
	}, _ = g.rules = t.rules?.(g), v = o.dismissal?.(a, _), y = o.presentation?.(g, v), b = o.press?.(g), x = o.group?.(g), S = o.hover?.(g, x), C = o.focus?.(g), w = o.triggerName?.(g);
	o.resetStyles?.prepare(n.label, s), o.placement?.prepare();
	function T(e, t) {
		if (o.modal !== void 0) return { modal: e.modal ?? (t.presentation === "sheet" || o.modal) };
	}
	function E() {
		let e = T(a(), r.get());
		e && r.set(e);
	}
	function D(e, t) {
		_?.dismiss ? _.dismiss(e, t) : k.hide({
			reason: e,
			...t
		});
	}
	let O = yo({
		...t.behavior,
		preset: o.behavior,
		position: o.placement?.position,
		owner: {
			component: n.label,
			id: n.id
		},
		store: r,
		trigger: d,
		returnTrigger: m,
		contains: (e, t) => _?.contains ? _.contains(e, t) : !!d()?.contains(e) || !!b?.contains(e, t),
		close: D,
		modal: () => _?.modal?.() ?? Wa(r.get().modal),
		parent: () => _?.parent?.(),
		persistent: () => _?.persistent?.() ?? [],
		finalFocus: () => u().finalFocus,
		onEscape: (e) => _?.onEscape ? _.onEscape(e) : D("escape-key", {
			event: e,
			focus: !0
		}),
		onShow: (e) => _?.onShow?.(e),
		onOpenChange(e, t) {
			_?.onOpenChange?.(e, t), x?.change(e), e ? (y?.open(), E()) : (S?.clear(), C?.clear());
		},
		onOpenChangeComplete(e, t) {
			_?.onOpenChangeComplete?.(e, t), a().onOpenChangeComplete?.(e);
		}
	}), k = Eo({
		dismissal: v,
		popup: O,
		store: r,
		payload: o.payload?.(r, (e, t) => l("payload", e, t)),
		change: (e, t) => l("open", e, {
			...t,
			..._?.details?.()
		}),
		onDestroy: n.onDestroy,
		get returnFocus() {
			return _?.returnFocus;
		},
		rules: {
			open(e, t) {
				S?.clear(), x?.opening(e.event), _?.open ? _.open(e, t) : t();
			},
			reopen(e) {
				if (S?.clear(), _?.reopen) return _.reopen(e);
				let { trigger: t, payload: n, payloadReason: i, event: a } = e;
				t !== void 0 && t !== r.get().trigger && k.takeOver({
					trigger: t,
					payload: n,
					reason: i,
					event: a
				});
			},
			close: (e, t) => _?.close ? _.close(e, t) : t()
		}
	});
	E(), Vt(n, ["modal"], (e, t, n) => T(n, {
		...t,
		...e
	}));
	let A = r.get().modal;
	r.subscribe(() => {
		let { modal: e } = r.get();
		e !== A && (A = e, O.updateModal());
	});
	let j = {
		dismissal: v,
		presentation: y,
		press: b,
		group: x,
		hover: S,
		focus: C,
		triggerName: w,
		rules: _
	};
	return {
		...k.api,
		getPayload: () => r.get().payload,
		focus: () => d()?.focus(),
		internal: Object.assign(g, j)
	};
}
function Oo(e) {
	let t = e.open ?? e.defaultOpen ?? !1;
	return {
		open: t,
		mounted: t,
		trigger: null,
		payload: void 0,
		titled: null,
		described: !1,
		modal: !1,
		presentation: "popover"
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/dismissal.js
function ko(e, t = {}) {
	let n = () => e().dismissible !== !1, r = (t, n) => e().onDismissAttempt?.({
		reason: t,
		event: n
	});
	return {
		allows(e, i) {
			let a = t.refusal?.(e) ?? (qe(e) && !n() ? "attempt" : void 0);
			return !a || (a === "attempt" && e !== "focus-out" && e !== "window-blur" && (r(e, i), t.refused?.(e)), !1);
		},
		sheet: {
			dismissible: n,
			onDismissAttempt: (e) => r("swipe", e)
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/sides.js
function Ao(e, t = !1) {
	return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
var jo, Mo = o((() => {
	jo = {
		top: "bottom",
		bottom: "top",
		left: "right",
		right: "left"
	};
}));
// node_modules/@ui-sdk/core/dist/foundation/platform/anchoring.js
Mo();
var No;
function Po() {
	return No ??= typeof CSS < "u" && typeof CSS.supports == "function" && [
		"position-anchor: --a",
		"position-try-fallbacks: flip-y",
		"position-visibility: always"
	].every((e) => CSS.supports(e));
}
var Fo = (e) => {
	let t = document.documentElement;
	return !e.x && !e.y && Math.abs(e.width - t.clientWidth) < 1 && Math.abs(e.height - t.clientHeight) < 1;
};
function Io(e, t, n, r, i) {
	if (!Po() || e.getRootNode() !== n.getRootNode() || !(t.width || t.height) || !Fo(i)) return !1;
	let a = (e) => e.split(",").some((e) => parseFloat(e) > 0);
	return !a(r.transitionDuration) && (r.animationName === "none" || !a(r.animationDuration));
}
function Lo(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o, collisionPadding: s } = r, c = t === "top" || t === "bottom", [l, u] = c ? ["left", "right"] : ["top", "bottom"], d = c ? i.width : i.height, f = n === "start" ? `anchor(${l}) + ${o}px` : n === "end" ? `anchor(${u}) - ${d + o}px` : `anchor(center) - ${d / 2 - o}px`, p = jo[t];
	return {
		[p]: `round(anchor(${t}), 1px)`,
		[t]: "auto",
		[`margin-${p}`]: `${a}px`,
		[`margin-${t}`]: `${s}px`,
		[l]: `round(min(max(${f}, min(${s}px, anchor(${u}))), max(100% - ${d + s}px, anchor(${l}) - ${d}px)), 1px)`,
		"position-anchor": e,
		"position-try-fallbacks": c ? "flip-y" : "flip-x",
		"position-visibility": "always"
	};
}
var Ro = /* @__PURE__ */ new WeakMap(), zo = 0;
function Bo(e) {
	let t = Ro.get(e);
	if (t || (t = `--ui-anchor-${++zo}`, Ro.set(e, t)), !e.style.getPropertyValue("anchor-name").split(",").some((e) => e.trim() === t)) {
		let n = getComputedStyle(e).getPropertyValue("anchor-name");
		e.style.setProperty("anchor-name", n && n !== "none" ? `${n}, ${t}` : t);
	}
	return t;
}
function Vo(e) {
	let t = Ro.get(e), n = e.style.getPropertyValue("anchor-name").split(",").map((e) => e.trim()).filter((e) => e && e !== t);
	n.length ? e.style.setProperty("anchor-name", n.join(", ")) : e.style.removeProperty("anchor-name"), e.getAttribute("style") || e.removeAttribute("style");
}
// node_modules/@ui-sdk/core/dist/foundation/platform/moves.js
var Ho = /* @__PURE__ */ new Map(), Uo = () => {}, Wo = Uo, Go = (e) => Ho.forEach((t, n) => e.target instanceof Node && t?.contains(e.target) || n()), Ko = (e) => Ho.forEach((t, n) => e.some((e) => e.attributeName != "aria-activedescendant" && !t?.contains(e.target)) && n());
function qo() {
	let e = new AbortController(), t = {
		capture: !0,
		passive: !0,
		signal: e.signal
	}, n = [
		[document, [
			"scroll",
			"load",
			"input",
			"pointermove",
			"focusin",
			"transitionstart",
			"animationstart"
		]],
		[window, ["resize"]],
		[window.visualViewport, ["resize", "scroll"]],
		[document.fonts, ["loadingdone"]]
	];
	for (let [e, r] of n) for (let n of r) e?.addEventListener(n, Go, t);
	let r = new MutationObserver(Ko);
	return r.observe(document, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		e.abort(), r.disconnect();
	};
}
var Jo = /* @__PURE__ */ new Map();
function Yo(e) {
	let t = new AbortController(), n = {
		capture: !0,
		passive: !0,
		signal: t.signal
	};
	for (let t of [
		"scroll",
		"load",
		"transitionstart",
		"animationstart"
	]) e.addEventListener(t, Go, n);
	let r = new MutationObserver(Ko);
	return r.observe(e, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		t.abort(), r.disconnect();
	};
}
function Xo(e) {
	let t = [];
	for (let n = e; n;) n.nodeType === 11 && "host" in n ? (t.push(n), n = n.host) : n = n.assignedSlot ?? n.parentNode;
	return t;
}
function Zo(e) {
	let t = [...e];
	for (let e of t) {
		let t = Jo.get(e) ?? {
			count: 0,
			stop: Yo(e)
		};
		t.count++, Jo.set(e, t);
	}
	return () => {
		for (let e of t.splice(0)) {
			let t = Jo.get(e);
			--t.count || (t.stop(), Jo.delete(e));
		}
	};
}
function Qo(e, t) {
	Ho.size || (Wo = qo());
	let n = typeof ResizeObserver == "function" ? new ResizeObserver(e) : void 0;
	return t && n?.observe(t), Ho.set(e, n && t), () => {
		n?.disconnect(), Ho.delete(e), Ho.size || (Wo(), Wo = Uo);
	};
}
Mo(), sn();
function $o(e) {
	let t = e;
	if (!e.getClientRects().length && (getComputedStyle(e).display !== "contents" || (t = e.ownerDocument.createRange(), t.selectNodeContents(e), !t.getClientRects().length))) return;
	let { x: n, y: r, width: i, height: a } = t.getBoundingClientRect();
	return {
		x: n,
		y: r,
		width: i,
		height: a
	};
}
function es(e) {
	let t = "getBoundingClientRect" in e ? e.getBoundingClientRect() : {
		width: 0,
		height: 0,
		...e
	};
	return {
		x: t.x,
		y: t.y,
		width: t.width,
		height: t.height,
		left: t.x,
		top: t.y,
		right: t.x + t.width,
		bottom: t.y + t.height
	};
}
var ts = (e) => e === "top" || e === "bottom";
function ns(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o } = i, s = n === "top" || n === "bottom", c = 0, l = 0;
	return n === "bottom" && (l = e.y + e.height + a), n === "top" && (l = e.y - t.height - a), n === "right" && (c = e.x + e.width + a), n === "left" && (c = e.x - t.width - a), s ? (r === "start" && (c = e.x + o), r === "center" && (c = e.x + e.width / 2 - t.width / 2 + o), r === "end" && (c = e.x + e.width - t.width - o)) : (r === "start" && (l = e.y + o), r === "center" && (l = e.y + e.height / 2 - t.height / 2 + o), r === "end" && (l = e.y + e.height - t.height - o)), {
		x: c,
		y: l
	};
}
function rs(e, t, n, r, i) {
	return e === "bottom" ? t.y + n.height - (r.y + r.height - i) : e === "top" ? r.y + i - t.y : e === "right" ? t.x + n.width - (r.x + r.width - i) : r.x + i - t.x;
}
function is(e, t, n, r) {
	let { sideOffset: i, collisionPadding: a } = r, o = e === "bottom" ? n.y + n.height - a - (t.y + t.height + i) : e === "top" ? t.y - i - a - n.y : n.height - a * 2, s = e === "right" ? n.x + n.width - a - (t.x + t.width + i) : e === "left" ? t.x - i - a - n.x : n.width - a * 2;
	return {
		width: Math.max(0, s),
		height: Math.max(0, o)
	};
}
var as = (e, t, n = !1) => n && ts(e) && t !== "center" ? t === "start" ? "end" : "start" : t, os = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function ss(e, t, n, r) {
	let i = {
		x: 0,
		y: 0,
		...n
	}, a = {
		...r,
		side: Ao(r.side, r.rtl)
	}, o = as(a.side, a.align, a.rtl), s = a.side, c = ns(e, t, s, o, a), l = rs(s, c, t, i, a.collisionPadding);
	if (l > 0) {
		let n = jo[s], r = ns(e, t, n, o, a);
		rs(n, r, t, i, a.collisionPadding) < l && (s = n, c = r);
	}
	let u = a.collisionPadding, d = is(s, e, i, a);
	if (rs(s, c, t, i, u) > 0 && ((s === "top" || s === "bottom") && t.height && e.height >= t.height ? (c.y = os(os(c.y, i.y + u, i.y + i.height - t.height - u), e.y, e.y + e.height - t.height), d.height = Math.max(0, i.height - u * 2)) : (s === "left" || s === "right") && t.width && e.width >= t.width && (c.x = os(os(c.x, i.x + u, i.x + i.width - t.width - u), e.x, e.x + e.width - t.width), d.width = Math.max(0, i.width - u * 2))), s === "top" || s === "bottom") {
		let n = os(c.x, i.x + u, i.x + i.width - t.width - u);
		c.x = n === c.x ? n : os(n, e.x - t.width, e.x + e.width);
	} else {
		let n = os(c.y, i.y + u, i.y + i.height - t.height - u);
		c.y = n === c.y ? n : os(n, e.y - t.height, e.y + e.height);
	}
	return {
		...c,
		side: s,
		align: a.align,
		available: d
	};
}
var cs = 3, ls = 500, us = ["--available-height", "--available-width"], ds = !1;
function fs() {
	ds || (ds = !0, $t(() => qt(us)));
}
function ps(e) {
	let t = /* @__PURE__ */ new Map(), n = (e, n) => t.get(e) !== n && (t.set(e, n), !0);
	return {
		style(t, r) {
			n(`style:${t}`, r) && e.style.setProperty(t, r);
		},
		attribute(t, r) {
			n(t, r) && (r === null ? e.removeAttribute(t) : e.setAttribute(t, r));
		},
		reset: () => t.clear()
	};
}
function ms() {
	let e = window.visualViewport;
	return {
		x: e?.offsetLeft ?? 0,
		y: e?.offsetTop ?? 0,
		width: e?.width ?? document.documentElement.clientWidth,
		height: e?.height ?? document.documentElement.clientHeight
	};
}
function hs(e, t, n = {}) {
	let r = () => typeof n == "function" ? n() : n, i = () => typeof e == "function" ? e() : e, a = (e) => ({
		side: e.side ?? "bottom",
		align: e.align ?? "start",
		sideOffset: Number(e.sideOffset ?? 4),
		alignOffset: Number(e.alignOffset ?? 0),
		collisionPadding: Number(e.collisionPadding ?? 8)
	});
	qt(us), Object.assign(t.style, {
		position: "fixed",
		inset: "auto",
		margin: "0",
		left: "0",
		top: "0"
	});
	let o = ps(t), s = getComputedStyle(t), c, l = "", u = !1, d = !1, f = !1, p = [], m = () => {}, h = !1, g, _ = {
		left: "0",
		top: "0"
	}, v, y = /* @__PURE__ */ new Set();
	function b(e = {
		left: "0",
		top: "0"
	}) {
		g && Vo(g.anchor), g = void 0;
		for (let e of y) o.style(e, "");
		y.clear(), l = "", o.style("inset", "auto"), o.style("margin", "0"), o.style("left", e.left), o.style("top", e.top);
	}
	function x() {
		if (f) return !1;
		let e = r(), n = a(e), S = Number(e.arrowPadding ?? 6), C = i();
		if (!C) return !1;
		let w = "nodeType" in C ? C : void 0, T = w && $o(w);
		if (w && u && (!w.isConnected || !T)) return g && b(_), !1;
		let E = w ? Xo(w) : [];
		(E.length !== p.length || E.some((e, t) => e !== p[t])) && (m(), p = E, m = Zo(E)), d = !w && "getBoundingClientRect" in C;
		let D = ms();
		if (g && (w !== g.anchor || !Fo(D)) && b(), h) g && Bo(g.anchor);
		else if (h = !0, w && T && Io(w, T, t, s, D)) g = {
			anchor: w,
			name: Bo(w)
		};
		else for (let e of gs) t.style.getPropertyValue(e) && t.style.removeProperty(e);
		let O = !u, k = t.style.transition;
		O && (t.style.transition = "none");
		let A = es(T ?? C), j = {
			width: t.offsetWidth,
			height: t.offsetHeight
		}, M = _s(e), N = M ? {
			width: M.offsetWidth,
			height: M.offsetHeight
		} : void 0, P = [
			A.x,
			A.y,
			A.width,
			A.height,
			j.width,
			j.height,
			D.x,
			D.y,
			D.width,
			D.height,
			N?.width,
			N?.height,
			...Object.values(n),
			S
		].join();
		if (P === l && (!M || M === c?.el)) return !1;
		l = P;
		let F = {
			left: t.clientLeft,
			top: t.clientTop,
			width: t.clientWidth,
			height: t.clientHeight
		}, I = s.direction === "rtl", L = ys(s, j);
		if (g) {
			let e = Ao(n.side, I), t = Lo(g.name, e, as(e, n.align, I), n, L);
			for (let [e, n] of Object.entries(t)) y.add(e), o.style(e, n);
		}
		let R = xs(t.getBoundingClientRect(), L, s), { scale: z } = R, B = {
			width: L.width * z.x,
			height: L.height * z.y
		}, ee = {
			...n,
			sideOffset: n.sideOffset * (ts(n.side) ? z.y : z.x),
			alignOffset: n.alignOffset * (ts(n.side) ? z.x : z.y),
			rtl: I
		}, V = {
			x: A.x,
			y: A.y,
			width: A.width,
			height: A.height
		}, H = ss(V, B, D, ee), te = v;
		v = V;
		let U = (e) => Math.abs(R.x - e.x) <= 1 && Math.abs(R.y - e.y) <= 1;
		if (g) {
			let e = U(H), n = !e && !!te && U(ss(te, B, D, ee));
			if (!e && !n) return b(), t.style.transition = k, x();
			n && (l = ""), _ = {
				left: `${parseFloat(s.left) + parseFloat(s.marginLeft)}px`,
				top: `${parseFloat(s.top) + parseFloat(s.marginTop)}px`
			};
		} else {
			let e = {
				x: R.x - (parseFloat(s.left) || 0) * z.x,
				y: R.y - (parseFloat(s.top) || 0) * z.y
			}, n = t.ownerDocument.defaultView?.devicePixelRatio || 1, r = (e) => Math.round(e * n) / n;
			o.style("left", `${r((H.x - e.x) / z.x)}px`), o.style("top", `${r((H.y - e.y) / z.y)}px`);
		}
		let W = ts(H.side) ? z.x : z.y;
		O && (u = !0, s.left, t.style.transition = k), o.attribute("data-side", H.side), o.attribute("data-align", H.align), o.style("--available-height", `${H.available.height / z.y}px`), o.style("--available-width", `${H.available.width / z.x}px`), o.style("--anchor-width", `${A.width / z.x}px`), o.style("--anchor-height", `${A.height / z.y}px`);
		let [ne, re] = ws(H.side, H.align, I, A, B, H);
		o.style("--transform-origin", `${Math.round(ne / z.x)}px ${Math.round(re / z.y)}px`);
		let ie = {
			x: H.x + F.left * z.x,
			y: H.y + F.top * z.y,
			width: F.width * z.x,
			height: F.height * z.y
		}, G = Cs(A, ie, H.side, S * W);
		if (o.style("--arrow-offset", `${Math.round(G / W)}px`), M && N) {
			let e = Ss(A, {
				...ie,
				...B
			}, {
				width: N.width * z.x,
				height: N.height * z.y
			}, H.side, S * W), t = Math.round(e.offset / W);
			c?.el !== M && (c = {
				el: M,
				write: ps(M)
			});
			let { write: n } = c;
			n.style("position", "absolute"), n.style("left", ts(H.side) ? `${t}px` : ""), n.style("top", ts(H.side) ? "" : `${t}px`), n.attribute("data-side", H.side), n.attribute("data-align", H.align), n.attribute("data-arrow-clamped", e.clamped ? "" : null);
		}
		return !0;
	}
	let S = 0, C = 0;
	function w() {
		S = 0, C = x() ? 0 : C + 1, (C < cs || d) && (S = requestAnimationFrame(w));
	}
	function T() {
		C = 0, S ||= requestAnimationFrame(w);
	}
	let E = Qo(T, t), D = setInterval(() => S || x() && T(), ls);
	x(), T();
	let O = () => {
		cancelAnimationFrame(S), clearInterval(D), E(), m(), p = [], f = !0;
	}, k = r(), A = vs(k), j = _s(k);
	function M() {
		let e = r(), t = vs(e), n = _s(e);
		(t !== A || n !== j) && (A = t, j = n, T());
	}
	return Object.assign(O, {
		follow: M,
		place() {
			u = !1, l = "", o.reset(), c?.write.reset(), x();
		}
	});
}
var gs = [
	"position-anchor",
	"position-try-fallbacks",
	"position-visibility"
], _s = (e) => typeof e.arrow == "function" ? e.arrow() : e.arrow, vs = (e) => [
	e.side,
	e.align,
	e.sideOffset,
	e.alignOffset,
	e.collisionPadding,
	e.arrowPadding
].join();
function ys(e, t) {
	let n = (t) => parseFloat(e.getPropertyValue(t)) || 0, r = (t, r) => e.boxSizing === "border-box" ? 0 : n(`padding-${t}`) + n(`padding-${r}`) + n(`border-${t}-width`) + n(`border-${r}-width`), i = parseFloat(e.width) + r("left", "right"), a = parseFloat(e.height) + r("top", "bottom"), o = {
		width: Math.abs(i - t.width) < 1,
		height: Math.abs(a - t.height) < 1
	};
	return {
		width: o.width ? i : t.width,
		height: o.height ? a : t.height,
		exact: o
	};
}
var bs = (e) => {
	let t = parseFloat(e) || 0;
	return e.endsWith("turn") ? t * 2 * Math.PI : e.endsWith("grad") ? t * Math.PI / 200 : e.endsWith("rad") ? t : t * Math.PI / 180;
};
function xs(e, t, n) {
	let [r = 0, i = 0] = n.transformOrigin.split(" ").map((e) => parseFloat(e) || 0), a = (e, t) => e ? e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0 : 0, o = n.translate && n.translate !== "none" ? n.translate.split(" ") : [], s = a(o[0], t.width), c = a(o[1], t.height), l = n.rotate && n.rotate !== "none" ? n.rotate.split(" ") : [], [u, d, f] = {
		x: [
			1,
			0,
			0
		],
		y: [
			0,
			1,
			0
		],
		z: [
			0,
			0,
			1
		]
	}[l[0]] ?? (l.length === 4 ? l.slice(0, 3).map(parseFloat) : [
		0,
		0,
		1
	]), p = Math.hypot(u, d, f) || 1, [m, h, g] = [
		u / p,
		d / p,
		f / p
	], _ = l.length ? bs(l[l.length - 1]) : 0, [v, y] = [Math.cos(_), Math.sin(_)], b = [
		v + (1 - v) * m * m,
		(1 - v) * m * h - y * g,
		(1 - v) * m * h + y * g,
		v + (1 - v) * h * h
	], [x = 1, S = x] = n.scale && n.scale !== "none" ? n.scale.split(" ").map(parseFloat) : [], C = /^matrix(3d)?\((.*)\)$/.exec(n.transform ?? ""), w = C?.[2].split(",").map(parseFloat) ?? [], [T, E, D, O, k, A, j, M, N] = C ? C[1] ? [
		w[0],
		w[1],
		w[4],
		w[5],
		w[12],
		w[13],
		w[3],
		w[7],
		w[15]
	] : [
		...w,
		0,
		0,
		1
	] : [
		1,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		1
	], P = (e, t) => {
		let [n, a] = [e - r, t - i], o = j * n + M * a + N || 1, l = x * (T * n + D * a + k) / o, u = S * (E * n + O * a + A) / o;
		return [r + s + b[0] * l + b[1] * u, i + c + b[2] * l + b[3] * u];
	}, F = [
		P(0, 0),
		P(t.width, 0),
		P(0, t.height),
		P(t.width, t.height)
	], I = F.map(([e]) => e), L = F.map(([, e]) => e), R = Math.min(...I), z = Math.min(...L), B = (e, t, n = !1) => t > .01 && Math.abs(e - t) >= (n ? .05 : 1) ? e / t : 1, ee = {
		x: B(e.width, Math.max(...I) - R, t.exact?.width),
		y: B(e.height, Math.max(...L) - z, t.exact?.height)
	};
	return {
		x: e.x - ee.x * R,
		y: e.y - ee.y * z,
		scale: ee
	};
}
function Ss(e, t, n, r, i) {
	let a = r === "top" || r === "bottom", o = a ? n.width : n.height, s = (a ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y) - o / 2, c = (a ? t.width : t.height) - o - i, l = Math.max(i, Math.min(s, c));
	return {
		offset: Math.round(l),
		clamped: Math.abs(l - s) > .5
	};
}
function Cs(e, t, n, r) {
	let i = n === "top" || n === "bottom", a = i ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y, o = i ? t.width : t.height;
	return Math.round(Math.min(Math.max(a, r), Math.max(r, o - r)));
}
function ws(e, t, n, r, i, a) {
	if (e === "top" || e === "bottom") {
		let o = n ? r.right - a.x : r.left - a.x, s = n ? r.left - a.x : r.right - a.x;
		return [t === "center" ? r.left + r.width / 2 - a.x : t === "start" ? o : s, e === "bottom" ? 0 : i.height];
	}
	let o = t === "center" ? r.top + r.height / 2 - a.y : t === "start" ? r.top - a.y : r.bottom - a.y;
	return [e === "right" ? 0 : i.width, o];
}
// node_modules/@ui-sdk/core/dist/foundation/popups/bridge.js
function Ts(e, t, n = 4) {
	let r = Ds([e, t].flatMap((e) => [
		{
			x: e.left - n,
			y: e.top - n
		},
		{
			x: e.right + n,
			y: e.top - n
		},
		{
			x: e.right + n,
			y: e.bottom + n
		},
		{
			x: e.left - n,
			y: e.bottom + n
		}
	]));
	return (e, t) => {
		for (let n = 0; n < r.length; n++) {
			let i = r[n], a = r[(n + 1) % r.length];
			if ((a.x - i.x) * (t - i.y) - (a.y - i.y) * (e - i.x) < 0) return !1;
		}
		return !0;
	};
}
function Es(e, t, n) {
	return (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x);
}
function Ds(e) {
	let t = [...e].sort((e, t) => e.x - t.x || e.y - t.y), n = (e) => {
		let t = [];
		for (let n of e) {
			for (; t.length >= 2 && Es(t[t.length - 2], t[t.length - 1], n) <= 0;) t.pop();
			t.push(n);
		}
		return t.pop(), t;
	};
	return [...n(t), ...n(t.reverse())];
}
// node_modules/@ui-sdk/core/dist/foundation/popups/hover.js
un();
function Os(e) {
	let t, n, r;
	function i() {
		r?.(), r = void 0;
	}
	function a() {
		clearTimeout(t), clearTimeout(n), i();
	}
	function o(t) {
		i(), clearTimeout(n), n = setTimeout(() => e.close(t), e.closeDelay());
	}
	return {
		clear: a,
		enter(e, r, a = 0) {
			e.pointerType !== "touch" && (clearTimeout(n), i(), r && (clearTimeout(t), a > 0 ? t = setTimeout(r, a) : r()));
		},
		leave(n) {
			if (n.pointerType === "touch" || (clearTimeout(t), !e.closesOnLeave())) return;
			let a = e.trigger(), s = e.popup();
			if (!a || !s) return o(n);
			let c = Ts(a.getBoundingClientRect(), s.getBoundingClientRect());
			if (!c(n.clientX, n.clientY)) return o(n);
			i(), r = cn(s.ownerDocument, "pointermove", (e) => {
				c(e.clientX, e.clientY) || o(e);
			});
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-features.js
ri();
function ks(e, t, n) {
	if (typeof t != "string") return t ?? n();
	let r = e.getRootNode();
	return (r === e.ownerDocument ? null : r.querySelector(t)) ?? e.ownerDocument.querySelector(t);
}
function As(e, t, n) {
	return {
		side: e.side ?? t.side ?? "bottom",
		align: e.align ?? t.align,
		sideOffset: e.sideOffset ?? t.sideOffset ?? 4,
		alignOffset: e.alignOffset ?? t.alignOffset ?? 0,
		collisionPadding: e.collisionPadding,
		arrow: n,
		arrowPadding: e.arrowPadding
	};
}
var js = {
	position: hs,
	prepare: () => kt(fs),
	anchor: ks,
	options: As
};
function Ms(e) {
	let { store: t, preset: n } = e;
	function r(n, r, i) {
		if (r.disabled) return;
		let a = Ka(i);
		if (!t.get().open) return e.control.show({
			event: i,
			by: a,
			reason: "trigger-press",
			trigger: n,
			payload: r.payload
		});
		let o = t.get().trigger;
		if (o !== null && o !== n) return e.control.takeOver({
			trigger: n,
			payload: r.payload,
			reason: "trigger-press",
			event: i
		});
		if (e.popup.opener() === "hover") return e.control.show({
			event: i,
			by: a
		});
		e.control.hide({
			reason: "trigger-press",
			event: i
		});
	}
	return {
		press: r,
		keydown(e, t, n, i) {
			return t.tagName === "BUTTON" || e.key !== "Enter" && e.key !== " " ? !1 : (e.preventDefault(), r(n, i, e), !0);
		},
		contains: (t, n) => !!n && wo(e, e.triggerSlot).some(({ el: e, props: n }) => e.contains(t) && !n.disabled),
		initialFocus(e, t = "auto", n) {
			if (t !== "none") return t === "content" ? e : t === "auto" ? n?.() ?? Da(e)[0] ?? e : typeof t == "function" ? t() ?? e : typeof t == "string" ? e.querySelector(t) ?? e : ni && t instanceof HTMLElement ? t : e;
		},
		contentAttrs: (e, t, r) => ({
			"aria-labelledby": r ? e.titled ? `${t}-title` : `${t}-trigger` : void 0,
			"aria-describedby": e.described ? `${t}-description` : void 0,
			"aria-modal": (r === "dialog" || r === "alertdialog") && e.modal === !0 ? "true" : void 0,
			"data-presentation": n.presentation && e.presentation
		}),
		triggerAttrs(e, t, n, r, i) {
			let a = i === "menu" || i === "listbox" ? i : i && "dialog";
			return {
				...$a(e, t, a ?? "", n),
				"aria-haspopup": a,
				type: "button",
				...eo(r)
			};
		}
	};
}
var Ns = /* @__PURE__ */ new Set();
function Ps(e, t, n) {
	for (let r of Ns) {
		let i = r.popup.element();
		!r.store.get().open || r.popup.opener() !== "hover" ? Ns.delete(r) : r !== e && !i?.contains(t ?? null) && !i?.contains(document.activeElement) && r.control.hide({
			reason: "trigger-hover",
			event: n,
			focus: !1
		});
	}
}
function Fs(e, t) {
	let { store: n, options: r, preset: i } = e;
	e.onDestroy(() => Ns.delete(e));
	let a = Os({
		trigger: e.triggerElement,
		popup: () => e.popup.element(),
		closesOnLeave: () => n.get().open && e.popup.opener() === "hover",
		closeDelay: () => r().closeDelay ?? i.closeDelay ?? 0,
		close(t) {
			e.popup.element()?.contains(document.activeElement) || e.control.hide({
				reason: "trigger-hover",
				event: t,
				focus: !1
			});
		}
	});
	e.onDestroy(a.clear);
	let o = () => (!i.press || !!r().openOnHover) && !r().disabled, s = (e) => o() && a.leave(e);
	return {
		clear: a.clear,
		enter(s, c, l) {
			if (!o()) return;
			if (c === void 0) return a.enter(s);
			let u = () => {
				o() && !e.triggerDisabled(c) && (t || (Ps(e, e.element(e.triggerSlot, c), s), Ns.add(e)), e.control.show({
					by: "hover",
					event: s,
					reason: "trigger-hover",
					trigger: c,
					payload: l
				}));
			};
			if (n.get().open) {
				a.enter(s), n.get().trigger !== c && u();
				return;
			}
			let d = r().delay ?? i.delay ?? 300;
			a.enter(s, u, t ? t.delay(d) : d);
		},
		leave: s,
		leaveContent(t) {
			let n = t.relatedTarget;
			n && e.triggerElement()?.contains(n) || s(t);
		}
	};
}
var Is = /* @__PURE__ */ new Map(), Ls = {
	prepare(e, t) {
		let n = `${e}-${t}`, r = Is.get(n) ?? [`[data-slot="${n}"]`, `[data-slot="${e}-backdrop"]`];
		Is.set(n, r), kt(() => po(r));
	},
	bind(e) {
		uo(e.ownerDocument, [`[data-slot="${e.getAttribute("data-slot")}"]`]);
	}
};
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-payload.js
function Rs(e, t) {
	return {
		opening(n, r, i) {
			let a = {
				trigger: e.get().trigger,
				payload: e.get().payload
			};
			return n !== void 0 && e.set({ trigger: n }), t(r, i), () => e.set(a);
		},
		handOver(n, r, i) {
			e.set({ trigger: n }), t(r, i);
		},
		reopening(e, n) {
			return "payload" in e && t(e.payload, n);
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/motion/handoff.js
function zs(e) {
	return e.towardMore ? !e.atLargest && e.expandOnScroll ? "sheet" : "scroll" : e.scrollAtStart ? "sheet" : "scroll";
}
// node_modules/@ui-sdk/core/dist/foundation/motion/projection.js
function Bs(e, t) {
	return e * t / (1 - t);
}
function Vs(e) {
	let { extent: t, velocity: n, candidates: r } = e;
	if (Math.abs(n) < e.minFlingVelocity) return Hs(r, t);
	let i = t + Bs(n, e.rate), a = Us(r, t, Math.sign(n)), o = Hs(r, i);
	return (n > 0 ? r[o] <= t + .5 : r[o] >= t - .5) && a !== -1 && (o = a), !e.skipSnapPoints && a !== -1 && (o = n > 0 ? Math.min(o, a) : Math.max(o, a)), o;
}
function Hs(e, t) {
	let n = 0;
	for (let r = 1; r < e.length; r++) Math.abs(e[r] - t) < Math.abs(e[n] - t) && (n = r);
	return n;
}
function Us(e, t, n) {
	if (n > 0) return e.findIndex((e) => e > t + .5);
	for (let n = e.length - 1; n >= 0; n--) if (e[n] < t - .5) return n;
	return -1;
}
// node_modules/@ui-sdk/core/dist/foundation/motion/rubber-band.js
function Ws(e, t, n = qs) {
	return e <= 0 ? 0 : (1 - 1 / (e * n / t + 1)) * t;
}
function Gs(e, t, n = qs) {
	return e <= 0 ? 0 : (1 / (1 - Math.min(e / t, .999999)) - 1) * t / n;
}
function Ks(e, t, n = qs) {
	if (e <= 0) return 1;
	let r = e * n / t + 1;
	return n / (r * r);
}
var qs, Js = o((() => {
	qs = .55;
}));
// node_modules/@ui-sdk/core/dist/foundation/motion/spring.js
function Ys(e, t, n, r) {
	let i = 2 * Math.PI / (e * 1e3), a = t;
	return Math.abs(a - 1) < 1e-6 ? Zs(i, n, r) : a < 1 ? Xs(i, a, n, r) : Qs(i, a, n, r);
}
function Xs(e, t, n, r) {
	let i = t * e, a = e * Math.sqrt(1 - t * t), o = (r + i * n) / a;
	return {
		position: (e) => Math.exp(-i * e) * (n * Math.cos(a * e) + o * Math.sin(a * e)),
		velocity: (e) => {
			let t = Math.cos(a * e), r = Math.sin(a * e);
			return Math.exp(-i * e) * ((o * a - i * n) * t - (n * a + i * o) * r);
		}
	};
}
function Zs(e, t, n) {
	let r = n + e * t;
	return {
		position: (n) => Math.exp(-e * n) * (t + r * n),
		velocity: (n) => Math.exp(-e * n) * (r - e * (t + r * n))
	};
}
function Qs(e, t, n, r) {
	let i = Math.sqrt(t * t - 1), a = -e * (t + i), o = -e * (t - i), s = (r - a * n) / (o - a), c = n - s;
	return {
		position: (e) => s * Math.exp(o * e) + c * Math.exp(a * e),
		velocity: (e) => s * o * Math.exp(o * e) + c * a * Math.exp(a * e)
	};
}
function $s(e, { positionTolerance: t = .5, velocityTolerance: n = .02, step: r = 1, limit: i = 1e4 } = {}) {
	for (let a = 0; a <= i; a += r) if (Math.abs(e.position(a)) <= t && Math.abs(e.velocity(a)) <= n) return a;
	return i;
}
function ec(e, t, n, r, i = 1e3 / 120) {
	let a = n - t;
	if (Math.abs(a) < 1e-6) return "linear";
	let o = [];
	for (let t = 0; t < r; t += i) o.push(tc(1 + e.position(t) / a));
	return o.push("1"), `linear(${o.join(", ")})`;
}
function tc(e) {
	return String(Math.round(e * 1e4) / 1e4);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/machine.js
function nc(e, t) {
	return {
		phase: "idle",
		extent: e,
		restingIndex: t
	};
}
function rc(e, t, n) {
	switch (t.type) {
		case "down": return ac(e, t, n);
		case "move": return oc(e, t, n);
		case "up": return uc(e, t, n);
		case "settled": return dc(e);
		case "rest": return fc(e, t, n);
		case "snap-to": return pc(e, t, n);
		case "nudge": return mc(e, t, n);
		case "close": return hc(e, n, {
			targetIndex: -1,
			motion: ic(e, t.time),
			time: t.time,
			reason: "imperative",
			outcome: {
				type: "dismiss",
				reason: "imperative"
			}
		});
	}
}
function ic(e, t) {
	if (e.phase !== "settling") return {
		extent: e.extent,
		velocity: 0
	};
	let n = Ys(e.response, e.dampingRatio, e.from - e.to, e.velocity), r = Math.max(0, t - e.startTime);
	return {
		extent: e.to + n.position(r),
		velocity: n.velocity(r)
	};
}
function ac(e, t, n) {
	let r = t.pointer === "mouse" ? n.physics.mouseSlop : n.physics.touchSlop;
	if (e.phase === "idle" && e.restingIndex >= 0) return {
		state: {
			...e,
			phase: "pending",
			originX: t.x,
			originY: t.y,
			slop: r
		},
		effects: Sc
	};
	if (e.phase !== "settling") return {
		state: e,
		effects: Sc
	};
	let { extent: i } = ic(e, t.time);
	return {
		state: {
			phase: "dragging",
			extent: i,
			restingIndex: e.restingIndex,
			anchorY: t.y,
			anchorExtent: _c(i, n),
			lastY: t.y,
			isScrollingContent: !1
		},
		effects: [{
			type: "move",
			extent: i
		}]
	};
}
function oc(e, t, n) {
	return e.phase === "pending" ? sc(e, t, n) : e.phase === "scrolling" && n.contentScroll ? n.contentScroll.move(e, t) : e.phase === "dragging" ? lc(e, t, n) : {
		state: e,
		effects: Sc
	};
}
function sc(e, t, n) {
	let r = t.x - e.originX, i = t.y - e.originY;
	if (Math.max(Math.abs(r), Math.abs(i)) < e.slop) return {
		state: e,
		effects: Sc
	};
	if (Math.abs(r) > Math.abs(i)) return {
		state: nc(e.extent, e.restingIndex),
		effects: Sc
	};
	let a = n.contentScroll?.claim(e, t, i < 0, n);
	if (a) return {
		state: a,
		effects: Sc
	};
	let o = {
		...cc(e, e.originY + Math.sign(i) * e.slop),
		lastY: t.y
	}, s = gc(o.anchorExtent + (o.anchorY - t.y), n);
	return {
		state: {
			...o,
			extent: s
		},
		effects: [{
			type: "move",
			extent: s
		}]
	};
}
function cc(e, t) {
	return {
		phase: "dragging",
		extent: e.extent,
		restingIndex: e.restingIndex,
		anchorY: t,
		anchorExtent: e.extent,
		lastY: t,
		isScrollingContent: !1
	};
}
function lc(e, t, n) {
	let r = e.lastY - t.y, i = e.isScrollingContent ? {
		anchorY: e.lastY,
		anchorExtent: e.extent
	} : e, a = i.anchorExtent + (i.anchorY - t.y), o = n.contentScroll?.drag(e, t, r, a, n);
	if (o) return o;
	let s = gc(a, n);
	return {
		state: {
			...e,
			anchorY: i.anchorY,
			anchorExtent: i.anchorExtent,
			extent: s,
			lastY: t.y,
			isScrollingContent: !1
		},
		effects: [{
			type: "move",
			extent: s
		}]
	};
}
function uc(e, t, n) {
	if (e.phase === "pending" || e.phase === "scrolling") return {
		state: nc(e.extent, e.restingIndex),
		effects: Sc
	};
	if (e.phase !== "dragging") return {
		state: e,
		effects: Sc
	};
	let r = n.contentScroll?.release(e, t, n);
	if (r) return r;
	let i = -t.velocity * yc(e.extent, n), a = [0, ...xc(n)], o = n.physics, s = {
		candidates: a,
		rate: o.projectionRate,
		minFlingVelocity: o.minFlingVelocity,
		skipSnapPoints: o.skipSnapPoints
	}, c = Vs({
		...s,
		extent: e.extent,
		velocity: i
	}), l = {
		motion: {
			extent: e.extent,
			velocity: i
		},
		time: t.time,
		reason: "swipe"
	};
	if (n.dismissible) return c > 0 ? hc(e, n, {
		...l,
		targetIndex: c - 1
	}) : hc(e, n, {
		...l,
		targetIndex: -1,
		outcome: {
			type: "dismiss",
			reason: "swipe"
		}
	});
	let u = e.anchorExtent + (e.anchorY - e.lastY), d = Vs({
		...s,
		extent: u,
		velocity: -t.velocity
	}) === 0, f = Math.max(0, c - 1);
	return d ? hc(e, n, {
		...l,
		targetIndex: 0,
		outcome: {
			type: "attempt-dismiss",
			reason: "swipe"
		}
	}) : hc(e, n, {
		...l,
		targetIndex: f
	});
}
function dc(e) {
	return e.phase === "settling" ? {
		state: nc(e.to, e.targetIndex),
		effects: Sc
	} : {
		state: e,
		effects: Sc
	};
}
function fc(e, t, n) {
	if (t.extent < 1 && n.dismissible) return {
		state: nc(0, -1),
		effects: [{
			type: "dismiss",
			reason: "swipe"
		}]
	};
	let r = Hs(xc(n), t.extent), i = r === e.restingIndex ? [] : [{
		type: "snap",
		id: n.snapPoints[r].id,
		reason: "swipe"
	}];
	return {
		state: nc(t.extent, r),
		effects: i
	};
}
function pc(e, t, n) {
	let r = n.snapPoints.findIndex((e) => e.id === t.id);
	return r === -1 || e.phase === "dragging" ? {
		state: e,
		effects: Sc
	} : hc(e, n, {
		targetIndex: r,
		motion: ic(e, t.time),
		time: t.time,
		reason: t.reason
	});
}
function mc(e, t, n) {
	return e.phase !== "idle" || e.restingIndex < 0 ? {
		state: e,
		effects: Sc
	} : hc(e, n, {
		targetIndex: e.restingIndex,
		motion: {
			extent: e.extent,
			velocity: -Cc
		},
		time: t.time,
		reason: "imperative"
	});
}
function hc(e, t, n) {
	let { targetIndex: r, motion: i, time: a, reason: o } = n, s = t.physics, c = r < 0 ? 0 : t.snapPoints[r].extent, l = Math.abs(i.velocity) >= s.minFlingVelocity ? s.momentumDampingRatio : s.dampingRatio, u = {
		phase: "settling",
		extent: i.extent,
		restingIndex: e.restingIndex,
		targetIndex: r,
		from: i.extent,
		to: c,
		velocity: i.velocity,
		response: s.response,
		dampingRatio: l,
		startTime: a
	}, d = [{
		type: "settle",
		from: i.extent,
		to: c,
		velocity: i.velocity,
		response: s.response,
		dampingRatio: l
	}];
	return r >= 0 && r !== e.restingIndex && d.push({
		type: "snap",
		id: t.snapPoints[r].id,
		reason: o
	}), n.outcome && d.push(n.outcome), {
		state: u,
		effects: d
	};
}
function gc(e, t) {
	let n = bc(t), { coefficient: r, dimension: i } = vc(t);
	if (e > n) return n + Ws(e - n, i, r);
	if (t.dismissible) return Math.max(0, e);
	let a = t.snapPoints[0].extent;
	return e < a ? a - Ws(a - e, i, r) : e;
}
function _c(e, t) {
	let n = bc(t), { coefficient: r, dimension: i } = vc(t);
	if (e > n) return n + Gs(e - n, i, r);
	let a = t.snapPoints[0].extent;
	return !t.dismissible && e < a ? a - Gs(a - e, i, r) : e;
}
function vc(e) {
	return {
		coefficient: e.physics.rubberBand,
		dimension: e.physics.rubberBandDimension ?? e.dimension
	};
}
function yc(e, t) {
	let { coefficient: n, dimension: r } = vc(t), i = bc(t), a = t.snapPoints[0].extent, o = e > i ? e - i : !t.dismissible && e < a ? a - e : 0;
	return o <= 0 ? 1 : Ks(Gs(o, r, n), r, n);
}
function bc(e) {
	return e.snapPoints[e.snapPoints.length - 1].extent;
}
function xc(e) {
	return e.snapPoints.map((e) => e.extent);
}
var Sc, Cc, wc = o((() => {
	Js(), Sc = [], Cc = 1;
})), Tc, Ec, Dc = o((() => {
	wc(), Tc = [], Ec = {
		claim(e, t, n, r) {
			if (t.scroll && zs({
				towardMore: n,
				scrollAtStart: t.scroll.atStart,
				atLargest: e.extent >= bc(r) - .5,
				expandOnScroll: r.expandOnScroll
			}) === "scroll") return {
				phase: "scrolling",
				extent: e.extent,
				restingIndex: e.restingIndex,
				lastY: t.y
			};
		},
		move(e, t) {
			return t.y > e.lastY && t.scroll?.atStart ? {
				state: cc(e, t.y),
				effects: Tc
			} : {
				state: {
					...e,
					lastY: t.y
				},
				effects: Tc
			};
		},
		drag(e, t, n, r, i) {
			let a = t.scroll;
			if (!a) return;
			if (e.isScrollingContent && (n > 0 ? !a.atEnd : !a.atStart)) {
				let r = [{
					type: "scroll",
					delta: n
				}];
				return {
					state: {
						...e,
						lastY: t.y
					},
					effects: r
				};
			}
			let o = bc(i);
			if (!(n > 0 && r > o && e.extent <= o && !a.atEnd)) return;
			let s = [{
				type: "scroll",
				delta: r - o
			}];
			return e.extent !== o && s.unshift({
				type: "move",
				extent: o
			}), {
				state: {
					...e,
					extent: o,
					anchorY: t.y,
					anchorExtent: o,
					lastY: t.y,
					isScrollingContent: !0
				},
				effects: s
			};
		},
		release(e, t, n) {
			if (!e.isScrollingContent) return;
			let r = n.snapPoints.length - 1, i = [{
				type: "fling-scroll",
				velocity: -t.velocity
			}];
			return e.restingIndex !== r && i.push({
				type: "snap",
				id: n.snapPoints[r].id,
				reason: "swipe"
			}), {
				state: nc(e.extent, r),
				effects: i
			};
		}
	};
})), Oc, kc = o((() => {
	Oc = { ios: {
		response: .34,
		dampingRatio: 1,
		momentumDampingRatio: .88,
		projectionRate: .99,
		minFlingVelocity: .5,
		skipSnapPoints: !0,
		rubberBand: 1.9,
		rubberBandDimension: 24,
		touchSlop: 8,
		mouseSlop: 4,
		dim: .2,
		velocityHorizon: 70
	} };
}));
// node_modules/@ui-sdk/core/dist/foundation/motion/snap-points.js
function Ac(e) {
	return String(e);
}
function jc(e, t) {
	if (typeof e == "number") return e <= 1 ? e * t.container : e;
	if (e === "content") return t.content;
	let n = parseFloat(e);
	return e.endsWith("rem") ? n * t.rootFontSize : e.endsWith("%") ? n / 100 * t.container : e.endsWith("px") ? n : NaN;
}
function Mc(e, t) {
	let n = e.map((e, n) => ({
		value: e,
		index: n,
		extent: Math.min(jc(e, t), t.content)
	})).filter((e) => e.extent > 0).sort((e, t) => e.extent - t.extent || e.index - t.index), r = [];
	for (let e of n) {
		let t = Ac(e.value), n = r[r.length - 1];
		n && e.extent - n.extent < 1 ? (n.ids.push(t), e.index > n.index && Object.assign(n, {
			id: t,
			value: e.value,
			index: e.index
		}), n.extent = Math.max(n.extent, e.extent)) : r.push({
			id: t,
			value: e.value,
			extent: Math.round(e.extent * 100) / 100,
			ids: [t],
			index: e.index
		});
	}
	return r.map(({ index: e, ...t }) => t);
}
function Nc(e, t) {
	if (t == null) return -1;
	let n = String(t);
	return e.findIndex((e) => e.ids.includes(n));
}
function Pc(e, t, n) {
	let r = Nc(e, n), i = Nc(e, t);
	return r >= 0 && i >= 0 && i <= r;
}
// node_modules/@ui-sdk/core/dist/foundation/platform/keyboard.js
function Fc(e, t, n) {
	let r = Math.max(0, t.layoutHeight - t.offsetTop - t.height);
	return Math.abs(t.height - t.layoutHeight) <= 1 && Bc.set(e, t.scale), n > 0 ? Math.round(Math.min(n, r)) : t.scale > (Bc.get(e) ?? 1) + .01 ? 0 : Math.round(r);
}
function Ic(e, t) {
	let n = e.ownerDocument.defaultView, r = n?.visualViewport;
	if (!n || !r) return () => {};
	let i = null, a = (r) => {
		let a = Fc(n, r, 0), o = i !== null && a !== i;
		i = a, o && t?.before(), e.style.setProperty("--keyboard-inset", `${a}px`), e.style.setProperty("--visual-viewport-height", `${Math.round(r.height)}px`), a > 0 ? e.setAttribute("data-keyboard", "") : e.removeAttribute("data-keyboard"), o && t?.after();
	}, o = Hc.get(n);
	a(o && o.layoutHeight - o.offsetTop - o.height <= 1 ? o : Lc(n, r));
	let s = zc(n, r, a);
	return () => {
		s(), e.style.removeProperty("--keyboard-inset"), e.style.removeProperty("--visual-viewport-height"), e.removeAttribute("data-keyboard");
	};
}
function Lc(e, t) {
	return {
		width: t.width,
		layoutHeight: e.innerHeight,
		height: t.height,
		offsetTop: t.offsetTop,
		scale: t.scale
	};
}
function Rc(e, t) {
	let n = /* @__PURE__ */ new Set(), r = (r) => {
		let i = Lc(e, t);
		for (let e of n) e(i, r);
	};
	t.addEventListener("resize", r), t.addEventListener("scroll", r);
	let i = {
		followers: n,
		stop: () => {
			t.removeEventListener("resize", r), t.removeEventListener("scroll", r), Vc.delete(t);
		}
	};
	return Vc.set(t, i), i;
}
function zc(e, t, n) {
	let { followers: r, stop: i } = Vc.get(t) ?? Rc(e, t);
	return r.add(n), () => {
		r.delete(n) && !r.size && i();
	};
}
var Bc, Vc, Hc, Uc = o((() => {
	Bc = /* @__PURE__ */ new WeakMap(), Vc = /* @__PURE__ */ new WeakMap(), Hc = /* @__PURE__ */ new WeakMap();
}));
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-axis.js
function Wc(e, t) {
	return Ao(e, e === "start" || e === "end" ? ti(t) : !1);
}
function Gc(e, t, n, r) {
	let i = $c(e);
	return r.y = (i ? n : t) * el(e), r.x = i ? t : n, r;
}
function Kc(e, t) {
	let n = `${Math.round(t * el(e) * 100) / 100}px`;
	return $c(e) ? `0 ${n}` : `${n} 0`;
}
function qc(e, t) {
	return $c(t) ? e.offsetHeight : e.offsetWidth;
}
function Jc(e, t, n) {
	let r = Yc(e, t, n);
	if (!r) return null;
	let { start: i, end: a } = Zc(r, n);
	return {
		atStart: i,
		atEnd: a,
		area: r
	};
}
function Yc(e, t, n) {
	let r = t.ownerDocument.defaultView;
	if (!r || !(e instanceof Element) || !t.contains(e)) return null;
	let i = $c(n);
	for (let n = e; n && n !== t.parentElement; n = n.parentElement) {
		if (!(i ? n.scrollHeight > n.clientHeight + 1 : n.scrollWidth > n.clientWidth + 1) || !(n instanceof HTMLElement)) continue;
		let e = i ? r.getComputedStyle(n).overflowY : r.getComputedStyle(n).overflowX;
		if (/auto|scroll/.test(e)) return n;
	}
	return null;
}
function Xc(e, t) {
	if ($c(t)) {
		let n = e.scrollHeight - e.clientHeight;
		return {
			position: t === "bottom" ? e.scrollTop : n - e.scrollTop,
			max: n
		};
	}
	let n = e.scrollWidth - e.clientWidth, r = Math.abs(e.scrollLeft), i = ti(e) ? n - r : r;
	return {
		position: t === "right" ? i : n - i,
		max: n
	};
}
function Zc(e, t) {
	let { position: n, max: r } = Xc(e, t);
	return {
		start: n <= .5,
		end: n >= r - 1
	};
}
function Qc(e, t, n) {
	if ($c(t)) e.scrollTop += t === "bottom" ? n : -n;
	else {
		let r = t === "right" ? n : -n;
		e.scrollLeft += ti(e) ? -r : r;
	}
}
var $c, el, tl = o((() => {
	ri(), Mo(), $c = (e) => e === "bottom" || e === "top", el = (e) => e === "bottom" || e === "right" ? 1 : -1;
}));
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-driver.js
function nl(e, t) {
	e.requestAnimationFrame(() => e.requestAnimationFrame(t));
}
function rl(e) {
	return e === "bottom" ? -120 : -32;
}
function il(e, t) {
	let n = [];
	for (let r = 0; r < e.duration; r += 1e3 / 60) n.push(t(e.extentAt(r)));
	return n.push(t(e.extentAt(e.duration))), n;
}
function al(e, t) {
	let n = Object.entries(t).map(([t, n]) => Kt(e, t, n));
	return () => n.forEach((e) => e());
}
var ol, sl = o((() => {
	sn(), ol = 1e3;
}));
// node_modules/@ui-sdk/core/dist/foundation/motion/curves.js
function cl(e, t, n = -1) {
	let r = n < 0 ? 0 : t[n], i = n < 0 ? t[0] : t[n + 1];
	return i === void 0 || i <= r ? +(e > r) : dl((e - r) / (i - r));
}
function ll(e, t) {
	let n = t[t.length - 1], r = t.length > 1 ? t[t.length - 2] : 0;
	return n <= r ? +(e >= n) : dl((e - r) / (n - r));
}
function ul(e, t) {
	let n = t[t.length - 1];
	return n > 0 ? dl(e / n) : 0;
}
var dl, fl = o((() => {
	dl = (e) => Math.max(0, Math.min(1, e));
}));
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-effects.js
function pl(e) {
	let t = e.defaultView?.CSS;
	if (!bl.has(e) && t?.registerProperty) {
		bl.add(e);
		for (let e of yl) try {
			t.registerProperty({
				name: e,
				syntax: "<number>",
				inherits: !1,
				initialValue: "0"
			});
		} catch {}
	}
}
function ml() {
	typeof document < "u" && !bl.has(document) && $t(() => pl(document));
}
function hl(e) {
	pl(e.sheet.ownerDocument);
	let t = [1], n = -1, r = [], i = /* @__PURE__ */ new Map(), a = {
		dim: 0,
		progress: 0,
		expand: 0
	}, o;
	function s(e) {
		t = e.snapExtents.length ? e.snapExtents : [1], n = e.undimmedIndex;
	}
	function c(e, r = a) {
		return r.dim = Sl(cl(e, t, n)), r.progress = Sl(ul(e, t)), r.expand = Sl(ll(e, t)), r;
	}
	let l = !1;
	function u(t, { rest: n = !1 } = {}) {
		if (!l) {
			x(), c(t), d(a.dim), m(e.sheet, a), p(a.progress);
			for (let t of e.outlets()) m(t.el, a), t.keyframes && h(t, a.expand, n);
			n && e.themeColor?.(a.dim);
		}
	}
	function d(t) {
		let n = e.backdrop();
		n && (n.style.opacity = String(t));
		let r = f();
		r && (r.currentTime = t * 1e3);
	}
	function f() {
		return !e.dimmed || o || (o = e.dimmed.animate({ opacity: [0, 1] }, {
			...Cl,
			duration: 1e3,
			fill: "both"
		}), o.pause(), o.currentTime = 0), o;
	}
	function p(t) {
		let n = e.ancestors();
		for (let e = 0; e < n.length; e++) n[e].style.setProperty("--drawer-stack", String(e + t));
	}
	function m(e, { dim: t, progress: n, expand: r }) {
		e.style.setProperty("--drawer-progress", String(n)), e.style.setProperty("--drawer-dim", String(t)), e.style.setProperty("--drawer-expand", String(r));
	}
	function h(e, t, n) {
		let r = i.get(e.el);
		r || (r = e.el.animate(wl(e.keyframes), {
			duration: 1e3,
			fill: "both"
		}), r.pause(), i.set(e.el, r)), r.currentTime = t * 1e3, n && (r.commitStyles?.(), r.cancel(), i.delete(e.el));
	}
	function g(t) {
		if (l) return;
		if (x(), S(), !xl()) return u(t.type === "settle" ? t.extentAt(t.duration) : 0, { rest: !0 });
		let n = y(t);
		f();
		let i = t.type === "settle" ? {
			duration: Math.max(1, t.duration),
			fill: "both"
		} : {
			timeline: t.timeline,
			fill: "both"
		}, a = (e, n, a, o) => {
			let s = e.animate(n, {
				...i,
				...o,
				easing: gl(a)
			});
			t.type === "settle" && (s.startTime = t.startTime), r.push(s);
		}, o = e.backdrop();
		o && a(o, { opacity: [0, 1] }, n.dim), e.dimmed && a(e.dimmed, { opacity: [0, 1] }, n.dim, Cl), _(e.sheet, n, a), e.ancestors().forEach((e, t) => a(e, { "--drawer-stack": [t, t + 1] }, n.progress));
		for (let t of e.outlets()) _(t.el, n, a), t.keyframes && a(t.el, wl(t.keyframes), n.expand);
		if (t.type !== "settle") return;
		v(t.extentAt(t.duration));
		let s = r;
		s[0] && (s[0].onfinish = () => r === s && x());
	}
	function _(e, t, n) {
		n(e, { "--drawer-progress": [0, 1] }, t.progress), n(e, { "--drawer-dim": [0, 1] }, t.dim), n(e, { "--drawer-expand": [0, 1] }, t.expand);
	}
	function v(t) {
		let n = c(t, {
			dim: 0,
			progress: 0,
			expand: 0
		});
		d(n.dim), m(e.sheet, n), p(n.progress);
		for (let t of e.outlets()) if (m(t.el, n), t.keyframes) for (let [e, r] of Object.entries(t.keyframes)) {
			let i = r[n.expand >= .5 ? r.length - 1 : 0];
			t.el.style.setProperty(_l(e), String(i));
		}
		e.themeColor?.(n.dim);
	}
	function y(e) {
		let t = {
			dim: [],
			progress: [],
			expand: []
		}, n = {
			dim: 0,
			progress: 0,
			expand: 0
		}, r = e.type === "settle" ? Math.max(2, Math.ceil(e.duration / vl) + 1) : 61;
		for (let i = 0; i < r; i++) {
			let a = i / (r - 1);
			c(e.type === "settle" ? e.extentAt(Math.min(e.duration, i * vl)) : e.extentAt(a), n), t.dim.push(n.dim), t.progress.push(n.progress), t.expand.push(n.expand);
		}
		return t;
	}
	function b(e) {
		for (let t of r) t.startTime = e;
	}
	function x() {
		if (r.length) {
			for (let e of r) e.cancel();
			r = [];
		}
	}
	function S() {
		for (let e of i.values()) e.cancel();
		i.clear();
	}
	function C() {
		l = !0, x(), S(), e.backdrop()?.style.removeProperty("opacity"), o?.cancel();
		for (let t of yl.slice(0, 3)) e.sheet.style.removeProperty(t);
		for (let t of e.outlets()) {
			for (let e of yl.slice(0, 3)) t.el.style.removeProperty(e);
			for (let e of Object.keys(t.keyframes ?? {})) t.el.style.removeProperty(_l(e));
		}
	}
	return {
		configure: s,
		compute: c,
		apply: u,
		play: g,
		sync: b,
		follow: g,
		stop: x,
		destroy: C
	};
}
function gl(e) {
	return `linear(${e.map(Sl).join(", ")})`;
}
function _l(e) {
	return e.startsWith("--") ? e : e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`);
}
var vl, yl, bl, xl, Sl, Cl, wl, Tl = o((() => {
	fl(), sn(), vl = 1e3 / 60, yl = [
		"--drawer-progress",
		"--drawer-dim",
		"--drawer-expand",
		"--drawer-stack"
	], bl = /* @__PURE__ */ new WeakSet(), xl = () => typeof CSS < "u" && CSS.supports("animation-timing-function", "linear(0, 1)"), Sl = (e) => Math.round(e * 1e4) / 1e4, Cl = { pseudoElement: "::backdrop" }, wl = (e) => e;
}));
// node_modules/@ui-sdk/core/dist/foundation/motion/velocity.js
function El(e, t, n = 0, r = e.length) {
	let i = r - n;
	if (i < 2) return 0;
	let a = e[r - 1];
	if (i < 4) return Dl(e, t, n, r);
	let o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = 0;
	for (let i = n; i < r; i++) {
		let n = e[i] - a, r = t[i], m = n * n;
		o += 1, s += n, c += m, l += m * n, u += m * m, d += r, f += r * n, p += r * m;
	}
	let m = o * (c * u - l * l) - s * (s * u - l * c) + c * (s * l - c * c);
	return Math.abs(m) < 1e-9 ? Dl(e, t, n, r) : (o * (f * u - l * p) - d * (s * u - l * c) + c * (s * p - f * c)) / m;
}
function Dl(e, t, n, r) {
	let i = 0, a = 0, o = r - n;
	for (let s = n; s < r; s++) i += e[s] / o, a += t[s] / o;
	let s = 0, c = 0;
	for (let o = n; o < r; o++) {
		let n = e[o] - i;
		s += n * (t[o] - a), c += n * n;
	}
	return c > 0 ? s / c : 0;
}
function Ol(e = {}) {
	let { horizon: t, staleAfter: n, maxSpeed: r, capacity: i } = {
		...kl,
		...e
	}, a = new Float64Array(i), o = new Float64Array(i), s = new Float64Array(i), c = new Float64Array(i), l = 0, u = -1;
	function d(e, t) {
		l > 0 && e <= a[u] || (u = (u + 1) % i, a[u] = e, o[u] = t, l = Math.min(l + 1, i));
	}
	function f(e) {
		if (l < 2) return 0;
		let d = a[u];
		if (e - d > n) return 0;
		let f = 0;
		for (let e = l - 1; e >= 0; e--) {
			let n = (u - e + i) % i;
			d - a[n] > t || (s[f] = a[n], c[f] = o[n], f++);
		}
		let p = El(s, c, 0, f);
		return Math.max(-r, Math.min(r, p));
	}
	function p() {
		l = 0, u = -1;
	}
	return {
		add: d,
		velocity: f,
		reset: p
	};
}
var kl, Al = o((() => {
	kl = {
		horizon: 70,
		staleAfter: 40,
		maxSpeed: 8,
		capacity: 20
	};
}));
// node_modules/@ui-sdk/core/dist/foundation/drag-and-drop/pointer.js
function jl(e, t = !1, n) {
	let r = e.defaultView ?? window, i = (e) => n === void 0 || !("pointerId" in e) || e.pointerId === n, a = (t) => {
		i(t) && (t.preventDefault(), t.stopPropagation(), e.removeEventListener("click", a, !0));
	}, o = () => {
		e.removeEventListener("click", a, !0), e.removeEventListener("pointerdown", s, !0), e.removeEventListener("pointerup", c, !0), e.removeEventListener("pointercancel", c, !0);
	}, s = (e) => i(e) && o(), c = (e) => i(e) && r.setTimeout(o);
	if (e.addEventListener("click", a, !0), e.addEventListener("pointerdown", s, !0), !t) return r.setTimeout(o);
	e.addEventListener("pointerup", c, !0), e.addEventListener("pointercancel", c, !0);
}
var Ml, Nl, Pl = o((() => {
	Ml = /* @__PURE__ */ new WeakSet(), Nl = (e) => Ml.has(e);
}));
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-pointer.js
function Fl(e) {
	let { sheet: t } = e, n = t.ownerDocument, r = n.defaultView ?? window, i = nc(0, -1), a = 0, o = null, s = 0, c = 0, l = null, u = null, d = null, f = null, p = null, m = null, h = null, g = !1, _ = !1, v = null, y = null, b = null, x = {
		x: 0,
		y: 0
	}, S = Ol({ horizon: e.config().physics.velocityHorizon }), C = [
		cn(n, "touchstart", R, {
			capture: !0,
			passive: !0
		}),
		cn(n, "touchmove", z, {
			capture: !0,
			passive: !1
		}),
		cn(n, "touchend", ee, {
			capture: !0,
			passive: !0
		}),
		cn(n, "touchcancel", ee, {
			capture: !0,
			passive: !0
		}),
		cn(t, "pointerdown", H)
	], w = !1;
	function T(n) {
		w || (t.style.translate = Kc(e.side(), e.size() - n), a = n);
	}
	function E(t, n) {
		if (w) return;
		let r = rc(i, t, e.config());
		i = r.state;
		let a = "time" in t ? t.time : performance.now();
		for (let e of r.effects) D(e, a, n);
		let o = i.phase === "dragging";
		o !== g && (g = o, e.onDragChange(g));
	}
	function D(t, n, r) {
		switch (t.type) {
			case "move":
				l ? (j(), T(t.extent), e.onFrame(t.extent)) : (o = t.extent, N());
				return;
			case "settle": return O(t, n);
			case "scroll": return s += t.delta, N();
			case "fling-scroll": return p && (f = {
				velocity: t.velocity,
				startTime: n,
				startScroll: 0,
				area: p
			}), N();
			case "snap": return y = t.id, e.onSnap(t.id, t.reason, r);
			case "dismiss": return t.reason === "swipe" ? (d = "swipe", e.onDismiss(r)) : void 0;
			case "attempt-dismiss": return e.onDismissAttempt(r);
		}
	}
	function O(n, r) {
		j(), o = null;
		let i = e.closedExtent(), a = n.from <= 0 ? i : n.from, s = n.to <= 0 ? i : n.to, c = e.reducedMotion() && (a === i || s === i), d = e.reducedMotion() ? A(a, s, c) : k(a, s, n);
		if (T(c ? Math.max(s, 0) : s), Math.abs(s - a) < .5 && n.velocity === 0 || d.duration === 0) return M();
		let f = e.size(), p = e.side();
		l = c ? t.animate({ opacity: a === i ? [0, 1] : [1, 0] }, {
			duration: d.duration,
			fill: "both"
		}) : Math.abs(s - a) < 1 || !xl() ? t.animate({ translate: il(d, (e) => Kc(p, f - e)) }, {
			duration: d.duration,
			fill: "backwards"
		}) : t.animate({ translate: [Kc(p, f - a), Kc(p, f - s)] }, {
			duration: d.duration,
			easing: d.easing,
			fill: "backwards"
		}), c && (u = l);
		let m = l;
		l.onfinish = () => {
			l === m && M();
		}, l.startTime = r, e.onMotion({
			type: "settle",
			extentAt: d.extentAt,
			startTime: r,
			duration: d.duration
		});
	}
	function k(e, t, n) {
		let r = Ys(n.response, n.dampingRatio, e - t, n.velocity), i = $s(r);
		return {
			duration: i,
			easing: ec(r, e, t, i),
			extentAt: (e) => t + r.position(e)
		};
	}
	function A(e, t, n) {
		let r = n ? 150 : 200, i = (e) => 1 - (1 - e) ** 3;
		return {
			duration: r,
			easing: "cubic-bezier(0.33, 1, 0.68, 1)",
			extentAt: (n) => e + (t - e) * i(Math.min(1, n / r))
		};
	}
	function j() {
		l?.cancel(), l = null, u &&= (u.cancel(), null);
	}
	function M() {
		if (j(), E({ type: "settled" }), i.phase === "idle") {
			if (i.restingIndex < 0) return d = null, y = null, e.onRest(null);
			y = e.config().snapPoints[i.restingIndex].id, e.onRest(y);
		}
	}
	function N() {
		c ||= r.requestAnimationFrame(P);
	}
	function P(t) {
		c = 0, s && p && (Qc(p, e.side(), s), s = 0), f && F(t), o !== null && (T(o), o = null, e.onFrame(a));
	}
	function F(t) {
		if (!f) return;
		let n = Math.max(0, t - f.startTime), r = f.velocity * (Il ** n - 1) / Math.log(Il);
		Qc(f.area, e.side(), r - f.startScroll), f.startScroll = r, Math.abs(f.velocity * Il ** n) < .01 ? f = null : N();
	}
	function I(e) {
		return e instanceof Element && e.closest(Ll) !== null;
	}
	function L(n) {
		let r = Jc(n, t, e.side());
		return p = r?.area ?? null, r && {
			atStart: r.atStart,
			atEnd: r.atEnd
		};
	}
	function R(t) {
		let n = v !== null && Nl(v);
		if (v = null, m || t.touches.length > 1 || d || n || !e.owns(t.target) || I(t.target)) return;
		let r = t.changedTouches[0];
		m = {
			id: r.identifier,
			originX: r.clientX,
			originY: r.clientY
		}, f = null, S.reset(), Gc(e.side(), r.clientX, r.clientY, x), S.add(t.timeStamp, x.y), E({
			type: "down",
			time: t.timeStamp,
			x: x.x,
			y: x.y,
			pointer: "touch"
		}, t);
	}
	function z(t) {
		let n = V(t.changedTouches);
		if (!n) return;
		Gc(e.side(), n.clientX, n.clientY, x), S.add(t.timeStamp, x.y);
		let r = i.phase === "dragging", a = L(t.target);
		if (E({
			type: "move",
			time: t.timeStamp,
			x: x.x,
			y: x.y,
			scroll: a
		}, t), i.phase === "pending") return B(t, n, a);
		i.phase === "dragging" && (t.cancelable ? t.preventDefault() : !r && p && (p.style.overscrollBehavior = "none"));
	}
	function B(t, n, r) {
		if (!t.cancelable || !m) return;
		let i = Gc(e.side(), m.originX, m.originY, {
			x: 0,
			y: 0
		});
		if (Math.abs(x.y - i.y) < Math.abs(x.x - i.x)) return;
		let o = e.config().snapPoints.at(-1)?.extent ?? 0;
		(r ? zs({
			towardMore: x.y < i.y,
			scrollAtStart: r.atStart,
			atLargest: a >= o - .5,
			expandOnScroll: e.config().expandOnScroll
		}) : "sheet") === "sheet" && t.preventDefault();
	}
	function ee(e) {
		if (!V(e.changedTouches)) return;
		m = null, p && p.style.removeProperty("overscroll-behavior");
		let t = e.type === "touchcancel" ? 0 : S.velocity(e.timeStamp);
		E({
			type: "up",
			time: e.timeStamp,
			velocity: t
		}, e);
	}
	function V(e) {
		if (!m) return null;
		for (let t = 0; t < e.length; t++) if (e[t].identifier === m.id) return e[t];
		return null;
	}
	function H(t) {
		if (v = t, t.pointerType === "touch" || t.button !== 0 || h !== null || d) return;
		let r = t.target;
		if (!e.owns(r) || I(r) || !(r instanceof Element) || !e.canMouseDrag(r)) return;
		h = t.pointerId, _ = !1, b = i.phase === "settling" && i.targetIndex >= 0 ? y : null, f = null, S.reset(), Gc(e.side(), t.clientX, t.clientY, x), S.add(t.timeStamp, x.y), te = [
			cn(n, "pointermove", U, { capture: !0 }),
			cn(n, "pointerup", W, { capture: !0 }),
			cn(n, "pointercancel", W, { capture: !0 })
		];
		let a = t.pointerType === "pen" ? "pen" : "mouse";
		E({
			type: "down",
			time: t.timeStamp,
			x: x.x,
			y: x.y,
			pointer: a
		}, t);
	}
	let te = [];
	function U(r) {
		if (r.pointerId !== h) return;
		if (v && Nl(v)) return ne(r, 0, b);
		let a = r.getCoalescedEvents?.();
		for (let t of a?.length ? a : [r]) S.add(t.timeStamp, Gc(e.side(), t.clientX, t.clientY, x).y);
		if (Gc(e.side(), r.clientX, r.clientY, x), E({
			type: "move",
			time: r.timeStamp,
			x: x.x,
			y: x.y,
			scroll: L(r.target)
		}, r), !(i.phase !== "dragging" || _)) {
			_ = !0, n.getSelection()?.removeAllRanges(), t.style.userSelect = "none";
			try {
				t.setPointerCapture(r.pointerId);
			} catch {}
		}
	}
	function W(e) {
		if (e.pointerId === h) {
			if (v && Nl(v)) return ne(e, 0, b);
			ne(e, e.type === "pointercancel" ? 0 : S.velocity(e.timeStamp));
		}
	}
	function ne(r, a, o = null) {
		h = null, v = null, te.forEach((e) => e()), te = [], t.style.removeProperty("user-select");
		let s = r.timeStamp, c = e.config().snapPoints.findIndex((e) => e.id === o);
		o !== null && c >= 0 ? (i = nc(i.extent, c), E({
			type: "snap-to",
			time: s,
			id: o,
			reason: "imperative"
		})) : E({
			type: "up",
			time: s,
			velocity: a
		}, r), _ && jl(n);
	}
	return {
		open(t, n) {
			d = null, y = t, j();
			let a = e.config().snapPoints.findIndex((e) => e.id === t);
			if (!n && a >= 0) return i = nc(e.config().snapPoints[a].extent, a), T(i.extent), e.onRest(t);
			i = nc(0, -1), T(e.closedExtent()), E({
				type: "snap-to",
				time: performance.now() + ol,
				id: t,
				reason: "imperative"
			});
			let o = l;
			o && nl(r, (t) => {
				l === o && i.phase === "settling" && (o.startTime = t, i = {
					...i,
					startTime: t
				}, e.onMotionStart(t));
			});
		},
		close() {
			let e = d;
			d = "close", e || E({
				type: "close",
				time: performance.now()
			});
		},
		snapTo(e, t) {
			d !== "close" && (d = null, E({
				type: "snap-to",
				time: performance.now(),
				id: e,
				reason: t
			}));
		},
		nudge() {
			!d && !e.reducedMotion() && E({
				type: "nudge",
				time: performance.now()
			});
		},
		relayout(t, n) {
			let r = e.config().snapPoints;
			if (d || y === null || i.phase === "dragging" || i.phase === "pending") return T(a);
			let o = r.findIndex((e) => e.id === y), s = r.findIndex((e) => e.id === n), c = o >= 0 ? o : s >= 0 ? s : Hs(r.map((e) => e.extent), a), { id: l, extent: u } = r[c];
			if (i.phase === "idle" && (i = nc(a, o), t || Math.abs(u - a) < .5)) return i = nc(u, c), T(u), t ? (l !== y && D({
				type: "snap",
				id: l,
				reason: "content-resize"
			}, performance.now()), e.onRest(l)) : void 0;
			E({
				type: "snap-to",
				time: performance.now(),
				id: l,
				reason: "content-resize"
			});
		},
		target: () => d ? null : y,
		isMoving: () => i.phase !== "idle",
		destroy() {
			w = !0, j(), c && r.cancelAnimationFrame(c), C.forEach((e) => e()), te.forEach((e) => e()), g && e.onDragChange(!1);
			for (let e of [
				"translate",
				"user-select",
				"opacity"
			]) t.style.removeProperty(e);
		}
	};
}
var Il, Ll, Rl = o((() => {
	wc(), Al(), un(), Pl(), tl(), sl(), Tl(), Il = .998, Ll = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"]), [data-drawer-no-drag]";
}));
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-scroll-snap.js
function zl(e) {
	let { sheet: t, host: n } = e, r = t.ownerDocument, i = r.defaultView ?? window, a = nc(0, -1), o = 0, s = [], c = null, l = !1, u = !1, d = !1, f = null, p = 0, m = 0, h = null, g = /* @__PURE__ */ new Map(), _ = null, v = al(n, {
		inset: "0 0 calc(var(--keyboard-inset, 0px) - 120px) 0",
		display: "block",
		"overflow-y": "scroll",
		"overflow-x": "hidden",
		"scroll-snap-type": "y mandatory",
		"scrollbar-width": "none",
		"overscroll-behavior": "contain",
		"pointer-events": "auto"
	}), y = al(t, {
		position: "absolute",
		left: "0",
		right: "0"
	}), b = "onscrollend" in n, x = i.ScrollTimeline, S = [
		cn(n, "scroll", A, { passive: !0 }),
		...b ? [cn(n, "scrollend", P)] : [],
		cn(n, "touchstart", () => {
			l = !0, u = !1, c && !f && I();
		}, { passive: !0 }),
		cn(n, "touchend", M, { passive: !0 }),
		cn(n, "touchcancel", M, { passive: !0 })
	], C = new IntersectionObserver(F, {
		root: n,
		rootMargin: "0px 0px -1px 0px",
		threshold: 0
	});
	C.observe(t);
	let w = () => e.config().dimension, T = () => e.config().snapPoints.at(-1)?.extent ?? 0, E = () => T() + Hl - o, D = () => Math.min(n.scrollTop + o, T());
	function O() {
		let r = e.config();
		o = r.dismissible ? -120 : r.snapPoints[0].extent, t.style.top = `${w() - o}px`;
		for (let e of s) e.remove();
		let i = r.snapPoints.map((e) => e.extent);
		s = (r.dismissible ? [o, ...i] : i).map((e) => k(e - o, "start")), s.push(k(E() + n.clientHeight - 1, "none")), n.append(...s);
		for (let e of g.keys()) t.contains(e) || g.delete(e);
		for (let e of Bl(t)) g.has(e) || g.set(e, [e.style.getPropertyValue("overflow-y"), e.style.getPropertyPriority("overflow-y")]);
	}
	function k(e, t) {
		let n = r.createElement("div");
		return n.setAttribute("aria-hidden", "true"), n.style.cssText = `position:absolute;left:0;width:1px;height:1px;top:${e}px;scroll-snap-align:${t};pointer-events:none`, n;
	}
	function A() {
		c || f || (_ && l && Math.abs(n.scrollTop - _.offsetTop) > 1 && L(), l && !d && N(!0), x || (m ||= i.requestAnimationFrame(j)), i.clearTimeout(p), !b && !l && (p = i.setTimeout(P, Vl)));
	}
	function j() {
		m = 0, e.onFrame(D());
	}
	function M() {
		if (l = !1, N(!1), _) {
			L();
			let t = e.config().snapPoints;
			return V(t[Hs(t.map((e) => e.extent), D())].id, "swipe");
		}
		!e.config().dismissible && n.scrollTop < -2 && e.onDismissAttempt(), (u || !b) && (p = i.setTimeout(P, Vl)), u = !1;
	}
	function N(t) {
		d !== t && (d = t, e.onDragChange(t));
	}
	function P() {
		if (l) {
			u = !0;
			return;
		}
		if (c || f) return;
		let t = e.config(), n = rc(a, {
			type: "rest",
			extent: D()
		}, t);
		a = n.state;
		for (let t of n.effects) t.type === "snap" && (h = t.id, e.onSnap(t.id, t.reason));
		a.restingIndex >= 0 && B(t.snapPoints[a.restingIndex].id);
	}
	function F(t) {
		t[t.length - 1].isIntersecting || c || f || h === null || !e.config().dismissible || (f = "swipe", h = null, e.onDismiss());
	}
	function I() {
		if (!c) return;
		let e = Math.max(0, c.extentAt(performance.now() - c.startTime) - o);
		z(), _ = k(e, "start"), n.append(_), n.scrollTop = e, j(), ee();
	}
	function L() {
		_?.remove(), _ = null;
	}
	function R(r, i, a, s) {
		z();
		let l = e.config().physics, u = Ys(l.response, l.dampingRatio, i - r, 0), d = Math.max(1, $s(u)), f = Math.max(o, r);
		n.scrollTop = f - o;
		let p = (e) => r + u.position(Math.max(0, e)), m = Math.abs(r - i) < .5, h = !m && !xl(), g = t.animate({ translate: h ? il({
			duration: d,
			extentAt: p
		}, (e) => `0 ${f - e}px`) : [`0 ${f - i}px`, `0 ${f - r}px`] }, {
			duration: d,
			easing: m || h ? "linear" : ec(u, i, r, d),
			fill: "both"
		});
		g.startTime = a, c = {
			animation: g,
			to: r,
			extentAt: p,
			startTime: a
		}, e.onMotion({
			type: "settle",
			extentAt: p,
			startTime: a,
			duration: d
		}), g.onfinish = () => {
			c?.animation === g && (c = null, s(), g.cancel());
		};
	}
	function z() {
		c?.animation.cancel(), c = null;
	}
	function B(t) {
		let r = e.config(), i = r.snapPoints.findIndex((e) => e.id === t);
		a = nc(r.snapPoints[i].extent, i), h = t, n.style.pointerEvents = e.isInteractive(t) ? "none" : "auto";
		let o = i === r.snapPoints.length - 1;
		for (let [e, [t, n]] of g) o ? e.style.setProperty("overflow-y", t, n) : e.style.overflowY = "hidden";
		e.onRest(t), ee();
	}
	function ee() {
		if (!x) return;
		let t = E(), r = new x({
			source: n,
			axis: "block"
		});
		e.onMotion({
			type: "timeline",
			timeline: r,
			extentAt: (e) => Math.min(T(), e * t + o)
		});
	}
	function V(t, n) {
		let r = e.config().snapPoints.find((e) => e.id === t);
		if (!r || f === "close") return;
		f = null, t !== h && (h = t, e.onSnap(t, n));
		let i = c ? c.extentAt(performance.now() - c.startTime) : D();
		R(r.extent, i, performance.now(), () => B(t));
	}
	return {
		open(t, r) {
			f = null, h = t, O();
			let a = e.config().snapPoints.find((e) => e.id === t);
			if (!a) return;
			if (!r) return n.scrollTop = a.extent - o, B(t);
			R(a.extent, -120, performance.now() + ol, () => B(t));
			let s = c;
			nl(i, (t) => {
				s && c === s && (s.animation.startTime = t, s.startTime = t, e.onMotionStart(t));
			});
		},
		close() {
			let t = f;
			f = "close", t || (h = null, R(-120, c ? c.extentAt(performance.now() - c.startTime) : D(), performance.now(), () => e.onRest(null)));
		},
		snapTo: V,
		nudge() {
			if (f || e.reducedMotion() || h === null) return;
			let t = e.config().snapPoints.find((e) => e.id === h);
			t && R(t.extent, t.extent - 20, performance.now(), () => B(t.id));
		},
		relayout(t, r) {
			if (f || l) return;
			let i = e.config().snapPoints, a = i.findIndex((e) => e.id === h), s = i.findIndex((e) => e.id === r), u = a >= 0 ? a : s >= 0 ? s : Hs(i.map((e) => e.extent), D()), d = o;
			O();
			let p = i[u];
			if (p.id !== h && (h = p.id, e.onSnap(p.id, "content-resize")), c) {
				let e = c, t = performance.now();
				(e.to !== p.extent || o !== d) && (R(p.extent, e.extentAt(t - e.startTime), Math.max(t, e.startTime), () => B(p.id)), c = Object.assign(e, c));
			} else n.scrollTop = p.extent - o, B(p.id);
		},
		target: () => f ? null : h,
		isMoving: () => !!c || d,
		destroy() {
			z(), L(), i.clearTimeout(p), m && i.cancelAnimationFrame(m), C.disconnect(), S.forEach((e) => e());
			for (let e of s) e.remove();
			for (let [e, [t, n]] of g) e.style.setProperty("overflow-y", t, n);
			d && e.onDragChange(!1), t.style.removeProperty("top"), y(), v();
		}
	};
}
function Bl(e) {
	let t = e.ownerDocument.defaultView ?? window;
	return Array.from(e.querySelectorAll("*")).filter((e) => /auto|scroll/.test(t.getComputedStyle(e).overflowY));
}
var Vl, Hl, Ul = o((() => {
	wc(), un(), sl(), Tl(), Vl = 120, Hl = 24;
}));
// node_modules/@ui-sdk/core/dist/foundation/popups/theme-color.js
function Wl(e) {
	let t = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(e);
	return t ? [
		t[1],
		t[2],
		t[3]
	].map(Number) : null;
}
function Gl(e, t) {
	let n = Array.from(e.querySelectorAll("meta[name=\"theme-color\"]")), r = n.map((e) => e.content), i = r.map((t) => Wl(Kl(e, t))), a = -1;
	function o(e) {
		let o = Math.round(e * t * 100) / 100;
		o !== a && (a = o, n.forEach((e, t) => {
			let n = i[t];
			n && (e.content = o ? `rgb(${n.map((e) => Math.round(e * (1 - o))).join(" ")})` : r[t]);
		}));
	}
	function s() {
		n.forEach((e, t) => e.content = r[t]), a = -1;
	}
	return {
		write: o,
		restore: s
	};
}
function Kl(e, t) {
	let n = e.createElement("span");
	n.style.color = t, n.style.display = "none", e.body.append(n);
	let r = e.defaultView?.getComputedStyle(n).color ?? t;
	return n.remove(), r;
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet.js
function ql(e) {
	return {
		side: () => "bottom",
		snapPoints: () => ["content"],
		snapPoint: () => null,
		dismissible: () => !0,
		modalAbove: () => void 0,
		driver: () => "auto",
		expandOnScroll: () => !0,
		physics: () => void 0,
		backdrop: () => void 0,
		hostBackdrop: !1,
		outlets: () => [],
		parent: () => void 0,
		themeColor: () => !1,
		preventEdgeSwipe: () => !1,
		canMouseDrag: nu,
		onSnap: ru,
		onRest: ru,
		onDismissAttempt: ru,
		onDragChange: ru,
		onLayout: ru,
		...Jl(e)
	};
}
function Jl(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
function Yl(e) {
	for (let t = e.parent; t; t = t.parent) {
		let e = au.get(t);
		if (e) return e;
	}
}
function Xl(e) {
	for (let t = e instanceof Element ? e : null; t;) {
		if (iu.has(t)) return t;
		let e = t.getRootNode();
		t = t.parentElement ?? (e instanceof ShadowRoot ? e.host : null);
	}
	return null;
}
function Zl(e, t) {
	let n = t.driver();
	return n === "auto" ? t.modalAbove() === void 0 && t.expandOnScroll() && !!e.matchMedia?.("(hover: none) and (pointer: coarse)").matches : n === "scroll-snap";
}
function Ql(e, t) {
	let n = ql(t), { host: r } = n, i = e.ownerDocument, a = i.defaultView ?? window, o = a.matchMedia?.("(prefers-reduced-motion: reduce)"), s = Wc(n.side(), e), c = [], l = 0, u, d = Oc.ios, f, p, m = {
		snapPoints: [],
		dimension: 0,
		dismissible: !0,
		expandOnScroll: !0,
		physics: d,
		contentScroll: Ec
	}, h = s === "bottom" && Zl(a, n);
	iu.add(e);
	let g = [$l(r, s, e), eu(e)], _ = [], v = hl({
		sheet: e,
		backdrop: n.backdrop,
		dimmed: n.hostBackdrop ? r : void 0,
		outlets: n.outlets,
		ancestors: () => _,
		themeColor: (e) => f?.write(e)
	});
	function y() {
		let e = n.physics();
		return e !== u && (u = e, d = e ? {
			...Oc.ios,
			...e
		} : Oc.ios), m.physics = d, m.dismissible = n.dismissible(), m.expandOnScroll = n.expandOnScroll(), m;
	}
	let b = !1;
	function x() {
		b = !0;
		let t = Wc(n.side(), e);
		t !== s && (s = t, g[0](), g[0] = $l(r, s, e));
		let o = ($c(s) ? r.clientHeight : r.clientWidth) - (h ? 120 : 0);
		A ??= a.visualViewport?.height, l = qc(e, s);
		let u = parseFloat(a.getComputedStyle(i.documentElement).fontSize) || 16, d = Mc(n.snapPoints(), {
			container: o,
			content: l,
			rootFontSize: u
		});
		d.length || d.push({
			id: "content",
			value: "content",
			extent: l,
			ids: ["content"]
		});
		let f = o !== m.dimension || d.length !== c.length || d.some((e, t) => e.id !== c[t].id || Math.abs(e.extent - c[t].extent) >= .5);
		return c = d, m.dimension = o, m.snapPoints = c.map(({ id: e, extent: t }) => ({
			id: e,
			extent: t
		})), v.configure({
			snapExtents: m.snapPoints.map((e) => e.extent),
			undimmedIndex: Nc(c, n.modalAbove())
		}), f && E(), f;
	}
	let S = !1, C = (e) => e === null ? null : c.find((t) => t.id === e)?.value ?? null, w = {
		sheet: e,
		host: r,
		side: () => s,
		config: y,
		size: () => l,
		closedExtent: () => rl(s),
		reducedMotion: () => !!o?.matches,
		owns: (t) => Xl(t) === e,
		canMouseDrag: n.canMouseDrag,
		onSnap: (e, t, r) => {
			let i = C(e);
			i !== null && n.onSnap(i, t, r);
		},
		onRest(e) {
			if (S) return;
			let t = c.find((t) => t.id === e);
			v.apply(t?.extent ?? rl(s), { rest: !0 }), n.onRest(C(e)), I && e !== null && R(), I = !1;
		},
		onDismiss: n.onDismiss,
		onDismissAttempt: n.onDismissAttempt,
		onDragChange: n.onDragChange,
		isInteractive: (e) => ee.isInteractiveAt(C(e)),
		onFrame: (e) => S || v.apply(e),
		onMotion: (e) => S || v.play(e),
		onMotionStart: (e) => S || v.sync(e)
	}, T = !0;
	function E() {
		if (!T) return n.onLayout({
			side: s,
			snapPoints: c
		});
		queueMicrotask(() => S || n.onLayout({
			side: s,
			snapPoints: c
		}));
	}
	y();
	let D = h ? zl(w) : Fl(w);
	e.setAttribute("data-driver", h ? "scroll-snap" : "pointer"), T = !1;
	let O = new ResizeObserver(() => {
		z(!1);
	});
	O.observe(e), O.observe(r);
	let k = 0, A, j = null, M = [
		Ic(r, {
			before: () => k = e.getBoundingClientRect().top,
			after: N
		}),
		...n.preventEdgeSwipe() ? [cn(i, "touchstart", P, {
			capture: !0,
			passive: !1
		})] : [],
		...ei() ? [cn(i, "touchend", F, {
			capture: !0,
			passive: !1
		})] : [],
		cn(e, "focusin", L)
	];
	function N() {
		z(!0), R();
		let t = a.visualViewport?.height;
		if (t === A) return;
		A = t, j?.cancel(), j = null;
		let n = k - e.getBoundingClientRect().top;
		Math.abs(n) < 1 || o?.matches || (j = r.animate({ translate: [`0 ${n}px`, "0 0"] }, su));
	}
	function P(e) {
		if (!e.cancelable) return;
		let t = e.touches[0];
		if (!t || t.clientX > ou && t.clientX < a.innerWidth - ou) return;
		let i = e.target;
		i && (r.contains(i) || n.backdrop()?.contains(i)) && e.preventDefault();
	}
	function F(t) {
		let n = t.target;
		(n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) && e.contains(n) && n !== i.activeElement && !D.isMoving() && t.cancelable && (t.preventDefault(), n.focus({ preventScroll: !0 }));
	}
	let I = !1;
	function L() {
		D.isMoving() ? I = !0 : R();
	}
	function R() {
		let t = i.activeElement;
		if (!(t instanceof HTMLElement) || !e.contains(t) || t === e) return;
		let n = Yc(t, e, "bottom");
		if (!n) return;
		let r = a.visualViewport, s = Math.min(n.getBoundingClientRect().bottom, r ? r.offsetTop + r.height : a.innerHeight), { top: c, bottom: l } = t.getBoundingClientRect(), u = n.getBoundingClientRect().top, d = l + 16 > s ? l + 16 - s : c - 16 < u ? c - 16 - u : 0;
		d && n.scrollBy({
			top: d,
			behavior: o?.matches ? "instant" : "smooth"
		});
	}
	function z(e) {
		let t = !b;
		x() && !t && D.relayout(e, c[Nc(c, n.snapPoint())]?.id);
	}
	function B(e) {
		let t = Nc(c, e);
		return c[t >= 0 ? t : 0]?.id;
	}
	let ee = {
		element: e,
		parent: n.parent,
		open(e) {
			if (S) return;
			_ = [];
			for (let e = n.parent(); e; e = e.parent()) _.push(e.element);
			x(), y(), n.themeColor() && (f ??= Gl(i, d.dim)), e && v.apply(rl(s)), p?.();
			let t = n.backdrop();
			p = t && al(t, { "will-change": "opacity" }), D.open(B(n.snapPoint()), e);
		},
		close: () => S || D.close(),
		snapTo(e, t) {
			let n = Nc(c, e);
			n >= 0 && c[n].id !== D.target() && D.snapTo(c[n].id, t);
		},
		nudge: () => D.nudge(),
		snapPoints: () => c,
		target: () => C(D.target()),
		isInteractiveAt: (e) => Pc(c, e, n.modalAbove()),
		refresh() {
			z(!1);
		},
		destroy() {
			S = !0, O.disconnect(), j?.cancel(), M.forEach((e) => e()), D.destroy(), v.destroy(), p?.(), f?.restore(), g.forEach((e) => e()), e.removeAttribute("data-driver"), iu.delete(e);
		}
	};
	return ee;
}
function $l(e, t, n) {
	let r = $c(t), i = r ? t === "bottom" : t === "right" != (n.ownerDocument.defaultView?.getComputedStyle(e).direction === "rtl");
	return al(e, {
		position: "fixed",
		inset: "0 0 var(--keyboard-inset, 0px) 0",
		width: "auto",
		height: "auto",
		"max-width": "none",
		"max-height": "none",
		margin: "0",
		padding: "0",
		border: "0",
		background: "transparent",
		color: "inherit",
		overflow: "visible",
		display: "flex",
		"flex-direction": r ? "column" : "row",
		"justify-content": i ? "flex-end" : "flex-start",
		"pointer-events": "none"
	});
}
function eu(e) {
	return al(e, {
		"pointer-events": "auto",
		"overscroll-behavior": "contain",
		"will-change": "translate"
	});
}
var tu, nu, ru, iu, au, ou, su, cu = o((() => {
	Dc(), kc(), un(), Uc(), ri(), tl(), sl(), Tl(), Rl(), Ul(), tu = "a[href], button, label, summary, [role=\"button\"], [role=\"link\"], [role=\"slider\"], [tabindex]:not([tabindex=\"-1\"])", nu = (e) => !e.closest(tu), ru = () => {}, iu = /* @__PURE__ */ new WeakSet(), au = /* @__PURE__ */ new WeakMap(), ou = 24, su = {
		duration: 250,
		easing: "cubic-bezier(0.38, 0.7, 0.125, 1)"
	};
})), lu = /* @__PURE__ */ c({
	prepareVariables: () => ml,
	presentSheet: () => pu
});
function uu(e) {
	let t = e.getAttribute("data-slot");
	t && Yt(e.ownerDocument, `ui-sdk-sheet-${t}`, `@layer ui-sdk { :where([data-slot="${t}"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }`);
}
function du(e, t) {
	let n = [], r = (e) => {
		for (let i of Array.from(e.children)) t.includes(i) || (t.some((e) => e && i.contains(e)) ? r(i) : i instanceof HTMLElement && n.push(Kt(i, "display", "none")));
	};
	return r(e), () => n.forEach((e) => e());
}
function fu(e, t, n) {
	let r, i = t.bind(e, {
		...n,
		position: void 0,
		inline: !0,
		onShow() {
			let [t, i] = n.drillIn();
			return t && (r = du(t, [e, i])), () => r?.();
		},
		onClose() {
			r?.(), r = Kt(e, "display", "none");
		}
	});
	return () => {
		i(), r?.();
	};
}
function pu(e, t, n) {
	if (n.drillIn) return fu(e, t, n);
	let r = e.parentElement;
	if (!r) return;
	uu(r);
	let i;
	return t.bind(e, {
		...n,
		position: void 0,
		host: () => r,
		onShow(a) {
			let o = mu(e, r, t, n, a);
			return i = o.sheet, () => {
				o.hide(), i = void 0;
			};
		},
		onClose: () => i?.close()
	});
}
function mu(e, t, n, r, i) {
	let a = null, o = Yl(i), s = !r.backdrop?.(), c = Ql(e, {
		host: t,
		snapPoints: () => r.snapPoints ?? ["content"],
		snapPoint: () => a,
		backdrop: r.backdrop,
		hostBackdrop: s,
		dismissible: r.dismissible,
		onDismissAttempt: r.onDismissAttempt,
		parent: () => o?.(),
		onSnap: (e) => a = e,
		onDismiss(e) {
			n.requestClose("swipe", e), requestAnimationFrame(() => {
				let e = a ?? c.snapPoints()[0]?.value;
				i.active() && e !== void 0 && c.snapTo(e, "imperative");
			});
		}
	});
	au.set(i, () => c), r.onSheet?.(c);
	let l = cn(e, "focusin", (e) => {
		let t = c.snapPoints().at(-1);
		t && c.snapPoints().length > 1 && e.target.matches("input, textarea") && c.snapTo(t.value, "imperative");
	}), u = s ? getComputedStyle(e).getPropertyValue("--sheet-backdrop") : "transparent";
	return u && t.style.setProperty("--sheet-backdrop", u), i.active() && c.open(n.opener() !== "initial"), {
		sheet: c,
		hide() {
			l(), au.delete(i), c.destroy(), r.onSheet?.(void 0), t.style.removeProperty("--sheet-backdrop");
		}
	};
}
var hu = o((() => {
	un(), sn(), cu(), Tl();
}));
// node_modules/@ui-sdk/core/dist/foundation/popups/presentation.js
ri();
var gu, _u = () => gu ??= Promise.resolve().then(() => (hu(), lu)), vu = (e) => ni && matchMedia(e).matches;
function yu(e, t, n, r, i) {
	let a = () => {
		let e = n(), t = e === "auto" && vu("(max-width: 640px) and (pointer: coarse)");
		return e === "sheet" || t ? "sheet" : r;
	}, o = () => e.set({ presentation: a() }), s = n();
	return s === "sheet" && o(), ni && !gu && (s === "sheet" || s === "auto" && vu("(pointer: coarse)")) && (window.requestIdleCallback ?? setTimeout)(() => _u().then((e) => e.prepareVariables())), {
		open: o,
		resolve: a,
		bind(r, a) {
			let s = t();
			if (n() === "auto" && s.opener() === "initial" && e.get().open && queueMicrotask(o), e.get().presentation !== "sheet") return s.bind(r, a);
			let c, l = !1, u = () => r.hidden ||= !0, d = new MutationObserver(u), f = (e) => {
				d.disconnect(), l || (c = e());
			};
			_u().then(({ presentSheet: e }) => f(() => e(r, s, {
				...i?.sheet,
				...a
			})), () => f(() => s.bind(r, a))), u(), d.observe(r, { attributeFilter: ["hidden"] });
			let p = ba(r);
			return () => {
				l = !0, d.disconnect(), p(), c?.();
			};
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-presets.js
function bu(e, t) {
	let n = e.preset.behavior === "dialog";
	return n && e.store.set({ presentation: "dialog" }), yu(e.store, () => e.popup, () => e.rules?.presentation ? e.rules.presentation() : e.options().presentation, n ? "dialog" : "popover", t);
}
var xu = {
	payload: Rs,
	behavior: "popover",
	role: "dialog",
	dismissal: ko,
	modal: !1,
	placement: js,
	presentation: bu,
	press: Ms,
	hover: Fs,
	resetStyles: Ls
};
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcut-order.js
function Su(e, t, n = () => !1, r = () => !1) {
	if (!e) return 0;
	let i = typeof e == "function" ? e() : e;
	if (!i || !i.isConnected) return null;
	if (n(i)) return 1e400;
	let a = t(i);
	return a ? a.order ?? 0 : r(i) ? null : 0;
}
function Cu(e, t) {
	return e === null ? !1 : t === void 0 || e >= t;
}
function wu(e) {
	if (!e || !e.tagName) return !1;
	let t = e;
	if (t.isContentEditable || t.tagName === "TEXTAREA" || t.tagName === "SELECT") return !0;
	if (t.tagName !== "INPUT") return !1;
	let n = t.type;
	return !/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(n);
}
ri(), un();
var Tu = (e) => (typeof e.keys == "function" ? e.keys() : e.keys) || void 0;
function Eu(e) {
	return mi(e, !0).split("+").sort().join("+");
}
function Du() {
	let e = [], t = /* @__PURE__ */ new Set(), n = 0, r;
	function i() {
		return Ri().filter((e) => e.blocking).at(-1)?.order;
	}
	function a(e, n) {
		let { scope: r, when: i, layer: a } = e.options;
		if (r !== void 0 && !t.has(r) || i && !i()) return null;
		let o = Su(a, Wi, Ni, xa);
		return Cu(o, n) ? o : null;
	}
	function o(t) {
		if (t.defaultPrevented || ln(t)) return;
		let n, r, o = di();
		for (let s of e) {
			let e = Tu(s);
			if (!e || t.repeat && !s.options.repeat || !bi(t, e, o) || (n ??= {
				typing: wu(t.composedPath()[0]),
				blocking: i()
			}, n.typing && !s.options.allowInInput && !xi(e))) continue;
			let c = a(s, n.blocking);
			c !== null && (!r || c > r.order || c === r.order && s.id > r.entry.id) && (r = {
				entry: s,
				order: c
			});
		}
		r && (t.preventDefault(), r.entry.handler(t));
	}
	function s() {
		!r && ni && (r = cn(document, "keydown", o));
	}
	return {
		register(t, i, a = {}) {
			typeof t == "string" && Eu(t);
			let o = {
				keys: t,
				handler: i,
				options: a,
				id: n++
			};
			return e.push(o), s(), () => {
				let t = e.indexOf(o);
				t !== -1 && e.splice(t, 1), e.length || (r?.(), r = void 0);
			};
		},
		list() {
			let t = ni ? i() : void 0, n = di();
			return e.filter((e) => !!Tu(e) && a(e, t) !== null).map((e) => ({
				keys: Tu(e),
				hint: _i(Tu(e), n),
				ariaKeyshortcuts: mi(Tu(e), n),
				description: e.options.description,
				scope: e.options.scope
			}));
		},
		setScope(e, n) {
			n ? t.add(e) : t.delete(e);
		},
		isScopeActive: (e) => t.has(e),
		destroy() {
			e.length = 0, t.clear(), r?.(), r = void 0;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcuts.js
var Ou = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.shortcuts@1")] ??= Du();
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcut-slot.js
function ku(e, t) {
	return e ? _i(e, t) : "";
}
function Au(e) {
	queueMicrotask(() => e.get().apple !== di() && e.set({ apple: di() }));
}
function ju(e, t, n, r) {
	let i, a, o = () => {
		let r = e() || void 0;
		r !== i && (a?.(), i = r, a = r ? Ou.register(r, t, n) : void 0);
	};
	o();
	let s = r(o);
	return () => {
		s(), a?.();
	};
}
function Mu(e, t, n, { beside: r = !1 } = {}) {
	return wo(e, t).find((e) => e.el.contains(n) || r && !!n.parentElement?.contains(e.el))?.props?.shortcut;
}
function Nu(e, t) {
	return e({
		props: { shortcut: "string" },
		state: (e, { props: n, api: r }) => ({ text: ku(n.shortcut ?? t(e, r), e.apple) }),
		attrs: () => ({
			"aria-hidden": "true",
			translate: "no"
		}),
		bind(e, { store: n, api: r, props: i }) {
			if (Au(n), e.childNodes.length) return;
			let a = () => {
				let a = n.get();
				e.textContent = ku(i.shortcut ?? t(a, r, e), a.apple);
			};
			a();
			let o = n.subscribe(a);
			return () => {
				o(), e.textContent = "";
			};
		}
	});
}
// node_modules/@ui-sdk/react/dist/render-element.js
function Pu(e) {
	let t = e;
	return !!(t?.isDefaultPrevented?.() ?? t?.defaultPrevented);
}
function Fu(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = Iu(i, r) : e === "ref" && i ? t.ref = zu(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), Pu(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function Iu(e, t) {
	if (typeof e != "function" && typeof t != "function") return {
		...e,
		...t
	};
	let n = (e, t) => typeof e == "function" ? e(t) : e;
	return (r) => ({
		...n(e, r),
		...n(t, r)
	});
}
var Lu = /* @__PURE__ */ new WeakMap();
function Ru(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function zu(e, t) {
	if (!e || !t) return e ?? t;
	let n = Lu.get(e);
	n || Lu.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [Ru(e, n), Ru(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : Ru(r ? t : e, null));
	}, n.set(t, r)), r;
}
function Bu(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) t = n._init(n._payload), n = t;
	return t;
}
function Vu(e, t, n, r = {}) {
	if (typeof t.className == "function" && (t = {
		...t,
		className: t.className(r)
	}), typeof t.style == "function" && (t = {
		...t,
		style: t.style(r)
	}), typeof t.children == "function" && (t = {
		...t,
		children: t.children(r)
	}), typeof n == "function") return n(t, r);
	let i = Bu(n);
	return i ? k.cloneElement(i, Fu(t, i.props)) : k.createElement(e, t);
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var Hu = /* @__PURE__ */ s(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), X = (/* @__PURE__ */ s(((e, t) => {
	t.exports = Hu();
})))(), Uu = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), Wu = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ Uu("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, Gu = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), Ku = /* @__PURE__ */ new Map();
function qu(e) {
	let t = Ku.get(e);
	if (t) return t;
	t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e === -1) continue;
		let r = n.slice(0, e).trim();
		t[r.startsWith("--") ? r : r.replace(/-(\w)/g, (e, t) => t.toUpperCase())] = n.slice(e + 1).trim();
	}
	return Ku.size >= 500 && Ku.clear(), Ku.set(e, t), t;
}
var Ju = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Uu("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), Yu = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys(Ju)
};
function Xu(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[Wu[n] ?? n] = Gu.has(n) ? !0 : n === "style" ? qu(r) : r);
	}
	return t;
}
function Zu(e, t) {
	let n = `ui-sdk-${k.useId()}`, r = (r = {}) => Ot(() => e({
		...t,
		...r,
		controller: void 0,
		id: n
	})), [i, a] = k.useState(() => r());
	k.useLayoutEffect(() => jt(i), [i]);
	let o = {
		...t,
		id: n
	}, s = nd(t), c = i.get(), l = rd(s, () => i.preview(o)), u = l && {
		options: o,
		outers: s,
		base: c,
		state: l,
		handed: !1,
		pending: /* @__PURE__ */ new Set()
	};
	k.useLayoutEffect(() => {
		ed(i, o, u, s);
	});
	let d = k.useRef({
		mounted: 0,
		destroyed: !1
	});
	k.useEffect(() => {
		let n = d.current;
		return n.mounted++, fd.delete(i), dd?.unregister(n), n.destroyed && (n.destroyed = !1, a(r(hd(e, i, t)))), () => {
			n.mounted--, queueMicrotask(() => {
				if (n.mounted || n.destroyed) return;
				Mt(i);
				let e = () => {
					n.destroyed = !0, i.destroy();
				};
				ld.has(i) ? ud(i) ? md(i, e) : e() : dd?.register(n, i, n);
			});
		};
	}, [i]), k.useEffect(() => Gt());
	let f = k.useMemo(() => ({
		primitive: e,
		instance: i,
		get state() {
			return sd(this);
		},
		get api() {
			return i.api;
		}
	}), [i]);
	if (!u) return f;
	let p = id(f, {});
	return Qu.set(p, u), p;
}
var Qu = /* @__PURE__ */ new WeakMap(), $u;
function ed(e, t, n, r) {
	n && (n.handed = !0);
	let i = $u;
	$u = n;
	try {
		rd(r, () => e.setOptions(t));
	} finally {
		$u = i;
	}
}
var td = /* @__PURE__ */ new WeakMap();
function nd(e) {
	let t;
	for (let n in e) {
		let r = td.get(e[n]);
		r && (t ??= []).push(r);
	}
	return t;
}
function rd(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => cd(t, e);
	}
	return n();
}
function id(e, t) {
	let n = Object.defineProperties({}, {
		...Object.getOwnPropertyDescriptors(e),
		...Object.getOwnPropertyDescriptors(t),
		state: {
			get: () => sd(n),
			enumerable: !0
		}
	}), r = Qu.get(e);
	return r && Qu.set(n, r), n;
}
function ad(e, t, n) {
	let r = e.instance.part(t, n);
	return cd(e, (e) => qn(r, r.props, e));
}
function od(e, t, n, r = {}) {
	let i = e.instance.part(t, n);
	return cd(e, (e) => vd(i, i.props, r, e));
}
function sd(e) {
	let { instance: t } = e, n = t.get(), r = Qu.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = rd(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function cd(e, t, n) {
	let r = sd(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var ld = /* @__PURE__ */ new WeakMap(), ud = (e) => !!ld.get(e)?.isConnected, dd = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), fd = /* @__PURE__ */ new Map(), pd;
function md(e, t) {
	fd.set(e, t), pd ??= setInterval(() => {
		for (let [e, t] of fd) ud(e) || (fd.delete(e), t());
		fd.size || (clearInterval(pd), pd = void 0);
	}, 1e3);
}
function hd(e, t, n) {
	let r = Cr(e).options, i = t.get(), a = {};
	for (let e in i) {
		let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
		t in r && n[e] === void 0 && (a[t] = i[e]);
	}
	return a;
}
var gd = /* @__PURE__ */ new WeakMap();
function _d(e) {
	let t = gd.get(e);
	if (t) return t;
	let n = ar(e, Yu), r = !1;
	return t = (e) => {
		if (r = !e, e) return n(e);
		queueMicrotask(() => {
			r && n(null);
		});
	}, gd.set(e, t), t;
}
function vd(e, t, n, r) {
	mr(e, n.id);
	let i = {};
	for (let [t, n] of Object.entries(Qn(e))) {
		let e = Ju[t];
		e && (i[e] = (e) => {
			n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
		});
	}
	return Fu(i, n, Xu(Wn(Hn(e, t, r), (e) => n[Wu[e] ?? e] != null)), {
		id: n.id,
		ref: _d(e)
	});
}
function yd(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var bd = /* @__PURE__ */ new WeakMap();
function xd(e, t) {
	for (let n in {
		...e,
		...t
	}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !fn(e[n], t[n])) return !0;
	return !1;
}
function Sd(e, t, n, r) {
	let { instance: i } = e, [, a] = k.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = cd(e, (t) => ({
		handle: e,
		around: r,
		props: n,
		snapshot: Kn(o, n, t),
		read: /* @__PURE__ */ new Set(),
		attrs: Hn(o, n, t),
		present: qn(o, n, t),
		version: wr(i)
	}), r), c = new Proxy(s.snapshot, { get(e, t) {
		return typeof t == "string" && s.read.add(t), e[t];
	} }), l = k.useRef(s), u = Qu.get(e);
	u && !u.handed && u.pending.add(l);
	let d = k.useCallback((e, t = !1) => {
		let n = l.current;
		cd(n.handle, (r) => {
			if (n.read.size) {
				let e = Kn(o, n.props, r);
				for (let t of n.read) if (!mn(e[t], n.snapshot[t])) return n.snapshot = e, !0;
			}
			let a = qn(o, n.props, r);
			return a === n.present ? wr(i) === n.version && !t ? !1 : (n.version = wr(i), a && !yd(Hn(o, n.props, r), n.attrs, e ? void 0 : Jn(o))) : !0;
		}, n.around) && a();
	}, [i, o]);
	k.useLayoutEffect(() => {
		let e = o.props !== n && xd(o.props, n);
		$n(o, n), u?.pending.delete(l), o.el && !ud(i) && ld.set(i, o.el), l.current = s, d(!0), e && bd.get(i)?.forEach((e) => e());
	});
	let f = Yn(o, n);
	return k.useLayoutEffect(() => {
		let e = () => d(!0, !0), t = bd.get(i);
		t || bd.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
		let n = Zn(o, () => {
			$u?.pending.has(l) || d(!1);
		}, l.current.props);
		return () => {
			t.delete(e), n();
		};
	}, [
		o,
		f,
		d
	]), c;
}
var Cd = (e) => typeof e == "object" ? e.kind : e, wd = (e, t) => {
	if (typeof e != "object") return;
	let [n, r = t] = e.from.split(".");
	return {
		slot: n,
		prop: r
	};
}, Td = (e) => e.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase());
function Ed(e, t) {
	let n = {}, r = {};
	for (let i in e) (i in t ? n : r)[i] = e[i];
	return [n, r];
}
var Dd = /* @__PURE__ */ new WeakMap();
function Od(e) {
	let t = Dd.get(e);
	return t || Dd.set(e, t = {
		context: k.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), t;
}
function kd({ handle: e, children: t }) {
	let { context: n } = Od(e.primitive), r = k.useMemo(() => ({
		handle: e,
		around: {}
	}), [e]);
	return /* @__PURE__ */ (0, X.jsx)(n.Provider, {
		value: r,
		children: t
	});
}
function Ad(e) {
	return k.useContext(Od(e).context)?.handle;
}
function jd(e) {
	let t = Ad(e);
	if (!t) throw Error(`The ${e.name} parts must be used inside their root.`);
	return t;
}
function Md(e, t, n, r = {}, i = "div") {
	let a = typeof e == "function" ? e : e.primitive, { context: o, provides: s, keyed: c } = Od(a), l = k.useContext(o), u = typeof e == "function" ? l?.handle : e;
	if (!u) throw Error(`The ${a.name} ${t} part must be used inside its root.`);
	let { render: d, ...f } = r, p = k.useMemo(() => ({
		handle: u,
		around: {}
	}), [u]), m = l?.handle === u ? l : p, h = c.has(t) ? {
		...n,
		value: n.id
	} : n, g = s.has(t) ? {
		handle: u,
		around: {
			...m.around,
			[t]: h
		},
		shown: {
			...m.shown,
			[t]: n
		}
	} : m, _ = Sd(u, t, n, g.shown), v = u.instance.part(t, n, !0);
	k.useLayoutEffect(() => () => ar(v, Yu)(null), [v]);
	let y = cd(u, (e) => {
		if (!qn(v, n, e)) return;
		let t = Bu(d), r = k.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? f : {
			...f,
			id: r
		};
		return vd(v, n, i, e);
	}, g.shown), b = y ? Vu(i, y, d, _) : null;
	return g === l ? b : /* @__PURE__ */ (0, X.jsx)(o.Provider, {
		value: g,
		children: b
	});
}
function Nd(e, t) {
	let n = Cr(e), { context: r, provides: i, keyed: a } = Od(e);
	for (let [e, t] of Object.entries(n.slots)) for (let n in t) {
		let r = wd(t[n], n);
		r && i.add(r.slot), Cd(t[n]) === "key" && a.add(e);
	}
	let o = Td(e.name ?? ""), s = {};
	function c(r) {
		let [i, a] = Ed(r, n.options), o = Zu(e, i);
		return t.root ? Md(o, "root", ...Ed(a, n.slots.root ?? {}), t.root) : /* @__PURE__ */ (0, X.jsx)(kd, {
			handle: o,
			children: r.children
		});
	}
	c.displayName = o, s.Root = c;
	for (let [i, a] of Object.entries(t)) {
		if (i === "root") continue;
		let t = n.slots[i] ?? {}, c = Object.keys(t).filter((e) => Cd(t[e]) === "id"), l = Object.keys(t).find((e) => Cd(t[e]) === "key"), u = (n) => {
			let [s, d] = Ed(n, t);
			n.id !== void 0 && (d.id = n.id);
			for (let e of c) {
				let t = k.useId();
				s[e] ??= t;
			}
			let f = k.useContext(r);
			l && (s.id ??= f?.handle.api?.internal.keyOf(s[l]));
			for (let e in t) {
				let n = t[e], r = wd(n, e);
				if (!r || s[e] !== void 0) continue;
				let i = f?.around[r.slot];
				if (!i && n.required) throw Error(`<${u.displayName}> must be used inside <${o}${Td(r.slot)}>.`);
				s[e] = i?.[r.prop];
			}
			return Md(e, i, s, d, a);
		};
		u.displayName = o + Td(i), s[Td(i)] = u;
	}
	return s;
}
// node_modules/@ui-sdk/react/dist/button.js
function Pd({ disabled: e, focusableWhenDisabled: t, type: n, pendingAnnouncement: r, debug: i, onClick: a, render: o, ...s }) {
	let c = Zu($r, {
		disabled: e,
		focusableWhenDisabled: t,
		type: n,
		pendingAnnouncement: r,
		debug: i
	}), l = (e) => {
		c.api.internal.press(e.nativeEvent, (t) => a?.(e, t)), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
	};
	return Md(c, "root", {}, {
		...s,
		render: (e, t) => Vu("button", {
			...e,
			onClick: l
		}, o, t)
	}, "button");
}
// ui/src/components/liquid-glass/dom-snapshot.ts
var Fd = [
	"TopLeft",
	"TopRight",
	"BottomRight",
	"BottomLeft"
];
function Id(e, t, n) {
	let r = e.borderRadius;
	if (r && !r.includes("%") && !r.includes(" ") && !r.includes("/")) return Math.min(parseFloat(r) || 0, t / 2, n / 2);
	let i = e.borderTopLeftRadius;
	return !i.includes("%") && !i.includes(" ") && i === e.borderTopRightRadius && i === e.borderBottomRightRadius && i === e.borderBottomLeftRadius ? Math.min(parseFloat(i) || 0, t / 2, n / 2) : Fd.map((r) => {
		let [i = "0", a = i] = e[`border${r}Radius`].split(" ");
		return {
			x: Math.max(0, Vd(i, t)),
			y: Math.max(0, Vd(a, n))
		};
	});
}
var Ld = (e) => typeof e == "number" ? e > 0 : e.some((e) => e.x > 0 && e.y > 0), Rd = (e, t) => typeof e == "number" ? Math.max(0, e - t) : e.map((e) => ({
	x: Math.max(0, e.x - t),
	y: Math.max(0, e.y - t)
})), zd = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function Bd(e, t) {
	let n = [], r = 0, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		o === "(" ? r++ : o === ")" ? r-- : o === t && r === 0 && (n.push(e.slice(i, a)), i = a + 1);
	}
	return n.push(e.slice(i)), n.map((e) => e.trim()).filter(Boolean);
}
var Vd = (e, t) => e.endsWith("%") ? t * parseFloat(e) / 100 : parseFloat(e) || 0;
function Hd(e, t) {
	if (!e) return t / 2;
	let n = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);
	return n ? t * Number(n[1]) / 100 + (n[2] === "-" ? -1 : 1) * Number(n[3]) : /^-?[\d.]/.test(e) ? Vd(e, t) : e === "left" || e === "top" ? 0 : e === "right" || e === "bottom" ? t : t / 2;
}
function Ud(e, t, n) {
	let [r, i, a, o] = Bd(e, " ");
	return o ? [r === "right" ? t - Hd(i, t) : Hd(i, t), a === "bottom" ? n - Hd(o, n) : Hd(o, n)] : ((r === "top" || r === "bottom" || i === "left" || i === "right") && ([r, i] = [i, r]), [Hd(r, t), Hd(i, n)]);
}
var Wd = /* @__PURE__ */ new WeakMap();
function Gd(e, t = "") {
	let n = Wd.get(e);
	if (n && n.key === t) return n.ok;
	let r = !1;
	try {
		let t = document.createElement("canvas");
		t.width = t.height = 1;
		let n = t.getContext("2d", { willReadFrequently: !0 });
		n && (n.drawImage(e, 0, 0, 1, 1), n.getImageData(0, 0, 1, 1), r = !0);
	} catch {}
	return Wd.set(e, {
		key: t,
		ok: r
	}), r;
}
var Kd = /* @__PURE__ */ new WeakMap();
function qd(e, t) {
	if (e.complete) return e.naturalWidth > 0;
	if (!t) return !1;
	let n = Kd.get(e);
	if (!n) {
		let t = n = /* @__PURE__ */ new Set();
		Kd.set(e, t), e.addEventListener("load", () => {
			Kd.delete(e), t.forEach((e) => e());
		}, { once: !0 });
	}
	return n.add(t), !1;
}
var Jd = (e) => {
	try {
		let t = new URL(e, location.href);
		return t.protocol === "data:" || t.protocol === "blob:" || t.origin === location.origin;
	} catch {
		return !1;
	}
}, Yd = /* @__PURE__ */ new Map();
function Xd(e) {
	let t = Yd.get(e);
	return t || (Yd.size > 200 && Yd.clear(), t = new Image(), Jd(e) || (t.crossOrigin = "anonymous"), t.decoding = "async", t.src = e, Yd.set(e, t)), t;
}
function Zd(e, t, n, r, i, a, o) {
	let s = o.objectFit, c = i.w, l = i.h;
	if (s !== "fill") {
		let e = Math.min(i.w / n, i.h / r), t = s === "cover" ? Math.max(i.w / n, i.h / r) : s === "none" ? 1 : s === "scale-down" ? Math.min(1, e) : e;
		c = n * t, l = r * t;
	}
	let [u, d] = Ud(o.objectPosition, i.w - c, i.h - l), f = Ld(a) || c > i.w + .5 || l > i.h + .5;
	f && (e.save(), e.beginPath(), e.roundRect(i.x, i.y, i.w, i.h, a), e.clip()), e.drawImage(t, i.x + u, i.y + d, c, l), f && e.restore();
}
var Qd = /* @__PURE__ */ new WeakMap(), $d = !1;
function ef(e, t, n, r, i, a) {
	if ($d) return;
	let o = `${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`, s = Qd.get(t);
	if (!s || s.key !== o) {
		let e = t.cloneNode(!0), i = [t, ...t.querySelectorAll("*")], a = [e, ...e.querySelectorAll("*")];
		i.forEach((e, t) => {
			let n = getComputedStyle(e), r = a[t];
			r.removeAttribute("class"), r.style.fill = n.fill, r.style.stroke = n.stroke, r.style.animation = "none";
		}), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(r.w)), e.setAttribute("height", String(r.h)), e.style.color = n;
		let c = new Image();
		c.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, s = {
			key: o,
			image: c
		}, Qd.set(t, s);
	}
	qd(s.image, i) && (Gd(s.image) ? e.drawImage(s.image, r.x, r.y, r.w, r.h) : $d = !0);
}
function tf(e, t) {
	let n = [];
	for (let r of e) {
		let e = Bd(r, " "), i = [];
		for (; e.length && /^-?[\d.]+(%|px)$/.test(e[e.length - 1]);) i.unshift(e.pop());
		if (!e.length) continue;
		let a = e.join(" ").replace(/currentcolor/gi, t);
		i.length || n.push({
			color: a,
			at: null,
			px: !1
		});
		for (let e of i) n.push({
			color: a,
			at: parseFloat(e),
			px: e.endsWith("px")
		});
	}
	return n.length > 1 ? n : null;
}
function nf(e, t) {
	let n = /^url\((['"]?)(.*)\1\)$/.exec(e);
	if (n) return {
		kind: "url",
		src: n[2]
	};
	let r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);
	if (!r) return null;
	let i = !!r[1], a = Bd(r[3], ","), o = a[0] ?? "", s = o.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), c = s === "" && o !== "";
	if (r[2] === "linear") {
		let e = Math.PI, n = "", r = c;
		if (/^to\s/.test(s)) {
			let t = /top/.test(s) ? "t" : /bottom/.test(s) ? "b" : "", i = /left/.test(s) ? "l" : /right/.test(s) ? "r" : "";
			t && i ? n = t + i : e = {
				t: 0,
				r: Math.PI / 2,
				b: Math.PI,
				l: Math.PI * 1.5
			}[t || i] ?? Math.PI, r = !0;
		} else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(s)) {
			let t = parseFloat(s);
			e = s.endsWith("turn") ? t * Math.PI * 2 : s.endsWith("grad") ? t * Math.PI / 200 : s.endsWith("rad") ? t : t * Math.PI / 180, r = !0;
		}
		let o = tf(r ? a.slice(1) : a, t);
		return o && {
			kind: "linear",
			repeating: i,
			stops: o,
			angle: e,
			corner: n
		};
	}
	let l = c || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s), [u = "", d = "center"] = l ? s.split(/\s*\bat\s+/) : [], f = u.match(/-?[\d.]+(px|%)/g) ?? [], p = tf(l ? a.slice(1) : a, t);
	return p && {
		kind: "radial",
		repeating: i,
		stops: p,
		circle: /circle/.test(u) || f.length === 1,
		extent: /(closest|farthest)-(side|corner)/.exec(u)?.[0] ?? "farthest-corner",
		size: f,
		at: d
	};
}
var rf = /* @__PURE__ */ new Map();
function af(e) {
	let t = e.backgroundImage, n = /currentcolor/i.test(t) ? `${t}|${e.color}` : t, r = rf.get(n);
	return r || (rf.size > 300 && rf.clear(), r = Bd(t, ",").map((t) => nf(t, e.color)), rf.set(n, r)), r;
}
function of(e) {
	let t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);
	if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;
	let n = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);
	return n ? `${n[1]} / 0)` : e;
}
function sf(e, t, n, r = 1) {
	let i = e.map((e) => e.at === null ? null : e.px ? e.at / Math.max(t, 1e-6) : e.at / 100);
	i[0] === null && (i[0] = 0), i[i.length - 1] === null && (i[i.length - 1] = 1);
	for (let e = 1; e < i.length; e++) {
		if (i[e] === null) {
			let t = e;
			for (; i[t] === null;) t++;
			let n = i[e - 1], r = Math.max(i[t], n);
			for (let a = e; a < t; a++) i[a] = n + (r - n) * (a - e + 1) / (t - e + 1);
		}
		i[e] = Math.max(i[e], i[e - 1]);
	}
	let a = [];
	e.forEach((t, n) => {
		let r = i[n], o = e[n - 1], s = e[n + 1], c = !zd(t.color), l = c && !!o && zd(o.color), u = c && !!s && zd(s.color);
		l && a.push([r, of(o.color)]), u && a.push([r, of(s.color)]), !l && !u && a.push([r, t.color]);
	});
	let o = a[0][0], s = a[a.length - 1][0], c = s - o;
	if (n && c > 1e-4) {
		let e = Math.floor(-o / c), t = Math.ceil((r - o) / c) - e;
		if (t > 200) return null;
		let n = a;
		a = [];
		for (let r = e; r < e + t; r++) for (let [e, t] of n) a.push([e + r * c, t]);
		o += e * c, s = o + t * c;
	}
	let l = Math.max(s - o, .02 / Math.max(t, 1e-6));
	return {
		from: o,
		to: o + l,
		stops: a.map(([e, t]) => [Math.min(1, Math.max(0, (e - o) / l)), t])
	};
}
function cf(e, t, n, r) {
	if (t.kind === "linear") {
		let i = t.angle;
		if (t.corner) {
			let e = Math.atan2(r, n);
			i = {
				tr: e,
				br: Math.PI - e,
				bl: Math.PI + e,
				tl: -e
			}[t.corner] ?? e;
		}
		let a = Math.sin(i), o = Math.cos(i), s = Math.abs(n * a) + Math.abs(r * o), c = sf(t.stops, s, t.repeating);
		if (!c) return;
		let l = (e) => n / 2 + a * s * (e - .5), u = (e) => r / 2 - o * s * (e - .5), d = e.createLinearGradient(l(c.from), u(c.from), l(c.to), u(c.to));
		for (let [e, t] of c.stops) d.addColorStop(e, t);
		e.fillStyle = d, e.fillRect(0, 0, n, r);
		return;
	}
	let [i, a] = Ud(t.at, n, r), o = [Math.abs(i), Math.abs(n - i)], s = [Math.abs(a), Math.abs(r - a)], c = t.extent.startsWith("closest") ? Math.min : Math.max, l = c(...o), u = c(...s);
	if (t.size.length ? (l = Vd(t.size[0], n), u = t.size[1] ? Vd(t.size[1], r) : l) : t.circle ? l = u = t.extent.endsWith("corner") ? Math.hypot(l, u) : c(l, u) : t.extent.endsWith("corner") && (l *= Math.SQRT2, u *= Math.SQRT2), l < .01 || u < .01) return;
	let d = sf(t.stops, l, t.repeating, Math.hypot(Math.max(...o) / l, Math.max(...s) / u));
	if (!d) return;
	let f = Math.max(0, l * d.from), p = e.createRadialGradient(0, 0, f, 0, 0, Math.max(l * d.to, f + .001));
	for (let [e, t] of d.stops) p.addColorStop(e, t);
	e.save(), e.translate(i, a), e.scale(1, u / l), e.fillStyle = p, e.fillRect(-i, -a * l / u, n, r * l / u), e.restore();
}
function lf(e, t, n, r, i) {
	let a = af(t), o = Bd(t.backgroundSize, ","), s = Bd(t.backgroundPosition, ","), c = Bd(t.backgroundRepeat, ",");
	for (let t = a.length - 1; t >= 0; t--) {
		let l = a[t];
		if (!l) continue;
		let u = null, d = n.w, f = n.h;
		if (l.kind === "url") {
			if (u = Xd(l.src), !qd(u, i) || !Gd(u)) continue;
			d = u.naturalWidth, f = u.naturalHeight;
		}
		let p = o[t % o.length] ?? "auto";
		if (p === "cover" || p === "contain") {
			let e = (p === "cover" ? Math.max : Math.min)(n.w / d, n.h / f);
			d *= e, f *= e;
		} else {
			let [e = "auto", t = "auto"] = Bd(p, " "), r = d / f;
			e !== "auto" && (d = Vd(e, n.w)), t !== "auto" && (f = Vd(t, n.h)), u && e !== "auto" && t === "auto" && (f = d / r), u && e === "auto" && t !== "auto" && (d = f * r);
		}
		if (!(d >= .5 && f >= .5)) continue;
		let [m, h] = Ud(s[t % s.length] ?? "0% 0%", n.w - d, n.h - f), g = c[t % c.length] ?? "repeat", [_, v = _] = g.split(" "), y = g !== "repeat-y" && _ !== "no-repeat", b = g !== "repeat-x" && v !== "no-repeat", x = n.x + m, S = n.y + h, C = y ? Math.floor((r.x - x) / d) : 0, w = y ? Math.floor((r.x + r.w - x - .01) / d) : 0, T = b ? Math.floor((r.y - S) / f) : 0, E = b ? Math.floor((r.y + r.h - S - .01) / f) : 0;
		if (!((w - C + 1) * (E - T + 1) > 400)) try {
			for (let t = T; t <= E; t++) for (let n = C; n <= w; n++) e.save(), e.translate(x + n * d, S + t * f), u ? e.drawImage(u, 0, 0, d, f) : cf(e, l, d, f), e.restore();
		} catch {
			e.restore();
		}
	}
}
function uf(e, t, n, r, i, a, o, s) {
	let c = t.textContent ?? "", l = c.replace(/\s+/g, " ").trim();
	if (!l) return;
	s.selectNodeContents(t);
	let u = [...s.getClientRects()].filter((e) => e.width > .5);
	if (!u.some(o)) return;
	let d = n.textTransform;
	d === "uppercase" ? l = l.toLocaleUpperCase(a) : d === "lowercase" ? l = l.toLocaleLowerCase(a) : d === "capitalize" && (l = l.replace(/(^|\s)(\S)/g, (e, t, n) => t + n.toUpperCase()));
	let f = n.direction === "rtl";
	e.font = `${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`, "letterSpacing" in e && (e.letterSpacing = n.letterSpacing === "normal" ? "0px" : n.letterSpacing), e.direction = f ? "rtl" : "ltr", e.textAlign = "left", e.fillStyle = n.color, e.textBaseline = "alphabetic";
	let p = e.measureText("Hgİş"), m = p.fontBoundingBoxAscent, h = p.fontBoundingBoxDescent, g = e.measureText(" ").width, _ = l.split(" "), v = 0;
	u.forEach((t, n) => {
		let a = "";
		if (n === u.length - 1) a = _.slice(v).join(" ");
		else for (; v < _.length;) {
			let n = a ? `${a} ${_[v]}` : _[v];
			if (a && e.measureText(n).width > t.width + 1) break;
			a = n, v++;
		}
		if (!a || !o(t)) return;
		let s = n === 0 && !f && /^\s/.test(c) && t.width - e.measureText(a).width > g * .5 ? g : 0, l = t.top - i + (t.height - (m + h)) / 2 + m;
		e.fillText(a, t.left - r + s, l);
	});
}
var df;
function ff(e, t, n, r) {
	let i = e.getTransform(), a = i.a, o = i.d, s = Math.max(0, Math.floor(t.x * a + i.e)), c = Math.max(0, Math.floor(t.y * o + i.f)), l = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * a + i.e)) - s, u = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o + i.f)) - c;
	if (l < 1 || u < 1) return;
	let d = Math.ceil(r * a * 3);
	df ??= document.createElement("canvas"), df.width = l + 2 * d, df.height = u + 2 * d;
	let f = df.getContext("2d");
	f && (f.imageSmoothingEnabled = !1, f.drawImage(e.canvas, s, c, l, u, d, d, l, u), f.drawImage(df, d, d, 1, u, 0, d, d, u), f.drawImage(df, d + l - 1, d, 1, u, d + l, d, d, u), f.drawImage(df, 0, d, l + 2 * d, 1, 0, 0, l + 2 * d, d), f.drawImage(df, 0, d + u - 1, l + 2 * d, 1, 0, d + u, l + 2 * d, d), e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, n), e.clip(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.clearRect(s, c, l, u), e.filter = `blur(${r * a}px)`, e.drawImage(df, s - d, c - d), e.restore());
}
function pf(e, t) {
	let n = e.maskImage || e.webkitMaskImage;
	if (!n || n === "none" || !n.includes("gradient(") || Bd(n, ",").length !== 1) return null;
	let r = e.maskSize || "auto", i = e.maskPosition || "0% 0%";
	if (r !== "auto" && r !== "auto auto" || !/^(0%|0px) (0%|0px)$/.test(i)) return null;
	let a = /gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n) ? t.w : t.h, o = n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g, (e, t, n, r) => `${a * Number(t) / 100 + (n === "-" ? -1 : 1) * Number(r)}px`);
	if (o.includes("calc(")) return null;
	let s = nf(o, e.color);
	return s && s.kind !== "url" ? s : null;
}
var mf = [], hf = 0;
function gf(e, t, n, r) {
	let i = e.getTransform(), a = Math.max(0, Math.floor(t.x * i.a + i.e)), o = Math.max(0, Math.floor(t.y * i.d + i.f)), s = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * i.a + i.e)) - a, c = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * i.d + i.f)) - o;
	if (s < 1 || c < 1) return;
	let l = mf[hf] ??= [document.createElement("canvas"), document.createElement("canvas")], [u, d] = l.map((e) => (e.width = s, e.height = c, e.getContext("2d")));
	if (!u || !d) return void r();
	u.drawImage(e.canvas, a, o, s, c, 0, 0, s, c), e.save(), e.beginPath(), e.rect(t.x, t.y, t.w, t.h), e.clip(), hf++;
	try {
		r();
	} finally {
		hf--, e.restore();
	}
	d.drawImage(e.canvas, a, o, s, c, 0, 0, s, c);
	try {
		for (let [e, r] of [[u, "destination-out"], [d, "destination-in"]]) e.globalCompositeOperation = r, e.setTransform(i.a, 0, 0, i.d, i.e - a + t.x * i.a, i.f - o + t.y * i.d), cf(e, n, t.w, t.h), e.setTransform(1, 0, 0, 1, 0, 0), e.globalCompositeOperation = "source-over";
	} catch {
		return;
	}
	e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.filter = "none", e.clearRect(a, o, s, c), e.drawImage(l[0], a, o), e.globalCompositeOperation = "lighter", e.drawImage(l[1], a, o), e.restore();
}
function _f(e, t) {
	let n = e.position !== "static", r = (n || t) && e.zIndex !== "auto" && parseInt(e.zIndex, 10) || 0;
	return r ? [r < 0 ? 0 : 3, r] : [n || e.opacity !== "1" || e.transform !== "none" || e.filter !== "none" || e.isolation === "isolate" || (e.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function vf(e, t) {
	if (!e || e === "none") return null;
	let n = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);
	if (n) {
		let e = new Path2D();
		return e.addPath(new Path2D(n[1]), new DOMMatrix().translate(t.x, t.y)), e;
	}
	let r = /^inset\((.*)\)$/s.exec(e);
	if (!r) return null;
	let [i, a = ""] = r[1].split(/\s+round\s+/), o = (e, t) => e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0, s = i.trim().split(/\s+/), c = o(s[0], t.h), l = o(s[1] ?? s[0], t.w), u = o(s[2] ?? s[0], t.h), d = o(s[3] ?? s[1] ?? s[0], t.w), f = Math.max(0, t.w - d - l), p = Math.max(0, t.h - c - u), m = new Path2D();
	return m.roundRect(t.x + d, t.y + c, f, p, Math.min(a ? o(a.trim().split(/\s+/)[0], Math.min(f, p)) : 0, f / 2, p / 2)), m;
}
var yf = [
	"Top",
	"Right",
	"Bottom",
	"Left"
], bf = (e, t) => [2 * e[0] - t[0], 2 * e[1] - t[1]], xf = (e) => e.width <= 0 || e.height <= 0 || e.width <= 1 && e.height <= 1, Sf;
function Cf(e) {
	if (Sf?.of === e) return Sf.is;
	let t;
	try {
		t = Intl.getCanonicalLocales(e)[0];
	} catch {}
	return Sf = {
		of: e,
		is: t
	}, t;
}
function wf(e, t, n) {
	let { origin: r, region: i, pinnedIn: a, skip: o, onStale: s, cacheKey: c = document.documentElement.className, found: l } = n, u = r.left, d = r.top, f = [], p = (e) => !i || e.right > i.left && e.left < i.right && e.bottom > i.top && e.top < i.bottom, m = Cf(document.documentElement.lang), h = document.createRange(), g = (n, r, i = !1, a = getComputedStyle(n), s) => {
		if (o?.(n)) return;
		let c = a.display;
		if (c === "none" || a.visibility === "hidden") return;
		let v = r * Number(a.opacity);
		if (v < .01) return;
		let y = i || n === t ? "" : a.position;
		if (y === "fixed" || y === "sticky") {
			f.push({
				element: n,
				opacity: r
			}), l?.pinned.push(n);
			return;
		}
		let b = () => {
			let t = /flex|grid/.test(c), r = [];
			if (a.contentVisibility === "hidden") return;
			let i = n instanceof HTMLDetailsElement && !n.open ? n.querySelector(":scope > summary") : void 0;
			for (let e of n.childNodes) {
				if (i !== void 0 && e !== i) continue;
				if (!(e instanceof Element)) {
					r.push({
						node: e,
						childStyle: null,
						layer: 1,
						z: 0
					});
					continue;
				}
				let n = getComputedStyle(e), a, o = n.position;
				if (o !== "fixed" && o !== "sticky" && n.display !== "contents" && (a = e.getBoundingClientRect(), xf(a) || !p(a))) continue;
				let [s, c] = _f(n, t);
				r.push({
					node: e,
					childStyle: n,
					layer: s,
					z: c,
					rect: a
				});
			}
			r.sort((e, t) => e.layer - t.layer || e.z - t.z);
			for (let { node: t, childStyle: n, rect: i } of r) n ? g(t, v, !1, n, i) : t.nodeType === Node.TEXT_NODE && (e.globalAlpha = v, uf(e, t, a, u, d, m, p, h));
		};
		if (c === "contents") {
			b();
			return;
		}
		let x = s ?? n.getBoundingClientRect();
		if (xf(x) || !p(x)) return;
		if (l) {
			if (i) l.touched = !0;
			else if (!l.loose) {
				let e = n.style;
				l.loose = a.animationName !== "none" || a.backgroundImage !== "none" && a.backgroundAttachment.includes("fixed") || !!e && !!(e.transform || e.translate || e.rotate || e.scale);
			}
		}
		let S = {
			x: x.left - u,
			y: x.top - d,
			w: x.width,
			h: x.height
		}, C = vf(a.clipPath, S);
		C && (e.save(), e.clip(C));
		try {
			let t = pf(a, S);
			t ? gf(e, S, t, () => _(n, a, x, S, v, b)) : _(n, a, x, S, v, b);
		} finally {
			C && e.restore();
		}
	}, _ = (n, r, a, o, l, f) => {
		let p, m = () => p ??= Id(r, a.width, a.height), h = /blur\(([\d.]+)px\)/.exec(r.backdropFilter);
		h && ff(e, o, m(), Number(h[1])), e.globalAlpha = l;
		let g = r.backgroundClip !== "text", _ = g ? r.backgroundColor : "";
		if (g && zd(_) && (e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, m()), e.fillStyle = _, e.fill()), g && r.backgroundImage !== "none") {
			let t = { ...o };
			i && (t.x = Math.max(o.x, i.left - u), t.y = Math.max(o.y, i.top - d), t.w = Math.min(o.x + o.w, i.right - u) - t.x, t.h = Math.min(o.y + o.h, i.bottom - d) - t.y);
			let n = r.backgroundAttachment.includes("fixed") ? {
				x: -u,
				y: -d,
				w: innerWidth,
				h: innerHeight
			} : o;
			e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, m()), e.clip(), lf(e, r, n, t, s), e.restore();
		}
		if (r.borderWidth !== "0px") {
			let t = yf.map((e) => ({
				width: parseFloat(r[`border${e}Width`]) || 0,
				line: r[`border${e}Style`],
				color: r[`border${e}Color`]
			})), [n, i, a, s] = t.map((e) => e.width), c = t.every((e) => e.width === n && e.line === t[0].line && e.color === t[0].color), l = [
				[o.x, o.y],
				[o.x + o.w, o.y],
				[o.x + o.w, o.y + o.h],
				[o.x, o.y + o.h]
			], u = [
				[o.x + s, o.y + n],
				[o.x + o.w - i, o.y + n],
				[o.x + o.w - i, o.y + o.h - a],
				[o.x + s, o.y + o.h - a]
			];
			t.forEach(({ width: t, line: n, color: r }, i) => {
				if (!(!(t > 0) || n === "none" || !zd(r) || c && i > 0)) {
					if (e.save(), e.beginPath(), c) e.roundRect(o.x + t / 2, o.y + t / 2, o.w - t, o.h - t, Rd(m(), t / 2));
					else {
						let [t, n, r, a] = [
							l[i],
							l[(i + 1) % 4],
							u[(i + 1) % 4],
							u[i]
						];
						Ld(m()) && (e.roundRect(o.x, o.y, o.w, o.h, m()), e.clip(), e.beginPath());
						for (let [i, o] of [
							bf(t, a),
							bf(n, r),
							bf(r, n),
							bf(a, t)
						]) e.lineTo(i, o);
						e.clip(), e.beginPath();
						let s = [(t[0] + a[0]) / 2, (t[1] + a[1]) / 2], c = [(n[0] + r[0]) / 2, (n[1] + r[1]) / 2];
						e.moveTo(...bf(s, c)), e.lineTo(...bf(c, s));
					}
					e.lineWidth = t, e.strokeStyle = r, e.setLineDash(n === "dashed" ? [4, 3] : []), e.stroke(), e.restore();
				}
			});
		}
		if (n instanceof SVGSVGElement) {
			ef(e, n, r.color, o, s, c);
			return;
		}
		if (n instanceof HTMLCanvasElement) {
			n.width && n.height && Gd(n) && e.drawImage(n, o.x, o.y, o.w, o.h);
			return;
		}
		if (n instanceof HTMLImageElement) {
			let t = n.currentSrc || n.src;
			if (!t) return;
			let i = n.complete && n.naturalWidth && Gd(n, t) ? n : Xd(t);
			qd(i, s) && Gd(i, t) && Zd(e, i, i.naturalWidth, i.naturalHeight, o, m(), r);
			return;
		}
		if (n instanceof HTMLVideoElement) {
			n.readyState >= 2 && n.videoWidth && Gd(n, n.currentSrc) && Zd(e, n, n.videoWidth, n.videoHeight, o, m(), r);
			return;
		}
		let v = n !== t && r.overflow !== "visible" && n !== document.body && n !== document.documentElement;
		v && (e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, m()), e.clip()), f(), v && e.restore();
	};
	g(t, 1);
	for (let e = 0; e < f.length; e++) {
		if (a) {
			let t = f[e].element.getBoundingClientRect();
			if (!(t.right > a.left && t.left < a.right && t.bottom > a.top && t.top < a.bottom)) continue;
		}
		g(f[e].element, f[e].opacity, !0);
	}
	e.globalAlpha = 1;
}
function Tf(e, t, n, r, i) {
	wf(e, t, {
		...i,
		origin: n,
		region: {
			left: n.left - r,
			top: n.top - r,
			right: n.left + n.width + r,
			bottom: n.top + n.height + r
		}
	});
}
// ui/src/components/liquid-glass/engine.ts
function Ef(e, t, { omega: n, zeta: r }, i) {
	let a = e.x - t;
	if (r > .9995) {
		let r = e.v + n * a, o = Math.exp(-n * i);
		e.x = t + (a + r * i) * o, e.v = (e.v - n * r * i) * o;
	} else {
		let o = n * Math.sqrt(1 - r * r), s = (e.v + r * n * a) / o, c = Math.exp(-r * n * i), l = Math.cos(o * i), u = Math.sin(o * i), d = (a * l + s * u) * c;
		e.x = t + d, e.v = c * o * (s * l - a * u) - r * n * d;
	}
	let o = Math.max(1, Math.abs(t)), s = Math.abs(e.x - t) < 5e-4 * o && Math.abs(e.v) < .005 * o;
	return s && (e.x = t, e.v = 0), !s;
}
var Df = {
	amount: 3.55,
	stack: 3,
	select: .45,
	selectReach: 1.6,
	selectSpread: 1.2,
	selectLeave: .5,
	reach: 1.65,
	spread: 3,
	hold: .2,
	riseSpeed: 60,
	fadeSpeed: 5.5,
	spreadSpeed: 5,
	cover: .9,
	coverUntil: .1,
	coverFadeSpeed: 10,
	halo: .35
}, Of = {
	line: 1,
	band: .7,
	depth: .58,
	fall: 1,
	soft: 1,
	gain: 1.8,
	dim: .65,
	under: .08,
	underFull: .24,
	reach: .55,
	reachMin: 24,
	reachMax: 96,
	near: .25,
	mid: .35,
	far: .4,
	bounce: .6,
	tint: 1,
	fade: 600
}, kf = {
	...Df,
	reach: .7,
	spread: .7,
	riseSpeed: 24,
	coverUntil: .5
}, Af = {
	hold: .05,
	riseSpeed: 90,
	fadeSpeed: 11,
	spreadSpeed: 10
}, jf = {
	...Df,
	stack: 3.5,
	hold: .5
}, Mf = {
	...kf,
	stack: jf.stack,
	hold: jf.hold
}, Nf = {
	on: !0,
	strength: .3,
	strengthDark: .16,
	press: 1,
	size: .9,
	sizeMin: 36,
	sizeMax: 180,
	rise: .24,
	riseBounce: .2,
	fade: .42
}, Pf = {
	press: {
		omega: 16,
		zeta: .6
	},
	hoverX: {
		omega: 17,
		zeta: .42
	},
	hoverY: {
		omega: 12,
		zeta: .34
	},
	dropletOut: {
		omega: 5,
		zeta: .72
	},
	dropletIn: {
		omega: 13,
		zeta: .7
	},
	budBody: {
		omega: 9,
		zeta: .6
	},
	budOut: {
		omega: 10.8,
		zeta: .75
	},
	budIn: {
		omega: 31.46,
		zeta: 1
	},
	slide: {
		omega: 14,
		zeta: .75
	},
	drag: {
		omega: 40,
		zeta: .999
	}
}, Ff = {
	on: !0,
	smallUntil: 72,
	smallReach: 4,
	smallReachPerPx: .15,
	reach: 3,
	reachPerPx: .04,
	reachMax: 10,
	resistance: .55,
	follow: .18,
	followPerPx: 5e-4,
	release: .5,
	releaseBounce: .42,
	stretch: .5,
	stretchPerSpeed: 7e-5,
	stretchPerDrift: 5e-5,
	smallStretchMax: .2,
	stretchMax: .12,
	driftIn: 12,
	driftOut: 10
}, If = {
	on: !0,
	reach: 1.2,
	reachMin: 2,
	reachMax: 6,
	light: .07,
	lightFade: 1
};
function Lf(e) {
	return If.on ? Math.min(Math.max(If.reach * e, If.reachMin), Math.max(If.reachMin, If.reachMax)) : 0;
}
var Rf = {
	wait: .117,
	lead: .05,
	stagger: .02,
	from: .5,
	seed: .35,
	grown: .55,
	grownStep: .05,
	overshoot: .06,
	softness: .26
}, zf = /* @__PURE__ */ new WeakSet(), Bf = {
	stretch: {
		open: 2.12,
		close: 1.12
	},
	morph: {
		open: 3.4,
		close: 2.08
	},
	menu: {
		open: .4,
		close: .27
	}
}, Vf = "default", Hf = (e) => e ?? Vf, Uf = "[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}\n[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}";
function Wf(e, t, n = .55) {
	return t > 0 ? Math.sign(e) * t * (1 - 1 / (Math.abs(e) * n / t + 1)) : 0;
}
var Gf = {
	weight: 6,
	openSpeed: 11,
	openDamping: 1,
	closeSpeed: 26,
	detachAt: .1,
	snapSpeed: 5.6,
	neckSoftness: 50,
	neckPull: 11,
	kick: 6,
	recoilSpeed: 4,
	recoilDamping: 1,
	triggerJolt: 0,
	panelJolt: 0,
	triggerSag: 6,
	itemsAt: .85,
	itemsGap: .06,
	itemsFade: .22,
	smallNeckSoftness: 14,
	smallEdgeFade: 1,
	smallEdgeReach: .5,
	smallNeck: .6,
	smallNeckWide: 1.2
}, Z = {
	openSpeed: 30,
	openDamping: 1,
	crossSpeed: 16,
	crossDamping: .58,
	pinch: 0,
	calmSpeed: 12,
	closePace: 1.7,
	labelOut: .02,
	contentFade: .75,
	labelBlur: 0,
	contentBlur: 5.5,
	zoom: 1,
	gooey: 0,
	softness: 40,
	seed: 1,
	cornersFrom: .3,
	weight: 8,
	kick: 8,
	swingSpeed: 17.5,
	swingDamping: .6,
	throw: 80,
	openDelay: .1,
	drop: 60,
	dropDelay: .2,
	dropSpeed: 9,
	dropDamping: 1,
	closeDelay: 0,
	closeSoft: 1,
	closeSpeed: 14,
	closeFade: .12,
	closeGlowReach: 1,
	closeKick: 1,
	frostFrom: 0,
	frostTo: .05
}, Kf = {
	open: .94,
	openBounce: .18,
	close: .56,
	closeBounce: .1,
	reach: .43,
	reachBounce: .47,
	size: .33,
	sizeBounce: 0,
	reachAcross: .54,
	reachAcrossBounce: .28,
	sizeAcross: .58,
	sizeAcrossBounce: .2,
	round: .5,
	roundFrom: .55,
	roundUntil: .85,
	labelFrom: .01,
	labelTo: .12,
	labelBlur: 3,
	contentFrom: .3,
	contentTo: .7,
	closeFade: .12,
	contentBlur: 8,
	contentZoom: .22,
	contentZoomFrom: .45,
	frostFrom: 0,
	frostTo: .3
}, Q = (e, t, n) => e + (t - e) * n, $ = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e)), qf = (e, t, n) => {
	let r = $((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, Jf = (e, t, n) => [
	Q(e[0], t[0], n),
	Q(e[1], t[1], n),
	Q(e[2], t[2], n)
], Yf = (e) => `rgb(${Math.round(e[0] * 255)} ${Math.round(e[1] * 255)} ${Math.round(e[2] * 255)})`, Xf = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function Zf(e) {
	for (let t = e; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (Xf(e)) return e;
	}
	return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
var Qf = [
	"uDrops[0]",
	"uDrops[1]",
	"uDrops[2]",
	"uDrops[3]"
], $f = "#version 300 es\nin vec2 a;\nvoid main() { gl_Position = vec4(a, 0.0, 1.0); }\n", ep = "#version 300 es\nprecision highp float;\nuniform sampler2D uWas, uNext;\nuniform vec4 uMix;\nout vec4 o;\nvoid main() {\n  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;\n  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);\n}\n", tp = "#version 300 es\nprecision highp float;\nuniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;\nuniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;\n// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom\n// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each\n// (as uRadius and uFieldRadius, which all four equal on every other glass).\nuniform vec4 uCorners, uFieldCorners;\nuniform vec3 uDrop;\n// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.\nuniform vec4 uDrops[4];\nuniform float uDropCount;\nuniform vec4 uBlob;\nuniform vec2 uBlobShape, uBlobNeck, uBlobFade;\nuniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;\nuniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;\nuniform float uLightMix, uEdgeClear;\nuniform vec3 uSurface, uColor, uBorder;\nuniform float uBorderWidth, uBorderAlpha;\n// An outline (GlassLens.outline): its colour and opacity, and its width.\nuniform vec4 uOutline;\nuniform float uOutlineWidth;\nuniform sampler2D uBack, uFront;\nuniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;\nuniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;\nuniform vec2 uRadial;\nuniform vec4 uBezel;\nuniform float uBezelShine;\nuniform vec4 uGlow;\nuniform vec2 uGlowHalo;\nuniform float uGlowBlob;\nuniform vec4 uLight;\nuniform vec4 uBlobMat;\nuniform vec4 uBlobLine;\nuniform vec4 uBlobLook;\n// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the\n// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw\n// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each\n// way, and 1 / (that x the picture's size), to find a pixel in it.\nuniform sampler2D uFrostPic;\nuniform vec4 uFrostPass;\n// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its\n// mip levels are read that many lower.\nuniform float uBackSkip;\nuniform float uCssPx;\nuniform sampler2D uAround;\nuniform vec4 uAroundBox;\nuniform float uAroundScale, uReach;\nuniform vec4 uMirror, uSeen;\nuniform vec2 uBounce;\nuniform float uFall, uSoft;\nuniform vec2 uUnder;\n// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre\n// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as\n// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint\n// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine\n// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),\n// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as\n// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,\n// uNearGlow and uNearLight (as uGlow and uLight).\n// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =\n// the bridge between them has some body: the light of a press on either fills both).\nuniform float uNearCount;\nuniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];\nuniform vec2 uNearPair[4];\n// How far the light of a press runs into the glass it reaches before it has faded (× its half height).\nuniform float uNearFade;\nout vec4 outColor;\n\n// design units -> texture uv (textures are uploaded flipped: top row at v = 1)\nvec2 toUv(vec2 d) {\n  vec2 q = d * uUnit;\n  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));\n}\nvec3 backdrop(vec2 st, float lod) {\n  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and\n// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.\nvec3 around(vec2 d, float spread) {\n  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));\n  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),\n// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a\n// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.\nvec3 frosted(vec2 p, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    float w = exp(-0.5 * r * r / (sigma * sigma));\n    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;\n    total += w;\n  }\n  return sum / total;\n}\n// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.\nvec3 bent(vec2 p, vec2 bend, float split, float lod) {\n  return vec3(\n    backdrop(toUv(p + bend * (1.0 + split)), lod).r,\n    backdrop(toUv(p + bend), lod).g,\n    backdrop(toUv(p + bend * (1.0 - split)), lod).b);\n}\nfloat roundRect(vec2 p, vec2 b, float r) {\n  vec2 q = abs(p) - b + r;\n  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n}\n// The body: a rounded box with a radius of its own in each corner. (The four distances agree\n// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)\nfloat bodyRect(vec2 p, vec4 r) {\n  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));\n}\nfloat melt(float a, float b, float k) {\n  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);\n  return mix(a, b, h) - k * h * (1.0 - h);\n}\n// The glass shape: a pill body, smoothly unioned with a separating droplet.\nfloat bodyShape(vec2 p) {\n  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);\n  if (uDrop.y > 0.0) {\n    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;\n    float k = max(uDrop.z, 1e-3);\n    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);\n    body = mix(d, body, h) - k * h * (1.0 - h);\n  }\n  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uDropCount) break;\n    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));\n  }\n  return body;\n}\n// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).\nfloat blobSoft(vec2 p) {\n  float k = uBlobShape.y;\n  if (uBlobNeck.y > 0.0) {\n    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;\n    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.\n    k *= exp(0.2 - sqrt(n * n + 0.04));\n  }\n  // On a small body the bridge belongs to the side that faces the second box: towards the far\n  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.\n  if (uBlobFade.x > 0.0) {\n    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));\n    k *= mix(1.0, back, uBlobFade.x);\n  }\n  return max(k, 1e-3);\n}\n// The glass's own shape: the body, its droplet and its blob.\nfloat selfShape(vec2 p) {\n  float s = bodyShape(p);\n  if (uBlobShape.y <= 0.0) return s;\n  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));\n}\n// A glass this one melts into (COHESION): a rounded box.\nfloat nearBox(int i, vec2 p) {\n  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);\n}\n// The shape: its own, melted into every glass within reach.\nfloat shape(vec2 p) {\n  float s = selfShape(p);\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));\n  }\n  return s;\n}\n// What casts the drop shadow: the body alone once a blob has a glass of its own.\nfloat caster(vec2 p) {\n  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);\n}\n// The body with corners at least as round as the bend is deep (see uBand in main).\nfloat field(vec2 p) {\n  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);\n  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));\n  }\n  return f;\n}\n// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).\nfloat dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }\nvec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }\nfloat height(vec2 p, float bevel) {\n  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);\n  return sqrt(1.0 - (1.0 - t) * (1.0 - t));\n}\n// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the\n// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.\nfloat radialRatio(float d) {\n  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);\n}\n// d = shape(q): the caller has it already.\nvec2 radialBend(vec2 q, float d) {\n  vec2 c = q - vec2(uBodyX, 0.0);\n  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);\n  return -c / max(length(c), 1e-4) * k * uRadial;\n}\n// Frost after the bend: every tap is bent on its own, and taps outside the glass are left\n// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.\nvec3 frostedRadial(vec2 q, float dq, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    vec2 t = q + r * vec2(cos(a), sin(a));\n    // One shape per tap: it masks the tap and bends it.\n    float dt = shape(t);\n    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);\n    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;\n    total += w;\n  }\n  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);\n}\n// How much of the frost this deep in the glass is read from the picture (0 = worked out here).\n// Within four of the picture's texels of the rim it is worked out in full: it changes too fast\n// there for a smaller picture. The picture fades in over the inner half of that band.\nfloat frostDeep(float d) {\n  if (uFrostPass.x < 1.5) return 0.0;\n  float band = 4.0 * uFrostPass.y * uDevicePx;\n  return 1.0 - smoothstep(-band, -0.5 * band, d);\n}\nvec3 frostPicture() {\n  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;\n}\n\nvoid main() {\n  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little\n  // past the rim, so that a pixel on the rim finds its neighbours in the picture.\n  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;\n  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;\n  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;\n  vec2 px = vec2(fc.x, uSize.y - fc.y);\n  vec2 local = px / uUnit - uCenter;\n  float dist = shape(local);\n\n  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line\n  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What\n  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none\n  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out\n  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.\n  float side = -1.0;\n  float share = 1.0;\n  float mine = dist;\n  float nearTotal = 1.0;\n  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float scale = 1.0;\n  float bevel = uBevel;\n  float refract = uRefract;\n  float blurShift = uBlurShift;\n  float shadowAmount = uShadow;\n  float shadowSoft = uShadowSoft;\n  float shadowOffset = uShadowOffset;\n  float ny = local.y / uHalf.y;\n  float nx = (local.x - uBodyX) / uHalf.x;\n  float ly = local.y;\n  vec2 lightDir = uLightDir;\n  vec3 lineColor = uBorder;\n  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;\n  float lineWidth = uBorderWidth;\n  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);\n  float glowNear = 0.0;\n  float lightNear = 0.0;\n  float ownLight = 1.0;\n  if (uNearCount > 0.0) {\n    mine = selfShape(local);\n    float nearest = 1e9;\n    float sumScale = 1.0;\n    float sumBevel = uBevel;\n    float sumRefract = uRefract;\n    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);\n    vec3 sumPlace = vec3(ny, nx, ly);\n    vec2 sumDir = uLightDir;\n    vec3 sumLine = uBorder * lineAlpha;\n    float sumAlpha = lineAlpha;\n    float sumWidth = uBorderWidth * lineAlpha;\n    vec3 sumMirror = mirrorShape;\n    float apartAll = 0.0;\n    float glowJoined = 0.0;\n    float lightJoined = 0.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float d = nearBox(i, local);\n      nearD[i] = d;\n      nearest = min(nearest, d);\n      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.\n      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);\n      nearT[i] = t;\n      float r = t / max(1.0 - t, 1e-4);\n      nearTotal += r;\n      vec4 n = uNear[i];\n      sumScale += r * uNearShade[i].w;\n      sumBevel += r * uNearShape[i].w;\n      sumRefract += r * uNearLook[i].x;\n      sumShadow += r * uNearShade[i].xyz;\n      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);\n      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));\n      float a = uNearLine[i].w;\n      sumLine += r * a * uNearLine[i].rgb;\n      sumAlpha += r * a;\n      sumWidth += r * a * uNearLook[i].z;\n      sumMirror += r * uNearMirror[i].xyz;\n      // The light of a press on either glass: shared like the rest while they are apart, and all of\n      // it everywhere once they are joined, so it runs on through the whole body.\n      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.\n      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));\n      float apart = r * (1.0 - join);\n      apartAll += apart;\n      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);\n      float glow = uNearGlow[i].w * exp(-dot(gd, gd));\n      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);\n      glowNear += apart * glow;\n      lightNear += apart * light;\n      glowJoined += join * glow;\n      lightJoined += join * light;\n    }\n    side = mine - nearest;\n    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);\n    // Lengths built into the look (in design units) follow the shared design unit.\n    scale = sumScale / nearTotal;\n    bevel = sumBevel / nearTotal;\n    refract = sumRefract / nearTotal;\n    blurShift = uBlurShift + log2(max(scale, 1e-3));\n    shadowAmount = sumShadow.x / nearTotal;\n    shadowSoft = sumShadow.y / nearTotal;\n    shadowOffset = sumShadow.z / nearTotal;\n    ny = sumPlace.x / nearTotal;\n    nx = sumPlace.y / nearTotal;\n    ly = sumPlace.z / nearTotal;\n    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);\n    lineAlpha = sumAlpha / nearTotal;\n    if (sumAlpha > 1e-4) {\n      lineColor = sumLine / sumAlpha;\n      lineWidth = sumWidth / sumAlpha;\n    }\n    mirrorShape = sumMirror / nearTotal;\n    glowNear = glowNear / nearTotal + glowJoined;\n    lightNear = lightNear / nearTotal + lightJoined;\n    ownLight = 1.0 - apartAll / nearTotal;\n  }\n\n  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.\n  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;\n  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)\n  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);\n  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));\n  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));\n  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)\n  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));\n  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n  // One glass over the other, the upper one's shadow falls across the line between the two, onto\n  // the lower one's side, and the shared place (ny) there says \"above my middle: no shadow\": the\n  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both\n  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses\n  // side by side, where nothing of this is done, to 1 for one right over the other.\n  float stacked = 0.0;\n  if (uNearCount > 0.0) {\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      vec4 n = uNear[i];\n      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;\n      float gapY = abs(n.y) - uHalf.y - n.w;\n      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));\n    }\n    if (stacked > 0.0) {\n      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;\n      vec2 nearAt = local - vec2(0.0, uShadowOffset);\n      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);\n      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));\n      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));\n      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;\n      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);\n      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n      sh = mix(sh, own, stacked);\n    }\n  }\n  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));\n\n  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for\n  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).\n  float glowAt = 0.0;\n  if (uGlow.w > 0.0) {\n    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);\n    glowAt = uGlow.w * exp(-dot(gd, gd));\n    if (uGlowHalo.x > 0.5) {\n      // Past that edge it brightens the page the same way: the page's own colour at its\n      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).\n      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);\n      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);\n      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);\n      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);\n      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));\n    }\n  }\n\n  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas\n  // stops here, before the bevel, the bend and the light are worked out.\n  float aa = max(fwidth(dist), 1e-4);\n  float mask = 1.0 - smoothstep(-aa, aa, dist);\n  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the\n  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the\n  // one beneath draws its glass a little past the line, and the one above fades in over it, so\n  // what little the two pictures differ by (each blurs its own picture of the page) does not show\n  // as a line. cover: how much of the glass this canvas draws here.\n  float cover = 1.0;\n  if (uNearCount > 0.0) {\n    // (Stacked, each casts its own shadow on both sides: see stacked above.)\n    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;\n    float fade = 4.0 * uCssPx;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float s = mine - nearD[i];\n      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);\n      else cover *= smoothstep(fade, -fade, s);\n    }\n    if (cover <= 0.0 && !pre) {\n      outColor = outsideCol * (1.0 - mask);\n      return;\n    }\n  }\n  if (mask <= 0.0 && !pre) {\n    outColor = outsideCol;\n    return;\n  }\n\n  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner\n  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.\n  float lit = 1.0;\n  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));\n  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.\n  float own = (1.0 - lit) * uBlobLine.z;\n  float frostCover = mix(uFrost, uBlobMat.x, own);\n  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);\n  float bendCurve = mix(uBendCurve, uBlobMat.z, own);\n  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);\n\n  // Surface normal from the bevel height field.\n  float e = 1.25 * scale;\n  float h = height(local, bevel);\n  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;\n  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));\n  float depth = clamp(1.0 - h, 0.0, 1.0);\n  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);\n  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);\n\n  vec3 glass;\n  if (uTextured > 0.5 && uBezel.x > 0.0) {\n    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge\n    // (design units), the zoom, and how far apart the colours are read along the pull.\n    // The way in from the rim turns smoothly round each corner: that of a shape whose corners\n    // are at least as round as the bevel is wide (the field; see uFieldRadius).\n    float fd = field(local);\n    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n    float x = clamp(-dist / uBezel.x, 0.0, 1.0);\n    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));\n    vec2 middle = uCenter + vec2(uBodyX, 0.0);\n    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;\n    vec2 spread = way * pull * uBezel.w;\n    // (Read apart by under a fifth of a device px, the colours are one reading.)\n    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted: each colour gathers its own patch, where the weight of its readings lies.\n      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) {\n        vec3 here = split\n          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)\n          : frosted(base, frostBlur);\n        frost = mix(here, frost, deep);\n      }\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = frost;\n    } else if (split) {\n      // Seven readings along the bend: red weighted to the far end, blue to the near, green\n      // between, each as soft as the readings are apart, so the colours run into each other.\n      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);\n      vec3 a = backdrop(toUv(base + spread), wide);\n      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);\n      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);\n      vec3 d = backdrop(toUv(base), wide);\n      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);\n      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);\n      vec3 k = backdrop(toUv(base - spread), wide);\n      glass = vec3(\n        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,\n        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,\n        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);\n    } else {\n      glass = backdrop(toUv(base), 0.0);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {\n    // Radial bend, then frost: the old SVG card's rim.\n    float ratio = radialRatio(dist);\n    float sharpLod = max(uBlurShift, 0.0);\n    if (uFrostBlur > 0.0 && dist < frostReach) {\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5) {\n    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.\n    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The\n    // bend then follows a shape whose corners are at least that round: on the real\n    // shape its direction would break along the diagonals. Mask and light keep the real shape.\n    float bendEdge = edge;\n    vec2 bendDir = dir;\n    if (uBand > 0.0) {\n      float fd = field(local);\n      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);\n    }\n    vec2 magnified = local / (uMag * h + 1.0);\n    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);\n    float split = uDisp * 0.35 * (1.0 - own);\n    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);\n    vec2 at = uCenter + magnified;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the\n      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(at, bend, split, lod);\n    }\n    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.\n    float vivid = mix(uSaturation, uBlobLook.w, own);\n    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);\n  } else {\n    // Tinted glass: its own colour in the middle, thinning towards the rim.\n    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);\n  }\n\n  // (The frost's own pass ends here: where there is no frost, its picture is empty.)\n  if (pre) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  // Top reflection.\n  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;\n  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);\n  glass *= topDim;\n  vec3 seenThrough = glass;\n\n  // Frosted resting state: a still lens is the flat highlight colour.\n  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));\n  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the\n  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot\n  // draw what lies behind: that one keeps its own look, and the clear side meets it there.\n  float mirrorShare = 1.0;\n  if (uNearCount > 0.0) {\n    vec3 sumLook = glass;\n    float sumW = 1.0;\n    float sumMirrors = 1.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      bool clearNear = uNearLook[i].y > 0.5;\n      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));\n      float w = t / max(1.0 - t, 1e-4);\n      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;\n      sumLook += w * look;\n      sumW += w;\n      sumMirrors += w * uNearMirror[i].w;\n    }\n    glass = sumLook / sumW;\n    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades\n    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across\n    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.\n    mirrorShare = sumMirrors / sumW;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);\n    }\n  }\n\n  // Inner shading: just inside the rim, a wide band on the left, a deep ring.\n  float up = clamp(-dir.y, 0.0, 1.0);\n  float right = clamp(dir.x, 0.0, 1.0);\n  float left = clamp(-dir.x, 0.0, 1.0);\n  float down = clamp(dir.y, 0.0, 1.0);\n  float inner = uInner * lit;\n  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);\n  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);\n  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);\n  glass *= dim(1.0 - deepBand * left * inner * 2.0);\n  float hx = (dist + bevel * 0.45) / (bevel * 0.26);\n  float ring = exp(-hx * hx);\n  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);\n\n  // Rim light + fresnel; leans a little towards the cursor when there is one.\n  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);\n  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;\n  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));\n  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));\n  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;\n  float lightCos = dot(dir, lightDir);\n  float facing = clamp(lightCos, 0.0, 1.0);\n  float away = clamp(-lightCos, 0.0, 1.0);\n  float aimed = facing * facing * 0.9 + away * away * 0.55;\n  float lean = uLightMix * 0.4;\n  float rimDir = mix(studio, aimed, lean);\n  float front = mix(right, facing, lean);\n  float back = mix(left, away, lean);\n  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far\n  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the\n  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest\n  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,\n  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the\n  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.\n  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the\n  // look goes out (no further than the glass's shorter half): the mirror shows what differs from\n  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs\n  // from the page's surface by more than a neighbour's colour can reach in through those soft\n  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.\n  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);\n  float look = mirrorShape.y * (1.0 - into);\n  vec2 rimAt = uCenter + local - dir * dist;\n  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;\n  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;\n  float inside = min(uHalf.x, uHalf.y);\n  vec3 seen = vec3(0.0);\n  vec3 under = mirrors ? vec3(0.0) : uSurface;\n  for (int i = 0; i < 3; i++) {\n    float ahead = look * (0.4 + 0.3 * float(i));\n    vec2 at = rimAt + dir * ahead;\n    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];\n    if (mirrors) {\n      vec2 below = rimAt - dir * min(ahead, inside);\n      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];\n    }\n  }\n  vec3 lies = abs(under - uSurface);\n  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));\n  // The light is white where it lands; the far side and the bottom are lit by what bounces back\n  // from the surroundings, and take their colour (white from anything dark or grey).\n  float seenMax = max(max(seen.r, seen.g), seen.b);\n  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);\n  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);\n  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);\n  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;\n\n  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or\n  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker\n  // one dims it a little. What lies under the glass itself shows through it and is mirrored\n  // nowhere: the tint covers the glass to its edge.\n  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)\n  // much: how far what is seen differs from what is under; hue: that difference at full strength.\n  vec3 differs = (seen - under) * uSeen.w;\n  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));\n  vec3 hue = differs / max(much, 1e-4);\n  much = min(much, 1.0);\n  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.\n  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);\n  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;\n  // What it lacks of the colour under the glass is taken out of the glass; then the glass is\n  // lifted towards the neighbour's colour: dark glass mirrors it on any page.\n  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;\n  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;\n\n  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass\n  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),\n  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).\n  // Melted, the light of a press on a neighbour runs on into this side of the bridge.\n  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);\n  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;\n  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;\n\n  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling\n  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)\n  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;\n  if (uNearCount > 0.0) white = white * ownLight + lightNear;\n  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));\n\n  // Caustic: warm light gathering inside the bottom edge.\n  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;\n\n  // Bordered body (outline buttons): a flat line just inside the edge.\n  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);\n  // An outline on the very edge, over that line: what is left of the line shows just inside it.\n  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);\n  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge\n  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the\n  // top, its echo the right side and the bottom; it fades out over the corners between and is a\n  // little wider on the two it faces.\n  if (uBezelShine > 0.0) {\n    float toLight = abs(dir.x + dir.y);\n    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));\n    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));\n  }\n  // ...and the line of a blob with its own glass, in its own shade.\n  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);\n  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);\n  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.\n  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);\n  outColor = fg + col * (1.0 - fg.a);\n}\n";
function np() {
	let e = document.createElement("canvas"), t = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1,
		depth: !1,
		stencil: !1
	});
	if (!t) return null;
	let n = (e, n) => {
		let r = t.createShader(e);
		return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
	}, r = n(t.VERTEX_SHADER, $f), i = n(t.FRAGMENT_SHADER, tp), a = t.createProgram();
	if (!r || !i || !a) return null;
	if (t.attachShader(a, r), t.attachShader(a, i), t.linkProgram(a), !t.getProgramParameter(a, t.LINK_STATUS)) {
		for (let e of [r, i]) t.getShaderParameter(e, t.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", t.getShaderInfoLog(e));
		return null;
	}
	t.useProgram(a), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), t.STATIC_DRAW);
	let o = t.getAttribLocation(a, "a");
	t.enableVertexAttribArray(o), t.vertexAttribPointer(o, 2, t.FLOAT, !1, 0, 0);
	let s = () => {
		let e = document.createElement("canvas");
		return {
			canvas: e,
			ctx: e.getContext("2d")
		};
	}, c = (e) => {
		t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, e ? t.LINEAR_MIPMAP_LINEAR : t.LINEAR);
	}, l = (e) => {
		let n = t.createTexture();
		return t.bindTexture(t.TEXTURE_2D, n), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4)), c(e), e && t.generateMipmap(t.TEXTURE_2D), n;
	}, u = s(), d = (e, n, r, i) => e.tex && e.w === n && e.h === r ? (t.bindTexture(t.TEXTURE_2D, e.tex), !1) : (e.tex && t.deleteTexture(e.tex), e.tex = t.createTexture(), t.bindTexture(t.TEXTURE_2D, e.tex), c(i), t.texStorage2D(t.TEXTURE_2D, i ? Math.floor(Math.log2(Math.max(n, r))) + 1 : 1, t.RGBA8, n, r), e.w = n, e.h = r, !0), f = (e, n, r, i) => {
		let a = n.width, o = n.height;
		if (d(e, a, o, r) && (i = null), i && u.ctx) {
			let e = Math.min(a, Math.max(u.canvas.width, i.w)), r = Math.min(o, Math.max(u.canvas.height, i.h));
			(u.canvas.width !== e || u.canvas.height !== r) && (u.canvas.width = e, u.canvas.height = r), i = {
				x: Math.min(i.x, a - e),
				y: Math.min(i.y, o - r),
				w: e,
				h: r
			};
			let s = u.ctx;
			s.globalCompositeOperation = "copy", s.imageSmoothingEnabled = !1, s.drawImage(n, i.x, i.y, i.w, i.h, 0, 0, i.w, i.h), t.texSubImage2D(t.TEXTURE_2D, 0, i.x, o - i.y - i.h, t.RGBA, t.UNSIGNED_BYTE, u.canvas);
		} else i = null, t.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, t.RGBA, t.UNSIGNED_BYTE, n);
		return r && t.generateMipmap(t.TEXTURE_2D), i ?? null;
	}, p = s(), m = s();
	if (!p.ctx || !m.ctx) return null;
	let h = /* @__PURE__ */ new Map(), g = 0, _ = (e, t) => {
		let n = s();
		return n.canvas.width = e, n.canvas.height = t, n;
	}, v = (e, t, n, r) => {
		let i = `${e}x${t}|${n}x${r}`, a = h.get(i);
		if (!a) {
			if (h.size >= 12) {
				let e = "", t = 1e400;
				for (let [n, r] of h) r.used < t && ([e, t] = [n, r.used]);
				let n = h.get(e);
				for (let e of n ? [n.back, n.front] : []) e && (e.canvas.width = e.canvas.height = 0);
				h.delete(e);
			}
			h.set(i, a = {
				back: _(e, t),
				front: null,
				used: 0
			});
		}
		return n && !a.front && (a.front = _(n, r)), a.used = ++g, a;
	}, y = { most: 2 }, b = (e, t) => {
		let n = e.refraction;
		if (!n || e.blob?.material || $(n.blurMix ?? 1) < 1) return 0;
		let r = Math.max(0, n.blur ?? 0) * Math.min(1, Math.max(.05, e.tune?.frostEdge ?? 1)) * t;
		return r > 0 ? $(Math.floor(Math.log2(r * .8) - .5), 0, y.most) : 0;
	}, x = /* @__PURE__ */ new Map(), S = s();
	if (!S.ctx) return null;
	let C = [], w = /* @__PURE__ */ new Map(), T = .5, E = /* @__PURE__ */ new Set(), D = .25, O = document.createElement("canvas"), k = O.getContext("2d", { willReadFrequently: !0 }), A = (e) => {
		if (!k) return null;
		let t = Math.max(1, Math.round(e.width * D)), n = Math.max(1, Math.round(e.height * D));
		return (O.width < t || O.height < n) && (O.width = Math.max(O.width, t), O.height = Math.max(O.height, n)), k.globalCompositeOperation = "copy", k.imageSmoothingQuality = "high", k.drawImage(e, 0, 0, e.width, e.height, 0, 0, t, n), k.getImageData(0, 0, t, n).data;
	}, j = (e, t) => {
		if (e.length !== t.length) return !0;
		for (let n = 0; n < e.length; n++) if (Math.abs(e[n] - t[n]) > 2) return !0;
		return !1;
	}, M, N = () => {
		if (M !== void 0) return M;
		M = null;
		let e = n(t.FRAGMENT_SHADER, ep), i = t.createProgram(), s = t.createFramebuffer();
		return !e || !i || !s || (t.attachShader(i, r), t.attachShader(i, e), t.bindAttribLocation(i, o, "a"), t.linkProgram(i), !t.getProgramParameter(i, t.LINK_STATUS)) ? null : (t.useProgram(i), t.uniform1i(t.getUniformLocation(i, "uWas"), 4), t.uniform1i(t.getUniformLocation(i, "uNext"), 5), t.useProgram(a), M = {
			program: i,
			at: t.getUniformLocation(i, "uMix"),
			fbo: s,
			sure: !1
		});
	}, P = (e) => {
		[e.pic, e.next] = [e.next, e.pic], e.since = 0;
	}, F = (e, n, r, i) => {
		let o = N();
		if (!o) return P(e);
		if (t.activeTexture(t.TEXTURE4), t.bindTexture(t.TEXTURE_2D, e.was.tex), t.activeTexture(t.TEXTURE5), t.bindTexture(t.TEXTURE_2D, e.next.tex), t.activeTexture(t.TEXTURE2), d(e.pic, e.w, e.h, !0), t.bindFramebuffer(t.FRAMEBUFFER, o.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, e.pic.tex, 0), !o.sure && (o.sure = !0, t.checkFramebufferStatus(t.FRAMEBUFFER) !== t.FRAMEBUFFER_COMPLETE)) return t.bindFramebuffer(t.FRAMEBUFFER, null), M = null, P(e);
		t.viewport(0, 0, e.w, e.h), t.useProgram(o.program), t.uniform4f(o.at, e.dx, e.dy, n, 0), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), t.useProgram(a), t.viewport(0, 0, r, i), t.generateMipmap(t.TEXTURE_2D);
	}, I = !1, L = !1, R = {
		back: l(!0),
		front: l(!1)
	};
	t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, R.front), t.activeTexture(t.TEXTURE0);
	let z = {
		reach: 48,
		after: 600
	};
	t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !0), t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), t.uniform1i(t.getUniformLocation(a, "uBack"), 0), t.uniform1i(t.getUniformLocation(a, "uFront"), 1), t.uniform1i(t.getUniformLocation(a, "uAround"), 2);
	let B = {
		area: 15e4,
		sigma: 5,
		texel: 2.5,
		most: 3
	};
	t.uniform1i(t.getUniformLocation(a, "uFrostPic"), 3);
	let ee = t.getUniformLocation(a, "uFrostPass"), V = 0, H = {
		tex: null,
		fbo: null,
		w: 0,
		h: 0,
		broken: !1
	}, te = (e, n) => {
		if (H.broken) return !1;
		if (H.tex && H.w >= e && H.h >= n) return !0;
		let r = Math.max(H.w, e), i = Math.max(H.h, n);
		return H.tex && t.deleteTexture(H.tex), H.tex = t.createTexture(), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, H.tex), c(!1), t.texStorage2D(t.TEXTURE_2D, 1, t.RGBA8, r, i), H.fbo ??= t.createFramebuffer(), t.bindFramebuffer(t.FRAMEBUFFER, H.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, H.tex, 0), H.broken = t.checkFramebufferStatus(t.FRAMEBUFFER) !== t.FRAMEBUFFER_COMPLETE, t.bindFramebuffer(t.FRAMEBUFFER, null), H.w = r, H.h = i, !H.broken;
	}, U = /* @__PURE__ */ new Map(), W = (e) => (U.has(e) || U.set(e, t.getUniformLocation(a, e)), U.get(e) ?? null), ne = [], re = [], ie = [], G = (e, t, n, r, i) => {
		re.push(e), ie.push(n === void 0 ? 1 : r === void 0 ? 2 : i === void 0 ? 3 : 4), ne.push(t, n ?? 0, r ?? 0, i ?? 0);
	}, ae = /* @__PURE__ */ new Map(), oe = () => {
		for (let e = 0; e < re.length; e++) {
			let n = e * 4, r = ne[n], i = ne[n + 1], a = ne[n + 2], o = ne[n + 3], s = ae.get(re[e]);
			if (s && s[0] === r && s[1] === i && s[2] === a && s[3] === o) continue;
			s ? [s[0], s[1], s[2], s[3]] = [
				r,
				i,
				a,
				o
			] : ae.set(re[e], s = [
				r,
				i,
				a,
				o
			]);
			let c = W(re[e]);
			ie[e] === 1 ? t.uniform1f(c, r) : ie[e] === 2 ? t.uniform2f(c, r, i) : ie[e] === 3 ? t.uniform3f(c, r, i, a) : t.uniform4f(c, r, i, a, o);
		}
	}, se = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new Set(), ce = window.matchMedia("(prefers-reduced-motion: reduce)"), le = !1, ue = document.createElement("canvas");
	ue.width = ue.height = 1;
	let de = ue.getContext("2d", { willReadFrequently: !0 }), fe = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, q = /* @__PURE__ */ new Map(), pe = (e) => {
		if (!de) return [
			1,
			1,
			1,
			1
		];
		let t = fe.test(e) && !/currentcolor/i.test(e), n = t ? q.get(e) : void 0;
		if (n) return [
			n[0],
			n[1],
			n[2],
			n[3]
		];
		let r = document.createElement("span");
		r.style.color = e, document.body.appendChild(r);
		let i = getComputedStyle(r).color;
		r.remove(), de.clearRect(0, 0, 1, 1), de.fillStyle = i, de.fillRect(0, 0, 1, 1);
		let [a, o, s, c] = de.getImageData(0, 0, 1, 1).data;
		return t && (q.size > 400 && q.clear(), q.set(e, [
			a / 255,
			o / 255,
			s / 255,
			c / 255
		])), [
			a / 255,
			o / 255,
			s / 255,
			c / 255
		];
	}, me = {
		x: 0,
		y: 0,
		active: !1,
		moved: !1,
		mix: 0
	}, he = {
		x: 0,
		y: 0,
		over: null,
		id: -1
	}, J = /* @__PURE__ */ new Map(), ge = !1, Y = (e) => e.canvas.parentElement, _e = (e) => !!e.blob && Math.abs(he.x - (e.sx - e.bodyX + e.blob.x)) <= e.blob.hx && Math.abs(he.y - (e.sy + e.blob.y)) <= e.blob.hy, ve = (e, t) => {
		if ((Math.abs(he.x - t.sx) > t.hx || Math.abs(he.y - t.sy) > t.hy) && !_e(t)) return !1;
		if (t.free) return !0;
		let n = Y(e);
		return !!n && he.over instanceof Node && n.contains(he.over) && !n.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]");
	}, ye = (e) => {
		let t = Y(e);
		for (let [n, r] of J) {
			let i = Y(n);
			if (n !== e && !r.free && n.visible && t && i && i !== t && t.contains(i) && ve(n, r)) return !1;
		}
		return !0;
	}, be = (e, t, n) => {
		let r = J.get(e);
		if (!r) return !1;
		let i = r.press || r.key, a = Nf.on && i ? Nf.press : 0;
		if (n) {
			let e = r.glow.x !== a;
			return r.glow.x = a, r.glow.v = 0, e;
		}
		return Ef(r.glow, a, i ? {
			omega: 2 * Math.PI / Math.max(Nf.rise, .01),
			zeta: $(1 - Nf.riseBounce, .05, 1)
		} : {
			omega: 2 * Math.PI / Math.max(Nf.fade, .01),
			zeta: 1
		}, t);
	}, xe = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Se = /* @__PURE__ */ new Map(), Ce = (e, t = !1) => {
		if (t) return {
			...Ce(e),
			...Af
		};
		if (e <= 0) return Df;
		if (e >= 1) return kf;
		let n = { ...Df };
		for (let t of Object.keys(n)) n[t] = Q(Df[t], kf[t], e);
		return n;
	}, we = (e, t, n, r, i, a = !1, o = !1) => {
		let s = Y(e);
		if (!s) return null;
		let c = Se.get(e);
		c || Se.set(e, c = {
			glow: {
				x: 0,
				v: 0
			},
			spread: {
				x: 0,
				v: 0
			},
			x: 0,
			y: 0,
			hold: 0,
			level: 0,
			small: 0,
			height: 0,
			by: -1,
			key: !1,
			choice: !1,
			halo: !1,
			brief: !1
		});
		let l = s.getBoundingClientRect();
		c.glow.x < .08 && (c.spread.x = c.spread.v = 0), c.x = t === void 0 ? 0 : $(t - (l.left + l.width / 2), -l.width / 2, l.width / 2), c.y = n === void 0 ? 0 : $(n - (l.top + l.height / 2), -l.height / 2, l.height / 2), c.choice = !!r, c.halo = a, c.brief = o, c.height = (r ?? i ?? s).offsetHeight, c.small = r ? 0 : 1 - qf(2, 2.4, (i ?? s).offsetWidth / Math.max(c.height, 1));
		let u = Ce(c.small, c.brief);
		return c.level = Math.min(Math.max(c.glow.x, 0) + (r ? u.select : 1), u.stack), c.hold = u.hold, st(), c;
	}, Te = (e, t, n) => {
		let r = Se.get(e);
		if (!r) return !1;
		if (n) {
			let e = r.glow.x !== 0;
			return r.glow.x = r.glow.v = r.spread.x = r.spread.v = r.hold = 0, e;
		}
		let i = r.by !== -1 || r.key || r.hold > 0, a = r.hold > 0;
		r.hold = Math.max(0, r.hold - t);
		let o = Ce(r.small, r.brief), s = Ef(r.glow, i ? r.level : 0, {
			omega: i ? o.riseSpeed : o.fadeSpeed,
			zeta: 1
		}, t), c = Ef(r.spread, i || r.glow.x > .004 ? 1 : 0, {
			omega: o.spreadSpeed,
			zeta: 1
		}, t);
		return a || s || c && r.glow.x > .004;
	}, Ee = (e) => {
		let t = Se.get(e);
		if (!t || t.glow.x <= .004) return;
		let n = Ce(t.small, t.brief), r = Math.max(.5, e.grow ?? 1), i = $(t.spread.x), a = t.choice ? n.selectReach + n.selectSpread * i : n.reach + n.spread * i;
		return {
			x: t.x / r,
			y: t.y / r,
			r: t.height * a,
			amount: Math.max(0, t.glow.x) * n.amount,
			blob: 1,
			halo: t.halo ? {
				around: "body",
				amount: n.halo
			} : void 0
		};
	}, De = /* @__PURE__ */ new Map(), Oe = (e) => {
		let t = De.get(e);
		return t || De.set(e, t = {
			x: {
				x: 0,
				v: 0
			},
			y: {
				x: 0,
				v: 0
			},
			by: null,
			driftX: 0,
			driftY: 0,
			own: null,
			moved: "",
			scaled: ""
		}), t;
	}, ke = (e, t) => {
		let n = e.getBoundingClientRect();
		return {
			x: n.left + n.width / 2 - t.x.x,
			y: n.top + n.height / 2 - t.y.x
		};
	}, Ae = (e, t) => {
		t.by = null, e.held = !1;
	}, je = (e, t, n) => {
		let r = De.get(e);
		if (!r && e.grow === void 0) return !1;
		let i = Y(e);
		if (!i) return !1;
		let a = r ?? Oe(e);
		a.by && (e.pull !== !0 || !Ff.on) && Ae(e, a);
		let o = 1, s = 1, c = !1;
		if (n) a.x.x = a.x.v = a.y.x = a.y.v = a.driftX = a.driftY = 0;
		else if (a.by || a.x.x !== 0 || a.y.x !== 0 || a.x.v !== 0 || a.y.v !== 0 || a.driftX !== 0 || a.driftY !== 0) {
			let e = Math.max(i.offsetWidth, 1), n = Math.max(i.offsetHeight, 1), r = Math.max(e, n), l = r <= Ff.smallUntil, u = 0, d = 0, f = a.by;
			if (f) {
				let o = ke(i, a), s = l ? f.nowX - f.x - (o.x - f.cx) : f.nowX - $(f.nowX, o.x - e / 2, o.x + e / 2), c = l ? f.nowY - f.y - (o.y - f.cy) : f.nowY - $(f.nowY, o.y - n / 2, o.y + n / 2), p = l ? Ff.smallReach + Ff.smallReachPerPx * r : Math.min(Ff.reachMax, Ff.reach + Ff.reachPerPx * r);
				u = Wf(s, p, Ff.resistance), d = Wf(c, p, Ff.resistance), t > 0 && (a.driftX += ((o.x - f.lastX) / t - a.driftX) * Math.min(1, t * Ff.driftIn), a.driftY += ((o.y - f.lastY) / t - a.driftY) * Math.min(1, t * Ff.driftIn)), f.lastX = o.x, f.lastY = o.y;
			} else a.driftX = Math.abs(a.driftX) < 1 ? 0 : a.driftX * Math.exp(-t * Ff.driftOut), a.driftY = Math.abs(a.driftY) < 1 ? 0 : a.driftY * Math.exp(-t * Ff.driftOut);
			let p = f ? {
				omega: 2 * Math.PI / (Ff.follow + Ff.followPerPx * f.size),
				zeta: 1
			} : {
				omega: 2 * Math.PI / Ff.release,
				zeta: 1 - Ff.releaseBounce
			}, m = Ef(a.x, u, p, t), h = Ef(a.y, d, p, t), g = l ? Ff.smallStretchMax : Ff.stretchMax, _ = (e, t, n) => Math.min(g, Ff.stretch * Math.abs(e.x) / t + Ff.stretchPerSpeed * Math.abs(e.v) + Ff.stretchPerDrift * Math.abs(n)), v = _(a.x, e, a.driftX), y = _(a.y, n, a.driftY);
			o = (1 + v) / Math.sqrt(1 + y), s = (1 + y) / Math.sqrt(1 + v), c = !!f || m || h || a.driftX !== 0 || a.driftY !== 0;
		}
		let l = Math.abs(a.x.x) > .01 || Math.abs(a.y.x) > .01, u = `${a.x.x.toFixed(3)}px`, d = `${a.y.x.toFixed(3)}px`, f = l ? a.own ? `calc(${a.own[0]} + ${u}) calc(${a.own[1] ?? "0px"} + ${d})` : `${u} ${d}` : "", p = e.grow ?? 1, m = Math.abs(o - 1) < 1e-4 && Math.abs(s - 1) < 1e-4, h = m ? p === 1 ? "" : p.toFixed(4) : `${(p * o).toFixed(5)} ${(p * s).toFixed(5)}`;
		(f !== a.moved || h !== a.scaled) && (c = !0), f !== a.moved && (i.style.translate = a.moved = f), h !== a.scaled && (i.style.scale = a.scaled = h);
		let g = e.pulled ??= {
			x: 0,
			y: 0,
			sx: 1,
			sy: 1
		};
		return g.x = l ? a.x.x : 0, g.y = l ? a.y.x : 0, g.sx = m ? 1 : o, g.sy = m ? 1 : s, c;
	}, Me = (e) => {
		let t = me.x - e.screenX, n = me.y - e.screenY, r = Math.hypot(t, n), i = e.cursorLight ? me.mix : 0;
		return {
			aim: i > 0 && r > .5 ? Math.round(360 / Math.PI * Math.atan2(n, t)) * Math.PI / 360 : -Math.PI / 2,
			mix: i
		};
	}, Ne = (e, t) => {
		let n = Nf.on && t.pointerLight !== !1 ? $(e.glow.x) : 0;
		if (n <= 0) return null;
		let r = .2126 * t.surface[0] + .7152 * t.surface[1] + .0722 * t.surface[2], i = e.onBlob && e.blob ? Math.max(e.blob.hx, e.blob.hy) : Math.max(t.hx, t.hy), a = $(Nf.size * 2 * i, Nf.sizeMin, Math.max(Nf.sizeMin, Nf.sizeMax));
		return [
			e.x,
			e.y,
			a,
			n * $(Q(Nf.strengthDark, Nf.strength, qf(.25, .6, r)))
		];
	}, Pe = Array.from({ length: 4 }, (e, t) => [
		"uNear",
		"uNearShape",
		"uNearTint",
		"uNearLine",
		"uNearLook",
		"uNearShade",
		"uNearMirror",
		"uNearGlow",
		"uNearLight"
	].map((e) => `${e}[${t}]`)), Fe = Array.from({ length: 4 }, (e, t) => `uNearPair[${t}]`), Ie = Pe[0].length * 4 + 2, Le = (e) => e.refraction ? e.strength * Math.max(0, e.tune?.mirror ?? 1) * $((1 - e.refraction.frost) / .4) : 0, Re = (e) => {
		let t = e.reflection ? $(e.reflection.height * Of.reach, Of.reachMin, Math.max(Of.reachMin, Of.reachMax)) : 0;
		return {
			deep: Math.max(.01, Of.depth) * Math.max(1, Math.min(e.hx, e.hy, t || 1e400)),
			reach: Le(e) > 0 && e.reflection ? t : 0,
			soft: Math.max(0, Of.soft) * t
		};
	}, ze = /* @__PURE__ */ new Map(), Be = /* @__PURE__ */ new Set(), Ve = !1, He = (e, t) => {
		let n = Y(e);
		if (!n || !t || t.width < 2 || t.height < 2) return null;
		let r = t.scale && t.scale > 0 ? t.scale : 1, i = Math.max(0, Math.min(t.radius, t.hx - .5, t.hy - .5)), a = t.refraction ? (t.band ?? 0) * t.unit : 0;
		return {
			v: e,
			m: t,
			host: n,
			g: r,
			sx: t.screenX,
			sy: t.screenY,
			x: t.screenX + t.bodyX * r,
			y: t.screenY,
			hx: Math.max(t.hx, .5 * t.unit) * r,
			hy: Math.max(t.hy, .5 * t.unit) * r,
			r: i * r,
			fr: Math.min(Math.max(i, a), Math.max(0, Math.min(t.hx, t.hy) - .5)) * r,
			rest: 120 * t.unit * r,
			du: t.unit * r
		};
	}, Ue = (e) => Number.parseInt(getComputedStyle(e).zIndex) || 0, We = (e, t, n, r, i) => {
		let a = 1 / e.du, o = t.m, s = o.refraction, c = o.border ? Math.max(0, o.borderWidth ?? 1) : 0, l = o.border ?? o.color;
		i.push((t.x - e.sx) * a, (t.y - e.sy) * a, t.hx * a, t.hy * a), i.push(t.r * a, t.fr * a, Math.max(n * a, .001), Math.max(o.bevel, 2) * t.du * a), i.push(o.color[0], o.color[1], o.color[2], s ? $(s.frost) : 0), i.push(l[0], l[1], l[2], c > 0 ? $(o.borderAlpha ?? 1) : 0), i.push((s?.refract ?? 0) * t.du * a, +!!s, c * t.g * a, Me(o).aim), i.push(o.shadow * o.strength, o.shadowSoftness * t.du * a, o.shadowOffset * t.du * a, t.du * a);
		let u = Re(o), d = Le(e.m);
		i.push(u.deep * t.g * a, u.reach * t.g * a, u.soft * t.g * a, d > 0 ? Le(o) / d : 0);
		let f = o.glow ?? Ee(t.v);
		f ? i.push((t.sx + f.x * t.g - e.sx) * a, (t.sy + f.y * t.g - e.sy) * a, f.r * t.g * a, Math.max(0, f.amount)) : i.push(0, 0, 1, 0);
		let p = J.get(t.v), m = p ? Ne(p, o) : null;
		m ? i.push((t.sx + m[0] * t.g - e.sx) * a, (t.sy + m[1] * t.g - e.sy) * a, m[2] * t.g * a, m[3]) : i.push(0, 0, 1, 0);
		let [h, g] = [Ue(e.host), Ue(t.host)];
		i.push((h === g ? e.host.compareDocumentPosition(t.host) & Node.DOCUMENT_POSITION_FOLLOWING : g > h) ? 1 : 0, r);
	}, Ge = (e) => {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of K) {
			if (r.button !== !0 || !r.visible) continue;
			n.add(r);
			let i = e.get(r);
			i === void 0 && e.set(r, i = r.lens(!1));
			let a = He(r, i);
			a && t.push(a);
		}
		Be = n;
		let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
		for (let e of t) {
			let n = [];
			for (let r of t) {
				if (r === e || e.host.contains(r.host) || r.host.contains(e.host)) continue;
				let t = Lf(Math.min(e.rest, r.rest));
				if (t <= 0) continue;
				let i = Math.max(Math.abs(r.x - e.x) - e.hx - r.hx, Math.abs(r.y - e.y) - e.hy - r.hy), a = t * (1 - qf(.5, 1, i / t));
				a > .05 && n.push({
					b: r,
					gap: i,
					k: a,
					join: (1 - qf(t / 4, t / 2, i)) * $(If.light)
				});
			}
			n.sort((e, t) => e.gap - t.gap);
			let o = [], s = [];
			for (let { b: t, k: r, join: i } of n.slice(0, 4)) We(e, t, r, i, o), s.push(t.host);
			let c = ze.get(e.v);
			((c?.length ?? 0) !== o.length || o.some((e, t) => e !== c[t])) && r.add(e.v), o.length ? (ze.set(e.v, o), a.add(e.v)) : ze.delete(e.v);
			let l = e.v.near ?? [];
			(l.length !== s.length || s.some((e) => !l.includes(e))) && (e.v.near = s.length ? s : void 0, i.add(e.v));
		}
		for (let e of [...ze.keys()]) a.has(e) || (ze.delete(e), r.add(e));
		return {
			changed: r,
			regrouped: i
		};
	}, Ke = {
		grain: 32,
		most: .85
	}, qe = (e, t, n, r, i, a) => {
		let o = t.refraction;
		if (!o?.part || a || (o.blur ?? 0) > 0 || (o.radial ?? 0) > 0 || o.bezel && o.bezel.depth > 0 || o.magnify <= -1 || t.blob || t.droplet && t.droplet.r > 0 || t.droplets?.length || e.button === !0 && If.on && ze.get(e)?.length) return null;
		let s = t.unit, c = o.magnify >= 0 ? 1 : 1 / (1 + o.magnify), l = Math.max(t.hx, s / 2) + 2, u = Math.max(t.hy, s / 2) + 2, d = Math.abs(o.refract) * (1 + .35 * Math.abs(o.dispersion)) * s, f = Math.max(o.blurCenter, o.blurEdge) + Math.log2(Math.max(s * n / 2.27, .001)), p = 2 ** (Math.ceil(Math.max(f, 0)) + 2) + 4, m = (e, t, r) => {
			let i = Math.max(0, Math.floor($(e * n, 0, r) - p)), a = Math.min(r, Math.ceil($(t * n, 0, r) + p)), o = Math.min(r, Math.ceil((a - i) / Ke.grain) * Ke.grain);
			return [Math.max(0, Math.min(i, r - o)), o];
		}, [h, g] = m(t.cx + Math.min(0, c * (t.bodyX - l)) - d, t.cx + Math.max(0, c * (t.bodyX + l)) + d, r), [_, v] = m(t.cy - c * u - d, t.cy + c * u + d, i);
		return g * v < Ke.most * r * i ? {
			x: h,
			y: _,
			w: g,
			h: v
		} : null;
	}, Je = (e, t) => !e || !!t && e.x <= t.x && e.y <= t.y && e.x + e.w >= t.x + t.w && e.y + e.h >= t.y + t.h, Ye = {
		pad: 3,
		most: .85
	}, Xe = (e, t, n, r, i, a) => {
		if (i || a || e.blob || e.droplet && e.droplet.r > 0 || e.droplets?.length) return null;
		let o = e.unit, s = Math.max(e.hx / o, .5), c = Math.max(e.hy / o, .5), l = s, u = c, d = c;
		if (e.shadow * e.strength > 0) {
			let t = e.shadowSoftness, n = e.shadowOffset;
			if (!(t > 0) || !Number.isFinite(n)) return null;
			l = s + 1.5 * t, u = c + Math.max(0, t - n, 1.5 * t - 1.6 * n), d = c + Math.max(0, t + n, 1.5 * t + 1.6 * n);
		}
		let f = o * t, p = (e.cx + e.bodyX) / o, m = e.cy / o, h = Math.max(0, Math.floor((p - l) * f) - Ye.pad), g = Math.min(n, Math.ceil((p + l) * f) + Ye.pad), _ = Math.max(0, Math.floor((m - u) * f) - Ye.pad), v = Math.min(r, Math.ceil((m + d) * f) + Ye.pad);
		return g > h && v > _ && (g - h) * (v - _) < Ye.most * n * r ? {
			x: h,
			y: _,
			w: g - h,
			h: v - _
		} : null;
	}, Ze = (n, r, i, a, o = !1, s = !1) => {
		let c = a === void 0 ? n.lens(r) : a, l = se.get(n);
		if (l || se.set(n, l = {
			sent: [],
			box: ""
		}), !c || c.width < 2 || c.height < 2) {
			n.ctx.clearRect(0, 0, n.canvas.width, n.canvas.height), l.sent.length = 0;
			return;
		}
		let u = `${c.left}|${c.top}|${c.width}|${c.height}`;
		if (u !== l.box) {
			l.box = u;
			let e = n.canvas.style;
			e.left = `${c.left}px`, e.top = `${c.top}px`, e.width = `${c.width}px`, e.height = `${c.height}px`;
		}
		let d = Math.min(window.devicePixelRatio || 1, 2), p = Math.max(2, Math.round(c.width * d)), h = Math.max(2, Math.round(c.height * d));
		(n.canvas.width !== p || n.canvas.height !== h) && (n.canvas.width = p, n.canvas.height = h, l.sent.length = 0);
		let g = c.unit, _ = c.refraction, y = !0, D, O, k = !!_ && _.paint.length > 1, M = b(c, d), L = _?.part ? qe(n, c, d, p, h, M) : null;
		if (_) {
			D = x.get(n), D || x.set(n, D = {
				back: {
					tex: null,
					w: 0,
					h: 0
				},
				front: {
					tex: null,
					w: 0,
					h: 0
				},
				w: 0,
				h: 0,
				skip: 0,
				at: 0,
				held: null,
				near: -1e400
			});
			let e = performance.now(), t = D.w === p && D.h === h && D.skip === M, r = Je(D.held, L);
			me.active && Math.abs(me.x - c.screenX) <= c.width / 2 + z.reach && Math.abs(me.y - c.screenY) <= c.height / 2 + z.reach && (D.near = e);
			let a = s && e - D.near > z.after;
			if (y = !i && t && r && (o || a || e - D.at < 120), !y) {
				let n = M ? Math.max(2, Math.ceil(p / 2 ** M)) : p, i = M ? Math.max(2, Math.ceil(h / 2 ** M)) : h, a = v(n, i, k ? p : 0, k ? h : 0);
				a.back.ctx.setTransform(1, 0, 0, 1, 0, 0), a.back.ctx.clearRect(0, 0, n, i), M ? a.back.ctx.setTransform(n / c.width, 0, 0, i / c.height, 0, 0) : a.back.ctx.setTransform(d, 0, 0, d, 0, 0), k && a.front && (a.front.ctx.setTransform(1, 0, 0, 1, 0, 0), a.front.ctx.clearRect(0, 0, p, h), a.front.ctx.setTransform(d, 0, 0, d, 0, 0)), y = _.paint(a.back.ctx, (a.front ?? m).ctx) === !1 && t && r, y || (O = a, D.w = p, D.h = h, D.skip = M, D.at = e);
			}
		}
		ne.length = re.length = ie.length = 0;
		let U = _ ? $((1 - _.frost) / .4) : 0, W = c.strength * Math.max(0, c.tune?.mirror ?? 1) * U, ae = W > .001 ? c.reflection : void 0;
		if (r && c.reflection && !ae) {
			let e = w.get(n);
			e && (e.due = !0);
		}
		let K, ce = !1, le, ue = -1;
		if (ae) {
			let e = w.get(n);
			e || (Of.fade > 0 && N(), w.set(n, e = {
				pic: {
					tex: null,
					w: 0,
					h: 0
				},
				was: {
					tex: null,
					w: 0,
					h: 0
				},
				next: {
					tex: null,
					w: 0,
					h: 0
				},
				since: 0,
				over: 0,
				even: !1,
				dx: 0,
				dy: 0,
				glance: null,
				w: 0,
				h: 0,
				at: 0,
				left: 0,
				top: 0,
				reach: 0,
				due: !0,
				timer: 0,
				busy: !1
			})), le = e;
			let t = e, a = $(ae.height * Of.reach, Of.reachMin, Math.max(Of.reachMin, Of.reachMax)), o = Math.max(2, Math.ceil((c.width + 2 * a) * T)), s = Math.max(2, Math.ceil((c.height + 2 * a) * T)), l = performance.now();
			if ((r || ae.live && i || e.w !== o || e.h !== s || e.reach !== a) && (e.due = !0), !(e.due && e.w && n.around === "moving" && !ae.live)) {
				if (e.due && e.w && I && !ae.live && l - e.at < 2e3) e.busy = !0;
				else if (e.due && e.w && l - e.at < 400) e.timer || (e.timer = window.setTimeout(() => {
					t.timer = 0, w.get(n) === t && (n.repaint = !0, st());
				}, 400 - (l - e.at)));
				else if (e.due) {
					e.due = !1, (S.canvas.width !== o || S.canvas.height !== s) && (S.canvas.width = o, S.canvas.height = s);
					let t = S.ctx;
					t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, o, s), t.setTransform(T, 0, 0, T, a * T, a * T), ae.paint(t, a), K = e, e.since && l - e.since >= e.over && P(e);
					let n = Math.max(0, ae.live ? Math.min(Of.fade, 400) : Of.fade), r = e.pic.tex !== null && e.w === o && e.h === s && e.reach === a, i = n > 0 ? A(S.canvas) : null;
					r && i && e.glance && j(i, e.glance) && N() ? (ce = !0, e.since = l, e.over = n, e.even = !!ae.live, e.dx = (c.left - e.left) * T / o, e.dy = -(c.top - e.top) * T / s) : r || (e.since = 0), e.glance = i, e.w = o, e.h = s, e.at = l, e.left = c.left, e.top = c.top, e.reach = a, C.push(e), y = !1;
				}
			}
			if (e.since) {
				y = !1;
				let t = (l - e.since) / e.over;
				ue = t >= 1 ? 1 : e.even ? t : .5 - .5 * Math.cos(Math.PI * t), t < 1 && E.add(n);
			}
			G("uAroundBox", (e.left - c.left - e.reach) / g, (e.top - c.top - e.reach) / g, e.w / T / g, e.h / T / g), G("uAroundScale", T * g), G("uReach", a / g);
		} else G("uAroundBox", 0, 0, 1, 1), G("uAroundScale", 1), G("uReach", 0);
		G("uTextured", +!!_), G("uRefract", _?.refract ?? 0), G("uMag", _?.magnify ?? 0), G("uDisp", _?.dispersion ?? 0), G("uBlurCenter", _?.blurCenter ?? 0), G("uBlurEdge", _?.blurEdge ?? 0), G("uBlurShift", Math.log2(Math.max(g * d / 2.27, .001))), G("uFrost", _?.frost ?? 0), G("uBackSkip", M), G("uFrostBlur", Math.max(0, _?.blur ?? 0) / g), G("uFrostMix", $(_?.blurMix ?? 1));
		let de = Math.max(0, _?.radial ?? 0);
		G("uRadial", de * window.innerWidth / g, de * window.innerHeight / g);
		let fe = _?.bezel && _.bezel.depth > 0 ? _.bezel : void 0;
		G("uBezel", fe ? fe.depth / g : 0, fe ? fe.bend / g : 0, fe ? $(fe.zoom ?? 1, .25, 8) : 1, fe ? Math.max(0, fe.split ?? 0) : 0), G("uBezelShine", fe ? $(fe.shine ?? 0) : 0), G("uCssPx", 1 / g), G("uSize", p, h), G("uRoom", Math.max(0, c.room?.x ?? 0) * d, Math.max(0, c.room?.top ?? 0) * d), G("uUnit", g * d), G("uDevicePx", 1 / (g * d)), G("uCenter", c.cx / g, c.cy / g), G("uHalf", Math.max(c.hx / g, .5), Math.max(c.hy / g, .5));
		let q = Math.max(0, Math.min(c.radius, c.hx - .5, c.hy - .5) / g);
		G("uRadius", q);
		let pe = _ ? fe ? fe.depth / g : c.band ?? 0 : 0;
		G("uBand", pe);
		let be = (e) => Math.min(Math.max(e, pe), Math.max(0, (Math.min(c.hx, c.hy) - .5) / g));
		G("uFieldRadius", be(q));
		let [xe, Se, Ce, we] = c.corners ? c.corners.map((e) => Math.max(0, Math.min(e, c.hx - .5, c.hy - .5) / g)) : [
			q,
			q,
			q,
			q
		];
		G("uCorners", xe, Se, Ce, we), G("uFieldCorners", be(xe), be(Se), be(Ce), be(we)), G("uBodyX", c.bodyX / g), G("uDrop", (c.droplet?.x ?? 0) / g, (c.droplet?.r ?? 0) / g, (c.droplet?.k ?? 0) / g);
		let Te = c.droplets, De = Te ? Math.min(Qf.length, Te.length) : 0;
		G("uDropCount", De);
		for (let e = 0; e < De; e++) G(Qf[e], Te[e].x / g, Te[e].y / g, Te[e].r / g, Te[e].k / g);
		let Oe = c.blob;
		G("uBlob", (Oe?.x ?? 0) / g, (Oe?.y ?? 0) / g, (Oe?.hx ?? 0) / g, (Oe?.hy ?? 0) / g), G("uBlobShape", (Oe?.r ?? 0) / g, (Oe?.k ?? 0) / g), G("uBlobNeck", (Oe?.neck?.x ?? 0) / g, (Oe?.neck?.w ?? 0) / g), G("uBlobFade", Oe?.fade?.amount ?? 0, Oe?.fade?.reach ?? .5);
		let ke = Oe?.material;
		G("uBlobMat", $(ke?.frost ?? 0), Math.max(0, ke?.blur ?? 0) / g, Math.max(.05, ke?.bendCurve ?? 1.6), .35 * Math.max(.05, ke?.bendDepth ?? 1)), G("uBlobLine", Math.max(0, ke?.borderWidth ?? 0) / g, $(ke?.borderAlpha ?? 0), +!!ke, $(ke?.borderShade ?? 1));
		let Ae = ke?.color ?? c.color;
		G("uBlobLook", Ae[0], Ae[1], Ae[2], Math.max(0, ke?.saturation ?? c.tune?.saturation ?? 1)), G("uBevel", Math.max(c.bevel, 2));
		let je = c.tune ?? {};
		G("uRim", .55 * c.strength * (je.rim ?? 1)), G("uCaustic", .08 * c.strength * (je.caustic ?? 1)), G("uInner", .1 * c.strength * (je.inner ?? 1)), G("uTopRefl", .3 * c.strength * (je.reflection ?? 1)), G("uTopBase", .02 * c.strength * (je.reflection ?? 1)), G("uRimWidth", Math.max(.05, je.rimWidth ?? 1)), G("uFresnel", .02 * (je.fresnel ?? 1));
		let Le = c.reflection ? $(c.reflection.height * Of.reach, Of.reachMin, Math.max(Of.reachMin, Of.reachMax)) : 0, Re = Math.max(.01, Of.depth) * Math.max(1, Math.min(c.hx, c.hy, Le || 1e400)) / g;
		G("uMirror", $(Of.line) * W, Of.band * W, Re, $(Of.dim)), G("uSoft", Math.max(0, Of.soft) * Le / g);
		let Be = Math.max(Of.near + Of.mid + Of.far, .001);
		G("uSeen", Of.near / Be, Of.mid / Be, Of.far / Be, Math.max(0, Of.gain)), G("uBounce", Math.max(0, Of.bounce), $(Of.tint) * U), G("uFall", Math.max(.05, Of.fall)), G("uUnder", Math.max(0, Of.under), Math.max(Of.under + .001, Of.underFull)), G("uBendCurve", Math.max(.05, je.bendCurve ?? 1.6)), G("uEdgeBand", .35 * Math.max(.05, je.bendDepth ?? 1)), G("uSaturation", Math.max(0, je.saturation ?? 1)), G("uFrostEdge", Math.max(.05, je.frostEdge ?? 1)), G("uShadow", c.shadow * c.strength), G("uShadowSoft", c.shadowSoftness), G("uShadowOffset", c.shadowOffset), G("uShadowFlush", +!!c.shadowFlush), G("uSurface", ...c.surface), G("uColor", ...c.color), G("uEdgeClear", c.edgeClear), G("uBorder", ...c.border ?? c.color);
		let Ve = c.outline && c.outline.alpha > 0 ? Math.max(0, c.outline.width) : 0;
		G("uBorderWidth", c.border ? (Math.max(0, c.borderWidth ?? 1) + Ve) / g : 0), G("uOutline", ...c.outline?.color ?? c.color, Ve ? $(c.outline.alpha) : 0), G("uOutlineWidth", Ve / g), G("uBorderAlpha", $(c.borderAlpha ?? 1));
		let { aim: He, mix: Ue } = Me(c);
		G("uLightDir", Math.cos(He), Math.sin(He)), G("uLightMix", Ue);
		let We = c.glow ?? Ee(n);
		G("uGlow", (We?.x ?? 0) / g, (We?.y ?? 0) / g, (We?.r ?? 0) / g, Math.max(0, We?.amount ?? 0)), G("uGlowHalo", We?.halo ? We.halo.around === "blob" && Oe ? 2 : 1 : 0, $(We?.halo?.amount ?? 0)), G("uGlowBlob", $(We?.blob ?? 1));
		let Ge = J.get(n), Ke = c.lightOf && c.lightOf !== n ? J.get(c.lightOf) : void 0;
		if (Ke) Ge = {
			...Ke,
			x: Ke.x + Ke.sx - Ke.bodyX - c.screenX,
			y: Ke.y + Ke.sy - c.screenY
		};
		else if (Nf.on && c.pointerLight !== !1) {
			if (!Ge) {
				let e = Y(n);
				Ge = {
					glow: {
						x: 0,
						v: 0
					},
					x: 0,
					y: 0,
					press: !1,
					key: !1,
					free: !!e && getComputedStyle(e).pointerEvents === "none",
					sx: 0,
					sy: 0,
					hx: 0,
					hy: 0,
					bodyX: 0,
					blob: null,
					onBlob: !1
				}, J.set(n, Ge);
			}
			Ge.sx = c.screenX + c.bodyX, Ge.sy = c.screenY, Ge.hx = c.hx, Ge.hy = c.hy, Ge.bodyX = c.bodyX, Ge.blob = Oe ? {
				x: Oe.x,
				y: Oe.y,
				hx: Oe.hx,
				hy: Oe.hy
			} : null;
			let e = Ge.press || he.id !== -1 && ve(n, Ge) && ye(n);
			e !== Ge.press && (ge = !0, e && (Ge.x = he.x - c.screenX, Ge.y = he.y - c.screenY, Ge.onBlob = _e(Ge) && (Math.abs(he.x - Ge.sx) > Ge.hx || Math.abs(he.y - Ge.sy) > Ge.hy))), Ge.press = e;
		}
		let Ye = Ge ? Ne(Ge, c) : null;
		Ye ? G("uLight", Ye[0] / g, Ye[1] / g, Ye[2] / g, Ye[3]) : G("uLight", 0, 0, 1, 0);
		let Ze = n.button === !0 && If.on ? ze.get(n) : void 0, Qe = Ze ? Math.min(4, Ze.length / Ie) : 0;
		G("uNearCount", Qe), Qe && G("uNearFade", Math.max(.01, If.lightFade));
		for (let e = 0; e < Qe; e++) {
			let t = Pe[e];
			for (let n = 0; n < t.length; n++) {
				let r = e * Ie + n * 4;
				G(t[n], Ze[r], Ze[r + 1], Ze[r + 2], Ze[r + 3]);
			}
			G(Fe[e], Ze[e * Ie + Ie - 2], Ze[e * Ie + Ie - 1]);
		}
		if (y && l.sent.length === ne.length && ne.every((e, t) => e === l.sent[t])) return;
		l.sent = ne.slice(), (e.width < p || e.height < h) && (e.width = Math.max(e.width, p), e.height = Math.max(e.height, h)), t.viewport(0, 0, p, h), t.activeTexture(t.TEXTURE0), D && O ? D.held = f(D.back, O.back.canvas, !0, L) : t.bindTexture(t.TEXTURE_2D, D?.back.tex ?? R.back), t.activeTexture(t.TEXTURE1), D && O?.front && k ? f(D.front, O.front.canvas, !1) : t.bindTexture(t.TEXTURE_2D, k && D?.front.tex || R.front), K && ce ? ([K.pic, K.was] = [K.was, K.pic], t.activeTexture(t.TEXTURE5), f(K.next, S.canvas, !0)) : K && (t.activeTexture(K.since ? t.TEXTURE5 : t.TEXTURE2), f(K.since ? K.next : K.pic, S.canvas, !0)), le?.since && (ue >= 1 ? P(le) : F(le, ue, p, h)), t.activeTexture(t.TEXTURE2), t.bindTexture(t.TEXTURE_2D, le?.pic.tex || R.back), oe();
		let $e = _ && !Oe?.material ? Math.max(0, _.blur ?? 0) * Math.min(1, Math.max(.05, je.frostEdge ?? 1)) * d : 0, et = $e >= B.sigma && 4 * c.hx * c.hy * d * d >= B.area ? Math.min(B.most, Math.floor($e / B.texel)) : 0, tt = et >= 2 ? Math.ceil(p / et) + 1 : 0, nt = et >= 2 ? Math.ceil(h / et) + 1 : 0;
		if (et >= 2 && te(tt, nt)) {
			let e = 1 / (et * H.w), n = 1 / (et * H.h);
			t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, R.front), t.bindFramebuffer(t.FRAMEBUFFER, H.fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, [t.COLOR_ATTACHMENT0]), t.viewport(0, 0, tt, nt), t.uniform4f(ee, 1, et, e, n), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), t.viewport(0, 0, p, h), t.bindTexture(t.TEXTURE_2D, H.tex), t.uniform4f(ee, 2, et, e, n), V = 2;
		} else V &&= (t.uniform4f(ee, 0, 1, 0, 0), 0);
		let rt = Xe(c, d, p, h, Qe, !!We?.halo);
		rt && (t.enable(t.SCISSOR_TEST), t.scissor(rt.x, h - rt.y - rt.h, rt.w, rt.h)), t.drawArrays(t.TRIANGLES, 0, 3), n.ctx.clearRect(0, 0, p, h), rt ? (t.disable(t.SCISSOR_TEST), n.ctx.drawImage(e, rt.x, e.height - h + rt.y, rt.w, rt.h, rt.x, rt.y, rt.w, rt.h)) : n.ctx.drawImage(e, 0, e.height - h, p, h, 0, 0, p, h), n.drawn?.();
	}, Qe = /* @__PURE__ */ new Set(), $e = (e) => {
		let t = !1;
		for (let n of [...Qe]) n(e) ? t = !0 : Qe.delete(n);
		return t;
	}, et = !1, tt = 0, nt = (e) => {
		let t = tt ? Math.min((e - tt) / 1e3, 1 / 30) : 1 / 60;
		tt = e, et = $e(t), et ? requestAnimationFrame(nt) : tt = 0;
	}, rt = () => {
		!et && Qe.size && (et = !0, requestAnimationFrame(nt));
	}, it = 0, at = 0, ot = (e) => {
		if (it = 0, le) return;
		let t = at ? Math.min((e - at) / 1e3, 1 / 30) : 1 / 60;
		at = e;
		let n = ce.matches, r = me.active && !n ? 1 : 0, i = me.mix;
		me.mix += (r - me.mix) * Math.min(1, t * 6), Math.abs(me.mix - r) < .002 && (me.mix = r);
		let a = me.moved || me.mix !== i;
		me.moved = !1;
		let o = me.mix !== r;
		I = L || o, $e(t) && (o = I = !0);
		let s = If.on;
		if (!s && ze.size) {
			for (let e of ze.keys()) e.near = void 0, e.dirty = !0;
			ze.clear();
		}
		let c = [], l = !1, u = !1, d = Ve;
		Ve = !1;
		for (let e of K) {
			let r = e.step(t, n), i = je(e, t, n), f = r || i, p = be(e, t, n), m = Te(e, t, n), h = p || m;
			(f || h) && (o = I = !0);
			let g = s && e.button === !0;
			g && e.visible !== Be.has(e) && (d = !0);
			let _ = E.delete(e);
			if (!e.visible) continue;
			let v = e.repaint === !0;
			if (e.around === "changed") {
				let t = w.get(e);
				t && l ? u = !0 : (e.around = void 0, t && (l = _ = t.due = !0));
			}
			if (f || h || e.dirty || v || a || _) {
				let t = !(f || h || e.dirty || v || a), n = e.dirty;
				e.dirty = !1, e.repaint = !1;
				let r = !(f || h || n || v);
				g ? c.push({
					v: e,
					refresh: n,
					repaint: f || n || v,
					kept: t,
					lightOnly: r
				}) : Ze(e, n, f || n || v, void 0, t, r);
			}
		}
		if (s && (c.length || d)) {
			let e = /* @__PURE__ */ new Map();
			for (let t of c) e.set(t.v, t.v.lens(t.refresh));
			let { changed: t, regrouped: n } = Ge(e);
			for (let r of c) Ze(r.v, r.refresh, r.repaint || n.has(r.v), e.get(r.v), r.kept, r.lightOnly && !t.has(r.v) && !n.has(r.v));
			for (let r of t) r.visible && !c.some((e) => e.v === r) && Ze(r, !1, n.has(r), e.get(r));
		}
		if (ge && (o = !0), ge = !1, o) for (let e of C) e.busy = !0;
		if (C.length = 0, L = o, o) st();
		else {
			it || (at = 0);
			let e = !1;
			for (let [t, n] of w) n.busy && (n.busy = !1, n.due = !0, n.at = 0, t.repaint = !0, e = !0);
			e && st();
		}
		(E.size || u) && st();
	}, st = () => {
		!it && !le && (it = requestAnimationFrame(ot));
	}, ct = () => {
		for (let e of K) e.dirty = !0;
		st();
	}, lt = {
		at: 0,
		timer: 0,
		boxes: /* @__PURE__ */ new Set(),
		beside: /* @__PURE__ */ new Set()
	}, ut = () => {
		let e = 120 - (performance.now() - lt.at);
		if (e > 1) {
			lt.timer = window.setTimeout(ut, e);
			return;
		}
		lt.timer = 0, lt.boxes.clear();
		let t = !1;
		for (let e of lt.beside) K.has(e) && (e.around = "changed", t = !0);
		lt.beside.clear(), t && st();
	};
	window.addEventListener("scroll", (e) => {
		let t = e.target instanceof Element ? e.target : null;
		if (t && w.size) {
			if (!lt.boxes.has(t)) {
				lt.boxes.add(t);
				let e;
				for (let [n, r] of w) {
					if (!n.visible || !r.w || lt.beside.has(n) || t.contains(n.canvas)) continue;
					e ??= t.getBoundingClientRect();
					let i = n.canvas.getBoundingClientRect();
					e.right > i.left - r.reach && e.left < i.right + r.reach && e.bottom > i.top - r.reach && e.top < i.bottom + r.reach && (lt.beside.add(n), n.around = "moving");
				}
			}
			lt.at = e.timeStamp, lt.timer ||= window.setTimeout(ut, 120);
		}
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointermove", (e) => {
		e.pointerType === "mouse" && (me.x = e.clientX, me.y = e.clientY, me.active = !0, me.moved = !0, st());
	}, { passive: !0 }), document.documentElement.addEventListener("pointerleave", () => {
		me.active = !1, me.moved = !0, st();
	}), window.addEventListener("pointerdown", (e) => {
		if (!Ff.on || e.button !== 0 || ce.matches || !(e.target instanceof Node) || zf.has(e)) return;
		let t = null, n = null;
		for (let r of K) {
			let i = Y(r);
			if (r.pull === !0 && i && i.contains(e.target) && !i.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (De.get(r)?.by) return;
				(!n || n.contains(i)) && (t = r, n = i);
			}
		}
		if (!t || !n) return;
		let r = Oe(t);
		if (!r.moved) {
			let e = getComputedStyle(n).translate;
			r.own = !e || e === "none" ? null : e.split(" ");
		}
		let i = ke(n, r);
		r.by = {
			id: e.pointerId,
			x: e.clientX,
			y: e.clientY,
			nowX: e.clientX,
			nowY: e.clientY,
			cx: i.x,
			cy: i.y,
			lastX: i.x,
			lastY: i.y,
			size: Math.max(n.offsetWidth, n.offsetHeight)
		}, r.driftX = r.driftY = 0, t.held = !0, st();
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointermove", (e) => {
		for (let t of De.values()) t.by?.id === e.pointerId && (t.by.nowX = e.clientX, t.by.nowY = e.clientY, st());
	}, {
		passive: !0,
		capture: !0
	});
	let dt = (e) => {
		for (let [t, n] of De) n.by?.id === e.pointerId && (Ae(t, n), st());
	};
	window.addEventListener("pointerup", dt, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", dt, {
		passive: !0,
		capture: !0
	});
	let ft = () => {
		me.moved = !0, st();
	};
	window.addEventListener("pointermove", (e) => {
		Nf.on && e.pointerId === he.id && (he.x = e.clientX, he.y = e.clientY, he.over = e.target, ft());
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		Nf.on && e.button === 0 && !zf.has(e) && (he.x = e.clientX, he.y = e.clientY, he.over = e.target, he.id = e.pointerId, ft());
	}, {
		passive: !0,
		capture: !0
	});
	let pt = (e) => {
		if (e.pointerId === he.id) {
			he.id = -1;
			for (let e of J.values()) e.press = !1;
			ft();
		}
	};
	window.addEventListener("pointerup", pt, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", pt, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		if (e.button !== 0 || zf.has(e) || !(e.target instanceof Node)) return;
		let t = e.target instanceof Element ? e.target.closest(xe) : null, n = t && !t.matches("[data-disabled], [aria-disabled=\"true\"]") ? t : null, r = null, i = null;
		for (let t of K) {
			let a = Y(t);
			a && !a.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]") && ((t.button === !0 ? !(t.pressArea ?? a).contains(e.target) : !n || t.choices === !1 || !t.visible || !a.contains(n)) || (!i || i.contains(a)) && (r = t, i = a));
		}
		let a = r && we(r, e.clientX, e.clientY, r.button === !0 ? void 0 : n ?? void 0);
		a && (a.by = e.pointerId);
	}, {
		passive: !0,
		capture: !0
	});
	let mt = (e) => {
		for (let t of Se.values()) t.by === e.pointerId && (t.by = -1, st());
	};
	window.addEventListener("pointerup", mt, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", mt, {
		passive: !0,
		capture: !0
	});
	let ht = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && e.repeat) return;
		if (!t) {
			for (let e of Se.values()) e.key = !1;
			return st();
		}
		let n = document.activeElement;
		if (!n) return;
		let r = n.closest(xe), i = r && !r.matches("[data-disabled], [aria-disabled=\"true\"]") ? r : null, a = null, o = null;
		for (let e of K) {
			let t = Y(e);
			if (t && !t.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (e.button === !0) {
					if (!n.contains(e.canvas)) continue;
					let t = we(e);
					t && (t.key = !0);
				} else i && e.choices !== !1 && e.visible && t.contains(i) && (!o || o.contains(t)) && (a = e, o = t);
			}
		}
		if (a && i) {
			let e = i.getBoundingClientRect(), t = we(a, e.left + e.width / 2, e.top + e.height / 2, i);
			t && (t.key = !0);
		}
		st();
	};
	window.addEventListener("keydown", ht, !0), window.addEventListener("keyup", ht, !0), window.addEventListener("focusout", () => {
		for (let e of Se.values()) e.key = !1;
		st();
	}, !0);
	let gt = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && (!Nf.on || e.repeat)) return;
		let n = document.activeElement;
		for (let [e, r] of J) {
			let i = t && !r.free && !!n && n.contains(e.canvas);
			i && !r.key && !r.press && (r.x = r.bodyX, r.y = 0), r.key = i;
		}
		st();
	};
	return window.addEventListener("keydown", gt, !0), window.addEventListener("keyup", gt, !0), window.addEventListener("focusout", () => {
		for (let e of J.values()) e.key = !1;
		st();
	}, !0), new MutationObserver(ct).observe(document.documentElement, {
		attributes: !0,
		attributeFilter: [
			"class",
			"data-theme",
			"style"
		]
	}), new MutationObserver(ct).observe(document.body, {
		attributes: !0,
		attributeFilter: ["data-theme"],
		subtree: !0
	}), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ct), window.addEventListener("resize", ct, { passive: !0 }), e.addEventListener("webglcontextlost", () => {
		le = !0;
		for (let e of K) e.lost(), e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height);
		for (let [e, t] of De) {
			let n = Y(e);
			e.held = !1, n && t.moved && (n.style.translate = ""), n && t.scaled && (n.style.scale = "");
		}
		De.clear(), rt(), rp = void 0;
	}), {
		add: (e) => {
			K.add(e), Ve = !0, st();
		},
		remove: (e) => {
			K.delete(e), J.delete(e), Se.delete(e), e.button === !0 && (Ve = !0, st()), ze.delete(e), Be.delete(e), e.near = void 0;
			let n = De.get(e);
			if (n) {
				De.delete(e), e.held = !1;
				let t = Y(e);
				t && n.moved && (t.style.translate = ""), t && n.scaled && (t.style.scale = "");
			}
			let r = w.get(e);
			r && (w.delete(e), E.delete(e), clearTimeout(r.timer), t.deleteTexture(r.pic.tex), t.deleteTexture(r.was.tex), t.deleteTexture(r.next.tex));
			let i = x.get(e);
			i && (x.delete(e), t.deleteTexture(i.back.tex), t.deleteTexture(i.front.tex));
		},
		wake: st,
		light: (e, t) => {
			e.button === !0 || t?.press ? we(e, void 0, void 0, void 0, t?.on, t?.press === !0 && e.button !== !0, t?.brief) : we(e, void 0, void 0, t?.on ?? Y(e) ?? void 0, void 0, !1, t?.brief);
		},
		lit: (e) => (Se.get(e)?.glow.x ?? 0) > .004 || (J.get(e)?.glow.x ?? 0) > .004,
		drive: (e) => (Qe.add(e), le ? rt() : st(), () => void Qe.delete(e)),
		resolveColor: pe
	};
}
var rp;
function ip() {
	return typeof window > "u" ? null : (rp === void 0 && (rp = np()), rp);
}
// ui/src/components/liquid-glass/glass-layer.tsx
var ap = 1.08, op = 1.04, sp = .08, cp = /* @__PURE__ */ new WeakMap(), lp = .16, up = .15, dp = {
	x: 24,
	y: 20
}, fp = {
	amount: .5,
	in: 30,
	out: 5,
	even: 4,
	back: 12
}, pp = {
	after: 120,
	apart: 50
}, mp = 0, hp = 0;
function gp(e, t) {
	let n = () => {
		let r = Math.max(mp, hp + pp.after) - performance.now();
		if (r > 0) return e(window.setTimeout(n, r));
		mp = performance.now() + pp.apart, e(0), t();
	};
	e(window.setTimeout(n, pp.after));
}
var _p = 24, vp = 128, yp = `
${Uf}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;
function bp(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => bp(e, t[n]));
	if (!(0, k.isValidElement)(e) || !(0, k.isValidElement)(t) || e.type !== t.type || e.key !== t.key) return !1;
	let n = e.props, r = t.props;
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) {
		let t = n[e], i = r[e];
		if (e === "children") {
			if (!bp(t, i)) return !1;
		} else if ((e === "icon" || (typeof t != "object" || !t) && typeof t != "function" || (typeof i != "object" || !i) && typeof i != "function") && !Object.is(t, i) && (typeof t != "function" || typeof i != "function")) return !1;
	}
	return !0;
}
function xp({ children: e }) {
	let [t, n] = (0, k.useState)({
		look: e,
		turn: 0
	}), r = Array.isArray(e);
	if (!r && !bp(t.look, e) && n({
		look: e,
		turn: t.turn + 1
	}), r) return /* @__PURE__ */ (0, X.jsx)(X.Fragment, { children: e.map((e, t) => /* @__PURE__ */ (0, X.jsx)(xp, { children: e }, t)) });
	if (t.turn === 0 || e == null || typeof e == "boolean") return /* @__PURE__ */ (0, X.jsx)(X.Fragment, { children: e });
	if (typeof e == "string" || typeof e == "number") {
		let n = String(e);
		return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)("span", {
			"aria-hidden": !0,
			children: Array.from(n, (e, t) => /* @__PURE__ */ (0, X.jsx)("span", {
				"data-glass-letter": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		}, t.turn), /* @__PURE__ */ (0, X.jsx)("span", {
			className: "sr-only",
			children: n
		})] });
	}
	return /* @__PURE__ */ (0, X.jsx)("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children: e
	}, t.turn);
}
var Sp = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none";
function Cp({ word: e, shown: t, keep: n = !1, children: r }) {
	let i = (0, k.useRef)(null), a = (0, k.useRef)(null), [o, s] = (0, k.useState)();
	if ((0, k.useLayoutEffect)(() => {
		let e = i.current, t = a.current;
		if (!e) return;
		let n = () => {
			let n = parseFloat(getComputedStyle(e).width), r = t ? parseFloat(getComputedStyle(t).width) : 0;
			n > 0 && (r > 0 || !t) && s((e) => e && e.word === n && e.icon === r ? e : {
				word: n,
				icon: r
			});
		};
		n();
		let r = new ResizeObserver(n);
		return r.observe(e), t && r.observe(t), () => r.disconnect();
	}, [n]), n) {
		let n = `max(var(--glass-open, 0), ${+!!t})`;
		return /* @__PURE__ */ (0, X.jsxs)("span", {
			className: "inline-flex items-center",
			children: [r, /* @__PURE__ */ (0, X.jsx)("span", {
				"aria-hidden": !t,
				className: `block overflow-hidden [interpolate-size:numeric-only] transition-[width,opacity] ${Sp}`,
				style: o ? {
					width: `calc(${o.word}px * ${n})`,
					opacity: n
				} : {
					maxWidth: `calc(999px * ${n})`,
					opacity: n
				},
				children: /* @__PURE__ */ (0, X.jsx)("span", {
					ref: i,
					className: "block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap",
					children: e
				})
			})]
		});
	}
	let c = o || t ? "" : "w-0", l = `col-start-1 row-start-1 transition-opacity ${Sp}`;
	return /* @__PURE__ */ (0, X.jsxs)("span", {
		className: `relative grid items-center overflow-hidden [interpolate-size:numeric-only] transition-[width] ${Sp}`,
		style: { width: o && (t ? o.word : o.icon) },
		children: [/* @__PURE__ */ (0, X.jsx)("span", {
			"aria-hidden": !t,
			className: `block ${l} ${c}`,
			style: { opacity: +!!t },
			children: /* @__PURE__ */ (0, X.jsx)("span", {
				ref: i,
				className: "block w-max whitespace-nowrap",
				children: e
			})
		}), /* @__PURE__ */ (0, X.jsx)("span", {
			ref: a,
			"aria-hidden": t,
			className: `flex w-max items-center justify-self-start ${l}`,
			style: { opacity: +!t },
			children: r
		})]
	});
}
var wp = /* @__PURE__ */ new WeakSet();
function Tp(e) {
	let t = ip();
	if (!t || wp.has(e)) return;
	wp.add(e);
	let n = /* @__PURE__ */ new Map(), r = 0;
	t.drive((t) => {
		let i = !1, a = e.querySelectorAll("[data-glass-host]");
		for (let t of e.matches("[data-glass-host]") ? [e, ...a] : a) {
			let e = t.getBoundingClientRect(), r = `${e.left.toFixed(2)}|${e.top.toFixed(2)}|${e.width.toFixed(2)}|${e.height.toFixed(2)}`;
			r !== n.get(t) && (n.set(t, r), t.dispatchEvent(new Event("glass-measure")), i = !0);
		}
		return r = i ? 0 : r + t, r < .25 && e.isConnected ? !0 : (wp.delete(e), !1);
	});
}
function Ep() {
	return /* @__PURE__ */ (0, X.jsx)("style", {
		href: "liquid-glass",
		precedence: "default",
		children: yp
	});
}
function Dp({ material: e = "clear", droplet: t = "none", tint: n = .6, blur: r = 0, backdrop: i, live: a = !1, slack: o = 0, except: s, trigger: c, disabled: l = !1, swell: u = !0, pulse: d, pulseHold: f, pull: p = !0, restHeight: m, optics: h }) {
	let g = (0, k.useRef)(null), _ = (0, k.useRef)(t);
	_.current = t;
	let v = Math.max(0, typeof o == "number" ? o : o.x ?? 0), y = Math.max(0, typeof o == "number" ? o : o.y ?? 0), b = typeof o == "object" && !!o.fixedWidth, x = (0, k.useRef)({
		tint: n,
		blur: r,
		optics: h,
		restHeight: m
	});
	x.current = {
		tint: n,
		blur: r,
		optics: h,
		restHeight: m
	};
	let S = (0, k.useRef)(null);
	(0, k.useEffect)(() => S.current?.(), [
		t,
		n,
		r,
		h,
		m
	]);
	let C = (0, k.useRef)(null), w = (0, k.useRef)(f);
	w.current = f;
	let T = (0, k.useRef)(null), E = (0, k.useRef)(t);
	(0, k.useEffect)(() => {
		let e = E.current;
		E.current = t, e !== t && e !== "none" && t !== "none" && T.current?.();
	}, [t]);
	let D = (0, k.useRef)(d);
	return (0, k.useEffect)(() => {
		Object.is(D.current, d) || (D.current = d, C.current?.());
	}, [d]), (0, k.useEffect)(() => {
		let t = g.current, n = t?.parentElement, r = t?.getContext("2d"), o = l ? null : ip();
		if (!t || !n || !r || !o) return;
		let d = e === "clear", f = 0, m = 0, h = !1, E = null, D = null, O = [
			1,
			1,
			1
		], k = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]], A = null, j = 1, M = null, N = !1, P = 1, F = !1, I = !1, L = !1, R = !1, z = !1, B = {
			canvas: document.createElement("canvas"),
			ctx: null,
			key: "",
			at: 0,
			stale: !0,
			fill: "",
			size: "",
			lx: 0,
			ly: 0,
			sx: 0,
			sy: 0,
			pinned: [],
			painted: [],
			pins: [],
			rigid: !1,
			ex: 0,
			ey: 0,
			a: 1,
			d: 1,
			e: 0,
			f: 0,
			box: {
				left: 0,
				top: 0,
				right: 0,
				bottom: 0
			},
			read: "",
			scrolled: !1,
			timer: 0,
			near: void 0
		}, ee = {
			x: 0,
			v: 0
		}, V = {
			x: 0,
			v: 0
		}, H = {
			x: 0,
			v: 0
		}, te = {
			x: 1,
			v: 0
		}, U = {
			x: 0,
			v: 0
		}, W = [], ne = [], re = (e, t, n, r) => {
			let i = `${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;
			if (ne[e] === i) return;
			ne[e] = i;
			let a = W[e].el.style;
			a.setProperty("--glass-drop-x", `${t.toFixed(1)}px`), a.setProperty("--glass-drop-size", n.toFixed(3)), a.setProperty("--glass-drop-out", r.toFixed(3));
		}, ie = 0, G = 0, ae = 0, oe = 0, se = [], K = 0, ce = 0, le = 0, ue = !1, de = () => {
			ue = !1, R ? (V.v += dp.x, H.v += dp.y) : le = lp;
		}, fe = 0, q = 0, pe = "", me = "", he = "", J = (e) => {
			pe !== e && (pe = e, e ? n.style.setProperty("--glass-bend", e) : n.style.removeProperty("--glass-bend"));
		}, ge = () => 1 + 12 / Math.max(f, 1), Y = {
			canvas: t,
			ctx: r,
			dirty: !0,
			visible: !1,
			button: u,
			pull: p && u,
			grow: 1,
			step: (e, t) => {
				if (t) {
					ee.x = V.x = H.x = ee.v = V.v = H.v = 0, U.x = h && _.current === "apart" ? 1 : 0, U.v = 0;
					for (let e of se) e.x = U.x, e.v = 0;
					return K = +!U.x, q = +!!R, ce = le = fe = 0, ue = !1, J(""), te.x = 1, Y.grow = 1, P !== 1 && (Y.dirty = !0), P = 1, !1;
				}
				let n = ce > 0;
				ce = Math.max(0, ce - e);
				let r = le > 0;
				le = Math.max(0, le - e);
				let i = R || n || r ? 1 : 0, o = L || u && Y.held === !0 || n, s = o ? Math.min(ap, ge()) : i ? Math.min(op, ge()) : 1, c = Ef(ee, +!!o, Pf.press, e), l = Ef(V, i, Pf.hoverX, e), p = Ef(H, i, Pf.hoverY, e), g = Ef(te, s, Pf.press, e), v = _.current === "apart" && Y.visible && !L, y = W.length > 0, b = h ? Ef(U, +!!v, y ? v ? Pf.budBody : Pf.budIn : v ? Pf.dropletOut : Pf.dropletIn, e) : !1;
				oe = y && v ? oe + e : 0;
				for (let t = 0; t < W.length; t++) {
					let n = v && oe >= Rf.wait + (t ? Rf.lead + (t - 1) * Rf.stagger : 0);
					(Ef(se[t] ??= {
						x: 0,
						v: 0
					}, +!!n, n ? Pf.budOut : Pf.budIn, e) || v && !n) && (b = !0);
				}
				K = $(K + (v ? -1 : 1) * e * 12), ue && (v || U.x < up) && de(), fe = $(fe + (+!!n - fe) * Math.min(1, e * (n ? fp.in : fp.out))), !n && fe < .004 && (fe = 0), q = $(q + (i - q) * Math.min(1, e * (i > q ? fp.even : fp.back)));
				let x = fe * fp.amount * 2 * sp;
				J(fe ? `${(1 + x * (V.x - q) * m / Math.max(f, 1)).toFixed(4)} ${(1 + x * (H.x - q)).toFixed(4)}` : ""), Y.grow = te.x;
				let S = 1 - P > .004;
				return P = S ? P + (1 - P) * Math.min(1, e * 14) : 1, c || l || p || g || b || n || r || ue || fe > 0 || S || d && a && Y.visible;
			},
			lens: (e) => {
				if (e) {
					f = n.offsetWidth, m = n.offsetHeight;
					let e = getComputedStyle(n), t = (e) => e.endsWith("%") ? Math.min(f, m) * parseFloat(e) / 100 : parseFloat(e) || 0, r = t(e.borderTopLeftRadius);
					E = r >= Math.min(f, m) / 2 - .5 ? null : r;
					let i = [
						r,
						t(e.borderTopRightRadius),
						t(e.borderBottomRightRadius),
						t(e.borderBottomLeftRadius)
					];
					D = E !== null && i.some((e) => Math.abs(e - r) > .01) ? i : null;
					let a = h, s = _.current === "none" ? [] : [...n.children].filter((e) => e.hasAttribute("data-glass-drop"));
					h = s.length > 0;
					let c = s.length === 1 ? s[0].dataset.glassDrop : "", l = c === "above" || c === "beside";
					W = s.length > 1 || l ? s.map((e) => ({
						x: e.offsetLeft + n.clientLeft + e.offsetWidth / 2 - f / 2,
						y: e.offsetTop + n.clientTop + e.offsetHeight / 2 - m / 2,
						r: e.offsetWidth / 2,
						el: e
					})).sort((e, t) => e.x - t.x).slice(0, 4) : [], ne.length = 0, ie = W.length > 1 ? Math.max(0, f / 2 - (W[0].x - W[0].r - Math.max(0, W[1].x - W[1].r - W[0].x - W[0].r))) : 0, G = c === "above" ? Math.max(0, -m / 2 - (W[0].y - W[0].r)) : 0, ae = c === "beside" ? W[0].x < 0 ? -Math.max(0, -f / 2 - (W[0].x - W[0].r)) : Math.max(0, W[0].x + W[0].r - f / 2) : 0, h !== a && o.wake();
					let u = o.resolveColor(Zf(n.parentElement));
					if (O = [
						u[0],
						u[1],
						u[2]
					], d) {
						let e = x.current.optics, t = .2126 * O[0] + .7152 * O[1] + .0722 * O[2], r = e?.tintColor || getComputedStyle(n).getPropertyValue("--glass-tint").trim() || (t > .5 ? "" : e?.dark?.tintColor ?? ""), i = r ? o.resolveColor(r) : null, a = i ? [
							i[0],
							i[1],
							i[2]
						] : t > .5 ? [
							1,
							1,
							1
						] : [
							0,
							0,
							0
						], s = .2126 * a[0] + .7152 * a[1] + .0722 * a[2] > .5 ? "light" : "dark";
						n.dataset.glassTone !== s && (n.dataset.glassTone = s), N = s === "dark", k = [a, a];
						let c = N ? {
							...e,
							...e?.dark
						} : e, l = c?.borderColor && (c.borderAlpha ?? 0) > 0 ? o.resolveColor(c.borderColor) : null;
						A = l ? [[
							l[0],
							l[1],
							l[2]
						], [
							l[0],
							l[1],
							l[2]
						]] : null, j = l ? $((c?.borderAlpha ?? 0) * l[3]) : 1;
						let u = (c?.outlineAlpha ?? 0) > 0 ? o.resolveColor(c?.outlineColor || "#000000") : null;
						M = u ? {
							color: [
								u[0],
								u[1],
								u[2]
							],
							alpha: $((c?.outlineAlpha ?? 0) * u[3])
						} : null, P = 1, I = !0;
					} else {
						let e = "glassReady" in n.dataset, t = n.style.transition;
						n.style.transition = "none", e && delete n.dataset.glassReady;
						let r = getComputedStyle(n), i = o.resolveColor(r.backgroundColor), a = r.borderTopStyle === "solid" && parseFloat(r.borderTopWidth) || 0, s = o.resolveColor(r.borderTopColor), c = r.backgroundImage !== "none" || r.borderTopStyle !== "solid" && r.borderTopStyle !== "none";
						e && (n.dataset.glassReady = "", getComputedStyle(n).backgroundColor), n.style.transition = t;
						let l = Jf(O, [
							i[0],
							i[1],
							i[2]
						], i[3]), u = a > 0 && s[3] > .02 ? Jf(l, [
							s[0],
							s[1],
							s[2]
						], s[3]) : null;
						F = c || i[3] < .02 && !u;
						let d = I ? Jf(k[0], k[1], P) : l, f = I && A ? Jf(A[0], A[1], P) : u ?? l, p = I && (d.some((e, t) => Math.abs(e - l[t]) > .004) || !!A != !!u);
						k = [d, l], A = u ? [f, u] : null, P = +!p, I = !0, p && o.wake();
					}
				}
				if (f < 2 || m < 2) return null;
				if (F) return z && (z = !1, delete n.dataset.glassReady), null;
				let r = $(ee.x, -.12, 1.15), c = Math.max(.5, te.x), l = Q(1, Math.min(ap, ge()), r) / c, p = m * sp / c, g = W.length > 0, S = h ? $(U.x, 0, g ? 1.2 : 1.06) : 0, C = g ? ie * S : m * 1.25 * S, w = G * (1 - S), T = Math.abs(ae) * (1 - S), L = Math.sign(ae), R = Math.max(1, x.current.restHeight ?? m), oe = m / 2 * l + p * H.x, ce = (f / 2 - m / 2) * l + p * Q(V.x - H.x, V.x * .5, qf(0, .15, S)), le = g ? Math.ceil((W[W.length - 1].x - (f / 2 - ie)) * Rf.overshoot) + 2 : 0, ue = Math.max(f / 2 * l + p * V.x, !g && S > .001 ? ce + oe : 0), de = Y.pulled?.sx ?? 1, fe = Y.pulled?.sy ?? 1, q = de === 1 && fe === 1 ? 0 : Math.max(f, m) <= Ff.smallUntil ? Ff.smallStretchMax : Ff.stretchMax, pe = u ? Math.ceil(Lf(m) / 4) + 3 : 0, J = x.current.optics, _e = (J?.shadow ?? 1) > 0, ye = (u ? 34 : 20.4) * Math.max(.05, J?.shadowSoftness ?? 1) * 1.5, be = ((u ? 22 : 11) * Math.max(0, J?.shadowOffset ?? 1) * 1.6 + ye) / 120, xe = _e && (J?.shadowSoftness ?? 1) > 1 ? Math.ceil(R * ye / 120) + 8 : 0, Se = J?.bendMode === "bezel" ? J.bendDepth === void 0 ? Math.min(.3 * Math.min(f, m), 36) : $(J.bendDepth) * Math.min(f, m) / 2 : 0, Ce = Se > 0 ? {
					depth: Se,
					bend: (J?.refraction ?? 2) * .5 * Se,
					zoom: J?.zoom,
					split: .2 * Math.max(0, J?.dispersion ?? .6),
					shine: J?.rimShine
				} : void 0, we = Ce && Ce.bend < 0 ? Math.ceil(-Ce.bend) + 2 : 0, Te = (e) => Math.max(8, Math.ceil(ue * (1 + e) - f / 2 + 2), pe, le, xe, we, ae ? Math.ceil(Math.abs(ae)) + 10 : 0), Ee = (e) => Math.max(10, Math.ceil(oe * (1 + e) - m / 2 + 2), pe, Math.ceil(xe / 3), we, G ? Math.ceil(G) + 10 : 0), De = Te(q), Oe = Ee(q), ke = Math.max(_e ? Math.round(R * Math.max(.8, be + .08) + 4) + (xe ? 8 : 0) : Oe, we), Ae = Oe + (v > 0 || y > 0 ? (_p - (Math.ceil(m) + Oe + ke) % _p) % _p : 0), je = q ? {
					x: De - Te(0),
					top: Oe - Ee(0)
				} : void 0, Me = v > 0 && !b ? (vp - (Math.ceil(f) + 2 * De) % vp) % vp : 0, Ne = `${De + f / 2}px ${Ae + m / 2}px`, Pe = de === 1 && fe === 1 ? "" : `${(1 / de).toFixed(6)} ${(1 / fe).toFixed(6)}`;
				(Pe !== me || Pe && Ne !== he) && (t.style.transformOrigin = he = Ne, t.style.scale = me = Pe);
				let Fe = n.getBoundingClientRect(), Ie = $(ee.x), Le = R / 120, Re = Q(50.4, 62, Ie), ze = E === null ? 999 : E * (oe / (m / 2)), Be = D ? D.map((e) => e * (oe / (m / 2))) : void 0, { tint: Ve, blur: He, optics: Ue } = x.current, We = Math.max($(Ue?.light ?? 1, 0, 3), 1e-4), Ge = m * .34 * fe * qf(0, .15, S) * (1 - qf(.8, 1, S)), Ke = Math.hypot(oe * fe, C * l * de / 2) - oe * fe, qe = g ? W.flatMap((e, t) => {
					let n = Math.min(se[t]?.x ?? 0, 1 + Rf.overshoot), r = Q(Rf.seed, 1, qf(0, Math.min(1, Rf.grown + t * Rf.grownStep), n)), i = Q(Q(W[0].x, e.x, $(Rf.from)), e.x, n);
					if (re(t, i - e.x, r, $(n)), n <= .001) return [];
					let a = R * Rf.softness * qf(0, .15, n) * (1 - qf(.8, 1, n));
					return [{
						x: i,
						y: e.y + w / 2,
						r: e.r * r,
						k: a * (1 - .6 * K)
					}];
				}) : void 0;
				return {
					left: -De - n.clientLeft,
					top: -Ae - n.clientTop,
					width: f + 2 * De + Me,
					height: m + Ae + ke,
					room: je,
					unit: Le,
					cx: De + f / 2,
					cy: Ae + m / 2 - w / 2,
					hx: ((f / 2 - C / 2) * l + p * V.x) * de + T / 2,
					hy: oe * fe + w / 2,
					radius: ze,
					corners: Be,
					bodyX: -C / 2 * l * de + L * T / 2,
					droplets: qe,
					droplet: !g && S > .001 ? {
						x: ce * de,
						r: oe * fe,
						k: Q(Ge, Math.min(Ge, 4 * Ke), K)
					} : void 0,
					bevel: (E === null ? Re : Math.min(Re, ze / Le * 1.2)) * Math.max(.05, Ue?.bevel ?? 1),
					band: E === null || h ? void 0 : Re * .35 * Math.max(.05, Ue?.bendDepth ?? 1),
					shadow: .12 * Q(.55, 1, Ie) * Math.max(0, Ue?.shadow ?? 1) / We,
					shadowSoftness: 34 * Q(.6, 1, Ie) * Math.max(.05, Ue?.shadowSoftness ?? 1),
					shadowOffset: 22 * Q(.5, 1, Ie) * Math.max(0, Ue?.shadowOffset ?? 1),
					shadowFlush: Ue?.shadowFlush,
					strength: We,
					tune: Ue && {
						rim: Ue.rim,
						rimWidth: Ue.rimWidth,
						fresnel: Ue.fresnel,
						inner: Ue.inner,
						reflection: Ue.reflection,
						caustic: Ue.caustic,
						mirror: Ue.mirror,
						bendCurve: Ue.bendCurve,
						bendDepth: Ue.bendDepth,
						saturation: Ue.saturation,
						frostEdge: Ue.frostEdge
					},
					color: Jf(k[0], k[1], P),
					border: A ? Jf(A[0], A[1], P) : void 0,
					borderAlpha: d ? j : void 0,
					borderWidth: d ? Ue?.borderWidth : void 0,
					outline: d && M ? {
						...M,
						width: Math.max(0, Ue?.outlineWidth ?? 1)
					} : void 0,
					surface: O,
					edgeClear: .2,
					cursorLight: Ue?.cursorLight ?? !0,
					pointerLight: !0,
					reflection: d ? {
						height: R,
						live: a,
						paint: (e, t) => {
							let r = n.getBoundingClientRect(), a = {
								left: r.left + (r.width - f) / 2 - De,
								top: r.top + (r.height - m) / 2 - Ae,
								width: f + 2 * De + Me,
								height: m + Ae + ke
							};
							Tf(e, (i ? n.closest(i) : null) ?? document.body, a, t, {
								skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!s && e.matches(s),
								onStale: ve
							});
						}
					} : void 0,
					refraction: d ? {
						paint: (e) => {
							e.translate(De, Ae);
							let t = Yf(O), r = t !== B.fill;
							B.fill = t, e.fillStyle = t, e.fillRect(-De, -Ae, f + 2 * De + Me, m + Ae + ke);
							let c = (i ? n.closest(i) : null) ?? document.body, l = n.getBoundingClientRect(), u = l.left + (l.width - f) / 2, d = l.top + (l.height - m) / 2, p = e.canvas, h = `${p.width}:${p.height}:${Math.round(u * 2)}:${Math.round(d * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, g = performance.now();
							B.ctx ||= B.canvas.getContext("2d");
							let _ = {
								left: u - De,
								top: d - Ae,
								right: u + f + De,
								bottom: d + m + ke
							}, b = u - B.lx + scrollX - B.sx, x = d - B.ly + scrollY - B.sy, S = B.pinned.filter((e) => {
								let t = e.getBoundingClientRect();
								return t.width > 0 && t.height > 0 && t.right > _.left && t.left < _.right && t.bottom > _.top && t.top < _.bottom;
							}), C = scrollX === B.sx && scrollY === B.sy ? S.every((e) => B.painted.includes(e)) : B.rigid && !S.length && !B.pins.some((e) => e.right > b - De && e.left < b + f + De && e.bottom > x - Ae && e.top < x + m + ke), w = !a && C && B.size === `${p.width}:${p.height}` && Math.abs(b) < .05 && Math.abs(x) < .05, T = e.getTransform(), E = h !== B.key, D = !a && B.ex + B.ey > 0 && C && T.a === B.a && T.d === B.d && b - De > B.box.left - .05 && x - Ae > B.box.top - .05 && b + f + De < B.box.right + .05 && x + m + ke < B.box.bottom + .05, k = B.scrolled;
							B.scrolled = !1, B.near !== Y.near && (B.near = Y.near, B.stale = !0);
							let A = g - B.at > (a ? 12 : 120), j = w && k, M = !!B.ctx && (B.stale || (D ? r : E && !w || A && !j));
							if (clearTimeout(B.timer), B.timer = 0, B.ctx && M) {
								B.stale = !1, B.key = h, B.at = g, B.size = `${p.width}:${p.height}`, B.lx = u, B.ly = d, B.sx = scrollX, B.sy = scrollY;
								let e = a ? 0 : v, t = a ? 0 : y, r = Math.round(e * T.a), i = Math.round(t * T.d);
								B.ex = r, B.ey = i, B.a = T.a, B.d = T.d, B.e = T.e, B.f = T.f, B.box = {
									left: -De - e,
									top: -Ae - t,
									right: f + De + e,
									bottom: m + ke + t
								};
								let l = {
									left: _.left - e,
									top: _.top - t,
									right: _.right + e,
									bottom: _.bottom + t
								};
								(B.canvas.width !== p.width + 2 * r || B.canvas.height !== p.height + 2 * i) && (B.canvas.width = p.width + 2 * r, B.canvas.height = p.height + 2 * i);
								let b = B.ctx;
								b.setTransform(1, 0, 0, 1, 0, 0), b.clearRect(0, 0, B.canvas.width, B.canvas.height), b.setTransform(T.a, T.b, T.c, T.d, T.e + r, T.f + i);
								let x = {
									pinned: [],
									touched: !1,
									loose: !1
								};
								wf(b, c, {
									origin: {
										left: u,
										top: d
									},
									region: l,
									pinnedIn: _,
									skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!Y.near?.includes(e) || !!s && e.matches(s),
									onStale: () => {
										B.stale = !0, Y.dirty = !0, o.wake();
									},
									found: x
								}), B.pinned = x.pinned, B.rigid = !x.loose, B.painted = [], B.pins = [];
								for (let e of x.touched ? x.pinned : []) {
									let t = e.getBoundingClientRect();
									t.width > 0 && t.height > 0 && t.right > _.left && t.left < _.right && t.bottom > _.top && t.top < _.bottom && (B.painted.push(e), B.pins.push({
										left: t.left - u,
										top: t.top - d,
										right: t.right - u,
										bottom: t.bottom - d
									}));
								}
							}
							e.save(), e.setTransform(1, 0, 0, 1, 0, 0);
							let N = D && !M, P = N ? -Math.round(B.ex + B.a * b + B.e - T.e) : -B.ex, F = N ? -Math.round(B.ey + B.d * x + B.f - T.f) : -B.ey;
							e.drawImage(B.canvas, P, F), e.restore(), (N ? !w || !k && g - B.at > pp.after : j && A && !M) && gp((e) => B.timer = e, () => {
								B.stale = !0, Y.repaint = !0, o.wake();
							});
							let I = `${p.width}:${p.height}:${P}:${F}`, L = I !== B.read;
							return B.read = I, N && L && (hp = g), M || r || L;
						},
						refract: Q(44, 37, Ie) * Math.max(0, Ue?.refraction ?? 1),
						magnify: Math.max(0, Ue?.magnify ?? 0),
						dispersion: Math.max(0, Ue?.dispersion ?? .12),
						blurCenter: Math.max(0, Ue?.clearBlur ?? .35),
						blurEdge: Math.max(0, Ue?.clearBlurEdge ?? 2.2),
						frost: $(N ? Ue?.dark?.tint ?? Ve : Ve),
						blur: He,
						blurMix: Ue?.frostMix,
						radial: Ue?.bendMode === "radial" ? .065 * Math.max(0, Ue?.refraction ?? 1) : void 0,
						bezel: Ce
					} : void 0,
					screenX: Fe.left + Fe.width / 2,
					screenY: Fe.top + Fe.height / 2,
					scale: Fe.width / Math.max(f * de, .001)
				};
			},
			drawn: () => {
				z || (z = !0, n.dataset.glassReady = "");
			},
			lost: () => {
				delete n.dataset.glassReady, Y.grow = 1;
			}
		}, _e = () => n.matches(":disabled, [aria-disabled='true']"), ve = () => {
			Y.dirty = !0, o.wake();
		};
		S.current = ve, T.current = () => {
			u && !n.matches(":disabled") && (h && _.current === "merged" && U.x >= up ? ue = !0 : de(), ve());
		}, C.current = () => {
			u && !n.matches(":disabled") && (R && (V.v += dp.x, H.v += dp.y), ce = Math.max(0, w.current ?? lp), o.light(Y), ve());
		}, cp.set(n, () => {
			o.light(Y), ve();
		});
		let ye = () => cp.delete(n), be = () => {
			u && !_e() && (L = !0, o.wake());
		}, xe = () => {
			L = !1, o.wake();
		}, Se = (e) => {
			u && e.pointerType === "mouse" && !_e() && (R = !0, ve());
		}, Ce = () => {
			L = !1, R = !1, ve();
		}, we = (c ? n.closest(c) : null) ?? n;
		we !== n && (Y.pressArea = we), we.addEventListener("pointerdown", be), we.addEventListener("pointerup", xe), we.addEventListener("pointercancel", xe), we.addEventListener("pointerenter", Se), we.addEventListener("pointerleave", Ce);
		let Te = new IntersectionObserver(([e]) => {
			Y.visible = e.isIntersecting, ve();
		});
		Te.observe(n);
		let Ee = new ResizeObserver(ve);
		Ee.observe(n), n.addEventListener("glass-measure", ve);
		let De = new MutationObserver(ve);
		De.observe(n, {
			childList: !0,
			attributes: !0,
			attributeFilter: [
				"class",
				"disabled",
				"aria-pressed",
				"aria-checked",
				"aria-selected",
				"aria-expanded",
				"data-state"
			]
		});
		let Oe = (e) => {
			let r = e.target instanceof Element ? e.target : null;
			if (!r) B.scrolled = !0;
			else if (r.contains(n)) B.stale = !0;
			else {
				let e = r.getBoundingClientRect(), n = t.getBoundingClientRect();
				if (!(e.right > n.left && e.left < n.right && e.bottom > n.top && e.top < n.bottom)) return;
			}
			Y.repaint = !0, o.wake();
		};
		return d && addEventListener("scroll", Oe, {
			passive: !0,
			capture: !0
		}), o.add(Y), () => {
			o.remove(Y), clearTimeout(B.timer), r.clearRect(0, 0, t.width, t.height), Te.disconnect(), Ee.disconnect(), n.removeEventListener("glass-measure", ve), De.disconnect(), removeEventListener("scroll", Oe, { capture: !0 }), we.removeEventListener("pointerdown", be), we.removeEventListener("pointerup", xe), we.removeEventListener("pointercancel", xe), we.removeEventListener("pointerenter", Se), we.removeEventListener("pointerleave", Ce), delete n.dataset.glassReady, delete n.dataset.glassTone, n.style.removeProperty("--glass-bend");
			for (let e of W) for (let t of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) e.el.style.removeProperty(t);
			t.style.scale = "", S.current = null, C.current = null, T.current = null, ye();
		};
	}, [
		e,
		i,
		a,
		v,
		y,
		b,
		s,
		c,
		l,
		u,
		p
	]), /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(Ep, {}), /* @__PURE__ */ (0, X.jsx)("canvas", {
		ref: g,
		"aria-hidden": !0,
		style: {
			position: "absolute",
			zIndex: -1,
			maxWidth: "none",
			pointerEvents: "none",
			width: 0,
			height: 0
		}
	})] });
}
// ui/src/components/liquid-glass/glass-button.tsx
var Op = {
	sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
	md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
	lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
	xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, kp = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function Ap({ children: e, material: t = "clear", size: n = "md", icon: r, iconPosition: i = "end", tint: a, pull: o = !0, asChild: s = !1, tempo: c, className: l = "", type: u = "button", ...d }) {
	let f = s ? `${k.Children.only(e).props.className ?? ""} ${l}` : l, p = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(f) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Op[n]} ${kp[t]}`, m = (e) => /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
		/* @__PURE__ */ (0, X.jsx)(Dp, {
			material: t,
			tint: a,
			pull: o
		}),
		r && i === "start" && /* @__PURE__ */ (0, X.jsx)(xp, { children: r }),
		/* @__PURE__ */ (0, X.jsx)(xp, { children: e }),
		r && i === "end" && /* @__PURE__ */ (0, X.jsx)(xp, { children: r })
	] });
	if (s) {
		let t = k.Children.only(e);
		return (0, k.cloneElement)(t, {
			...d,
			"data-glass-host": "",
			"data-glass-tempo": c,
			className: `${p} ${t.props.className ?? ""} ${l}`
		}, m(t.props.children));
	}
	return /* @__PURE__ */ (0, X.jsx)(Pd, {
		"data-glass-host": "",
		"data-glass-tempo": c,
		type: u,
		className: `${p} ${l}`,
		...d,
		children: m(e)
	});
}
// ui/src/components/liquid-glass/glass-gather.ts
var jp = {
	span: 420,
	reach: 1.15,
	in: 360,
	release: 220,
	run: 1100,
	ramp: 140,
	ringIn: 120,
	peek: .08,
	tight: 28,
	pull: .16,
	falloff: .45,
	haze: 16,
	crest: 22,
	trough: 8,
	wake: 14,
	split: 2
}, Mp = 120, Np = "#version 300 es\nin vec2 aPos;\nout vec2 vUV;\nvoid main() {\n  vUV = aPos * 0.5 + 0.5;\n  vUV.y = 1.0 - vUV.y;\n  gl_Position = vec4(aPos, 0.0, 1.0);\n}", Pp = "#version 300 es\nprecision highp float;\nin vec2 vUV;\nout vec4 outColor;\nuniform sampler2D uPage;\nuniform vec2  uRes;     // the field, CSS px\nuniform float uDpr;\nuniform vec2  uO;       // the point, CSS px from the field's top left\nuniform float uSpan;    // the length the lean is measured by, CSS px\nuniform float uReach;   // where the field ends, CSS px from the point\nuniform float uScale;   // 0..1, how hard the page moves, by the span\nuniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)\nuniform float uHaze;    // 0..1, how much the gather softens\nuniform float uFront;   // the crest, CSS px from the point\nuniform float uWidth;   // crest half-width, CSS px\nuniform float uRing;    // 0..1, ripple strength (fades as it travels)\nuniform vec2  uLean;    // the pull at the point, and the share of the span it fades over\nuniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px\nuniform float uSplit;   // how far apart the colours are read at the crest, CSS px\nuniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)\nuniform float uKeepR;   // its corner radius, CSS px\nuniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)\n\nvec4 page(vec2 p, float lod) {\n  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);\n}\n\nvec4 soft(vec2 p, float r) {\n  if (r < 0.4) return page(p, 0.0);\n  float lod = max(0.0, log2(r * uDpr / 5.0));\n  vec4 acc = page(p, lod);\n  for (int i = 1; i < 16; i++) {\n    float fi = float(i);\n    float a = fi * 2.39996;\n    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);\n  }\n  return acc / 16.0;\n}\n\nvoid main() {\n  vec2 px = vUV * uRes;\n  vec2 d = px - uO;\n  float dist = length(d);\n  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);\n  // The field ends where nothing is moved any more: past it the page itself shows.\n  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);\n\n  // Gather: read further out near the point, so the page there is drawn in towards it. The\n  // softening rings it: the point is where something is about to stand, and the blur comes in around it.\n  float near = exp(-dist / (uLean.y * uSpan));\n  vec2 move = d * uGather * uLean.x * near;\n  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);\n\n  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the\n  // surface ripples and springs flat. It runs out of the point, every way alike.\n  float u = (dist - uFront) / uWidth;\n  float crest = exp(-u * u);\n  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));\n  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;\n  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.\n  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));\n\n  move *= within;\n  blur *= within;\n\n  // The picture shows only where it differs from the page under it.\n  float shown = smoothstep(0.2, 1.2, length(move) + blur);\n  // What was pressed is left as it is, live: the page leans in around it.\n  if (uKeep.z > 0.0) {\n    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;\n    // (A box of room around what was pressed lets the picture go softly, over its room: light\n    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)\n    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);\n  }\n  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as\n  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three\n  // exponentials a pixel, and the compiler then rounds one value in two million another way.)\n  if (shown <= 0.0) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  vec2 sp = px + move;\n  vec4 col = soft(sp, blur);\n\n  // A hairline of colour either side of the crest, as soft as the page around it.\n  float split = crest * uRing * uSplit * uScale * within;\n  if (split > 0.3) {\n    float lod = max(0.0, log2(blur * uDpr / 5.0));\n    col.r = page(sp + dir * split, lod).r;\n    col.b = page(sp - dir * split, lod).b;\n  }\n\n  outColor = vec4(col.rgb * shown, shown);\n}", Fp = .19;
function Ip(e, t, n, r) {
	let i = (r) => r * e * Math.exp(-r / n) + t * Math.exp(-2 * r / n);
	if (e * n / Math.E + t * Math.exp(-96 / n) < Fp) return 0;
	if (i(r) >= Fp) return r;
	let a = Math.min(n, r);
	if (i(a) < Fp) return a;
	let o = r;
	for (let e = 0; e < 24; e++) {
		let e = (a + o) / 2;
		i(e) >= Fp ? a = e : o = e;
	}
	return o;
}
var Lp;
function Rp() {
	if (Lp !== void 0) return Lp;
	Lp = null;
	let e = document.createElement("canvas"), t = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1,
		depth: !1,
		stencil: !1
	}), n = document.createElement("canvas"), r = n.getContext("2d");
	if (!t || !r) return null;
	let i = (e, n) => {
		let r = t.createShader(e);
		return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
	}, a = i(t.VERTEX_SHADER, Np), o = i(t.FRAGMENT_SHADER, Pp), s = t.createProgram();
	if (!a || !o || !s) return null;
	if (t.attachShader(s, a), t.attachShader(s, o), t.linkProgram(s), !t.getProgramParameter(s, t.LINK_STATUS)) {
		for (let e of [a, o]) t.getShaderParameter(e, t.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", t.getShaderInfoLog(e));
		return null;
	}
	t.useProgram(s), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), t.STATIC_DRAW);
	let c = t.getAttribLocation(s, "aPos");
	t.enableVertexAttribArray(c), t.vertexAttribPointer(c, 2, t.FLOAT, !1, 0, 0), t.uniform1i(t.getUniformLocation(s, "uPage"), 0);
	let l = {};
	for (let e of [
		"uRes",
		"uDpr",
		"uO",
		"uSpan",
		"uReach",
		"uScale",
		"uGather",
		"uHaze",
		"uFront",
		"uWidth",
		"uRing",
		"uLean",
		"uWave",
		"uSplit",
		"uKeep",
		"uKeepR",
		"uKeepSoft"
	]) l[e] = t.getUniformLocation(s, e);
	return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-glass-gather", ""), e.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", e.addEventListener("webglcontextlost", () => {
		zp?.end(), Lp = null;
	}), Lp = {
		canvas: e,
		gl: t,
		at: l,
		tex: null,
		tw: 0,
		th: 0,
		picture: n,
		ctx: r
	};
}
var zp = null;
function Bp(e, t, n, r) {
	if (!Vp()) return null;
	let i = ip(), a = Rp();
	if (!i || !a) return null;
	let { canvas: o, gl: s, at: c, picture: l, ctx: u } = a, d = Math.max(120, t.span ?? jp.span), f = d * jp.reach, p = Math.max(0, Math.floor(e.x - f)), m = Math.max(0, Math.ceil(t.above ?? 0), Math.floor(e.y - f)), h = Math.min(innerWidth, Math.ceil(e.x + f)), g = Math.min(innerHeight, Math.ceil(e.y + f)), _ = h - p, v = g - m;
	if (_ < 8 || v < 8) return null;
	let y = Math.min(2, devicePixelRatio || 1), b = zp?.gather ?? 0;
	zp?.end();
	let x = (e) => e.hasAttribute("data-glass-skip") || !!t.skip?.(e), S = !1, C = () => {
		S = !1, u.setTransform(y, 0, 0, y, 0, 0), u.fillStyle = Zf(document.body), u.fillRect(0, 0, _, v), wf(u, document.body, {
			origin: {
				left: p,
				top: m
			},
			region: {
				left: p,
				top: m,
				right: h,
				bottom: g
			},
			skip: x,
			onStale: () => void (S = !0)
		}), s.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, s.RGBA, s.UNSIGNED_BYTE, l), s.generateMipmap(s.TEXTURE_2D);
	}, w = () => document.getAnimations().some((e) => {
		if (e.playState !== "running") return !1;
		let t = e.effect?.target;
		if (!t) return !1;
		for (let e = t; e; e = e.parentElement) if (x(e)) return !1;
		let n = t.getBoundingClientRect();
		return n.width > 0 && n.height > 0 && n.right > p && n.left < h && n.bottom > m && n.top < g;
	});
	l.width = Math.round(_ * y), l.height = Math.round(v * y), o.width = l.width, o.height = l.height, o.style.left = `${p}px`, o.style.top = `${m}px`, o.style.width = `${_}px`, o.style.height = `${v}px`, s.viewport(0, 0, o.width, o.height), s.activeTexture(s.TEXTURE0), !a.tex || a.tw !== l.width || a.th !== l.height ? (a.tex && s.deleteTexture(a.tex), a.tex = s.createTexture(), s.bindTexture(s.TEXTURE_2D, a.tex), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_S, s.CLAMP_TO_EDGE), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_T, s.CLAMP_TO_EDGE), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MAG_FILTER, s.LINEAR), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MIN_FILTER, s.LINEAR_MIPMAP_LINEAR), s.texStorage2D(s.TEXTURE_2D, Math.floor(Math.log2(Math.max(l.width, l.height))) + 1, s.RGBA8, l.width, l.height), a.tw = l.width, a.th = l.height) : s.bindTexture(s.TEXTURE_2D, a.tex), C();
	let T = performance.now(), E = $(d / 600, .25, 1), D = .5 * f / Math.sqrt(jp.tight);
	s.uniform2f(c.uRes, _, v), s.uniform1f(c.uDpr, y), s.uniform2f(c.uO, e.x - p, e.y - m), s.uniform1f(c.uSpan, d), s.uniform1f(c.uReach, f), s.uniform1f(c.uScale, E), s.uniform1f(c.uWidth, D);
	let O = jp.pull, k = jp.falloff * d, A = (t.haze ?? jp.haze) * E;
	s.uniform2f(c.uLean, O, jp.falloff), s.uniform4f(c.uWave, t.haze ?? jp.haze, jp.crest, jp.trough, jp.wake), s.uniform1f(c.uSplit, jp.split);
	let j = t.keep && parseFloat(getComputedStyle(t.keep).borderTopLeftRadius) || 0, M = Math.max(0, t.soft ?? 0), N = "", P = () => {
		let e = t.keep?.getBoundingClientRect(), n = e ? `${e.left},${e.top},${e.width},${e.height}` : "";
		if (!e || n === N) return;
		N = n, s.uniform4f(c.uKeep, e.left + e.width / 2 - p, e.top + e.height / 2 - m, e.width / 2, e.height / 2), s.uniform1f(c.uKeepR, Math.min(e.width / 2, e.height / 2, j));
		let r = t.keep instanceof HTMLElement && t.keep.offsetWidth ? e.width / t.keep.offsetWidth : 1;
		s.uniform1f(c.uKeepSoft, M * r);
	};
	s.uniform4f(c.uKeep, 0, 0, 0, 0), s.uniform1f(c.uKeepR, 0), s.uniform1f(c.uKeepSoft, 0), P();
	let F = performance.now(), I = !1, L = () => {}, R = () => {
		I || (I = !0, L(), removeEventListener("scroll", z, { capture: !0 }), removeEventListener("resize", R), o.remove(), zp === B && (zp = null));
	}, z = () => {
		r?.() || R();
	}, B = {
		end: R,
		gather: b
	};
	zp = B;
	let ee = !0;
	return addEventListener("scroll", z, {
		capture: !0,
		passive: !0
	}), addEventListener("resize", R), s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT), document.body.appendChild(o), L = i.drive(() => {
		if (I) return !1;
		let i = performance.now();
		r?.() || (S ? C() : i - T >= Mp && (T = i, w() && C())), t.keep?.isConnected && !r?.() && P();
		let a = n(i - F, b, f);
		if (!a) return R(), !1;
		B.gather = a.gather;
		let l = a.ring > 0 ? f : Ip(Math.abs(a.gather) * O, Math.abs(a.haze) * A, k, f);
		if (l <= 0) return ee || (ee = !0, s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT)), !0;
		ee = !1, s.uniform1f(c.uGather, a.gather), s.uniform1f(c.uHaze, a.haze), s.uniform1f(c.uFront, a.front), s.uniform1f(c.uRing, a.ring), s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT);
		let u = Math.max(0, Math.floor((e.x - p - l - 1) * y)), d = Math.min(o.width, Math.ceil((e.x - p + l + 1) * y)), h = Math.max(0, Math.floor((e.y - m - l - 1) * y)), g = Math.min(o.height, Math.ceil((e.y - m + l + 1) * y)), _ = d - u < o.width || g - h < o.height;
		return _ && (s.enable(s.SCISSOR_TEST), s.scissor(u, o.height - g, Math.max(0, d - u), Math.max(0, g - h))), s.drawArrays(s.TRIANGLES, 0, 3), _ && s.disable(s.SCISSOR_TEST), !0;
	}), {
		end: R,
		canvas: o
	};
}
function Vp() {
	return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!ip() && !!Rp();
}
var Hp = 2;
function Up(e, t = {}) {
	let n = 0, r = 0, i = 0, a = 0, o = !1, s = Bp(e, t, (e, t, o) => ({
		gather: n,
		haze: r,
		front: i * o,
		ring: a
	}), () => o);
	return s && {
		lean: (e, t = e) => {
			n = $(e, 0, Hp), r = $(t);
		},
		ripple: (e, t) => {
			i = $(e), a = $(t, 0, Hp);
		},
		still: () => void (o = !0),
		end: s.end,
		canvas: s.canvas
	};
}
// ui/src/components/liquid-glass/glass-wave-model.ts
var Wp = {
	colorful: {
		colors: [
			[
				255,
				201,
				21
			],
			[
				126,
				196,
				255
			],
			[
				180,
				40,
				230
			],
			[
				235,
				100,
				160
			],
			[
				255,
				176,
				122
			],
			[
				154,
				160,
				255
			],
			[
				127,
				217,
				238
			]
		],
		ahead: [
			255,
			122,
			182
		],
		behind: [
			90,
			190,
			255
		]
	},
	green: {
		colors: [
			[
				53,
				186,
				0
			],
			[
				140,
				235,
				90
			],
			[
				0,
				196,
				110
			],
			[
				190,
				250,
				130
			],
			[
				40,
				160,
				60
			],
			[
				110,
				225,
				160
			],
			[
				90,
				210,
				40
			]
		],
		ahead: [
			196,
			255,
			120
		],
		behind: [
			0,
			150,
			70
		]
	},
	ocean: {
		colors: [
			[
				40,
				120,
				255
			],
			[
				90,
				200,
				255
			],
			[
				20,
				80,
				200
			],
			[
				120,
				230,
				240
			],
			[
				60,
				150,
				255
			],
			[
				150,
				180,
				255
			],
			[
				0,
				180,
				220
			]
		],
		ahead: [
			150,
			230,
			255
		],
		behind: [
			30,
			70,
			220
		]
	},
	sunset: {
		colors: [
			[
				255,
				140,
				60
			],
			[
				255,
				90,
				120
			],
			[
				255,
				200,
				80
			],
			[
				240,
				70,
				90
			],
			[
				255,
				170,
				120
			],
			[
				220,
				90,
				200
			],
			[
				255,
				120,
				80
			]
		],
		ahead: [
			255,
			220,
			120
		],
		behind: [
			200,
			60,
			160
		]
	},
	mono: {
		colors: [
			[
				240,
				240,
				245
			],
			[
				200,
				205,
				215
			],
			[
				255,
				255,
				255
			],
			[
				170,
				175,
				190
			],
			[
				225,
				228,
				235
			],
			[
				190,
				195,
				205
			],
			[
				245,
				245,
				250
			]
		],
		ahead: [
			255,
			255,
			255
		],
		behind: [
			160,
			165,
			180
		]
	}
}, Gp = {
	colorful: {
		colors: [
			[
				255,
				186,
				0
			],
			[
				70,
				160,
				255
			],
			[
				180,
				40,
				230
			],
			[
				235,
				90,
				150
			],
			[
				255,
				140,
				80
			],
			[
				120,
				110,
				255
			],
			[
				40,
				190,
				220
			]
		],
		ahead: [
			235,
			90,
			150
		],
		behind: [
			70,
			160,
			255
		]
	},
	green: {
		colors: [
			[
				53,
				186,
				0
			],
			[
				40,
				160,
				60
			],
			[
				0,
				196,
				110
			],
			[
				90,
				210,
				40
			],
			[
				0,
				150,
				70
			],
			[
				60,
				200,
				120
			],
			[
				70,
				180,
				20
			]
		],
		ahead: [
			53,
			186,
			0
		],
		behind: [
			0,
			150,
			70
		]
	},
	ocean: {
		colors: [
			[
				40,
				120,
				255
			],
			[
				20,
				80,
				200
			],
			[
				60,
				150,
				255
			],
			[
				0,
				140,
				220
			],
			[
				30,
				70,
				220
			],
			[
				90,
				130,
				255
			],
			[
				0,
				160,
				230
			]
		],
		ahead: [
			60,
			150,
			255
		],
		behind: [
			30,
			70,
			220
		]
	},
	sunset: {
		colors: [
			[
				255,
				140,
				60
			],
			[
				255,
				90,
				120
			],
			[
				240,
				150,
				40
			],
			[
				240,
				70,
				90
			],
			[
				255,
				120,
				80
			],
			[
				220,
				90,
				200
			],
			[
				235,
				100,
				60
			]
		],
		ahead: [
			255,
			140,
			60
		],
		behind: [
			200,
			60,
			160
		]
	},
	mono: {
		colors: [
			[
				150,
				154,
				162
			],
			[
				120,
				124,
				134
			],
			[
				175,
				178,
				186
			],
			[
				105,
				109,
				118
			],
			[
				140,
				144,
				152
			],
			[
				165,
				168,
				176
			],
			[
				128,
				132,
				140
			]
		],
		ahead: [
			175,
			178,
			186
		],
		behind: [
			100,
			104,
			112
		]
	}
};
function Kp(e) {
	for (let t in Wp) if (Wp[t] === e) return Gp[t];
	return e;
}
var qp = {
	colour: .6,
	blur: .35,
	trail: .5
};
function Jp(e) {
	let t = { ...e };
	return t.strength *= qp.colour, t.rimStrength *= qp.colour, t.hairlineOpacity *= qp.colour, t.gatherGlow *= qp.colour, t.blur *= qp.blur, t.blurBehind *= qp.trail, (e.palette === Wp.mono || e.palette === Gp.mono) && (t.hairlineOpacity = 0), t.palette = Kp(e.palette), t;
}
function Yp(e) {
	let t = {
		type: e,
		anticipation: .5,
		travel: 2.28,
		launchGap: 0,
		linger: -.35,
		rimFade: 3.03,
		returnSpeed: 1.45,
		pull: 24,
		inhale: 56,
		gatherGlow: .33,
		gatherDots: 1,
		amplitude: 34,
		lensWidth: 150,
		aberration: .78,
		swell: 22,
		blur: 18,
		blurAhead: 90,
		blurBehind: 240,
		lead: 130,
		tail: 300,
		strength: .92,
		rimWidth: 14,
		rimUnevenness: 1,
		rimStrength: .82,
		rimSoftness: 343,
		cornerRadius: 62,
		rimPulse: .6,
		hairlineWidth: 1.5,
		hairlineOpacity: .9,
		hairlineWhite: .95,
		hairlineLinger: .47,
		hairlineFade: 3,
		orientation: .5,
		particleCount: 64,
		particleSize: 1.8,
		particleReach: 150,
		particleFlight: 30,
		particleGap: 24,
		particleLife: 2.19,
		particleSpread: 1,
		palette: Wp.colorful
	};
	return e === "center" ? {
		...t,
		anticipation: .25,
		travel: 3.43,
		rimFade: 2.51,
		hairlineLinger: .96,
		strength: .6,
		rimStrength: .6,
		aberration: 0,
		gatherGlow: 0,
		gatherDots: 0,
		particleCount: 89,
		particleLife: 3.93,
		particleSpread: .64,
		palette: Wp.green,
		cornerRadius: 48,
		pull: 14.4,
		inhale: 33.6,
		amplitude: 20.4,
		lensWidth: 90,
		swell: 13.2,
		blur: 10.8,
		blurAhead: 54,
		blurBehind: 144,
		lead: 78,
		tail: 180,
		rimSoftness: 205.8,
		particleReach: 90,
		particleFlight: 18,
		particleGap: 11
	} : t;
}
function Xp(e) {
	return e.anticipation + Math.max(e.travel * .6, e.linger + e.rimFade, e.linger + e.hairlineLinger + e.hairlineFade, e.particleLife);
}
function Zp(e, t, n, r) {
	let i = (e, t, n) => {
		let r = 1 - e;
		return 3 * r * r * e * t + 3 * r * e * e * n + e * e * e;
	};
	return (a) => {
		if (a <= 0) return 0;
		if (a >= 1) return 1;
		let o = 0, s = 1;
		for (let t = 0; t < 24; t++) {
			let t = (o + s) / 2;
			i(t, e, n) < a ? o = t : s = t;
		}
		return i((o + s) / 2, t, r);
	};
}
var Qp = Zp(.22, 1, .36, 1), $p = [
	.22,
	1,
	.36,
	1
], em = Qp;
function tm(e) {
	let t = e.easeX1 ?? .22, n = e.easeY1 ?? 1, r = e.easeX2 ?? .36, i = e.easeY2 ?? 1;
	return t === .22 && n === 1 && r === .36 && i === 1 ? Qp : ((t !== $p[0] || n !== $p[1] || r !== $p[2] || i !== $p[3]) && ($p = [
		t,
		n,
		r,
		i
	], em = Zp(Math.min(Math.max(t, 0), 1), n, Math.min(Math.max(r, 0), 1), i)), em);
}
var nm = Zp(.42, 0, .58, 1), rm = (e, t, n) => {
	let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
	return r * r * (3 - 2 * r);
};
function im() {
	return {
		ox: 0,
		oy: 0,
		tilt: 0,
		spine: 0,
		radius: 0,
		moved: 0,
		squash: 1,
		time: 0,
		energy: 0,
		swell: 0,
		width: 0,
		height: 0,
		gravity: 0,
		glow: 0,
		clearRadius: 0,
		hairClearRadius: 0,
		rim: 0,
		sparkle: 0,
		flying: 0,
		launched: !1,
		hasCleared: !1,
		ring: !1,
		sideways: !1,
		hold: 0
	};
}
var am = 1.4, om = .22, sm = .5, cm = 100, lm = .45, um = .2, dm = .55;
function fm(e, t, n, r, i, a, o) {
	let s = Xp(i), c = Math.min(Math.max(e, 0), 1) * s, l = c - i.anticipation, u = rm(0, Math.max(i.anticipation, .001), c), d = Math.min(Math.max(l / i.travel, 0), 1), f = tm(i)(d), p = i.type === "center", m = i.type === "horizontal", h = p ? 1 : am, g = t.x + t.w / 2, _ = t.y + t.h / 2, v = Math.min(t.w, t.h) / 2, y = m ? t.h : t.w, b = p ? 0 : Math.max(0, y / 2 - v), x = m ? Math.PI / 2 : 0, S = Math.cos(x), C = Math.sin(x), w = 0;
	if (!p && a) {
		let e = m ? a.y - _ : a.x - g;
		w = Math.min(Math.max(e / Math.max(y / 2, 1), -1), 1);
	}
	let T = w * y / 2 * i.orientation, E = w * i.orientation * lm, D = x + E, O = rm(0, .45, f), k = Math.cos(D), A = Math.sin(D), j = 0;
	for (let e = 0; e < 4; e++) {
		let t = (e & 1 ? n : 0) - g - T * S, i = (e & 2 ? r : 0) - _ - T * C;
		j = Math.max(j, Math.hypot((k * t + A * i) * h, -A * t + k * i));
	}
	let M = j + (i.swell + 60) * h, N = 1 - rm(um, dm, d), P = v + Math.max(i.launchGap, 0), F = l < 0 ? P + i.inhale * (1 - u) : P + (M + cm - P) * f, I = Math.min(sm * Math.max(i.gatherGlow, 0), 1), L = v - i.rimSoftness, R = j + (i.rimSoftness + i.swell) * h, z = o ?? im(), B = rm(0, .1, f);
	return z.ox = g + T * B * S, z.oy = _ + T * B * C, z.tilt = x + E * B, z.spine = b * (1 - O), z.radius = F, z.moved = f, z.squash = 1 + (h - 1) * rm(0, .5, f), z.time = c, z.energy = rm(0, .05, d) * N, z.swell = i.swell * rm(0, .3, f), z.width = n, z.height = r, z.gravity = i.pull * u * (1 - rm(0, om, l)), z.glow = l < 0 ? I * u : (I + (1 - I) * rm(0, .07, d)) * N, z.clearRadius = L + (R - L) * nm((l - i.linger) / Math.max(i.rimFade, .01)), z.hairClearRadius = L + (R - L) * nm((l - i.linger - i.hairlineLinger) / Math.max(i.hairlineFade, .01)), z.rim = i.rimStrength * rm(0, .1, d) * (1 - rm(.9, 1, c / s)), z.sparkle = rm(0, Math.max(i.anticipation, .001) * .35, c), z.flying = Math.max(l, 0), z.launched = l > 0, z.hasCleared = F > M, z.ring = p, z.sideways = m, z.hold = p ? v : 0, z;
}
var pm = /* @__PURE__ */ new Float32Array(21), mm = (e, t, n) => {
	let r = Math.sin(e * t + n) * 43758.5453;
	return r - Math.floor(r);
};
function hm(e, t, n, r, i) {
	let a = 4 * (Math.max(t / 2 - r, 0) + Math.max(n / 2 - r, 0) + .5 * Math.PI * r), o = pm;
	for (let t = 0; t < 7; t++) {
		let n = mm(t, 12.9898, 1.3), r = mm(t, 78.233, 4.1), s = mm(t, 39.425, 2.7), c = a * (t + .35 * n) / 7 + e * (-22 + 44 * r) * (1 + 2 * i), l = a / 7 * (.2 + .25 * s), u = (.25 + .3 * i) * Math.sin(e * (1.1 + 1.2 * n) * (1 + i) + t * 2.4);
		o[t * 3] = c, o[t * 3 + 1] = l, o[t * 3 + 2] = (.2 + 2.6 * r) * (1 + u);
	}
	return o;
}
var gm = .22, _m = .3, vm = (e, t, n) => {
	let r = Math.sin(e * 12.9898 + t * 78.233 + n * 37.719) * 43758.5453;
	return r - Math.floor(r);
};
function ym(e) {
	let t = [];
	for (let n = 0; n < Math.round(e.particleCount); n++) {
		let r = n + 1, i = (e) => r * e % 1, a = i(.5497004779);
		t.push({
			index: r,
			column: (i(.7548776662) * 2 - 1) * .92,
			heading: i(.7548776662) * 2 * Math.PI,
			pace: .35 + .72 * Math.sqrt(i(.8191725134)),
			drift: 15 + 50 * i(.6710436067),
			sway: 3 + 11 * i(.4142135624),
			swayRate: 2.5 + 3.5 * i(.7320508076),
			twinkleRate: 8 + 12 * i(.2360679775),
			phase: i(.6180339887) * 2 * Math.PI,
			life: e.particleLife * (.4 + .6 * i(.6457513111)),
			size: e.particleSize * (.55 + .45 * a * a),
			brightness: .3 + .7 * i(.6055512755),
			hop: .16 + .14 * i(.1231056256),
			hopOffset: i(.472135955)
		});
	}
	return t;
}
function bm(e, t, n, r, i = {
	x: 0,
	y: 0,
	a: 0
}) {
	let a = .5 + .5 * Math.sin(t.time * e.twinkleRate + e.phase), o = e.brightness * (.7 + .3 * a), s = Math.min(Math.max(r.particleSpread, 0), 1), c = n.x + n.w / 2, l = n.y + n.h / 2;
	if (!t.launched) {
		let a = t.time / e.hop + e.hopOffset, s = Math.floor(a), u = a - s, d = rm(0, .25, u) * (1 - rm(.55, 1, u)), f = 1 - rm(r.anticipation * .75, r.anticipation, t.time), p = t.sparkle * d * f * o * r.gatherDots;
		if (t.ring) {
			let t = vm(e.index, s, 1) * 2 * Math.PI, a = Math.min(n.w, n.h) / 2 + r.particleGap + r.particleFlight, o = a + Math.max(r.particleReach - a, 0) * vm(e.index, s, 2) - r.particleFlight * u * u;
			return i.x = c + Math.cos(t) * o, i.y = l + Math.sin(t) * o, i.a = p, i;
		}
		let m = (t.sideways ? n.h : n.w) / 2, h = (t.sideways ? n.w : n.h) / 2, g = (vm(e.index, s, 1) * 2 - 1) * (m + 24), _ = r.particleGap + r.particleFlight, v = _ + Math.max(r.particleReach - _, 0) * vm(e.index, s, 2), y = Math.min(n.w, n.h) / 2, b = h + v, x = Math.min(Math.max(g, -m + y), m - y), S = t.sideways ? c + b : c + g, C = t.sideways ? l + g : l - b, w = (t.sideways ? c + h : c + x) - S, T = (t.sideways ? l + x : l - h) - C, E = Math.max(Math.hypot(w, T), 1), D = r.particleFlight * u * u;
		return i.x = S + w / E * D, i.y = C + T / E * D, i.a = p, i;
	}
	let u = (1 - rm(e.life * .55, e.life, t.flying)) * o, d = e.sway * Math.sin(e.swayRate * t.flying + e.phase) * Math.min(t.flying / .25, 1);
	if (t.ring) {
		let r = Math.min(n.w, n.h) / 2, a = r + ((t.radius - r) * e.pace + e.drift * t.flying) * s, o = Math.cos(e.heading), c = Math.sin(e.heading);
		return i.x = t.ox + o * a - c * d, i.y = t.oy + c * a + o * d, i.a = u, i;
	}
	let f = Math.min(n.w, n.h) / 2, p = 1 + gm * t.moved * e.pace * s, m = e.column * (t.sideways ? n.h : n.w) / 2 * p + d, h = (f + (t.radius - f) * e.pace * s) * (1 - _m * e.column * e.column) + e.drift * t.flying * s, g = Math.cos(t.tilt), _ = Math.sin(t.tilt);
	return i.x = t.ox + g * m + _ * h, i.y = t.oy + _ * m - g * h, i.a = u, i;
}
function xm(e) {
	let t = (e) => {
		let t = e / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, [n, r, i] = [
		t(e[0]),
		t(e[1]),
		t(e[2])
	], a = Math.cbrt(.4122214708 * n + .5363325363 * r + .0514459929 * i), o = Math.cbrt(.2119034982 * n + .6806995451 * r + .1073969566 * i), s = Math.cbrt(.0883024619 * n + .2817188376 * r + .6299787005 * i);
	return [
		.2104542553 * a + .793617785 * o - .0040720468 * s,
		1.9779984951 * a - 2.428592205 * o + .4505937099 * s,
		.0259040371 * a + .7827717662 * o - .808675766 * s
	];
}
// ui/src/components/liquid-glass/glass-wave-renderer.ts
var Sm = "#version 300 es\nin vec2 aPos;\nout vec2 vUv;\nvoid main() {\n  vUv = aPos * 0.5 + 0.5;\n  gl_Position = vec4(aPos, 0.0, 1.0);\n}", Cm = "#version 300 es\nprecision highp float;\nin vec2 vUv;\nuniform sampler2D uTex;\nuniform vec2 uStep;\nuniform float uSigma;\nout vec4 outColor;\nvoid main() {\n  float r = ceil(uSigma * 3.0);\n  vec4 acc = vec4(0.0);\n  float wsum = 0.0;\n  for (float i = -48.0; i <= 48.0; i += 1.0) {\n    if (abs(i) > r) continue;\n    float w = exp(-0.5 * i * i / (uSigma * uSigma));\n    acc += texture(uTex, vUv + uStep * i) * w;\n    wsum += w;\n  }\n  outColor = acc / wsum;\n}", wm = "#version 300 es\nprecision highp float;\nin vec2 vUv;\nuniform sampler2D uTex;\nuniform float uLod;\nout vec4 outColor;\nvoid main() { outColor = textureLod(uTex, vUv, uLod); }", Tm = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[7];
out vec4 outColor;

const float coverZone = ${60 .toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < 7; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`, Em = "#version 300 es\nin vec3 aDot;\nuniform vec2 uSize;\nuniform float uPoint;\nout float vA;\nvoid main() {\n  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);\n  gl_Position = vec4(clip, 0.0, 1.0);\n  gl_PointSize = uPoint;\n  vA = aDot.z;\n}", Dm = "#version 300 es\nprecision highp float;\nin float vA;\nuniform float uScale;\nuniform float uPoint;\nuniform float uLight;\nout vec4 outColor;\nvoid main() {\n  float a = fract(vA);\n  float size = floor(vA) / 10.0;\n  float r = length(gl_PointCoord - 0.5) * uPoint;\n  float edge = size * uScale * 0.5;\n  float cov = clamp(edge - r + 0.5, 0.0, 1.0);\n  // white particles on a dark surface, near-black on a light one\n  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);\n}";
function Om(e, t, n) {
	let r = e.createShader(t);
	if (e.shaderSource(r, n), e.compileShader(r), !e.getShaderParameter(r, e.COMPILE_STATUS)) throw Error(`${t === e.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${e.isContextLost() ? "context lost" : e.getShaderInfoLog(r)}`);
	return r;
}
function km(e, t, n) {
	let r = e.createProgram();
	if (e.attachShader(r, Om(e, e.VERTEX_SHADER, t)), e.attachShader(r, Om(e, e.FRAGMENT_SHADER, n)), e.bindAttribLocation(r, 0, "aPos"), e.bindAttribLocation(r, 0, "aDot"), e.linkProgram(r), !e.getProgramParameter(r, e.LINK_STATUS)) throw Error(e.getProgramInfoLog(r) || "link");
	let i = /* @__PURE__ */ new Map();
	return {
		p: r,
		loc: (t) => (i.has(t) || i.set(t, e.getUniformLocation(r, t)), i.get(t))
	};
}
var Am = [
	"uC0",
	"uC1",
	"uC2",
	"uR0",
	"uR1",
	"uR2"
], jm = 7;
function Mm(e) {
	let t = e;
	return {
		w: t.naturalWidth || t.videoWidth || t.displayWidth || t.width || 1,
		h: t.naturalHeight || t.videoHeight || t.displayHeight || t.height || 1
	};
}
var Nm = class {
	canvas;
	gl;
	quad;
	dots;
	main;
	blur;
	copy;
	dot;
	screens = {
		content: null,
		revealed: null
	};
	blank = null;
	sizePt = {
		w: 1,
		h: 1
	};
	farBlur = -1;
	field = /* @__PURE__ */ new Float32Array(19);
	dotsSize = 0;
	pal = /* @__PURE__ */ new Float32Array(27);
	palKey = null;
	ahead = /* @__PURE__ */ new Float32Array(3);
	behind = /* @__PURE__ */ new Float32Array(3);
	alpha;
	ok;
	constructor(e, t = {}) {
		this.canvas = e, this.alpha = !!t.alpha;
		let n = e.getContext("webgl2", {
			antialias: !1,
			premultipliedAlpha: !0,
			alpha: this.alpha,
			depth: !1,
			stencil: !1,
			preserveDrawingBuffer: !1
		});
		this.ok = !!n, this.gl = n, n ? (this.main = km(n, Sm, Tm), this.blur = km(n, Sm, Cm), this.copy = km(n, Sm, wm), this.dot = km(n, Em, Dm), this.quad = n.createBuffer(), n.bindBuffer(n.ARRAY_BUFFER, this.quad), n.bufferData(n.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			1,
			-1,
			-1,
			1,
			1,
			1
		]), n.STATIC_DRAW), this.dots = n.createBuffer()) : (this.quad = this.dots = null, this.main = this.blur = this.copy = this.dot = null);
	}
	get lost() {
		return !this.ok || this.gl.isContextLost();
	}
	get maxTextureSize() {
		return this.ok ? this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE) : 0;
	}
	has(e) {
		return !!this.screens[e];
	}
	texture(e, t, n, r = !1) {
		let i = this.gl, a = i.createTexture();
		return i.bindTexture(i.TEXTURE_2D, a), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), n ? i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, i.RGBA, i.UNSIGNED_BYTE, n) : i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, e, t, 0, i.RGBA, i.UNSIGNED_BYTE, null), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, r ? i.LINEAR_MIPMAP_LINEAR : i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE), r && i.generateMipmap(i.TEXTURE_2D), a;
	}
	target(e, t) {
		let n = this.gl, r = this.texture(e, t), i = n.createFramebuffer();
		return n.bindFramebuffer(n.FRAMEBUFFER, i), n.framebufferTexture2D(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, r, 0), {
			tex: r,
			fb: i,
			w: e,
			h: t
		};
	}
	drop(e) {
		e && (this.gl.deleteTexture(e.tex), this.gl.deleteFramebuffer(e.fb));
	}
	quadDraw(e) {
		let t = this.gl;
		t.useProgram(e.p), t.bindBuffer(t.ARRAY_BUFFER, this.quad), t.enableVertexAttribArray(0), t.vertexAttribPointer(0, 2, t.FLOAT, !1, 0, 0), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
	}
	blurred(e, t, n, r, i) {
		let a = this.gl, o = r * (t / this.sizePt.w), s = Math.max(1, Math.round(o / 5)), c = Math.max(1, Math.round(t / s)), l = Math.max(1, Math.round(n / s)), u = i;
		u && u.w === c && u.h === l || (this.drop(u), u = this.target(c, l));
		let d = this.scratch(c, l);
		a.viewport(0, 0, c, l), a.bindFramebuffer(a.FRAMEBUFFER, u.fb), a.activeTexture(a.TEXTURE0), a.bindTexture(a.TEXTURE_2D, e), a.useProgram(this.copy.p), a.uniform1i(this.copy.loc("uTex"), 0), a.uniform1f(this.copy.loc("uLod"), Math.log2(s)), this.quadDraw(this.copy);
		let f = o / s;
		return a.useProgram(this.blur.p), a.uniform1i(this.blur.loc("uTex"), 0), a.uniform1f(this.blur.loc("uSigma"), Math.max(f, .01)), a.bindFramebuffer(a.FRAMEBUFFER, d.fb), a.bindTexture(a.TEXTURE_2D, u.tex), a.uniform2f(this.blur.loc("uStep"), 1 / c, 0), this.quadDraw(this.blur), a.bindFramebuffer(a.FRAMEBUFFER, u.fb), a.bindTexture(a.TEXTURE_2D, d.tex), a.uniform2f(this.blur.loc("uStep"), 0, 1 / l), this.quadDraw(this.blur), a.bindFramebuffer(a.FRAMEBUFFER, null), u;
	}
	scratches = /* @__PURE__ */ new Map();
	scratch(e, t) {
		let n = `${e}x${t}`, r = this.scratches.get(n);
		return r || (r = this.target(e, t), this.scratches.set(n, r)), r;
	}
	setScreen(e, t, n, r, i = "content") {
		if (!this.ok) return;
		let a = this.gl, { w: o, h: s } = Mm(e);
		this.sizePt.w = t, this.sizePt.h = n;
		let c = this.screens[i];
		c && (c.w !== o || c.h !== s) && (this.dropScreen(c), c = null), c ? (a.bindTexture(a.TEXTURE_2D, c.sharp), a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), a.texImage2D(a.TEXTURE_2D, 0, a.RGBA, a.RGBA, a.UNSIGNED_BYTE, e), a.generateMipmap(a.TEXTURE_2D)) : c = {
			sharp: this.texture(o, s, e, !0),
			near: null,
			far: null,
			w: o,
			h: s
		}, c.near = this.blurred(c.sharp, c.w, c.h, jm, c.near), c.far = this.blurred(c.sharp, c.w, c.h, Math.max(r, jm), c.far), this.screens[i] = c, this.farBlur = r;
	}
	setSize(e, t) {
		this.sizePt.w = Math.max(e, 1), this.sizePt.h = Math.max(t, 1);
	}
	clearScreen(e) {
		this.ok && (this.dropScreen(this.screens[e]), this.screens[e] = null);
	}
	dropScreen(e) {
		e && (this.gl.deleteTexture(e.sharp), this.drop(e.near), this.drop(e.far));
	}
	patchScreen(e, t, n, r) {
		if (!this.ok) return;
		let i = this.screens[e];
		if (!i) return;
		let { w: a, h: o } = Mm(t);
		if (n < 0 || r < 0 || n + a > i.w || r + o > i.h) return;
		let s = this.gl;
		s.bindTexture(s.TEXTURE_2D, i.sharp), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), s.texSubImage2D(s.TEXTURE_2D, 0, n, r, s.RGBA, s.UNSIGNED_BYTE, t), s.generateMipmap(s.TEXTURE_2D);
	}
	reblur(e) {
		if (!this.ok) return;
		let t = this.screens[e];
		t && (t.near = this.blurred(t.sharp, t.w, t.h, jm, t.near), t.far = this.blurred(t.sharp, t.w, t.h, Math.max(this.farBlur, jm), t.far));
	}
	setBlur(e) {
		if (this.ok && e !== this.farBlur) {
			this.farBlur = e;
			for (let t of [this.screens.content, this.screens.revealed]) t && (t.far = this.blurred(t.sharp, t.w, t.h, Math.max(e, jm), t.far));
		}
	}
	clear() {
		if (!this.ok) return;
		let e = this.gl;
		e.bindFramebuffer(e.FRAMEBUFFER, null), e.viewport(0, 0, this.canvas.width, this.canvas.height), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT);
	}
	blankTexture() {
		if (!this.blank) {
			let e = this.gl;
			this.blank = e.createTexture(), e.bindTexture(e.TEXTURE_2D, this.blank), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4)), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST);
		}
		return this.blank;
	}
	render(e, t, n, r, i = {}) {
		if (!this.ok) return;
		let a = this.screens.content;
		if (!a && !this.alpha) return;
		if (!e && this.alpha) {
			this.clear();
			return;
		}
		let o = i.same ? a : this.screens.revealed ?? a, s = this.gl, c = this.canvas.width, l = this.canvas.height;
		s.bindFramebuffer(s.FRAMEBUFFER, null), s.viewport(0, 0, c, l), s.disable(s.BLEND);
		let u = this.main;
		s.useProgram(u.p);
		let d = a ? null : this.blankTexture();
		for (let e = 0; e < 6; e++) {
			let t = e < 3 ? a : o, n = t ? e % 3 == 0 ? t.sharp : e % 3 == 1 ? t.near.tex : t.far.tex : d;
			s.activeTexture(s.TEXTURE0 + e), s.bindTexture(s.TEXTURE_2D, n), s.uniform1i(u.loc(Am[e]), e);
		}
		s.uniform2f(u.loc("uSize"), this.sizePt.w, this.sizePt.h), s.uniform2f(u.loc("uPx"), c, l);
		let f = !!e;
		if (s.uniform1i(u.loc("uLive"), +!!f), !e) {
			s.uniform1i(u.loc("uRevealed"), 0), this.quadDraw(u);
			return;
		}
		let p = a ? Math.min(Math.max(i.gain ?? 1, 0), 1) : 0, m = e.energy * p, h = e.gravity * p, g = this.field;
		g[0] = e.ox, g[1] = e.oy, g[2] = e.spine, g[3] = e.radius, g[4] = e.squash, g[5] = e.time, g[6] = m, g[7] = e.swell, g[8] = e.width, g[9] = e.height, g[10] = h, g[11] = e.glow, g[12] = e.clearRadius, g[13] = e.rim, g[14] = e.tilt, g[15] = +!!e.ring, g[16] = e.hold, g[17] = +!!e.launched, g[18] = e.hairClearRadius, s.uniform1fv(u.loc("uF"), g);
		let _ = m > 0;
		s.uniform1i(u.loc("uContent"), +!e.hasCleared), s.uniform1i(u.loc("uRevealed"), +!!e.launched), s.uniform1i(u.loc("uLens"), _ || h > 0 ? 1 : 0), s.uniform1i(u.loc("uSame"), i.same || o === a ? 1 : 0), s.uniform1i(u.loc("uRound"), +!!i.round), s.uniform1f(u.loc("uFloor"), Math.min(Math.max(i.floor ?? +!this.alpha, 0), 1)), s.uniform1f(u.loc("uRelease"), Math.max(i.release ?? 0, 0)), s.uniform1f(u.loc("uAmplitude"), t.amplitude), s.uniform1f(u.loc("uLensWidth"), t.lensWidth), s.uniform1f(u.loc("uAberration"), t.aberration), s.uniform1f(u.loc("uBlur"), _ ? Math.max(t.blur, jm) : 0), s.uniform1f(u.loc("uBlurAhead"), t.blurAhead), s.uniform1f(u.loc("uBlurBehind"), t.blurBehind), s.uniform1f(u.loc("uNear"), jm);
		let v = Math.min(t.palette.colors.length, 9);
		if (this.palKey !== t.palette) {
			this.palKey = t.palette;
			for (let e = 0; e < v; e++) this.pal.set(xm(t.palette.colors[e]), e * 3);
			this.ahead.set(xm(t.palette.ahead)), this.behind.set(xm(t.palette.behind));
		}
		if (s.uniform3fv(u.loc("uPal"), this.pal), s.uniform1i(u.loc("uPalCount"), Math.max(v, 1)), s.uniform3fv(u.loc("uAhead"), this.ahead), s.uniform3fv(u.loc("uBehind"), this.behind), s.uniform1f(u.loc("uLead"), t.lead), s.uniform1f(u.loc("uTail"), t.tail), s.uniform1f(u.loc("uStrength"), t.strength), s.uniform1f(u.loc("uRimWidth"), t.rimWidth), s.uniform1f(u.loc("uRimSoftness"), t.rimSoftness), s.uniform1f(u.loc("uCorner"), t.cornerRadius), s.uniform1f(u.loc("uUneven"), t.rimUnevenness), s.uniform1f(u.loc("uPulse"), t.rimPulse), s.uniform1f(u.loc("uHairW"), t.hairlineWidth), s.uniform1f(u.loc("uHairO"), t.hairlineOpacity), s.uniform1f(u.loc("uHairWhite"), t.hairlineWhite), s.uniform1f(u.loc("uLight"), +!!i.light), s.uniform3fv(u.loc("uLumps"), n), this.quadDraw(u), r && r.count > 0) {
			let e = this.dot;
			s.enable(s.BLEND), s.blendFunc(s.ONE, s.ONE_MINUS_SRC_ALPHA), s.useProgram(e.p), s.uniform2f(e.loc("uSize"), this.sizePt.w, this.sizePt.h);
			let n = c / this.sizePt.w;
			s.uniform1f(e.loc("uScale"), n), s.uniform1f(e.loc("uLight"), +!!i.light), s.uniform1f(e.loc("uPoint"), Math.ceil((t.particleSize + 1) * n) + 2), s.bindBuffer(s.ARRAY_BUFFER, this.dots), this.dotsSize < r.data.length && (s.bufferData(s.ARRAY_BUFFER, r.data.byteLength, s.DYNAMIC_DRAW), this.dotsSize = r.data.length), s.bufferSubData(s.ARRAY_BUFFER, 0, r.data, 0, r.count * 3), s.enableVertexAttribArray(0), s.vertexAttribPointer(0, 3, s.FLOAT, !1, 0, 0), s.drawArrays(s.POINTS, 0, r.count), s.disable(s.BLEND);
		}
	}
	prime(e, t, n, r, i = {}) {
		if (!this.ok) return;
		let a = this.gl;
		a.enable(a.SCISSOR_TEST), a.scissor(0, 0, 1, 1), this.render(e, t, n, r, i), a.disable(a.SCISSOR_TEST), this.clear();
	}
	dispose() {
		if (!this.ok) return;
		let e = this.gl;
		this.dropScreen(this.screens.content), this.dropScreen(this.screens.revealed), this.screens = {
			content: null,
			revealed: null
		}, this.blank && e.deleteTexture(this.blank), this.blank = null;
		for (let e of this.scratches.values()) this.drop(e);
		this.scratches.clear();
		for (let t of [
			this.main,
			this.blur,
			this.copy,
			this.dot
		]) e.deleteProgram(t.p);
		e.deleteBuffer(this.quad), e.deleteBuffer(this.dots);
	}
}, Pm = [
	"top",
	"bottom",
	"left",
	"right",
	"center"
], Fm = {
	look: "wave",
	wave: {},
	letGo: 240,
	from: "top",
	colors: null,
	edge: 0,
	tones: 1,
	soft: 0,
	dusk: 0,
	wake: 600,
	line: 30,
	dots: .5,
	linger: .5,
	drag: .2,
	dragCurve: 3,
	dragHaze: 1,
	warm: 3e3,
	gather: 1500,
	hold: 1.35,
	strike: 1.8,
	sink: 0,
	beat: 0,
	snap: 700,
	ripple: 1,
	rippleRun: 900,
	release: 1200,
	run: 1700,
	ramp: 140,
	peek: .08,
	tight: 15,
	curve: .4,
	alpha: 1.1,
	brightness: 1.8,
	dim: 1.8,
	swell: .3,
	palette: {
		a: [
			.3868,
			.4775,
			.9051
		],
		b: [
			.3987,
			.2431,
			.0931
		],
		c: [
			.5,
			.5,
			.5
		],
		d: [
			.4333,
			.0268,
			.7671
		]
	}
}, Im = "\nhtml[data-sweep] { view-transition-name: root !important; }\nhtml[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }\nhtml[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }\nhtml[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }\nhtml[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }\n@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }\nhtml[data-sweep]::view-transition { pointer-events: none; }\nhtml[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }\nhtml[data-sweep]::view-transition-image-pair(*) { isolation: auto; }\nhtml[data-sweep]::view-transition-old(*),\nhtml[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }\nhtml[data-sweep]::view-transition-old(root) { z-index: 2; }\nhtml[data-sweep]::view-transition-new(root) { z-index: 1; }\nhtml[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }\nhtml[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }\nhtml[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }\nhtml[data-sweep]::view-transition-old(sweep-lean),\nhtml[data-sweep]::view-transition-old(sweep-band),\nhtml[data-sweep]::view-transition-old(sweep-keep) { display: none; }\nhtml[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }\n", Lm = 200, Rm = [
	"pointerdown",
	"wheel",
	"keydown"
], zm = "\nattribute vec2 a;\nvoid main() { gl_Position = vec4(a, 0.0, 1.0); }", Bm = "\nprecision mediump float;\nuniform vec2  uRes;\nuniform float uTime;\nuniform float uProgress;    // 0..1 along the travel\nuniform float uAlpha;\nuniform float uTight;\nuniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves\nuniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin\nuniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner\nuniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)\nuniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)\nuniform float uLine;        // how thick the pale line at the front is, in pixels\nuniform float uDots;        // how many specks of light the wake carries, 0..1\nuniform float uDpr;\nuniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens\nuniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)\nuniform float uUnderR;      // its corner radius, in pixels\nuniform float uUnderA;      // 0..1, how much of it is still kept clear of the band\nuniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)\nuniform float uTones;       // how far the colours run across the band and along it\nuniform float uStops;       // 1: four colours of its own, 0: the palette\nuniform vec3  uC0;\nuniform vec3  uC1;\nuniform vec3  uC2;\nuniform vec3  uC3;\nuniform float uHue;\nuniform float uBrightness;\nuniform float uSwell;\nuniform float uCurve;       // how far the ends trail the middle, in screen heights\nuniform float uCenter;      // where the curve centres, 0..1 across\nuniform vec3  uPalA;\nuniform vec3  uPalB;\nuniform vec3  uPalC;\nuniform vec3  uPalD;\n\n#define PI 3.14159265359\n\nvec3 pal(float t) {\n  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));\n  // Four colours in a ring, each run into the next.\n  float f = fract(t) * 4.0;\n  float k = smoothstep(0.0, 1.0, fract(f));\n  if (f < 1.0) return mix(uC0, uC1, k);\n  if (f < 2.0) return mix(uC1, uC2, k);\n  if (f < 3.0) return mix(uC2, uC3, k);\n  return mix(uC3, uC0, k);\n}\n\n// The page under the band darkens a little while it leans in, least at the point it leans towards.\nvec4 dusked(vec4 c) {\n  if (uDusk <= 0.0) return c;\n  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);\n  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));\n  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));\n}\n\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / uRes;\n  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner\n  // What a ring comes out from under is left clear: the band is drawn around it, not over it.\n  float clear = 1.0;\n  if (uUnder.z > 0.0) {\n    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;\n    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;\n    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);\n  }\n  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);\n  float cross = s.x;\n  float unit = uRes.y;   // what d is measured in, in pixels\n  float d;\n  if (uFrom > 3.5) {\n    // A ring: how far out from where it opened, in screen heights.\n    d = distance(s * uRes, uOrigin) / uRes.y - pos;\n  } else {\n    // A band: away from the side it leaves, down the screen from the top.\n    bool sideways = uFrom > 1.5;\n    float axis = sideways ? s.x : s.y;\n    if (sideways) cross = s.y;\n    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;\n    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;\n    if (sideways) unit = uRes.x;\n\n    // The ends trail the middle on a parabola.\n    float c = (cross - uCenter) / 0.5;\n    float cc = clamp(c, -1.0, 1.0);\n    d = axis - pos + uCurve * cc * cc;\n    // Measured square to the band, not along its travel: its slanted ends would come out thinner.\n    // Past the end of the curve (a band centred on something near a side of the screen runs\n    // straight from there on) the measure is let go over a quarter of the screen, not at once:\n    // the band would change its width along a line.\n    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;\n    d /= sqrt(1.0 + bend * bend);\n  }\n  if (uWake > 0.5 && uStops > 0.5) {\n    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,\n    // then the deep one thinning out; ahead of it, a faint dark haze.\n    float far = d * unit;\n    vec2 at = s * uRes;\n    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;\n    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);\n    float b = max(-far, 0.0) / (uWake * uneven);\n    float a = max(far, 0.0) / (uWake * 0.3);\n    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));\n    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);\n    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);\n    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;\n    float alpha = hazeA + wakeA;\n\n    // Specks of light in the wake, each in a cell of its own, coming and going.\n    vec2 cell = floor(at / (16.0 * uDpr));\n    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);\n    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;\n    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));\n    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));\n    rgb = rgb * (1.0 - speck) + vec3(speck);\n    alpha = alpha * (1.0 - speck) + speck;\n\n    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.\n    float behindIt = max(-d, 0.0);\n    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);\n    float age = clamp(behindIt / uLinger, 0.0, 1.0);\n    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);\n    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));\n    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);\n    rgb = rgb * (1.0 - rimA) + rimCol * rimA;\n    alpha = alpha * (1.0 - rimA) + rimA;\n\n    // The line at the front, over all of it.\n    float line = 0.85 * exp(-far * far / (uLine * uLine));\n    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;\n    alpha = alpha * (1.0 - line) + line;\n\n    float k = min(uAlpha, 1.0);\n    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);\n    return;\n  }\n\n  float band = exp(-d * d * uTight);\n\n  // The slope of the crest, as if it stood up from the page: the colours turn with it.\n  float slope = -2.0 * d * uTight * band;\n  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));\n\n  // A short, faint wake behind the crest, and a halo while it is mid-screen.\n  float behind = max(-d, 0.0);\n  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;\n  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);\n  // The colour it leaves on the edges of the screen, where it has passed.\n  vec2 px = s * uRes;\n  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);\n  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);\n  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);\n\n  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;\n  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;\n  // Several tones at once: the colours run across the band, front to back, and drift along it.\n  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;\n  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);\n  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).\n  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));\n  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;\n\n  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));\n  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);\n  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);\n\n  // Weaker as it comes on and as it leaves the screen.\n  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));\n  float bodyA = intensity * uAlpha * entry;\n  float high = band * uAlpha * entry * uSwell;\n  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;\n  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);\n}", Vm;
function Hm() {
	if (Vm !== void 0) return Vm;
	Vm = null;
	let e = document.createElement("canvas"), t = e.getContext("webgl", {
		alpha: !0,
		antialias: !1,
		premultipliedAlpha: !0,
		depth: !1,
		stencil: !1
	});
	if (!t) return null;
	let n = (e, n) => {
		let r = t.createShader(e);
		return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
	}, r = n(t.VERTEX_SHADER, zm), i = n(t.FRAGMENT_SHADER, Bm), a = t.createProgram();
	if (!r || !i || !a) return null;
	if (t.attachShader(a, r), t.attachShader(a, i), t.linkProgram(a), !t.getProgramParameter(a, t.LINK_STATUS)) return console.warn("[sweep] the band shader failed to compile", t.getShaderInfoLog(i)), null;
	t.useProgram(a), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		1,
		-1,
		-1,
		1,
		1,
		1
	]), t.STATIC_DRAW);
	let o = t.getAttribLocation(a, "a");
	t.enableVertexAttribArray(o), t.vertexAttribPointer(o, 2, t.FLOAT, !1, 0, 0);
	let s = {};
	for (let e of /* @__PURE__ */ "uRes.uTime.uProgress.uAlpha.uTight.uTravel.uHue.uBrightness.uSwell.uCurve.uCenter.uFrom.uOrigin.uEdge.uWake.uLine.uDots.uDpr.uLinger.uUnder.uUnderR.uUnderA.uDusk.uTones.uStops.uC0.uC1.uC2.uC3.uPalA.uPalB.uPalC.uPalD".split(".")) s[e] = t.getUniformLocation(a, e);
	return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-sweep-band", ""), e.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", e.addEventListener("webglcontextlost", () => {
		e.remove(), Vm = void 0;
	}), Um(), Vm = {
		canvas: e,
		gl: t,
		at: s,
		hue: Math.random() * .4,
		born: performance.now()
	};
}
function Um() {
	if (document.querySelector("style[data-sweep-css]")) return;
	let e = document.createElement("style");
	e.setAttribute("data-sweep-css", ""), e.textContent = Im, document.head.appendChild(e);
}
function Wm(e) {
	let t = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT), n = t.nextNode();
	for (; n;) {
		let r = !0;
		if (!e.has(n) && !n.hasAttribute("data-glass-gather") && !n.hasAttribute("data-sweep-band")) {
			let t = getComputedStyle(n), i = t.getPropertyValue("view-transition-name");
			i && i !== "none" && (n.setAttribute("data-sweep-unnamed", ""), e.add(n)), r = t.display !== "none";
		}
		n = r ? t.nextNode() : Gm(t);
	}
}
function Gm(e) {
	do
		if (e.nextSibling()) return e.currentNode;
	while (e.parentNode());
	return null;
}
function Km(e) {
	for (let t of e) t.removeAttribute("data-sweep-unnamed");
	e.clear();
}
var qm, Jm = 334836, Ym = 9e6, Xm = {
	anticipation: 0,
	pull: 0,
	inhale: 0,
	gatherGlow: 0,
	gatherDots: 0
};
function Zm() {
	if (qm !== void 0) return qm;
	qm = null;
	let e = document.createElement("canvas"), t = new Nm(e, { alpha: !0 });
	if (!t.ok) return null;
	e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-sweep-band", ""), e.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
	let n = () => {
		let e = document.createElement("canvas");
		return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none", e;
	}, r = {
		canvas: e,
		renderer: t,
		pictures: [n(), n()],
		cut: null
	};
	e.addEventListener("webglcontextlost", () => {
		e.remove();
		for (let e of r.pictures) e.remove();
		qm = void 0;
	}), Um();
	try {
		let e = document.createElement("style");
		e.setAttribute("data-sweep-cut", ""), document.head.appendChild(e);
		let t = e.sheet;
		t && (t.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), t.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), r.cut = [t.cssRules[0], t.cssRules[1]]);
	} catch {}
	return qm = r, r;
}
var Qm = (e) => {
	let [t, n, r] = oh(e);
	return [
		t * 255,
		n * 255,
		r * 255
	];
}, $m = (e, t, n) => [
	e[0] + (t[0] - e[0]) * n,
	e[1] + (t[1] - e[1]) * n,
	e[2] + (t[2] - e[2]) * n
];
function eh(e, t) {
	if (e) {
		let [t, n, r, i] = [
			0,
			1,
			2,
			3
		].map((t) => Qm(e[t % e.length]));
		return {
			colors: [
				n,
				r,
				t,
				i,
				n,
				$m(r, i, .5),
				$m(n, t, .5)
			],
			ahead: i,
			behind: t
		};
	}
	let n = (e) => [
		0,
		1,
		2
	].map((n) => $(t.a[n] + t.b[n] * Math.cos(2 * Math.PI * (t.c[n] * e + t.d[n]))) * 255);
	return {
		colors: [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		].map((e) => n(e / 7)),
		ahead: $m(n(.2), [
			255,
			255,
			255
		], .45),
		behind: $m(n(.7), [
			0,
			0,
			0
		], .3)
	};
}
var th = null;
function nh(e) {
	if (!th) {
		let e = document.createElement("canvas");
		e.width = e.height = 1, th = e.getContext("2d", { willReadFrequently: !0 });
	}
	if (!th) return !1;
	th.clearRect(0, 0, 1, 1), th.fillStyle = e, th.fillRect(0, 0, 1, 1);
	let [t, n, r] = th.getImageData(0, 0, 1, 1).data, i = (e) => (e /= 255) <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
	return .2126 * i(t) + .7152 * i(n) + .0722 * i(r) > .3;
}
function rh({ point: e, keep: t, under: n, span: r, above: i, work: a, change: o, S: s, from: c, colors: l, taken: u, engine: d, w: f }) {
	uh = !0;
	let p = t instanceof HTMLElement ? t : null, m = p?.contains(document.activeElement) ? document.activeElement : null;
	p && (p.inert = !0);
	let h = () => {
		p && p.inert && (p.inert = !1, m?.isConnected && document.activeElement === document.body && m.focus({ preventScroll: !0 }));
	}, { canvas: g, renderer: _, pictures: v } = f, y = document.documentElement, b = innerWidth, x = innerHeight, S = u?.lean.canvas.isConnected ? u : null, C = !S, w = S ? S.lean : C ? null : fh(e, r, t, i), T = S?.gather ?? 0, E = S?.haze ?? 0, D = mh(t, e, s.sink, T), O = () => s.beat > 0 ? sh(s.beat) : void 0, k = c === "center", A = k ? "center" : c === "left" || c === "right" ? "horizontal" : "vertical", j = c === "right", M = c === "top", N = $(Math.sqrt(b * x / Jm), .6, 2.2), P = b / N, F = x / N, I = Yp(A), L = I;
	for (let [e, t] of Object.entries({
		...k && !C ? Xm : null,
		...s.wave
	})) typeof t == "number" && Number.isFinite(t) && (L[e] = t);
	I.palette = eh(l, s.palette), I.cornerRadius = 0, I.hairlineWidth /= Math.sqrt(N), I.particleSize /= Math.sqrt(N);
	let R = nh(Zf(document.body)), z = R ? Jp(I) : I, B = Xp(z), ee = ym(z), V = {
		data: new Float32Array(ee.length * 3),
		count: 0
	}, H = im(), te = {
		x: 0,
		y: 0,
		a: 0
	}, U = k && n?.isConnected ? n.getBoundingClientRect() : null, W = j ? b - e.x : e.x, ne = M ? x - e.y : e.y, re;
	if (k) re = U && U.width > 0 ? {
		x: U.left,
		y: U.top,
		w: U.width,
		h: U.height
	} : {
		x: W - 29 * N,
		y: ne - 29 * N,
		w: 58 * N,
		h: 58 * N
	};
	else if (A === "horizontal") {
		let e = x - 48 * N;
		re = {
			x: -20 * N,
			y: (x - e) / 2,
			w: 40 * N,
			h: e
		};
	} else {
		let e = b - 48 * N;
		re = {
			x: (b - e) / 2,
			y: x - 20 * N,
			w: e,
			h: 40 * N
		};
	}
	let ie = {
		x: re.x / N,
		y: re.y / N,
		w: re.w / N,
		h: re.h / N
	}, G = Math.min(2, devicePixelRatio || 1, Math.sqrt(Ym / (b * x))), ae = Math.max(1, Math.round(b * G)), oe = Math.max(1, Math.round(x * G)), se = (e) => e.hasAttribute("data-glass-skip") || e === t, K = (e, t) => {
		let n = v[e];
		n.isConnected || document.body.appendChild(n), (n.width !== ae || n.height !== oe) && (n.width = ae, n.height = oe);
		let r = n.getContext("2d");
		return r ? (r.setTransform(j ? -G : G, 0, 0, M ? -G : G, j ? ae : 0, M ? oe : 0), r.globalAlpha = 1, r.fillStyle = Zf(document.body), r.fillRect(0, 0, b, x), wf(r, document.body, {
			origin: {
				left: 0,
				top: 0
			},
			region: {
				left: 0,
				top: 0,
				right: b,
				bottom: x
			},
			skip: se
		}), _.setScreen(n, P, F, z.blur, t), !0) : !1;
	};
	g.width = ae, g.height = oe, g.style.width = `${b}px`, g.style.height = `${x}px`, g.style.transform = j || M ? `scale(${j ? -1 : 1}, ${M ? -1 : 1})` : "", _.clear();
	let ce = (e = 0, t = 0) => {
		let n = H.radius - 60;
		if (n <= 0) return "none";
		let r = [], i = (n, i) => r.push(`${(n - e).toFixed(1)}px ${(i - t).toFixed(1)}px`);
		for (let [e, t] of [
			[-.02, -.02],
			[1.02, -.02],
			[1.02, 1.02],
			[-.02, 1.02],
			[-.02, -.02]
		]) i(e * b, t * x);
		let a = Math.cos(H.tilt), o = Math.sin(H.tilt);
		for (let e = 0; e <= 56; e++) {
			let t = e / 56 * Math.PI * 2, r = ((Math.cos(t) >= 0 ? H.spine : -H.spine) + n * Math.cos(t)) / H.squash, s = n * Math.sin(t), c = (H.ox + a * r - o * s) * N, l = (H.oy + o * r + a * s) * N;
			i(j ? b - c : c, M ? x - l : l);
		}
		return `polygon(evenodd, ${r.join(", ")})`;
	}, le = 60 + z.swell + 12, ue = "waiting", de = performance.now(), fe = 0, q = 0, pe = 0, me = 1, he = {
		gather: T,
		haze: E
	}, J = !1, ge = null, Y = null, _e = /* @__PURE__ */ new Set(), ve = () => {
		for (let e of f.cut ?? []) e.style.clipPath = "";
	}, ye = () => {
		let e = !!ge && !H.hasCleared;
		ge?.skipTransition(), w?.end(), w = null, h(), e && J && (J = !1, K(1, "content"));
	}, be = (e) => {
		ye(), e instanceof PointerEvent && e.isPrimary && e.button === 0 && ch(e);
	}, xe = () => {
		ge = null, Y?.cancel(), Y = null, ve();
		for (let e of Rm) removeEventListener(e, be, !0);
		y.removeAttribute("data-sweep"), Km(_e), t?.removeAttribute("data-sweep-kept"), ue === "run" && ye();
	}, Se = () => {
		pe = performance.now(), me = he.gather, ue = "run";
	}, Ce = (e) => e.catch(() => {}).then(() => {
		ye(), J = !1, K(0, "content"), requestAnimationFrame(Se);
	}), we = () => {
		ue = "turn", w?.still(), K(0, "content"), document.body.appendChild(g), Wm(_e), y.setAttribute("data-sweep", ""), U && t?.setAttribute("data-sweep-kept", "");
		let e = Promise.resolve(), n = !1, r = document.startViewTransition(async () => {
			e = Promise.resolve().then(o), n = !await Promise.race([e.then(() => !0, () => !0), sh(Lm).then(() => !1)]), n || (J = K(1, "revealed"), Wm(_e));
		});
		ge = r, r.finished.catch(() => {}).then(xe), r.ready.then(() => {
			if (n) r.skipTransition(), Ce(e);
			else {
				if (U) try {
					Y = y.animate({ opacity: [1, 0] }, {
						duration: 1e3,
						fill: "both",
						easing: "linear",
						pseudoElement: "::view-transition-old(sweep-keep)"
					}), Y.pause();
				} catch {}
				for (let e of Rm) addEventListener(e, be, {
					capture: !0,
					passive: !0
				});
				Se();
			}
		}, () => void Ce(e));
	}, Te = () => {
		w?.end(), w = null, D.end(), ge?.skipTransition(), ve(), _.lost || _.clear(), g.remove(), uh = !1, h();
	};
	Promise.all([a, sh(C ? 0 : s.gather)]).then(O).then(() => {
		fe = performance.now(), q = he.gather, ue = "snap";
	}, Te);
	let Ee = U ? Math.max(...[U.left, U.right].flatMap((e) => [U.top, U.bottom].map((t) => Math.hypot(e - (U.left + U.width / 2), t - (U.top + U.height / 2))))) : 0;
	return d.drive(() => {
		if (!uh) return !1;
		let e = performance.now(), { gather: t, haze: n } = he;
		if (C && ue === "snap") return we(), !0;
		if (C && ue === "waiting") return !0;
		if (ue === "waiting" || ue === "snap") {
			let r = $((e - de) / (s.gather + s.beat));
			if (t = T + Math.max(0, s.hold - T) * ih(r) * r, n = E, ue === "snap") {
				let r = Math.max(s.strike, q), i = r > 0 ? s.snap * (1 - q / r) : 0, a = i > 0 ? $((e - fe) / i) : 1;
				if (t = q + (r - q) * ah(a), n = E + (1 - E) * ih(a), a >= 1) return he = {
					gather: t,
					haze: n
				}, w?.lean(t, n), D.to(t), we(), !0;
			}
		} else if (ue === "run") {
			if (_.lost) return Te(), !1;
			let r = e - pe, i = $(r / (B * 1e3)), a = Math.max(0, 1 - Math.max(0, r - z.anticipation * 1e3) / Math.max(1, s.letGo)) ** 2;
			if (t = me * a, n = Math.min(1, me) * a, i >= 1) return Te(), !1;
			if (fm(i, ie, P, F, z, null, H), ge) {
				if (H.hasCleared) ye();
				else if (f.cut) {
					f.cut[0].style.clipPath = ce();
					let e = w?.canvas.getBoundingClientRect();
					f.cut[1].style.clipPath = e ? ce(e.left, e.top) : "";
				}
				Y && (Y.currentTime = ih($((H.radius * N - Ee - 24) / (.3 * x))) * 1e3);
			}
			let o = 0;
			for (let e of ee) bm(e, H, ie, z, te), te.a <= .002 || (V.data[o * 3] = te.x, V.data[o * 3 + 1] = te.y, V.data[o * 3 + 2] = Math.floor(e.size * 10) + Math.min(te.a, .999), o++);
			V.count = o, _.setSize(P, F), _.setBlur(z.blur), _.render(H, z, hm(i * B, P, F, 0, z.rimPulse), V, {
				floor: 0,
				gain: 1,
				round: !0,
				same: !J,
				light: R,
				release: J ? le : 0
			});
		}
		return he = {
			gather: t,
			haze: n
		}, w?.lean(t, n), D.to(t), !0;
	}), !0;
}
var ih = (e) => e * e * (3 - 2 * e), ah = (e) => 1 - (1 - e) ** 3, oh = (e) => {
	let t = e.replace("#", ""), n = parseInt(t.length === 3 ? t.replace(/./g, "$&$&") : t, 16) || 0;
	return [
		(n >> 16) / 255,
		(n >> 8 & 255) / 255,
		(n & 255) / 255
	];
}, sh = (e) => new Promise((t) => setTimeout(t, e));
function ch(e) {
	let t = (t) => {
		if (r(), t.target !== document.documentElement) return;
		let n = document.elementFromPoint(e.clientX, e.clientY);
		n instanceof HTMLElement && n !== document.documentElement && (t.stopImmediatePropagation(), n.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), n.click());
	}, n = setTimeout(() => r(), 1500), r = () => {
		clearTimeout(n), removeEventListener("click", t, !0);
	};
	addEventListener("click", t, !0);
}
function lh({ zone: e, along: t, lag: n, center: r, sideways: i, far: a }) {
	let o = n + e, s = Math.ceil((o + e + 1.5 * t) / 4), c = s * 4, l = document.createElement("canvas");
	l.width = i ? s : 96, l.height = i ? 96 : s;
	let u = l.getContext("2d");
	if (!u) return null;
	let d = u.createImageData(l.width, l.height);
	for (let t = 0; t < 96; t++) {
		let c = $(((t + .5) / 96 - r) / .5, -1, 1), u = o - n * c * c;
		for (let n = 0; n < s; n++) {
			let r = $(((n + .5) * 4 - u + e) / (2 * e)), o = a ? s - 1 - n : n;
			d.data[(i ? t * l.width + o : o * l.width + t) * 4 + 3] = Math.round(255 * r * r * (3 - 2 * r));
		}
	}
	u.putImageData(d, 0, 0);
	let f = l.toDataURL("image/png"), p = new Image();
	return p.src = f, p.decode?.().catch(() => {}), {
		url: f,
		length: c,
		crest: o,
		read: p
	};
}
var uh = !1, dh = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, fh = (e, t, n, r) => Up(e, {
	span: t ?? Math.min(innerWidth, innerHeight),
	keep: n,
	soft: ph(n),
	above: r,
	skip: n && ((e) => e === n)
}), ph = (e) => {
	if (!e?.hasAttribute("data-sweep-keep")) return 0;
	let t = getComputedStyle(e);
	return Math.max(0, Math.min(parseFloat(t.paddingTop), parseFloat(t.paddingRight), parseFloat(t.paddingBottom), parseFloat(t.paddingLeft)) || 0);
};
function mh(e, t, n, r) {
	let i = n > 0 && e instanceof HTMLElement ? e : null;
	if (!i) return {
		to: (e) => {},
		end: () => {}
	};
	let a = i.getBoundingClientRect(), o = {
		origin: i.style.transformOrigin,
		transform: i.style.transform
	};
	return i.style.transformOrigin = `${t.x - a.left}px ${t.y - a.top}px`, {
		to: (e) => void (i.style.transform = `scale(${(1 / (1 + n * jp.pull * Math.max(0, e - r))).toFixed(4)})`),
		end: () => {
			i.style.transformOrigin = o.origin, i.style.transform = o.transform;
		}
	};
}
var hh = null;
function gh({ at: e, keep: t, under: n = t, span: r, above: i, tune: a, work: o, change: s, ...c }) {
	let l = {
		...Fm,
		...a
	}, u = c.from ?? l.from, d = c.colors === void 0 ? l.colors : c.colors, f = hh;
	hh = null;
	let p = dh() && !uh ? ip() : null, m = p && l.look === "wave" ? Zm() : null;
	if (p && m) return rh({
		point: e,
		keep: t,
		under: n,
		span: r,
		above: i,
		work: o,
		change: s,
		S: l,
		from: u,
		colors: d?.length ? d : null,
		taken: f,
		engine: p,
		w: m
	});
	let h = p && Hm();
	if (!p || !h) return f?.lean.end(), !1;
	uh = !0;
	let g = t instanceof HTMLElement ? t : null, _ = g?.contains(document.activeElement) ? document.activeElement : null;
	g && (g.inert = !0);
	let { canvas: v, gl: y, at: b } = h, x = document.documentElement, S = innerWidth, C = innerHeight, w = Math.min(2, devicePixelRatio || 1), T = f?.lean.canvas.isConnected ? f : null, E = T ? T.lean : fh(e, r, t, i), D = T?.gather ?? 0, O = T?.haze ?? 0, k = mh(t, e, l.sink, D), A = () => l.beat > 0 ? sh(l.beat) : void 0, j = d?.length ? d : null, M = u === "center", N = u === "left" || u === "right", P = u === "bottom" || u === "right", F = l.wake > 0 && !!j, I = Math.max(.2, l.linger), L = F ? I : Math.max(.2, Math.sqrt(4.6 / l.tight)), R = Math.hypot(Math.max(e.x, S - e.x), Math.max(e.y, C - e.y)) / C, z = M ? {
		start: 0,
		end: R + L
	} : {
		start: -.2,
		end: 1 + L + l.curve
	}, B = $(N ? e.y / C : e.x / S), ee = (e, t) => {
		let n = P ? 1 - t : t;
		return N ? [n * S, e * C] : [e * S, n * C];
	}, V = (t, n = 0, r = 0) => {
		let i = z.start + (z.end - z.start) * t, a = [], o = (e, t) => a.push(`${(e - n).toFixed(1)}px ${(t - r).toFixed(1)}px`);
		if (M) {
			for (let [e, t] of [
				[-.02, -.02],
				[1.02, -.02],
				[1.02, 1.02],
				[-.02, 1.02],
				[-.02, -.02]
			]) o(e * S, t * C);
			for (let t = 0; t <= 48; t++) {
				let n = t / 48 * Math.PI * 2;
				o(e.x + Math.cos(n) * i * C, e.y + Math.sin(n) * i * C);
			}
			return `polygon(evenodd, ${a.join(", ")})`;
		}
		for (let e = 0; e <= 32; e++) {
			let t = -.02 + 1.04 * e / 32, n = $((t - B) / .5, -1, 1);
			o(...ee(t, i - l.curve * n * n));
		}
		return o(...ee(1.02, i + 3)), o(...ee(-.02, i + 3)), `polygon(${a.join(", ")})`;
	}, H = N ? S : C, te = M ? 0 : Math.max(0, l.soft) * .5 * H / Math.sqrt(l.tight), U = te > 0 ? lh({
		zone: te,
		along: H,
		lag: l.curve * H,
		center: B,
		sideways: N,
		far: P
	}) : null, W = ((M ? R : 1 + l.curve + te / H) - z.start) / (z.end - z.start);
	v.width = Math.round(S * w), v.height = Math.round(C * w), v.style.width = `${S}px`, v.style.height = `${C}px`, y.viewport(0, 0, v.width, v.height), y.uniform2f(b.uRes, v.width, v.height), y.uniform1f(b.uTight, l.tight), y.uniform2f(b.uTravel, z.start, z.end), y.uniform1f(b.uHue, h.hue), y.uniform1f(b.uBrightness, x.getAttribute("data-theme") === "dark" ? l.dim : l.brightness), y.uniform1f(b.uSwell, l.swell), y.uniform1f(b.uCurve, l.curve), y.uniform1f(b.uCenter, B), y.uniform1f(b.uFrom, Pm.indexOf(u)), y.uniform2f(b.uOrigin, e.x * w, e.y * w), y.uniform1f(b.uEdge, l.edge * w), y.uniform1f(b.uTones, l.tones), y.uniform1f(b.uWake, l.wake * w), y.uniform1f(b.uLine, Math.max(.5, l.line) * w), y.uniform1f(b.uDots, l.dots), y.uniform1f(b.uDpr, w), y.uniform1f(b.uLinger, I);
	let ne = M && n ? n.getBoundingClientRect() : null, re = () => {
		let e = n?.isConnected ? n.getBoundingClientRect() : null;
		if (!n || !e || e.width <= 0) return;
		let t = Math.min(e.width / 2, e.height / 2, parseFloat(getComputedStyle(n).borderTopLeftRadius) || 0);
		y.uniform4f(b.uUnder, (e.left + e.width / 2) * w, (e.top + e.height / 2) * w, e.width / 2 * w, e.height / 2 * w), y.uniform1f(b.uUnderR, t * w);
	};
	y.uniform4f(b.uUnder, 0, 0, 0, 0), ne && re();
	let ie = ne ? Math.max(Math.hypot(ne.left - e.x, ne.top - e.y), Math.hypot(ne.right - e.x, ne.top - e.y), Math.hypot(ne.left - e.x, ne.bottom - e.y), Math.hypot(ne.right - e.x, ne.bottom - e.y)) : 0, G = [(ie + 24) / (z.end * C), (ie + 24) / (z.end * C) + .3 / z.end].map((e) => $(e, 0, .98)), ae = (e) => 1 - ih($((e - G[0]) / Math.max(.001, G[1] - G[0])));
	if (y.uniform1f(b.uStops, +!!j), j) for (let e = 0; e < 4; e++) y.uniform3f(b[`uC${e}`], ...oh(j[e % j.length]));
	let { a: oe, b: se, c: K, d: ce } = l.palette;
	y.uniform3f(b.uPalA, oe[0], oe[1], oe[2]), y.uniform3f(b.uPalB, se[0], se[1], se[2]), y.uniform3f(b.uPalC, K[0], K[1], K[2]), y.uniform3f(b.uPalD, ce[0], ce[1], ce[2]), y.clearColor(0, 0, 0, 0), y.clear(y.COLOR_BUFFER_BIT), document.body.appendChild(v);
	let le = l.hold >= l.strike, ue = "waiting", de = performance.now(), fe = 0, q = 0, pe = 0, me = 1, he = 1, J = {
		gather: D,
		haze: O,
		progress: 0,
		strength: 0
	}, ge = null, Y = [], _e = /* @__PURE__ */ new Set(), ve = () => {
		ge?.skipTransition(), E?.end(), E = null;
	}, ye = (e) => {
		ve(), e instanceof PointerEvent && e.isPrimary && e.button === 0 && ch(e);
	}, be = () => {
		ge = null;
		for (let e of Y) e.cancel();
		Y = [];
		for (let e of Rm) removeEventListener(e, ye, !0);
		x.removeAttribute("data-sweep"), Km(_e), t?.removeAttribute("data-sweep-kept"), ue === "run" && ve();
	}, xe = () => {
		pe = performance.now(), me = J.strength, he = J.gather, ue = "run";
	}, Se = () => {
		ue = "turn", E?.still(), Wm(_e), x.setAttribute("data-sweep", ""), ne && t?.setAttribute("data-sweep-kept", "");
		let e = Promise.resolve(), n = !1, r = document.startViewTransition(async () => {
			e = Promise.resolve().then(s), n = !await Promise.race([e.then(() => !0, () => !0), sh(Lm).then(() => !1)]), n || Wm(_e);
		});
		ge = r, r.finished.catch(() => {}).then(be), r.ready.then(() => {
			if (n) {
				r.skipTransition(), e.catch(() => {}).then(() => {
					ve(), requestAnimationFrame(xe);
				});
				return;
			}
			let t = (e, t = 0, n = 0) => {
				try {
					let r = x.animate({ clipPath: [V(0, t, n), V(1, t, n)] }, {
						duration: 1e3,
						fill: "both",
						easing: "linear",
						pseudoElement: e
					});
					r.pause(), Y.push(r);
				} catch {}
			}, i = (e, t = 0, n = 0) => {
				if (!U) return !1;
				try {
					let r = (e) => {
						let r = (z.start + (z.end - z.start) * e) * H - U.crest, i = P ? H - r - U.length : r;
						return N ? `${(i - t).toFixed(1)}px ${-n}px` : `${-t}px ${(i - n).toFixed(1)}px`;
					}, i = N ? `${U.length}px ${C}px` : `${S}px ${U.length}px`, a = `url("${U.url}")`, o = x.animate({
						maskImage: [a, a],
						maskSize: [i, i],
						maskRepeat: ["no-repeat", "no-repeat"],
						maskPosition: [r(0), r(1)]
					}, {
						duration: 1e3,
						fill: "both",
						easing: "linear",
						pseudoElement: e
					});
					return o.pause(), Y.push(o), !0;
				} catch {
					return !1;
				}
			}, a = (e, n = 0, r = 0) => void (i(e, n, r) || t(e, n, r));
			a("::view-transition-old(root)");
			let o = E?.canvas.getBoundingClientRect();
			if (o && a("::view-transition-new(sweep-lean)", o.left, o.top), ne) try {
				let e = x.animate({
					opacity: [
						1,
						1,
						0,
						0
					],
					offset: [
						0,
						G[0],
						G[1],
						1
					]
				}, {
					duration: 1e3,
					fill: "both",
					easing: "linear",
					pseudoElement: "::view-transition-old(sweep-keep)"
				});
				e.pause(), Y.push(e);
			} catch {}
			for (let e of Rm) addEventListener(e, ye, {
				capture: !0,
				passive: !0
			});
			xe();
		}, () => e.catch(() => {}).then(() => {
			ve(), xe();
		}));
	}, Ce = () => {
		E?.end(), E = null, k.end(), ge?.skipTransition(), v.remove(), uh = !1, g && (g.inert = !1, _?.isConnected && document.activeElement === document.body && _.focus({ preventScroll: !0 }));
	};
	return Promise.all([o, sh(l.gather)]).then(A).then(() => {
		fe = performance.now(), q = J.gather, ue = "snap";
	}, Ce), p.drive(() => {
		if (!uh) return !1;
		let e = performance.now(), { gather: t, haze: n, progress: r, strength: i } = J, a = {
			along: 0,
			ring: 0
		};
		if (ue === "waiting" || ue === "snap") {
			let a = $((e - de) / (l.gather + l.beat));
			if (t = D + Math.max(0, l.hold - D) * ih(a) * a, n = le ? Math.max(O, Math.min(1, t)) : O, i = (le ? 1 : .55) * ih(a), r = l.peek * ih(a), ue === "snap") {
				let r = Math.max(l.strike, q), a = r > 0 ? l.snap * (1 - q / r) : 0, o = a > 0 ? $((e - fe) / a) : 1;
				t = q + (r - q) * ah(o), n = O + (1 - O) * ih(o), i = Math.max(i, ih(o)), o >= 1 && Se();
			}
		} else if (ue === "run") {
			let o = e - pe, s = $(o / l.run), c = Math.max(0, 1 - o / l.release) ** 2;
			t = he * c, n = Math.min(1, he) * c;
			let u = l.rippleRun > 0 ? $(o / l.rippleRun) : 1;
			a = {
				along: jp.peek + (1 - jp.peek) * (1 - (1 - u) ** 2.4),
				ring: l.ripple * (1 - u) ** 1.2 * ih($(o / l.ramp))
			}, r = l.peek + (1 - l.peek) * (1 - (1 - s) ** 2.4), i = (F ? 1 - ih($((s - .7) / .3)) : (1 - s) ** 1.2) * (me + (1 - me) * ih($(o / l.ramp)));
			for (let e of Y) e.currentTime = $(r) * 1e3;
			if (ge && r >= W && ve(), s >= 1) return Ce(), !1;
		}
		return J = {
			gather: t,
			haze: n,
			progress: r,
			strength: i
		}, E?.lean(t, n), k.to(t), E?.ripple(a.along, a.ring), y.uniform1f(b.uTime, (e - h.born) / 1e3), y.uniform1f(b.uProgress, r), y.uniform1f(b.uAlpha, $(i * l.alpha, 0, 1.5)), y.uniform1f(b.uUnderA, ue === "run" ? ae(r) : 1), y.uniform1f(b.uDusk, $(l.dusk) * $(t)), ne && re(), y.clear(y.COLOR_BUFFER_BIT), y.drawArrays(y.TRIANGLE_STRIP, 0, 4), !0;
	}), !0;
}
function _h(e, t = Fm.from) {
	let n = e.getBoundingClientRect(), r = t === "center" && e.matches("[role=\"slider\"]"), i = {
		x: r ? n.right - n.height / 2 : n.left + n.width / 2,
		y: n.top + n.height / 2
	}, a = 0;
	for (let e of document.querySelectorAll("[data-sweep-above]")) a = Math.max(a, e.getBoundingClientRect().bottom);
	let o = a < i.y ? a : 0, s = t === "top" ? {
		x: i.x,
		y: o
	} : t === "bottom" ? {
		x: i.x,
		y: innerHeight
	} : t === "left" ? {
		x: 0,
		y: i.y
	} : t === "right" ? {
		x: innerWidth,
		y: i.y
	} : i, c = t === "center" && a < i.y ? (i.y - a) / jp.reach : 1e400, l = r && e.querySelector("[data-glass-slide=\"disc\"]") || e;
	return {
		at: s,
		keep: e.closest("[data-sweep-keep]") ?? e,
		under: l,
		span: Math.min(innerWidth, innerHeight, c),
		above: o,
		from: t
	};
}
// ui/src/components/liquid-glass/glass-action-button.tsx
var vh = {
	sm: {
		host: "h-8 pl-4 text-[13px]",
		drop: "size-8 [&_svg]:size-3.5",
		apart: 52,
		merged: 30,
		cap: 32
	},
	md: {
		host: "h-10 pl-5 text-sm",
		drop: "size-10 [&_svg]:size-4",
		apart: 65,
		merged: 36,
		cap: 40
	},
	lg: {
		host: "h-12 pl-6 text-[15px]",
		drop: "size-12 [&_svg]:size-[18px]",
		apart: 78,
		merged: 42,
		cap: 48
	}
}, yh = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
}, bh = {
	duration: .25,
	gap: .01
}, xh = .25, Sh = .54, Ch = .6, wh = "\n@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}\n[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}\n@keyframes glass-fade{from{opacity:0}}\n@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}\n", Th = (e) => `linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, Eh = {
	maskImage: `${Th("to right")},${Th("to bottom")}`,
	maskComposite: "intersect",
	WebkitMaskImage: `${Th("to right")},${Th("to bottom")}`,
	WebkitMaskComposite: "source-in"
}, Dh = { scale: "var(--glass-bend, 1)" }, Oh = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", kh = {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": !0
}, Ah = () => /* @__PURE__ */ (0, X.jsxs)("svg", {
	...kh,
	strokeWidth: "2",
	children: [/* @__PURE__ */ (0, X.jsx)("path", { d: "M4 12h14" }), /* @__PURE__ */ (0, X.jsx)("path", { d: "m11 5 7 7-7 7" })]
}), jh = () => /* @__PURE__ */ (0, X.jsx)("svg", {
	...kh,
	strokeWidth: "2.5",
	"data-glass-spin": "",
	children: /* @__PURE__ */ (0, X.jsx)("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" })
}), Mh = () => /* @__PURE__ */ (0, X.jsx)("svg", {
	...kh,
	strokeWidth: "2.5",
	children: /* @__PURE__ */ (0, X.jsx)("path", {
		"data-glass-draw": "",
		d: "M4.5 12.75l6 6 9-13.5"
	})
});
function Nh({ children: e, onAction: t, onActionError: n, pendingLabel: r, successLabel: i, errorLabel: a, resetAfter: o = 0, resetKey: s, icon: c, sweep: l = !1, material: u = "clear", size: d = "md", tint: f, disabled: p = !1, className: m = "", type: h = "button", ...g }) {
	let _ = vh[d], [v, y] = (0, k.useState)("idle"), [b, x] = (0, k.useState)(!1), [S, C] = (0, k.useState)(!1), [w, T] = (0, k.useState)(), [E, D] = (0, k.useState)(0), O = (0, k.useRef)(null), A = (0, k.useRef)(!0), j = v === "pending" ? r ?? e : v === "success" ? i ?? e : b ? a ?? e : e;
	(0, k.useEffect)(() => {
		let e = O.current;
		if (!e) return;
		let t = new ResizeObserver(() => T(e.offsetWidth));
		return t.observe(e), () => t.disconnect();
	}, []), (0, k.useEffect)(() => (A.current = !0, () => {
		A.current = !1;
	}), []), (0, k.useEffect)(() => {
		if (v !== "success" || !o) return;
		let e = setTimeout(() => y("idle"), o);
		return () => clearTimeout(e);
	}, [v, o]);
	let M = (0, k.useRef)(0), N = (0, k.useRef)(s);
	(0, k.useEffect)(() => {
		Object.is(N.current, s) || (N.current = s, M.current++, y("idle"), x(!1));
	}, [s]);
	let P = (e) => {
		if (v !== "idle" || p) return;
		let r = ++M.current, i = () => A.current && r === M.current;
		C(!0), x(!1), y("pending");
		let a = new Promise((e) => e(t())), o = () => {
			i() && (y("success"), D((e) => e + 1));
		}, s = (e) => {
			i() && (y("idle"), x(!0)), n?.(e);
		}, c = l === !0 ? {} : l || null;
		if (!c) return void a.then(o, s);
		let d = () => {
			let e;
			return (0, ii.flushSync)(() => {
				o(), e = c.change?.();
			}), e;
		}, f = _h(e, c.from);
		u === "clear" && (f.under = null), gh({
			...f,
			colors: c.colors,
			tune: c.tune,
			work: a,
			change: d
		}) ? a.catch(s) : a.then(d, s);
	}, F = S ? { "data-glass-in": "" } : {}, I = typeof j == "string", L = S ? I ? bh.duration + bh.gap * Math.max(0, Array.from(j).length - 1) : xh : 0, R = Math.max(L, S ? Sh : 0) + Ch;
	return /* @__PURE__ */ (0, X.jsxs)("button", {
		type: h,
		"data-glass-host": "",
		"data-glass-tempo": "quick",
		"data-state": v,
		"aria-busy": v === "pending",
		"aria-disabled": v !== "idle" || void 0,
		disabled: p,
		onClick: (e) => P(e.currentTarget),
		style: { paddingRight: _.merged },
		className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${_.host} ${yh[u]} ${m}`,
		...g,
		children: [
			/* @__PURE__ */ (0, X.jsx)(Dp, {
				material: u,
				tint: f,
				droplet: v === "idle" ? "apart" : "merged",
				pulse: E,
				pulseHold: R
			}),
			/* @__PURE__ */ (0, X.jsx)("style", {
				href: "liquid-glass-letters",
				precedence: "default",
				children: wh
			}),
			/* @__PURE__ */ (0, X.jsxs)("span", {
				"aria-hidden": !0,
				className: `relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${Oh}`,
				style: {
					width: w,
					...Eh,
					...Dh
				},
				children: [/* @__PURE__ */ (0, X.jsx)("span", {
					ref: O,
					className: "invisible absolute",
					children: j
				}), I ? /* @__PURE__ */ (0, X.jsx)("span", { children: Array.from(j, (e, t) => /* @__PURE__ */ (0, X.jsx)("span", {
					...S ? { "data-glass-letter": "" } : {},
					style: { "--glass-c": t },
					children: e
				}, t)) }, v) : /* @__PURE__ */ (0, X.jsx)("span", {
					...F,
					children: j
				}, v)]
			}),
			/* @__PURE__ */ (0, X.jsx)("span", {
				"aria-hidden": !0,
				className: `shrink-0 transition-[width] ${Oh}`,
				style: { width: v === "idle" ? _.apart - _.merged : 0 }
			}),
			v === "idle" && /* @__PURE__ */ (0, X.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-fallback": "",
				className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",
				style: { right: _.cap }
			}),
			/* @__PURE__ */ (0, X.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-drop": "",
				className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${Oh} ${_.drop}`,
				style: {
					...Dh,
					translate: v === "idle" ? void 0 : "-3px"
				},
				children: /* @__PURE__ */ (0, X.jsx)("span", {
					className: "flex",
					...F,
					children: v === "pending" ? /* @__PURE__ */ (0, X.jsx)(jh, {}) : v === "success" ? /* @__PURE__ */ (0, X.jsx)(Mh, {}) : c ?? /* @__PURE__ */ (0, X.jsx)(Ah, {})
				}, v)
			}),
			/* @__PURE__ */ (0, X.jsx)("span", {
				className: "sr-only",
				children: e
			}),
			/* @__PURE__ */ (0, X.jsx)("span", {
				role: "status",
				className: "sr-only",
				children: v === "pending" ? r ?? "" : v === "success" ? i ?? "" : b ? a ?? "" : ""
			})
		]
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/layout.js
var Ph = (e) => e.transform !== "none" || e.translate !== "none" || e.scale !== "none" || e.rotate !== "none";
function Fh(e, t) {
	for (let n = e; n && n !== t;) {
		if (n !== e && (n.scrollLeft || n.scrollTop) || Ph(getComputedStyle(n))) return !0;
		n = n.parentElement;
	}
	return !1;
}
function Ih(e, t) {
	let n = {
		x: e.offsetLeft + t.clientLeft,
		y: e.offsetTop + t.clientTop
	};
	if (t === e.ownerDocument.body || Fh(e, t)) return n;
	let r = e.getBoundingClientRect(), i = t.getBoundingClientRect(), a = Rh(t), o = (r.left - i.left) * a.width / i.width + t.scrollLeft, s = (r.top - i.top) * a.height / i.height + t.scrollTop;
	return {
		x: Math.abs(o - n.x) < 1 ? o : n.x,
		y: Math.abs(s - n.y) < 1 ? s : n.y
	};
}
function Lh(e) {
	let t = 0, n = 0;
	for (let r = e; r; r = r.offsetParent) {
		let e = r.offsetParent;
		if (!e) {
			t += r.offsetLeft, n += r.offsetTop;
			continue;
		}
		let i = Ih(r, e);
		t += i.x, n += i.y;
	}
	return {
		x: t,
		y: n
	};
}
function Rh(e) {
	let t = getComputedStyle(e), n = (...e) => e.reduce((e, n) => e + (parseFloat(t.getPropertyValue(n)) || 0), 0), r = t.boxSizing !== "border-box", i = parseFloat(t.width) + (r ? n("padding-left", "padding-right", "border-left-width", "border-right-width") : 0), a = parseFloat(t.height) + (r ? n("padding-top", "padding-bottom", "border-top-width", "border-bottom-width") : 0);
	return {
		width: Number.isFinite(i) ? i : e.offsetWidth,
		height: Number.isFinite(a) ? a : e.offsetHeight
	};
}
function zh(e, t) {
	let n = Lh(e), r = Lh(t), i = n.x - r.x - t.clientLeft, a = n.y - r.y - t.clientTop, { width: o, height: s } = Rh(e), c = {
		width: t.scrollWidth,
		height: t.scrollHeight
	};
	return {
		left: i,
		top: a,
		width: o,
		height: s,
		right: c.width - (i + o),
		bottom: c.height - (a + s)
	};
}
// node_modules/@ui-sdk/core/dist/foundation/selection/indicator.js
function Bh(e) {
	let t = () => {
		let t = e.list(), n = e.active();
		e.write(n && t ? zh(n, t) : void 0);
	}, n = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(t), r = /* @__PURE__ */ new Set(), i = () => {
		let i = e.list(), a = new Set(i ? [i, ...i.querySelectorAll(e.itemSelector)] : []);
		for (let e of r) a.has(e) || (r.delete(e), n?.unobserve(e));
		for (let e of a) r.has(e) || (r.add(e), n?.observe(e));
		t();
	}, a = e.subscribe(i);
	return queueMicrotask(i), () => {
		a(), n?.disconnect();
	};
}
function Vh(e, t, n) {
	if (!e || !t) return "none";
	let [r, i] = n === "vertical" ? [e.top, t.top] : [e.left, t.left];
	return i === r ? "none" : n === "vertical" ? i > r ? "down" : "up" : i > r ? "right" : "left";
}
// node_modules/@ui-sdk/core/dist/foundation/focus/roving-focus.js
ri();
function Hh() {
	let e;
	return (t, n) => (e === void 0 && n && (e = t), e === t);
}
function Uh(e, t) {
	let { store: n } = e, r = t.key, i = t.remember ?? !0, a = ge(), o = Hh(), s = null, c = !1, l = (e) => {
		c = !0, n.set({ [r]: e }), c = !1;
	}, u = null, d = null, f = () => t.orientation?.() ?? "vertical", p = (e) => t.disabled?.(e) ?? !1, m = (e) => t.focusable?.(e) ?? !0, h = (e) => t.preferred?.(e) ?? !1;
	function g(e = h) {
		let t = a.list();
		return !t.length || u && !t.some(({ part: e }) => e.key === u.key && m(e)) ? void 0 : Ti(t.map(({ part: t }) => ({
			key: t.key,
			disabled: p(t),
			focusable: m(t),
			preferred: e(t)
		})), s);
	}
	function _() {
		let e = g();
		e !== void 0 && l(e);
	}
	let v = !1, y = !1;
	function b(e) {
		y ||= e, v || (v = !0, Wt(() => {
			v = !1, _(), C(), y && t.onItemsChange?.(), y = !1;
		}));
	}
	function x(e, t) {
		let n = u = {
			key: e,
			from: t
		}, r = s;
		i && (s = e), l(e), setTimeout(() => {
			C(), u === n && (u = null, s === e && (s = r), b(!1));
		});
	}
	let S = (e) => (e.focus(), e.ownerDocument.activeElement === e);
	function C() {
		if (!u) return;
		let e = a.list().find(({ part: e }) => e.key === u.key);
		if (!e || !m(e.part)) return;
		let t = e.el.ownerDocument.activeElement;
		(t !== u.from && t !== null && t !== e.el.ownerDocument.body || S(e.el)) && (u = null);
	}
	let w = n.get()[r];
	e.onDestroy(n.subscribe(() => {
		let e = w;
		w = n.get()[r], w === null && e !== null && !c && (s = null), w === e && a.size() && b(!1);
	}));
	function T() {
		return a.list().filter(({ part: e }) => m(e)).map(({ part: e, el: t }) => ({
			key: e.key,
			props: e.props,
			el: t
		}));
	}
	let E = {
		bind(e, t) {
			let o = a.add({
				key: t.key,
				el: e,
				part: t
			});
			if (u?.left && u.from === e) {
				let i = u.key;
				u.key = t.key, s === i && (s = t.key), n.get()[r] === i && l(t.key), e.ownerDocument.activeElement === e && (d = e);
			}
			let c = () => {
				d = e, i && E.remember(t.key);
			}, f = () => {
				d === e && (d = null);
			};
			e.addEventListener("focus", c), e.addEventListener("blur", f);
			let m = p(t), g = h(t), _ = tr(t, () => {
				(p(t) !== m || h(t) !== g) && (m = p(t), g = h(t), b(!1));
			});
			return b(!0), () => {
				_(), e.removeEventListener("focus", c), e.removeEventListener("blur", f);
				let i = e.ownerDocument, a = !!i && (i.activeElement === e || d === e && i.activeElement === i.body);
				if (d === e && (d = null), o(), a && !u && n.get()[r] === t.key) {
					let n = u = {
						key: t.key,
						from: e,
						left: !0
					};
					setTimeout(() => {
						u === n && (u = null, b(!1));
					});
				}
				b(!0);
			};
		},
		tabIndex(e, n) {
			let i = e[r] ?? null;
			if (i !== null) return i === n.key ? "0" : "-1";
			let a = t.claims ? t.claims(e, n) : !p(n) && m(n);
			return o(n.key, a) ? "0" : "-1";
		},
		keydown(e, n) {
			if (e.defaultPrevented || e.altKey) return;
			let r = T(), i = r.find((e) => e.el === n);
			if (!i) return;
			let a = ti(n), o;
			if (t.move) o = t.move(e, {
				from: i,
				items: r,
				rtl: a
			});
			else if (!e.ctrlKey && !e.metaKey) {
				let n = Ci(e.key, f(), a);
				n !== void 0 && (o = r[Di(r.indexOf(i), n, r.length, t.loop?.() ?? !1)]?.key);
			}
			if (o === void 0) return;
			e.preventDefault();
			let s = r.find((e) => e.key === o);
			return (!s || s !== i && !S(s.el)) && x(o, n), {
				key: o,
				from: i.key,
				shift: e.shiftKey
			};
		},
		items: T,
		focus(e) {
			if (e !== void 0) {
				let t = a.list().find(({ part: t }) => t.key === e);
				if (t && m(t.part) && S(t.el)) return;
				x(e, typeof document > "u" ? null : document.activeElement);
				return;
			}
			let t = a.list();
			(t.find((e) => e.key === w) ?? t[0])?.el.focus();
		},
		remember(e) {
			i && (s = e, l(e));
		},
		check: _,
		stopFor: (e) => a.list().some(({ part: t }) => e(t)) ? g(e) : void 0
	};
	return E;
}
// node_modules/@ui-sdk/core/dist/components/radio/radio-api.js
function Wh(e, t = {}) {
	let n = e.value === void 0 ? e.defaultValue ?? null : e.value;
	return {
		value: n,
		initial: n,
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		form: e.form,
		formDisabled: !1,
		stop: null,
		exiting: [],
		...t
	};
}
function Gh(e) {
	return {
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		form: e.form,
		...e.defaultValue === void 0 ? {} : { initial: e.defaultValue },
		...e.value === void 0 ? {} : { value: e.value }
	};
}
var Kh = (e) => e instanceof HTMLButtonElement;
function qh(e, t = {
	group: "group",
	item: "root"
}) {
	let { id: n, store: r, options: i, element: a, props: o } = e, s = Xr(e), c = !1, l = (e) => !e.props?.disabled && !Ie(r.get()), u = Uh(e, {
		slot: t.item,
		key: "stop",
		remember: !1,
		disabled: (e) => !l(e),
		focusable: l,
		preferred: (e) => r.get().value === e.key,
		claims: (e, t) => (e.value ?? t.key) === t.key,
		move(e, { from: t, items: n, rtl: r }) {
			if (e.shiftKey) return;
			let a = wi(e.key, r);
			if (a !== void 0) return n[Di(n.indexOf(t), a, n.length, i().loop ?? !0)].key;
		}
	}), d = (e, t, n) => [...n.filter((e) => e !== t), ...e !== null && p(e) && !n.includes(e) ? [e] : []];
	Vt(e, ["exiting", "stop"], (e, t) => {
		if (!("value" in e) || e.value === t.value) return;
		let n = e.value ?? null, r = u.stopFor((e) => e.key === n);
		return {
			exiting: d(t.value, n, t.exiting),
			...r !== void 0 && { stop: r }
		};
	});
	let f = r.get().value;
	r.subscribe(() => {
		let { value: e, exiting: t } = r.get();
		if (e === f) return;
		let n = f;
		f = e, c = !0, r.set({ exiting: d(n, e, t) }), u.check();
	});
	let p = (e) => !!a("indicator", e)?.isConnected, m = () => {
		let e = a(t.group);
		if (Se(e)) return e;
		let { value: n } = r.get();
		return n === null ? void 0 : a("input", n);
	}, h = {
		id: n,
		getValue: () => r.get().value,
		isChanged: () => c,
		setValue(e, { reason: n = "imperative", event: i } = {}) {
			let a = {
				reason: n,
				event: i
			}, c = r.get();
			if (Ie(c) || c.readOnly || e !== null && o(t.item, e)?.disabled) return !1;
			let l = s("value", e, a);
			return l && n !== "restore" && Ae(m()), l;
		},
		focus: () => u.focus(),
		form: () => Se(a(t.group))?.form ?? wo(e, "input")[0]?.el?.form ?? null,
		internal: {
			check: (e, t) => h.setValue(e, t),
			reset() {
				be(i().value, i().defaultValue) || s("value", r.get().initial, { reason: "reset" });
			},
			restore(e) {
				s("value", e || null, { reason: "restore" });
			},
			setFormDisabled(e) {
				r.set({ formDisabled: e });
			},
			finishExit(e) {
				r.set({ exiting: r.get().exiting.filter((t) => t !== e) });
			},
			roving: u,
			group: () => a(t.group),
			radio: (e) => a(t.item, e),
			itemProps: (e) => o(t.item, e) ?? {},
			anchor: () => (u.items()[0] ?? wo(e, t.item)[0])?.el,
			onKeyDown(e, t) {
				if (e.altKey || e.ctrlKey || e.metaKey) return;
				if (e.key === "Enter") {
					e.preventDefault(), e.repeat || ke(h.form());
					return;
				}
				if (e.key === " ") {
					Kh(t) || e.preventDefault();
					return;
				}
				let n = u.keydown(e, t);
				n && n.key !== n.from && !r.get().readOnly && h.setValue(n.key, {
					reason: "list-navigation",
					event: e
				});
			}
		}
	};
	return h;
}
var Jh = qh;
function Yh(e, t, n) {
	return {
		checked: e.value === t,
		disabled: !!n.disabled || Ie(e),
		readOnly: e.readOnly,
		required: e.required
	};
}
function Xh(e, t, n) {
	let { checked: r, disabled: i } = Yh(e, t, n);
	return {
		"data-checked": r ? "" : void 0,
		"data-unchecked": r ? void 0 : "",
		"data-disabled": i ? "" : void 0,
		"data-readonly": e.readOnly ? "" : void 0,
		"data-required": e.required ? "" : void 0
	};
}
// node_modules/@ui-sdk/core/dist/components/radio/radio-parts.js
function Zh(e, t, n) {
	let r = ze(e, {
		value: () => n.get().value,
		state: () => n.get().value ?? "",
		restore: t.internal.restore,
		valueMissing: () => n.get().required && n.get().value === null,
		message: () => we("radio"),
		anchor: t.internal.anchor,
		focus: t.focus,
		reset: t.internal.reset,
		disabled: t.internal.setFormDisabled,
		subscribe: n.subscribe
	}), i = (n) => {
		n.target === e && t.focus();
	}, a = null, o = (e) => {
		a = Ie(n.get()) ? e.target?.closest?.("label") ?? null : null;
	}, s = (t) => {
		let n = a;
		a = null;
		let r = t.target;
		n?.control === r && r !== e && r.blur();
	}, c = e.ownerDocument;
	return e.addEventListener("click", i), e.addEventListener("focusin", s), c.addEventListener("pointerdown", o, !0), () => {
		r(), e.removeEventListener("click", i), e.removeEventListener("focusin", s), c.removeEventListener("pointerdown", o, !0);
	};
}
var Qh = (e) => ({
	"aria-orientation": e.orientation,
	"data-orientation": e.orientation,
	"aria-required": e.required ? "true" : void 0,
	"aria-readonly": e.readOnly ? "true" : void 0,
	"aria-disabled": Ie(e) ? "true" : void 0,
	"data-disabled": Ie(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0
});
function $h(e, t, n = () => ({})) {
	return {
		group: e({
			role: "radiogroup",
			keys: { none: "Focus stays on a radio, whose keydown handles them." },
			state: t,
			attrs: Qh,
			bind: (e, { api: t, store: n }) => Zh(e, t, n)
		}),
		item: e({
			role: "radio",
			focus: "roving",
			keys: [
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
				"Enter",
				" "
			],
			props: {
				value: "string",
				disabled: "boolean"
			},
			selects: Dn({
				value: ({ key: e }) => [e, null],
				stop: ({ key: e }) => [e, null],
				exiting: []
			}),
			state: (e, { key: t, props: n }) => Yh(e, t, n),
			attrs: (e, { key: t, props: r, api: i }) => {
				let { checked: a, disabled: o } = Yh(e, t, r);
				return {
					type: "button",
					"aria-checked": String(a),
					disabled: r.disabled ? "" : void 0,
					"aria-disabled": o ? "true" : void 0,
					tabindex: o ? r.disabled ? void 0 : "-1" : i.internal.roving.tabIndex(e, {
						key: t,
						props: r
					}),
					...Xh(e, t, r),
					...n(e, t, i)
				};
			},
			press({ api: e, key: t, props: n }, r) {
				r?.preventDefault(), n.disabled || e.internal.check(t, {
					reason: "item-press",
					event: r
				});
			},
			on: {
				mousedown: (e, { store: t, key: n, props: r }) => {
					Yh(t.get(), n, r).disabled && e.preventDefault();
				},
				keydown: (e, { api: t, el: n }) => t.internal.onKeyDown(e, n),
				keyup: (e, { api: t, el: n, key: r, props: i }) => {
					e.key === " " && !Kh(n) && !i.disabled && t.internal.check(r, {
						reason: "item-press",
						event: e
					});
				}
			},
			bind(e, t) {
				let n = t.api.internal.roving.bind(e, t), r = He(e);
				return () => {
					r(), n();
				};
			}
		}),
		input: e({
			props: {
				value: "string",
				disabled: "boolean"
			},
			attrs: (e, { id: t, key: n, props: r }) => ({
				type: "radio",
				name: e.name ?? (e.required ? t : void 0),
				value: n,
				form: e.form,
				checked: e.initial === n ? "" : void 0,
				required: e.required ? "" : void 0,
				disabled: e.disabled || r.disabled ? "" : void 0,
				"aria-hidden": "true",
				tabindex: "-1",
				style: Me
			}),
			bind: (e, { api: t, store: n, key: r }) => Re(e, {
				checked: () => n.get().value === r,
				subscribe: n.subscribe,
				focus: t.focus,
				control: () => t.internal.radio(r),
				activate: (e) => {
					t.internal.itemProps(r).disabled || t.internal.check(r, {
						reason: "item-press",
						event: e
					});
				},
				reset: t.internal.reset,
				disabled: t.internal.setFormDisabled
			})
		})
	};
}
// node_modules/@ui-sdk/core/dist/components/segmented-control/segmented-control.js
var eg = {
	group: "root",
	item: "item"
}, tg = [
	"left",
	"right",
	"top",
	"bottom",
	"width",
	"height"
], ng = (e) => Si(e.orientation, "horizontal"), rg = /* @__PURE__ */ xr({
	name: "segmented-control",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		loop: "boolean",
		orientation: "string",
		controller: "value"
	},
	state: (e) => Wh(e, {
		orientation: ng(e),
		direction: "none"
	}),
	sync: (e) => ({
		...Gh(e),
		orientation: ng(e)
	}),
	api: (e) => Jh(e, eg),
	slots: (e) => {
		let { group: t, item: n, input: r } = $h(e, (e) => ({
			value: e.value,
			disabled: Ie(e),
			readOnly: e.readOnly,
			required: e.required,
			orientation: e.orientation ?? "horizontal"
		}));
		return {
			root: t,
			item: n,
			input: r,
			indicator: e({
				role: "presentation",
				state: (e) => ({
					value: e.value,
					orientation: e.orientation ?? "horizontal",
					direction: e.direction ?? "none"
				}),
				attrs: (e) => ({
					"data-orientation": e.orientation,
					"data-activation-direction": e.direction ?? "none"
				}),
				bind(e, { api: t, store: n }) {
					let r = n.get().value, i = (e) => e === null ? void 0 : t.internal.radio(e)?.getBoundingClientRect();
					return Bh({
						list: () => t.internal.group() ?? e.parentElement,
						active: () => {
							let { value: e } = n.get();
							return e === null ? void 0 : t.internal.radio(e);
						},
						itemSelector: "[role=\"radio\"]",
						subscribe: (t) => n.subscribe(() => {
							if (n.get().value === r) return;
							let a = Vh(i(r), i(n.get().value), n.get().orientation ?? "horizontal");
							r = n.get().value, e.setAttribute("data-activation-direction", a), n.set({ direction: a }), t();
						}),
						write(t) {
							for (let n of tg) t ? e.style.setProperty(`--segmented-control-indicator-${n}`, `${t[n]}px`) : e.style.removeProperty(`--segmented-control-indicator-${n}`);
						}
					});
				}
			})
		};
	},
	agent: {
		actions: ["setValue"],
		closed: !0
	}
}), ig = k.createContext(null), ag = () => () => {}, og = () => 0;
function sg(e, t) {
	let n = e ? () => wr(e.instance) : og;
	return k.useSyncExternalStore(e ? e.instance.subscribe : ag, n, n), e ? {
		name: e.name,
		disabled: e.disabled,
		props: (n) => {
			let r = n["aria-labelledby"], i = od(e, "control", {
				id: (t ?? n).id,
				describedBy: n["aria-describedby"]
			}, {
				...n,
				id: void 0,
				"aria-labelledby": Gn(r) ? void 0 : r
			});
			return {
				...i,
				"aria-labelledby": i["aria-labelledby"] ?? r,
				"data-slot": n["data-slot"]
			};
		}
	} : null;
}
function cg(e, t) {
	let n = Bu(t), r = k.isValidElement(n) ? n.props["aria-describedby"] : void 0;
	if (r === void 0 || !k.isValidElement(n)) return [e, n];
	let i = k.cloneElement(n, { "aria-describedby": void 0 });
	return [{
		...e,
		"aria-describedby": r
	}, i];
}
function lg(e, t, n, r) {
	return !e && !r ? n : (i, a) => {
		let [o, s] = e ? cg(i, n) : [i, n];
		return k.createElement(k.Fragment, null, Vu(t, e ? e.props(o) : o, s, a), r);
	};
}
// node_modules/@ui-sdk/react/dist/segmented-control.js
var ug = Nd(rg, { indicator: "span" });
function dg({ value: e, defaultValue: t, onValueChange: n, disabled: r, readOnly: i, required: a, name: o, form: s, loop: c, orientation: l, controller: u, debug: d, render: f, ...p }) {
	let m = sg(k.useContext(ig));
	return Md(Zu(rg, {
		value: e,
		defaultValue: t,
		onValueChange: n,
		disabled: r || m?.disabled,
		readOnly: i,
		required: a,
		name: o ?? m?.name,
		form: s,
		loop: c,
		orientation: l,
		controller: u,
		debug: d
	}), "root", {}, {
		...p,
		render: lg(m, "div", f)
	});
}
function fg(e) {
	return Md(rg, "input", e, {}, "input");
}
function pg({ value: e, disabled: t, render: n, ...r }) {
	let i = /* @__PURE__ */ (0, X.jsx)(fg, {
		value: e,
		disabled: t
	});
	return Md(rg, "item", {
		value: e,
		disabled: t
	}, {
		...r,
		render: lg(null, "button", n, i)
	}, "button");
}
ug.Indicator;
// ui/src/components/liquid-glass/glass-lens.tsx
var mg = 80, hg = mg * 1.35 / 120, gg = .12, _g = .35, vg = 100, yg = 80;
function bg(e, t, n) {
	let r = getComputedStyle(e).borderTopLeftRadius;
	return r.endsWith("%") ? Math.min(t, n) * parseFloat(r) / 100 : parseFloat(r) || 0;
}
var xg = /* @__PURE__ */ new WeakMap();
function Sg(e, t, n, r, i, a, o, s) {
	let c = xg.get(t);
	c || xg.set(t, c = /* @__PURE__ */ new Map());
	let l = c.get(n);
	if (!l) {
		let e = t.cloneNode(!0);
		e.removeAttribute("class"), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(a)), e.setAttribute("height", String(o)), e.style.color = n, l = new Image(), l.onload = s, l.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, c.set(n, l);
	}
	l.complete && l.naturalWidth && e.drawImage(l, r, i, a, o);
}
var Cg = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function wg(e, t, n, r, i, a) {
	let o = n.getBoundingClientRect(), s;
	try {
		s = Intl.getCanonicalLocales(document.documentElement.lang)[0];
	} catch {}
	let c = (n) => {
		if (n instanceof HTMLCanvasElement || n.hasAttribute("data-glass-highlight")) return;
		let l = getComputedStyle(n);
		if (l.display === "none" || l.visibility === "hidden") return;
		let u = n.getBoundingClientRect(), d = u.left - o.left, f = u.top - o.top;
		if (n instanceof SVGSVGElement) {
			if (u.width < 1 || u.height < 1) return;
			Sg(e, n, i(l.color), d, f, u.width, u.height, a), Sg(t, n, r, d, f, u.width, u.height, a);
		} else {
			if (l.display !== "contents" && u.width > 1 && u.height > 1) {
				let t = Math.min(parseFloat(l.borderTopLeftRadius) || 0, u.width / 2, u.height / 2);
				Cg(l.backgroundColor) && (e.beginPath(), e.roundRect(d, f, u.width, u.height, t), e.fillStyle = l.backgroundColor, e.fill());
				let n = parseFloat(l.borderTopWidth) || 0;
				n > 0 && l.borderTopStyle !== "none" && Cg(l.borderTopColor) && (e.beginPath(), e.roundRect(d + n / 2, f + n / 2, u.width - n, u.height - n, Math.max(0, t - n / 2)), e.lineWidth = n, e.strokeStyle = l.borderTopColor, e.stroke());
			}
			for (let a of n.childNodes) if (a instanceof Element) c(a);
			else if (a.nodeType === Node.TEXT_NODE && a.textContent?.trim()) {
				let n = document.createRange();
				n.selectNodeContents(a);
				let c = n.getBoundingClientRect();
				if (c.width < 1) continue;
				let u = a.textContent.trim(), d = l.textTransform === "uppercase" ? u.toLocaleUpperCase(s) : l.textTransform === "lowercase" ? u.toLocaleLowerCase(s) : u;
				for (let [n, a] of [[e, i(l.color)], [t, r]]) {
					n.font = `${l.fontStyle} ${l.fontWeight} ${l.fontSize} ${l.fontFamily}`, n.letterSpacing = l.letterSpacing === "normal" ? "0px" : l.letterSpacing, n.textAlign = "left", n.textBaseline = "alphabetic";
					let e = n.measureText(d);
					n.fillStyle = a, n.fillText(d, c.left - o.left, c.top - o.top + (c.height - e.fontBoundingBoxAscent - e.fontBoundingBoxDescent) / 2 + e.fontBoundingBoxAscent);
				}
			}
		}
	};
	c(n);
}
function Tg({ value: e, orientation: t, disabled: n = !1 }) {
	let r = (0, k.useRef)(null), i = (0, k.useRef)(null);
	return (0, k.useEffect)(() => {
		let e = r.current, a = e?.parentElement, o = e?.getContext("2d"), s = n ? null : ip();
		if (!e || !a || !o || !s) return;
		let c = window.matchMedia("(prefers-reduced-motion: reduce)"), l = null, u = !1, d = !1, f = !1, p = -1, m = !1, h = null, g = null, _ = !1, v = !1, y = 0, b = 0, x = null, S = [
			0,
			0,
			0
		], C = [
			1,
			1,
			1
		], w = "white", T = [
			1,
			1,
			1
		], E = (e) => {
			let [t, n, r] = e.map((e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4);
			return .2126 * t + .7152 * n + .0722 * r;
		}, D = (e) => {
			let t = s.resolveColor(e), n = E([
				0,
				1,
				2
			].map((e) => Q(T[e], t[e], t[3]))), r = E(T);
			return (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
		}, O = (e) => D(w) >= D(e) ? w : e, k = {
			x: 0,
			v: 0
		}, A = {
			x: 0,
			v: 0
		}, j = {
			x: 0,
			v: 0
		}, M = {
			x: 0,
			v: 0
		}, N = {
			x: 0,
			v: 0
		}, P = {
			x: 0,
			v: 0
		}, F = {
			x: 1,
			v: 0
		}, I = (e) => {
			k.x = e.x, A.x = e.y, j.x = e.w, M.x = e.h, N.x = e.r ?? Math.min(e.w, e.h) / 2, k.v = A.v = j.v = M.v = N.v = 0;
		}, L = () => [...a.querySelectorAll("[role=\"radio\"], [role=\"tab\"]")].map((e) => {
			let t = a.getBoundingClientRect(), n = e.getBoundingClientRect();
			return {
				el: e,
				x: n.left - t.left + n.width / 2,
				y: n.top - t.top + n.height / 2,
				w: n.width,
				h: n.height
			};
		}), R = (e) => e.length >= 2 && Math.min(...e.map((e) => e.x + e.w / 2)) > Math.max(...e.map((e) => e.x - e.w / 2)) && Math.max(...e.map((e) => e.y)) - Math.min(...e.map((e) => e.y)) > .5, z = () => {
			if (t === "vertical" || t === "horizontal") d = t === "vertical";
			else {
				let e = a.getAttribute("aria-orientation") ?? a.getAttribute("data-orientation");
				d = e === "vertical" || e === "horizontal" ? e === "vertical" : R(L());
			}
			a.style.touchAction = d ? "pan-x" : "pan-y";
		}, B = (e, t, n, r, i) => {
			if (d) {
				let e = n.map((e) => e.y);
				return {
					x: r.x,
					y: $(t, Math.min(...e), Math.max(...e)),
					w: r.w,
					h: r.h,
					r: i
				};
			}
			let a = n.map((e) => e.x);
			return {
				x: $(e, Math.min(...a), Math.max(...a)),
				y: r.y,
				w: r.w,
				h: r.h,
				r: i
			};
		}, ee = (e, t, n = L()) => {
			let r = d && R(n), i = null, a = 1e400;
			for (let o of n) {
				let n = d ? Math.abs(o.y - t) + (r ? 0 : Math.max(0, Math.abs(o.x - e) - o.w / 2) * 4) : Math.abs(o.x - e) + Math.abs(o.y - t) * 4;
				n < a && (a = n, i = o);
			}
			return i;
		}, V = () => {
			u = !1, P.x = P.v = 0, _ = v = !1, F.x = 1, F.v = 0, x?.cancel(), x = null, l && I(l), delete a.dataset.glassMoving, delete a.dataset.glassTraveling, U.dirty = !0, setTimeout(() => {
				let e = a.querySelector("[data-glass-highlight]")?.parentElement;
				!u && e && (w = getComputedStyle(e).color);
			}, 400);
		}, H = !1, te = () => {
			!u && l && (I(l), u = !0);
		}, U = {
			canvas: e,
			ctx: o,
			dirty: !1,
			visible: !1,
			step: (e, t) => {
				if (!u || !l) return !1;
				if (t) return V(), !1;
				let n = l, r = h !== null || g !== null;
				if (r) {
					let e = L(), t = h ?? k.x, r = g ?? A.x, i = ee(t, r, e);
					i && e.length && (n = B(t, r, e, i, l.r));
				} else _ && (n = {
					x: k.x,
					y: A.x,
					w: j.x,
					h: M.x,
					r: l.r
				});
				let i = r ? Pf.drag : Pf.slide, o = Ef(k, n.x, i, e), c = Ef(A, n.y, i, e), p = Ef(j, n.w, i, e), m = Ef(M, n.h, i, e), y = n.r !== null && Ef(N, n.r, i, e), b = !r && Math.hypot(k.x - n.x, A.x - n.y) > (d ? l.h : l.w) * .06;
				!H || b || f || _ || v || s.light(U, { brief: !0 }), H = b;
				let x = f || b || _;
				!x || v ? delete a.dataset.glassTraveling : "glassMoving" in a.dataset && (a.dataset.glassTraveling = "");
				let S = Ef(P, +!!x, Pf.press, e), C = Ef(F, +!v, Pf.press, e);
				if (v && F.x < .02) return V(), !1;
				let w = o || c || p || m || S || y || C;
				return w || f || _ || s.lit(U) || V(), w;
			},
			lens: () => {
				if (!u || !l) return null;
				let t = $(F.x, 0, 1.15);
				if (t < .02) return null;
				let n = $(P.x, -.12, 1.15), r = $(P.x), i = 1 - r, o = Math.max(l.h, M.x), c = Math.round(o * .3 + 6), d = Math.round(o * 1.1 + 8), f = a.getBoundingClientRect(), p = M.x / mg * t, m = 1 + _g * n, h = j.x / 2 * (1 + gg * n) * t, g = M.x / 2 * m * t, _ = Q(mg * .42, 62 * hg, r), v = l.r === null, y = v ? 999 : Math.min(N.x * m * t, h, g);
				return {
					left: -16,
					top: -c,
					width: a.offsetWidth + 32,
					height: a.offsetHeight + c + d,
					unit: p,
					cx: 16 + k.x,
					cy: c + A.x,
					hx: h,
					hy: g,
					radius: y,
					bodyX: 0,
					bevel: v ? _ : Math.min(_, y / p * 1.2),
					band: v ? void 0 : _ * .35,
					shadow: .12 * Q(.55, 1, r),
					shadowSoftness: 34 * hg * Q(.6, 1, r),
					shadowOffset: 22 * hg * Q(.5, 1, r),
					strength: r,
					color: S,
					surface: C,
					edgeClear: 0,
					refraction: {
						paint: (e, t) => {
							e.translate(16, c), t.translate(16, c), wg(e, t, a, w, O, () => {
								U.dirty = !0, s.wake();
							});
						},
						refract: Q(6, 37, r) * hg * Q(.06, 1, r),
						magnify: .12 * r,
						dispersion: .12 * r,
						blurCenter: Q(.35, 4, i),
						blurEdge: Q(2.2, 4, i),
						frost: i
					},
					cursorLight: !0,
					pointerLight: !0,
					reflection: {
						height: o,
						paint: (t, n) => {
							Tf(t, document.body, {
								left: f.left - 16,
								top: f.top - c,
								width: a.offsetWidth + 32,
								height: a.offsetHeight + c + d
							}, n, {
								skip: (t) => t === e || t.hasAttribute("data-glass-skip"),
								onStale: () => {
									U.dirty = !0, s.wake();
								}
							});
						}
					},
					screenX: f.left + k.x,
					screenY: f.top + A.x
				};
			},
			drawn: () => {
				!u || "glassMoving" in a.dataset || (a.dataset.glassMoving = "", a.dataset.glassTraveling = "");
			},
			lost: () => {
				clearTimeout(y), clearTimeout(b), f = !1, p = -1, h = g = null, V();
			}
		}, W = () => {
			let e = a.querySelector("[data-glass-highlight]"), t = e?.parentElement;
			if (!e || !t) return null;
			let n = a.getBoundingClientRect(), r = t.getBoundingClientRect();
			if (r.width < 2 || r.height < 2) return null;
			let i = s.resolveColor(getComputedStyle(e).backgroundColor);
			S = [
				i[0],
				i[1],
				i[2]
			];
			let o = s.resolveColor(Zf(a.parentElement));
			C = [
				o[0],
				o[1],
				o[2]
			];
			let c = s.resolveColor(getComputedStyle(a).backgroundColor);
			T = [
				Q(o[0], c[0], c[3]),
				Q(o[1], c[1], c[3]),
				Q(o[2], c[2], c[3])
			];
			let l = getComputedStyle(t);
			u || (w = l.color);
			let d = bg(e, r.width, r.height);
			(l.overflowX !== "visible" || l.overflowY !== "visible") && (d = Math.max(d, bg(t, r.width, r.height)));
			let f = r.width, p = r.height;
			return {
				x: r.left - n.left + f / 2,
				y: r.top - n.top + p / 2,
				w: f,
				h: p,
				r: d >= Math.min(f, p) / 2 - .5 ? null : d
			};
		}, ne = (e) => {
			let t = w, n = l, r = W();
			r && n && Math.abs(r.x - n.x) < .5 && Math.abs(r.y - n.y) < .5 && Math.abs(r.w - n.w) < .5 && Math.abs(r.h - n.h) < .5 && r.r === n.r || (_ && (_ = v = !1, clearTimeout(b), x?.cancel(), x = null), !e || m || !r || !n || !U.visible || c.matches ? (l = r, u && !f && V()) : (w = t, te(), l = r, s.wake()));
		};
		i.current = ne, ne(!1);
		let re = 0, ie = 0, G = !1, ae = (e) => e.clientX - a.getBoundingClientRect().left, oe = (e) => e.clientY - a.getBoundingClientRect().top, se = () => {
			if (y = 0, !f || u || !l || !U.visible) return;
			let e = L();
			if (!e.length) return;
			let t = h ?? re, n = g ?? ie, r = ee(t, n, e);
			if (!r) return;
			I(B(t, n, e, r, l.r)), F.x = F.v = 0, P.x = 1, P.v = 0, _ = u = !0, h = t, g = n;
			let i = a.querySelector("[data-glass-highlight]");
			x = i?.animate([{ opacity: getComputedStyle(i).opacity }, { opacity: 0 }], {
				duration: 140,
				easing: "ease-out",
				fill: "both"
			}) ?? null, s.wake();
		}, K = () => {
			b = 0, _ && !f && (v = !0, x?.reverse(), s.wake());
		}, ce = (e) => {
			if (e.pointerId !== p) return;
			let t = ae(e), n = oe(e);
			!G && Math.abs(d ? n - ie : t - re) < 4 || (G = !0, d ? g = n : h = t, y && (clearTimeout(y), se()), s.wake());
		}, le = (e) => {
			if (e.pointerId === p) {
				if (p = -1, removeEventListener("pointermove", ce), removeEventListener("pointerup", le), removeEventListener("pointercancel", le), clearTimeout(y), y = 0, f = !1, G && (h !== null || g !== null) && e.type === "pointerup") {
					let e = ee(h ?? k.x, g ?? A.x);
					e && !e.el.querySelector("[data-glass-highlight]") ? (e.el.dispatchEvent(new MouseEvent("mousedown", {
						bubbles: !0,
						cancelable: !0,
						button: 0
					})), e.el.click()) : _ = !1;
				}
				_ && (e.type === "pointercancel" ? K() : b = window.setTimeout(K, yg)), h = g = null, s.wake();
			}
		}, ue = (e) => {
			if (m = !1, e.button !== 0 || p !== -1 || c.matches || !l || !U.visible) return;
			let t = e.target instanceof Element ? e.target.closest("[role=\"radio\"], [role=\"tab\"]") : null;
			t && (clearTimeout(y), clearTimeout(b), v && V(), z(), f = !0, p = e.pointerId, G = !1, re = ae(e), ie = oe(e), !u && !t.querySelector("[data-glass-highlight]") && !t.matches(":disabled, [aria-disabled=\"true\"], [data-disabled]") ? y = window.setTimeout(se, vg) : te(), addEventListener("pointermove", ce), addEventListener("pointerup", le), addEventListener("pointercancel", le), s.wake());
		}, de = () => {
			m = !0;
		}, fe = (e) => {
			p !== -1 && e.preventDefault();
		};
		a.addEventListener("pointerdown", ue), a.addEventListener("keydown", de, { capture: !0 }), a.addEventListener("dragstart", fe);
		let q = a.style.touchAction;
		z();
		let pe = new MutationObserver(() => z());
		pe.observe(a, {
			attributes: !0,
			attributeFilter: ["aria-orientation", "data-orientation"]
		});
		let me = new IntersectionObserver(([e]) => {
			U.visible = e.isIntersecting;
		});
		me.observe(a);
		let he = new ResizeObserver(() => {
			z(), u || ne(!1);
		});
		return he.observe(a), s.add(U), () => {
			s.remove(U), o.clearRect(0, 0, e.width, e.height), me.disconnect(), he.disconnect(), pe.disconnect(), a.removeEventListener("pointerdown", ue), a.removeEventListener("keydown", de, { capture: !0 }), a.removeEventListener("dragstart", fe), removeEventListener("pointermove", ce), removeEventListener("pointerup", le), removeEventListener("pointercancel", le), clearTimeout(y), clearTimeout(b), x?.cancel(), a.style.touchAction = q, i.current = null, delete a.dataset.glassMoving, delete a.dataset.glassTraveling;
		};
	}, [n, t]), (0, k.useEffect)(() => {
		i.current?.(!0);
	}, [e]), /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(Ep, {}), /* @__PURE__ */ (0, X.jsx)("canvas", {
		ref: r,
		"aria-hidden": !0,
		style: {
			position: "absolute",
			zIndex: 30,
			maxWidth: "none",
			pointerEvents: "none",
			width: 0,
			height: 0
		}
	})] });
}
// ui/src/components/liquid-glass/glass-tabs.tsx
var Eg = {
	sm: "h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5",
	md: "h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4",
	lg: "h-10 px-4 text-sm gap-2 [&_svg]:size-4"
}, Dg = {
	sm: "rounded-[18px]",
	md: "rounded-[20px]",
	lg: "rounded-[24px]"
};
function Og({ options: e, value: t, onValueChange: n, orientation: r = "horizontal", name: i, size: a = "md", highlightClassName: o = "bg-white dark:bg-neutral-700", className: s = "", ...c }) {
	let l = r === "vertical", u = /(^|\s)!?rounded-/.test(s) ? "" : l ? Dg[a] : "rounded-full";
	return /* @__PURE__ */ (0, X.jsxs)(dg, {
		"aria-label": c["aria-label"],
		value: t,
		onValueChange: (e) => {
			e !== null && n(e);
		},
		orientation: r,
		name: i,
		"data-glass-host": "",
		className: `relative isolate inline-flex ${l ? "flex-col items-stretch" : "items-center"} gap-1 ${u} bg-black/[0.05] p-1 dark:bg-white/[0.08] ${s}`,
		children: [/* @__PURE__ */ (0, X.jsx)(Tg, {
			value: t,
			orientation: r
		}), e.map((e) => {
			let n = e.value === t;
			return /* @__PURE__ */ (0, X.jsxs)(pg, {
				value: e.value,
				"aria-label": e["aria-label"],
				className: `relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] [&_svg]:shrink-0 ${Eg[a]} ${n ? "text-neutral-900 dark:text-white [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400" : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"}`,
				children: [
					n && /* @__PURE__ */ (0, X.jsx)("span", {
						"aria-hidden": !0,
						"data-glass-highlight": "",
						className: `absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 ${o}`
					}),
					e.icon && /* @__PURE__ */ (0, X.jsx)("span", {
						className: "relative z-20 flex",
						children: e.icon
					}),
					e.label !== void 0 && e.label !== null && e.label !== "" && /* @__PURE__ */ (0, X.jsx)("span", {
						className: "relative z-20",
						children: e.label
					})
				]
			}, e.value);
		})]
	});
}
// ui/src/components/liquid-glass/glass-badge.tsx
var kg = 80, Ag = kg * 1.35 / 120, jg = 3.5, Mg = 1.6;
function Ng({ children: e, dotColor: t, speed: n = .4, tint: r = .82, className: i = "" }) {
	let a = (0, k.useRef)(null);
	return (0, k.useEffect)(() => {
		let i = a.current, o = i?.parentElement, s = i?.getContext("2d"), c = ip();
		if (!i || !o || !s || !c) return;
		let l = 0, u = 0, d = [
			1,
			1,
			1
		], f = "blue", p = "white", m = "white", h = "600 12px sans-serif", g = 0, _ = !1, v = 1, y = !1, b = {
			canvas: document.createElement("canvas"),
			small: document.createElement("canvas"),
			stale: !0,
			at: 0
		}, x = () => {
			l = o.offsetWidth, u = o.offsetHeight;
			let e = c.resolveColor(Zf(o.parentElement));
			d = [
				e[0],
				e[1],
				e[2]
			];
			let n = "glassReady" in o.dataset;
			n && delete o.dataset.glassReady;
			let r = getComputedStyle(o), i = c.resolveColor(r.backgroundColor);
			n && (o.dataset.glassReady = ""), f = Yf([
				i[0],
				i[1],
				i[2]
			]), p = r.color, m = t ?? r.color, h = `${r.fontWeight} ${r.fontSize} ${r.fontFamily}`, b.stale = !0;
		}, S = {
			canvas: i,
			ctx: s,
			dirty: !0,
			visible: !1,
			step: (e, t) => (_ = t, t || !S.visible ? !1 : (v += ((y ? jg : 1) - v) * Math.min(1, e * Mg), g += e * n * v, !0)),
			lens: (t) => {
				if ((t || !l) && x(), l < 2 || u < 2) return null;
				let n = Math.round(u * .9 + 6), i = o.getBoundingClientRect();
				return {
					left: -6,
					top: -8,
					width: l + 12,
					height: u + 8 + n,
					unit: u / kg,
					cx: 6 + l / 2,
					cy: 8 + u / 2,
					hx: l / 2,
					hy: u / 2,
					radius: 999,
					bodyX: 0,
					bevel: kg * .42,
					shadow: .1,
					shadowSoftness: 30 * Ag,
					shadowOffset: 12 * Ag,
					strength: 1,
					color: d,
					surface: d,
					edgeClear: 0,
					refraction: {
						paint: (t) => {
							let a = t.getTransform().a;
							t.translate(6, 8);
							let s = performance.now(), v = t.canvas.width, y = t.canvas.height;
							if (b.stale || s - b.at > 500) {
								b.stale = !1, b.at = s;
								let e = Math.max(1, Math.round(v / 4)), t = Math.max(1, Math.round(y / 4));
								b.small.width = e, b.small.height = t;
								let r = b.small.getContext("2d");
								r && (r.setTransform(a / 4, 0, 0, a / 4, 6 * a / 4, 8 * a / 4), r.fillStyle = Yf(d), r.fillRect(-6, -8, v, y), wf(r, o.offsetParent ?? document.body, {
									origin: {
										left: i.left,
										top: i.top
									},
									region: {
										left: i.left - 6,
										top: i.top - 8,
										right: i.right + 6,
										bottom: i.bottom + n
									},
									skip: (e) => e === o,
									onStale: () => {
										b.stale = !0, S.dirty = !0, c.wake();
									}
								}));
							}
							t.save(), t.setTransform(1, 0, 0, 1, 0, 0), t.imageSmoothingQuality = "high", t.drawImage(b.small, 0, 0, v, y), t.restore(), t.globalAlpha = r, t.fillStyle = f, t.fillRect(-6, -8, l + 12, u + 8 + n), t.globalAlpha = 1, t.font = h, t.textBaseline = "middle", t.fillStyle = p;
							let x = u / 2 + .5;
							if (_) {
								t.textAlign = "center", t.fillText(e, l / 2, x);
								return;
							}
							let C = t.measureText(e).width + 12;
							t.textAlign = "left";
							for (let n = -(g % 1 * C) - C; n < l + C; n += C) t.fillStyle = p, t.fillText(e, n + 6, x), t.fillStyle = m, t.fillRect(n - 2, u / 2 - 1.5, 4, 4);
						},
						refract: 22 * Ag,
						magnify: .1,
						dispersion: .12,
						blurCenter: 0,
						blurEdge: 2.2,
						frost: 0
					},
					cursorLight: !0,
					pointerLight: !0,
					reflection: r > .6 ? void 0 : {
						height: u,
						paint: (e, t) => {
							Tf(e, document.body, {
								left: i.left - 6,
								top: i.top - 8,
								width: l + 12,
								height: u + 8 + n
							}, t, {
								skip: (e) => e === o || e.hasAttribute("data-glass-skip"),
								onStale: C
							});
						}
					},
					screenX: i.left + l / 2,
					screenY: i.top + u / 2
				};
			},
			drawn: () => {
				o.dataset.glassReady = "";
			},
			lost: () => {
				delete o.dataset.glassReady;
			}
		}, C = () => {
			S.dirty = !0, c.wake();
		}, w = new IntersectionObserver(([e]) => {
			S.visible = e.isIntersecting, C();
		});
		w.observe(o);
		let T = new ResizeObserver(C);
		T.observe(o);
		let E = o.offsetParent;
		E && T.observe(E);
		let D = (e) => {
			e.pointerType === "mouse" && (y = !0);
		}, O = () => {
			y = !1;
		};
		return E?.addEventListener("pointerenter", D), E?.addEventListener("pointerleave", O), c.add(S), () => {
			c.remove(S), s.clearRect(0, 0, i.width, i.height), w.disconnect(), T.disconnect(), E?.removeEventListener("pointerenter", D), E?.removeEventListener("pointerleave", O), delete o.dataset.glassReady;
		};
	}, [
		e,
		t,
		n,
		r
	]), /* @__PURE__ */ (0, X.jsxs)("span", {
		"data-glass-host": "",
		className: `pointer-events-none inline-flex h-[22px] w-16 items-center overflow-visible rounded-full bg-[#3291FF] text-xs leading-none font-semibold tracking-[-0.01em] [:where(&)]:text-white ${i}`,
		children: [
			/* @__PURE__ */ (0, X.jsx)(Ep, {}),
			/* @__PURE__ */ (0, X.jsx)("canvas", {
				ref: a,
				"aria-hidden": !0,
				style: {
					position: "absolute",
					maxWidth: "none",
					pointerEvents: "none",
					width: 0,
					height: 0
				}
			}),
			/* @__PURE__ */ (0, X.jsx)("span", {
				className: "sr-only",
				children: e
			}),
			/* @__PURE__ */ (0, X.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-fallback": "",
				className: "flex w-full overflow-hidden rounded-full [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_82%,transparent)] motion-reduce:hidden",
				children: /* @__PURE__ */ (0, X.jsx)("span", {
					"data-glass-marquee": "",
					className: "flex w-max shrink-0 items-center",
					children: Array.from({ length: 4 }, (n, r) => /* @__PURE__ */ (0, X.jsxs)("span", {
						className: "flex items-center",
						children: [/* @__PURE__ */ (0, X.jsx)("span", {
							className: "px-1",
							children: e
						}), /* @__PURE__ */ (0, X.jsx)("span", {
							className: "size-1",
							style: { background: t ?? "currentColor" }
						})]
					}, r))
				})
			}),
			/* @__PURE__ */ (0, X.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-fallback": "",
				className: "hidden w-full text-center motion-reduce:block",
				children: e
			})
		]
	});
}
// ui/src/components/liquid-glass/glass-card.tsx
var Pg = {
	bendMode: "radial",
	borderColor: "#000000",
	borderAlpha: 0,
	borderWidth: .95,
	outlineColor: "#000000",
	outlineAlpha: 0,
	outlineWidth: .1,
	frostMix: 1,
	frostEdge: 1,
	saturation: 1.5,
	refraction: 1,
	bendDepth: .7,
	bendCurve: 12,
	dispersion: 0,
	magnify: 0,
	light: 0,
	cursorLight: !1,
	shadow: 0
}, Fg = "0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)", Ig = .85, Lg = {
	tintColor: "#282828",
	tint: .62,
	borderColor: "#ffffff",
	borderAlpha: .45,
	outlineColor: "#000000",
	outlineAlpha: .17
}, Rg = 3, zg = {
	clear: "border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function Bg({ children: e, material: t = "clear", tint: n, blur: r = Rg, live: i = !1, optics: a, className: o = "", style: s, ...c }) {
	let l = /(^|\s)!?rounded-/.test(o) ? "" : "rounded-[28px]", u = {
		"--glass-card-tint": `${Math.min(1, Math.max(0, n ?? Ig)) * 100}%`,
		"--glass-card-tint-dark": `${Math.min(1, Math.max(0, n ?? Lg.tint)) * 100}%`,
		"--glass-card-blur": `${Math.max(0, r)}px`
	}, d = (0, k.useMemo)(() => ({
		...Pg,
		...a,
		dark: {
			tintColor: Lg.tintColor,
			tint: n ?? Lg.tint,
			borderColor: a?.borderColor ?? Lg.borderColor,
			borderAlpha: a?.borderAlpha ?? Lg.borderAlpha,
			outlineColor: a?.outlineColor ?? Lg.outlineColor,
			outlineAlpha: a?.outlineAlpha ?? Lg.outlineAlpha,
			...a?.dark
		}
	}), [a, n]);
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		"data-glass-host": "",
		className: `${l} ${zg[t]} ${o}`,
		style: {
			...u,
			...s
		},
		...c,
		children: [
			/* @__PURE__ */ (0, X.jsx)(Dp, {
				material: t,
				tint: n ?? Ig,
				blur: r,
				live: i,
				swell: !1,
				optics: d
			}),
			/* @__PURE__ */ (0, X.jsx)("span", {
				"aria-hidden": !0,
				className: "pointer-events-none absolute inset-0 rounded-[inherit]",
				style: {
					zIndex: -2,
					boxShadow: Fg
				}
			}),
			e
		]
	});
}
// node_modules/@ui-sdk/core/dist/foundation/focus/roving-scope.js
var Vg = (e) => !!e.props.disabled?.(), Hg = (e) => e.props.focusable?.() ?? !0;
function Ug(e) {
	let t = !1;
	return () => {
		t || (t = !0, queueMicrotask(() => {
			t = !1, e();
		}));
	};
}
var Wg = { stop: !0 };
function Gg(e, t, n) {
	let r = [
		vn(e, Wg, n),
		On(e, "stop", t, n),
		On(e, "stop", null, n)
	];
	return () => r.forEach((e) => e());
}
// node_modules/@ui-sdk/core/dist/components/toolbar/toolbar-fields.js
ri();
function Kg(e, t) {
	if (!(e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement) || e.selectionStart === null) return;
	let n = t ? e.value.length : 0;
	e.setSelectionRange(n, n);
}
function qg(e, t) {
	return t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? Ei(e.key, {
		start: t.selectionStart,
		end: t.selectionEnd,
		length: t.value.length,
		rtl: ti(t),
		usesUpDown: t instanceof HTMLTextAreaElement || t.type === "number"
	}) : !1;
}
// node_modules/@ui-sdk/core/dist/components/toolbar/toolbar.js
ri();
var Jg = (e, t) => e.elements[t] ?? (e.bound ? "button" : "unknown"), Yg = (e) => e === "horizontal" ? "vertical" : "horizontal", Xg = (e) => e.disabled || e.formDisabled, Zg = (e, t) => !!(t.disabled || t.groupDisabled || Xg(e)), Qg = (e, t) => !Zg(e, t) || (t.focusableWhenDisabled ?? !0), $g = /* @__PURE__ */ new Set([
	"Enter",
	" ",
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
]);
function e_(e) {
	let { store: t, options: n, props: r } = e, i = () => t.get().orientation, a = Uh(e, {
		slot: "button",
		key: "stop",
		orientation: i,
		loop: () => n().loop ?? !0,
		disabled: Vg,
		focusable: Hg
	}), o = /* @__PURE__ */ new Map();
	function s(e, t) {
		if (e.shiftKey || o.get(t)?.(e)) return;
		let n = a.keydown(e, t), r = n && n.key !== n.from && a.items().find((e) => e.key === n.key);
		if (!r) return;
		let s = Ci(e.key, i(), ti(t));
		Kg(r.el, s === "last" || typeof s == "number" && s > 0);
	}
	let c = {
		bind: a.bind,
		claim: (e) => a.tabIndex(t.get(), e) === "0",
		queueCheck: Ug(a.check),
		keydown: s,
		stop: () => t.get().stop,
		follow: (e, n) => Gg(t, e, n),
		orientation: i,
		disabled: () => Xg(t.get())
	}, l = {
		...c,
		disabled: () => !0
	}, u = (e, t) => r(e, t) ?? {};
	function d(e, n, r) {
		let { slot: i, key: l } = e, d = () => Zg(t.get(), u(i, l)), f = () => Qg(t.get(), u(i, l)), p = a.bind(n, {
			key: l,
			props: {
				disabled: d,
				focusable: f
			}
		}), m = [d(), f()], h = tr(e, () => {
			(m[0] !== d() || m[1] !== f()) && (m = [d(), f()], c.queueCheck());
		});
		r && o.set(n, r);
		let g = (e) => {
			if (d()) {
				if (e instanceof KeyboardEvent) {
					if (!$g.has(e.key)) return;
					s(e, n), r?.(e) || e.preventDefault(), e.stopImmediatePropagation();
				} else e.type !== "pointerdown" && e.preventDefault(), e.stopImmediatePropagation();
			}
		}, _ = [
			"click",
			"pointerdown",
			"keydown"
		];
		for (let e of _) n.addEventListener(e, g, !0);
		return () => {
			h(), p(), o.get(n) === r && o.delete(n);
			for (let e of _) n.removeEventListener(e, g, !0);
		};
	}
	return {
		focus: () => a.focus(),
		internal: {
			orientation: i,
			scope: c,
			scopeIn: (e) => e ? l : c,
			join: d,
			isStop: (e, n) => a.tabIndex(t.get(), {
				key: e,
				props: { disabled: () => !n }
			}) === "0",
			keydown: (e) => s(e, e.target),
			setElement(e, n) {
				let r = gt(n), { elements: i } = t.get();
				(i[e] ?? "button") !== r && t.set({ elements: {
					...i,
					[e]: r
				} });
			}
		}
	};
}
var t_ = e_;
function n_(e, t, n, r) {
	let i = Zg(e, n), a = Qg(e, n);
	return {
		disabled: i,
		focusable: a,
		tabindex: a ? r.internal.isStop(t, !i) ? "0" : "-1" : void 0,
		data: {
			"data-disabled": i ? "" : void 0,
			"data-orientation": e.orientation
		}
	};
}
var r_ = (e) => ({
	orientation: e.orientation === "vertical" ? "vertical" : "horizontal",
	disabled: !!e.disabled
}), i_ = /* @__PURE__ */ xr({
	name: "toolbar",
	options: {
		orientation: "string",
		loop: "boolean",
		disabled: "boolean",
		controller: "value"
	},
	state: (e) => ({
		...r_(e),
		formDisabled: !1,
		stop: null,
		elements: {},
		bound: !1
	}),
	sync: r_,
	api: t_,
	slots: (e) => ({
		root: e({
			role: "toolbar",
			keys: (e) => [
				...e.orientation === "vertical" ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"],
				"Home",
				"End"
			],
			state: (e) => ({
				orientation: e.orientation,
				disabled: Xg(e)
			}),
			attrs: (e) => ({
				"aria-orientation": e.orientation,
				"data-orientation": e.orientation,
				"data-disabled": Xg(e) ? "" : void 0
			}),
			on: { keydown: (e, { api: t }) => t.internal.keydown(e) },
			bind: (e, { store: t }) => {
				let n = [So(t, "bound", { now: !0 }), Le(e, t)];
				return () => n.forEach((e) => e());
			}
		}),
		button: e({
			..._t((e, { key: t }) => Jg(e, t)),
			focus: "roving",
			press: { none: "The author's click does the work, and Enter and Space on other elements send one." },
			props: {
				id: "id",
				disabled: "boolean",
				focusableWhenDisabled: "boolean",
				groupDisabled: {
					kind: "boolean",
					from: "group.disabled"
				}
			},
			selects: Dn({
				stop: ({ key: e }) => [e, null],
				elements: ({ key: e }) => [e]
			}),
			state: (e, { props: t }) => ({
				disabled: Zg(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = n_(e, t, n, r);
				return {
					...vt(Jg(e, t), {
						type: "button",
						disabled: i.disabled,
						focusable: i.focusable,
						tabindex: i.tabindex
					}),
					...i.data
				};
			},
			on: {
				keydown: (e, { el: t }) => bt(e, t),
				keyup: (e, { el: t }) => xt(e, t)
			},
			bind(e, t) {
				return t.api.internal.setElement(t.key, e), t.api.internal.join(t, e);
			}
		}),
		link: e({
			props: {
				id: "id",
				groupDisabled: {
					kind: "boolean",
					from: "group.disabled"
				}
			},
			selects: Dn({
				stop: ({ key: e }) => [e, null],
				elements: [],
				bound: []
			}),
			state: (e, { props: t }) => ({
				disabled: Zg(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = n_(e, t, n, r);
				return {
					tabindex: i.tabindex,
					"aria-disabled": i.disabled ? "true" : void 0,
					...i.data
				};
			},
			bind: (e, t) => t.api.internal.join(t, e)
		}),
		input: e({
			props: {
				id: "id",
				disabled: "boolean",
				focusableWhenDisabled: "boolean",
				groupDisabled: {
					kind: "boolean",
					from: "group.disabled"
				}
			},
			selects: Dn({
				stop: ({ key: e }) => [e, null],
				elements: [],
				bound: []
			}),
			state: (e, { props: t }) => ({
				disabled: Zg(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = n_(e, t, n, r), a = i.disabled && !i.focusable;
				return {
					tabindex: i.tabindex,
					disabled: a ? "" : void 0,
					readonly: i.disabled && !a ? "" : void 0,
					"aria-disabled": i.disabled && !a ? "true" : void 0,
					...i.data
				};
			},
			bind: (e, t) => t.api.internal.join(t, e, (t) => qg(t, e))
		}),
		group: e({
			role: "group",
			props: {
				id: "id",
				disabled: "boolean"
			},
			state: (e, { props: t }) => ({
				disabled: !!t.disabled || Xg(e),
				orientation: e.orientation
			}),
			attrs: (e, { props: t }) => ({
				"data-disabled": t.disabled || Xg(e) ? "" : void 0,
				"data-orientation": e.orientation
			})
		}),
		separator: e({
			role: "separator",
			state: (e) => ({ orientation: Yg(e.orientation) }),
			attrs: (e) => ({
				"aria-orientation": Yg(e.orientation),
				"data-orientation": Yg(e.orientation)
			})
		})
	})
}), a_ = k.createContext(null), o_ = k.createContext(!1), s_ = Nd(i_, {
	button: "button",
	link: "a",
	input: "input",
	separator: "div"
});
function c_({ orientation: e, loop: t, disabled: n, controller: r, debug: i, ...a }) {
	let o = Zu(i_, {
		orientation: e,
		loop: t,
		disabled: n,
		controller: r,
		debug: i
	});
	return /* @__PURE__ */ (0, X.jsx)(a_.Provider, {
		value: o,
		children: Md(o, "root", {}, a)
	});
}
var l_ = s_.Button;
s_.Link, s_.Input;
function u_({ disabled: e, children: t, ...n }) {
	let r = (e) => /* @__PURE__ */ (0, X.jsx)(o_.Provider, {
		value: e.disabled,
		children: typeof t == "function" ? t(e) : t
	});
	return Md(i_, "group", {
		id: k.useId(),
		disabled: e
	}, {
		...n,
		children: r
	});
}
var d_ = s_.Separator, f_ = 120, p_ = .6, m_ = {
	tint: .6,
	darkTint: .6,
	dark: [
		0,
		0,
		0
	],
	blur: 10.25,
	frostMix: .89,
	frostEdge: 1.15,
	saturation: 1.5,
	bendCurve: 12,
	bendDepth: .7
}, h_ = .92, g_ = {
	alpha: .08,
	darkAlpha: .79,
	width: .3
};
m_.tint, m_.blur, g_.alpha, g_.width, m_.frostMix, m_.frostEdge, m_.saturation, m_.bendDepth, m_.bendCurve, g_.darkAlpha;
var __ = 16, v_ = 1, y_ = 28, b_ = 56, x_ = Gf, S_ = ":is([role=option],[role=menuitem],[data-glass-item])", C_ = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", w_ = ":is([role=listbox],[role=menu],[data-glass-list])", T_ = .07, E_ = [
	"--glass-ride-x",
	"--glass-ride-y",
	"--glass-zoom",
	"--glass-clip",
	"--glass-soft"
], D_ = {
	omega: 28,
	zeta: 1
}, O_ = {
	omega: 16,
	zeta: 1
}, k_ = .3, A_ = 1.08, j_ = 1.04, M_ = .08, N_ = .16, P_ = .7, F_ = {
	lift: .55,
	bloom: 7,
	alpha: .65
}, I_ = {
	duration: .4,
	gap: .01,
	blur: 10
}, L_ = 1.06, R_ = 2, z_ = (e, t) => e * (window.devicePixelRatio || 1) >= R_ ? `blur(${e.toFixed(t)}px)` : "";
function B_(e, t, n, r, i) {
	let a = Math.min(e.r, e.hx, e.hy), o = (o) => {
		let s = Math.abs(t * o) + r * o, c = Math.abs(n * o) + i * o;
		if (s > e.hx + .5 || c > e.hy + .5) return !1;
		let l = s - (e.hx - a), u = c - (e.hy - a);
		return l <= 0 || u <= 0 || l * l + u * u <= (a + .5) * (a + .5);
	};
	if (o(1)) return 1;
	let s = .2, c = 1;
	for (let e = 0; e < 12; e++) {
		let e = (s + c) / 2;
		o(e) ? s = e : c = e;
	}
	return s;
}
var V_ = `
${Uf}
${[...E_, "--glass-list-lit"].map((e) => `@property ${e}{syntax:'*';inherits:false}`).join("\n")}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - var(--glass-i,0) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${I_.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${I_.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${I_.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`, H_ = () => ({
	canvas: document.createElement("canvas"),
	ctx: null,
	key: "",
	at: 0,
	stale: !0,
	fill: "",
	size: "",
	left: 0,
	top: 0,
	sx: 0,
	sy: 0,
	pinned: [],
	rigid: !1,
	scrolled: !1,
	timer: 0
});
function U_(e, t, n) {
	let r, i = () => Hf(r) === "quick", a = t === "morph", o = t === "grow", s = n === "bottom" ? -1 : 1, c = null, l = null, u = null, d = null, f = null, p = null, m = {
		x: 0,
		v: 0
	}, h = {
		x: 0,
		v: 0
	}, g = {
		x: 0,
		v: 0
	}, _ = {
		x: 0,
		v: 0
	}, v = {
		x: 0,
		v: 0
	}, y = {
		x: 0,
		v: 0
	}, b = {
		x: 0,
		v: 0
	}, x = {
		x: 0,
		v: 0
	}, S = {
		x: 0,
		v: 0
	}, C = [
		y,
		b,
		x,
		S
	], w = 0, T = {
		x: 0,
		v: 0
	}, E = 0, D = !1, O = {
		x: 0,
		v: 0
	}, k = {
		x: 0,
		v: 0
	}, A = {
		x: 0,
		v: 0
	}, j = {
		x: 1,
		v: 0
	}, M = {
		x: 0,
		v: 0
	}, N = {
		x: 0,
		v: 0
	}, P = {
		x: 0,
		y: 0
	}, F = 0, I = !1, L = !1, R = "", z = (e) => {
		R !== e && (R = e, l && (e ? l.dataset.glassLabel = e : delete l.dataset.glassLabel));
	}, B = 0, ee = (e, t) => 1 - qf(2, 2.4, e / Math.max(t, 1)), V = () => {
		let e = a ? jf : Df, t = a ? Mf : kf;
		if (B <= 0) return e;
		if (B >= 1) return t;
		let n = { ...e };
		for (let r of Object.keys(n)) n[r] = Q(e[r], t[r], B);
		return n;
	}, H = 0, te = !1, U = !1, W = !1, ne = !1, re = 0, ie = !0, G = !1, ae = !1, oe = !1, se = !1, K = !1, ce = [], le = 0, ue = null, de = !1, fe = !1, q = 1, pe = [
		1,
		1,
		1
	], me = [
		1,
		1,
		1
	], he = p_, J = m_.tint, ge = [
		1,
		1,
		1
	], Y = !0, _e = 24, ve = () => !!u && u.hasAttribute("data-open") && !u.hasAttribute("data-ending-style"), ye = () => d?.getAnimations().forEach((e) => e.finish()), be = 0, xe = 0, Se = -1, Ce = -1, we = (e, t, n, r) => {
		if (!u) return !1;
		if (o) {
			let r = n ? e : qf(Kf.contentFrom, Math.max(Kf.contentTo, Kf.contentFrom + .01), $(m.x));
			xe = !n && !e ? Math.min(r, Math.max(0, xe - t / Math.max(Kf.closeFade, .01))) : r, be = xe > 0 ? 99 : 0;
		} else if (a) {
			let r = n ? e : qf(0, Math.max(Z.contentFade, .01), $(v.x));
			xe = !n && !e && Z.closeSoft > .5 ? Math.min(r, Math.max(0, xe - t / Math.max(Z.closeFade, .01))) : r, be = xe > 0 ? 99 : 0;
		} else r === void 0 ? n ? (be = e ? 99 : 0, xe = e) : e ? (xe = 1, m.x > x_.itemsAt && (be = Math.min(be + t, 99))) : (xe = Math.max(0, xe - t / T_), xe || (be = 0)) : (be = r, xe = Math.max(0, xe - t / T_));
		let i = u.style, s = (e, t) => {
			i.getPropertyValue(e) !== t && i.setProperty(e, t);
		}, c = u.querySelectorAll(S_), l = c.length;
		if (be === 0) Se = -1;
		else if (Se < 0 || l !== Ce) {
			Se = 0, Ce = l;
			for (let e of c) Se = Math.max(Se, parseFloat(e.style.getPropertyValue("--glass-i") || getComputedStyle(e).getPropertyValue("--glass-i")) || 0);
		}
		let d = Math.max(x_.itemsFade, .01);
		s("--glass-items", (Se < 0 ? be : Math.min(be, Math.max(Se, l) * x_.itemsGap + d)).toFixed(3)), s("--glass-out", xe.toFixed(3)), s("--glass-gap", String(x_.itemsGap)), s("--glass-fade", String(d));
		let f = !a && !o && (!!e || r !== void 0) && be < l * x_.itemsGap + x_.itemsFade;
		return f !== "glassArriving" in u.dataset && (f ? u.dataset.glassArriving = "" : delete u.dataset.glassArriving), a || o ? !1 : e ? f : xe > 0;
	}, Te = /* @__PURE__ */ new WeakMap(), Ee = (e, t, n) => {
		let r = Te.get(e);
		r || Te.set(e, r = {}), r[t] !== n && (r[t] = n, e.style.setProperty(t, n));
	}, De = null, Oe = () => De?.isConnected && u?.contains(De) ? De : De = u?.querySelector(w_) ?? null, ke = () => {
		let e = u?.getBoundingClientRect();
		return e && e.width > 2 && e.height > 2 ? e : null;
	}, Ae = !1, je = () => {
		if (!a || !l || Z.closeSoft > .5) return;
		let e = ke(), t = l.getBoundingClientRect(), n = e ? e.top + e.height / 2 - (t.top + t.height / 2) : 0;
		g.x = 0, g.v = (n < -4 ? 1 : -1) * Z.kick * Z.closeKick / Math.max(Z.weight, .1), Ae = g.v !== 0;
	}, Me = () => {
		f && (f.dirty = !0), p && (p.dirty = !0), c?.wake();
	}, Ne = (e, t, n = 1, r = !1, i = !r && !ve()) => {
		if (!l || o && r) return;
		o && (i = !1);
		let a = l.getBoundingClientRect();
		M.x < .08 && (N.x = N.v = 0);
		let s = r ? 1e400 : .5;
		P.x = e === void 0 ? 0 : $(e - (a.left + a.width / 2), -a.width * s, a.width * s), P.y = t === void 0 ? 0 : $(t - (a.top + a.height / 2), -a.height * s, a.height * s), B = ee(l.offsetWidth, l.offsetHeight);
		let c = V();
		H = Math.min(Math.max(M.x, 0) + n * (r ? c.select : 1), c.stack), I = i, L = r, F = c.hold;
	}, Pe = (e) => {
		let t = I && ve(), n = V(), r = t ? m.x < n.coverUntil : U || f?.held === !0 || F > 0;
		F = Math.max(0, F - e);
		let i = Ef(M, r ? H : 0, {
			omega: r ? n.riseSpeed : t ? n.coverFadeSpeed : n.fadeSpeed,
			zeta: 1
		}, e), a = Ef(N, r || M.x > .004 ? 1 : 0, {
			omega: n.spreadSpeed,
			zeta: 1
		}, e);
		return F > 0 || i || a && M.x > .004;
	}, Fe = () => 1 + 12 / Math.max(l?.offsetWidth ?? 1, 1), Ie = (e, t) => {
		if (!l) return !1;
		let n = !ve() && m.x < .004;
		if (t) return O.x = k.x = A.x = O.v = k.v = A.v = j.v = 0, j.x = 1, M.x = M.v = N.x = N.v = F = 0, f && (f.grow = 1), re = 0, ie = n, z(""), !1;
		n && !ie && (a && Z.closeSoft > .5 || (re = N_), a && Z.closeSoft <= .5 && M.x < P_ && Ne(void 0, void 0, P_ - Math.max(M.x, 0), !1, !1), a && z("in")), n || z(""), ie = n;
		let r = re > 0;
		re = Math.max(0, re - e);
		let i = (te || r) && n ? 1 : 0;
		f && (f.pull = n);
		let o = (U || f?.held === !0) && n, s = o ? Math.min(A_, Fe()) : i ? Math.min(j_, Fe()) : 1, c = Ef(O, +!!o, Pf.press, e), u = Ef(k, i, Pf.hoverX, e), d = Ef(A, i, Pf.hoverY, e), p = Ef(j, s, Pf.press, e);
		f && (f.grow = j.x);
		let h = Pe(e);
		return c || u || d || p || h || r;
	}, Le = () => ({
		frost: J,
		blur: m_.blur,
		bendCurve: m_.bendCurve,
		bendDepth: m_.bendDepth,
		borderAlpha: Y ? g_.alpha : g_.darkAlpha,
		borderWidth: g_.width,
		color: ge,
		saturation: m_.saturation,
		borderShade: +!Y
	}), Re = () => {
		if (!l) return null;
		let e = l.getBoundingClientRect(), t = Math.max(.5, Number(j.x.toFixed(4))), n = {
			x: f?.pulled?.sx ?? 1,
			y: f?.pulled?.sy ?? 1
		}, r = t === 1 && n.x === 1 && n.y === 1 ? e : new DOMRect(e.left + (e.width - l.offsetWidth) / 2, e.top + (e.height - l.offsetHeight) / 2, l.offsetWidth, l.offsetHeight);
		if (r.width < 2 || r.height < 2) return null;
		B = ee(r.width, r.height);
		let i = Q(1, Math.min(A_, Fe()), $(O.x, -.12, 1.15)), c = r.height * M_, d = ke(), p = $(h.x, 0, 1.1), C = Math.round(g.x * 128) / 128, w = a ? 0 : C;
		d && (q = d.top < r.top ? -1 : 1);
		let E = d ? p * qf(0, .6, $(m.x)) : 0, D = {
			cx: r.left + r.width / 2,
			cy: r.top + r.height / 2 + q * (x_.triggerSag * E - x_.triggerJolt * w) + (a ? s * Z.throw * C : 0),
			hx: (r.width / 2 * i + c * k.x) * n.x - 1.5 * E + 3.2 * w,
			hy: (r.height / 2 * i + c * A.x) * n.y + E - 2 * w
		}, F, R = 0;
		if (ae = !1, d && !a && !o) {
			let e = $(m.x, -.04, 1.08), t = $(e), n = q < 0 ? r.top : r.bottom, i = q < 0 ? d.bottom : d.top, a = q < 0 ? d.top : d.bottom, o = q * x_.panelJolt * w * qf(0, .35, t), s = Q(n - q * 6, i - q * x_.neckPull * p, qf(0, k_, t)) + o, c = Q(n - q, a, e) + o * .5, l = Q(r.width * .3, d.width / 2, e) * (1 - .012 * w), u = Math.max(Math.abs(c - s) / 2, .5);
			R = qf(0, 48, q * (c - n));
			let f = 1 - qf(2, 2.4, r.width / r.height), h = Math.max(Q(x_.neckSoftness, x_.smallNeckSoftness, f) * p * qf(0, 90, q * (c - n)), .05);
			ae = h > 2 * Math.max(q * (s - (D.cy + q * D.hy)), 0), F = {
				x: Q(D.cx, d.left + d.width / 2, t) - D.cx,
				y: (s + c) / 2 - D.cy,
				hx: l,
				hy: u,
				r: Math.min(Q(_e, _e * 1.8, p), l, u),
				k: h,
				neck: {
					x: 0,
					w: Math.max(r.width * Q(.2, .6, $(p)), f * r.height * Q(x_.smallNeck, x_.smallNeckWide, $(p)))
				},
				fade: {
					amount: $(x_.smallEdgeFade) * f,
					reach: x_.smallEdgeReach
				},
				material: Le()
			};
		}
		let z;
		if (d && a && u) {
			let e = Math.abs(d.height - r.height) >= Math.abs(d.width - r.width), t = m.x, n = _.x, i = $(1 - Z.pinch * (t - n), .5, 1.3), a = Math.max(Q(Q(Math.min(D.hx, D.hy), D.hx, $(Z.seed)), d.width / 2, e ? n : t) * (e ? i : 1), 1), o = Math.max(Q(D.hy, d.height / 2, e ? t : n) * (e ? 1 : i), 1), c = Q(D.cx, d.left + d.width / 2, e ? n : t), l = Q(D.cy, d.top + d.height / 2, e ? t : n) - s * Z.drop * ($(t) - Math.min(T.x, $(t))), f = Math.min(Q(Math.min(a, o), _e, qf(Math.min(Z.cornersFrom, .99), 1, $(v.x))), a, o), p = Oe();
			R = qf(0, 48, 2 * Math.max(a - D.hx, o - D.hy)), F = {
				x: c - D.cx,
				y: l - D.cy,
				hx: a,
				hy: o,
				r: f,
				k: Z.gooey > .5 ? Math.max(Z.softness, .05) : .05,
				material: Le()
			};
			let h = a / (d.width / 2), g = o / (d.height / 2), y = Math.sqrt(h * g);
			z = {
				cx: c,
				cy: l,
				hx: a,
				hy: o,
				r: f,
				zoomX: Q(1, $(y * $(h / y, 1 / L_, L_), .1, 1.5), $(Z.zoom)),
				zoomY: Q(1, $(y * $(g / y, 1 / L_, L_), .1, 1.5), $(Z.zoom)),
				list: p && {
					L: d.left + u.clientLeft + p.offsetLeft,
					T: d.top + u.clientTop + p.offsetTop,
					W: p.offsetWidth,
					H: p.offsetHeight
				}
			};
		}
		let H;
		if (d && o && u) {
			let e = m.x, t = d.top >= r.bottom - .5 || d.bottom <= r.top + .5, n = d.left >= r.right - .5 || d.right <= r.left + .5, i = Math.abs(d.left + d.width / 2 - D.cx) / Math.max(d.width, 1), a = Math.abs(d.top + d.height / 2 - D.cy) / Math.max(d.height, 1), o = t === n ? a >= i : t, s = (e, t, n, r, i, a) => {
				let o = r - t, s = $(Math.abs(n - e) / Math.max(Math.abs(o), 1)), c = Q(i, a, s);
				return {
					half: Math.max(t + o * c, .5),
					mid: e + (n - e) * i + s * Math.sign(n - e) * o * (i - c)
				};
			}, c = s(D.cx, D.hx, d.left + d.width / 2, d.width / 2, o ? x.x : y.x, o ? S.x : b.x), l = s(D.cy, D.hy, d.top + d.height / 2, d.height / 2, o ? y.x : x.x, o ? b.x : S.x), f = c.half, p = l.half, h = c.mid, g = l.mid, _ = Math.min(f, p), v = $(e), C = Q(Math.min(D.hx, D.hy), Math.min(_e, _), v), w = Math.min(_, Math.max(C, 2 * Kf.round * _)), T = Math.min(_, Q(C, w, 1 - qf(Kf.roundFrom, Math.max(Kf.roundUntil, Kf.roundFrom + .01), v))), E = Oe();
			R = qf(0, 48, 2 * Math.max(f - D.hx, p - D.hy)), F = {
				x: h - D.cx,
				y: g - D.cy,
				hx: f,
				hy: p,
				r: T,
				k: .05,
				material: Le()
			}, H = {
				cx: h,
				cy: g,
				hx: f,
				hy: p,
				r: T,
				alongY: o,
				dir: Math.sign(o ? d.top + d.height / 2 - D.cy : d.left + d.width / 2 - D.cx) || 1,
				list: E && {
					L: d.left + u.clientLeft + E.offsetLeft,
					T: d.top + u.clientTop + E.offsetTop,
					W: E.offsetWidth,
					H: E.offsetHeight
				}
			};
		}
		let te = $(m.x), U = d ? o ? qf(Kf.frostFrom, Math.max(Kf.frostTo, Kf.frostFrom + .01), te) : a ? qf(Z.frostFrom, Math.max(Z.frostTo, Z.frostFrom + .01), $(v.x)) : (1 - qf(0, .35, $(p))) * qf(.35, .8, te) : 0, W = {
			y: D.cy - (r.top + r.height / 2),
			sx: 1 + (3.2 * w - 1.5 * E) / (r.width / 2),
			sy: 1 + (E - 2 * w) / (r.height / 2)
		}, ne = d ? .75 * q * x_.panelJolt * w * qf(0, .35, $(m.x)) : 0, re = V(), ie = I && F && re.cover > 0 ? qf(0, 1, te) : 0, G = $(N.x), oe = a && L && Z.closeSoft > .5 && !ve(), se = oe ? 1 - qf(0, 1, te) : 0, K = r.height * t * (L ? re.selectReach + re.selectSpread * G : re.reach + re.spread * G), ce = M.x > .004 ? {
			x: Q(Q(P.x, 0, se), F?.x ?? 0, ie),
			y: Q(Q(P.y - W.y, 0, se), F?.y ?? 0, ie),
			r: Q(Q(K, Math.min(K, r.height * t * Z.closeGlowReach), se), Math.max(K, 2 * re.cover * Math.hypot(F?.hx ?? 0, F?.hy ?? 0)), ie),
			amount: Math.max(0, M.x) * re.amount * (L && !oe ? qf(Math.min(re.selectLeave, .99), 1, te) : 1),
			blob: I || L ? 1 : 0,
			spill: re.halo
		} : void 0, le = {
			hostLeft: l.clientLeft,
			hostTop: l.clientTop,
			left: u?.clientLeft ?? 0,
			top: u?.clientTop ?? 0
		}, ue = !!z && de && (te >= .004 || ve()), fe = window.devicePixelRatio || 1, pe = (e) => Math.round(e * fe) / fe, me = {
			left: pe(r.left),
			top: pe(r.top),
			right: pe(r.right),
			bottom: pe(r.bottom)
		}, he = !!H && U >= .999 && te >= Kf.labelTo;
		return {
			a: r,
			c: d,
			sc: t,
			stretch: n,
			seam: me,
			body: D,
			blob: F,
			t: te,
			card: U,
			out: R,
			sway: W,
			ride: ne,
			lit: ce,
			edge: le,
			morph: z,
			grow: H,
			onPanel: ue,
			parted: o ? he : a ? !!F && U >= .999 : U > 0 && !ae
		};
	}, ze = null, Be = !1, Ve = () => (Be || (Be = !0, ze = Re(), queueMicrotask(() => Be = !1)), ze), He = (e) => {
		let t = (e, t, n, r) => {
			e && (n === r ? e.style.removeProperty(t) : e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n));
		}, n = Oe();
		if (t(l, "--glass-sway-y", `${e.sway.y.toFixed(2)}px`, "0.00px"), t(l, "--glass-sway-sx", e.sway.sx.toFixed(4), "1.0000"), t(l, "--glass-sway-sy", e.sway.sy.toFixed(4), "1.0000"), o) {
			let r = e.grow ? qf(Kf.labelFrom, Math.max(Kf.labelTo, Kf.labelFrom + .01), e.t) : 0;
			l && r > 0 != "glassMorphing" in l.dataset && (r > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), t(l, "--glass-label", (1 - r).toFixed(3), "1.000"), t(l, "--glass-label-blur", `${(Kf.labelBlur * r).toFixed(2)}px`, "0.00px");
			let i = e.grow, a = i?.list, o = $((e.t - Kf.contentZoomFrom) / Math.max(1 - Kf.contentZoomFrom, .01)), s = i && a && xe > 0 ? 1 + Kf.contentZoom * (1 - o) ** 1.5 : 1, c = Math.abs(s - 1) > 5e-4, u = i && a && c && !i.alongY ? i.dir * (s - 1) * a.W / 2 : 0, d = i && a && c && i.alongY ? i.dir * (s - 1) * a.H / 2 : 0;
			t(n, "--glass-zoom", c ? s.toFixed(4) : "", ""), t(n, "--glass-ride-x", u ? `${u.toFixed(2)}px` : "", ""), t(n, "--glass-ride-y", d ? `${d.toFixed(2)}px` : "", "");
			let f = a ? a.L + a.W / 2 : 0, p = a ? a.T + a.H / 2 : 0, m = i && a ? [
				a.H / 2 + (i.cy - i.hy - d - p) / s,
				a.W / 2 - (i.cx + i.hx - u - f) / s,
				a.H / 2 - (i.cy + i.hy - d - p) / s,
				a.W / 2 + (i.cx - i.hx - u - f) / s
			] : null;
			t(n, "--glass-clip", i && m && xe > 0 && m.some((e) => e > .5) ? `inset(${m.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / s).toFixed(1)}px)` : "", ""), t(n, "--glass-soft", z_(xe > 0 && xe < 1 ? Kf.contentBlur * (1 - xe) : 0, 1), "");
			return;
		}
		if (!a) return t(n, "--glass-ride-y", `${e.ride.toFixed(2)}px`, "0.00px");
		let r = qf(0, Z.labelOut, e.t);
		l && r > 0 != "glassMorphing" in l.dataset && (r > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), t(l, "--glass-label", (1 - r).toFixed(3), "1.000"), t(l, "--glass-label-blur", `${(Z.labelBlur * r).toFixed(2)}px`, "0.00px");
		let i = e.morph, s = i?.list, c = (t, n) => {
			if (!e.lit) return "";
			let r = Math.hypot(t - e.lit.x, n - e.lit.y) / Math.max(e.lit.r, 1), i = e.lit.amount * Math.exp(-r * r);
			return i < .02 ? "" : `brightness(${(1 + i * F_.lift).toFixed(3)}) drop-shadow(0 0 ${(F_.bloom * Math.min(i, 1)).toFixed(1)}px rgb(255 255 255 / ${(F_.alpha * Math.min(i / 2, 1)).toFixed(3)}))`;
		};
		if (t(l, "--glass-lit", c(0, 0), ""), t(n, "--glass-list-lit", i && e.lit?.blob ? c(i.cx - e.body.cx, i.cy - e.body.cy) : "", ""), !i || !s || !e.c || Math.abs(m.x - 1) < .001 && Math.abs(_.x - 1) < .001 && v.x > .999 && T.x > .9995) {
			for (let e of E_) t(n, e, "", "");
			return;
		}
		let u = B_(i, (s.L + s.W / 2 - (e.c.left + e.c.width / 2)) * i.zoomX, (s.T + s.H / 2 - (e.c.top + e.c.height / 2)) * i.zoomY, s.W / 2 * i.zoomX, s.H / 2 * i.zoomY), d = i.zoomX * u, f = i.zoomY * u, p = s.L + s.W / 2, h = s.T + s.H / 2, g = i.cx + (p - (e.c.left + e.c.width / 2)) * d, y = i.cy + (h - (e.c.top + e.c.height / 2)) * f, b = [
			s.H / 2 + (i.cy - i.hy - y) / f,
			s.W / 2 - (i.cx + i.hx - g) / d,
			s.H / 2 - (i.cy + i.hy - y) / f,
			s.W / 2 + (i.cx - i.hx - g) / d
		], x = Z.contentBlur * (1 - qf(0, 1, $(v.x)));
		t(n, "--glass-ride-x", `${(g - p).toFixed(2)}px`, ""), t(n, "--glass-ride-y", `${(y - h).toFixed(2)}px`, ""), t(n, "--glass-zoom", `${d.toFixed(4)} ${f.toFixed(4)}`, ""), t(n, "--glass-clip", `inset(${b.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / d).toFixed(1)}px / ${(i.r / f).toFixed(1)}px)`, ""), t(n, "--glass-soft", z_(x, 2), "");
	}, Ue = (e, t, n, r, i = 0) => {
		let a = t.a.height * t.sc / f_;
		return {
			width: e.W,
			height: e.H,
			unit: a,
			cx: t.body.cx - e.L,
			cy: t.body.cy - e.T,
			hx: t.body.hx,
			hy: t.body.hy,
			radius: 999,
			bodyX: 0,
			blob: t.blob,
			bevel: f_ * .42,
			shadow: .12 * Q(.55, 1, t.t),
			shadowSoftness: 34 * Q(.6, 1, t.t),
			shadowOffset: 22 * Q(.5, 1, t.t),
			strength: 1 - i,
			tune: {
				bendCurve: Q(1.6, m_.bendCurve, i),
				bendDepth: Q(1, m_.bendDepth, i),
				saturation: Q(1, m_.saturation, i),
				frostEdge: m_.frostEdge,
				fresnel: 1 - i
			},
			color: i > 0 ? Jf(me, ge, i) : me,
			border: i > 0 ? Y ? [
				0,
				0,
				0
			] : [
				1,
				1,
				1
			] : void 0,
			borderAlpha: i > 0 ? i * (Y ? g_.alpha : g_.darkAlpha) : void 0,
			borderWidth: i > 0 ? g_.width : void 0,
			surface: pe,
			edgeClear: .2,
			cursorLight: i < .5,
			glow: t.lit && (t.blob && !t.parted && t.lit.blob ? {
				...t.lit,
				halo: {
					around: "blob",
					amount: t.out * t.lit.spill
				}
			} : t.lit),
			refraction: {
				paint: (t) => {
					let i = Yf(pe), a = i !== n.fill;
					n.fill = i, t.fillStyle = i, t.fillRect(0, 0, e.W, e.H);
					let o = t.canvas, s = `${o.width}:${o.height}:${e.L}:${e.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`, d = performance.now();
					n.ctx ||= n.canvas.getContext("2d");
					let m = {
						left: e.L,
						top: e.T,
						right: e.L + e.W,
						bottom: e.T + e.H
					}, h = n.rigid && n.size === `${o.width}:${o.height}` && Math.abs(e.L - n.left + scrollX - n.sx) < .05 && Math.abs(e.T - n.top + scrollY - n.sy) < .05 && !n.pinned.some((e) => {
						let t = e.getBoundingClientRect();
						return t.width > 0 && t.height > 0 && t.right > m.left && t.left < m.right && t.bottom > m.top && t.top < m.bottom;
					}), g = d - n.at > 120, _ = h && n.scrolled;
					n.scrolled = !1;
					let v = !!n.ctx && (n.stale || s !== n.key && !h || !G && g && !_);
					if (clearTimeout(n.timer), n.timer = 0, _ && g && !v && !G && gp((e) => n.timer = e, () => {
						n.stale = !0, f && (f.repaint = !0), p && (p.repaint = !0), c?.wake();
					}), n.ctx && v) {
						n.stale = !1, n.key = s, n.at = d, n.size = `${o.width}:${o.height}`, n.left = e.L, n.top = e.T, n.sx = scrollX, n.sy = scrollY, (n.canvas.width !== o.width || n.canvas.height !== o.height) && (n.canvas.width = o.width, n.canvas.height = o.height), n.ctx.setTransform(1, 0, 0, 1, 0, 0), n.ctx.clearRect(0, 0, o.width, o.height), n.ctx.setTransform(t.getTransform());
						let i = {
							pinned: [],
							touched: !1,
							loose: !1
						};
						wf(n.ctx, document.body, {
							origin: {
								left: e.L,
								top: e.T
							},
							region: m,
							skip: (e) => e === l || e === u || e.hasAttribute("data-glass-skip"),
							onStale: () => {
								n.stale = !0, r();
							},
							found: i
						}), n.pinned = i.pinned, n.rigid = !i.loose && !i.touched;
					}
					return t.save(), t.setTransform(1, 0, 0, 1, 0, 0), t.drawImage(n.canvas, 0, 0), t.restore(), v || a;
				},
				refract: 44,
				magnify: 0,
				dispersion: Q(.12, 0, i),
				blurCenter: .35,
				blurEdge: 2.2,
				frost: Q(he, J, i),
				blur: m_.blur * i,
				blurMix: m_.frostMix
			},
			screenX: t.body.cx,
			screenY: t.body.cy
		};
	}, We = (e, t) => ({
		height: t,
		paint: (t, n) => {
			Tf(t, document.body, {
				left: e.L,
				top: e.T,
				width: e.W,
				height: e.H
			}, n, {
				skip: (e) => e === l || e === u || e.hasAttribute("data-glass-skip"),
				onStale: Me
			});
		}
	}), Ge = (e, t) => e.grow && e.blob ? {
		cx: e.grow.cx - t.L,
		cy: e.grow.cy - t.T,
		hx: e.grow.hx,
		hy: e.grow.hy,
		radius: e.grow.r,
		blob: void 0,
		glow: e.lit && {
			...e.lit,
			x: e.lit.x - e.blob.x,
			y: e.lit.y - e.blob.y,
			halo: void 0
		},
		screenX: e.grow.cx,
		screenY: e.grow.cy
	} : null, Ke = () => {
		if (!l || !c) return;
		let t = c.resolveColor(Zf(l.parentElement));
		pe = [
			t[0],
			t[1],
			t[2]
		];
		let n = .2126 * t[0] + .7152 * t[1] + .0722 * t[2] > .5;
		if (me = n ? [
			1,
			1,
			1
		] : [
			0,
			0,
			0
		], he = p_, J = n ? m_.tint : m_.darkTint, ge = n ? [
			1,
			1,
			1
		] : m_.dark, "glassFill" in l.dataset) {
			let e = "glassReady" in l.dataset;
			e && delete l.dataset.glassReady;
			let t = c.resolveColor(getComputedStyle(l).backgroundColor);
			e && (l.dataset.glassReady = ""), t[3] > .02 && (me = [
				t[0],
				t[1],
				t[2]
			], he = 1, J = h_, ge = me, n = .2126 * me[0] + .7152 * me[1] + .0722 * me[2] > .5);
		}
		Y = n;
		let r = n ? "light" : "dark";
		if (l.dataset.glassTone !== r && (l.dataset.glassTone = r), u) {
			u.dataset.glassTone !== r && (u.dataset.glassTone = r), _e = parseFloat(getComputedStyle(u).borderTopLeftRadius) || 24;
			let t = `${l.offsetWidth}px`;
			e && u.style.width !== t && (u.style.width = t);
		}
	}, qe = (e) => {
		let t = e?.parentElement, n = e?.getContext("2d");
		if (c = ip(), !e || !t || !n || !c) return () => {};
		let s = c;
		l = t, t.dataset.glassAnchor = "", r && (t.dataset.glassTempo = r);
		let d = H_(), O = [d], k = (e, t) => {
			let n = +!!ve(), r = !!ke();
			if (t) {
				m.x = _.x = v.x = T.x = n, m.v = _.v = v.v = T.v = h.x = h.v = g.x = g.v = 0;
				for (let e of C) e.x = n, e.v = 0;
				return Ae = !1, we(n, e, !0), ce = [], ue = null, n || ye(), G = !1;
			}
			if (n && m.x === 0 && !se) {
				!U && !F && M.x < .08 && Ne(void 0, void 0, 1, !1, !0);
				for (let e of [...O, Je]) e && (e.stale = !0);
				ce = [], le = 0;
			}
			if (o) {
				if (se = !!n, n && !r) return G = !0;
				let t = n ? {
					omega: 2 * Math.PI / Math.max(i() ? Bf.menu.open : Kf.open, .05),
					zeta: 1 - $(Kf.openBounce, 0, .95)
				} : {
					omega: 2 * Math.PI / Math.max(i() ? Bf.menu.close : Kf.close, .05),
					zeta: 1 - $(Kf.closeBounce, 0, .95)
				};
				G = Ef(m, n, t, e);
				let a = i() ? Bf.menu.open / Math.max(Kf.open, .05) : 1, o = (e, r) => n ? {
					omega: 2 * Math.PI / Math.max(e * a, .05),
					zeta: 1 - $(r, 0, .95)
				} : t, s = Ef(y, n, o(Kf.reach, Kf.reachBounce), e), c = Ef(b, n, o(Kf.size, Kf.sizeBounce), e), l = Ef(x, n, o(Kf.reachAcross, Kf.reachAcrossBounce), e), u = Ef(S, n, o(Kf.sizeAcross, Kf.sizeAcrossBounce), e);
				if (G = G || s || c || l || u, we(n, e, !1), !n && m.x <= .012 && Math.abs(m.v) <= .15) {
					m.x = m.v = 0;
					for (let e of C) e.x = e.v = 0;
					D || (D = !0, we(0, e, !0), ye(), Me()), G = !1;
				} else D = !1;
				return G;
			}
			if (i()) {
				let t = a ? Bf.morph : Bf.stretch;
				e *= n ? t.open : t.close;
			}
			if (n) E = 0, Ae = !1;
			else if (a && ue === null && m.x > .004 && E < Z.closeDelay) return E += e, G = !0;
			let s = a && Z.closeSoft > .5;
			if (!n && ue === null && ce.length > 1 && m.x > .004 && !s) {
				let e = (u?.querySelectorAll(S_).length ?? 0) * x_.itemsGap + x_.itemsFade, t = ce.length - 1, n = (t) => a ? Math.abs(t.open - 1) < .012 && Math.abs(t.cross - 1) < .012 && t.calm > .95 && Math.abs(t.rc) < .01 && t.drop > .995 : t.open >= .995 && t.bridge <= .02 && t.reveal >= e;
				for (; t > 0 && n(ce[t]);) t--;
				ue = ce[Math.min(t + 1, ce.length - 1)].t;
			}
			if (n && ue !== null) {
				let e = ue;
				ce = ce.filter((t) => t.t <= e), le = e, ue = null, m.v = _.v = v.v = h.v = g.v = 0, se = m.x > .02;
			}
			if (ue !== null) {
				if (ue -= e * (a ? Z.closePace : x_.closeSpeed / Math.max(x_.openSpeed, .1)), ue <= 0) return ue = null, ce = [], m.x = m.v = _.x = _.v = v.x = v.v = T.x = T.v = h.x = h.v = g.x = g.v = 0, se = K = oe = !1, we(0, e, !0), je(), ye(), Me(), G = Ae;
				let t = ce.length - 2;
				for (; t > 0 && ce[t].t > ue;) t--;
				let n = ce[t], r = ce[t + 1], i = $((ue - n.t) / Math.max(r.t - n.t, 1e-4));
				return m.x = Q(n.open, r.open, i), h.x = Q(n.bridge, r.bridge, i), g.x = Q(n.rc, r.rc, i), _.x = Q(n.cross, r.cross, i), v.x = Q(n.calm, r.calm, i), T.x = Q(n.drop, r.drop, i), T.v = 0, m.v = _.v = v.v = h.v = g.v = 0, K = n.snapped, oe = ae, we(0, e, !1, Q(n.reveal, r.reveal, i)), G = !0;
			}
			if (a) {
				let t = {
					omega: s ? Z.closeSpeed : Z.openSpeed * 1.5,
					zeta: 1
				}, r = Math.max(Z.weight, .1);
				n && !se && (se = !0, m.x > .02 ? w = Math.max(Z.openDelay, Z.dropDelay) : (w = 0, g.v += Z.kick / r)), n || (se = !1);
				let i = n === 1 && w < Z.openDelay;
				n && (w += e);
				let a = i || Ef(m, n, n ? {
					omega: Z.openSpeed,
					zeta: Z.openDamping
				} : t, e), o = i || Ef(_, n, n ? {
					omega: Z.crossSpeed,
					zeta: Z.crossDamping
				} : t, e), c = i || Ef(v, n, n ? {
					omega: Z.calmSpeed,
					zeta: 1
				} : t, e), l = n === 1 && w >= Z.dropDelay, u = n === 1 && !l || Ef(T, l ? 1 : n, n ? {
					omega: Z.dropSpeed,
					zeta: Math.min(Z.dropDamping, 1)
				} : t, e), d = Ef(g, 0, n || Ae ? {
					omega: Z.swingSpeed / Math.sqrt(r),
					zeta: Math.min(Z.swingDamping, .999)
				} : t, e);
				return d && Math.abs(g.x) < .006 && Math.abs(g.v) < .02 && (g.x = g.v = 0, d = !1), we(n, e, !1), !n && Math.max(m.x, _.x, v.x) < .004 ? ((m.x || _.x || v.x) && (je(), d = Ae), m.x = m.v = _.x = _.v = v.x = v.v = T.x = T.v = 0, d || (g.x = g.v = 0, Ae = !1), (Ae || !D) && (ye(), Me()), D = !Ae, G = Ae) : (D = !1, G = a || o || c || d || u, n && G && ce.length < 1500 && (le += e, ce.push({
					t: le,
					open: m.x,
					bridge: 0,
					rc: g.x,
					reveal: be,
					snapped: !1,
					cross: _.x,
					calm: v.x,
					drop: T.x
				})), G);
			}
			let c = Math.max(x_.weight, .1), l = x_.kick / c, d = Ef(m, n, n ? {
				omega: x_.openSpeed,
				zeta: x_.openDamping
			} : {
				omega: x_.closeSpeed,
				zeta: .7
			}, e), f = r && (!n || m.x < x_.detachAt), p = Ef(h, +!!f, f || !n ? D_ : K ? O_ : {
				omega: x_.snapSpeed,
				zeta: 1
			}, e);
			n && !se && m.x > .02 && (se = !0, g.v += l * .5), n || (se = K = !1), oe && !ae && n && !K && (K = !0, g.v += l), !oe && ae && !n && (g.v += l * .5), oe = ae;
			let k = Ef(g, 0, {
				omega: x_.recoilSpeed / Math.sqrt(c),
				zeta: Math.min(x_.recoilDamping, .999)
			}, e);
			k && Math.abs(g.x) < .006 && Math.abs(g.v) < .02 && (g.x = g.v = 0, k = !1);
			let A = we(n, e, !1);
			return !n && m.x < .004 && ye(), G = d || p || k || A, n && G && ce.length < 1500 && (le += e, ce.push({
				t: le,
				open: m.x,
				bridge: h.x,
				rc: g.x,
				reveal: be,
				snapped: K,
				cross: 0,
				calm: 0,
				drop: 0
			})), G;
		}, A = {
			canvas: e,
			ctx: n,
			dirty: !0,
			visible: !1,
			choices: o,
			pull: !0,
			grow: 1,
			step: (e, t) => {
				let n = ve(), r = t || n !== ne && W;
				ne = n;
				let i = k(e, r);
				return Ie(e, r) || i;
			},
			lens: (t) => {
				t && Ke();
				let n = Ve();
				if (!n || (He(n), n.onPanel || n.grow && n.parted && de)) return null;
				let { a: r } = n, i = a ? Math.ceil(Math.abs(Z.throw) * Z.kick / (Math.sqrt(Math.max(Z.weight, .1)) * Math.max(Z.swingSpeed, 1))) : 0, o = Math.ceil(Math.max(0, n.stretch.x - 1) * r.width * .5), s = Math.ceil(Math.max(0, n.stretch.y - 1) * r.height * .5), c = {
					L: Math.floor(r.left - __ - o),
					T: Math.floor(r.top - __ - i - s),
					W: Math.ceil(r.width + 2 * (__ + o)) + 1,
					H: Math.ceil(r.height * 1.8 + 2 * (__ + s) + i) + 1
				}, l = n.sc * n.stretch.x, u = n.sc * n.stretch.y;
				Ee(e, "transform-origin", `${r.left + r.width / 2 - c.L}px ${r.top + r.height / 2 - c.T}px`), Ee(e, "scale", l === 1 && u === 1 ? "" : l === u ? (1 / l).toFixed(6) : `${(1 / l).toFixed(6)} ${(1 / u).toFixed(6)}`);
				let f = v_;
				return Ee(e, "clip-path", n.c && de && !n.parted ? `inset(${n.seam.top - c.T - f}px ${c.L + c.W - n.seam.right - f}px ${c.T + c.H - n.seam.bottom - f}px ${n.seam.left - c.L - f}px)` : ""), {
					...Ue(c, n, d, Me, n.grow ? n.card : 0),
					reflection: We(c, r.height),
					blob: n.parted ? void 0 : n.blob,
					...Ge(n, c),
					left: c.L - r.left - n.edge.hostLeft,
					top: c.T - r.top - n.edge.hostTop
				};
			},
			drawn: () => {
				fe || (fe = !0, t.dataset.glassReady = "");
			},
			lost: () => {
				fe = !1, delete t.dataset.glassReady, A.grow = 1, delete t.dataset.glassMorphing, u && (u.dataset.glassOff = ""), ye();
			}
		};
		f = A;
		let j = () => t.matches(":disabled, [aria-disabled='true']"), N = (e) => {
			j() || e.button > 0 || zf.has(e) || (U = !0, Ne(e.clientX, e.clientY), Me());
		}, P = () => {
			U = !1, Me();
		}, I = null, L = (e) => {
			if (zf.has(e) || e.button !== 0 || e.pointerType === "touch" || !(e.target instanceof Element)) return;
			let n = e.target.closest("[aria-haspopup]");
			n && t.contains(n) && !n.matches(":disabled, [data-disabled], [aria-disabled='true']") && (n.getAttribute("aria-expanded") === "true" || ve() || (e.stopPropagation(), I = {
				id: e.pointerId,
				control: n
			}, N(e)));
		}, R = (e) => {
			let t = I;
			if (!t || e.pointerId !== t.id || (I = null, U = !1, Me(), e.type !== "pointerup" || !(e.target instanceof Node) || !t.control.contains(e.target))) return;
			let n = new PointerEvent("pointerdown", {
				bubbles: !0,
				cancelable: !0,
				composed: !0,
				view: window,
				pointerId: e.pointerId,
				pointerType: e.pointerType,
				isPrimary: e.isPrimary,
				button: 0,
				buttons: 1,
				pressure: .5,
				width: e.width,
				height: e.height,
				clientX: e.clientX,
				clientY: e.clientY,
				screenX: e.screenX,
				screenY: e.screenY,
				ctrlKey: e.ctrlKey,
				shiftKey: e.shiftKey,
				altKey: e.altKey,
				metaKey: e.metaKey
			});
			zf.add(n), t.control.dispatchEvent(n), Me();
		}, B = (e) => {
			e.pointerType !== "mouse" || j() || (te = !0, Me());
		}, ee = () => {
			U = te = !1, Me();
		}, V = () => {
			W = !0;
		}, H = () => {
			W = !1;
		};
		addEventListener("keydown", V, { capture: !0 }), addEventListener("pointerdown", H, { capture: !0 }), t.addEventListener("pointerdown", L, { capture: !0 }), addEventListener("pointerup", R, { capture: !0 }), addEventListener("pointercancel", R, { capture: !0 }), t.addEventListener("pointerdown", N), t.addEventListener("pointerup", P), t.addEventListener("pointercancel", P), t.addEventListener("pointerenter", B), t.addEventListener("pointerleave", ee);
		let re = new IntersectionObserver(([e]) => {
			A.visible = e.isIntersecting, Me();
		});
		re.observe(t);
		let ie = new ResizeObserver(Me);
		ie.observe(t);
		let q = (e) => {
			if (!(e.target instanceof Element)) for (let e of [...O, Je]) e && (e.scrolled = !0);
			f && (f.repaint = !0), p && (p.repaint = !0), s.wake();
		};
		return addEventListener("scroll", q, {
			passive: !0,
			capture: !0
		}), s.add(A), () => {
			removeEventListener("keydown", V, { capture: !0 }), removeEventListener("pointerdown", H, { capture: !0 }), t.removeEventListener("pointerdown", L, { capture: !0 }), removeEventListener("pointerup", R, { capture: !0 }), removeEventListener("pointercancel", R, { capture: !0 }), t.removeEventListener("pointerdown", N), t.removeEventListener("pointerup", P), t.removeEventListener("pointercancel", P), t.removeEventListener("pointerenter", B), t.removeEventListener("pointerleave", ee);
			for (let e of [
				"--glass-sway-y",
				"--glass-sway-sx",
				"--glass-sway-sy",
				"--glass-label",
				"--glass-label-blur",
				"--glass-lit"
			]) t.style.removeProperty(e);
			delete t.dataset.glassAnchor, delete t.dataset.glassMorphing, z(""), U = te = !1, s.remove(A), n.clearRect(0, 0, e.width, e.height), re.disconnect(), ie.disconnect(), removeEventListener("scroll", q, { capture: !0 });
			for (let e of O) clearTimeout(e.timer);
			delete t.dataset.glassReady, delete t.dataset.glassTone, f = null, l = null;
		};
	}, Je = null;
	return {
		setTrigger: qe,
		setPanel: (e, t, n) => {
			let r = e?.parentElement, i = e?.getContext("2d");
			if (!e || !r || !i) return () => {};
			let l = ip();
			if (!l) return r.dataset.glassOff = "", () => {};
			c = l, u = r, d = t;
			let m = Je = H_(), h = {
				canvas: e,
				ctx: i,
				dirty: !0,
				visible: r.hasAttribute("data-open"),
				choices: o,
				step: () => G,
				lens: (t) => {
					t && Ke();
					let r = Ve();
					if (!r?.c || r.t < .004 && !ve()) return de = !1, null;
					let { a: i, c: o } = r, c = Math.floor(Math.min(i.left, o.left) - y_), l = a ? s * Z.drop : 0, u = Math.floor(Math.min(i.top, o.top) - y_ - Math.max(l, 0)), d = {
						L: c,
						T: u,
						W: Math.ceil(Math.max(i.right, o.right) + y_ - c),
						H: Math.ceil(Math.max(i.bottom, o.bottom) + b_ + Math.max(-l, 0) - u)
					}, p = r.seam.left - c, h = r.seam.top - u;
					if (Ee(e, "clip-path", r.parted || r.morph ? "" : `path(evenodd,"M0 0H${d.W}V${d.H}H0Z M${p} ${h}H${r.seam.right - c}V${r.seam.bottom - u}H${p}Z")`), n && r.blob) {
						let e = r.body.cx + r.blob.x, t = r.body.cy + r.blob.y;
						Ee(n, "inset", `${(t - r.blob.hy - o.top - r.edge.top).toFixed(1)}px ${(o.right - e - r.blob.hx - r.edge.left).toFixed(1)}px ${(o.bottom - t - r.blob.hy - r.edge.top).toFixed(1)}px ${(e - r.blob.hx - o.left - r.edge.left).toFixed(1)}px`), Ee(n, "border-radius", `${r.blob.r.toFixed(1)}px`), Ee(n, "opacity", r.out.toFixed(3));
					}
					let g = r.parted && r.blob && !r.grow ? {
						cx: r.body.cx + r.blob.x - d.L,
						cy: r.body.cy + r.blob.y - d.T,
						hx: r.blob.hx,
						hy: r.blob.hy,
						radius: r.blob.r,
						blob: void 0,
						glow: r.lit && r.lit.blob ? {
							...r.lit,
							x: r.lit.x - r.blob.x,
							y: r.lit.y - r.blob.y,
							halo: {
								around: "body",
								amount: r.out * r.lit.spill
							}
						} : void 0,
						screenX: r.body.cx + r.blob.x,
						screenY: r.body.cy + r.blob.y
					} : {}, _ = !r.parted && !r.morph && f ? f : void 0;
					return r.grow ? {
						...Ue(d, r, m, Me, r.card),
						...Ge(r, d),
						reflection: r.parted ? void 0 : We(d, i.height),
						lightOf: _,
						left: c - o.left - r.edge.left,
						top: u - o.top - r.edge.top
					} : {
						...Ue(d, r, m, Me, r.parted ? 1 : r.morph ? r.card : 0),
						...g,
						lightOf: _,
						left: c - o.left - r.edge.left,
						top: u - o.top - r.edge.top
					};
				},
				drawn: () => {
					de || (de = !0, f && (f.dirty = !0));
				},
				lost: () => {
					r.dataset.glassOff = "";
				}
			};
			p = h;
			let g = (e) => !!e && !e.matches("[data-disabled], [aria-disabled='true']"), _ = (e) => {
				e.button > 0 || !(e.target instanceof Element) || !g(e.target.closest(C_)) || (Ne(e.clientX, e.clientY, 1, !0), Me());
			}, v = (e) => {
				if (e.key !== "Enter" && e.key !== " ") return;
				let t = document.activeElement?.closest(C_) ?? r.querySelector(`${S_}[data-highlighted]`);
				if (!g(t) || !r.contains(t)) return;
				let n = t.getBoundingClientRect();
				Ne(n.left + n.width / 2, n.top + n.height / 2, 1, !0), Me();
			};
			r.addEventListener("pointerdown", _), r.addEventListener("keydown", v);
			let y = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g, b = new MutationObserver((e) => {
				let t = (r.getAttribute("style") ?? "").replace(y, "");
				e.every((e) => e.attributeName === "style") ? e.some((e) => (e.oldValue ?? "").replace(y, "") !== t) && (f && (f.repaint = !0), h.repaint = !0, l.wake()) : (ve() && (h.visible = !0), Me());
			});
			b.observe(r, {
				attributes: !0,
				attributeOldValue: !0,
				attributeFilter: [
					"data-open",
					"data-closed",
					"data-ending-style",
					"data-side",
					"style"
				]
			});
			let x = new ResizeObserver(Me);
			x.observe(r);
			let S = new IntersectionObserver(([e]) => {
				h.visible = e.isIntersecting, Me();
			});
			return S.observe(r), l.add(h), Me(), () => {
				l.remove(h), r.removeEventListener("pointerdown", _), r.removeEventListener("keydown", v), i.clearRect(0, 0, e.width, e.height), b.disconnect(), x.disconnect(), S.disconnect(), delete r.dataset.glassTone, p = null, clearTimeout(m.timer), Je = null, de = !1, u = null, d = null, Me();
			};
		},
		setTempo: (e) => {
			r = e, l && (e ? l.dataset.glassTempo = e : delete l.dataset.glassTempo);
		}
	};
}
var W_ = "[position-try-fallbacks:none]! data-[side=bottom]:-translate-y-1/2 data-[side=top]:translate-y-1/2 data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-0.5))] data-[side=top]:[transform:translateY(calc(var(--anchor-height)*0.5))]", G_ = "data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-1))] data-[side=top]:[transform:translateY(var(--anchor-height))]", K_ = (0, k.createContext)(null), q_ = {
	position: "absolute",
	zIndex: -1,
	maxWidth: "none",
	pointerEvents: "none",
	width: 0,
	height: 0
};
function J_({ popup: e }) {
	let t = (0, k.useRef)(null), n = (0, k.useRef)(null), r = (0, k.useRef)(null);
	return (0, k.useEffect)(() => e.setPanel(t.current, n.current, r.current), [e]), /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
		/* @__PURE__ */ (0, X.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: q_
		}),
		/* @__PURE__ */ (0, X.jsx)("span", {
			ref: n,
			"aria-hidden": !0,
			"data-glass-hold": ""
		}),
		/* @__PURE__ */ (0, X.jsx)("span", {
			ref: r,
			"aria-hidden": !0,
			"data-glass-card-shadow": ""
		})
	] });
}
function Y_({ popup: e }) {
	let t = (0, k.useRef)(null);
	return (0, k.useEffect)(() => e.setTrigger(t.current), [e]), /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
		/* @__PURE__ */ (0, X.jsx)(Ep, {}),
		/* @__PURE__ */ (0, X.jsx)("style", {
			href: "liquid-glass-popup",
			precedence: "default",
			children: V_
		}),
		/* @__PURE__ */ (0, X.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: q_
		})
	] });
}
function X_({ children: e, delay: t = 0, className: n }) {
	return /* @__PURE__ */ (0, X.jsxs)("span", {
		className: n,
		children: [/* @__PURE__ */ (0, X.jsx)("span", {
			className: "sr-only",
			children: e
		}), /* @__PURE__ */ (0, X.jsx)("span", {
			"aria-hidden": !0,
			style: { "--glass-at": `${t}s` },
			children: Array.from(e, (e, t) => /* @__PURE__ */ (0, X.jsx)("span", {
				"data-glass-char": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		})]
	});
}
var Z_ = (e) => k.Children.map(e, (e) => typeof e == "string" && e.trim() ? /* @__PURE__ */ (0, X.jsx)(X_, { children: e }) : e);
function Q_({ matchWidth: e = !1, opening: t = "stretch", from: n = "top", tempo: r } = {}) {
	let i = (0, k.useMemo)(() => U_(e, t, n), [
		e,
		t,
		n
	]);
	return i.setTempo(r), i;
}
// ui/src/components/liquid-glass/glass-button-group.tsx
var $_ = (0, k.createContext)({
	size: "md",
	vertical: !1
}), e1 = (0, k.createContext)(!1);
function t1({ children: e, orientation: t, disabled: n, loop: r, ...i }) {
	return (0, k.useContext)(e1) ? /* @__PURE__ */ (0, X.jsx)(u_, {
		disabled: n,
		...i,
		children: e
	}) : /* @__PURE__ */ (0, X.jsx)(c_, {
		orientation: t,
		disabled: n,
		loop: r,
		...i,
		children: /* @__PURE__ */ (0, X.jsx)(e1.Provider, {
			value: !0,
			children: e
		})
	});
}
var n1 = {
	sm: {
		pad: "p-0.5",
		stacked: "rounded-[16px]"
	},
	md: {
		pad: "p-1",
		stacked: "rounded-[20px]"
	},
	lg: {
		pad: "p-1",
		stacked: "rounded-[24px]"
	}
}, r1 = {
	sm: "h-3.5",
	md: "h-4",
	lg: "h-5"
}, i1 = {
	sm: "h-7 min-w-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5",
	md: "h-8 min-w-8 gap-2 px-3.5 text-sm [&_svg]:size-4",
	lg: "h-10 min-w-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]"
}, a1 = {
	sm: 12,
	md: 14,
	lg: 18
}, o1 = {
	sm: 6,
	md: 8,
	lg: 8
}, s1 = 1200, c1 = {
	shadowOffset: .35,
	shadowSoftness: .35
}, l1 = "bg-white text-neutral-900", u1 = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function d1({ children: e, orientation: t = "horizontal", size: n = "md", material: r = "tinted", tint: i, disabled: a, loop: o, tempo: s, className: c = "", ...l }) {
	let u = t === "vertical", d = (0, k.useContext)(K_);
	if (k.Children.toArray(e).some((e) => (0, k.isValidElement)(e) && e.type === d1)) return /* @__PURE__ */ (0, X.jsx)(t1, {
		orientation: t,
		disabled: a,
		loop: o,
		"data-glass-tempo": s,
		className: `inline-flex shrink-0 gap-2 ${u ? "flex-col items-stretch" : "items-center"} ${c}`,
		...l,
		children: e
	});
	let f = r === "tinted" && !/(^|\s)!?bg-/.test(c) ? l1 : "", p = /(^|\s)!?rounded-/.test(c) ? "" : u ? n1[n].stacked : "rounded-full";
	return /* @__PURE__ */ (0, X.jsxs)(t1, {
		orientation: t,
		disabled: a,
		loop: o,
		"data-glass-host": "",
		"data-glass-tempo": s,
		"data-glass-fill": d && r === "tinted" ? "" : void 0,
		className: `inline-flex shrink-0 ${u ? "flex-col items-stretch" : "items-center"} ${p} ${n1[n].pad} font-semibold whitespace-nowrap select-none ${u1[r]} ${f} ${c}`,
		...l,
		children: [d ? /* @__PURE__ */ (0, X.jsx)(Y_, { popup: d }) : /* @__PURE__ */ (0, X.jsx)(Dp, {
			material: r,
			tint: i,
			optics: u ? c1 : void 0
		}), /* @__PURE__ */ (0, X.jsx)($_.Provider, {
			value: {
				size: n,
				vertical: u
			},
			children: e
		})]
	});
}
function f1({ children: e, asChild: t = !1, reveal: n, className: r = "", type: i = "button", ...a }) {
	let { size: o } = (0, k.useContext)($_), s = (0, k.useContext)(e1), c = `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full ${i1[o]} outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:shrink-0`, [l, u] = (0, k.useState)(!1), d = (0, k.useRef)(0);
	(0, k.useEffect)(() => () => clearTimeout(d.current), []);
	let f = n !== void 0 && !t, p = (e, t, n = 0) => {
		clearTimeout(d.current);
		let r = () => {
			u(t), Tp(e.closest("[role=\"toolbar\"]") ?? e.closest("[data-glass-host]") ?? e);
		};
		n ? d.current = window.setTimeout(r, n) : r();
	}, { onPointerEnter: m, onPointerLeave: h, onFocus: g, onBlur: _, style: v, ...y } = a, b = f ? {
		"aria-label": n,
		...y,
		style: {
			"--glass-gap": `${o1[o]}px`,
			...v,
			paddingInline: `calc(${a1[o]}px * max(var(--glass-open, 0), ${+!!l}))`
		},
		onPointerEnter: (e) => (m?.(e), p(e.currentTarget, !0)),
		onPointerLeave: (e) => (h?.(e), p(e.currentTarget, !1, e.pointerType === "touch" ? s1 : 0)),
		onFocus: (e) => (g?.(e), e.currentTarget.matches(":focus-visible") && p(e.currentTarget, !0)),
		onBlur: (e) => (_?.(e), p(e.currentTarget, !1))
	} : a, x = f ? `transition-[padding] ${Sp}` : "", S = f ? /* @__PURE__ */ (0, X.jsx)(Cp, {
		word: n,
		shown: l,
		keep: !0,
		children: e
	}) : /* @__PURE__ */ (0, X.jsx)(xp, { children: e });
	if (s) return /* @__PURE__ */ (0, X.jsx)(l_, {
		render: t ? k.Children.only(e) : void 0,
		type: i,
		className: `${c} ${x} ${r}`,
		...b,
		children: t ? void 0 : S
	});
	if (t) {
		let t = k.Children.only(e);
		return (0, k.cloneElement)(t, {
			...a,
			className: `${c} ${t.props.className ?? ""} ${r}`
		});
	}
	return /* @__PURE__ */ (0, X.jsx)("button", {
		type: i,
		className: `${c} ${x} ${r}`,
		...b,
		children: S
	});
}
function p1({ className: e = "" }) {
	let { size: t, vertical: n } = (0, k.useContext)($_), r = (0, k.useContext)(e1), i = /* @__PURE__ */ (0, X.jsx)("span", {
		role: "separator",
		"aria-orientation": n ? "horizontal" : "vertical",
		className: `shrink-0 bg-current opacity-20 ${n ? "mx-2.5 my-0.5 h-px" : `mx-0.5 ${r1[t]} w-px`} ${e}`
	});
	return r ? /* @__PURE__ */ (0, X.jsx)(d_, { render: i }) : i;
}
// ui/src/components/liquid-glass/glass-counter.tsx
var m1 = {
	stepDur: 130,
	stagger: 90,
	ease: [
		.35,
		-.02,
		.43,
		1
	],
	sideScale: .7,
	sideOffset: .52,
	sideOpacity: .17,
	centerScale: .9,
	centerBlur: .042,
	anticDur: 100,
	anticScale: .94,
	anticLift: .125,
	landDur: 740,
	landPeak: 1.03
};
function h1([e, t, n, r]) {
	let i = (e, t, n) => 3 * e * n * (1 - n) * (1 - n) + 3 * t * n * n * (1 - n) + n * n * n;
	return (a) => {
		if (a <= 0) return 0;
		if (a >= 1) return 1;
		let o = 0, s = 1, c = a;
		for (let t = 0; t < 20; t++) i(e, n, c) < a ? o = c : s = c, c = (o + s) / 2;
		return i(t, r, c);
	};
}
h1(m1.ease);
function g1(e) {
	return e >= 1 ? 0 : Math.exp(-3 * e) * Math.cos(3 * Math.PI * e) * (1 - e);
}
(() => {
	let e = 0;
	for (let t = 1; t < 400; t++) e = Math.min(e, g1(t / 400));
	return -e;
})();
// node_modules/@ui-sdk/core/dist/foundation/popups/modal-attribute.js
function _1(e) {
	if (e !== null) return e === "false" ? !1 : e === "pointer" || e === "trap-focus" ? e : !0;
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-slots.js
function v1(e, t, n, r, i) {
	e.press?.keydown(t, n, r, i) || e.focus?.keydown(t) || e.popup.triggerKeydown(t);
}
function y1(e, t, n) {
	Sa(n, t) && e.popup.keydown(t);
}
function b1(e, t, n, r) {
	let { preset: i, control: a, contentProps: o, triggerElement: s, element: c, popup: l, press: u, rules: d, presentation: f } = t, { placement: p } = i;
	i.resetStyles?.bind(e);
	let m = !!o(n).inline;
	return (f ?? l).bind(e, {
		inline: m,
		anchor: () => a.anchor() ?? p?.anchor(e, o().anchor, s),
		position: p && !m ? () => p.options(o(n), {
			side: i.side,
			align: "center"
		}, c("arrow")) : void 0,
		rendered: r && ((e) => tr(r, e)),
		initialFocus: u && (() => u.initialFocus(l.element(), o().initialFocus, d?.preferredFocus)),
		backdrop: () => c("backdrop"),
		...d?.bind?.()
	});
}
function x1(e, t) {
	return e.get().trigger === null && e.set({ trigger: t }), () => {
		e.get().trigger === t && !e.get().open && e.set({ trigger: null });
	};
}
function S1(e) {
	return e({
		props: {
			id: "id",
			disabled: "boolean",
			focusableWhenDisabled: "boolean",
			payload: "value"
		},
		state: (e, { key: t, props: n }) => ({
			open: e.open && (e.trigger === null || e.trigger === t),
			disabled: !!n.disabled
		}),
		attrs: (e, { id: t, key: n, props: r, api: i }) => {
			let { press: a, focus: o, role: s } = i.internal;
			return (a ?? o)?.triggerAttrs(e, t, n, r, s) ?? {};
		},
		on: {
			pointerenter: (e, { api: t, key: n, props: r }) => !r.disabled && t.internal.hover?.enter(e, n, r.payload),
			pointerleave: (e, { api: t }) => t.internal.hover?.leave(e),
			focusin: (e, { api: t, key: n, props: r }) => !r.disabled && t.internal.focus?.enter(n, r.payload, e),
			focusout: (e, { api: t }) => t.internal.focus?.leave(e),
			keydown: (e, { api: t, el: n, key: r, props: i }) => n && v1(t.internal, e, n, r, i)
		},
		press: ({ api: e, key: t, props: n }, r) => e.internal.press?.press(t, n, r),
		bind(e, { api: t, key: n, id: r, store: i }) {
			return x1(i, n);
		}
	});
}
function C1(e) {
	return e({
		props: {
			side: "string",
			align: "string",
			sideOffset: "number",
			alignOffset: "number",
			collisionPadding: "number",
			container: "value",
			arrowPadding: "number",
			anchor: "string",
			initialFocus: "string",
			finalFocus: "string",
			keepMounted: "boolean"
		},
		connect: ba,
		role: (e, { api: t }) => t.internal.role,
		roles: [
			"dialog",
			"alertdialog",
			"menu",
			"tooltip"
		],
		keys: ["Tab"],
		state: (e) => ({
			open: e.open,
			modal: e.modal,
			presentation: e.presentation,
			payload: e.payload
		}),
		present: (e, { props: t, api: n }) => e.mounted || !!t.keepMounted || n.internal.role === "tooltip",
		attrs: (e, { id: t, api: n }) => {
			let { role: r, press: i, triggerName: a } = n.internal;
			return {
				...to(e, t),
				tabindex: r === "tooltip" ? void 0 : "-1",
				...i?.contentAttrs(e, t, r),
				...a?.contentAttrs(e, t)
			};
		},
		on: {
			keydown: (e, { api: t, el: n }) => n && y1(t.internal, e, n),
			pointerenter: (e, { api: t }) => t.internal.hover?.enter(e),
			pointerleave: (e, { api: t }) => t.internal.hover?.leaveContent(e)
		},
		bind(e, t) {
			return Co(t.store, "titled"), b1(e, t.api.internal, t.key, t);
		}
	});
}
function w1(e) {
	return e({ present: (e) => e.presentation === "sheet" });
}
function T1(e) {
	return e({
		attrs: (e, { id: t }) => ({ id: `${t}-title` }),
		bind: (e, { store: t }) => So(t, "titled", { now: !0 })
	});
}
function E1(e) {
	return e({
		attrs: (e, { id: t }) => ({ id: `${t}-description` }),
		bind: (e, { store: t }) => So(t, "described", { now: !0 })
	});
}
function D1(e) {
	return e({
		attrs: () => ({ type: "button" }),
		press: ({ api: e }, t) => e.internal.control.hide({
			reason: "close-press",
			event: t
		})
	});
}
function O1(e) {
	return e({
		state: (e) => ({ open: e.open }),
		attrs: (e) => ({
			"aria-hidden": "true",
			...Oi(e.open)
		}),
		bind(e, { api: t }) {
			t.internal.popup.checkPlacement();
		}
	});
}
// node_modules/@ui-sdk/core/dist/components/popover/popover.js
function k1(e) {
	let t = Do(e, { preset: xu });
	return {
		...t,
		internal: Object.assign(t.internal, { shortcutOf: (t) => Mu(e, "trigger", t, { beside: !0 }) })
	};
}
var A1 = /* @__PURE__ */ xr({
	name: "popover",
	options: {
		container: "value",
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		onPayloadChange: "callback",
		modal: _1,
		openOnHover: "boolean",
		delay: "number",
		closeDelay: "number",
		presentation: "string",
		controller: "value",
		dismissible: "boolean",
		onDismissAttempt: "callback"
	},
	state: (e) => ({
		...Oo(e),
		apple: fi()
	}),
	sync: (e) => e.open === void 0 ? {} : { open: e.open },
	api: k1,
	slots: (e) => {
		let t = S1(e), n = C1(e);
		return {
			trigger: e({
				props: {
					id: "id",
					disabled: "boolean",
					focusableWhenDisabled: "boolean",
					payload: "value",
					shortcut: "string"
				},
				state: t.state,
				attrs: (e, n) => ({
					...t.attrs(e, n),
					"aria-keyshortcuts": n.props.shortcut ? mi(n.props.shortcut, e.apple) : void 0
				}),
				on: t.on,
				press: t.press,
				bind(e, n) {
					let { api: r, key: i } = n, a = t.bind(e, n);
					Au(n.store);
					let o = ju(() => n.props.shortcut, (e) => {
						n.props.disabled || (r.isOpen() ? r.internal.control.hide({
							reason: "shortcut",
							event: e
						}) : r.internal.control.show({
							event: e,
							by: "keyboard",
							reason: "shortcut",
							trigger: i,
							payload: n.props.payload
						}));
					}, { layer: e }, (e) => tr(n, e));
					return () => {
						o(), a?.();
					};
				}
			}),
			content: e({
				...n,
				props: {
					...n.props,
					inline: "boolean"
				},
				state: (e) => ({
					open: e.open,
					modal: e.modal,
					presentation: e.presentation,
					payload: e.payload
				})
			}),
			viewport: w1(e),
			title: T1(e),
			description: E1(e),
			close: D1(e),
			arrow: O1(e),
			shortcut: Nu(e, (e, t, n) => n && t.internal.shortcutOf(n))
		};
	},
	agent: { actions: ["setOpen"] }
}), j1 = /* @__PURE__ */ new WeakMap();
function M1(e) {
	let t = j1.get(e);
	return t || j1.set(e, t = {
		value: void 0,
		listeners: /* @__PURE__ */ new Set()
	}), t;
}
var N1 = () => () => {};
function P1(e, t) {
	let n = k.useCallback((t) => {
		if (!e) return () => {};
		let { listeners: n } = M1(e);
		return n.add(t), () => {
			n.delete(t);
		};
	}, [e]);
	return k.useSyncExternalStore(e ? n : N1, () => e ? j1.get(e)?.value : void 0, () => void 0) ?? t;
}
function F1(e, t) {
	k.useLayoutEffect(() => {
		if (!e) return;
		let n = M1(e);
		return n.value = t, n.listeners.forEach((e) => e()), () => {
			n.value === t && (n.value = void 0, n.listeners.forEach((e) => e()));
		};
	}, [e, t]);
}
// node_modules/@ui-sdk/react/dist/popup.js
var I1 = k.createContext(void 0);
function L1(e) {
	let t = k.useContext(I1);
	return e ?? t;
}
function R1(e, t) {
	let n = k.useContext(t);
	return e ?? n;
}
function z1(e, t) {
	return /* @__PURE__ */ (0, X.jsx)(B1, {
		element: e,
		container: t
	});
}
function B1({ element: e, container: t }) {
	let n = oi(t), [r] = k.useState(V1);
	k.useInsertionEffect(() => {
		n && r.placed(n);
	}, [r, n]);
	let i = e, a = k.cloneElement(i, { ref: zu(i.props.ref ?? null, r.track) }), o = t ? /* @__PURE__ */ (0, X.jsx)(I1.Provider, {
		value: t,
		children: a
	}) : a;
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(H1, {
		tree: r,
		target: n
	}), n ? (0, ii.createPortal)(o, n) : o] });
}
function V1() {
	let e = [], t = !1, n, r = null, i = () => queueMicrotask(() => {
		if (e = e.filter((e) => e.isConnected), t || n) return;
		let r = e.map(U1);
		r.length && (n = () => r.forEach((e) => e()));
	}), a = (t) => {
		t instanceof HTMLElement && !e.includes(t) && (e = [...e.filter((e) => e.isConnected), t]);
	};
	return {
		track: a,
		placing(e) {
			r = e.lastChild;
		},
		placed(e) {
			if (e.lastChild === r) return;
			let n = r ? r.parentNode === e ? r.nextSibling : e.lastChild : e.firstChild;
			for (let e = n; e; e = e.nextSibling) a(e);
			t || i();
		},
		shown() {
			t = !0, n?.(), n = void 0;
		},
		hidden() {
			t = !1, i();
		}
	};
}
function H1({ tree: e, target: t }) {
	return k.useInsertionEffect(() => {
		t && e.placing(t);
	}, [e, t]), k.useLayoutEffect(() => (e.shown(), e.hidden), [e]), null;
}
function U1(e) {
	let t = e.ownerDocument;
	e.contains(t.activeElement) && t.activeElement.blur();
	for (let t of [e, ...e.querySelectorAll("[popover]")]) try {
		t.hidePopover();
	} catch {}
	let { style: n } = e;
	if (n.display === "none") return () => {};
	let r = n.getPropertyValue("display"), i = n.getPropertyPriority("display");
	return n.setProperty("display", "none", "important"), () => n.setProperty("display", r, i);
}
function W1(e, t) {
	return (n, r) => {
		let i = Vu("div", n, t, r);
		return ad(e, "viewport") ? /* @__PURE__ */ (0, X.jsx)("div", {
			...od(e, "viewport", {}),
			children: i
		}) : i;
	};
}
function G1({ primitive: e, controller: t, fallback: n, children: r }) {
	let i = P1(t, Ad(e));
	return i ? t ? /* @__PURE__ */ (0, X.jsx)(kd, {
		handle: i,
		children: r
	}) : r : n();
}
// node_modules/@ui-sdk/react/dist/popover.js
var K1 = Nd(A1, {
	trigger: "button",
	title: "h2",
	description: "p",
	close: "button",
	arrow: "div"
}), q1 = k.createContext(void 0), J1 = k.createContext(null);
function Y1({ children: e, container: t, ...n }) {
	let r = Zu(A1, n);
	return F1(n.controller, r), /* @__PURE__ */ (0, X.jsx)(kd, {
		handle: r,
		children: /* @__PURE__ */ (0, X.jsx)(q1.Provider, {
			value: t,
			children: e
		})
	});
}
function X1({ controller: e, ...t }) {
	let { disabled: n, focusableWhenDisabled: r, payload: i, shortcut: a, render: o, ...s } = t;
	return /* @__PURE__ */ (0, X.jsx)(J1.Provider, {
		value: { shortcut: a },
		children: /* @__PURE__ */ (0, X.jsx)(G1, {
			primitive: A1,
			controller: e,
			fallback: () => Vu("button", {
				type: "button",
				disabled: n && !r,
				"aria-disabled": n && r || void 0,
				...s
			}, o, {
				open: !1,
				disabled: !!n
			}),
			children: /* @__PURE__ */ (0, X.jsx)(K1.Trigger, { ...t })
		})
	});
}
function Z1({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, initialFocus: s, finalFocus: c, keepMounted: l, inline: u, container: d, render: f, ...p }) {
	let m = L1(R1(d, q1)), h = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: i,
		arrowPadding: a,
		anchor: o,
		initialFocus: s,
		finalFocus: c,
		keepMounted: l,
		inline: u
	}, g = jd(A1), _ = Md(g, "content", h, {
		...p,
		render: W1(g, f)
	});
	return _ && (u ? _ : z1(_, m));
}
var Q1 = K1.Title, $1 = K1.Description, e0 = K1.Close;
K1.Arrow;
// ui/src/components/liquid-glass/glass-popover.tsx
var t0 = {
	center: W_,
	edge: G_
};
function n0({ children: e, from: t = "bottom", tempo: n, ...r }) {
	let i = Q_({
		opening: "morph",
		from: t,
		tempo: n
	});
	return /* @__PURE__ */ (0, X.jsx)(Y1, {
		...r,
		children: /* @__PURE__ */ (0, X.jsx)(K_.Provider, {
			value: i,
			children: e
		})
	});
}
function r0({ children: e, className: t = "", ...n }) {
	let r = (0, k.useContext)(K_);
	return /* @__PURE__ */ (0, X.jsxs)(X1, {
		"data-glass-host": "",
		className: `inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-[15px] font-medium whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${t}`,
		...n,
		children: [r && /* @__PURE__ */ (0, X.jsx)(Y_, { popup: r }), /* @__PURE__ */ (0, X.jsx)("span", {
			className: "inline-flex items-center gap-[inherit]",
			children: Z_(e)
		})]
	});
}
function i0({ children: e, className: t = "", over: n = "center", side: r = "bottom", align: i = "center", sideOffset: a, ...o }) {
	let s = (0, k.useContext)(K_);
	return /* @__PURE__ */ (0, X.jsxs)(Z1, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		side: n === "center" ? "bottom" : r,
		align: i,
		sideOffset: a ?? 0,
		className: `group/glass w-72 max-w-[calc(100vw-1rem)] rounded-[26px] p-4 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${a === void 0 ? t0[n] : ""} ${t}`,
		...o,
		children: [s && /* @__PURE__ */ (0, X.jsx)(J_, { popup: s }), /* @__PURE__ */ (0, X.jsx)(K_.Provider, {
			value: null,
			children: /* @__PURE__ */ (0, X.jsx)("div", {
				"data-glass-list": "",
				className: "flex flex-col gap-3",
				children: e
			})
		})]
	});
}
function a0({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, X.jsx)(Q1, {
		className: `px-1 text-base font-semibold tracking-tight ${e}`,
		...t
	});
}
function o0({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, X.jsx)($1, {
		className: `-mt-2 px-1 text-sm leading-relaxed opacity-70 ${e}`,
		...t
	});
}
function s0({ variant: e = "quiet", className: t = "", ...n }) {
	return /* @__PURE__ */ (0, X.jsx)(e0, {
		"data-glass-pick": "",
		className: `inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap outline-none transition-[background-color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 [&_svg]:size-4 [&_svg]:shrink-0 ${e === "solid" ? "bg-neutral-900 text-white hover:bg-neutral-800 group-data-[glass-tone=dark]/glass:bg-white group-data-[glass-tone=dark]/glass:text-neutral-900 group-data-[glass-tone=dark]/glass:hover:bg-neutral-200" : "bg-current/10 hover:bg-current/15"} ${t}`,
		...n
	});
}
// ui/src/downloadJSON.ts
function c0(e, t) {
	let n = URL.createObjectURL(new Blob([JSON.stringify(e, null, 2)], { type: "application/json" })), r = document.createElement("a");
	r.href = n, r.download = t, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
}
// ui/src/useSigner.ts
var l0 = (e) => e < 1048576 ? `${(e / 1024).toFixed(1)} KiB` : `${(e / 1048576).toFixed(1)} MiB`, u0 = (e) => e instanceof Error ? e.message : "Request failed. Try again.";
function d0() {
	let [e, t] = (0, k.useState)(), [n, r] = (0, k.useState)("Connecting…"), [i, a] = (0, k.useState)([]), [o, s] = (0, k.useState)(""), [c, l] = (0, k.useState)(!1), [u, d] = (0, k.useState)(!1), f = (0, k.useRef)([]), p = (0, k.useRef)(!1), m = (0, k.useRef)(!1), h = (0, k.useRef)(!1), g = (0, k.useRef)(null), _ = (0, k.useRef)(0), v = () => a(f.current.map((e) => ({ ...e })));
	(0, k.useEffect)(() => {
		let e = new AbortController();
		return fetch("/api/info", { signal: e.signal }).then(async (e) => {
			if (!e.ok) throw Error("Start the local signer and reload this page.");
			let n = await e.json();
			t(n), r("Local signer ready");
		}).catch((t) => {
			e.signal.aborted || (r("Signer unavailable"), s(u0(t)));
		}), () => {
			e.abort(), g.current?.abort();
			for (let e of f.current) e.url && URL.revokeObjectURL(e.url);
		};
	}, []);
	function y(t) {
		if (p.current || !e) return;
		let n = [];
		for (let r of t) {
			if (f.current.length >= 12) {
				n.push("Queue full. Remove a file to add another.");
				break;
			}
			/\.pdf$/i.test(r.name) ? !r.size || r.size > e.max_bytes ? n.push(`${r.name}: use a nonempty PDF up to 8 MiB.`) : f.current.push({
				id: _.current++,
				file: r,
				state: "pending"
			}) : n.push(`${r.name}: choose a PDF.`);
		}
		s(n.join(" ")), v();
	}
	async function b() {
		if (!(p.current || m.current || !e)) {
			m.current = !0, d(!0);
			try {
				let e = await fetch("/api/sample");
				if (!e.ok) throw Error("Sample unavailable. Try again.");
				y([new File([await e.blob()], "sample.pdf", { type: "application/pdf" })]);
			} catch (e) {
				s(u0(e));
			} finally {
				m.current = !1, d(!1);
			}
		}
	}
	function x(e) {
		p.current || (f.current = f.current.filter((t) => e !== void 0 && t.id !== e || (t.url && URL.revokeObjectURL(t.url), !1)), s(""), v());
	}
	function S() {
		h.current = !0, g.current?.abort();
	}
	async function C() {
		if (p.current || m.current || !e || !f.current.some((e) => e.state !== "success")) return;
		p.current = !0, h.current = !1, l(!0), s("");
		let t = !1;
		try {
			for (let n of f.current) {
				if (h.current) break;
				if (n.state === "success") continue;
				n.state = "signing", n.message = "Signing and verifying…", v();
				let r = new AbortController();
				g.current = r;
				try {
					let t = await fetch("/api/sign", {
						method: "POST",
						headers: {
							"Content-Type": "application/pdf",
							"X-Demo-Token": e.token
						},
						body: n.file,
						signal: r.signal
					});
					if (!t.ok) {
						let e = await t.json().catch(() => ({}));
						throw Error(e.error || `Signing failed (${t.status}). Reload and retry.`);
					}
					if (t.headers.get("X-Signature-Verified") !== "true" || t.headers.get("X-Certificate-SHA256") !== e.fingerprint) throw Error("Signature confirmation missing. Reload and retry.");
					let i = await t.blob();
					n.url = URL.createObjectURL(i), n.bytes = i.size, n.ms = Number(t.headers.get("X-Signing-MS")) || 0, n.state = "success", n.message = void 0;
				} catch (e) {
					t = !0, n.state = r.signal.aborted ? "cancelled" : "error", n.message = r.signal.aborted ? "Cancelled. Retry when ready." : u0(e);
				}
				v();
			}
		} finally {
			g.current = null, p.current = !1, l(!1);
		}
		if (h.current && s("Batch stopped. Finished downloads are still available."), t || h.current) throw Error("Some documents still need signing.");
	}
	function w() {
		e && !p.current && c0({
			demo: !0,
			certificate_sha256: e.fingerprint,
			generated_at: (/* @__PURE__ */ new Date()).toISOString(),
			files: f.current.map((e) => ({
				name: e.file.name,
				status: e.state,
				verified: e.state === "success",
				bytes: e.bytes,
				signing_ms: e.ms,
				error: e.message
			}))
		}, "pdf-signer-demo-results.json");
	}
	return {
		info: e,
		connection: n,
		items: i,
		notice: o,
		running: c,
		loadingSample: u,
		add: y,
		sample: b,
		remove: x,
		cancel: S,
		sign: C,
		report: w
	};
}
// ui/src/verification.ts
var f0 = (e) => typeof e == "object" && !!e && !Array.isArray(e), p0 = (e) => typeof e == "string" && Number.isFinite(Date.parse(e));
function m0(e) {
	if (!f0(e) || typeof e.status != "string" || ![
		"valid",
		"invalid",
		"unsupported"
	].includes(e.status) || typeof e.message != "string" || typeof e.profile != "string" || typeof e.covers_current_document != "boolean") return !1;
	for (let t of [
		"subject",
		"issuer",
		"certificate_sha256"
	]) if (e[t] !== void 0 && typeof e[t] != "string") return !1;
	return e.valid_from !== void 0 && !p0(e.valid_from) || e.expires !== void 0 && !p0(e.expires) || e.certificate_sha256 !== void 0 && (typeof e.certificate_sha256 != "string" || !/^[a-f0-9]{64}$/.test(e.certificate_sha256) || typeof e.certificate_validity != "string" || ![
		"within_dates",
		"expired",
		"not_yet_valid"
	].includes(e.certificate_validity)) ? !1 : e.status !== "valid" || typeof e.certificate_sha256 == "string";
}
async function h0(e) {
	let t = await e.json().catch(() => void 0);
	if (!e.ok) {
		let n = f0(t) && typeof t.error == "string" ? t.error : `Verification failed (${e.status}). Reload the demo and try again.`;
		throw Error(n);
	}
	let n = () => /* @__PURE__ */ Error("Unexpected verification response. Reload the demo and try again.");
	if (!f0(t) || typeof t.status != "string" || ![
		"valid",
		"invalid",
		"unsigned",
		"modified",
		"unsupported"
	].includes(t.status) || t.trust !== "not_checked" || t.revocation !== "not_checked" || !Array.isArray(t.signatures) || t.signatures.length > 32 || !t.signatures.every(m0)) throw n();
	let r = t.signatures, i = r.length ? r.some((e) => e.status === "invalid") ? "invalid" : r.some((e) => e.status === "unsupported") ? "unsupported" : r.some((e) => e.covers_current_document) ? "valid" : "modified" : "unsigned";
	if (t.status !== i) throw n();
	return t;
}
// ui/src/VerifyPDF.tsx
var g0 = {
	valid: "Integrity verified",
	invalid: "Verification failed",
	unsigned: "No signatures found",
	modified: "Later changes detected",
	unsupported: "Not fully supported"
}, _0 = {
	valid: "Signatures passed. A signature covers the complete uploaded file.",
	invalid: "A signature or its signed bytes did not pass verification.",
	unsigned: "This PDF has no embedded digital signatures.",
	modified: "Signed bytes verify, but later bytes are not covered. Permitted changes were not assessed.",
	unsupported: "At least one signature uses a profile or algorithm this demo cannot check."
};
function v0({ token: e, maxBytes: t }) {
	let [n, r] = (0, k.useState)(), [i, a] = (0, k.useState)(), [o, s] = (0, k.useState)(), [c, l] = (0, k.useState)(""), [u, d] = (0, k.useState)(!1), [f, p] = (0, k.useState)(!1), m = (0, k.useRef)(null), h = (0, k.useRef)(null);
	(0, k.useEffect)(() => () => h.current?.abort(), []);
	let g = !e || u;
	function _(e) {
		if (g) return;
		let n = e[0];
		n && (e.length !== 1 || !/\.pdf$/i.test(n.name) || !n.size || n.size > (t || 8388608) ? l("Choose one nonempty PDF, up to 8 MiB.") : (r(n), a(void 0), s(void 0), l("")));
	}
	async function v() {
		if (!n || !e || h.current) return;
		let t = new AbortController();
		h.current = t, d(!0), a(void 0), s(void 0), l("");
		try {
			let r = await h0(await fetch("/api/verify", {
				method: "POST",
				headers: {
					"Content-Type": "application/pdf",
					"X-Demo-Token": e
				},
				body: n,
				signal: t.signal
			}));
			if (t.signal.aborted) throw new DOMException("Verification cancelled", "AbortError");
			a(r), s((/* @__PURE__ */ new Date()).toISOString());
		} catch (e) {
			throw l(t.signal.aborted ? "Verification cancelled. You can retry." : e instanceof TypeError ? "Cannot reach the local demo. Start it and retry." : e instanceof Error ? e.message : "Verification request failed."), e;
		} finally {
			h.current = null, d(!1);
		}
	}
	let y = () => {
		r(void 0), a(void 0), s(void 0), l("");
	};
	function b() {
		i && n && o && !u && c0({
			schema_version: 1,
			checked_at: o,
			file: {
				name: n.name,
				bytes: n.size
			},
			inspection: i,
			scope: "Offline signature integrity. Trust, revocation, timestamps, and permitted changes are not assessed."
		}, "pdf-verification-report.json");
	}
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "workbench verify-workbench",
		children: [/* @__PURE__ */ (0, X.jsxs)("section", {
			id: "verify-documents",
			className: "workspace",
			"aria-labelledby": "verify-title",
			tabIndex: -1,
			children: [
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "section-heading",
					children: [/* @__PURE__ */ (0, X.jsx)("h2", {
						id: "verify-title",
						children: "Verify an existing PDF"
					}), /* @__PURE__ */ (0, X.jsx)(ee, {
						size: 18,
						"aria-hidden": "true"
					})]
				}),
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: `dropzone ${f ? "dragging" : ""}`,
					onDragOver: (e) => {
						e.preventDefault(), g || p(!0);
					},
					onDragLeave: (e) => {
						e.currentTarget.contains(e.relatedTarget) || p(!1);
					},
					onDrop: (e) => {
						e.preventDefault(), p(!1), _(e.dataTransfer.files);
					},
					children: [
						/* @__PURE__ */ (0, X.jsx)("div", {
							className: "upload-art",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, X.jsxs)("div", {
								className: "paper-sheet",
								children: [/* @__PURE__ */ (0, X.jsx)(ee, {}), /* @__PURE__ */ (0, X.jsx)("span", { children: "PDF" })]
							})
						}),
						/* @__PURE__ */ (0, X.jsx)("h3", { children: "Drop a signed PDF here" }),
						/* @__PURE__ */ (0, X.jsx)("p", { children: "Trusted PDFs · up to 8 MiB" }),
						/* @__PURE__ */ (0, X.jsx)(Ap, {
							size: "lg",
							material: "tinted",
							className: "bg-white text-slate-800",
							icon: /* @__PURE__ */ (0, X.jsx)(ie, {}),
							disabled: g,
							onClick: () => m.current?.click(),
							children: "Choose signed PDF"
						}),
						/* @__PURE__ */ (0, X.jsx)("input", {
							id: "verify-file",
							ref: m,
							type: "file",
							accept: "application/pdf,.pdf",
							hidden: !0,
							onChange: (e) => {
								_(e.target.files || []), e.target.value = "";
							}
						})
					]
				}),
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "verify-selected",
					children: [/* @__PURE__ */ (0, X.jsx)(H, { "aria-hidden": "true" }), /* @__PURE__ */ (0, X.jsxs)("div", { children: [/* @__PURE__ */ (0, X.jsx)("span", {
						className: "file-name",
						title: n?.name,
						children: n?.name || "No file selected"
					}), /* @__PURE__ */ (0, X.jsx)("span", {
						className: "verify-file-size",
						children: n ? l0(n.size) : "The uploaded file stays unchanged."
					})] })]
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "notice",
					role: "status",
					children: c
				}),
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "batch-actions",
					children: [/* @__PURE__ */ (0, X.jsx)("div", {
						className: "sign-slot",
						children: /* @__PURE__ */ (0, X.jsx)(Nh, {
							size: "lg",
							material: "tinted",
							className: "bg-teal-800 text-white w-full",
							disabled: g || !n,
							resetKey: n,
							onAction: v,
							pendingLabel: "Checking…",
							successLabel: "Checked",
							resetAfter: 1500,
							children: "Verify PDF"
						})
					}), /* @__PURE__ */ (0, X.jsx)(Ap, {
						size: "lg",
						material: "tinted",
						className: "bg-slate-100 text-slate-600",
						icon: /* @__PURE__ */ (0, X.jsx)(ue, {}),
						disabled: !n && !c && !i,
						onClick: () => u ? h.current?.abort() : y(),
						children: u ? "Cancel check" : "Clear file"
					})]
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "progress",
					role: "status",
					children: u ? "Checking embedded signatures…" : "Offline check. No document changes."
				})
			]
		}), /* @__PURE__ */ (0, X.jsxs)("aside", {
			className: "receipt-panel verify-result",
			"aria-labelledby": "verify-result-title",
			children: [
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "receipt-heading",
					children: [
						/* @__PURE__ */ (0, X.jsx)(ae, {}),
						/* @__PURE__ */ (0, X.jsx)("h2", {
							id: "verify-result-title",
							children: "Verification result"
						}),
						/* @__PURE__ */ (0, X.jsx)(Ap, {
							size: "sm",
							material: "tinted",
							className: "ml-auto bg-white text-slate-800 w-8 !px-0",
							icon: /* @__PURE__ */ (0, X.jsx)(F, {}),
							"aria-label": "Export verification report",
							title: "Export verification report",
							disabled: !i || u,
							onClick: b
						})
					]
				}),
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "receipt-scene",
					children: [/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "seal-rings",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, X.jsx)("span", {}),
							/* @__PURE__ */ (0, X.jsx)("span", {}),
							/* @__PURE__ */ (0, X.jsx)("span", {})
						]
					}), /* @__PURE__ */ (0, X.jsxs)(Bg, {
						className: "receipt-card p-6",
						tint: .72,
						children: [
							/* @__PURE__ */ (0, X.jsx)("div", {
								className: `receipt-seal ${i && i.status !== "valid" ? "attention" : ""}`,
								children: /* @__PURE__ */ (0, X.jsx)(ee, { "aria-hidden": "true" })
							}),
							/* @__PURE__ */ (0, X.jsx)("strong", {
								className: "verify-status",
								role: "status",
								children: u ? "Checking signatures" : i ? g0[i.status] : c ? "Check not completed" : "Ready to verify"
							}),
							/* @__PURE__ */ (0, X.jsx)("p", {
								className: "verify-summary",
								children: i ? _0[i.status] : c ? "Resolve the message beside the file, then try again." : "Select an already signed PDF to check its integrity."
							}),
							/* @__PURE__ */ (0, X.jsx)("span", {
								className: "verify-count",
								children: i ? `${i.signatures.length} signature${i.signatures.length === 1 ? "" : "s"} found` : "—"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "signature-details",
					tabIndex: 0,
					"aria-label": "Signature details",
					children: [i?.signatures.map((e, t) => /* @__PURE__ */ (0, X.jsxs)("article", {
						className: "signature-detail",
						children: [
							/* @__PURE__ */ (0, X.jsxs)("h3", { children: [
								"Signature ",
								t + 1,
								" ",
								/* @__PURE__ */ (0, X.jsx)("span", { children: e.status === "valid" ? "Verified bytes" : e.status === "invalid" ? "Failed" : "Unsupported" })
							] }),
							/* @__PURE__ */ (0, X.jsx)("p", { children: e.message }),
							e.certificate_sha256 && /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)("dl", { children: [
								/* @__PURE__ */ (0, X.jsx)("dt", { children: "Certificate subject" }),
								/* @__PURE__ */ (0, X.jsx)("dd", { children: e.subject || "Not provided" }),
								/* @__PURE__ */ (0, X.jsx)("dt", { children: "Issuer" }),
								/* @__PURE__ */ (0, X.jsx)("dd", { children: e.issuer || "Not provided" }),
								/* @__PURE__ */ (0, X.jsx)("dt", { children: "Certificate dates" }),
								/* @__PURE__ */ (0, X.jsx)("dd", { children: e.certificate_validity === "within_dates" ? "Within validity period" : e.certificate_validity === "expired" ? "Expired" : "Not yet valid" })
							] }), /* @__PURE__ */ (0, X.jsxs)("details", { children: [
								/* @__PURE__ */ (0, X.jsx)("summary", { children: "Certificate details" }),
								/* @__PURE__ */ (0, X.jsxs)("dl", { children: [
									/* @__PURE__ */ (0, X.jsx)("dt", { children: "Valid from" }),
									/* @__PURE__ */ (0, X.jsx)("dd", { children: e.valid_from ? new Date(e.valid_from).toISOString() : "Not provided" }),
									/* @__PURE__ */ (0, X.jsx)("dt", { children: "Valid until" }),
									/* @__PURE__ */ (0, X.jsx)("dd", { children: e.expires ? new Date(e.expires).toISOString() : "Not provided" }),
									/* @__PURE__ */ (0, X.jsx)("dt", { children: "Signature profile" }),
									/* @__PURE__ */ (0, X.jsx)("dd", { children: e.profile })
								] }),
								/* @__PURE__ */ (0, X.jsx)("code", {
									className: "fingerprint",
									children: e.certificate_sha256
								})
							] })] })
						]
					}, t)), !i?.signatures.length && /* @__PURE__ */ (0, X.jsx)("p", {
						className: "verify-placeholder",
						children: "Signature details appear here."
					})]
				}),
				/* @__PURE__ */ (0, X.jsxs)("p", {
					className: "verify-trust",
					children: [
						/* @__PURE__ */ (0, X.jsx)("strong", { children: "Trust and revocation: not checked." }),
						/* @__PURE__ */ (0, X.jsx)("br", {}),
						"A valid signature does not establish a trusted identity."
					]
				})
			]
		})]
	});
}
// ui/src/App.tsx
function y0({ item: e, running: t, remove: n }) {
	return /* @__PURE__ */ (0, X.jsxs)("li", {
		className: "document-row",
		children: [
			/* @__PURE__ */ (0, X.jsx)("span", {
				className: "file-symbol",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, X.jsx)(H, {})
			}),
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "file-details",
				children: [/* @__PURE__ */ (0, X.jsx)("span", {
					className: "file-name",
					title: e.file.name,
					children: e.file.name
				}), /* @__PURE__ */ (0, X.jsx)("span", {
					className: `file-state ${e.state}`,
					title: e.message,
					children: e.state === "success" ? `Verified · ${e.ms?.toFixed(2)} ms · ${l0(e.bytes)} ` : e.message || `${l0(e.file.size)} · Ready`
				})]
			}),
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "file-actions",
				children: [e.url ? /* @__PURE__ */ (0, X.jsx)(Ap, {
					asChild: !0,
					size: "sm",
					material: "tinted",
					className: "bg-emerald-50 text-emerald-900",
					icon: /* @__PURE__ */ (0, X.jsx)(F, {}),
					children: /* @__PURE__ */ (0, X.jsx)("a", {
						href: e.url,
						download: e.file.name.replace(/\.pdf$/i, "") + "-signed.pdf",
						children: "Download"
					})
				}) : /* @__PURE__ */ (0, X.jsx)("span", {
					className: "download-placeholder",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, X.jsx)(Ap, {
					size: "sm",
					material: "tinted",
					className: "bg-slate-100 text-slate-600 w-8 !px-0",
					"aria-label": `Remove ${e.file.name}`,
					disabled: t,
					onClick: n,
					icon: /* @__PURE__ */ (0, X.jsx)(ue, {})
				})]
			})
		]
	});
}
function b0() {
	let e = d0(), [t, n] = (0, k.useState)("sign"), r = (0, k.useRef)(null), [i, a] = (0, k.useState)(!1), [o, s] = (0, k.useState)("all"), c = e.items.filter((e) => e.state === "success"), l = e.items.filter((e) => e.state === "error" || e.state === "cancelled"), u = e.items.filter((e) => o === "all" || (o === "signed" ? e.state === "success" : e.state !== "success")), d = !e.info || e.running || e.loadingSample, f = e.items.length > 0 && c.length === e.items.length, p = e.items.map((e) => e.id).join(",");
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "app-shell",
		children: [
			/* @__PURE__ */ (0, X.jsx)("a", {
				href: t === "sign" ? "#documents" : "#verify-documents",
				className: "skip-link",
				children: "Skip to documents"
			}),
			/* @__PURE__ */ (0, X.jsxs)("header", {
				className: "topbar",
				children: [
					/* @__PURE__ */ (0, X.jsxs)("a", {
						className: "brand",
						href: "/",
						"aria-label": "PDF signer home",
						children: [/* @__PURE__ */ (0, X.jsx)("span", {
							className: "brand-mark",
							children: /* @__PURE__ */ (0, X.jsx)(ae, {})
						}), /* @__PURE__ */ (0, X.jsx)("span", { children: "pdf-signer" })]
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "connection",
						role: "status",
						children: [/* @__PURE__ */ (0, X.jsx)("span", { className: e.info ? "status-dot online" : "status-dot" }), /* @__PURE__ */ (0, X.jsx)("span", {
							className: "connection-label",
							children: e.connection
						})]
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "top-actions",
						children: [/* @__PURE__ */ (0, X.jsx)("span", {
							className: "badge-slot",
							children: /* @__PURE__ */ (0, X.jsx)(Ng, { children: "Demo" })
						}), /* @__PURE__ */ (0, X.jsxs)(n0, {
							tempo: "quick",
							children: [/* @__PURE__ */ (0, X.jsxs)(r0, {
								"aria-label": "How it works",
								children: [/* @__PURE__ */ (0, X.jsx)(z, {}), /* @__PURE__ */ (0, X.jsx)("span", {
									className: "help-label",
									children: "How it works"
								})]
							}), /* @__PURE__ */ (0, X.jsxs)(i0, {
								over: "edge",
								align: "end",
								children: [
									/* @__PURE__ */ (0, X.jsx)(a0, { children: "Signed. Then verified." }),
									/* @__PURE__ */ (0, X.jsx)(o0, { children: "The demo embeds an RSA signature and public certificate in your PDF, then checks its integrity before download." }),
									/* @__PURE__ */ (0, X.jsx)("p", {
										className: "popover-note",
										children: "The certificate is self-signed. A valid signature does not establish a trusted identity."
									}),
									/* @__PURE__ */ (0, X.jsx)(s0, {
										variant: "solid",
										children: "Got it"
									})
								]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, X.jsxs)("main", { children: [
				/* @__PURE__ */ (0, X.jsxs)("div", {
					className: "intro",
					children: [/* @__PURE__ */ (0, X.jsxs)("div", { children: [/* @__PURE__ */ (0, X.jsx)("h1", { children: "Make it signed." }), /* @__PURE__ */ (0, X.jsx)("p", { children: "Your PDFs. A real signature. All local." })] }), /* @__PURE__ */ (0, X.jsx)(Og, {
						"aria-label": "PDF task",
						value: t,
						onValueChange: n,
						options: [{
							value: "sign",
							label: "Sign PDFs"
						}, {
							value: "verify",
							label: "Verify PDF"
						}]
					})]
				}),
				/* @__PURE__ */ (0, X.jsx)("div", {
					hidden: t !== "sign",
					children: /* @__PURE__ */ (0, X.jsxs)("div", {
						className: "workbench",
						children: [/* @__PURE__ */ (0, X.jsxs)("section", {
							id: "documents",
							className: "workspace",
							"aria-labelledby": "workspace-title",
							tabIndex: -1,
							children: [
								/* @__PURE__ */ (0, X.jsxs)("div", {
									className: "section-heading",
									children: [/* @__PURE__ */ (0, X.jsx)("h2", {
										id: "workspace-title",
										children: "Documents"
									}), /* @__PURE__ */ (0, X.jsxs)("span", {
										id: "queue-count",
										children: [e.items.length, " of 12 files"]
									})]
								}),
								/* @__PURE__ */ (0, X.jsxs)("div", {
									className: `dropzone ${i ? "dragging" : ""}`,
									onDragOver: (e) => {
										e.preventDefault(), d || a(!0);
									},
									onDragLeave: (e) => {
										e.currentTarget.contains(e.relatedTarget) || a(!1);
									},
									onDrop: (t) => {
										t.preventDefault(), a(!1), e.add(t.dataTransfer.files), s("all");
									},
									children: [
										/* @__PURE__ */ (0, X.jsxs)("div", {
											className: "upload-art",
											"aria-hidden": "true",
											children: [/* @__PURE__ */ (0, X.jsxs)("div", {
												className: "paper-sheet",
												children: [/* @__PURE__ */ (0, X.jsx)(H, {}), /* @__PURE__ */ (0, X.jsx)("span", { children: "PDF" })]
											}), /* @__PURE__ */ (0, X.jsx)("span", {
												className: "upload-bubble",
												children: /* @__PURE__ */ (0, X.jsx)(ce, {})
											})]
										}),
										/* @__PURE__ */ (0, X.jsx)("h3", { children: "Drop your PDFs here" }),
										/* @__PURE__ */ (0, X.jsx)("p", { children: "Trusted, unsigned PDFs · 8 MiB each" }),
										/* @__PURE__ */ (0, X.jsxs)("div", {
											className: "choose-actions",
											children: [/* @__PURE__ */ (0, X.jsx)(Ap, {
												size: "lg",
												material: "tinted",
												className: "bg-white text-slate-800",
												icon: /* @__PURE__ */ (0, X.jsx)(ie, {}),
												disabled: d,
												onClick: () => r.current?.click(),
												children: "Choose PDFs"
											}), /* @__PURE__ */ (0, X.jsx)(Ap, {
												size: "lg",
												disabled: d,
												onClick: () => {
													s("all"), e.sample();
												},
												"aria-label": "Try a sample PDF",
												children: "Try a sample"
											})]
										}),
										/* @__PURE__ */ (0, X.jsx)("input", {
											id: "files",
											ref: r,
											type: "file",
											accept: "application/pdf,.pdf",
											multiple: !0,
											hidden: !0,
											onChange: (t) => {
												e.add(t.target.files || []), t.target.value = "", s("all");
											}
										})
									]
								}),
								/* @__PURE__ */ (0, X.jsxs)("div", {
									className: "queue-heading",
									children: [/* @__PURE__ */ (0, X.jsx)(Og, {
										"aria-label": "Filter documents",
										value: o,
										onValueChange: s,
										size: "sm",
										options: [
											{
												value: "all",
												label: "All files"
											},
											{
												value: "ready",
												label: "Unsigned"
											},
											{
												value: "signed",
												label: "Signed"
											}
										]
									}), /* @__PURE__ */ (0, X.jsxs)("span", {
										className: "queue-caption",
										children: [c.length, " verified"]
									})]
								}),
								/* @__PURE__ */ (0, X.jsx)("div", {
									className: "queue-region",
									tabIndex: 0,
									"aria-label": "Document list",
									children: u.length ? /* @__PURE__ */ (0, X.jsx)("ul", {
										className: "queue",
										"aria-label": "Document queue",
										children: u.map((t) => /* @__PURE__ */ (0, X.jsx)(y0, {
											item: t,
											running: e.running,
											remove: () => e.remove(t.id)
										}, t.id))
									}) : /* @__PURE__ */ (0, X.jsxs)("div", {
										className: "empty-queue",
										children: [/* @__PURE__ */ (0, X.jsx)(H, { "aria-hidden": "true" }), /* @__PURE__ */ (0, X.jsx)("span", { children: e.items.length ? "No files in this view" : "Your documents will appear here" })]
									})
								}),
								/* @__PURE__ */ (0, X.jsx)("p", {
									className: "notice",
									role: "status",
									"aria-live": "polite",
									children: e.notice
								}),
								/* @__PURE__ */ (0, X.jsxs)("div", {
									className: "batch-actions",
									children: [/* @__PURE__ */ (0, X.jsx)("div", {
										className: "sign-slot",
										children: /* @__PURE__ */ (0, X.jsx)(Nh, {
											size: "lg",
											material: "tinted",
											className: "bg-teal-800 text-white w-full",
											resetKey: p,
											onAction: e.sign,
											pendingLabel: "Signing…",
											successLabel: "Verified",
											disabled: d || !e.items.length || f,
											children: l.length ? "Retry files" : "Sign PDFs"
										})
									}), /* @__PURE__ */ (0, X.jsxs)(d1, {
										"aria-label": "Queue actions",
										size: "lg",
										material: "tinted",
										className: "bg-slate-100 text-slate-600",
										children: [
											/* @__PURE__ */ (0, X.jsx)(f1, {
												"aria-label": "Cancel batch",
												title: "Cancel batch",
												disabled: !e.running,
												onClick: e.cancel,
												children: /* @__PURE__ */ (0, X.jsx)(ue, {})
											}),
											/* @__PURE__ */ (0, X.jsx)(p1, {}),
											/* @__PURE__ */ (0, X.jsx)(f1, {
												"aria-label": "Clear queue",
												title: "Clear queue",
												disabled: e.running || !e.items.length,
												onClick: () => e.remove(),
												children: /* @__PURE__ */ (0, X.jsx)(se, {})
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, X.jsx)("p", {
									className: "progress",
									role: "status",
									children: e.running ? "Signing and verifying your PDFs…" : l.length ? `${l.length} need attention. Retry when ready.` : f ? "Ready to download." : "Every download is verified."
								})
							]
						}), /* @__PURE__ */ (0, X.jsxs)("aside", {
							className: "receipt-panel",
							"aria-labelledby": "receipt-title",
							children: [
								/* @__PURE__ */ (0, X.jsxs)("div", {
									className: "receipt-heading",
									children: [/* @__PURE__ */ (0, X.jsx)(ae, {}), /* @__PURE__ */ (0, X.jsx)("h2", {
										id: "receipt-title",
										children: "Signature receipt"
									})]
								}),
								/* @__PURE__ */ (0, X.jsxs)("div", {
									className: "receipt-scene",
									children: [/* @__PURE__ */ (0, X.jsxs)("div", {
										className: "seal-rings",
										"aria-hidden": "true",
										children: [
											/* @__PURE__ */ (0, X.jsx)("span", {}),
											/* @__PURE__ */ (0, X.jsx)("span", {}),
											/* @__PURE__ */ (0, X.jsx)("span", {})
										]
									}), /* @__PURE__ */ (0, X.jsxs)(Bg, {
										className: "receipt-card p-6",
										tint: .72,
										children: [
											/* @__PURE__ */ (0, X.jsx)("div", {
												className: `receipt-seal ${l.length ? "attention" : ""}`,
												children: /* @__PURE__ */ (0, X.jsx)(ae, { "aria-hidden": "true" })
											}),
											/* @__PURE__ */ (0, X.jsx)("span", {
												className: "receipt-state",
												children: e.running ? "Signing in progress" : l.length ? "Needs attention" : f ? "Integrity verified" : "Ready to sign"
											}),
											/* @__PURE__ */ (0, X.jsxs)("strong", {
												className: "receipt-number",
												children: [String(c.length).padStart(2, "0"), /* @__PURE__ */ (0, X.jsxs)("span", { children: [" / ", String(e.items.length).padStart(2, "0")] })]
											}),
											/* @__PURE__ */ (0, X.jsx)("span", {
												className: "receipt-unit",
												children: "PDFs signed"
											}),
											/* @__PURE__ */ (0, X.jsxs)("div", {
												className: "receipt-metric",
												children: [/* @__PURE__ */ (0, X.jsx)("span", { children: "Engine time" }), /* @__PURE__ */ (0, X.jsxs)("strong", { children: [c.length ? c.reduce((e, t) => e + (t.ms || 0), 0).toFixed(2) : "—", /* @__PURE__ */ (0, X.jsx)("small", { children: " ms" })] })]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, X.jsxs)("ul", {
									className: "verification-list",
									children: [
										/* @__PURE__ */ (0, X.jsxs)("li", { children: [/* @__PURE__ */ (0, X.jsx)(L, {}), " Original bytes preserved"] }),
										/* @__PURE__ */ (0, X.jsxs)("li", { children: [/* @__PURE__ */ (0, X.jsx)(L, {}), " RSA / SHA-256 signature"] }),
										/* @__PURE__ */ (0, X.jsxs)("li", { children: [/* @__PURE__ */ (0, X.jsx)(L, {}), " Verified before download"] })
									]
								}),
								/* @__PURE__ */ (0, X.jsx)(Ap, {
									size: "lg",
									material: "tinted",
									className: "bg-white text-slate-800 w-full",
									icon: /* @__PURE__ */ (0, X.jsx)(F, {}),
									disabled: e.running || !(c.length || l.length),
									onClick: e.report,
									children: "Export report"
								}),
								/* @__PURE__ */ (0, X.jsxs)("div", {
									className: "identity",
									children: [
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "identity-label",
											children: "Disposable test identity"
										}),
										/* @__PURE__ */ (0, X.jsx)("p", { children: "Self-signed. Not a trusted identity." }),
										/* @__PURE__ */ (0, X.jsxs)(n0, {
											tempo: "quick",
											children: [/* @__PURE__ */ (0, X.jsxs)(r0, {
												disabled: !e.info,
												children: [/* @__PURE__ */ (0, X.jsx)(U, {}), "Certificate"]
											}), /* @__PURE__ */ (0, X.jsxs)(i0, {
												over: "edge",
												align: "end",
												children: [
													/* @__PURE__ */ (0, X.jsx)(a0, { children: "Test certificate" }),
													/* @__PURE__ */ (0, X.jsx)(o0, { children: "New identity on every server restart." }),
													/* @__PURE__ */ (0, X.jsx)("code", {
														className: "fingerprint",
														children: e.info?.fingerprint
													}),
													/* @__PURE__ */ (0, X.jsxs)("p", {
														className: "popover-note",
														children: ["Expires ", e.info && new Date(e.info.expires).toLocaleString()]
													}),
													/* @__PURE__ */ (0, X.jsx)(s0, { children: "Close" })
												]
											})]
										})
									]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, X.jsx)("div", {
					hidden: t !== "verify",
					children: /* @__PURE__ */ (0, X.jsx)(v0, {
						token: e.info?.token,
						maxBytes: e.info?.max_bytes
					})
				}),
				/* @__PURE__ */ (0, X.jsxs)("footer", { children: [/* @__PURE__ */ (0, X.jsxs)("span", { children: [/* @__PURE__ */ (0, X.jsx)(ne, {}), " Keys stay in memory. Uploads are not retained."] }), /* @__PURE__ */ (0, X.jsx)("span", { children: "Local demo" })] })
			] })
		]
	});
}
// ui/src/main.tsx
(0, de.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, X.jsx)(b0, {}));
