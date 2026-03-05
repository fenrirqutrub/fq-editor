const cssVar = (name: string): string =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export function getThemeTokens() {
  const dark = document.documentElement.getAttribute("data-theme") === "dark";
  return {
    dark,
    codeBg: cssVar("--ce-code-bg") || (dark ? "#1a1d2e" : "#f8f8f8"),
    codeHdrBg: cssVar("--ce-code-header-bg") || (dark ? "#222538" : "#efefef"),
    codeBorder: cssVar("--ce-code-border") || (dark ? "rgba(255,255,255,0.07)" : "#e2e2e2"),
    codeHdrBorder: cssVar("--ce-code-header-border") || (dark ? "rgba(255,255,255,0.06)" : "#e0e0e0"),
    codeText: cssVar("--ce-code-text") || (dark ? "#cdd6f4" : "#333"),
    codeLang: cssVar("--ce-code-lang-color") || (dark ? "#7c7f9e" : "#888"),
    codeCopy: cssVar("--ce-code-copy-color") || (dark ? "#7c7f9e" : "#999"),
    codeCopyBorder: cssVar("--ce-code-copy-border") || (dark ? "rgba(255,255,255,0.1)" : "#d4d4d4"),
    lineNumBg: cssVar("--ce-line-num-bg") || (dark ? "rgba(0,0,0,0.15)" : "#f0f0f0"),
    lineNumColor: cssVar("--ce-line-num-color") || (dark ? "#494d6a" : "#bbb"),
    lineNumBorder: cssVar("--ce-code-border") || (dark ? "rgba(255,255,255,0.07)" : "#e2e2e2"),
  };
}

export function updateEditorTheme(forceTheme?: "dark" | "light") {
  if (forceTheme) {
    try { localStorage.setItem("ce-theme", forceTheme); } catch { /* ignore */ }
    document.documentElement.setAttribute("data-theme", forceTheme);
  }
  const tk = getThemeTokens();
  document.querySelectorAll<HTMLElement>(".ce-code-block").forEach((block) => {
    block.style.background = tk.codeBg;
    block.style.borderColor = tk.codeBorder;
    const hdr = block.querySelector<HTMLElement>("div:first-child");
    if (hdr) { hdr.style.background = tk.codeHdrBg; hdr.style.borderColor = tk.codeHdrBorder; }
    const lbl = hdr?.querySelector<HTMLElement>("span");
    if (lbl) lbl.style.color = tk.codeLang;
    const btn = hdr?.querySelector<HTMLElement>("button");
    if (btn) { btn.style.color = tk.codeCopy; btn.style.borderColor = tk.codeCopyBorder; }
    const pre = block.querySelector<HTMLElement>("pre");
    if (pre) pre.style.color = tk.codeText;
    const body = block.querySelector<HTMLElement>("div:nth-child(2)");
    const gutter = body?.firstElementChild as HTMLElement | null;
    if (gutter) { gutter.style.background = tk.lineNumBg; gutter.style.borderRightColor = tk.lineNumBorder; gutter.style.color = tk.lineNumColor; gutter.querySelectorAll<HTMLElement>("div").forEach((d) => { d.style.color = tk.lineNumColor; }); }
  });
}
