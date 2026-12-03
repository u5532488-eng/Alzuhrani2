// icons.js — أيقونات محلية بديلة عن Font Awesome (بدون أي اتصال بالإنترنت)
// يحوّل كل <i class="fas fa-xxx"> إلى رسمة SVG مدمجة داخل الصفحة نفسها.
(function () {
    'use strict';

    // تعريف الرسومات: stroke = خط رفيع (الأغلبية)، solid = تعبئة كاملة
    var ICONS = {
        'house':                       { t: 'stroke', p: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10"/>' },
        'user':                        { t: 'stroke', p: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>' },
        'user-plus':                   { t: 'stroke', p: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3.5-6 7-6s7 2 7 6"/><path d="M19 8v6M16 11h6"/>' },
        'bars':                        { t: 'stroke', p: '<path d="M4 7h16M4 12h16M4 17h16"/>' },
        'magnifying-glass':            { t: 'stroke', p: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>' },
        'arrow-up':                    { t: 'stroke', p: '<path d="M12 19V5"/><path d="M5 12l7-7 7 7"/>' },
        'arrow-left':                  { t: 'stroke', p: '<path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/>' },
        'arrow-right':                 { t: 'stroke', p: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>' },
        'chevron-left':                { t: 'stroke', p: '<path d="M15 18l-6-6 6-6"/>' },
        'bolt':                        { t: 'solid',  p: '<path d="M13 2L3 14h7l-1 8 11-14h-7l1-6z"/>' },
        'cubes':                       { t: 'stroke', p: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>' },
        'bag-shopping':                { t: 'stroke', p: '<path d="M6 7V6a6 6 0 0112 0v1"/><rect x="4" y="7" width="16" height="13" rx="2"/>' },
        'phone':                       { t: 'stroke', p: '<path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.7a2 2 0 01-.5 2.1L8 9.7a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.5c.9.3 1.8.5 2.7.6a2 2 0 011.9 2.3z"/>' },
        'envelope':                    { t: 'stroke', p: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>' },
        'map-marker-alt':              { t: 'stroke', p: '<path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>' },
        'whatsapp':                    { t: 'solid',  p: '<path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1112 20zm4.4-5.6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.6 6.6 0 01-2-1.2 7.3 7.3 0 01-1.4-1.7c-.1-.2 0-.3.1-.5l.3-.4c.1-.1.2-.3.2-.4a.5.5 0 000-.5c-.1-.1-.5-1.3-.7-1.8s-.4-.4-.5-.4h-.5a1 1 0 00-.7.3 2.9 2.9 0 00-.9 2.1c0 1.2.9 2.4 1 2.6a9 9 0 003.9 3.5c1.4.6 1.9.5 2.3.4.4-.1 1.4-.6 1.6-1.1s.2-.9.1-1.1-.2-.2-.4-.3z"/>' },
        'circle-info':                 { t: 'stroke', p: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01"/><path d="M11 12h1v5h1"/>' },
        'file-contract':               { t: 'stroke', p: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6M9 9h2"/>' },
        'shield-halved':               { t: 'stroke', p: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3z"/><path d="M12 2v20"/>' },
        'rotate-left':                 { t: 'stroke', p: '<path d="M3 12a9 9 0 109-9"/><path d="M3 4v5h5"/>' },
        'ruler-combined':              { t: 'stroke', p: '<path d="M3 17L17 3l4 4L7 21H3v-4z"/><path d="M13 7l2 2M9 11l2 2"/>' },
        'scale-balanced':              { t: 'stroke', p: '<path d="M12 3v18"/><path d="M5 7h5M14 7h5"/><path d="M5 7l-3 6a3 3 0 006 0l-3-6z"/><path d="M19 7l-3 6a3 3 0 006 0l-3-6z"/><path d="M7 21h10"/>' },
        'truck-fast':                  { t: 'stroke', p: '<path d="M1 10h13v7H1z"/><path d="M14 13h4l3 3v1h-7z"/><circle cx="6" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>' },
        'gem':                         { t: 'stroke', p: '<path d="M3 8l4-5h10l4 5-9 13-9-13z"/><path d="M3 8h18M8 3l4 5 4-5M7 8l5 13 5-13"/>' },
        'xmark':                       { t: 'stroke', p: '<path d="M18 6L6 18M6 6l12 12"/>' },
        'circle-xmark':                { t: 'stroke', p: '<circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/>' },
        'spinner':                     { t: 'stroke', p: '<path d="M21 12a9 9 0 11-9-9"/>' },
        'circle-notch':                { t: 'stroke', p: '<path d="M21 12a9 9 0 11-9-9"/>' },
        'circle-check':                { t: 'stroke', p: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>' },
        'triangle-exclamation':        { t: 'stroke', p: '<path d="M12 3L2 21h20L12 3z"/><path d="M12 10v5"/><path d="M12 17h.01"/>' },
        'arrow-right-to-bracket':      { t: 'stroke', p: '<path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>' },
        'arrow-up-right-from-square':  { t: 'stroke', p: '<path d="M14 3h7v7"/><path d="M21 3l-9 9"/><path d="M19 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6"/>' },
        'eye':                         { t: 'stroke', p: '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/>' },
        'check':                       { t: 'stroke', p: '<path d="M20 6L9 17l-5-5"/>' },
        'credit-card':                 { t: 'stroke', p: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>' },
        'layer-group':                 { t: 'stroke', p: '<path d="M12 2l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 17l9 5 9-5"/>' },
        'lock':                        { t: 'stroke', p: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 118 0v4"/>' },
        'route':                       { t: 'stroke', p: '<circle cx="5" cy="19" r="2"/><circle cx="19" cy="5" r="2"/><path d="M5 17c0-5 3-5 7-8 3-2 3-3 3-4"/>' }
    };

    var STROKE_ATTRS = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
    var SOLID_ATTRS  = 'fill="currentColor" stroke="none"';

    function svgMarkup(name) {
        var def = ICONS[name];
        if (!def) return null;
        var attrs = def.t === 'solid' ? SOLID_ATTRS : STROKE_ATTRS;
        return '<svg viewBox="0 0 24 24" ' + attrs + ' aria-hidden="true" focusable="false">' + def.p + '</svg>';
    }

    function processOne(el) {
        if (el.getAttribute('data-local-ico') === '1') return;
        var cls = el.className || '';
        if (typeof cls !== 'string') return; // svg elements have SVGAnimatedString className
        var m = cls.match(/fa-([a-z0-9-]+)/g);
        if (!m) return;
        var spin = /\bfa-spin\b/.test(cls);
        var iconName = null;
        for (var i = 0; i < m.length; i++) {
            var n = m[i].replace('fa-', '');
            if (n === 'spin' || n === 'solid' || n === 'regular' || n === 'brands') continue;
            if (ICONS[n]) { iconName = n; break; }
        }
        if (!iconName) return;
        var svg = svgMarkup(iconName);
        if (!svg) return;
        el.innerHTML = svg;
        el.classList.add('local-ico');
        if (spin) el.classList.add('local-ico-spin');
        el.setAttribute('data-local-ico', '1');
    }

    function scan(root) {
        var list = (root || document).querySelectorAll('i[class*="fa-"], span[class*="fa-"]');
        for (var i = 0; i < list.length; i++) processOne(list[i]);
    }

    function injectStyle() {
        if (document.getElementById('local-ico-style')) return;
        var st = document.createElement('style');
        st.id = 'local-ico-style';
        st.textContent =
            '.local-ico{display:inline-flex;align-items:center;justify-content:center;}' +
            '.local-ico svg{width:1em;height:1em;}' +
            '.local-ico-spin svg{animation:localIcoSpin 1s linear infinite;}' +
            '@keyframes localIcoSpin{to{transform:rotate(360deg);}}';
        document.head.appendChild(st);
    }

    function init() {
        injectStyle();
        scan(document);
        // يراقب أي أيقونات تُضاف ديناميكياً بعد تحميل الصفحة (تنبيهات، أزرار تحميل...)
        var obs = new MutationObserver(function (mutations) {
            for (var i = 0; i < mutations.length; i++) {
                var mu = mutations[i];
                if (mu.type === 'childList') {
                    mu.addedNodes.forEach(function (node) {
                        if (node.nodeType !== 1) return;
                        if (/\bfa-/.test(node.className || '')) processOne(node);
                        scan(node);
                    });
                } else if (mu.type === 'attributes') {
                    processOne(mu.target);
                }
            }
        });
        obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
