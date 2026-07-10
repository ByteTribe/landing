// ByteTribe Design System — runtime bundle.
// Monta window.ByteTribe com todos os componentes, para uso em <script> direto
// (sem build step). Os fontes originais em components (arquivos .jsx) usam ES
// modules com import React / export, que nao rodam em <script> no navegador;
// este bundle redeclara os mesmos componentes referenciando React global
// (carregado via UMD nos HTMLs). Mantem props e estilos 1:1 com os .jsx.
(function () {
  var React = window.React;
  var { useState, useRef, useEffect } = React;

  /* ----------------------------- core/buttons ----------------------------- */
  var buttonSizes = {
    sm: { padding: "0 12px", height: "30px", font: "var(--text-body-sm)", gap: "6px" },
    md: { padding: "0 16px", height: "36px", font: "var(--text-body)", gap: "8px" },
    lg: { padding: "0 20px", height: "44px", font: "var(--text-body-lg)", gap: "8px" },
  };
  function buttonVariantStyle(variant) {
    switch (variant) {
      case "secondary": return { background: "var(--surface-2)", color: "var(--text-primary)", border: "1px solid var(--border-strong)" };
      case "ghost": return { background: "transparent", color: "var(--text-secondary)", border: "1px solid transparent" };
      case "danger": return { background: "var(--danger-subtle)", color: "var(--danger)", border: "1px solid transparent" };
      default: return { background: "var(--brand)", color: "var(--text-on-brand)", border: "1px solid transparent" };
    }
  }
  function Button(props) {
    var variant = props.variant || "primary";
    var size = props.size || "md";
    var disabled = props.disabled || false;
    var icon = props.icon || null;
    var children = props.children;
    var s = buttonSizes[size];
    var v = buttonVariantStyle(variant);
    return React.createElement("button", {
      onClick: disabled ? undefined : props.onClick,
      disabled: disabled,
      style: Object.assign({
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        gap: s.gap, height: s.height, padding: s.padding,
        borderRadius: "var(--radius-sm)", font: s.font, fontWeight: 600,
        letterSpacing: "var(--tracking-normal)",
        cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.45 : 1,
        transition: "background var(--duration-fast) var(--ease-out), transform var(--duration-instant) var(--ease-out)",
      }, v),
      onMouseDown: function (e) { if (!disabled) e.currentTarget.style.transform = "scale(0.97)"; },
      onMouseUp: function (e) { e.currentTarget.style.transform = "scale(1)"; },
      onMouseLeave: function (e) { e.currentTarget.style.transform = "scale(1)"; },
    }, icon, children);
  }

  var iconButtonSizeMap = { sm: 28, md: 34, lg: 40 };
  function IconButton(props) {
    var size = props.size || "md";
    var variant = props.variant || "ghost";
    var active = props.active || false;
    var px = iconButtonSizeMap[size];
    var bg = active ? "var(--brand-subtle)" : variant === "ghost" ? "transparent" : "var(--surface-2)";
    var color = active ? "var(--brand)" : "var(--text-secondary)";
    return React.createElement("button", {
      "aria-label": props["aria-label"],
      onClick: props.onClick,
      style: {
        width: px, height: px, display: "inline-flex", alignItems: "center", justifyContent: "center",
        borderRadius: "var(--radius-sm)", background: bg, color: color,
        border: variant === "outline" ? "1px solid var(--border-strong)" : "1px solid transparent",
        cursor: "pointer", transition: "background var(--duration-fast) var(--ease-out), color var(--duration-fast) var(--ease-out)",
      },
    }, props.children);
  }

  /* ----------------------------- core/badges ------------------------------ */
  var badgeTones = {
    neutral: { bg: "var(--surface-2)", color: "var(--text-secondary)" },
    brand: { bg: "var(--brand-subtle)", color: "var(--brand)" },
    success: { bg: "var(--success-subtle)", color: "var(--success)" },
    warning: { bg: "var(--warning-subtle)", color: "var(--warning)" },
    danger: { bg: "var(--danger-subtle)", color: "var(--danger)" },
  };
  function Badge(props) {
    var tone = props.tone || "neutral";
    var t = badgeTones[tone] || badgeTones.neutral;
    return React.createElement("span", {
      style: {
        display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 9px",
        borderRadius: "var(--radius-full)", font: "var(--text-caption)",
        letterSpacing: "var(--tracking-wide)", textTransform: "uppercase",
        background: t.bg, color: t.color,
      },
    }, props.children);
  }

  function Chip(props) {
    var selected = props.selected || false;
    return React.createElement("span", {
      onClick: props.onClick,
      style: {
        display: "inline-flex", alignItems: "center", gap: 6,
        padding: "5px 10px 5px 12px", borderRadius: "var(--radius-full)",
        font: "var(--text-body-sm)", cursor: props.onClick ? "pointer" : "default",
        background: selected ? "var(--brand-subtle)" : "var(--surface-2)",
        color: selected ? "var(--brand)" : "var(--text-secondary)",
        border: "1px solid " + (selected ? "var(--brand-subtle-border)" : "var(--border)"),
      },
    },
      props.children,
      props.onRemove && React.createElement("span", {
        onClick: function (e) { e.stopPropagation(); props.onRemove(); },
        style: { opacity: 0.6, fontSize: 11 },
      }, "✕"));
  }

  /* ------------------------------ core/card ------------------------------- */
  function Card(props) {
    var elevated = props.elevated || false;
    var interactive = props.interactive || false;
    var padding = props.padding || "24px";
    return React.createElement("div", {
      style: Object.assign({
        background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)", boxShadow: elevated ? "var(--shadow-md)" : "none",
        padding: padding, cursor: interactive ? "pointer" : "default",
        transition: "border-color var(--duration-fast) var(--ease-out), transform var(--duration-fast) var(--ease-out)",
      }, props.style || {}),
      onMouseEnter: function (e) { if (interactive) e.currentTarget.style.borderColor = "var(--border-strong)"; },
      onMouseLeave: function (e) { if (interactive) e.currentTarget.style.borderColor = "var(--border)"; },
    }, props.children);
  }

  /* ------------------------------ forms/input ----------------------------- */
  function Input(props) {
    var error = props.error;
    var icon = props.icon || null;
    return React.createElement("label", {
      style: { display: "flex", flexDirection: "column", gap: 6, width: "100%" },
    },
      props.label && React.createElement("span", { style: { font: "var(--text-label)", color: "var(--text-secondary)" } }, props.label),
      React.createElement("div", { style: { position: "relative", display: "flex", alignItems: "center" } },
        icon && React.createElement("span", { style: { position: "absolute", left: 12, color: "var(--text-tertiary)", display: "flex" } }, icon),
        React.createElement("input", {
          type: props.type || "text", value: props.value, placeholder: props.placeholder,
          onChange: function (e) { props.onChange && props.onChange(e.target.value); },
          style: {
            width: "100%", height: 38, borderRadius: "var(--radius-sm)",
            padding: icon ? "0 12px 0 36px" : "0 12px", background: "var(--surface-2)",
            border: "1px solid " + (error ? "var(--danger)" : "var(--border)"),
            color: "var(--text-primary)", font: "var(--text-body)", outline: "none",
          },
          onFocus: function (e) { e.currentTarget.style.borderColor = "var(--border-focus)"; },
          onBlur: function (e) { e.currentTarget.style.borderColor = error ? "var(--danger)" : "var(--border)"; },
        })
      ),
      (props.hint || error) && React.createElement("span", {
        style: { font: "var(--text-caption)", color: error ? "var(--danger)" : "var(--text-tertiary)" },
      }, error || props.hint));
  }

  function Search(props) {
    var shortcut = props.shortcut === undefined ? "⌘K" : props.shortcut;
    return React.createElement("div", {
      style: {
        display: "flex", alignItems: "center", gap: 8, height: 36, padding: "0 12px",
        borderRadius: "var(--radius-full)", background: "var(--surface-2)",
        border: "1px solid var(--border)", width: "100%", maxWidth: 320,
      },
    },
      React.createElement("span", { style: { color: "var(--text-tertiary)", fontSize: 14 } }, "⌕"),
      React.createElement("input", {
        value: props.value, placeholder: props.placeholder || "Buscar...",
        onChange: function (e) { props.onChange && props.onChange(e.target.value); },
        style: { flex: 1, background: "transparent", border: "none", outline: "none", color: "var(--text-primary)", font: "var(--text-body-sm)" },
      }),
      shortcut && React.createElement("span", {
        style: { font: "var(--text-mono-sm)", color: "var(--text-tertiary)", border: "1px solid var(--border)", borderRadius: "var(--radius-xs)", padding: "1px 6px" },
      }, shortcut));
  }

  function Select(props) {
    var open = useState(false);
    var setOpen = open[1];
    var ref = useRef(null);
    useEffect(function () {
      function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
      document.addEventListener("mousedown", onDoc);
      return function () { document.removeEventListener("mousedown", onDoc); };
    }, []);
    var options = props.options || [];
    var current = options.find(function (o) { return o.value === props.value; });
    return React.createElement("div", { ref: ref, style: { position: "relative", width: "100%" } },
      props.label && React.createElement("div", { style: { font: "var(--text-label)", color: "var(--text-secondary)", marginBottom: 6 } }, props.label),
      React.createElement("button", {
        onClick: function () { setOpen(function (o) { return !o; }); },
        style: {
          width: "100%", height: 38, borderRadius: "var(--radius-sm)", padding: "0 12px",
          background: "var(--surface-2)", border: "1px solid var(--border)",
          color: current ? "var(--text-primary)" : "var(--text-tertiary)", font: "var(--text-body)",
          display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer",
        },
      }, React.createElement("span", null, current ? current.label : (props.placeholder || "Selecionar")),
         React.createElement("span", { style: { color: "var(--text-tertiary)", fontSize: 11 } }, "▾")),
      open[0] && React.createElement("div", {
        style: {
          position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0, zIndex: 20,
          background: "var(--surface)", border: "1px solid var(--border-strong)",
          borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-md)", padding: 6,
        },
      }, options.map(function (o) {
        return React.createElement("div", {
          key: o.value,
          onClick: function () { props.onChange && props.onChange(o.value); setOpen(false); },
          style: {
            padding: "8px 10px", borderRadius: "var(--radius-xs)", cursor: "pointer", font: "var(--text-body-sm)",
            color: o.value === props.value ? "var(--brand)" : "var(--text-primary)",
            background: o.value === props.value ? "var(--brand-subtle)" : "transparent",
          },
          onMouseEnter: function (e) { if (o.value !== props.value) e.currentTarget.style.background = "var(--surface-2)"; },
          onMouseLeave: function (e) { if (o.value !== props.value) e.currentTarget.style.background = "transparent"; },
        }, o.label);
      })));
  }

  /* ----------------------------- forms/toggles ----------------------------- */
  function Checkbox(props) {
    var checked = props.checked || false, disabled = props.disabled || false;
    return React.createElement("label", {
      style: { display: "inline-flex", alignItems: "center", gap: 8, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1 },
    },
      React.createElement("span", {
        onClick: function () { if (!disabled) props.onChange && props.onChange(!checked); },
        style: {
          width: 16, height: 16, borderRadius: "var(--radius-xs)",
          background: checked ? "var(--brand)" : "transparent",
          border: "1px solid " + (checked ? "var(--brand)" : "var(--border-strong)"),
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "background var(--duration-fast) var(--ease-out)",
        },
      }, checked && React.createElement("span", { style: { color: "var(--text-on-brand)", fontSize: 11, lineHeight: 1 } }, "✓")),
      props.label && React.createElement("span", { style: { font: "var(--text-body-sm)", color: "var(--text-primary)" } }, props.label));
  }

  function Radio(props) {
    var checked = props.checked || false, disabled = props.disabled || false;
    return React.createElement("label", {
      style: { display: "inline-flex", alignItems: "center", gap: 8, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1 },
    },
      React.createElement("span", {
        onClick: function () { if (!disabled) props.onChange && props.onChange(); },
        style: {
          width: 16, height: 16, borderRadius: "50%",
          border: "1px solid " + (checked ? "var(--brand)" : "var(--border-strong)"),
          display: "flex", alignItems: "center", justifyContent: "center",
        },
      }, checked && React.createElement("span", { style: { width: 8, height: 8, borderRadius: "50%", background: "var(--brand)" } })),
      props.label && React.createElement("span", { style: { font: "var(--text-body-sm)", color: "var(--text-primary)" } }, props.label));
  }

  function Switch(props) {
    var checked = props.checked || false, disabled = props.disabled || false;
    return React.createElement("label", {
      style: { display: "inline-flex", alignItems: "center", gap: 10, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1 },
    },
      React.createElement("span", {
        onClick: function () { if (!disabled) props.onChange && props.onChange(!checked); },
        style: {
          width: 38, height: 22, borderRadius: "var(--radius-full)", padding: 2,
          background: checked ? "var(--brand)" : "var(--gray-5)",
          display: "flex", alignItems: "center", justifyContent: checked ? "flex-end" : "flex-start",
          transition: "background var(--duration-base) var(--ease-out)",
        },
      }, React.createElement("span", { style: { width: 18, height: 18, borderRadius: "50%", background: "var(--text-on-brand)", transition: "transform var(--duration-base) var(--ease-out)", boxShadow: "var(--shadow-xs)" } })),
      props.label && React.createElement("span", { style: { font: "var(--text-body-sm)", color: "var(--text-primary)" } }, props.label));
  }

  /* ------------------------------ data/table ------------------------------ */
  function Table(props) {
    var columns = props.columns || [], rows = props.rows || [];
    var tpl = columns.map(function (c) { return c.width || "1fr"; }).join(" ");
    return React.createElement("div", { style: { border: "1px solid var(--border)", borderRadius: "var(--radius-md)", overflow: "hidden" } },
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: tpl, background: "var(--surface-2)", borderBottom: "1px solid var(--border)" } },
        columns.map(function (c) {
          return React.createElement("div", { key: c.key, style: { padding: "10px 14px", font: "var(--text-label)", color: "var(--text-tertiary)" } }, c.label);
        })
      ),
      rows.map(function (row, i) {
        return React.createElement("div", {
          key: i, style: { display: "grid", gridTemplateColumns: tpl, borderTop: i === 0 ? "none" : "1px solid var(--border)" },
        }, columns.map(function (c) {
          return React.createElement("div", { key: c.key, style: { padding: "12px 14px", font: c.mono ? "var(--text-mono-sm)" : "var(--text-body-sm)", color: "var(--text-primary)" } }, row[c.key]);
        }));
      }));
  }

  /* ------------------------------ navigation/tabs -------------------------- */
  function Tabs(props) {
    var tabs = props.tabs || [];
    return React.createElement("div", { style: { display: "flex", gap: 4, borderBottom: "1px solid var(--border)" } },
      tabs.map(function (t) {
        var active = t.value === props.value;
        return React.createElement("button", {
          key: t.value, onClick: function () { props.onChange && props.onChange(t.value); },
          style: {
            background: "none", border: "none", cursor: "pointer", padding: "10px 4px", marginRight: 20, position: "relative",
            font: "var(--text-body-sm)", fontWeight: active ? 600 : 400, color: active ? "var(--text-primary)" : "var(--text-tertiary)",
          },
        }, t.label,
          active && React.createElement("span", { style: { position: "absolute", left: 0, right: 0, bottom: -1, height: 2, background: "var(--brand)", borderRadius: 2 } }));
      }));
  }

  /* ------------------------------ navigation/shell ------------------------- */
  function Sidebar(props) {
    var items = props.items || [];
    return React.createElement("div", {
      style: { width: 224, height: "100%", background: "var(--bg-elevated)", borderRight: "1px solid var(--border)", padding: "20px 12px", display: "flex", flexDirection: "column", gap: 18 },
    },
      React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "0 8px" } }, props.logo),
      React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 2 } },
        items.map(function (it) {
          var isActive = it.value === props.active;
          return React.createElement("div", {
            key: it.value, onClick: function () { props.onSelect && props.onSelect(it.value); },
            style: {
              display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
              borderRadius: "var(--radius-sm)", cursor: "pointer",
              background: isActive ? "var(--brand-subtle)" : "transparent",
              color: isActive ? "var(--brand)" : "var(--text-secondary)",
              font: "var(--text-body-sm)", fontWeight: isActive ? 600 : 400,
            },
          }, it.icon, it.label);
        })));
  }

  function Topbar(props) {
    return React.createElement("div", {
      style: { height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", borderBottom: "1px solid var(--border)", background: "var(--bg)" },
    },
      React.createElement("div", { style: { font: "var(--text-h4)", color: "var(--text-primary)" } }, props.title),
      React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, props.actions));
  }

  function CommandPalette(props) {
    if (!props.open) return null;
    var items = props.items || [];
    var filtered = props.query ? items.filter(function (i) { return i.label.toLowerCase().indexOf(props.query.toLowerCase()) !== -1; }) : items;
    return React.createElement("div", {
      style: { position: "fixed", inset: 0, background: "var(--overlay-scrim)", zIndex: 200, display: "flex", justifyContent: "center", paddingTop: "12vh" },
      onClick: props.onClose,
    },
      React.createElement("div", {
        onClick: function (e) { e.stopPropagation(); },
        style: { width: 560, maxWidth: "90vw", maxHeight: "60vh", display: "flex", flexDirection: "column", background: "var(--bg-elevated)", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-xl)", overflow: "hidden" },
      },
        React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", borderBottom: "1px solid var(--border)" } },
          React.createElement("span", { style: { color: "var(--text-tertiary)" } }, "⌕"),
          React.createElement("input", {
            autoFocus: true, value: props.query, onChange: function (e) { props.onQueryChange && props.onQueryChange(e.target.value); },
            placeholder: "Digite um comando ou busque...",
            style: { flex: 1, background: "transparent", border: "none", outline: "none", color: "var(--text-primary)", font: "var(--text-body)" },
          }),
          React.createElement("span", { style: { font: "var(--text-mono-sm)", color: "var(--text-tertiary)", border: "1px solid var(--border)", borderRadius: 4, padding: "1px 6px" } }, "ESC")
        ),
        React.createElement("div", { style: { overflowY: "auto", padding: 6 } },
          filtered.map(function (it) {
            return React.createElement("div", {
              key: it.label,
              style: { display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: "var(--radius-sm)", cursor: "pointer", font: "var(--text-body-sm)", color: "var(--text-primary)" },
              onMouseEnter: function (e) { e.currentTarget.style.background = "var(--surface-2)"; },
              onMouseLeave: function (e) { e.currentTarget.style.background = "transparent"; },
            }, it.icon, React.createElement("span", { style: { flex: 1 } }, it.label), it.hint && React.createElement("span", { style: { font: "var(--text-caption)", color: "var(--text-tertiary)" } }, it.hint));
          }),
          filtered.length === 0 && React.createElement("div", { style: { padding: 24, textAlign: "center", font: "var(--text-body-sm)", color: "var(--text-tertiary)" } }, "Nenhum resultado")
        )
      ));
  }

  /* ------------------------------ feedback/hints -------------------------- */
  var toastTones = { neutral: "var(--text-primary)", success: "var(--success)", danger: "var(--danger)", warning: "var(--warning)" };
  function Toast(props) {
    var tone = props.tone || "neutral";
    return React.createElement("div", {
      style: { display: "flex", gap: 12, width: 320, padding: 14, background: "var(--bg-elevated)", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-lg)" },
    },
      React.createElement("span", { style: { width: 8, height: 8, borderRadius: "50%", background: toastTones[tone], marginTop: 5, flexShrink: 0 } }),
      React.createElement("div", { style: { flex: 1 } },
        React.createElement("div", { style: { font: "var(--text-body-sm)", fontWeight: 600, color: "var(--text-primary)" } }, props.title),
        props.description && React.createElement("div", { style: { font: "var(--text-caption)", color: "var(--text-tertiary)", marginTop: 3 } }, props.description)
      ),
      props.onClose && React.createElement("span", { onClick: props.onClose, style: { cursor: "pointer", color: "var(--text-tertiary)", fontSize: 12 } }, "✕"));
  }

  function Tooltip(props) {
    var show = useState(false);
    return React.createElement("span", {
      style: { position: "relative", display: "inline-flex" },
      onMouseEnter: function () { show[1](true); }, onMouseLeave: function () { show[1](false); },
    },
      props.children,
      show[0] && React.createElement("span", {
        style: {
          position: "absolute", bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)",
          background: "var(--gray-9)", color: "var(--gray-0)", font: "var(--text-caption)",
          padding: "5px 9px", borderRadius: "var(--radius-xs)", whiteSpace: "nowrap", zIndex: 50, boxShadow: "var(--shadow-sm)",
        },
      }, props.label));
  }

  /* ------------------------------ feedback/overlays ----------------------- */
  function Dialog(props) {
    if (!props.open) return null;
    return React.createElement("div", {
      style: { position: "fixed", inset: 0, background: "var(--overlay-scrim)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 },
      onClick: props.onClose,
    },
      React.createElement("div", {
        onClick: function (e) { e.stopPropagation(); },
        style: { width: 420, maxWidth: "90vw", background: "var(--bg-elevated)", border: "1px solid var(--border-strong)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-xl)", padding: 24 },
      },
        props.title && React.createElement("div", { style: { font: "var(--text-h4)", color: "var(--text-primary)", marginBottom: 12 } }, props.title),
        React.createElement("div", { style: { font: "var(--text-body)", color: "var(--text-secondary)" } }, props.children),
        props.footer && React.createElement("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 20 } }, props.footer)
      ));
  }

  function Drawer(props) {
    if (!props.open) return null;
    var side = props.side || "right";
    return React.createElement("div", {
      style: { position: "fixed", inset: 0, background: "var(--overlay-scrim)", zIndex: 100 },
      onClick: props.onClose,
    },
      React.createElement("div", {
        onClick: function (e) { e.stopPropagation(); },
        style: Object.assign({
          position: "absolute", top: 0, height: "100%", width: 360, maxWidth: "88vw",
          background: "var(--bg-elevated)", boxShadow: "var(--shadow-xl)", padding: 24, overflowY: "auto",
        }, (function () { var o = {}; o[side] = 0; o.borderLeft = side === "right" ? "1px solid var(--border-strong)" : "none"; o.borderRight = side === "left" ? "1px solid var(--border-strong)" : "none"; return o; })()),
      },
        props.title && React.createElement("div", { style: { font: "var(--text-h4)", color: "var(--text-primary)", marginBottom: 16 } }, props.title),
        props.children
      ));
  }

  /* ------------------------------ feedback/states ------------------------- */
  function EmptyState(props) {
    return React.createElement("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "48px 24px", gap: 8 } },
      React.createElement("div", { style: { fontSize: 28, color: "var(--text-tertiary)" } }, props.icon || "◇"),
      React.createElement("div", { style: { font: "var(--text-h4)", color: "var(--text-primary)" } }, props.title),
      props.description && React.createElement("div", { style: { font: "var(--text-body-sm)", color: "var(--text-tertiary)", maxWidth: 320 } }, props.description),
      props.action && React.createElement("div", { style: { marginTop: 8 } }, props.action));
  }

  function LoadingState(props) {
    var variant = props.variant || "spinner";
    var lines = props.lines || 3;
    if (variant === "skeleton") {
      return React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } },
        Array.from({ length: lines }).map(function (_, i) {
          return React.createElement("div", { key: i, style: { height: 12, borderRadius: 4, background: "var(--surface-2)", width: i === lines - 1 ? "60%" : "100%" } });
        })
      );
    }
    return React.createElement("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: 24 } },
      React.createElement("span", { style: { width: 22, height: 22, borderRadius: "50%", border: "2px solid var(--surface-2)", borderTopColor: "var(--brand)", animation: "bt-spin 0.7s linear infinite" } }),
      props.label && React.createElement("span", { style: { font: "var(--text-caption)", color: "var(--text-tertiary)" } }, props.label),
      React.createElement("style", null, "@keyframes bt-spin { to { transform: rotate(360deg); } }")
    );
  }

  /* ------------------------------ marketing/cards ------------------------- */
  function PricingCard(props) {
    var features = props.features || [];
    var featured = props.featured || false;
    return React.createElement("div", {
      style: {
        display: "flex", flexDirection: "column", gap: 16, padding: 24, width: 260,
        background: "var(--surface)", borderRadius: "var(--radius-lg)",
        border: "1px solid " + (featured ? "var(--brand-subtle-border)" : "var(--border)"),
        boxShadow: featured ? "var(--shadow-brand-glow)" : "none",
      },
    },
      React.createElement("div", { style: { font: "var(--text-mono-sm)", color: "var(--text-tertiary)", letterSpacing: "var(--tracking-eyebrow)", textTransform: "uppercase" } }, props.tier),
      React.createElement("div", null,
        React.createElement("div", { style: { font: "var(--text-h3)", color: "var(--text-primary)" } }, props.name),
        React.createElement("div", { style: { display: "flex", alignItems: "baseline", gap: 4, marginTop: 6 } },
          React.createElement("span", { style: { font: "var(--text-display-2)", color: featured ? "var(--brand)" : "var(--text-primary)" } }, props.price),
          props.cadence && React.createElement("span", { style: { font: "var(--text-body-sm)", color: "var(--text-tertiary)" } }, props.cadence)
        )
      ),
      React.createElement("div", { style: { font: "var(--text-body-sm)", color: "var(--text-secondary)" } }, props.description),
      React.createElement("div", { style: { height: 1, background: "var(--border)" } }),
      React.createElement("ul", { style: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 } },
        features.map(function (f) {
          return React.createElement("li", { key: f, style: { display: "flex", gap: 8, font: "var(--text-body-sm)", color: "var(--text-secondary)" } },
            React.createElement("span", { style: { color: "var(--brand)" } }, "→"), f);
        })
      ),
      props.action);
  }

  function NewsletterBlock(props) {
    var kind = props.kind || "Radar";
    return React.createElement("div", {
      style: {
        display: "flex", flexDirection: "column", gap: 10, padding: 20,
        background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)",
        borderLeft: "2px solid " + (kind === "Laboratório" ? "var(--brand)" : "var(--accent-2)"),
      },
    },
      React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, font: "var(--text-mono-sm)", color: "var(--text-tertiary)" } },
        React.createElement("span", null, "#" + props.issueNumber),
        React.createElement("span", { style: { color: kind === "Laboratório" ? "var(--brand)" : "var(--accent-2)", textTransform: "uppercase", letterSpacing: "var(--tracking-eyebrow)" } }, kind),
        props.date && React.createElement("span", null, "· " + props.date)
      ),
      React.createElement("div", { style: { font: "var(--text-h4)", color: "var(--text-primary)" } }, props.title),
      React.createElement("div", { style: { font: "var(--text-body-sm)", color: "var(--text-secondary)" } }, props.excerpt),
      props.action);
  }

  function LabCard(props) {
    var stack = props.stack || [];
    var status = props.status || "Publicado";
    return React.createElement("div", {
      style: { display: "flex", flexDirection: "column", gap: 14, padding: 22, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)" },
    },
      React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" } },
        React.createElement("div", { style: { font: "var(--text-h4)", color: "var(--text-primary)" } }, props.title),
        React.createElement("span", {
          style: {
            font: "var(--text-caption)", padding: "3px 9px", borderRadius: "var(--radius-full)",
            background: status === "Publicado" ? "var(--success-subtle)" : "var(--warning-subtle)",
            color: status === "Publicado" ? "var(--success)" : "var(--warning)",
            textTransform: "uppercase", letterSpacing: "var(--tracking-wide)",
          },
        }, status)
      ),
      React.createElement("div", { style: { font: "var(--text-body-sm)", color: "var(--text-secondary)" } }, props.summary),
      stack.length > 0 && React.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" } },
        stack.map(function (s) { return React.createElement("span", { key: s, style: { font: "var(--text-mono-sm)", padding: "3px 8px", borderRadius: "var(--radius-xs)", background: "var(--surface-2)", color: "var(--text-tertiary)" } }, s); })
      ),
      props.cost && React.createElement("div", { style: { display: "flex", justifyContent: "space-between", paddingTop: 10, borderTop: "1px solid var(--border)", font: "var(--text-mono-sm)" } },
        React.createElement("span", { style: { color: "var(--text-tertiary)" } }, "custo real"),
        React.createElement("span", { style: { color: "var(--brand)" } }, props.cost)
      ));
  }

  function CommunityCard(props) {
    return React.createElement("div", {
      style: { display: "flex", gap: 14, padding: 18, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)" },
    },
      React.createElement("div", {
        style: { width: 36, height: 36, borderRadius: "50%", flexShrink: 0, overflow: "hidden", background: "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", font: "var(--text-label)", color: "var(--text-tertiary)" },
      }, props.avatar ? React.createElement("img", { src: props.avatar, alt: props.author, style: { width: "100%", height: "100%", objectFit: "cover" } }) : (props.author && props.author[0])),
      React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6, flex: 1 } },
        React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } },
          React.createElement("span", { style: { font: "var(--text-label)", color: "var(--text-primary)" } }, props.author),
          props.tag && React.createElement("span", { style: { font: "var(--text-caption)", color: "var(--brand)", background: "var(--brand-subtle)", padding: "2px 8px", borderRadius: "var(--radius-full)" } }, props.tag)
        ),
        React.createElement("div", { style: { font: "var(--text-body-sm)", color: "var(--text-secondary)" } }, props.question),
        props.replies != null && React.createElement("div", { style: { font: "var(--text-caption)", color: "var(--text-tertiary)" } }, props.replies + " respostas")
      ));
  }

  /* --------------------------------- export ------------------------------- */
  window.ByteTribe = {
    Button: Button,
    IconButton: IconButton,
    Badge: Badge,
    Chip: Chip,
    Card: Card,
    Input: Input,
    Search: Search,
    Select: Select,
    Checkbox: Checkbox,
    Radio: Radio,
    Switch: Switch,
    Table: Table,
    Tabs: Tabs,
    Sidebar: Sidebar,
    Topbar: Topbar,
    CommandPalette: CommandPalette,
    Toast: Toast,
    Tooltip: Tooltip,
    Dialog: Dialog,
    Drawer: Drawer,
    EmptyState: EmptyState,
    LoadingState: LoadingState,
    PricingCard: PricingCard,
    NewsletterBlock: NewsletterBlock,
    LabCard: LabCard,
    CommunityCard: CommunityCard,
  };
})();
