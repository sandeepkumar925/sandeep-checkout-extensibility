import { Component } from '@theme/component';

/**
 * @typedef {object} ImagePropertyPickerRefs
 * @property {HTMLInputElement} labelInput - Line item property holding the chosen option's label.
 * @property {HTMLInputElement} imageInput - Hidden line item property holding the chosen option's image URL.
 * @property {HTMLElement | undefined} selectedLabel - Text next to the legend showing the chosen label.
 */

/**
 * Saves the chosen image option on the product form as line item properties.
 *
 * @extends {Component<ImagePropertyPickerRefs>}
 */
class ImagePropertyPicker extends Component {
  requiredRefs = ['labelInput', 'imageInput'];

  connectedCallback() {
    super.connectedCallback();
    this.#sync();
  }

  updatedCallback() {
    super.updatedCallback();
    this.#sync();
  }

  /** @returns {HTMLInputElement[]} */
  get #options() {
    return Array.from(this.querySelectorAll('input.image-property-option__input'));
  }

  /**
   * Handles a change on one of the option radios.
   * @param {Event} event
   */
  handleChange(event) {
    if (!(event.target instanceof HTMLInputElement)) return;
    this.#apply(event.target);
  }

  /** Selects the first option when none is checked, then mirrors the choice into the properties. */
  #sync() {
    const options = this.#options;
    const checked = options.find((option) => option.checked) ?? options[0];
    if (checked) checked.checked = true;
    this.#apply(checked ?? null);
  }

  /** @param {HTMLInputElement | null} option */
  #apply(option) {
    const { labelInput, imageInput, selectedLabel } = this.refs;
    const label = option?.value ?? '';
    const imageUrl = option?.dataset.imageUrl ?? '';

    labelInput.value = label;
    labelInput.disabled = label === '';
    imageInput.value = imageUrl;
    imageInput.disabled = imageUrl === '';
    if (selectedLabel) selectedLabel.textContent = label;
  }
}

if (!customElements.get('image-property-picker')) {
  customElements.define('image-property-picker', ImagePropertyPicker);
}
