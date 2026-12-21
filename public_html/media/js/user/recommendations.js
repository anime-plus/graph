$(function () {
    $.fx.off = true;
    
    const username = $('#user-name').val().toLowerCase();

    const media = $('#media').val();

    const key = `recommendations.${media}.${username}`;

    if (typeof localStorage === 'undefined') {
        $('.missing .delete-trigger').hide(0);

        return;
    }

    let usernames = localStorage.getItem('hidden');

    if (usernames) {
        localStorage.removeItem('hidden');
        
        usernames = JSON.parse(usernames.toLowerCase());

        for (const [username, entries] of Object.entries(usernames)) {
            localStorage.setItem(`recommendations.anime.${username}`, entries.filter((e) => (e[0] === 'a')).join(',').replaceAll('anime', ''));
            localStorage.setItem(`recommendations.manga.${username}`, entries.filter((e) => (e[0] === 'm')).join(',').replaceAll('manga', ''));
        }
    }

    let entries = localStorage.getItem(key);

    entries = new Set(entries ? entries.split(',') : []);

    let saveDebounce;

    const save = () => {
        if (saveDebounce) {
            clearTimeout(saveDebounce);
        }

        saveDebounce = setTimeout(() => {
            localStorage.setItem(key, [...entries].join(','));
        }, 100);
    }

    const clear = () => {
        entries.clear();

        localStorage.removeItem(key);
    }

    let hideDebounce;

    const hide = (target) => {
        target.prop('hidden', true);

        if (target.parents('ul').find('li:not([hidden])').length === 0) {
            target.parents('tr').prop('hidden', true);
        }

        if (hideDebounce) {
            clearTimeout(hideDebounce);
        }

        hideDebounce = setTimeout(() => {
            $('.missing .undelete-msg strong').text(entries.size);
            $('.missing .undelete-msg').show(0);
        }, 100);
    }

    for (const e of [...entries]) {
        $(`[data-id="${e}"]`).each(function () {
            hide($(this));
        });
    }

    $('.missing .delete-trigger').click(function (e) {
        e.preventDefault();

        const li = $(this).parents('li');
        
        const id = li.attr('data-id');

        entries.add(id);

        save();

        hide(li);
    });

    $('.missing .delete-trigger-alt-setting, .missing .delete-trigger-alt-version, .missing .delete-trigger-spin-off, .missing .delete-trigger-character, .missing .delete-trigger-summary, .missing .delete-trigger-side-story, .missing .delete-trigger-other').click(function (e) {
        e.preventDefault();

        const c = $(this).attr('class').replace('delete-trigger-', '');

        let title = 'Other';

        if (c === 'alt-setting') {
            title = 'Alt. setting';
        } else if (c === 'alt-version') {
            title = 'Alt. version';
        } else if (c === 'spin-off') {
            title = 'Spin-off';
        } else if (c === 'character') {
            title = 'Character';
        } else if (c === 'summary') {
            title = 'Summary';
        } else if (c === 'side-story') {
            title = 'Side story';
        }

        $(`[data-tooltip="${title}"]`).each(function () {
            const li = $(this).parents('li');

            const id = li.attr('data-id');

            entries.add(id);

            save();

            hide(li);
        });
    });

    $('.missing .undelete-trigger').click(function (e) {
        e.preventDefault();

        clear();

        $('.missing .undelete-msg').hide(0, function () {
            $('.missing li[hidden], .missing tr[hidden]').each(function () {
                $(this).prop('hidden', false);
            });
        });
    });
});
