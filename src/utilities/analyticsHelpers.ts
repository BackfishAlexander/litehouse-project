import LitehouseComponent from './base-classes/litehouse-component';

// Object mapping valid container component tags to context types
const containerComponents: Record<string, string> = {
  'lh-accordion-panel': 'accordion',
  'lh-alert': 'alert',
  'lh-footer': 'footer',
  'lh-header': 'header',
  'lh-modal': 'modal',
  'lh-nav-bar': 'navitem',
  'lh-nav-item': 'navitem',
  'lh-slideout': 'slideout',
  'lh-tab-panel': 'tabgroup',
  'lh-toast': 'toast',
};

/**
 * Generates a Hash.
 *
 */
export const generateHash = (str: string): string => {
  if (!str || str.trim() === '') {
    return ''; // Fallback for empty or invalid input
  }

  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32-bit integer
  }

  // Ensure the hash is always valid and non-empty
  return Math.abs(hash).toString(36).padStart(16, '0').slice(0, 16);
};

/**
 * Creates an analytics ID for a component based on its context and type.
 *
 * @param {string} contextId - The context ID.
 * @param {string} component - The type of the component.
 * @param {string} uniqueId - A unique identifier.
 * @param {string} text - The text associated with the item.
 * @returns {string} The generated analytics ID.
 */
export const generateContainerComponentAnalyticsId = (
  contextId: string,
  component: string,
  uniqueId: string,
  text: string,
): string => {
  const itemHash = generateHash(uniqueId);
  return formatAnalyticsId(`${contextId}-${component}-${itemHash}-${text}`);
};

/**
 * Finds the closest context for an element, prioritizing containerComponent over lh-container.
 */
export const findClosestContext = (
  el: HTMLElement,
  containerComponents: Record<string, string> | string[],
): { container: HTMLElement | null; contextId: string | null } => {
  let current: HTMLElement | null = el;

  const getNextAncestor = (element: HTMLElement): HTMLElement | null => {
    const root = element.getRootNode();
    if (root instanceof ShadowRoot) {
      return root.host as HTMLElement;
    }
    return element.parentElement;
  };

  const isArray = Array.isArray(containerComponents);

  while (current) {
    const tagName = current.tagName.toLowerCase();

    // Check for lh-container with context-id
    if (tagName === 'lh-container') {
      const contextId = current.getAttribute('context-id');
      if (contextId) {
        return { container: current, contextId };
      }
    }

    if (
      (isArray && (containerComponents as string[]).includes(tagName)) ||
      (!isArray && Object.prototype.hasOwnProperty.call(containerComponents, tagName))
    ) {
      return {
        container: current,
        contextId: null,
      };
    }

    // Traverse up the DOM hierarchy, including shadow DOM
    let root = current.getRootNode();

    // If the root is a shadow root, get the host element to continue the search in the light DOM
    if (root instanceof ShadowRoot) {
      root = root.host;
    }

    // Move up the DOM tree (including shadow DOM)
    current = getNextAncestor(current);
  }

  // No context found
  return { container: null, contextId: null };
};

/**
 * Generates an analytics ID for the given element based on its nearest parent's contextId.
 */
export function generateAnalyticsIdForElement(element: HTMLElement, hashText: string, itemText: string): string {
  if (!element) return '';

  // Get the component type from the element
  let componentType = getComponentType(element);

  // Find the closest context (container or contextId)
  const { container, contextId } = findClosestContext(element, containerComponents);
  const hash = generateHash(hashText);

  // If a contextId is found, use it to generate the analytics ID
  if (contextId) {
    return generateContainerComponentAnalyticsId(contextId, componentType, hash, itemText);
  }

  // If a container is found, handle special case for nav-item, then generate ID
  if (container) {
    componentType = container.tagName.toLowerCase() === 'lh-nav-item' ? 'button' : componentType;
    return generateContainerAnalyticsId(container, componentType, hash, itemText);
  }

  // Fallback: no context found, use 'invalid' as contextId
  return generateContainerComponentAnalyticsId('invalid', componentType, hash, itemText);
}

// Get the component type from the element
function getComponentType(element: HTMLElement): string {
  return element.tagName.toLowerCase().replace(/^lh-/, '').replace(/-/g, '');
}

// Creates an analytics ID for a container component based on its type and context
export function generateContainerAnalyticsId(
  container: HTMLElement,
  componentType: string,
  hash: string,
  itemText: string,
): string {
  let context = getAnalyticsContext(container);

  if (componentType === 'accordionpanel') {
    context = 'accordion';
  }

  // If the context matches the component type (ex: modal or slideout), reset it to an empty string
  if (context === componentType) {
    componentType = '';
  }

  return formatAnalyticsId(context, componentType, hash, itemText);
}

