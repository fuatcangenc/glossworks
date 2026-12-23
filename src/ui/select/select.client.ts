import { createSelect } from "@/lib/select";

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
    .querySelectorAll('[data-slot="select"]')
    .forEach((root) => {
      if (controllers.has(root)) return;
      const controller = createSelect(root);
      controllers.set(root, controller);
      // A named select is a form field: keep its hidden input on the current value.
      const input = root.querySelector<HTMLInputElement>('[data-slot="select-input"]');
      if (!input) return;
      const sync = (value?: string) => {
        input.value = value ?? controller.value ?? "";
      };
      sync();
      root.addEventListener("select:change", (event) => {
        sync((event as CustomEvent<{ value?: string }>).detail?.value);
      });
    });
}

bind();
document.addEventListener("astro:page-load", bind);
