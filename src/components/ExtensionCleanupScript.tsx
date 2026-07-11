/**
 * Runs before React hydrates to remove known browser-extension injections
 * (e.g. Heurio) that cause hydration mismatches in development.
 */
export function ExtensionCleanupScript() {
  return (
    <script
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: `
(function () {
  function clean() {
    try {
      document.querySelectorAll(
        '#heurio-app, .heurio-app, .heurio-overlay, [id*="heurio"]'
      ).forEach(function (el) {
        el.remove();
      });
    } catch (e) {}
  }
  clean();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', clean, { once: true });
  }
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(clean).observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }
})();
        `.trim(),
      }}
    />
  );
}
