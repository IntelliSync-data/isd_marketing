from odoo.tests import HttpCase, tagged


@tagged('post_install', '-at_install')
class TestCodeView(HttpCase):

    def test_code_view_without_debug(self):
        mailing = self.env['mailing.mailing'].create({
            'subject': 'Code view',
            'body_arch': '<div class="o_layout"><p>Hello</p></div>',
            'body_html': '<div class="o_layout"><p>Hello</p></div>',
        })
        # No debug in the URL: the button must still be there
        self.browser_js(
            '/odoo/action-mass_mailing.mailing_mailing_action_mail/%d' % mailing.id,
            """
            const wait = (selector) => new Promise((resolve, reject) => {
                const start = Date.now();
                const tick = () => {
                    const el = document.querySelector('iframe.o_mass_mailing_iframe, iframe')
                        && [document, ...[...document.querySelectorAll('iframe')].map(f => f.contentDocument).filter(Boolean)]
                            .map(d => d.querySelector(selector)).find(Boolean);
                    if (el) { resolve(el); }
                    else if (Date.now() - start > 15000) { reject(new Error('not found: ' + selector)); }
                    else { setTimeout(tick, 200); }
                };
                tick();
            });
            wait('.o_codeview_btn').then(() => console.log('test successful'))
                .catch((error) => console.error(error.message));
            """,
            login='admin',
        )