// Helper to get item text for analytics ID
export function getItemText(text: string): string {
  return formatAnalyticsId(text?.trim() || '').substring(0, 32) || 'invalid';
}

function formatAnalyticsId(...analyticsId: string[]): string {
  return analyticsId
    .map((analytics) => analytics.toLowerCase().replace(/\s+/g, '-'))
    .join('-')
    .replace(/--+/g, '-');
}

export async function addAnalyticsToNestedAnchors(parentElement: LitehouseComponent) {
  const anchors = parentElement.querySelectorAll('a:not([href^="mailto:" ])');
  const parentTag = parentElement.tagName.toLowerCase();
  let selector = `${parentTag} lh-container[context-id]`;

  // Special case: If the parent element is lh-container, look for the closest containerComponents ancestor
  if (parentTag === 'lh-container') {
    let nestedContainerComponents = Object.keys(containerComponents) as string[];
    // add lh-container string to every item in nestedContainerComponents
    nestedContainerComponents = nestedContainerComponents.map((item) => `lh-container[context-id] ${item}`);
    selector = nestedContainerComponents.join(', ');
  }

  await parentElement.updateComplete;

  anchors?.forEach((anchor: HTMLAnchorElement) => {
    if (anchor.getAttribute('analytics-id') === null && !anchor.closest(selector)) {
      anchor.setAttribute('analytics-id', generateInlineAnalyticsId(parentElement, anchor));
    }
  });
}

/**
 * Helper to format the inline analytics ID consistently.
 */
function formatInlineAnalyticsId(context: string, hash: string, itemText: string): string {
  return `${context}-inline-${hash}-${itemText}`.toLowerCase().replace(/\s+/g, '-');
}

/**
 * Generates an inline analytics ID for an anchor within a parent element.
 */
export function generateInlineAnalyticsId(parentElement: HTMLElement, anchor: HTMLAnchorElement): string {
  let context = getAnalyticsContext(parentElement);
  const { contextId, container } = findClosestContext(parentElement, containerComponents);

  let hash = generateHash(
    [anchor.getAttribute('href') || '', anchor.getAttribute('aria-label') || '', anchor.textContent?.trim() || ''].join(
      '-',
    ),
  );

  if (parentElement.tagName.toLowerCase() === 'lh-typography') {
    if (container) {
      context = getAnalyticsContext(container);
    } else {
      context = contextId || parentElement.closest('lh-container[context-id]')?.getAttribute('context-id') || 'invalid';
    }

    hash = generateHash(anchor.getAttribute('aria-label') || anchor.textContent?.trim() || '');
  }

  const anchorText = getItemText(anchor.getAttribute('aria-label') || anchor.textContent?.trim() || '');

  return formatInlineAnalyticsId(context, hash, anchorText);
}

/**
 * Returns the analytics context string for a given element, handling special cases.
 * Used for both container analytics and anchor analytics IDs.
 */
export function getAnalyticsContext(element: HTMLElement): string {
  const tag = element.tagName.toLowerCase();

  // If the element is an lh-container, use its own context-id as the analytics context.
  if (tag === 'lh-container') {
    return getItemText(element.getAttribute('context-id'));
  }

  // If the element is lh-typography, use findClosestContext to get the context-id of the closest lh-container ancestor
  if (tag === 'lh-typography') {
    const { contextId } = findClosestContext(element, containerComponents);
    return getItemText(contextId);
  }

  // If the element is a known container component (e.g., modal, tab-panel, etc.), use a special context string based on its type and relevant attributes.
  if (Object.prototype.hasOwnProperty.call(containerComponents, tag)) {
    switch (tag) {
      case 'lh-accordion-panel': {
        const header = getItemText(element.getAttribute('header'));
        return `accordion-${header}`;
      }
      case 'lh-tab-panel': {
        const name = element.getAttribute('name');
        const associatedTab = Array.from(document.querySelectorAll('lh-tab')).find(
          (tab) => tab.getAttribute('panel') === name,
        );
        const tabName = getItemText((associatedTab as HTMLElement)?.innerText?.trim() || name);
        return `tabgroup-${tabName}`;
      }
      default:
        return containerComponents[tag];
    }
  }

  // Fallback: If the element is not a known container or context, use its component type (tag name)
  return getComponentType(element);
}
