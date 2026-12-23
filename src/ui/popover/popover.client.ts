import { createPopover } from "@data-slot/popover";

// Bind on load and after every ClientRouter navigation, and release the
// controllers of roots the navigation removed.
const controllers = new Map<Element, { destroy(): void }>();

function bind() {
  controllers.forEach((controller, root) => {
    if (root.isConnected) return;
    controller.destroy();
    controllers.delete(root);
  });
  document
    .querySelectorAll('[data-slot="popover"]')
    .forEach((root) => {
      if (!controllers.has(root)) controllers.set(root, createPopover(root));
    });
}

bind();
document.addEventListener("astro:page-load", bind);
