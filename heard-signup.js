// Packs the optional "How did you hear about us?" answer into the
// existing interests checkbox list. signup.js only sends checked
// inputs named "interests". No new field name is posted.
(function () {
    var PREFIX = 'Heard about us: ';
    var MAX_ITEM = 300;

    function answerFrom(form) {
        var select = form.querySelector('[data-heard]');
        var other = form.querySelector('[data-heard-other]');
        if (!select) return '';
        if (other) other.hidden = select.value !== '__other';
        var raw = select.value === '__other' ? (other ? other.value : '') : select.value;
        raw = String(raw).replace(/,/g, ' ').replace(/\s+/g, ' ').trim();
        if (!raw) return '';
        var room = MAX_ITEM - PREFIX.length;
        if (raw.length > room) raw = raw.slice(0, room).trim();
        if (!raw) return '';
        return PREFIX + raw;
    }

    function sync(form) {
        var box = form.querySelector('[data-heard-interest]');
        if (!box) return;
        var answer = answerFrom(form);
        if (answer) {
            box.value = answer;
            box.checked = true;
        } else {
            box.checked = false;
            box.value = '';
        }
    }

    function formFrom(node) {
        if (!node || !node.closest) return null;
        return node.closest('form[data-parent-signup]');
    }

    document.addEventListener('input', function (event) {
        var form = formFrom(event.target);
        if (form) sync(form);
    });
    document.addEventListener('change', function (event) {
        var form = formFrom(event.target);
        if (form) sync(form);
    });
    document.addEventListener('submit', function (event) {
        var form = event.target;
        if (form && form.matches && form.matches('form[data-parent-signup]')) sync(form);
    }, true);

    function init() {
        var forms = document.querySelectorAll('form[data-parent-signup]');
        for (var i = 0; i < forms.length; i++) sync(forms[i]);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
