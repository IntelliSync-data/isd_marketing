# -*- coding: utf-8 -*-
{
    'name': 'ISD Marketing',
    'version': '19.0.1.0.0',
    'category': 'ISD Modules',
    'summary': 'Add Custom HTML Code template for Email Marketing',
    'description': """
ISD Marketing - Custom HTML Template
====================================

Adds a new email template type that allows you to write custom HTML code directly.

Features:
---------
* "HTML Code" template in Email Marketing designer
* Code View button (</>) without debug mode: write the HTML of the mailing directly
    """,
    'author': 'ISD Development Team',
    'website': 'https://intellisyncdata.com',
    'license': 'LGPL-3',
    'depends': [
        'mass_mailing',
    ],
    'data': [
        'views/email_templates.xml',
    ],
    'assets': {
        'web.assets_backend': [
            'isd_marketing/static/src/js/code_view.js',
        ],
    },
    'installable': True,
    'application': True,
    'auto_install': False,
}
