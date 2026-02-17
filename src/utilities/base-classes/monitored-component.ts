import LitehouseComponent from '@/utilities/base-classes/litehouse-component';
import { property } from 'lit/decorators.js';
import { generateAnalyticsIdForElement, getItemText } from '@/utilities/analyticsHelpers';

class MonitoredComponent extends LitehouseComponent {
  /**
   * The id for the analytics tracking.
   * @type {string}
   * @default ''
   */
  @property({ type: String, attribute: 'analytics-id' })
  analyticsId: string | null = null;

  /**
   * @internal
   */
  generateAnalyticsId(itemText: string, hashText: string): void {
    const analyticsIdText = getItemText(itemText);
    const generatedAnalyticsId = generateAnalyticsIdForElement(this, hashText, analyticsIdText);
    this.setAttribute('analytics-id', generatedAnalyticsId);
    this.analyticsId = generatedAnalyticsId;
  }
}

export default MonitoredComponent;
