// Muestra la versión, el tamaño y la fecha del último APK publicado.
// Si GitHub no responde, la página sigue funcionando con el texto y el enlace por defecto.
const REPO = "JansenDev/cartas-de-mesa-web";

fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } })
  .then((r) => (r.ok ? r.json() : null))
  .then((release) => {
    if (!release) return;
    const apk = (release.assets || []).find((a) => a.name.toLowerCase().endsWith(".apk"));
    const version = String(release.tag_name || "").replace(/^v/i, "");
    const fecha = new Date(release.published_at).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
    const partes = [`Versión ${version}`];
    if (apk) partes.push(`${Math.round(apk.size / 1048576)} MB`);
    partes.push(`publicada el ${fecha}`);
    document.querySelectorAll("[data-version]").forEach((el) => { el.textContent = partes.join(" · "); });
    if (apk) document.querySelectorAll("[data-descarga]").forEach((a) => { a.href = apk.browser_download_url; });
  })
  .catch(() => {});
