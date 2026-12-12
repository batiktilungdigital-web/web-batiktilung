(function () {
    'use strict';

    const sectionIds = {
        collection: 'koleksi',
        reviews: 'ulasan',
        steps: 'cara',
        location: 'lokasi',
        faq: 'faq',
        callout: 'ajakan'
    };

    function makeElement(tag, className, value) {
        const element = document.createElement(tag);
        if (className) {
            element.className = className;
        }
        if (value !== undefined && value !== null) {
            element.textContent = String(value);
        }
        return element;
    }

    function safeHref(value) {
        if (typeof value !== 'string' || !value.trim()) {
            return '';
        }

        const href = value.trim();
        if (href.charAt(0) === '#') {
            return href;
        }

        try {
            const url = new URL(href, window.location.origin);
            return ['http:', 'https:', 'tel:', 'mailto:'].indexOf(url.protocol) !== -1
                ? url.href
                : '';
        } catch (error) {
            return '';
        }
    }

    function safeImageUrl(value) {
        if (typeof value !== 'string' || !value.trim()) {
            return '';
        }

        try {
            const url = new URL(value.trim(), window.location.origin);
            return ['http:', 'https:'].indexOf(url.protocol) !== -1 ? url.href : '';
        } catch (error) {
            return '';
        }
    }

    function whatsappUrl(number, message) {
        const digits = String(number || '').replace(/\D/g, '');
        if (!digits) {
            return '';
        }
        return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(String(message || ''));
    }

    function setText(selector, value) {
        const element = document.querySelector(selector);
        if (element && typeof value === 'string') {
            element.textContent = value;
        }
    }

    function setLink(element, label, href) {
        if (!element) {
            return;
        }

        const safeUrl = safeHref(href);
        if (!safeUrl) {
            element.removeAttribute('href');
            element.setAttribute('aria-disabled', 'true');
            return;
        }

        element.href = safeUrl;
        element.removeAttribute('aria-disabled');
        if (typeof label === 'string') {
            element.textContent = label;
        }
    }

    function setImage(element, src, alt) {
        if (!element) {
            return;
        }

        const safeUrl = safeImageUrl(src);
        if (safeUrl) {
            element.src = safeUrl;
        } else {
            console.warn('URL gambar konten website tidak valid:', src);
        }
        if (typeof alt === 'string') {
            element.alt = alt;
        }
    }

    function appendText(parent, tag, className, value) {
        const element = makeElement(tag, className, value);
        parent.appendChild(element);
        return element;
    }

    function createSection(type, extraClass, seenIds) {
        const section = makeElement('section', extraClass || '');
        const baseId = sectionIds[type];
        if (baseId) {
            let id = baseId;
            let suffix = 2;
            while (seenIds[id]) {
                id = baseId + '-' + suffix;
                suffix += 1;
            }
            seenIds[id] = true;
            section.id = id;
        }
        return section;
    }

    function addSectionHeading(parent, eyebrow, title, titleClass) {
        appendText(parent, 'p', 'eb', eyebrow);
        appendText(parent, 'h2', titleClass || '', title);
    }

    function renderCollection(block, seenIds) {
        const section = createSection('collection', '', seenIds);
        const wrap = makeElement('div', 'wrap col');
        const intro = document.createElement('div');
        addSectionHeading(intro, block.eyebrow, block.title);
        appendText(intro, 'p', '', block.description);

        const features = makeElement('ul', 'vals');
        (Array.isArray(block.features) ? block.features : []).forEach(function (feature) {
            appendText(features, 'li', '', feature);
        });
        intro.appendChild(features);

        const items = makeElement('ol', 'items');
        (Array.isArray(block.items) ? block.items : []).forEach(function (item, index) {
            const row = document.createElement('li');
            appendText(row, 'span', 'n', String(index + 1).padStart(2, '0'));
            const content = document.createElement('div');
            appendText(content, 'h3', '', item.title);
            appendText(content, 'p', '', item.description);
            const link = makeElement('a', '', item.linkLabel);
            setLink(link, item.linkLabel, whatsappUrl(
                window.siteContent.contact.whatsappNumber,
                item.message
            ));
            content.appendChild(link);
            row.appendChild(content);
            items.appendChild(row);
        });

        wrap.appendChild(intro);
        wrap.appendChild(items);
        section.appendChild(wrap);
        return section;
    }

    function renderReviews(block, seenIds) {
        const section = createSection('reviews', 'alt', seenIds);
        const wrap = makeElement('div', 'wrap');
        addSectionHeading(wrap, block.eyebrow, block.title);
        const reviews = makeElement('div', 'rv');
        (Array.isArray(block.items) ? block.items : []).forEach(function (item) {
            const figure = document.createElement('figure');
            appendText(figure, 'blockquote', '', item.quote);
            appendText(figure, 'figcaption', '', item.author);
            reviews.appendChild(figure);
        });
        wrap.appendChild(reviews);
        section.appendChild(wrap);
        return section;
    }

    function renderSteps(block, seenIds) {
        const section = createSection('steps', '', seenIds);
        const wrap = makeElement('div', 'wrap');
        addSectionHeading(wrap, block.eyebrow, block.title);
        const steps = makeElement('ol', 'steps');
        (Array.isArray(block.items) ? block.items : []).forEach(function (item, index) {
            const step = document.createElement('li');
            appendText(step, 'span', 'n', String(index + 1).padStart(2, '0'));
            appendText(step, 'h3', '', item.title);
            appendText(step, 'p', '', item.description);
            steps.appendChild(step);
        });
        wrap.appendChild(steps);
        section.appendChild(wrap);
        return section;
    }

    function renderLocation(block, seenIds) {
        const section = createSection('location', 'dk', seenIds);
        const wrap = makeElement('div', 'wrap two');
        const addressBlock = document.createElement('div');
        addSectionHeading(addressBlock, block.eyebrow, block.title);
        appendText(addressBlock, 'address', '', block.address);
        const mapsLink = makeElement('a', 'btn y', block.mapsLabel);
        setLink(mapsLink, block.mapsLabel, block.mapsUrl);
        addressBlock.appendChild(mapsLink);

        const contacts = makeElement('ul', 'contact');
        (Array.isArray(block.contacts) ? block.contacts : []).forEach(function (contact) {
            const row = document.createElement('li');
            const link = document.createElement('a');
            const href = contact.href === 'whatsapp'
                ? whatsappUrl(window.siteContent.contact.whatsappNumber, window.siteContent.contact.whatsappMessage)
                : contact.href;
            setLink(link, '', href);
            appendText(link, 'span', '', contact.value);
            appendText(link, 'small', '', contact.label);
            row.appendChild(link);
            contacts.appendChild(row);
        });

        wrap.appendChild(addressBlock);
        wrap.appendChild(contacts);
        section.appendChild(wrap);
        return section;
    }

    function renderFaq(block, seenIds) {
        const section = createSection('faq', '', seenIds);
        const wrap = makeElement('div', 'wrap faq-wrap');
        addSectionHeading(wrap, block.eyebrow, block.title, 'faq-heading');
        (Array.isArray(block.items) ? block.items : []).forEach(function (item) {
            const details = document.createElement('details');
            appendText(details, 'summary', '', item.question);
            appendText(details, 'p', '', item.answer);
            wrap.appendChild(details);
        });
        section.appendChild(wrap);
        return section;
    }

    function renderCallout(block, seenIds) {
        const section = createSection('callout', 'dk fin', seenIds);
        const wrap = makeElement('div', 'wrap');
        addSectionHeading(wrap, block.eyebrow, block.title);
        appendText(wrap, 'p', '', block.description);
        const actions = makeElement('div', 'cta');
        const link = makeElement('a', 'btn y', block.buttonLabel);
        setLink(link, block.buttonLabel, whatsappUrl(
            window.siteContent.contact.whatsappNumber,
            block.message
        ));
        actions.appendChild(link);
        wrap.appendChild(actions);
        section.appendChild(wrap);
        return section;
    }

    function renderSections(sections) {
        const renderers = {
            collection: renderCollection,
            reviews: renderReviews,
            steps: renderSteps,
            location: renderLocation,
            faq: renderFaq,
            callout: renderCallout
        };
        const seenIds = Object.create(null);
        return sections.map(function (block) {
            const renderer = block && renderers[block._block];
            if (!renderer) {
                console.warn('Blok konten website tidak dikenal:', block && block._block);
                return null;
            }
            return renderer(block, seenIds);
        }).filter(Boolean);
    }

    function applyContent(content) {
        if (!content || typeof content !== 'object') {
            throw new Error('Format konten website harus berupa objek JSON.');
        }

        window.siteContent = content;
        if (content.seo) {
            document.title = content.seo.title || document.title;
            const description = document.getElementById('page-description');
            const socialTitle = document.getElementById('page-social-title');
            const socialDescription = document.getElementById('page-social-description');
            if (description && content.seo.description) {
                description.content = content.seo.description;
            }
            if (socialTitle && content.seo.socialTitle) {
                socialTitle.content = content.seo.socialTitle;
            }
            if (socialDescription && content.seo.socialDescription) {
                socialDescription.content = content.seo.socialDescription;
            }
        }

        const logo = content.logo || {};
        const logoElement = document.querySelector('[data-site-logo] img');
        const logoLink = document.querySelector('[data-site-logo]');
        setImage(logoElement, logo.image, logo.alt);
        if (logoElement && Number.isFinite(Number(logo.width))) {
            logoElement.style.width = Math.min(360, Math.max(60, Number(logo.width))) + 'px';
        }
        if (logoLink) {
            logoLink.setAttribute('aria-label', (content.businessName || 'Toko') + ', kembali ke atas');
        }
        const nav = document.querySelector('.nav');
        if (nav) {
            nav.dataset.logoPosition = ['left', 'center', 'right'].indexOf(logo.position) !== -1
                ? logo.position
                : 'left';
        }

        const navigation = document.querySelector('[data-site-navigation]');
        if (navigation && Array.isArray(content.navigation)) {
            navigation.replaceChildren();
            content.navigation.forEach(function (item) {
                const link = makeElement('a', '', item.label);
                setLink(link, item.label, item.href);
                navigation.appendChild(link);
            });
        }

        const headerAction = document.querySelector('[data-site-header-action]');
        if (headerAction) {
            setLink(headerAction, content.headerAction.label, whatsappUrl(
                content.contact.whatsappNumber,
                content.headerAction.message
            ));
        }

        setText('[data-site-hero-eyebrow]', content.hero.eyebrow);
        setText('[data-site-hero-title]', content.hero.title);
        setText('[data-site-hero-description]', content.hero.description);
        setText('[data-site-hero-caption]', content.hero.imageCaption);
        setImage(document.querySelector('[data-site-hero-image]'), content.hero.image, content.hero.imageAlt);

        const heroActions = document.querySelector('[data-site-hero-actions]');
        if (heroActions) {
            heroActions.replaceChildren();
            const primary = makeElement('a', 'btn y', content.hero.primaryLabel);
            setLink(primary, content.hero.primaryLabel, whatsappUrl(
                content.contact.whatsappNumber,
                content.contact.whatsappMessage
            ));
            const secondary = makeElement('a', 'btn g', content.hero.secondaryLabel);
            setLink(secondary, content.hero.secondaryLabel, content.hero.secondaryHref);
            heroActions.appendChild(primary);
            heroActions.appendChild(secondary);
        }

        const facts = document.querySelector('[data-site-hero-facts]');
        if (facts && Array.isArray(content.hero.facts)) {
            facts.replaceChildren();
            content.hero.facts.forEach(function (fact, index) {
                const item = document.createElement('li');
                if (index === 0) {
                    appendText(item, 'b', '', fact);
                } else if (String(fact).indexOf('Instagram ') === 0) {
                    item.appendChild(document.createTextNode('Instagram '));
                    appendText(item, 'b', '', String(fact).slice('Instagram '.length));
                } else {
                    item.textContent = String(fact);
                }
                facts.appendChild(item);
            });
        }

        const main = document.querySelector('main');
        if (main && Array.isArray(content.sections)) {
            main.replaceChildren.apply(main, renderSections(content.sections));
        }

        setText('[data-site-footer-copyright]', content.footer.copyright);
        const footerInstagram = document.querySelector('[data-site-footer-instagram]');
        setLink(footerInstagram, content.footer.instagramLabel, content.footer.instagramUrl);

        const bottomWhatsapp = document.querySelector('[data-site-bottom-whatsapp]');
        setLink(bottomWhatsapp, content.bottomBar.whatsappLabel, whatsappUrl(
            content.contact.whatsappNumber,
            content.contact.whatsappMessage
        ));
        const bottomLocation = document.querySelector('[data-site-bottom-location]');
        setLink(bottomLocation, content.bottomBar.locationLabel, '#lokasi');

        setText('[data-site-qr-eyebrow]', content.qrPromo.eyebrow);
        setText('#qr-title', content.qrPromo.title);
        setText('[data-site-qr-description]', content.qrPromo.description);
        setText('[data-site-qr-privacy]', content.qrPromo.privacy);
        setText('.qr-submit', content.qrPromo.submitLabel);
        setText('[data-site-qr-review]', content.qrPromo.reviewLabel);
        setText('[data-site-qr-sales-label]', content.qrPromo.salesLabel);
        setText('[data-site-qr-customer-name-label]', content.qrPromo.customerNameLabel);
        setText('[data-site-qr-customer-number-label]', content.qrPromo.customerNumberLabel);
        setText('[data-site-qr-product-count-label]', content.qrPromo.productCountLabel);
        setText('[data-site-qr-visit-count-label]', content.qrPromo.visitCountLabel);
        setText('[data-site-qr-total-spend-label]', content.qrPromo.totalSpendLabel);

        const salesSelect = document.querySelector('[name="salesName"]');
        if (salesSelect && Array.isArray(content.qrPromo.salesNames)) {
            const previousSelection = salesSelect.value;
            const hasPreviousSelection = content.qrPromo.salesNames.indexOf(previousSelection) !== -1;
            salesSelect.replaceChildren();
            const placeholder = document.createElement('option');
            placeholder.value = '';
            placeholder.disabled = true;
            placeholder.selected = !hasPreviousSelection;
            placeholder.textContent = content.qrPromo.salesPlaceholder || 'Pilih nama sales';
            salesSelect.appendChild(placeholder);
            content.qrPromo.salesNames.forEach(function (name) {
                if (typeof name !== 'string' || !name.trim()) {
                    return;
                }
                const option = document.createElement('option');
                option.value = name;
                option.textContent = name;
                option.selected = hasPreviousSelection && name === previousSelection;
                salesSelect.appendChild(option);
            });
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        fetch('/api/site', { cache: 'no-cache' })
            .then(function (response) {
                if (!response.ok) {
                    throw new Error('HTTP ' + response.status + ' saat memuat konten website.');
                }
                return response.json();
            })
            .catch(function (error) {
                console.warn('Backend konten belum tersedia; mencoba konten bawaan.', error);
                return fetch('/content/site.json', { cache: 'no-cache' }).then(function (response) {
                    if (!response.ok) {
                        throw new Error('HTTP ' + response.status + ' saat memuat konten bawaan.');
                    }
                    return response.json();
                });
            })
            .then(applyContent)
            .catch(function (error) {
                console.error('Konten website gagal dimuat; menampilkan konten HTML bawaan.', error);
            });
    });
})();
