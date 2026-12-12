(function () {
    'use strict';

    const blocks = {
        collection: {
            label: 'Koleksi produk',
            fields: [
                { key: 'eyebrow', label: 'Teks kecil', type: 'text' },
                { key: 'title', label: 'Judul', type: 'text' },
                { key: 'description', label: 'Deskripsi', type: 'textarea' },
                { key: 'features', label: 'Keunggulan', type: 'list', itemType: 'text' },
                {
                    key: 'items',
                    label: 'Kartu koleksi',
                    type: 'list',
                    itemType: 'object',
                    fields: [
                        { key: 'title', label: 'Nama koleksi', type: 'text' },
                        { key: 'description', label: 'Deskripsi', type: 'textarea' },
                        { key: 'linkLabel', label: 'Teks tautan WhatsApp', type: 'text' },
                        { key: 'message', label: 'Pesan WhatsApp', type: 'textarea' }
                    ]
                }
            ]
        },
        reviews: {
            label: 'Ulasan pelanggan',
            fields: [
                { key: 'eyebrow', label: 'Teks kecil', type: 'text' },
                { key: 'title', label: 'Judul', type: 'text' },
                {
                    key: 'items',
                    label: 'Daftar ulasan',
                    type: 'list',
                    itemType: 'object',
                    fields: [
                        { key: 'quote', label: 'Isi ulasan', type: 'textarea' },
                        { key: 'author', label: 'Nama pelanggan / sumber', type: 'text' }
                    ]
                }
            ]
        },
        steps: {
            label: 'Cara belanja',
            fields: [
                { key: 'eyebrow', label: 'Teks kecil', type: 'text' },
                { key: 'title', label: 'Judul', type: 'text' },
                {
                    key: 'items',
                    label: 'Langkah',
                    type: 'list',
                    itemType: 'object',
                    fields: [
                        { key: 'title', label: 'Nama langkah', type: 'text' },
                        { key: 'description', label: 'Deskripsi langkah', type: 'textarea' }
                    ]
                }
            ]
        },
        location: {
            label: 'Lokasi dan kontak',
            fields: [
                { key: 'eyebrow', label: 'Teks kecil', type: 'text' },
                { key: 'title', label: 'Judul', type: 'text' },
                { key: 'address', label: 'Alamat toko', type: 'textarea' },
                { key: 'mapsLabel', label: 'Teks tombol peta', type: 'text' },
                { key: 'mapsUrl', label: 'Tautan Google Maps', type: 'text' },
                {
                    key: 'contacts',
                    label: 'Daftar kontak',
                    type: 'list',
                    itemType: 'object',
                    fields: [
                        { key: 'value', label: 'Nomor / nama akun', type: 'text' },
                        { key: 'label', label: 'Jenis kontak', type: 'text' },
                        { key: 'href', label: 'Tautan (gunakan "whatsapp" untuk nomor WhatsApp)', type: 'text' }
                    ]
                }
            ]
        },
        faq: {
            label: 'Tanya jawab (FAQ)',
            fields: [
                { key: 'eyebrow', label: 'Teks kecil', type: 'text' },
                { key: 'title', label: 'Judul', type: 'text' },
                {
                    key: 'items',
                    label: 'Pertanyaan',
                    type: 'list',
                    itemType: 'object',
                    fields: [
                        { key: 'question', label: 'Pertanyaan', type: 'text' },
                        { key: 'answer', label: 'Jawaban', type: 'textarea' }
                    ]
                }
            ]
        },
        callout: {
            label: 'Ajakan WhatsApp',
            fields: [
                { key: 'eyebrow', label: 'Teks kecil', type: 'text' },
                { key: 'title', label: 'Judul', type: 'text' },
                { key: 'description', label: 'Deskripsi', type: 'textarea' },
                { key: 'buttonLabel', label: 'Teks tombol', type: 'text' },
                { key: 'message', label: 'Pesan WhatsApp', type: 'textarea' }
            ]
        }
    };

    const schema = [
        {
            key: 'seo',
            label: 'Judul halaman dan SEO',
            type: 'object',
            fields: [
                { key: 'title', label: 'Judul halaman browser', type: 'text' },
                { key: 'description', label: 'Deskripsi halaman', type: 'textarea' },
                { key: 'socialTitle', label: 'Judul saat dibagikan', type: 'text' },
                { key: 'socialDescription', label: 'Deskripsi saat dibagikan', type: 'textarea' }
            ]
        },
        { key: 'businessName', label: 'Nama toko', type: 'text' },
        {
            key: 'logo',
            label: 'Logo',
            type: 'object',
            fields: [
                { key: 'image', label: 'Gambar logo', type: 'image' },
                { key: 'alt', label: 'Deskripsi logo', type: 'text' },
                { key: 'width', label: 'Lebar logo (pixel)', type: 'number' },
                {
                    key: 'position',
                    label: 'Posisi logo di header',
                    type: 'select',
                    options: [
                        { value: 'left', label: 'Kiri' },
                        { value: 'center', label: 'Tengah' },
                        { value: 'right', label: 'Kanan' }
                    ]
                }
            ]
        },
        {
            key: 'navigation',
            label: 'Menu navigasi',
            type: 'list',
            itemType: 'object',
            fields: [
                { key: 'label', label: 'Teks menu', type: 'text' },
                { key: 'href', label: 'Tujuan menu', type: 'text' }
            ]
        },
        {
            key: 'headerAction',
            label: 'Tombol WhatsApp header',
            type: 'object',
            fields: [
                { key: 'label', label: 'Teks tombol', type: 'text' },
                { key: 'message', label: 'Pesan WhatsApp', type: 'textarea' }
            ]
        },
        {
            key: 'contact',
            label: 'Kontak WhatsApp',
            type: 'object',
            fields: [
                { key: 'whatsappNumber', label: 'Nomor internasional tanpa tanda +', type: 'text' },
                { key: 'whatsappMessage', label: 'Pesan WhatsApp bawaan', type: 'textarea' }
            ]
        },
        {
            key: 'hero',
            label: 'Bagian utama',
            type: 'object',
            fields: [
                { key: 'eyebrow', label: 'Teks kecil di atas judul', type: 'text' },
                { key: 'title', label: 'Judul utama', type: 'textarea' },
                { key: 'description', label: 'Deskripsi utama', type: 'textarea' },
                { key: 'primaryLabel', label: 'Teks tombol WhatsApp', type: 'text' },
                { key: 'secondaryLabel', label: 'Teks tombol kedua', type: 'text' },
                { key: 'secondaryHref', label: 'Tujuan tombol kedua', type: 'text' },
                { key: 'facts', label: 'Informasi singkat toko', type: 'list', itemType: 'text' },
                { key: 'image', label: 'Foto utama', type: 'image' },
                { key: 'imageAlt', label: 'Deskripsi foto utama', type: 'text' },
                { key: 'imageCaption', label: 'Keterangan foto utama', type: 'text' }
            ]
        },
        {
            key: 'sections',
            label: 'Blok halaman (dapat diurutkan)',
            type: 'blocks'
        },
        {
            key: 'footer',
            label: 'Bagian paling bawah',
            type: 'object',
            fields: [
                { key: 'copyright', label: 'Teks hak cipta', type: 'text' },
                { key: 'instagramLabel', label: 'Teks Instagram', type: 'text' },
                { key: 'instagramUrl', label: 'Tautan Instagram', type: 'text' }
            ]
        },
        {
            key: 'bottomBar',
            label: 'Tombol cepat mobile',
            type: 'object',
            fields: [
                { key: 'whatsappLabel', label: 'Teks tombol WhatsApp', type: 'text' },
                { key: 'locationLabel', label: 'Teks tombol lokasi', type: 'text' }
            ]
        },
        {
            key: 'qrPromo',
            label: 'Popup promo QR',
            type: 'object',
            fields: [
                { key: 'eyebrow', label: 'Teks kecil', type: 'text' },
                { key: 'title', label: 'Judul popup', type: 'text' },
                { key: 'description', label: 'Keterangan popup', type: 'textarea' },
                { key: 'privacy', label: 'Keterangan privasi', type: 'textarea' },
                { key: 'submitLabel', label: 'Teks tombol kirim', type: 'text' },
                { key: 'reviewLabel', label: 'Teks tautan Google Review', type: 'text' },
                { key: 'salesPlaceholder', label: 'Pilihan awal sales', type: 'text' },
                { key: 'salesNames', label: 'Daftar nama sales', type: 'list', itemType: 'text' },
                { key: 'salesLabel', label: 'Label nama sales', type: 'text' },
                { key: 'customerNameLabel', label: 'Label nama pelanggan', type: 'text' },
                { key: 'customerNumberLabel', label: 'Label nomor pelanggan', type: 'text' },
                { key: 'productCountLabel', label: 'Label jumlah produk', type: 'text' },
                { key: 'visitCountLabel', label: 'Label jumlah kunjungan', type: 'text' },
                { key: 'totalSpendLabel', label: 'Label total belanja', type: 'text' }
            ]
        }
    ];

    const editor = document.getElementById('site-editor');
    const status = document.getElementById('admin-status');
    const identity = document.getElementById('admin-identity');
    const saveButton = document.getElementById('save-content');
    const reloadButton = document.getElementById('reload-content');
    let content;
    let dirty = false;
    let busy = false;

    function setStatus(message, state) {
        status.textContent = message;
        status.dataset.state = state || '';
    }

    function apiRequest(url, options) {
        return fetch(url, Object.assign({ credentials: 'same-origin' }, options || {}))
            .then(function (response) {
                return readJsonResponse(response);
            });
    }

    function readJsonResponse(response) {
        return response.text().then(function (text) {
            let data;
            try {
                data = JSON.parse(text);
            } catch (error) {
                throw new Error('Backend memberikan respons yang bukan JSON valid.');
            }
            if (!response.ok) {
                throw new Error(data.error || 'Permintaan gagal (HTTP ' + response.status + ').');
            }
            return data;
        });
    }

    function setAtPath(path, value) {
        let target = content;
        path.slice(0, -1).forEach(function (key, index) {
            if (!target[key] || typeof target[key] !== 'object') {
                target[key] = typeof path[index + 1] === 'number' ? [] : {};
            }
            target = target[key];
        });
        target[path[path.length - 1]] = value;
        markDirty();
    }

    function markDirty() {
        dirty = true;
        saveButton.disabled = busy;
        setStatus('Ada perubahan yang belum disimpan.', '');
    }

    function createElement(tag, className, text) {
        const element = document.createElement(tag);
        if (className) {
            element.className = className;
        }
        if (text !== undefined) {
            element.textContent = text;
        }
        return element;
    }

    function createLabel(text) {
        const label = createElement('label', '', text);
        return label;
    }

    function createDefault(fields) {
        const value = {};
        fields.forEach(function (field) {
            if (field.type === 'object') {
                value[field.key] = createDefault(field.fields);
            } else if (field.type === 'list' || field.type === 'blocks') {
                value[field.key] = [];
            } else if (field.type === 'select') {
                value[field.key] = field.options[0].value;
            } else if (field.type === 'number') {
                value[field.key] = 0;
            } else {
                value[field.key] = '';
            }
        });
        return value;
    }

    function renderFields(parent, fields, object, path) {
        const container = createElement('div', 'admin-fields');
        fields.forEach(function (field) {
            const fieldPath = path.concat(field.key);
            const value = object && object[field.key];
            if (field.type === 'object') {
                const group = createElement('details', 'admin-group');
                group.open = true;
                group.appendChild(createElement('summary', '', field.label));
                group.appendChild(renderFields(group, field.fields, value || {}, fieldPath));
                container.appendChild(group);
            } else if (field.type === 'list') {
                container.appendChild(renderList(field, Array.isArray(value) ? value : [], fieldPath));
            } else if (field.type === 'blocks') {
                container.appendChild(renderBlocks(Array.isArray(value) ? value : [], fieldPath));
            } else {
                container.appendChild(renderScalar(field, value, fieldPath));
            }
        });
        parent.appendChild(container);
        return container;
    }

    function renderScalar(field, value, path) {
        const wrapper = createElement('div', 'admin-field');
        const label = createLabel(field.label);
        const id = 'field-' + path.join('-').replace(/[^a-zA-Z0-9_-]/g, '-');
        label.htmlFor = id;

        if (field.type === 'image') {
            const currentPath = typeof value === 'string' ? value : '';
            if (currentPath && /^(\/|https?:\/\/)/i.test(currentPath)) {
                const preview = createElement('img', 'image-preview');
                preview.src = currentPath;
                preview.alt = 'Pratinjau ' + field.label.toLowerCase();
                wrapper.appendChild(label);
                wrapper.appendChild(preview);
            } else {
                wrapper.appendChild(label);
            }
            const row = createElement('div', 'image-upload-row');
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/jpeg,image/png,image/webp';
            fileInput.id = id;
            fileInput.setAttribute('aria-label', 'Pilih ' + field.label.toLowerCase());
            const uploadButton = createElement('button', 'admin-small-button', 'Unggah gambar');
            uploadButton.type = 'button';
            uploadButton.disabled = true;
            fileInput.addEventListener('change', function () {
                uploadButton.disabled = !fileInput.files || fileInput.files.length === 0;
            });
            uploadButton.addEventListener('click', function () {
                uploadImage(fileInput.files[0], path, uploadButton);
            });
            row.appendChild(fileInput);
            row.appendChild(uploadButton);
            wrapper.appendChild(row);
            const current = createElement('span', '', currentPath || 'Belum ada gambar.');
            wrapper.appendChild(current);
            return wrapper;
        }

        let input;
        if (field.type === 'textarea') {
            input = document.createElement('textarea');
        } else if (field.type === 'select') {
            input = document.createElement('select');
            field.options.forEach(function (option) {
                const optionElement = createElement('option', '', option.label);
                optionElement.value = option.value;
                input.appendChild(optionElement);
            });
        } else {
            input = document.createElement('input');
            input.type = field.type === 'number' ? 'number' : 'text';
            if (field.type === 'number') {
                input.min = '60';
                input.max = '360';
                input.step = '1';
            }
        }
        input.id = id;
        input.value = value === undefined || value === null ? '' : String(value);
        input.addEventListener('input', function () {
            const nextValue = field.type === 'number'
                ? (input.value === '' ? '' : Number(input.value))
                : input.value;
            setAtPath(path, nextValue);
        });
        wrapper.appendChild(label);
        wrapper.appendChild(input);
        return wrapper;
    }

    function renderList(field, values, path) {
        const group = createElement('details', 'admin-list');
        group.open = true;
        group.appendChild(createElement('summary', '', field.label + ' (' + values.length + ')'));
        const items = createElement('div', 'admin-list-items');
        values.forEach(function (value, index) {
            const itemPath = path.concat(index);
            const card = createElement('div', 'admin-list-item');
            const controls = createElement('div', 'list-row');
            const actions = createElement('div', 'list-actions');
            addMoveButton(actions, values, index, -1, path, render);
            addMoveButton(actions, values, index, 1, path, render);
            addRemoveButton(actions, values, index, path, render);
            if (field.itemType === 'object') {
                const label = createElement('strong', '', (value && (value.title || value.question || value.label)) || (field.label + ' ' + (index + 1)));
                controls.appendChild(label);
                controls.appendChild(actions);
                card.appendChild(controls);
                renderFields(card, field.fields, value || {}, itemPath);
            } else {
                const scalar = renderScalar(
                    { label: field.label + ' ' + (index + 1), type: field.itemType || 'text' },
                    value,
                    itemPath
                );
                const input = scalar.querySelector('input, textarea');
                if (input) {
                    input.id = 'list-' + path.join('-') + '-' + index;
                }
                controls.appendChild(scalar);
                controls.appendChild(actions);
                card.appendChild(controls);
            }
            items.appendChild(card);
        });
        group.appendChild(items);

        const addButton = createElement('button', 'admin-small-button', 'Tambah item');
        addButton.type = 'button';
        addButton.addEventListener('click', function () {
            const next = values.slice();
            next.push(field.itemType === 'object' ? createDefault(field.fields) : '');
            setAtPath(path, next);
            render();
        });
        const addRow = createElement('div', 'admin-add-row');
        addRow.appendChild(addButton);
        group.appendChild(addRow);
        return group;
    }

    function renderBlocks(values, path) {
        const group = createElement('details', 'admin-list');
        group.open = true;
        group.appendChild(createElement('summary', '', 'Blok halaman (' + values.length + ')'));
        const items = createElement('div', 'admin-list-items');
        values.forEach(function (value, index) {
            const type = value && blocks[value._block] ? value._block : '';
            const definition = blocks[type];
            const card = createElement('details', 'admin-block');
            card.open = true;
            const summary = createElement('summary', '', definition ? definition.label : 'Blok tidak dikenal');
            card.appendChild(summary);
            const heading = createElement('div', 'block-heading');
            heading.appendChild(createElement('strong', '', (value && value.title) || 'Blok ' + (index + 1)));
            const actions = createElement('div', 'list-actions');
            addMoveButton(actions, values, index, -1, path, render);
            addMoveButton(actions, values, index, 1, path, render);
            addRemoveButton(actions, values, index, path, render);
            heading.appendChild(actions);
            card.appendChild(heading);
            if (definition) {
                renderFields(card, definition.fields, value, path.concat(index));
            }
            items.appendChild(card);
        });
        group.appendChild(items);

        const blockSelect = document.createElement('select');
        Object.keys(blocks).forEach(function (key) {
            const option = createElement('option', '', blocks[key].label);
            option.value = key;
            blockSelect.appendChild(option);
        });
        const addButton = createElement('button', 'admin-small-button', 'Tambah blok');
        addButton.type = 'button';
        addButton.addEventListener('click', function () {
            const type = blockSelect.value;
            const next = values.slice();
            const block = createDefault(blocks[type].fields);
            block._block = type;
            next.push(block);
            setAtPath(path, next);
            render();
        });
        const addRow = createElement('div', 'admin-add-row');
        addRow.appendChild(blockSelect);
        addRow.appendChild(addButton);
        group.appendChild(addRow);
        return group;
    }

    function addMoveButton(parent, values, index, direction, path, rerender) {
        const button = createElement('button', '', direction < 0 ? 'Naik' : 'Turun');
        button.type = 'button';
        button.setAttribute('aria-label', (direction < 0 ? 'Pindahkan ke atas' : 'Pindahkan ke bawah') + ', item ' + (index + 1));
        button.disabled = direction < 0 ? index === 0 : index === values.length - 1;
        button.addEventListener('click', function () {
            const next = values.slice();
            const target = index + direction;
            const temp = next[index];
            next[index] = next[target];
            next[target] = temp;
            setAtPath(path, next);
            rerender();
        });
        parent.appendChild(button);
    }

    function addRemoveButton(parent, values, index, path, rerender) {
        const button = createElement('button', 'remove-item', 'Hapus');
        button.type = 'button';
        button.setAttribute('aria-label', 'Hapus item ' + (index + 1));
        button.addEventListener('click', function () {
            const next = values.filter(function (_, itemIndex) {
                return itemIndex !== index;
            });
            setAtPath(path, next);
            rerender();
        });
        parent.appendChild(button);
    }

    function uploadImage(file, path, button) {
        if (!file) {
            return;
        }
        const formData = new FormData();
        formData.append('file', file);
        button.disabled = true;
        setStatus('Mengunggah gambar...', '');
        fetch('/api/admin/uploads', {
            method: 'POST',
            credentials: 'same-origin',
            body: formData
        }).then(function (response) {
            return readJsonResponse(response);
        }).then(function (result) {
            setAtPath(path, result.url);
            render();
            setStatus('Gambar diunggah. Simpan perubahan untuk menerapkannya di website.', 'success');
        }).catch(function (error) {
            setStatus(error.message, 'error');
            button.disabled = false;
        });
    }

    function render() {
        editor.replaceChildren();
        renderFields(editor, schema, content, []);
        saveButton.disabled = busy;
    }

    function loadContent() {
        busy = true;
        reloadButton.disabled = true;
        saveButton.disabled = true;
        setStatus('Memeriksa akses admin...', '');

        apiRequest('/api/admin/session').then(function (session) {
            identity.textContent = 'Login sebagai ' + session.email;
            return apiRequest('/api/admin/content');
        }).then(function (result) {
            content = result.content;
            dirty = false;
            render();
            setStatus('Konten berhasil dimuat.', 'success');
        }).catch(function (error) {
            editor.replaceChildren();
            identity.textContent = '';
            setStatus(error.message + ' Pastikan Cloudflare Access dan binding backend sudah disiapkan.', 'error');
        }).finally(function () {
            busy = false;
            reloadButton.disabled = false;
            saveButton.disabled = !content || !dirty;
        });
    }

    function saveContent() {
        if (!content || busy) {
            return;
        }
        busy = true;
        saveButton.disabled = true;
        reloadButton.disabled = true;
        setStatus('Menyimpan perubahan...', '');
        apiRequest('/api/admin/content', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(content)
        }).then(function () {
            dirty = false;
            setStatus('Perubahan tersimpan. Muat ulang halaman utama untuk melihat hasilnya.', 'success');
        }).catch(function (error) {
            setStatus(error.message, 'error');
        }).finally(function () {
            busy = false;
            reloadButton.disabled = false;
            saveButton.disabled = !dirty;
        });
    }

    editor.addEventListener('submit', function (event) {
        event.preventDefault();
    });
    reloadButton.addEventListener('click', loadContent);
    saveButton.addEventListener('click', saveContent);
    window.addEventListener('beforeunload', function (event) {
        if (dirty) {
            event.preventDefault();
            event.returnValue = '';
        }
    });

    loadContent();
})();
