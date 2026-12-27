import { RODS } from './data.js';
import { requireElement } from './dom.js';
import { renderNotFound, renderRodDetails } from './details.js';
import { initFeedbackForm } from './feedback.js';
const detailsContainer = requireElement('#details-container', HTMLElement);
const params = new URLSearchParams(window.location.search);
const id = params.get('id');
const rod = id ? RODS.find((entry) => entry.id === id) : null;
if (!rod) {
    renderNotFound(detailsContainer);
}
else {
    renderRodDetails(rod, detailsContainer);
    initFeedbackForm(detailsContainer);
}
//# sourceMappingURL=details-page.js.map