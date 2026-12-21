import { patch } from "@web/core/utils/patch";
import { MassMailingHtmlField } from "@mass_mailing/fields/html_field/mass_mailing_html_field";

/**
 * Odoo 19 already edits the raw HTML of a mailing in its Code View, but only in debug mode.
 * Marketing users write their own HTML: give them the button without debug.
 */
patch(MassMailingHtmlField.prototype, {
    getMassMailingIframeProps() {
        const props = super.getMassMailingIframeProps(...arguments);
        if (!props.toggleCodeView && !this.props.readonly) {
            props.toggleCodeView = () => this.toggleCodeView();
        }
        return props;
    },
});
