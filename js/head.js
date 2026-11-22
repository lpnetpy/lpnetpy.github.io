// O conteúdo só fica oculto para animar se o JS estiver funcionando.
// Fica em arquivo separado porque a CSP do site bloqueia script inline.
document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", function () {
  if (!window.siteReady) document.documentElement.classList.remove("js");
});
