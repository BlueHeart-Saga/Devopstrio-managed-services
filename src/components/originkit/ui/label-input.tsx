/* eslint-disable */
// Label Input — Originkit

// Delivered by Originkit · stack: nextjs
"use client";

// Delivered by Originkit · stack: framer
// Paste into a Framer code component. Property controls included.
import * as React from "react"
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"

/**
 * Label Input: a field whose label is its placeholder until you are in it. On
 * focus the label lifts into the top edge with a small hop running along its
 * letters, the outline darkens in place, and the top line parts under the
 * label from its middle outward.
 */

type Kind = "email" | "password" | "text" | "tel"

export interface LabelInputProps {
    /** The label (and placeholder) while Kind is Email. */
    label?: string
    /** The label while Kind is Password. */
    passwordLabel?: string
    /** The label while Kind is Text. */
    textLabel?: string
    /** Colour behind the field. */
    background?: string
    /** Typeface of the label, the typed text and the warning. */
    font?: React.CSSProperties
    /** Size of the whole field, in % of its designed size. */
    scale?: number
    kind?: Kind
    value?: string
    corner?: number
    width?: number
    colors?: Partial<typeof DEFAULT_COLORS>
    onChange?: (value: string) => void
    style?: React.CSSProperties
    placeholder?: string
    id?: string
    name?: string
    required?: boolean
    autoComplete?: string
    prefix?: React.ReactNode
    prefixWidth?: number
    isPrefixActive?: boolean
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

const H = 52
const S = 0.78
const IN = 0.75
const STROKE = 1.5
const HEADROOM = 12
const EYE = 32
const MAIL = 16
const MAIL_GAP = 8
const MSG = 10
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/

const KIND_LABEL: Record<Kind, string> = { email: "Email", password: "Password", text: "Name", tel: "Phone" }

const DEFAULT_FONT: React.CSSProperties = { fontFamily: "Inter", fontWeight: 400, fontSize: 15, lineHeight: "1em" }
const SYSTEM_SANS = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'

const DEFAULT_COLORS = { 
  text: "#ffffff", 
  label: "rgba(255, 255, 255, 0.55)", 
  line: "rgba(255, 255, 255, 0.18)", 
  focus: "#f43f5e", 
  error: "#f43f5e" 
}

export function OriginkitLabelInput(props: LabelInputProps) {
    const {
        label = "Email", 
        passwordLabel, 
        textLabel, 
        background = "transparent", 
        font, 
        scale = 100, 
        kind = "text", 
        value: initial = "", 
        corner = 12, 
        width = 340,
        colors, 
        onChange, 
        style,
        id: propId,
        name,
        required,
        autoComplete,
        prefix,
        prefixWidth = 110,
        isPrefixActive = false,
    } = props

    const k = { ...DEFAULT_COLORS, ...colors }
    const c = {
        line: k.line, 
        focus: k.focus, 
        label: k.label, 
        labelUp: k.focus, 
        text: k.text, 
        eye: k.label, 
        eyeOn: k.text, 
        err: k.error,
        lineHot: `color-mix(in srgb, ${k.line}, ${k.focus} 35%)`,
        hover: `color-mix(in srgb, ${k.label} 16%, transparent)`,
    }

    const own = (kind === "password" ? passwordLabel : kind === "text" ? textLabel : undefined) ?? label
    const shownLabel = typeof own === "string" && own.length ? own : KIND_LABEL[kind] ?? KIND_LABEL.text
    const f = { ...DEFAULT_FONT, ...(font ?? {}) }
    const fsRaw = typeof f.fontSize === "string" ? parseFloat(f.fontSize) : f.fontSize
    const fs = clamp(typeof fsRaw === "number" && Number.isFinite(fsRaw) ? fsRaw : 15, 10, 24)
    const family = f.fontFamily ? `${f.fontFamily}, ${SYSTEM_SANS}` : SYSTEM_SANS
    const fontKey = `${family}|${f.fontWeight}|${f.fontStyle}|${fs}|${f.letterSpacing}`
    const zoom = clamp(typeof scale === "number" && Number.isFinite(scale) ? scale : 100, 50, 300) / 100
    const W = clamp(width, 180, 800)
    const r = clamp(corner, 0, H / 2)
    const secret = kind === "password"
    const email = kind === "email"
    const generatedId = `lbi-${useId().replace(/:/g, "")}`
    const id = propId || generatedId
    const errId = `${id}-err`

    const [focus, setFocus] = useState(false)
    const [value, setValue] = useState(initial)
    const [show, setShow] = useState(false)
    const [flip, setFlip] = useState(0)
    const [checked, setChecked] = useState(false)

    const lab = useRef<HTMLLabelElement | null>(null)
    const [lw, setLw] = useState(50)
    useLayoutEffect(() => {
        const el = lab.current
        if (!el) return
        const measure = () => setLw(el.offsetWidth)
        measure()
        const fonts = el.ownerDocument.fonts
        fonts?.addEventListener?.("loadingdone", measure)
        return () => fonts?.removeEventListener?.("loadingdone", measure)
    }, [shownLabel, fontKey])

    useEffect(() => {
        setValue(initial)
        setShow(false)
        setChecked(false)
    }, [kind, initial])

    const pWidth = prefix ? prefixWidth : 0
    const up = focus || isPrefixActive || (value && value.length > 0)
    const bad = email && checked && value.length > 0 && !EMAIL.test(value.trim())
    const ix = email ? MAIL + MAIL_GAP : 0

    const lx = Math.max(14, r + 4)
    const x0 = Math.max(r * 0.6, lx - 5)
    const x1 = lx + lw * S + 5
    const a = r - IN
    const R = W - IN
    const B = H - IN
    const nm = (x0 + x1) / 2

    const ring =
        r > 0
            ? `M${nm},${IN} L${W - r},${IN} A${a},${a} 0 0 1 ${R},${r} L${R},${H - r} A${a},${a} 0 0 1 ${W - r},${B} L${r},${B} A${a},${a} 0 0 1 ${IN},${H - r} L${IN},${r} A${a},${a} 0 0 1 ${r},${IN} Z`
            : `M${IN},${IN} L${R},${IN} L${R},${B} L${IN},${B} Z`
    const maskId = `${id}-notch`

    const reveal = () => {
        setShow((s) => !s)
        setFlip((f) => f + 1)
    }

    const ink = bad ? c.err : focus ? c.focus : c.line
    const eyeRight = Math.max(8, lx - (EYE - 16) / 2)

    return (
        <div style={{ width: "100%", ...style, display: "flex", alignItems: "center", justifyContent: "flex-start", background }}>
        <div
            className="lbi"
            data-up={up ? "true" : undefined}
            data-focus={focus ? "true" : "false"}
            data-bad={bad ? "true" : "false"}
            style={{
                display: "block",
                width: "100%",
                maxWidth: W,
                padding: `${HEADROOM}px 0 ${HEADROOM + (email ? MSG : 0)}px`,
                zoom,
                fontFamily: family,
                fontWeight: f.fontWeight,
                fontStyle: f.fontStyle,
                letterSpacing: f.letterSpacing,
            }}
        >
            <style>{`
.lbi-ring path { fill: none; stroke-width: ${STROKE}; stroke-linecap: round; transition: stroke .2s ease; }
.lbi-gap { transform-box: view-box; transform: scaleX(0); transition: transform .26s cubic-bezier(.3,.7,.3,1) .04s; }
.lbi[data-up="true"] .lbi-gap { transform: scaleX(1); transition-delay: 0s; }
.lbi-label { transition: transform .26s cubic-bezier(.3,.7,.3,1), color .2s ease; }
.lbi-label span { display: inline-block; white-space: pre; }
.lbi[data-focus="true"] .lbi-label span { animation: lbi-hop .34s cubic-bezier(.3,.7,.4,1) both; animation-delay: calc(var(--i) * 22ms); }
@keyframes lbi-hop { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-3px); } }
.lbi-field[data-flip="0"] { animation: lbi-flip-a .22s ease; }
.lbi-field[data-flip="1"] { animation: lbi-flip-b .22s ease; }
@keyframes lbi-flip-a { from { opacity: .35; filter: blur(2px); } to { opacity: 1; filter: none; } }
@keyframes lbi-flip-b { from { opacity: .35; filter: blur(2px); } to { opacity: 1; filter: none; } }
.lbi-eye:hover { background: ${c.hover}; }
.lbi[data-focus="false"][data-bad="false"]:hover .lbi-ring path { stroke: ${c.lineHot}; }
.lbi-err { animation: lbi-err .18s ease both; }
@keyframes lbi-err { from { opacity: 0; transform: translateY(-3px); } }
.lbi-field { text-overflow: ellipsis; cursor: text; }
.lbi-field:focus { text-overflow: clip; }
.lbi-eye:focus-visible { outline: 2px solid ${c.focus}; outline-offset: -2px; }
.lbi-eye svg { position: absolute; transition: opacity .18s ease, transform .18s ease; }
@media (prefers-reduced-motion: reduce) {
  .lbi-gap, .lbi-label { transition: none; }
  .lbi[data-focus="true"] .lbi-label span, .lbi-field[data-flip], .lbi-err { animation: none; }
}
`}</style>
            <div style={{ position: "relative", width: "100%", height: H, borderRadius: r }}>
                <svg className="lbi-ring" width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", inset: 0, display: "block", overflow: "visible" }}>
                    <mask id={maskId} maskUnits="userSpaceOnUse" x={-4} y={-4} width={W + 8} height={H + 8}>
                        <rect x={-4} y={-4} width={W + 8} height={H + 8} fill="white" />
                        <rect className="lbi-gap" x={x0} y={-2} width={x1 - x0} height={IN + STROKE + 2} fill="black" style={{ transformOrigin: `${nm}px 0` }} />
                    </mask>
                    <path d={ring} stroke={ink} mask={`url(#${maskId})`} />
                </svg>

                {prefix && (
                    <div
                        className="lbi-prefix"
                        style={{
                            position: "absolute",
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: pWidth,
                            display: "flex",
                            alignItems: "center",
                            zIndex: 10,
                            borderRight: `1px solid ${focus ? c.focus : c.line}`,
                            transition: "border-color .2s ease",
                        }}
                    >
                        {prefix}
                    </div>
                )}

                {email && (
                    <svg className="lbi-mail" width={MAIL} height={MAIL} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ position: "absolute", left: lx, top: (H - MAIL) / 2, color: c.eye, pointerEvents: "none" }}>
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                )}

