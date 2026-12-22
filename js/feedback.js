import { bindFormValidation } from './form-validation.js';
import { validateTrimmedMinLength } from './validators.js';
function createReviewMarkup() {
    return `
    <section id="review-section" aria-labelledby="review-heading">
      <h2 id="review-heading">Відгук</h2>
      <div id="feedback-error-summary" class="error-summary" tabindex="-1" hidden></div>
      <form id="review-form" action="details.html" method="get" class="form">
        <div class="form__grid">
          <div class="form__row">
            <label for="reviewer-name" class="form__label">Ім'я</label>
            <input id="reviewer-name" name="reviewerName" type="text" autocomplete="name" maxlength="60" aria-describedby="reviewer-name-error" class="form__control">
            <span id="reviewer-name-error" class="field-error" data-error-for="reviewerName"></span>
          </div>
          <div class="form__row">
            <label for="reviewer-email" class="form__label">Електронна пошта</label>
            <input id="reviewer-email" name="reviewerEmail" type="email" autocomplete="email" required aria-describedby="reviewer-email-error" class="form__control">
            <span id="reviewer-email-error" class="field-error" data-error-for="reviewerEmail"></span>
          </div>
          <div class="form__row">
            <label for="reviewer-phone" class="form__label">Телефон</label>
            <input id="reviewer-phone" name="reviewerPhone" type="tel" autocomplete="tel" pattern="^\\+?[0-9\\s\\-]{10,15}$" aria-describedby="reviewer-phone-hint reviewer-phone-error" class="form__control">
            <p id="reviewer-phone-hint" class="form__hint">Необов'язково. Формат: 10–15 цифр, пробілів або дефісів (наприклад, +380501234567)</p>
            <span id="reviewer-phone-error" class="field-error" data-error-for="reviewerPhone"></span>
          </div>
          <div class="form__row">
            <label for="enchant-variant" class="form__label">Варіант зачарування для тесту</label>
            <input id="enchant-variant" name="enchantVariant" type="text" list="enchant-options" aria-describedby="enchant-variant-hint enchant-variant-error" class="form__control">
            <datalist id="enchant-options">
              <option value="Hasty">
              <option value="Divine">
              <option value="Lucky">
              <option value="Abyssal">
            </datalist>
            <p id="enchant-variant-hint" class="form__hint">Оберіть зі списку або введіть власний варіант зачарування</p>
            <span id="enchant-variant-error" class="field-error" data-error-for="enchantVariant"></span>
          </div>
          <fieldset class="form__group">
            <legend class="form__legend">Оцінка</legend>
            <div class="form__radio-group form__row--full">
              <label class="form__choice-label"><input type="radio" name="rating" value="1" required aria-describedby="review-rating-error" class="form__radio"> 1</label>
              <label class="form__choice-label"><input type="radio" name="rating" value="2" aria-describedby="review-rating-error" class="form__radio"> 2</label>
              <label class="form__choice-label"><input type="radio" name="rating" value="3" aria-describedby="review-rating-error" class="form__radio"> 3</label>
              <label class="form__choice-label"><input type="radio" name="rating" value="4" aria-describedby="review-rating-error" class="form__radio"> 4</label>
              <label class="form__choice-label"><input type="radio" name="rating" value="5" aria-describedby="review-rating-error" class="form__radio"> 5</label>
            </div>
            <span id="review-rating-error" class="field-error" data-error-for="rating"></span>
          </fieldset>
          <div class="form__row form__row--full">
            <label for="review-comment" class="form__label">Коментар</label>
            <textarea id="review-comment" name="comment" rows="4" cols="40" minlength="5" maxlength="500" required aria-describedby="review-comment-hint review-comment-error" class="form__control"></textarea>
            <p id="review-comment-hint" class="form__hint">Від 5 до 500 символів</p>
            <span id="review-comment-error" class="field-error" data-error-for="comment"></span>
          </div>
          <div class="form__row form__row--full">
            <fieldset class="form__group">
              <label for="accept-rules" class="form__choice-label">
                <input id="accept-rules" name="acceptRules" type="checkbox" value="accepted" required aria-describedby="accept-rules-error" class="form__check">
                Погоджуюсь з правилами публікації відгуків
              </label>
              <span id="accept-rules-error" class="field-error" data-error-for="acceptRules"></span>
            </fieldset>
          </div>
          <p class="form__actions">
            <button type="submit" class="btn btn--primary">Надіслати відгук</button>
          </p>
        </div>
      </form>
      <p id="feedback-status" class="feedback-status" role="status" hidden></p>
    </section>
  `;
}
const feedbackRules = {
    comment: [
        (value) => validateTrimmedMinLength(value, 5, 'Коментар'),
    ],
    acceptRules: [
        (_value, context) => (context.rulesAccepted
            ? ''
            : 'Підтвердьте згоду з правилами публікації відгуків'),
    ],
};
export function initFeedbackForm(container = document) {
    if (!container.querySelector('#review-form')) {
        if ('insertAdjacentHTML' in container && typeof container.insertAdjacentHTML === 'function') {
            container.insertAdjacentHTML('beforeend', createReviewMarkup());
        }
        else if (container instanceof Document && container.body) {
            container.body.insertAdjacentHTML('beforeend', createReviewMarkup());
        }
    }
    const form = container.querySelector('#review-form');
    const summaryEl = container.querySelector('#feedback-error-summary');
    const statusEl = container.querySelector('#feedback-status');
    if (!(form instanceof HTMLFormElement)) {
        return;
    }
    const acceptRulesControl = form.elements.namedItem('acceptRules');
    const rulesAccepted = acceptRulesControl instanceof HTMLInputElement
        ? acceptRulesControl.checked
        : false;
    bindFormValidation(form, {
        summaryEl,
        rulesMap: feedbackRules,
        getContext: () => {
            const control = form.elements.namedItem('acceptRules');
            return {
                rulesAccepted: control instanceof HTMLInputElement ? control.checked : rulesAccepted,
            };
        },
        onValidSubmit: (_formData, currentForm) => {
            currentForm.reset();
            if (statusEl instanceof HTMLElement) {
                statusEl.textContent = 'Дякуємо! Ваш відгук успішно надіслано.';
                statusEl.hidden = false;
            }
        },
    });
}
if (document.querySelector('#review-form')) {
    initFeedbackForm(document);
}
//# sourceMappingURL=feedback.js.map