                <label
                    className="lbi-label"
                    htmlFor={id}
                    ref={lab}
                    style={{
                        position: "absolute",
                        left: up ? lx : pWidth ? pWidth + 12 : lx,
                        top: 0,
                        height: H,
                        display: "flex",
                        alignItems: "center",
                        fontSize: fs,
                        lineHeight: 1,
                        color: bad ? c.err : up ? c.labelUp : c.label,
                        transformOrigin: "0 50%",
                        transform: up ? `translateY(${-H / 2}px) scale(${S})` : ix ? `translateX(${ix}px)` : "none",
                        pointerEvents: "none",
                        whiteSpace: "nowrap",
                        transition: "transform .26s cubic-bezier(.3,.7,.3,1), left .26s cubic-bezier(.3,.7,.3,1), color .2s ease",
                    }}
                >
                    {[...shownLabel].map((ch, i) => (
                        <span key={i} style={{ "--i": i } as React.CSSProperties}>
                            {ch}
                        </span>
                    ))}
                    {required && <span className="text-rose-500 font-bold ml-1">*</span>}
                </label>

                <input
                    id={id}
                    className="lbi-field"
                    data-flip={flip === 0 ? undefined : flip % 2}
                    type={email ? "email" : kind === "tel" ? "tel" : secret && !show ? "password" : "text"}
                    name={name || (email ? "email" : kind === "tel" ? "phone" : undefined)}
                    autoCorrect="off"
                    autoCapitalize="off"
                    autoComplete={autoComplete || (email ? "email" : kind === "tel" ? "tel" : "off")}
                    spellCheck={false}
                    required={required}
                    value={value}
                    aria-invalid={bad || undefined}
                    aria-describedby={bad ? errId : undefined}
                    onChange={(e) => {
                        const v = e.target.value
                        setValue(v)
                        if (checked && (!v || EMAIL.test(v.trim()))) setChecked(false)
                        onChange?.(v)
                    }}
                    onFocus={() => {
                        setFocus(true)
                    }}
                    onBlur={() => {
                        setFocus(false)
                        if (email && value) setChecked(true)
                    }}
                    onKeyDown={(e) => {
                        if (email && e.key === "Enter" && value) setChecked(true)
                    }}
                    onInvalid={(e) => {
                        if (!email) return
                        e.preventDefault()
                        setChecked(true)
                    }}
                    inputMode={email ? "email" : kind === "tel" ? "tel" : undefined}
                    style={
                        {
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            boxSizing: "border-box",
                            margin: 0,
                            border: 0,
                            outline: "none",
                            background: "transparent",
                            borderRadius: r,
                            paddingLeft: pWidth ? pWidth + 12 : lx + ix,
                            paddingRight: secret ? eyeRight + EYE + 6 : lx,
                            font: "inherit",
                            fontSize: fs,
                            color: c.text,
                            caretColor: c.focus,
                        } as React.CSSProperties
                    }
                />

                {secret && (
                    <button
                        className="lbi-eye"
                        type="button"
                        onPointerDown={(e) => e.preventDefault()}
                        onClick={reveal}
                        aria-label={show ? "Hide password" : "Show password"}
                        aria-pressed={show}
                        style={{
                            position: "absolute",
                            right: eyeRight,
                            top: (H - EYE) / 2,
                            width: EYE,
                            height: EYE,
                            padding: 0,
                            border: 0,
                            borderRadius: EYE / 2,
                            background: "transparent",
                            color: show ? c.eyeOn : c.eye,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            transition: "background-color .15s, color .15s",
                        }}
                    >
                        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ opacity: show ? 0 : 1, transform: `scale(${show ? 0.8 : 1})` }}>
                            <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ opacity: show ? 1 : 0, transform: `scale(${show ? 1 : 0.8})` }}>
                            <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
                            <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
                            <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
                            <path d="m2 2 20 20" />
                        </svg>
                    </button>
                )}

                {bad && (
                    <div className="lbi-err" id={errId} style={{ position: "absolute", left: lx, top: H + 5, fontSize: (fs * 12) / 15, lineHeight: "14px", color: c.err, whiteSpace: "nowrap", pointerEvents: "none" }}>
                        Enter a valid email
                    </div>
                )}
            </div>
        </div>
        </div>
    )
}

export default function LabelInput(props: LabelInputProps) {
  return <OriginkitLabelInput {...props} />;
}
